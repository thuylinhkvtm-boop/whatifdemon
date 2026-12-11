# EP002 "The Fallen Flame" — sources and licensing

Fan-made alternate timeline ("What if…"). Not affiliated with or endorsed by the
owners of *Demon Slayer: Kimetsu no Yaiba*. The characters are drawn from scratch
in this repo's own 2D chibi rig (no official art, footage, music or audio is used).
The video opens with the on-screen label **FAN-MADE ALTERNATE TIMELINE**.

## Voices — ElevenLabs (generated 2026-12-11, model `eleven_v4` with audio tags, on the channel owner's ElevenLabs account)
Round 3 regenerated every line with emotion tags (ElevenLabs flow `CKENeQCozkbyt2pXxZRO`, two takes per line, about 1,118 credits);
the tagged prompts are in `SCRIPT_AND_SHOTS.md`. Original library voices only, no cloning of any real actor. Processed files: `video/public/voice/ep002/LNN.wav`
(trim + loudnorm −18 LUFS, 48 kHz mono, `tts/make_ep002.py`); word timings in `ep002_timing.json`.

| role | ElevenLabs voice | voice id | lines |
|---|---|---|---|
| Narrator | Mark Vale - Deep Storyteller | PXMcl9zGUnc9w7DofLWk | L01, L02, L04, L05, L07, L09, L11, L12, L14, L15, L16 |
| Rengoku | Clive - Inspiring and Determined Hero | dnHIANkC4u76O6OE22jT | L03, L08, L13 |
| Muzan | Silas - Weathered Villain | WzVKtqQpTUUQ2JNx8YxI | L06 (+ two echo copies) |
| Akaza | Edward - Loud, Confident and Cocky | zYcjlYFOd3taleS0gkk3 | L10 (recorded, not used in the cut) |

Round 4 added the outro line L16 with the same narrator voice (same flow, two takes, 70 credits; take b, generation `l68gTdNVD4AA3VLe7Y5s`).

Commercial use of ElevenLabs output follows the account's ElevenLabs plan terms.

## Music and SFX — Epidemic Sound (channel owner's subscription)
Downloaded through the Epidemic Sound connector on 2026-12-11 and trimmed into `video/public/es/`.
That folder is **gitignored on purpose**: this repo is public and stock audio may not be redistributed
as files. To rebuild it, download each ID below from Epidemic Sound and cut it as in the "used as" column.
YouTube: make sure the channel is allow-listed in Epidemic Sound so Content ID does not claim the video.

Round 3 (one music track per scene, wider SFX palette). New files are cut by `video/scripts/prep_es_round3.py`
(music: loudnorm −18 LUFS, 0.5 s before the scene to 0.6 s after it; SFX: leading silence removed, peak −3 dBFS).

| used as (`public/es/…`) | type | Epidemic ID | title | cut / where |
|---|---|---|---|---|
| m_s1.wav | Music | b4d8e5b5-b979-4f46-a3eb-e6bbb2616ed6 | The Logic of Tyrants — Hampus Naeselius | 11.5 → 18.5 s, scene 01 |
| m_s2.wav | Music | 1b225e41-f112-4790-a4bc-0f0e268a86a5 | Return — Hampus Naeselius | 7.5 → 16.6 s, scene 02 |
| m_s3.wav | Music | a8d5f15f-0542-495c-bf1f-8257ce84e84c | Kill Protocol — Dream Cave | 17.5 → 25.5 s, scene 03 |
| m_s4.wav | Music | 48f6e023-6b36-4723-9ec5-7a9d059a3f6b | Annihilated — Blue Saga | 1.5 → 7.8 s, scene 04 |
| m_s5.wav | Music | a5b8c42b-a800-4ad2-9070-482021b9e6e5 | On the Brink of Glory — Dian Shuai | 39.5 → 46.6 s, scene 05 |
| m_s6.wav | Music | aec9f176-2828-47ff-921c-bf9c2db4bbc1 | Machina Soldier — Rachel Sandy | 7.5 → 18.6 s, scene 06 |
| m_s7.wav | Music | edcbc97e-49a6-4646-9383-eed875208adc | To Witness in Silence — Erasmus Talbot | 24.5 → 31.7 s, scene 07 |
| piano.wav | Music | 9dbe3e69-086b-402c-9efe-8be938d53175 | unseenbloom — Beyza | 0 → 19 s, scene 08 |
| es2_heart_evil.wav | SFX | 44f4869f | Human, Heartbeat, Designed, Evil Heartbeat, Fat Bass | 0 → 6 s, scenes 01, 04 |
| es2_strings.wav | SFX | c912245c | Musical, Stinger, Orchestral, Strings, Tension, Horror, Riser, Swell | whole, scenes 01 and 09 |
| es2_boom_deep.wav | SFX | 2f0a40ab | Designed, Boom, Cinematic, Deep, Boom, Impact | whole, scenes 01, 05 |
| es2_whoosh_zoom.wav | SFX | ef3da4c3 | Swooshes, Whoosh, Fast, Close, Airy, Zoom 01 | whole, scenes 01, 06 |
| es2_whispers.wav | SFX | 6d78213c | Voices, Whisper, Misc, Ghostly, Evil, Spirit, Haunted Ship 02 | 2 → 8 s, scenes 02, 04 |
| es2_growl.wav | SFX | 16e97b39 | Creatures, Humanoid, Demon, Evil Demonic Growl | whole, scenes 02, 08 |
| es2_bones.wav | SFX | 4cc0fb96 | Gore, Flesh, Tearing, Breaking Bones 11 | 0 → 1.6 s, very low, scene 03 (transformation, nothing shown) |
| es2_riser.wav | SFX | 7aa69876 | Designed, Riser, Cinematic Reverse Impact, Crescendo, Tension Build 01 | 6.2 s → end, scene 03 |
| es2_boom_low.wav | SFX | d106e784 | Designed, Boom, Impact, Dark, Cinematic, Low Hit | whole, scene 03 |
| es2_debris_stone.wav | SFX | a84a419c | Rocks, Crash & Debris, Heavy, Big Hit, Stone Debris 05 | 0 → 3.2 s, scenes 03, 06 |
| es2_wind_grass.wav | SFX | 84b9e7cf | Wind, Tonal, Wind Howling, Grass Blowing In Wind 04 | 10 → 24 s, ambience scene 03 |
| es2_step_forest.wav | SFX | 2c9ebb85 | Footsteps, Human, Forest, Dirt, Normal Tempo | 2 → 5.2 s, scenes 05, 07 |
| es2_katana.wav | SFX | a0e2095c | Weapons, Sword, Katana, Draw, Stop, Sheathe | whole, scene 05 |
| es2_whoosh_air.wav | SFX | 558b9994 | Designed, Whoosh, Air, Passby, Fast | whole, scenes 05, 06 |
| es2_bodyfall.wav | SFX | 4c6c238e | Fight, Bodyfall, Body Fall Ground, Impact 02 | 0 → 1.8 s, scenes 06, 07 |
| es2_fireball3.wav / es2_fireball1.wav | SFX | 333716de / 23eaf70e | Fire, Whoosh, Flame, Fireball, Medium 03 / 01 | whole, scene 06 (fireball3 also in 09) |
| es2_slash_hit.wav | SFX | 3e408d2d | Weapons, Sword, Swipe, Body Hit, Slash | whole, scene 06 |
| es2_slash_air.wav | SFX | b1ab6677 | Weapons, Sword, Slash, Swing In Air 02 | downloaded, not used |
| es2_sizzle.wav | SFX | c32442c3 | Fire, Sizzle, Long, Burning, Dark Sizzling | 1 → 5 s, scene 07 (sun burns) |
| es2_dawn.wav | SFX | 02bc0295 | Ambience, Forest, Dawn, Lithuania | 20 → 34 s, ambience scenes 07–08 |
| es2_stinger.wav | SFX | ea3b8b95 | Designed, Stinger, Cinematic, Hit, Big, Dark, Creepy, Horror 02 | whole, scene 08 (the eyes) |

SFX IDs are the first block of the Epidemic Sound ID; search the full ID with the Epidemic Sound connector by title.

Earlier rounds (still used where noted):

| used as (`public/es/…`) | type | Epidemic ID | title | cut / where |
|---|---|---|---|---|
| music_a.wav | Music | d40dbd7e-4892-3ee0-864e-d6bd658e0f76 | It Has Awoken — Dream Cave | not used since round 3 |
| braam.wav | SFX | a618da25-9486-4243-a4ba-1a44a0b78796 | Designed, Braam, Big Impact, Heavy, Cinematic, Epic | 0 → 4.5 s, scenes 03, 06 |
| heartbeat.wav | SFX | 2bc5b743-2530-4f1a-8aff-7e2e23895c56 | Human, Heartbeat, Cinematic, 75 BPM | 0 → 8 s, scenes 02, 05 |
| fire_large.wav | SFX | 9d01fbc9-5075-4cdb-8e1f-aa121ad277f8 | Fire, Burst, Cinematic, Large Roaring Flame | 0 → 3 s, scenes 01, 06 |
| fire_short.wav | SFX | aedfbf2c-2b6e-4ef4-8d0b-689b990b2597 | Fire, Burst, Cinematic, Short Burst | 0 → 3.6 s, scene 03 |
| punch_hard.wav | SFX | 56d155fd-6a52-41a1-8399-fe2b88309c95 | Fight, Impact, Punch, Fist, Hard | 0 → 0.9 s, scene 06 |
| body_blow.wav | SFX | 81d9cb21-85ef-4574-818e-f5ec85c7b632 | Fight, Impact, Heavy Punch, Body Blow | 0 → 0.9 s, scene 06 |
| swing_a.wav / swing_b.wav | SFX | 42899cb1-b3e7-4dda-ac74-08c8987c41d6 | Swooshes, Swish, Sword Swing 01 | 0 → 0.9 s / 3.2 → 4.1 s, scenes 05 / 06, 07 |
| forest_night.wav | SFX | 527ee829-657a-42de-9a7c-ae338cf2ae1f | Ambience, Insect, Forest, Crickets, Wind, Night 01 | 0 → 62 s, ambience scenes 01, 02, 05, 06 |
| dark_drone.wav | SFX | 806254fa-1e99-4d70-8ddd-05c5c0d33b13 | Designed, Drone, Deep, Dark, Scary, Horror | 0 → 12 s, scene 04 |
| energy.wav | SFX | d0be3817-fd47-467d-93d8-26ce7e0491c1 | Scifi, Energy, Electricity, Magic, Power 02 | 0 → 4.5 s, scene 06 |

## Other sound
`video/public/sfx/*.wav` (whoosh, step, clang, ring, regen, curse, swell, steam, birds, wind/forest/room loops…)
are synthesized in this repo by `video/scripts/make_sfx_v2.py` — original, no licence needed.

## Fonts and code
Subtitles and labels: Inter (SIL Open Font License), falling back to Segoe UI on Windows.
3D/2D rendering: Remotion 4 + three.js (their own licences; Remotion needs a company licence above its free-use threshold).
