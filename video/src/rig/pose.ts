import { Easing } from "remotion";

// Pose of a layered 2D character ("người que" rig).
//
// Units: "rig units" (u) = the units of the character drawings
// (characters are 960 u tall from hat to below the feet; 1 u = height/960
// in world units). Origin = the character's base point on the floor,
// +x to the right of the screen, +y up. Feet rest at y = 13, the hip at
// y = 175, the neck at y = 435.
//
// Every value is a plain number (or pair) so poses can be blended frame by
// frame; the few discrete fields (mouth, sword state) switch half way.

export type P2 = [number, number];

export type Mouth = "flat" | "smile" | "frown" | "o" | "grit" | "grin" | "shout" | "smirk";

export type SwordState = {
  grip: P2; // where the hand holds the hilt, rig units
  angle: number; // blade direction in degrees (0 = +x, 90 = up)
  hands: "none" | "R" | "L" | "LR"; // which hands hold it ("none" = sheathed)
};

export type Pose = {
  hip: P2; // hip centre
  lean: number; // torso lean in degrees, + tips the shoulders toward +x
  footL: P2; // foot centres (screen-left / screen-right foot)
  footR: P2;
  handL: P2; // hand targets (ignored for a hand that holds the sword)
  handR: P2;
  elbowL: number; // sign of the elbow bend (+1 / −1)
  elbowR: number;
  frontL: number; // 1 = arm drawn in front of the body, 0 = behind
  frontR: number;
  headTilt: number; // degrees, + tilts toward +x
  headTurn: number; // −1..1: face features slide toward that side (looking left/right)
  headLift: number; // u, head offset along the neck (jolts)
  gaze: P2; // −1..1 iris offset inside the eye
  eyeOpen: number; // 0 closed … 1 normal … 1.3 wide
  eyeSize: number; // 1 normal, <1 narrowed/tiny, >1 shocked
  browRaise: number; // −1 low … 1 high
  browAngle: number; // degrees: + angry (inner ends down), − worried
  mouth: Mouth;
  sword: SwordState;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp2 = (a: P2, b: P2, t: number): P2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// shortest way round for angles
const lerpAngle = (a: number, b: number, t: number) => {
  let d = ((b - a + 540) % 360) - 180;
  if (d < -180) d += 360;
  return a + d * t;
};

export const blend = (a: Pose, b: Pose, t: number): Pose => ({
  hip: lerp2(a.hip, b.hip, t),
  lean: lerp(a.lean, b.lean, t),
  footL: lerp2(a.footL, b.footL, t),
  footR: lerp2(a.footR, b.footR, t),
  handL: lerp2(a.handL, b.handL, t),
  handR: lerp2(a.handR, b.handR, t),
  elbowL: lerp(a.elbowL, b.elbowL, t),
  elbowR: lerp(a.elbowR, b.elbowR, t),
  frontL: t < 0.5 ? a.frontL : b.frontL,
  frontR: t < 0.5 ? a.frontR : b.frontR,
  headTilt: lerp(a.headTilt, b.headTilt, t),
  headTurn: lerp(a.headTurn, b.headTurn, t),
  headLift: lerp(a.headLift, b.headLift, t),
  gaze: lerp2(a.gaze, b.gaze, t),
  eyeOpen: lerp(a.eyeOpen, b.eyeOpen, t),
  eyeSize: lerp(a.eyeSize, b.eyeSize, t),
  browRaise: lerp(a.browRaise, b.browRaise, t),
  browAngle: lerp(a.browAngle, b.browAngle, t),
  mouth: t < 0.5 ? a.mouth : b.mouth,
  sword: {
    grip: lerp2(a.sword.grip, b.sword.grip, t),
    angle: lerpAngle(a.sword.angle, b.sword.angle, t),
    hands: t < 0.5 ? a.sword.hands : b.sword.hands,
  },
});

// Standing, arms hanging, facing the camera.
export const STAND: Pose = {
  hip: [0, 175],
  lean: 0,
  footL: [-50, 13],
  footR: [50, 13],
  handL: [-150, 215],
  handR: [150, 215],
  elbowL: 1,
  elbowR: -1,
  frontL: 0,
  frontR: 0,
  headTilt: 0,
  headTurn: 0,
  headLift: 0,
  gaze: [0, 0],
  eyeOpen: 1,
  eyeSize: 1,
  browRaise: 0,
  browAngle: 0,
  mouth: "flat",
  sword: { grip: [150, 260], angle: -120, hands: "none" },
};

export type PoseDelta = Partial<Omit<Pose, "sword">> & { sword?: Partial<SwordState> };

export const withPose = (base: Pose, d: PoseDelta): Pose => ({
  ...base,
  ...d,
  sword: { ...base.sword, ...(d.sword ?? {}) },
});

export type Key = { f: number; pose: PoseDelta; ease?: (t: number) => number };

// Keyframed acting: each key changes some fields from the previous key's
// pose; in between, poses blend with the next key's easing (inOut by default).
export const animate = (frame: number, base: Pose, keys: Key[]): Pose => {
  const resolved: { f: number; pose: Pose; ease: (t: number) => number }[] = [];
  let cur = base;
  for (const k of keys) {
    cur = withPose(cur, k.pose);
    resolved.push({ f: k.f, pose: cur, ease: k.ease ?? Easing.inOut(Easing.quad) });
  }
  if (!resolved.length || frame <= resolved[0].f) return resolved.length ? resolved[0].pose : base;
  for (let i = 1; i < resolved.length; i++) {
    const a = resolved[i - 1];
    const b = resolved[i];
    if (frame <= b.f) {
      const t = b.f === a.f ? 1 : (frame - a.f) / (b.f - a.f);
      return blend(a.pose, b.pose, b.ease(Math.min(1, Math.max(0, t))));
    }
  }
  return resolved[resolved.length - 1].pose;
};

// Two-bone IK: from `origin`, reach `target` with segments l1, l2; `bend`
// picks the side the middle joint goes to. Returns the joint and the end.
export const twoBone = (origin: P2, target: P2, l1: number, l2: number, bend: number) => {
  const dx = target[0] - origin[0];
  const dy = target[1] - origin[1];
  const raw = Math.hypot(dx, dy) || 1e-6;
  const d = Math.min(Math.max(raw, Math.abs(l1 - l2) + 1e-3), l1 + l2 - 1e-3);
  const th = Math.atan2(dy, dx);
  const a = Math.acos(Math.min(1, Math.max(-1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const s = bend >= 0 ? 1 : -1;
  const mid: P2 = [origin[0] + l1 * Math.cos(th + s * a), origin[1] + l1 * Math.sin(th + s * a)];
  const end: P2 = [origin[0] + d * Math.cos(th), origin[1] + d * Math.sin(th)];
  return { mid, end };
};

// Rotate point p around c by deg (counter-clockwise).
export const rot = (p: P2, c: P2, deg: number): P2 => {
  const r = (deg * Math.PI) / 180;
  const x = p[0] - c[0];
  const y = p[1] - c[1];
  return [c[0] + x * Math.cos(r) - y * Math.sin(r), c[1] + x * Math.sin(r) + y * Math.cos(r)];
};

// A foot step from a to b between frames f0..f1, lifted `lift` u mid-way.
export const step = (frame: number, f0: number, f1: number, a: P2, b: P2, lift = 30): P2 => {
  if (frame <= f0) return a;
  if (frame >= f1) return b;
  const t = Easing.inOut(Easing.quad)((frame - f0) / (f1 - f0));
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * lift];
};
