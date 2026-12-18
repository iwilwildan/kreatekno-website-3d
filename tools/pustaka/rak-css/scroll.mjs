// Compare the pre-migration snapshot served by preview.mjs with a production build.
// BASE=http://localhost:3300 node tools/pustaka/rak-css/scroll.mjs
// Measure animation frame intervals, not presentation times on a physical device.
import assert from "node:assert/strict";
import { launch } from "../../render/lib.mjs";

const before = process.env.BEFORE || "http://127.0.0.1:3377";
const after = process.env.BASE || "http://localhost:3300";
const browser = await launch({ gpu: true });

async function sample(width, height, dpr, old) {
  const phone = width <= 760;
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: dpr,
    hasTouch: phone,
    isMobile: phone,
  });
  try {
    await page.goto(old ? before + "/artikel?rak=3d" : after + "/artikel");
    await page.waitForFunction(() => window.__pustaka?.ready);
    if (old)
      await page.waitForSelector(
        '.p6-controls [value="3d"][aria-pressed=true]',
      );
    await page.evaluate(async () => {
      await document.fonts.ready;
      const top = document
        .querySelector(".rak-buku")
        .getBoundingClientRect().top;
      window.scrollBy({ top: top + 4, behavior: "instant" });
    });
    await page.waitForTimeout(500);
    const result = await page.evaluate(async () => {
      const hero = document.querySelector(".pustaka-hero");
      const shelf = document.querySelector(".rak-buku");
      const start = scrollY;
      const top = shelf.getBoundingClientRect().top;
      if (hero.getBoundingClientRect().bottom > 0 || Math.abs(top + 4) > 1)
        throw Error("Cannot isolate the shelf from the hero");
      const intervals = [];
      const draws = new Set();
      // Two identical 144 px round trips. Warm up for half a second first.
      let previous;
      for (let i = -30; i <= 180; i++) {
        const time = await new Promise((resolve) =>
          requestAnimationFrame(resolve),
        );
        if (i > 0) {
          intervals.push(time - previous);
          draws.add(window.__pustaka.drawCalls);
        }
        previous = time;
        const dy = Math.round(72 * (1 - Math.cos((i * Math.PI) / 45)));
        window.scrollTo({ top: start + dy, behavior: "instant" });
        if (Math.abs(scrollY - start - dy) > 1)
          throw Error("Scroll position mismatch");
      }
      return { intervals, calls: [...draws], top };
    });
    assert.deepEqual(result.calls, [old ? 6 : 0]);
    return result;
  } finally {
    await page.close();
  }
}

try {
  for (const viewport of [
    [1440, 900, 1],
    [390, 844, 2],
  ]) {
    const runs = { webgl: [], css: [] };
    // Alternate the order to limit the impact of cold starts and thermal drift.
    for (const old of [true, false, false, true, true, false]) {
      const run = await sample(...viewport, old);
      runs[old ? "webgl" : "css"].push(run);
    }
    for (const [mode, samples] of Object.entries(runs)) {
      const frames = samples.flatMap((s) => s.intervals).sort((a, b) => a - b);
      const percentile = (p) =>
        +frames[Math.ceil(frames.length * p) - 1].toFixed(2);
      console.log(
        JSON.stringify({
          viewport,
          mode,
          calls: samples[0].calls[0],
          frames: frames.length,
          medianMs: percentile(0.5),
          p95Ms: percentile(0.95),
          over33ms: frames.filter((ms) => ms > 33.34).length,
        }),
      );
    }
  }
} finally {
  await browser.close();
}
