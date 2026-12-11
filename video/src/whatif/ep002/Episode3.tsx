import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { B } from "../v2/kit2";
import { Captions3, Cue3, FanLabel, LINE3, Sfx3 } from "./kit3";
import { L1, L2, L3, L4, S1_LEN, S1_SFX, S2_LEN, S2_SFX, S3_LEN, S3_SFX, Seq01, Seq02, Seq03 } from "./s123";
import { L5, L6, L7, L8, S4_LEN, S4_SFX, S5_LEN, S5_SFX, Seq04, Seq05 } from "./s45";
import { L11, L9, S6_LEN, S6_SFX, Seq06 } from "./s6";
import { L12, L13, L14, L15, S7_LEN, S7_SFX, S8_LEN, S8_SFX, Seq07, Seq08 } from "./s78";
import { L16, S9_LEN, S9_SFX, Seq09 } from "./s9outro";

// WHAT IF EP002 "The Fallen Flame" — What if Rengoku accepted Akaza's offer?
// Fan-made alternate timeline. 1080×1920, 30 fps. Each sequence runs on its
// own clock (beats of 1/30 s); `vo` lists the VO lines that start inside it
// (beats, sequence-local). Music: Epidemic Sound beds under the VO (ducked).

type SeqDef = { id: string; name: string; len: number; C: React.FC; vo: [number, number][]; sfx: Cue3[]; amb: [string, number] };
export const SEQS3: SeqDef[] = [
  { id: "01", name: "01 hook", len: S1_LEN, C: Seq01, vo: [[1, L1]], sfx: S1_SFX, amb: ["es/forest_night", 0.4] },
  { id: "02", name: "02 decision", len: S2_LEN, C: Seq02, vo: [[2, L2], [3, L3]], sfx: S2_SFX, amb: ["es/forest_night", 0.5] },
  { id: "03", name: "03 transformation", len: S3_LEN, C: Seq03, vo: [[4, L4]], sfx: S3_SFX, amb: ["es/es2_wind_grass", 0.3] },
  { id: "04", name: "04 Muzan's command", len: S4_LEN, C: Seq04, vo: [[5, L5], [6, L6]], sfx: S4_SFX, amb: ["sfx/room_loop", 0.35] },
  { id: "05", name: "05 betrayal", len: S5_LEN, C: Seq05, vo: [[7, L7], [8, L8]], sfx: S5_SFX, amb: ["es/forest_night", 0.45] },
  { id: "06", name: "06 rematch", len: S6_LEN, C: Seq06, vo: [[9, L9], [11, L11]], sfx: S6_SFX, amb: ["es/forest_night", 0.3] },
  { id: "07", name: "07 price of power", len: S7_LEN, C: Seq07, vo: [[12, L12]], sfx: S7_SFX, amb: ["es/es2_dawn", 0.4] },
  { id: "08", name: "08 final twist", len: S8_LEN, C: Seq08, vo: [[13, L13], [14, L14], [15, L15]], sfx: S8_SFX, amb: ["es/es2_dawn", 0.3] },
  { id: "09", name: "09 signature outro", len: S9_LEN, C: Seq09, vo: [[16, L16]], sfx: S9_SFX, amb: ["es/es2_wind_grass", 0.12] },
];

// music beds on the episode clock (beats): file, start, end, offset into the file (s), level
type Bed = { file: string; from: number; to: number; offset: number; vol: number; fadeIn: number; fadeOut: number };
const seqStart = (seqs: SeqDef[], i: number) => seqs.slice(0, i).reduce((a, s) => a + s.len, 0);
const beatOf = (id: string) => {
  const i = SEQS3.findIndex((s) => s.id === id);
  return i < 0 ? 0 : seqStart(SEQS3, i);
};
const total = SEQS3.reduce((a, s) => a + s.len, 0);
// one Epidemic track per scene, cut to the scene (public/es/m_sN.wav starts
// PRE beats before the scene); neighbours overlap by ~1 s and crossfade.
const PRE = 15;
const BED_VOL: Record<string, number> = { "01": 0.75, "02": 0.65, "03": 0.65, "04": 0.7, "05": 0.7, "06": 0.7, "07": 0.65 };
const BEDS: Bed[] = [
  ...SEQS3.filter((s) => BED_VOL[s.id]).map((s) => {
    const a = beatOf(s.id);
    return { file: `es/m_s${Number(s.id)}`, from: Math.max(0, a - PRE), to: Math.min(total, a + s.len + 15), offset: a < PRE ? PRE / B : 0, vol: BED_VOL[s.id], fadeIn: 10, fadeOut: 14 };
  }),
  { file: "es/piano", from: beatOf("08") - PRE, to: total, offset: 0, vol: 0.6, fadeIn: 20, fadeOut: 20 },
];

export const pick = (only?: string) => (only ? SEQS3.filter((s) => s.id === only) : SEQS3);
export const beatsOf = (only?: string) => pick(only).reduce((a, s) => a + s.len, 0);

// L06 is a cold whisper: it measures about 5 dB under the other lines, so lift it.
const VO_GAIN: Record<number, number> = { 6: 1.6 };
const HUSH = 0.4; // music beds under the voice
const AMB_HUSH = 0.55; // ambience under the voice
// the outro's "What If." is shown as the burning title, not as a caption
const OUTRO_LINE = 16;
const SFX_HUSH = 0.6; // effects under the voice (on top of their own cue levels)

export const Episode3: React.FC<{ only?: string; captions?: boolean }> = ({ only, captions = true }) => {
  const { fps } = useVideoConfig();
  const fr = (beats: number) => Math.round((beats * fps) / B);
  const seqs = pick(only);
  const base = only ? beatOf(only) : 0; // episode beat at frame 0
  const len = beatsOf(only);
  const vo = seqs.flatMap((s, i) => s.vo.map(([line, b]) => ({ line, at: (seqStart(seqs, i) + b) / B })));
  const span = vo.map(({ line, at }) => [at, at + LINE3(line).duration]);
  // smooth duck: down over 0.15 s just before a line, back up over 0.3 s after it
  const under = (sec: number) => Math.max(0, ...span.map(([a, b]) => Math.max(0, Math.min(1, (sec - (a - 0.2)) / 0.15, (b + 0.35 - sec) / 0.3))));
  const duckTo = (level: number) => (sec: number) => 1 - (1 - level) * under(sec);
  const duck = duckTo(HUSH);
  const duckAmb = duckTo(AMB_HUSH);
  const duckSfx = duckTo(SFX_HUSH);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {seqs.map((s, i) => (
        <Sequence key={s.id} from={fr(seqStart(seqs, i))} durationInFrames={fr(seqStart(seqs, i) + s.len) - fr(seqStart(seqs, i))} name={s.name}>
          <s.C />
          <Sfx3 list={s.sfx} gain={(f) => duckSfx((fr(seqStart(seqs, i)) + f) / fps)} />
          <Audio
            src={staticFile(`${s.amb[0]}.wav`)}
            loop
            volume={(f) => s.amb[1] * duckAmb((fr(seqStart(seqs, i)) + f) / fps) * interpolate(f, [0, 6, fr(s.len) - 6, fr(s.len)], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        </Sequence>
      ))}
      {BEDS.map((m) => {
        const a = Math.max(m.from, base) - base;
        const b = Math.min(m.to, base + len) - base;
        if (b <= a || m.to - m.from < 8) return null;
        const skip = m.offset * fps + fr(Math.max(0, base - m.from));
        return (
          <Sequence key={m.file} from={fr(a)} durationInFrames={fr(b - a)} layout="none" name={`music ${m.file}`}>
            <Audio
              src={staticFile(`${m.file}.wav`)}
              startFrom={skip}
              volume={(f) => {
                const g = fr(a) + f; // frame in this render
                const e = fr(base) + g; // episode frame
                const fi = Math.min(m.fadeIn, (m.to - m.from) / 2 - 1);
                const fo = Math.min(m.fadeOut, (m.to - m.from) / 2 - 1);
                return m.vol * duck(g / fps) * interpolate(e, [fr(m.from), fr(m.from + fi), fr(m.to - fo), fr(m.to)], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              }}
            />
          </Sequence>
        );
      })}
      {vo.map(({ line, at }) => (
        <Sequence key={line} from={Math.round(at * fps)} layout="none" name={`VO ${line}`}>
          <Audio src={staticFile(`voice/ep002/L${String(line).padStart(2, "0")}.wav`)} volume={VO_GAIN[line] ?? 1} />
        </Sequence>
      ))}
      {captions && <Captions3 lines={vo.map(({ line, at }) => ({ at, words: LINE3(line).words.filter((w) => !(line === OUTRO_LINE && /^(what|if)/i.test(w.w))) }))} top={() => "70%"} />}
      {!only && <FanLabel until={2.6} />}
    </AbsoluteFill>
  );
};
