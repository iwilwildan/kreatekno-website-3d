import * as THREE from "three";
import { applyPenjagaPose, penjagaGlance, penjagaWritingArm, PENJAGA_POSES } from "../cast/penjagaPose";
import { buildWildanPenjaga } from "../cast/wildanPenjaga";
import { noteDFGLUT, releaseDFGLUT } from "../core/dfgLut";
import { applyCamera, heroCameraTarget, LIP_Y, pinHeroLip } from "../meja/kamera";
import { createTokoh } from "../meja/tokoh";
import { buildMuseum } from "../sets/museum";

export type MuseumStage = "canvas" | "import" | "font" | "context" | "build" | "compile" | "first frame" | "ready";

export function mountMuseum(
  canvas: HTMLCanvasElement,
  stage: HTMLElement,
  label: string,
  advance: (stage: MuseumStage) => void,
  report: (stage: MuseumStage, error: unknown) => void,
  fail: (error: unknown) => void,
) {
  advance("context");
  let creationError = "";
  const noteCreationError = (event: Event) => {
    creationError ||= (event as WebGLContextEvent).statusMessage;
  };
  canvas.addEventListener("webglcontextcreationerror", noteCreationError);
  let context: WebGL2RenderingContext | null;
  try {
    context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "high-performance" });
    if (!context) {
      report("context", new Error(creationError || "WebGL2 high-performance unavailable"));
      context = canvas.getContext("webgl2", { alpha: true, antialias: false });
    }
  } finally {
    canvas.removeEventListener("webglcontextcreationerror", noteCreationError);
  }
  if (!context) throw new Error(creationError || "WebGL2 unavailable");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: context.getContextAttributes()?.antialias,
  });
  const release: Array<() => void> = [];
  try {
    return startMuseum(renderer, context, canvas, stage, label, advance, report, fail, release);
  } catch (error) {
    release.reverse().forEach((dispose) => dispose());
    renderer.dispose();
    throw error;
  }
}

function startMuseum(
  renderer: THREE.WebGLRenderer,
  gl: WebGL2RenderingContext,
  canvas: HTMLCanvasElement,
  stage: HTMLElement,
  label: string,
  advance: (stage: MuseumStage) => void,
  report: (stage: MuseumStage, error: unknown) => void,
  fail: (error: unknown) => void,
  release: Array<() => void>,
) {
  advance("build");
  renderer.setClearColor(0, 0);
  renderer.setScissorTest(true);
  let shaderFailure: Error | undefined;
  renderer.debug.onShaderError = (gl, program, vertex, fragment) => {
    const logs = [gl.getProgramInfoLog(program), gl.getShaderInfoLog(vertex), gl.getShaderInfoLog(fragment)].filter(
      Boolean,
    );
    shaderFailure = new Error(`Shader link failed${logs.length ? `\n${logs.join("\n")}` : ""}`);
    throw shaderFailure;
  };
  const [maxWidth, maxHeight] = gl.getParameter(gl.MAX_VIEWPORT_DIMS) as Int32Array;
  const maxBuffer = gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) as number;
  const scene = new THREE.Scene();
  const set = buildMuseum(label);
  release.push(set.dispose);
  scene.add(set.group);
  scene.add(new THREE.HemisphereLight("#f1eaff", "#948aa9", 1.45));
  const key = new THREE.DirectionalLight("#fff1e3", 1.55);
  key.position.set(-3, 5, 5);
  const rim = new THREE.DirectionalLight("#cec6ff", 3.1);
  rim.position.set(3, 3, -4);
  const fill = new THREE.DirectionalLight("#cbdcff", 0.85);
  fill.position.set(4, 1, 3);
  scene.add(key, rim, fill);
  const start = performance.now();
  const guard = buildWildanPenjaga({ saver: innerWidth <= 760 || renderer.capabilities.maxTextureSize < 1024 });
  release.push(guard.dispose);
  const buildMs = Math.round(performance.now() - start);
  const scale = 1.82;
  guard.mesh.scale.setScalar(scale);
  // Telapak berada di balik bibir balkon, masih di dalam scissor kamera HP dan desktop.
  guard.mesh.position.set(1.95, 0.24, -2.85);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const poses = { ...PENJAGA_POSES, glance: penjagaGlance };
  const defaultPose = () => (reduced.matches ? "write" : "glance");
  applyPenjagaPose(guard, poses[defaultPose()]);
  scene.add(guard.mesh);
  guard.springs?.reset();
  const writingArm = penjagaWritingArm(guard);
  const writeDelay = () => 6 + Math.random() * 4;
  const writeDuration = 2.5;
  let cycleTime = 0;
  let nextWrite = writeDelay();
  const tokoh = createTokoh<keyof typeof poses>(guard, poses, scale, defaultPose(), (member, pose, face) => {
    const writingTime = pose === poses.write ? Math.max(0, cycleTime - nextWrite) : 0;
    applyPenjagaPose(member, pose, face, writingTime);
    writingArm.capture();
  });
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  const hero = stage.closest<HTMLElement>(".mu-hero")!;
  const lip = new THREE.Vector3();
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const mouse = { x: 0, y: 0, active: false };
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let raf = 0;
  let dirty = true;
  let ready = false;
  let last = 0;
  const stats = {
    buildMs,
    drawCalls: 0,
    triangles: 0,
    lipGap: 0,
    get pose() {
      return tokoh.pose;
    },
    get hit() {
      return tokoh.hit;
    },
    get chest() {
      return tokoh.chestOnScreen(stage.getBoundingClientRect(), camera);
    },
  };
  function hits(x: number, y: number) {
    if (!ready || reduced.matches) return false;
    const r = stage.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(guard.mesh, false)[0];
    if (!hit) return false;
    return !ray.intersectObjects(set.railing, false).some((obstacle) => obstacle.distance < hit.distance);
  }
  function move(event: PointerEvent) {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    mouse.active = event.pointerType === "mouse" && fine.matches;
    stage.style.cursor = mouse.active && hits(mouse.x, mouse.y) ? "pointer" : "";
  }
  function leave() {
    mouse.active = false;
    stage.style.cursor = "";
  }
  function click(event: MouseEvent) {
    if (event.button !== 0 || !hits(event.clientX, event.clientY)) return;
    tokoh.act([["click", 0.85]], false);
    tokoh.poke(event.clientX, stage.getBoundingClientRect(), camera);
    restartCycle();
  }
  function guide() {
    restartCycle();
    tokoh.act(
      [
        ["look", 0.85],
        ["point", 1.35],
      ],
      reduced.matches,
    );
  }
  function restartCycle() {
    cycleTime = 0;
    nextWrite = writeDelay();
    tokoh.setBase(defaultPose());
  }
  function motionChange() {
    restartCycle();
    tokoh.reset();
    leave();
    invalidate();
  }
  function visibilityChange() {
    cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
    leave();
    if (!document.hidden) invalidate();
  }
  function invalidate() {
    dirty = true;
    if (!raf && !document.hidden) raf = requestAnimationFrame(frame);
  }
  function frame(now: number) {
    raf = 0;
    try {
      draw(now);
    } catch (error) {
      fail(error);
    }
  }
  function draw(now: number) {
    if (document.hidden) return;
    if (!dirty && now - last < 1000 / 30 - 0.5) {
      raf = requestAnimationFrame(frame);
      return;
    }
    const r = stage.getBoundingClientRect();
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (r.bottom <= 0 || r.top >= h || !r.width || !r.height || !w || !h) {
      // Kelima lantai memakai HTML. Saat pengunjung berada di sana, seluruh pekerjaan GPU berhenti.
      canvas.style.visibility = "hidden";
      last = 0;
      return;
    }
    const dpr = Math.min(
      devicePixelRatio,
      innerWidth <= 760 ? 1.5 : 2,
      maxWidth / w,
      maxHeight / h,
      maxBuffer / w,
      maxBuffer / h,
    );
    if (
      renderer.getPixelRatio() !== dpr ||
      canvas.width !== Math.floor(w * dpr) ||
      canvas.height !== Math.floor(h * dpr)
    ) {
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
    }
    if (dirty) {
      // Saat scissor bergeser, hapus juga piksel di posisi panggung sebelumnya.
      renderer.setScissor(0, 0, w, h);
      renderer.clear();
      const compact = matchMedia("(max-width: 900px)").matches;
      applyCamera(camera, heroCameraTarget(r.height, compact), r.width / r.height);
      pinHeroLip(camera, r.width, r.height);
      set.frame(camera, r.width, r.height, compact);
    }
    const y = Math.max(0, h - r.bottom);
    renderer.setScissor(r.left, y, r.width, Math.min(h, h - r.top) - y);
    renderer.setViewport(r.left, h - r.bottom, r.width, r.height);
    // Jaga tempo pose ketika render melambat. Pegas punya batas substep sendiri.
    const dt = reduced.matches || !last ? 0 : Math.min((now - last) / 1000, 0.2);
    if (!reduced.matches && !tokoh.queued && !tokoh.hit) {
      cycleTime += dt;
      if (cycleTime >= nextWrite + writeDuration) restartCycle();
      else if (cycleTime >= nextWrite) tokoh.setBase("write");
    }
    const restore = tokoh.update(now / 1000, dt, {
      first: !ready,
      reduced: reduced.matches,
      camera,
      rect: r,
      finePointer: fine.matches,
      steadyArms: true,
      smoothHeadFollow: true,
      mouse: { ...mouse, active: mouse.active && tokoh.base === "glance" && !tokoh.queued },
    });
    const restorePen = writingArm.apply(!ready || reduced.matches ? 1 : 1 - Math.exp(-dt * 9));
    if (!ready) advance("compile");
    try {
      // Program baru dikompilasi secara lazy oleh Three saat render ini.
      renderer.render(scene, camera);
    } catch (error) {
      if (ready || error !== shaderFailure || !set.lampLight.parent) throw error;
      // Coba kombinasi cahaya Pustaka jika driver gagal mengompilasi varian dengan point light.
      report("compile", error);
      set.lampLight.removeFromParent();
      renderer.render(scene, camera);
    } finally {
      restorePen();
      restore();
    }
    if (dirty) canvas.style.visibility = "";
    if (!ready) {
      advance("first frame");
      if (gl.isContextLost()) throw new Error("WebGL context lost during first frame");
      if (!renderer.info.render.calls) throw new Error("WebGL did not draw the Museum");
      const error = gl.getError();
      if (error !== gl.NO_ERROR) throw new Error(`WebGL error 0x${error.toString(16)} during first frame`);
      canvas.classList.add("is-ready");
      hero.classList.add("museum-world-ready");
      advance("ready");
    }
    if (!ready || dirty) {
      lip.set(camera.position.x, LIP_Y, 0).project(camera);
      Object.assign(stats, {
        drawCalls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        lipGap: ((lip.y + 1) * r.height) / 2,
      });
      if (!ready) Object.assign(window, { __museum: stats });
    }
    ready = true;
    dirty = false;
    last = now;
    if (!reduced.matches) raf = requestAnimationFrame(frame);
  }
  const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(invalidate);
  observer?.observe(stage);
  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerleave", leave);
  stage.addEventListener("click", click);
  hero.addEventListener("museum-guide", guide);
  addEventListener("scroll", invalidate, { passive: true });
  addEventListener("resize", invalidate);
  document.addEventListener("visibilitychange", visibilityChange);
  if (reduced.addEventListener) reduced.addEventListener("change", motionChange);
  else reduced.addListener(motionChange);
  invalidate();
  return {
    drawSign(font: string) {
      set.drawSign(font);
      invalidate();
    },
    dispose() {
      hero.classList.remove("museum-world-ready");
      canvas.classList.remove("is-ready");
      cancelAnimationFrame(raf);
      observer?.disconnect();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("click", click);
      hero.removeEventListener("museum-guide", guide);
      leave();
      removeEventListener("scroll", invalidate);
      removeEventListener("resize", invalidate);
      document.removeEventListener("visibilitychange", visibilityChange);
      if (reduced.removeEventListener) reduced.removeEventListener("change", motionChange);
      else reduced.removeListener(motionChange);
      noteDFGLUT(renderer, scene);
      tokoh.dispose();
      set.dispose();
      renderer.dispose();
      releaseDFGLUT();
      delete (window as Window & { __museum?: unknown }).__museum;
    },
  };
}
