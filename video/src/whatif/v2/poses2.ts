import { P2, Pose, PoseDelta, withPose } from "../../rig/pose";
import { AK_PUNCH, AK_STANCE, GY_DRAWN, MZ_STAND, NZ_IDLE, NZ_READY, TJ_GRIP, TJ_IDLE, TJ_STANCE, TJH_IDLE, TM_HEAL } from "../../rig/poses";

// Action poses for V2 (rig units, see rig/pose.ts). Tanjiro is authored
// facing −x, everyone else facing +x; Body mirrors them when needed.

const P = (b: Pose, d: PoseDelta) => withPose(b, d);

// ---------- Tanjiro (demon), faces −x ----------
export const TJ_RUN = P(TJ_IDLE, {
  hip: [0, 152],
  lean: -18,
  headTurn: -0.6,
  gaze: [-1, 0],
  browAngle: 16,
  mouth: "grit",
  elbowL: 1,
  elbowR: 1,
});
export const TJ_CROUCH = P(TJ_IDLE, {
  hip: [14, 112],
  lean: -22,
  footL: [-96, 13],
  footR: [86, 13],
  handL: [-150, 90],
  handR: [110, 150],
  elbowL: -1,
  elbowR: 1,
  headTurn: -0.6,
  gaze: [-1, 0],
  browAngle: 20,
  mouth: "grit",
});
export const TJ_WIND = P(TJ_IDLE, {
  hip: [40, 146],
  lean: 12,
  footL: [-90, 13],
  footR: [90, 13],
  handL: [70, 300],
  handR: [140, 250],
  elbowL: 1,
  frontL: 1,
  headTurn: -0.6,
  gaze: [-1, 0],
  browAngle: 22,
  mouth: "grit",
});
export const TJ_PUNCH = P(TJ_WIND, {
  hip: [-50, 146],
  lean: -22,
  footL: [-150, 13],
  footR: [70, 13],
  handL: [-420, 330],
  handR: [40, 250],
  elbowL: -1,
  frontL: 1,
  headTilt: -6,
  mouth: "shout",
});
export const TJ_SHEATHED_STANCE = P(TJ_GRIP, { hip: [10, 140], footL: [-100, 13], footR: [86, 13], lean: -10 });
// iai cut: blade leaves the sheath forward and rises
export const TJ_CUT = P(TJ_STANCE, {
  hip: [-40, 136],
  lean: -20,
  footL: [-150, 13],
  footR: [80, 13],
  sword: { hands: "R", grip: [-190, 320], angle: 172 },
  handL: [60, 250],
  mouth: "shout",
});
export const TJ_CUT_END = P(TJ_CUT, {
  hip: [-50, 140],
  lean: -14,
  sword: { hands: "R", grip: [-130, 430], angle: 112 },
  mouth: "grit",
});
export const TJ_BLOCK = P(TJ_STANCE, {
  hip: [20, 140],
  lean: 6,
  sword: { hands: "LR", grip: [-90, 330], angle: 96 },
});
export const TJ_DUCK = P(TJ_STANCE, {
  hip: [20, 100],
  lean: -30,
  footL: [-120, 13],
  footR: [100, 13],
  sword: { hands: "LR", grip: [-40, 210], angle: 150 },
  headLift: -6,
});
export const TJ_SLASH_HIGH = P(TJ_STANCE, {
  hip: [-60, 138],
  lean: -22,
  footL: [-170, 13],
  footR: [70, 13],
  sword: { hands: "LR", grip: [-190, 300], angle: -170 },
  mouth: "shout",
});
export const TJ_FLY = P(TJ_IDLE, {
  hip: [0, 170],
  lean: 30,
  footL: [-70, 60],
  footR: [40, 40],
  handL: [-120, 420],
  handR: [160, 380],
  elbowL: 1,
  elbowR: -1,
  headTilt: 20,
  headLift: -10,
  eyeOpen: 1.3,
  eyeSize: 0.7,
  browAngle: -10,
  mouth: "shout",
});
export const TJ_KNEE = P(TJ_IDLE, {
  hip: [10, 100],
  lean: -22,
  footL: [-90, 13],
  footR: [80, 13],
  handL: [-150, 40],
  handR: [-10, 300],
  elbowL: -1,
  elbowR: 1,
  frontR: 1,
  headTilt: -18,
  headLift: -10,
  eyeOpen: 0.2,
  browAngle: 10,
  mouth: "grit",
});
export const TJ_ALLFOURS = P(TJ_KNEE, {
  hip: [30, 110],
  lean: -48,
  handL: [-190, 20],
  handR: [-90, 20],
  frontR: 1,
  headTilt: -26,
  eyeOpen: 1.2,
  eyeSize: 0.7,
  browAngle: -14,
  mouth: "shout",
});
export const TJ_WALK = P(TJ_IDLE, { hip: [0, 168], lean: -4, headTurn: -0.55, gaze: [-0.8, 0], browAngle: 16, mouth: "flat" });

// ---------- Tanjiro human (line 1), faces −x ----------
export const TJH_SCARED = P(TJH_IDLE, {
  hip: [20, 164],
  lean: 8,
  footR: [80, 13],
  handL: [-120, 300],
  handR: [130, 260],
  elbowL: 1,
  frontL: 1,
  headTurn: -0.5,
  gaze: [-1, 0.1],
  eyeOpen: 1.25,
  eyeSize: 0.9,
  browRaise: 0.8,
  browAngle: -10,
  mouth: "o",
});

// ---------- Akaza, faces +x ----------
export const AK_CROUCH = P(AK_STANCE, {
  hip: [-10, 98],
  lean: 28,
  footL: [-110, 13],
  footR: [96, 13],
  handL: [40, 30],
  handR: [170, 70],
  elbowL: -1,
  elbowR: -1,
  headTilt: 12,
  gaze: [1, 0.2],
  mouth: "grin",
});
export const AK_DASH = P(AK_PUNCH, { hip: [40, 150], lean: 34, footL: [-140, 60], footR: [80, 40], handR: [360, 320], handL: [-60, 250] });
export const AK_HOOK = P(AK_PUNCH, { hip: [60, 140], handR: [380, 440], handL: [60, 300], lean: 26 });
export const AK_RECOIL = P(AK_STANCE, {
  hip: [-40, 150],
  lean: -24,
  handL: [-60, 320],
  handR: [40, 360],
  headTilt: -12,
  eyeOpen: 1.3,
  eyeSize: 0.8,
  browAngle: -6,
  mouth: "shout",
});
export const AK_HURT = P(AK_STANCE, {
  hip: [-20, 140],
  lean: 10,
  handL: [100, 260],
  handR: [150, 230],
  headTilt: 8,
  browAngle: 24,
  eyeOpen: 0.9,
  mouth: "grit",
});
export const AK_AIR = P(AK_STANCE, { hip: [0, 170], lean: -10, footL: [-80, 80], footR: [60, 60], handL: [-120, 300], handR: [120, 320] });

// ---------- Nezuko, faces +x ----------
export const NZ_DUCK = P(NZ_READY, { hip: [-10, 100], lean: 30, footL: [-120, 13], footR: [96, 13], sword: { grip: [70, 200], angle: 20 }, headLift: -8 });
export const NZ_RUN = P(NZ_IDLE, { hip: [0, 154], lean: 16, headTurn: 0.6, gaze: [1, 0], browAngle: 12, mouth: "flat", elbowL: -1, elbowR: -1 });

// ---------- Giyu, faces +x ----------
export const GY_SWING = P(GY_DRAWN, { hip: [30, 146], lean: 14, footR: [110, 13], sword: { grip: [230, 330], angle: -8 }, browAngle: 14 });
export const GY_RUN = P(GY_DRAWN, { hip: [0, 158], lean: 14, sword: { hands: "none" }, handL: [-80, 250], handR: [120, 250] });

// ---------- Muzan, faces +x ----------
export const MZ_FIST = P(MZ_STAND, { handR: [60, 500], elbowR: 1, frontR: 1, headTurn: 0.2, gaze: [0.3, 0], eyeOpen: 1, browAngle: 22, mouth: "grin" });
export const MZ_SHOCK = P(MZ_STAND, { headLift: 8, eyeOpen: 1.3, eyeSize: 0.75, browRaise: 0.8, browAngle: -4, mouth: "flat", gaze: [1, 0] });

// ---------- Tamayo, faces +x ----------
export const TM_KNEEL = P(TM_HEAL, { hip: [0, 110], lean: 16, footL: [-90, 13], footR: [80, 13], handL: [180, 220], handR: [230, 260] });

// arm swing for runs/walks (authored frame, forward = `fwd` sign)
export const swingArms = (p: Pose, phase: number, fwd: number, amp = 90): Pose => {
  const s = Math.sin(phase * Math.PI * 2);
  const hx = p.hip[0];
  const hy = p.hip[1];
  const hand = (k: number): P2 => [hx + fwd * (amp * k * s + 20), hy + 110 + Math.abs(s) * 40 * (k * s > 0 ? 1 : 0)];
  return { ...p, handL: hand(1), handR: hand(-1) };
};

// ---------- V2.1 additions (see ANIMATION_REGISTRY.md) ----------
// Akaza raises both forearms in front of his face: the guard that fails
export const AK_BLOCK = P(AK_STANCE, { hip: [-22, 144], lean: -6, handL: [150, 400], handR: [175, 350], frontL: 1, frontR: 1, headLift: -8, browAngle: 26, eyeOpen: 1.15, mouth: "grit" });
// Akaza turns to run from the light: weight thrown back, arms trailing
export const AK_BOLT = P(AK_STANCE, { hip: [-30, 146], lean: -30, footL: [-150, 13], footR: [60, 40], handL: [-200, 280], handR: [-120, 330], headTurn: -0.4, gaze: [-1, 0], eyeOpen: 1.3, eyeSize: 0.7, mouth: "shout" });
// Tanjiro too slow: hands only half up when the fist arrives
export const TJ_LATE_GUARD = P(TJ_SHEATHED_STANCE, { lean: -8, handL: [-130, 330], handR: [-95, 300], elbowL: -1, frontL: 1, frontR: 1, eyeOpen: 1.35, eyeSize: 0.8, browRaise: 0.6, mouth: "o" });
// power activation: low wide stance, blade drawn back, head down, energy gathering
export const TJ_FOCUS = P(TJ_STANCE, { hip: [30, 116], lean: -10, footL: [-160, 13], footR: [130, 13], sword: { hands: "LR", grip: [50, 240], angle: -155 }, headLift: -10, browAngle: 28, eyeOpen: 1.2, eyeSize: 0.6, mouth: "grit" });
// the chase stops at the edge of the light: weight back, lead foot planted
export const TJ_HALT = P(TJ_STANCE, { hip: [40, 148], lean: 14, footL: [-150, 13], footR: [110, 13], sword: { hands: "R", grip: [-60, 250], angle: -150 }, headLift: 4, browAngle: 18, eyeOpen: 1.2, mouth: "grit" });

export { AK_PUNCH, AK_STANCE, NZ_READY, TJ_GRIP, TJ_IDLE, TJ_STANCE, TJH_IDLE };
