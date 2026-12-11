import { ThreeCanvas } from "@remotion/three";
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import * as THREE from "three";
import { CameraRig, noise, V3 } from "../../demo/CameraRig";
import { Post } from "../../demo/Post";
import { SceneTint } from "../../demo/Sprite";
import { glow } from "../../demo/textures";
import { P2, Pose } from "../../rig/pose";
import type { RigSpec as RigSpecLike } from "../../rig/Rig";
import { Rig } from "../../rig/Rig";
import timing from "../timing_joel.json";

// Toolkit for WHAT IF EP001 V2. Time inside a sequence is in beats of
// 1/30 s (useBeat), every motion is a pure function of that time.

export const B = 30; // beats per second
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const iv = (f: number, inp: number[], out: number[], ease?: (t: number) => number) =>
  interpolate(f, inp, out, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
export const ramp = (f: number, a: number, b: number, ease = Easing.inOut(Easing.quad)) => ease(clamp01((f - a) / (b - a)));
export const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 91.7 + k * 13.3) * 43758.5453;
  return x - Math.floor(x);
};

// ---------------- voice (Joel) ----------------

export type Word = { w: string; start: number; end: number };
export const LINE = (n: number) => timing[n - 1] as { duration: number; words: Word[] };
// beat (sequence-local) of the first word of line n starting with `word`, line starting at beat `at`
export const cue = (n: number, word: string, at: number) => {
  const w = LINE(n).words.find((x) => x.w.toLowerCase().startsWith(word.toLowerCase()));
  if (!w) throw new Error(`no "${word}" in line ${n}`);
  return at + w.start * B;
};
export const lineEnd = (n: number, at: number) => at + LINE(n).duration * B;

// ---------------- stage ----------------

export const Stage: React.FC<{ children: React.ReactNode; bloom?: number; vignette?: number; filter?: string }> = ({
  children,
  bloom = 1.0,
  vignette = 0.5,
  filter,
}) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ filter }}>
      <ThreeCanvas width={width} height={height} shadows camera={{ fov: 50, near: 0.05, far: 400 }}>
        {children}
        <Post bloom={bloom} vignette={vignette} saturation={0.12} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

// impact frame: a few beats of inverted, high-contrast picture
export const impactFilter = (f: number, hits: number[], len = 3) =>
  hits.some((h) => f >= h && f < h + len) ? "invert(1) grayscale(1) contrast(3.2)" : undefined;

// ---------------- camera ----------------

export type ShotDef = {
  at: number;
  cam: V3;
  camTo?: V3;
  look: V3;
  lookTo?: V3;
  fov?: number;
  brake?: number; // fast move braking within this many beats
  fn?: (local: number) => { cam: V3; look: V3; fov?: number }; // tracking / orbit
  roll?: number;
  name?: string;
};

export const shotAt = (f: number, shots: ShotDef[]) => {
  let i = 0;
  for (let k = 0; k < shots.length; k++) if (f >= shots[k].at) i = k;
  return i;
};

export const ShotCam: React.FC<{ f: number; shots: ShotDef[]; end: number; shake?: (f: number) => number }> = ({ f, shots, end, shake }) => {
  const i = shotAt(f, shots);
  const s = shots[i];
  const len = (shots[i + 1]?.at ?? end) - s.at;
  const local = f - s.at;
  let p: V3;
  let l: V3;
  let fov = s.fov ?? 50;
  if (s.fn) {
    const r = s.fn(local);
    p = r.cam;
    l = r.look;
    fov = r.fov ?? fov;
  } else {
    const e = s.brake ? Easing.out(Easing.cubic)(clamp01(local / s.brake)) : Easing.inOut(Easing.quad)(clamp01(local / len));
    const lerp = (a: V3, b: V3 | undefined): V3 => (b ? [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e] : a);
    p = lerp(s.cam, s.camTo);
    l = lerp(s.look, s.lookTo);
  }
  return <CameraRig from={p} to={p} lookFrom={l} frames={1} fov={fov} shake={shake} roll={() => s.roll ?? 0} />;
};

export const orbit = (center: V3, r: number, y: number, a0: number, a1: number, len: number, lookY?: number) => (local: number) => {
  const e = Easing.inOut(Easing.sin)(clamp01(local / len));
  const a = a0 + (a1 - a0) * e;
  return { cam: [center[0] + Math.sin(a) * r, y, center[2] + Math.cos(a) * r] as V3, look: [center[0], lookY ?? center[1], center[2]] as V3 };
};

// shake: strength decaying after each hit beat
export const shakeAfter = (hits: [number, number][]) => (f: number) =>
  hits.reduce((s, [h, amp]) => s + (f >= h ? amp * Math.exp(-(f - h) / 4) : 0), 0);

// ---------------- bodies ----------------

// A character placed in the world. `dir` mirrors the whole drawing (art,
// sheath, face) so a character authored facing one way can face the other.
export const Body: React.FC<{
  spec: RigSpecLike;
  pose: Pose;
  x: number;
  z?: number;
  h: number;
  native: 1 | -1; // which way the poses were authored
  dir?: 1 | -1; // world facing
  squash?: number; // 0..1 turn squash (scale x)
  alpha?: number;
  tint?: string;
  overlay?: React.ReactNode;
  armGrow?: { L?: number; R?: number };
  blink?: number;
}> = ({ spec, pose, x, z = 0, h, native, dir, squash = 1, alpha = 1, tint = "#ffffff", overlay, armGrow, blink = 0 }) => {
  const sx = (dir ?? native) * native * squash;
  return (
    <SceneTint.Provider value={tint}>
      <group position={[x, 0, z]} scale={[sx, 1, 1]}>
        <Rig spec={spec} pose={pose} x={0} z={0} height={h} facing={native} blinkSeed={blink} torsoOverlay={overlay} alpha={alpha} armGrow={armGrow} />
      </group>
    </SceneTint.Provider>
  );
};

// world position of a rig point of a Body
export const wpt = (x: number, z: number, h: number, sx: number, p: P2, dz = 0.05): V3 => [x + (p[0] * h * sx) / 960, (p[1] * h) / 960, z + dz];

// move the whole figure inside its rig (jumps / knockback keep the contact shadow on the floor)
export const shift = (p: Pose, dx: number, dy: number): Pose => ({
  ...p,
  hip: [p.hip[0] + dx, p.hip[1] + dy],
  footL: [p.footL[0] + dx, p.footL[1] + dy],
  footR: [p.footR[0] + dx, p.footR[1] + dy],
  handL: [p.handL[0] + dx, p.handL[1] + dy],
  handR: [p.handR[0] + dx, p.handR[1] + dy],
  sword: { ...p.sword, grip: [p.sword.grip[0] + dx, p.sword.grip[1] + dy] },
});

// Running/walking with planted feet. xOf(t) = world x of the base, moving
// in +x or −x. Each foot lands every `period` beats, stays at a fixed world
// x for duty·period, then swings to the next landing. Returns rig-unit feet
// (relative to the base, in the body's authored frame) plus a phase.
export const gait = (
  t: number,
  xOf: (t: number) => number,
  o: { period: number; duty: number; lift: number; h: number; sx: number; t0?: number },
) => {
  const k = o.h / 960;
  const t0 = o.t0 ?? 0;
  const speed = (tt: number) => (xOf(tt + 0.5) - xOf(tt - 0.5));
  const foot = (phase: number): P2 => {
    const s = (t - t0) / o.period - phase;
    const kc = Math.floor(s);
    const u = s - kc;
    const land = (n: number) => {
      const tl = t0 + (n + phase) * o.period;
      return xOf(tl) + (speed(tl) * o.duty * o.period) / 2;
    };
    let wx: number;
    let lift = 0;
    if (u < o.duty) wx = land(kc);
    else {
      const v = (u - o.duty) / (1 - o.duty);
      const e = Easing.inOut(Easing.sin)(v);
      wx = land(kc) + (land(kc + 1) - land(kc)) * e;
      lift = Math.sin(v * Math.PI) * o.lift;
    }
    return [(wx - xOf(t)) / (k * o.sx), 13 + lift];
  };
  const s = (t - t0) / o.period;
  return { footL: foot(0), footR: foot(0.5), phase: s, bob: Math.cos(s * Math.PI * 4) };
};

// ---------------- audio ----------------

export type Cue = { at: number; file: string; volume: number }; // at in beats (sequence-local)

export const Sfx: React.FC<{ list: Cue[] }> = ({ list }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {list.map((s, i) => (
        <Sequence key={i} from={Math.round((s.at * fps) / B)} layout="none" name={`sfx ${s.file}`}>
          <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume} />
        </Sequence>
      ))}
    </>
  );
};

// ---------------- effects ----------------

const add = (color: string, opacity: number) => (
  <spriteMaterial map={glow()} color={color} transparent opacity={opacity} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
);

export const Glow: React.FC<{ at: V3; size: number; color: string; opacity: number }> = ({ at, size, color, opacity }) =>
  opacity > 0.01 ? (
    <sprite position={at} scale={[size, size, 1]}>
      {add(color, opacity)}
    </sprite>
  ) : null;

// flames rising along a segment a→b
export const FlameAlong: React.FC<{ f: number; a: V3; b: V3; color: string; core?: string; amount: number; seed?: number; size?: number; n?: number; rise?: number }> = ({
  f,
  a,
  b,
  color,
  core = "#fff4d0",
  amount,
  seed = 0,
  size = 0.16,
  n = 22,
  rise = 0.22,
}) => {
  if (amount <= 0.01) return null;
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n;
        const life = (((f * 0.07 + i * 0.37 + seed) % 1) + 1) % 1;
        const x = a[0] + (b[0] - a[0]) * t + Math.sin(i * 7.3 + f * 0.3) * 0.015;
        const y = a[1] + (b[1] - a[1]) * t + life * rise;
        const z = a[2] + (b[2] - a[2]) * t + 0.02;
        const s = size * (1 - life * 0.7) * (0.7 + 0.3 * Math.sin(i * 3.1));
        return (
          <React.Fragment key={i}>
            <sprite position={[x, y, z]} scale={[s, s * 1.4, 1]}>
              {add(color, amount * (1 - life) * 0.9)}
            </sprite>
            {i % 3 === 0 && (
              <sprite position={[x, y - 0.02, z + 0.01]} scale={[s * 0.4, s * 0.6, 1]}>
                {add(core, amount * (1 - life) * 0.7)}
              </sprite>
            )}
          </React.Fragment>
        );
      })}
    </group>
  );
};

// aura: flames licking up around a body (base point x,z, height h)
export const Aura: React.FC<{ f: number; x: number; z: number; h: number; color: string; amount: number; w?: number }> = ({ f, x, z, h, color, amount, w = 0.32 }) => {
  if (amount <= 0.01) return null;
  return (
    <group>
      {Array.from({ length: 26 }, (_, i) => {
        const life = (((f * 0.05 + i * 0.29) % 1) + 1) % 1;
        const side = (rnd(i, 1) - 0.5) * 2;
        const px = x + side * w * (1 - life * 0.4);
        const py = 0.1 + rnd(i, 2) * h * 0.55 + life * h * 0.5;
        const s = (0.2 + rnd(i, 3) * 0.2) * (1 - life * 0.6);
        return (
          <sprite key={i} position={[px, py, z + (i % 2 ? 0.08 : -0.08)]} scale={[s, s * 1.6, 1]}>
            {add(color, amount * (1 - life) * 0.8)}
          </sprite>
        );
      })}
    </group>
  );
};

export const FlameSwirl: React.FC<{ f: number; at: V3; r: number; color: string; amount: number }> = ({ f, at, r, color, amount }) => {
  if (amount <= 0.01) return null;
  return (
    <group position={at}>
      {Array.from({ length: 30 }, (_, i) => {
        const a = (i / 30) * Math.PI * 2 + f * 0.12;
        const y = Math.sin(a * 2 + f * 0.05) * r * 0.55;
        const s = 0.2 + 0.08 * Math.sin(i * 1.7 + f * 0.4);
        return (
          <sprite key={i} position={[Math.cos(a) * r, y, Math.sin(a) * r * 0.35 + 0.05]} scale={[s, s, 1]}>
            {add(color, amount * 0.75)}
          </sprite>
        );
      })}
    </group>
  );
};

// A sword/fist trail: a ribbon through the recent positions of two points
// (hilt-side and tip) sampled backward in time. `at(t)` returns [inner, outer].
export const Trail: React.FC<{ f: number; at: (t: number) => [V3, V3] | null; len: number; c0: string; c1: string; opacity?: number }> = ({
  f,
  at,
  len,
  c0,
  c1,
  opacity = 1,
}) => {
  const n = 12;
  const pts: [V3, V3][] = [];
  for (let i = 0; i <= n; i++) {
    const p = at(f - (len * i) / n);
    if (!p) break;
    pts.push(p);
  }
  const geo = useMemo(() => new THREE.BufferGeometry(), []);
  if (pts.length < 2) return null;
  const pos: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  const ca = new THREE.Color(c0);
  const cb = new THREE.Color(c1);
  pts.forEach(([a, b], i) => {
    const fade = 1 - i / (pts.length - 1);
    pos.push(...a, ...b);
    col.push(ca.r * fade, ca.g * fade, ca.b * fade, cb.r * fade * 1.3, cb.g * fade * 1.3, cb.b * fade * 1.3);
    if (i < pts.length - 1) {
      const k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  });
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  return (
    <mesh geometry={geo}>
      <meshBasicMaterial vertexColors transparent opacity={opacity} side={THREE.DoubleSide} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
};

// arc slash band, sweeping a0→a1 (rad) around `at`
export const SlashArc: React.FC<{ at: V3; r: number; a0: number; a1: number; t: number; c0: string; c1: string; width?: number; tilt?: number }> = ({
  at,
  r,
  a0,
  a1,
  t,
  c0,
  c1,
  width = 0.14,
  tilt = 0,
}) => {
  const geo = useMemo(() => {
    const seg = 48;
    const pos: number[] = [];
    const col: number[] = [];
    const idx: number[] = [];
    const ca = new THREE.Color(c0);
    const cb = new THREE.Color(c1);
    for (let i = 0; i <= seg; i++) {
      const u = i / seg;
      const ang = a0 + (a1 - a0) * u;
      const w = width * Math.sin(u * Math.PI) + 0.01;
      for (const side of [-1, 1]) {
        const rr = r + (side * w) / 2;
        pos.push(Math.cos(ang) * rr, Math.sin(ang) * rr, 0);
        const c = side < 0 ? ca : cb;
        col.push(c.r * 2, c.g * 2, c.b * 2);
      }
      if (i < seg) {
        const k = i * 2;
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    return g;
  }, [r, a0, a1, c0, c1, width]);
  if (t <= 0 || t >= 1) return null;
  geo.setDrawRange(0, Math.floor(48 * Math.min(1, t * 2.2)) * 6);
  return (
    <mesh geometry={geo} position={at} rotation={[tilt, 0, 0]}>
      <meshBasicMaterial vertexColors transparent opacity={1 - Math.max(0, t - 0.55) / 0.45} side={THREE.DoubleSide} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
};

// expanding shock rings: one flat on the ground, one standing (facing camera)
export const Shockwave: React.FC<{ f: number; at: V3; t0: number; size?: number; color?: string; len?: number; ground?: boolean; air?: boolean }> = ({
  f,
  at,
  t0,
  size = 1.6,
  color = "#fff1d0",
  len = 12,
  ground = true,
  air = true,
}) => {
  const t = (f - t0) / len;
  if (t < 0 || t > 1) return null;
  const e = Easing.out(Easing.cubic)(t);
  const s = 0.05 + e * size;
  return (
    <group position={at}>
      {ground && (
        <mesh position={[0, -at[1] + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[s, s, 1]}>
          <ringGeometry args={[0.86, 1, 64]} />
          <meshBasicMaterial color={color} transparent opacity={(1 - t) * 0.9} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      )}
      {air && (
        <mesh scale={[s * 0.6, s * 0.6, 1]}>
          <ringGeometry args={[0.9, 1, 64]} />
          <meshBasicMaterial color={color} transparent opacity={(1 - t) * 0.8} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
};

// burst of white spikes + core flash at a contact point
export const ImpactBurst: React.FC<{ f: number; at: V3; t0: number; size?: number; color?: string }> = ({ f, at, t0, size = 0.4, color = "#fff1c8" }) => {
  const t = (f - t0) / 9;
  if (t < 0 || t > 1) return null;
  const e = Easing.out(Easing.cubic)(t);
  return (
    <group position={at}>
      <mesh scale={[0.04 + e * size, 0.04 + e * size, 1]}>
        <ringGeometry args={[0.82, 1, 48]} />
        <meshBasicMaterial color={color} transparent opacity={1 - t} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + 0.3;
        const r = size * (0.2 + e * 0.8);
        const len = size * 0.5 * (1 - t) + 0.04;
        return (
          <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r, 0.01]} rotation={[0, 0, a]}>
            <planeGeometry args={[len, 0.022]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={1 - t} toneMapped={false} depthWrite={false} />
          </mesh>
        );
      })}
      <mesh scale={(1 - t) * size * 0.3 + 0.01}>
        <circleGeometry args={[1, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={(1 - t) * 0.9} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
};

// dust puffs kicked up at t0 (landing, impacts)
export const Dust: React.FC<{ f: number; at: V3; t0: number; n?: number; size?: number; color?: string; spread?: number; len?: number }> = ({
  f,
  at,
  t0,
  n = 10,
  size = 0.35,
  color = "#b8a890",
  spread = 0.9,
  len = 30,
}) => {
  const t = (f - t0) / len;
  if (t < 0 || t > 1) return null;
  const e = Easing.out(Easing.cubic)(t);
  return (
    <group position={at}>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + rnd(i, 1);
        const r = spread * e * (0.5 + rnd(i, 2) * 0.6);
        const s = size * (0.5 + e * 0.9) * (0.7 + rnd(i, 3) * 0.6);
        return (
          <sprite key={i} position={[Math.cos(a) * r, 0.08 + e * 0.25 * rnd(i, 4), Math.sin(a) * r * 0.5]} scale={[s, s * 0.8, 1]}>
            <spriteMaterial map={glow()} color={color} transparent opacity={(1 - t) * 0.55} depthWrite={false} />
          </sprite>
        );
      })}
    </group>
  );
};

// chunks thrown from `at` at t0, falling under gravity and resting on the floor
export const Debris: React.FC<{
  f: number;
  at: V3;
  t0: number;
  n?: number;
  color?: string;
  color2?: string;
  dir?: V3; // mean throw direction
  speed?: number;
  size?: number;
  seed?: number;
}> = ({ f, at, t0, n = 14, color = "#5b4a3c", color2 = "#2c2420", dir = [0, 1, 0], speed = 3, size = 0.08, seed = 1 }) => {
  if (f < t0) return null;
  const g = 9.8;
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const r = (k: number) => rnd(i + seed * 31, k);
        const vx = dir[0] * speed + (r(1) - 0.5) * speed * 0.9;
        const vy = Math.max(0.5, dir[1] * speed + r(2) * speed * 0.6);
        const vz = dir[2] * speed + (r(3) - 0.5) * speed * 0.6;
        const tLand = (vy + Math.sqrt(vy * vy + 2 * g * Math.max(0, at[1]))) / g;
        const t = Math.min((f - t0) / B, tLand);
        const s = size * (0.5 + r(5));
        const landed = (f - t0) / B >= tLand;
        const spin = (r(4) - 0.5) * 20;
        return (
          <mesh
            key={i}
            position={[at[0] + vx * t, Math.max(s / 2, at[1] + vy * t - 0.5 * g * t * t), at[2] + vz * t]}
            rotation={landed ? [0, spin, 0] : [spin * t, spin * t * 0.7, spin * t * 0.4]}
            castShadow
          >
            <boxGeometry args={[s, s * 0.7, s * 0.9]} />
            <meshStandardMaterial color={i % 3 ? color : color2} roughness={0.9} />
          </mesh>
        );
      })}
    </group>
  );
};

// jagged cracks spreading on the floor from `at`
export const GroundCracks: React.FC<{ f: number; at: V3; t0: number; r?: number; n?: number; color?: string; glowColor?: string; grow?: number; seed?: number }> = ({
  f,
  at,
  t0,
  r = 1.4,
  n = 9,
  color = "#120c0a",
  glowColor,
  grow = 6,
  seed = 3,
}) => {
  const g = clamp01((f - t0) / grow);
  if (g <= 0) return null;
  return (
    <group position={[at[0], 0.012, at[2]]} rotation={[-Math.PI / 2, 0, 0]}>
      {Array.from({ length: n }, (_, i) => {
        const a0 = (i / n) * Math.PI * 2 + rnd(i, seed);
        const segs = 4;
        let px = 0;
        let py = 0;
        const out: React.ReactNode[] = [];
        for (let j = 0; j < segs; j++) {
          if (j / segs > g) break;
          const a = a0 + (rnd(i * 7 + j, seed + 1) - 0.5) * 0.9;
          const l = ((r * (0.6 + rnd(i, seed + 2) * 0.5)) / segs) * Math.min(1, g * segs - j);
          const nx = px + Math.cos(a) * l;
          const ny = py + Math.sin(a) * l;
          const w = 0.035 * (1 - j / segs) + 0.008;
          out.push(
            <mesh key={j} position={[(px + nx) / 2, (py + ny) / 2, 0]} rotation={[0, 0, a]}>
              <planeGeometry args={[l + w, w]} />
              <meshBasicMaterial color={glowColor ?? color} toneMapped={!glowColor} transparent opacity={0.95} depthWrite={false} />
            </mesh>,
          );
          px = nx;
          py = ny;
        }
        return <group key={i}>{out}</group>;
      })}
    </group>
  );
};

// bright sparks flying from a point
export const Sparks: React.FC<{ f: number; at: V3; t0: number; n?: number; color?: string; speed?: number; len?: number }> = ({
  f,
  at,
  t0,
  n = 14,
  color = "#ffd27a",
  speed = 2.2,
  len = 10,
}) => {
  const t = (f - t0) / len;
  if (t < 0 || t > 1) return null;
  return (
    <group position={at}>
      {Array.from({ length: n }, (_, i) => {
        const a = rnd(i, 1) * Math.PI * 2;
        const v = speed * (0.4 + rnd(i, 2) * 0.8);
        const d = (v * t * len) / B;
        const x = Math.cos(a) * d;
        const y = Math.sin(a) * d - 0.6 * t * t;
        return (
          <mesh key={i} position={[x, y, 0.02]} rotation={[0, 0, a]}>
            <planeGeometry args={[0.08 * (1 - t) + 0.02, 0.012]} />
            <meshBasicMaterial color={color} transparent opacity={1 - t} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};

// ash flakes drifting up from a dissolving body
export const Ash: React.FC<{ f: number; x: number; z: number; h: number; t0: number; color?: string }> = ({ f, x, z, h, t0, color = "#2a2228" }) => {
  if (f < t0) return null;
  return (
    <group>
      {Array.from({ length: 40 }, (_, i) => {
        const delay = rnd(i, 1) * 14;
        const t = (f - t0 - delay) / 40;
        if (t < 0 || t > 1) return null;
        const px = x + (rnd(i, 2) - 0.5) * 0.5 + t * 0.4 + Math.sin(t * 6 + i) * 0.05;
        const py = rnd(i, 3) * h * 0.9 + t * 0.9;
        const s = 0.04 * (1 - t) + 0.01;
        return (
          <mesh key={i} position={[px, py, z + 0.05]} rotation={[0, 0, t * 6 + i]}>
            <planeGeometry args={[s, s]} />
            <meshBasicMaterial color={i % 4 ? color : "#ff6a3a"} transparent opacity={1 - t} toneMapped={i % 4 !== 0} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};

// a glowing tube along a curve, drawn from 0 to `grow` of its length
export const Ribbon: React.FC<{ pts: V3[]; grow: number; color: string; r?: number; opacity?: number }> = ({ pts, grow, color, r = 0.012, opacity = 1 }) => {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), [pts]);
  const geo = useMemo(() => new THREE.TubeGeometry(curve, 64, r, 6, false), [curve, r]);
  if (grow <= 0.01 || opacity <= 0.01) return null;
  geo.setDrawRange(0, Math.floor(64 * clamp01(grow)) * 6 * 6);
  return (
    <mesh geometry={geo}>
      <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
};

// screen-space anime speed lines (radial focus lines or horizontal streaks)
export const SpeedLines: React.FC<{ f: number; amount: number; mode?: "radial" | "h"; color?: string }> = ({ f, amount, mode = "radial", color = "#ffffff" }) => {
  if (amount <= 0.01) return null;
  const lines = Array.from({ length: 46 }, (_, i) => {
    const flick = rnd(i + Math.floor(f / 2) * 3, 7);
    if (flick < 0.35) return null;
    if (mode === "radial") {
      const a = (i / 46) * Math.PI * 2 + rnd(i, 1) * 0.1;
      const r0 = 0.42 + rnd(i, 2) * 0.15;
      const x0 = 50 + Math.cos(a) * r0 * 100;
      const y0 = 50 + Math.sin(a) * r0 * 100 * 0.6;
      const x1 = 50 + Math.cos(a) * 140;
      const y1 = 50 + Math.sin(a) * 140 * 0.6;
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={color} strokeWidth={0.25 + rnd(i, 3) * 0.5} strokeLinecap="round" />;
    }
    const y = rnd(i, 4) * 100;
    const x = ((rnd(i, 5) * 100 + f * 9) % 140) - 20;
    return <line key={i} x1={x} y1={y} x2={x + 18 + rnd(i, 6) * 20} y2={y} stroke={color} strokeWidth={0.15 + rnd(i, 3) * 0.3} strokeLinecap="round" />;
  });
  return (
    <AbsoluteFill style={{ opacity: amount * 0.75, pointerEvents: "none" }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">
        {lines}
      </svg>
    </AbsoluteFill>
  );
};

// full-frame color flash
export const Flash: React.FC<{ f: number; at: number; color: string; peak?: number; len?: number }> = ({ f, at, color, peak = 0.7, len = 9 }) => {
  const o = iv(f, [at - 1, at, at + len], [0, peak, 0]);
  return o > 0.01 ? <AbsoluteFill style={{ backgroundColor: color, opacity: o, mixBlendMode: "screen" }} /> : null;
};

export const Black: React.FC<{ on: number }> = ({ on }) => (on > 0.001 ? <AbsoluteFill style={{ backgroundColor: "#000", opacity: on }} /> : null);

export const jitter = (f: number, seed: number, amp: number) => noise(Math.floor(f), seed) * amp;
