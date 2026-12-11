import { AbsoluteFill } from "remotion";
import { ShotCam, Stage } from "../../../src/whatif/v2/kit2";
import { actors, sampleMotion, type ActorId } from "./actors";
import { Arena, Energy, Performer, stageGradient } from "./stage";
import { Tag, heavy, mono, shadow } from "./graphics";
import { cameras, rankEffects, themes, type ThemeId } from "./presets";
import { leaderboard, type Rank, type RankRules } from "./ranking";
import rankings from "../database/rankings.json";
import characters from "../database/characters.json";
import episodes from "../database/episodes.json";
import settings from "../database/settings.json";

export function Thumbnail({
  characterId,
  rank,
  themeId,
}: {
  characterId: ActorId;
  rank: Rank;
  themeId: ThemeId;
}) {
  const fx = rankEffects[rank],
    theme = themes[themeId];
  return (
    <AbsoluteFill>
      <Stage bloom={0.65} vignette={0.28}>
        <ShotCam
          f={0}
          end={1}
          shots={[
            {
              ...cameras.low,
              cam: [0.08, 1.19, 3.31],
              look: [0.0, 0.98, 0],
              at: 0,
            },
          ]}
        />
        <Arena
          energy={themeId}
          challenge={false}
          t={0}
          hit={0.8}
          impactAt={100}
        />
        <Performer
          id={characterId}
          x={0.16}
          pose={sampleMotion("single-dash", 0.33)}
          prop={{ reveal: 1, color: theme.core }}
        />
        <Energy
          theme={themeId}
          at={[0.91, 0.78, 0.15]}
          t={0}
          hit={0.88}
          impactAt={100}
          pattern="single-dash"
        />
      </Stage>
      {stageGradient}
      <div
        style={{
          position: "absolute",
          left: "7%",
          top: "23%",
          fontFamily: heavy,
          textShadow: shadow,
          color: fx.color,
        }}
      >
        <Tag color={theme.core}>{actors[characterId].name.toUpperCase()}</Tag>
        <div
          style={{
            fontSize: 290,
            lineHeight: 0.94,
            letterSpacing: -12,
            WebkitTextStroke: "2px " + fx.ink,
          }}
        >
          {rank}
        </div>
      </div>
    </AbsoluteFill>
  );
}

function Portrait({ id, name }: { id: string; name: string }) {
  const actor = Object.hasOwn(actors, id) ? actors[id as ActorId] : null;
  if (!actor)
    return (
      <span
        aria-label={name}
        style={{
          background: "#28344c",
          display: "grid",
          placeItems: "center",
          aspectRatio: "1",
          fontWeight: 800,
        }}
      >
        {name
          .split(" ")
          .map((word) => word[0])
          .slice(0, 2)
          .join("")}
      </span>
    );
  const { head } = actor.spec;
  return (
    <svg
      aria-label={name}
      role="img"
      viewBox={head.vb.join(" ")}
      width={46}
      height={46}
      style={{ background: "#28344c" }}
    >
      {head.svg}
    </svg>
  );
}
export function Leaderboard({ upToEpisode = 1 }: { upToEpisode?: number }) {
  const rows = leaderboard(
    rankings as Parameters<typeof leaderboard>[0],
    episodes,
    characters,
    settings as RankRules,
    upToEpisode,
  );
  return (
    <AbsoluteFill
      style={{
        background: "#111a29",
        color: "#f3f5fd",
        padding: 46,
        fontFamily: mono,
      }}
    >
      <Tag color="#ffcf73">GUN BREATHING</Tag>
      <div style={{ fontFamily: heavy, fontSize: 52, marginBottom: 24 }}>
        LEADERBOARD
      </div>
      {rows.length === 0 && <div>No approved entries yet.</div>}
      {rows.slice(0, 7).map(({ character, episode, rank, overallScore }) => (
        <div
          key={episode.id}
          style={{
            display: "grid",
            gridTemplateColumns: "50px 1fr 1fr 66px 88px 72px",
            gap: 12,
            alignItems: "center",
            borderBottom: "1px solid #36475d",
            padding: 8,
          }}
        >
          <Portrait id={character.id} name={character.name} />
          <strong>{character.name}</strong>
          <span style={{ textTransform: "capitalize" }}>
            {episode.breathingStyleId}
          </span>
          <strong style={{ color: rankEffects[rank].color }}>{rank}</strong>
          <span>{overallScore.toFixed(2)}</span>
          <span>{episode.id}</span>
        </div>
      ))}
    </AbsoluteFill>
  );
}
