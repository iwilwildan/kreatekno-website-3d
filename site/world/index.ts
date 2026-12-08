// The Home world: renderer, sets, light and the take, mounted into a host element by the page.
// The page owns the scroll and the HTML copy; the world owns the canvas and tells the page, per rendered frame,
// where each anchor (copy surface) is on screen. Loaded with import() after the page is visible.
import * as THREE from "three";
import { applyAO, encodeMap, loadAO, type AoTarget } from "./core/ao";
import { projectAnchor, quadVisible, rectAnchor, screenToBox, type Anchor, type Quad } from "./core/anchors";
import { createKit, disposeTree, type Kit } from "./core/kit";
import { noteDFGLUT, releaseDFGLUT } from "./core/dfgLut";
import { createLight } from "./core/light";
import { clamp01, ease, formatT, segmentStart, smoothstep } from "./core/segments";
import { createWhipBlur } from "./core/whipBlur";
import type { CastMember } from "./cast/member";
import type { LobbyCastName } from "./cast/lobbyCast";
import type { Pose } from "./cast/poses";
import { dampStep } from "./motion/damp";
import { createCompanyFront, layoutStep, LAYOUT_STEPS, type CompanyFront } from "./sets/companyFront";
import { createCounterProps, HANDS_PITCH } from "./sets/counterProps";
import { buildShop, panelFace, rowMaterials } from "./sets/shop";
import { KREATEKNO, SHOPS } from "./sets/rowLayout";
import { buildSky } from "./sets/sky";
import { billboardFace, buildStreet } from "./sets/street";
import type { KeyName } from "./takes/home/data";
import {
  cameraAt,
  craneAt,
  followDoorClock,
  heruAt,
  heruClock,
  heruGate,
  KEYS,
  keyP,
  poseHeru,
  roomInView,
  TAKE_SCREENS,
  whipTarget,
  deskWhipTarget,
  inDesksAgain,
  type HeruState,
} from "./takes/home";
import { k3View, k4View, setSafeTop } from "./takes/home/counter";
import { B5, b5Relax, K42_PASS, panelArrivals } from "./takes/home/outside";
import {
  copyStopAt,
  DOOR_GATES,
  DOOR_OPEN,
  LOBBY_MARKS,
  LOBBY_START,
  lobbyAnchors,
  lobbyCopyFade,
} from "./takes/home/lobby";
import { LOBBY, lx } from "./sets/lobbyLayout";
import {
  B9,
  exitCameraLimit,
  exitCameraOpen,
  PLAQUE_GATE,
  plaqueAnchors,
  plaqueCopyFade,
  plaqueStopAt,
} from "./takes/home/beat9";
import { B12, INTO, intoX, practiceAnchor, practiceAt, practiceCopyFade } from "./takes/home/beat12";
import type { Classroom } from "./sets/classroom";
import { B15, epilogueFade, nightAt } from "./takes/home/beat15";
import { buildNight } from "./sets/night";
import type { Holograms } from "./sets/holograms";
import { classFrame, classSeat } from "./sets/classLayout";
import { turnStride, walkPose } from "./cast/walk";
import { roomFrame } from "./sets/companyFront";
import { deskAnchors, deskCopyFade, deskReadAt, deskReadWhip, fitDeskToView, type DeskCopy } from "./takes/home/desks";
import type { Lobby } from "./sets/lobby";
import { SEG } from "./takes/home/timing";
import {
  BT,
  BT2,
  exitFollowZ,
  kreLeafFor,
  LOBBY_PACE,
  LT,
  OUT_BACK_GATE,
  outsideState,
  poseOutside,
  poseWildanOut,
  rightLeaf,
  rushPace,
  wildanReach,
  scrollClock,
  stepOutClock,
  wildanStride,
} from "./takes/home/outsideCast";
import { followClock, PACE } from "./takes/home/heru";
import type { Row } from "./sets/row";
import {
  B4_SECONDS,
  beat4Clock,
  beatAt,
  dewiCloseHand,
  dewiPose3,
  heru3Clock,
  phase4,
  poseHeru3,
  type Beat3,
} from "./takes/home/counterCast";

/** Inertia of the camera on the scroll: critically damped, ω = 2 / smoothing time (±0.25 s). */
const OMEGA = 8;
/** Screens per second at most the camera catches up with the scroll after waiting for Heru at the door (issue #10). */
const CATCH_UP = 2;
/**
 * Screens per second² it speeds up and slows down by while it catches up (17 Nov): a fast scroll held at a gate
 * eases into the catch-up and settles on the scroll, instead of setting off and stopping at 2 screens per second.
 */
const CATCH_ACC = 3;
/** How soon Wildan's own clock follows the scroll while the camera is held for him (1/s, else 3.5): no slow tail. */
const RUSH_FOLLOW = 9;
/** Duration of the whip pan to K2.2 (s). */
const WHIP_S = 0.45;
/** Bu Dewi's nod at K4.1: where it starts (screens: the K4.1 hold), how long it takes (s), her face meanwhile. */
const keyHoldStart = (k: KeyName) =>
  segmentStart(
    SEG,
    SEG.findIndex((g) => g.from === k && g.type === "hold"),
  );
const NOD_AT = keyHoldStart("K4.1");
const NOD_S = 1.4;
const NOD_FACE = { browTilt: 0.04, browLift: 0.012, smile: 0.62 };
const OUT_FACE = JSON.stringify(NOD_FACE);

export { TAKE_SCREENS, KEYS, LAYOUT_STEPS, keyP };
export { mixQuad, quadToMatrix3d } from "./core/anchors";
export type { KeyName, Quad };

export type WorldOptions = {
  /** Force a keyframe format instead of following the host's aspect ratio. */
  fmt?: "pc" | "hp";
  /** Start (and stay) on a keyframe hold, for review shots and stills. */
  key?: KeyName;
  /** Saver mode: pixel ratio 1, smaller shadow map, no lamp lights. */
  saver?: boolean;
  noAO?: boolean;
  /** Keep the drawing buffer so tools can read the canvas. */
  shot?: boolean;
  /** Bake AO for this layout step in the browser and expose the maps (tools/render). */
  bake?: number;
  /** Where the baked AO maps live. */
  aoBase?: string;
  /** Height (CSS px) at the top of the host covered by the page's floating header; the top views keep clear of it. */
  safeTop?: () => number;
  onFrame?: (f: FrameInfo) => void;
  onReady?: () => void;
  onError?: (error: unknown) => void;
  /** Share 0..1 of the boot done (sets, AO, cast, hands, shaders), for the loading bar. */
  onProgress?: (share: number) => void;
  onContextLost?: (count: number) => void;
};

export type FrameInfo = {
  p: number;
  key: KeyName;
  /** Screen quad per anchor in CSS px of the host, or null when it is off screen or behind the camera. */
  anchors: Record<string, Quad | null>;
  /**
   * Opacity of the copy on the props of beats 3–4 (leaflet, page; 0 hidden), and the size its box should have:
   * its size on screen at its hold, so the text is drawn at about 1:1 there and stays sharp.
   */
  fade: Record<string, number>;
  sizes: Record<string, { w: number; h: number }>;
  /** CSS clip-path per copy box that a cast member stands in front of (issue #30: Heru over the desks' plaques). */
  clips?: Record<string, string>;
};

export type WorldStats = {
  fps: number;
  calls: number;
  triangles: number;
  pixelRatio: number;
  ao: string;
  key: KeyName;
  /** Main-thread time spent building the cast (ms), its longest single slice, and whether it is all built. */
  cast: { ms: number; longest: number; done: boolean };
  /** Draw calls and triangles of the last frame that also redrew the shadow map (while Heru or the door moves). */
  shadow: { calls: number; triangles: number };
};

export async function mount(host: HTMLElement, opts: WorldOptions = {}) {
  const { aoBase = "/world/ao" } = opts;
  let disposed = false;
  const abort = new AbortController();
  const reportError = (error: unknown) => {
    if (!disposed) opts.onError?.(error);
  };
  // ---------- boot progress ----------
  // Each step of the boot weighs about what it took on a laptop (measured 10 Nov); each one counts once (a later
  // room rebuild or warm-up does not move the bar back). A performance mark per step, for profiling.
  const BOOT_STEPS: Record<string, number> = {
    sets: 2,
    aoExt: 0.5,
    aoRoom: 0.5,
    "cast:heru": 0.5,
    "cast:dewi": 0.4,
    "cast:sinta": 0.4,
    "cast:bayu": 0.4,
    "cast:nadia": 0.4,
    "cast:fajar": 0.4,
    hands: 0.5,
    props: 0.1,
    billboard: 0.1,
    compile: 3,
    blur: 1,
    draw: 1,
  };
  const bootTotal = Object.values(BOOT_STEPS).reduce((a, b) => a + b, 0);
  const bootDone = new Set<string>();
  let bootShare = 0;
  const bootStep = (name: string) => {
    if (disposed || bootDone.has(name) || !(name in BOOT_STEPS)) return;
    bootDone.add(name);
    performance.mark(`world:${name}`);
    bootShare += BOOT_STEPS[name] / bootTotal;
    opts.onProgress?.(Math.min(1, bootShare));
  };
  const coarse = matchMedia("(pointer: coarse)").matches;
  let saver = !!opts.saver;

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: !!opts.shot,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  // the shaders are known good: skip reading back their logs on first use (it waits for the driver)
  renderer.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.display = "block";
  canvas.style.width = canvas.style.height = "100%";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 600);
  const k0cam = new THREE.PerspectiveCamera(40, 1, 0.05, 600);
  const kit: Kit = createKit(renderer);
  const light = createLight(renderer, scene);

  // sets
  const extAO: AoTarget[] = [];
  const street = buildStreet(kit, extAO);
  scene.add(street.group);
  const sky = buildSky(kit);
  scene.add(sky.group);
  // what only shows at night (tahap 10): stars, roof lamps, light on the pavement, rolling doors
  const night = buildNight(kit);
  scene.add(night.group);
  // the row of shophouses (beats 5a–5b): the fruit shop and the laundry are seen from K0 on and built with the
  // street; the rest of the row is its own chunk, built as the camera nears K4.1 (loadRow)
  const rowMats = rowMaterials(),
    rowOcc: THREE.BufferGeometry[] = [];
  const mainShops = [0, 1].map((i) => buildShop(kit, rowMats, SHOPS[i], i, extAO, rowOcc));
  scene.add(...mainShops);
  let row: Row | null = null,
    rowLoading: Promise<void> | null = null;
  // Kreatekno's lobby (beats 6–9a, tahap 7), its own chunk, built as the camera nears Kreatekno
  let lobby: Lobby | null = null,
    lobbyLoading: Promise<void> | null = null;
  // Wildan and Andi in the meeting room (tahap 7), their own chunk, built with the lobby; stand-ins until then
  const pair: CastMember[] = [];
  let pairShown = "",
    pairFmt = "",
    lobbyMod: typeof import("./cast/lobbyCast") | null = null;
  const buildRoom = createCompanyFront(kit);
  const anchors = billboardAnchors();
  // leaflet, binder and pencils of beats 3–4, laid out on the counter of the current layout
  const props = createCounterProps(kit, abort.signal);
  scene.add(props.group);

  // ---------- cast (own chunk, built after the sets; K0 does not need it) ----------
  // One member per idle slice so the build does not hold the main thread for long. Heru walks with the
  // take (sampled from the scroll); the others sit or stand in the room's spots, in their K2 poses, and act
  // over time while the room is on screen.
  let heru: CastMember | null = null;
  const crew: CastMember[] = [];
  let castMod: typeof import("./cast/roster") | null = null;
  let phone: ReturnType<typeof import("./cast/roster").createPhone> | null = null;
  let sweat: ReturnType<typeof import("./cast/roster").createSweat> | null = null;
  let thoughts: ReturnType<typeof import("./cast/roster").createThought> | null = null;
  /** Set once the cast's props (Sinta's phone, the thought bubbles) exist: the room's show/hide applies to them again. */
  let castPropsFresh = false;
  let placeCrew = () => {};
  const castReady = import("./cast/roster").then(async (mod) => {
    if (disposed) return;
    const { CAST, buildMemberSliced, applyPose, K2_POSES } = mod;
    // each slice is timed; the HUD shows the total and the longest (a long slice is a stutter on a phone)
    let t = performance.now();
    const pause = () =>
      new Promise((r) => {
        const dt = Math.round(performance.now() - t);
        stats.cast.ms += dt;
        stats.cast.longest = Math.max(stats.cast.longest, dt);
        setTimeout(() => {
          t = performance.now();
          r(null);
        }, 0);
      });
    heru = await buildMemberSliced(CAST.heru, { saver }, pause);
    if (disposed) return heru.dispose();
    scene.add(heru.mesh);
    bootStep("cast:heru");
    for (const name of ["dewi", "sinta", "bayu", "nadia", "fajar"] as const) {
      const m = await buildMemberSliced(CAST[name], { saver }, pause);
      if (disposed) return m.dispose();
      crew.push(m);
      scene.add(m.mesh);
      bootStep(`cast:${name}`);
    }
    phone = mod.createPhone();
    scene.add(phone.group);
    sweat = mod.createSweat(crew);
    thoughts = mod.createThought(crew);
    // (built after the room's show/hide has run: on a load straight at the night street, tahap 10, they stood in
    // COMPANY's doorway)
    castPropsFresh = true;
    await pause();
    if (disposed) return;
    const hands = await mod.buildCloseHands({ saver }, pause);
    if (disposed) {
      for (const who of Object.values(hands)) for (const hand of Object.values(who)) disposeTree(hand.mesh);
      return;
    }
    props.setHands(hands);
    scene.add(thoughts.group);
    bootStep("hands");
    await pause();
    if (disposed) return;
    castMod = mod;
    stats.cast.done = true;
    placeCrew = () => {
      if (!room) return;
      for (const m of crew) {
        const spot = room.spots[m.name as keyof typeof room.spots];
        m.mesh.position.copy(spot.pos);
        m.mesh.rotation.y = spot.rotY;
        m.mesh.updateMatrixWorld(true);
        applyPose(m, K2_POSES[m.name]);
        m.springs?.reset(opts.shot ? 1 : 0);
        if (m.name === "sinta") phone?.update(m, 0);
      }
      thoughts?.update(0);
      lastHeruKey = "";
      // The room placement also moves Dewi off her outdoor mark if a shot starts at K11.
      lastOutKey = "";
      // Bu Dewi is back in her K2 pose and face: beats 3–4 repose her
      dewiFace = "";
      lastDewiKey = "";
      renderer.shadowMap.needsUpdate = true;
      needsRender = true;
    };
    placeCrew();
  });

  /** Poses Heru for the scroll position; returns true when he moved (his shadow and springs follow). */
  let lastHeruKey = "";
  const placeHeru = (h: HeruState, whip: number, breath: number) => {
    if (!heru) return false;
    // his body (walk, door) moves his shadow; his head turn and breathing don't
    const body = `${h.c.toFixed(5)} ${fmtT.toFixed(3)}`,
      key = `${body} ${h.pan.toFixed(4)} ${whip.toFixed(4)} ${breath.toFixed(4)}`;
    if (key === lastHeruKey) return false;
    const first = !lastHeruKey,
      moved = !lastHeruKey.startsWith(body + " ");
    lastHeruKey = key;
    poseHeru(heru, h, fmtT, whip, breath);
    if (first || opts.shot) heru.springs?.reset(opts.shot ? 1 : 0);
    else heru.springs?.poke(moved ? 1.5 : 0.5);
    return moved;
  };
  /** Beats 3–4: Heru on his beat-3 clock carries the leaflet to the counter (returns where it is). */
  let b3: Beat3 | null = null;
  const placeHeru3 = (shown: number, breath: number) => {
    if (!heru || !room) return false;
    const u = b4Time / B4_SECONDS,
      relax = b5Relax(shown * TAKE_SCREENS),
      body = `b3 ${heru3Time.toFixed(5)} ${room.step} ${fmtT.toFixed(3)} ${u.toFixed(5)} ${relax.toFixed(4)}`,
      key = `${body} ${breath.toFixed(4)}`;
    if (key === lastHeruKey) return false;
    const moved = !lastHeruKey.startsWith(body + " ");
    lastHeruKey = key;
    // beat 4 slides the leaflet aside under his hand (seen from above only)
    const slide = THREE.MathUtils.smootherstep(phase4(u, "slide"), 0, 1);
    b3 = poseHeru3(heru, heru3Time, room.step, fmtT, breath, slide, relax);
    if (opts.shot) heru.springs?.reset(1);
    else heru.springs?.poke(moved ? 1.5 : 0.5);
    return moved;
  };
  /** Bu Dewi's base pose for the scroll position (her K2 pose until beat 3), and the face it wants. */
  let dewiFace = "";
  const dewiBase = (shown: number) => {
    const m = crew.find((c) => c.name === "dewi");
    if (!castMod || !m || !room) return null;
    const k2 = castMod.K2_POSES.dewi as Pose,
      pose = {
        ...(beatAt(shown).on
          ? dewiPose3(m, k2, shown, room.step, b4Time / B4_SECONDS, b5Relax(shown * TAKE_SCREENS))
          : k2),
      };
    // K4.1: she smiles and nods once with her eyes closed (video k41 - k4, ±5.5 s)
    if (nodT > 0) {
      const n = Math.sin(Math.PI * nodT) ** 2,
        head = pose.head ?? [0, 0, 0];
      pose.head = [head[0] + 0.3 * n, head[1], head[2]];
      pose.lids = Math.max(pose.lids ?? 0, smoothstep(0.15, 0.4, nodT) * (1 - smoothstep(0.7, 0.9, nodT)));
      pose.face = NOD_FACE;
    }
    const face = JSON.stringify(pose.face);
    // the face is repainted only when it changes (it redraws the atlas)
    if (face !== dewiFace) {
      dewiFace = face;
      if (pose.face) m.express(pose.face);
    }
    return { m, pose };
  };
  /** The room's actions at time t (seconds); Bu Dewi turns her head toward Heru. */
  const actCrew = (t: number, shown: number) => {
    if (!castMod || !heru) return;
    const head = heru.rig.bone("head").getWorldPosition(new THREE.Vector3()),
      dewi = dewiBase(shown);
    for (const [i, m] of crew.entries()) {
      castMod.act(
        m,
        m.name === "dewi" && dewi ? dewi.pose : (castMod.K2_POSES[m.name] as Pose),
        t,
        i + 1,
        // she looks at Heru until he lays the leaflet down, then at the leaflet
        m.name === "dewi" ? castMod.lookYaw(m, head) * 0.8 * (1 - Math.min(1, beatAt(shown).s)) : 0,
      );
      if (m.name === "sinta") phone?.update(m, t);
    }
    sweat?.update(t);
    thoughts?.update(t);
  };

  /**
   * Beats 5a–5b: Heru and Bu Dewi out on the street, on their own clock (takes/home/outsideCast.ts). Returns true when
   * they moved (their shadows follow).
   */
  let outside = false,
    lastOutKey = "";
  /** 0 … 1 as COMPANY's leaves swing shut after the camera on its way out (tahap 10). */
  let leafShut = 0;
  const placeOutside = (c: number) => {
    const dewi = crew.find((m) => m.name === "dewi");
    const st = outsideState(c);
    if (!heru || !dewi || !st) return false;
    // (Wildan and Andi are built after the lobby: pose again once they are there)
    const key = `${c.toFixed(4)} ${wOut.on ? wOut.off.toFixed(4) : "-"} ${pair.length} ${wildanTeach} ${leafShut}`;
    if (key === lastOutKey) return false;
    lastOutKey = key;
    poseOutside(heru, dewi, st);
    // (tahap 8: Wildan walks out with them once his own part in the lobby is done, on their clock less his lag)
    const ws = wOut.on && !wildanTeach ? wildanStride(c - wOut.off) : null,
      wildan = ws ? pair.find((m) => m.name === "wildan") : undefined;
    if (wildan && ws) poseWildanOut(wildan, ws, st.look, wildanReach(c - wOut.off));
    street.leafL.rotation.y = st.leftLeaf * (1 - leafShut);
    // she keeps the smile of her nod (K4.1) out on the street and in Kreatekno's lobby (tahap 7: at the corkboard)
    if (dewiFace !== OUT_FACE) {
      dewiFace = OUT_FACE;
      dewi.express(NOD_FACE);
    }
    for (const m of wildan ? [heru, dewi, wildan] : [heru, dewi]) {
      if (opts.shot) m.springs?.reset(1);
      else m.springs?.poke(1.5);
    }
    return true;
  };

  // ---------- AO ----------
  let aoState = opts.noAO ? "mati" : "memuat";
  let aoJob: Generator<number, Map<string, Uint8Array>> | null = null;
  let aoJobTargets: AoTarget[] = [];
  let baking = false;
  const aoQueue: AoTarget[][] = [];
  const aoWaiters = new Set<() => void>();
  const waitForAO = () => (baking ? new Promise<void>((resolve) => aoWaiters.add(resolve)) : Promise.resolve());
  const baked = new Map<string, { data: Uint8Array; res: [number, number] }>();
  const occluders = () => {
    scene.updateMatrixWorld(true);
    const out = street.batch.occ.map((g) => g.clone().applyMatrix4(street.group.matrixWorld));
    out.push(...rowOcc, ...(row?.occ ?? []), ...(lobby?.occ ?? []));
    if (room) for (const g of room.batch.occ) out.push(g.clone().applyMatrix4(room.group.matrixWorld));
    return out;
  };
  /** Bakes queued plane sets one after another (the tracer is loaded only when needed). */
  const nextBake = async () => {
    const targets = aoQueue.shift();
    if (!targets) {
      baking = false;
      aoState = "siap";
      return;
    }
    baking = true;
    aoState = "menghitung";
    const { bakeAO } = await import("./core/bake");
    if (disposed) return;
    aoJobTargets = targets;
    aoJob = bakeAO(targets, occluders());
  };
  const startBake = async (targets: AoTarget[]) => {
    aoQueue.push(targets);
    if (!baking) await nextBake();
  };
  const stepAO = (budgetMs: number) => {
    if (!aoJob) return;
    const t0 = performance.now();
    while (performance.now() - t0 < budgetMs) {
      const r = aoJob.next();
      if (r.done) {
        for (const t of aoJobTargets) {
          const data = r.value.get(t.id);
          if (!data) continue;
          applyAO(t, data);
          baked.set(t.id, { data, res: t.res });
        }
        aoJob = null;
        needsRender = true;
        void nextBake().catch(reportError);
        break;
      }
      aoState = `${Math.round(r.value * 100)}%`;
    }
  };
  /** Loads the baked maps of these planes; whatever is missing is computed in the browser. */
  const provideAO = async (targets: AoTarget[]) => {
    if (opts.noAO) return;
    if (opts.bake != null) return startBake(targets);
    const missing = await loadAO(targets, aoBase, abort.signal);
    if (disposed) return;
    needsRender = true;
    if (missing.length) await startBake(missing);
    else if (!baking) aoState = "siap";
  };

  /** Builds the rest of the row (its own chunk) once; its AO maps load, its shaders compile in the background. */
  const loadRow = () =>
    (rowLoading ??= import("./sets/row").then(async (mod) => {
      // the name on Kreatekno's band is drawn with the page's display font
      await document.fonts?.ready;
      if (disposed) return;
      const targets: AoTarget[] = [];
      row = mod.buildRow(kit, rowMats, targets, abort.signal);
      scene.add(row.group);
      renderer.shadowMap.needsUpdate = true;
      needsRender = true;
      await Promise.all([provideAO(targets), row.ready]);
      if (disposed) return;
      needsRender = true;
      if (readyFired) await waitForAO().then(() => warm());
    }));

  /**
   * Builds the lobby once (after the row: it takes the place of the row's lit backdrop behind Kreatekno's glass); its
   * AO maps load and its shaders compile in the background.
   */
  const loadLobby = () =>
    (lobbyLoading ??= Promise.all([import("./sets/lobby"), loadRow()]).then(async ([mod]) => {
      if (disposed) return;
      const targets: AoTarget[] = [];
      lobby = mod.buildLobby(kit, rowMats, targets);
      scene.add(lobby.group);
      if (row?.lobbyBackdrop) row.lobbyBackdrop.visible = false;
      lobbyView = "";
      renderer.shadowMap.needsUpdate = true;
      needsRender = true;
      await Promise.all([provideAO(targets), loadPair()]);
      if (readyFired) await waitForAO().then(() => warm());
    }));
  /** Builds Wildan and Andi one slice at a time and seats them at their laptops (K8); hidden until the lobby shows. */
  const loadPair = async () => {
    const mod = await import("./cast/lobbyCast");
    lobbyMod = mod;
    for (const name of ["wildan", "andi"] as const) {
      const m = await mod.buildMemberSliced(
        mod.LOBBY_CAST[name],
        { saver },
        () => new Promise((r) => setTimeout(r, 0)),
      );
      if (disposed) return m.dispose();
      m.springs?.reset(1);
      m.mesh.visible = m.mesh.matrixWorldAutoUpdate = false;
      scene.add(m.mesh);
      pair.push(m);
    }
    lobby?.dropSeated();
    pairShown = pairFmt = "";
    // (a jump before they were built set Wildan's clock without them: set it from the scroll now, tahap 8)
    wClk.x = wildanAt(view.x * TAKE_SCREENS);
    wClk.v = 0;
    renderer.shadowMap.needsUpdate = true;
    needsRender = true;
  };
  // In the lobby the sets outside are out of sight behind its walls: the street (COMPANY), the fruit shop and the
  // laundry are not drawn, nor the road until the camera turns to the facade (K8 → K9.1); nor the other shops and the
  // end house (kept built: langkah 6).
  let lobbyView = "";
  const setOutside = (shown: boolean, road: boolean) => {
    for (const [o, on] of [
      [street.group, shown],
      ...mainShops.map((g) => [g, shown] as const),
      [row?.far, shown],
      [row?.road, road],
    ] as const)
      if (o) o.visible = o.matrixWorldAutoUpdate = on;
  };

  // ---------- interior, rebuilt when the layout step changes ----------
  let room: CompanyFront | null = null;
  // issue #31: the desks are tidied once the camera is back at COMPANY at the end of the day
  let desksTidy = false;
  let roomAO: Promise<void> = Promise.resolve();
  const lamps = [0, 1, 2].map(() => {
    const l = new THREE.PointLight();
    scene.add(l);
    return l;
  });
  // beat 5 lets the room go from K5a.2 on (memory), and builds it again when the visitor scrolls back
  let roomReleased = false,
    roomStep = 0;
  const setRoom = (step: number) => {
    roomStep = step;
    if (roomReleased || room?.step === step) return;
    if (room) {
      scene.remove(room.group);
      disposeTree(room.group, kit.shared);
    }
    const targets: AoTarget[] = [];
    room = buildRoom(step, targets);
    room.setTidy(desksTidy);
    props.place(step);
    // the pendant lamps' lights live in the world, not in the room: letting the room go (beat 5) or building it again
    // must not change the number of lights, which would recompile every material's shader (a stall on the scroll)
    room.group.updateMatrixWorld(true);
    room.lampLights.forEach((l, i) => {
      lamps[i].copy(l);
      lamps[i].position.setFromMatrixPosition(l.matrixWorld);
      l.removeFromParent();
    });
    room.lampLights = lamps;
    lamps.forEach((l) => (l.visible = !saver));
    // built again while the camera is still out on the street: it stays undrawn until the camera goes back in
    if (roomHidden) room.group.visible = room.group.matrixWorldAutoUpdate = false;
    scene.add(room.group);
    placeCrew();
    // (the staff are seated in the classroom again on the next frame when the camera is at COMPANY, tahap 9)
    crewInClass = false;
    renderer.shadowMap.needsUpdate = true;
    roomAO = provideAO(targets);
    // a later rebuild (the phone turned) compiles its new parts in the background once its AO is on
    if (readyFired)
      void roomAO
        .then(waitForAO)
        .then(() => warm())
        .catch(reportError);
  };

  // ---------- sizing and format blend ----------
  let fmtT = 0;
  let dprCap = 9,
    shadowLow = false;
  const maxDpr = () => (saver ? 1 : Math.min(devicePixelRatio || 1, coarse ? 1.5 : 2));
  let width = 1,
    height = 1,
    // the page's floating header's bottom (px from the stage's top)
    safeTop = 0;
  // issue #30: where a cast member is on screen, for copy that must not be drawn over them: the head as a circle,
  // the body (shoulders to feet) as a box, in px, and how far the head is from the camera
  const _p = new THREE.Vector3(),
    _r = new THREE.Vector3(),
    _u = new THREE.Vector3();
  const toPx = (v: THREE.Vector3): [number, number] => {
    _p.copy(v).project(camera);
    return [(_p.x * 0.5 + 0.5) * width, (-_p.y * 0.5 + 0.5) * height];
  };
  /**
   * Heru's outline on screen (px) as a convex polygon: his head (with the hair, about 0.2 m round its middle, which
   * is 0.17 m above the head bone at the chin) and his body from the shoulders to the feet; with the head's distance
   * from the camera. Null when he is behind the camera.
   */
  const heruOnScreen = (m: CastMember) => {
    _r.setFromMatrixColumn(camera.matrixWorld, 0);
    _u.setFromMatrixColumn(camera.matrixWorld, 1);
    const head = m.rig.bone("head").getWorldPosition(new THREE.Vector3()).addScaledVector(_u, 0.17);
    if (camera.getWorldDirection(new THREE.Vector3()).dot(head.clone().sub(camera.position)) < 0.1) return null;
    const pts: [number, number][] = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      pts.push(
        toPx(
          head
            .clone()
            .addScaledVector(_r, 0.21 * Math.cos(a))
            .addScaledVector(_u, 0.21 * Math.sin(a)),
        ),
      );
    }
    for (const n of ["upperArmL", "upperArmR", "handL", "handR", "footL", "footR", "hips"]) {
      const b = m.rig.bone(n).getWorldPosition(new THREE.Vector3());
      for (const k of [-1, 1]) pts.push(toPx(b.clone().addScaledVector(_r, 0.12 * k)));
    }
    return { hull: convexHull(pts), dist: head.distanceTo(camera.position) };
  };
  /**
   * The clip-path that cuts a copy box (its quad on screen, its w x h box) around a cast member standing in front of
   * it, or "" when they are behind it or do not overlap it.
   */
  const cutAround = (
    q: Quad,
    a: Anchor,
    size: { w: number; h: number },
    who: NonNullable<ReturnType<typeof heruOnScreen>>,
  ) => {
    const mid = a.corners[0].clone().add(a.corners[3]).multiplyScalar(0.5);
    if (mid.distanceTo(camera.position) < who.dist) return "";
    const xs = q.map((p) => p[0]),
      ys = q.map((p) => p[1]);
    if (
      who.hull.every((p) => p[0] < Math.min(...xs)) ||
      who.hull.every((p) => p[0] > Math.max(...xs)) ||
      who.hull.every((p) => p[1] < Math.min(...ys)) ||
      who.hull.every((p) => p[1] > Math.max(...ys))
    )
      return "";
    const toBox = screenToBox(q, size.w, size.h);
    const hole = who.hull
      .map(([x, y]) =>
        toBox(x, y)
          .map((v) => v.toFixed(1))
          .join(" "),
      )
      .join("L");
    // (the outer edge 10 px out from the box, so its anti-aliased seam never falls on the label: drawn on Heru's hair
    // as a faint dashed line where it crossed him)
    return `path(evenodd,"M-10 -10H${(size.w + 10).toFixed(1)}V${(size.h + 10).toFixed(1)}H-10Z M${hole}Z")`;
  };
  /** Share of a quad's bounding box inside the screen below the header. */
  const inView = (q: Quad, top: number) => {
    const xs = q.map((c) => c[0]),
      ys = q.map((c) => c[1]);
    const x0 = Math.min(...xs),
      x1 = Math.max(...xs),
      y0 = Math.min(...ys),
      y1 = Math.max(...ys);
    const iw = Math.max(0, Math.min(x1, width) - Math.max(x0, 0)),
      ih = Math.max(0, Math.min(y1, height) - Math.max(y0, top));
    return (iw * ih) / Math.max(1e-6, (x1 - x0) * (y1 - y0));
  };
  const resize = () => {
    width = Math.max(1, host.clientWidth);
    height = Math.max(1, host.clientHeight);
    renderer.setPixelRatio(Math.min(maxDpr(), dprCap));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    safeTop = opts.safeTop?.() ?? 0;
    setSafeTop(safeTop / height);
    sizesKey = "";
    fmtT = opts.fmt === "pc" ? 0 : opts.fmt === "hp" ? 1 : formatT(width / height);
    sky.setFormat(fmtT);
    {
      // the pigeons' flight wraps at the edges of the K0 view on this screen
      const k0 = cameraAt(keyP("K0"), fmtT, { x: 0, z: 0 }, 0);
      k0cam.position.copy(k0.pos);
      k0cam.quaternion.copy(k0.quat);
      k0cam.fov = k0.fov;
      k0cam.aspect = width / height;
      k0cam.updateProjectionMatrix();
      k0cam.updateMatrixWorld();
      sky.setFlight(k0cam);
    }
    setRoom(opts.bake ?? layoutStep(fmtT));
    light.setShadowSize(saver || coarse || shadowLow ? 1024 : 2048);
    renderer.shadowMap.needsUpdate = true;
    needsRender = true;
  };

  // ---------- loop ----------
  let target = opts.key ? keyP(opts.key) : 0,
    lastP = -1,
    needsRender = true,
    running = true,
    raf = 0,
    lostCount = 0,
    lost = false,
    readyFired = false,
    assetsReady = false;
  let rowPreloadTimer: ReturnType<typeof setTimeout> | undefined;
  // the scroll position shown, with the camera's inertia (position and velocity of a critically damped spring)
  const view = { x: target, v: 0 };
  // where the camera heads for: the scroll, or while it waits for Heru at the door, as far as he lets it
  const gate = { goal: target, catching: false, v: 0 };
  // the whip pan: linear time 0..1 toward its target (0 before the whip point, 1 after), shown eased
  let whipT = whipTarget(target),
    // and 9:16's second one, reading the desks again after the K11.1 stop (user 17 Nov)
    deskWhipT = deskWhipTarget(target);
  // Heru's clock (seconds at his own pace), following the scroll no faster than he walks
  const heruClk = { x: heruClock(target, fmtT), v: 0 };
  // Counter choreography follows the same smoothed scroll as the camera (issue #4).
  let heru3Time = heru3Clock(target, layoutStep(fmtT), fmtT);
  let b4Time = beat4Clock(target);
  // Heru and Bu Dewi out on the street walk on their own clock (seconds), not waiting for the scroll
  const outClk = { x: scrollClock(target * TAKE_SCREENS), v: 0 };
  /** Whether Heru or Bu Dewi would be on screen at outside clock c (last frame's camera). */
  const frustum = new THREE.Frustum(),
    seenSphere = new THREE.Sphere(new THREE.Vector3(), 1.1);
  /** Whether a body standing at ground point b would be on screen (last frame's camera). */
  const seenBody = (b: THREE.Vector3) => {
    frustum.setFromProjectionMatrix(
      new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    );
    return frustum.intersectsSphere(seenSphere.set(b.clone().setY(b.y + 0.9), 1.1));
  };
  /**
   * Whether Wildan at p would be on screen: as seenBody, except that from out on the street into Kreatekno he is seen
   * only through its glass front (sets/row: from x0 + 4.1 to the right pillar) and never in the meeting room.
   */
  const seenWildan = (p: THREE.Vector3) => {
    const cam = camera.position;
    if (cam.z > 0.3 && p.z < -0.3) {
      // from the street into Kreatekno: only through the glass front (its solid left part hides the rest)
      const x = cam.x + ((p.x - cam.x) * cam.z) / (cam.z - p.z);
      if (x < KREATEKNO.x0 + 4.1 || x > KREATEKNO.x0 + KREATEKNO.w - 0.6) return false;
      if (p.x < lx(LOBBY.room.glassX) && p.z < LOBBY.roomFrom) return false;
    }
    return seenBody(p);
  };
  const seenAt = (c: number) => {
    const st = outsideState(c);
    if (!st) return false;
    frustum.setFromProjectionMatrix(
      new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    );
    const ws = wildanStride(c - wOut.off);
    return [st.heru.body, st.dewi.body, ...(ws ? [ws.body] : [])].some((b) =>
      frustum.intersectsSphere(seenSphere.set(b.clone().setY(b.y + 0.9), 1.1)),
    );
  };
  // Bu Dewi's nod at K4.1 runs on time once the scroll reaches its hold (0..1, back when scrolled up)
  let nodT = 0;
  // Wildan's clock (seconds of his getting up and walking out, tahap 7), following the scroll like Heru's
  const wClk = { x: 0, v: 0 };
  let wildanKey = "";
  // Wildan out with Heru and Bu Dewi (tahap 8): on, his lag behind their clock (s), his clock
  const wOut = { on: false, off: 0, c: 0 };
  // tahap 9: Wildan teaching in the classroom (posed once per layout step, teachKey), not walking with them
  let wildanTeach = false,
    teachKey = "";
  const wildanAt = (xs: number) =>
    lobbyMod
      ? lobbyMod.wildanTarget(
          xs,
          fmtT >= 0.5 ? "hp" : "pc",
          { s: LOBBY_MARKS.turn, len: LOBBY_MARKS.turnLen },
          { s: LOBBY_MARKS.k91, len: LOBBY_MARKS.k91Len },
        )
      : 0;
  const stats: WorldStats = {
    fps: 0,
    calls: 0,
    triangles: 0,
    pixelRatio: 1,
    ao: aoState,
    key: "K0",
    cast: { ms: 0, longest: 0, done: false },
    shadow: { calls: 0, triangles: 0 },
  };
  const timer = new THREE.Timer();
  timer.connect(document);
  renderer.info.autoReset = false;
  const blur = createWhipBlur(renderer);

  // ---------- warm-up ----------
  // Every material compiles its shader the first time it is drawn, and the frame waits for it: measured on an
  // Intel iGPU, the scroll stalled 0.2–1.5 s at the crane down into the room, at the whip and in beats 3–4. So the
  // whole scene is compiled in the background (KHR_parallel_shader_compile) before the world fades in, hidden
  // props and the whip's render-target variants included, and its textures uploaded; again once the cast is built
  // and when the room is rebuilt for another layout. Programs already compiled are reused, so a repeat is cheap.
  const uploadTextures = () => {
    const seen = new Set<THREE.Texture>();
    scene.traverse((o) => {
      const m = (o as THREE.Mesh).material;
      if (!m) return;
      for (const mat of Array.isArray(m) ? m : [m])
        for (const v of Object.values(mat))
          if (v instanceof THREE.Texture && !seen.has(v)) {
            seen.add(v);
            renderer.initTexture(v);
          }
    });
  };
  // A compiled program still costs its first draw on some drivers (ANGLE on D3D11 builds the executable for the
  // vertex layout and the target there: ±100 ms each measured), so the warm-up ends with one frame that draws
  // everything once, culling off and hidden objects shown, into a 1-pixel scissor of the screen and of the whip's
  // target, shadows included. It runs while the camera is at rest, right before that frame's real render.
  let drawWarm: (() => void) | null = null,
    warmAsked = 0;
  const warmDraw = () => {
    const shown: THREE.Object3D[] = [],
      culled: THREE.Object3D[] = [];
    scene.traverse((o) => {
      if (!o.visible && !(o as THREE.Light).isLight) {
        shown.push(o);
        o.visible = true;
      }
      if (o.frustumCulled) {
        culled.push(o);
        o.frustumCulled = false;
      }
    });
    renderer.setScissorTest(true);
    renderer.setScissor(0, 0, 1, 1);
    renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
    renderer.setScissorTest(false);
    if (!saver) {
      const rt = blur.target();
      rt.scissor.set(0, 0, 1, 1);
      rt.scissorTest = true;
      renderer.setRenderTarget(rt);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      rt.scissorTest = false;
      blur.warmPass();
    }
    for (const o of shown) o.visible = false;
    for (const o of culled) o.frustumCulled = true;
    // the real frame redraws the shadows without the hidden objects
    renderer.shadowMap.needsUpdate = true;
  };
  let warmChain: Promise<unknown> = Promise.resolve();
  // `final`: the warm-up of the complete K0–K4 scene, the last steps of the boot (an earlier one only gets ahead)
  const warm = (final = false) =>
    (warmChain = warmChain.then(async () => {
      if (lost || disposed) return;
      uploadTextures();
      await renderer.compileAsync(scene, camera);
      if (disposed) return;
      if (final) bootStep("compile");
      if (!saver) await blur.warm(scene, camera);
      if (disposed) return;
      if (final) bootStep("blur");
      await new Promise<void>((resolve) => {
        drawWarm = resolve;
        warmAsked = performance.now();
        needsRender = true;
      });
      if (final) bootStep("draw");
    }));
  let frames = 0,
    acc = 0,
    // the quality ladder: the display's refresh interval (the shortest frame seen), missed frames in a window
    vsync = 1 / 60,
    slow = 0,
    slowAt = 0,
    ladderDone = false;
  const slowWin = new Array<number>(60).fill(0);
  // Ambient animation (the K0 pigeons, the people in the room, springs settling) needs frames while nothing
  // else changes: capped to save battery, and only while there is something to see. Stills and review shots
  // (?shot) keep everyone still, in their K2 poses.
  const ambient = !opts.shot;
  let birdsVisible = false,
    lastAmbient = 0,
    lastRender = 0,
    lastShadow = 0,
    shadowDue = false;
  const lastQuat = new THREE.Quaternion();
  // on-screen size of the leaflet and the page at their holds (K3, K4), for the copy boxes
  let copySizes: Record<string, { w: number; h: number }> = {},
    sizesKey = "";
  const holdCam = new THREE.PerspectiveCamera(40, 1, 0.05, 600);
  // the customer journey's copy on the panels of the row (beat 5b), a little in from the panels' edges
  const journey = SHOPS.flatMap((s, i) => {
    if (!s.copy) return [];
    const f = panelFace(i);
    return [{ shop: i, anchor: rectAnchor(`journey-${s.copy}`, f.cx, f.cy, f.z + 0.004, f.hw - 0.08, f.hh - 0.08) }];
  });
  // the copy on the lobby's props (tahap 7): polaroids, books, sticky notes and their titles
  const lobbyCopy = lobbyAnchors();
  // and on Kreatekno's plaque (tahap 8): "Tentang Kreatekno" in two columns
  const plaqueCopy = plaqueAnchors();
  // and on the classroom's TV (tahap 9): "Praktik naik kelas", placed per layout step of the room
  let practice = { step: -1, anchor: practiceAnchor(0) };
  const practiceCopy = () => {
    const s = room?.step ?? 0;
    if (practice.step !== s) practice = { step: s, anchor: practiceAnchor(s) };
    return practice.anchor;
  };
  // and on the front panels of the staff's desks (issue #30): before in beat 2, after at K11.1 and K13, per layout
  // step
  let desks: { step: number; list: DeskCopy[] } = { step: -1, list: [] };
  const deskCopy = () => {
    const s = room?.step ?? layoutStep(fmtT);
    if (desks.step !== s) desks = { step: s, list: deskAnchors(s) };
    return desks.list;
  };
  const measureCopy = () => {
    sizesKey = `${width} ${height} ${room?.step}`;
    copySizes = {};
    const views = { leaflet: k3View(fmtT, width / height), page: k4View(fmtT, width / height) };
    // the panels: each at the camera of the stop nearest to it (the truck faces the facades square on)
    const stops = panelArrivals(fmtT >= 0.5).map((at) =>
      cameraAt((at + 0.01) / TAKE_SCREENS, fmtT, { x: 0, z: 0 }, 1, width / height),
    );
    const near = (x: number) => stops.reduce((a, b) => (Math.abs(b.pos.x - x) < Math.abs(a.pos.x - x) ? b : a));
    const holds: [Anchor, { pos: THREE.Vector3; quat: THREE.Quaternion; fov: number }][] = [
      ...props.holdAnchors().map((a) => [a, views[a.name as keyof typeof views]] as [Anchor, (typeof views)["page"]]),
      ...journey.map(({ anchor: a }) => [a, near(a.corners[0].x)] as [Anchor, (typeof views)["page"]]),
      // the lobby's: each where the camera stands to read it (9:16 its own stop, 16:9 the keyframe)
      ...lobbyCopy.map(
        ({ anchor: a, hold, stop }) =>
          [a, cameraAt(copyStopAt(hold, stop, fmtT) / TAKE_SCREENS, fmtT, { x: 0, z: 0 }, 1, width / height)] as [
            Anchor,
            (typeof views)["page"],
          ],
      ),
      // the plaque's: where the camera reads them (one stop on both formats, user 17 Nov)
      ...plaqueCopy.map(
        (a) =>
          [a, cameraAt(plaqueStopAt() / TAKE_SCREENS, fmtT, { x: 0, z: 0 }, 1, width / height)] as [
            Anchor,
            (typeof views)["page"],
          ],
      ),
      // the desks' (issue #30): Sinta's and Bayu's at K2.1, Nadia's and Fajar's at K2.2, all four after at K13 (9:16:
      // close up after the K11.1 stop, the same way, user 17 Nov)
      ...deskCopy().map(
        (d) =>
          [
            d.anchor,
            cameraAt(
              deskReadAt(d, fmtT >= 0.5) / TAKE_SCREENS,
              fmtT,
              { x: 0, z: 0 },
              deskReadWhip(d, fmtT >= 0.5),
              width / height,
            ),
          ] as [Anchor, (typeof views)["page"]],
      ),
      // the TV's: where the camera rests in the classroom (K12)
      [practiceCopy(), cameraAt(practiceAt() / TAKE_SCREENS, fmtT, { x: 0, z: 0 }, 1, width / height)] as [
        Anchor,
        (typeof views)["page"],
      ],
    ];
    for (const [a, v] of holds) {
      holdCam.position.copy(v.pos);
      holdCam.quaternion.copy(v.quat);
      holdCam.fov = v.fov;
      holdCam.aspect = width / height;
      holdCam.updateProjectionMatrix();
      holdCam.updateMatrixWorld();
      // (the after copy on K2's wide view: on the part of its panel in view, issue #30)
      const desk = deskCopy().find((d) => d.anchor === a);
      if (desk) fitDeskToView(desk, holdCam, width);
      const q = projectAnchor(a, holdCam, width, height);
      if (q)
        copySizes[a.name] = {
          w: Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]),
          h: Math.hypot(q[2][0] - q[0][0], q[2][1] - q[0][1]),
        };
    }
  };
  let topView = false,
    roomAtCompany = false,
    classroom: Classroom | null = null,
    holos: Holograms | null = null,
    classMod: typeof import("./sets/classroom") | null = null,
    classLoading = false,
    crewInClass = false,
    roomHidden = false,
    lastDewiKey = "";

  const frame = (ts: number) => {
    raf = requestAnimationFrame(frame);
    timer.update(ts);
    const dt = Math.min(timer.getDelta(), 0.1);
    if (lost) return;
    if (!opts.key) {
      // through the door the camera waits for Heru (issue #10): never more than a step ahead of his clock; then it
      // catches up with the scroll no faster than a quick scroll
      let gated = heruGate(target, heruClk.x, fmtT);
      // into Kreatekno (tahap 7): the camera waits at K5a.6, then in front of the door, until Bu Dewi is in and clear
      // of its way (and the leaf open)
      for (const g of DOOR_GATES)
        if (gated * TAKE_SCREENS > g.x && outClk.x < LT.inside - g.lead) gated = Math.min(gated, g.x / TAKE_SCREENS);
      // Issue #22: follow the last walker through the open leaf, using Wildan's actual (possibly delayed) clock.
      const lastOut = Math.min(outClk.x, wOut.on ? wOut.c : BT.w2);
      if (gated * TAKE_SCREENS > B9.out.s && view.x * TAKE_SCREENS < PLAQUE_GATE)
        gated = Math.min(gated, exitCameraLimit(exitFollowZ(lastOut), fmtT) / TAKE_SCREENS);
      // to the plaque: wait until all three, including a delayed Wildan, are past it
      if (gated * TAKE_SCREENS > PLAQUE_GATE && lastOut < BT.passed)
        gated = Math.min(gated, PLAQUE_GATE / TAKE_SCREENS);
      // into COMPANY (tahap 9): the camera waits short of its door until the leaves are open and Bu Dewi is in
      const companyGate = B12.into.s + (INTO.door - 0.1) * B12.into.len;
      if (gated * TAKE_SCREENS > companyGate && outClk.x < BT2.inside)
        gated = Math.min(gated, companyGate / TAKE_SCREENS);
      // (it first holds on K11 until Heru and Wildan have pulled the leaves open: they walk in behind the scroll, and
      // pushing in before that took them out of the frame, most of all on a phone; only while it is still there)
      if (gated * TAKE_SCREENS > B12.into.s && view.x * TAKE_SCREENS <= B12.into.s + 1e-3 && outClk.x < BT2.open[1])
        gated = Math.min(gated, B12.into.s / TAKE_SCREENS);
      // scrolled back past K4.2 while Heru and Bu Dewi are still in view in COMPANY's doorway: the camera waits out
      // there until they have walked back in and the leaves have shut (they vanished in one frame before, tahap 7)
      if (gated * TAKE_SCREENS < K42_PASS && outClk.x > OUT_BACK_GATE && seenAt(outClk.x))
        gated = Math.max(gated, K42_PASS / TAKE_SCREENS);
      if (gated !== target && !gate.catching) {
        // (from where the camera is and as fast as it goes: it slows down into the gate, not stops at it)
        gate.catching = true;
        gate.goal = view.x;
        gate.v = view.v;
      }
      if (gate.catching) {
        // speed up and slow down at CATCH_ACC, at most CATCH_UP, so as to stop on where it may go
        const d = gated - gate.goal,
          acc = (CATCH_ACC / TAKE_SCREENS) * dt,
          want =
            Math.sign(d) * Math.min(CATCH_UP / TAKE_SCREENS, Math.sqrt((2 * CATCH_ACC * Math.abs(d)) / TAKE_SCREENS));
        gate.v += Math.max(-acc, Math.min(acc, want - gate.v));
        const next = gate.goal + gate.v * dt;
        if ((gated - next) * d <= 0) {
          gate.goal = gated;
          gate.v = 0;
        } else gate.goal = next;
        if (Math.abs(gate.goal - target) < 1e-6) gate.catching = false;
      }
      const goal = gate.catching ? gate.goal : (gate.goal = target);
      dampStep(view, goal, OMEGA, dt);
      if (Math.abs(view.x - goal) < 1e-5 && Math.abs(view.v) < 1e-4) {
        view.x = goal;
        view.v = 0;
      }
    }
    const shown = Math.min(1, Math.max(0, view.x)),
      xs = shown * TAKE_SCREENS,
      // tahap 9: back at COMPANY at the end of the day (from halfway down out of the sky)
      atCompany = xs >= B9.down.s + 0.5 * B9.down.len;
    wildanTeach = atCompany && xs > B12.into.s + (INTO.door + 0.06) * B12.into.len;
    // the rest of the row is built as the camera nears K4.1 (or straight away when the scroll jumps past it)
    if (!rowLoading && Math.max(xs, target * TAKE_SCREENS) > B5.rise - 1.5) void loadRow().catch(reportError);
    // (early enough that the real lobby, not the row's backdrop, shows through Kreatekno's glass from K5a.4 on)
    if (!lobbyLoading && Math.max(xs, target * TAKE_SCREENS) > LOBBY_START - 2.5) void loadLobby().catch(reportError);
    // (the shops beyond the laundry stay built while the camera is in the lobby, only hidden there by setOutside:
    // letting them go at K6 → K7 and building them again on the way back stalled the scroll 0.1–0.8 s, langkah 6)
    // (the seated stand-ins show only until Wildan and Andi are built)
    lobby?.setPhase("k8");
    // the front room is let go out on the street from K5a.2 on, and built again on the way back (before K4.2)
    // (tahap 9: built again for COMPANY at the end of the day, from the rise into the sky on)
    if (!roomReleased && room && xs > B5.release && xs < B9.up.s) {
      scene.remove(room.group);
      disposeTree(room.group, kit.shared);
      room = null;
      roomReleased = true;
    } else if (roomReleased && (xs < B5.truck + 0.2 || xs > B9.up.s)) {
      roomReleased = false;
      setRoom(roomStep);
    }
    // the whip runs on time once the scroll has passed its point (and back when the visitor scrolls up)
    const wt = whipTarget(shown);
    if (whipT !== wt) {
      whipT = wt > whipT ? Math.min(wt, whipT + dt / WHIP_S) : Math.max(wt, whipT - dt / WHIP_S);
      needsRender = true;
    }
    const dwt = deskWhipTarget(shown);
    if (deskWhipT !== dwt) {
      deskWhipT = dwt > deskWhipT ? Math.min(dwt, deskWhipT + dt / WHIP_S) : Math.max(dwt, deskWhipT - dt / WHIP_S);
      needsRender = true;
    }
    // his clock follows the scroll itself (issue #6), the camera follows him
    const clockAt = heruClock(target, fmtT);
    if (heruClk.x !== clockAt) {
      if (opts.key || opts.shot) heruClk.x = clockAt;
      else followDoorClock(heruClk, clockAt, dt);
      needsRender = true;
    }
    const clock3 = heru3Clock(shown, room?.step ?? layoutStep(fmtT), fmtT);
    if (heru3Time !== clock3) {
      heru3Time = clock3;
      needsRender = true;
    }
    const outWas = outClk.x;
    // 17 Nov: held at Kreatekno's door (in or out) by a fast scroll, they walk up to rushPace to let the camera on
    const rushing =
      gate.catching && ((xs > LOBBY_START - 1 && xs < DOOR_OPEN.to) || (xs > B9.out.s - 0.5 && xs < PLAQUE_GATE));
    if (opts.key || opts.shot) outClk.x = scrollClock(xs);
    // out on the street they follow the scroll as the camera shows it (along the row the camera follows them). While
    // a gate holds the camera at Kreatekno's door they follow the scroll itself: following the held camera, Bu Dewi
    // slowed down as she neared the point it waited for, and it waited for her longer (langkah 6)
    else
      stepOutClock(
        outClk,
        gate.catching && xs >= LOBBY_START - 0.2 ? Math.max(xs, target * TAKE_SCREENS) : xs,
        dt,
        seenAt,
        rushing,
      );
    if (outClk.x !== outWas) needsRender = true;
    {
      const wt = wildanAt(rushing ? Math.max(xs, target * TAKE_SCREENS) : xs),
        was = wClk.x;
      const wild = pair.find((m) => m.name === "wildan");
      if (opts.key || opts.shot) wClk.x = wt;
      // far behind the scroll and out of view (a fast scroll past the lobby, tahap 8: he has to be out with the
      // others), he is moved there, like Heru and Bu Dewi; else he walks there
      else if (Math.abs(wt - wClk.x) > 3 && !wOut.on && !(wild?.mesh.visible && seenWildan(wild.mesh.position))) {
        wClk.x = wt;
        wClk.v = 0;
      } else if (rushing) followClock(wClk, wt, dt, rushPace(wt - wClk.x, PACE), RUSH_FOLLOW);
      else followClock(wClk, wt, dt);
      if (wClk.x !== was) needsRender = true;
      // tahap 8: he joins their walk out once his own part is done (his clock at its end), from the spot it left him;
      // if their clock was already past his start then, he runs that much behind it and makes it up at 1.35× his
      // pace (never faster than they may walk in the lobby), so he never jumps between the two
      const done = !lobbyMod || wClk.x >= lobbyMod.wildanTimes(fmtT >= 0.5 ? "hp" : "pc").end - 0.02;
      if (opts.key || opts.shot) Object.assign(wOut, { on: outClk.x > BT.w2, off: 0, c: outClk.x });
      // (his own part done is the condition to join, not to stay: scrolled back, he walks with them to his start)
      else if (outClk.x - wOut.off > BT.w2 && (wOut.on || done)) {
        if (!wOut.on) Object.assign(wOut, { on: true, off: outClk.x - BT.w2, c: BT.w2 });
        // (far behind them where neither he nor the place he would catch up to is in view: with them at once)
        const at = wildanStride(outClk.x - wOut.off),
          goal = wildanStride(outClk.x);
        if (wOut.off > 1 && at && goal && !seenWildan(at.body) && !seenWildan(goal.body))
          Object.assign(wOut, { off: 0, c: outClk.x });
        // (17 Nov: rushing out after them he makes up his lag faster, and may walk a little faster than they do)
        const rush = rushing ? rushPace(scrollClock(target * TAKE_SCREENS) - wOut.c, LOBBY_PACE) : LOBBY_PACE,
          next = Math.min(
            outClk.x - Math.max(0, wOut.off - (rushing ? 1 : 0.35) * dt),
            wOut.c + (rushing ? rush + 0.4 : LOBBY_PACE) * dt,
          );
        wOut.off = outClk.x - next;
        wOut.c = next;
        needsRender = true;
      } else {
        // back from their walk to his own (scrolled up): he is where his own part ends, and walks back from there
        if (wOut.on && lobbyMod) {
          wClk.x = lobbyMod.wildanTimes(fmtT >= 0.5 ? "hp" : "pc").end;
          wClk.v = 0;
        }
        Object.assign(wOut, { on: false, off: 0, c: 0 });
      }
    }
    const nodTo = xs >= NOD_AT ? 1 : 0;
    if (opts.key || opts.shot) nodT = nodTo === 1 ? 0.5 : 0;
    else if (nodT !== nodTo) nodT = nodTo > nodT ? Math.min(1, nodT + dt / NOD_S) : Math.max(0, nodT - dt / NOD_S);
    const clock4 = beat4Clock(shown);
    if (b4Time !== clock4) {
      b4Time = clock4;
      needsRender = true;
    }
    stepAO(opts.bake != null ? 250 : coarse ? 6 : 10);
    if (!baking) {
      for (const resolve of aoWaiters) resolve();
      aoWaiters.clear();
    }
    if (Math.abs(shown - lastP) > 1e-6) {
      lastP = shown;
      needsRender = true;
    }
    // the room's actions stop in the top views of beats 3–4 (the room is out of sight)
    const inRoom = roomInView(shown) && !topView,
      springsBusy = !!heru?.springs?.busy || crew.some((m) => m.springs?.busy) || pair.some((m) => m.springs?.busy);
    // Wildan and Andi act (and ask for frames) once the camera is at Kreatekno's door; from the street further back
    // they sit still in the meeting room, out of sight behind the lobby's solid left wall
    const pairSeen = xs >= LOBBY_START - 0.2 && pair.some((m) => m.mesh.visible);
    const wantsAmbient =
      ambient &&
      (birdsVisible || (inRoom && stats.cast.done) || pairSeen || springsBusy || shadowDue || !!holos?.group.visible);
    if (wantsAmbient && ts - lastAmbient >= 1000 / (saver ? 20 : 30) - 2) needsRender = true;
    acc += dt;
    if (acc > 0.5) {
      if (frames) stats.fps = Math.round(frames / acc);
      frames = 0;
      acc = 0;
    }
    if (!needsRender || !running) return;
    needsRender = false;
    const rdt = Math.min(0.1, (ts - (lastRender || ts)) / 1000);
    lastRender = ts;
    const time = timer.getElapsed();
    if (ambient) lastAmbient = ts;

    const whip = ease(whipT);
    const h = heruAt(shown, fmtT, heruClk.x),
      breath = ambient && inRoom ? 0.012 * Math.sin(Math.PI * 2 * 0.22 * time) : 0;
    const beat3 = beatAt(shown).on;
    if (!beat3) b3 = null;
    // in the top views Heru's and Bu Dewi's own forearms fold away into the close-up hands' sleeves (decided
    // from the last frame's camera); posed again when that changes, so their arm IK never runs folded
    const folds = [
      [heru, topView && beat3 && (b3?.lay ?? 0) > 0.99],
      [crew.find((x) => x.name === "dewi"), topView && beat3 && dewiCloseHand(beatAt(shown).s, b4Time / B4_SECONDS)],
    ] as const;
    for (const [m, folded] of folds) {
      const fold = folded ? 1e-3 : 1;
      if (m && m.rig.bone("lowerArmR").scale.x !== fold) {
        m.rig.bone("lowerArmR").scale.setScalar(fold);
        lastHeruKey = lastDewiKey = "";
        shadowDue = true;
      }
    }
    if (outClk.x > 0 !== outside) {
      outside = outClk.x > 0;
      lastOutKey = "";
      street.leafL.rotation.y = 0;
      // back inside: everyone to their spots and poses again
      if (!outside) placeCrew();
    }
    // tahap 10: COMPANY's leaves swing shut by themselves in front of the camera backing out (video 35–36 s; a little
    // earlier here, so the room can be let go behind them before the row comes into view)
    leafShut = smoothstep(B15.exit.s + 0.42 * B15.exit.len, B15.exit.s + 0.52 * B15.exit.len, xs);
    const moved = outside ? placeOutside(outClk.x) : beat3 ? placeHeru3(shown, breath) : placeHeru(h, whip, breath);
    // the right leaf, open since beat 1, swings shut once the camera has backed out past it (video k4.2 - k4.1), and
    // opens outward with the left one when they come out, so Bu Dewi walks out through it (issue #8)
    const door =
      (h.door * (1 - smoothstep(B5.back + 0.3, B5.back + 0.5, xs)) + (outside ? rightLeaf(outClk.x) : 0)) *
      (1 - leafShut);
    if (moved || street.hinge.rotation.y !== door) shadowDue = true;
    street.hinge.rotation.y = door;
    // Kreatekno's leaf: Heru's holding and its closer, and wide open while the camera comes through (tahap 7)
    if (row) {
      const camOpen = Math.max(
          smoothstep(DOOR_OPEN.from - 0.1, DOOR_OPEN.from, xs) *
            (1 - smoothstep(DOOR_OPEN.to, DOOR_OPEN.to + 0.12, xs)),
          exitCameraOpen(xs),
        ),
        kre = kreLeafFor(outClk.x, camOpen, wOut.on ? wOut.c : Math.min(outClk.x, BT.w2));
      if (row.doorHinge.rotation.y !== kre) {
        row.doorHinge.rotation.y = kre;
        shadowDue = true;
      }
    }
    if (outside) {
      /* out on the street: the room is out of sight */
    } else if (ambient && inRoom) actCrew(time, shown);
    else if (castMod) {
      // stills and the top views: Bu Dewi still follows the scroll (her own pose, no breathing)
      // keyed on the pose itself, not the scroll: she is reposed (and the shadows redrawn) only when it changes,
      // not on every frame of the scroll (that redrew the shadow map on every frame of the take)
      const d = dewiBase(shown),
        key = d ? `${room?.step} ${JSON.stringify(d.pose)}` : "";
      if (d && key !== lastDewiKey) {
        lastDewiKey = key;
        castMod.applyPose(d.m, d.pose, false);
        shadowDue = true;
      }
    }
    // springs follow the poses of this frame
    heru?.springs?.update(rdt);
    for (const m of crew) m.springs?.update(rdt);
    for (const m of pair) if (m.mesh.visible) m.springs?.update(rdt);
    // shadows of moving people at most 30 times a second (the shadow pass draws every caster of the street and
    // the room, more than the frame itself; the shadow map is otherwise drawn only on changes); the small actions
    // in the room leave it as it is
    if (shadowDue && ts - lastShadow >= 32) {
      renderer.shadowMap.needsUpdate = true;
      lastShadow = ts;
      shadowDue = false;
    }

    // the camera follows where the scroll puts Heru (his own clock may lag a little behind it)
    const c = cameraAt(
      shown,
      fmtT,
      heruAt(shown, fmtT),
      inDesksAgain(shown) ? ease(deskWhipT) : whip,
      width / height,
      outClk.x,
    );
    // the close-up light of the top views comes in as the camera tilts down past 35° (full from 75°), and the
    // pendant lamps' warm light goes with it
    const close = THREE.MathUtils.smoothstep(-new THREE.Euler().setFromQuaternion(c.quat, "YXZ").x, 0.6, 1.3);
    // late morning outside from the moment the camera backs out through the door in beat 5
    const noon = THREE.MathUtils.smoothstep(xs, B5.back + 0.22, B5.back + 0.36);
    // Kreatekno's lobby (tahap 7): its own daylight inside; outside, golden hour comes while the camera faces away
    // from the facade (K6 to the end of the K7 hold), and with it the shafts of light (the window's at K8, the
    // facade's once the camera turns to it)
    const inLobby = xs >= LOBBY_START && !atCompany ? 1 : 0,
      golden = smoothstep(LOBBY_MARKS.k6, LOBBY_MARKS.k7end, xs),
      facing = smoothstep(
        LOBBY_MARKS.turn + 0.35 * LOBBY_MARKS.turnLen,
        LOBBY_MARKS.turn + 0.8 * LOBBY_MARKS.turnLen,
        xs,
      );
    // tahap 8: late afternoon comes as the camera rises from the plaque into the sky (colours only, the sun's
    // direction stays), with the high clouds drifting over the row; the plaque's lamp is lit from golden hour on
    const sunset = smoothstep(B9.up.s + 0.25 * B9.up.len, B9.down.s + 0.3 * B9.down.len, xs);
    // tahap 9: the time-lapse to dusk as the camera backs out of the classroom
    const dusk = smoothstep(B12.out.s + 0.1 * B12.out.len, B12.out.s + 0.85 * B12.out.len, xs);
    // tahap 10: night falls as the camera comes out through COMPANY's door (greybox)
    const nightK = nightAt(xs);
    if (light.setInside(c.pos.z, close, noon, inLobby, golden, sunset, dusk, nightK)) shadowDue = true;
    sky.setGolden(golden);
    sky.setSunset(sunset);
    sky.setNight(nightK);
    street.setNight(nightK);
    night.setNight(nightK, renderer.getPixelRatio());
    sky.setHigh(xs > B9.up.s + 0.2 * B9.up.len && nightK < 0.5, clamp01((xs - B9.up.s) / (B9.k11.s - B9.up.s)));
    const showBirds = xs < LOBBY_START;
    sky.setBirds(showBirds);
    row?.setLamp(golden);
    lobby?.setBeams(golden, golden * facing);
    // the sun's shadow box follows the camera along the row (snapped, so the shadows do not swim)
    if (light.follow(c.pos.x)) shadowDue = true;
    // (the lamps stay lit in the dark only while the room is drawn)
    // (tahap 10: dimmed as COMPANY's leaves shut on the way out, so their light on the awning and the facade, 6 m
    // reach, does not drop at once when the room is let go)
    const lampsOut = atCompany ? smoothstep(B15.exit.s + 0.36 * B15.exit.len, B15.exit.s + 0.53 * B15.exit.len, xs) : 0;
    lamps.forEach((l) => (l.intensity = roomHidden || !room ? 0 : 2.0 * (1 - close) * (1 - lampsOut)));
    // tahap 9: at COMPANY at the end of the day the window's patches are low orange sun until dusk, and the lamps
    // cast warm pools, stronger at dusk (video 24–33 s), going out with the lamps on the way out
    room?.setEvening(atCompany, atCompany ? (0.4 + 0.6 * dusk) * (1 - lampsOut) : 0, 1 - dusk);
    // in the lobby the first lamp light is the late sun through the meeting room's window (K8, video: the room warm
    // and golden from its left); the room is let go out here, so its lights are free (setRoom sets them again)
    if (xs >= LOBBY_START && !room) {
      const l = lamps[0];
      l.position.set(
        lx(LOBBY.room.farX + 0.75),
        LOBBY.floor + 1.75,
        (LOBBY.room.window.z[0] + LOBBY.room.window.z[1]) / 2 - 0.9,
      );
      l.color.set("#ffb757");
      l.distance = 7;
      l.decay = 1.2;
      l.intensity = 4 * golden;
    }
    camera.position.copy(c.pos);
    camera.quaternion.copy(c.quat);
    camera.fov = c.fov;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    if (ambient && showBirds) sky.animate(camera, time, rdt, craneAt(shown));
    // the holograms turn on time and their glows face the camera (tahap 9)
    if (holos?.group.visible) holos.update(ambient ? time : 0, camera);
    // in the lobby (the camera past Kreatekno's door): what shows inside and out
    {
      const inside = xs >= LOBBY_START && !atCompany && c.pos.z < -0.6,
        facade = xs >= LOBBY_MARKS.turn,
        // the park across the road once the camera turns to the facade: inside, and out through the door (beat 9b,
        // the camera looks along the pavement and across the road), until it is back at COMPANY
        park = facade && !atCompany,
        v = `${!!lobby} ${!!row} ${inside} ${facade} ${park}`;
      if (v !== lobbyView) {
        lobbyView = v;
        // (the meeting room and its garden always, so nothing in them pops in as the camera comes through the door)
        lobby?.setView(true, park);
        setOutside(!inside, !inside || facade);
        shadowDue = true;
      }
      // seats for the format (16:9 and 9:16 see the gaps between the notes from different places, see lobbyLayout)
      const fmt = fmtT >= 0.5 ? "hp" : "pc";
      if (lobby && lobbyMod && pair.length && fmt !== pairFmt) {
        pairFmt = fmt;
        lobby.placeSeats(fmt);
        for (const m of pair) {
          lobbyMod.seatK8(m, m.name as LobbyCastName, fmt);
          m.springs?.reset(1);
        }
        // (Wildan out with the others, tahap 8: posed on their walk again next frame, not left in his seat; tahap 9:
        // or teaching in the classroom)
        lastOutKey = teachKey = "";
        needsRender = true;
        shadowDue = true;
      }
      // back out on the street: Wildan in his seat again (out of sight there), for when the camera comes back
      if (lobby && lobbyMod && !pairSeen && wClk.x > 0) {
        wClk.x = wClk.v = 0;
        wildanKey = "";
        lobby.placeSeats(fmt);
        lobby.roomDoor.rotation.y = 0;
        lobby.roomDoor.updateMatrixWorld();
        for (const m of pair) lobbyMod.seatK8(m, m.name as LobbyCastName, fmt);
        teachKey = "";
        shadowDue = true;
      }
      // Wildan and Andi sit in the meeting room, drawn once the camera is at Kreatekno's door (K5a.6, still: from
      // there the lobby's solid left wall hides the room's far end, where they sit; 30 rb triangles saved on the row)
      // (tahap 9: Andi stays in the lobby, out of sight from COMPANY; Wildan is left at its door once the camera is
      // through the back door: in the classroom his stand-in teaches, langkah 1)
      const pv = pair
        .map(
          (m) =>
            !!lobby &&
            xs >= LOBBY_START - 0.2 &&
            !(m.name === "andi" && atCompany) &&
            // (Wildan teaches in the classroom once the camera is through COMPANY's door: see below; tahap 10: not
            // drawn once the camera has left the classroom, which is not drawn either then)
            !(m.name === "wildan" && atCompany && xs > B12.out.s + 0.45 * B12.out.len),
        )
        .join();
      if (pv !== pairShown) {
        pairShown = pv;
        pair.forEach((m, i) => (m.mesh.visible = m.mesh.matrixWorldAutoUpdate = pv.split(",")[i] === "true"));
        shadowDue = true;
      }
      // Wildan types, then gets up and walks out through the room's door; Andi types on, looking up at him
      if (lobby && lobbyMod && pairSeen) {
        const mod = lobbyMod,
          wild = pair.find((m) => m.name === "wildan"),
          andi = pair.find((m) => m.name === "andi"),
          t = ambient ? time : 0,
          w = wClk.x,
          R = LOBBY.room;
        lobby.roomDoor.rotation.y = -mod.roomDoorAt(w, fmt);
        lobby.roomDoor.updateMatrixWorld();
        const key = `${fmt} ${w.toFixed(4)}`;
        if (key !== wildanKey) {
          wildanKey = key;
          lobby.placeSeats(fmt, [mod.chairBackAt(w), 0]);
          shadowDue = true;
        }
        // his left hand on the door's inner face near its free edge
        const push = (wc: number) => {
          const a = -mod.roomDoorAt(wc, fmt),
            px = -0.05,
            pz = -(R.door[0] - R.door[1]) + 0.15;
          return new THREE.Vector3(
            lx(R.glassX) + px * Math.cos(a) + pz * Math.sin(a),
            LOBBY.floor + 1.0,
            R.door[0] - px * Math.sin(a) + pz * Math.cos(a),
          );
        };
        // (past the lobby's part of their clock he walks with Heru and Bu Dewi: placeOutside poses him)
        if (wild?.mesh.visible && !wOut.on) mod.poseWildan(wild, w, t, fmt, push);
        // tahap 9: once the camera is through COMPANY's door he teaches in the classroom (moved there out of view):
        // standing left of the TV facing the class, his left arm out toward the screen (video 29–31 s)
        if (wild && room && wildanTeach && teachKey !== `${room.step}`) {
          teachKey = `${room.step}`;
          const C = classFrame(room.step),
            tv = C.tv;
          walkPose(wild, turnStride(new THREE.Vector3(C.wildan.x, 0, C.wildan.z), 0, 0, 1), {
            head: [0.02, -0.25],
            reachL: {
              // (at the screen's left edge, clear of the copy on it)
              at: new THREE.Vector3(tv.x - tv.w / 2 + 0.02, tv.y + 0.18, tv.z + 0.08),
              weight: 0.95,
              pole: new THREE.Vector3(0.6, 0.6, -0.5),
            },
          });
          wild.springs?.reset(1);
          shadowDue = true;
        } else if (!wildanTeach) teachKey = "";
        if (andi?.mesh.visible) {
          const W = mod.wildanTimes(fmt),
            up = smoothstep(0.4, 1.4, w) * (1 - smoothstep(W.doorway, W.doorway + 2, w)),
            head = wild?.rig.bone("head").getWorldPosition(new THREE.Vector3());
          mod.poseAndi(andi, t, head && up > 0 ? up * mod.andiLook(andi, head) : 0);
        }
      }
    }
    // beat 5 backs out over the desks: the staff's thought bubbles right by the camera step aside
    thoughts?.clear(xs > B5.rise ? c.pos : null, 2.2);
    // out on the street (beat 5) the room is not drawn (behind the facade it only costs draw calls); the open
    // door shows a backdrop of it instead. Heru and Bu Dewi show again once they come out.
    // (tahap 9: at COMPANY again, the room shows from the moment the leaves start to open; the staff are in the
    // classroom)
    // (tahap 10: and let go of again once COMPANY's leaves have swung shut in front of the camera backing out, ±2.5 m
    // from the door: with it, the frame cost up to 129 draw calls as more of the row came into view)
    const hide = atCompany
      ? xs < B12.into.s - 0.05 || xs > B15.exit.s + 0.53 * B15.exit.len
      : xs > B5.back + 0.1 && (c.pos.z > 0.6 || xs >= LOBBY_START);
    if (hide !== roomHidden || atCompany !== roomAtCompany || castPropsFresh) {
      castPropsFresh = false;
      roomHidden = hide;
      roomAtCompany = atCompany;
      // issue #31: tidied at the end of the day (switched while the room is hidden: the camera is up in the sky)
      desksTidy = atCompany;
      if (room) {
        room.group.visible = room.group.matrixWorldAutoUpdate = !hide;
        room.setTidy(desksTidy);
      }
      props.group.visible = props.group.matrixWorldAutoUpdate = !hide;
      // (not on the way out at night: the shut leaves' gap would show its warm day room)
      street.backdrop.visible = hide && !(atCompany && xs > B15.exit.s);
      if (thoughts) thoughts.group.visible = !hide && !atCompany;
      if (phone) phone.group.visible = !hide && !atCompany;
      shadowDue = true;
    }
    // the classroom and the holograms (tahap 9): their chunk loads as the camera rises into the sky; built with the
    // room's layout step, shown at COMPANY (the classroom only from near the back door: behind the wall it would only
    // cost draw calls)
    if (!classLoading && Math.max(xs, target * TAKE_SCREENS) > B9.up.s) {
      classLoading = true;
      void import("./sets/classroom")
        .then((mod) => {
          classMod = mod;
          needsRender = true;
        })
        .catch(reportError);
    }
    if (atCompany && room && classMod && (!classroom || classroom.step !== room.step)) {
      for (const g of [classroom?.group, holos?.group])
        if (g) {
          scene.remove(g);
          disposeTree(g, kit.shared);
        }
      classroom = classMod.buildClassroom(kit, room.step);
      holos = classMod.buildHolograms(
        kit,
        roomFrame(room.step).desks.map((d) => new THREE.Vector3(d.x, 1.56, d.z)),
      );
      scene.add(classroom.group, holos.group);
      crewInClass = false;
      shadowDue = true;
    }
    // (drawn until the wooden door has shut behind the camera on its way out, below)
    const classShown = atCompany && xs > intoX(INTO.backDoor - 0.12) && xs < B12.out.s + 0.6 * B12.out.len;
    if (classroom) classroom.group.visible = classroom.group.matrixWorldAutoUpdate = classShown;
    if (holos) holos.group.visible = atCompany && !hide;
    // the wooden back door swings open into the room as the camera nears it, and shuts again once the camera has
    // backed out of the classroom and over the counter (video 33 s: K13 with the door shut)
    if (room) {
      const open = atCompany
        ? -1.3 *
          smoothstep(intoX(0.72), intoX(0.84), xs) *
          (1 - smoothstep(B12.out.s + 0.42 * B12.out.len, B12.out.s + 0.58 * B12.out.len, xs))
        : 0;
      if (room.backDoor.rotation.y !== open) {
        room.backDoor.rotation.y = open;
        room.backDoor.updateMatrixWorld(true);
        shadowDue = true;
      }
    }
    // the staff sit in the classroom, at the desks facing the TV, listening; back at their own desks
    // when the visitor scrolls back up
    if (castMod && room) {
      if (atCompany && !crewInClass) {
        const C = classFrame(room.step);
        for (const m of crew) {
          const seat = classSeat(C, m.name);
          if (!seat) continue;
          m.mesh.position.set(seat.x, 0, seat.z);
          m.mesh.rotation.set(0, seat.rotY, 0);
          m.mesh.updateMatrixWorld(true);
          // (listening: upright, hands on the desk, heads to the TV; video 29–31 s)
          castMod.applyPose(m, castMod.CLASS_POSES[m.name] as Pose);
          m.springs?.reset(1);
        }
        crewInClass = true;
        sweat?.setVisible(false);
        shadowDue = true;
      } else if (!atCompany && crewInClass) {
        crewInClass = false;
        sweat?.setVisible(true);
        placeCrew();
      }
    }
    // past the back door the three walkers are left behind in the front room and at its door (out of view)
    const inClass = xs > intoX(INTO.backDoor);
    // (a member out of sight is not updated either: its skeleton's matrices cost every frame)
    for (const m of [heru, ...crew])
      if (m)
        m.mesh.visible = m.mesh.matrixWorldAutoUpdate =
          // (out on the street and in Kreatekno's lobby: Heru and Bu Dewi; tahap 9: the staff in the classroom)
          (!hide && !atCompany) ||
          (crewInClass && classShown && m !== heru && m.name !== "dewi") ||
          (outside && (m === heru || m.name === "dewi") && !inClass);
    // props of beats 3–4; the close-up hands show in the top views (their shadows need a redraw when they change)
    const pitch = new THREE.Euler().setFromQuaternion(c.quat, "YXZ").x;
    // a change of view is applied on the next frame (forearms, room actions)
    if (topView !== pitch < HANDS_PITCH) needsRender = true;
    topView = pitch < HANDS_PITCH;
    if (props.update(shown, pitch, b3, b4Time / B4_SECONDS)) {
      // the same 30-a-second cap; a change left over is drawn on a later frame
      if (ts - lastShadow >= 32) {
        renderer.shadowMap.needsUpdate = true;
        lastShadow = ts;
      } else shadowDue = true;
    }
    // blur along the whip pan: the angle turned since the last frame, as a share of the view's width
    const turn = 2 * Math.acos(Math.min(1, Math.abs(lastQuat.dot(c.quat))));
    lastQuat.copy(c.quat);
    const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(c.fov) / 2) * camera.aspect),
      whipping = (whipT > 0 && whipT < 1) || (deskWhipT > 0 && deskWhipT < 1),
      smear = whipping && !saver && rdt > 0 ? Math.min(0.08, ((turn / rdt) * (1 / 60)) / hfov) : 0;
    // at rest: the camera has caught up with the scroll (or is held on a keyframe: shots ignore the scroll)
    // (or after 1.5 s anyway, so a visitor scrolling all through the load does not hold the world back)
    const atRest = (opts.key || Math.abs(view.x - target) < 1e-3) && !whipping;
    if (drawWarm && (atRest || ts - warmAsked > 1500)) {
      warmDraw();
      drawWarm();
      drawWarm = null;
    }
    renderer.info.reset();
    // a frame that also redraws the shadow map (people moving, layout or size changes) is counted apart
    const shadowFrame = renderer.shadowMap.needsUpdate;
    if (smear > 0.003) {
      blur.render(scene, camera, smear);
      needsRender = true;
    } else renderer.render(scene, camera);
    birdsVisible = showBirds && sky.birdsInView(camera);

    frames++;
    // Quality ladder for GPUs that cannot keep up (measured: an Intel iGPU at 1440 × 810 missed 9–14 % of the
    // frames while scrolling, mostly sampling the 2048 shadow map): when 12 of the last 60 drawn frames missed the
    // display's refresh, the shadow map drops to 1024, then the pixel ratio by 0.25 down to 1. Never back up.
    // Counted only while the camera moves with the scroll and after the cast is built (its build slices delay
    // frames on any machine). Review shots and stills keep full quality.
    if (!opts.shot && !opts.key && !ladderDone && stats.cast.done && Math.abs(view.v) > 1e-4 && dt < 0.1) {
      vsync = Math.min(vsync, Math.max(dt, 1 / 250));
      const missed = dt > vsync * 1.6 ? 1 : 0;
      slow += missed - slowWin[slowAt];
      slowWin[slowAt] = missed;
      slowAt = (slowAt + 1) % slowWin.length;
      if (slow >= 12) {
        slowWin.fill(0);
        slow = 0;
        if (!shadowLow && !saver && !coarse) shadowLow = true;
        else if (renderer.getPixelRatio() > 1) dprCap = Math.max(1, renderer.getPixelRatio() - 0.25);
        else ladderDone = true;
        resize();
      }
    }
    // the shadow pass is counted apart: it runs only while Heru or the door moves
    if (shadowFrame) {
      stats.shadow.calls = renderer.info.render.calls;
      stats.shadow.triangles = renderer.info.render.triangles;
    } else {
      stats.calls = renderer.info.render.calls;
      stats.triangles = renderer.info.render.triangles;
    }
    stats.pixelRatio = renderer.getPixelRatio();
    stats.ao = aoState;
    stats.key = c.key;

    const quads: Record<string, Quad | null> = {};
    // (inside Kreatekno the billboard is behind walls the HTML can't be hidden by: from K8 it projected through the
    // meeting room's window)
    const pastDoor = xs > LOBBY_START + 0.35;
    for (const a of [
      ...anchors,
      ...props.copyAnchors(),
      ...journey.map((j) => j.anchor),
      ...lobbyCopy.map((l) => l.anchor),
      ...plaqueCopy,
      practiceCopy(),
      ...deskCopy().map((d) => d.anchor),
    ]) {
      const q = pastDoor && anchors.includes(a) ? null : projectAnchor(a, camera, width, height);
      quads[a.name] = q && quadVisible(q, width, height) ? q : null;
    }
    if (sizesKey !== `${width} ${height} ${room?.step}`) measureCopy();
    // the panels' copy is printed on them: shown whenever a panel is on screen out on the street (its shop built)
    const fade: Record<string, number> = { ...props.fade };
    // (and gone once the camera heads for Kreatekno's door: from inside the lobby the panels are seen from behind)
    for (const j of journey) fade[j.anchor.name] = xs > B5.back + 0.3 && !pastDoor && (j.shop < 2 || row) ? 1 : 0;
    // the lobby's copy shows at its hold, once the lobby is built (tahap 7). On 9:16 a box cut by the screen's edges
    // or the page's header (a neighbour of the item being read, langkah 6) fades out as it leaves: the item read at a
    // stop is always wholly in view, a cut neighbour at most 93%
    const lf = lobbyCopyFade(xs);
    for (const l of lobbyCopy) {
      const q = quads[l.anchor.name];
      fade[l.anchor.name] = lobby
        ? lf[l.hold] * (fmtT >= 0.5 && q ? smoothstep(0.95, 0.995, inView(q, safeTop)) : 1)
        : 0;
    }
    // the plaque's (tahap 8): at its hold, a column cut by the screen's edges on 9:16 fading as it leaves (the lobby's rule)
    const pf = plaqueCopyFade(xs);
    for (const a of plaqueCopy) {
      const q = quads[a.name];
      fade[a.name] = row ? pf * (fmtT >= 0.5 && q ? smoothstep(0.95, 0.995, inView(q, safeTop)) : 1) : 0;
    }
    // the desks' (issue #30): before in beat 2 from the moment Heru walks in, after at K11.1 and K13; printed on the
    // desks, cut by the screen's sides with them (the user, 16 Nov), and cut around Heru where he stands in front of
    // one (HTML can't be hidden behind him)
    const heruAhead = heru?.mesh.visible && room?.group.visible ? heruOnScreen(heru) : null;
    const clips: Record<string, string> = {};
    for (const d of deskCopy()) {
      const q = quads[d.anchor.name],
        size = copySizes[d.anchor.name];
      fade[d.anchor.name] = room?.group.visible && q ? deskCopyFade(d, xs, whip, fmtT >= 0.5, ease(deskWhipT)) : 0;
      if (q && size && heruAhead && d.phase === "before" && fade[d.anchor.name] > 0.01)
        clips[d.anchor.name] = cutAround(q, d.anchor, size, heruAhead);
    }
    // the TV's (tahap 9): at the K12 hold, while the classroom is shown
    fade.practice = classroom?.group.visible ? practiceCopyFade(xs) : 0;
    // the epilogue over the road at K16 (screen-space, no anchor)
    fade.epilogue = epilogueFade(xs);
    opts.onFrame?.({ p: shown, key: c.key, anchors: quads, fade, sizes: copySizes, clips });
    // Reveal only after the complete counter scene has been prepared and actually drawn.
    if (!readyFired && assetsReady && !disposed) {
      readyFired = true;
      opts.onReady?.();
      // Prepare the next set during the intro, instead of starting its download at the binder.
      if (!opts.shot) rowPreloadTimer = setTimeout(() => void loadRow().catch(reportError), 800);
    }
  };

  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    lost = true;
    opts.onContextLost?.(++lostCount);
  });
  canvas.addEventListener("webglcontextrestored", () => {
    lost = false;
    renderer.shadowMap.needsUpdate = true;
    needsRender = true;
  });

  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  // The K0 still remains while all K0–K4 resources (including close-up hands) are prepared.
  // stills, review shots and the AO bake have the whole row from the start
  bootStep("sets");
  const setsAO = Promise.all([provideAO(extAO).then(() => bootStep("aoExt")), roomAO.then(() => bootStep("aoRoom"))]);
  // The sets' shaders (their AO maps change the programs, so after those) compile while the cast is still being
  // built; the final warm-up then only has the cast's own programs left (measured 10 Nov: the boot waited for both).
  if (!opts.shot)
    void setsAO
      .then(waitForAO)
      .then(() => (assetsReady ? undefined : warm()))
      .catch(reportError);
  void Promise.all([
    setsAO,
    castReady,
    props.ready.then(() => bootStep("props")),
    street.ready.then(() => bootStep("billboard")),
    opts.shot ? loadRow() : null,
    // stills, shots and the AO bake have the lobby from the start too
    opts.shot ? loadLobby() : null,
  ])
    .then(waitForAO)
    .then(() => warm(true))
    .then(() => {
      if (disposed) return;
      assetsReady = true;
      needsRender = true;
    })
    .catch(reportError);
  raf = requestAnimationFrame(frame);

  return {
    /** Scroll position of the take, 0..1; the camera eases toward it. */
    setTarget(p: number) {
      target = Math.min(1, Math.max(0, p));
    },
    /** Jump without easing (keyframe links, tools). */
    jump(p: number) {
      target = view.x = gate.goal = Math.min(1, Math.max(0, p));
      view.v = 0;
      gate.catching = false;
      gate.v = 0;
      whipT = whipTarget(target);
      deskWhipT = deskWhipTarget(target);
      heruClk.x = heruClock(target, fmtT);
      heruClk.v = 0;
      heru3Time = heru3Clock(target, room?.step ?? layoutStep(fmtT), fmtT);
      b4Time = beat4Clock(target);
      outClk.x = scrollClock(target * TAKE_SCREENS);
      outClk.v = 0;
      wClk.x = wildanAt(target * TAKE_SCREENS);
      wClk.v = 0;
      // (Wildan with the others, not behind them: a jump puts him where their clock is, tahap 8)
      Object.assign(wOut, { on: outClk.x > BT.w2, off: 0, c: outClk.x });
      lastOutKey = "";
      nodT = target * TAKE_SCREENS >= NOD_AT ? 1 : 0;
      lastHeruKey = "";
      for (const m of crew) m.springs?.reset(opts.shot ? 1 : 0);
      for (const m of pair) m.springs?.reset(1);
      needsRender = true;
    },
    /** Draws one more frame (tools: a frame without the shadow pass, for the draw call count). */
    redraw() {
      needsRender = true;
    },
    /** Stops rendering while the stage is off screen. */
    setRunning(on: boolean) {
      running = on;
      if (on) needsRender = true;
    },
    setSaver(on: boolean) {
      saver = on;
      lamps.forEach((l) => (l.visible = !saver));
      resize();
    },
    stats: () => stats,
    /** Live objects, for dev tools (camera solve, review shots). */
    debug: () => ({
      scene,
      camera,
      heru,
      crew,
      room,
      holos,
      fmtT,
      scroll: { shown: view.x, target },
      pair,
      // (with the walkers' timelines from the lobby on, for review tools)
      clocks: { out: outClk.x, wildan: wClk.x, wildanOut: { ...wOut }, LT, BT },
      doors: { kre: row?.doorHinge.rotation.y ?? 0, room: lobby?.roomDoor.rotation.y ?? 0 },
      counter: { ...props.fade, clock3: heru3Time, clock4: b4Time },
    }),
    keyP,
    canvas,
    renderer,
    /** True once the AO maps are on (loaded, or computed in the browser). */
    aoDone: () => !baking && (aoState === "siap" || aoState === "mati"),
    /** Baked maps as grey PNG data URLs, for tools/render. */
    aoExport: () => [...baked].map(([id, { data, res }]) => ({ id, w: res[0], h: res[1], png: encodeMap(data, res) })),
    dispose() {
      if (disposed) return;
      disposed = true;
      noteDFGLUT(renderer, scene);
      abort.abort();
      clearTimeout(rowPreloadTimer);
      for (const resolve of aoWaiters) resolve();
      aoWaiters.clear();
      drawWarm?.();
      drawWarm = null;
      cancelAnimationFrame(raf);
      ro.disconnect();
      timer.dispose();
      disposeTree(scene);
      kit.dispose();
      light.dispose();
      blur.dispose();
      heru?.dispose();
      phone?.dispose();
      sweat?.dispose();
      thoughts?.dispose();
      for (const m of crew) m.dispose();
      for (const m of pair) m.dispose();
      renderer.dispose();
      releaseDFGLUT();
      canvas.remove();
    },
  };
}

export type World = Awaited<ReturnType<typeof mount>>;

/**
 * Copy surfaces on the billboard face: the whole face (phones: kicker and headline), and its upper and lower
 * parts (desktop: kicker and headline above, body and buttons below).
 */
export const FACE_SPLIT = 0.56;
function billboardAnchors() {
  const f = billboardFace(),
    topH = f.hh * FACE_SPLIT,
    botH = f.hh - topH;
  return [
    rectAnchor("face", f.cx, f.cy, f.z, f.hw, f.hh),
    rectAnchor("faceTop", f.cx, f.cy + f.hh - topH, f.z, f.hw, topH),
    rectAnchor("faceBottom", f.cx, f.cy - f.hh + botH, f.z, f.hw, botH),
  ];
}
/** Width / height of each anchor, so the page can size the HTML boxes without distorting the text. */
export function anchorAspects() {
  const out: Record<string, number> = {};
  for (const a of billboardAnchors())
    out[a.name] = a.corners[0].distanceTo(a.corners[1]) / a.corners[0].distanceTo(a.corners[2]);
  return out;
}

/** Convex hull of points (Andrew's monotone chain). */
function convexHull(pts: [number, number][]) {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: number[], a: number[], b: number[]) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: [number, number][] = [],
    upper: [number, number][] = [];
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
    lower.push(q);
  }
  for (const q of p.reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
    upper.push(q);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}
