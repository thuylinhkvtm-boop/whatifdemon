# Foundation test report

## Automated

- Node foundation suite: 9 passed. Weighted score, rank boundaries, database schema, duplicate IDs, references, duration, voice, assets, leaderboard, generator and hook pacing.
- TypeScript and scoped ESLint passed. Repository-wide lint reports two existing errors in WhatIfDemo.tsx and v2/s34.tsx.
- Render smoke passed. Hook MP4, early S rank still, standard A/Water still, Thunder Chain, 1280 × 720 thumbnail, leaderboard and frame 605 of legacy WhatIfV2. Legacy smoke is a 540 × 960 frame rendered from the original entry. A full legacy rerender did not run.
- Studio opened the four registered GUN BREATHING compositions; hook preview loaded at 12 seconds.

## Master

[GB001 hook](../out/gun-breathing/GB_EP001_ZENITSU_HOOK_POC_540p.mp4), 12.00 s, 360 native frames at 30 fps CFR, 960 × 540, H.264 with 48 kHz AAC, −14.68 LUFS, −1.95 dBTP. Render used ANGLE without a fallback attempt. [Contact sheet](../out/gun-breathing/contact.jpg)

| Event | Frame | Seconds |
|---|---:|---:|
| Character | 0 | 0.00 |
| Transformation and charge cue | 47 | 1.57 |
| Relic lock | 99 | 3.30 |
| Flash Shot launch | 124 | 4.13 |
| Stone break | 142 | 4.73 |
| Stats | 153 | 5.10 |
| Rank and bass arrival | 194 | 6.47 |
| Akaza and heartbeat cue | 288 | 9.60 |

## Limits

No live Joel synthesis, pronunciation, VO alignment or editorial approval. A public request to the legacy Vibi voice route redirected to HTML. Target final resolution and native 60 fps remain untested. The comparison proves configurable render output at selected frames and does not measure audience retention. Artwork and animation for the remaining character catalog and a full combat episode remain outside this POC.

## Preservation check

Compared SHA-256 against the checkpoint for all 54 pre-existing source files in video/src. Zero differences. The existing WhatIfV2 render still passed from src/index.ts.
