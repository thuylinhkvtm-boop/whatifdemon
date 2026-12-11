import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { SceneTint } from "../../demo/Sprite";
import { CHAR_HEIGHT } from "../../rig/cast";
import { NEZUKO_SLAYER, TANJIRO_DEMON } from "../../rig/characters";
import { MUZAN } from "../../rig/characters2";
import { animate, Pose, withPose } from "../../rig/pose";
import { MZ_HUNGRY, MZ_STAND, NZ_IDLE, TJ_IDLE } from "../../rig/poses";
import { Rig, torsoPoint } from "../../rig/Rig";
import { Bed, cue, Glow, iv, lineFrames, ramp, Sfx, ShotCam, Stage, toWorld, Voice, walkFeet } from "./kit";
import { SUN_X, Veranda } from "./sets";

const H = CHAR_HEIGHT;
const kT = H.tanjiro / 960;

// Tanjiro facing the sun (+x)
const TJ_SUNSIDE: Pose = withPose(TJ_IDLE, {
  footL: [-50, 13],
  footR: [50, 13],
  handL: [-140, 220],
  handR: [130, 220],
  elbowL: 1,
  elbowR: -1,
  headTurn: 0.45,
  gaze: [0.8, 0],
  browAngle: 0,
  browRaise: 0.3,
  mouth: "flat",
  sword: { hands: "none" },
});

// =====================================================================
// LINE 10 — the sun. Tanjiro in the shade; his hand crosses the sun line
// and does not burn. Nezuko (slayer) behind him, alarmed, then stunned.
// =====================================================================

const AT10 = 6;
const ANH = cue(10, "ánh", AT10);
const NEZ10 = cue(10, "Nezuko", AT10);
const CAU = cue(10, "cậu", AT10);
export const SEG10 = AT10 + lineFrames(10) + 12;
const TX0 = -0.2;
const TX1 = 0.62;
const REACH0 = ANH - 4;
const REACH1 = ANH + 40;
const HAND_REACH: [number, number] = [340, 330];

const tanjiro10 = (f: number): { pose: Pose; x: number } => {
  const p = animate(f, TJ_SUNSIDE, [
    { f: 0, pose: {} },
    { f: 14, pose: { gaze: [1, -0.4] }, ease: Easing.out(Easing.quad) }, // eyes to the sun patch first
    { f: 22, pose: { headTurn: 0.6, headTilt: -4 } },
    { f: REACH0, pose: { mouth: "grit", browAngle: -6 } },
    { f: REACH1, pose: { handR: HAND_REACH, elbowR: 1, frontR: 1, lean: 6, gaze: [1, 0] }, ease: Easing.inOut(Easing.sin) },
    { f: REACH1 + 8, pose: { eyeOpen: 1.25, browRaise: 0.9, mouth: "o" } },
    { f: CAU - 4, pose: { mouth: "smile", eyeOpen: 1.1, browRaise: 0.4, browAngle: -4 } },
    { f: CAU + 6, pose: { handR: [130, 222], elbowR: -1, frontR: 0, lean: 0 } },
  ]);
  const x = iv(f, [CAU + 8, CAU + 30], [TX0, TX1]);
  const off = 50 * kT;
  const mid = (TX0 + TX1) / 2;
  const pose = walkFeet(
    f,
    x,
    H.tanjiro,
    {
      R: [
        [CAU + 8, CAU + 17, TX0 + off, mid + off],
        [CAU + 20, CAU + 29, mid + off, TX1 + off],
      ],
      L: [
        [CAU + 14, CAU + 23, TX0 - off, mid - off],
        [CAU + 24, CAU + 32, mid - off, TX1 - off],
      ],
    },
    p,
  );
  return { pose, x };
};

export const Seg10: React.FC = () => {
  const f = useCurrentFrame();
  const tj = tanjiro10(f);
  const hand = toWorld(tj.x, 0, H.tanjiro, tj.pose.handR, 0.06);
  const inSun = hand[0] > SUN_X;
  const firstTouch = (() => {
    // frame the hand first crosses the line (searched once per render)
    for (let g = REACH0; g < REACH1 + 1; g++) if (toWorld(tanjiro10(g).x, 0, H.tanjiro, tanjiro10(g).pose.handR)[0] > SUN_X) return g;
    return REACH1;
  })();
  const wisp = f >= firstTouch && f < firstTouch + 10 ? 1 - (f - firstTouch) / 10 : 0;
  const bodySun = ramp(f, CAU + 18, CAU + 30);
  const chest = toWorld(tj.x, 0, H.tanjiro, torsoPoint(tj.pose, [0, 150]), 0.1);
  const nz = animate(f, withPose(NZ_IDLE, { mouth: "flat", headTurn: 0.4, gaze: [0.8, 0] }), [
    { f: 0, pose: {} },
    { f: REACH0 + 6, pose: { eyeOpen: 1.2, browRaise: 0.8, browAngle: -10, mouth: "o" } },
    { f: REACH0 + 12, pose: { handL: [180, 330], elbowL: -1, frontL: 1, lean: 8 } }, // "don't!"
    { f: NEZ10, pose: { eyeOpen: 1.3, eyeSize: 1.15 } },
    { f: CAU + 2, pose: { mouth: "smile", handL: [-120, 222], elbowL: 1, frontL: 0, lean: 0, eyeOpen: 1, eyeSize: 1, browAngle: -6 } },
  ]);
  return (
    <AbsoluteFill>
      <Stage bloom={1.15} vignette={0.45} saturation={0.14}>
        <ShotCam
          f={f}
          end={SEG10}
          shots={[
            { at: 0, cam: [-0.35, 1.45, 3.7], camTo: [-0.3, 1.4, 3.3], look: [-0.3, 1.15, 0] },
            { at: REACH0 + 6, cam: [0.5, 1.25, 1.9], camTo: [0.38, 1.15, 1.45], look: [0.33, 0.62, 0], brake: 10 },
            { at: CAU - 2, cam: [-0.15, 1.5, 4.3], camTo: [0.0, 1.45, 3.8], look: [0.05, 1.15, 0] },
          ]}
        />
        <Veranda />
        <SceneTint.Provider value="#e6e4f4">
          <Rig spec={NEZUKO_SLAYER} pose={nz} x={-1.05} z={-0.3} height={H.nezuko} facing={1} blinkSeed={4} />
        </SceneTint.Provider>
        <SceneTint.Provider value={bodySun > 0.5 ? "#fff1d6" : "#e6e4f4"}>
          <Rig spec={TANJIRO_DEMON} pose={tj.pose} x={tj.x} z={0} height={H.tanjiro} facing={1} blinkSeed={2} />
        </SceneTint.Provider>
        {/* sunlight on his hand: a warm rim, a breath of steam on first touch — and no burn */}
        <Glow at={hand} size={inSun ? 0.32 : 0} color="#ffd890" opacity={0.75} />
        {wisp > 0 &&
          [0, 1, 2].map((i) => (
            <Glow key={i} at={[hand[0] - 0.02 + i * 0.03, hand[1] + 0.05 + (1 - wisp) * 0.15 + i * 0.03, hand[2]]} size={0.08} color="#ffffff" opacity={wisp * 0.5} />
          ))}
        <Glow at={chest} size={1.6 * bodySun} color="#ffd890" opacity={0.35 * bodySun} />
      </Stage>
      <Voice line={10} at={AT10} />
      <Bed file="birds" vol={0.5} vo={[AT10, AT10 + lineFrames(10)]} frames={SEG10} />
      <Sfx
        list={[
          { at: firstTouch, file: "steam", volume: 0.3 },
          { at: firstTouch + 2, file: "swell", volume: 0.45 },
          { at: CAU + 18, file: "swell", volume: 0.35 },
        ]}
      />
    </AbsoluteFill>
  );
};

// =====================================================================
// LINE 11 — "Lúc này, Muzan không chỉ muốn giết Tanjiro." Muzan stands in
// the shade at the edge of the roof; Tanjiro small in the sun beyond.
// =====================================================================

const AT11 = 4;
const MUZ11 = cue(11, "Muzan", AT11);
const GIET = cue(11, "giết", AT11);
export const SEG11 = AT11 + lineFrames(11) + 10;
const MX = -0.95;
const MZZ = 2.3;

export const Seg11: React.FC = () => {
  const f = useCurrentFrame();
  const mz = animate(f, withPose(MZ_STAND, { mouth: "flat", gaze: [0.4, 0], headTurn: 0.2 }), [
    { f: 0, pose: {} },
    { f: MUZ11 - 6, pose: { gaze: [1, 0] }, ease: Easing.out(Easing.quad) },
    { f: MUZ11 + 2, pose: { headTurn: 0.6 } },
    { f: GIET, pose: { eyeOpen: 0.6, browAngle: 16, mouth: "smirk" } },
  ]);
  const tj = withPose(TJ_SUNSIDE, { headTurn: 0.1, gaze: [0, -0.6], handR: [150, 300], elbowR: 1, frontR: 1, mouth: "smile" });
  return (
    <AbsoluteFill>
      <Stage bloom={1.1} vignette={0.6} saturation={0.12}>
        <ShotCam
          f={f}
          end={SEG11}
          shots={[
            { at: 0, cam: [-0.45, 1.6, 5.9], camTo: [-0.4, 1.55, 5.5], look: [-0.15, 1.3, 0] },
            { at: GIET - 8, cam: [MX + 0.1, 1.62, MZZ + 1.35], camTo: [MX + 0.05, 1.62, MZZ + 1.1], look: [MX, 1.58, MZZ], brake: 8 },
          ]}
        />
        <Veranda />
        <SceneTint.Provider value="#a8a8c8">
          <Rig spec={MUZAN} pose={mz} x={MX} z={MZZ} height={H.muzan} facing={1} blinkSeed={-1} />
        </SceneTint.Provider>
        <SceneTint.Provider value="#fff1d6">
          <Rig spec={TANJIRO_DEMON} pose={tj} x={0.7} z={-0.6} height={H.tanjiro} facing={1} blinkSeed={2} />
        </SceneTint.Provider>
      </Stage>
      <Voice line={11} at={AT11} />
      <Bed file="birds" vol={0.25} vo={[AT11, AT11 + lineFrames(11)]} frames={SEG11} />
      <Sfx list={[{ at: GIET - 8, file: "heartbeat", volume: 0.5 }]} />
    </AbsoluteFill>
  );
};

// =====================================================================
// LINE 12 — "Hắn muốn ăn thịt cậu để trở thành sinh vật bất tử hoàn hảo."
// Close on Muzan's hunger, cut to Tanjiro in the sun, unaware. Black.
// Stop right after the payoff.
// =====================================================================

const AT12 = 4;
const AN = cue(12, "ăn", AT12);
const BAT = cue(12, "bất", AT12);
export const SEG12 = AT12 + lineFrames(12) + 18;

export const Seg12: React.FC = () => {
  const f = useCurrentFrame();
  const mz = animate(f, withPose(MZ_STAND, { headTurn: 0.6, gaze: [1, 0], eyeOpen: 0.6, browAngle: 16, mouth: "smirk" }), [
    { f: 0, pose: {} },
    { f: AN - 2, pose: { eyeOpen: 1.1, eyeSize: 0.75 }, ease: Easing.out(Easing.quad) }, // pupils shrink
    { f: AN + 6, pose: MZ_HUNGRY },
  ]);
  const tj = animate(f, withPose(TJ_SUNSIDE, { headTurn: 0.1, gaze: [0, -0.6], handR: [150, 300], elbowR: 1, frontR: 1, mouth: "smile" }), [
    { f: BAT, pose: {} },
    { f: BAT + 10, pose: { gaze: [0.6, 0], headTurn: 0.4 } },
  ]);
  const black = ramp(f, SEG12 - 8, SEG12 - 3);
  return (
    <AbsoluteFill>
      <Stage bloom={1.1} vignette={0.6} saturation={0.12}>
        {f < BAT - 4 ? (
          <ShotCam f={f} end={BAT - 4} shots={[{ at: 0, cam: [MX + 0.05, 1.62, MZZ + 1.1], camTo: [MX + 0.02, 1.6, MZZ + 0.9], look: [MX, 1.58, MZZ] }]} />
        ) : (
          <ShotCam f={f} end={SEG12} shots={[{ at: BAT - 4, cam: [0.75, 1.45, 3.4], camTo: [0.72, 1.42, 3.0], look: [0.7, 1.2, -0.6] }]} />
        )}
        <Veranda />
        <SceneTint.Provider value="#a8a8c8">
          <Rig spec={MUZAN} pose={mz} x={MX} z={MZZ} height={H.muzan} facing={1} blinkSeed={-1} />
        </SceneTint.Provider>
        <SceneTint.Provider value="#fff1d6">
          <Rig spec={TANJIRO_DEMON} pose={tj} x={0.7} z={-0.6} height={H.tanjiro} facing={1} blinkSeed={2} />
        </SceneTint.Provider>
      </Stage>
      {black > 0 && <AbsoluteFill style={{ backgroundColor: "#000", opacity: black }} />}
      <Voice line={12} at={AT12} />
      <Sfx
        list={[
          { at: AN, file: "slam", volume: 0.35 },
          { at: AN, file: "rumble", volume: 0.4 },
        ]}
      />
    </AbsoluteFill>
  );
};
