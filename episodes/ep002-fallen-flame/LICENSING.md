# EP002 "The Fallen Flame" — sources and licensing

Fan-made alternate timeline ("What if…"). Not affiliated with or endorsed by the
owners of *Demon Slayer: Kimetsu no Yaiba*. The characters are drawn from scratch
in this repo's own 2D chibi rig (no official art, footage, music or audio is used).
The video opens with the on-screen label **FAN-MADE ALTERNATE TIMELINE**.

## Voices — ElevenLabs (generated 2026-12-11, model `eleven_v4`, on the channel owner's ElevenLabs account)
Original library voices only, no cloning of any real actor. Processed files: `video/public/voice/ep002/LNN.wav`
(trim + loudnorm −18 LUFS, 48 kHz mono, `tts/make_ep002.py`); word timings in `ep002_timing.json`.

| role | ElevenLabs voice | voice id | lines |
|---|---|---|---|
| Narrator | Mark Vale - Deep Storyteller | PXMcl9zGUnc9w7DofLWk | L01, L02, L04, L05, L07, L09, L11, L12, L14, L15 |
| Rengoku | Clive - Inspiring and Determined Hero | dnHIANkC4u76O6OE22jT | L03, L08, L13 |
| Muzan | Silas - Weathered Villain | WzVKtqQpTUUQ2JNx8YxI | L06 (+ two echo copies) |
| Akaza | Edward - Loud, Confident and Cocky | zYcjlYFOd3taleS0gkk3 | L10 (recorded, not used in the cut) |

Commercial use of ElevenLabs output follows the account's ElevenLabs plan terms.

## Music and SFX — Epidemic Sound (channel owner's subscription)
Downloaded through the Epidemic Sound connector on 2026-12-11 and trimmed into `video/public/es/`.
That folder is **gitignored on purpose**: this repo is public and stock audio may not be redistributed
as files. To rebuild it, download each ID below from Epidemic Sound and cut it as in the "used as" column.
YouTube: make sure the channel is allow-listed in Epidemic Sound so Content ID does not claim the video.

| used as (`public/es/…`) | type | Epidemic ID | title | cut |
|---|---|---|---|---|
| music_a.wav | Music | d40dbd7e-4892-3ee0-864e-d6bd658e0f76 | It Has Awoken — Dream Cave | 15.0 s → 59.0 s, scenes 01–06 |
| piano.wav | Music | 9dbe3e69-086b-402c-9efe-8be938d53175 | unseenbloom — Beyza | 0 → 19 s, scenes 07–08 |
| braam.wav | SFX | a618da25-9486-4243-a4ba-1a44a0b78796 | Designed, Braam, Big Impact, Heavy, Cinematic, Epic | 0 → 4.5 s |
| heartbeat.wav | SFX | 2bc5b743-2530-4f1a-8aff-7e2e23895c56 | Human, Heartbeat, Cinematic, 75 BPM | 0 → 8 s |
| fire_large.wav | SFX | 9d01fbc9-5075-4cdb-8e1f-aa121ad277f8 | Fire, Burst, Cinematic, Large Roaring Flame | 0 → 3 s |
| fire_short.wav | SFX | aedfbf2c-2b6e-4ef4-8d0b-689b990b2597 | Fire, Burst, Cinematic, Short Burst | 0 → 3.6 s |
| punch_hard.wav | SFX | 56d155fd-6a52-41a1-8399-fe2b88309c95 | Fight, Impact, Punch, Fist, Hard | 0 → 0.9 s |
| body_blow.wav | SFX | 81d9cb21-85ef-4574-818e-f5ec85c7b632 | Fight, Impact, Heavy Punch, Body Blow | 0 → 0.9 s |
| swing_a.wav / swing_b.wav | SFX | 42899cb1-b3e7-4dda-ac74-08c8987c41d6 | Swooshes, Swish, Sword Swing 01 | 0 → 0.9 s / 3.2 → 4.1 s |
| forest_night.wav | SFX | 527ee829-657a-42de-9a7c-ae338cf2ae1f | Ambience, Insect, Forest, Crickets, Wind, Night 01 | 0 → 62 s |
| dark_drone.wav | SFX | 806254fa-1e99-4d70-8ddd-05c5c0d33b13 | Designed, Drone, Deep, Dark, Scary, Horror | 0 → 12 s |
| energy.wav | SFX | d0be3817-fd47-467d-93d8-26ce7e0491c1 | Scifi, Energy, Electricity, Magic, Power 02 | 0 → 4.5 s |
| (not used) | Music | 5dc6fcb5-1d53-38af-b468-77bca89bdec8 | Hydra — Dream Cave | alternative bed |

## Other sound
`video/public/sfx/*.wav` (whoosh, step, clang, ring, regen, curse, swell, steam, birds, wind/forest/room loops…)
are synthesized in this repo by `video/scripts/make_sfx_v2.py` — original, no licence needed.

## Fonts and code
Subtitles and labels: Inter (SIL Open Font License), falling back to Segoe UI on Windows.
3D/2D rendering: Remotion 4 + three.js (their own licences; Remotion needs a company licence above its free-use threshold).
