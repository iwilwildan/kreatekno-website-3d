// Run with preview.mjs. Optional OUT stores only the numerical report.
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { launch } from "../../render/lib.mjs";

const base = process.env.BASE || "http://127.0.0.1:3377";
const results = [];
const errors = [];
const browser = await launch({ gpu: true });

async function select(page, mode) {
  await page
    .locator('.p6-controls [value="' + mode + '"]')
    .evaluate((button) => button.click());
  await page.waitForFunction(
    (expected) => window.__pustaka?.rak.calls === expected,
    mode === "css" ? 0 : 6,
    { timeout: 6000 },
  );
  await page.waitForTimeout(150);
}

async function measure(page) {
  return page.evaluate(() => {
    const rect = (el) => {
      const { x, y, width, height } = el.getBoundingClientRect();
      return { x, y, width, height };
    };
    const shelf = document.querySelector(".rak-buku");
    const track = shelf.querySelector(".track");
    return {
      frame: rect(shelf.querySelector(".frame")),
      plank: rect(shelf.querySelector(".plank")),
      books: [...shelf.querySelectorAll(".buku")].map(rect),
      panels: [...shelf.querySelectorAll(".sampul")].map(rect),
      track: rect(track),
      scroll: track.scrollLeft,
      max: track.scrollWidth - track.clientWidth,
      focus: document.activeElement.dataset.key,
      scrollY,
    };
  });
}

async function waitForLift(page, index) {
  await page.waitForFunction((i) => {
    const book = document.querySelectorAll(".rak-buku .buku")[i];
    return (
      book.getAnimations().length === 0 &&
      book.closest(".slot").getBoundingClientRect().top -
        book.getBoundingClientRect().top ===
        6
    );
  }, index);
}

async function compare(page, label) {
  const images = [];
  let ref;
  for (const mode of ["3d", "css"]) {
    await select(page, mode);
    await page.evaluate(() =>
      Promise.all(
        document
          .querySelector(".rak-buku")
          .getAnimations({ subtree: true })
          .map((a) => a.finished.catch(() => {})),
      ),
    );
    const pos = await measure(page);
    if (ref) assert.deepEqual(pos, ref, label);
    ref = pos;
    if (mode === "css" && /hover|focus/.test(label)) {
      const widthScale = await page.evaluate(() => {
        const book = document.querySelector(
          ".rak-buku .buku-link:is(:hover,:focus-visible)",
        );
        return new DOMMatrix(
          getComputedStyle(book.closest(".slot"), "::after").transform,
        ).a;
      });
      assert.equal(widthScale, 0.75);
    }
    const { x, y, width, height } = pos.frame;
    const clip = { x: Math.round(x), y: Math.round(y), width, height };
    images.push((await page.screenshot({ clip })).toString("base64"));
  }
  const metrics = await page.evaluate(
    async ({ images, ref }) => {
      const { frame, plank, track, books } = ref;
      const d = devicePixelRatio;
      const [a, b] = await Promise.all(
        images.map(async (src) => {
          const img = new Image();
          img.src = "data:image/png;base64," + src;
          await img.decode();
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0);
          return ctx.getImageData(0, 0, img.width, img.height).data;
        }),
      );
      function diff(name, left, top, right, bottom) {
        let sum = 0,
          over = 0,
          count = 0;
        const rows = [];
        for (
          let y = Math.round((top - frame.y) * d);
          y < Math.round((bottom - frame.y) * d);
          y++
        ) {
          let row = 0;
          for (
            let x = Math.round((left - frame.x) * d);
            x < Math.round((right - frame.x) * d);
            x++
          ) {
            const i = (y * frame.width * d + x) * 4;
            let max = 0;
            for (let k = 0; k < 3; k++) {
              const e = Math.abs(a[i + k] - b[i + k]);
              sum += e;
              max = Math.max(max, e);
            }
            if (max > 10) {
              over++;
              row++;
            }
            count++;
          }
          if (row > 0) rows.push([y / d, row]);
        }
        return {
          name,
          mae: +(sum / (count * 3)).toFixed(4),
          pct: +((over / count) * 100).toFixed(3),
          rows: rows.sort((a, b) => b[1] - a[1]).slice(0, 4),
        };
      }
      const stats = [
        diff(
          "plank",
          plank.x,
          plank.y - 10,
          plank.x + plank.width,
          plank.y + plank.height,
        ),
      ];
      books.forEach((book, i) => {
        const x = Math.max(book.x, track.x);
        const right = Math.min(book.x + book.width, track.x + track.width);
        if (right > x)
          stats.push(
            diff("book" + i, x, book.y - 8, right, book.y + book.height),
          );
      });
      return stats;
    },
    { images, ref },
  );
  const failed = metrics.filter((v) => v.pct > 2 || v.mae > 1);
  console.log(
    label,
    metrics.map((m) => m.name + " " + m.mae + "/" + m.pct).join(" "),
    failed.length ? JSON.stringify(failed.map((f) => f.rows)) : "",
  );
  results.push({ label, ref, metrics });
}

async function test(width, height, dpr, en = false) {
  const mobile = width <= 760;
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: dpr,
    isMobile: mobile,
    hasTouch: mobile,
  });
  page.on("pageerror", (err) => errors.push(err.message));
  page.setDefaultTimeout(12000);
  const label = [width, dpr, en ? "en" : "id"].join("/");
  try {
    await page.goto(base + (en ? "/en/articles" : "/artikel"));
    await page.waitForSelector(
      ".p6-controls button:not(:disabled)[value='3d']",
    );
    await page.waitForTimeout(320);
    const pos = await measure(page);
    assert.equal(pos.books.length, 5);
    assert(pos.books.every((b) => b.width === 216 && b.height === 305));
    assert(pos.panels.every((b) => b.width === 184 && b.height === 219));
    await compare(page, label + " idle");
    if (!mobile) {
      await page.locator(".buku-link").first().hover();
      await waitForLift(page, 0);
      assert.equal(pos.books[0].y - (await measure(page)).books[0].y, 6);
      await compare(page, label + " hover");
      await page.mouse.move(0, 0);
      await page.locator(".buku-link").first().focus();
      await page.keyboard.press("Tab");
      await waitForLift(page, 1);
      assert.equal(pos.books[1].y - (await measure(page)).books[1].y, 6);
      await compare(page, label + " focus");
      await page.evaluate(() => document.activeElement.blur());
    }
    if (pos.max > 0) {
      const track = page.locator(".rak-buku .track");
      if (!mobile) await page.locator(".rak-buku .arr.next").click();
      else
        await track.evaluate((el) =>
          el.scrollTo({ left: 230, behavior: "instant" }),
        );
      if (!mobile) await page.mouse.move(0, 0);
      await page.waitForTimeout(600);
      assert.equal((await measure(page)).scroll, Math.min(230, pos.max));
      await compare(page, label + " scroll");
      await track.evaluate((el) =>
        el.scrollTo({ left: el.scrollWidth, behavior: "instant" }),
      );
      await page.waitForTimeout(360);
      const last = await measure(page);
      assert.equal(last.scroll, pos.max);
      assert(last.books[4].x + 216 <= last.track.x + last.track.width + 1);
      await compare(page, label + " last");
    }
  } finally {
    await page.close();
  }
}

try {
  await test(1440, 900, 1);
  await test(390, 844, 2);
  if (!process.env.QUICK) {
    await test(820, 1180, 1);
    await test(390, 844, 1);
    await test(1440, 900, 2, true);
    await test(390, 844, 2, true);
  }
  assert.deepEqual(errors, []);
  assert(
    results.every((r) => r.metrics.every((m) => m.mae <= 1 && m.pct <= 2)),
    "Review pixel differences",
  );
  console.log(results.length, "states passed");
} finally {
  if (process.env.OUT)
    writeFileSync(
      process.env.OUT,
      JSON.stringify({ results, errors }, null, 2),
    );
  await browser.close();
}
