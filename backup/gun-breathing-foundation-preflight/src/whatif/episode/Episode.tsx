import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { AKAZA_HIT_FRAMES, AkazaHit } from "../preview/AkazaHit";
import { Seg01, Seg02, Seg03, Seg04, SEG1, SEG2, SEG3, SEG4 } from "./Seg01to04";
import { Seg07, Seg08, Seg09, SEG7, SEG8, SEG9 } from "./Seg07to09";
import { Seg10, Seg11, Seg12, SEG10, SEG11, SEG12 } from "./Seg10to12";

// WHAT IF: Tanjiro became the demon instead of Nezuko — full episode.
// Segments follow the locked VO line by line; lines 5–6 are the approved
// preview. A fictional timeline, not canon.

type Seg = { name: string; frames: number; C: React.FC };
export const SEGMENTS: Seg[] = [
  { name: "L01 Muzan turns Tanjiro", frames: SEG1, C: Seg01 },
  { name: "L02 Giyu takes Nezuko", frames: SEG2, C: Seg02 },
  { name: "L03 regen / strength / smell", frames: SEG3, C: Seg03 },
  { name: "L04 hidden demon", frames: SEG4, C: Seg04 },
  { name: "L05–06 Akaza (preview)", frames: AKAZA_HIT_FRAMES, C: AkazaHit },
  { name: "L07 Blood Art + Sun Breathing", frames: SEG7, C: Seg07 },
  { name: "L08 Muzan's curse", frames: SEG8, C: Seg08 },
  { name: "L09 Tamayo cuts it", frames: SEG9, C: Seg09 },
  { name: "L10 the sun", frames: SEG10, C: Seg10 },
  { name: "L11 Muzan watches", frames: SEG11, C: Seg11 },
  { name: "L12 hunger", frames: SEG12, C: Seg12 },
];

export const EPISODE_FRAMES = SEGMENTS.reduce((a, s) => a + s.frames, 0);
export const segmentStart = (i: number) => SEGMENTS.slice(0, i).reduce((a, s) => a + s.frames, 0);

export const Episode: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {SEGMENTS.map((s) => {
        const from = at;
        at += s.frames;
        return (
          <Sequence key={s.name} from={from} durationInFrames={s.frames} name={s.name}>
            <s.C />
          </Sequence>
        );
      })}
      {/* original score, kept low under the voice */}
      <Audio src={staticFile("sfx/score.wav")} volume={(f) => (f > EPISODE_FRAMES - 10 ? 0 : 0.16)} />
    </AbsoluteFill>
  );
};
