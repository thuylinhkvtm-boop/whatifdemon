# QA REPORT — WHAT IF EP001 V2.1 (draft 540p)

File: `out/v21/whatif-episode-v2.1-DRAFT-540p.mp4`

## Technical (measured)

| Check | Result |
|---|---|
| Resolution / fps | 540×960, 30/1 CFR (draft; the final will be 1080×1920) |
| Frames / duration | 1791 frames, 59.70 s |
| Codec | H.264 High, yuv420p / AAC 320 kbps 48 kHz, +faststart |
| Loudness | −14.1 LUFS integrated, LRA 6.2 LU (ebur128) |
| True peak | **−1.4 dBTP** (target ≤ −1 dBTP); sample peak −1.6 dBFS |
| Clipping | Raw mix peak below 0 dBFS. The four stacked hits that clipped in the first mix were lowered |
| Render | All 8 sequences on GPU (ANGLE/D3D11); 0 SwiftShader fallbacks; frame count verified per sequence |
| BGM | None (VO + SFX + ambience) |

## Audio QA

- [x] Voice: **voice 13** (VoiceStudio/OmniVoice `2f2070d9`) by the user's later instruction, replacing Joel.
  Log: `voice_v13_log.json`. The Joel ID check from the brief no longer applies; the Joel files and logs are kept.
- [x] English VO, Script V3 unchanged (Whisper medium alignment 100 % on all 13 lines).
- [~] Names: Whisper heard Muzan, Tanjiro, Nezuko, Akaza, Tamayo and Mugen correctly in the alignment pass.
  "Corps" is spoken "core", which is correct. On the first small-model pass line 8 was heard as "Tanju's"; the
  medium model hears "Tanjiro's". Needs a listen by ear.
- [x] No clipping; true peak ≤ −1 dBTP.
- [x] SFX on the action, each cue keyed to its action constant: hit 19.7 s, crash 20.2 s, regen 21.8 s, cut 26.1 s,
  guard clang 34.6/36.0 s, eruption 31.3 s, bolt 38.2 s, halt 39.1 s, curse 41.7 s, snap 47.0 s,
  final slash 59.1 s.
- [x] No music, so nothing can cover the VO. Ambience beds duck to 50 % under the VO.
- [x] Captions follow the actual VO words (word timestamps). 32 cues in `captions_en.srt`.

## Visual QA

- [x] Characters consistent (same rigs and colours as V2).
- [x] Full-body motion: weight shifts (hip), lean, head-before-body turns; airborne arcs through `shift()`.
- [x] No foot sliding:
  - Walks and runs use `gait()` with planted feet (Tamayo 45 s, chase 38.7 s, ending 56.4 s).
  - Single steps use `step()` (Akaza step-in 24.3 s).
- [x] No unintended clipping through objects. Two problems were found and fixed:
  - the camera entering pine trunks at 9 s (now a deliberate wipe);
  - Tanjiro cut off by the frame edge at 20.5 s.
- [x] Force and reaction readable. Knockback, debris and dust follow the hit direction:
  - 19.7–20.2 s: Tanjiro thrown into car B;
  - 36.0 s: Akaza blasted to the left.
- [x] Fight continuity: one stage (train wreck, car B, the tree). Screen direction stays the same: Akaza on the left, Tanjiro on the right, until the blast.
- [x] The technique changes the outcome. Before 31 s, Tanjiro blocks, is hit and slammed. After it, Akaza's guard is cut through, the burn does not heal, and he is blasted away.
- [x] Akaza retreats because of the dawn. Sunlight spreads across the ground and reaches his feet; he bolts into the forest shade (37.8–38.6 s). Tanjiro stops at the edge of the light (39.1 s).
- [x] Curse and cure show progress: the red streak leaves Muzan's fist (41.7 s) → thread reaches the neck → cracks spread → violet light climbs as the cracks retreat → the thread thins and snaps (47.0 s).
- [x] Sun immunity shown: hand into the light (49 s) → steps fully in → body doesn't burn → hero orbit (51–53 s).
- [x] Ending staging: wide shot with light vs shade (56.4 s), shot over Tanjiro's shoulder with Muzan shocked behind him (57.7 s), lunge, cut on "him" (59.1 s).
- [~] Minor issues left:
  - 12.0 s: the barrel-foreground shot in the hunt reads weakly as a still frame (it is the POV reveal of the hidden demon).
  - Thin details (wound stitches, cracks) are soft at 540p.

## Silent viewing test (sound off, 50-frame contact strip `out/v21/strip_all.jpg` + key-frame strips)

| # | Story point | Visible without sound? | Where |
|---|---|---|---|
| 1 | Tanjiro becomes a demon | Yes: Muzan's tendrils, red eyes, fangs, flash | 0–4 s |
| 2 | Nezuko becomes a swordswoman | Yes: training with Giyu, dodge, spin, cuts the post | 4–7 s |
| 3 | Tanjiro hunts demons | Yes: smell POV, scent trail, leap, iai cut, ash | 9–15 s |
| 4 | Akaza attacks | Yes: lands from the sky, dashes, fist through | 15–20 s |
| 5 | Regenerates and counters | Yes: wound closes on screen, grabs, cuts the arm | 21–26 s |
| 6 | Power awakens | Yes: overpowered → energy runs to the blade → eruption → fire blade | 30–34 s |
| 7 | Akaza forced to retreat | Yes: guard broken, blasted, the light reaches him, he flees | 34–39 s |
| 8 | Muzan triggers the curse | Yes: fist closes, red streak flies off, Tanjiro collapses | 41–44 s |
| 9 | Tamayo removes the curse | Yes: violet light climbs, cracks retreat, thread snaps | 45–47 s |
| 10 | Tanjiro conquers sunlight | Yes: hand in the light, walks in, no burn | 48–53 s |
| 11 | Muzan becomes the hunted | Yes: reflection in his eye, grin falls, Tanjiro advances with a burning blade, Muzan shocked | 53–59 s |

## Mobile viewing test

The 540×960 draft plays at phone size:
- Captions (white with black outline, 3 words) are readable.
- Every key moment fills the frame:
  - impact frames;
  - the wound close-up;
  - the sun line;
  - the over-the-shoulder confrontation.
- Captions stay inside the YouTube Shorts safe zone (64 % from the top, clear of the bottom UI band).

## Self-assessment (internal, with evidence)

| Area | Weight | Score | Evidence |
|---|---:|---:|---|
| Hook & pacing | 15 | 13 | 0 s hook (Muzan's tendrils plus the question); something new every 1–3 s (contact strip). The VO gaps of about 1 s are filled by action |
| Character animation | 20 | 17 | Anticipation and recovery on every hit; new late guard, twist-draw, guard break, focus, flee, halt; planted feet. Limited by flat stick rigs |
| Cinematic camera | 15 | 13 | Wide, medium, close-up, extreme close-up (eye 53.9 s), tracking (19.4, 34.2, 56.8 s), low angle (15.5, 56.8 s), over the shoulder (57.7 s), orbit (33 s). The over-the-shoulder shot is a 3/4 view because the rigs are flat |
| Combat choreography | 15 | 13 | Clear cause and effect for every exchange; two distinct styles (Akaza dashes and punches, Tanjiro guards, dodges, counters, regenerates) |
| VFX & environment | 15 | 13 | Directional debris and dust, cracks, regeneration in stages, energy creep, dynamic crimson and orange light, sunlit ground front |
| Visual storytelling | 10 | 9 | All 11 points pass the silent test |
| VO & sound design | 10 | 8 | SFX on the action, −14 LUFS, −1.4 dBTP. The OmniVoice read is flatter than ElevenLabs |
| **Total** | **100** | **86** | Below the 90 target. The rest needs the user's review and 1080p detail |

No P0 item is open. The score is an internal estimate; acceptance belongs to the user.
