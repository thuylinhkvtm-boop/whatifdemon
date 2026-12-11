# Animation presets used in EP002

All numbers are in beats (1 beat = 1 frame at 30 fps) and world units (a character is 2.3–2.7 tall).
The building blocks live in `video/src/whatif/v2/kit2.tsx` (shared with EP001) and
`video/src/whatif/ep002/kit3.tsx` (new in EP002).

## Framing (camera distance for 9:16)

Chibi heads are large, so close-ups need more distance than a realistic character would.
Always frame from the head point: `closeOn(headAt(x, z, h, sx, pose, spec), dist, opts)`.

| Shot | dist | fov | ly (look below the head) | Use |
|---|---|---|---|---|
| ECU eyes | 2.05 (target = eyes) | 30 | 0 | hook, transformation reveal |
| ECU face | 2.6 | 32 | −0.18 | a decision line |
| CU head + shoulders | 3.0 | 36 | −0.38 | reactions, dialogue |
| MCU head + chest | 3.3–3.9 | 38–40 | −0.5 | wounds, carrying, smiles |
| Two-shot | 4.2 (target = midpoint of both heads) | 42 | −0.4 | blade at the throat |
| MS / WS | set by hand | 44–54 | — | geography, action |

`ly ≈ −0.38` keeps the head in the upper half so the caption band at 70% never covers a face.
Muzan is drawn 3.1× larger in his mind space: scale the distance by the same factor.

`sx` rule: pass `sx = 1` when the character faces its native direction (the default) and `sx = −1`
when it is flipped with `dir`.

## Action beat (scene 6)

Scene 6 was redesigned after review so it does not copy the V2.1 fight. V2.1 is a quality
reference only: borrow its timing discipline, not its poses, set or shot order.

1. **Anticipation**: 6–20 beats of wind-up (`AK_WINDUP`, `RD_DRAW`), or a stillness before the hit.
2. **Move**: 3–6 beats; vanishes (`rgAlpha` to 0) and reappears instead of a plain dash. `SpeedLines`
   in the move's direction (horizontal for a barrage, radial for a drop).
3. **Hit-stop**: freeze the pose clock for 4 beats on contact (`af(f)` returns the hit beat).
4. **Impact**: a two-tone frame for 3 beats (`twoToneFilter` + `TwoTone` from `arena6.tsx`),
   `ImpactBurst`, `Sparks`, `Shockwave`, SFX on the same beat.
5. **Shake**: `shakeAfter([[beat, amount]])`, 0.05 for a slide, 0.09 for a body hit, 0.14–0.15 for the big hits.
6. **Follow-through**: `GroundCracks`, `Debris`, `Dust`; flame along the cut that fades over 40 beats.

Shot ideas used in scene 6 v2: split screen of both pairs of eyes (`SplitSeam`), crane down as the
`FlameRing` ignites, low wide for a barrage of `AirRings`, worm's-eye for a drop from the sky,
camera tracking a body thrown across the set, dutch close-up for regeneration, low orbit while
power is drawn in, one pass with a `ScreenSlash` and a cut that lands 11 beats later.

Cut every 1.5–3 s (45–90 beats); the cut lands on the impact or one beat before it.

## Demon effects

- `DemonFlames` (kit3): dark normal-blend flame sprites with an additive orange core. `amount` 0.3 idle, 1.0 at a burst.
- Transformation: cross-fade the human rig into the demon rig with `alpha` between two VO cues, red
  `FlameAlong` streams, `Aura` orange → `DemonFlames`, shockwave and `GroundCracks` on the power word.
- Demon look (`RENGOKU_DEMON` in `rig/rengoku.tsx`): black mane with ember tips, ash skin with glowing
  cracks, black sclera with slit amber eyes and no glint, black tattered cape with a fire hem. The
  silhouette stays Rengoku's; the colours flip. `DEMON_V1` is the first, too-similar version.
- Regeneration (`Wound6` in `s6.tsx`): a glowing tear on the torso stitched shut by black threads
  over 20 beats. No blood.
- Sun burn (scene 7): `Wisps` smoke and embers on the parts in sunlight, tint per part from `tintFor`.
- Final eyes (`DarkEyes` in `s78.tsx`): two amber slit eyes on black, lids close over 5 beats.
- Eye glow sprites always use the soft `glow()` texture; a sprite without a map draws a hard square.

## Cause → effect marks (round 3, `marks78.tsx`)

Wounds carry over from the scene that caused them. Each mark is a torso overlay (`Body overlay`,
rig units, moves with the hip). No blood: burns, soot and stitches.

- `BurningCut({f, heat})`: Akaza's flame cut from scene 6, charred line with an orange flickering core at [0,150].
- `StitchScar({opacity})`: Rengoku's healed tear from the uppercut, at the `Wound6` spot [6,160] with five black stitches.
- `Scorch({f, level, alpha})`: Rengoku's sun burns, four soot spots with ember rings; `level` grows with sun exposure in scene 7 and stays 0.85 in scene 8.
- Pair each mark with `Wisps` / `Embers3` at the wound and a matching sound (sizzle on a burn).

## Text

- Hook title `HookTitle` (0.2–3.9 s), fan-made label `FanLabel` (first 2.6 s, top).
- Captions `Captions3`: 3 words per page, Inter 900, white with a 16 px dark stroke, keywords coloured
  (DEMON/MUZAN red, KILL THE BOY deep red, IMMORTAL/FLAMES orange, PROMISE/SUN yellow).

## Audio (round 3)

- VO: ElevenLabs `eleven_v4` with audio tags on every line (see `SCRIPT_AND_SHOTS.md`), −18 LUFS per line.
- Music: one Epidemic Sound track per scene (`public/es/m_s1…m_s7`, piano for scene 8), cut by
  `video/scripts/prep_es_round3.py` to the scene plus 0.5 s before and 0.6 s after, −18 LUFS.
  Beds overlap the cut by about 1 s (fade in 10 beats, out 14). Levels 0.65–0.8 (`BED_VOL` in `Episode3.tsx`).
- Ducking under any VO line, with a smooth 0.15 s dip before the line and a 0.3 s recovery after it:
  music beds × 0.4 (`HUSH`), ambience × 0.55 (`AMB_HUSH`), effects × 0.6 (`SFX_HUSH`, on top of each cue's own level).
  Check: in the speech band (250 Hz–5 kHz) the voice sits 6–14 dB above everything else on every line.
- L06 (Muzan's cold whisper) plays at 1.6× (`VO_GAIN`), because the whisper measures about 5 dB under the other lines.
- SFX: each file in at most two scenes; levels 0.15–0.65 under VO, up to 0.8 for a hit in a VO gap.
- Ambience by place: forest night (1, 2, 5, 6), grass wind (3), mind room (4), dawn forest (7, 8).
- Master: two-pass loudnorm to −14 LUFS, −2 dBTP (`render_ep002.py master`); check ≤ −1 dBTP after AAC.
