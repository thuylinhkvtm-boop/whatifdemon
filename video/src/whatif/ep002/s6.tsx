import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { V3 } from "../../demo/CameraRig";
import { CHAR_HEIGHT as H } from "../../rig/cast";
import { AKAZA } from "../../rig/characters";
import { animate, Pose, withPose } from "../../rig/pose";
import { AK_GRIN, AK_PUNCH, AK_STANCE, AK_SURPRISED, AK_WINDUP } from "../../rig/poses";
import { RENGOKU_DEMON } from "../../rig/rengoku";
import { useBeat } from "../../time";
import { Aura, Body, Debris, Dust, Flash, FlameAlong, Glow, GroundCracks, ImpactBurst, iv, shakeAfter, shift, Shockwave, ShotCam, ShotDef, Sparks, SpeedLines, Stage } from "../v2/kit2";
import { AK_BLOCK, AK_CROUCH, AK_RECOIL } from "../v2/poses2";
import { AirRings, Arena, FlameRing, RING_R, ScreenSlash, SplitSeam, TwoTone, twoToneFilter } from "./arena6";
import { bladeAt, chestAt, closeOn, Cue3, DemonFlames, Embers3, headAt } from "./kit3";
import { RD_DRAW, RD_FLAME_STANCE, RD_GRIN, RD_LAUNCHED, RD_LOOKBACK, RD_PASS, RD_PLUNGE, RD_SLIDE, RD_STAND } from "./poses3";

// =====================================================================
// SEQUENCE 06 — the rematch, v2 (L09 "immortal rival", L11 "without holding back")
// Redesigned after review so it does not follow the V2.1 fight: its own set
// (a ring of black fire under a blood moon), its own poses and its own beats:
//   split-screen stare → the ring ignites → Akaza's air-punch barrage, Rengoku
//   dissolves → he drops out of the sky onto Akaza's guard (two-tone impact) →
//   uppercut throws him across the ring → the wound knits, a too-wide grin →
//   he drinks the ring of fire → one pass, back to back, and the cut lands late.
// Akaza stands at the left facing +x; Rengoku at the right facing −x.
// =====================================================================
export const S6_LEN = 300;
export const L9 = 6;
export const L11 = 186;

const A = { x: -1.2, z: 0, h: H.akaza };
const R = { z: 0.15, h: H.rengoku };

// beats
const SPLIT = 36; // split screen ends, the ring ignites
const LIT = 58; // ring closed
const BARRAGE = 64;
const PUNCHES = [66, 69, 72, 75, 78, 81];
const VANISH = 74; // Rengoku dissolves into black smoke
const DROP = 90; // reappears high above Akaza
const LAND = 112; // blade meets the raised guard
const UPPER = 128; // Akaza's uppercut
const SLIDE = 142; // lands across the ring, sliding
const HEAL0 = 154;
const HEAL1 = 174;
const DRAW = 188; // pulls the ring into himself
const STANCE = 206;
const GONE = 216;
const PASS = 219; // already behind Akaza
const CUTHIT = 230; // the cut arrives late
const KNEEL = 238;
const LOOKB = 262;
const STOP = 4;

const af = (f: number) => {
  for (const h of [LAND, CUTHIT]) if (f >= h && f < h + STOP) return h;
  return f;
};

// Rengoku's base position (x) and height off the ground (world units)
const rgX = (t: number) =>
  t < DROP
    ? 1.2
    : t < UPPER
      ? -0.95
      : t < SLIDE
        ? iv(t, [UPPER, SLIDE], [-0.95, 2.4], Easing.out(Easing.quad))
        : t < GONE
          ? iv(t, [SLIDE, SLIDE + 8], [2.4, 2.9], Easing.out(Easing.cubic))
          : -2.3;
const rgY = (t: number) => {
  if (t < DROP) return 0;
  if (t < LAND) return iv(t, [DROP, LAND], [3.6, 1.35], Easing.in(Easing.quad));
  if (t < UPPER) return 1.35;
  if (t < SLIDE) {
    const u = (t - UPPER) / (SLIDE - UPPER);
    return Math.max(0, 1.35 * (1 - u) + Math.sin(u * Math.PI) * 1.1);
  }
  return 0;
};
const rgAlpha = (t: number) =>
  t < VANISH ? 1 : t < DROP ? iv(t, [VANISH, VANISH + 3], [1, 0]) : t < GONE ? iv(t, [DROP, DROP + 2], [0, 1]) : iv(t, [GONE, GONE + 1, PASS, PASS + 1], [1, 0, 0, 1]);
const toRig = (y: number) => (y * 960) / R.h;

const akaza6 = (f: number): Pose => {
  let p = animate(f, AK_STANCE, [
    { f: 0, pose: withPose(AK_STANCE, { mouth: "grin", eyeOpen: 1.25, eyeSize: 0.95, browAngle: 22 }) },
    { f: BARRAGE - 6, pose: AK_WINDUP },
    ...PUNCHES.flatMap((t, k) => [
      { f: t - 1, pose: k % 2 ? withPose(AK_PUNCH, { handL: [380, 470], handR: [90, 360] }) : AK_PUNCH, ease: Easing.out(Easing.quad) },
      { f: t + 1, pose: withPose(AK_WINDUP, { mouth: "grin" }) },
    ]),
    { f: DROP + 4, pose: withPose(AK_SURPRISED, { headLift: 14, headTilt: -10 }) },
    { f: LAND - 6, pose: withPose(AK_BLOCK, { handL: [70, 700], handR: [140, 680], headLift: -10, mouth: "grit" }), ease: Easing.out(Easing.cubic) },
    { f: UPPER - 6, pose: withPose(AK_BLOCK, { hip: [-30, 120], handL: [60, 520], handR: [100, 380], mouth: "grin" }) },
    { f: UPPER, pose: withPose(AK_PUNCH, { handR: [250, 760], lean: -14, hip: [10, 160], headLift: 10, mouth: "shout" }), ease: Easing.in(Easing.quad) },
    { f: UPPER + 16, pose: withPose(AK_GRIN, { eyeOpen: 1.2 }) },
    { f: DRAW + 6, pose: withPose(AK_STANCE, { mouth: "o", eyeOpen: 1.3, eyeSize: 0.9 }) },
    { f: GONE, pose: withPose(AK_SURPRISED, { eyeOpen: 1.35 }) },
    { f: CUTHIT, pose: withPose(AK_SURPRISED, { eyeOpen: 1.35 }) },
    { f: CUTHIT + 3, pose: AK_RECOIL, ease: Easing.out(Easing.cubic) },
    { f: KNEEL, pose: withPose(AK_CROUCH, { mouth: "grin", eyeOpen: 1.25, eyeSize: 0.9, browAngle: 14, headLift: 10 }), ease: Easing.out(Easing.cubic) },
  ]);
  if (f >= LAND && f < LAND + 8) p = shift(p, 0, -26 * Math.sin(((f - LAND) / 8) * Math.PI)); // knees buckle under the drop
  return p;
};

const rengoku6 = (f: number): Pose => {
  let p = animate(f, RD_STAND, [
    { f: 0, pose: withPose(RD_STAND, { eyeOpen: 1.3, eyeSize: 1.05, browAngle: 30, mouth: "grin" }) },
    { f: SPLIT, pose: RD_FLAME_STANCE, ease: Easing.out(Easing.cubic) },
    { f: DROP, pose: RD_PLUNGE },
    { f: UPPER, pose: RD_PLUNGE },
    { f: UPPER + 3, pose: RD_LAUNCHED, ease: Easing.out(Easing.cubic) },
    { f: SLIDE - 2, pose: RD_LAUNCHED },
    { f: SLIDE, pose: RD_SLIDE, ease: Easing.out(Easing.quad) },
    { f: HEAL0, pose: withPose(RD_SLIDE, { headLift: -14, eyeOpen: 0.6 }) },
    { f: HEAL1 - 4, pose: withPose(RD_GRIN, { headTilt: 6, mouth: "flat", eyeOpen: 1.0 }), ease: Easing.inOut(Easing.quad) },
    { f: HEAL1 + 8, pose: RD_GRIN, ease: Easing.inOut(Easing.cubic) },
    { f: DRAW, pose: RD_GRIN },
    { f: DRAW + 8, pose: RD_DRAW, ease: Easing.out(Easing.quad) },
    { f: STANCE - 2, pose: RD_DRAW },
    { f: STANCE + 4, pose: RD_FLAME_STANCE, ease: Easing.out(Easing.cubic) },
    { f: GONE, pose: RD_FLAME_STANCE },
    { f: PASS, pose: RD_PASS },
    { f: LOOKB - 6, pose: withPose(RD_PASS, { eyeOpen: 1.0 }) },
    { f: LOOKB + 4, pose: RD_LOOKBACK, ease: Easing.inOut(Easing.quad) },
  ]);
  const y = rgY(f);
  if (y > 0.001) p = shift(p, 0, toRig(y));
  return p;
};

// the tear left by the uppercut knits shut with black threads (no blood)
const Wound6: React.FC<{ f: number }> = ({ f }) => {
  if (f < UPPER || f > HEAL1 + 6) return null;
  const open = iv(f, [UPPER, UPPER + 3, HEAL0, HEAL1], [0, 1, 1, 0.05], Easing.inOut(Easing.cubic));
  const knit = iv(f, [HEAL0, HEAL1], [0, 1]);
  const ang = 0.5;
  return (
    <group position={[6, 160, 0]}>
      <mesh position={[0, 0, 0.2]} rotation={[0, 0, ang]} scale={[Math.max(0.01, open), 1, 1]}>
        <planeGeometry args={[96, 14]} />
        <meshBasicMaterial color="#ff6a12" transparent opacity={0.65 + 0.35 * Math.sin(f * 0.7)} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.25]} rotation={[0, 0, ang]} scale={[Math.max(0.01, open * 0.8), 1, 1]}>
        <planeGeometry args={[80, 5]} />
        <meshBasicMaterial color="#ffe0a0" toneMapped={false} />
      </mesh>
      {[-36, -18, 0, 18, 36].map((d, i) => {
        const g = Math.min(1, (knit - i / 5) * 5);
        if (g <= 0) return null;
        return (
          <mesh key={i} position={[d * Math.cos(ang), d * Math.sin(ang), 0.3]} rotation={[0, 0, ang + Math.PI / 2 + (i % 2 ? 0.3 : -0.3)]}>
            <planeGeometry args={[30 * g, 4]} />
            <meshBasicMaterial color="#0d0607" toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
};

// everything in the arena at beat f (rendered once, or twice for the split screen)
const World: React.FC<{ f: number; shots: ShotDef[]; shake?: (f: number) => number }> = ({ f, shots, shake }) => {
  const ft = af(f);
  const ak = akaza6(ft);
  const rg = rengoku6(ft);
  const rx = rgX(ft);
  const ra = rgAlpha(f);
  const blade = bladeAt(rx, R.z, R.h, 1, rg, 40, 266);
  const rgChest = chestAt(rx, R.z, R.h, 1, rg);
  const akChest = chestAt(A.x, A.z, A.h, 1, ak);
  const ring = f < SPLIT ? 1 : iv(f, [SPLIT, SPLIT + 4, DRAW, DRAW + 22, CUTHIT, CUTHIT + 6, S6_LEN], [0.2, 1, 1, 0.22, 0.22, 0.9, 0.5]);
  const lit = f < SPLIT ? 1 : iv(f, [SPLIT, LIT], [0, 1], Easing.inOut(Easing.quad));
  const fire = iv(f, [0, DRAW, DRAW + 20, CUTHIT, S6_LEN], [0.55, 0.6, 1.4, 0.9, 0.6]) * ra;
  const clash: V3 = [-1.0, 1.55, 0.25];
  const upAt: V3 = [-0.95, 1.85, 0.3];
  return (
    <>
      <ShotCam f={f} end={S6_LEN} shots={shots} shake={shake} />
      <Arena f={f} heat={ring} />
      <FlameRing f={f} amount={ring} lit={lit} />
      <Body spec={AKAZA} pose={ak} x={A.x} z={A.z} h={A.h} native={1} blink={2} />
      {ra > 0.01 && <Body spec={RENGOKU_DEMON} pose={rg} x={rx} z={R.z} h={R.h} native={-1} alpha={ra} blink={-1} overlay={<Wound6 f={f} />} />}
      <DemonFlames f={f} x={rx} z={R.z} h={R.h} amount={fire} w={0.45} />
      {ra > 0.01 && <FlameAlong f={f} a={blade[0]} b={blade[1]} color="#ff5a12" core="#ffd08a" amount={0.7 * ra} size={0.13} />}
      {/* barrage: pink fighting aura, air rings, Rengoku dissolves into black smoke */}
      <Aura f={f} x={A.x} z={A.z} h={A.h} color="#ff5aa0" amount={iv(f, [BARRAGE - 6, BARRAGE, 84, 90], [0, 0.7, 0.7, 0])} />
      <AirRings f={f} shots={PUNCHES} from={[A.x + 0.55, 1.45, A.z + 0.1]} toX={RING_R - 0.2} />
      {PUNCHES.slice(3).map((t) => (
        <Shockwave key={t} f={f} at={[RING_R - 0.3, 1.45, 0.1]} t0={t + 7} size={0.9} color="#9af4ff" len={10} ground={false} />
      ))}
      <Dust f={f} at={[1.2, 0.4, R.z]} t0={VANISH} n={22} spread={0.7} size={0.75} len={30} color="#0d0607" />
      <Embers3 f={f} at={[1.2, 0.2, R.z]} w={0.6} h={2.4} n={20} amount={iv(f, [VANISH, VANISH + 3, VANISH + 20], [0, 1, 0])} />
      {/* the drop: fire trailing upward */}
      {f >= DROP && f < LAND + 2 && <FlameAlong f={f} a={[rx, rgY(f) + 1.2, R.z]} b={[rx, rgY(f) + 4.5, R.z - 0.2]} color="#ff4a10" core="#120806" amount={0.9} size={0.3} n={22} />}
      {/* impact on the guard */}
      <ImpactBurst f={f} at={clash} t0={LAND} size={0.8} color="#ffe0b0" />
      <Sparks f={f} at={clash} t0={LAND} n={22} color="#ffd08a" speed={3.4} />
      <Shockwave f={f} at={[A.x, 0.05, A.z]} t0={LAND} size={4.2} color="#ff8a3a" len={16} />
      <GroundCracks f={f} at={[A.x, 0, A.z]} t0={LAND} r={1.7} n={10} color="#0a0505" glowColor="#ff5a12" />
      <Debris f={f} at={[A.x, 0.1, A.z]} t0={LAND} n={16} color="#2a2020" speed={2.6} size={0.08} />
      <Dust f={f} at={[A.x, 0, A.z]} t0={LAND + 1} n={18} spread={2.0} size={0.8} len={40} color="#3a2a28" />
      {/* uppercut and the slide */}
      <ImpactBurst f={f} at={upAt} t0={UPPER} size={0.6} color="#ffe6f0" />
      <Shockwave f={f} at={upAt} t0={UPPER} size={1.4} ground={false} color="#ffe6f0" />
      {f >= SLIDE && f < SLIDE + 14 && <Sparks f={f} at={[rx + 0.35, 0.05, R.z + 0.1]} t0={SLIDE} n={14} color="#ffb070" speed={2.2} />}
      <Dust f={f} at={[2.7, 0, R.z]} t0={SLIDE} n={14} spread={1.2} size={0.6} len={30} color="#3a2a28" />
      {/* regeneration and the ring pulled in */}
      <Glow at={rgChest} size={0.5} color="#ff5a12" opacity={iv(f, [UPPER, UPPER + 2, HEAL0, HEAL1, HEAL1 + 6], [0, 0.9, 0.4, 0.8, 0])} />
      {f > DRAW &&
        f < STANCE + 6 &&
        [0, 1, 2, 3, 4, 5].map((k) => {
          const a = -1.2 + k * 0.5;
          return (
            <FlameAlong
              key={k}
              f={f}
              a={[Math.sin(a) * RING_R, 0.8, Math.cos(a) * RING_R * 0.4]}
              b={rgChest}
              color="#ff5a12"
              core="#2a0806"
              amount={iv(f, [DRAW, DRAW + 6, STANCE, STANCE + 6], [0, 0.9, 0.9, 0])}
              size={0.18}
              n={14}
              seed={k}
            />
          );
        })}
      <GroundCracks f={f} at={[2.9, 0, R.z]} t0={DRAW + 4} r={1.2} n={9} color="#0a0505" glowColor="#ff5a12" />
      {/* the late cut */}
      <ImpactBurst f={f} at={akChest} t0={CUTHIT} size={0.9} color="#ffb070" />
      <Shockwave f={f} at={akChest} t0={CUTHIT} size={2.8} ground={false} color="#ff8a3a" len={16} />
      <Shockwave f={f} at={[A.x, 0.05, A.z]} t0={CUTHIT} size={4.5} color="#ff5a12" len={20} />
      {f >= CUTHIT && (
        <FlameAlong f={f} a={[akChest[0] - 0.5, akChest[1] - 0.2, akChest[2] + 0.1]} b={[akChest[0] + 0.5, akChest[1] + 0.2, akChest[2] + 0.1]} color="#ff5a12" core="#ffd08a" amount={iv(f, [CUTHIT, CUTHIT + 2, CUTHIT + 40], [0, 1, 0.3])} size={0.24} n={18} />
      )}
      <Embers3 f={f} at={[A.x, 0, 0.2]} w={2.4} h={2.6} n={34} amount={iv(f, [CUTHIT, CUTHIT + 6, S6_LEN], [0, 1, 0.6])} />
    </>
  );
};

export const Seq06: React.FC = () => {
  const f = useBeat();
  const ft = af(f);
  const ak = akaza6(ft);
  const rg = rengoku6(ft);
  const rx = rgX(ft);
  const akHead = headAt(A.x, A.z, A.h, 1, ak, AKAZA);
  const rgHead = headAt(rx, R.z, R.h, 1, rg, RENGOKU_DEMON);
  const rgChest = chestAt(rx, R.z, R.h, 1, rg);
  const akEyes: V3 = [akHead[0] + 0.05, akHead[1] + 0.02, akHead[2] + 0.12];
  const rgEyes: V3 = [rgHead[0] - 0.05, rgHead[1] + 0.02, rgHead[2] + 0.12];
  const shake = shakeAfter([
    [LAND, 0.15],
    [UPPER, 0.09],
    [SLIDE, 0.05],
    [CUTHIT, 0.14],
  ]);

  // split screen (0..SPLIT): Akaza's eyes on top, Rengoku's below
  const top: ShotDef[] = [{ at: 0, ...closeOn(akEyes, 2.25, { dx: 0.3, fov: 30, push: 0.25, ly: -0.3 }) }];
  const bottom: ShotDef[] = [{ at: 0, ...closeOn(rgEyes, 2.7, { dx: -0.3, fov: 30, push: 0.25, ly: -0.02 }) }];

  const shots: ShotDef[] = [
    { at: 0, ...closeOn(rgEyes, 2.25, { fov: 30 }), name: "(split screen)" },
    { at: SPLIT, cam: [0.3, 4.8, 8.4], camTo: [0.2, 2.5, 6.6], look: [0, 0.7, -0.5], lookTo: [0, 1.0, 0], fov: 50, name: "crane down: the ring ignites" },
    { at: BARRAGE, cam: [-0.1, 0.4, 5.6], camTo: [0.05, 0.45, 5.1], look: [0, 1.25, 0], fov: 62, name: "low wide: the barrage" },
    { at: DROP, cam: [-0.3, 0.12, 2.5], camTo: [-0.45, 0.12, 2.3], look: [-1.0, 2.8, 0], lookTo: [-1.0, 2.0, 0], fov: 66, name: "worm's eye: he drops from the sky" },
    { at: LAND, cam: [0.7, 1.7, 6.4], camTo: [0.5, 1.5, 5.8], look: [-0.9, 0.9, 0], fov: 50, name: "wide: the guard holds, the ground breaks" },
    {
      at: UPPER - 2,
      cam: [0, 0, 0],
      look: [0, 0, 0],
      fov: 54,
      roll: -0.14,
      name: "tracking: thrown across the ring",
      fn: (l) => {
        const t = UPPER - 2 + l;
        const x = rgX(t);
        const y = rgY(t);
        return { cam: [x - 0.7, 1.4 + y * 0.6, 4.6] as V3, look: [x, 1.1 + y * 0.9, 0] as V3 };
      },
    },
    {
      at: HEAL0 - 2,
      cam: [0, 0, 0],
      look: [0, 0, 0],
      fov: 36,
      roll: -0.22,
      name: "dutch: the wound knits, the grin",
      fn: (l) => {
        const e = Easing.inOut(Easing.cubic)(Math.min(1, l / 26));
        const p: V3 = [rgChest[0] + (rgHead[0] - rgChest[0]) * e, rgChest[1] + (rgHead[1] - 0.3 - rgChest[1]) * e, rgChest[2]];
        const d = 2.5 + e * 0.6;
        return { cam: [p[0] - 0.35, p[1], p[2] + d] as V3, look: p };
      },
    },
    {
      at: DRAW,
      cam: [0, 0, 0],
      look: [0, 0, 0],
      fov: 52,
      name: "low orbit: he drinks the ring",
      fn: (l) => {
        const a = -0.55 + 0.9 * Math.min(1, l / (GONE - DRAW));
        return { cam: [2.9 + Math.sin(a) * 3.2, 0.5, R.z + Math.cos(a) * 3.2] as V3, look: [2.9, 1.45, R.z] as V3 };
      },
    },
    { at: GONE - 2, cam: [-0.4, 1.25, 7.2], camTo: [-0.65, 1.2, 6.6], look: [-0.6, 1.1, 0], fov: 50, name: "wide: one pass, back to back" },
    { at: KNEEL, ...closeOn(akHead, 3.1, { dx: 0.45, fov: 36, push: 0.3, ly: -0.38 }), name: "CU Akaza on his knees, delighted" },
    { at: LOOKB, cam: [-1.7, 0.4, 3.7], camTo: [-2.0, 0.45, 3.2], look: [-2.3, 1.5, 0], fov: 50, name: "low: the glance back under the moon" },
  ];

  const tone = (f >= LAND && f < LAND + 3) || (f >= CUTHIT && f < CUTHIT + 3);
  const split = f < SPLIT;
  const seamA = 54;
  const seamB = 46;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {split ? (
        <>
          <AbsoluteFill style={{ clipPath: `polygon(0 0, 100% 0, 100% ${seamB}%, 0 ${seamA}%)` }}>
            <Stage bloom={1.3} vignette={0.6}>
              <World f={f} shots={top} />
            </Stage>
          </AbsoluteFill>
          <AbsoluteFill style={{ clipPath: `polygon(0 ${seamA}%, 100% ${seamB}%, 100% 100%, 0 100%)` }}>
            <Stage bloom={1.3} vignette={0.6}>
              <World f={f} shots={bottom} />
            </Stage>
          </AbsoluteFill>
          <SplitSeam a={seamA} b={seamB} />
        </>
      ) : (
        <Stage bloom={1.3} vignette={0.62} filter={twoToneFilter(tone)}>
          <World f={f} shots={shots} shake={shake} />
        </Stage>
      )}
      <TwoTone on={tone} color={f < CUTHIT ? "#ff5a12" : "#ffb21f"} />
      <SpeedLines f={f} amount={iv(f, [BARRAGE, BARRAGE + 2, VANISH + 6, VANISH + 10], [0, 0.8, 0.8, 0])} mode="h" color="#c8f8ff" />
      <SpeedLines f={f} amount={iv(f, [DROP, DROP + 2, LAND, LAND + 1], [0, 1, 1, 0])} color="#120606" />
      <SpeedLines f={f} amount={iv(f, [UPPER, UPPER + 1, UPPER + 10], [0, 1, 0])} color="#ffffff" />
      <ScreenSlash f={f} t0={GONE + 1} />
      <Flash f={f} at={GONE + 1} color="#fff0d0" peak={0.55} len={5} />
      <Flash f={f} at={CUTHIT + 3} color="#ff6a12" peak={0.45} len={12} />
    </AbsoluteFill>
  );
};

// ---------------- sound (beats, sequence-local) ----------------
export const S6_SFX: Cue3[] = [
  { at: SPLIT - 3, file: "es/es2_whoosh_zoom", volume: 0.4 },
  { at: SPLIT, file: "es/fire_large", volume: 0.3 },
  { at: SPLIT + 8, file: "sfx/fire", volume: 0.28 },
  { at: BARRAGE - 6, file: "sfx/charge", volume: 0.3 },
  ...PUNCHES.map((t, k) => ({ at: t, file: k % 2 ? "es/punch_hard" : "sfx/punch", volume: 0.3 })),
  { at: VANISH, file: "es/es2_whoosh_air", volume: 0.32 },
  { at: DROP - 2, file: "sfx/whoosh", volume: 0.5 },
  { at: LAND, file: "sfx/boom", volume: 0.48 },
  { at: LAND, file: "sfx/clang", volume: 0.45 },
  { at: LAND + 2, file: "es/es2_debris_stone", volume: 0.26 },
  { at: UPPER, file: "es/body_blow", volume: 0.6 },
  { at: SLIDE, file: "es/es2_bodyfall", volume: 0.45 },
  { at: HEAL0, file: "sfx/regen", volume: 0.5 },
  { at: HEAL1 + 2, file: "sfx/crack", volume: 0.35 },
  { at: DRAW + 2, file: "es/energy", volume: 0.55 },
  { at: STANCE, file: "es/es2_fireball3", volume: 0.45 },
  { at: GONE, file: "es/swing_b", volume: 0.6 },
  { at: CUTHIT, file: "es/es2_slash_hit", volume: 0.45 },
  { at: CUTHIT, file: "es/es2_fireball1", volume: 0.42 },
  { at: CUTHIT, file: "es/braam", volume: 0.45 },
  { at: CUTHIT, file: "sfx/boom", volume: 0.32 },
  { at: KNEEL, file: "sfx/slam", volume: 0.4 },
];
