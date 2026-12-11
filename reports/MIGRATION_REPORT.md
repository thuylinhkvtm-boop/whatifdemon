# Migration report

Actual workspace is D:/desktop/in this town demon slayer. The Git-enabled app is video/. The independent series module lives under video/series/GUN_BREATHING so source changes can be versioned alongside the engine. Root governance and production reports sit in the workspace parent. Draft media stays in out/gun-breathing.

The shared character rig, SVG art, keyframe helpers, post-processing, camera driver and stage utilities stay in video/src. Media dependencies refer to video/public; procedural props, effects and render registries stay in series systems. V2.1 clips, scripts, render path and runtime configuration stay in their existing locations. New compositions use src/gun-breathing.tsx, while legacy keeps src/index.ts.

Consolidate the working episode template into systems/new-episode.mjs and use separate storyboard, shotlist, QA and script assets generated per episode. Series systems colocate related rendering modules. There is no source tree duplicated in production. The preflight checkpoint exists in backup/gun-breathing-foundation-preflight.
