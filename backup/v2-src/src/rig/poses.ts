import { Pose, PoseDelta, STAND, withPose } from "./pose";

// Key poses for the WHAT IF cast (rig units, see pose.ts).
// Akaza is authored facing +x (toward screen right), Tanjiro facing −x, so
// in the train fight they face each other with Akaza on the left. Every leg
// stays within reach (hip joint to foot ≤ thigh + shin), so planted feet
// never slide or float.

const P = (base: Pose, d: PoseDelta) => withPose(base, d);

// ---------------- Akaza (faces +x) ----------------

export const AK_STANCE = P(STAND, {
  hip: [-6, 150],
  lean: 6,
  footL: [-104, 13],
  footR: [84, 13],
  handL: [64, 318], // rear fist by the chin
  handR: [214, 348], // lead fist forward
  elbowL: -1,
  elbowR: -1,
  frontL: 1,
  frontR: 1,
  headTurn: 0.55,
  gaze: [0.8, 0],
  browAngle: 14,
  eyeSize: 0.92,
  mouth: "smirk",
});

// weight goes back before the strike: hip sinks to the rear foot, the
// punching fist chambers at the hip
export const AK_WINDUP = P(AK_STANCE, {
  hip: [-44, 140],
  lean: -12,
  handR: [-40, 240],
  handL: [150, 350],
  elbowR: -1,
  frontR: 0,
  headTilt: -4,
  browAngle: 20,
  eyeOpen: 0.8,
  mouth: "grit",
});

// lunge: both feet stepped forward (+100), torso thrown over the front foot
export const AK_PUNCH = P(AK_STANCE, {
  hip: [96, 140],
  lean: 20,
  footL: [-8, 13],
  footR: [188, 13],
  handR: [470, 300],
  handL: [40, 260],
  elbowR: -1,
  frontR: 1,
  frontL: 0,
  headTilt: 10,
  headTurn: 0.8,
  gaze: [1, -0.2],
  browAngle: 22,
  eyeOpen: 1,
  mouth: "shout",
});

export const AK_SURPRISED = P(AK_STANCE, {
  hip: [-10, 168],
  lean: -6,
  handL: [10, 250],
  handR: [150, 290],
  headLift: 10,
  headTilt: -5,
  eyeOpen: 1.25,
  eyeSize: 1.18,
  browRaise: 1,
  browAngle: -6,
  mouth: "o",
});

export const AK_GRIN = P(AK_STANCE, {
  hip: [-14, 142],
  lean: 10,
  handL: [80, 330],
  handR: [230, 366],
  headTilt: 6,
  eyeOpen: 0.85,
  browAngle: 22,
  browRaise: -0.4,
  mouth: "grin",
});

// ---------------- Tanjiro, demon (faces −x) ----------------

export const TJ_IDLE = P(STAND, {
  hip: [0, 170],
  footL: [-54, 13],
  footR: [46, 13],
  handL: [-120, 220],
  handR: [140, 220],
  elbowL: -1,
  elbowR: -1,
  headTurn: -0.45,
  gaze: [-0.7, 0],
  browAngle: 8,
  mouth: "flat",
});

// fist in the belly: hips knocked back (+x), shoulders fold over the fist,
// arms fling back, feet stay planted with bent knees
export const TJ_HIT = P(TJ_IDLE, {
  hip: [40, 150],
  lean: -24,
  handL: [-60, 330],
  handR: [210, 330],
  elbowL: 1,
  elbowR: -1,
  frontL: 0,
  frontR: 0,
  headTilt: -16,
  headLift: -14,
  headTurn: -0.3,
  gaze: [0, 0],
  eyeOpen: 1.3,
  eyeSize: 0.72,
  browRaise: 0.8,
  browAngle: -10,
  mouth: "shout",
});

// still standing after the hit, looking down at the wound
export const TJ_LOOKDOWN = P(TJ_IDLE, {
  hip: [14, 162],
  lean: -8,
  handL: [-60, 268],
  handR: [140, 210],
  elbowL: 1,
  frontL: 1,
  headTilt: -10,
  headTurn: -0.15,
  gaze: [0, -1],
  eyeOpen: 1,
  eyeSize: 1,
  browRaise: 0.3,
  browAngle: 0,
  mouth: "flat",
});

// hand on the hilt at the left hip (the sheath side, toward Akaza)
export const TJ_GRIP = P(TJ_LOOKDOWN, {
  hip: [10, 156],
  lean: -4,
  headTilt: 0,
  headTurn: -0.55,
  gaze: [-1, 0],
  browAngle: 16,
  browRaise: -0.2,
  mouth: "grit",
  handL: [-150, 250],
  elbowR: 1,
  frontR: 1,
  sword: { hands: "R", grip: [-36, 214], angle: -148 },
});

// draw: the blade slides out along the sheath line
export const TJ_DRAW = P(TJ_GRIP, {
  sword: { hands: "R", grip: [150, 344], angle: -148 },
});

// two-handed guard, blade up toward Akaza
export const TJ_STANCE = P(TJ_GRIP, {
  hip: [12, 146],
  lean: -6,
  footL: [-100, 13],
  footR: [84, 13],
  elbowL: -1,
  elbowR: 1,
  frontL: 1,
  frontR: 1,
  sword: { hands: "LR", grip: [-96, 300], angle: 148 },
  headTurn: -0.6,
  gaze: [-1, 0],
  browAngle: 20,
  eyeOpen: 0.9,
  mouth: "grit",
});

// ---------------- Nezuko, slayer (faces +x) ----------------

export const NZ_IDLE = P(STAND, {
  hip: [0, 172],
  footL: [-46, 13],
  footR: [44, 13],
  handL: [-120, 222],
  handR: [-40, 214], // resting on the hilt
  elbowR: 1,
  frontR: 1,
  sword: { hands: "none" },
  headTurn: 0.3,
  gaze: [0.4, 0],
  mouth: "smile",
});

export const NZ_READY = P(NZ_IDLE, {
  hip: [-6, 150],
  lean: 4,
  footL: [-96, 13],
  footR: [76, 13],
  sword: { hands: "LR", grip: [96, 300], angle: 40 },
  elbowL: -1,
  elbowR: -1,
  frontL: 1,
  frontR: 1,
  headTurn: 0.5,
  gaze: [1, 0],
  browAngle: 14,
  mouth: "flat",
});

export const NZ_SLASH = P(NZ_READY, {
  hip: [40, 142],
  lean: 16,
  footL: [-60, 13],
  footR: [130, 13],
  sword: { hands: "LR", grip: [210, 330], angle: 10 },
  headTilt: 6,
  browAngle: 20,
  mouth: "shout",
});

export const NZ_FOLLOW = P(NZ_SLASH, {
  hip: [56, 146],
  lean: 22,
  sword: { hands: "LR", grip: [180, 200], angle: -40 },
  headTilt: 8,
  eyeOpen: 0.85,
  mouth: "grit",
});

// ---------------- Giyu (faces +x) ----------------

export const GY_STAND = P(STAND, {
  hip: [0, 176],
  footL: [-50, 13],
  footR: [48, 13],
  handL: [-40, 220], // resting on the hilt
  handR: [150, 224],
  elbowL: -1,
  frontL: 1,
  headTurn: 0.25,
  gaze: [0.3, 0],
  eyeOpen: 0.8,
  mouth: "flat",
});

export const GY_POINT = P(GY_STAND, {
  handR: [300, 400],
  elbowR: 1,
  frontR: 1,
  lean: 4,
  headTurn: 0.5,
  gaze: [1, 0],
  browAngle: 8,
});

export const GY_DRAWN = P(GY_STAND, {
  hip: [-6, 152],
  footL: [-96, 13],
  footR: [80, 13],
  sword: { hands: "LR", grip: [100, 290], angle: 20 },
  elbowL: -1,
  elbowR: -1,
  frontL: 1,
  frontR: 1,
  headTurn: 0.5,
  gaze: [1, 0],
  browAngle: 12,
});

// ---------------- Muzan (faces +x) ----------------

export const MZ_STAND = P(STAND, {
  hip: [0, 186],
  footL: [-40, 13],
  footR: [40, 13],
  handL: [-70, 250], // hands loosely behind/at the sides
  handR: [130, 230],
  elbowL: 1,
  elbowR: -1,
  headTurn: 0.3,
  gaze: [0.6, 0],
  eyeOpen: 0.75,
  browAngle: 6,
  mouth: "smirk",
});

export const MZ_REACH = P(MZ_STAND, {
  lean: 8,
  handR: [330, 380],
  elbowR: 1,
  frontR: 1,
  headTurn: 0.6,
  gaze: [1, -0.1],
  eyeOpen: 0.9,
  mouth: "grin",
  browAngle: 14,
});

// two fingers raised before the face: the remote curse sign
export const MZ_SIGN = P(MZ_STAND, {
  handR: [40, 520],
  elbowR: 1,
  frontR: 1,
  headTilt: -4,
  headTurn: 0.1,
  gaze: [0, 0],
  eyeOpen: 0.12,
  browAngle: 18,
  mouth: "flat",
});

export const MZ_HUNGRY = P(MZ_STAND, {
  lean: 6,
  headTilt: 6,
  headTurn: 0.6,
  gaze: [1, 0],
  eyeOpen: 1.1,
  eyeSize: 0.8,
  browAngle: 20,
  mouth: "grin",
});

// ---------------- Tamayo (faces +x) ----------------

export const TM_STAND = P(STAND, {
  hip: [0, 170],
  footL: [-30, 13],
  footR: [30, 13],
  handL: [20, 230], // hands folded in front
  handR: [60, 236],
  elbowL: -1,
  elbowR: 1,
  frontL: 1,
  frontR: 1,
  headTurn: 0.3,
  gaze: [0.5, 0],
  eyeOpen: 0.85,
  browAngle: -4,
  mouth: "flat",
});

export const TM_HEAL = P(TM_STAND, {
  lean: 10,
  handL: [170, 330],
  handR: [230, 350],
  elbowL: -1,
  elbowR: -1,
  headTurn: 0.55,
  gaze: [1, -0.3],
  browAngle: 10,
  mouth: "flat",
});

// ---------------- Tanjiro, human / turning (faces −x) ----------------

export const TJH_IDLE = P(STAND, {
  hip: [0, 172],
  footL: [-50, 13],
  footR: [50, 13],
  handL: [-140, 222],
  handR: [140, 222],
  elbowL: 1,
  elbowR: -1,
  headTurn: -0.2,
  mouth: "smile",
});

// the turn: arched back, head thrown up, arms clawed
export const TJ_TURN = P(TJH_IDLE, {
  hip: [0, 158],
  lean: 10,
  handL: [-210, 380],
  handR: [210, 380],
  elbowL: 1,
  elbowR: -1,
  headTilt: 10,
  headLift: 12,
  eyeOpen: 1.3,
  eyeSize: 0.75,
  browAngle: 20,
  mouth: "shout",
});
