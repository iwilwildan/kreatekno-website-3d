// Run alongside preview.mjs. Compare the same visible pixels, without saving screenshots.
import assert from "node:assert/strict";
import { launch } from "../../render/lib.mjs";

async function compare(page, region) {
  const images = [];
  for (const mode of ["3d", "css"]) {
    await select(page, mode);
    images.push((await page.screenshot({ clip: region })).toString("base64"));
  }
  return page.evaluate(async (sources) => {
    const [a, b] = await Promise.all(
      sources.map(async (src) => {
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
    let sum = 0,
      over = 0;
    for (let i = 0; i < a.length; i += 4) {
      const r = Math.abs(a[i] - b[i]);
      const g = Math.abs(a[i + 1] - b[i + 1]);
      const blue = Math.abs(a[i + 2] - b[i + 2]);
      sum += r + g + blue;
      if (Math.max(r, g, blue) > 10) over++;
    }
    return {
      meanChannelError: +(sum / (a.length * 0.75)).toFixed(3),
      over10Percent: +((400 * over) / a.length).toFixed(2),
    };
  }, images);
}

async function select(page, mode) {
  // Keep pointer and scroll position fixed throughout the comparison.
  await page
    .locator('.rak-review button[value="' + mode + '"]')
    .evaluate((button) => button.click());
  await page.waitForTimeout(300);
  assert.equal(
    await page.evaluate(() => window.__solusi.rak.calls > 0),
    mode === "3d",
  );
}

async function scrollTest(page, mode) {
  await select(page, mode);
  return page.evaluate(async () => {
    const start = scrollY;
    const samples = [];
    const calls = new Set();
    for (let i = 0; i < 65; i++) {
      await new Promise(requestAnimationFrame);
      if (i >= 4) samples.push(performance.now());
      calls.add(window.__solusi.rak.calls);
      scrollTo({
        top: start + 8 * (32 - Math.abs(32 - i)),
        behavior: "instant",
      });
    }
    return {
      calls: [...calls],
      fps: Math.round(60000 / (samples[60] - samples[0])),
    };
  });
}

const browser = await launch({ gpu: true });
try {
  for (const [width, height] of [
    [1440, 900],
    [820, 1180],
    [390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: width === 390,
      hasTouch: width === 390,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("http://127.0.0.1:3376/solusi");
    await page.waitForSelector(".rak-review", { timeout: 15000 });
    await page.waitForFunction(() => window.__solusi?.ready, null, {
      timeout: 10000,
    });
    const box = page.locator(".etalase .pk").first();
    const rect = await box.boundingBox();
    const clip = {
      x: Math.round(rect.x),
      y: Math.round(rect.y) - 20,
      width: Math.min(676, width - rect.x - 10),
      height: 353,
    };
    console.log(width, "idle", await compare(page, clip));
    assert.deepEqual(await box.boundingBox(), rect);
    if (width === 390) {
      await page
        .locator(".etalase .track")
        .first()
        .evaluate((el) => el.scrollTo({ left: 230, behavior: "instant" }));
      await page.waitForTimeout(350);
      assert.equal(rect.x - (await box.boundingBox()).x, 230);
      console.log(width, "shifted", await compare(page, clip));
    } else {
      await box.hover();
      console.log(width, "hover", await compare(page, clip));
      assert.equal(rect.y - (await box.boundingBox()).y, 6);
      await page.mouse.move(0, 0);
      await page.locator(".etalase .prod").first().focus();
      await page.keyboard.press("Tab");
      await page.waitForTimeout(300);
      assert.equal(
        rect.y - (await page.locator(".etalase .pk").nth(1).boundingBox()).y,
        6,
      );
      await page.evaluate(() => document.activeElement.blur());
    }
    console.log(width, await page.evaluate(() => window.__solusi.dpr));
    for (const mode of ["3d", "css", "css", "3d"])
      console.log(mode, await scrollTest(page, mode));
    await select(page, "css");
    assert.equal(await page.locator(".etalase .tier").count(), 7);
    assert.equal(await page.locator(".etalase .pk").count(), 17);
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(
      await box.evaluate(
        (el) => parseFloat(getComputedStyle(el).transitionDuration) < 0.001,
      ),
      true,
    );
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
    );
    await page
      .locator(".etalase .prod")
      .first()
      .evaluate((el) => el.click());
    await page.waitForURL("**/solusi/riset-konten");
    await page.waitForSelector(".detail-related .etalase.is-mini");
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
