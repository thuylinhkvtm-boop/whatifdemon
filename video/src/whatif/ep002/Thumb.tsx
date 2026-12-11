import React from "react";
import { AbsoluteFill, Freeze } from "remotion";
import { Episode3 } from "./Episode3";

// Cover / thumbnail for TikTok and YouTube Shorts (1080×1920). A frozen frame of
// the episode (frame 612: demon Rengoku, eyes lit, no captions) under the hook title
// and the WHAT IF mark. Props: only (one sequence id), frame, titleTop.
// The title sits above the eyes; a 3:4 profile-grid crop may trim the small WHAT IF line.
const FONT = "'Inter', 'Segoe UI Black', 'Segoe UI', sans-serif";
const stroke = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px #120a08`, paintOrder: "stroke fill" });

export const FallenFlameThumb: React.FC<{ only?: string; frame?: number; titleTop?: number }> = ({ only, frame = 612, titleTop = 170 }) => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Freeze frame={frame}>
      <Episode3 only={only} captions={false} />
    </Freeze>
    {/* darken top and bottom so the words read on a phone */}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 34%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.85) 100%)" }} />
    <AbsoluteFill style={{ alignItems: "center", top: titleTop, height: "auto" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, letterSpacing: 4, color: "#fff4e0", ...stroke(12) }}>
        WHAT IF<span style={{ color: "#ff5a12" }}>…?</span>
      </div>
      <div style={{ marginTop: 6, fontFamily: FONT, fontWeight: 900, fontSize: 136, lineHeight: 1.0, textAlign: "center", color: "white", transform: "rotate(-3deg)", ...stroke(24) }}>
        RENGOKU
        <br />
        BECAME A
        <br />
        <span style={{ color: "#ff3b1f", fontSize: 170 }}>DEMON?</span>
      </div>
    </AbsoluteFill>
    <AbsoluteFill style={{ alignItems: "center", top: 1500, height: "auto" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 60, color: "#ffb24a", textAlign: "center", ...stroke(12) }}>He said YES to Akaza</div>
      <div style={{ marginTop: 24, fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: "#f4efe6", background: "rgba(10,8,8,0.6)", padding: "8px 22px", borderRadius: 10, border: "2px solid rgba(255,138,26,0.7)" }}>
        FAN-MADE ALTERNATE TIMELINE
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
