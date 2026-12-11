---
videomd: 1
name: 7xs87iactku
description: 'Opens with: “He saw gaps into a railroad every 39 feet you see two companies are racing to build a railroad along a canyon so deep you can''t see the bottom and whoever finis…”. Made with (inferred): live action 87% (to confirm), 3D render 13%'
source:
  file: 7xS87iActkU.mp4
  sha256: a11f81a410b4d6d0eef76039360f3cacf5ec1eee9b2adc59bb152bab532cbb43
  duration: 65.167
  size: 1080x1920
  fps: 30.0
  aspect: '9:16'
shots: 15
tracks:
  transcript: video/transcript.vtt
lang: en
made_mix:
  live_action: 0.8747
  cg_3d: 0.1253
confidence: 0.465
readers:
- tools
open_questions: 16
generator:
  name: rea-video
  version: 0.1.0
---

# 7xS87iActkU.mp4

**Verdict** (inferred): Mixed production: live action or AI, to confirm 87% + 3D render 13%; overlays: styled text, text labels, subtitles, title (composited in code / an editor); real material used: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (57.0s); audio: voice + 17 sound effects; packaging: 3 subtitle lines, styled text ×3, text labels ×150, 15 sound effects land on text / sticker pops
**Made with** (inferred, by duration): live action 87% (to confirm), 3D render 13%
**Remake**: 5 3D render shots → 3 generation units, 3 MiniMax H3 / H3 Max calls; live action 10 shots → 4 scenes, 4 camera setups
**Real material to collect**: 10 shots (88% of the duration), list in `video/remake.md`

## Next steps

- No VLM ran: if you can see images, review first: `rea-video review <this dir>` → fill `review_answers.json` → `rea-video apply-review <this dir>`
- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation use Capsule Cinema: `scripts/remake_reference.py prepare <this dir>`, then `run <jobs.json> --dry-run` (paid: ask the user first)

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-vi…
- Shot #1 (0.0–3.7s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and devic…
- Shot #2 (3.7–7.6s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and devic…
- Shot #4 (8.5–9.2s): 3D render at only 57% confidence, runner-up code / template render
- Shot #5 (9.2–11.7s): 3D render at only 36% confidence, runner-up live action
- Shot #6 (11.7–28.4s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and dev…
- Shot #7 (28.4–31.2s): 3D render at only 29% confidence, runner-up live action
- Shot #8 (31.2–44.0s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and dev…
- 8 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 1060 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 691 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 50 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 529 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 749 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/look.md | 729 | Camera, lighting and editing · for filmed shots: framing, camera, lighting, kit
video/packaging.md | 4104 | Packaging · subtitles, styled text, stickers, picture-in-picture: timing and style
video/remake.md | 2510 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/transcript.vtt | 406 | Transcript: who says what, when · quoting speech, subtitles and voice-over
video/shots/*.md | 720 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 99096 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
sfx/ | - | a clip of each sound effect · finding matching effects
packaging/ | - | subtitle files, packaging timeline, sticker frames · remaking subtitles and packaging
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
