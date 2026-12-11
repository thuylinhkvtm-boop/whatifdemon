import { Composition, Still, registerRoot } from "remotion";
import {
  Hook,
  validateHook,
  type RankRevealConfig,
} from "../series/GUN_BREATHING/systems/Hook";
import {
  FormShowcase,
  formById,
} from "../series/GUN_BREATHING/systems/Showcase";
import {
  Leaderboard,
  Thumbnail,
} from "../series/GUN_BREATHING/systems/Publishing";
import episode from "../series/GUN_BREATHING/episodes/GB_EP001_ZENITSU/episode.json";

const fps = 30;
const pilot = episode.hook as RankRevealConfig;
function GunBreathingRoot() {
  return (
    <>
      <Composition
        id="GunBreathingHook"
        component={Hook}
        fps={fps}
        width={960}
        height={540}
        durationInFrames={Math.round(fps * pilot.durationSeconds)}
        defaultProps={pilot}
        calculateMetadata={({ props }) => {
          validateHook(props);
          return { durationInFrames: Math.round(fps * props.durationSeconds) };
        }}
      />
      <Composition
        id="GunBreathingForm"
        component={FormShowcase}
        fps={fps}
        width={960}
        height={540}
        durationInFrames={42}
        defaultProps={{ formId: pilot.signatureFormId, allowUltimate: false }}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.round(
            fps * formById(props.formId).revealDuration,
          ),
        })}
      />
      <Still
        id="GunBreathingThumbnail"
        component={Thumbnail}
        width={1280}
        height={720}
        defaultProps={{
          characterId: pilot.characterId,
          rank: pilot.rank,
          themeId: pilot.themeId,
        }}
      />
      <Still
        id="GunBreathingLeaderboard"
        component={Leaderboard}
        width={960}
        height={540}
        defaultProps={{ upToEpisode: 1 }}
      />
    </>
  );
}
registerRoot(GunBreathingRoot);
