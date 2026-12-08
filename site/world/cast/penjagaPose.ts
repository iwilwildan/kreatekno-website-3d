import * as THREE from "three";
import type { Vec3 } from "../core/kit";
import type { CastMember } from "./member";
import { applyPose, type Pose } from "./poses";
import { clipboardGrip, paperSurface, penTip, WILDAN_PENJAGA_SPEC } from "./wildanPenjaga";

const hold: Pose = {
  seat: null,
  L: { at: [0.235, 1.04, 0.26], fingers: [-0.88, 0.25, 0.27], elbow: [0.45, 0.89, -0.06] },
  face: { smile: 0.36, browLift: 0.002 },
};

export const PENJAGA_POSES = {
  write: { ...hold, head: [0.49, 0.12, 0.025], lids: 0.2 },
  idle: { ...hold, head: [0.32, 0.16, 0.02], lids: 0.16 },
  look: { ...hold, spine: [0.12, -0.08, 0], head: [0.49, -0.31, 0.035], lids: 0.24 },
  point: {
    ...hold,
    spine: [0.07, -0.05, 0],
    head: [0.37, -0.34, 0.03],
    R: { at: [-0.39, 0.99, 0.24], fingers: [-0.46, -0.9, 0.24], elbow: [-0.37, 1.06, 0.04] },
  },
  wave: {
    ...hold,
    head: [-0.04, -0.05, -0.07],
    R: { at: [-0.33, 1.46, 0.16], fingers: [-0.16, 1, 0.12], elbow: [-0.42, 1.21, 0.02] },
    face: { smile: 0.64, browLift: 0.008 },
  },
  nod: { ...hold, head: [0.24, 0, -0.025], lids: 0.48 },
  click: {
    ...hold,
    chest: [-0.06, 0.04, 0.08],
    head: [-0.14, -0.1, 0.12],
    R: { at: [-0.38, 1.13, 0.24], fingers: [-0.29, 0.56, 0.8], elbow: [-0.54, 0.88, 0.09] },
    face: { browLift: 0.013, browTilt: 0.16, open: 0.52, smile: 0 },
  },
} satisfies Record<string, Pose>;

export const penjagaGlance: Pose = { ...PENJAGA_POSES.write, head: [0.015, -0.06, 0], lids: 0 };

const boardRotation = new THREE.Quaternion().setFromEuler(
  new THREE.Euler(THREE.MathUtils.degToRad(40), 0.04, -0.06, "YXZ"),
);
const boardInHand = new THREE.Quaternion().setFromRotationMatrix(clipboardGrip);
const handInBoard = boardInHand.clone().invert();
const leftRotation = boardRotation.clone().multiply(handInBoard);
const wristY = new THREE.Vector3(-0.93, 0.22, -0.29).normalize();
const wristZ = new THREE.Vector3(0, 0, 1).cross(wristY).normalize();
const wristX = wristY.clone().cross(wristZ);
const wristRotation = new THREE.Quaternion()
  .setFromRotationMatrix(new THREE.Matrix4().makeBasis(wristX, wristY, wristZ))
  .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.24));
const boardCenter = new THREE.Vector3(0.091, 1.065, 0.366);
const fingerAxis = new THREE.Vector3(0, 0, 1);
const [wristBindX, wristBindY, wristBindZ] = WILDAN_PENJAGA_SPEC.body.wrist;
const wristBindL: Vec3 = [wristBindX, wristBindY, wristBindZ];
const wristBindR: Vec3 = [-wristBindX, wristBindY, wristBindZ];
const penGap = 0.0006;

/** Menempatkan goresan pada bidang kertas, dengan jari dan pena di sendi genggam yang sama. */
export function applyPenjagaPose(member: CastMember, pose: Pose, face = true, writingTime = 0) {
  applyPose(member, pose, face);
  if (pose === PENJAGA_POSES.idle || pose === PENJAGA_POSES.wave || pose === PENJAGA_POSES.nod) return;

  const { rig, mesh } = member;
  const point = (p: Vec3) => new THREE.Vector3(...member.point(p));
  const onBoard = (x: number, y: number, z: number) =>
    point(new THREE.Vector3(x, y, z).applyMatrix4(clipboardGrip).toArray());
  const rotation = mesh.getWorldQuaternion(new THREE.Quaternion());
  const left = rig.bone("handL");
  const boardOffset = onBoard(0, 0, 0).sub(point(wristBindL));
  const leftTarget = boardCenter.clone().sub(boardOffset.clone().applyQuaternion(leftRotation));
  rig.ik(
    "upperArmL",
    "lowerArmL",
    "handL",
    mesh.localToWorld(leftTarget),
    mesh.localToWorld(new THREE.Vector3(0.43, 0.9, 0.02)),
  );
  left.quaternion.copy(
    left.parent!.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(rotation).multiply(leftRotation),
  );
  if (pose !== PENJAGA_POSES.write && pose !== penjagaGlance && pose !== PENJAGA_POSES.look) {
    rig.root.updateMatrixWorld(true);
    return;
  }

  const raised = pose !== PENJAGA_POSES.write;
  const phase = writingTime * ((2 * Math.PI) / 0.82);
  const stroke = Math.sin(phase);
  const grip = rig.bone("penGrip");
  grip.rotation.z = raised ? 0 : stroke * 0.065;
  const right = rig.bone("handR");
  const fingerOffset = point(penTip).sub(point(wristBindR));
  fingerOffset.sub(grip.position).applyQuaternion(grip.quaternion).add(grip.position);
  const handRotation = boardRotation
    .clone()
    .multiply(wristRotation)
    .multiply(new THREE.Quaternion().setFromAxisAngle(fingerAxis, stroke * 0.09));
  const paper = onBoard(-0.019 + stroke * 0.022, 0.015 + Math.sin(phase * 2) * 0.009, paperSurface);
  const tipAt = left.localToWorld(paper.sub(point(wristBindL)));
  const lift = new THREE.Vector3(0, 0, raised ? -0.025 : -penGap).applyQuaternion(boardRotation);
  const modelToWorld = new THREE.Matrix3().setFromMatrix4(mesh.matrixWorld);
  tipAt.add(lift.applyMatrix3(modelToWorld));
  const wristOffset = fingerOffset.applyQuaternion(handRotation).applyMatrix3(modelToWorld);
  rig.ik(
    "upperArmR",
    "lowerArmR",
    "handR",
    tipAt.sub(wristOffset),
    mesh.localToWorld(new THREE.Vector3(-0.43, 0.98, 0.13)),
  );
  right.quaternion.copy(
    right.parent!.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(rotation).multiply(handRotation),
  );
  rig.root.updateMatrixWorld(true);
}

/** Menjaga lintasan ujung pena di ruang papan saat siku dan pergelangan berganti pose. */
export function penjagaWritingArm(member: CastMember) {
  const { rig } = member;
  const left = rig.bone("handL");
  const upper = rig.bone("upperArmR");
  const forearm = rig.bone("lowerArmR");
  const right = rig.bone("handR");
  const grip = rig.bone("penGrip");
  const bones = [upper, forearm, right, grip];
  const saved = bones.map(() => new THREE.Quaternion());
  const tipInGrip = new THREE.Vector3(...member.point(penTip))
    .sub(new THREE.Vector3(...member.point(wristBindR)))
    .sub(rig.rest.get("penGrip")!);
  const paperInLeft = new THREE.Vector3(
    ...member.point(new THREE.Vector3(0, 0, paperSurface).applyMatrix4(clipboardGrip).toArray()),
  ).sub(new THREE.Vector3(...member.point(wristBindL)));
  const targetTip = new THREE.Vector3();
  const targetElbow = new THREE.Vector3();
  const targetHand = new THREE.Quaternion();
  const targetGrip = new THREE.Quaternion();
  const tip = new THREE.Vector3();
  const elbow = new THREE.Vector3();
  const hand = new THREE.Quaternion();
  const pen = new THREE.Quaternion();
  const rotation = new THREE.Quaternion();
  const parentRotation = new THREE.Quaternion();
  const wrist = new THREE.Vector3();
  const pole = new THREE.Vector3();
  const offset = new THREE.Vector3();
  const restore = () => bones.forEach((bone, i) => bone.quaternion.copy(saved[i]));
  return {
    capture() {
      left.worldToLocal(grip.localToWorld(targetTip.copy(tipInGrip)));
      left.worldToLocal(forearm.getWorldPosition(targetElbow));
      targetHand.copy(left.getWorldQuaternion(rotation).invert()).multiply(right.getWorldQuaternion(rotation));
      targetGrip.copy(grip.quaternion);
    },
    apply(amount: number) {
      bones.forEach((bone, i) => saved[i].copy(bone.quaternion));
      tip.lerp(targetTip, amount);
      elbow.lerp(targetElbow, amount);
      hand.slerp(targetHand, amount);
      pen.slerp(targetGrip, amount);
      grip.quaternion.copy(pen);

      // Saat kembali dari samping, bawa ujung pena ke sisi kertas sebelum mencapai tepi papan.
      wrist.copy(tip).sub(paperInLeft).applyQuaternion(handInBoard);
      const nearBoard = 1 - THREE.MathUtils.smoothstep(Math.abs(wrist.x), 0.105, 0.19);
      wrist.z -= nearBoard * Math.max(0, wrist.z + penGap);
      left.localToWorld(wrist.applyQuaternion(boardInHand).add(paperInLeft));
      left.localToWorld(pole.copy(elbow));
      left.getWorldQuaternion(rotation).multiply(hand);
      offset
        .copy(tipInGrip)
        .applyQuaternion(pen)
        .add(grip.position)
        .applyQuaternion(rotation)
        .multiplyScalar(member.mesh.scale.x);
      rig.ik("upperArmR", "lowerArmR", "handR", wrist.sub(offset), pole);
      right.quaternion.copy(right.parent!.getWorldQuaternion(parentRotation).invert().multiply(rotation));
      rig.root.updateMatrixWorld(true);
      return restore;
    },
  };
}
