import type { Cue } from "./kit2";
import React from "react";
import * as THREE from "three";
import { AbsoluteFill, Easing } from "remotion";
import { V3 } from "../../demo/CameraRig";
import { CHAR_HEIGHT as H } from "../../rig/cast";
import { AKAZA, TANJIRO_DEMON } from "../../rig/characters";
import { animate, P2, Pose, step } from "../../rig/pose";
import { AK_GRIN, AK_PUNCH, AK_STANCE, AK_WINDUP, TJ_DRAW, TJ_GRIP, TJ_STANCE } from "../../rig/poses";
import { buildOf, torsoPoint } from "../../rig/Rig";
import { useBeat } from "../../time";
import {
  Aura,
  Body,
  cue,
  gait,
  Debris,
  Dust,
  FlameAlong,
  FlameSwirl,
  Flash,
  Glow,
  GroundCracks,
  impactFilter,
  ImpactBurst,
  iv,
  orbit,
  ramp,
  shakeAfter,
  shift,
  Shockwave,
  ShotCam,
  SlashArc,
  Sparks,
  SpeedLines,
  Stage,
  wpt,
} from "./kit2";
import { AK_AIR, AK_BLOCK, AK_BOLT, AK_CROUCH, AK_HOOK, AK_HURT, AK_RECOIL, swingArms, TJ_BLOCK, TJ_DUCK, TJ_FLY, TJ_FOCUS, TJ_HALT, TJ_KNEE, TJ_RUN, TJ_SLASH_HIGH } from "./poses2";
import { CAR_B, StrikeTree, TrainWreck } from "./sets2";

// =====================================================================
// SEQUENCE 05 — Blood Demon Art + Sun Breathing (L7, L8)
// =====================================================================
export const S5_LEN = 382;
export const L7 = 14; // "Blood" lands on the eruption
export const L8 = 197;
const BLOCKS = [3, 8, 13, 18];
const DUCK = 28;
const HOOK = 32;
const TREE_HIT = 36;
const COUNTER = 46;
const CHEST_HEAL = [48, 58];
const FACE_HIT = 66;
const SLAM = 76;
const EYES = Math.round(cue(7, "awakened", L7));
const IGNITE = 102;
const ERUPT = Math.round(cue(7, "Blood", L7));
const DRAW = Math.round(cue(7, "combined", L7)) - 2;
const SUN = Math.round(cue(7, "Sun", L7)) - 4;
const DASH0 = L8 + 3;
const DASH1 = L8 + 11;
const SLASH1 = L8 + 15;
const SLASH2 = Math.round(cue(8, "counterattack", L8)) - 4;
const BLAST1 = SLASH2 + 12;
const DAWN0 = Math.round(cue(8, "approaching", L8)) - 16;
const DAWN1 = DAWN0 + 40;
const LEAP0 = Math.round(cue(8, "retreat", L8)) - 18;
const LEAP1 = LEAP0 + 22;
// the chase that stops at the light
const CHASE0 = LEAP0 + 2;
const CHASE1 = LEAP0 + 16;
const HALT_BACK = CHASE1 + 10;
const TJ_CHASE_X = -0.3;
// where sunlight has reached on the ground (it comes from Akaza's side)
const sunFront = (f: number) => iv(f, [DAWN1 - 14, LEAP0 - 2, CHASE1, S5_LEN], [-10, -2.1, -1.05, -0.65], Easing.inOut(Easing.sin));

const TJ0 = 1.95;
const AZ = -0.15;
const TZ = 0;
const TREE = { x: 2.55, z: -1.1 };

const akX = (f: number) => {
  if (f < 24) return iv(f, [0, 22], [-0.75, 0.45]);
  if (f < SLAM) return iv(f, [24, HOOK], [0.45, 0.75]);
  if (f < ERUPT + 2) return 0.75;
  if (f < SLASH2) return iv(f, [ERUPT + 2, ERUPT + 10], [0.75, 0.05], Easing.out(Easing.cubic)); // blown back by the eruption
  if (f < LEAP0) return iv(f, [SLASH2 + 2, BLAST1], [0.05, -2.4], Easing.out(Easing.quad)); // blasted
  return iv(f, [LEAP0, LEAP1], [-2.4, -4.6], Easing.inOut(Easing.quad));
};
const akZ = (f: number) => (f < LEAP0 ? AZ : iv(f, [LEAP0, LEAP1], [AZ, -8], Easing.inOut(Easing.quad)));
const tjX = (f: number) => {
  if (f < COUNTER - 6) return TJ0;
  if (f < FACE_HIT) return iv(f, [COUNTER - 6, COUNTER], [TJ0, 1.55], Easing.out(Easing.quad));
  if (f < DASH0) return iv(f, [FACE_HIT, SLAM], [1.55, CAR_B.face - 0.42], Easing.out(Easing.quad));
  if (f < CHASE0) return iv(f, [DASH0, DASH1], [CAR_B.face - 0.42, 1.05], Easing.in(Easing.quad));
  if (f < CHASE1 + 2) return iv(f, [CHASE0, CHASE1], [1.05, TJ_CHASE_X], Easing.inOut(Easing.quad)); // gives chase
  return iv(f, [HALT_BACK - 6, HALT_BACK], [TJ_CHASE_X, TJ_CHASE_X + 0.3], Easing.inOut(Easing.quad)); // steps back from the light
};

const akaza5 = (f: number): Pose => {
  const punch = (t: number, i: number) => ({ f: t, pose: { ...AK_PUNCH, handR: [380, 300 + (i % 2) * 70] as P2, hip: [70, 140] as P2 }, ease: Easing.in(Easing.quad) });
  let p = animate(f, AK_STANCE, [
    { f: 0, pose: { ...AK_WINDUP, mouth: "grin" } },
    ...BLOCKS.flatMap((t, i) => [punch(t, i), { f: t + 3, pose: { ...AK_STANCE, handR: [150, 330] as P2, mouth: "grin" as const } }]),
    { f: HOOK - 6, pose: AK_WINDUP },
    { f: HOOK, pose: AK_HOOK, ease: Easing.in(Easing.quad) },
    { f: COUNTER - 2, pose: AK_STANCE },
    { f: COUNTER + 2, pose: { ...AK_RECOIL, mouth: "grit" }, ease: Easing.out(Easing.cubic) },
    { f: CHEST_HEAL[1], pose: AK_GRIN },
    { f: FACE_HIT - 5, pose: AK_WINDUP },
    { f: FACE_HIT, pose: { ...AK_PUNCH, handR: [470, 430] }, ease: Easing.in(Easing.quad) },
    { f: FACE_HIT + 10, pose: AK_GRIN },
    { f: ERUPT, pose: {} },
    { f: ERUPT + 4, pose: { ...AK_RECOIL, handL: [120, 470], handR: [180, 430], elbowL: -1, frontL: 1, frontR: 1 }, ease: Easing.out(Easing.cubic) }, // shields his face
    { f: ERUPT + 20, pose: { ...AK_STANCE, mouth: "grit", browAngle: 26, eyeOpen: 1.1 } },
    { f: SLASH1 - 8, pose: AK_WINDUP },
    { f: SLASH1 - 3, pose: AK_BLOCK, ease: Easing.out(Easing.quad) }, // tries to guard
    { f: SLASH1 + 3, pose: AK_HURT, ease: Easing.out(Easing.cubic) }, // the guard is cut through
    { f: SLASH2 - 5, pose: AK_BLOCK, ease: Easing.out(Easing.quad) },
    { f: SLASH2, pose: AK_RECOIL },
    { f: SLASH2 + 3, pose: AK_AIR },
    { f: BLAST1, pose: AK_CROUCH, ease: Easing.out(Easing.cubic) },
    { f: BLAST1 + 14, pose: AK_HURT },
    { f: DAWN0 + 10, pose: { gaze: [-1, -0.2], eyeOpen: 1.2 }, ease: Easing.out(Easing.quad) }, // eyes to the light first
    { f: DAWN0 + 18, pose: { headTurn: -0.3, headTilt: -6, browRaise: 0.6, browAngle: -4 } },
    { f: DAWN1 + 6, pose: { gaze: [0.4, -1], headTurn: 0.4, headTilt: 10 } }, // down at the arm that won't heal
    { f: DAWN1 + 26, pose: { gaze: [1, 0], headTilt: 0, mouth: "grit", browAngle: 26 } },
    { f: LEAP0 - 12, pose: AK_BOLT, ease: Easing.out(Easing.cubic) }, // the light touches his feet
    { f: LEAP0 - 5, pose: AK_CROUCH },
    { f: LEAP0 + 4, pose: AK_AIR },
  ]);
  const air = (a: number, b: number, hgt: number) => {
    if (f > a && f < b) p = shift(p, 0, Math.sin(((f - a) / (b - a)) * Math.PI) * hgt);
  };
  air(SLASH2 + 2, BLAST1, 160);
  air(LEAP0, LEAP1, 600);
  air(ERUPT + 2, ERUPT + 10, 60);
  // the advancing flurry: every step lifted
  if (f < 24) {
    p.footR = step(f % 6, 0, 4, [AK_STANCE.footR[0] - 50, 13], AK_STANCE.footR, 30);
    p.footL = step((f + 3) % 6, 0, 4, [AK_STANCE.footL[0] - 50, 13], AK_STANCE.footL, 24);
  }
  if (f >= BLAST1 && f < BLAST1 + 6) p = { ...p, hip: [p.hip[0], p.hip[1] - 26 * Math.sin(((f - BLAST1) / 6) * Math.PI)] };
  return p;
};

const tanjiro5 = (f: number): Pose => {
  let p = animate(f, TJ_BLOCK, [
    ...BLOCKS.flatMap((t) => [
      { f: t, pose: { hip: [36, 142] as P2, headLift: -6 } }, // each block jolts him back
      { f: t + 3, pose: { hip: [20, 140] as P2, headLift: 0 } },
    ]),
    { f: DUCK - 3, pose: {} },
    { f: DUCK, pose: TJ_DUCK, ease: Easing.out(Easing.cubic) },
    { f: COUNTER - 6, pose: {} },
    { f: COUNTER, pose: TJ_SLASH_HIGH, ease: Easing.in(Easing.quad) },
    { f: COUNTER + 8, pose: { sword: { grip: [-100, 420], angle: 120 } } },
    { f: FACE_HIT - 2, pose: TJ_STANCE },
    { f: FACE_HIT + 2, pose: TJ_FLY, ease: Easing.out(Easing.cubic) },
    { f: SLAM, pose: { ...TJ_FLY, headLift: -18 } },
    { f: SLAM + 6, pose: TJ_KNEE, ease: Easing.out(Easing.cubic) },
    { f: EYES, pose: {} },
    { f: EYES + 3, pose: { eyeOpen: 1.3, eyeSize: 0.6, browAngle: 26, headTilt: -8 }, ease: Easing.out(Easing.quad) },
    { f: ERUPT - 4, pose: { headTilt: 0, headLift: 0, gaze: [-1, 0] } },
    { f: ERUPT + 6, pose: { ...TJ_GRIP, hip: [10, 150], mouth: "shout", eyeOpen: 1.2, eyeSize: 0.6 }, ease: Easing.out(Easing.back(1.4)) }, // rises
    { f: DRAW, pose: {} },
    { f: DRAW + 6, pose: TJ_DRAW, ease: Easing.in(Easing.quad) },
    { f: DRAW + 12, pose: TJ_STANCE, ease: Easing.out(Easing.back(1.4)) },
    { f: SUN - 2, pose: TJ_FOCUS, ease: Easing.inOut(Easing.quad) }, // gathers the Sun into the demon blade
    { f: DASH0 - 6, pose: TJ_FOCUS },
    { f: DASH0 - 3, pose: { ...TJ_STANCE, hip: [40, 126], lean: 4 } }, // loads
    { f: DASH1, pose: { ...TJ_SLASH_HIGH, sword: { grip: [-60, 380], angle: 140 } }, ease: Easing.out(Easing.quad) },
    { f: SLASH1, pose: TJ_SLASH_HIGH, ease: Easing.in(Easing.quad) },
    { f: SLASH2 - 4, pose: { sword: { hands: "LR", grip: [-40, 420], angle: 100 }, hip: [10, 146] } },
    { f: SLASH2, pose: { ...TJ_SLASH_HIGH, sword: { hands: "LR", grip: [-200, 260], angle: -160 } }, ease: Easing.in(Easing.cubic) },
    { f: SLASH2 + 16, pose: TJ_STANCE },
    { f: DAWN0 + 14, pose: { gaze: [-1, -0.3], eyeOpen: 1.1 }, ease: Easing.out(Easing.quad) },
    { f: DAWN0 + 22, pose: { headTurn: -0.8, headTilt: -6 } },
    { f: CHASE0, pose: { ...TJ_RUN, sword: { hands: "R", grip: [40, 260], angle: -160 } } },
    { f: CHASE1, pose: TJ_HALT, ease: Easing.out(Easing.back(1.6)) }, // stops dead at the edge of the light
    { f: HALT_BACK, pose: { ...TJ_HALT, lean: 6, gaze: [-1, -0.2], mouth: "flat" } },
  ]);
  if (f >= CHASE0 && f < CHASE1 - 2) {
    const g = gait(f, tjX, { period: 9, duty: 0.55, lift: 40, h: H.tanjiro, sx: 1, t0: CHASE0 });
    p = swingArms({ ...p, footL: g.footL, footR: g.footR, hip: [p.hip[0], p.hip[1] - 4 * g.bob] }, g.phase, -1, 40);
    p.sword = { hands: "R", grip: p.handR, angle: -160 };
  }
  if (f >= HALT_BACK - 6 && f < HALT_BACK + 2) {
    const g = gait(f, tjX, { period: 8, duty: 0.6, lift: 24, h: H.tanjiro, sx: 1, t0: HALT_BACK - 6 }); // one step back, feet planted
    p = { ...p, footL: g.footL, footR: g.footR };
  }
  if (f > FACE_HIT && f < SLAM) p = shift(p, 0, Math.sin(((f - FACE_HIT) / (SLAM - FACE_HIT)) * Math.PI) * 120);
  if (f > DASH0 && f < DASH1) p = shift(p, 0, Math.sin(((f - DASH0) / (DASH1 - DASH0)) * Math.PI) * 50);
  if (f >= COUNTER - 6 && f < COUNTER) {
    p.footL = step(f, COUNTER - 6, COUNTER - 1, [TJ_BLOCK.footL[0] + 170, 13], TJ_SLASH_HIGH.footL, 30);
  }
  return p;
};

const SunGround: React.FC<{ front: number; amount: number }> = ({ front, amount }) => {
  if (amount <= 0.01) return null;
  const W = 14;
  return (
    <group>
      <mesh position={[front - W / 2, 0.012, -1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[W, 12]} />
        <meshBasicMaterial color="#ffb860" transparent opacity={0.5 * amount} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      {[0.08, 0.18, 0.3].map((w, i) => (
        <mesh key={w} position={[front + w / 2, 0.013 + i * 0.001, -1]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[w, 12]} />
          <meshBasicMaterial color="#ffd8a0" transparent opacity={(0.14 - i * 0.04) * amount} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
      ))}
      {/* the bright line where light meets shadow */}
      <mesh position={[front, 0.015, -1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.05, 12]} />
        <meshBasicMaterial color="#fff0c8" transparent opacity={0.9 * amount} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
    </group>
  );
};

const blade = (x: number, p: Pose, r0 = 70, r1 = 250): [V3, V3] => {
  const a = (p.sword.angle * Math.PI) / 180;
  const g = p.sword.grip;
  return [wpt(x, TZ, H.tanjiro, 1, [g[0] + Math.cos(a) * r0, g[1] + Math.sin(a) * r0], 0.14), wpt(x, TZ, H.tanjiro, 1, [g[0] + Math.cos(a) * r1, g[1] + Math.sin(a) * r1], 0.14)];
};

export const Seq05: React.FC = () => {
  const f = useBeat();
  const ak = akaza5(f);
  const tj = tanjiro5(f);
  const ax = akX(f);
  const az = akZ(f);
  const tx = tjX(f);
  const [b0, b1] = blade(tx, tj);
  const tjHead = wpt(tx, TZ, H.tanjiro, 1, ((q) => [q[0], q[1] + 130] as P2)(torsoPoint(tj, buildOf(TANJIRO_DEMON).neck)), 0.1);
  const akChest = wpt(ax, az, H.akaza, 1, torsoPoint(ak, [0, 150]), 0.1);
  const akArmA = wpt(ax, az, H.akaza, 1, torsoPoint(ak, [104, 228]), 0.12);
  const akArmB = wpt(ax, az, H.akaza, 1, ak.handR, 0.12);
  const blood = ramp(f, IGNITE - 6, IGNITE + 8);
  const crimson = iv(f, [IGNITE - 2, ERUPT, ERUPT + 10, S5_LEN], [0, 0.6, 1, 0.7]);
  const sunFlame = iv(f, [DRAW + 14, SUN, SUN + 6], [0, 0.4, 1]);
  const burn = f > SLASH1 ? iv(f, [SLASH1, SLASH1 + 4, LEAP0], [0, 1, 0.6]) : 0;
  const dawn = ramp(f, DAWN0, DAWN1, Easing.inOut(Easing.sin)) * 0.9;
  const tjChest = wpt(tx, TZ, H.tanjiro, 1, torsoPoint(tj, [0, 150]), 0.12);
  const tjGrip = wpt(tx, TZ, H.tanjiro, 1, tj.sword.hands !== "none" ? tj.sword.grip : tj.handR, 0.14);
  const creep = ramp(f, IGNITE, ERUPT + 4); // demon blood runs from the chest down the arm
  const sunLit = ramp(f, DAWN1 - 14, DAWN1 + 6);
  const shots = [
    { at: 0, cam: [0, 0, 0] as V3, look: [0, 0, 0] as V3, fn: (l: number) => ({ cam: [0.85 + l * 0.02, 1.35, 4.3] as V3, look: [0.95 + l * 0.02, 1.15, 0] as V3 }) },
    { at: DUCK - 4, cam: [2.0, 0.4, 2.2] as V3, camTo: [2.1, 0.45, 2.0] as V3, look: [1.6, 1.3, -0.5] as V3, fov: 56 }, // low angle: duck + tree
    { at: COUNTER - 4, cam: [1.1, 1.35, 3.3] as V3, camTo: [1.0, 1.3, 3.0] as V3, look: [1.05, 1.2, 0] as V3 },
    { at: FACE_HIT - 3, cam: [1.4, 1.4, 5.2] as V3, camTo: [1.8, 1.3, 4.8] as V3, look: [1.5, 1.0, 0] as V3, lookTo: [2.0, 0.9, 0] as V3, brake: 10 },
    { at: SLAM + 6, cam: [2.0, 0.95, 1.2] as V3, camTo: [2.05, 0.95, 1.0] as V3, look: [2.2, 0.95, 0] as V3 }, // close: the awakening
    { at: ERUPT - 2, cam: [1.6, 0.3, 3.4] as V3, camTo: [1.5, 0.35, 3.1] as V3, look: [2.1, 1.4, 0] as V3, fov: 56 }, // low angle eruption
    { at: DRAW - 2, cam: [1.65, 1.35, 1.9] as V3, camTo: [1.7, 1.3, 1.6] as V3, look: [2.0, 1.15, 0] as V3 },
    { at: SUN - 4, cam: [0, 0, 0] as V3, look: [0, 0, 0] as V3, fn: orbit([CAR_B.face - 0.42, 1.15, 0], 2.4, 1.1, -0.9, 0.5, L8 - SUN + 4) },
    { at: L8, cam: [0, 0, 0] as V3, look: [0, 0, 0] as V3, fn: () => ({ cam: [tjX(Math.min(f, SLASH1 + 6)) + 0.35, 1.15, 2.6] as V3, look: [tjX(Math.min(f, SLASH1 + 6)) - 1.1, 1.1, 0] as V3 }) }, // tracks the dash
    { at: SLASH2 - 6, cam: [-0.4, 1.5, 5.4] as V3, camTo: [-0.8, 1.45, 5.2] as V3, look: [-0.2, 1.0, 0] as V3, lookTo: [-1.2, 1.0, 0] as V3 },
    { at: DAWN0, cam: [2.8, 1.2, 4.2] as V3, camTo: [2.6, 1.6, 4.6] as V3, look: [-1.0, 1.5, -3] as V3, lookTo: [-3, 2.0, -10] as V3 }, // turn toward the sunrise
    { at: DAWN1 - 4, cam: [-2.0, 1.55, 1.35] as V3, camTo: [-2.05, 1.5, 1.2] as V3, look: [-2.4, 1.4, AZ] as V3 },
    { at: LEAP0 - 4, cam: [1.4, 1.6, 4.4] as V3, camTo: [1.0, 2.0, 5.0] as V3, look: [-1.0, 1.2, -2] as V3, lookTo: [-3.5, 2.0, -6] as V3 },
    { at: CHASE1 - 3, cam: [-0.75, 0.75, 3.3] as V3, camTo: [-0.7, 0.7, 3.0] as V3, look: [-0.38, 0.55, 0] as V3, fov: 52 }, // side-on: the light's edge right in front of his feet
  ];
  return (
    <AbsoluteFill>
      <Stage bloom={1.35} vignette={0.6} filter={impactFilter(f, [FACE_HIT, SLASH1, SLASH2], 3)}>
        <ShotCam f={f} end={S5_LEN} shots={shots} shake={shakeAfter([[TREE_HIT, 0.04], [FACE_HIT, 0.09], [SLAM, 0.06], [ERUPT, 0.1], [SLASH1, 0.08], [SLASH2, 0.12], [BLAST1, 0.05]])} />
        <TrainWreck dawn={dawn} carHole={1.3} tree={<StrikeTree x={TREE.x} z={TREE.z} hit={TREE_HIT} fallDir={-1} />} />
        {/* the battlefield takes the colour of the power: crimson, then the Sun's orange; dawn last */}
        <pointLight position={[tx - 0.2, 1.3, 0.8]} color="#ff2038" intensity={crimson * 6} distance={6} decay={2} />
        <pointLight position={[tx - 0.3, 1.1, 0.6]} color="#ff9a30" intensity={sunFlame * 8 * (f < LEAP0 ? 1 : 0.4)} distance={6} decay={2} />
        <SunGround front={sunFront(f)} amount={sunLit} />
        <Body spec={AKAZA} pose={ak} x={ax} z={az} h={H.akaza} native={1} blink={2} />
        <Body spec={TANJIRO_DEMON} pose={tj} x={tx} z={TZ} h={H.tanjiro} native={-1} blink={5} />
        {/* flurry afterimages + blocks */}
        {f < HOOK + 2 && [2, 4].map((d) => <Body key={d} spec={AKAZA} pose={akaza5(f - d)} x={akX(f - d)} z={AZ - 0.05} h={H.akaza} native={1} alpha={0.18} tint="#ffc0e0" blink={-1} />)}
        {BLOCKS.map((t) => (
          <Sparks key={t} f={f} at={[tx - 0.35, 1.25, TZ + 0.15]} t0={t} n={10} />
        ))}
        <Shockwave f={f} at={[TREE.x, 1.0, TREE.z]} t0={TREE_HIT} size={0.9} ground={false} />
        <Debris f={f} at={[TREE.x, 1.0, TREE.z]} t0={TREE_HIT} n={10} color="#5a3a22" color2="#e0c090" dir={[0.6, 0.4, 0]} speed={2.4} size={0.06} seed={4} />
        {/* the counter cut across Akaza's chest closes at once */}
        <SlashArc at={[tx - 0.3, 1.1, TZ + 0.2]} r={0.65} a0={-0.6} a1={2.4} t={(f - COUNTER + 2) / 10} c0="#4a6cff" c1="#ffffff" width={0.09} />
        {f > COUNTER && f < CHEST_HEAL[1] && (
          <mesh position={akChest} rotation={[0, 0, 0.5]} scale={[1 - ramp(f, CHEST_HEAL[0], CHEST_HEAL[1]), 1, 1]}>
            <planeGeometry args={[0.42, 0.03]} />
            <meshBasicMaterial color="#ff2040" toneMapped={false} />
          </mesh>
        )}
        <ImpactBurst f={f} at={tjHead} t0={FACE_HIT} size={0.45} />
        <Debris f={f} at={[CAR_B.face, 1.0, 0]} t0={SLAM} n={14} color="#4a3a2c" dir={[-0.5, 0.4, 0.3]} speed={2.4} size={0.07} seed={7} />
        <Dust f={f} at={[CAR_B.face - 0.3, 0, 0]} t0={SLAM} n={12} spread={1.2} color="#7a7468" />
        {/* Blood Demon Art: the blood ignites, crimson flames erupt and crack the ground */}
        <Glow at={[tjHead[0] - 0.02, tjHead[1] + 0.1, tjHead[2] + 0.05]} size={0.25} color="#ff1030" opacity={blood * 0.9} />
        <FlameAlong f={f} a={[tjHead[0] - 0.06, tjHead[1] + 0.12, tjHead[2] + 0.08]} b={[tjHead[0] + 0.02, tjHead[1] - 0.05, tjHead[2] + 0.08]} color="#ff1a3a" amount={blood * (f < ERUPT + 10 ? 1 : 0.5)} size={0.1} n={8} />
        <FlameAlong f={f} a={tjChest} b={[tjChest[0] + (tjGrip[0] - tjChest[0]) * creep, tjChest[1] + (tjGrip[1] - tjChest[1]) * creep, tjChest[2] + (tjGrip[2] - tjChest[2]) * creep]} color="#ff1a3a" amount={creep > 0 && f < DASH0 ? 0.9 : 0} size={0.08} n={10} seed={5} />
        <Aura f={f} x={tx} z={TZ} h={H.tanjiro * 1.2} color="#e0102e" amount={crimson} w={0.42} />
        <GroundCracks f={f} at={[tx, 0, TZ]} t0={ERUPT} r={2.2} n={12} glowColor="#ff2a3a" grow={10} />
        <Shockwave f={f} at={[tx, 0.8, TZ]} t0={ERUPT} size={3.0} color="#ff3050" len={16} />
        {/* debris lifted by the pressure */}
        {f > ERUPT &&
          f < DRAW + 20 &&
          Array.from({ length: 8 }, (_, i) => (
            <mesh key={i} position={[tx - 1 + i * 0.28, 0.05 + ramp(f, ERUPT + i, ERUPT + 30 + i) * (0.4 + (i % 3) * 0.3), TZ + 0.4 - (i % 2) * 0.8]} rotation={[f * 0.05 + i, f * 0.04, 0]}>
              <boxGeometry args={[0.08, 0.06, 0.07]} />
              <meshStandardMaterial color="#4a3a2c" />
            </mesh>
          ))}
        {/* the blade: crimson, then the Sun's orange joins it */}
        {tj.sword.hands !== "none" && (
          <>
            <FlameAlong f={f} a={b0} b={b1} color="#e8102e" amount={iv(f, [DRAW + 4, DRAW + 10], [0, 1])} seed={1} />
            <FlameAlong f={f} a={b0} b={b1} color="#ff9a20" core="#fff6c0" amount={sunFlame} seed={2} size={0.2} />
          </>
        )}
        <FlameSwirl f={f} at={[tx, 1.0, TZ]} r={0.7} color="#ff8a20" amount={iv(f, [SUN, SUN + 6, L8, L8 + 6], [0, 1, 1, 0])} />
        <FlameSwirl f={f + 40} at={[tx, 1.0, TZ]} r={0.85} color="#e0102e" amount={iv(f, [SUN, SUN + 6, L8, L8 + 6], [0, 0.8, 0.8, 0])} />
        {/* the counterattack: dash, burning cut that does not close, the blast */}
        {f > DASH0 && f < DASH1 + 2 && [2, 4].map((d) => <Body key={d} spec={TANJIRO_DEMON} pose={tanjiro5(f - d)} x={tjX(f - d)} z={TZ - 0.05} h={H.tanjiro} native={-1} alpha={0.2} tint="#ff8060" blink={-1} />)}
        <SlashArc at={[tx - 0.35, 1.15, TZ + 0.25]} r={0.8} a0={2.6} a1={-0.4} t={(f - SLASH1 + 2) / 12} c0="#e8102e" c1="#ffb030" width={0.22} />
        <SlashArc at={[tx - 0.5, 1.2, TZ + 0.25]} r={1.3} a0={1.9} a1={-1.2} t={(f - SLASH2 + 2) / 14} c0="#ff2a3a" c1="#ffd060" width={0.36} />
        <FlameAlong f={f} a={akArmA} b={akArmB} color="#ff6a20" amount={burn} size={0.12} n={12} />
        <FlameAlong f={f} a={[akChest[0] - 0.15, akChest[1] + 0.1, akChest[2]]} b={[akChest[0] + 0.15, akChest[1] - 0.1, akChest[2]]} color="#ff6a20" amount={burn * 0.8} size={0.1} n={8} seed={3} />
        <ImpactBurst f={f} at={akChest} t0={SLASH1} size={0.5} color="#ffb060" />
        <Shockwave f={f} at={[ax, 1.0, AZ]} t0={SLASH2} size={2.0} color="#ffa040" />
        <Debris f={f} at={[ax, 0.3, AZ]} t0={SLASH2} n={16} color="#4a3a2c" color2="#ff9040" dir={[-1, 0.35, 0]} speed={3.2} size={0.06} seed={13} />
        <Dust f={f} at={[tx, 0, TZ]} t0={CHASE1} n={8} spread={0.6} size={0.4} len={24} color="#7a7468" />
        <GroundCracks f={f} at={[-2.4, 0, AZ]} t0={BLAST1} r={1.2} seed={8} />
        <Dust f={f} at={[-2.4, 0, AZ]} t0={BLAST1} n={14} spread={1.4} color="#7a7468" />
        <Dust f={f} at={[-2.4, 0, AZ]} t0={LEAP0} n={10} spread={1.0} color="#7a7468" />
      </Stage>
      <SpeedLines f={f} amount={iv(f, [DASH0, DASH0 + 1, SLASH1 + 2, SLASH1 + 6], [0, 0.9, 0.9, 0])} mode="h" color="#ffd0a0" />
      <SpeedLines f={f} amount={iv(f, [ERUPT, ERUPT + 1, ERUPT + 12], [0, 1, 0])} color="#ffb0b0" />
      <Flash f={f} at={ERUPT} color="#ff1030" peak={0.4} len={8} />
      <Flash f={f} at={SLASH2} color="#ff9030" peak={0.5} len={8} />
    </AbsoluteFill>
  );
};

// ---------------- sound (beats, sequence-local) ----------------
export const S5_SFX: Cue[] = [
  ...BLOCKS.map((b) => ({ at: b, file: "clang", volume: 0.55 })),
  { at: DUCK, file: "whoosh", volume: 0.5 },
  { at: TREE_HIT, file: "snap", volume: 0.7 },
  { at: TREE_HIT + 2, file: "debris", volume: 0.5 },
  { at: COUNTER, file: "slash", volume: 0.7 },
  { at: CHEST_HEAL[0], file: "regen", volume: 0.45 },
  { at: FACE_HIT, file: "hit", volume: 0.85 },
  { at: SLAM, file: "slam", volume: 0.8 },
  { at: SLAM, file: "debris", volume: 0.5 },
  { at: EYES - 4, file: "heartbeat", volume: 0.6 },
  { at: IGNITE, file: "flame", volume: 0.7 },
  { at: ERUPT - 10, file: "charge", volume: 0.55 },
  { at: ERUPT, file: "boom", volume: 0.62 },
  { at: ERUPT, file: "fire", volume: 0.42 },
  { at: DRAW, file: "draw", volume: 0.6 },
  { at: SUN, file: "flame", volume: 0.75 },
  { at: DASH0, file: "whoosh", volume: 0.6 },
  { at: SLASH1, file: "slash", volume: 0.8 },
  { at: SLASH1, file: "clang", volume: 0.45 }, // the guard is cut through
  { at: SLASH2, file: "slash", volume: 0.85 },
  { at: SLASH2 - 1, file: "clang", volume: 0.4 },
  { at: SUN - 2, file: "charge", volume: 0.5 }, // gathering the power
  { at: BLAST1, file: "boom", volume: 0.85 },
  { at: BLAST1, file: "debris", volume: 0.5 },
  { at: DAWN0, file: "swell", volume: 0.45 },
  { at: DAWN0 + 10, file: "birds", volume: 0.3 },
  { at: LEAP0, file: "whoosh", volume: 0.55 },
  { at: LEAP0 + 2, file: "debris", volume: 0.35 },
  { at: LEAP0 - 12, file: "swoosh", volume: 0.4 }, // Akaza bolts
  ...[0, 1, 2].map((i) => ({ at: CHASE0 + 2 + i * 5, file: "step", volume: 0.45 })),
  { at: CHASE1, file: "step", volume: 0.7 }, // stops dead at the light
  { at: HALT_BACK, file: "step", volume: 0.4 },
];
