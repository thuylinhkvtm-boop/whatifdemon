import React, { useContext, useLayoutEffect, useMemo, useRef } from "react";
import { useBeat } from "../time";
import * as THREE from "three";
import { SceneTint } from "../demo/Sprite";
import { useSvgTexture } from "../demo/svgTexture";
import { Mouth, P2, Pose, rot, twoBone } from "./pose";

// Layered 2D stick character standing in a 3D set. Every body part is its
// own layer, driven by a Pose each frame:
//   torso (drawn art) → rotates/translates at the hip
//   head (drawn art, hair) → on the neck, tilts and jolts
//   eyes, irises, brows, mouth → flat shapes that move for gaze, head turn,
//     blinks and expressions (no baked faces)
//   arms and legs → two-bone IK stick limbs (feet stay planted, hands reach)
//   sword and sheath → separate props held by the hands
// Everything is drawn in rig units (see pose.ts) and scaled to world units
// by `height`. Depth order inside a character uses small z offsets.

const INK = "#141414";

export type Art = { svg: React.ReactNode; vb: [number, number, number, number] };

export type RigSpec = {
  id: string;
  torso: Art; // drawing coords (same as Characters.tsx), placed by the hip
  head: Art; // drawing coords, placed by the neck (sx 200, sy 330)
  hairBack?: Art; // drawn behind the torso but moves with the head
  faceArt?: Art; // marks that slide with the face on a head turn (scars, tattoos, horn)
  headScale?: number; // head size against the body (adult builds < 1)
  build?: Partial<Build>; // body proportions (rig units)
  arm: { color: string; width: number; outline?: number; bands?: string };
  hand: { color: string; r: number; outline?: number };
  leg: { color: string; width: number; outline?: number; wraps?: string };
  foot: { color: string; outline?: number };
  eye: { iris: string; ring?: string; pupil: "round" | "slit" | "none" };
  brow: { color: string; width: number };
  mouthFangs?: boolean;
  sword?: { blade: string; edge: string; guard: string; guardShape: "square" | "round"; hilt: string; length: number };
  sheath?: { mouth: P2; angle: number; length: number; color: string }; // torso-local
};

// Layer depths (rig units)
const Z = {
  backArm: -14,
  legs: -10,
  hairBack: -6,
  torso: 0,
  overlay: 2,
  swordSheathed: 3,
  sheath: 4,
  head: 8,
  face: 10,
  swordHeld: 13,
  frontArm: 16,
  hands: 17,
};

export type Build = {
  shoulder: P2; // torso-local (from the hip), right shoulder
  hipJ: number; // hip joint half-width
  neck: P2; // torso-local
  upper: number;
  fore: number;
  thigh: number;
  shin: number;
};
const BUILD: Build = { shoulder: [88, 212], hipJ: 35, neck: [0, 260], upper: 95, fore: 95, thigh: 82, shin: 82 };
export const buildOf = (spec: RigSpec): Build => ({ ...BUILD, ...(spec.build ?? {}) });

const useTint = () => {
  const tint = useContext(SceneTint);
  return useMemo(() => new THREE.Color(tint), [tint]);
};
const tinted = (c: string, tint: THREE.Color) => new THREE.Color(c).multiply(tint);

// ---- primitive shapes (rig units) ----

const Seg: React.FC<{ a: P2; b: P2; w: number; color: THREE.Color; z: number }> = ({ a, b, w, color, z }) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  return (
    <group>
      <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z]} rotation={[0, 0, ang]}>
        <planeGeometry args={[len, w]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh position={[a[0], a[1], z]}>
        <circleGeometry args={[w / 2, 16]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh position={[b[0], b[1], z]}>
        <circleGeometry args={[w / 2, 16]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
    </group>
  );
};

// a limb: one or more segments, optional black outline underneath
const Limb: React.FC<{ pts: P2[]; w: number; color: string; outline?: number; z: number; tint: THREE.Color }> = ({
  pts,
  w,
  color,
  outline,
  z,
  tint,
}) => {
  const c = tinted(color, tint);
  const ink = tinted(INK, tint);
  return (
    <group>
      {outline
        ? pts.slice(1).map((p, i) => <Seg key={`o${i}`} a={pts[i]} b={p} w={w + outline * 2} color={ink} z={z - 0.5} />)
        : null}
      {pts.slice(1).map((p, i) => (
        <Seg key={i} a={pts[i]} b={p} w={w} color={c} z={z} />
      ))}
    </group>
  );
};

const Disc: React.FC<{ p: P2; r: number; color: THREE.Color; z: number; sx?: number; sy?: number; opacity?: number }> = ({
  p,
  r,
  color,
  z,
  sx = 1,
  sy = 1,
  opacity,
}) => (
  <mesh position={[p[0], p[1], z]} scale={[sx, sy, 1]}>
    <circleGeometry args={[r, 32]} />
    <meshBasicMaterial color={color} toneMapped={false} transparent={opacity !== undefined} opacity={opacity ?? 1} />
  </mesh>
);

// ---- drawn layers (SVG → texture) ----

const ArtPlane: React.FC<{ art: Art; cacheKey: string; anchor: P2; z: number }> = ({ art, cacheKey, anchor, z }) => {
  const tint = useTint();
  const [x0, y0, w, h] = art.vb;
  const px = 1024;
  const tex = useSvgTexture(
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`${x0} ${y0} ${w} ${h}`}>
      {art.svg}
    </svg>,
    Math.round((px * w) / Math.max(w, h)),
    Math.round((px * h) / Math.max(w, h)),
    cacheKey,
  );
  if (!tex) return null;
  // drawing point (sx, sy) sits at (sx − anchor.x, anchor.y − sy) in the local frame
  const cx = x0 + w / 2 - anchor[0];
  const cy = anchor[1] - (y0 + h / 2);
  return (
    <mesh position={[cx, cy, z]}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} color={tint} alphaTest={0.5} toneMapped={false} />
    </mesh>
  );
};

// ---- face ----

const mouthGeo = new Map<string, THREE.BufferGeometry>();
const shapeGeo = (key: string, make: () => THREE.Shape | THREE.Shape[]) => {
  let g = mouthGeo.get(key);
  if (!g) {
    g = new THREE.ShapeGeometry(make(), 24);
    mouthGeo.set(key, g);
  }
  return g;
};
const arcBand = (r: number, w: number, a0: number, a1: number) => {
  const s = new THREE.Shape();
  s.absarc(0, 0, r + w / 2, a0, a1, false);
  s.absarc(0, 0, r - w / 2, a1, a0, true);
  return s;
};
const roundRect = (w: number, h: number, r: number) => {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
};
const dShape = (w: number, h: number) => {
  // flat top, round bottom (a wide grin)
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(w / 2, 0);
  s.quadraticCurveTo(w / 2, -h * 1.3, 0, -h * 1.3);
  s.quadraticCurveTo(-w / 2, -h * 1.3, -w / 2, 0);
  return s;
};

const MouthMesh: React.FC<{ shape: Mouth; fangs?: boolean; tint: THREE.Color }> = ({ shape, fangs, tint }) => {
  const ink = tinted(INK, tint);
  const white = tinted("#ffffff", tint);
  const red = tinted("#7a1616", tint);
  const m = (geo: THREE.BufferGeometry, c: THREE.Color, z: number, pos: P2 = [0, 0]) => (
    <mesh geometry={geo} position={[pos[0], pos[1], z]}>
      <meshBasicMaterial color={c} toneMapped={false} />
    </mesh>
  );
  const fang = fangs ? (
    <group>
      {[-11, 11].map((x) => (
        <group key={x} position={[x, shape === "grit" || shape === "grin" || shape === "shout" ? -2 : -3, 0.6]}>
          {m(shapeGeo("fangO", () => new THREE.Shape([new THREE.Vector2(-7, 2), new THREE.Vector2(7, 2), new THREE.Vector2(0, -16)])), ink, 0)}
          {m(shapeGeo("fangW", () => new THREE.Shape([new THREE.Vector2(-4, 0), new THREE.Vector2(4, 0), new THREE.Vector2(0, -11)])), white, 0.1)}
        </group>
      ))}
    </group>
  ) : null;
  switch (shape) {
    case "flat":
      return (
        <group>
          {m(shapeGeo("flat", () => roundRect(40, 7, 3.5)), ink, 0)}
          {fang}
        </group>
      );
    case "smile":
      return m(shapeGeo("smile", () => arcBand(24, 7, Math.PI * 1.15, Math.PI * 1.85)), ink, 0, [0, 18]);
    case "smirk":
      return (
        <group rotation={[0, 0, 0.25]}>
          {m(shapeGeo("smirk", () => arcBand(22, 7, Math.PI * 1.3, Math.PI * 1.9)), ink, 0, [0, 14])}
          {fang}
        </group>
      );
    case "frown":
      return m(shapeGeo("frown", () => arcBand(22, 7, Math.PI * 0.2, Math.PI * 0.8)), ink, 0, [0, -16]);
    case "o":
      return (
        <group>
          {m(shapeGeo("oO", () => new THREE.Shape().absellipse(0, 0, 15, 19, 0, Math.PI * 2, false, 0)), ink, 0)}
          {m(shapeGeo("oI", () => new THREE.Shape().absellipse(0, 0, 10, 14, 0, Math.PI * 2, false, 0)), red, 0.1)}
        </group>
      );
    case "grit":
      return (
        <group>
          {m(shapeGeo("gritO", () => roundRect(66, 30, 8)), ink, 0)}
          {m(shapeGeo("gritW", () => roundRect(58, 22, 5)), white, 0.1)}
          {m(shapeGeo("gritH", () => roundRect(58, 3, 1)), ink, 0.2)}
          {[-14, 0, 14].map((x) => (
            <group key={x}>{m(shapeGeo("gritV", () => roundRect(3, 22, 1)), ink, 0.2, [x, 0])}</group>
          ))}
          {fang}
        </group>
      );
    case "grin":
      return (
        <group position={[0, 8, 0]}>
          {m(shapeGeo("grinO", () => dShape(98, 30)), ink, 0)}
          {m(shapeGeo("grinW", () => dShape(84, 23)), white, 0.1, [0, -4])}
          {m(shapeGeo("grinH", () => roundRect(80, 3, 1)), ink, 0.2, [0, -14])}
          {[-24, -8, 8, 24].map((x) => (
            <group key={x}>{m(shapeGeo("grinV", () => roundRect(3, 24, 1)), ink, 0.2, [x, -14])}</group>
          ))}
          {fang}
        </group>
      );
    case "shout":
      return (
        <group>
          {m(shapeGeo("shO", () => new THREE.Shape().absellipse(0, 0, 32, 26, 0, Math.PI * 2, false, 0)), ink, 0)}
          {m(shapeGeo("shI", () => new THREE.Shape().absellipse(0, 0, 26, 20, 0, Math.PI * 2, false, 0)), red, 0.1)}
          {m(shapeGeo("shT", () => roundRect(40, 8, 3)), white, 0.2, [0, 14])}
          {fang}
        </group>
      );
  }
};

const Eye: React.FC<{ spec: RigSpec; pose: Pose; side: -1 | 1; blink: boolean; tint: THREE.Color }> = ({
  spec,
  pose,
  side,
  blink,
  tint,
}) => {
  const open = blink ? 0.08 : Math.max(0.08, pose.eyeOpen);
  // the far eye narrows a little when the head turns
  const far = side === -Math.sign(pose.headTurn || 1) ? 1 - Math.abs(pose.headTurn) * 0.18 : 1;
  const sx = pose.eyeSize * far;
  const sy = pose.eyeSize * open;
  const ink = tinted(INK, tint);
  const tiny = pose.eyeSize < 0.75;
  const g: P2 = [pose.gaze[0] * 8, pose.gaze[1] * 8];
  return (
    <group scale={[sx, sy, 1]}>
      <Disc p={[0, 0]} r={1} sx={28} sy={31} color={ink} z={0} />
      <Disc p={[0, 0]} r={1} sx={23} sy={26} color={tinted("#ffffff", tint)} z={0.1} />
      {open > 0.2 && (
        <group position={[g[0], g[1], 0]}>
          {spec.eye.ring && !tiny && <Disc p={[0, -2]} r={18} color={tinted(spec.eye.ring, tint)} z={0.2} />}
          <Disc p={[0, -2]} r={tiny ? 8 : spec.eye.ring ? 12 : 16} color={tinted(spec.eye.iris, tint)} z={0.3} />
          {spec.eye.pupil === "round" && <Disc p={[0, -2]} r={tiny ? 3 : 6} color={ink} z={0.4} />}
          {spec.eye.pupil === "slit" && <Disc p={[0, -2]} r={1} sx={3.5} sy={tiny ? 6 : 14} color={ink} z={0.4} />}
          {!tiny && <Disc p={[-6, 6]} r={5} color={tinted("#ffffff", tint)} z={0.5} />}
        </group>
      )}
    </group>
  );
};

const Face: React.FC<{ spec: RigSpec; pose: Pose; blink: boolean; tint: THREE.Color }> = ({ spec, pose, blink, tint }) => {
  const shift = pose.headTurn * 38;
  const ink = tinted(spec.brow.color, tint);
  const browY = 150 + pose.browRaise * 14;
  return (
    <group position={[shift, 0, Z.face]}>
      {spec.faceArt && <ArtPlane art={spec.faceArt} cacheKey={`${spec.id}-face`} anchor={[200, 330]} z={-0.6} />}
      {([-1, 1] as const).map((s) => (
        <group key={s} position={[s * 42, 118, 0]}>
          <Eye spec={spec} pose={pose} side={s} blink={blink} tint={tint} />
        </group>
      ))}
      {([-1, 1] as const).map((s) => (
        <group key={`b${s}`} position={[s * 42, browY, 0.8]} rotation={[0, 0, (s * pose.browAngle * Math.PI) / 180]}>
          <Seg a={[-24, 0]} b={[24, 0]} w={spec.brow.width} color={ink} z={0} />
        </group>
      ))}
      <group position={[shift * 0.15, 62, 0.8]}>
        <MouthMesh shape={pose.mouth} fangs={spec.mouthFangs} tint={tint} />
      </group>
    </group>
  );
};

// ---- sword and sheath ----

const Sword: React.FC<{ spec: NonNullable<RigSpec["sword"]>; grip: P2; angle: number; z: number; tint: THREE.Color }> = ({
  spec,
  grip,
  angle,
  z,
  tint,
}) => {
  const ink = tinted(INK, tint);
  const L = spec.length;
  return (
    <group position={[grip[0], grip[1], z]} rotation={[0, 0, (angle * Math.PI) / 180]}>
      {/* hilt with diamond wrap */}
      <Seg a={[-62, 0]} b={[8, 0]} w={18} color={ink} z={0} />
      <Seg a={[-58, 0]} b={[4, 0]} w={12} color={tinted(spec.hilt, tint)} z={0.1} />
      {[-48, -32, -16, 0].map((x) => (
        <mesh key={x} position={[x, 0, 0.2]} rotation={[0, 0, Math.PI / 4]}>
          <planeGeometry args={[5, 5]} />
          <meshBasicMaterial color={tinted("#e8e2d0", tint)} toneMapped={false} />
        </mesh>
      ))}
      {/* blade with a bright edge, pointed tip */}
      <mesh position={[(18 + L) / 2, 0, -0.2]}>
        <planeGeometry args={[L - 18, 18]} />
        <meshBasicMaterial color={ink} toneMapped={false} />
      </mesh>
      <mesh position={[(18 + L) / 2, 0, -0.1]}>
        <planeGeometry args={[L - 18, 12]} />
        <meshBasicMaterial color={tinted(spec.blade, tint)} toneMapped={false} />
      </mesh>
      <mesh position={[(18 + L) / 2, 3.5, 0]}>
        <planeGeometry args={[L - 22, 4.5]} />
        <meshBasicMaterial color={tinted(spec.edge, tint)} toneMapped={false} />
      </mesh>
      <mesh position={[L, 0, -0.1]}>
        <shapeGeometry args={[new THREE.Shape([new THREE.Vector2(-1, 7), new THREE.Vector2(22, 4), new THREE.Vector2(-1, -7)])]} />
        <meshBasicMaterial color={ink} toneMapped={false} />
      </mesh>
      {/* guard */}
      {spec.guardShape === "square" ? (
        <>
          <mesh position={[13, 0, 0.3]}>
            <planeGeometry args={[12, 38]} />
            <meshBasicMaterial color={ink} toneMapped={false} />
          </mesh>
          <mesh position={[13, 0, 0.4]}>
            <planeGeometry args={[7, 32]} />
            <meshBasicMaterial color={tinted(spec.guard, tint)} toneMapped={false} />
          </mesh>
        </>
      ) : (
        <>
          <Disc p={[13, 0]} r={1} sx={8} sy={20} color={ink} z={0.3} />
          <Disc p={[13, 0]} r={1} sx={5} sy={16} color={tinted(spec.guard, tint)} z={0.4} />
        </>
      )}
    </group>
  );
};

// ---- the character ----

export const Rig: React.FC<{
  spec: RigSpec;
  pose: Pose;
  x: number; // world position of the base point
  z: number;
  height?: number; // world units for 960 rig units
  facing?: 1 | -1; // which way the knees bend / feet point
  blinkSeed?: number;
  torsoOverlay?: React.ReactNode; // torso-local rig units, z ≈ 2
  shadow?: string;
  alpha?: number; // < 1: see-through (afterimages)
  armGrow?: { L?: number; R?: number }; // 0 = arm cut off, 0..1 regrowing
}> = ({ spec, pose, x, z, height = 2.4, facing = 1, blinkSeed = 0, torsoOverlay, shadow = "#1a1420", alpha = 1, armGrow }) => {
  const root = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    if (alpha >= 1 || !root.current) return;
    root.current.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.MeshBasicMaterial | undefined;
      if (!m || Array.isArray(m)) return;
      if (m.userData.baseOpacity === undefined) m.userData.baseOpacity = m.opacity;
      m.transparent = true;
      m.depthWrite = false;
      m.opacity = m.userData.baseOpacity * alpha;
    });
  });
  const frame = useBeat();
  const tint = useTint();
  const k = height / 960;
  const B = buildOf(spec);
  const SHOULDER = B.shoulder;
  const torsoRot = -pose.lean;
  const T = (p: P2): P2 => {
    const r = rot(p, [0, 0], torsoRot);
    return [pose.hip[0] + r[0], pose.hip[1] + r[1]];
  };
  const shL = T([-SHOULDER[0], SHOULDER[1]]);
  const shR = T(SHOULDER);
  const hipL = T([-B.hipJ, 0]);
  const hipR = T([B.hipJ, 0]);

  // sword grip decides held hands
  const dir: P2 = [Math.cos((pose.sword.angle * Math.PI) / 180), Math.sin((pose.sword.angle * Math.PI) / 180)];
  const held = pose.sword.hands;
  const second: P2 = [pose.sword.grip[0] - dir[0] * 34, pose.sword.grip[1] - dir[1] * 34];
  const handRTarget = held === "R" || held === "LR" ? pose.sword.grip : pose.handR;
  const handLTarget = held === "L" ? pose.sword.grip : held === "LR" ? second : pose.handL;

  const gL = armGrow?.L ?? 1;
  const gR = armGrow?.R ?? 1;
  const toward = (sh: P2, t: P2, g: number): P2 => [sh[0] + (t[0] - sh[0]) * g, sh[1] + (t[1] - sh[1]) * g];
  const armL = twoBone(shL, toward(shL, handLTarget, gL), B.upper * gL, B.fore * gL, pose.elbowL);
  const armR = twoBone(shR, toward(shR, handRTarget, gR), B.upper * gR, B.fore * gR, pose.elbowR);
  const legL = twoBone(hipL, [pose.footL[0], pose.footL[1] + 10], B.thigh, B.shin, facing);
  const legR = twoBone(hipR, [pose.footR[0], pose.footR[1] + 10], B.thigh, B.shin, facing);

  const blinkPeriod = 84 + (blinkSeed % 3) * 19;
  const blink = blinkSeed >= 0 && (frame + blinkSeed * 31) % blinkPeriod < 3;

  const neck = T(B.neck);
  const headRot = torsoRot - pose.headTilt;

  const armZ = (front: number) => (front > 0.5 ? Z.frontArm : Z.backArm);
  const bands = (a: P2, b: P2, zz: number) =>
    spec.arm.bands
      ? [0.3, 0.55, 0.8].map((t) => {
          const p: P2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
          const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2;
          const h = spec.arm.width * 0.55;
          return (
            <Seg
              key={t}
              a={[p[0] - Math.cos(ang) * h, p[1] - Math.sin(ang) * h]}
              b={[p[0] + Math.cos(ang) * h, p[1] + Math.sin(ang) * h]}
              w={4}
              color={tinted(spec.arm.bands!, tint)}
              z={zz + 0.3}
            />
          );
        })
      : null;

  const Arm = (sh: P2, ik: { mid: P2; end: P2 }, front: number, key: string) => {
    const zz = armZ(front);
    return (
      <group key={key}>
        <Limb pts={[sh, ik.mid, ik.end]} w={spec.arm.width} color={spec.arm.color} outline={spec.arm.outline} z={zz} tint={tint} />
        {bands(sh, ik.mid, zz)}
        {bands(ik.mid, ik.end, zz)}
        {spec.hand.outline ? <Disc p={ik.end} r={spec.hand.r + spec.hand.outline} color={tinted(INK, tint)} z={zz + 0.8} /> : null}
        <Disc p={ik.end} r={spec.hand.r} color={tinted(spec.hand.color, tint)} z={Math.max(zz, Z.hands) + (front > 0.5 ? 1 : -30)} />
      </group>
    );
  };

  const Leg = (hip: P2, ik: { mid: P2; end: P2 }, foot: P2, key: string) => (
    <group key={key}>
      <Limb pts={[hip, ik.mid, ik.end]} w={spec.leg.width} color={spec.leg.color} outline={spec.leg.outline} z={Z.legs} tint={tint} />
      {spec.leg.wraps && (
        <Limb
          pts={[
            [ik.mid[0] + (ik.end[0] - ik.mid[0]) * 0.18, ik.mid[1] + (ik.end[1] - ik.mid[1]) * 0.18],
            [ik.mid[0] + (ik.end[0] - ik.mid[0]) * 0.85, ik.mid[1] + (ik.end[1] - ik.mid[1]) * 0.85],
          ]}
          w={22}
          color={spec.leg.wraps}
          outline={4}
          z={Z.legs + 1}
          tint={tint}
        />
      )}
      {spec.foot.outline ? (
        <Disc p={[foot[0] + facing * 6, foot[1]]} r={1} sx={26 + spec.foot.outline} sy={12 + spec.foot.outline} color={tinted(INK, tint)} z={Z.legs + 2} />
      ) : null}
      <Disc p={[foot[0] + facing * 6, foot[1]]} r={1} sx={26} sy={12} color={tinted(spec.foot.color, tint)} z={Z.legs + 2.5} />
    </group>
  );

  const shadowFor = (p: P2, rx: number) => {
    const lift = Math.min(1, Math.max(0, (p[1] - 13) / 140));
    return (
      <mesh position={[p[0], 1.5, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[rx * (1 - lift * 0.4), 18 * (1 - lift * 0.4), 1]}>
        <circleGeometry args={[1, 24]} />
        <meshBasicMaterial color={shadow} transparent opacity={0.5 * (1 - lift * 0.7)} depthWrite={false} toneMapped={false} />
      </mesh>
    );
  };

  const swordZ = held === "none" ? Z.swordSheathed : Z.swordHeld;
  // a sheathed sword sits in the sheath and moves with the torso
  let swordGrip = pose.sword.grip;
  let swordAngle = pose.sword.angle;
  if (held === "none" && spec.sheath) {
    const a = (spec.sheath.angle * Math.PI) / 180;
    swordGrip = T([spec.sheath.mouth[0] - Math.cos(a) * 26, spec.sheath.mouth[1] - Math.sin(a) * 26]);
    swordAngle = spec.sheath.angle + torsoRot;
  }

  return (
    <group ref={root} position={[x, 0, z]} scale={[k, k, k]}>
      {/* contact shadows on the floor */}
      {shadowFor(pose.footL, 40)}
      {shadowFor(pose.footR, 40)}
      {shadowFor([pose.hip[0], 13], 70)}

      {Leg(hipL, legL, pose.footL, "legL")}
      {Leg(hipR, legR, pose.footR, "legR")}
      {gL > 0.03 && Arm(shL, armL, pose.frontL, "armL")}
      {gR > 0.03 && Arm(shR, armR, pose.frontR, "armR")}

      {/* torso layer, overlays and sheath move with the hip */}
      <group position={[pose.hip[0], pose.hip[1], 0]} rotation={[0, 0, (torsoRot * Math.PI) / 180]}>
        <ArtPlane art={spec.torso} cacheKey={`${spec.id}-torso`} anchor={[200, 590]} z={Z.torso} />
        <group position={[0, 0, Z.overlay]}>{torsoOverlay}</group>
        {spec.sheath && (
          <group position={[spec.sheath.mouth[0], spec.sheath.mouth[1], Z.sheath]} rotation={[0, 0, (spec.sheath.angle * Math.PI) / 180]}>
            <Seg a={[0, 0]} b={[spec.sheath.length, 0]} w={22} color={tinted(INK, tint)} z={0} />
            <Seg a={[2, 0]} b={[spec.sheath.length - 2, 0]} w={14} color={tinted(spec.sheath.color, tint)} z={0.1} />
          </group>
        )}
      </group>

      {spec.sword && <Sword spec={spec.sword} grip={swordGrip} angle={swordAngle} z={swordZ} tint={tint} />}

      {/* head on the neck: hair behind the body, head art, then the face */}
      <group
        position={[neck[0], neck[1] + pose.headLift, 0]}
        rotation={[0, 0, (headRot * Math.PI) / 180]}
        scale={[spec.headScale ?? 1, spec.headScale ?? 1, 1]}
      >
        {spec.hairBack && <ArtPlane art={spec.hairBack} cacheKey={`${spec.id}-hairback`} anchor={[200, 330]} z={Z.hairBack} />}
        <ArtPlane art={spec.head} cacheKey={`${spec.id}-head`} anchor={[200, 330]} z={Z.head} />
        <Face spec={spec} pose={pose} blink={blink && pose.eyeOpen > 0.3} tint={tint} />
      </group>
    </group>
  );
};

// Hand positions for a relaxed pose, given hip and lean (rig units)
export const restHands = (hip: P2, lean = 0): { handL: P2; handR: P2 } => {
  const T = (p: P2): P2 => {
    const r = rot(p, [0, 0], -lean);
    return [hip[0] + r[0], hip[1] + r[1]];
  };
  return { handL: T([-150, 40]), handR: T([150, 40]) };
};

// World position of a torso-local point (for effects that follow the body)
export const torsoPoint = (pose: Pose, p: P2): P2 => {
  const r = rot(p, [0, 0], -pose.lean);
  return [pose.hip[0] + r[0], pose.hip[1] + r[1]];
};
