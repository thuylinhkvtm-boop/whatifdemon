import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

// Ricks-style subtitles timed to the real voice: 1–2 words at a time from
// Whisper word timestamps (see tts/align.py), white with a thick black
// outline, keywords in yellow. Uses Segoe UI Black, which has every
// Vietnamese glyph (Arial Black does not).

export type TimedWord = { w: string; start: number; end: number };
export type VoiceLine = { at: number; words: TimedWord[] };

type Chunk = { text: string; start: number; end: number };

const clean = (w: string) => w.replace(/[.,!?;:…"“”]/g, "");
const key = (w: string) => clean(w).toLowerCase().normalize("NFC");

export const toWordChunks = (lines: VoiceLine[], maxWords = 2): Chunk[] => {
  const out: Chunk[] = [];
  for (const line of lines) {
    let cur: TimedWord[] = [];
    const flush = () => {
      if (!cur.length) return;
      out.push({ text: cur.map((w) => clean(w.w)).join(" "), start: line.at + cur[0].start, end: line.at + cur[cur.length - 1].end });
      cur = [];
    };
    for (const w of line.words) {
      cur.push(w);
      if (cur.length >= maxWords || /[.,!?;:]$/.test(w.w)) flush();
    }
    flush();
  }
  // each chunk stays up until the next one starts (or a beat after its end)
  return out.map((c, i) => ({ ...c, end: i + 1 < out.length ? Math.min(out[i + 1].start, c.end + 0.6) : c.end + 0.4 }));
};

export const WordCaptions: React.FC<{ lines: VoiceLine[]; highlight?: string[]; top?: string; maxWords?: number }> = ({
  lines,
  highlight = [],
  top = "53%",
  maxWords = 2,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const chunk = toWordChunks(lines, maxWords).find((c) => t >= c.start && t < c.end);
  if (!chunk) return null;
  const hot = new Set(highlight.map((h) => h.toLowerCase().normalize("NFC")));
  const pop = interpolate(t - chunk.start, [0, 0.07, 0.14], [0.82, 1.08, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ alignItems: "center", top, height: "auto" }}>
      <div
        style={{
          fontFamily: "'Segoe UI Black', 'Segoe UI', sans-serif",
          fontWeight: 900,
          fontSize: 96,
          lineHeight: 1.15,
          WebkitTextStroke: "18px #141414",
          paintOrder: "stroke fill",
          textAlign: "center",
          padding: "0 60px",
          transform: `scale(${pop})`,
        }}
      >
        {chunk.text.split(" ").map((w, i) => (
          <span key={i} style={{ color: hot.has(key(w)) ? "#ffd23a" : "white" }}>
            {i > 0 ? " " : ""}
            {w}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
