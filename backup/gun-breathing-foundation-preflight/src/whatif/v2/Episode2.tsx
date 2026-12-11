import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import timing from "../timing_v13.json";
import { WordCaptions } from "../WordCaptions";
import { B, Sfx, type Cue } from "./kit2";
import { S1_LEN, S1_SFX, S2_LEN, S2_SFX, Seq01, Seq02 } from "./s12";
import { L3, L5, L6, S3_LEN, S3_SFX, S4_LEN, S4_SFX, Seq03, Seq04 } from "./s34";
import { L7, L8, S5_LEN, S5_SFX, Seq05 } from "./s5";
import { L13, S6_LEN, S6_SFX, S7_LEN, S7_SFX, S8_LEN, S8_SFX, Seq06, Seq07, Seq08 } from "./s678";

// WHAT IF EP001 V2 — English (Joel via Vibi/ElevenLabs), 30 fps.
// Each sequence runs on its own clock (beats of 1/30 s); `vo` lists the
// VO lines that start inside it (beats, sequence-local).

// `sfx` = hard effects, `amb` = ambience bed (looped, ducked under the VO). No music.
type SeqDef = { name: string; len: number; C: React.FC; vo: [number, number][]; sfx: Cue[]; amb: [string, number] };
export const SEQS: SeqDef[] = [
  { name: "01 transformation", len: S1_LEN, C: Seq01, vo: [[1, 0]], sfx: S1_SFX, amb: ["wind_loop", 0.35] },
  { name: "02 reversed destiny", len: S2_LEN, C: Seq02, vo: [[2, 0]], sfx: S2_SFX, amb: ["forest_loop", 0.5] },
  { name: "03 demon hunting", len: S3_LEN, C: Seq03, vo: [[3, L3]], sfx: S3_SFX, amb: ["wind_loop", 0.3] },
  { name: "04 Akaza attacks", len: S4_LEN, C: Seq04, vo: [[4, 0], [5, L5], [6, L6]], sfx: S4_SFX, amb: ["forest_loop", 0.45] },
  { name: "05 Blood Demon Art", len: S5_LEN, C: Seq05, vo: [[7, L7], [8, L8]], sfx: S5_SFX, amb: ["forest_loop", 0.45] },
  { name: "06 Muzan's curse", len: S6_LEN, C: Seq06, vo: [[9, 0], [10, 138]], sfx: S6_SFX, amb: ["room_loop", 0.4] },
  { name: "07 sunlight", len: S7_LEN, C: Seq07, vo: [[11, 0]], sfx: S7_SFX, amb: ["wind_loop", 0.25] },
  { name: "08 the hunter", len: S8_LEN, C: Seq08, vo: [[12, 0], [13, L13]], sfx: S8_SFX, amb: ["room_loop", 0.35] },
];

export const EP2_BEATS = SEQS.reduce((a, s) => a + s.len, 0);
export const seqStart = (i: number) => SEQS.slice(0, i).reduce((a, s) => a + s.len, 0);

// absolute VO starts (seconds)
export const VO_AT: { line: number; at: number }[] = SEQS.flatMap((s, i) => s.vo.map(([line, b]) => ({ line, at: (seqStart(i) + b) / B })));

// VO spans (seconds) for ducking the beds
const VO_SPAN = VO_AT.map(({ line, at }) => [at, at + timing[line - 1].words[timing[line - 1].words.length - 1].end + 0.2]);
const duck = (sec: number) => (VO_SPAN.some(([a, b]) => sec > a - 0.15 && sec < b) ? 0.5 : 1);

const HOT = ["demon", "demons", "akaza", "akaza's", "regenerating", "blood", "art", "sun", "breathing", "sunlight", "immortality", "curse", "mugen"];

export const Episode2: React.FC = () => {
  const { fps } = useVideoConfig();
  const fr = (beats: number) => Math.round((beats * fps) / B);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {SEQS.map((s, i) => (
        <Sequence key={s.name} from={fr(seqStart(i))} durationInFrames={fr(seqStart(i) + s.len) - fr(seqStart(i))} name={s.name}>
          <s.C />
          <Sfx list={s.sfx} />
          <Audio
            src={staticFile(`sfx/${s.amb[0]}.wav`)}
            loop
            volume={(f) => s.amb[1] * duck((fr(seqStart(i)) + f) / fps) * interpolate(f, [0, 6, fr(s.len) - 6, fr(s.len)], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        </Sequence>
      ))}
      {VO_AT.map(({ line, at }) => (
        <Sequence key={line} from={Math.round(at * fps)} layout="none" name={`VO ${line}`}>
          <Audio src={staticFile(`voice/v13/L${String(line).padStart(2, "0")}.wav`)} />
        </Sequence>
      ))}
      <WordCaptions lines={VO_AT.map(({ line, at }) => ({ at, words: timing[line - 1].words }))} highlight={HOT} top="64%" maxWords={3} />
    </AbsoluteFill>
  );
};
