import { Pose, PoseDelta, withPose } from "../../rig/pose";
import { AK_STANCE, MZ_STAND, TJ_HIT, TJ_IDLE, TJ_STANCE, TJH_IDLE } from "../../rig/poses";
import { TJ_CUT, TJ_DUCK, TJ_KNEE, TJ_SLASH_HIGH } from "../v2/poses2";

// EP002 The Fallen Flame: Rengoku poses. Rengoku is authored facing −x
// (like Tanjiro), so the fight keeps Akaza on the left facing +x.
const P = (base: Pose, d: PoseDelta) => withPose(base, d);

// ---------- Rengoku, human (injured) ----------
export const RG_STAND = P(TJ_IDLE, { hip: [0, 172], headTurn: -0.4, gaze: [-0.8, 0], browAngle: 16, eyeOpen: 1.05, mouth: "flat" });
export const RG_STANCE = P(TJ_STANCE, { browAngle: 22, eyeOpen: 1.1, mouth: "grit" });
// knee on the ground, sword arm hanging, breathing hard
export const RG_KNEEL = P(TJ_KNEE, { headTilt: -8, headLift: -4, eyeOpen: 0.75, browAngle: 18, mouth: "grit" });
// looks up at Akaza while kneeling: the decision
export const RG_KNEEL_UP = P(RG_KNEEL, { headTilt: 6, headLift: 6, headTurn: -0.6, gaze: [-1, 0.4], eyeOpen: 1, browAngle: 12, mouth: "flat" });
// transformation: back arched, chest out, head thrown back
export const RG_ARCH = P(TJ_IDLE, {
  hip: [10, 168],
  lean: -16,
  handL: [-170, 150],
  handR: [190, 160],
  elbowL: 1,
  elbowR: -1,
  headTilt: 18,
  headLift: 10,
  headTurn: 0,
  gaze: [0, 1],
  eyeOpen: 1.3,
  eyeSize: 0.6,
  browRaise: 0.6,
  browAngle: -8,
  mouth: "shout",
});
export const RG_CLUTCH = P(TJ_KNEE, { handR: [-30, 360], elbowR: 1, frontR: 1, headTilt: -20, headLift: -14, eyeOpen: 0.4, browAngle: 26, mouth: "grit" });

// ---------- Rengoku, demon ----------
export const RD_STAND = P(RG_STAND, { browAngle: 24, eyeOpen: 0.95, eyeSize: 0.9, mouth: "flat" });
export const RD_SMIRK = P(RD_STAND, { mouth: "smirk", browRaise: -0.3 });
export const RD_RISE = P(RG_STAND, { hip: [0, 176], headTilt: -6, headLift: 0, headTurn: -0.2, gaze: [-0.3, -0.2], eyeOpen: 1.15, eyeSize: 0.75, browAngle: 26, mouth: "flat" });
export const RD_STANCE = P(TJ_STANCE, { browAngle: 28, eyeOpen: 1, eyeSize: 0.85, mouth: "grit" });
export const RD_WALK = P(RG_STAND, { hip: [0, 168], lean: -4, sword: { hands: "R", grip: [40, 230], angle: -110 }, browAngle: 20, mouth: "flat" });
// raises the blade over the boy (fake-out), then turns
export const RD_RAISE = P(RD_STANCE, { hip: [0, 158], lean: 8, sword: { hands: "LR", grip: [-10, 440], angle: 100 }, headTilt: -14, gaze: [0, -0.8], browAngle: 18, mouth: "flat" });
export const RD_TURN = P(RD_STANCE, { hip: [40, 150], lean: 14, headTurn: 0.6, gaze: [1, 0], browAngle: 30, eyeOpen: 1.15, mouth: "grit" });
export const RD_GUARD = P(RD_STANCE, { hip: [30, 140], lean: 6, sword: { hands: "LR", grip: [-90, 330], angle: 96 }, browAngle: 30, mouth: "grit" });
export const RD_DUCK = P(TJ_DUCK, { browAngle: 28, eyeOpen: 1.1, mouth: "grit" });
export const RD_SLASH = P(TJ_SLASH_HIGH, { browAngle: 30, eyeOpen: 1.15, eyeSize: 0.8 });
export const RD_CUT = P(TJ_CUT, { browAngle: 30, eyeOpen: 1.15, eyeSize: 0.8 });
export const RD_HIT = P(TJ_HIT, { mouth: "grit", browAngle: 20 });
export const RD_HEAL = P(RD_STAND, { lean: -6, headTilt: -10, headLift: -4, gaze: [0, -0.6], eyeOpen: 0.85, browAngle: 20, mouth: "smirk" });
// carries Tanjiro across both forearms
export const RD_CARRY = P(RG_STAND, {
  hip: [0, 166],
  lean: -6,
  handL: [-170, 300],
  handR: [-30, 310],
  elbowL: 1,
  elbowR: 1,
  frontL: 1,
  frontR: 1,
  headTilt: -10,
  headTurn: -0.2,
  gaze: [-0.2, -0.6],
  eyeOpen: 0.85,
  browAngle: 8,
  browRaise: 0.2,
  mouth: "flat",
});
export const RD_PAIN = P(RD_CARRY, { lean: -14, headTilt: -18, headLift: -8, eyeOpen: 0.5, browAngle: 26, mouth: "grit" });
export const RD_GENTLE = P(RD_STAND, { headTilt: -6, headTurn: -0.15, gaze: [-0.3, -0.5], eyeOpen: 0.8, eyeSize: 1, browAngle: -6, browRaise: 0.3, mouth: "smile" });

// ---------- Akaza (faces +x) ----------
export const AK_SHOCK = P(AK_STANCE, { hip: [-30, 164], lean: -10, handL: [20, 260], handR: [120, 280], headLift: 12, eyeOpen: 1.35, eyeSize: 0.7, browRaise: 1, browAngle: -8, mouth: "o" });
export const AK_OFFER = P(AK_STANCE, { hip: [0, 168], lean: 8, handL: [-60, 240], handR: [260, 380], elbowR: 1, frontR: 1, headTilt: 6, eyeOpen: 1, browAngle: 10, mouth: "grin" });
export const AK_STAB = P(AK_STANCE, { hip: [-60, 150], lean: -26, handR: [30, 330], handL: [-80, 300], headTilt: -14, headLift: -10, eyeOpen: 1.35, eyeSize: 0.7, browAngle: -6, mouth: "shout" });

// ---------- Tanjiro, human (faces −x) ----------
export const TH_LIE = P(TJH_IDLE, { eyeOpen: 0, mouth: "flat", headTurn: 0, browAngle: 4 });
export const TH_WAKE = P(TJH_IDLE, { hip: [20, 110], lean: -10, footL: [-90, 13], footR: [80, 13], handL: [-150, 40], handR: [60, 40], elbowL: 1, elbowR: -1, headTurn: -0.5, gaze: [-1, 0.2], eyeOpen: 1.2, eyeSize: 0.9, browRaise: 0.7, browAngle: -10, mouth: "o" });

// ---------- Muzan (faces +x) ----------
export const MZ_COMMAND = P(MZ_STAND, { handR: [300, 420], elbowR: 1, frontR: 1, headTilt: 4, headTurn: 0.5, gaze: [1, 0], eyeOpen: 0.85, eyeSize: 0.8, browAngle: 26, mouth: "flat" });

export { RG_STAND as RG_IDLE };

// ---------- added for scenes 02–08 ----------
// Tanjiro slumped on the ground against the train car, unconscious
export const TH_SLUMP = P(TJH_IDLE, {
  hip: [30, 72],
  lean: -16,
  footL: [-128, 13],
  footR: [-78, 13],
  handL: [-70, 70],
  handR: [70, 56],
  elbowL: 1,
  elbowR: -1,
  headTilt: -24,
  headLift: -8,
  headTurn: -0.2,
  eyeOpen: 0,
  browAngle: 8,
  mouth: "flat",
});
// awake, sitting, hands up: terrified of the demon walking to him
export const TH_SCARED_SIT = P(TH_SLUMP, { lean: 6, handL: [-130, 250], handR: [-60, 280], elbowL: 1, elbowR: 1, frontL: 1, frontR: 1, headTilt: 4, headLift: 4, headTurn: -0.5, gaze: [-1, 0.2], eyeOpen: 1.3, eyeSize: 0.85, browRaise: 0.9, browAngle: -12, mouth: "o" });
// limp, carried: legs loose, head back
export const TH_LIMP = P(TJH_IDLE, { hip: [0, 172], footL: [-30, 13], footR: [30, 13], handL: [-60, 160], handR: [60, 160], elbowL: 1, elbowR: -1, headTilt: 10, eyeOpen: 0, mouth: "flat", browAngle: 4 });
// demon Rengoku: blade at Akaza's throat
export const RD_THREAT = P(TJ_STANCE, {
  hip: [-30, 150],
  lean: -4,
  footL: [-150, 13],
  footR: [70, 13],
  sword: { hands: "R", grip: [-150, 420], angle: 178 },
  handL: [70, 250],
  elbowL: -1,
  frontL: 0,
  headTurn: -0.6,
  gaze: [-1, 0],
  browAngle: 30,
  eyeOpen: 1.05,
  eyeSize: 0.85,
  mouth: "grit",
});

// ---------------------------------------------------------------------
// Fight v2 (scene 6 redesign): Rengoku's own fighting poses, built from his
// standing pose instead of the V2.1 Tanjiro fight poses. Native facing −x.
// Flame stance: very low and wide, blade level at the shoulder pointing at the enemy
export const RD_FLAME_STANCE = P(RD_STAND, {
  hip: [24, 112], lean: -16, footL: [-200, 13], footR: [160, 13],
  sword: { hands: "LR", grip: [30, 330], angle: 182 }, elbowL: -1, elbowR: 1,
  headLift: -8, headTilt: -6, gaze: [-1, 0], eyeOpen: 1.3, eyeSize: 1.0, browAngle: 34, mouth: "grin",
});
// dropping out of the sky, both hands driving the blade straight down
export const RD_PLUNGE = P(RD_STAND, {
  hip: [0, 172], lean: 4, footL: [-70, 92], footR: [80, 58],
  sword: { hands: "LR", grip: [10, 330], angle: -90 }, elbowL: -1, elbowR: 1,
  headLift: -4, gaze: [0, -1], eyeOpen: 1.3, eyeSize: 1.0, browAngle: 36, mouth: "shout",
});
// thrown back by the uppercut: legs off the ground, arms flung out
export const RD_LAUNCHED = P(RD_STAND, {
  hip: [40, 160], lean: -30, footL: [-30, 70], footR: [110, 30],
  handL: [-210, 380], sword: { hands: "R", grip: [190, 360], angle: 40 }, elbowL: 1,
  headTilt: 18, headLift: 6, gaze: [0, 1], eyeOpen: 1.2, eyeSize: 0.9, browAngle: 10, mouth: "o",
});
// lands in a slide, blade dragged along the ground for balance
export const RD_SLIDE = P(RD_STAND, {
  hip: [50, 104], lean: -22, footL: [-170, 13], footR: [140, 13],
  sword: { hands: "R", grip: [150, 150], angle: -20 }, handL: [-140, 220], elbowL: 1,
  headLift: -6, gaze: [-1, 0], eyeOpen: 1.15, eyeSize: 0.95, browAngle: 26, mouth: "grit",
});
// the creepy calm after the wound closes: slow head tilt, wide black eyes, too-wide grin
export const RD_GRIN = P(RD_STAND, {
  hip: [0, 164], lean: 2, sword: { hands: "R", grip: [70, 230], angle: -100 },
  headTilt: 24, headLift: 6, headTurn: -0.1, gaze: [0, 0], eyeOpen: 1.38, eyeSize: 1.08, browRaise: 0.4, browAngle: 8, mouth: "grin",
});
// draws the burning ring into himself: free hand open and raised, blade low behind
export const RD_DRAW = P(RD_STAND, {
  hip: [10, 150], lean: 6, footL: [-140, 13], footR: [120, 13],
  handL: [-150, 470], elbowL: 1, frontL: 1, sword: { hands: "R", grip: [120, 250], angle: -40 },
  headLift: 10, headTilt: -4, gaze: [-0.4, 0.6], eyeOpen: 1.3, eyeSize: 1.0, browAngle: 30, mouth: "shout",
});
// after passing through Akaza: frozen in the follow-through, back to back
export const RD_PASS = P(RD_STAND, {
  hip: [-30, 108], lean: -26, footL: [-220, 13], footR: [170, 13],
  sword: { hands: "R", grip: [-200, 250], angle: -160 }, handL: [90, 290], elbowL: -1,
  headLift: -10, gaze: [-1, 0], eyeOpen: 0.4, eyeSize: 1.0, browAngle: 30, mouth: "flat",
});
// glance back over the shoulder at the kneeling Akaza
export const RD_LOOKBACK = P(RD_STAND, {
  hip: [0, 168], lean: -2, sword: { hands: "R", grip: [-60, 230], angle: -120 },
  headTurn: 0.75, headTilt: 6, gaze: [1, -0.1], eyeOpen: 1.1, eyeSize: 1.0, browAngle: 26, mouth: "smirk",
});
