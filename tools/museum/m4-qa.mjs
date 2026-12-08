// QA produksi Museum. BASE=http://localhost:3200 node tools/museum/m4-qa.mjs <scratchpad>
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { launch } from "../render/lib.mjs";

const out = process.argv[2];
if (!out) throw Error("Berikan direktori scratchpad untuk bukti QA.");
mkdirSync(out, { recursive: true });
const base = process.env.BASE || "http://localhost:3200";
const axe = readFileSync(
  new URL("../../site/node_modules/axe-core/axe.min.js", import.meta.url),
  "utf8",
);
const viewports = [
  [1920, 1080],
  [1440, 900],
  [1280, 800],
  [1180, 820],
  [1024, 1366],
  [820, 1180],
  [768, 1024],
  [414, 896],
  [390, 844],
  [375, 812],
  [360, 740],
];
const results = [];
const browser = await launch({ gpu: true });
const ready = (page) =>
  page.waitForFunction(
    () =>
      window.__museum &&
      getComputedStyle(document.querySelector(".museum-gl")).opacity === "1",
    null,
    { timeout: 60000, polling: 100 },
  );
const fallback = (page) =>
  page.waitForFunction(
    () =>
      !window.__museum &&
      !document.querySelector(".museum-world-ready") &&
      getComputedStyle(document.querySelector(".museum-gl")).opacity === "0" &&
      getComputedStyle(document.querySelector(".mu-scene")).opacity === "1" &&
      document.querySelector("[data-wildan]").getBoundingClientRect().width > 0,
  );

// Three mengumumkan scene ke devtools sebelum render pertama. Hanya halaman QA yang memasang pengamat ini.
function observeScene() {
  const hook = new EventTarget();
  window.__THREE_DEVTOOLS__ = hook;
  hook.addEventListener("observe", ({ detail: scene }) => {
    if (!scene.isScene) return;
    const afterRender = scene.onAfterRender;
    scene.onAfterRender = function (renderer, current, camera, ...rest) {
      afterRender.call(this, renderer, current, camera, ...rest);
      const guard = scene.children.find(
        (child) => child.name === "wildanPenjaga" && child.isSkinnedMesh,
      );
      if (guard) {
        window.guardFrames = (window.guardFrames || 0) + 1;
        if (!window.guardBounds) {
          const r = document.querySelector(".mu-scene").getBoundingClientRect();
          const rail = scene.getObjectByName("museum-handrail");
          const panel = scene.getObjectByName("museum-parapet");
          const bounds = {
            left: Infinity,
            top: Infinity,
            right: -Infinity,
            bottom: -Infinity,
          };
          const v = guard.position.clone();
          const screenY = (y, z, object) => {
            v.set(0, y, z).applyMatrix4(object.matrixWorld).project(camera);
            return r.top + ((1 - v.y) * r.height) / 2;
          };
          const railY = Math.min(
            screenY(0.5, 0.5, rail),
            screenY(0.5, -0.5, rail),
          );
          const panelBottom = screenY(-0.5, 0.5, panel);
          const panelOpaque =
            !panel.material.transparent && panel.material.opacity === 1;
          const bones = guard.skeleton.bones;
          const { position, skinIndex } = guard.geometry.attributes;
          let legsTop = Infinity;
          for (let i = 0; i < guard.geometry.attributes.position.count; i++) {
            guard
              .getVertexPosition(i, v)
              .applyMatrix4(guard.matrixWorld)
              .project(camera);
            const x = r.left + ((v.x + 1) * r.width) / 2,
              y = r.top + ((1 - v.y) * r.height) / 2;
            bounds.left = Math.min(bounds.left, x);
            bounds.right = Math.max(bounds.right, x);
            bounds.top = Math.min(bounds.top, y);
            bounds.bottom = Math.max(bounds.bottom, y);
            // Di atas kelim, bagian atas celana sudah berada di dalam baju.
            if (
              position.getY(i) < 0.73 &&
              /^(hips|thigh|shin|foot)/.test(bones[skinIndex.getX(i)].name)
            ) {
              legsTop = Math.min(legsTop, y);
            }
          }
          window.guardBounds = bounds;
          window.guardParapet = {
            railY,
            panelBottom,
            panelOpaque,
            legsTop,
            guardTriangles: guard.geometry.index.count / 3,
          };
        }
      }
    };
  });
}

async function focusAndLift(page) {
  const focused = () =>
    page.evaluate(
      () =>
        document.activeElement?.id ||
        document.activeElement?.getAttribute("href"),
    );
  const ids = await page
    .locator("[data-floor]")
    .evaluateAll((sections) => sections.map((s) => s.id));
  assert.equal(ids.length, 6);
  const nav = page.locator(".mu-lift");
  assert.deepEqual(
    await nav
      .locator("a")
      .evaluateAll((links) => links.map((a) => a.hash.slice(1))),
    ids,
  );
  assert.equal(await nav.getAttribute("inert"), "");
  // Mulai dari tab pertama dokumen, termasuk navigasi situs.
  for (
    let i = 0;
    i < 40 && !(await page.locator(".mu-hero-cta:focus").count());
    i++
  )
    await page.keyboard.press("Tab");
  assert.equal(
    await page.locator(".mu-hero-cta:focus").count(),
    1,
    "Tab mencapai CTA hero",
  );
  await page.keyboard.press("Tab");
  assert.equal(await focused(), "#" + ids[1]);
  await page.keyboard.press("Enter");
  assert.equal(await focused(), ids[1]);
  await page.waitForFunction(() => !document.querySelector(".mu-lift").inert);
  const current = (id) =>
    page.waitForFunction(
      (id) => {
        const links = document.querySelectorAll(".mu-lift a[aria-current]");
        return (
          links.length === 1 &&
          links[0].getAttribute("aria-current") === "true" &&
          links[0].hash === "#" + id
        );
      },
      id,
      { timeout: 5000 },
    );
  await current(ids[1]);
  // Mundur dari lantai pertama yang dikunjungi, lalu maju dalam lift ke lobi.
  await page.keyboard.press("Shift+Tab");
  assert.equal(
    await page.locator(".mu-lift a:focus").count(),
    1,
    "lift dapat dicapai dari lantai 4 dengan keyboard",
  );
  await page.keyboard.press("Shift+Tab");
  assert.equal(await focused(), "#" + ids[4]);
  await page.keyboard.press("Tab");
  assert.equal(await focused(), "#" + ids[5]);
  await page.keyboard.press("Enter");
  assert.equal(await focused(), ids[5]);
  await current(ids[5]);
  await page.keyboard.press("Tab");
  assert.equal(
    await page.locator(".mu-cta :focus").count(),
    1,
    "Tab setelah lobi mencapai CTA penutup",
  );
  for (const id of ids.slice().reverse()) {
    await page
      .locator("[data-floor]")
      .evaluateAll(
        (sections, id) =>
          sections
            .find((s) => s.id === id)
            .scrollIntoView({ block: "center", behavior: "instant" }),
        id,
      );
    await current(id);
  }
}

async function runCase(width, height, locale, mode, fn) {
  const path = locale === "id" ? "/tentang" : "/en/about";
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: width <= 1180,
  });
  page.setDefaultTimeout(10000);
  const tag = `${locale}-${width}x${height}-${mode}`;
  const row = { width, height, locale, mode, errors: [], checks: [] };
  const check = async (name, test) => {
    try {
      const detail = await test();
      row.checks.push({ name, ok: true, detail });
    } catch (e) {
      row.checks.push({ name, ok: false, error: e.message });
      console.log("GAGAL", tag, name, e.message.slice(0, 300));
      await page
        .screenshot({
          path: join(out, `${tag}-gagal-${row.checks.length}.png`),
        })
        .catch(() => {});
    }
  };
  page.on("pageerror", (e) => row.errors.push(e.message));
  page.on("console", (m) => {
    if (!["error", "warning"].includes(m.type())) return;
    if (
      m.type() === "error" &&
      new URL(m.location().url || base, base).pathname.startsWith(
        "/_vercel/insights/",
      ) &&
      /\b404\b/.test(m.text())
    )
      return;
    // Direct3D's HLSL compiler (ANGLE) reports float rounding in three's shaders as X4122; the program still links.
    if (
      m.type() === "warning" &&
      /THREE\.WebGLProgram/.test(m.text()) &&
      !/error/i.test(m.text().replace(/warning X\d+/g, ""))
    )
      return;
    row.errors.push(m.type() + " " + m.text() + " " + m.location().url);
  });
  try {
    await fn(page, check, base + path, tag);
  } catch (e) {
    await check("persiapan", () => {
      throw e;
    });
  }
  await check("konsol", () => assert.deepEqual(row.errors, []));
  results.push(row);
  writeFileSync(join(out, "m4-qa.json"), JSON.stringify(results, null, 2));
  await page.close();
}

async function normal(page, check, url, tag) {
  await page.addInitScript(observeScene);
  await page.goto(url);
  await ready(page);
  await check("kamera dan anggaran gambar", async () => {
    const info = await page.evaluate(() => {
      const bounds = window.guardBounds;
      const text = [];
      for (const child of document.querySelector(".mu-copy").children) {
        const range = document.createRange();
        range.selectNodeContents(child);
        text.push(...Array.from(range.getClientRects(), (r) => r.toJSON()));
      }
      const stage = document
        .querySelector(".mu-scene")
        .getBoundingClientRect()
        .toJSON();
      return {
        bounds,
        stage,
        overlap: text.some(
          (r) =>
            bounds.left < r.right &&
            bounds.right > r.left &&
            bounds.top < r.bottom &&
            bounds.bottom > r.top,
        ),
        width: innerWidth,
        height: innerHeight,
        lip: window.__museum.lipGap,
        calls: window.__museum.drawCalls,
        triangles: window.__museum.triangles,
        ...window.guardParapet,
      };
    });
    const { bounds: b, stage: s } = info;
    assert.ok(
      b.left >= 0 &&
        b.right <= info.width &&
        b.top >= 0 &&
        b.bottom <= info.height,
      JSON.stringify(info),
    );
    assert.ok(
      b.left >= s.left &&
        b.right <= s.right &&
        b.top >= s.top &&
        b.bottom <= s.bottom,
      JSON.stringify(info),
    );
    assert.ok(
      !info.overlap &&
        Math.abs(info.lip - 8) < 0.05 &&
        info.calls > 0 &&
        info.calls < 60 &&
        info.triangles > 0 &&
        info.triangles < 80000 &&
        info.guardTriangles <= 16000 &&
        info.panelOpaque &&
        info.legsTop >= info.railY &&
        info.panelBottom >= b.bottom,
      JSON.stringify(info),
    );
    return info;
  });
  if (/-(1440x900|768x1024|390x844)-/.test(tag))
    await page.screenshot({ path: join(out, tag + ".png") });
  // Audit stabil sesudah crossfade, termasuk navigasi situs dan lift saat ditampilkan.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addScriptTag({ content: axe });
  async function audit(scope) {
    const violations = await page.evaluate(
      async (scope) =>
        (
          await window.axe.run(scope || document, {
            resultTypes: ["violations"],
          })
        ).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      scope,
    );
    assert.deepEqual(violations, []);
  }
  await check("reduced motion", async () => {
    const chest = await page.evaluate(() => window.__museum.chest);
    const before = await page.locator(".mu-scene").screenshot();
    const frames = await page.evaluate(() => window.guardFrames);
    await page.mouse.click(chest.x, chest.y);
    await page.waitForTimeout(350);
    assert.equal(
      await page.evaluate(() => window.guardFrames),
      frames,
      "render berulang saat diam",
    );
    assert.ok(
      before.equals(await page.locator(".mu-scene").screenshot()),
      "piksel panggung berubah setelah klik",
    );
    await page.evaluate(() => scrollTo(0, 24));
    await page.waitForTimeout(150);
    assert.equal(await page.evaluate(() => window.__museum.pose), "write");
  });
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await check("axe halaman", () => audit(null));
  await check("keyboard dan lantai", () => focusAndLift(page));
  await page
    .locator(".mu-floor")
    .nth(1)
    .evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.waitForFunction(() => !document.querySelector(".mu-lift").inert);
  await check("axe lift", () => audit(".mu-lift"));
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(350);
  await check("context lost", async () => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.evaluate(() =>
      document
        .querySelector(".museum-gl")
        .getContext("webgl2")
        .getExtension("WEBGL_lose_context")
        .loseContext(),
    );
    await fallback(page);
  });
}

async function noWebGL(page, check, url, tag) {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type === "webgl2" && this.matches(".museum-gl")) {
        window.deniedMuseum = true;
        return null;
      }
      return get.call(this, type, ...args);
    };
  });
  await page.goto(url);
  await check("hero CSS", async () => {
    await page.waitForFunction(() => window.deniedMuseum);
    await fallback(page);
    const css = await page.locator(".mu-rail").evaluate((rail) => {
      const stage = rail.closest(".mu-scene").getBoundingClientRect();
      const style = getComputedStyle(rail);
      return {
        railY: rail.getBoundingClientRect().top - stage.top,
        height: stage.height,
        panel: style.backgroundColor,
        lip: parseFloat(
          getComputedStyle(rail.querySelector(".mu-rail-lip"))
            .borderBottomWidth,
        ),
      };
    });
    assert.match(css.panel, /^rgb\(/, "panel CSS opak");
    assert.equal(css.lip, 8);
    assert.ok(css.railY / css.height >= 0.66 && css.railY / css.height <= 0.73);
    if (tag.startsWith("id-390x844"))
      await page.screenshot({ path: join(out, tag + ".png") });
    return css;
  });
}

async function routeRace(page, check, url) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  // Tahan frame awal sesudah kanvas dipasang. Font papan kini tidak lagi menahan mount.
  await page.addInitScript(() => {
    const raf = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (callback) => {
      const canvas = document.querySelector(".museum-gl");
      if (!canvas || window.oldMuseum) return raf(callback);
      window.oldMuseum = canvas;
      return raf((time) => {
        window.resumeMuseum = () => callback(time);
      });
    };
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type === "webgl2" && this === window.oldMuseum)
        window.mountedOld = true;
      return get.call(this, type, ...args);
    };
  });
  await page.goto(url);
  await check("keluar sebelum mount lalu kembali", async () => {
    await page.waitForFunction(() => window.resumeMuseum && !window.__museum);
    const link = page
      .locator(
        'footer a[href="/kebijakan-privasi"], footer a[href="/en/privacy-policy"]',
      )
      .first();
    const to = await link.getAttribute("href");
    await link.evaluate((a) => a.click());
    await page.waitForURL((u) => u.pathname === to);
    await page.waitForFunction(
      () => !document.querySelector(".mu-hero")?.getClientRects().length,
    );
    assert.equal(
      await page.evaluate(() => window.oldMuseum?.isConnected),
      false,
      "kanvas kunjungan lama masih terpasang",
    );
    await page.evaluate(() => window.resumeMuseum());
    await page.waitForLoadState("networkidle");
    assert.equal(await page.locator("canvas.museum-gl").count(), 0);
    assert.equal(
      await page.evaluate(() => Boolean(window.mountedOld || window.__museum)),
      false,
    );
    await page.goBack();
    await ready(page);
    assert.equal(await page.locator("canvas.museum-gl").count(), 1);
    assert.equal(
      await page.evaluate(
        () => window.oldMuseum?.isConnected === false && !window.mountedOld,
      ),
      true,
    );
  });
}

try {
  for (const [w, h] of viewports) {
    if (process.env.VIEW && Number(process.env.VIEW) !== w) continue;
    for (const locale of ["id", "en"]) {
      await runCase(w, h, locale, "hero", normal);
      await runCase(w, h, locale, "css", noWebGL);
      await runCase(w, h, locale, "route", routeRace);
    }
    console.log(w + "x" + h + " selesai");
  }
} finally {
  await browser.close();
}
if (results.some((row) => row.checks.some((c) => !c.ok))) process.exitCode = 1;
