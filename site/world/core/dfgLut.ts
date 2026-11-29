// three r186 keeps one DFG LUT texture ("DFG_LUT") for every PBR material, at module level. Each renderer that
// uploads it adds a `dispose` listener to it, and renderer.dispose() does not remove that listener, so every world
// that ever mounted stays reachable from the texture: gl context, canvas and the whole scene (perf audit T1,
// docs/PERF-AUDIT-2026-11.md). Disposing the LUT after renderer.dispose() runs every renderer's listener, which
// removes it; renderers still alive upload the 16×16 texture again on their next frame. three r187 fixes this in
// renderer.dispose() itself; the release then only costs that small re-upload.
import type * as THREE from "three";

// A set: a production heap (29 Nov 2026) held two LUTs with different prototypes, so three ran as two instances.
const luts = new Set<THREE.Texture>();

/**
 * Finds the LUT through the uniforms of a PBR material this renderer has drawn. Call it at the start of dispose(),
 * before the materials are disposed (that drops their uniforms).
 */
export function noteDFGLUT(renderer: THREE.WebGLRenderer, scene: THREE.Object3D) {
  let found = false;
  scene.traverse((o) => {
    if (found) return;
    const mats = (o as THREE.Mesh).material;
    if (!mats) return;
    for (const m of Array.isArray(mats) ? mats : [mats]) {
      const u = (renderer.properties.get(m) as { uniforms?: { dfgLUT?: { value?: THREE.Texture | null } } }).uniforms;
      if (u?.dfgLUT?.value) {
        luts.add(u.dfgLUT.value);
        found = true;
        return;
      }
    }
  });
}

/** Drops the listeners every renderer left on the LUTs found so far. Call it after renderer.dispose(). */
export function releaseDFGLUT() {
  for (const lut of luts) lut.dispose();
}
