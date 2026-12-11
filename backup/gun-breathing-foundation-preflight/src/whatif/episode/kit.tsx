import { ThreeCanvas } from "@remotion/three";
import React, { useMemo } from "react";
import { Audio, Easing, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import * as THREE from "three";
import { CameraRig, V3 } from "../../demo/CameraRig";
import { Post } from "../../demo/Post";
import { glow } from "../../demo/textures";
import { P2, Pose, step } from "../../rig/pose";
import timingVi from "../timing.json";
import { WordCaptions } from "../WordCaptions";

// Shared pieces for the WHAT IF episode segments. Every segment is a pure
// function of its local frame.

export const FPS = 30;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ramp = (f: number, a: number, b: number, ease = Easing.inOut(Easing.quad)) => ease(clamp01((f - a) / (b - a)));
export const iv = (f: number, inp: number[], out: number[]) =>
  interpolate(f, inp, out, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// ---------------- voice ----------------

export const LINE = (n: number) => timingVi[n - 1];
export const lineFrames = (n: number) => Math.round(LINE(n).duration * FPS);
// frame (segment-local) of the first word of line n starting with `word`, when the line starts at `at`
export const cue = (n: number, word: string, at: number) => {
  const w = LINE(n).words.find((x) => x.w.toLowerCase().normalize("NFC").startsWith(word.toLowerCase().normalize("NFC")));
  if (!w) throw new Error(`no "${word}" in line ${n}`);
  return at + Math.round(w.start * FPS);
};

export const HOT = [
  "Muzan",
  "Tanjiro",
  "quỷ",
  "quỷ.",
  "Nezuko,",
  "Nezuko",
  "đảo",
  "ngược.",
  "Giyu",
  "kiếm",
  "tái",
  "tạo",
  "khứu",
  "giác",
  "Huyết",
  "Quỷ",
  "Thuật,",
  "Mặt",
  "Trời.",
  "nguyền",
  "Tamayo",
  "thoát",
  "trời",
  "giết",
  "ăn",
  "thịt",
  "bất",
  "tử",
];

export const Voice: React.FC<{ line: number; at: number }> = ({ line, at }) => (
  <>
    <Sequence from={at} layout="none" name={`VO L${String(line).padStart(2, "0")}`}>
      <Audio src={staticFile(`voice/whatif/L${String(line).padStart(2, "0")}.wav`)} />
    </Sequence>
    <WordCaptions lines={[{ at: at / FPS, words: LINE(line).words }]} highlight={HOT} top="78%" />
  </>
);

export const Sfx: React.FC<{ list: { at: number; file: string; volume: number }[] }> = ({ list }) => (
  <>
    {list.map((s, i) => (
      <Sequence key={i} from={s.at} layout="none" name={`sfx ${s.file}`}>
        <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume} />
      </Sequence>
    ))}
  </>
);

// background loop, ducked under the voice span [vo0, vo1)
export const Bed: React.FC<{ file: string; vol: number; vo: [number, number]; frames: number }> = ({ file, vol, vo, frames }) => (
  <Audio
    src={staticFile(`sfx/${file}.wav`)}
    loop
    volume={(f) => {
      const duck = f >= vo[0] - 4 && f < vo[1] + 4 ? 0.5 : 1;
      const fade = Math.min(1, f / 6, (frames - f) / 6);
      return vol * duck * Math.max(0, fade);
    }}
  />
);

// ---------------- stage and camera ----------------

export const Stage: React.FC<{ children: React.ReactNode; bloom?: number; vignette?: number; saturation?: number; shadows?: boolean }> = ({
  children,
  bloom = 1.0,
  vignette = 0.5,
  saturation = 0.1,
  shadows = true,
}) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} shadows={shadows} camera={{ fov: 50, near: 0.05, far: 300 }}>
      {children}
      <Post bloom={bloom} vignette={vignette} saturation={saturation} />
    </ThreeCanvas>
  );
};

export type ShotDef = {
  at: number; // first frame of the shot
  cam: V3;
  camTo?: V3;
  look: V3;
  lookTo?: V3;
  fov?: number;
  brake?: number; // fast move that brakes within this many frames
  roll?: (local: number) => number;
};

// Picks the shot for frame f, moves inside it (eased, or fast-then-brake),
// adds the hit shake and the per-segment sway.
export const ShotCam: React.FC<{ f: number; shots: ShotDef[]; end: number; shake?: (f: number) => number; sway?: number }> = ({
  f,
  shots,
  end,
  shake,
  sway = 0,
}) => {
  let i = 0;
  for (let k = 0; k < shots.length; k++) if (f >= shots[k].at) i = k;
  const s = shots[i];
  const len = (shots[i + 1]?.at ?? end) - s.at;
  const local = f - s.at;
  const e = s.brake ? Easing.out(Easing.cubic)(clamp01(local / s.brake)) : Easing.inOut(Easing.quad)(clamp01(local / len));
  const lerp = (a: V3, b: V3 | undefined): V3 => (b ? [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e] : a);
  const p = lerp(s.cam, s.camTo);
  const l = lerp(s.look, s.lookTo);
  return (
    <CameraRig
      from={p}
      to={p}
      lookFrom={l}
      frames={1}
      fov={s.fov ?? 50}
      shake={shake}
      roll={(fr) => (s.roll ? s.roll(local) : 0) + Math.sin(fr / 23) * sway}
    />
  );
};

// ---------------- staging helpers ----------------

// rig point → world
export const toWorld = (x: number, z: number, height: number, p: P2, dz = 0): V3 => [x + (p[0] * height) / 960, (p[1] * height) / 960, z + dz];

// Walking without sliding: the base moves along x while every foot is either
// planted at a fixed WORLD x or stepping between two world positions.
// plants: per foot, a list of [frame0, frame1, worldXfrom, worldXto].
export const walkFeet = (
  f: number,
  baseX: number,
  height: number,
  feet: { L: [number, number, number, number][]; R: [number, number, number, number][] },
  pose: Pose,
): Pose => {
  const k = height / 960;
  const footAt = (plan: [number, number, number, number][], fallback: P2): P2 => {
    let wx: number | null = null;
    let lift = 0;
    for (const [a, b, x0, x1] of plan) {
      if (f < a) {
        wx = wx ?? x0;
        break;
      }
      if (f <= b) {
        const p = step(f, a, b, [x0, 0], [x1, 0], 1);
        wx = p[0];
        lift = p[1] * 30;
        break;
      }
      wx = x1;
    }
    if (wx === null) return fallback;
    return [(wx - baseX) / k, 13 + lift];
  };
  return { ...pose, footL: footAt(feet.L, pose.footL), footR: footAt(feet.R, pose.footR) };
};

// ---------------- effects ----------------

const flameMat = (color: string, opacity: number) => (
  <spriteMaterial map={glow()} color={color} transparent opacity={opacity} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
);

// Flames licking along a segment a→b (world), rising
export const FlameAlong: React.FC<{ f: number; a: V3; b: V3; color: string; core?: string; amount: number; seed?: number; size?: number }> = ({
  f,
  a,
  b,
  color,
  core = "#ffffff",
  amount,
  seed = 0,
  size = 0.16,
}) => {
  if (amount <= 0.01) return null;
  const n = 22;
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n;
        const life = ((f * 0.07 + i * 0.37 + seed) % 1 + 1) % 1;
        const x = a[0] + (b[0] - a[0]) * t + Math.sin(i * 7.3 + f * 0.3) * 0.015;
        const y = a[1] + (b[1] - a[1]) * t + life * 0.22;
        const z = a[2] + (b[2] - a[2]) * t + 0.02;
        const s = size * (1 - life * 0.7) * (0.7 + 0.3 * Math.sin(i * 3.1));
        return (
          <React.Fragment key={i}>
            <sprite position={[x, y, z]} scale={[s, s * 1.4, 1]}>
              {flameMat(color, amount * (1 - life) * 0.9)}
            </sprite>
            {i % 3 === 0 && (
              <sprite position={[x, y - 0.02, z + 0.01]} scale={[s * 0.4, s * 0.6, 1]}>
                {flameMat(core, amount * (1 - life) * 0.7)}
              </sprite>
            )}
          </React.Fragment>
        );
      })}
    </group>
  );
};

// A ring of flame swirling around a point (Sun Breathing aura)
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
            {flameMat(color, amount * 0.75)}
          </sprite>
        );
      })}
    </group>
  );
};

// A sword arc: a band sweeping from angle a0 to a1 (rad), two colors merged
export const SlashArc: React.FC<{ at: V3; r: number; a0: number; a1: number; t: number; c0: string; c1: string; width?: number }> = ({
  at,
  r,
  a0,
  a1,
  t,
  c0,
  c1,
  width = 0.14,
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
  // reveal by drawing a growing range, fade at the end
  const shown = Math.min(1, t * 2.2);
  const count = Math.floor(48 * shown) * 6;
  geo.setDrawRange(0, count);
  return (
    <mesh geometry={geo} position={at}>
      <meshBasicMaterial vertexColors transparent opacity={1 - Math.max(0, t - 0.55) / 0.45} side={THREE.DoubleSide} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
};

// A thin glowing line (thread / curse link) from a to b, optionally snapped
export const Thread: React.FC<{ a: V3; b: V3; color: string; width?: number; snap?: number; opacity?: number }> = ({
  a,
  b,
  color,
  width = 0.012,
  snap = 0,
  opacity = 1,
}) => {
  const mid: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  if (opacity <= 0.01) return null;
  if (snap <= 0)
    return (
      <mesh position={mid} rotation={[0, 0, ang]}>
        <planeGeometry args={[len, width]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
      </mesh>
    );
  // snapped: two halves recoil toward their ends and droop
  const half = (len / 2) * (1 - snap * 0.85);
  return (
    <group>
      {[
        [a, ang],
        [b, ang + Math.PI],
      ].map(([p, an], i) => {
        const pp = p as V3;
        const aa = (an as number) - (i ? -1 : 1) * snap * 0.5;
        return (
          <mesh key={i} position={[pp[0] + (Math.cos(aa) * half) / 2, pp[1] + (Math.sin(aa) * half) / 2, pp[2]]} rotation={[0, 0, aa]}>
            <planeGeometry args={[half, width]} />
            <meshBasicMaterial color={color} transparent opacity={opacity * (1 - snap)} toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
};

// Soft additive glow at a point
export const Glow: React.FC<{ at: V3; size: number; color: string; opacity: number }> = ({ at, size, color, opacity }) =>
  opacity > 0.01 ? (
    <sprite position={at} scale={[size, size, 1]}>
      {flameMat(color, opacity)}
    </sprite>
  ) : null;
