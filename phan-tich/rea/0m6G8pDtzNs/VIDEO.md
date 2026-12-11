---
videomd: 1
name: 0m6g8pdtzns
description: 'Opens with: “It''s impossible to get fired in Japan, but companies found something way worse imagine your boss walks you past your desk to a tiny room with no computer and no…”. Made with (inferred): 3D render 82%, code / template render 18%'
source:
  file: 0m6G8pDtzNs.mp4
  sha256: 3b04f094b06f21fadd64cc5648212d455eb452689156fd18ac76219d13e0cb26
  duration: 60.499
  size: 1080x1920
  fps: 30.0
  aspect: '9:16'
shots: 20
tracks:
  transcript: video/transcript.vtt
lang: en
made_mix:
  cg_3d: 0.8204
  code_render: 0.1796
confidence: 0.397
readers:
- tools
open_questions: 21
generator:
  name: rea-video
  version: 0.1.0
---

# 0m6G8pDtzNs.mp4

**Verdict** (inferred): Mixed production: 3D render 82% + code / template render 18%; overlays: animated sticker / GIF, styled text, text labels, subtitles, title (composited in code / an editor); real material used: UI screenshot (2.1s); audio: voice + 29 sound effects; packaging: styled text ×2, text labels ×203, stickers / GIFs ×1, 21 sound effects land on text / sticker pops
**Made with** (inferred, by duration): 3D render 82%, code / template render 18%
**Remake**: 19 3D render shots → 6 generation units, 6 MiniMax H3 / H3 Max calls; code render / screen capture 1 shot → 1 code project
**Real material to collect**: 1 shots (3% of the duration), list in `video/remake.md`

## Next steps

- No VLM ran: if you can see images, review first: `rea-video review <this dir>` → fill `review_answers.json` → `rea-video apply-review <this dir>`
- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- Code-rendered shots are best rebuilt in code by a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series), optionally on HyperFrames or Remotion, from the rhythm and key frames in `video/rhythm.md`; `rea-video code-remake <this dir>` only makes a quick draft for particles / data-visualisation pictures
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation use Capsule Cinema: `scripts/remake_reference.py prepare <this dir>`, then `run <jobs.json> --dry-run` (paid: ask the user first)

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-vi…
- Shot #1 (0.0–1.3s): 3D render at only 41% confidence, runner-up live action
- Shot #2 (1.3–2.1s): 3D render at only 49% confidence, runner-up code / template render
- Shot #3 (2.1–9.5s): 3D render at only 38% confidence, runner-up live action
- Shot #4 (9.5–13.8s): 3D render at only 40% confidence, runner-up live action
- Shot #5 (13.8–16.1s): 3D render at only 49% confidence, runner-up code / template render
- Shot #6 (16.1–17.5s): 3D render at only 49% confidence, runner-up live action
- Shot #7 (17.5–19.2s): 3D render at only 59% confidence, runner-up code / template render
- 13 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 1292 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 682 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 50 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 542 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 923 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/packaging.md | 4012 | Packaging · subtitles, styled text, stickers, picture-in-picture: timing and style
video/remake.md | 5118 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/transcript.vtt | 386 | Transcript: who says what, when · quoting speech, subtitles and voice-over
video/shots/*.md | 591 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 148482 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
sfx/ | - | a clip of each sound effect · finding matching effects
packaging/ | - | subtitle files, packaging timeline, sticker frames · remaking subtitles and packaging
frames/ | - | picture scenes: full-size frames, the drawn layer cut out and sampled, measurements · remaking rendered pictures
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
