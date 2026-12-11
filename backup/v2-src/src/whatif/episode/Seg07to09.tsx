import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { V3 } from "../../demo/CameraRig";
import { Lamp, TrainInterior } from "../../demo/sets/TrainInterior";
import { SceneTint } from "../../demo/Sprite";
import { CHAR_HEIGHT } from "../../rig/cast";
import { AKAZA, TANJIRO_DEMON } from "../../rig/characters";
import { MUZAN, TAMAYO } from "../../rig/characters2";
import { animate, Pose, step, withPose } from "../../rig/pose";
import { AK_GRIN, AK_STANCE, AK_SURPRISED, MZ_SIGN, MZ_STAND, TJ_IDLE, TJ_STANCE, TM_HEAL, TM_STAND } from "../../rig/poses";
import { Rig, torsoPoint } from "../../rig/Rig";
import { Bed, cue, FlameAlong, FlameSwirl, Glow, lineFrames, ramp, Sfx, ShotCam, SlashArc, Stage, Thread, toWorld, Voice } from "./kit";
import { MuzanRoom, TamayoRoom } from "./sets";

const H = CHAR_HEIGHT;

// world position of the blade (grip → tip) for a pose
const blade = (x: number, z: number, p: Pose, len = 250): [V3, V3] => {
  const a = (p.sword.angle * Math.PI) / 180;
  const g = p.sword.grip;
  return [toWorld(x, z, H.tanjiro, [g[0] + Math.cos(a) * 20, g[1] + Math.sin(a) * 20], 0.06), toWorld(x, z, H.tanjiro, [g[0] + Math.cos(a) * len, g[1] + Math.sin(a) * len], 0.06)];
};

// =====================================================================
// LINE 7 — "Nhưng mọi chuyện trở nên nguy hiểm hơn khi Tanjiro thức tỉnh
// Huyết Quỷ Thuật, kết hợp nó với Hơi thở Mặt Trời."
// Train car. Dark-red Blood Demon Art flames climb the blade; gold-orange
// Sun Breathing fire swirls around him; both merge into ONE slash that
// throws Akaza back and cuts down a lamp.
// =====================================================================

const AT7 = 8;
const TJ7 = cue(7, "Tanjiro", AT7);
const HUYET = cue(7, "Huyết", AT7);
const KET = cue(7, "kết", AT7);
const HOI = cue(7, "Hơi", AT7);
const SLASH7 = AT7 + lineFrames(7) + 2;
export const SEG7 = SLASH7 + 30;
const T7 = { x: 0.8, z: -0.12 };
const A7 = { x: -0.7, z: -0.32 };
const CUT_LAMP_X = -1.6;

const TJ_WIND = withPose(TJ_STANCE, { hip: [30, 146], lean: 8, sword: { hands: "LR", grip: [40, 380], angle: 60 } });
const TJ_CUT = withPose(TJ_STANCE, {
  hip: [-60, 140],
  lean: -18,
  footL: [-150, 13],
  footR: [40, 13],
  sword: { hands: "LR", grip: [-210, 230], angle: 200 },
  mouth: "shout",
  browAngle: 24,
});

const tanjiro7 = (f: number): Pose => {
  const p = animate(f, TJ_STANCE, [
    { f: 0, pose: {} },
    { f: TJ7, pose: { eyeOpen: 1.1 } },
    { f: HUYET, pose: { eyeOpen: 1.25, eyeSize: 0.85, browAngle: 24, mouth: "grit" }, ease: Easing.out(Easing.quad) },
    { f: KET, pose: {} },
    { f: SLASH7 - 10, pose: TJ_WIND }, // weight back
    { f: SLASH7, pose: TJ_CUT, ease: Easing.in(Easing.cubic) },
    { f: SLASH7 + 14, pose: { mouth: "grit" } },
  ]);
  p.footL = step(f, SLASH7 - 6, SLASH7, TJ_STANCE.footL, TJ_CUT.footL, 30);
  p.footR = step(f, SLASH7 - 2, SLASH7 + 4, TJ_STANCE.footR, TJ_CUT.footR, 20);
  return p;
};

// Akaza is thrown back: both feet off the floor, lands crouched further left
const akaza7 = (f: number): { pose: Pose; x: number } => {
  const fly = ramp(f, SLASH7 + 1, SLASH7 + 12, Easing.out(Easing.quad));
  const p = animate(f, AK_GRIN, [
    { f: 0, pose: {} },
    { f: HUYET + 6, pose: { ...AK_STANCE, mouth: "grit", browAngle: 18 } },
    { f: HOI + 8, pose: { ...AK_SURPRISED, mouth: "o" } }, // the fire makes him flinch
    { f: SLASH7, pose: {} },
    { f: SLASH7 + 3, pose: { hip: [-40, 160], lean: -20, handL: [-220, 360], handR: [60, 380], headTilt: -14, mouth: "shout", eyeOpen: 1.3, eyeSize: 0.75 } },
    { f: SLASH7 + 14, pose: { ...AK_STANCE, hip: [-10, 128], lean: 14, mouth: "grit", browAngle: 26 } },
  ]);
  p.footL = step(f, SLASH7 + 1, SLASH7 + 13, AK_STANCE.footL, AK_STANCE.footL, 50);
  p.footR = step(f, SLASH7 + 2, SLASH7 + 13, AK_STANCE.footR, AK_STANCE.footR, 40);
  return { pose: p, x: A7.x - 0.55 * fly };
};

// the lamp the slash cuts: falls, bounces once, lies on the floor
const FallingLamp: React.FC<{ f: number }> = ({ f }) => {
  const t = Math.max(0, (f - SLASH7 - 3) / 30);
  const y0 = 0;
  const drop = Math.min(2.9, 4.9 * t * t);
  return (
    <group position={[CUT_LAMP_X + t * 0.2, y0 - drop, 0]} rotation={[0, 0, Math.min(1.5, t * 4)]}>
      <Lamp x={0} swing={0} on={f < SLASH7 + 3 ? 1 : Math.max(0, 1 - t * 3)} />
    </group>
  );
};

export const Seg07: React.FC = () => {
  const f = useCurrentFrame();
  const tj = tanjiro7(f);
  const ak = akaza7(f);
  const [b0, b1] = blade(T7.x, T7.z, tj);
  const blood = ramp(f, HUYET, HUYET + 10);
  const sun = ramp(f, HOI, HOI + 10);
  const chest = toWorld(T7.x, T7.z, H.tanjiro, torsoPoint(tj, [0, 150]), 0.08);
  const slashT = (f - SLASH7 + 4) / 16;
  return (
    <AbsoluteFill>
      <Stage bloom={1.3} vignette={0.55}>
        <ShotCam
          f={f}
          end={SEG7}
          shake={(fr) => (fr >= SLASH7 && fr < SLASH7 + 6 ? 0.05 : 0)}
          sway={0.004}
          shots={[
            { at: 0, cam: [0.12, 1.55, 3.6], camTo: [0.12, 1.5, 3.2], look: [0.12, 1.3, -0.25] },
            { at: HUYET - 2, cam: [0.6, 1.4, 2.0], camTo: [0.45, 1.35, 1.6], look: [0.55, 1.15, -0.1], lookTo: [0.45, 1.15, -0.1], brake: 8 },
            { at: KET, cam: [0.95, 1.35, 2.9], camTo: [0.85, 1.3, 2.55], look: [0.8, 1.15, -0.1] },
            { at: SLASH7 - 6, cam: [0.0, 1.6, 4.4], camTo: [-0.2, 1.5, 4.1], look: [-0.1, 1.2, -0.3] },
          ]}
        />
        <TrainInterior lamps={[-3.2, 0, 1.6]} lampSwing={(fr) => (fr < SLASH7 ? 0 : Math.sin((fr - SLASH7) / 5) * 0.2 * Math.exp(-(fr - SLASH7) / 30))} />
        <FallingLamp f={f} />
        <SceneTint.Provider value="#fff0dc">
          <Rig spec={AKAZA} pose={ak.pose} x={ak.x} z={A7.z} height={H.akaza} facing={1} blinkSeed={2} />
          <Rig spec={TANJIRO_DEMON} pose={tj} x={T7.x} z={T7.z} height={H.tanjiro} facing={-1} blinkSeed={5} />
        </SceneTint.Provider>
        {/* Blood Demon Art: dark red flames along the blade */}
        <FlameAlong f={f} a={b0} b={b1} color="#a0101c" core="#ff4a3a" amount={blood * (f < SLASH7 + 10 ? 1 : 0)} size={0.18} />
        {/* Sun Breathing: gold-orange fire around him */}
        <FlameSwirl f={f} at={chest} r={0.5} color="#ffa020" amount={sun * (f < SLASH7 + 4 ? 1 : 0)} />
        <FlameAlong f={f} a={b0} b={b1} color="#ffb030" core="#fff2c0" amount={sun * 0.8 * (f < SLASH7 + 10 ? 1 : 0)} seed={0.5} size={0.12} />
        {/* the merged stroke: red on the inside, gold on the outside */}
        <SlashArc at={[0.35, 1.05, 0.05]} r={0.95} a0={1.9} a1={3.9} t={slashT} c0="#c0101c" c1="#ffb020" width={0.22} />
        <pointLight position={[T7.x, 1.2, 0.5]} intensity={blood * 3 + sun * 5} distance={4} color={sun > 0.5 ? "#ffa040" : "#ff2030"} />
        {f >= SLASH7 && f < SLASH7 + 12 && (
          <Glow at={toWorld(A7.x, A7.z, H.akaza, [60, 330], 0.2)} size={0.6 * (1 - (f - SLASH7) / 12)} color="#ffcc60" opacity={1} />
        )}
      </Stage>
      <Voice line={7} at={AT7} />
      <Bed file="train_loop" vol={0.3} vo={[AT7, AT7 + lineFrames(7)]} frames={SEG7} />
      <Sfx
        list={[
          { at: HUYET, file: "fire", volume: 0.5 },
          { at: HOI, file: "fire", volume: 0.6 },
          { at: HOI, file: "swell", volume: 0.35 },
          { at: SLASH7 - 4, file: "whoosh", volume: 0.6 },
          { at: SLASH7, file: "punch", volume: 0.8 },
          { at: SLASH7 + 22, file: "crack", volume: 0.5 },
        ]}
      />
    </AbsoluteFill>
  );
};

// =====================================================================
// LINE 8 — "Muzan lập tức tìm cách tiêu diệt Tanjiro bằng lời nguyền
// trong máu." Muzan raises the curse sign far away; in the train a sigil
// burns on Tanjiro's neck, veins spread, he drops to one knee.
// =====================================================================

const AT8 = 6;
const TJ8 = cue(8, "Tanjiro", AT8);
const NGUYEN = cue(8, "nguyền", AT8);
export const SEG8 = AT8 + lineFrames(8) + 14;
const NECK: [number, number] = [0, 196]; // on the collar, below the head layer

const TJ_KNEEL = withPose(TJ_IDLE, {
  hip: [10, 100],
  lean: -22,
  footL: [-90, 13],
  footR: [80, 13],
  handL: [-150, 40],
  handR: [-10, 330],
  elbowL: -1,
  elbowR: 1,
  frontR: 1,
  headTilt: -14,
  headLift: -10,
  eyeOpen: 1.25,
  eyeSize: 0.75,
  browRaise: 0.8,
  browAngle: -12,
  mouth: "grit",
  sword: { hands: "none" },
});

const Sigil: React.FC<{ amount: number; f: number }> = ({ amount, f }) => {
  if (amount <= 0.01) return null;
  const pulse = 1 + 0.15 * Math.sin(f * 0.8);
  return (
    <group position={[NECK[0], NECK[1], 0.6]} scale={[pulse, pulse, 1]}>
      <mesh>
        <ringGeometry args={[30, 38, 6]} />
        <meshBasicMaterial color="#ff2a3a" transparent opacity={amount} toneMapped={false} />
      </mesh>
      {[0, 60, 120].map((a) => (
        <mesh key={a} rotation={[0, 0, (a * Math.PI) / 180]}>
          <planeGeometry args={[66, 4]} />
          <meshBasicMaterial color="#ff2a3a" transparent opacity={amount} toneMapped={false} />
        </mesh>
      ))}
      {/* veins spreading from it */}
      {[-150, -110, -60, -20, 30].map((a, i) => (
        <mesh key={a} position={[Math.cos((a * Math.PI) / 180) * (34 + amount * 30), Math.sin((a * Math.PI) / 180) * (34 + amount * 30), 0]} rotation={[0, 0, (a * Math.PI) / 180 + (i % 2 ? 0.3 : -0.3)]}>
          <planeGeometry args={[40 * amount, 4]} />
          <meshBasicMaterial color="#c0102a" transparent opacity={amount} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
};

export const Seg08: React.FC = () => {
  const f = useCurrentFrame();
  const mz = animate(f, MZ_STAND, [
    { f: 0, pose: { mouth: "flat", eyeOpen: 0.8 } },
    { f: AT8 + 4, pose: { gaze: [0, 0], eyeOpen: 0.5 } },
    { f: AT8 + 14, pose: MZ_SIGN },
  ]);
  const curse = ramp(f, NGUYEN - 4, NGUYEN + 6);
  const tj = animate(f, withPose(TJ_IDLE, { mouth: "flat", sword: { hands: "none" } }), [
    { f: TJ8, pose: {} },
    { f: NGUYEN, pose: { eyeOpen: 1.2, browRaise: 0.6, gaze: [0, -0.5] } },
    { f: NGUYEN + 10, pose: TJ_KNEEL, ease: Easing.out(Easing.cubic) },
  ]);
  return (
    <AbsoluteFill>
      <Stage bloom={1.2} vignette={0.7}>
        {f < TJ8 ? (
          <>
            <ShotCam f={f} end={TJ8} shots={[{ at: 0, cam: [0.1, 1.5, 2.4], camTo: [0.05, 1.5, 2.0], look: [0.0, 1.45, 0] }]} />
            <MuzanRoom />
            <SceneTint.Provider value="#e8c8b0">
              <Rig spec={MUZAN} pose={mz} x={0} z={0} height={H.muzan} facing={1} blinkSeed={-1} />
            </SceneTint.Provider>
            {/* the sign glows */}
            <Glow at={toWorld(0, 0, H.muzan, mz.handR, 0.1)} size={0.25 * ramp(f, AT8 + 12, AT8 + 20)} color="#ff2040" opacity={0.9} />
          </>
        ) : (
          <>
            <ShotCam
              f={f}
              end={SEG8}
              sway={0.004}
              shots={[
                { at: TJ8, cam: [0.6, 1.4, 1.9], camTo: [0.62, 1.15, 1.35], look: [0.75, 1.2, -0.1], lookTo: [0.75, 1.0, -0.1], brake: 10 },
                { at: NGUYEN + 12, cam: [0.5, 1.2, 2.9], camTo: [0.5, 1.15, 2.6], look: [0.6, 0.85, -0.1] },
              ]}
            />
            <TrainInterior lamps={[-3.2, 0, 1.6]} dim={0.8} />
            <SceneTint.Provider value="#fff0dc">
              <Rig spec={TANJIRO_DEMON} pose={tj} x={0.8} z={-0.12} height={H.tanjiro} facing={-1} blinkSeed={-1} torsoOverlay={<Sigil amount={curse} f={f} />} />
            </SceneTint.Provider>
            <pointLight position={[0.8, 1.1, 0.4]} intensity={curse * 4} distance={2.5} color="#ff2040" />
          </>
        )}
      </Stage>
      <Voice line={8} at={AT8} />
      <Bed file="room_loop" vol={0.5} vo={[AT8, AT8 + lineFrames(8)]} frames={SEG8} />
      <Sfx
        list={[
          { at: AT8 + 14, file: "rumble", volume: 0.4 },
          { at: NGUYEN, file: "heartbeat", volume: 0.6 },
          { at: NGUYEN + 10, file: "slam", volume: 0.35 },
        ]}
      />
    </AbsoluteFill>
  );
};

// =====================================================================
// LINE 9 — "Tuy nhiên, Tamayo đã giúp cậu thoát khỏi sự kiểm soát của
// hắn." Tamayo's hands over the sigil; the red thread that runs off toward
// Muzan snaps on "thoát". Insert: Muzan opens his eyes, displeased.
// =====================================================================

const AT9 = 6;
const TAMAYO9 = cue(9, "Tamayo", AT9);
const THOAT = cue(9, "thoát", AT9);
const HAN = cue(9, "hắn", AT9);
export const SEG9 = AT9 + lineFrames(9) + 16;

export const Seg09: React.FC = () => {
  const f = useCurrentFrame();
  const tm = animate(f, TM_STAND, [
    { f: 0, pose: { gaze: [0.8, 0] } },
    { f: TAMAYO9, pose: {} },
    { f: TAMAYO9 + 10, pose: TM_HEAL },
    { f: THOAT + 10, pose: { ...TM_HEAL, mouth: "smile", browAngle: -4 } },
  ]);
  const tj = animate(f, { ...TJ_KNEEL, hip: [0, 130], lean: -10, footL: [-70, 13], footR: [60, 13], handL: [-130, 160], headTilt: -8 }, [
    { f: 0, pose: {} },
    { f: THOAT, pose: {} },
    { f: THOAT + 4, pose: { eyeOpen: 1.3, headLift: 6 } },
    { f: THOAT + 18, pose: { ...TJ_IDLE, mouth: "flat", headTurn: -0.5, gaze: [-1, 0], browAngle: 0, sword: { hands: "none" } } },
  ]);
  const snap = ramp(f, THOAT, THOAT + 10, Easing.out(Easing.quad));
  const sigil = 1 - ramp(f, THOAT, THOAT + 14);
  const TX = 0.55;
  const neck = toWorld(TX, 0, H.tanjiro, torsoPoint(tj, NECK), 0.12);
  const far: V3 = [neck[0] + 2.6, neck[1] + 0.9, neck[2]];
  const mz = animate(f, MZ_SIGN, [
    { f: HAN - 10, pose: {} },
    { f: HAN - 4, pose: { eyeOpen: 1.05, gaze: [0.6, 0], browAngle: 22, mouth: "frown" }, ease: Easing.out(Easing.quad) },
    { f: HAN + 6, pose: { handR: [130, 230], elbowR: -1, frontR: 0 } },
  ]);
  return (
    <AbsoluteFill>
      <Stage bloom={1.15} vignette={0.55}>
        {f < HAN - 12 ? (
          <>
            <ShotCam
              f={f}
              end={HAN - 12}
              shots={[
                { at: 0, cam: [0.1, 1.35, 3.2], camTo: [0.05, 1.3, 2.9], look: [0.05, 1.05, 0] },
                { at: TAMAYO9 + 12, cam: [0.4, 1.3, 1.9], camTo: [0.55, 1.15, 1.35], look: [0.5, 1.05, 0], lookTo: [0.62, 1.0, 0], brake: 10 },
              ]}
            />
            <TamayoRoom />
            <SceneTint.Provider value="#fff0e0">
              <Rig spec={TAMAYO} pose={tm} x={-0.45} z={0.12} height={H.tamayo} facing={1} blinkSeed={3} />
              <Rig spec={TANJIRO_DEMON} pose={tj} x={TX} z={0} height={H.tanjiro} facing={-1} blinkSeed={-1} torsoOverlay={<Sigil amount={sigil} f={f} />} />
            </SceneTint.Provider>
            {/* the curse thread running off toward Muzan, cut by Tamayo's art */}
            <Thread a={neck} b={far} color="#ff2a3a" width={0.014} snap={snap} opacity={1 - ramp(f, THOAT + 6, THOAT + 16)} />
            {/* Tamayo's blood art: soft purple petals around her hands */}
            {Array.from({ length: 10 }, (_, i) => {
              const a = (i / 10) * Math.PI * 2 + f * 0.05;
              const hand = toWorld(-0.45, 0.12, H.tamayo, tm.handR, 0.15);
              const on = ramp(f, TAMAYO9 + 6, TAMAYO9 + 16) * (1 - ramp(f, THOAT + 12, THOAT + 24));
              return <Glow key={i} at={[hand[0] + Math.cos(a) * 0.16, hand[1] + Math.sin(a) * 0.16, hand[2]]} size={0.08} color="#d48aff" opacity={0.8 * on} />;
            })}
          </>
        ) : (
          <>
            <ShotCam f={f} end={SEG9} shots={[{ at: HAN - 12, cam: [0.05, 1.5, 1.6], camTo: [0.05, 1.5, 1.35], look: [0.0, 1.47, 0] }]} />
            <MuzanRoom />
            <SceneTint.Provider value="#e8c8b0">
              <Rig spec={MUZAN} pose={mz} x={0} z={0} height={H.muzan} facing={1} blinkSeed={-1} />
            </SceneTint.Provider>
          </>
        )}
      </Stage>
      <Voice line={9} at={AT9} />
      <Bed file="room_loop" vol={0.5} vo={[AT9, AT9 + lineFrames(9)]} frames={SEG9} />
      <Sfx
        list={[
          { at: TAMAYO9 + 8, file: "swell", volume: 0.25 },
          { at: THOAT, file: "snap", volume: 0.7 },
          { at: HAN - 4, file: "heartbeat", volume: 0.35 },
        ]}
      />
    </AbsoluteFill>
  );
};

