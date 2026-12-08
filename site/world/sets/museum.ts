import * as THREE from "three";
import { LIP_Y } from "../meja/kamera";
import { createDeskSign } from "../meja/papan";

const RAIL_TOP = 1.72;

/** Balkon, dengan galeri bawah di balik langkan dan bibir depan tepat pada z = 0. */
export function buildMuseum(label: string) {
  const group = new THREE.Group();
  const cube = new THREE.BoxGeometry();
  const geometries: THREE.BufferGeometry[] = [cube];
  const materials: THREE.Material[] = [];
  function surface(color: string, roughness = 0.92, metalness = 0) {
    const mat = new THREE.MeshStandardMaterial({ color, roughness, metalness });
    materials.push(mat);
    return mat;
  }
  function box(x: number, y: number, z: number, w: number, h: number, d: number, mat: THREE.Material) {
    const part = new THREE.Mesh(cube, mat);
    part.position.set(x, y, z);
    part.scale.set(w, h, d);
    group.add(part);
    return part;
  }
  function row(spacing: number, y: number, z: number, w: number, h: number, d: number, mat: THREE.Material) {
    const row = new THREE.InstancedMesh(cube, mat, 19);
    for (let i = 0; i < row.count; i++) {
      row.setMatrixAt(i, new THREE.Matrix4().makeScale(w, h, d).setPosition((i - 9) * spacing, y, z));
    }
    group.add(row);
    return row;
  }
  const wall = surface("#171d58");
  const molding = surface("#222957", 0.73);
  const shadow = surface("#101540");
  box(0, 4, -6.2, 48, 18, 0.3, wall);
  const pillars = row(2.45, 4, -6, 0.18, 18, 0.16, molding);
  const reveals = row(2.45, 4, -5.99, 0.035, 18, 0.16, shadow);
  reveals.position.x = 0.107;
  box(0, 3.92, -6, 48, 0.055, 0.19, molding);
  // Dinding galeri di belakang balkon.
  box(0, -0.5, -4.4, 48, 2.6, 0.2, shadow);
  const bays = row(1.35, 0.27, -4.24, 0.98, 0.85, 0.14, surface("#242c60"));
  box(0, 0.85, -4.32, 48, 0.075, 0.26, molding);
  const rail = surface("#aa9bc9", 0.46, 0.26);
  const lip = box(0, LIP_Y - 0.08, -0.09, 48, 0.16, 0.18, rail);
  const handrail = box(0, RAIL_TOP - 0.06, -1.26, 48, 0.104, 0.16, rail);
  const trim = box(0, RAIL_TOP - 0.008, -1.26, 48, 0.016, 0.18, surface("#d3c8eb", 0.36, 0.3));
  trim.name = "museum-handrail";
  const panelBottom = -0.45;
  const panelTop = RAIL_TOP - 0.08;
  const panel = box(0, (panelTop + panelBottom) / 2, -1.28, 48, panelTop - panelBottom, 0.11, surface("#25295d"));
  panel.name = "museum-parapet";
  const posts = row(0.84, panel.position.y, -1.219, 0.045, panel.scale.y, 0.035, surface("#675f8c", 0.62));

  function pennant(color: string, length: number) {
    const shape = new THREE.Shape();
    shape.moveTo(-0.23, 2);
    shape.lineTo(0.23, 2);
    shape.lineTo(0.23, -length);
    shape.lineTo(0, -length + 0.14);
    shape.lineTo(-0.23, -length);
    shape.closePath();
    const geometry = new THREE.ShapeGeometry(shape);
    geometries.push(geometry);
    const cloth = new THREE.Mesh(geometry, surface(color, 1));
    group.add(cloth);
    return cloth;
  }
  const blue = pennant("#30528e", 1.02);
  const green = pennant("#247f77", 0.75);
  const lamp = new THREE.Group();
  const shade = new THREE.CylinderGeometry(0.115, 0.42, 0.32, 24);
  const diffuser = new THREE.CylinderGeometry(0.385, 0.385, 0.018, 24);
  geometries.push(shade, diffuser);
  lamp.add(new THREE.Mesh(shade, surface("#922dc2", 0.38, 0.18)));
  const porcelain = surface("#fff0ce", 0.6);
  porcelain.emissive.set("#ffd8a2");
  const glow = new THREE.Mesh(diffuser, porcelain);
  glow.position.y = -0.16;
  lamp.add(glow);
  const bulb = new THREE.PointLight("#ffd4a1", 14, 6, 2);
  bulb.position.y = -0.24;
  lamp.add(bulb);
  const cord = new THREE.Mesh(cube, molding);
  cord.scale.set(0.016, 5, 0.016);
  cord.position.y = 2.66;
  lamp.add(cord);
  group.add(lamp);
  const sign = createDeskSign({ title: "KREATEKNO", sub: label }, 0, -5.7);
  group.add(sign.mesh);

  // Jangkar layar menjaga papan dan lampu di luar area teks saat ukuran panggung berubah.
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1));
  const ndc = new THREE.Vector2();
  function frame(camera: THREE.PerspectiveCamera, width: number, height: number, compact: boolean) {
    function hang(part: THREE.Object3D, x: number, y: number, z: number) {
      ray.setFromCamera(ndc.set(x * 2 - 1, 1 - y * 2), camera);
      plane.constant = -z;
      ray.ray.intersectPlane(plane, part.position);
    }
    hang(lamp, compact ? 0.8 : 0.38, compact ? 0.3 : 0.22, -3.7);
    hang(blue, compact ? 0.14 : 0.46, 0.07, -5.85);
    hang(green, compact ? 0.29 : 0.54, 0.07, -5.85);
    const signWidth = compact ? Math.min(180, width * 0.37) : Math.min(250, width * 0.19);
    const signScale =
      (2 * (camera.position.z + 5.7) * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * signWidth) / (height * 1.7);
    sign.mesh.scale.setScalar(signScale);
    hang(sign.mesh, compact ? (18 + signWidth / 2) / width : 0.81, compact ? 0.32 : 0.24, -5.7);
  }
  return {
    group,
    lampLight: bulb,
    railing: [lip, handrail, trim, panel, posts],
    drawSign: sign.draw,
    frame,
    dispose() {
      sign.dispose();
      for (const instances of [pillars, reveals, bays, posts]) instances.dispose();
      for (const geometry of geometries) geometry.dispose();
      for (const material of materials) material.dispose();
    },
  };
}
