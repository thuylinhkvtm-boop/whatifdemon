import { GpuProbe } from "./GpuProbe";
import { EP2_BEATS, Episode2 } from "./whatif/v2/Episode2";
import { Composition, Still } from "remotion";
import { WHATIF_FPS, WhatIfDemo, whatIfPlan } from "./whatif/WhatIfDemo";
import { MyComposition } from "./Composition";
import { CharacterSheet, WhatIfSheet } from "./characters/CharacterSheet";
import { PoseSheet, PoseSheet2, SHEET_H, SHEET_W } from "./rig/PoseSheet";
import { AKAZA_HIT_FRAMES, AkazaHit } from "./whatif/preview/AkazaHit";
import { Episode, EPISODE_FRAMES } from "./whatif/episode/Episode";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="WhatIfDemo"
        component={WhatIfDemo}
        defaultProps={{ lang: "vi" as const }}
        durationInFrames={whatIfPlan("vi").frames}
        fps={WHATIF_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="WhatIfDemoEN"
        component={WhatIfDemo}
        defaultProps={{ lang: "en" as const }}
        durationInFrames={whatIfPlan("en").frames}
        fps={WHATIF_FPS}
        width={1080}
        height={1920}
      />
      <Still id="Characters" component={CharacterSheet} width={1920} height={1080} />
      <Still id="CharactersWhatIf" component={WhatIfSheet} width={1920} height={1080} />
      <Composition id="PreviewAkazaHit" component={AkazaHit} durationInFrames={AKAZA_HIT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WhatIfEpisode" component={Episode} durationInFrames={EPISODE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WhatIfV2" component={Episode2} durationInFrames={EP2_BEATS} fps={30} width={1080} height={1920} />
      <Still id="GpuProbe" component={GpuProbe} width={1400} height={120} />
      <Still id="PoseSheet" component={PoseSheet} width={SHEET_W} height={SHEET_H} />
      <Still id="PoseSheet2" component={PoseSheet2} width={SHEET_W} height={SHEET_H} />
    </>
  );
};
