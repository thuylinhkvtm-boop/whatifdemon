// Reusable animation library (EP001 V2.1 onward).
// Every key pose and motion helper used in the episodes, grouped by the category
// it serves, so later episodes can pick from here instead of re-authoring.
// Poses are authored for the 960-unit rig (feet at y = 13, forward = the
// character's native facing). Motion helpers turn poses into movement with
// planted feet. See deliverables/v2.1/ANIMATION_REGISTRY.md for each entry's
// use, anticipation/recovery partners, and where it appears in EP001.
import { Pose } from "../rig/pose";
import * as P1 from "../rig/poses";
import * as P2 from "../whatif/v2/poses2";

export type AnimCategory = "locomotion" | "sword" | "hand" | "defense" | "hit" | "power" | "combat-pose";
export type AnimEntry = { id: string; who: string; cat: AnimCategory; pose: Pose; note: string };

const e = (id: string, who: string, cat: AnimCategory, pose: Pose, note: string): AnimEntry => ({ id, who, cat, pose, note });

export const LIBRARY: AnimEntry[] = [
  // locomotion
  e("TJ_RUN", "Tanjiro", "locomotion", P2.TJ_RUN, "sprint key; drive with gait() + swingArms()"),
  e("TJ_WALK", "Tanjiro", "locomotion", P2.TJ_WALK, "measured walk; drive with gait()"),
  e("NZ_RUN", "Nezuko", "locomotion", P2.NZ_RUN, "run key; drive with gait()"),
  e("GY_RUN", "Giyu", "locomotion", P2.GY_RUN, "run key"),
  e("AK_AIR", "Akaza", "locomotion", P2.AK_AIR, "airborne tuck for leaps; pair with shift() arcs"),
  e("AK_BOLT", "Akaza", "locomotion", P2.AK_BOLT, "turn-and-flee: weight thrown back, looks over shoulder"),
  e("TJ_FLY", "Tanjiro", "locomotion", P2.TJ_FLY, "thrown through the air"),
  // sword combat
  e("TJ_GRIP", "Tanjiro", "sword", P1.TJ_GRIP, "hand on hilt (anticipation of a draw)"),
  e("TJ_DRAW", "Tanjiro", "sword", P1.TJ_DRAW, "the draw"),
  e("TJ_CUT", "Tanjiro", "sword", P2.TJ_CUT, "iai cut, execution"),
  e("TJ_CUT_END", "Tanjiro", "sword", P2.TJ_CUT_END, "iai follow-through"),
  e("TJ_SLASH_HIGH", "Tanjiro", "sword", P2.TJ_SLASH_HIGH, "lunging two-hand slash"),
  e("NZ_SLASH", "Nezuko", "sword", P1.NZ_SLASH, "horizontal cut"),
  e("NZ_FOLLOW", "Nezuko", "sword", P1.NZ_FOLLOW, "cut follow-through"),
  e("GY_SWING", "Giyu", "sword", P2.GY_SWING, "practice swing"),
  // hand-to-hand
  e("AK_WINDUP", "Akaza", "hand", P1.AK_WINDUP, "punch anticipation: weight to the rear foot"),
  e("AK_PUNCH", "Akaza", "hand", P1.AK_PUNCH, "straight punch"),
  e("AK_HOOK", "Akaza", "hand", P2.AK_HOOK, "hook"),
  e("AK_DASH", "Akaza", "hand", P2.AK_DASH, "dash-in strike"),
  e("TJ_WIND", "Tanjiro", "hand", P2.TJ_WIND, "punch anticipation"),
  e("TJ_PUNCH", "Tanjiro", "hand", P2.TJ_PUNCH, "rock-smash punch"),
  e("MZ_FIST", "Muzan", "hand", P2.MZ_FIST, "closing fist (curse command)"),
  // dodge & defense
  e("TJ_BLOCK", "Tanjiro", "defense", P2.TJ_BLOCK, "blade guard"),
  e("TJ_DUCK", "Tanjiro", "defense", P2.TJ_DUCK, "duck under a hook"),
  e("TJ_LATE_GUARD", "Tanjiro", "defense", P2.TJ_LATE_GUARD, "guard that arrives too late"),
  e("NZ_DUCK", "Nezuko", "defense", P2.NZ_DUCK, "duck under a swing"),
  e("AK_BLOCK", "Akaza", "defense", P2.AK_BLOCK, "crossed-forearm guard"),
  // hit reaction & knockback
  e("TJ_HIT", "Tanjiro", "hit", P1.TJ_HIT, "body hit, folds forward"),
  e("TJ_KNEE", "Tanjiro", "hit", P2.TJ_KNEE, "down on one knee"),
  e("TJ_ALLFOURS", "Tanjiro", "hit", P2.TJ_ALLFOURS, "collapsed"),
  e("AK_RECOIL", "Akaza", "hit", P2.AK_RECOIL, "thrown back"),
  e("AK_HURT", "Akaza", "hit", P2.AK_HURT, "hurt, guarding the wound"),
  e("MZ_SHOCK", "Muzan", "hit", P2.MZ_SHOCK, "shock take"),
  // power activation
  e("TJ_FOCUS", "Tanjiro", "power", P2.TJ_FOCUS, "low gathering stance before a technique"),
  e("TM_HEAL", "Tamayo", "power", P1.TM_HEAL, "blood-art casting"),
  e("TM_KNEEL", "Tamayo", "power", P2.TM_KNEEL, "kneeling cast"),
  e("MZ_SIGN", "Muzan", "power", P1.MZ_SIGN, "command sign"),
  // combat poses
  e("TJ_STANCE", "Tanjiro", "combat-pose", P1.TJ_STANCE, "drawn-sword guard (asymmetric)"),
  e("TJ_SHEATHED_STANCE", "Tanjiro", "combat-pose", P2.TJ_SHEATHED_STANCE, "iai ready"),
  e("TJ_CROUCH", "Tanjiro", "combat-pose", P2.TJ_CROUCH, "feral crouch"),
  e("TJ_HALT", "Tanjiro", "combat-pose", P2.TJ_HALT, "stops dead, weight back"),
  e("AK_STANCE", "Akaza", "combat-pose", P1.AK_STANCE, "boxer stance (asymmetric)"),
  e("AK_CROUCH", "Akaza", "combat-pose", P2.AK_CROUCH, "landing / loading crouch"),
  e("AK_GRIN", "Akaza", "combat-pose", P1.AK_GRIN, "taunting guard"),
  e("NZ_READY", "Nezuko", "combat-pose", P1.NZ_READY, "sword ready"),
  e("GY_DRAWN", "Giyu", "combat-pose", P1.GY_DRAWN, "sword drawn"),
];

// motion helpers (planted feet, arcs, swings) live in the episode kit
export { gait, shift } from "../whatif/v2/kit2";
export { swingArms } from "../whatif/v2/poses2";
export { step } from "../rig/pose";
