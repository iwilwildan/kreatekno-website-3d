// Requests in a saved trace: url, type, encoded bytes, start/end (ms from nav), render-blocking. Usage: node net-from-trace.mjs <trace.json.gz> [top]
import fs from "node:fs"; import zlib from "node:zlib";
const [f, top = 25] = process.argv.slice(2);
const ev = JSON.parse(zlib.gunzipSync(fs.readFileSync(f))).traceEvents;
const nav = ev.find((e) => e.name === "navigationStart")?.ts ?? 0;
const R = new Map();
for (const e of ev) {
  const d = e.args?.data; if (!d?.requestId) continue;
  const r = R.get(d.requestId) ?? {}; R.set(d.requestId, r);
  if (e.name === "ResourceSendRequest") Object.assign(r, { url: d.url, start: (e.ts - nav) / 1000, blocking: d.renderBlocking, prio: d.priority });
  if (e.name === "ResourceReceiveResponse") Object.assign(r, { mime: d.mimeType, status: d.statusCode, cache: (d.headers ?? []).find?.((h) => /cache-control/i.test(h.name))?.value });
  if (e.name === "ResourceFinish") Object.assign(r, { bytes: d.encodedDataLength, end: (e.ts - nav) / 1000 });
}
const rows = [...R.values()].filter((r) => r.url && r.bytes != null);
console.log("requests", rows.length, "total KB", (rows.reduce((a, r) => a + r.bytes, 0) / 1024).toFixed(0));
const byMime = {}; for (const r of rows) byMime[r.mime] = (byMime[r.mime] ?? 0) + r.bytes;
console.log("by mime KB", Object.fromEntries(Object.entries(byMime).map(([k, v]) => [k, +(v / 1024).toFixed(0)])));
for (const r of rows.sort((a, b) => b.bytes - a.bytes).slice(0, +top))
  console.log(`${(r.bytes / 1024).toFixed(0).padStart(5)} KB ${r.start.toFixed(0).padStart(5)}-${r.end.toFixed(0).padStart(5)} ms ${r.blocking ?? ""} ${r.status} ${r.cache ?? "-"} ${r.url.replace("https://kreatekno-website-3d.vercel.app", "").slice(0, 90)}`);
