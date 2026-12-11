import type { Cue } from "./kit2";
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { V3 } from "../../demo/CameraRig";
import { CHAR_HEIGHT as H } from "../../rig/cast";
import { TANJIRO_DEMON } from "../../rig/characters";
import { MUZAN, TAMAYO } from "../../rig/characters2";
import { animate, P2, Pose } from "../../rig/pose";
import { MZ_HUNGRY, MZ_SIGN, MZ_STAND, TJ_DRAW, TJ_GRIP, TJ_IDLE, TJ_STANCE, TM_HEAL, TM_STAND } from "../../rig/poses";
import { buildOf, torsoPoint } from "../../rig/Rig";
import { useBeat } from "../../time";
import { MuzanRoom, SUN_X, TamayoRoom, Veranda } from "../episode/sets";
import {
  Ash,
  Black,
  Body,
  cue,
  FlameAlong,
  Flash,
  gait,
  Glow,
  impactFilter,
  iv,
  orbit,
  ramp,
  rnd,
  shakeAfter,
  shift,
  ShotCam,
  SpeedLines,
  Stage,
  wpt,
} from "./kit2";
import { MZ_FIST, MZ_SHOCK, swingArms, TJ_ALLFOURS, TJ_KNEE, TJ_RUN, TJ_SLASH_HIGH, TJ_WALK, TM_KNEEL } from "./poses2";

const headOf = (x: number, z: number, h: number, sx: number, p: Pose, spec: typeof TANJIRO_DEMON, dz = 0.05): V3 =>
  wpt(x, z, h, sx, ((q) => [q[0], q[1] + 130] as P2)(torsoPoint(p, buildOf(spec).neck)), dz);

// glowing cracks over the torso (torso-local units), `amount` 0..1
const CurseCracks: React.FC<{ amount: number; f: number; color?: string }> = ({ amount, f, color = "#ff2030" }) => {
  if (amount <= 0.01) return null;
  const pulse = 0.7 + 0.3 * Math.sin(f * 0.8);
  return (
    <group>
      {Array.from({ length: 14 }, (_, i) => {
        const x0 = (rnd(i, 1) - 0.5) * 160;
        const y0 = 20 + rnd(i, 2) * 240;
        const a = rnd(i, 3) * Math.PI * 2;
        const len = (30 + rnd(i, 4) * 60) * Math.min(1, amount * 1.6 - i * 0.03);
        if (len <= 0) return null;
        return (
          <group key={i} position={[x0, y0, 0.6]} rotation={[0, 0, a]}>
            <mesh position={[len / 2, 0, 0]}>
              <planeGeometry args={[len, 5]} />
              <meshBasicMaterial color={color} transparent opacity={pulse} toneMapped={false} />
            </mesh>
            <mesh position={[len, len * 0.2, 0]} rotation={[0, 0, 0.7]}>
              <planeGeometry args={[len * 0.5, 4]} />
              <meshBasicMaterial color={color} transparent opacity={pulse} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

// =====================================================================
// SEQUENCE 06 — Muzan's curse (L9, L10)
// =====================================================================
export const S6_LEN = 246;
const L10 = 138;
const CURSE = Math.round(cue(9, "curse", 0));
const CAUSING = Math.round(cue(9, "causing", 0));
const KNEEL = Math.round(cue(9, "body", 0));
const BREAK = Math.round(cue(9, "break", 0));
const TAMA = Math.round(cue(10, "Tamayo", L10));
const KNEEL_T = TAMA + 12;
const FREE = Math.round(cue(10, "free", L10));
const SNAP = Math.round(cue(10, "Muzan", L10));
const RISE = Math.round(cue(10, "control", L10)) - 4;
const T6 = { x: 0.6, z: 0 };
const TM6X = (t: number) => iv(t, [TAMA - 12, TAMA + 6], [-2.4, -0.3], Easing.out(Easing.quad));

const muzan6 = (f: number) =>
  animate(f, MZ_STAND, [
    { f: 0, pose: { lean: -4 } },
    { f: 8, pose: { eyeOpen: 0.4, browAngle: 20 } },
    { f: 22, pose: MZ_SIGN },
    { f: CURSE - 3, pose: { handR: [40, 470] } }, // pulls back
    { f: CURSE, pose: MZ_FIST, ease: Easing.in(Easing.quad) },
  ]);

const tanjiro6 = (f: number): Pose => {
  let p = animate(f, { ...TJ_IDLE, mouth: "flat" }, [
    { f: CAUSING - 6, pose: {} },
    { f: CAUSING, pose: { handR: [-10, 300], elbowR: 1, frontR: 1, lean: -10, eyeOpen: 1.3, eyeSize: 0.7, browAngle: -10, mouth: "grit" }, ease: Easing.out(Easing.cubic) }, // clutches his chest
    { f: KNEEL - 6, pose: { hip: [10, 150], lean: -18 } },
    { f: KNEEL, pose: TJ_KNEE, ease: Easing.in(Easing.quad) },
    { f: BREAK, pose: TJ_ALLFOURS, ease: Easing.out(Easing.cubic) },
    { f: KNEEL_T + 10, pose: {} },
    { f: SNAP + 2, pose: { ...TJ_KNEE, eyeOpen: 1.2, eyeSize: 1, browAngle: 4, mouth: "o" }, ease: Easing.out(Easing.cubic) },
    { f: RISE + 14, pose: { ...TJ_IDLE, headTurn: -0.4, mouth: "flat", browAngle: 12 } },
  ]);
  if (f > CAUSING && f < SNAP) p = { ...p, hip: [p.hip[0] + Math.sin(f * 2.7) * 5 * ramp(f, CAUSING, BREAK), p.hip[1]] };
  return p;
};

const tamayo6 = (f: number) => {
  let p = animate(f, { ...TM_STAND }, [
    { f: TAMA + 6, pose: TM_STAND },
    { f: KNEEL_T, pose: TM_KNEEL, ease: Easing.out(Easing.cubic) },
    { f: FREE, pose: { handL: [200, 250], handR: [250, 290], browAngle: 14 } },
    { f: RISE + 8, pose: { ...TM_HEAL, mouth: "smile" } },
  ]);
  if (f >= TAMA - 12 && f < TAMA + 6) {
    const g = gait(f, TM6X, { period: 10, duty: 0.4, lift: 40, h: H.tamayo, sx: 1, t0: TAMA - 12 });
    p = swingArms({ ...p, lean: 14, footL: g.footL, footR: g.footR, hip: [0, 160 - 6 * g.bob] }, g.phase, 1, 70);
  }
  return p;
};

export const Seq06: React.FC = () => {
  const f = useBeat();
  const mz = muzan6(f);
  const tj = tanjiro6(f);
  const tm = tamayo6(f);
  const inRoom = f < CAUSING - 8;
  const fist = wpt(0, 0, H.muzan, 1, mz.handR, 0.15);
  const cracks = f < FREE ? ramp(f, CAUSING, BREAK + 6) : 1 - ramp(f, FREE, RISE);
  const tjHead = headOf(T6.x, T6.z, H.tanjiro, 1, tj, TANJIRO_DEMON, 0.12);
  const neck = wpt(T6.x, T6.z, H.tanjiro, 1, torsoPoint(tj, [0, 240]), 0.12);
  const tjHand = wpt(T6.x, T6.z, H.tanjiro, 1, tj.handR, 0.15);
  const purple = iv(f, [KNEEL_T, FREE, RISE, RISE + 10], [0, 1, 1, 0]);
  const shots = [
    { at: 0, cam: [0.4, 1.15, 2.7] as V3, camTo: [0.3, 1.25, 2.3] as V3, look: [0, 1.5, 0] as V3 },
    { at: CURSE - 6, cam: [fist[0] + 0.1, fist[1], 0.75] as V3, camTo: [fist[0] + 0.05, fist[1], 0.6] as V3, look: fist, brake: 6 }, // the fist closes
    { at: CAUSING - 8, cam: [tjHand[0] - 0.1, tjHand[1] + 0.05, 0.75] as V3, camTo: [tjHand[0] - 0.05, tjHand[1], 0.6] as V3, look: tjHand }, // match cut: his hand on his chest
    { at: CAUSING + 6, cam: [0.3, 1.3, 2.6] as V3, camTo: [0.4, 1.1, 2.3] as V3, look: [0.6, 1.0, 0] as V3, lookTo: [0.6, 0.7, 0] as V3 },
    { at: BREAK - 2, cam: [-0.3, 0.9, 3.6] as V3, camTo: [-0.2, 0.95, 3.3] as V3, look: [0.3, 0.6, 0] as V3 },
    { at: FREE - 6, cam: [0.15, 0.95, 1.5] as V3, camTo: [0.2, 0.95, 1.3] as V3, look: [0.4, 0.75, 0] as V3 },
    { at: RISE, cam: [0.0, 1.3, 3.4] as V3, camTo: [0.05, 1.3, 3.1] as V3, look: [0.2, 1.1, 0] as V3 },
  ];
  return (
    <AbsoluteFill>
      <Stage bloom={1.3} vignette={0.65} filter={impactFilter(f, [CURSE], 2)}>
        <ShotCam f={f} end={S6_LEN} shots={shots} shake={shakeAfter([[CURSE, 0.04], [KNEEL, 0.04], [SNAP, 0.05]])} />
        {inRoom ? (
          <>
            <MuzanRoom />
            <Body spec={MUZAN} pose={mz} x={0} z={0} h={H.muzan} native={1} blink={-1} />
            <Glow at={fist} size={0.5} color="#ff1030" opacity={iv(f, [CURSE - 1, CURSE, CURSE + 10], [0, 1, 0.5])} />
            {/* the command leaves the fist and races off: the curse travels to wherever Tanjiro is */}
            {f > CURSE && f < CAUSING - 8 && (
              <>
                <Glow at={[fist[0] + ramp(f, CURSE, CAUSING - 8, Easing.in(Easing.quad)) * 0.9, fist[1] + 0.05, fist[2] + ramp(f, CURSE, CAUSING - 8, Easing.in(Easing.quad)) * 1.6]} size={0.22} color="#ff2040" opacity={0.95} />
                <FlameAlong f={f} a={fist} b={[fist[0] + ramp(f, CURSE, CAUSING - 8, Easing.in(Easing.quad)) * 0.9, fist[1] + 0.05, fist[2] + ramp(f, CURSE, CAUSING - 8, Easing.in(Easing.quad)) * 1.6]} color="#ff1030" amount={0.8} size={0.05} n={8} />
              </>
            )}
          </>
        ) : (
          <>
            <TamayoRoom />
            <Body spec={TANJIRO_DEMON} pose={tj} x={T6.x} z={T6.z} h={H.tanjiro} native={-1} blink={-1} overlay={<CurseCracks amount={cracks} f={f} />} />
            {f >= TAMA - 12 && <Body spec={TAMAYO} pose={tm} x={TM6X(f)} z={0.15} h={H.tamayo} native={1} blink={3} />}
            <Glow at={neck} size={0.45} color="#ff1030" opacity={cracks * (0.6 + 0.4 * Math.sin(f))} />
            {/* cracks on the face */}
            {cracks > 0.05 &&
              [0, 1, 2].map((i) => (
                <mesh key={i} position={[tjHead[0] - 0.05 + i * 0.05, tjHead[1] - 0.05 + i * 0.03, tjHead[2] + 0.05]} rotation={[0, 0, 0.8 + i]}>
                  <planeGeometry args={[0.14 * cracks, 0.012]} />
                  <meshBasicMaterial color="#ff2030" toneMapped={false} />
                </mesh>
              ))}
            {/* the body chips away in red shards */}
            <Ash f={f} x={T6.x} z={T6.z} h={1.4} t0={BREAK - 4} color="#b0102a" />
            {/* Tamayo's art: violet light along her hands into him */}
            <Glow at={[T6.x - 0.3, 0.75, 0.2]} size={0.45} color="#b060ff" opacity={purple * 0.7} />
            <FlameAlong f={f} a={[T6.x - 0.3, 0.85, 0.2]} b={[T6.x + 0.1, 1.2, 0.2]} color="#a050ff" amount={purple * 0.8} size={0.12} n={10} />
            {/* Muzan's thread from the neck to nowhere, snapped */}
            {f < SNAP + 10 && f > CAUSING - 8 && (
              <group position={[neck[0], neck[1], neck[2]]} rotation={[0, 0, 1.1]}>
                <mesh position={[1.4 * (f < SNAP ? ramp(f, CAUSING - 8, CAUSING) : 1 - ramp(f, SNAP, SNAP + 8)), 0, 0]} scale={[f < SNAP ? ramp(f, CAUSING - 8, CAUSING) : 1 - ramp(f, SNAP, SNAP + 8), 1 - 0.65 * ramp(f, KNEEL_T, SNAP), 1]}>
                  <planeGeometry args={[2.8, 0.018]} />
                  <meshBasicMaterial color="#ff1030" toneMapped={false} />
                </mesh>
              </group>
            )}
            {/* Tamayo's violet climbs his body as the red cracks retreat: visible progress */}
            <FlameAlong f={f} a={[T6.x - 0.02, 0.55, 0.15]} b={[T6.x - 0.02, 0.55 + ramp(f, KNEEL_T, SNAP) * 0.75, 0.15]} color="#b060ff" amount={purple * 0.7} size={0.09} n={10} seed={6} />
            <Glow at={neck} size={0.8} color="#ff6080" opacity={iv(f, [SNAP, SNAP + 1, SNAP + 8], [0, 1, 0])} />
          </>
        )}
      </Stage>
      <Flash f={f} at={CURSE} color="#ff1030" peak={0.35} len={6} />
      <Flash f={f} at={SNAP} color="#d0a0ff" peak={0.4} len={8} />
    </AbsoluteFill>
  );
};

// =====================================================================
// SEQUENCE 07 — conquering sunlight (L11)
// =====================================================================
export const S7_LEN = 138;
const STEP7 = Math.round(cue(11, "stepped", 0));
const SUNW = Math.round(cue(11, "sunlight", 0));
const BODY7 = Math.round(cue(11, "body", 0));
const X7 = -0.45;
const WALK0 = SUNW - 4;
const WALK1 = WALK0 + 30;
const tjX7 = (t: number) => iv(t, [WALK0, WALK1], [X7, 0.75], Easing.inOut(Easing.sin));

const tanjiro7 = (f: number): Pose => {
  let p = animate(f, { ...TJ_IDLE, mouth: "flat", headTurn: -0.6, gaze: [-1, 0] }, [
    { f: 4, pose: {} },
    { f: STEP7 - 6, pose: { gaze: [-1, -0.3], eyeOpen: 1.1 } },
    { f: STEP7 + 4, pose: { handR: [-330, 330], elbowR: 1, frontR: 1, lean: -6 }, ease: Easing.inOut(Easing.sin) }, // reaches into the light
    { f: WALK0, pose: { eyeOpen: 1.25, browRaise: 0.8, browAngle: -4, mouth: "o" } },
    { f: WALK0 + 6, pose: { ...TJ_WALK } },
    { f: WALK1, pose: { ...TJ_IDLE, headTurn: -0.2 } },
    { f: BODY7 + 6, pose: { headTilt: -12, gaze: [0, 0.6], eyeOpen: 0.8, mouth: "smile", browAngle: -6 } }, // face to the sun
  ]);
  if (f >= WALK0 && f < WALK1) {
    const g = gait(f, tjX7, { period: 15, duty: 0.6, lift: 26, h: H.tanjiro, sx: -1, t0: WALK0 });
    p = swingArms({ ...p, footL: g.footL, footR: g.footR, hip: [0, p.hip[1] - 3 * g.bob] }, g.phase, -1, 50);
  }
  return p;
};

export const Seq07: React.FC = () => {
  const f = useBeat();
  const tj = tanjiro7(f);
  const x = tjX7(f);
  const hand = wpt(x, 0, H.tanjiro, -1, tj.handR, 0.1);
  const lit = hand[0] > SUN_X;
  const shots = [
    { at: 0, cam: [-1.7, 1.4, 3.8] as V3, camTo: [-1.5, 1.35, 3.4] as V3, look: [0, 1.1, 0] as V3 },
    { at: STEP7 - 6, cam: [0.6, 0.95, 1.3] as V3, camTo: [0.55, 0.9, 1.1] as V3, look: [0.3, 0.78, 0] as V3, brake: 10 }, // the hand in the light
    { at: WALK0 + 2, cam: [0.5, 0.3, 1.5] as V3, camTo: [0.75, 0.3, 1.4] as V3, look: [0.2, 0.15, 0] as V3, lookTo: [0.6, 0.15, 0] as V3 }, // feet cross the line
    { at: BODY7 - 4, cam: [0, 0, 0] as V3, look: [0, 0, 0] as V3, fn: orbit([0.75, 1.15, 0], 2.3, 1.2, -0.7, 0.7, S7_LEN - BODY7 + 4) },
  ];
  return (
    <AbsoluteFill>
      <Stage bloom={1.6} vignette={0.6}>
        <ShotCam f={f} end={S7_LEN} shots={shots} />
        <Veranda />
        <Body spec={TANJIRO_DEMON} pose={tj} x={x} z={0} h={H.tanjiro} native={-1} dir={1} blink={5} tint={x > SUN_X ? "#fff6e8" : "#d8d0e8"} />
        <Glow at={hand} size={0.35} color="#ffe0a0" opacity={lit ? 0.6 : 0} />
        <Glow at={[x, 1.2, 0.1]} size={2.4} color="#ffd890" opacity={x > SUN_X ? 0.25 : 0} />
      </Stage>
    </AbsoluteFill>
  );
};

// =====================================================================
// SEQUENCE 08 — the hunter becomes the hunted (L12, L13)
// =====================================================================
export const S8_LEN = 200; // ends on the last word: no long black
export const L13 = 100;
const KEY = Math.round(cue(12, "key", 0));
const EXCEPT = L13;
const TIME = Math.round(cue(13, "time", L13));
const DEMON8 = Math.round(cue(13, "demon", L13));
const HUNTING = Math.round(cue(13, "hunting", L13));
const HIM = Math.round(cue(13, "him", L13));
const CUT8 = HIM + 2; // hard cut to black on "him"
const STEPS8 = L13 + 12;
const POWER8 = Math.round(cue(13, "time", L13)) + 5;
const OTS8 = POWER8 + 16;
const LUNGE8 = Math.round(cue(13, "hunting", L13)) - 10;
const MZ8 = { x: -1.6, z: -0.8 }; // set back in the shade: depth between hunter and prey
const TX8 = (t: number) => {
  if (t < HUNTING - 6) return iv(t, [EXCEPT, DEMON8 + 20], [1.75, 0.9]);
  return iv(t, [HUNTING - 6, CUT8], [0.9, MZ8.x + 0.75], Easing.in(Easing.quad));
};

const muzan8 = (f: number) =>
  animate(f, { ...MZ_STAND, mouth: "flat" }, [
    { f: 4, pose: { gaze: [1, 0], eyeOpen: 1.1 }, ease: Easing.out(Easing.quad) }, // eyes first
    { f: 12, pose: MZ_SHOCK },
    { f: KEY, pose: { ...MZ_HUNGRY, eyeOpen: 1.2 } },
    { f: EXCEPT, pose: MZ_HUNGRY },
    { f: DEMON8 + 12, pose: {} },
    { f: DEMON8 + 20, pose: { mouth: "flat", eyeOpen: 1.3, eyeSize: 0.7, browRaise: 0.6, browAngle: -4 } }, // the grin falls
    { f: HUNTING, pose: { lean: -10, mouth: "o", headLift: 6 } },
  ]);

const tanjiro8 = (f: number): Pose => {
  let p = animate(f, { ...TJ_WALK }, [
    { f: TIME - 6, pose: TJ_GRIP },
    { f: TIME + 2, pose: TJ_DRAW, ease: Easing.in(Easing.quad) },
    { f: TIME + 10, pose: { ...TJ_STANCE, sword: { hands: "R", grip: [-80, 260], angle: -160 } } },
    { f: HUNTING - 8, pose: { ...TJ_RUN, sword: { hands: "R", grip: [40, 280], angle: -170 }, hip: [20, 130] } }, // loads
    { f: HUNTING - 2, pose: { ...TJ_SLASH_HIGH, sword: { hands: "R", grip: [-60, 340], angle: 175 } } },
  ]);
  if (f >= EXCEPT && f < HUNTING - 6) {
    const g = gait(f, TX8, { period: 16, duty: 0.6, lift: 26, h: H.tanjiro, sx: 1, t0: EXCEPT });
    p = { ...p, footL: g.footL, footR: g.footR, hip: [p.hip[0], p.hip[1] - 3 * g.bob] };
    if (f < TIME - 6) p = swingArms(p, g.phase, -1, 50);
  }
  if (f >= HUNTING - 6) p = shift(p, 0, Math.sin(clamp((f - HUNTING + 6) / 14) * Math.PI) * 40);
  return p;
};
const clamp = (x: number) => Math.min(1, Math.max(0, x));

export const Seq08: React.FC = () => {
  const f = useBeat();
  const mz = muzan8(f);
  const tj = tanjiro8(f);
  const tx = TX8(f);
  const room = f < EXCEPT;
  const mzHead = headOf(room ? 0 : MZ8.x, room ? 0 : MZ8.z, H.muzan, 1, mz, MUZAN, 0.16);
  const eye: V3 = [mzHead[0] + 0.07, mzHead[1] - 0.02, mzHead[2]];
  const a = (tj.sword.angle * Math.PI) / 180;
  const g = tj.sword.grip;
  const b0 = wpt(tx, 0, H.tanjiro, 1, [g[0] + Math.cos(a) * 60, g[1] + Math.sin(a) * 60], 0.12);
  const b1 = wpt(tx, 0, H.tanjiro, 1, [g[0] + Math.cos(a) * 250, g[1] + Math.sin(a) * 250], 0.12);
  // camera on the line Muzan -> Tanjiro, behind Tanjiro: over his shoulder, both faces still readable
  const behind = (d: number, y: number, side: number) => {
    const ux = tx - MZ8.x;
    const uz = 0 - MZ8.z;
    const n = Math.hypot(ux, uz);
    // back along the line, then sideways (toward +z) so Muzan shows past his shoulder
    return { cam: [tx + (ux / n) * d - (uz / n) * side, y, (uz / n) * d + (ux / n) * side] as V3, look: [MZ8.x, 1.25, MZ8.z] as V3 };
  };
  // SHOT 01 discovery (short CU) -> 02 establishing confrontation (wide, depth: Muzan far in the shade, Tanjiro
  // in the light) -> 03 low-angle tracking of his steps as he draws -> 04 power reveal on the blade ->
  // 05 over Tanjiro's shoulder onto Muzan -> 06 the lunge, camera accelerating with him -> hard cut to black
  const shots = [
    { at: 0, cam: [0.5, 1.35, 2.6] as V3, camTo: [0.4, 1.4, 2.3] as V3, look: [0, 1.45, 0] as V3 },
    { at: 26, cam: [eye[0] + 0.02, eye[1], eye[2] + 0.28] as V3, camTo: [eye[0] + 0.01, eye[1], eye[2] + 0.2] as V3, look: eye }, // the reflection in his eye
    { at: 52, cam: [0.3, 1.5, 1.4] as V3, camTo: [0.12, 1.55, 0.95] as V3, look: [0.05, 1.5, 0] as V3 },
    { at: EXCEPT, cam: [0.12, 1.35, 4.6] as V3, camTo: [0.12, 1.3, 4.3] as V3, look: [0.12, 1.05, -0.4] as V3, fov: 64 }, // 02 wide: Muzan in the shade, Tanjiro in the light, the floor between
    { at: STEPS8, cam: [0, 0, 0] as V3, look: [0, 0, 0] as V3, fn: () => ({ cam: [TX8(f) + 0.7, 0.2, 1.9] as V3, look: [TX8(f) - 0.2, 0.6, 0] as V3 }) }, // 03 low tracking: steps + the draw
    { at: POWER8, cam: [0, 0, 0] as V3, look: [0, 0, 0] as V3, fn: () => ({ cam: [(b0[0] + b1[0]) / 2 + 0.1, (b0[1] + b1[1]) / 2 + 0.15, 0.95] as V3, look: [(b0[0] + b1[0]) / 2, (b0[1] + b1[1]) / 2 + 0.1, 0.1] as V3 }) }, // 04 power reveal on the blade
    { at: OTS8, cam: [0, 0, 0] as V3, look: [0, 0, 0] as V3, fn: () => behind(0.9, 1.72, 0.32) }, // 05 over Tanjiro's shoulder
    { at: LUNGE8, cam: [0, 0, 0] as V3, look: [0, 0, 0] as V3, fn: () => behind(1.3, 1.85, 0.45) }, // 06 the camera rides the lunge
  ];
  return (
    <AbsoluteFill>
      <Stage bloom={1.5} vignette={0.65}>
        <ShotCam f={f} end={S8_LEN} shots={shots} shake={shakeAfter([[HUNTING, 0.04]])} />
        {room ? (
          <>
            <MuzanRoom />
            <Body spec={MUZAN} pose={mz} x={0} z={0} h={H.muzan} native={1} blink={-1} />
            {/* Tanjiro in the sun, reflected in the eye */}
            {f >= 26 && f < 52 && (
              <group position={[eye[0], eye[1] - 0.012, eye[2] + 0.004]}>
                <Body spec={TANJIRO_DEMON} pose={TJ_IDLE} x={0} z={0} h={0.03} native={-1} alpha={0.85} tint="#ffe8c0" blink={-1} />
              </group>
            )}
            <Glow at={eye} size={0.05} color="#ffd890" opacity={f >= 26 && f < 52 ? 0.7 : 0} />
          </>
        ) : (
          <>
            <Veranda />
            <Body spec={MUZAN} pose={mz} x={MZ8.x} z={MZ8.z} h={H.muzan} native={1} blink={-1} />
            <Body spec={TANJIRO_DEMON} pose={tj} x={tx} z={0} h={H.tanjiro} native={-1} blink={5} tint={tx > SUN_X ? "#fff6e8" : "#e8d8d0"} />
            {tj.sword.hands !== "none" && <FlameAlong f={f} a={b0} b={b1} color="#ff9a20" core="#fff6c0" amount={ramp(f, TIME + 4, TIME + 12)} size={0.16} />}
            {tj.sword.hands !== "none" && <FlameAlong f={f} a={b0} b={b1} color="#e8102e" amount={ramp(f, TIME + 2, TIME + 8) * 0.7} size={0.1} seed={4} />}
            <pointLight position={[(b0[0] + b1[0]) / 2, (b0[1] + b1[1]) / 2, 0.4]} color="#ff9a40" intensity={ramp(f, TIME + 4, TIME + 12) * 7} distance={5} decay={2} />
            <Glow at={[(b0[0] + b1[0]) / 2, 0.02, 0.1]} size={1.2} color="#ff9a40" opacity={ramp(f, TIME + 4, TIME + 12) * 0.35} />
            {f > HUNTING - 6 && [2, 4].map((d) => <Body key={d} spec={TANJIRO_DEMON} pose={tanjiro8(f - d)} x={TX8(f - d)} z={-0.05} h={H.tanjiro} native={-1} alpha={0.2} tint="#ffc080" blink={-1} />)}
          </>
        )}
      </Stage>
      <SpeedLines f={f} amount={iv(f, [HUNTING - 6, HUNTING - 4, CUT8], [0, 1, 1])} color="#ffe8c0" />
      <Flash f={f} at={HIM} color="#ffffff" peak={0.6} len={3} />
      <Black on={f >= CUT8 ? 1 : 0} />
    </AbsoluteFill>
  );
};

export const _u = [impactFilter];

// ---------------- sound (beats, sequence-local) ----------------
export const S6_SFX: Cue[] = [
  { at: CURSE - 6, file: "swoosh", volume: 0.35 },
  { at: CURSE, file: "curse", volume: 0.55 },
  { at: CURSE + 2, file: "whoosh", volume: 0.5 }, // the curse flies off
  { at: CAUSING - 8, file: "heartbeat", volume: 0.65 },
  { at: CAUSING, file: "crack", volume: 0.55 },
  { at: KNEEL, file: "step", volume: 0.6 },
  { at: BREAK, file: "curse", volume: 0.6 },
  { at: BREAK + 2, file: "crack", volume: 0.5 },
  ...[0, 1, 2, 3].map((i) => ({ at: TAMA - 12 + i * 5, file: "step", volume: 0.35 })),
  { at: FREE - 6, file: "charge", volume: 0.4 },
  { at: SNAP, file: "snap", volume: 0.75 },
  { at: SNAP, file: "ring", volume: 0.4 },
  { at: RISE, file: "swell", volume: 0.4 },
];
export const S7_SFX: Cue[] = [
  { at: STEP7 - 6, file: "swell", volume: 0.4 },
  { at: STEP7, file: "steam", volume: 0.3 },
  ...[0, 1, 2, 3].map((i) => ({ at: WALK0 + 4 + i * 8, file: "step", volume: 0.4 })),
  { at: SUNW, file: "birds", volume: 0.35 },
  { at: BODY7 - 4, file: "swoosh", volume: 0.35 },
];
export const S8_SFX: Cue[] = [
  { at: 0, file: "heartbeat", volume: 0.45 },
  { at: KEY, file: "ring", volume: 0.35 },
  { at: EXCEPT, file: "swoosh", volume: 0.4 },
  ...[0, 1, 2, 3].map((i) => ({ at: EXCEPT + 4 + i * 12, file: "step", volume: 0.45 })),
  { at: TIME + 2, file: "draw", volume: 0.6 },
  { at: TIME + 6, file: "flame", volume: 0.75 },
  { at: HUNTING - 8, file: "charge", volume: 0.55 },
  { at: LUNGE8, file: "whoosh", volume: 0.7 },
  { at: HIM, file: "slash", volume: 0.7 },
  { at: HIM, file: "boom", volume: 0.62 },
];
