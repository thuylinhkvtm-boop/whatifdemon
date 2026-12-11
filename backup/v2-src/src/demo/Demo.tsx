import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, Line } from "./Captions";
import { Shot3 } from "./shots/RailShot";
import { Shot1, Shot2 } from "./shots/TownShots";

// Demo: shots 1–3 of kich-ban/shotlist.md (L1–L3), about 8 seconds.
// Timings come from the word count at 3.5 words/s until a real voice-over exists.

export const FPS = 30;
const S1 = { from: 0, dur: 87 };
const S2 = { from: 87, dur: 78 };
const S3 = { from: 165, dur: 75 };
export const DEMO_FRAMES = S3.from + S3.dur;

const LINES: Line[] = [
  { text: "In this town, every Demon Slayer gets one extra life.", start: 0, end: 2.9 },
  { text: "But Rengoku used his before the fight even began.", start: 2.9, end: 5.5 },
  { text: "That night, our train went off the tracks.", start: 5.5, end: 7.8 },
];

// Motion-smear transition: the frame stretches, blurs and brightens
const Streak: React.FC<{ dur: number; outro?: number; intro?: number; children: React.ReactNode }> = ({
  dur,
  outro = 0,
  intro = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const kOut = outro ? interpolate(frame, [dur - outro, dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const kIn = intro ? interpolate(frame, [0, intro], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const k = Math.max(kOut, kIn);
  return (
    <AbsoluteFill
      style={{
        transform: `scaleY(${1 + k * 0.6})`,
        filter: k > 0 ? `blur(${k * 16}px) brightness(${1 + k * 0.7}) saturate(${1 + k})` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Demo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b0d1a" }}>
    <Sequence from={S1.from} durationInFrames={S1.dur} name="Shot 1 – lineup">
      <Shot1 frames={S1.dur} popAt={67} />
    </Sequence>
    <Sequence from={S2.from} durationInFrames={S2.dur} name="Shot 2 – Rengoku">
      <Streak dur={S2.dur} outro={5}>
        <Shot2 frames={S2.dur} crossAt={20} />
      </Streak>
    </Sequence>
    <Sequence from={S3.from} durationInFrames={S3.dur} name="Shot 3 – derail">
      <Streak dur={S3.dur} intro={7}>
        <Shot3 frames={S3.dur} derailAt={36} />
      </Streak>
    </Sequence>
    <Captions lines={LINES} highlight={["extra", "life", "tracks"]} />
    <Sfx />
  </AbsoluteFill>
);

// Sound effects placed like the reference: a ding on keywords, hits on
// events. Synthesized files live in public/sfx/.
const SFX: { at: number; file: string; volume: number; dur?: number }[] = [
  { at: 67, file: "ding", volume: 0.7 }, // "extra life" — hearts bounce
  { at: S2.from + 20, file: "slam", volume: 0.9 }, // red X lands
  { at: S2.from + 20, file: "pop", volume: 0.6 },
  { at: S3.from - 6, file: "whoosh", volume: 0.8 }, // streak transition
  { at: S3.from, file: "rumble", volume: 0.6 }, // train on the rails
  { at: S3.from + 36, file: "screech", volume: 0.55 }, // wheels leave the track
  { at: S3.from + 50, file: "slam", volume: 0.8 },
];

const Sfx: React.FC = () => (
  <>
    {SFX.map((s, i) => (
      <Sequence key={i} from={s.at} name={`sfx ${s.file}`} layout="none">
        <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume} />
      </Sequence>
    ))}
  </>
);
