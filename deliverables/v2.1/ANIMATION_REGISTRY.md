# ANIMATION REGISTRY — EP001 V2.1

Reusable library: `video/src/anim/library.ts` (`LIBRARY`, one entry per key pose, plus the motion helpers `gait`, `shift`, `swingArms`, `step`).
Poses are authored for the 960-unit rig. Motion between them is built from the same rule everywhere:
anticipation key → execution key (eased in) → impact (hit-stop, impact frame) → reaction → follow-through → recovery key.
Feet: walking/running uses `gait()` (feet planted at world positions, swing arcs), single steps use `step()`. Jumps use `shift()` so contact shadows stay on the floor.

## Coverage vs long-term target

| Group | In library | Target |
|---|---:|---:|
| Locomotion | 7 | 8 |
| Sword combat | 8 | 12 |
| Hand-to-hand combat | 7 | 10 |
| Dodge & defense | 5 | 8 |
| Hit reaction & knockback | 6 | 8 |
| Power activation | 4 | 5 |
| Combat poses | 9 | 10 |
| **Total** | **46** | **61** |

New in V2.1: AK_BLOCK, AK_BOLT, TJ_FOCUS, TJ_HALT, TJ_LATE_GUARD.

## Entries

| ID | Character | Group | Use | Used in sequences |
|---|---|---|---|---|
| `TJ_RUN` | Tanjiro | Locomotion | sprint key; drive with gait() + swingArms() | 01–02, 05, 06–08 |
| `TJ_WALK` | Tanjiro | Locomotion | measured walk; drive with gait() | 06–08 |
| `NZ_RUN` | Nezuko | Locomotion | run key; drive with gait() | 01–02 |
| `GY_RUN` | Giyu | Locomotion | run key | — |
| `AK_AIR` | Akaza | Locomotion | airborne tuck for leaps; pair with shift() arcs | 03–04, 05 |
| `AK_BOLT` (new) | Akaza | Locomotion | turn-and-flee: weight thrown back, looks over shoulder | 05 |
| `TJ_FLY` | Tanjiro | Locomotion | thrown through the air | 05 |
| `TJ_GRIP` | Tanjiro | Sword combat | hand on hilt (anticipation of a draw) | 03–04, 05, 06–08 |
| `TJ_DRAW` | Tanjiro | Sword combat | the draw | 05, 06–08 |
| `TJ_CUT` | Tanjiro | Sword combat | iai cut, execution | 03–04 |
| `TJ_CUT_END` | Tanjiro | Sword combat | iai follow-through | 03–04 |
| `TJ_SLASH_HIGH` | Tanjiro | Sword combat | lunging two-hand slash | 05, 06–08 |
| `NZ_SLASH` | Nezuko | Sword combat | horizontal cut | 01–02 |
| `NZ_FOLLOW` | Nezuko | Sword combat | cut follow-through | 01–02 |
| `GY_SWING` | Giyu | Sword combat | practice swing | 01–02 |
| `AK_WINDUP` | Akaza | Hand-to-hand combat | punch anticipation: weight to the rear foot | 03–04, 05 |
| `AK_PUNCH` | Akaza | Hand-to-hand combat | straight punch | 03–04, 05 |
| `AK_HOOK` | Akaza | Hand-to-hand combat | hook | 05 |
| `AK_DASH` | Akaza | Hand-to-hand combat | dash-in strike | 03–04 |
| `TJ_WIND` | Tanjiro | Hand-to-hand combat | punch anticipation | 01–02 |
| `TJ_PUNCH` | Tanjiro | Hand-to-hand combat | rock-smash punch | 01–02 |
| `MZ_FIST` | Muzan | Hand-to-hand combat | closing fist (curse command) | 06–08 |
| `TJ_BLOCK` | Tanjiro | Dodge & defense | blade guard | 05 |
| `TJ_DUCK` | Tanjiro | Dodge & defense | duck under a hook | 05 |
| `TJ_LATE_GUARD` (new) | Tanjiro | Dodge & defense | guard that arrives too late | 03–04 |
| `NZ_DUCK` | Nezuko | Dodge & defense | duck under a swing | 01–02 |
| `AK_BLOCK` (new) | Akaza | Dodge & defense | crossed-forearm guard | 05 |
| `TJ_HIT` | Tanjiro | Hit reaction & knockback | body hit, folds forward | 03–04 |
| `TJ_KNEE` | Tanjiro | Hit reaction & knockback | down on one knee | 05, 06–08 |
| `TJ_ALLFOURS` | Tanjiro | Hit reaction & knockback | collapsed | 06–08 |
| `AK_RECOIL` | Akaza | Hit reaction & knockback | thrown back | 03–04, 05 |
| `AK_HURT` | Akaza | Hit reaction & knockback | hurt, guarding the wound | 03–04, 05 |
| `MZ_SHOCK` | Muzan | Hit reaction & knockback | shock take | 06–08 |
| `TJ_FOCUS` (new) | Tanjiro | Power activation | low gathering stance before a technique | 05 |
| `TM_HEAL` | Tamayo | Power activation | blood-art casting | 06–08 |
| `TM_KNEEL` | Tamayo | Power activation | kneeling cast | 06–08 |
| `MZ_SIGN` | Muzan | Power activation | command sign | 06–08 |
| `TJ_STANCE` | Tanjiro | Combat poses | drawn-sword guard (asymmetric) | 03–04, 05, 06–08 |
| `TJ_SHEATHED_STANCE` | Tanjiro | Combat poses | iai ready | 03–04 |
| `TJ_CROUCH` | Tanjiro | Combat poses | feral crouch | 01–02, 03–04 |
| `TJ_HALT` (new) | Tanjiro | Combat poses | stops dead, weight back | 05 |
| `AK_STANCE` | Akaza | Combat poses | boxer stance (asymmetric) | 03–04, 05 |
| `AK_CROUCH` | Akaza | Combat poses | landing / loading crouch | 03–04, 05 |
| `AK_GRIN` | Akaza | Combat poses | taunting guard | 03–04, 05 |
| `NZ_READY` | Nezuko | Combat poses | sword ready | 01–02 |
| `GY_DRAWN` | Giyu | Combat poses | sword drawn | 01–02 |

## Motion recipes used in EP001 V2.1

| Recipe | Keys | Where |
|---|---|---|
| Dash punch (Akaza) | AK_WINDUP → AK_CROUCH (load rear leg) → AK_DASH → AK_PUNCH, hit-stop 3 beats, impact frame | Seq04 19.6–20.0 s |
| Too-late guard (Tanjiro) | TJ_SHEATHED_STANCE → TJ_LATE_GUARD at impact → TJ_HIT knockback (airborne arc) | Seq04 19.8–20.5 s |
| Catch, twist, draw, cut | TJ grab (hand pinned to Akaza wrist) → torso twist (lean, head turn) → draw → TJ_CUT_END | Seq04 25.0–26.4 s |
| Stump & regrow | AK_RECOIL → AK_AIR leap back → AK_HURT clutch → AK_STANCE guard while armGrow 0→1 | Seq04 26.4–27.6 s |
| Guard broken | AK_WINDUP → AK_BLOCK → AK_HURT on the cut | Seq05 34.6–36.3 s |
| Power activation | TJ_KNEE → rise (TJ_GRIP) → TJ_DRAW → TJ_STANCE → TJ_FOCUS → dash | Seq05 31.0–34.4 s |
| Chase & halt | TJ_RUN via gait() → TJ_HALT (back-eased stop) → one gait() step back | Seq05 38.9–39.9 s |
| Flee | AK_BOLT → AK_CROUCH → AK_AIR leap into the forest shade | Seq05 38.5–39.6 s |
| Hunter walk & draw | TJ_WALK via gait() → TJ_GRIP → TJ_DRAW → TJ_STANCE → lunge | Seq08 56.6–59.4 s |
