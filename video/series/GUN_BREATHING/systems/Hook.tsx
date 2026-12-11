import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  B,
  Glow,
  ramp,
  ShotCam,
  Shockwave,
  Sfx,
  Stage,
} from "../../../src/whatif/v2/kit2";
import { WordCaptions } from "../../../src/whatif/WordCaptions";
import forms from "../database/forms.json";
import {
  actors,
  actionX,
  animationLibrary,
  sampleMotion,
  type ActorId,
  type AnimationId,
} from "./actors";
import {
  Arena,
  Energy,
  Performer,
  propsById,
  shotPlan,
  stageGradient,
  transformation,
} from "./stage";
import {
  Challenge,
  CoverTitle,
  RankStamp,
  Stats,
  Tag,
  heavy,
  shadow,
  type Attribute,
} from "./graphics";
import {
  cameras,
  hookBeats,
  rankEffects,
  themes,
  type CameraId,
  type ThemeId,
} from "./presets";
import type { Rank } from "./ranking";

type VoiceLine = {
  src: string;
  at: number;
  duration: number;
  words: { w: string; start: number; end: number }[];
};
export type RankRevealConfig = {
  characterId: ActorId;
  breathingStyleId: string;
  fictionalPropId: keyof typeof propsById;
  rank: Rank;
  overallScore: number;
  attributes: Attribute[];
  themeId: ThemeId;
  signatureFormId: string;
  opponentId?: ActorId;
  durationSeconds: number;
  timing: "early" | "standard";
  narration?: VoiceLine[];
};

export function validateHook(config: RankRevealConfig) {
  const form = forms.find(
    (row) =>
      row.id === config.signatureFormId &&
      row.characterId === config.characterId &&
      row.breathingStyleId === config.breathingStyleId &&
      !row.isUltimate,
  );
  if (
    !Object.hasOwn(actors, config.characterId) ||
    !Object.hasOwn(themes, config.themeId) ||
    !Object.hasOwn(propsById, config.fictionalPropId) ||
    !Object.hasOwn(rankEffects, config.rank) ||
    (config.opponentId && !Object.hasOwn(actors, config.opponentId)) ||
    !form ||
    !Object.hasOwn(animationLibrary, form.animationId) ||
    !Object.hasOwn(cameras, form.cameraPresetId) ||
    !Number.isFinite(config.overallScore) ||
    config.overallScore < 0 ||
    config.overallScore > 100 ||
    !["early", "standard"].includes(config.timing)
  )
    throw new Error("Invalid hook configuration");
  return { form, beats: hookBeats(config.durationSeconds, config.timing) };
}

export function Hook(config: RankRevealConfig) {
  const { fps: frameRate } = useVideoConfig();
  const t = (useCurrentFrame() * B) / frameRate;
  const { form, beats } = validateHook(config);
  const theme = themes[config.themeId],
    fx = rankEffects[config.rank];
  const challenger = t >= beats.challenge;
  const motionId = form.animationId as AnimationId;
  const move = ramp(t, beats.lock, beats.stats + 17, (v) => v);
  const action = t >= beats.lock;
  const freeze = t >= beats.rank && t < beats.rank + 3;
  const pose = action
    ? sampleMotion(
        motionId,
        freeze
          ? ramp(beats.rank, beats.lock, beats.stats + 17, (v) => v)
          : move,
      )
    : t >= beats.transform
      ? sampleMotion("relic-transform", ramp(t, beats.transform, beats.lock))
      : sampleMotion("hero-reveal", ramp(t, 0, beats.transform));
  const energy =
    ramp(t, beats.launch - 8, beats.impact) *
    (1 - ramp(t, beats.impact + 3, beats.stats + 11));
  const x = -0.32 + (action ? actionX(motionId, move) : 0);
  const accent =
    t >= beats.rank && !challenger
      ? 1 - ramp(t, beats.rank, beats.rank + 16)
      : 0;
  const lines = config.narration ?? [];
  const duck = (f: number) =>
    lines.some(
      (line) =>
        f / frameRate >= line.at - 0.12 &&
        f / frameRate < line.at + line.duration + 0.14,
    )
      ? 0.13
      : 0.3;
  const activation =
    config.themeId === "thunder"
      ? form.sfxPresetId
          .split("/")
          .at(-1)!
          .replace(/\.wav$/, "")
      : theme.activation;
  return (
    <AbsoluteFill style={{ backgroundColor: "#101827" }}>
      <Stage bloom={0.55} vignette={0.32}>
        <ShotCam
          f={t}
          shots={shotPlan(beats, fx.push, form.cameraPresetId as CameraId)}
          end={beats.end}
        />
        <Arena
          energy={config.themeId}
          challenge={challenger}
          t={t}
          hit={energy + accent}
          impactAt={beats.impact}
        />
        <Performer
          id={config.characterId}
          x={x}
          pose={pose}
          prop={{ reveal: transformation(t, beats), color: theme.core }}
        />
        {challenger && config.opponentId && (
          <Performer
            id={config.opponentId}
            x={2.68}
            z={-0.65}
            pose={sampleMotion(
              "opponent-reveal",
              ramp(t, beats.challenge, beats.challenge + 27),
            )}
          />
        )}
        <Energy
          theme={config.themeId}
          t={t}
          at={[Math.max(0.28, x + 0.46), 0.59, 0.14]}
          hit={energy}
          impactAt={beats.impact}
          pattern={motionId}
        />
        {accent > 0 && (
          <>
            <Glow
              at={[x, 0.78, 0.12]}
              size={2.4}
              color={fx.color}
              opacity={accent * 0.27}
            />
            <Shockwave
              f={t}
              t0={beats.rank}
              at={[x, 0.06, 0.1]}
              color={fx.color}
              size={2.1}
            />
          </>
        )}
      </Stage>
      {stageGradient}
      <Sequence
        durationInFrames={Math.round((beats.transform * frameRate) / B)}
        name="Character recognition"
      >
        <CoverTitle
          name={actors[config.characterId].name}
          breathing={config.breathingStyleId}
          color={theme.color}
        />
      </Sequence>
      {t >= beats.launch && t < beats.stats && (
        <div
          style={{
            position: "absolute",
            left: 54,
            bottom: 45,
            color: theme.core,
            textShadow: shadow,
            fontFamily: heavy,
            fontSize: 35,
          }}
        >
          <Tag color={theme.color}>FIRST FORM</Tag>
          {form.adaptationName.toUpperCase()}
        </div>
      )}
      {t >= beats.stats && t < beats.rank && (
        <Stats
          t={t}
          at={beats.stats}
          attributes={config.attributes}
          color={theme.color}
        />
      )}
      {t >= beats.rank && !challenger && (
        <RankStamp
          rank={config.rank}
          score={config.overallScore}
          t={t}
          at={beats.rank}
          end={beats.challenge}
        />
      )}
      {challenger && (
        <Challenge
          name={
            config.opponentId
              ? actors[config.opponentId].name
              : "Unknown challenger"
          }
          color={theme.color}
          t={t}
          at={beats.challenge}
        />
      )}
      <Audio src={staticFile("sfx/wind_loop.wav")} loop volume={duck} />
      <Sfx
        list={[
          { at: beats.transform, file: "charge", volume: 0.46 },
          { at: beats.lock, file: "clang", volume: 0.62 },
          { at: beats.launch, file: activation, volume: 0.77 },
          { at: beats.impact, file: "crack", volume: 0.68 },
          { at: beats.stats, file: "ding", volume: 0.42 },
          { at: beats.rank, file: fx.sound, volume: 0.86 },
          { at: beats.challenge, file: "heartbeat", volume: 0.65 },
        ]}
      />
      {lines.map((line) => (
        <Sequence
          key={line.src + line.at}
          from={Math.round(line.at * frameRate)}
          durationInFrames={Math.ceil(line.duration * frameRate)}
          name="Joel narration"
          layout="none"
        >
          <Audio src={staticFile(line.src)} />
        </Sequence>
      ))}
      {lines.length > 0 && (
        <WordCaptions lines={lines} top="87%" maxWords={4} />
      )}
    </AbsoluteFill>
  );
}
