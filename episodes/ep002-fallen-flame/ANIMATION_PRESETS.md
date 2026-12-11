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

1. **Anticipation**: 10–20 beats of crouch or wind-up, compass ring (`Shockwave`, cyan) under the attacker.
2. **Move**: 4–6 beats, afterimages at −2/−4/−6 beats with falling alpha, `SpeedLines`.
3. **Hit-stop**: freeze the pose clock for 4 beats on contact (`af(f)` returns the hit beat).
4. **Impact**: `impactFilter` (flash/invert for 3 beats), `ImpactBurst`, `Sparks`, `Shockwave`, SFX on the same beat.
5. **Shake**: `shakeAfter([[beat, amount]])`, 0.05–0.07 for a clash, 0.10 for a body hit, 0.13 for the finisher.
6. **Follow-through**: `Trail` on the blade, `SlashArc` drawn over 20–24 beats, `Debris` and `Dust` on landing.

Cut every 1.5–3 s (45–90 beats); the cut lands on the impact or one beat before it.

## Demon effects

- `DemonFlames` (kit3): dark normal-blend flame sprites with an additive orange core. `amount` 0.3 idle, 1.0 at a burst.
- Transformation: cross-fade the human rig into the demon rig with `alpha` between two VO cues, red
  `FlameAlong` streams, `Aura` orange → `DemonFlames`, shockwave and `GroundCracks` on the power word.
- Regeneration (`Wound6` in `s6.tsx`): a glowing tear overlay on the torso that closes over 26 beats. No blood.
- Sun burn (scene 7): `Wisps` smoke and embers on the parts in sunlight, tint per part from `tintFor`.
- Final eyes (`DarkEyes` in `s78.tsx`): two amber slit eyes on black, lids close over 5 beats.

## Text

- Hook title `HookTitle` (0.2–3.9 s), fan-made label `FanLabel` (first 2.6 s, top).
- Captions `Captions3`: 3 words per page, Inter 900, white with a 16 px dark stroke, keywords coloured
  (DEMON/MUZAN red, KILL THE BOY deep red, IMMORTAL/FLAMES orange, PROMISE/SUN yellow).

## Audio

- VO first; everything else ducks to 0.42 under any VO line.
- Music: dark orchestral bed for scenes 1–6 (0.32), piano for 7–8 (0.4), overlapping for a short crossfade.
- Master: two-pass loudnorm to −14 LUFS, −2 dBTP (`render_ep002.py master`).
