import { GpuProbe } from "./GpuProbe";
import { EP2_BEATS, Episode2 } from "./whatif/v2/Episode2";
import { Composition, Still } from "remotion";
import { CharacterSheet, WhatIfSheet } from "./characters/CharacterSheet";
import { PoseSheet, PoseSheet2, SHEET_H, SHEET_W } from "./rig/PoseSheet";
import { CastSheet3, SHEET3_H, SHEET3_W } from "./whatif/ep002/CastSheet3";
import { beatsOf, Episode3, SEQS3 } from "./whatif/ep002/Episode3";
import { FallenFlameThumb } from "./whatif/ep002/Thumb";

// Benchmark: WHAT IF EP001 Tanjiro V2.1 (WhatIfV2). The stills are review tools
// for the rig and the GPU check used by scripts/render_v2.py.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="WhatIfV2" component={Episode2} durationInFrames={EP2_BEATS} fps={30} width={1080} height={1920} />
      {/* EP002 The Fallen Flame (full episode, and one sequence for prototypes) */}
      <Composition id="FallenFlame" component={Episode3} durationInFrames={beatsOf()} fps={30} width={1080} height={1920} defaultProps={{}} />
      {SEQS3.map(({ id }) => (
        <Composition key={id} id={`FallenFlameS${Number(id)}`} component={Episode3} durationInFrames={beatsOf(id)} fps={30} width={1080} height={1920} defaultProps={{ only: id }} />
      ))}
      {/* cover image: render with `remotion still FallenFlameThumb` (any frame) */}
      <Composition id="FallenFlameThumb" component={FallenFlameThumb} durationInFrames={beatsOf()} fps={30} width={1080} height={1920} />
      <Still id="Characters" component={CharacterSheet} width={1920} height={1080} />
      <Still id="CharactersWhatIf" component={WhatIfSheet} width={1920} height={1080} />
      <Still id="GpuProbe" component={GpuProbe} width={1400} height={120} />
      <Still id="PoseSheet" component={PoseSheet} width={SHEET_W} height={SHEET_H} />
      <Still id="CastSheet3" component={CastSheet3} width={SHEET3_W} height={SHEET3_H} />
      <Still id="PoseSheet2" component={PoseSheet2} width={SHEET_W} height={SHEET_H} />
    </>
  );
};
