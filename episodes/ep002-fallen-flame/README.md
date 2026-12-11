# WHAT IF EP002 — "The Fallen Flame"

*What if Rengoku accepted Akaza's offer?* Fan-made alternate timeline. Not affiliated with
the official Demon Slayer production. Vertical Short, 1080×1920, 30 fps, 66.2 s (1986 frames), with a signature outro.

## Where everything is

| What | Where |
|---|---|
| Script, VO lines, shot list | `SCRIPT_AND_SHOTS.md` |
| Licensing of every asset | `LICENSING.md` |
| Subtitles (SRT, from the VO word timings) | `the_fallen_flame.en.srt` (rebuild: `python3 make_srt.py > the_fallen_flame.en.srt`) |
| Animation presets (how the shots are built) | `ANIMATION_PRESETS.md` |
| Publishing kit: titles, captions, hashtags, thumbnail | `PUBLISHING.md` (thumbnail: Remotion still `FallenFlameThumb`) |
| Character sheet image | `cast_sheet.png` (Remotion still `CastSheet3`) |
| Scene sources | `video/src/whatif/ep002/` (`s123.tsx`, `s45.tsx`, `s6.tsx`, `s78.tsx`, `s9outro.tsx`, `Thumb.tsx`, `Episode3.tsx`) |
| Character rigs (layered, one part per layer) | `video/src/rig/rengoku.tsx` (human + demon), `video/src/rig/characters*.tsx` (Akaza, Tanjiro, Muzan) |
| Poses | `video/src/whatif/ep002/poses3.ts` |
| VO generator | `tts/make_ep002.py` → `video/public/voice/ep002/` (+ word timings `ep002_timing.json`) |
| Render pipeline | `video/scripts/render_ep002.py` |

Compositions: `FallenFlame` (whole episode) and `FallenFlameS1` … `FallenFlameS9` (one scene each, for review; the list follows `SEQS3`), and `FallenFlameThumb` (cover image).

## Before you render: the stock audio

The music and some effects are Epidemic Sound tracks. They are **not in Git** (the repo is public and
the licence does not allow redistributing the files). They live in `video/public/es/` on the
production machine. To rebuild that folder, download the IDs listed in `LICENSING.md` with the
Epidemic Sound connector and cut them as listed there (round-3 files: `python3 scripts/prep_es_round3.py <music_dir> <sfx_dir>`).
Without them the render fails on a missing file.

## Render

```bash
cd video
python3 scripts/render_ep002.py render out/ep002 --draft      # 540×960 draft, review this first
python3 scripts/render_ep002.py render out/ep002_1080         # 1080×1920 final, only after the draft is approved
python3 scripts/render_ep002.py master out/ep002_1080 out/the_fallen_flame_1080.mp4
npx remotion still src/index.ts FallenFlameThumb out/the_fallen_flame_thumbnail.png   # cover image
```

The render resumes per scene. On a 4-core cloud box with CPU rendering (`--gl=swangle`) the draft
takes about 50 minutes and the 1080 final several hours; on a PC with a GPU pass `--gl=angle`.

## Making the next episode

1. Copy `video/src/whatif/ep002/` to `ep003/`, rename `Episode3`/`SEQS3` and register the new
   compositions in `video/src/Root.tsx`.
2. Write the script with one VO line per row (`LNN`), then generate VO with a copy of
   `tts/make_ep002.py`. It saves word timestamps; every visual beat is cued from them with
   `cue3(line, "word", lineStart)`, so the picture follows the voice. Do not speed the voice up.
3. Build or reuse rigs. A new character is a `RigSpec` (see `rengoku.tsx`): hair, face, eyes and
   each limb are separate layers driven by a `Pose`. Add its height to `rig/cast.ts`.
4. Block each scene as a list of shots (`ShotDef`). Use `closeOn(headAt(...), dist)` for every
   close-up so framing follows the head and the caption band (70% from the top) stays clear of faces.
5. Check stills of every shot before any render: `npx remotion still FallenFlameS3 out.png --frame=90 --scale=0.4 --gl=swangle`.
6. Render the 540p draft, review, then the 1080 final. Never publish automatically.
