import { Easing, interpolate } from "remotion";
import { ArmPose, ArmsPose, REST } from "./Sprite";

// Frame-driven acting helpers: arm poses, gestures timed to the narration,
// and blinks. Everything is a pure function of the frame number.

export const mix = (p: ArmPose, q: ArmPose, t: number): ArmPose => ({
  a: p.a + (q.a - p.a) * t,
  b: p.b + (q.b - p.b) * t,
});

// 0 → 1 → 0 envelope: rises over `rise` frames from `start`, holds, falls by `end`.
export const envelope = (frame: number, start: number, end: number, rise = 6) =>
  interpolate(frame, [start, start + rise, end - rise, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

// 0 → 1 and stays there.
export const ramp = (frame: number, start: number, rise = 6) =>
  interpolate(frame, [start, start + rise], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.6)),
  });

// Hand up beside the head, forearm rocking side to side.
export const waving = (frame: number, speed = 0.55): ArmPose => ({
  a: 135,
  b: 5 + Math.sin(frame * speed) * 25,
});

// Arm raised up and out beside the head, pointing at the heart overhead.
// (Straight up would hide behind the big head: arms are drawn behind the body.)
export const POINT_UP: ArmPose = { a: 128, b: 28 };
// Fist pumped up beside the shoulder.
export const FIST_UP: ArmPose = { a: 100, b: 60 };
// Arms flung out in alarm.
export const FLAIL = (frame: number): ArmPose => ({ a: 120 + Math.sin(frame * 1.3) * 18, b: 30 });
// Elbows out, forearms up, palms open: a sheepish "oops" shrug.
export const SHRUG: ArmPose = { a: 55, b: 85 };

export const rest = (): ArmsPose => ({ left: REST, right: REST });

// Short blink about every 2.5–3.5 s, offset per character.
export const blinking = (frame: number, seed: number) => {
  const period = 78 + (seed % 3) * 17;
  return (frame + seed * 29) % period < 3;
};
