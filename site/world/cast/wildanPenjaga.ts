import * as THREE from "three";
import { G, mtx, type Vec3 } from "../core/kit";
import { weave } from "./atlas";
import { headRings } from "./body";
import { loft } from "./loft";
import { buildMember, frontU, type Ctx, type MemberSpec } from "./member";
import { axesY, sleeveRings } from "./wardrobe";
import { WILDAN_BASE, wildanHair, lanyard, wildanLegs } from "./wildan";

const BLACK = "#1d1c24";
const INSERT = "#2c2a35";
const PURPLE = "#9f0ed6";
const [wristX, wristY, wristZ] = WILDAN_BASE.body.wrist;
const wristR: Vec3 = [-wristX, wristY, wristZ];
const gripR: Vec3 = [-wristX, wristY - 0.06, wristZ];
export const clipboardGrip = mtx([wristX - 0.062, wristY - 0.18, wristZ + 0.036], [Math.PI / 2, Math.PI / 2, 0]);
export const paperSurface = -0.0095;
export const penTip: Vec3 = [-wristX + 0.0692, wristY - 0.1262, wristZ + 0.0485];

// The shared head projects its face texture along z. Give the exposed rear jaw
// its own skin surface, following the head rings from chin to hairline.
function museumNape(c: Ctx) {
  const segments = c.seg(26, 18);
  const jaw = loft(headRings(c.b).slice(0, 5), segments, { caps: false });
  const index = jaw.getIndex()!;
  const uv = jaw.getAttribute("uv");
  const rear: number[] = [];
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i),
      b = index.getX(i + 1),
      d = index.getX(i + 2);
    const u = (uv.getX(a) + uv.getX(b) + uv.getX(d)) / 3;
    if (u < 0.125 || u > 0.875) rear.push(a, b, d);
  }
  jaw.setIndex(rear);
  jaw.translate(0, 0, -0.001);
  c.fig.add(jaw, c.skin, "head");
}

function museumTop(c: Ctx) {
  const hem = 0.742,
    neck = 1.335;
  // The hem overlaps the top of the legs (0.75) and clears the belt (0.775–0.8).
  // At the shoulder the cut follows the tangent of the rounded sleeve head.
  const cut: [number, number, number][] = [
    [hem, 0.19, 0.133],
    [0.775, 0.195, 0.137],
    [0.815, 0.193, 0.135],
    [0.95, 0.176, 0.118],
    [1.06, 0.184, 0.123],
    [1.15, 0.188, 0.125],
    [1.2, 0.197, 0.123],
    [1.25, 0.216, 0.118],
    [1.28, 0.207, 0.108],
    [1.295, 0.181, 0.102],
    [1.309, 0.14, 0.094],
    [1.325, 0.095, 0.08],
    [neck, 0.072, 0.068],
  ];
  c.torso(
    cut,
    c.cell(512, 256, (g, w, h) => {
      weave(g, w, h, BLACK, 0.05, 62);
      const x = frontU(w, 0.185),
        y = axesY(h, hem, neck);
      g.fillStyle = INSERT;
      g.beginPath();
      g.moveTo(x(-0.067), 0);
      g.lineTo(x(0.067), 0);
      g.lineTo(x(0), y(1.18));
      g.fill();
    }),
    [hem, neck],
  );
  c.fig.add(
    loft(
      [
        { y: 1.321, rx: 0.102, rz: 0.084, z: 0.004 },
        { y: 1.339, rx: 0.074, rz: 0.069, z: 0.001 },
      ],
      24,
      { caps: false },
    ),
    c.swatch(INSERT),
    "chest",
  );
  // A hemispherical sleeve head centred on the shoulder pivot keeps its
  // overlap with the chest when the IK turns the arm to read, point or wave.
  const radius = 0.063;
  const length = Math.hypot(...c.b.wrist.map((v, i) => v - c.b.shoulder[i]));
  const cap = [0, Math.PI / 8, Math.PI / 4, (3 * Math.PI) / 8].map((angle): [number, number, number] => [
    (-radius * Math.cos(angle)) / length,
    radius * Math.sin(angle),
    radius * Math.sin(angle) * 0.97,
  ]);
  c.arms(
    [...cap, ...sleeveRings(radius).filter(([t]) => t >= 0)],
    c.cell(128, 128, (g, w, h) => weave(g, w, h, BLACK, 0.05, 63)),
  );
}

function clipboard(c: Ctx) {
  // In board space +z is the back. The clip wraps around the top edge to the paper.
  const add = (width: number, height: number, depth: number, radius: number, up: number, out: number, color: string) =>
    c.fig.add(
      G.rbox(width, height, depth, radius).translate(0, up, out).applyMatrix4(clipboardGrip),
      c.swatch(color),
      "handL",
    );
  add(0.186, 0.244, 0.014, 0.006, 0, 0, "#8a6a4a");
  add(0.164, 0.219, 0.003, 0.001, -0.002, paperSurface + 0.0015, "#fffdf6");
  add(0.072, 0.028, 0.025, 0.004, 0.116, -0.001, "#b6bbe2");
}

function pen(c: Ctx) {
  const tip = new THREE.Vector3(...penTip);
  const tail = new THREE.Vector3(-wristX + 0.0142, wristY - 0.0352, wristZ + 0.0635);
  const length = tail.distanceTo(tip);
  const rotation = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    tip.clone().sub(tail).normalize(),
  );
  const nib = 0.015;
  const radius = 0.0055;
  const add = (geometry: THREE.BufferGeometry, distance: number, color: string) => {
    geometry
      .translate(0, distance, 0)
      .applyQuaternion(rotation)
      .translate(...tail.toArray());
    c.fig.add(geometry, c.swatch(color, 0.48), "penGrip");
  };
  add(new THREE.CylinderGeometry(radius, radius, length - nib, 8), (length - nib) / 2, "#335ebe");
  add(new THREE.ConeGeometry(radius, nib, 8), length - nib / 2, "#263149");
}

export const WILDAN_PENJAGA_SPEC: MemberSpec = {
  ...WILDAN_BASE,
  name: "wildanPenjaga",
  curl: { L: 0.76, R: 0.52 },
  extraJoints: [...WILDAN_BASE.extraJoints!, { name: "penGrip", parent: "handR", at: gripR }],
  handWeights: (side, figure) =>
    side === "R"
      ? figure.chain(
          [
            ["handR", wristR],
            ["penGrip", gripR],
          ],
          0.04,
        )
      : "handL",
  dress(c) {
    museumNape(c);
    wildanHair(c);
    museumTop(c);
    wildanLegs(c);
    lanyard(
      c,
      PURPLE,
      (s) => [
        [0, 1.337, -0.08],
        [s * 0.065, 1.336, -0.045],
        [s * 0.083, 1.335, 0.025],
        [s * 0.081, 1.322, 0.078],
        [s * 0.075, 1.301, 0.099],
        [s * 0.067, 1.275, 0.115],
        [s * 0.056, 1.245, 0.127],
        [s * 0.045, 1.2, 0.134],
        [0, 1.075, 0.136],
      ],
      1.0,
      0.137,
      (g, w, h) => {
        g.fillStyle = "#fff";
        g.fillRect(0, 0, w, h);
        g.fillStyle = PURPLE;
        g.beginPath();
        g.arc(w / 2, h * 0.3, w * 0.21, 0, Math.PI * 2);
        g.fill();
      },
    );
    clipboard(c);
    pen(c);
  },
};

export const buildWildanPenjaga = (opts: { saver?: boolean } = {}) => buildMember(WILDAN_PENJAGA_SPEC, opts);
