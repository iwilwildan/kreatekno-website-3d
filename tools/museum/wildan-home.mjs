// Museum M0: baseline of Wildan on Home before cast/wildan.ts is split into helpers shared with the museum guard.
// Renders the canvas at the keyframe holds where Wildan is on screen (K8 seated at the laptop, K9.1 leaving the
// meeting room, K11 at the COMPANY door, K12 teaching) in pc and hp, and writes OUT/<fmt>_<key>.png plus
// OUT/home.json (SHA-256 of every PNG, draw calls, triangles). Compare two runs: identical hashes, or else the
// share of pixels that differ by more than 8/255 (tolerance 0.1%, like solusi-baseline).
// Keep OUT outside the repo (renders are shown in chat only).
// Usage: BASE=http://localhost:3200 node tools/museum/wildan-home.mjs record OUT
//        node tools/museum/wildan-home.mjs compare A B
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { BASE, launch, open, waitWorld, writeDataUrl } from "../render/lib.mjs";

const KEYS = ["K8", "K9.1", "K11", "K12"];
const VP = {
  pc: { width: 1280, height: 720 },
  hp: { width: 450, height: 800 },
};
const [command, ...rest] = process.argv.slice(2);

if (command === "compare") {
  const [a, b] = rest;
  const A = JSON.parse(readFileSync(join(a, "home.json"), "utf8")),
    B = JSON.parse(readFileSync(join(b, "home.json"), "utf8"));
  let ok = true;
  for (const shot of Object.keys(A)) {
    const x = A[shot],
      y = B[shot];
    if (!y) {
      ok = false;
      console.log("HILANG ", shot);
      continue;
    }
    const sameStats = x.calls === y.calls && x.triangles === y.triangles;
    if (x.sha256 === y.sha256 && sameStats) {
      console.log("identik", shot);
      continue;
    }
    // pixel share over 8/255, measured with Pillow (same as the other baselines' tolerance)
    const share = Number(
      execFileSync("python", [
        "-c",
        "import sys;from PIL import Image,ImageChops;a=Image.open(sys.argv[1]).convert('RGB');b=Image.open(sys.argv[2]).convert('RGB');d=ImageChops.difference(a,b).convert('L');h=d.histogram();print(sum(h[9:])/sum(h)*100)",
        join(a, `${shot}.png`),
        join(b, `${shot}.png`),
      ]).toString(),
    );
    const pass = sameStats && share <= 0.1;
    ok &&= pass;
    console.log(
      pass ? "toleran" : "BEDA   ",
      shot,
      `${share.toFixed(3)}% piksel > 8/255`,
      sameStats
        ? ""
        : JSON.stringify({
            before: [x.calls, x.triangles],
            after: [y.calls, y.triangles],
          }),
    );
  }
  console.log(ok ? "SAMA DALAM TOLERANSI" : "ADA PERBEDAAN");
  process.exit(ok ? 0 : 1);
}

if (command !== "record" || !rest[0])
  throw new Error("usage: wildan-home.mjs record OUT | compare A B");
const OUT = rest[0];
mkdirSync(OUT, { recursive: true });
const browser = await launch();
const result = {};
for (const [fmt, vp] of Object.entries(VP))
  for (const k of KEYS) {
    const { page, errors } = await open(
      browser,
      `${BASE}/?shot&fmt=${fmt}&k=${k}`,
      vp,
    );
    await waitWorld(page);
    const shot = `${fmt}_${k}`;
    const url = await page.evaluate(() => window.__world.canvasPNG());
    writeDataUrl(join(OUT, `${shot}.png`), url);
    const s = await page.evaluate(async () => {
      window.__world.world.redraw();
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r)),
      );
      return window.__world.world.stats();
    });
    result[shot] = {
      sha256: createHash("sha256")
        .update(Buffer.from(url.split(",")[1], "base64"))
        .digest("hex"),
      calls: s.calls,
      triangles: s.triangles,
    };
    console.log(
      shot,
      result[shot].sha256.slice(0, 16),
      s.calls,
      s.triangles,
      errors,
    );
    await page.close();
  }
await browser.close();
writeFileSync(join(OUT, "home.json"), JSON.stringify(result, null, 2));
