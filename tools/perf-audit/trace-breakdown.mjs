// Main-thread breakdown of a saved DevTools trace (.json.gz): long tasks, time by event name, and JS self time per
// function (from the CPU profile samples), optionally between two user-timing marks.
// Usage: node tools/perf-audit/trace-breakdown.mjs <trace.json.gz> [fromMark] [toMark]
import fs from "node:fs";
import zlib from "node:zlib";

const [file, fromMark, toMark] = process.argv.slice(2);
let buf = fs.readFileSync(file);
if (file.endsWith(".gz")) buf = zlib.gunzipSync(buf);
const json = JSON.parse(buf.toString());
const ev = Array.isArray(json) ? json : json.traceEvents;

const threadName = new Map();
for (const e of ev) if (e.name === "thread_name") threadName.set(`${e.pid}:${e.tid}`, e.args.name);
// the renderer main thread of the page: the one with the most RunTask time
const runTime = new Map();
for (const e of ev) if (e.ph === "X" && e.name === "RunTask" && threadName.get(`${e.pid}:${e.tid}`) === "CrRendererMain") {
  const k = `${e.pid}:${e.tid}`;
  runTime.set(k, (runTime.get(k) ?? 0) + e.dur);
}
const main = [...runTime].sort((a, b) => b[1] - a[1])[0][0];
const onMain = (e) => `${e.pid}:${e.tid}` === main;

const navStart = ev.find((e) => e.name === "navigationStart" && onMain(e))?.ts ?? ev.find((e) => e.name === "navigationStart")?.ts;
const marks = {};
for (const e of ev) if ((e.cat ?? "").includes("blink.user_timing") && e.name.startsWith("take:") && !(e.name in marks)) marks[e.name] = e.ts;
const lo = fromMark ? marks[fromMark] : navStart;
const hi = toMark ? marks[toMark] : Infinity;
const ms = (us) => +(us / 1000).toFixed(0);
console.log("marks (ms from nav):", Object.fromEntries(Object.entries(marks).map(([k, v]) => [k, ms(v - navStart)])));
console.log(`window: ${fromMark ?? "nav"} -> ${toMark ?? "end"}`);

const tasks = ev.filter((e) => onMain(e) && e.ph === "X" && e.name === "RunTask" && e.ts >= lo && e.ts <= hi);
const long = tasks.filter((t) => t.dur > 50_000);
console.log(`tasks ${tasks.length}, long ${long.length}, long total ${ms(long.reduce((a, t) => a + t.dur, 0))} ms, blocking ${ms(long.reduce((a, t) => a + t.dur - 50_000, 0))} ms`);
console.log("top long tasks (start ms, dur ms):", long.sort((a, b) => b.dur - a.dur).slice(0, 8).map((t) => [ms(t.ts - navStart), ms(t.dur)]));

const byName = new Map();
for (const e of ev) if (onMain(e) && e.ph === "X" && e.ts >= lo && e.ts <= hi && e.name !== "RunTask" && e.dur > 0)
  byName.set(e.name, (byName.get(e.name) ?? 0) + e.dur);
console.log("time by event (inclusive, ms):", [...byName].sort((a, b) => b[1] - a[1]).slice(0, 14).map(([n, d]) => `${n} ${ms(d)}`).join(" | "));

// CPU profile: self time per function
const nodes = new Map();
let samples = [], deltas = [], startTime = 0;
for (const e of ev) {
  if (e.name === "Profile" && e.args?.data?.startTime) startTime = e.args.data.startTime;
  if (e.name !== "ProfileChunk") continue;
  const c = e.args?.data?.cpuProfile;
  for (const n of c?.nodes ?? []) nodes.set(n.id, n);
  samples = samples.concat(c?.samples ?? []);
  deltas = deltas.concat(e.args.data.timeDeltas ?? []);
}
if (samples.length) {
  const self = new Map();
  let t = startTime;
  for (let i = 0; i < samples.length; i++) {
    t += deltas[i] ?? 0;
    if (t < lo || t > hi) continue;
    const n = nodes.get(samples[i]);
    const cf = n?.callFrame;
    if (!cf || ["(idle)", "(program)", "(root)"].includes(cf.functionName)) continue;
    const url = (cf.url ?? "").split("/").pop();
    const k = `${cf.functionName || "(anon)"} ${url}:${cf.lineNumber + 1}:${cf.columnNumber + 1}`;
    self.set(k, (self.get(k) ?? 0) + (deltas[i + 1] ?? deltas[i] ?? 0));
  }
  const byUrl = new Map();
  for (const [k, v] of self) { const u = k.split(" ")[1].split(":")[0] || "(native)"; byUrl.set(u, (byUrl.get(u) ?? 0) + v); }
  console.log("JS self time by script (ms):", [...byUrl].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([u, d]) => `${u} ${ms(d)}`).join(" | "));
  console.log("JS self time top functions (ms):");
  for (const [k, d] of [...self].sort((a, b) => b[1] - a[1]).slice(0, 15)) console.log(`  ${ms(d)}  ${k}`);
}
