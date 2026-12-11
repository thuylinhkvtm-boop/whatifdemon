# REVISION REPORT — WHAT IF EP001 V2.1 (draft)

Draft: `out/v21/whatif-episode-v2.1-DRAFT-540p.mp4`, 540×960, 30 fps, 59.7 s (1791 frames).
V2 backup kept unchanged: `backup/v2-src/` (source, scripts, V2 draft MP4); V1 backup unchanged.
Timestamps below are positions in the V2.1 draft.

## 0. Change of voice (the user's instruction, after the V2.1 brief)

The V2.1 brief locks the Joel voice, but the user then wrote "cho phép chọn giọng số 13"
("allow voice no. 13 to be chosen"), so the VO now uses **voice 13**: VoiceStudio 0.5.10, OmniVoice
voice design `2f2070d9` "HM Young Very High" (male, young adult, very high pitch, American accent),
speed 1.08, generated locally.

- All 13 lines were regenerated from Script V3, with no text changes. Each line was checked by Whisper,
  and any line scoring under 0.9 was regenerated with a new seed. The log has the voice id, seed and
  Whisper result per line: `deliverables/v2.1/voice_v13_log.json`.
- Word alignment (`video/src/whatif/timing_v13.json`, faster-whisper medium) matched 100 % on all 13 lines.
- The VO was **not sped up** to fit. Voice 13 is about 9 s shorter than Joel (48.7 s vs 57.6 s).
  Instead, each line's start was moved so that its anchor word still lands on its action:
  "through" on the hit, "sliced" on the cut, "Blood" on the eruption.
  The ending was tightened so there is no long black screen (`S8_LEN` 250 → 200).
- The Joel lines and their generation logs are kept (`video/public/voice/joel/`, `tts/joel/_job_*.json`,
  all `Xju4Klbc1r0SkckSAl5Q` "Joel – Inspiring American Male Narrator"). Switching back takes 2 imports and the VO offsets.
- **Licence:** the OmniVoice weights are CC-BY-NC (non-commercial). This must be checked before the
  video is used on a monetised channel.

## 1. P0 — Akaza fight (15.2–40.2 s)

| Time | Change | Check |
|---|---|---|
| 15.2–17.0 | Crane-down wide shot of the wreck; Akaza drops from the sky; landing crouch with cracks, shockwave, dust and debris | strip s4 f108 |
| 18.4–19.4 | Akaza charges (rear leg loads, glyph ring, aura); **new:** dust kicked from the launch foot and puffs along the dash path | strip s4 f128 |
| 19.4–19.7 | Camera tracks the dash; afterimages; horizontal speed lines | strip s4 f128–131 |
| 19.6 | **New:** Tanjiro reacts but too late (`TJ_LATE_GUARD`: eyes snap, hands only half up) | key `HIT-6 → HIT` |
| 19.7 | Fist through the stomach: 3-beat hit-stop + inverted impact frame + burst + shockwave; **new:** green and black cloth debris thrown along the line of force | strip s4 f131/134 |
| 19.8–20.2 | Knockback along the line of force into car B; the car caves in, debris and dust | strip s4 f140/152 |
| 20.2–21.0 | **Fixed:** the "only to watch" shot. It used to frame Tanjiro off the edge with the caption over his face; it now centres on him folding against the car | `s4b.png` |
| 21.8–22.3 | Close-up: the wound closes in stages (hole shrinks, glowing stitches turn, glow fades); Akaza notices, eyes first | strip s4 f205 |
| 24.3–24.7 | Akaza steps in for the next punch (feet stepped, not slid); Tanjiro snaps up and catches the wrist | strip s4 f280/290 |
| 25.7–26.1 | **New:** torso twist that winds the draw, then the draw-cut. The sword trail now covers the draw as well as the cut | strip s4 f318/326 |
| 26.1–26.9 | The arm comes off (cartoon stump, no realistic gore), spins and lands; Akaza recoils and leaps back; **new:** he lands clutching the stump (`AK_HURT`) | strip s4 f330/346 |
| 26.9–27.4 | The arm regrows; **new:** both end back on guard (`AK_STANCE` with a grin, Tanjiro in `TJ_STANCE`) | strip s4 f366 |
| 27.5–29.0 | Flurry: four blocked punches with sparks, duck, the hook snaps a tree, counter-cut heals at once (Tanjiro is being overpowered) | strip s5 f20/34 |
| 29.7–30.0 | Face hit, flight, slam into the car | strip s5 f66/80 |
| 30.5–31.3 | Awakening: eyes, blood ignites; **new:** the demon energy visibly runs from his chest down the arm to the hand (`creep`) | strip s5 f108 |
| 31.3 | Blood Demon Art eruption: cracks, shockwave, flash; **new:** crimson point light repaints the battlefield | strip s5 f118 |
| 32.3–34.1 | Draw: crimson flame on the blade, the Sun's orange joins it; **new:** `TJ_FOCUS` gathering stance; the light turns from crimson to orange; orbit shot | strip s5 f140–175 |
| 34.2–34.6 | **New:** the camera tracks the dash (it was a static frame before) | shot `L8` |
| 34.6 / 36.0 | **New:** Akaza tries to guard (`AK_BLOCK`). The cut goes through the guard (clang + slash), and the burn does not heal. The second cut sends him flying, with shockwave and debris thrown along the direction of force | strip s5 f212/256 |
| 36.5–37.8 | Dawn: the sky warms; Akaza looks at the light, then at the arm that will not heal | strip s5 f290–326 |
| 37.8–38.6 | **New:** sunlight spreads across the ground from Akaza's side, with a bright edge where light meets shadow. When it reaches his feet he bolts (`AK_BOLT`) and leaps into the forest shade | `s5b/s5c.png` |
| 38.7–39.5 | **New:** Tanjiro gives chase (`gait()` run, planted feet), stops dead at the edge of the light (`TJ_HALT`), and takes one step back. Side-on shot shows the line in front of his feet | `s5c.png` |

## 2. P0 — Ending rebuilt (53.0–59.7 s)

| Time | Shot | Change |
|---|---|---|
| 53.0–53.9 | 01a | Muzan, medium shot, in his room |
| 53.9–54.8 | 01b Discovery | Extreme close-up of his eye with a tiny Tanjiro reflected in the sun; held 0.9 s |
| 54.8–56.4 | 01c | Hungry grin ("the key") |
| 56.4–56.8 | 02 Establishing | **New:** wide shot of the veranda. Muzan is in the shade (moved back, z −0.8), Tanjiro in the sunlight; the floor's light/shadow line lies between them |
| 56.8–57.2 | 03 The hunter | **New:** low-angle tracking shot as he walks; he draws while advancing |
| 57.2–57.7 | 04 Power reveal | **New:** close on the blade as the crimson and orange flames ignite. A point light and a floor glow reflect onto the set |
| 57.7–58.5 | 05 Reversed roles | **New:** over Tanjiro's shoulder, camera on the Muzan→Tanjiro line: Tanjiro's face fills the foreground, Muzan looks shocked behind him (this replaces the old OTS from Muzan's side) |
| 58.5–59.1 | 06 Final impact | **New:** the camera rides the lunge and accelerates with him; speed lines, afterimages, white flash on "him" |
| 59.1–59.7 | — | Hard cut to black on "him". The VO ends at 59.39 s, so 0.3 s of black remains (previously about 1.5 s) |

## 3. P1

| Time | Change |
|---|---|
| 4.1–6.0 | Nezuko: **new** anticipation before the spin (weight drops, then springs up into the turn) and a wind-up before the cut on "Slayer" |
| 9.1 | **Fixed:** the run used to end with 0.4 s of a dark pine trunk filling the frame. The sequence was shortened by 8 beats, so the trunk now acts as a wipe into the town |
| 41.7–42.5 | **New:** the curse visibly travels. The command leaves Muzan's fist as a red streak flying off, and in Tamayo's room a red thread draws in from far away to Tanjiro's neck |
| 45.3–47.0 | **New:** Tamayo's cure shows progress. Violet light climbs Tanjiro's body while the red cracks retreat; the thread thins, then snaps on "Muzan's" |
| 48.4–49.4 | Hand into the light before the step (close-up of the hand crossing the sun line), kept from V2 |
| 51.2–53.0 | Hero shot orbit in the sun, kept from V2 |
| 9.4–15.2 | Hunt (smell POV, scent ribbons, leap with afterimages, iai cut): structure kept |

## 4. Systems

- **Animation library:** `video/src/anim/library.ts` (46 entries in 7 groups) plus motion helpers;
  documented in `deliverables/v2.1/ANIMATION_REGISTRY.md`. Five new poses were added for this episode.
- **Audio:**
  - New SFX cues: guard clang, power charge, Akaza's bolt, chase footsteps and stop, curse whoosh, footsteps re-timed in the ending, lunge whoosh.
  - Stacked hits were lowered at 20.2 s, 31.3 s, 41.7 s and 59.1 s, so the mix no longer clips.
  - Master loudnorm target changed to −14 LUFS / −2 dBTP, so the AAC file stays under −1 dBTP.
  - No BGM (locked V2 setting).
- **Captions:**
  - Same style (white, keyword highlight, 3 words, top 64 %).
  - Re-timed to the new VO.
  - `deliverables/v2.1/captions_en.srt` has 32 cues.

## 5. Not done / limits

- Final 1080×1920: not rendered (waiting for approval, as the brief requires).
  - The engine renders natively at any fps: motion runs on `useBeat()` time and poses are interpolated, not frame-doubled.
  - A native 60 fps final is therefore possible, at about twice the render time.
- The rigs are flat 2D figures in a 3D set. Camera angles must stay within about 25° of facing them, so the
  over-the-shoulder and lunge shots are built along the Muzan→Tanjiro line rather than a true
  behind-the-back view.
- The draft is 540p. Thin details such as cracks and stitches will read better at 1080p.
