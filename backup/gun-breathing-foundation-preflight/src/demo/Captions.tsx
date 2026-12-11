import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

// Ricks Clips subtitles: 1–2 words at a time, white with a thick black
// outline, centered at ~55% of the frame height, hard cuts in and out.

export type Line = { text: string; start: number; end: number };
type Chunk = { text: string; start: number; end: number };

const SHORT = 3; // a word this short joins the next word in one chunk

export const toChunks = (lines: Line[]): Chunk[] => {
  const out: Chunk[] = [];
  for (const line of lines) {
    const words = line.text.split(/\s+/).filter(Boolean);
    const groups: string[] = [];
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      if (w.replace(/\W/g, "").length <= SHORT && i + 1 < words.length) {
        groups.push(`${w} ${words[i + 1]}`);
        i++;
      } else {
        groups.push(w);
      }
    }
    const total = groups.reduce((s, g) => s + g.length + 2, 0);
    let t = line.start;
    for (const g of groups) {
      const d = ((g.length + 2) / total) * (line.end - line.start);
      out.push({ text: g, start: t, end: t + d });
      t += d;
    }
  }
  return out;
};

export const Captions: React.FC<{ lines: Line[]; highlight?: string[] }> = ({ lines, highlight = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const chunk = toChunks(lines).find((c) => t >= c.start && t < c.end);
  if (!chunk) return null;
  const hot = highlight.some((h) => chunk.text.toLowerCase().includes(h));
  return (
    <AbsoluteFill style={{ alignItems: "center", top: "53%", height: "auto" }}>
      <div
        style={{
          fontFamily: "Arial Black, Arial, sans-serif",
          fontWeight: 900,
          fontSize: 92,
          color: hot ? "#ffd23a" : "white",
          WebkitTextStroke: "18px #141414",
          paintOrder: "stroke fill",
          textAlign: "center",
          letterSpacing: 1,
          padding: "0 60px",
        }}
      >
        {chunk.text}
      </div>
    </AbsoluteFill>
  );
};
