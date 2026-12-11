import type { Cue } from "./kit2";
import React, { useMemo } from "react";
import { AbsoluteFill, Easing } from "remotion";
import * as THREE from "three";
import { V3 } from "../../demo/CameraRig";
import { DuskTown } from "../../demo/sets/DuskTown";
import { CHAR_HEIGHT as H } from "../../rig/cast";
import { AKAZA, TANJIRO_DEMON } from "../../rig/characters";
import { LESSER_DEMON } from "../../rig/characters3";
import { animate, P2, Pose, step } from "../../rig/pose";
import { AK_GRIN, AK_PUNCH, AK_STANCE, AK_WINDUP, TJ_GRIP, TJ_HIT, TJ_IDLE, TJ_LOOKDOWN, TJ_STANCE } from "../../rig/poses";
import { buildOf, torsoPoint } from "../../rig/Rig";
import { useBeat } from "../../time";
import {
  Ash,
  Aura,
  B,
  Body,
  cue,
  Debris,
  Dust,
  gait,
  Glow,
  GroundCracks,
  impactFilter,
  ImpactBurst,
  iv,
  ramp,
  Ribbon,
  shakeAfter,
  shift,
  Shockwave,
  ShotCam,
  Sparks,
  SpeedLines,
  Stage,
  Trail,
  wpt,
} from "./kit2";
import { AK_AIR, AK_CROUCH, AK_DASH, AK_HURT, AK_RECOIL, swingArms, TJ_CROUCH, TJ_CUT, TJ_CUT_END, TJ_LATE_GUARD, TJ_SHEATHED_STANCE } from "./poses2";
import { CAR_B, TrainWreck } from "./sets2";

const head = (x: number, z: number, h: number, sx: number, p: Pose, spec = TANJIRO_DEMON, dz = 0.05): V3 =>
  wpt(x, z, h, sx, ((q) => [q[0], q[1] + 130] as P2)(torsoPoint(p, buildOf(spec).neck)), dz);
const bladeAt = (x: number, z: number, h: number, sx: number, p: Pose, r0 = 120, r1 = 250): [V3, V3] => {
  const a = (p.sword.angle * Math.PI) / 180;
  const g = p.sword.grip;
  return [wpt(x, z, h, sx, [g[0] + Math.cos(a) * r0, g[1] + Math.sin(a) * r0], 0.12), wpt(x, z, h, sx, [g[0] + Math.cos(a) * r1, g[1] + Math.sin(a) * r1], 0.12)];
};

// =====================================================================
// SEQUENCE 03 — demon hunting by smell (L3)
// =====================================================================
export const S3_LEN = 184;
// VO start offsets (beats) chosen so each line's anchor word lands on its action
export const L3 = 14;
const SMELL = cue(3, "smell", L3);
const TANJ3 = cue(3, "Tanjiro", L3);
const HUNT = cue(3, "hunt", L3);
const T3 = { x: -0.6, z: 0.8 };
const D3 = { x: -2.35, z: -3.4 };
const LAND = { x: 1.55, z: -3.4 };
const TURN3 = HUNT + 6; // Tanjiro turns toward the flight path
const LAUNCH = 118;
const TOUCH = 131;
const DSTOP = 135;
const CUT3 = 146;

const demonX = (t: number) => {
  if (t < 110) return D3.x;
  const u = Math.min(t, DSTOP);
  return D3.x + iv(u, [110, 116, 128, DSTOP], [0, 0.4, 2.3, 2.75], Easing.linear);
};

const demon3 = (f: number) => {
  const crouch = { ...AK_STANCE, hip: [0, 96] as P2, lean: 22, footL: [-80, 13] as P2, footR: [70, 13] as P2, handL: [90, 170] as P2, handR: [150, 200] as P2, mouth: "grin" as const, eyeOpen: 0.7, headTurn: 0.6, gaze: [1, 0] as P2, browAngle: 18 };
  let p = animate(f, crouch, [
    { f: 0, pose: {} },
    { f: HUNT + 2, pose: {} },
    { f: HUNT + 4, pose: { eyeOpen: 1.35, eyeSize: 0.7, mouth: "o", browRaise: 0.9, browAngle: -6 }, ease: Easing.out(Easing.quad) }, // realizes: eyes first
    { f: HUNT + 9, pose: { headTilt: -6, headLift: 8 } },
    { f: 110, pose: { lean: 30, hip: [0, 150], mouth: "shout" } },
    { f: DSTOP - 3, pose: {} },
    { f: DSTOP, pose: { lean: -26, hip: [-30, 140], handL: [-40, 330], handR: [60, 360], eyeOpen: 1.3, mouth: "shout" }, ease: Easing.out(Easing.cubic) }, // skids to a stop
  ]);
  if (f >= 110) {
    const g = gait(Math.min(f, DSTOP), demonX, { period: 9, duty: 0.36, lift: 60, h: 2.4, sx: 1, t0: 110 });
    p = { ...p, footL: g.footL, footR: g.footR };
    if (f < DSTOP) p = swingArms(p, g.phase, 1, 110);
  }
  return p;
};

const tjX3 = (t: number) => iv(t, [LAUNCH, TOUCH], [T3.x, LAND.x], Easing.inOut(Easing.sin));
const tjZ3 = (t: number) => iv(t, [LAUNCH, TOUCH], [T3.z, LAND.z], Easing.inOut(Easing.sin));
const tanjiro3 = (f: number) => {
  let p = animate(f, { ...TJ_IDLE, headTurn: -0.5 }, [
    { f: 0, pose: {} },
    { f: 8, pose: { eyeOpen: 0.15, headTilt: 8, headLift: 6, browAngle: 4 } }, // eyes close, nose up
    { f: SMELL, pose: { headTilt: 12, headLift: 10 } },
    { f: TANJ3, pose: {} },
    { f: TANJ3 + 2, pose: { eyeOpen: 1.25, eyeSize: 0.8, gaze: [-1, -0.2], browAngle: 22 }, ease: Easing.out(Easing.quad) }, // eyes snap open first
    { f: TANJ3 + 8, pose: { headTilt: 0, headLift: 0, headTurn: -0.75, mouth: "grit" } }, // then the head
    { f: TURN3, pose: { gaze: [1, 0] } },
    { f: LAUNCH - 6, pose: TJ_CROUCH },
    { f: LAUNCH, pose: { hip: [0, 170], lean: -30, footL: [-60, 13], footR: [80, 13] }, ease: Easing.out(Easing.quad) }, // push-off
    { f: LAUNCH + 5, pose: { footL: [-40, 120], footR: [60, 80], handL: [-60, 330], handR: [160, 260], lean: -26 } }, // tucked in the air
    { f: TOUCH - 2, pose: { footL: [-90, 40], footR: [80, 30] } },
    { f: TOUCH + 3, pose: TJ_SHEATHED_STANCE, ease: Easing.out(Easing.cubic) }, // lands low, hand on the hilt
    { f: CUT3 - 4, pose: { hip: [20, 132] } }, // weight back
    { f: CUT3, pose: TJ_CUT, ease: Easing.in(Easing.quad) },
    { f: CUT3 + 8, pose: TJ_CUT_END, ease: Easing.out(Easing.cubic) },
    { f: CUT3 + 22, pose: { ...TJ_STANCE, sword: { hands: "R", grip: [-120, 300], angle: 150 } } },
    { f: 174, pose: { ...TJ_GRIP, sword: { hands: "none" } } }, // sheathed
  ]);
  // airborne arc: whole figure lifted in the rig, so the floor shadow stays
  if (f > LAUNCH && f < TOUCH) {
    const u = (f - LAUNCH) / (TOUCH - LAUNCH);
    p = shift(p, 0, Math.sin(u * Math.PI) * 420);
  }
  // landing squash
  if (f >= TOUCH && f < TOUCH + 6) p = { ...p, hip: [p.hip[0], p.hip[1] - 30 * Math.sin(((f - TOUCH) / 6) * Math.PI)] };
  return p;
};
// facing: −x (native) until the turn, +x through the leap, back to −x on landing
const tjFace3 = (f: number): { dir: 1 | -1; squash: number } => {
  const a = ramp(f, TURN3, TURN3 + 6);
  const b = ramp(f, TOUCH, TOUCH + 5);
  if (f < TOUCH) return { dir: a < 0.5 ? -1 : 1, squash: Math.max(0.15, Math.abs(Math.cos(a * Math.PI))) };
  return { dir: b < 0.5 ? 1 : -1, squash: Math.max(0.15, Math.abs(Math.cos(b * Math.PI))) };
};

// a scent trail: wavy ribbon from the hiding place to the nose
const scentPts = (nose: V3, i: number, f: number): V3[] => {
  const src: V3 = [D3.x + 0.1, 1.0, D3.z + 0.3];
  return Array.from({ length: 7 }, (_, k) => {
    const t = k / 6;
    const w = Math.sin(t * 9 + f * 0.12 + i * 2) * 0.12 * Math.sin(t * Math.PI);
    return [src[0] + (nose[0] - src[0]) * t, src[1] + (nose[1] - src[1]) * t + w + i * 0.04, src[2] + (nose[2] - src[2]) * t + w * 0.5] as V3;
  });
};

export const Seq03: React.FC = () => {
  const f = useBeat();
  const tj = tanjiro3(f);
  const face = tjFace3(f);
  const sx = face.dir * -1 * face.squash; // world mirror for rig points
  const tjx = tjX3(f);
  const tjz = tjZ3(f);
  const dm = demon3(f);
  const dx = demonX(f);
  const nose: V3 = [T3.x - 0.08, 1.42, T3.z + 0.05];
  const scent = iv(f, [6, 20, TANJ3 + 10, HUNT + 10], [0, 1, 1, 0]);
  const pov = f >= 36 && f < TANJ3;
  const gone = ramp(f, CUT3 + 6, CUT3 + 30);
  const shots = [
    { at: 0, cam: [T3.x - 0.35, 1.45, T3.z + 1.05] as V3, camTo: [T3.x - 0.3, 1.45, T3.z + 0.85] as V3, look: [T3.x, 1.4, T3.z] as V3 },
    { at: 36, cam: [T3.x - 0.05, 1.42, T3.z + 0.02] as V3, camTo: [T3.x - 0.5, 1.3, T3.z - 0.6] as V3, look: [D3.x + 0.3, 0.75, D3.z + 0.4] as V3, brake: 30, fov: 46 }, // POV, pushing toward the barrels
    { at: TANJ3, cam: [T3.x - 1.1, 1.38, T3.z + 1.8] as V3, camTo: [T3.x - 0.95, 1.36, T3.z + 1.6] as V3, look: [T3.x, 1.3, T3.z] as V3 },
    { at: HUNT - 1, cam: [D3.x + 1.15, 1.05, D3.z - 0.1] as V3, camTo: [D3.x + 1.0, 1.05, D3.z - 0.05] as V3, look: [D3.x, 0.85, D3.z] as V3 },
    { at: 112, cam: [0, 0, 0] as V3, look: [0, 0, 0] as V3, fn: (l: number) => ({ cam: [-0.3 + l * 0.04, 1.8, 4.4] as V3, look: [-0.2 + l * 0.04, 0.9, -2.4] as V3 }) }, // tracks the chase
    { at: CUT3 - 6, cam: [-0.3, 1.3, -1.7] as V3, camTo: [-0.15, 1.28, -1.9] as V3, look: [LAND.x, 1.15, LAND.z] as V3 }, // behind the demon
    { at: CUT3 + 14, cam: [0.7, 1.35, 0.3] as V3, camTo: [0.8, 1.3, 0.0] as V3, look: [1.0, 1.0, LAND.z] as V3 },
  ];
  return (
    <AbsoluteFill>
      <Stage bloom={1.15} vignette={0.6} filter={pov ? "saturate(0.25) brightness(0.72) contrast(1.1)" : impactFilter(f, [CUT3], 2)}>
        <ShotCam f={f} end={S3_LEN} shots={shots} shake={shakeAfter([[TOUCH, 0.03], [CUT3, 0.05]])} />
        <DuskTown />
        <Body spec={TANJIRO_DEMON} pose={tj} x={tjx} z={tjz} h={H.tanjiro} native={-1} dir={face.dir} squash={face.squash} blink={5} />
        {gone < 1 && <Body spec={LESSER_DEMON} pose={dm} x={dx} z={D3.z} h={2.4} native={1} alpha={1 - gone} blink={-1} />}
        {/* afterimages of the leap */}
        {f > LAUNCH + 1 && f < TOUCH + 2 &&
          [3, 6].map((d) => (
            <Body key={d} spec={TANJIRO_DEMON} pose={tanjiro3(f - d)} x={tjX3(f - d)} z={tjZ3(f - d) - 0.05} h={H.tanjiro} native={-1} dir={1} alpha={0.2 - d * 0.02} tint="#ffb0b0" blink={-1} />
          ))}
        {[0, 1, 2].map((i) => (
          <Ribbon key={`${i}-${Math.floor(f / 3)}`} pts={scentPts(nose, i, Math.floor(f / 3) * 3)} grow={scent} color={i === 1 ? "#c070ff" : "#8a50ff"} r={0.01} opacity={scent * 0.9} />
        ))}
        <Dust f={f} at={[LAND.x, 0, LAND.z]} t0={TOUCH} n={12} spread={1.1} color="#c8b098" />
        <Dust f={f} at={[T3.x, 0, T3.z]} t0={LAUNCH} n={8} spread={0.7} color="#c8b098" />
        <Trail f={f} at={(t) => (t >= CUT3 - 2 && t <= CUT3 + 8 ? bladeAt(tjX3(t), tjZ3(t), H.tanjiro, sx, tanjiro3(t)) : null)} len={6} c0="#6a8cff" c1="#e8f0ff" opacity={0.7} />
        <Sparks f={f} at={[dx + 0.3, 1.2, D3.z + 0.1]} t0={CUT3} color="#ffe0a0" />
        <Ash f={f} x={dx} z={D3.z} h={2.2} t0={CUT3 + 4} />
        <Glow at={[dx + 0.2, 1.4, D3.z + 0.12]} size={0.4} color="#ffd080" opacity={iv(f, [CUT3, CUT3 + 1, CUT3 + 8], [0, 0.9, 0])} />
      </Stage>
      <SpeedLines f={f} amount={iv(f, [LAUNCH - 2, LAUNCH, TOUCH, TOUCH + 4], [0, 0.7, 0.7, 0])} mode="h" />
    </AbsoluteFill>
  );
};

// =====================================================================
// SEQUENCE 04 — Akaza attacks (L4, L5, L6)
// =====================================================================
export const S4_LEN = 368;
export const L5 = 98; // "through" on the hit
export const L6 = 270; // "sliced" on the cut
const ABOARD = cue(4, "aboard", 0);
const LANDA = ABOARD + 8; // Akaza lands
const CHARGE = L5 + 10;
const DASH0 = 124;
const HIT = Math.round(cue(5, "through", L5)); // the fist goes through
const STOP = 3;
const CRASH = HIT + STOP + 13;
const YANK = Math.round(cue(5, "stomach", L5)) + 1;
const HOP0 = YANK + 3;
const HOP1 = YANK + 12;
const REGEN0 = Math.round(cue(5, "wound", L5));
const REGEN1 = Math.round(cue(5, "instantly", L5)) + 2;
const PUNCH2 = Math.round(cue(6, "grabbed", L6)) - 8;
const GRAB = Math.round(cue(6, "grabbed", L6));
const SLICE = Math.round(cue(6, "sliced", L6));
const BACK0 = SLICE + 6;
const BACK1 = SLICE + 18;
const GROW0 = 349;
const GROW1 = 364;

const T4 = { x: 0.9, z: 0, h: H.tanjiro };
const A4 = { x: -1.5, z: -0.15, h: H.akaza };
const kA = A4.h / 960;
const kT = T4.h / 960;
const WOUND: P2 = [0, 118];
const IMPACT_AX = T4.x - 470 * kA + 0.16; // Akaza's base when the fist is through
const KNOCK = 1.3; // both carried this far toward car B
const T_WALL = CAR_B.face - 0.42;

const af = (f: number) => (f >= HIT && f < HIT + STOP ? HIT : f); // hit-stop

const akX = (f: number) => {
  if (f < DASH0) return A4.x;
  if (f < HIT) return iv(f, [DASH0, HIT], [A4.x, IMPACT_AX], Easing.in(Easing.quad));
  if (f < YANK) return IMPACT_AX + KNOCK * ramp(f, HIT + STOP, CRASH, Easing.out(Easing.quad));
  if (f < PUNCH2 - 6) return iv(f, [HOP0, HOP1], [IMPACT_AX + KNOCK, 0.15], Easing.inOut(Easing.quad));
  if (f < BACK0) return iv(f, [PUNCH2 - 6, PUNCH2], [0.15, 0.55], Easing.out(Easing.quad));
  return iv(f, [BACK0, BACK1], [0.55, -0.75], Easing.inOut(Easing.quad));
};
const tjX4 = (f: number) => {
  if (f < HIT) return T4.x;
  if (f < 238) return Math.min(T_WALL, T4.x + KNOCK * ramp(f, HIT + STOP, CRASH, Easing.out(Easing.quad)));
  return iv(f, [238, 250], [T_WALL, 1.95], Easing.inOut(Easing.quad));
};

const akaza4 = (f0: number): Pose => {
  const f = af(f0);
  let p = animate(f, AK_AIR, [
    { f: 0, pose: {} },
    { f: LANDA - 2, pose: {} },
    { f: LANDA, pose: AK_CROUCH, ease: Easing.out(Easing.cubic) },
    { f: LANDA + 12, pose: {} },
    { f: LANDA + 26, pose: { ...AK_GRIN }, ease: Easing.inOut(Easing.cubic) }, // rises
    { f: L5 + 4, pose: { gaze: [1, 0], browAngle: 20 } },
    { f: CHARGE, pose: AK_WINDUP },
    { f: DASH0, pose: { ...AK_CROUCH, mouth: "grit", handR: [-30, 200], handL: [140, 300] } }, // loads the rear leg
    { f: DASH0 + 3, pose: AK_DASH, ease: Easing.out(Easing.quad) },
    { f: HIT, pose: AK_PUNCH, ease: Easing.in(Easing.quad) },
    { f: YANK, pose: {} },
    { f: YANK + 4, pose: { ...AK_STANCE, handR: [120, 300] }, ease: Easing.out(Easing.cubic) },
    { f: HOP0 + 4, pose: AK_AIR },
    { f: HOP1, pose: AK_CROUCH },
    { f: HOP1 + 10, pose: AK_GRIN },
    { f: REGEN1 + 6, pose: { eyeOpen: 1.2, eyeSize: 1.1, gaze: [1, -0.1] }, ease: Easing.out(Easing.quad) }, // notices: eyes first
    { f: REGEN1 + 14, pose: { headLift: 8, browRaise: 0.6, mouth: "o" } },
    { f: L6 - 6, pose: { ...AK_WINDUP, mouth: "grin" } },
    { f: PUNCH2, pose: { ...AK_PUNCH, handR: [420, 430] }, ease: Easing.in(Easing.quad) },
    { f: GRAB, pose: { mouth: "grit", eyeOpen: 1.25, browAngle: -4 } },
    { f: SLICE, pose: {} },
    { f: SLICE + 6, pose: AK_RECOIL, ease: Easing.out(Easing.cubic) },
    { f: BACK0 + 4, pose: AK_AIR },
    { f: BACK1, pose: AK_CROUCH },
    { f: BACK1 + 6, pose: { ...AK_HURT, handL: [120, 330], frontL: 1 } }, // clutches the stump
    { f: GROW0, pose: { ...AK_STANCE, mouth: "grit" } },
    { f: GROW1, pose: { ...AK_STANCE, mouth: "grin", browAngle: 20 } }, // back on guard
  ]);
  // airborne spans: fall from the sky, the dash, the hops
  if (f < LANDA) p = shift(p, 0, Math.pow(1 - ramp(f, 30, LANDA, Easing.linear), 2) * 1500);
  const air = (a: number, b: number, hgt: number) => {
    if (f > a && f < b) p = shift(p, 0, Math.sin(((f - a) / (b - a)) * Math.PI) * hgt);
  };
  air(DASH0 + 2, HIT, 40);
  air(HIT + STOP, CRASH, 30);
  air(HOP0, HOP1, 200);
  air(BACK0, BACK1, 260);
  // landing squash
  for (const t of [LANDA, HOP1, BACK1]) if (f >= t && f < t + 6) p = { ...p, hip: [p.hip[0], p.hip[1] - 26 * Math.sin(((f - t) / 6) * Math.PI)] };
  // the step-in before the second punch: feet stepped, never slid
  if (f >= PUNCH2 - 6 && f < BACK0) {
    p.footR = step(f, PUNCH2 - 6, PUNCH2 - 1, [AK_STANCE.footR[0] - 150, 13], AK_STANCE.footR, 40);
    p.footL = step(f, PUNCH2 - 4, PUNCH2 + 1, [AK_STANCE.footL[0] - 150, 13], AK_STANCE.footL, 30);
  }
  return p;
};

const tanjiro4 = (f0: number): Pose => {
  const f = af(f0);
  let p = animate(f, { ...TJ_IDLE, headTurn: -0.2, gaze: [0.3, 0] }, [
    { f: 0, pose: {} },
    { f: 18, pose: { gaze: [-0.9, 0.2] } }, // eyes go first
    { f: 26, pose: { headTurn: -0.55, headTilt: 3 } },
    { f: LANDA, pose: {} },
    { f: LANDA + 3, pose: { eyeOpen: 1.25, eyeSize: 0.85, browRaise: 0.5, headLift: 6 } },
    { f: LANDA + 14, pose: TJ_SHEATHED_STANCE },
    { f: CHARGE + 6, pose: { eyeOpen: 1.3, eyeSize: 0.8 } },
    { f: HIT - 6, pose: {} },
    { f: HIT, pose: TJ_LATE_GUARD, ease: Easing.out(Easing.quad) }, // reacts, too late
    { f: HIT + STOP + 3, pose: TJ_HIT, ease: Easing.out(Easing.cubic) },
    { f: CRASH, pose: { headLift: -16, lean: -30 } }, // slammed into the car
    { f: YANK, pose: {} },
    { f: YANK + 5, pose: { ...TJ_HIT, hip: [30, 140], lean: -10, headTilt: -24, eyeOpen: 0.5 } }, // folds when the fist leaves
    { f: 196, pose: { gaze: [0, -1], eyeOpen: 1.1 } },
    { f: 204, pose: TJ_LOOKDOWN },
    { f: REGEN1 + 4, pose: { eyeOpen: 1.15, browAngle: 10 } },
    { f: 234, pose: { gaze: [-1, 0], browAngle: 18 }, ease: Easing.out(Easing.quad) },
    { f: 242, pose: { ...TJ_IDLE, headTurn: -0.6, mouth: "grit", browAngle: 20 } },
    { f: PUNCH2 - 2, pose: {} },
    { f: GRAB, pose: { handL: [-250, 420], elbowL: -1, frontL: 1, lean: -4, eyeOpen: 1.1, browAngle: 24 }, ease: Easing.out(Easing.back(2)) }, // snaps up
    { f: SLICE - 14, pose: { sword: { hands: "R", grip: [-36, 214], angle: -148 }, handR: [-36, 214], elbowR: 1, frontR: 1 } },
    { f: SLICE - 8, pose: { hip: [36, 136], lean: 12, headTurn: -0.75, sword: { hands: "R", grip: [30, 200], angle: -120 } }, ease: Easing.inOut(Easing.quad) }, // twists away: winds the draw
    { f: SLICE - 3, pose: { hip: [20, 150], lean: -4 } },
    { f: SLICE, pose: { ...TJ_CUT_END, handL: [-250, 420] }, ease: Easing.in(Easing.quad) },
    { f: SLICE + 12, pose: { handL: [-150, 260] } },
    { f: SLICE + 26, pose: TJ_STANCE },
  ]);
  if (f >= GRAB && f < SLICE + 2) {
    // the left hand holds Akaza's wrist wherever it is
    const ak = akaza4(f);
    const wrist = wpt(akX(f), A4.z, A4.h, 1, ak.handR, 0);
    p.handL = [(wrist[0] - tjX4(f)) / kT, wrist[1] / kT];
  }
  if (f > HIT + STOP && f < CRASH) p = shift(p, 0, Math.sin(((f - HIT - STOP) / (CRASH - HIT - STOP)) * Math.PI) * 26);
  if (f >= 238 && f < 252) {
    p.footR = step(f, 238, 245, [TJ_IDLE.footR[0] + 300, 13], TJ_IDLE.footR, 30);
    p.footL = step(f, 243, 250, [TJ_IDLE.footL[0] + 300, 13], TJ_IDLE.footL, 30);
  }
  p.hip = [p.hip[0], p.hip[1] + Math.sin(f / 10) * 1.5];
  return p;
};

const jagged = (r: number, n: number, seed: number, rough = 0.28) => {
  const s = new THREE.Shape();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const kk = 1 + ((Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453) % 1) * rough * (i % 2 ? 1 : -0.6);
    if (i === 0) s.moveTo(Math.cos(a) * r * kk, Math.sin(a) * r * kk);
    else s.lineTo(Math.cos(a) * r * kk, Math.sin(a) * r * kk);
  }
  s.closePath();
  return s;
};

const Wound: React.FC<{ f: number }> = ({ f }) => {
  const geo = useMemo(() => ({ ink: new THREE.ShapeGeometry(jagged(52, 26, 3, 0.45)), tear: new THREE.ShapeGeometry(jagged(46, 26, 3, 0.45)), hole: new THREE.ShapeGeometry(jagged(34, 22, 9, 0.5)) }), []);
  if (f < HIT) return null;
  const regen = ramp(f, REGEN0, REGEN1, Easing.inOut(Easing.cubic));
  const holeR = 1 - regen;
  const arm = f < YANK;
  return (
    <group position={[WOUND[0], WOUND[1], 0]}>
      <mesh geometry={geo.ink}>
        <meshBasicMaterial color="#141414" toneMapped={false} />
      </mesh>
      <mesh geometry={geo.tear} position={[0, 0, 0.1]}>
        <meshBasicMaterial color="#f3e3d3" toneMapped={false} />
      </mesh>
      {holeR > 0.01 && (
        <group scale={[holeR, holeR, 1]}>
          <mesh geometry={geo.hole} position={[0, 0, 0.2]} scale={[1.14, 1.14, 1]}>
            <meshBasicMaterial color={new THREE.Color("#ff3a24").multiplyScalar(1 + regen * 1.6 * (0.6 + 0.4 * Math.sin(f * 0.9)))} toneMapped={false} />
          </mesh>
          <mesh geometry={geo.hole} position={[0, 0, 0.3]}>
            <meshBasicMaterial color="#2a0507" toneMapped={false} />
          </mesh>
        </group>
      )}
      {arm && (
        <mesh position={[0, -4, 0.4]}>
          <planeGeometry args={[66, 30]} />
          <meshBasicMaterial color="#f0dfe3" toneMapped={false} />
        </mesh>
      )}
      {regen > 0 &&
        regen < 1 &&
        [0, 36, 72, 108, 144].map((a, i) => (
          <mesh key={a} rotation={[0, 0, ((a + f * (i % 2 ? 3 : -3)) * Math.PI) / 180]} position={[0, 0, 0.5]}>
            <planeGeometry args={[2 * 34 * holeR + 22, 3.2]} />
            <meshBasicMaterial color="#ffb070" toneMapped={false} />
          </mesh>
        ))}
    </group>
  );
};

// Akaza's cut-off arm: thrown up, spinning, lands and stays
const CutArm: React.FC<{ f: number; from: V3 }> = ({ f, from }) => {
  if (f < SLICE) return null;
  const g = 9.8;
  const vy = 3.2;
  const vx = 1.1;
  const tLand = (vy + Math.sqrt(vy * vy + 2 * g * (from[1] - 0.06))) / g;
  const t = Math.min((f - SLICE) / B, tLand);
  const landed = (f - SLICE) / B >= tLand;
  const spin = landed ? 0.3 : t * 14;
  return (
    <group position={[from[0] + vx * t, Math.max(0.06, from[1] + vy * t - 0.5 * g * t * t), from[2] + 0.2]} rotation={[0, 0, spin]}>
      <mesh>
        <planeGeometry args={[0.5, 0.075]} />
        <meshBasicMaterial color="#141414" />
      </mesh>
      <mesh position={[0, 0, 0.002]}>
        <planeGeometry args={[0.49, 0.058]} />
        <meshBasicMaterial color="#f0d9dc" />
      </mesh>
      {[-0.12, 0, 0.12].map((x) => (
        <mesh key={x} position={[x, 0, 0.004]}>
          <planeGeometry args={[0.012, 0.06]} />
          <meshBasicMaterial color="#2a52c9" />
        </mesh>
      ))}
      <mesh position={[0.27, 0, 0.004]}>
        <circleGeometry args={[0.05, 16]} />
        <meshBasicMaterial color="#f0d9dc" />
      </mesh>
      <mesh position={[-0.25, 0, 0.004]}>
        <circleGeometry args={[0.04, 12]} />
        <meshBasicMaterial color="#c0102a" />
      </mesh>
    </group>
  );
};

export const Seq04: React.FC = () => {
  const f = useBeat();
  const ak = akaza4(f);
  const tj = tanjiro4(f);
  const ax = akX(af(f));
  const tx = tjX4(af(f));
  const tjBelly = wpt(tx, T4.z, T4.h, 1, torsoPoint(tj, WOUND), 0.12);
  const tjBack = wpt(tx, T4.z, T4.h, 1, torsoPoint(tj, [70, 118]), 0.12);
  const akShoulder = wpt(ax, A4.z, A4.h, 1, torsoPoint(ak, [104, 228]), 0.1);
  const akHead = head(ax, A4.z, A4.h, 1, ak, AKAZA);
  const grow = f < SLICE ? 1 : ramp(f, GROW0, GROW1, Easing.inOut(Easing.cubic));
  const shots = [
    { at: 0, cam: [-2.6, 4.2, 7.6] as V3, camTo: [-0.9, 1.9, 5.0] as V3, look: [-0.5, 0.6, -2] as V3, lookTo: [0.3, 1.0, 0] as V3 }, // crane down
    { at: ABOARD - 2, cam: [-0.35, 0.32, 2.7] as V3, camTo: [-0.4, 0.34, 2.5] as V3, look: [A4.x, 1.35, A4.z] as V3, fov: 56 }, // low angle: the landing
    { at: LANDA + 14, cam: [A4.x + 0.55, 0.95, 1.55] as V3, camTo: [A4.x + 0.45, 1.0, 1.3] as V3, look: [A4.x, 1.5, A4.z] as V3 },
    { at: L5, cam: [-0.3, 1.2, 5.8] as V3, camTo: [-0.3, 1.05, 5.3] as V3, look: [-0.3, 0.95, 0] as V3 },
    { at: DASH0 - 6, cam: [0, 0, 0] as V3, look: [0, 0, 0] as V3, fn: () => ({ cam: [akX(Math.min(f, HIT)) + 0.1, 1.05, 2.3] as V3, look: [akX(Math.min(f, HIT)) + 0.9, 1.05, 0] as V3 }) }, // tracking the dash
    { at: HIT + STOP, cam: [1.1, 1.3, 4.8] as V3, camTo: [1.6, 1.3, 4.4] as V3, look: [1.2, 1.0, 0] as V3, lookTo: [1.8, 1.0, 0] as V3, brake: 12 },
    { at: YANK - 4, cam: [T_WALL - 0.35, 1.0, 1.75] as V3, camTo: [T_WALL - 0.3, 0.98, 1.55] as V3, look: [T_WALL - 0.1, 0.78, 0] as V3 }, // he folds against the car
    { at: 188, cam: [-0.25, 1.75, 0.95] as V3, camTo: [-0.15, 1.7, 0.85] as V3, look: [T_WALL, 1.0, 0] as V3 }, // over Akaza's shoulder
    { at: REGEN0 - 2, cam: [T_WALL - 0.2, 1.0, 1.15] as V3, camTo: [T_WALL - 0.12, 0.95, 0.95] as V3, look: [T_WALL - 0.05, 0.9, 0] as V3 },
    { at: 238, cam: [1.0, 1.4, 5.0] as V3, camTo: [1.1, 1.35, 4.6] as V3, look: [1.15, 1.15, 0] as V3 },
    { at: PUNCH2 + 2, cam: [1.3, 1.5, 1.45] as V3, camTo: [1.35, 1.48, 1.3] as V3, look: [1.45, 1.38, 0] as V3 }, // the catch, close
    { at: SLICE - 12, cam: [1.2, 1.35, 3.9] as V3, camTo: [1.15, 1.3, 3.6] as V3, look: [1.25, 1.2, 0] as V3 },
    { at: BACK0, cam: [0.55, 1.5, 5.6] as V3, camTo: [0.45, 1.45, 5.2] as V3, look: [0.5, 1.0, 0] as V3 },
    { at: GROW0 - 2, cam: [-0.45, 1.55, 1.45] as V3, camTo: [-0.5, 1.55, 1.3] as V3, look: [-0.75, 1.5, 0] as V3 },
  ];
  return (
    <AbsoluteFill>
      <Stage bloom={1.2} vignette={0.6} filter={impactFilter(f, [HIT, SLICE], 3)}>
        <ShotCam f={f} end={S4_LEN} shots={shots} shake={shakeAfter([[LANDA, 0.09], [HIT, 0.1], [CRASH, 0.07], [SLICE, 0.07]])} />
        <TrainWreck carHole={f >= CRASH ? 1 : 0} />
        <Body spec={AKAZA} pose={ak} x={ax} z={A4.z} h={A4.h} native={1} blink={2} armGrow={{ R: grow }} />
        <Body spec={TANJIRO_DEMON} pose={tj} x={tx} z={T4.z} h={T4.h} native={-1} blink={5} overlay={<Wound f={f} />} />
        {/* the dash leaves afterimages */}
        {f > DASH0 + 2 && f < HIT + 1 &&
          [2, 4, 6].map((d) => <Body key={d} spec={AKAZA} pose={akaza4(f - d)} x={akX(f - d)} z={A4.z - 0.05} h={A4.h} native={1} alpha={0.2 - d * 0.02} tint="#ffc0e0" blink={-1} />)}
        {/* landing from the sky */}
        <GroundCracks f={f} at={[A4.x, 0, A4.z]} t0={LANDA} r={1.6} n={10} />
        <Shockwave f={f} at={[A4.x, 0.3, A4.z]} t0={LANDA} size={2.4} />
        <Dust f={f} at={[A4.x, 0, A4.z]} t0={LANDA} n={16} spread={2} size={0.7} len={45} color="#7a7468" />
        <Debris f={f} at={[A4.x, 0.1, A4.z]} t0={LANDA} n={16} color="#3c3228" speed={2.6} size={0.07} />
        {/* the charge: a glyph ring at his feet */}
        <Shockwave f={f} at={[A4.x, 0.05, A4.z]} t0={CHARGE} size={1.0} color="#7af0ff" len={26} air={false} />
        <Aura f={f} x={A4.x} z={A4.z} h={A4.h} color="#ff5aa0" amount={iv(f, [CHARGE, CHARGE + 8, DASH0, DASH0 + 4], [0, 0.6, 0.8, 0])} />
        {/* the dash: dust from the launch foot, then puffs where each stride lands */}
        <Dust f={f} at={[A4.x - 0.15, 0, A4.z]} t0={DASH0 + 2} n={14} spread={0.9} size={0.55} len={30} color="#8a8070" />
        {[0.35, 0.7].map((k, i) => (
          <Dust key={k} f={f} at={[A4.x + (IMPACT_AX - A4.x) * k, 0, A4.z]} t0={Math.round(DASH0 + 3 + (HIT - DASH0 - 3) * k)} n={6} spread={0.5} size={0.4} len={22} color="#8a8070" />
        ))}
        {/* the hit */}
        <Debris f={f} at={tjBack} t0={HIT + STOP} n={10} color="#1e6b4a" color2="#141414" dir={[1, 0.25, 0]} speed={2.6} size={0.05} seed={11} />
        <ImpactBurst f={f} at={tjBack} t0={HIT} size={0.5} />
        <Shockwave f={f} at={tjBelly} t0={HIT} size={1.2} ground={false} />
        <Debris f={f} at={[CAR_B.face, 1.0, CAR_B.z]} t0={CRASH} n={18} color="#4a3a2c" color2="#2a2420" dir={[-0.6, 0.5, 0.3]} speed={2.8} size={0.07} />
        <Dust f={f} at={[CAR_B.face - 0.2, 0, CAR_B.z]} t0={CRASH} n={12} spread={1.2} color="#7a7468" />
        <Glow at={tjBelly} size={0.5} color="#ff4a2a" opacity={iv(f, [HIT, HIT + 2, HIT + 12, REGEN0, REGEN1 - 5, REGEN1 + 6], [0, 1, 0.3, 0.3, 0.9, 0])} />
        {/* catch, slice, regrow */}
        <Sparks f={f} at={wpt(ax, A4.z, A4.h, 1, ak.handR, 0.15)} t0={GRAB} n={8} color="#ffffff" />
        <Trail f={f} at={(t) => (t >= SLICE - 6 && t <= SLICE + 6 ? bladeAt(tjX4(t), T4.z, T4.h, 1, tanjiro4(t)) : null)} len={5} c0="#5a7cff" c1="#f0f4ff" opacity={0.7} />
        <ImpactBurst f={f} at={akShoulder} t0={SLICE} size={0.35} color="#ff6080" />
        <CutArm f={f} from={akShoulder} />
        <Glow at={akShoulder} size={0.3 + grow * 0.2} color="#ff3050" opacity={f > SLICE && f < GROW1 + 4 ? 0.7 + 0.3 * Math.sin(f) : 0} />
        <Dust f={f} at={[-0.75, 0, A4.z]} t0={BACK1} n={10} spread={1} color="#7a7468" />
        <Glow at={[akHead[0] + 0.05, akHead[1] + 0.02, akHead[2] + 0.1]} size={0.12} color="#ffe060" opacity={f > GROW1 ? 0.6 : 0} />
      </Stage>
      <SpeedLines f={f} amount={iv(f, [DASH0, DASH0 + 2, HIT, HIT + 4], [0, 0.9, 0.9, 0])} mode="h" color="#ffe8f0" />
      <SpeedLines f={f} amount={iv(f, [HIT, HIT + 1, HIT + 10], [0, 1, 0])} color="#ffffff" />
    </AbsoluteFill>
  );
};

export const _unused = [Ribbon];

// ---------------- sound (beats, sequence-local) ----------------
export const S3_SFX: Cue[] = [
  { at: SMELL - 4, file: "whoosh", volume: 0.25 },
  { at: HUNT - 1, file: "swoosh", volume: 0.35 },
  { at: HUNT + 4, file: "screech", volume: 0.35 },
  ...[0, 1, 2, 3].map((i) => ({ at: HUNT + 10 + i * 7, file: "step", volume: 0.3 })),
  { at: LAUNCH - 2, file: "whoosh", volume: 0.55 },
  { at: TOUCH, file: "step", volume: 0.7 },
  { at: TOUCH, file: "debris", volume: 0.3 },
  { at: CUT3 - 4, file: "draw", volume: 0.5 },
  { at: CUT3, file: "slash", volume: 0.75 },
  { at: CUT3 + 8, file: "steam", volume: 0.4 },
];
export const S4_SFX: Cue[] = [
  { at: ABOARD - 6, file: "whoosh", volume: 0.5 },
  { at: LANDA, file: "boom", volume: 0.75 },
  { at: LANDA, file: "debris", volume: 0.5 },
  { at: CHARGE, file: "charge", volume: 0.5 },
  { at: DASH0, file: "whoosh", volume: 0.6 },
  { at: HIT, file: "hit", volume: 0.9 },
  { at: HIT, file: "boom", volume: 0.7 },
  { at: CRASH, file: "slam", volume: 0.5 },
  { at: CRASH, file: "debris", volume: 0.42 },
  { at: YANK, file: "rip", volume: 0.5 },
  { at: REGEN0, file: "regen", volume: 0.55 },
  { at: PUNCH2, file: "whoosh", volume: 0.5 },
  { at: GRAB, file: "punch", volume: 0.5 },
  { at: SLICE, file: "slash", volume: 0.8 },
  { at: SLICE + 2, file: "rip", volume: 0.4 },
  { at: BACK0, file: "whoosh", volume: 0.4 },
  { at: BACK1, file: "step", volume: 0.5 },
  { at: GROW0, file: "regen", volume: 0.5 },
];
