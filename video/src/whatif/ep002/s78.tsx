import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { V3 } from "../../demo/CameraRig";
import * as THREE from "three";
import { glow } from "../../demo/textures";
import { CHAR_HEIGHT as H } from "../../rig/cast";
import { AKAZA } from "../../rig/characters";
import { TANJIRO_HUMAN } from "../../rig/characters2";
import { animate, Pose, withPose } from "../../rig/pose";
import { RENGOKU_DEMON } from "../../rig/rengoku";
import { useBeat } from "../../time";
import { Body, iv, ramp, shift, ShotCam, ShotDef, Stage, wpt } from "../v2/kit2";
import { AK_CROUCH, AK_DASH, AK_HURT } from "../v2/poses2";
import { BurningCut, Scorch, StitchScar } from "./marks78";
import { chestAt, closeOn, cue3, Cue3, DemonFlames, Embers3, headAt, Wisps } from "./kit3";
import { POS, TanjiroSit } from "./layout3";
import { RD_CARRY, RD_GENTLE, RD_PAIN, RD_STAND, RD_WALK, TH_LIMP, TH_SCARED_SIT, TH_SLUMP } from "./poses3";
import { DawnEdge, SHADE_X, TREE } from "./sets3";

const { R, T } = POS;
const Z = 3.2; // the front strip of the clearing, in front of the wreck
const TS = { x: TREE.x - 0.45, z: TREE.z + 0.75 }; // where Tanjiro is laid in the shade
const eyesOf = (head: V3, dx: number): V3 => [head[0] + dx, head[1] + 0.02, head[2] + 0.14];
const sunOn = (x: number) => (x < SHADE_X ? 1 : iv(x, [SHADE_X, SHADE_X + 0.4], [1, 0]));
const tintFor = (x: number, dawn: number) => {
  const s = sunOn(x);
  // in the sun: warm and a little burned; in the shade: cool and dim
  const warm: [number, number, number] = [255, 214 - dawn * 30, 190 - dawn * 50];
  const cool: [number, number, number] = [150, 160, 190];
  const c = warm.map((w, i) => Math.round(cool[i] + (w - cool[i]) * s));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

// A carried body: the limp pose turned on its side across the arms.
const Carried: React.FC<{ at: V3; dir: 1 | -1; tint: string }> = ({ at, dir, tint }) => {
  const h = T.h * 0.82;
  const hip = (172 * h) / 960;
  return (
    <group position={[at[0] - dir * hip, at[1] + 0.12, at[2] + 0.03]} rotation={[0, 0, (-dir * Math.PI) / 2 + dir * 0.12]}>
      <Body spec={TANJIRO_HUMAN} pose={TH_LIMP} x={0} z={0} h={h} native={-1} blink={-1} tint={tint} />
    </group>
  );
};

// =====================================================================
// SEQUENCE 07 — the price of power (L12)
// =====================================================================
export const S7_LEN = 184;
export const L12 = 15;
const SUN7 = cue3(12, "sun", L12) - 6;
const WALK7 = cue3(12, "Rengoku", L12) - 30;
const BURN7 = cue3(12, "terrible", L12) - 20;
const SHADE7 = cue3(12, "price", L12) - 8;
const LAY7 = SHADE7 + 22; // lays the boy down
const BACK7 = LAY7 + 8; // steps back into the dark

// cause → effect from scene 6: Akaza still carries the burning cut; the dawn
// finds him first, he clutches the wound and flees into the trees
const A7 = { x: -2.4, z: -1.2, h: H.akaza };
const AKLIGHT = 12; // first light touches him
const AKUP = 22; // up, holding the wound
const AKRUN = 32; // the leap away
const akX7 = (t: number) => iv(t, [AKRUN, AKRUN + 14], [A7.x, A7.x - 5.2], Easing.in(Easing.quad));
const akY7 = (t: number) => (t < AKRUN ? 0 : Math.sin(Math.min(1, (t - AKRUN) / 14) * Math.PI) * 0.9);
const akaza7 = (f: number): Pose => {
  let p = animate(f, withPose(AK_CROUCH, { mouth: "grin", eyeOpen: 1.15, browAngle: 14, headLift: 8 }), [
    { f: 0, pose: {} },
    { f: AKLIGHT, pose: {} },
    { f: AKLIGHT + 4, pose: withPose(AK_CROUCH, { handR: [30, 190], elbowR: -1, mouth: "grit", eyeOpen: 0.55, browAngle: 32, headTurn: -0.45, gaze: [-1, -0.3], headLift: 4 }), ease: Easing.out(Easing.quad) },
    { f: AKUP, pose: withPose(AK_HURT, { handR: [40, 250], handL: [-30, 210], headTurn: -0.5, gaze: [-1, 0.2], eyeOpen: 0.7, browAngle: 30, mouth: "grit" }), ease: Easing.out(Easing.cubic) },
    { f: AKRUN, pose: withPose(AK_DASH, { handR: [60, 260], mouth: "grit", eyeOpen: 0.8, browAngle: 28 }), ease: Easing.in(Easing.quad) },
  ]);
  const y = akY7(f);
  if (y > 0.001) p = shift(p, 0, (y * 960) / A7.h);
  return p;
};
// sun exposure so far (0..1): the burns stay on him into scene 8
const burnAcc7 = (f: number) => iv(f, [BURN7 - 10, SHADE7 + 8], [0, 0.85]);

const rgX7 = (t: number) => iv(t, [WALK7 - 20, SHADE7 + 10, LAY7, BACK7, BACK7 + 18], [0.1, TS.x - 0.9, TS.x - 0.75, TS.x - 0.75, TS.x + 0.75], Easing.inOut(Easing.sin));
const dawn7 = (f: number) => iv(f, [0, SUN7 + 4, SUN7 + 24, S7_LEN], [0.2, 0.45, 0.75, 0.85]);
const rengoku7 = (f: number): Pose => {
  let p = animate(f, RD_CARRY, [
    { f: 0, pose: withPose(RD_CARRY, { headTurn: 0.3, gaze: [1, 0.3], eyeOpen: 1.1, browRaise: 0.4, browAngle: 0 }) }, // he sees the light coming
    { f: SUN7 + 10, pose: withPose(RD_CARRY, { eyeOpen: 1.2, eyeSize: 0.85, browRaise: 0.6, browAngle: -6, mouth: "o" }) },
    { f: WALK7, pose: RD_CARRY },
    { f: BURN7, pose: RD_CARRY },
    { f: BURN7 + 6, pose: RD_PAIN, ease: Easing.out(Easing.quad) },
    { f: SHADE7 + 8, pose: withPose(RD_CARRY, { eyeOpen: 0.8, browAngle: 12 }) },
    { f: LAY7, pose: withPose(RD_CARRY, { hip: [0, 110], lean: -26, handL: [-200, 120], handR: [-80, 130], headTilt: -16 }) }, // kneels to set him down
    { f: BACK7, pose: withPose(RD_STAND, { headTurn: 0.4, gaze: [1, -0.3], eyeOpen: 0.85, browAngle: -4, browRaise: 0.3, mouth: "flat" }) },
  ]);
  const walking = f > WALK7 - 18 && f < SHADE7 + 8;
  if (walking) {
    const s = Math.sin(((f - WALK7) / 15) * Math.PI);
    p = { ...p, footL: [p.footL[0] + s * 50, 13 + Math.max(0, s) * 26], footR: [p.footR[0] - s * 50, 13 + Math.max(0, -s) * 26], hip: [p.hip[0], p.hip[1] - Math.abs(s) * 5] };
  }
  return p;
};

export const Seq07: React.FC = () => {
  const f = useBeat();
  const dawn = dawn7(f);
  const rg = rengoku7(f);
  const rx = rgX7(f);
  const carrying = f < LAY7 + 2;
  const handMid = wpt(rx, Z, R.h, -1, [(rg.handL[0] + rg.handR[0]) / 2, (rg.handL[1] + rg.handR[1]) / 2], 0.05);
  const head = headAt(rx, Z, R.h, -1, rg, RENGOKU_DEMON);
  const hand = wpt(rx, Z, R.h, -1, rg.handR, 0.12);
  const burn = sunOn(rx + 0.3) * ramp(f, BURN7 - 10, BURN7 + 4) * dawn;
  const tint = tintFor(rx + 0.2, dawn);
  const ak = akaza7(f);
  const ax = akX7(f);
  const akDir: 1 | -1 = f < AKRUN - 2 ? 1 : -1;
  const akHead = headAt(A7.x, A7.z, A7.h, 1, akaza7(0), AKAZA);
  const akLive = headAt(ax, A7.z, A7.h, akDir, ak, AKAZA);
  const akChest = chestAt(ax, A7.z, A7.h, akDir, ak);
  const akSun = ramp(f, AKLIGHT - 2, AKLIGHT + 6);
  const akTint = `rgb(255,${Math.round(220 - akSun * 30)},${Math.round(200 - akSun * 50)})`;
  const scorch = burnAcc7(f);
  const shots: ShotDef[] = [
    { at: 0, ...closeOn(akHead, 3.0, { dx: 0.45, fov: 38, push: 0.3, ly: -0.38 }), name: "CU Akaza: the cut still burns, the light finds him" },
    { at: AKUP, cam: [-0.9, 1.0, 4.2], camTo: [-1.2, 1.1, 3.8], look: [A7.x, 1.2, A7.z], lookTo: [A7.x - 2.4, 1.6, A7.z - 0.6], fov: 50, name: "WS sunrise: Akaza flees into the trees" },
    { at: WALK7, cam: [rgX7(WALK7) - 1.2, 1.25, Z + 3.4], camTo: [rgX7(BURN7) - 0.7, 1.3, Z + 3.0], look: [rgX7(WALK7), 1.2, Z], lookTo: [rgX7(BURN7), 1.25, Z], fov: 46, name: "MS carries the boy" },
    { at: BURN7, ...closeOn(head, 3.3, { dx: 0.35, fov: 38, push: 0.3, ly: -0.5 }), name: "CU the light burns" },
    { at: SHADE7, cam: [TS.x - 2.6, 1.1, Z + 3.6], camTo: [TS.x - 2.2, 1.0, Z + 3.2], look: [TS.x - 0.2, 0.9, Z - 0.3], fov: 46, name: "MS into the shade" },
  ];
  return (
    <AbsoluteFill>
      <Stage bloom={1.2} vignette={0.55}>
        <ShotCam f={f} end={S7_LEN} shots={shots} />
        <DawnEdge dawn={dawn} />
        {ax > -7.4 && <Body spec={AKAZA} pose={ak} x={ax} z={A7.z} h={A7.h} native={1} dir={akDir} blink={3} tint={akTint} overlay={<BurningCut f={f} heat={0.9} />} />}
        {ax > -7.4 && <Wisps f={f + 5} at={[akLive[0], akLive[1] - 0.1, akLive[2]]} amount={akSun * 0.9} />}
        {ax > -7.4 && <Wisps f={f + 21} at={[akChest[0], akChest[1], akChest[2]]} amount={akSun * 0.7} />}
        {ax > -7.4 && <Embers3 f={f} at={[akChest[0], akChest[1] - 0.2, akChest[2]]} w={0.4} h={0.8} n={10} amount={0.8} color="#ff7a2a" />}
        <Body spec={RENGOKU_DEMON} pose={rg} x={rx} z={Z} h={R.h} native={-1} dir={1} blink={5} tint={tint} overlay={<><StitchScar /><Scorch f={f} level={scorch} /></>} />
        {carrying ? <Carried at={handMid} dir={1} tint={tintFor(handMid[0], dawn)} /> : <TanjiroSit pose={TH_SLUMP} x={TS.x} z={TS.z} tint={tintFor(TS.x, dawn)} />}
        <Wisps f={f} at={hand} amount={burn} />
        <Wisps f={f + 13} at={[head[0], head[1] - 0.2, head[2]]} amount={burn * 0.8} />
        <Embers3 f={f} at={[hand[0], hand[1] - 0.1, hand[2]]} w={0.25} h={0.5} n={8} amount={burn} color="#ffb070" />
        <DemonFlames f={f} x={rx} z={Z} h={R.h} amount={iv(f, [0, SUN7 + 20], [0.3, 0]) + iv(f, [BACK7, BACK7 + 20], [0, 0.25])} />
      </Stage>
    </AbsoluteFill>
  );
};
export const S7_SFX: Cue3[] = [
  { at: AKLIGHT, file: "es/es2_sizzle", volume: 0.6 },
  { at: AKRUN, file: "es/swing_b", volume: 0.45 },
  { at: SUN7, file: "sfx/swell", volume: 0.3 },
  { at: WALK7, file: "es/es2_step_forest", volume: 0.65 },
  { at: BURN7, file: "es/es2_sizzle", volume: 0.7 },
  { at: LAY7, file: "es/es2_bodyfall", volume: 0.2 },
];

// =====================================================================
// SEQUENCE 08 — final twist (L13, L14, L15) and the eyes in the dark
// =====================================================================
export const S8_LEN = 358;
export const L13 = 22;
export const L14 = 133;
export const L15 = 236;
const WAKE8 = 8;
const SMILE8 = L13 + 2;
const KEPT8 = cue3(13, "I", L13) - 4;
const GO8 = L14 - 2; // turns and walks into the forest
const LOOK8 = L15; // Tanjiro alone
const EYES8 = 330; // the eyes in the dark
const SHUT8 = 352;
const RS = { x: TS.x + 1.05, z: TS.z + 0.15 }; // Rengoku in the deep shade

const rgX8 = (t: number) => iv(t, [GO8 + 6, GO8 + 80], [RS.x, RS.x + 3.2], Easing.in(Easing.sin));
const rengoku8 = (f: number): Pose => {
  let p = animate(f, withPose(RD_STAND, { headTurn: -0.4, gaze: [-1, -0.3], eyeOpen: 0.9, browAngle: 0, mouth: "flat" }), [
    { f: 0, pose: {} },
    { f: SMILE8, pose: RD_GENTLE, ease: Easing.inOut(Easing.quad) },
    { f: KEPT8, pose: withPose(RD_GENTLE, { eyeOpen: 0.55, mouth: "smile", headTilt: -10 }) },
    { f: GO8, pose: withPose(RD_WALK, { sword: { hands: "none" }, handR: [140, 220], headTurn: 0.2, gaze: [0.5, 0], eyeOpen: 0.85, mouth: "flat", browAngle: 6 }) },
  ]);
  if (f > GO8 + 6 && f < GO8 + 90) {
    const s = Math.sin(((f - GO8) / 14) * Math.PI);
    p = { ...p, footL: [p.footL[0] + s * 50, 13 + Math.max(0, s) * 26], footR: [p.footR[0] - s * 50, 13 + Math.max(0, -s) * 26] };
  }
  return p;
};
const tanjiro8 = (f: number): Pose =>
  animate(f, TH_SLUMP, [
    { f: 0, pose: {} },
    { f: WAKE8, pose: withPose(TH_SLUMP, { eyeOpen: 0.35 }) },
    { f: WAKE8 + 10, pose: withPose(TH_SCARED_SIT, { handL: [-120, 100], handR: [-40, 90], frontL: 0, frontR: 0, headTurn: 0.55, gaze: [1, 0.25], eyeOpen: 1.15, eyeSize: 1, browRaise: 0.5, browAngle: -8, mouth: "o", lean: 0 }), ease: Easing.out(Easing.quad) },
    { f: GO8 + 8, pose: {} },
    { f: GO8 + 18, pose: withPose(TH_SCARED_SIT, { handR: [140, 260], elbowR: -1, frontR: 1, handL: [-110, 110], frontL: 0, headTurn: 0.6, gaze: [1, 0.1], eyeOpen: 1.2, browAngle: -16, browRaise: 0.8, mouth: "shout" }) }, // reaches after him
    { f: LOOK8, pose: withPose(TH_SCARED_SIT, { handR: [60, 140], handL: [-110, 110], frontL: 0, frontR: 0, headTurn: 0.6, gaze: [1, -0.1], eyeOpen: 1.05, browAngle: -18, browRaise: 0.9, mouth: "frown" }) },
  ]);

// the last image: two demon eyes in the dark, then gone
const DarkEyes: React.FC<{ f: number }> = ({ f }) => {
  if (f < EYES8 - 2) return null;
  const o = iv(f, [EYES8, EYES8 + 6], [0, 1]);
  const lid = interpolate(f, [SHUT8, SHUT8 + 5], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  const eye = (cx: number) => (
    <g transform={`translate(${cx} 960) scale(1 ${Math.max(0.02, lid)})`}>
      <path d="M -110 0 Q 0 -62 110 0 Q 0 52 -110 0 Z" fill="url(#iris)" />
      <ellipse cx="0" cy="0" rx="9" ry="40" fill="#1a0402" />
    </g>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: iv(f, [EYES8 - 2, EYES8], [0, 1]) }}>
      {lid > 0.01 && (
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ opacity: o, filter: "drop-shadow(0 0 22px #ff5a12) drop-shadow(0 0 60px #ff2a00)" }}>
          <defs>
            <radialGradient id="iris" cx="50%" cy="50%" r="60%">
              <stop offset="0" stopColor="#ffe0a0" />
              <stop offset="0.45" stopColor="#ff8a1a" />
              <stop offset="1" stopColor="#b3122a" />
            </radialGradient>
          </defs>
          {eye(370)}
          {eye(710)}
        </svg>
      )}
    </AbsoluteFill>
  );
};

export const Seq08: React.FC = () => {
  const f = useBeat();
  const dawn = 0.9;
  const rg = rengoku8(f);
  const tj = tanjiro8(f);
  const rx = rgX8(f);
  const leaving = f > GO8;
  const dir: 1 | -1 = leaving ? 1 : -1;
  const turn = ramp(f, GO8, GO8 + 6);
  const squash = Math.max(0.15, Math.abs(Math.cos(turn * Math.PI)));
  const head = headAt(rx, RS.z, R.h, dir === -1 ? 1 : -1, rg, RENGOKU_DEMON);
  const fade = iv(rx, [RS.x + 1.6, RS.x + 3.0], [1, 0]);
  const hand = wpt(rx, RS.z, R.h, dir === -1 ? 1 : -1, rg.handR, 0.12);
  const shots: ShotDef[] = [
    { at: 0, cam: [TS.x - 0.75, 0.85, TS.z + 1.6], camTo: [TS.x - 0.7, 0.85, TS.z + 1.4], look: [TS.x, 0.75, TS.z], fov: 40, name: "CU Tanjiro wakes" },
    { at: SMILE8, ...closeOn(head, 3.9, { dx: -0.6, fov: 40, push: 0.35, ly: -0.55 }), name: "MCU gentle smile in the shade" },
    { at: KEPT8, ...closeOn(head, 3.0, { dx: -0.3, fov: 36, push: 0.3, ly: -0.38 }), name: "CU I kept my promise" },
    { at: GO8, cam: [TS.x - 1.9, 1.2, TS.z + 4.0], camTo: [TS.x - 1.5, 1.25, TS.z + 3.6], look: [TS.x + 1.6, 1.1, TS.z], lookTo: [TS.x + 2.4, 1.1, TS.z], fov: 48, name: "WS into the forest" },
    { at: LOOK8, cam: [TS.x - 0.9, 0.9, TS.z + 1.9], camTo: [TS.x - 0.8, 0.9, TS.z + 1.6], look: [TS.x + 0.1, 0.8, TS.z], fov: 40, name: "MS Tanjiro alone" },
    { at: LOOK8 + 64, cam: [TS.x + 0.2, 1.3, TS.z + 3.0], camTo: [TS.x + 0.5, 1.35, TS.z + 2.4], look: [RS.x + 3.4, 1.3, RS.z - 0.5], fov: 44, name: "WS the dark forest" },
  ];
  return (
    <AbsoluteFill>
      <Stage bloom={1.15} vignette={0.6}>
        <ShotCam f={f} end={S8_LEN} shots={shots} />
        <DawnEdge dawn={dawn} />
        {fade > 0.02 && (
          <Body
            spec={RENGOKU_DEMON}
            pose={rg}
            x={rx}
            z={RS.z}
            h={R.h}
            native={-1}
            dir={turn < 0.5 ? -1 : 1}
            squash={squash}
            alpha={fade}
            tint={`rgb(${Math.round(150 * fade + 40)},${Math.round(150 * fade + 30)},${Math.round(180 * fade + 40)})`}
            blink={4}
            overlay={
              <>
                <StitchScar opacity={0.9 * fade} />
                <Scorch f={f} level={0.85} alpha={fade} />
              </>
            }
          />
        )}
        {/* the sun burns from scene 7 still smoulder in the shade */}
        <Wisps f={f + 9} at={[hand[0], hand[1], hand[2]]} amount={0.45 * fade * iv(f, [0, S8_LEN], [1, 0.4])} />
        <Wisps f={f + 30} at={[head[0], head[1] - 0.35, head[2]]} amount={0.3 * fade * iv(f, [0, S8_LEN], [1, 0.4])} />
        <TanjiroSit pose={tj} x={TS.x} z={TS.z} tint={tintFor(TS.x, dawn)} blink={6} />
        {/* faint ember glow of his eyes in the shade */}
        <Embers3 f={f} at={[rx, 0, RS.z]} w={0.8} h={2.2} n={10} amount={0.5 * fade} />
        {fade > 0.02 && (
          <sprite position={eyesOf(head, dir === -1 ? -0.07 : 0.07)} scale={[0.2, 0.2, 1]}>
            <spriteMaterial map={glow()} color="#ff6a12" transparent opacity={0.35 * fade} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} />
          </sprite>
        )}
      </Stage>
      <DarkEyes f={f} />
    </AbsoluteFill>
  );
};
export const S8_SFX: Cue3[] = [
  ...[0, 1, 2, 3, 4].map((i) => ({ at: GO8 + 10 + i * 14, file: "sfx/step", volume: 0.25 - i * 0.04 })),
  { at: EYES8, file: "es/es2_stinger", volume: 0.5 },
  { at: SHUT8, file: "es/es2_growl", volume: 0.3 },
];
