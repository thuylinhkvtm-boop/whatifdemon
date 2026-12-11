import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { V3 } from "../../demo/CameraRig";
import { glow } from "../../demo/textures";
import { buildOf, RigSpec, torsoPoint } from "../../rig/Rig";
import { P2, Pose } from "../../rig/pose";
import { B, rnd, wpt } from "../v2/kit2";
import timing from "./timing_ep002.json";

// Toolkit for EP002 "The Fallen Flame" on top of the V2.1 kit (kit2).
// Timing comes from the ElevenLabs word timestamps of the processed takes
// (tts/make_ep002.py → public/voice/ep002/ep002_timing.json, copied here).

export type Word = { w: string; start: number; end: number };
type Raw = { dur: number; text: string; voice: string; words: [string, number, number][] };
const T = timing as unknown as Record<string, Raw>;
const id = (n: number) => `L${String(n).padStart(2, "0")}`;
export const LINE3 = (n: number) => {
  const r = T[id(n)];
  return { duration: r.dur, text: r.text, words: r.words.map(([w, start, end]) => ({ w, start, end })) as Word[] };
};
// beat (sequence-local) where `word` of line n starts, if the line starts at `at`
export const cue3 = (n: number, word: string, at: number) => {
  const w = LINE3(n).words.find((x) => x.w.toLowerCase().replace(/[^a-z']/g, "").startsWith(word.toLowerCase()));
  if (!w) throw new Error(`cue3: "${word}" not in L${n}`);
  return Math.round(at + w.start * B);
};
export const lineEnd3 = (n: number, at: number) => Math.round(at + LINE3(n).duration * B);

// ---------------- sound ----------------
// file is a path under public/ without extension, e.g. "sfx/whoosh" or "es/braam"
export type Cue3 = { at: number; file: string; volume: number; rate?: number };
// `gain(frame)` (optional) is given the frame inside this list's parent sequence and
// returns a multiplier, so the episode can duck effects under the voice.
export const Sfx3: React.FC<{ list: Cue3[]; gain?: (frame: number) => number }> = ({ list, gain }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {list.map((s, i) => {
        const from = Math.round((s.at * fps) / B);
        const voice = s.file.startsWith("voice/");
        return (
          <Sequence key={i} from={from} layout="none" name={`sfx ${s.file}`}>
            <Audio src={staticFile(`${s.file}.wav`)} volume={(f) => s.volume * (gain && !voice ? gain(from + f) : 1)} playbackRate={s.rate ?? 1} />
          </Sequence>
        );
      })}
    </>
  );
};

// ---------------- body helpers ----------------
export const headAt = (x: number, z: number, h: number, sx: number, p: Pose, spec: RigSpec, dz = 0.05): V3 =>
  wpt(x, z, h, sx, ((q) => [q[0], q[1] + 130] as P2)(torsoPoint(p, buildOf(spec).neck)), dz);
export const chestAt = (x: number, z: number, h: number, sx: number, p: Pose, dz = 0.1): V3 => wpt(x, z, h, sx, torsoPoint(p, [0, 150]), dz);
export const bladeAt = (x: number, z: number, h: number, sx: number, p: Pose, r0 = 110, r1 = 266): [V3, V3] => {
  const a = (p.sword.angle * Math.PI) / 180;
  const g = p.sword.grip;
  return [wpt(x, z, h, sx, [g[0] + Math.cos(a) * r0, g[1] + Math.sin(a) * r0], 0.12), wpt(x, z, h, sx, [g[0] + Math.cos(a) * r1, g[1] + Math.sin(a) * r1], 0.12)];
};

// ---------------- demon flames ----------------
// Black-orange flames: soft dark smoke-flames (normal blend) with orange
// tongues and a hot core (additive). Base point x,z, body height h.
const darkMat = (opacity: number, color: string) => (
  <spriteMaterial map={glow()} color={color} transparent opacity={opacity} depthWrite={false} toneMapped={false} />
);
const addMat = (opacity: number, color: string) => (
  <spriteMaterial map={glow()} color={color} transparent opacity={opacity} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} />
);
export const DemonFlames: React.FC<{ f: number; x: number; z: number; h: number; amount: number; w?: number; dark?: string; hot?: string }> = ({
  f,
  x,
  z,
  h,
  amount,
  w = 0.42,
  dark = "#120806",
  hot = "#ff5a12",
}) => {
  if (amount <= 0.01) return null;
  return (
    <group>
      {Array.from({ length: 34 }, (_, i) => {
        const life = (((f * 0.045 + i * 0.31) % 1) + 1) % 1;
        const side = (rnd(i, 1) - 0.5) * 2;
        const px = x + side * w * (1 - life * 0.45) + Math.sin(f * 0.15 + i) * 0.03;
        const py = 0.05 + rnd(i, 2) * h * 0.5 + life * h * 0.62;
        const s = (0.28 + rnd(i, 3) * 0.26) * (1 - life * 0.55);
        const back = i % 3 !== 0 || py > h * 0.48; // flames in front stay below the chest so the face reads
        return (
          <React.Fragment key={i}>
            <sprite position={[px, py, z + (back ? -0.12 : 0.14)]} scale={[s, s * 1.7, 1]}>
              {darkMat(amount * (1 - life) * 0.85, dark)}
            </sprite>
            <sprite position={[px + 0.01, py - 0.03, z + (back ? -0.1 : 0.16)]} scale={[s * 0.62, s * 1.25, 1]}>
              {addMat(amount * (1 - life) * 0.75, hot)}
            </sprite>
            {i % 4 === 0 && (
              <sprite position={[px, py - 0.05, z + 0.17]} scale={[s * 0.22, s * 0.4, 1]}>
                {addMat(amount * (1 - life) * 0.8, "#ffd08a")}
              </sprite>
            )}
          </React.Fragment>
        );
      })}
    </group>
  );
};

// embers drifting up in a column
export const Embers3: React.FC<{ f: number; at: V3; w?: number; h?: number; n?: number; color?: string; amount?: number }> = ({ f, at, w = 1.2, h = 2.4, n = 30, color = "#ff8a3a", amount = 1 }) => {
  if (amount <= 0.01) return null;
  return (
    <group position={at}>
      {Array.from({ length: n }, (_, i) => {
        const life = (((f * (0.008 + rnd(i, 4) * 0.01) + rnd(i, 5)) % 1) + 1) % 1;
        const x = (rnd(i, 1) - 0.5) * w + Math.sin(f * 0.05 + i) * 0.08;
        const y = life * h;
        const s = 0.035 + rnd(i, 2) * 0.04;
        return (
          <sprite key={i} position={[x, y, (rnd(i, 3) - 0.5) * 0.6]} scale={[s, s, 1]}>
            {addMat(amount * Math.sin(life * Math.PI) * 0.95, color)}
          </sprite>
        );
      })}
    </group>
  );
};

// faint smoke wisps rising from a point (sun burn: subtle, no gore)
export const Wisps: React.FC<{ f: number; at: V3; amount: number; color?: string }> = ({ f, at, amount, color = "#d8d0c8" }) => {
  if (amount <= 0.01) return null;
  return (
    <group position={at}>
      {Array.from({ length: 10 }, (_, i) => {
        const life = (((f * 0.03 + i * 0.1) % 1) + 1) % 1;
        const s = 0.08 + life * 0.25;
        return (
          <sprite key={i} position={[Math.sin(i * 2.1 + f * 0.04) * 0.08 * life, life * 0.6, 0.05]} scale={[s, s, 1]}>
            {darkMat(amount * (1 - life) * 0.45, color)}
          </sprite>
        );
      })}
    </group>
  );
};

// ---------------- overlays ----------------
const FONT = "'Inter', 'Segoe UI Black', 'Segoe UI', sans-serif";

export const FanLabel: React.FC<{ until: number }> = ({ until }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const o = interpolate(t, [0, 0.25, until - 0.4, until], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 150, height: "auto", opacity: o }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: 6, color: "#f4efe6", background: "rgba(10,8,8,0.55)", padding: "10px 26px", borderRadius: 10, border: "2px solid rgba(255,138,26,0.7)" }}>
        FAN-MADE ALTERNATE TIMELINE
      </div>
    </AbsoluteFill>
  );
};

// the hook title punch: two lines, DEMON in red-orange
export const HookTitle: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t < from || t > to) return null;
  const pop = interpolate(t - from, [0, 0.08, 0.18], [1.35, 0.94, 1], { extrapolateRight: "clamp" });
  const o = interpolate(t, [to - 0.2, to], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shake = t - from < 0.25 ? Math.sin(t * 90) * 6 : 0;
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 300, height: "auto", opacity: o }}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 112,
          lineHeight: 1.02,
          textAlign: "center",
          color: "white",
          WebkitTextStroke: "20px #120a08",
          paintOrder: "stroke fill",
          transform: `translateX(${shake}px) scale(${pop}) rotate(-3deg)`,
        }}
      >
        RENGOKU
        <br />
        BECAME A <span style={{ color: "#ff3b1f" }}>DEMON?</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- subtitles ----------------
// bold white, keywords colored, 1–3 words at a time, never more than 2 lines
export type VoiceLine3 = { at: number; words: Word[] };
const clean = (w: string) => w.replace(/[.,!?;:…"“”]/g, "");
const key = (w: string) => clean(w).toLowerCase().replace(/'s$/, "");
export const KEYWORDS: Record<string, string> = {
  demon: "#ff3b1f",
  muzan: "#ff3b1f",
  kill: "#ff2a2a",
  boy: "#ff2a2a",
  immortal: "#ff8a1a",
  promise: "#ffd23a",
  rengoku: "#ffb21f",
  akaza: "#ff6fb0",
  sun: "#ffd23a",
  flames: "#ff8a1a",
  nightmare: "#ff3b1f",
};
type Chunk = { words: string[]; start: number; end: number };
export const chunks3 = (lines: VoiceLine3[], maxWords = 3): Chunk[] => {
  const out: Chunk[] = [];
  for (const line of lines) {
    let cur: Word[] = [];
    const flush = () => {
      if (!cur.length) return;
      out.push({ words: cur.map((w) => clean(w.w)), start: line.at + cur[0].start, end: line.at + cur[cur.length - 1].end });
      cur = [];
    };
    for (const w of line.words) {
      cur.push(w);
      if (cur.length >= maxWords || /[.,!?;:…]$/.test(w.w)) flush();
    }
    flush();
  }
  return out.map((c, i) => ({ ...c, end: i + 1 < out.length ? Math.min(out[i + 1].start, c.end + 0.5) : c.end + 0.4 }));
};
export const Captions3: React.FC<{ lines: VoiceLine3[]; top: (t: number) => string; maxWords?: number }> = ({ lines, top, maxWords = 3 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const c = chunks3(lines, maxWords).find((k) => t >= k.start && t < k.end);
  if (!c) return null;
  const pop = interpolate(t - c.start, [0, 0.07, 0.14], [0.82, 1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", top: top(t), height: "auto" }}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 88,
          lineHeight: 1.1,
          maxWidth: 940,
          WebkitTextStroke: "16px #111",
          paintOrder: "stroke fill",
          textAlign: "center",
          transform: `scale(${pop})`,
          textTransform: "uppercase",
        }}
      >
        {c.words.map((w, i) => (
          <span key={i} style={{ color: KEYWORDS[key(w)] ?? "white" }}>
            {i > 0 ? " " : ""}
            {w}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Close-up framing helper: put the camera `dist` in front of point p (a head or the eyes),
// offset sideways by dx for a three-quarter view, and push in by `push` over the shot.
// Chibi heads are big, so an ECU of the eyes wants ~2.0 at fov 30 and a head CU ~2.9 at fov 36.
export const closeOn = (p: V3, dist: number, opts: { dx?: number; dy?: number; push?: number; fov?: number; ly?: number; lx?: number } = {}) => {
  const { dx = 0, dy = 0, push = 0.25, fov = 34, ly = 0, lx = 0 } = opts;
  const look: V3 = [p[0] + lx, p[1] + ly, p[2]];
  return {
    cam: [p[0] + lx + dx, p[1] + ly + dy, p[2] + dist] as V3,
    camTo: [p[0] + lx + dx * 0.85, p[1] + ly + dy, p[2] + dist - push] as V3,
    look,
    fov,
  };
};
