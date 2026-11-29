// Lab Web Vitals, 3 runs per page and profile, median. Companion to the chrome-devtools-mcp traces (docs/PERF-AUDIT-2026-11.md).
// Usage: node tools/perf-audit/vitals.mjs <outDir> [baseUrl] [runs]
// Headed Chrome (GPU WebGL), cold cache per run (new context), CDP throttling with the DevTools presets.
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const out = path.resolve(process.argv[2] ?? "tools/perf-audit/out");
const base = (process.argv[3] ?? "https://kreatekno-website-3d.vercel.app").replace(/\/$/, "");
const RUNS = Number(process.argv[4] ?? 3);
fs.mkdirSync(path.join(out, "raw"), { recursive: true });

const PAGES = [
  ["home-id", "/"],
  ["home-en", "/en"],
  ["solusi", "/solusi"],
  ["solutions-en", "/en/solutions"],
  ["solusi-hasil", "/solusi/hasil"],
  ["order-grup", "/solusi/order-grup"],
  ["booking-jasa", "/solusi/booking-jasa"],
  ["artikel", "/artikel"],
  ["artikel-admin", "/artikel/pekerjaan-admin-yang-bisa-dikerjakan-ai"],
  ["tentang", "/tentang"],
  ["privasi", "/kebijakan-privasi"],
];
// DevTools presets (front_end/core/sdk/NetworkManager.ts): latency already includes the RTT multiplier.
const NET = {
  "Fast 4G": { latency: 165, downloadThroughput: (9 * 1000 * 1000) / 8, uploadThroughput: (1.5 * 1000 * 1000) / 8 },
  "Slow 4G": { latency: 562.5, downloadThroughput: (1.6 * 1000 * 1000) / 8, uploadThroughput: (750 * 1000) / 8 },
};
const PROFILES = [
  { id: "hp-f4g", mobile: true, net: "Fast 4G", cpu: 4, pages: PAGES },
  { id: "desk", mobile: false, net: null, cpu: 1, pages: PAGES },
  { id: "hp-s4g", mobile: true, net: "Slow 4G", cpu: 4, pages: PAGES.filter(([k]) => k === "home-id") },
];
const only = process.env.PROFILES?.split(",");

const OBSERVE = () => {
  const w = window;
  w.__v = { lcp: null, lcpEl: null, lcpUrl: null, cls: 0, longtasks: [], events: [] };
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) {
      w.__v.lcp = e.startTime;
      w.__v.lcpEl = e.element ? e.element.tagName + (e.element.className ? "." + String(e.element.className).split(" ")[0] : "") : null;
      w.__v.lcpUrl = e.url || null;
    }
  }).observe({ type: "largest-contentful-paint", buffered: true });
  // CLS: largest session window (1 s gap, 5 s cap), as web-vitals does
  let sess = 0, first = 0, last = 0;
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) {
      if (e.hadRecentInput) continue;
      if (sess && e.startTime - last < 1000 && e.startTime - first < 5000) sess += e.value;
      else { sess = e.value; first = e.startTime; }
      last = e.startTime;
      w.__v.cls = Math.max(w.__v.cls, sess);
    }
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) w.__v.longtasks.push([e.startTime, e.duration]);
  }).observe({ type: "longtask", buffered: true });
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) if (e.interactionId) w.__v.events.push([e.name, e.startTime, e.duration]);
  }).observe({ type: "event", buffered: true, durationThreshold: 16 });
};

const median = (a) => {
  const v = a.filter((x) => typeof x === "number" && !Number.isNaN(x)).sort((x, y) => x - y);
  return v.length ? v[Math.floor((v.length - 1) / 2)] : null;
};

const browser = await chromium.launch({ channel: "chrome", headless: false, args: ["--ignore-gpu-blocklist"] });
const all = [];
for (const prof of PROFILES) {
  if (only && !only.includes(prof.id)) continue;
  for (const [key, p] of prof.pages) {
    for (let run = 1; run <= RUNS; run++) {
      const ctx = await browser.newContext(
        prof.mobile
          ? { viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
          : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
      );
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await cdp.send("Network.enable");
      await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
      if (prof.net) await cdp.send("Network.emulateNetworkConditions", { offline: false, ...NET[prof.net] });
      if (prof.cpu > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: prof.cpu });
      const bytes = { total: 0, script: 0, font: 0, image: 0, stylesheet: 0, document: 0, other: 0, count: 0 };
      const types = new Map();
      cdp.on("Network.responseReceived", (e) => types.set(e.requestId, e.type));
      cdp.on("Network.loadingFinished", (e) => {
        const t = (types.get(e.requestId) ?? "other").toLowerCase();
        const k = t in bytes ? t : "other";
        bytes[k] += e.encodedDataLength;
        bytes.total += e.encodedDataLength;
        bytes.count++;
      });
      await page.addInitScript(OBSERVE);
      const t0 = Date.now();
      let err = null;
      try {
        await page.goto(base + p, { waitUntil: "load", timeout: 90_000 });
        // Home: wait for the world (take:live) or the stills fallback (15 s boot limit)
        if (key.startsWith("home"))
          await page
            .waitForFunction(() => performance.getEntriesByName("take:live").length > 0 || document.querySelector("[data-mode]")?.getAttribute("data-mode") === "stills", null, { timeout: 30_000 })
            .catch(() => {});
        await page.waitForTimeout(1500);
        // one tap/click on the H1 (a no-op target): the main thread's response time after load
        const h1 = page.locator("h1").first();
        if (await h1.count()) {
          if (prof.mobile) await h1.tap({ timeout: 5000, force: true }).catch(() => {});
          else await h1.click({ timeout: 5000, force: true }).catch(() => {});
        }
        await page.waitForTimeout(3000);
      } catch (e) {
        err = String(e).slice(0, 300);
      }
      const m = await page
        .evaluate(() => {
          const n = performance.getEntriesByType("navigation")[0];
          const fcp = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? null;
          const mark = (x) => performance.getEntriesByName(x)[0]?.startTime ?? null;
          const v = window.__v;
          const tbt = fcp == null ? null : v.longtasks.filter(([s]) => s >= fcp).reduce((a, [, d]) => a + Math.max(0, d - 50), 0);
          const inp = v.events.reduce((a, [, , d]) => Math.max(a, d), 0) || null;
          return {
            ttfb: n?.responseStart ?? null,
            fcp,
            lcp: v.lcp,
            lcpEl: v.lcpEl,
            lcpUrl: v.lcpUrl,
            cls: v.cls,
            tbt,
            longest: v.longtasks.reduce((a, [, d]) => Math.max(a, d), 0),
            inp,
            dcl: n?.domContentLoadedEventEnd ?? null,
            load: n?.loadEventEnd ?? null,
            takeImported: mark("take:imported"),
            takeLive: mark("take:live"),
            heapMB: performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) : null,
            dom: document.getElementsByTagName("*").length,
            mode: document.querySelector("[data-mode]")?.getAttribute("data-mode") ?? null,
          };
        })
        .catch((e) => ({ evalError: String(e).slice(0, 200) }));
      const row = { profile: prof.id, page: key, path: p, run, wallMs: Date.now() - t0, err, ...m, bytes };
      all.push(row);
      fs.writeFileSync(path.join(out, "raw", `${prof.id}-${key}-r${run}.json`), JSON.stringify(row, null, 2));
      console.log(`${prof.id} ${key} r${run} lcp=${row.lcp?.toFixed?.(0)} cls=${row.cls?.toFixed?.(3)} tbt=${row.tbt?.toFixed?.(0)} inp=${row.inp} live=${row.takeLive?.toFixed?.(0)} kb=${(bytes.total / 1024).toFixed(0)} ${err ?? ""}`);
      await ctx.close();
    }
  }
}
await browser.close();

const groups = new Map();
for (const r of all) {
  const k = `${r.profile}|${r.page}`;
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push(r);
}
const summary = [...groups].map(([k, rs]) => {
  const [profile, page] = k.split("|");
  const f = (x) => median(rs.map((r) => r[x]));
  const b = (x) => median(rs.map((r) => r.bytes[x]));
  return {
    profile, page, runs: rs.length,
    ttfb: f("ttfb"), fcp: f("fcp"), lcp: f("lcp"), cls: f("cls"), tbt: f("tbt"), longest: f("longest"), inp: f("inp"),
    load: f("load"), takeImported: f("takeImported"), takeLive: f("takeLive"), heapMB: f("heapMB"), dom: f("dom"),
    kbTotal: b("total") / 1024, kbScript: b("script") / 1024, kbFont: b("font") / 1024, kbImage: b("image") / 1024,
    kbCss: b("stylesheet") / 1024, requests: b("count"),
    lcpEl: rs.map((r) => r.lcpEl).join(" / "), modes: rs.map((r) => r.mode).join(" / "), lcpUrl: rs[0].lcpUrl, errors: rs.filter((r) => r.err).length,
  };
});
const prev = fs.existsSync(path.join(out, "summary.json")) ? JSON.parse(fs.readFileSync(path.join(out, "summary.json"))) : [];
const merged = [...prev.filter((s) => !summary.some((n) => n.profile === s.profile && n.page === s.page)), ...summary];
fs.writeFileSync(path.join(out, "summary.json"), JSON.stringify(merged, null, 2));
console.log("summary ->", path.join(out, "summary.json"));
