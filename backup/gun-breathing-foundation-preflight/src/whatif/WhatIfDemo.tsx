import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import timingEn from "./timing-en.json";
import timingVi from "./timing.json";
import { ShotFlip, ShotNezuko, ShotTraining, ShotTurn } from "./WhatIfShots";
import { VoiceLine, WordCaptions } from "./WordCaptions";

// 10-second test of "WHAT IF: Tanjiro became the demon instead of Nezuko?"
// in two languages: lines 1–2 read by VieNeu-TTS v3 Turbo (Vietnamese: voice
// "Hải Đăng"; English: voice "Adam" at 1.15× tempo), cut to the words.
// Every cue comes from timing*.json (tts/align.py), so re-generating the
// voice re-times the edit.

export const WHATIF_FPS = 30;
const fps = WHATIF_FPS;

export type WhatIfLang = "vi" | "en";

const LANGS = {
  vi: {
    voiceDir: "voice/whatif",
    timing: timingVi,
    // cue words: Tanjiro turns / heart over Nezuko / wide shot / world flips / Giyu points / Nezuko suits up
    cues: { turn: "quỷ", nezuko: "Nezuko", wide: "toàn", flip: "đảo", giyu: "Giyu", slayer: "kiếm" },
    highlight: ["Muzan", "Tanjiro", "quỷ", "Nezuko", "đảo", "ngược", "Giyu", "kiếm", "sĩ", "diệt"],
  },
  en: {
    voiceDir: "voice/whatif-en",
    timing: timingEn,
    cues: { turn: "demon", nezuko: "Nezuko", wide: "the", flip: "flipped", giyu: "Giyu", slayer: "demon" },
    highlight: ["Muzan", "Tanjiro", "demon", "Nezuko", "flipped", "upside", "down", "Giyu", "slayer"],
  },
};

// Everything the edit needs for one language, in frames.
export const whatIfPlan = (lang: WhatIfLang) => {
  const cfg = LANGS[lang];
  const l1 = cfg.timing[0];
  const l2 = cfg.timing[1];
  const l2At = l1.duration + 0.3; // a short breath between the lines
  const lines: VoiceLine[] = [
    { at: 0, words: l1.words },
    { at: l2At, words: l2.words },
  ];
  // frame where the first word of a line starting with `word` begins
  const cue = (line: number, word: string) => {
    const l = lines[line];
    const w = l.words.find((x) => x.w.toLowerCase().startsWith(word.toLowerCase()));
    if (!w) throw new Error(`no word "${word}" in line ${line + 1} (${lang})`);
    return Math.round((l.at + w.start) * fps);
  };
  const turn = cue(0, cfg.cues.turn);
  const L2 = Math.round(l2At * fps);
  const A = { from: 0, to: turn + 12 };
  const B1 = { from: A.to, to: cue(0, cfg.cues.wide) };
  const B2 = { from: B1.to, to: L2 };
  const C = { from: L2, to: Math.round((l2At + l2.duration + 0.45) * fps) };
  return {
    cfg,
    lines,
    L2,
    A,
    B1,
    B2,
    C,
    TURN: turn,
    NEZUKO: cue(0, cfg.cues.nezuko),
    FLIP: cue(0, cfg.cues.flip),
    GIYU: cue(1, cfg.cues.giyu),
    SLAYER: cue(1, cfg.cues.slayer),
    frames: C.to,
  };
};

// Motion-smear on a cut (the frame stretches, blurs and brightens)
const Streak: React.FC<{ dur: number; intro?: number; outro?: number; children: React.ReactNode }> = ({
  dur,
  intro = 0,
  outro = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const kIn = intro ? interpolate(frame, [0, intro], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const kOut = outro ? interpolate(frame, [dur - outro, dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const k = Math.max(kIn, kOut);
  return (
    <AbsoluteFill
      style={{
        transform: `scaleY(${1 + k * 0.6})`,
        filter: k > 0 ? `blur(${k * 16}px) brightness(${1 + k * 0.7})` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// Full-frame color flash peaking at `at`
const Flash: React.FC<{ at: number; color: string; peak?: number; len?: number }> = ({ at, color, peak = 0.75, len = 9 }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [at - 1, at, at + len], [0, peak, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return o > 0 ? <AbsoluteFill style={{ backgroundColor: color, opacity: o, mixBlendMode: "screen" }} /> : null;
};

const shot = (s: { from: number; to: number }) => ({ from: s.from, durationInFrames: s.to - s.from });

export const WhatIfDemo: React.FC<{ lang: WhatIfLang }> = ({ lang }) => {
  const p = whatIfPlan(lang);
  const { A, B1, B2, C, L2, TURN, NEZUKO, FLIP, GIYU, SLAYER } = p;
  // Effects sit under the voice (−6 to −10 dB), on the picture events.
  const sfx: { at: number; file: string; volume: number }[] = [
    { at: TURN, file: "slam", volume: 0.55 }, // Tanjiro turns
    { at: TURN, file: "rumble", volume: 0.45 },
    { at: NEZUKO, file: "pop", volume: 0.4 }, // heart over Nezuko
    { at: FLIP - 4, file: "whoosh", volume: 0.5 }, // world flips
    { at: L2 - 6, file: "whoosh", volume: 0.4 }, // smear cut
    { at: GIYU, file: "pop", volume: 0.35 },
    { at: SLAYER, file: "ding", volume: 0.45 }, // Nezuko the slayer
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b24" }}>
      <Sequence {...shot(A)} name="A – Muzan turns Tanjiro">
        <ShotTurn frames={A.to - A.from} turnAt={TURN - A.from} />
      </Sequence>
      <Sequence {...shot(B1)} name="B1 – Nezuko stays human">
        <ShotNezuko frames={B1.to - B1.from} heartAt={NEZUKO - B1.from} />
      </Sequence>
      <Sequence {...shot(B2)} name="B2 – the story flips">
        <Streak dur={B2.to - B2.from} outro={5}>
          <ShotFlip frames={B2.to - B2.from} flipAt={FLIP - B2.from} />
        </Streak>
      </Sequence>
      <Sequence {...shot(C)} name="C – Giyu takes Nezuko">
        <Streak dur={C.to - C.from} intro={7}>
          <ShotTraining frames={C.to - C.from} pointAt={GIYU - C.from} slayerAt={SLAYER - C.from} />
        </Streak>
      </Sequence>

      <Flash at={TURN} color="#ff1830" peak={0.8} len={10} />
      <Flash at={SLAYER} color="#ffffff" peak={0.6} len={8} />

      <WordCaptions lines={p.lines} highlight={p.cfg.highlight} />

      <Sequence from={0} name="voice L01" layout="none">
        <Audio src={staticFile(`${p.cfg.voiceDir}/L01.wav`)} />
      </Sequence>
      <Sequence from={L2} name="voice L02" layout="none">
        <Audio src={staticFile(`${p.cfg.voiceDir}/L02.wav`)} />
      </Sequence>
      {sfx.map((s, i) => (
        <Sequence key={i} from={s.at} name={`sfx ${s.file}`} layout="none">
          <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
