import { ThreeCanvas } from "@remotion/three";
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { CameraRig, V3 } from "../../demo/CameraRig";
import { Post } from "../../demo/Post";
import { TrainInterior } from "../../demo/sets/TrainInterior";
import { SceneTint } from "../../demo/Sprite";
import { glow } from "../../demo/textures";
import { CHAR_HEIGHT } from "../../rig/cast";
import { AKAZA, TANJIRO_DEMON } from "../../rig/characters";
import { animate, Key, P2, Pose, step } from "../../rig/pose";
import {
  AK_GRIN,
  AK_PUNCH,
  AK_STANCE,
  AK_SURPRISED,
  AK_WINDUP,
  TJ_DRAW,
  TJ_GRIP,
  TJ_HIT,
  TJ_IDLE,
  TJ_LOOKDOWN,
  TJ_STANCE,
} from "../../rig/poses";
import { Rig, torsoPoint } from "../../rig/Rig";
import timingVi from "../timing.json";
import { VoiceLine, WordCaptions } from "../WordCaptions";

// PREVIEW (9:16, ~11.5 s): Mugen Train — Akaza's fist goes through demon
// Tanjiro's belly → the wound closes → Tanjiro draws and takes a sword stance,
// and Akaza's surprise turns into a grin.
// Temporary VO: lines 5–6 (VieNeu "Hải Đăng", free/local). Line 5 is split
// between "Tanjiro," and "vết thương" so the hit can be held on screen.
// Every motion is a pure function of the frame.

export const AKAZA_HIT_FRAMES = 345;
const FPS = 30;

// ---- beats (frames) ----
const L05A = 18; // "Tại chuyến tàu Vô Tận, khi Akaza đâm xuyên bụng Tanjiro,"
const L05_SPLIT = 3.5; // s inside L05.wav
const L05B = 126; // "vết thương lập tức tái tạo."
const L06 = 172; // "Akaza nhận ra … kiếm thuật."
const WINDUP = 54;
const LUNGE = 66;
const HIT = 78; // on "đâm"
const STOP = 3; // hit-stop frames
const RETRACT = 98;
const REGEN0 = 130;
const REGEN1 = 156;
const DRAW = 230;
const GUARD = 250;
const GRIN = 262;

const SHOTS = {
  wide: [0, 72],
  contact: [72, 112],
  wound: [112, 172],
  akaza: [172, 206],
  draw: [206, 250],
  two: [250, AKAZA_HIT_FRAMES],
} as const;

// ---- staging (world) ----
const T = { x: 0.8, z: -0.12, h: CHAR_HEIGHT.tanjiro };
const A = { x: -0.7, z: -0.32, h: CHAR_HEIGHT.akaza };
// Akaza closes the gap with a leap (both feet off the floor while his base
// moves, so nothing slides), and leaps back after pulling the fist out.
const LEAP = 0.56;
const akazaX = (f: number) =>
  A.x +
  LEAP *
    (f < RETRACT
      ? interpolate(f, [68, 76], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) })
      : interpolate(f, [RETRACT + 2, RETRACT + 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) }));
const kT = T.h / 960;
const WOUND: P2 = [0, 118]; // Tanjiro torso-local

// hit-stop: the characters freeze for STOP frames on contact
const animFrame = (f: number) => (f >= HIT && f < HIT + STOP ? HIT : f);

const akazaPose = (f: number): Pose => {
  const keys: Key[] = [
    { f: 0, pose: AK_STANCE },
    { f: WINDUP, pose: {} },
    { f: LUNGE, pose: AK_WINDUP },
    { f: HIT, pose: AK_PUNCH, ease: Easing.in(Easing.quad) },
    { f: RETRACT, pose: { mouth: "grit", browAngle: 18 } },
    { f: RETRACT + 12, pose: { ...AK_STANCE, mouth: "flat", browAngle: 10 } },
    // "Akaza nhận ra": eyes first, then the head comes up
    { f: L06 + 2, pose: { eyeOpen: 1.25, eyeSize: 1.15, gaze: [0.9, -0.1] }, ease: Easing.out(Easing.quad) },
    { f: L06 + 10, pose: AK_SURPRISED },
    { f: GUARD, pose: {} },
    { f: GRIN, pose: { eyeOpen: 0.9, eyeSize: 0.95, browAngle: 16, mouth: "smirk" } },
    { f: GRIN + 10, pose: AK_GRIN },
  ];
  const p = animate(f, AK_STANCE, keys);
  // feet are stepped (lifted), never slid
  const s0 = AK_STANCE;
  const s1 = AK_PUNCH;
  p.footR = f < RETRACT ? step(f, LUNGE, 76, s0.footR, s1.footR, 46) : step(f, RETRACT + 2, RETRACT + 10, s1.footR, s0.footR, 34);
  p.footL = f < RETRACT ? step(f, 68, HIT, s0.footL, s1.footL, 34) : step(f, RETRACT, RETRACT + 12, s1.footL, s0.footL, 30);
  // breathing
  p.hip = [p.hip[0], p.hip[1] + Math.sin(f / 9) * 2];
  return p;
};

const tanjiroPose = (f: number): Pose => {
  const keys: Key[] = [
    { f: 0, pose: TJ_IDLE },
    { f: WINDUP + 4, pose: {} },
    { f: LUNGE + 4, pose: { eyeOpen: 1.2, gaze: [-1, 0], browRaise: 0.4 } }, // sees it coming
    { f: HIT, pose: {} },
    { f: HIT + STOP + 3, pose: TJ_HIT, ease: Easing.out(Easing.cubic) },
    { f: RETRACT + 2, pose: { headLift: -10 } },
    { f: RETRACT + 10, pose: { ...TJ_HIT, lean: -18, hip: [30, 154] } },
    // looks at the wound: eyes go down first, then the head
    { f: 114, pose: { gaze: [0, -1], eyeSize: 1 } },
    { f: 124, pose: TJ_LOOKDOWN },
    { f: REGEN1 + 6, pose: { eyeOpen: 1.15 } },
    // looks up at Akaza: eyes first, head after
    { f: 206, pose: { gaze: [-1, 0], browAngle: 14 }, ease: Easing.out(Easing.quad) },
    { f: 214, pose: { headTilt: 0, headTurn: -0.55, lean: -4 } },
    { f: 222, pose: TJ_GRIP },
    { f: DRAW, pose: {} },
    { f: DRAW + 8, pose: TJ_DRAW, ease: Easing.in(Easing.quad) },
    { f: GUARD, pose: TJ_STANCE, ease: Easing.out(Easing.back(1.4)) },
  ];
  const p = animate(f, TJ_IDLE, keys);
  p.footL = step(f, DRAW + 6, DRAW + 14, TJ_IDLE.footL, TJ_STANCE.footL, 24);
  p.footR = step(f, DRAW + 10, GUARD, TJ_IDLE.footR, TJ_STANCE.footR, 18);
  p.hip = [p.hip[0], p.hip[1] + Math.sin(f / 10 + 1) * 1.5];
  return p;
};

// world position of a rig point
const world = (x: number, k: number, p: P2, z: number, y = 0): V3 => [x + p[0] * k, p[1] * k + y, z];

// ---- effects ----

const jagged = (r: number, n: number, seed: number, rough = 0.28) => {
  const s = new THREE.Shape();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + (Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453 % 1) * rough * (i % 2 ? 1 : -0.6);
    const x = Math.cos(a) * r * k;
    const y = Math.sin(a) * r * k;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  s.closePath();
  return s;
};

// Torn cloth, the wound and its knitting, in Tanjiro's torso-local units.
const Wound: React.FC<{ f: number; lean: number }> = ({ f, lean }) => {
  const geo = useMemo(
    () => ({
      tearInk: new THREE.ShapeGeometry(jagged(52, 26, 3, 0.45)),
      tear: new THREE.ShapeGeometry(jagged(46, 26, 3, 0.45)),
      hole: new THREE.ShapeGeometry(jagged(34, 22, 9, 0.5)),
    }),
    [],
  );
  if (f < HIT) return null;
  const regen = interpolate(f, [REGEN0, REGEN1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const holeR = 1 - regen;
  const armInside = f < RETRACT + 4;
  const scar = interpolate(f, [REGEN1, REGEN1 + 40], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulse = 0.6 + 0.4 * Math.sin(f * 0.9);
  return (
    <group position={[WOUND[0], WOUND[1], 0]}>
      {/* the uniform is torn open (stays torn: proof of the hit) */}
      <mesh geometry={geo.tearInk} position={[0, 0, 0]}>
        <meshBasicMaterial color="#141414" toneMapped={false} />
      </mesh>
      <mesh geometry={geo.tear} position={[0, 0, 0.1]}>
        <meshBasicMaterial color="#f3e3d3" toneMapped={false} />
      </mesh>
      {holeR > 0.01 && (
        <group scale={[holeR, holeR, 1]}>
          <mesh geometry={geo.hole} position={[0, 0, 0.2]} scale={[1.14, 1.14, 1]}>
            <meshBasicMaterial color={new THREE.Color("#ff3a24").multiplyScalar(1 + regen * 1.6 * pulse)} toneMapped={false} />
          </mesh>
          <mesh geometry={geo.hole} position={[0, 0, 0.3]}>
            <meshBasicMaterial color="#2a0507" toneMapped={false} />
          </mesh>
        </group>
      )}
      {/* while the fist is through him, Akaza's forearm fills the hole */}
      {armInside && (
        <group rotation={[0, 0, (lean * Math.PI) / 180]} position={[0, -4, 0.4]}>
          <mesh>
            <planeGeometry args={[66, 34]} />
            <meshBasicMaterial color="#141414" toneMapped={false} />
          </mesh>
          <mesh position={[0, 0, 0.1]}>
            <planeGeometry args={[66, 26]} />
            <meshBasicMaterial color="#f0dfe3" toneMapped={false} />
          </mesh>
          <mesh position={[8, 0, 0.2]}>
            <planeGeometry args={[5, 26]} />
            <meshBasicMaterial color="#2a52c9" toneMapped={false} />
          </mesh>
        </group>
      )}
      {/* glowing threads pull the edges together */}
      {regen > 0 && regen < 1 &&
        [0, 36, 72, 108, 144].map((a, i) => {
          const len = 2 * 34 * holeR + 22;
          return (
            <mesh key={a} rotation={[0, 0, ((a + f * (i % 2 ? 3 : -3)) * Math.PI) / 180]} position={[0, 0, 0.5]}>
              <planeGeometry args={[len, 3.2]} />
              <meshBasicMaterial color="#ffb070" toneMapped={false} />
            </mesh>
          );
        })}
      {/* fresh scar line, fading */}
      {scar > 0 && regen >= 1 && (
        <mesh position={[0, 0, 0.4]}>
          <planeGeometry args={[30, 4]} />
          <meshBasicMaterial color="#e0607a" transparent opacity={scar} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
};

// shock ring + spikes where the fist comes out of his back
const ImpactBurst: React.FC<{ f: number; at: V3 }> = ({ f, at }) => {
  const t = (f - HIT) / 9;
  if (t < 0 || t > 1) return null;
  const e = Easing.out(Easing.cubic)(t);
  return (
    <group position={at}>
      <mesh scale={[0.04 + e * 0.38, 0.04 + e * 0.38, 1]}>
        <ringGeometry args={[0.82, 1, 48]} />
        <meshBasicMaterial color="#fff1c8" transparent opacity={1 - t} toneMapped={false} blending={THREE.AdditiveBlending} />
      </mesh>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + 0.3;
        const r = 0.08 + e * 0.3;
        const len = 0.18 * (1 - t) + 0.04;
        return (
          <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r, 0.01]} rotation={[0, 0, a]}>
            <planeGeometry args={[len, 0.022]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={1 - t} toneMapped={false} />
          </mesh>
        );
      })}
      <mesh scale={(1 - t) * 0.1 + 0.01}>
        <circleGeometry args={[1, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={(1 - t) * 0.9} toneMapped={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
};

// cloth scraps (green/black checks) blown out the back; they land and stay
const Scraps: React.FC<{ f: number; from: V3 }> = ({ f, from }) => {
  const pieces = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const r = (k: number) => {
          const x = Math.sin(i * 91.7 + k * 13.3) * 43758.5453;
          return x - Math.floor(x);
        };
        return { vx: 0.9 + r(1) * 1.8, vy: 0.4 + r(2) * 1.8, vz: (r(3) - 0.5) * 0.9, spin: (r(4) - 0.5) * 30, color: i % 2 ? "#2e9a6a" : "#141414", s: 0.03 + r(5) * 0.03 };
      }),
    [],
  );
  if (f < HIT) return null;
  const g = 9.8;
  return (
    <group>
      {pieces.map((p, i) => {
        const tLand = (p.vy + Math.sqrt(p.vy * p.vy + 2 * g * from[1])) / g;
        const t = Math.min((f - HIT) / FPS, tLand);
        const landed = t >= tLand;
        const x = from[0] + p.vx * t * 0.8;
        const y = Math.max(0.004, from[1] + p.vy * t - 0.5 * g * t * t);
        const z = from[2] + p.vz * t;
        return (
          <mesh key={i} position={[x, y, z]} rotation={landed ? [-Math.PI / 2, 0, p.spin] : [p.spin * t, p.spin * t * 0.7, p.spin * t * 0.3]}>
            <planeGeometry args={[p.s, p.s * 0.8]} />
            <meshBasicMaterial color={p.color} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
};

// steam rising off the closing wound
const Steam: React.FC<{ f: number; at: V3 }> = ({ f, at }) => {
  const tex = glow();
  if (f < REGEN0 || f > REGEN1 + 40) return null;
  return (
    <group position={at}>
      {Array.from({ length: 7 }, (_, i) => {
        const t = ((f - REGEN0 - i * 5) / 36) % 1;
        if (f - REGEN0 < i * 5 || t < 0) return null;
        const fade = interpolate(f, [REGEN1 + 20, REGEN1 + 40], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <sprite key={i} position={[Math.sin(i * 2.1 + t * 3) * 0.05, t * 0.5, 0.06]} scale={[0.1 + t * 0.2, 0.1 + t * 0.2, 1]}>
            <spriteMaterial map={tex} color="#ffe9e0" transparent opacity={(1 - t) * 0.45 * fade} depthWrite={false} />
          </sprite>
        );
      })}
    </group>
  );
};

// ---- camera per shot ----
type Cam = { from: V3; to: V3; look: V3; lookTo?: V3; fov?: number; shake?: (f: number) => number; brake?: number };

const camFor = (f: number): { cam: Cam; local: number; frames: number } => {
  const tj = tanjiroPose(animFrame(f));
  const woundW = world(T.x, kT, torsoPoint(tj, WOUND), T.z);
  const shots: [readonly [number, number], Cam][] = [
    [SHOTS.wide, { from: [0.25, 1.75, 4.7], to: [0.12, 1.6, 4.2], look: [0.08, 1.2, -0.3], lookTo: [0.08, 1.15, -0.3], fov: 50 }],
    [SHOTS.contact, { from: [0.5, 1.3, 2.75], to: [0.55, 1.2, 2.45], look: [0.48, 1.12, -0.2], lookTo: [0.55, 1.05, -0.2], fov: 50, shake: () => 1 }],
    [SHOTS.wound, { from: [0.55, 1.35, 2.1], to: [woundW[0], 0.95, 1.4], look: [0.6, 1.1, -0.2], lookTo: [woundW[0], 0.9, -0.15], fov: 50, brake: 10 }],
    [SHOTS.akaza, { from: [-0.78, 1.52, 1.3], to: [-0.74, 1.5, 1.08], look: [-0.74, 1.42, -0.3], fov: 50 }],
    [SHOTS.draw, { from: [0.7, 1.32, 2.75], to: [0.62, 1.26, 2.55], look: [0.58, 1.2, -0.15], fov: 50 }],
    [SHOTS.two, { from: [0.1, 1.6, 3.9], to: [0.12, 1.55, 3.4], look: [0.12, 1.35, -0.25], fov: 50 }],
  ];
  for (const [[a, b], cam] of shots) if (f >= a && f < b) return { cam, local: f - a, frames: b - a };
  const [[a, b], cam] = shots[shots.length - 1];
  return { cam, local: f - a, frames: b - a };
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const af = animFrame(f);
  const ak = akazaPose(af);
  const tj = tanjiroPose(af);
  const { cam, local, frames } = camFor(f);
  // fast moves that brake at the point of interest when `brake` is set
  const moveFrames = cam.brake ?? frames;
  const tt = Math.min(1, local / moveFrames);
  const e = cam.brake ? Easing.out(Easing.cubic)(tt) : Easing.inOut(Easing.quad)(tt);
  const lerp = (p: V3, q: V3): V3 => [p[0] + (q[0] - p[0]) * e, p[1] + (q[1] - p[1]) * e, p[2] + (q[2] - p[2]) * e];
  const camPos = lerp(cam.from, cam.to);
  const camLook = lerp(cam.look, cam.lookTo ?? cam.look);
  const backW = world(T.x, kT, torsoPoint(tj, [70, 118]), T.z + 0.06);
  const woundW = world(T.x, kT, torsoPoint(tj, WOUND), T.z + 0.06);
  const doorRattle = (fr: number) => (fr < HIT + 6 ? 0 : Math.sin((fr - HIT - 6) * 2.2) * 0.012 * Math.exp(-(fr - HIT - 6) / 8));
  const lampSwing = (fr: number) => (fr < HIT + 2 ? 0 : Math.sin((fr - HIT - 2) / 5) * 0.14 * Math.exp(-(fr - HIT - 2) / 40));
  return (
    <>
      <CameraRig
        from={camPos}
        to={camPos}
        lookFrom={camLook}
        frames={1}
        fov={cam.fov}
        shake={(fr) => (fr >= HIT && fr < HIT + 5 && cam.shake ? 0.05 : 0)}
        roll={(fr) => Math.sin(fr / 23) * 0.004} // the car sways a little
      />
      <TrainInterior doorRattle={doorRattle} lampSwing={lampSwing} />
      <SceneTint.Provider value="#fff0dc">
        <Rig spec={AKAZA} pose={ak} x={akazaX(af)} z={A.z} height={A.h} facing={1} blinkSeed={2} />
        <Rig
          spec={TANJIRO_DEMON}
          pose={tj}
          x={T.x}
          z={T.z}
          height={T.h}
          facing={-1}
          blinkSeed={5}
          torsoOverlay={<Wound f={f} lean={tj.lean} />}
        />
      </SceneTint.Provider>
      <ImpactBurst f={f} at={backW} />
      <Scraps f={af} from={backW} />
      <Steam f={f} at={woundW} />
      <pointLight position={[woundW[0], woundW[1], woundW[2] + 0.3]} intensity={interpolate(f, [HIT, HIT + 2, HIT + 10, REGEN0, REGEN1 - 6, REGEN1 + 6], [0, 6, 0.6, 0.6, 3, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} distance={2.5} color="#ff4a2a" />
    </>
  );
};

const Shot: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} shadows camera={{ fov: 50, near: 0.05, far: 100 }}>
      <Scene />
      <Post bloom={1.0} vignette={0.5} saturation={0.1} />
    </ThreeCanvas>
  );
};

// ---- captions and sound ----
const l5 = timingVi[4];
const l6 = timingVi[5];
const LINES: VoiceLine[] = [
  { at: L05A / FPS, words: l5.words.filter((w) => w.start < L05_SPLIT) },
  { at: L05B / FPS - L05_SPLIT, words: l5.words.filter((w) => w.start >= L05_SPLIT) },
  { at: L06 / FPS, words: l6.words },
];
const VO_SPANS: [number, number][] = [
  [L05A, L05A + Math.round(L05_SPLIT * FPS)],
  [L05B, L05B + Math.round((l5.duration - L05_SPLIT) * FPS)],
  [L06, L06 + Math.round(l6.duration * FPS)],
];
const underVo = (f: number) => VO_SPANS.some(([a, b]) => f >= a - 4 && f < b + 4);

const SFX: { at: number; file: string; volume: number }[] = [
  { at: LUNGE - 2, file: "whoosh", volume: 0.45 },
  { at: HIT, file: "punch", volume: 0.95 },
  { at: HIT + 1, file: "rip", volume: 0.5 },
  { at: HIT + 6, file: "rattle", volume: 0.35 },
  { at: REGEN0 - 2, file: "regen", volume: 0.55 },
  { at: REGEN1 - 8, file: "steam", volume: 0.3 },
  { at: DRAW, file: "draw", volume: 0.65 },
  { at: GUARD + 2, file: "ring", volume: 0.35 },
];

export const AkazaHit: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Shot />
    <WordCaptions lines={LINES} highlight={["Akaza", "đâm", "xuyên", "bụng", "tái", "tạo.", "quỷ", "kiếm", "thuật."]} top="78%" />
    <Audio src={staticFile("sfx/train_loop.wav")} volume={(f) => (underVo(f) ? 0.16 : 0.32)} />
    <Sequence from={L05A} durationInFrames={Math.round(L05_SPLIT * FPS)} layout="none" name="VO L05a">
      <Audio src={staticFile("voice/whatif/L05.wav")} />
    </Sequence>
    <Sequence from={L05B} layout="none" name="VO L05b">
      <Audio src={staticFile("voice/whatif/L05.wav")} trimBefore={Math.round(L05_SPLIT * FPS)} />
    </Sequence>
    <Sequence from={L06} layout="none" name="VO L06">
      <Audio src={staticFile("voice/whatif/L06.wav")} />
    </Sequence>
    {SFX.map((s, i) => (
      <Sequence key={i} from={s.at} layout="none" name={`sfx ${s.file}`}>
        <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

