import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { V3 } from "../../demo/CameraRig";
import { AKAZA } from "../../rig/characters";
import { animate, Pose, withPose } from "../../rig/pose";
import { AK_GRIN, AK_STANCE } from "../../rig/poses";
import { RENGOKU_DEMON, RENGOKU_HUMAN } from "../../rig/rengoku";
import { useBeat } from "../../time";
import { Aura, Body, Dust, Flash, FlameAlong, Glow, GroundCracks, iv, ramp, shakeAfter, Shockwave, ShotCam, ShotDef, SpeedLines, Stage, wpt } from "../v2/kit2";
import { TrainWreck } from "../v2/sets2";
import { chestAt, closeOn, cue3, Cue3, DemonFlames, Embers3, headAt, HookTitle } from "./kit3";
import { TANJIRO_HUMAN } from "../../rig/characters2";
import { POS, TanjiroSit } from "./layout3";
import { AK_OFFER, AK_SHOCK, RD_RISE, RD_STAND, RG_ARCH, RG_CLUTCH, RG_KNEEL, RG_KNEEL_UP, TH_SLUMP } from "./poses3";

const { A, R, T } = POS;
const eyesOf = (head: V3, dx = -0.07): V3 => [head[0] + dx, head[1] + 0.02, head[2] + 0.14];

// =====================================================================
// SEQUENCE 01 — hook: "What if Rengoku said yes to Akaza…" (L01)
// =====================================================================
export const S1_LEN = 177;
export const L1 = 3;
const OPEN1 = 8; // the eyes open
const BURST1 = 40; // the flames burst up
const SHOCK1 = 98; // cut to Akaza's shock
const TURN1 = 132; // Rengoku turns his eyes to camera on "Muzan's worst nightmare"

const rengoku1 = (f: number): Pose =>
  animate(f, withPose(RD_STAND, { eyeOpen: 0.08, headTilt: -8, headLift: -6, gaze: [0, -0.4] }), [
    { f: 0, pose: {} },
    { f: OPEN1, pose: {} },
    { f: OPEN1 + 5, pose: { eyeOpen: 1.25, eyeSize: 0.7, gaze: [-0.3, 0], headTilt: -4 }, ease: Easing.out(Easing.cubic) },
    { f: BURST1, pose: { headTilt: 0, headLift: 0, eyeOpen: 1.05, eyeSize: 0.85, mouth: "smirk" } },
    { f: TURN1, pose: { headTurn: -0.5 } },
    { f: TURN1 + 6, pose: { headTurn: 0.05, gaze: [0, 0], eyeOpen: 1.15, eyeSize: 0.8, browAngle: 30, mouth: "smirk" }, ease: Easing.out(Easing.quad) },
  ]);

export const Seq01: React.FC = () => {
  const f = useBeat();
  const rg = rengoku1(f);
  const head = headAt(R.x, R.z, R.h, 1, rg, RENGOKU_DEMON);
  const eyes = eyesOf(head);
  const ak = withPose(AK_SHOCK, { headLift: 12 + Math.sin(f * 0.6) * 1.5 });
  const akHead = headAt(A.x, A.z, A.h, 1, ak, AKAZA);
  const shots: ShotDef[] = [
    { at: 0, ...closeOn(eyes, 2.05, { fov: 30, push: 0.3 }), name: "ECU eyes" },
    { at: BURST1, cam: [0.4, 0.45, 3.6], camTo: [0.55, 0.55, 3.0], look: [R.x, 1.45, R.z], lookTo: [R.x, 1.55, R.z], fov: 48, name: "MS flames, low" },
    { at: SHOCK1, ...closeOn(akHead, 3.0, { dx: 0.45, fov: 36, push: 0.3, ly: -0.38 }), name: "CU Akaza shock" },
    { at: TURN1, ...closeOn(head, 3.0, { dx: -0.2, fov: 36, push: 0.45, ly: -0.38 }), name: "CU demon to camera" },
  ];
  return (
    <AbsoluteFill>
      <Stage bloom={1.35} vignette={0.7}>
        <ShotCam f={f} end={S1_LEN} shots={shots} shake={shakeAfter([[BURST1, 0.06], [SHOCK1, 0.05]])} />
        <TrainWreck />
        <Body spec={AKAZA} pose={ak} x={A.x} z={A.z} h={A.h} native={1} blink={-1} />
        <Body spec={RENGOKU_DEMON} pose={rg} x={R.x} z={R.z} h={R.h} native={-1} blink={-1} />
        <TanjiroSit pose={TH_SLUMP} />
        <DemonFlames f={f} x={R.x} z={R.z} h={R.h} amount={iv(f, [0, BURST1 - 2, BURST1 + 4], [0.35, 0.45, 1.15])} w={0.5} />
        <Glow at={eyes} size={0.15} color="#ff6a12" opacity={0.6 * (iv(f, [OPEN1, OPEN1 + 4, BURST1], [0, 1, 0.6]) + iv(f, [TURN1 + 2, TURN1 + 6, S1_LEN], [0, 0.9, 0.7]))} />
        <Shockwave f={f} at={[R.x, 0.05, R.z]} t0={BURST1} size={2.6} color="#ff6a12" len={18} air={false} />
        <Embers3 f={f} at={[R.x, 0, R.z]} w={2.4} h={3.2} n={44} amount={iv(f, [0, BURST1, BURST1 + 6], [0.5, 0.6, 1])} />
      </Stage>
      <SpeedLines f={f} amount={iv(f, [SHOCK1, SHOCK1 + 2, SHOCK1 + 14], [0, 0.85, 0])} color="#ffffff" />
      <Flash f={f} at={BURST1} color="#ff7a1a" peak={0.45} len={8} />
      <HookTitle from={0.2} to={3.9} />
    </AbsoluteFill>
  );
};
export const S1_SFX: Cue3[] = [
  { at: 0, file: "es/es2_heart_evil", volume: 0.35 },
  { at: OPEN1, file: "es/es2_strings", volume: 0.3 },
  { at: BURST1, file: "es/fire_large", volume: 0.28 },
  { at: BURST1, file: "es/es2_boom_deep", volume: 0.32 },
  { at: SHOCK1 - 3, file: "es/es2_whoosh_zoom", volume: 0.4 },
  { at: TURN1, file: "sfx/flame", volume: 0.3 },
];

// =====================================================================
// SEQUENCE 02 — the decision (L02, L03 "Make me a demon.")
// =====================================================================
export const S2_LEN = 239;
export const L2 = 3;
export const L3 = 181;
const TANJ2 = cue3(2, "Tanjiro", L2);
const RENG2 = cue3(2, "Rengoku", L2) - 4;
const CHOICE2 = cue3(2, "the", L2) + 8;
const ASK2 = L3 - 6; // close on Rengoku's eyes
const MAKE2 = cue3(3, "Make", L3);
const DEMON2 = cue3(3, "demon", L3);
const GRIN2 = L3 + 44;

const rengoku2 = (f: number): Pose => {
  const breath = Math.sin(f / 7) * 5;
  const p = animate(f, RG_KNEEL, [
    { f: 0, pose: {} },
    { f: RENG2 + 10, pose: { headTilt: -14, eyeOpen: 0.6 } },
    { f: ASK2, pose: RG_KNEEL_UP, ease: Easing.inOut(Easing.quad) },
    { f: ASK2 + 6, pose: { eyeOpen: 0.05, browAngle: 20 } }, // eyes close: the choice
    { f: MAKE2 - 2, pose: {} },
    { f: MAKE2 + 3, pose: { eyeOpen: 1.1, eyeSize: 0.9, browAngle: 24, gaze: [-1, 0.3] }, ease: Easing.out(Easing.quad) },
    { f: DEMON2, pose: { mouth: "grit" } },
  ]);
  return { ...p, hip: [p.hip[0], p.hip[1] + breath], headLift: p.headLift + breath * 0.4 };
};
const akaza2 = (f: number): Pose =>
  animate(f, AK_STANCE, [
    { f: 0, pose: withPose(AK_STANCE, { mouth: "grin" }) },
    { f: CHOICE2 - 12, pose: {} },
    { f: CHOICE2, pose: AK_OFFER, ease: Easing.out(Easing.cubic) },
    { f: GRIN2 - 4, pose: {} },
    { f: GRIN2, pose: withPose(AK_GRIN, { eyeOpen: 1.2, eyeSize: 0.8, mouth: "grin", headTilt: 10 }), ease: Easing.out(Easing.quad) },
  ]);

export const Seq02: React.FC = () => {
  const f = useBeat();
  const rg = rengoku2(f);
  const ak = akaza2(f);
  const head = headAt(R.x, R.z, R.h, 1, rg, RENGOKU_HUMAN);
  const akHand = wpt(A.x, A.z, A.h, 1, ak.handR, 0.2);
  const akHead = headAt(A.x, A.z, A.h, 1, ak, AKAZA);
  const thHead = headAt(T.x, T.z, T.h, 1, TH_SLUMP, TANJIRO_HUMAN);
  const shots: ShotDef[] = [
    { at: 0, cam: [0.2, 4.2, 8.4], camTo: [0.3, 2.0, 6.2], look: [0.2, 0.6, -1], lookTo: [0.3, 0.95, 0], fov: 50, name: "WS crane down" },
    { at: TANJ2 + 15, ...closeOn(thHead, 4.2, { dx: -0.3, dy: 0.1, fov: 38, push: 0.35, lx: -0.15, ly: 0.0 }), name: "CU Tanjiro" },
    { at: RENG2, cam: [1.75, 1.3, 3.1], camTo: [1.6, 1.25, 2.75], look: [R.x, 1.1, R.z], fov: 44, name: "MS Rengoku kneeling" },
    { at: CHOICE2, cam: [-0.4, 1.5, 2.6], camTo: [-0.5, 1.55, 2.3], look: [A.x + 0.4, 1.45, A.z], fov: 42, name: "CU Akaza offers" },
    { at: ASK2, ...closeOn(head, 2.6, { dx: -0.1, fov: 32, push: 0.4, ly: -0.18 }), name: "ECU Rengoku" },
    { at: GRIN2, ...closeOn(akHead, 3.0, { dx: 0.4, fov: 36, push: 0.3, ly: -0.38 }), name: "CU Akaza grin" },
  ];
  return (
    <AbsoluteFill>
      <Stage bloom={1.1} vignette={0.65}>
        <ShotCam f={f} end={S2_LEN} shots={shots} shake={shakeAfter([[GRIN2, 0.03]])} />
        <TrainWreck />
        <Body spec={AKAZA} pose={ak} x={A.x} z={A.z} h={A.h} native={1} blink={3} />
        <Body spec={RENGOKU_HUMAN} pose={rg} x={R.x} z={R.z} h={R.h} native={-1} blink={f < ASK2 ? 6 : -1} />
        <TanjiroSit pose={TH_SLUMP} />
        {/* Rengoku's own flame, weak: he is badly hurt */}
        <Aura f={f} x={R.x} z={R.z} h={R.h * 0.6} color="#ff8a1a" amount={iv(f, [0, ASK2, MAKE2], [0.22, 0.2, 0.05])} />
        <Glow at={akHand} size={0.45} color="#ff2a4a" opacity={iv(f, [CHOICE2, CHOICE2 + 6], [0, 0.7]) * (0.75 + 0.25 * Math.sin(f * 0.3))} />
        <Embers3 f={f} at={[0, 0, -0.5]} w={6} h={3} n={30} amount={0.6} />
      </Stage>
      <Flash f={f} at={DEMON2 + 4} color="#ff1a2a" peak={0.35} len={10} />
    </AbsoluteFill>
  );
};
export const S2_SFX: Cue3[] = [
  { at: CHOICE2, file: "sfx/swoosh", volume: 0.25 },
  { at: ASK2, file: "es/heartbeat", volume: 0.45 },
  { at: MAKE2 - 4, file: "es/es2_whispers", volume: 0.3 },
  { at: DEMON2 + 4, file: "sfx/curse", volume: 0.4 },
  { at: GRIN2, file: "es/es2_growl", volume: 0.3 },
];

// =====================================================================
// SEQUENCE 03 — transformation (L04)
// =====================================================================
export const S3_LEN = 206;
export const L4 = 4;
const ENGULF = 4;
const WOUNDS = cue3(4, "wounds", L4);
const VANISH = cue3(4, "vanished", L4) + 20; // crossfade done
const STRENGTH = cue3(4, "strength", L4) - 6;
const MULT = cue3(4, "multiplied", L4);
const FLAMES = cue3(4, "Even", L4) - 4;
const CHANGE = cue3(4, "change", L4);

const demonK = (f: number) => ramp(f, WOUNDS, VANISH, Easing.inOut(Easing.cubic));
const rengoku3 = (f: number): Pose => {
  const shake = f < STRENGTH ? Math.sin(f * 1.7) * 3 : 0;
  const p = animate(f, RG_KNEEL, [
    { f: 0, pose: {} },
    { f: ENGULF + 4, pose: RG_CLUTCH, ease: Easing.out(Easing.cubic) },
    { f: WOUNDS + 6, pose: { headTilt: -10, eyeOpen: 0.1 } },
    { f: STRENGTH, pose: RG_CLUTCH },
    { f: MULT - 2, pose: RG_ARCH, ease: Easing.out(Easing.back(1.4)) }, // he rises, back arched
    { f: MULT + 22, pose: RD_RISE, ease: Easing.inOut(Easing.quad) },
    { f: FLAMES, pose: withPose(RD_RISE, { handL: [-160, 250], handR: [150, 250], eyeOpen: 0.08, headTilt: -10 }) },
    { f: CHANGE - 6, pose: {} },
    { f: CHANGE, pose: withPose(RD_RISE, { eyeOpen: 1.3, eyeSize: 0.62, browAngle: 30, headTilt: 0, mouth: "flat" }), ease: Easing.out(Easing.cubic) },
  ]);
  return { ...p, hip: [p.hip[0] + shake, p.hip[1]] };
};

export const Seq03: React.FC = () => {
  const f = useBeat();
  const rg = rengoku3(f);
  const k = demonK(f);
  const ak = withPose(AK_OFFER, { handR: [300, 420], mouth: "grin", eyeOpen: 1.1 });
  const akHand = wpt(A.x, A.z, A.h, 1, ak.handR, 0.2);
  const chest = chestAt(R.x, R.z, R.h, 1, rg);
  const head = headAt(R.x, R.z, R.h, 1, rg, RENGOKU_DEMON);
  const shots: ShotDef[] = [
    { at: 0, cam: [-0.1, 1.3, 5.6], camTo: [-0.1, 1.3, 5.2], look: [-0.15, 1.0, 0], fov: 46, name: "WS curse engulfs" },
    { at: WOUNDS - 6, ...closeOn([(head[0] + chest[0]) / 2, (head[1] + chest[1]) / 2, chest[2]], 3.3, { dx: -0.3, dy: 0.05, fov: 40, push: 0.35 }), name: "CU wounds vanish" },
    { at: STRENGTH, cam: [0.2, 0.45, 3.3], camTo: [0.25, 0.4, 3.0], look: [R.x, 1.45, R.z], fov: 50, name: "low MS rises" },
    { at: FLAMES, cam: [1.95, 1.35, 3.6], camTo: [1.8, 1.4, 3.2], look: [R.x, 1.3, R.z], fov: 46, name: "MS flames turn" },
    { at: CHANGE - 8, ...closeOn(eyesOf(head), 2.05, { fov: 30, push: 0.3 }), name: "ECU slit eyes" },
  ];
  const redAura = iv(f, [ENGULF, ENGULF + 6, VANISH, MULT + 10], [0, 1, 0.9, 0]);
  const orange = iv(f, [0, FLAMES, FLAMES + 30], [0.5, 0.6, 0]);
  const dark = iv(f, [MULT, MULT + 10, FLAMES, FLAMES + 30], [0, 0.35, 0.35, 1.05]);
  return (
    <AbsoluteFill>
      <Stage bloom={1.3} vignette={0.65} filter={f >= MULT && f < MULT + 2 ? "invert(1) grayscale(1) contrast(3)" : undefined}>
        <ShotCam f={f} end={S3_LEN} shots={shots} shake={shakeAfter([[ENGULF, 0.04], [MULT, 0.1], [CHANGE, 0.05]])} />
        <TrainWreck />
        <Body spec={AKAZA} pose={ak} x={A.x} z={A.z} h={A.h} native={1} blink={-1} />
        {k < 1 && <Body spec={RENGOKU_HUMAN} pose={rg} x={R.x} z={R.z} h={R.h} native={-1} alpha={1 - k} blink={-1} />}
        {k > 0 && <Body spec={RENGOKU_DEMON} pose={rg} x={R.x} z={R.z + 0.01} h={R.h} native={-1} alpha={k} blink={-1} />}
        <TanjiroSit pose={TH_SLUMP} />
        {/* Akaza's curse: blood-red streams from his hand into Rengoku */}
        {[0, 1, 2].map((i) => (
          <FlameAlong key={i} f={f + i * 7} a={[akHand[0], akHand[1] + (i - 1) * 0.12, akHand[2]]} b={[chest[0], chest[1] + (i - 1) * 0.2, chest[2]]} color="#ff1a3a" core="#ffb0c0" amount={redAura * 0.9} size={0.12} n={20} rise={0.05} seed={i} />
        ))}
        <Aura f={f} x={R.x} z={R.z} h={R.h} color="#ff1a3a" amount={redAura} w={0.45} />
        <Aura f={f} x={R.x} z={R.z} h={R.h} color="#ff8a1a" amount={orange} />
        <DemonFlames f={f} x={R.x} z={R.z} h={R.h} amount={dark} />
        <Glow at={chest} size={0.8} color="#ff2a3a" opacity={iv(f, [WOUNDS, WOUNDS + 8, VANISH, VANISH + 10], [0, 0.8, 0.6, 0])} />
        <Shockwave f={f} at={[R.x, 0.05, R.z]} t0={MULT} size={3.2} color="#ff4a2a" len={20} />
        <GroundCracks f={f} at={[R.x, 0, R.z]} t0={MULT} r={1.5} n={10} color="#1a0a06" glowColor="#ff3a1a" />
        <Dust f={f} at={[R.x, 0, R.z]} t0={MULT} n={18} spread={2} size={0.7} len={40} color="#6a6058" />
        <Glow at={eyesOf(head)} size={0.15} color="#ff5a12" opacity={0.6 * iv(f, [CHANGE, CHANGE + 3, S3_LEN], [0, 1, 0.75])} />
        <Embers3 f={f} at={[R.x, 0, R.z]} w={1.6} h={3} n={36} amount={iv(f, [MULT, MULT + 8], [0.4, 1])} />
      </Stage>
      <SpeedLines f={f} amount={iv(f, [MULT, MULT + 1, MULT + 14], [0, 1, 0])} color="#ffd0c0" />
      <Flash f={f} at={CHANGE} color="#ff5a12" peak={0.5} len={10} />
    </AbsoluteFill>
  );
};
export const S3_SFX: Cue3[] = [
  { at: ENGULF, file: "sfx/curse", volume: 0.35 },
  { at: ENGULF + 10, file: "es/es2_bones", volume: 0.35 },
  { at: Math.max(0, MULT - 104), file: "es/es2_riser", volume: 0.35 },
  { at: WOUNDS, file: "sfx/regen", volume: 0.4 },
  { at: MULT, file: "es/es2_boom_low", volume: 0.42 },
  { at: MULT + 2, file: "es/es2_debris_stone", volume: 0.26 },
  { at: FLAMES, file: "es/fire_short", volume: 0.4 },
  { at: CHANGE, file: "es/braam", volume: 0.5 },
];
