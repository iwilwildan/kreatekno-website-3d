// For chrome-devtools-mcp evaluate_script (sourcePath): after the page settles, count WebGL draw calls and
// setSize-driven canvas resizes during 3 s without input. Audit T4 (docs/PERF-AUDIT-2026-11.md).
async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  scrollTo(0, 0);
  await wait(9000);
  const c = document.querySelector("canvas");
  if (!c) return { canvas: null };
  const P = WebGL2RenderingContext.prototype;
  const orig = { de: P.drawElements, da: P.drawArrays, di: P.drawElementsInstanced, vp: P.viewport, cl: P.clear };
  let clears = 0;
  P.clear = function (...a) { clears++; return orig.cl.apply(this, a); };
  let draws = 0;
  P.drawElements = function (...a) { draws++; return orig.de.apply(this, a); };
  P.drawArrays = function (...a) { draws++; return orig.da.apply(this, a); };
  P.drawElementsInstanced = function (...a) { draws++; return orig.di.apply(this, a); };
  let resizes = 0;
  const desc = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, "width");
  Object.defineProperty(c, "width", { configurable: true, get() { return desc.get.call(this); }, set(v) { resizes++; desc.set.call(this, v); } });
  await wait(3000);
  Object.assign(P, { drawElements: orig.de, drawArrays: orig.da, drawElementsInstanced: orig.di, clear: orig.cl });
  delete c.width;
  return { path: location.pathname, canvas: [c.width, c.height], innerWidth, dpr: devicePixelRatio, drawCallsIn3sIdle: draws, clearsIn3s: clears, widthSetsIn3s: resizes };
}
