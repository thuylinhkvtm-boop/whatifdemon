import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { V3 } from "../../demo/CameraRig";
import { CHAR_HEIGHT as H } from "../../rig/cast";
import { AKAZA } from "../../rig/characters";
import { animate, Pose, withPose } from "../../rig/pose";
import { AK_GRIN, AK_PUNCH, AK_STANCE, AK_SURPRISED, AK_WINDUP } from "../../rig/poses";
import { RENGOKU_DEMON } from "../../rig/rengoku";
import { useBeat } from "../../time";
import {
  Aura,
  Body,
  Debris,
  Dust,
  FlameAlong,
  FlameSwirl,
  Glow,
  GroundCracks,
  impactFilter,
  ImpactBurst,
  iv,
  shakeAfter,
  shift,
  Shockwave,
  ShotCam,
  ShotDef,
  SlashArc,
  Sparks,
  SpeedLines,
  Stage,
  Trail,
  wpt,
} from "../v2/kit2";
import { AK_AIR, AK_CROUCH, AK_DASH, AK_HOOK, AK_HURT, AK_RECOIL } from "../v2/poses2";
import { TrainWreck } from "../v2/sets2";
import { bladeAt, chestAt, closeOn, Cue3, DemonFlames, Embers3, headAt } from "./kit3";
import { RD_CUT, RD_DUCK, RD_GUARD, RD_HEAL, RD_HIT, RD_SLASH, RD_STANCE, RD_WALK } from "./poses3";

// =====================================================================
// SEQUENCE 06 — the rematch (L09 "immortal rival", L11 "without holding back")
// Akaza on the left facing +x, demon Rengoku on the right facing −x.
// =====================================================================
export const S6_LEN = 300;
export const L9 = 6;
export const L11 = 186;

const A = { z: 0, h: H.akaza };
const R = { z: 0.15, h: H.rengoku };

// action beats
const CROUCH = 14;
const DASH0 = 60;
const DODGE = 64;
const CLASH = 92;
const HIT = 124;
const HEAL0 = 146;
const HEAL1 = 172;
const FOCUS = 184;
const GO = 198;
const CUT = 208; // the flame cut lands
const LAND = 226;
const STOP = 4;

// hit-stop: the world freezes for a few beats on each contact
const af = (f: number) => {
  for (const h of [CLASH, HIT, CUT]) if (f >= h && f < h + STOP) return h;
  return f;
};

const akX = (t: number) =>
  t < DASH0
    ? -1.3
    : t < CLASH - 8
      ? iv(t, [DASH0, DASH0 + 9], [-1.3, 0.05], Easing.out(Easing.cubic))
      : t < HIT - 8
        ? iv(t, [CLASH - 8, CLASH, CLASH + 14], [0.05, 0.25, -0.15], Easing.inOut(Easing.quad))
        : t < CUT
          ? iv(t, [HIT - 8, HIT, HIT + 16, GO], [-0.15, 0.45, 0.05, 0.0], Easing.inOut(Easing.quad))
          : iv(t, [CUT, LAND, LAND + 10], [0.0, -2.5, -2.85], Easing.out(Easing.quad));

const rgX = (t: number) =>
  t < DODGE
    ? 0.95
    : t < CLASH
      ? iv(t, [DODGE, DODGE + 6, CLASH - 8, CLASH], [0.95, 1.3, 1.3, 1.1], Easing.out(Easing.quad))
      : t < HIT
        ? iv(t, [CLASH, CLASH + 14], [1.1, 1.35], Easing.out(Easing.quad))
        : t < GO
          ? iv(t, [HIT, HIT + 18], [1.35, 2.25], Easing.out(Easing.cubic))
          : iv(t, [GO, CUT], [2.25, 0.8], Easing.in(Easing.cubic));

const RD_FOCUS = withPose(RD_STANCE, { hip: [30, 116], lean: -10, footL: [-160, 13], footR: [130, 13], sword: { hands: "LR", grip: [60, 240], angle: -150 }, headLift: -10, eyeOpen: 1.2, eyeSize: 0.6, mouth: "grit" });
const RD_END = withPose(RD_WALK, { hip: [0, 170], lean: -2, headTurn: -0.5, gaze: [-1, 0], browAngle: 26, mouth: "flat", eyeOpen: 0.95 });

const akaza6 = (f: number): Pose => {
  let p = animate(f, AK_STANCE, [
    { f: 0, pose: { mouth: "grin" } },
    { f: CROUCH, pose: AK_CROUCH, ease: Easing.out(Easing.quad) },
    { f: DASH0 - 4, pose: { hip: [-20, 90], lean: 34 } }, // coils
    { f: DASH0, pose: AK_DASH, ease: Easing.out(Easing.cubic) },
    { f: DODGE + 2, pose: withPose(AK_HOOK, { handR: [400, 420] }) }, // fist sails over the ducked head
    { f: DODGE + 14, pose: AK_STANCE },
    { f: CLASH - 7, pose: AK_WINDUP },
    { f: CLASH, pose: AK_HOOK, ease: Easing.in(Easing.quad) },
    { f: CLASH + STOP + 8, pose: withPose(AK_STANCE, { lean: -10, mouth: "grin" }), ease: Easing.out(Easing.cubic) },
    { f: HIT - 8, pose: AK_WINDUP },
    { f: HIT, pose: AK_PUNCH, ease: Easing.in(Easing.quad) },
    { f: HIT + 18, pose: AK_GRIN },
    { f: HEAL1, pose: AK_GRIN },
    { f: GO + 2, pose: AK_SURPRISED, ease: Easing.out(Easing.quad) },
    { f: CUT, pose: AK_RECOIL, ease: Easing.out(Easing.cubic) },
    { f: CUT + 8, pose: AK_AIR },
    { f: LAND, pose: withPose(AK_CROUCH, { mouth: "grit", eyeOpen: 1.1 }), ease: Easing.out(Easing.cubic) },
    { f: LAND + 24, pose: withPose(AK_HURT, { hip: [-10, 120], footL: [-100, 13], footR: [80, 13], mouth: "grin", browAngle: 18 }) },
  ]);
  // thrown through the air by the flame cut
  if (f > CUT + STOP && f < LAND) p = shift(p, 0, Math.sin(((f - CUT - STOP) / (LAND - CUT - STOP)) * Math.PI) * 330);
  if (f >= LAND && f < LAND + 6) p = { ...p, hip: [p.hip[0], p.hip[1] - 26 * Math.sin(((f - LAND) / 6) * Math.PI)] };
  return p;
};

const rengoku6 = (f: number): Pose => {
  let p = animate(f, RD_STANCE, [
    { f: 0, pose: {} },
    { f: DODGE - 2, pose: {} },
    { f: DODGE + 2, pose: RD_DUCK, ease: Easing.out(Easing.cubic) }, // ducks under the fist
    { f: DODGE + 14, pose: RD_STANCE },
    { f: CLASH - 6, pose: RD_GUARD, ease: Easing.out(Easing.quad) },
    { f: CLASH + STOP + 10, pose: RD_STANCE },
    { f: HIT - 2, pose: {} },
    { f: HIT, pose: RD_HIT, ease: Easing.out(Easing.cubic) },
    { f: HEAL0, pose: withPose(RD_HIT, { headTilt: -6 }) },
    { f: HEAL1, pose: RD_HEAL, ease: Easing.inOut(Easing.quad) },
    { f: FOCUS, pose: RD_STANCE },
    { f: GO - 4, pose: RD_FOCUS, ease: Easing.out(Easing.quad) },
    { f: GO + 6, pose: RD_SLASH },
    { f: CUT, pose: RD_CUT, ease: Easing.in(Easing.quad) },
    { f: CUT + STOP + 10, pose: withPose(RD_CUT, { hip: [-30, 146], lean: -6 }) },
    { f: CUT + 44, pose: RD_END },
  ]);
  if (f > HIT && f < HIT + 18) p = { ...p, footL: [p.footL[0], 13], footR: [p.footR[0], 13] };
  p.hip = [p.hip[0], p.hip[1] + Math.sin(f / 9) * 1.2];
  return p;
};

// a glowing tear in the coat that closes again (no blood)
const Wound6: React.FC<{ f: number }> = ({ f }) => {
  if (f < HIT || f > HEAL1 + 8) return null;
  const open = iv(f, [HIT, HIT + 3, HEAL0, HEAL1], [0, 1, 1, 0], Easing.inOut(Easing.cubic));
  const pulse = 0.7 + 0.3 * Math.sin(f * 0.8);
  return (
    <group position={[10, 150, 0]}>
      {[-20, 0, 22].map((dx, i) => (
        <mesh key={i} position={[dx, (i - 1) * 8, 0.2]} rotation={[0, 0, 0.6 + i * 0.15]} scale={[open, 1, 1]}>
          <planeGeometry args={[70, 9]} />
          <meshBasicMaterial color={i === 1 ? "#ffd08a" : "#ff5a12"} transparent opacity={pulse} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
};

export const Seq06: React.FC = () => {
  const f = useBeat();
  const ft = af(f);
  const ak = akaza6(ft);
  const rg = rengoku6(ft);
  const ax = akX(ft);
  const rx = rgX(ft);
  const akFist = wpt(ax, A.z, A.h, 1, ak.handR, 0.2);
  const rgChest = chestAt(rx, R.z, R.h, 1, rg);
  const rgHead = headAt(rx, R.z, R.h, 1, rg, RENGOKU_DEMON);
  const akChest = chestAt(ax, A.z, A.h, 1, ak);
  const blade = bladeAt(rx, R.z, R.h, 1, rg, 60, 266);
  const eyes: V3 = [rgHead[0] - 0.08, rgHead[1] + 0.02, rgHead[2] + 0.12];
  const clashPt: V3 = [0.62, 1.42, 0.3];
  const shots: ShotDef[] = [
    // A: Akaza sinks into his stance, the compass ring lights under him
    { at: 0, cam: [-0.6, 0.7, 3.6], camTo: [-0.9, 0.62, 3.0], look: [-1.3, 1.05, 0], lookTo: [-1.3, 0.85, 0], fov: 44 },
    // B: demon Rengoku answers, blade catching black-orange fire
    { at: 40, cam: [1.75, 1.7, 2.9], camTo: [1.6, 1.72, 2.55], look: [0.95, 1.55, 0.1], fov: 42 },
    // C: wide, low: the dash and the dodge
    { at: DASH0 - 4, cam: [0.05, 0.75, 5.4], camTo: [0.2, 0.8, 5.0], look: [0.0, 1.0, 0], lookTo: [0.3, 1.0, 0], fov: 50 },
    // D: close on fist vs blade
    { at: CLASH - 8, cam: [0.75, 1.5, 1.7], camTo: [0.7, 1.48, 1.45], look: [0.6, 1.4, 0.2], fov: 42 },
    // E: the hit lands on Rengoku, camera whips with him
    { at: HIT - 8, cam: [0.6, 1.25, 4.4], camTo: [1.5, 1.3, 4.0], look: [0.8, 1.15, 0], lookTo: [1.8, 1.15, 0], brake: 16, fov: 46 },
    // F: close: the wound closes, he smirks
    { at: HEAL0 - 6, ...closeOn([(rgHead[0] + rgChest[0]) / 2, (rgHead[1] + rgChest[1]) / 2, rgHead[2]], 3.2, { dx: 0.35, dy: 0.1, fov: 40, push: 0.35 }) },
    // G: low hero angle: flames gather
    { at: FOCUS - 6, cam: [1.4, 0.35, 2.8], camTo: [1.55, 0.4, 2.5], look: [2.25, 1.35, 0], fov: 50 },
    // H: wide: the flame cut, Akaza blown away
    { at: GO, cam: [0.6, 1.3, 6.2], camTo: [-0.6, 1.2, 5.6], look: [0.4, 1.1, 0], lookTo: [-1.0, 1.0, 0], brake: 30, fov: 52 },
    // I: Akaza on one knee, still grinning
    { at: LAND + 8, cam: [-2.2, 0.8, 2.9], camTo: [-2.35, 0.85, 2.6], look: [-2.8, 1.0, 0], fov: 44 },
    // I2: Rengoku in the fire, slow push in
    { at: LAND + 34, cam: [1.9, 1.1, 3.6], camTo: [1.5, 1.2, 2.9], look: [0.6, 1.35, 0], lookTo: [0.65, 1.45, 0], fov: 46 },
  ];
  const flameAmt = iv(f, [0, 40, 52, FOCUS, GO, CUT + 30, S6_LEN], [0.25, 0.3, 0.6, 0.55, 1, 0.85, 0.75]);
  return (
    <AbsoluteFill>
      <Stage bloom={1.25} vignette={0.62} filter={impactFilter(f, [CLASH, HIT, CUT], 3)}>
        <ShotCam f={f} end={S6_LEN} shots={shots} shake={shakeAfter([[CLASH, 0.07], [HIT, 0.1], [CUT, 0.13], [LAND, 0.06]])} />
        <TrainWreck />
        <Body spec={AKAZA} pose={ak} x={ax} z={A.z} h={A.h} native={1} blink={2} />
        <Body spec={RENGOKU_DEMON} pose={rg} x={rx} z={R.z} h={R.h} native={-1} blink={4} overlay={<Wound6 f={f} />} />
        {/* afterimages: Akaza's dash and Rengoku's counter */}
        {f > DASH0 + 1 && f < DASH0 + 10 &&
          [2, 4, 6].map((d) => <Body key={d} spec={AKAZA} pose={akaza6(f - d)} x={akX(f - d)} z={A.z - 0.05} h={A.h} native={1} alpha={0.22 - d * 0.02} tint="#ffc0e0" blink={-1} />)}
        {f > GO + 2 && f < CUT + 2 &&
          [2, 4, 6].map((d) => <Body key={d} spec={RENGOKU_DEMON} pose={rengoku6(f - d)} x={rgX(f - d)} z={R.z - 0.05} h={R.h} native={-1} alpha={0.24 - d * 0.025} tint="#ff9a50" blink={-1} />)}
        {/* A: compass ring + pink fighting aura */}
        <Shockwave f={f} at={[-1.3, 0.05, A.z]} t0={CROUCH} size={1.2} color="#7af0ff" len={30} air={false} />
        <Shockwave f={f} at={[-1.3, 0.05, A.z]} t0={CROUCH + 16} size={1.0} color="#7af0ff" len={26} air={false} />
        <Aura f={f} x={-1.3} z={A.z} h={A.h} color="#ff5aa0" amount={iv(f, [CROUCH, CROUCH + 10, DASH0, DASH0 + 4], [0, 0.6, 0.8, 0])} />
        {/* Rengoku's black-orange fire, around him and on the blade */}
        <DemonFlames f={f} x={rx} z={R.z} h={R.h} amount={flameAmt} />
        <FlameAlong f={f} a={blade[0]} b={blade[1]} color="#ff5a12" core="#ffd08a" amount={iv(f, [30, 50, FOCUS, GO, CUT + 20, S6_LEN], [0.3, 0.8, 0.8, 1, 0.8, 0.7])} size={0.14} />
        <Glow at={eyes} size={0.18} color="#ff7a1a" opacity={iv(f, [40, 48, 70], [0, 0.9, 0.5]) + iv(f, [FOCUS, GO, CUT + 30], [0, 0.9, 0.4])} />
        {/* C: dodge dust + launch */}
        <Dust f={f} at={[-1.3, 0, A.z]} t0={DASH0 + 1} n={14} spread={0.9} size={0.55} len={30} color="#8a8070" />
        <Dust f={f} at={[1.25, 0, R.z]} t0={DODGE + 5} n={8} spread={0.6} size={0.45} len={24} color="#8a8070" />
        {/* D: fist meets blade */}
        <Sparks f={f} at={clashPt} t0={CLASH} n={16} color="#ffd08a" speed={3} />
        <ImpactBurst f={f} at={clashPt} t0={CLASH} size={0.55} />
        <Shockwave f={f} at={clashPt} t0={CLASH} size={1.6} ground={false} />
        <Dust f={f} at={[0.7, 0, 0]} t0={CLASH} n={14} spread={1.4} size={0.6} len={34} color="#7a7468" />
        {/* E: the hit on Rengoku */}
        <ImpactBurst f={f} at={rgChest} t0={HIT} size={0.55} color="#ffe6f0" />
        <Shockwave f={f} at={rgChest} t0={HIT} size={1.3} ground={false} color="#ffe6f0" />
        <Dust f={f} at={[1.6, 0, R.z]} t0={HIT + 3} n={16} spread={1.6} size={0.6} len={34} color="#7a7468" />
        <Glow at={akFist} size={0.35} color="#7af0ff" opacity={iv(f, [HIT - 4, HIT, HIT + 8], [0, 0.9, 0])} />
        {/* F: regeneration glow */}
        <Glow at={rgChest} size={0.55} color="#ff6a12" opacity={iv(f, [HIT, HIT + 2, HEAL0, HEAL1 - 4, HEAL1 + 6], [0, 1, 0.35, 0.95, 0])} />
        <Embers3 f={f} at={[rgChest[0], rgChest[1] - 0.2, rgChest[2]]} w={0.4} h={0.8} n={14} amount={iv(f, [HEAL0, HEAL0 + 6, HEAL1, HEAL1 + 8], [0, 1, 1, 0])} />
        {/* G: the swirl gathers */}
        <FlameSwirl f={f} at={[rx, 1.0, R.z]} r={0.9} color="#ff5a12" amount={iv(f, [FOCUS, GO - 4, GO + 2], [0, 0.85, 0])} />
        <GroundCracks f={f} at={[2.25, 0, R.z]} t0={GO - 8} r={1.0} n={8} color="#1a0a06" glowColor="#ff5a12" />
        {/* H: the flame cut */}
        <Trail f={f} at={(t) => (t >= GO + 4 && t <= CUT + 6 ? bladeAt(rgX(af(t)), R.z, R.h, 1, rengoku6(af(t)), 40, 300) : null)} len={8} c0="#3a0d04" c1="#ff7a1a" opacity={0.95} />
        <SlashArc at={[0.35, 1.3, 0.35]} r={1.25} a0={1.15} a1={4.1} t={(f - CUT + 3) / 24} c0="#ff5a12" c1="#ffd08a" width={0.32} />
        <SlashArc at={[0.3, 1.28, 0.3]} r={1.05} a0={1.15} a1={4.1} t={(f - CUT + 2) / 20} c0="#120806" c1="#ff3a12" width={0.18} />
        <ImpactBurst f={f} at={akChest} t0={CUT} size={0.7} color="#ffb070" />
        <Shockwave f={f} at={akChest} t0={CUT} size={2.4} ground={false} color="#ff8a3a" len={16} />
        <Shockwave f={f} at={[0.2, 0.05, 0]} t0={CUT} size={3.0} color="#ff8a3a" len={18} air={false} />
        <FlameAlong f={f} a={[-2.8, 0.05, 0.1]} b={[0.4, 0.05, 0.1]} color="#ff5a12" amount={iv(f, [CUT + 2, CUT + 8, S6_LEN], [0, 0.9, 0.35])} size={0.3} n={30} rise={0.5} />
        <GroundCracks f={f} at={[-2.6, 0, A.z]} t0={LAND} r={1.4} n={9} />
        <Dust f={f} at={[-2.6, 0, A.z]} t0={LAND} n={18} spread={1.8} size={0.7} len={40} color="#7a7468" />
        <Debris f={f} at={[-2.6, 0.1, A.z]} t0={LAND} n={14} color="#3c3228" speed={2.4} size={0.07} />
        <Embers3 f={f} at={[0, 0, 0.2]} w={4} h={3} n={40} amount={iv(f, [CUT, CUT + 10], [0.3, 1])} />
      </Stage>
      <SpeedLines f={f} amount={iv(f, [DASH0, DASH0 + 2, DODGE + 6, DODGE + 10], [0, 0.9, 0.9, 0])} mode="h" color="#ffe8f0" />
      <SpeedLines f={f} amount={iv(f, [CLASH, CLASH + 1, CLASH + 10], [0, 1, 0])} color="#ffffff" />
      <SpeedLines f={f} amount={iv(f, [GO, GO + 2, CUT, CUT + 12], [0, 0.95, 1, 0])} color="#ffd0a0" />
    </AbsoluteFill>
  );
};

// ---------------- sound (beats, sequence-local) ----------------
export const S6_SFX: Cue3[] = [
  { at: CROUCH, file: "sfx/charge", volume: 0.45 },
  { at: 40, file: "es/fire_short", volume: 0.45 },
  { at: DASH0, file: "sfx/whoosh", volume: 0.6 },
  { at: DODGE, file: "es/swing_a", volume: 0.5 },
  { at: CLASH - 3, file: "sfx/whoosh", volume: 0.35 },
  { at: CLASH, file: "sfx/clang", volume: 0.8 },
  { at: CLASH, file: "es/punch_hard", volume: 0.6 },
  { at: HIT, file: "es/body_blow", volume: 0.85 },
  { at: HIT, file: "sfx/boom", volume: 0.5 },
  { at: HIT + 4, file: "sfx/debris", volume: 0.3 },
  { at: HEAL0, file: "sfx/regen", volume: 0.5 },
  { at: FOCUS, file: "es/energy", volume: 0.55 },
  { at: GO, file: "es/swing_b", volume: 0.6 },
  { at: CUT, file: "es/fire_large", volume: 0.8 },
  { at: CUT, file: "es/braam", volume: 0.55 },
  { at: LAND, file: "sfx/slam", volume: 0.55 },
  { at: LAND, file: "sfx/debris", volume: 0.4 },
  { at: CUT + 10, file: "sfx/fire", volume: 0.35 },
];
