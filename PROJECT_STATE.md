# Project state

| Production | Status | Entry |
|---|---|---|
| WHAT IF EP001 Tanjiro V2.1 | Benchmark (vertical 540p draft) | video/src/index.ts, WhatIfV2 |

Render the draft with `python scripts/render_v2.py render <out_dir> --draft` from video/. Renders stay out of Git.

| Production | Status | Entry |
|---|---|---|
| WHAT IF EP002 "The Fallen Flame" (Rengoku) | Round 4: signature outro (scene 09), 1080×1920 final for TikTok / YouTube Shorts, thumbnail (`FallenFlameThumb`) and publishing kit (`PUBLISHING.md`) | video/src/whatif/ep002/Episode3.tsx, FallenFlame; docs in episodes/ep002-fallen-flame/ |

EP002 renders with `python3 scripts/render_ep002.py render <out_dir> --draft` from video/. Its Epidemic Sound audio is not in Git (see episodes/ep002-fallen-flame/LICENSING.md).
