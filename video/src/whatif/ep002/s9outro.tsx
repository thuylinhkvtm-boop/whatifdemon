import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { useBeat } from "../../time";
import { cue3, Cue3 } from "./kit3";

// =====================================================================
// SEQUENCE 09 — signature outro (L16 "Every story has another ending.
// This was… What If."). Reusable for every episode: a single ember in the
// dark grows into a small flame, the WHAT IF…? mark burns in on "What If",
// then the flame is snuffed out (this episode is "The Fallen Flame").
// Pure 2D (SVG + CSS), no 3D stage, so it renders fast.
// =====================================================================
export const S9_LEN = 186;
export const L16 = 8;
const IGNITE9 = cue3(16, "story", L16) - 6; // ember becomes a flame
const MARK9 = cue3(16, "What", L16) - 2; // the WHAT IF mark burns in
const OUT9 = S9_LEN - 22; // flame snuffed out
const END9 = S9_LEN - 6; // everything gone

const FONT = "'Inter', 'Segoe UI Black', 'Segoe UI', sans-serif";
const iv = (f: number, a: number[], b: number[], ease?: (t: number) => number) =>
  interpolate(f, a, b, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Flame: React.FC<{ f: number; size: number; snuff: number }> = ({ f, size, snuff }) => {
  if (size <= 0.01) return null;
  const sway = Math.sin(f * 0.21) * 6 + Math.sin(f * 0.53) * 3;
  const flick = 1 + Math.sin(f * 0.9) * 0.05 + Math.sin(f * 1.7) * 0.03;
  const h = 230 * size * flick * (1 - snuff);
  const w = 92 * size * (1 - 0.5 * snuff);
  return (
    <g transform="translate(540 980)">
      <ellipse cx="0" cy="8" rx={w * 1.9} ry={w * 0.5} fill="#ff5a12" opacity={0.18 * size * (1 - snuff)} />
      <path d={`M ${-w} 0 Q ${-w * 1.05} ${-h * 0.55} ${sway} ${-h} Q ${w * 1.05} ${-h * 0.55} ${w} 0 Q 0 ${w * 0.7} ${-w} 0 Z`} fill="url(#outer)" />
      <path d={`M ${-w * 0.55} 0 Q ${-w * 0.6} ${-h * 0.4} ${sway * 0.6} ${-h * 0.68} Q ${w * 0.6} ${-h * 0.4} ${w * 0.55} 0 Q 0 ${w * 0.45} ${-w * 0.55} 0 Z`} fill="url(#inner)" />
      <path d={`M ${-w * 0.22} 0 Q ${-w * 0.25} ${-h * 0.2} ${sway * 0.3} ${-h * 0.36} Q ${w * 0.25} ${-h * 0.2} ${w * 0.22} 0 Z`} fill="#fff1c8" opacity={0.9} />
    </g>
  );
};

export const Seq09: React.FC = () => {
  const f = useBeat();
  const ember = iv(f, [0, IGNITE9], [0.12, 0.25]);
  const grow = iv(f, [IGNITE9, IGNITE9 + 26], [0, 1], Easing.out(Easing.back(1.6)));
  const snuff = iv(f, [OUT9, OUT9 + 8], [0, 1], Easing.in(Easing.quad));
  const size = Math.max(ember, 0.25 + 0.75 * grow);
  const mark = iv(f, [MARK9, MARK9 + 10], [0, 1], Easing.out(Easing.quad));
  const markPop = iv(f, [MARK9, MARK9 + 5, MARK9 + 10], [1.25, 0.96, 1]);
  const fadeAll = iv(f, [END9 - 4, END9], [1, 0]);
  const glow = iv(f, [MARK9, MARK9 + 8, OUT9, OUT9 + 8], [0, 1, 1, 0.15]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill style={{ opacity: fadeAll }}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <defs>
            <radialGradient id="room" cx="50%" cy="51%" r="55%">
              <stop offset="0" stopColor="#5a1a06" stopOpacity={0.55 * size * (1 - snuff)} />
              <stop offset="1" stopColor="#000" stopOpacity={0} />
            </radialGradient>
            <linearGradient id="outer" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#ff3b0a" />
              <stop offset="0.6" stopColor="#ff7a12" />
              <stop offset="1" stopColor="#b3122a" stopOpacity={0.2} />
            </linearGradient>
            <linearGradient id="inner" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#ffb21f" />
              <stop offset="1" stopColor="#ff8a1a" stopOpacity={0.4} />
            </linearGradient>
          </defs>
          <rect width="1080" height="1920" fill="url(#room)" />
          {/* embers rising */}
          {Array.from({ length: 26 }, (_, i) => {
            const life = (((f * (0.008 + rnd(i, 1) * 0.008) + rnd(i, 2)) % 1) + 1) % 1;
            const x = 540 + (rnd(i, 3) - 0.5) * 260 * (0.4 + life) + Math.sin(f * 0.05 + i) * 18;
            const y = 980 - life * 720;
            const a = Math.sin(life * Math.PI) * size * (1 - snuff * 0.7);
            return <circle key={i} cx={x} cy={y} r={2 + rnd(i, 4) * 4} fill="#ffb24a" opacity={a * 0.85} />;
          })}
          <g style={{ filter: "drop-shadow(0 0 30px #ff5a12) drop-shadow(0 0 80px #ff2a00)" }}>
            <Flame f={f} size={size} snuff={snuff} />
          </g>
          {/* smoke after it is snuffed */}
          {snuff > 0 &&
            Array.from({ length: 7 }, (_, i) => {
              const t = iv(f, [OUT9 + i * 1.5, OUT9 + 22 + i * 1.5], [0, 1]);
              return (
                <circle key={i} cx={540 + Math.sin(i * 1.7 + t * 3) * 30 * t} cy={960 - t * 260 - i * 14} r={18 + t * 50} fill="#8a8580" opacity={(1 - t) * 0.22 * snuff} />
              );
            })}
        </svg>
        {/* the signature mark */}
        <AbsoluteFill style={{ alignItems: "center", top: 560, height: "auto", opacity: mark }}>
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 150,
              letterSpacing: 4,
              color: "#fff4e0",
              WebkitTextStroke: "14px #120a08",
              paintOrder: "stroke fill",
              transform: `scale(${markPop})`,
              textShadow: `0 0 ${40 * glow}px rgba(255,110,20,${0.9 * glow})`,
            }}
          >
            WHAT IF<span style={{ color: "#ff5a12" }}>…?</span>
          </div>
          <div style={{ marginTop: 18, fontFamily: FONT, fontWeight: 800, fontSize: 40, letterSpacing: 10, color: "#ffb24a", opacity: iv(f, [MARK9 + 8, MARK9 + 16], [0, 1]) }}>
            EP.002 · THE FALLEN FLAME
          </div>
        </AbsoluteFill>
        <AbsoluteFill style={{ alignItems: "center", top: 1560, height: "auto", opacity: iv(f, [MARK9 + 14, MARK9 + 24], [0, 0.85]) }}>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: "#d8cfc4" }}>FAN-MADE ALTERNATE TIMELINE</div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const S9_SFX: Cue3[] = [
  { at: IGNITE9, file: "es/es2_fireball3", volume: 0.22 },
  { at: MARK9 - 4, file: "es/es2_strings", volume: 0.25 },
  { at: OUT9, file: "sfx/steam", volume: 0.35 },
];
