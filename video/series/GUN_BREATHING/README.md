# GUN BREATHING

Read the [Series Bible](instructions/SERIES_BIBLE_V1.0.md), then the [series state](SERIES_STATE.md) and [wishlist](wishlist/EPISODE_WISHLIST.md).

Run commands from the video/ directory using Node 24 and FFmpeg.

```powershell
npx --no-install remotion studio src/gun-breathing.tsx
node --test series/GUN_BREATHING/tests/foundation.test.mjs
node series/GUN_BREATHING/systems/render.mjs
node series/GUN_BREATHING/tests/render-smoke.mjs
node series/GUN_BREATHING/systems/new-episode.mjs GB002
```

The last command creates a new draft from a catalog ID and refuses to overwrite a folder. For a new ID, add an episode catalog row and referenced character/style first. The generator accepts an optional output directory. Preview comparison props: rank A, overallScore 81.25, themeId water, timing standard. Render these only as technical overrides.

In Studio, compositions provide preview controls and the source JSON controls programmatic timing, ranks, poses and effects. To use approved Joel clips, prepare per-line WAV and word alignment, then add narration objects with public src, at and duration in seconds, and words. Check pronunciation and sync before Gate 03.
