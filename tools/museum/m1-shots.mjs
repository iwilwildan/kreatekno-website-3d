// Museum M1: review shots of /tentang (and the EN balcony), per exhibit, for the chat only.
// Full-page captures of this long page repeat tiles in Chromium, so each exhibit (.mu-ex) is captured on its own,
// with the balcony and one floor view with the lift. Reduced motion, so no card is caught mid-reveal.
// Usage: BASE=http://localhost:3200 node tools/museum/m1-shots.mjs OUT
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { BASE, launch } from "../render/lib.mjs";

const OUT = process.argv[2];
if (!OUT) throw new Error("usage: m1-shots.mjs OUT");
mkdirSync(OUT, { recursive: true });
const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 768, height: 1024 },
  { width: 375, height: 812 },
];
const browser = await launch();
for (const [path, tag, sizes] of [
  ["/tentang", "id", VIEWPORTS],
  ["/en/about", "en", [VIEWPORTS[0], VIEWPORTS[2]]],
]) {
  for (const viewport of sizes) {
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    const name = `${tag}-${viewport.width}`;
    await page.screenshot({ path: join(OUT, `${name}-00-balcony.png`) });
    if (tag === "en") {
      await page.close();
      continue;
    }
    // load every lazy image before the element shots
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.7) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
    });
    await page.waitForLoadState("networkidle");
    const count = await page.locator(".mu-ex").count();
    for (let i = 0; i < count; i++) {
      const ex = page.locator(".mu-ex").nth(i);
      await ex.scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);
      await ex.screenshot({
        path: join(
          OUT,
          `${name}-${String(i + 1).padStart(2, "0")}-exhibit.png`,
        ),
      });
    }
    await page
      .locator(".mu-cta")
      .screenshot({ path: join(OUT, `${name}-99-cta.png`) });
    // one floor in the window, with its level sign and the lift
    await page.evaluate(() => {
      const el =
        document.querySelector("[data-floor]:nth-of-type(3)") ||
        document.querySelectorAll("[data-floor]")[2];
      window.scrollTo(0, el.offsetTop);
    });
    await page.waitForTimeout(800);
    await page.screenshot({ path: join(OUT, `${name}-50-floor-lift.png`) });
    console.log(name, count, "exhibits");
    await page.close();
  }
}
await browser.close();
