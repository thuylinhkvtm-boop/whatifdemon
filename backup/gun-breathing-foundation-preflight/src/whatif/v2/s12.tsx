import type { Cue } from "./kit2";
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { V3 } from "../../demo/CameraRig";
import { FOREST, SnowMountain } from "../../demo/sets/SnowMountain";
import { CHAR_HEIGHT as H } from "../../rig/cast";
import { NEZUKO_SLAYER, TANJIRO_DEMON } from "../../rig/characters";
import { GIYU, MUZAN, NEZUKO_KIMONO, TANJIRO_HUMAN } from "../../rig/characters2";
import { animate, P2, Pose, step } from "../../rig/pose";
import { GY_DRAWN, MZ_REACH, MZ_STAND, NZ_FOLLOW, NZ_IDLE, NZ_READY, NZ_SLASH, TJ_TURN, TJH_IDLE } from "../../rig/poses";
import { buildOf, torsoPoint } from "../../rig/Rig";
import { useBeat } from "../../time";
import {
  Aura,
  Body,
  cue,
  Debris,
  Dust,
  Flash,
  Glow,
  GroundCracks,
  impactFilter,
  iv,
  ramp,
  Ribbon,
  shakeAfter,
  Shockwave,
  ShotCam,
  SpeedLines,
  Stage,
  Trail,
  wpt,
} from "./kit2";
import { GY_SWING, NZ_DUCK, NZ_RUN, swingArms, TJ_CROUCH, TJ_PUNCH, TJ_RUN, TJ_WIND, TJH_SCARED } from "./poses2";
import { gait, shift } from "./kit2";

const head = (x: number, z: number, h: number, sx: number, p: Pose, spec = TANJIRO_DEMON, dz = 0.05): V3 =>
  wpt(x, z, h, sx, ((q) => [q[0], q[1] + 130] as P2)(torsoPoint(p, buildOf(spec).neck)), dz);

// =====================================================================
// SEQUENCE 01 — the transformation (L1)
// =====================================================================
export const S1_LEN = 123;
const TURNED = cue(1, "turned", 0);
const DEMON = cue(1, "demon", 0);
const NEZ = cue(1, "Nezuko", 0);
const STAB = 9; // tendrils reach his neck
const T1 = { x: 0.55, z: 2.4 };
const M1 = { x: -0.75, z: 2.25 };
const N1 = { x: 0.2, z: 0.95 };

const tj1 = (f: number): Pose => {
  const p = animate(f, TJH_SCARED, [
    { f: 0, pose: {} },
    { f: STAB, pose: {} },
    { f: STAB + 4, pose: TJ_TURN, ease: Easing.out(Easing.cubic) }, // the jolt
    { f: TURNED + 10, pose: { headTilt: 16, eyeSize: 0.6 } },
    { f: DEMON - 6, pose: { headTilt: 4, headTurn: -0.1, gaze: [0, 0], eyeOpen: 1.3, eyeSize: 0.5 } }, // face to camera for the eyes
    { f: DEMON, pose: { eyeOpen: 1.1, eyeSize: 1.05, browAngle: 26 } },
    { f: DEMON + 6, pose: { ...TJ_CROUCH, headTurn: -0.2, gaze: [0, 0], mouth: "shout", headTilt: 6 }, ease: Easing.out(Easing.back(1.6)) },
    { f: NEZ, pose: { mouth: "grit", headTurn: -0.5, gaze: [-1, 0] } },
  ]);
  const shiver = f > STAB && f < DEMON ? Math.sin(f * 3.1) * 6 : 0;
  return { ...p, hip: [p.hip[0] + shiver, p.hip[1]], footR: step(f, 0, 6, TJH_IDLE.footR, TJH_SCARED.footR, 20) };
};

const mz1 = (f: number): Pose =>
  animate(f, MZ_STAND, [
    { f: 0, pose: { lean: -6, handR: [60, 300] } }, // draws back before the reach
    { f: 6, pose: MZ_REACH, ease: Easing.out(Easing.cubic) },
    { f: TURNED + 20, pose: {} },
    { f: DEMON, pose: { mouth: "grin", eyeOpen: 1, browAngle: 18 } },
  ]);

export const Seq01: React.FC = () => {
  const f = useBeat();
  const human = f < DEMON;
  const tj = tj1(f);
  const mz = mz1(f);
  const tjHead = head(T1.x, T1.z, H.tanjiro, 1, tj);
  const fingers = wpt(M1.x, M1.z, H.muzan, 1, mz.handR, 0.06);
  const neck = wpt(T1.x, T1.z, H.tanjiro, 1, torsoPoint(tj, [0, 250]), 0.08);
  const grow = ramp(f, 4, STAB, Easing.out(Easing.quad)) * (1 - ramp(f, TURNED + 24, TURNED + 34));
  const veins = ramp(f, STAB, DEMON);
  const shots = [
    { at: 0, cam: [0.75, 0.35, 5.0] as V3, camTo: [0.6, 0.38, 4.7] as V3, look: [-0.2, 1.5, 2.3] as V3 }, // low angle under the reach
    { at: STAB + 3, cam: [-0.05, 1.3, 4.3] as V3, camTo: [0.2, 1.35, 3.7] as V3, look: [0.1, 1.25, 2.3] as V3 },
    { at: TURNED + 12, cam: [0.6, 1.42, 3.9] as V3, camTo: [tjHead[0] - 0.02, tjHead[1] + 0.02, T1.z + 0.78] as V3, look: tjHead, brake: 10 }, // dolly-in to the eyes
    { at: DEMON, cam: [tjHead[0] - 0.1, 0.7, T1.z + 0.95] as V3, camTo: [tjHead[0] - 0.08, 0.75, T1.z + 1.15] as V3, look: [tjHead[0], tjHead[1] - 0.15, T1.z] as V3 }, // low angle, he roars
    { at: NEZ - 3, cam: [0.05, 1.3, 2.2] as V3, camTo: [0.1, 1.28, 2.0] as V3, look: [N1.x, 1.22, N1.z] as V3 },
  ];
  return (
    <AbsoluteFill>
      <Stage bloom={1.3} vignette={0.65} filter={impactFilter(f, [DEMON], 2)}>
        <ShotCam f={f} end={S1_LEN} shots={shots} shake={shakeAfter([[STAB + 1, 0.03], [DEMON, 0.08]])} />
        <SnowMountain snowAt={[0, 0, 3]} />
        <Body spec={MUZAN} pose={mz} x={M1.x} z={M1.z} h={H.muzan} native={1} blink={3} />
        <Body spec={human ? TANJIRO_HUMAN : TANJIRO_DEMON} pose={tj} x={T1.x} z={T1.z} h={H.tanjiro} native={-1} blink={-1} />
        {f >= NEZ - 3 && <Body spec={NEZUKO_KIMONO} pose={animate(f, { ...NZ_IDLE, mouth: "o" }, [{ f: NEZ, pose: { eyeOpen: 1.3, eyeSize: 0.8, browRaise: 1, handL: [-40, 330], frontL: 1 } }])} x={N1.x} z={N1.z} h={H.nezuko} native={1} blink={-1} />}
        {/* Muzan's blood: crimson tendrils into the neck */}
        {[0, 1, 2].map((i) => (
          <Ribbon
            key={i}
            pts={[fingers, [(fingers[0] + neck[0]) / 2, fingers[1] + 0.12 + i * 0.05, fingers[2] + 0.05 * (i - 1)], neck]}
            grow={grow}
            color={i === 1 ? "#ff3048" : "#b0102a"}
            r={0.012 - i * 0.002}
          />
        ))}
        <Glow at={neck} size={0.35 + veins * 0.4} color="#ff2040" opacity={grow > 0 ? 0.8 * (0.6 + 0.4 * Math.sin(f)) : 0} />
        <Glow at={[tjHead[0] - 0.05, tjHead[1] + 0.03, tjHead[2] + 0.1]} size={0.25} color="#ff2a3a" opacity={f >= DEMON ? iv(f, [DEMON, DEMON + 3, DEMON + 20], [1, 0.8, 0.3]) : 0} />
        <Aura f={f} x={T1.x} z={T1.z} h={H.tanjiro} color="#c0102a" amount={iv(f, [DEMON - 2, DEMON + 2, S1_LEN], [0, 1, 0.5])} />
        <Shockwave f={f} at={[T1.x, 0.6, T1.z]} t0={DEMON} size={2.2} color="#ff6070" />
        <Dust f={f} at={[T1.x, 0, T1.z]} t0={DEMON} color="#e8eeff" n={14} spread={1.6} />
      </Stage>
      <Flash f={f} at={DEMON} color="#ff2030" peak={0.45} len={6} />
      <SpeedLines f={f} amount={iv(f, [TURNED + 12, TURNED + 16, DEMON, DEMON + 10], [0, 0.6, 0.8, 0])} color="#ffd0d0" />
    </AbsoluteFill>
  );
};

// =====================================================================
// SEQUENCE 02 — reversed destiny (L2)
// =====================================================================
export const S2_LEN = 150; // the last pine trunk wipes us into the town
const SLAYER = cue(2, "Slayer", 0);
const TANJ2 = cue(2, "Tanjiro", 0);
const CORPS = cue(2, "Corps", 0);
const [FX, FZ] = FOREST;
const G2 = { x: FX - 1.25, z: FZ - 0.1 };
const N2 = { x: FX + 0.2, z: FZ + 0.1 };
const POST = { x: FX + 0.95, z: FZ - 0.05 };
const SWING = 14; // Giyu's practice swing passes over her
const SPIN0 = 30;
const CUT = SLAYER; // the post is cut on "Slayer"
const ROCK = { x: FX + 0.6, z: FZ - 0.6 };
const T2X = ROCK.x - 1.25;
const SMASH = TANJ2 + 6;

const nz2 = (f: number): { pose: Pose; squash: number; dir: 1 | -1 } => {
  const p = animate(f, { ...NZ_READY }, [
    { f: 0, pose: {} },
    { f: SWING - 6, pose: { eyeOpen: 1.2, gaze: [-1, 0] } },
    { f: SWING - 2, pose: NZ_DUCK, ease: Easing.out(Easing.cubic) },
    { f: SWING + 8, pose: {} },
    { f: SPIN0 - 5, pose: { hip: [-14, 118], lean: 14, headLift: -6 }, ease: Easing.out(Easing.quad) }, // loads the spin: weight down
    { f: SPIN0 + 3, pose: { ...NZ_READY, hip: [0, 160] }, ease: Easing.out(Easing.cubic) }, // springs up into the turn
    { f: SPIN0 + 10, pose: NZ_READY },
    { f: CUT - 8, pose: { hip: [-34, 134], lean: -12, sword: { grip: [40, 390], angle: 125 } }, ease: Easing.inOut(Easing.quad) }, // winds the cut
    { f: CUT - 3, pose: { sword: { grip: [-20, 360], angle: 150 } } },
    { f: CUT, pose: NZ_SLASH, ease: Easing.in(Easing.quad) },
    { f: CUT + 8, pose: NZ_FOLLOW, ease: Easing.out(Easing.cubic) },
    { f: CUT + 22, pose: NZ_READY },
  ]);
  // spin: a full turn squashes through 0 twice; ends facing the post (+x)
  const s = ramp(f, SPIN0, SPIN0 + 10, Easing.inOut(Easing.quad));
  const squash = Math.abs(Math.cos(s * Math.PI));
  const dir: 1 | -1 = s < 0.5 ? -1 : 1;
  return { pose: p, squash: Math.max(0.12, squash), dir };
};

const gy2 = (f: number): Pose =>
  animate(f, GY_DRAWN, [
    { f: 0, pose: { hip: [-30, 150], lean: -8, sword: { grip: [10, 320], angle: 160 } } }, // wind-up
    { f: SWING - 4, pose: {} },
    { f: SWING + 2, pose: GY_SWING, ease: Easing.in(Easing.quad) },
    { f: SWING + 14, pose: GY_DRAWN },
    { f: CUT + 4, pose: { mouth: "flat", eyeOpen: 0.9, browAngle: 4 } },
  ]);

const tj2 = (f: number): Pose => {
  const p = animate(f, TJ_CROUCH, [
    { f: TANJ2 - 4, pose: TJ_WIND },
    { f: SMASH, pose: TJ_PUNCH, ease: Easing.in(Easing.cubic) },
    { f: SMASH + 10, pose: { lean: -14, hip: [-40, 150] } },
    { f: SMASH + 28, pose: { ...TJ_CROUCH, mouth: "grit", headTurn: -0.2, gaze: [0, 0] } },
  ]);
  p.footL = step(f, TANJ2 - 2, SMASH, TJ_WIND.footL, TJ_PUNCH.footL, 26);
  return p;
};

// running together: both move +x
const RUN0 = CORPS - 4;
const runX = (f: number, x0: number) => x0 + Math.max(0, f - RUN0) * 0.11;

export const Seq02: React.FC = () => {
  const f = useBeat();
  const nz = nz2(f);
  const gy = gy2(f);
  const tj = tj2(f);
  const cutT = ramp(f, CUT, CUT + 14, Easing.in(Easing.quad));
  const nzBlade = (t: number): [V3, V3] | null => {
    const q = nz2(t);
    const sx = q.dir * q.squash;
    const g = q.pose.sword.grip;
    const a = (q.pose.sword.angle * Math.PI) / 180;
    return [wpt(N2.x, N2.z, H.nezuko, sx, [g[0] + Math.cos(a) * 150, g[1] + Math.sin(a) * 150], 0.1), wpt(N2.x, N2.z, H.nezuko, sx, [g[0] + Math.cos(a) * 232, g[1] + Math.sin(a) * 232], 0.1)];
  };
  const fist = wpt(T2X, ROCK.z, H.tanjiro, -1, tj.handL, 0.1);
  // run: Nezuko in front lane, Tanjiro behind
  const nzX = (t: number) => runX(t, FX - 2.2);
  const tjX = (t: number) => runX(t, FX - 1.7);
  const nzG = gait(f, nzX, { period: 12, duty: 0.4, lift: 50, h: H.nezuko, sx: 1, t0: RUN0 });
  const tjG = gait(f, tjX, { period: 11, duty: 0.38, lift: 56, h: H.tanjiro, sx: -1, t0: RUN0 });
  const nzRun = swingArms({ ...NZ_RUN, hip: [0, NZ_RUN.hip[1] - 8 * nzG.bob], footL: nzG.footL, footR: nzG.footR }, nzG.phase, 1);
  const tjRun = swingArms({ ...TJ_RUN, hip: [0, TJ_RUN.hip[1] - 9 * tjG.bob], footL: tjG.footL, footR: tjG.footR }, tjG.phase, -1);
  const running = f >= RUN0;
  const runMid = (nzX(f) + tjX(f)) / 2;
  const shots = [
    { at: 0, cam: [FX - 0.4, 1.5, FZ + 5.4] as V3, camTo: [FX - 0.45, 1.4, FZ + 4.9] as V3, look: [FX - 0.45, 1.05, FZ] as V3 },
    { at: SPIN0 - 2, cam: [FX + 0.85, 1.25, FZ + 2.6] as V3, camTo: [FX + 0.7, 1.2, FZ + 2.3] as V3, look: [FX + 0.5, 1.0, FZ] as V3 },
    { at: CUT + 6, cam: [POST.x + 0.2, 1.0, FZ + 1.5] as V3, camTo: [POST.x + 0.6, 1.05, FZ + 1.4] as V3, look: [POST.x, 0.9, FZ] as V3, lookTo: [POST.x + 1.5, 0.9, FZ - 0.4] as V3, brake: 12 }, // whip toward the match cut
    { at: TANJ2 - 3, cam: [ROCK.x - 0.6, 1.05, ROCK.z + 2.4] as V3, camTo: [ROCK.x - 0.5, 1.0, ROCK.z + 2.1] as V3, look: [ROCK.x - 0.4, 0.9, ROCK.z] as V3 },
    { at: SMASH + 14, cam: [T2X + 0.2, 0.45, ROCK.z + 1.7] as V3, camTo: [T2X + 0.15, 0.5, ROCK.z + 1.45] as V3, look: [T2X, 1.45, ROCK.z] as V3 }, // low angle through the dust
    {
      at: RUN0,
      cam: [0, 0, 0] as V3,
      look: [0, 0, 0] as V3,
      fn: (l: number) => ({ cam: [runMid + 1.9 - l * 0.01, 1.05, FZ + 3.0] as V3, look: [runMid + 0.4, 1.0, FZ] as V3 }), // tracking ahead of them
    },
  ];
  const postTop: V3 = [POST.x + cutT * 0.35, 0.75 + 0.45 - cutT * cutT * 0.9, POST.z];
  return (
    <AbsoluteFill>
      <Stage bloom={1.1} vignette={0.55} filter={impactFilter(f, [SMASH], 2)}>
        <ShotCam f={f} end={S2_LEN} shots={shots} shake={shakeAfter([[SMASH, 0.07]])} />
        <SnowMountain snowAt={[running ? runMid : FX, 0, FZ + 2]} />
        {f < TANJ2 - 3 && (
          <>
            <Body spec={GIYU} pose={gy} x={G2.x} z={G2.z} h={H.giyu} native={1} blink={4} />
            <Body spec={NEZUKO_SLAYER} pose={nz.pose} x={N2.x} z={N2.z} h={H.nezuko} native={1} dir={nz.dir} squash={nz.squash} blink={2} />
            {/* training post, cut in two on "Slayer" */}
            <mesh position={[POST.x, 0.375, POST.z]} castShadow>
              <cylinderGeometry args={[0.085, 0.09, 0.75, 12]} />
              <meshStandardMaterial color="#c8a070" roughness={0.9} />
            </mesh>
            <mesh position={postTop} rotation={[0, 0, -cutT * 1.3]} castShadow>
              <cylinderGeometry args={[0.085, 0.085, 0.9, 12]} />
              <meshStandardMaterial color="#c8a070" roughness={0.9} />
            </mesh>
            <Trail f={f} at={(t) => (t >= CUT - 3 && t <= CUT + 10 ? nzBlade(t) : null)} len={5} c0="#ff4a8a" c1="#ffd0e0" opacity={0.55} />
            <Dust f={f} at={[N2.x, 0, N2.z]} t0={SWING} n={8} color="#eef2ff" spread={0.6} />
          </>
        )}
        {f >= TANJ2 - 3 && f < RUN0 && (
          <>
            <Body spec={TANJIRO_DEMON} pose={tj} x={T2X} z={ROCK.z} h={H.tanjiro} native={-1} dir={1} blink={5} />
            {f < SMASH && (
              <mesh position={[ROCK.x, 0.55, ROCK.z]} castShadow>
                <dodecahedronGeometry args={[0.62, 0]} />
                <meshStandardMaterial color="#6a6a74" roughness={1} flatShading />
              </mesh>
            )}
            {f >= SMASH &&
              [-1, 1].map((s) => (
                <mesh key={s} position={[ROCK.x + s * ramp(f, SMASH, SMASH + 8) * 0.5, 0.28, ROCK.z + s * 0.1]} rotation={[0, 0, s * ramp(f, SMASH, SMASH + 8) * 0.6]} castShadow>
                  <dodecahedronGeometry args={[0.34, 0]} />
                  <meshStandardMaterial color="#6a6a74" roughness={1} flatShading />
                </mesh>
              ))}
            <Debris f={f} at={[fist[0] + 0.3, fist[1], ROCK.z]} t0={SMASH} n={18} color="#7a7a84" color2="#4a4a54" dir={[0.8, 0.6, 0]} speed={3.4} size={0.1} />
            <Dust f={f} at={[ROCK.x, 0, ROCK.z]} t0={SMASH} n={16} color="#d8dcef" spread={1.8} len={50} size={0.6} />
            <Shockwave f={f} at={[fist[0] + 0.2, fist[1], ROCK.z + 0.05]} t0={SMASH} size={1.2} />
            <GroundCracks f={f} at={[ROCK.x, 0, ROCK.z]} t0={SMASH} r={1.3} />
            <Glow at={head(T2X, ROCK.z, H.tanjiro, 1, tj, TANJIRO_DEMON, 0.12)} size={0.22} color="#ff3040" opacity={f > SMASH + 14 ? 0.7 : 0} />
          </>
        )}
        {running && (
          <>
            <Body spec={TANJIRO_DEMON} pose={tjRun} x={tjX(f)} z={FZ - 0.4} h={H.tanjiro} native={-1} dir={1} blink={5} />
            <Body spec={NEZUKO_SLAYER} pose={nzRun} x={nzX(f)} z={FZ + 0.35} h={H.nezuko} native={1} blink={2} />
          </>
        )}
      </Stage>
      <SpeedLines f={f} amount={running ? 0.5 : iv(f, [CUT + 6, CUT + 12, TANJ2 - 3], [0, 0.6, 0])} mode="h" />
    </AbsoluteFill>
  );
};

export const _shift = shift;

// ---------------- sound (beats, sequence-local) ----------------
export const S1_SFX: Cue[] = [
  { at: 0, file: "heartbeat", volume: 0.5 },
  { at: STAB - 4, file: "rip", volume: 0.45 },
  { at: STAB, file: "hit", volume: 0.5 },
  { at: TURNED, file: "curse", volume: 0.45 },
  { at: DEMON - 2, file: "swoosh", volume: 0.4 },
  { at: DEMON, file: "boom", volume: 0.8 },
  { at: NEZ - 3, file: "swoosh", volume: 0.3 },
];
export const S2_SFX: Cue[] = [
  { at: SWING - 4, file: "slash", volume: 0.5 },
  { at: SPIN0, file: "whoosh", volume: 0.4 },
  { at: CUT, file: "slash", volume: 0.6 },
  { at: CUT + 3, file: "crack", volume: 0.5 },
  { at: TANJ2 - 3, file: "swoosh", volume: 0.4 },
  { at: SMASH, file: "boom", volume: 0.6 },
  { at: SMASH, file: "debris", volume: 0.6 },
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ at: SMASH + 16 + i * 8, file: "step", volume: 0.35 })),
];
