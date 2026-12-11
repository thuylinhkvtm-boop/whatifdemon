import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { V3 } from "../../demo/CameraRig";
import { CHAR_HEIGHT as H } from "../../rig/cast";
import { AKAZA } from "../../rig/characters";
import { MUZAN } from "../../rig/characters2";
import { animate, Pose, withPose } from "../../rig/pose";
import { AK_GRIN } from "../../rig/poses";
import { RENGOKU_DEMON } from "../../rig/rengoku";
import { useBeat } from "../../time";
import { Body, Dust, Flash, FlameAlong, Glow, iv, ramp, shakeAfter, Shockwave, ShotCam, ShotDef, Sparks, SpeedLines, Stage, Trail } from "../v2/kit2";
import { TrainWreck } from "../v2/sets2";
import { bladeAt, closeOn, cue3, Cue3, DemonFlames, Embers3, headAt } from "./kit3";
import { POS, TanjiroSit } from "./layout3";
import { AK_SHOCK, MZ_COMMAND, RD_RAISE, RD_STAND, RD_THREAT, RD_WALK, TH_SCARED_SIT, TH_SLUMP } from "./poses3";
import { MindSpace } from "./sets3";

const { A, R } = POS;
const eyesOf = (head: V3, dx = -0.07): V3 => [head[0] + dx, head[1] + 0.02, head[2] + 0.14];

// =====================================================================
// SEQUENCE 04 — Muzan's command (L05, L06 "Kill the boy." + echo)
// =====================================================================
export const S4_LEN = 156;
export const L5 = 5;
export const L6 = 100;
const MZ = { x: -1.6, z: -5.5, h: H.muzan * 3.1 };
const RISE4 = 8; // Muzan looms out of the dark
const MUZAN4 = cue3(5, "Muzan", L5) - 2;
const LISTEN4 = cue3(5, "his", L5) - 2;
const KILL4 = cue3(6, "Kill", L6);
const BOY4 = cue3(6, "boy", L6);
const TURN4 = 136; // back in the clearing: his head turns to the boy

const muzan4 = (f: number): Pose =>
  animate(f, withPose(MZ_COMMAND, { handR: [120, 250], elbowR: -1, frontR: 0, mouth: "flat" }), [
    { f: 0, pose: {} },
    { f: KILL4 - 6, pose: {} },
    { f: KILL4, pose: withPose(MZ_COMMAND, { mouth: "o", eyeOpen: 1.05, eyeSize: 0.7 }), ease: Easing.out(Easing.quad) },
    { f: BOY4, pose: { mouth: "grin" } },
    { f: BOY4 + 8, pose: { mouth: "flat" } },
  ]);
const rengoku4 = (f: number): Pose =>
  animate(f, withPose(RD_STAND, { headTilt: -8, gaze: [0, -0.5], eyeOpen: 0.85 }), [
    { f: 0, pose: {} },
    { f: LISTEN4, pose: { headTilt: -4, gaze: [-1, 0.2], eyeOpen: 0.9, browAngle: 26 } },
    { f: TURN4, pose: withPose(RD_STAND, { headTurn: -0.5, gaze: [-1, 0], eyeOpen: 0.95 }) },
    { f: TURN4 + 8, pose: { headTurn: 0.55, gaze: [1, 0.1], eyeOpen: 0.85, browAngle: 20, headTilt: 6 }, ease: Easing.inOut(Easing.quad) },
  ]);

export const Seq04: React.FC = () => {
  const f = useBeat();
  const rg = rengoku4(f);
  const mz = muzan4(f);
  const mind = f < TURN4;
  const mzHead = headAt(MZ.x, MZ.z, MZ.h, 1, mz, MUZAN);
  const rgHead = headAt(R.x, R.z, R.h, 1, rg, RENGOKU_DEMON);
  const pulse = iv(f, [KILL4 - 1, KILL4 + 1, KILL4 + 10, BOY4, BOY4 + 2, BOY4 + 14], [0, 1, 0.2, 0.2, 1, 0]);
  const shots: ShotDef[] = [
    { at: 0, cam: [0.4, 1.0, 5.8], camTo: [0.35, 1.2, 5.0], look: [-0.2, 2.6, -3], lookTo: [-0.3, 3.2, -3.5], fov: 54, name: "WS mind space" },
    { at: MUZAN4, ...closeOn(mzHead, 9.0, { dx: 1.6, fov: 40, push: 0.9, ly: -1.2 }), name: "MCU Muzan in his mind space" },
    { at: LISTEN4, ...closeOn(rgHead, 3.6, { dx: -0.5, fov: 40, push: 0.35, ly: -0.5 }), name: "MCU Rengoku listens" },
    { at: KILL4 - 4, ...closeOn(mzHead, 5.4, { dx: 0.4, fov: 34, push: 0.6, lx: 0.2, ly: -0.75 }), name: "ECU Muzan: kill the boy" },
    { at: TURN4, ...closeOn(rgHead, 3.0, { dx: -0.25, fov: 36, push: 0.25, ly: -0.38 }), name: "CU head turns to the boy" },
  ];
  return (
    <AbsoluteFill>
      <Stage bloom={1.3} vignette={0.75} filter={mind ? "saturate(1.2) contrast(1.08)" : undefined}>
        <ShotCam f={f} end={S4_LEN} shots={shots} shake={shakeAfter([[KILL4, 0.05], [BOY4, 0.07]])} />
        {mind ? <MindSpace pulse={pulse} /> : <TrainWreck />}
        {mind && <Body spec={MUZAN} pose={mz} x={MZ.x} z={MZ.z} h={MZ.h} native={1} alpha={ramp(f, RISE4, RISE4 + 26)} tint="#ffb0b0" blink={-1} />}
        <Body spec={RENGOKU_DEMON} pose={rg} x={R.x} z={R.z} h={R.h} native={-1} blink={-1} tint={mind ? "#ffb4b4" : "#ffffff"} />
        {!mind && <TanjiroSit pose={TH_SLUMP} />}
        {mind && <Glow at={eyesOf(mzHead, 0.12)} size={0.9} color="#ff1030" opacity={iv(f, [MUZAN4, MUZAN4 + 6], [0, 0.8]) + pulse * 0.6} />}
        {mind && <Shockwave f={f} at={[mzHead[0] + 0.2, mzHead[1], mzHead[2] + 0.3]} t0={KILL4} size={5} color="#ff1a30" len={16} ground={false} />}
        {mind && <Shockwave f={f} at={[mzHead[0] + 0.2, mzHead[1], mzHead[2] + 0.3]} t0={BOY4} size={6} color="#ff1a30" len={18} ground={false} />}
        <Glow at={eyesOf(rgHead)} size={0.14} color="#ff6a12" opacity={0.4} />
        <DemonFlames f={f} x={R.x} z={R.z} h={R.h} amount={mind ? 0.35 : 0.5} />
      </Stage>
      <Flash f={f} at={KILL4} color="#ff0018" peak={0.4} len={8} />
      <Flash f={f} at={BOY4} color="#ff0018" peak={0.5} len={10} />
    </AbsoluteFill>
  );
};
export const S4_SFX: Cue3[] = [
  { at: 0, file: "es/dark_drone", volume: 0.6 },
  { at: RISE4, file: "es/es2_whispers", volume: 0.2 },
  { at: KILL4, file: "sfx/ring", volume: 0.3 },
  // the echo of "Kill the boy." inside his head
  { at: L6 + 8, file: "voice/ep002/L06", volume: 0.32, rate: 0.94 },
  { at: L6 + 17, file: "voice/ep002/L06", volume: 0.15, rate: 0.9 },
  { at: TURN4 - 2, file: "es/es2_heart_evil", volume: 0.4 },
];

// =====================================================================
// SEQUENCE 05 — betrayal (L07, L08 "Not while I'm still standing.")
// =====================================================================
export const S5_LEN = 180;
export const L7 = 3;
export const L8 = 110;
const TURNB = 4; // turns his back on Akaza, toward the boy
const WAKE5 = 10; // Tanjiro wakes up and sees him
const AKZ5 = cue3(7, "becoming", L7) + 22;
const RAISE5 = cue3(7, "hadn't", L7) + 6;
const SPIN5 = cue3(7, "promise", L7) + 10; // the fake-out ends: he spins
const DASH5 = SPIN5 + 4;
const STOP5 = DASH5 + 8; // blade stops at Akaza's throat
const LINE5 = cue3(8, "still", L8) - 6;

const rgX5 = (t: number) =>
  t < DASH5 ? iv(t, [TURNB + 6, TURNB + 34], [R.x, 1.4], Easing.inOut(Easing.sin)) : iv(t, [DASH5, STOP5], [1.4, -0.15], Easing.out(Easing.cubic));
const rgDir5 = (t: number): { dir: 1 | -1; squash: number } => {
  const a = ramp(t, TURNB, TURNB + 6);
  const b = ramp(t, SPIN5, SPIN5 + 4);
  if (t < SPIN5) return { dir: a < 0.5 ? -1 : 1, squash: Math.max(0.15, Math.abs(Math.cos(a * Math.PI))) };
  return { dir: b < 0.5 ? 1 : -1, squash: Math.max(0.15, Math.abs(Math.cos(b * Math.PI))) };
};
const rengoku5 = (f: number): Pose => {
  let p = animate(f, RD_STAND, [
    { f: 0, pose: {} },
    { f: TURNB + 6, pose: withPose(RD_WALK, { headTurn: -0.3, gaze: [-1, 0.3] }) },
    { f: RAISE5 - 6, pose: withPose(RD_WALK, { hip: [0, 172] }) },
    { f: RAISE5, pose: RD_RAISE, ease: Easing.out(Easing.cubic) },
    { f: SPIN5, pose: withPose(RD_RAISE, { eyeOpen: 1.2, eyeSize: 0.8, browAngle: 30 }) },
    { f: DASH5, pose: withPose(RD_THREAT, { lean: -20, hip: [-10, 140] }), ease: Easing.out(Easing.quad) },
    { f: STOP5, pose: RD_THREAT, ease: Easing.out(Easing.cubic) },
    { f: LINE5, pose: {} },
    { f: LINE5 + 6, pose: withPose(RD_THREAT, { mouth: "flat", eyeOpen: 1.0, browAngle: 26 }) },
  ]);
  if (f > TURNB + 6 && f < RAISE5 - 4) {
    const s = Math.sin(((f - TURNB - 6) / 14) * Math.PI);
    p = { ...p, footL: [p.footL[0] + s * 50, 13 + Math.max(0, s) * 30], footR: [p.footR[0] - s * 50, 13 + Math.max(0, -s) * 30], hip: [p.hip[0], p.hip[1] - Math.abs(s) * 6] };
  }
  return p;
};
const akaza5 = (f: number): Pose =>
  animate(f, withPose(AK_GRIN, { mouth: "grin" }), [
    { f: 0, pose: {} },
    { f: AKZ5, pose: withPose(AK_GRIN, { headTilt: 10, eyeOpen: 0.9, mouth: "grin", browAngle: 18 }) },
    { f: STOP5 - 2, pose: {} },
    { f: STOP5 + 2, pose: AK_SHOCK, ease: Easing.out(Easing.cubic) },
    { f: LINE5, pose: withPose(AK_SHOCK, { mouth: "flat", eyeOpen: 1.2 }) },
  ]);
const tanjiro5 = (f: number): Pose =>
  animate(f, TH_SLUMP, [
    { f: 0, pose: {} },
    { f: WAKE5, pose: {} },
    { f: WAKE5 + 6, pose: withPose(TH_SLUMP, { eyeOpen: 0.7, headTilt: -6, headLift: 0 }) },
    { f: WAKE5 + 14, pose: TH_SCARED_SIT, ease: Easing.out(Easing.cubic) },
    { f: RAISE5 + 4, pose: withPose(TH_SCARED_SIT, { eyeOpen: 0.05, headTilt: -14, browAngle: 20, mouth: "grit" }) }, // squeezes his eyes shut
    { f: STOP5 + 10, pose: TH_SCARED_SIT, ease: Easing.out(Easing.quad) },
  ]);

export const Seq05: React.FC = () => {
  const f = useBeat();
  const rg = rengoku5(f);
  const ak = akaza5(f);
  const tj = tanjiro5(f);
  const rx = rgX5(f);
  const face = rgDir5(f);
  const rgHead = headAt(rx, R.z, R.h, face.dir === -1 ? 1 : -1, rg, RENGOKU_DEMON);
  const akHead = headAt(A.x, A.z, A.h, 1, ak, AKAZA);
  const shots: ShotDef[] = [
    { at: 0, cam: [-0.2, 1.1, 4.6], camTo: [0.1, 1.05, 4.2], look: [1.4, 1.0, 0.3], lookTo: [1.6, 0.95, 0.4], fov: 48, name: "MS walks to the boy" },
    { at: AKZ5 - 6, ...closeOn(akHead, 3.0, { dx: 0.45, fov: 36, push: 0.3, ly: -0.38 }), name: "CU Akaza waits for the kill" },
    { at: RAISE5 - 6, cam: [2.75, 0.55, 2.2], camTo: [2.7, 0.5, 2.0], look: [1.45, 1.6, 0.2], fov: 52, name: "low, past Tanjiro: the raised blade" },
    { at: SPIN5, cam: [0.6, 1.2, 5.4], camTo: [0.1, 1.25, 4.6], look: [0.8, 1.1, 0], lookTo: [-0.5, 1.2, 0], brake: 12, fov: 50, name: "WS spin and dash" },
    { at: STOP5 + 6, ...closeOn([(akHead[0] + rgHead[0]) / 2, (akHead[1] + rgHead[1]) / 2, akHead[2]], 4.2, { dx: 0.1, fov: 42, push: 0.3, ly: -0.4 }), name: "2-shot: blade at the throat" },
    { at: LINE5, ...closeOn(rgHead, 3.0, { dx: -0.3, fov: 36, push: 0.35, ly: -0.38 }), name: "CU Rengoku: still standing" },
  ];
  const blade = bladeAt(rx, R.z, R.h, 1, rg, 60, 270);
  return (
    <AbsoluteFill>
      <Stage bloom={1.2} vignette={0.65} filter={f >= STOP5 && f < STOP5 + 2 ? "invert(1) grayscale(1) contrast(3)" : undefined}>
        <ShotCam f={f} end={S5_LEN} shots={shots} shake={shakeAfter([[STOP5, 0.08]])} />
        <TrainWreck />
        <Body spec={AKAZA} pose={ak} x={A.x} z={A.z} h={A.h} native={1} blink={3} />
        <Body spec={RENGOKU_DEMON} pose={rg} x={rx} z={R.z} h={R.h} native={-1} dir={face.dir} squash={face.squash} blink={f < SPIN5 ? 7 : -1} />
        <TanjiroSit pose={tj} blink={9} />
        {f > DASH5 && f < STOP5 + 2 &&
          [2, 4].map((d) => <Body key={d} spec={RENGOKU_DEMON} pose={rengoku5(f - d)} x={rgX5(f - d)} z={R.z - 0.05} h={R.h} native={-1} alpha={0.22 - d * 0.03} tint="#ff9a50" blink={-1} />)}
        <DemonFlames f={f} x={rx} z={R.z} h={R.h} amount={iv(f, [0, SPIN5, STOP5, S5_LEN], [0.4, 0.5, 0.95, 0.7])} />
        {f >= STOP5 && <FlameAlong f={f} a={blade[0]} b={blade[1]} color="#ff5a12" core="#ffd08a" amount={0.7} size={0.12} />}
        <Trail f={f} at={(t) => (t >= DASH5 && t <= STOP5 + 2 && rgDir5(t).dir === -1 ? bladeAt(rgX5(t), R.z, R.h, 1, rengoku5(t), 40, 280) : null)} len={6} c0="#3a0d04" c1="#ff7a1a" opacity={0.9} />
        <Sparks f={f} at={[blade[1][0], blade[1][1], 0.3]} t0={STOP5} n={10} color="#ffd08a" speed={1.6} />
        <Dust f={f} at={[1.4, 0, R.z]} t0={DASH5} n={12} spread={1} size={0.55} len={28} color="#7a7468" />
        <Glow at={eyesOf(rgHead, face.dir === -1 ? -0.07 : 0.07)} size={0.14} color="#ff6a12" opacity={0.6 * iv(f, [SPIN5 - 2, SPIN5 + 2, S5_LEN], [0.4, 1, 0.7])} />
        <Glow at={[akHead[0], akHead[1] - 0.25, akHead[2] + 0.1]} size={0.12} color="#ffffff" opacity={0} />
        <Embers3 f={f} at={[0, 0, 0]} w={5} h={3} n={24} amount={0.5} />
      </Stage>
      <SpeedLines f={f} amount={iv(f, [DASH5, DASH5 + 1, STOP5, STOP5 + 8], [0, 1, 1, 0])} mode="h" color="#ffd0a0" />
      <Flash f={f} at={STOP5} color="#ff7a1a" peak={0.3} len={6} />
    </AbsoluteFill>
  );
};
export const S5_SFX: Cue3[] = [
  { at: TURNB + 8, file: "es/es2_step_forest", volume: 0.75 },
  { at: WAKE5 + 10, file: "sfx/swoosh", volume: 0.2 },
  { at: RAISE5, file: "es/es2_katana", volume: 0.55 },
  { at: RAISE5 + 2, file: "es/heartbeat", volume: 0.45 },
  { at: SPIN5, file: "es/swing_a", volume: 0.6 },
  { at: DASH5, file: "es/es2_whoosh_air", volume: 0.45 },
  { at: STOP5, file: "sfx/ring", volume: 0.5 },
  { at: STOP5, file: "es/es2_boom_deep", volume: 0.28 },
];
