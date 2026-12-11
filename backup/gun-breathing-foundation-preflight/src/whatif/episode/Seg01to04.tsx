import React, { useMemo } from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { V3 } from "../../demo/CameraRig";
import { DuskTown } from "../../demo/sets/DuskTown";
import { FOREST, SnowMountain } from "../../demo/sets/SnowMountain";
import { SceneTint } from "../../demo/Sprite";
import { CHAR_HEIGHT } from "../../rig/cast";
import { NEZUKO_SLAYER, TANJIRO_DEMON } from "../../rig/characters";
import { GIYU, MUZAN, NEZUKO_KIMONO, TANJIRO_HUMAN } from "../../rig/characters2";
import { animate, Key, P2, Pose, step, withPose } from "../../rig/pose";
import {
  GY_POINT,
  GY_STAND,
  MZ_REACH,
  MZ_STAND,
  NZ_FOLLOW,
  NZ_IDLE,
  NZ_READY,
  NZ_SLASH,
  TJ_IDLE,
  TJ_TURN,
  TJH_IDLE,
} from "../../rig/poses";
import { Rig, torsoPoint } from "../../rig/Rig";
import { Hideout } from "./sets";
import { Bed, cue, Glow, iv, lineFrames, ramp, Sfx, ShotCam, Stage, toWorld, Voice, walkFeet } from "./kit";

const H = CHAR_HEIGHT;
const k = (h: number) => h / 960;

const Flash: React.FC<{ f: number; at: number; color: string; peak?: number; len?: number }> = ({ f, at, color, peak = 0.7, len = 9 }) => {
  const o = iv(f, [at - 1, at, at + len], [0, peak, 0]);
  return o > 0 ? <AbsoluteFill style={{ backgroundColor: color, opacity: o, mixBlendMode: "screen" }} /> : null;
};

const Show: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => <group visible={on}>{children}</group>;

// =====================================================================
// LINE 1 — "Nếu Muzan biến Tanjiro thành quỷ thay vì Nezuko, … đảo ngược."
// Snowy night at the Kamado hut. Muzan walks in, reaches for Tanjiro; on
// "quỷ" Tanjiro turns (horn, slit eyes, fangs). On "Nezuko" we see her,
// still human, at the door. On "đảo ngược" the world flips.
// =====================================================================

const AT1 = 6;
const TURN = cue(1, "quỷ", AT1);
const NEZ1 = cue(1, "Nezuko", AT1);
const WIDE1 = cue(1, "toàn", AT1);
const FLIP = cue(1, "đảo", AT1);
export const SEG1 = AT1 + lineFrames(1) + 16;

const TJ1 = { x: 0.55, z: 2.4 };
const MZ1 = { x: -0.85, z: 2.25 };
const NZ1 = { x: -0.15, z: 1.45 };

const muzan1 = (f: number): { pose: Pose; x: number } => {
  const keys: Key[] = [
    { f: 0, pose: { ...MZ_STAND, eyeOpen: 0.7 } },
    { f: 30, pose: {} },
    { f: TURN - 12, pose: { ...MZ_REACH, mouth: "smirk" } },
    { f: TURN, pose: { mouth: "grin", eyeOpen: 1 } },
    { f: TURN + 26, pose: { ...MZ_STAND, mouth: "grin", browAngle: 14 } },
  ];
  const kM = k(H.muzan);
  const x = iv(f, [4, 34], [MZ1.x - 0.65, MZ1.x]);
  const pose = walkFeet(
    f,
    x,
    H.muzan,
    {
      R: [
        [4, 13, MZ1.x - 0.65 + 40 * kM, MZ1.x - 0.33 + 40 * kM],
        [20, 30, MZ1.x - 0.33 + 40 * kM, MZ1.x + 40 * kM],
      ],
      L: [
        [11, 21, MZ1.x - 0.65 - 40 * kM, MZ1.x - 0.33 - 40 * kM],
        [26, 35, MZ1.x - 0.33 - 40 * kM, MZ1.x - 40 * kM],
      ],
    },
    animate(f, MZ_STAND, keys),
  );
  return { pose, x };
};

const tanjiro1 = (f: number): Pose => {
  const keys: Key[] = [
    { f: 0, pose: TJH_IDLE },
    { f: 16, pose: { gaze: [-1, 0] }, ease: Easing.out(Easing.quad) }, // eyes first
    { f: 24, pose: { headTurn: -0.5, mouth: "flat" } }, // then the head
    { f: TURN - 8, pose: { eyeOpen: 1.2, browRaise: 0.6, browAngle: -8, mouth: "o" } },
    { f: TURN, pose: {} },
    { f: TURN + 4, pose: TJ_TURN, ease: Easing.out(Easing.cubic) },
    { f: TURN + 16, pose: {} },
    { f: TURN + 28, pose: { ...TJ_IDLE, mouth: "grit", browAngle: 18, eyeOpen: 1.05 } },
  ];
  return animate(f, TJH_IDLE, keys);
};

const nezuko1 = (f: number): Pose =>
  animate(f, { ...NZ_IDLE, headTurn: -0.3, gaze: [-0.4, 0], mouth: "flat" }, [
    { f: 0, pose: {} },
    { f: NEZ1 - 2, pose: { gaze: [0.9, 0] }, ease: Easing.out(Easing.quad) },
    { f: NEZ1 + 4, pose: { headTurn: 0.5 } },
    { f: NEZ1 + 10, pose: { handR: [30, 400], elbowR: 1, frontR: 1, eyeOpen: 1.2, browRaise: 0.8, browAngle: -10, mouth: "o" } },
  ]);

export const Seg01: React.FC = () => {
  const f = useCurrentFrame();
  const mz = muzan1(f);
  const tj = tanjiro1(f);
  const turned = f >= TURN;
  const flipRoll = (local: number) => Math.PI * Easing.out(Easing.cubic)(Math.min(1, Math.max(0, (local - (FLIP - WIDE1)) / 10)));
  const red = iv(f, [TURN - 1, TURN + 2, TURN + 40], [0, 9, 2.5]);
  return (
    <AbsoluteFill>
      <Stage bloom={1.1} vignette={0.6} saturation={0.14}>
        <ShotCam
          f={f}
          end={SEG1}
          shake={(fr) => (fr >= TURN && fr < TURN + 8 ? 0.05 : 0)}
          shots={[
            { at: 0, cam: [-0.3, 1.55, 7.0], camTo: [-0.2, 1.5, 6.4], look: [-0.2, 1.2, 2.3] },
            { at: TURN - 1, cam: [0.75, 1.5, 4.1], camTo: [0.6, 1.42, 3.6], look: [0.55, 1.35, 2.4], brake: 8 },
            { at: NEZ1, cam: [-0.05, 1.35, 3.8], camTo: [-0.1, 1.3, 3.45], look: [-0.12, 1.15, 1.4] },
            { at: WIDE1, cam: [0.1, 2.5, 9.8], camTo: [0, 2.25, 8.8], look: [0, 1.3, 1.8], roll: flipRoll },
          ]}
        />
        <SnowMountain snowAt={[0, 0, 4]} />
        <pointLight position={[TJ1.x, 1.6, TJ1.z + 0.8]} intensity={red * 0.45} distance={5} color="#ff2a3a" />
        <SceneTint.Provider value="#dfe4ff">
          <Rig spec={MUZAN} pose={mz.pose} x={mz.x} z={MZ1.z} height={H.muzan} facing={1} blinkSeed={3} shadow="#1a2048" />
          <Show on={!turned}>
            <Rig spec={TANJIRO_HUMAN} pose={tj} x={TJ1.x} z={TJ1.z} height={H.tanjiro} facing={-1} blinkSeed={1} shadow="#1a2048" />
          </Show>
          <Show on={turned}>
            <Rig spec={TANJIRO_DEMON} pose={tj} x={TJ1.x} z={TJ1.z} height={H.tanjiro} facing={-1} blinkSeed={1} shadow="#1a2048" />
          </Show>
          <Show on={f >= NEZ1 - 1}>
            <Rig spec={NEZUKO_KIMONO} pose={nezuko1(f)} x={NZ1.x} z={NZ1.z} height={H.nezuko} facing={1} blinkSeed={4} shadow="#1a2048" />
          </Show>
        </SceneTint.Provider>
      </Stage>
      <Flash f={f} at={TURN} color="#ff1830" peak={0.45} len={8} />
      <Voice line={1} at={AT1} />
      <Bed file="wind_loop" vol={0.45} vo={[AT1, AT1 + lineFrames(1)]} frames={SEG1} />
      <Sfx
        list={[
          { at: TURN, file: "slam", volume: 0.55 },
          { at: TURN, file: "rumble", volume: 0.45 },
          { at: NEZ1 + 2, file: "heartbeat", volume: 0.4 },
          { at: FLIP - 4, file: "whoosh", volume: 0.5 },
        ]}
      />
    </AbsoluteFill>
  );
};

// =====================================================================
// LINE 2 — "Đầu tiên, Nezuko sẽ được Giyu đưa đi huấn luyện trở thành
// kiếm sĩ diệt quỷ." Forest clearing: Giyu points the way; on "kiếm" cut
// on action to Nezuko in uniform cutting a training post in two.
// =====================================================================

const AT2 = 6;
const GIYU2 = cue(2, "Giyu", AT2);
const KIEM2 = cue(2, "kiếm", AT2);
export const SEG2 = AT2 + lineFrames(2) + 16;
const [FX, FZ] = FOREST;
const GY2 = { x: FX - 0.7, z: FZ - 0.1 };
const NZ2 = { x: FX + 0.45, z: FZ + 0.1 };
const NZ2B = { x: FX - 0.35, z: FZ + 0.1 }; // after the cut, at the post
const POST = { x: FX + 0.55, z: FZ + 0.02, r: 0.085, h: 1.5 };
const SLASH2 = KIEM2 + 12;

const Post: React.FC<{ f: number }> = ({ f }) => {
  const cutY = 0.82;
  const t = Math.max(0, (f - SLASH2) / 30);
  const top = POST.h - cutY;
  // top piece slides off along the cut, then falls and lies in the snow
  const tLand = 0.42;
  const tt = Math.min(t, tLand);
  const x = POST.x + tt * 0.9;
  const y = Math.max(POST.r, cutY + top / 2 - 4.9 * tt * tt * 3.4);
  const rot = -Math.min(Math.PI / 2, (tt / tLand) * Math.PI * 0.5);
  const wood = "#8a6a46";
  return (
    <group>
      <mesh position={[POST.x, cutY / 2, POST.z]} castShadow receiveShadow>
        <cylinderGeometry args={[POST.r, POST.r * 1.05, cutY, 18]} />
        <meshStandardMaterial color={wood} roughness={0.9} />
      </mesh>
      {f >= SLASH2 && (
        <mesh position={[POST.x + 0.0005, cutY + 0.002, POST.z]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[POST.r * 0.98, 18]} />
          <meshStandardMaterial color="#e8d2a8" roughness={0.8} />
        </mesh>
      )}
      <mesh position={f < SLASH2 ? [POST.x, cutY + top / 2, POST.z] : [x, y, POST.z]} rotation={[0, 0, f < SLASH2 ? 0 : rot]} castShadow>
        <cylinderGeometry args={[POST.r, POST.r, top, 18]} />
        <meshStandardMaterial color={wood} roughness={0.9} />
      </mesh>
      {/* rope binding */}
      <mesh position={[POST.x, 0.55, POST.z]}>
        <torusGeometry args={[POST.r * 1.05, 0.012, 8, 24]} />
        <meshStandardMaterial color="#d9c49a" />
      </mesh>
    </group>
  );
};

export const Seg02: React.FC = () => {
  const f = useCurrentFrame();
  const after = f >= KIEM2;
  const gy = animate(f, GY_STAND, [
    { f: 0, pose: {} },
    { f: GIYU2 - 6, pose: { gaze: [1, 0] }, ease: Easing.out(Easing.quad) },
    { f: GIYU2 + 4, pose: GY_POINT },
  ]);
  const nzA = animate(f, { ...NZ_IDLE, headTurn: -0.45, gaze: [-0.8, 0], mouth: "flat" }, [
    { f: 0, pose: {} },
    { f: GIYU2 + 6, pose: { gaze: [0.9, 0] }, ease: Easing.out(Easing.quad) }, // looks where he points
    { f: GIYU2 + 12, pose: { headTurn: 0.4 } },
    { f: GIYU2 + 22, pose: { headTilt: -8, browAngle: 10, mouth: "flat" } }, // a firm nod
    { f: GIYU2 + 28, pose: { headTilt: 0 } },
  ]);
  const nzB0 = withPose(NZ_READY, { sword: { hands: "LR", grip: [40, 380], angle: 120 } });
  const nzB = animate(f, nzB0, [
    { f: KIEM2, pose: {} },
    { f: SLASH2 - 4, pose: { ...nzB0, hip: [-20, 140], lean: -6 } }, // weight back
    { f: SLASH2, pose: NZ_SLASH, ease: Easing.in(Easing.quad) },
    { f: SLASH2 + 8, pose: NZ_FOLLOW, ease: Easing.out(Easing.quad) },
    { f: SLASH2 + 26, pose: { ...NZ_FOLLOW, eyeOpen: 0.9, mouth: "flat", browAngle: 12 } },
  ]);
  nzB.footL = step(f, SLASH2 - 4, SLASH2, NZ_READY.footL, NZ_SLASH.footL, 18);
  nzB.footR = step(f, SLASH2 - 6, SLASH2 - 1, NZ_READY.footR, NZ_SLASH.footR, 26);
  return (
    <AbsoluteFill>
      <Stage bloom={1.0} vignette={0.6} saturation={0.12}>
        <ShotCam
          f={f}
          end={SEG2}
          shots={[
            { at: 0, cam: [FX - 0.05, 1.55, FZ + 4.9], camTo: [FX - 0.1, 1.5, FZ + 4.3], look: [FX - 0.1, 1.28, FZ] },
            { at: KIEM2, cam: [FX + 0.55, 1.35, FZ + 3.3], camTo: [FX + 0.35, 1.25, FZ + 3.0], look: [FX + 0.3, 1.0, FZ], brake: 8 },
          ]}
        />
        <SnowMountain snowAt={[FX, 0, FZ + 3]} />
        <SceneTint.Provider value="#dfe4ff">
          <Show on={!after}>
            <Rig spec={GIYU} pose={gy} x={GY2.x} z={GY2.z} height={H.giyu} facing={1} blinkSeed={2} shadow="#1a2048" />
            <Rig spec={NEZUKO_KIMONO} pose={nzA} x={NZ2.x} z={NZ2.z} height={H.nezuko} facing={1} blinkSeed={4} shadow="#1a2048" />
          </Show>
          <Show on={after}>
            <Rig spec={NEZUKO_SLAYER} pose={nzB} x={NZ2B.x} z={NZ2B.z} height={H.nezuko} facing={1} blinkSeed={4} shadow="#1a2048" />
          </Show>
        </SceneTint.Provider>
        {after && <Post f={f} />}
      </Stage>
      <Flash f={f} at={SLASH2} color="#ffffff" peak={0.35} len={6} />
      <Voice line={2} at={AT2} />
      <Bed file="wind_loop" vol={0.4} vo={[AT2, AT2 + lineFrames(2)]} frames={SEG2} />
      <Sfx
        list={[
          { at: KIEM2 - 2, file: "draw", volume: 0.5 },
          { at: SLASH2 - 3, file: "whoosh", volume: 0.5 },
          { at: SLASH2, file: "crack", volume: 0.6 },
        ]}
      />
    </AbsoluteFill>
  );
};

// =====================================================================
// LINE 3 — regeneration / strength / smell, three beats in the hideout.
// =====================================================================

const AT3 = 6;
const TJ3_CUE = cue(3, "Tanjiro", AT3);
const TAI3 = cue(3, "tái", AT3);
const SUC3 = cue(3, "sức", AT3);
const KHUU3 = cue(3, "khứu", AT3);
export const SEG3 = AT3 + lineFrames(3) + 16;
const TJ3 = { x: 0.25, z: 0 };
const SNAP3 = SUC3 + 16;

const Gash: React.FC<{ f: number }> = ({ f }) => {
  const close = ramp(f, TAI3, TAI3 + 22, Easing.inOut(Easing.cubic));
  if (close >= 1) return null;
  const len = 150 * (1 - close);
  return (
    <group position={[-6, 168, 0]} rotation={[0, 0, -0.6]}>
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[len + 10, 16]} />
        <meshBasicMaterial color="#141414" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.2]}>
        <planeGeometry args={[len, 9]} />
        <meshBasicMaterial color={new THREE.Color(close > 0 ? "#ff6a3a" : "#8a0a14").multiplyScalar(close > 0 ? 2.2 : 1)} toneMapped={false} />
      </mesh>
      {close > 0 &&
        [-0.3, 0, 0.3].map((u) => (
          <mesh key={u} position={[u * len, 0, 0.4]} rotation={[0, 0, Math.PI / 2 + f * 0.2]}>
            <planeGeometry args={[26, 3]} />
            <meshBasicMaterial color="#ffc08a" toneMapped={false} />
          </mesh>
        ))}
    </group>
  );
};

const Log: React.FC<{ f: number; hand: V3 }> = ({ f, hand }) => {
  const halves = useMemo(() => [-1, 1], []);
  const t = Math.max(0, (f - SNAP3) / 30);
  return (
    <group>
      {halves.map((s) => {
        const tl = Math.sqrt((2 * (hand[1] - 0.06)) / 9.8);
        const tt = Math.min(t, tl);
        const x = hand[0] + s * (0.13 + tt * 0.5);
        const y = f < SNAP3 ? hand[1] : Math.max(0.06, hand[1] + 0.8 * tt - 4.9 * tt * tt);
        const rz = f < SNAP3 ? s * 0.0 : s * (0.25 + tt * 5);
        return (
          <mesh key={s} position={[x, y, hand[2] + 0.06]} rotation={[0, 0, Math.PI / 2 + rz]} castShadow>
            <cylinderGeometry args={[0.065, 0.07, 0.26, 16]} />
            <meshStandardMaterial color="#7a5a3a" roughness={0.9} />
          </mesh>
        );
      })}
      {/* splinters burst on the snap */}
      {f >= SNAP3 &&
        f < SNAP3 + 14 &&
        Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          const r = (f - SNAP3) * 0.03;
          return (
            <mesh key={i} position={[hand[0] + Math.cos(a) * r, hand[1] + Math.sin(a) * r - (f - SNAP3) * 0.006, hand[2] + 0.08]} rotation={[0, 0, a]}>
              <planeGeometry args={[0.06, 0.012]} />
              <meshBasicMaterial color="#e8d2a8" transparent opacity={1 - (f - SNAP3) / 14} />
            </mesh>
          );
        })}
    </group>
  );
};

// a wavy trail of scent drifting in from the left to his nose
const Scent: React.FC<{ f: number; nose: V3 }> = ({ f, nose }) => {
  const reveal = ramp(f, KHUU3 + 4, KHUU3 + 24);
  if (reveal <= 0) return null;
  const n = 40;
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const u = i / (n - 1);
        if (u > reveal) return null;
        const x = nose[0] - 1.7 * (1 - u);
        const y = nose[1] + Math.sin(u * 9 + f * 0.15) * 0.08 * (1 - u) + (1 - u) * 0.15;
        return <Glow key={i} at={[x, y, nose[2] + 0.1]} size={0.09} color="#d8a0ff" opacity={0.55 * (0.4 + 0.6 * u)} />;
      })}
    </group>
  );
};

export const Seg03: React.FC = () => {
  const f = useCurrentFrame();
  const base = withPose(TJ_IDLE, { mouth: "flat", browAngle: 10 });
  const tj = animate(f, base, [
    { f: 0, pose: { gaze: [0, -1], headTilt: -6 } },
    { f: TJ3_CUE, pose: {} },
    { f: TAI3 + 22, pose: { eyeOpen: 1.1 } },
    // strength: the log in his right hand, weight back, then the squeeze
    { f: SUC3, pose: { handR: [-120, 300], elbowR: 1, frontR: 1, gaze: [-0.6, 0], headTilt: 0, headTurn: -0.4 } },
    { f: SNAP3 - 6, pose: { lean: 8, hip: [12, 160], mouth: "grit", browAngle: 18 } },
    { f: SNAP3, pose: { lean: -6, hip: [0, 165], handR: [-126, 290] }, ease: Easing.in(Easing.quad) },
    { f: SNAP3 + 12, pose: { mouth: "flat" } },
    // smell: eyes close, the scent arrives, eyes snap open, then the head turns
    { f: KHUU3, pose: { eyeOpen: 0.1, handR: [140, 220], elbowR: -1, frontR: 0, headTurn: -0.1, gaze: [0, 0], browAngle: 4 } },
    { f: KHUU3 + 24, pose: {} },
    { f: KHUU3 + 27, pose: { eyeOpen: 1.25, gaze: [-1, 0], browAngle: 18 }, ease: Easing.out(Easing.quad) },
    { f: KHUU3 + 35, pose: { headTurn: -0.65 } },
  ]);
  const hand = toWorld(TJ3.x, TJ3.z, H.tanjiro, tj.handR, 0.05);
  const neck = torsoPoint(tj, [0, 260]);
  const nose = toWorld(TJ3.x, TJ3.z, H.tanjiro, [neck[0] - 20, neck[1] + 95], 0.05);
  return (
    <AbsoluteFill>
      <Stage bloom={1.1} vignette={0.65} saturation={0.1}>
        <ShotCam
          f={f}
          end={SEG3}
          shots={[
            { at: 0, cam: [0.4, 1.5, 3.4], camTo: [0.3, 1.45, 3.0], look: [0.2, 1.2, 0] },
            { at: TJ3_CUE, cam: [0.5, 1.4, 2.2], camTo: [0.25, 0.95, 1.15], look: [0.25, 1.1, 0], lookTo: [0.25, 0.92, 0], brake: 10 },
            { at: SUC3, cam: [0.05, 1.2, 2.2], camTo: [0.0, 1.15, 1.9], look: [0.0, 0.95, 0] },
            { at: KHUU3, cam: [-0.3, 1.4, 2.0], camTo: [-0.1, 1.4, 1.45], look: [-0.1, 1.3, 0] },
          ]}
        />
        <Hideout />
        <SceneTint.Provider value="#d8d6f0">
          <Rig spec={TANJIRO_DEMON} pose={tj} x={TJ3.x} z={TJ3.z} height={H.tanjiro} facing={-1} blinkSeed={2} torsoOverlay={<Gash f={f} />} />
        </SceneTint.Provider>
        {f >= SUC3 - 2 && f < KHUU3 && <Log f={f} hand={hand} />}
        <Scent f={f} nose={nose} />
      </Stage>
      <Voice line={3} at={AT3} />
      <Bed file="room_loop" vol={0.6} vo={[AT3, AT3 + lineFrames(3)]} frames={SEG3} />
      <Sfx
        list={[
          { at: TAI3, file: "regen", volume: 0.5 },
          { at: SNAP3, file: "crack", volume: 0.7 },
          { at: KHUU3 + 4, file: "steam", volume: 0.25 },
          { at: KHUU3 + 27, file: "heartbeat", volume: 0.45 },
        ]}
      />
    </AbsoluteFill>
  );
};

// =====================================================================
// LINE 4 — he senses a hidden demon. Night street: Tanjiro walks, stops,
// eyes then head go to the barrels; on "xuất hiện" red eyes open in the gap.
// =====================================================================

const AT4 = 6;
const QUY4 = cue(4, "quỷ", AT4);
const XUAT4 = cue(4, "xuất", AT4);
export const SEG4 = AT4 + lineFrames(4) + 18;
const BARRELS: V3 = [-1.74, 0.92, -2.5]; // peeking out past the right side of the front barrel

const tanjiroWalk = (f: number): { pose: Pose; x: number } => {
  const kT = k(H.tanjiro);
  const x0 = 1.45;
  const x1 = 0.45;
  const x = iv(f, [0, 44], [x0, x1]);
  const off = 50 * kT;
  const Ls = [x0 - off, 1.2 - off, 0.95 - off, 0.7 - off, x1 - off];
  const Rs = [x0 + off, 1.2 + off, 0.95 + off, 0.7 + off, x1 + off];
  const plan = (xs: number[], t0: number) =>
    xs.slice(1).map((v, i) => [t0 + i * 11, t0 + i * 11 + 8, xs[i], v] as [number, number, number, number]);
  const swing = Math.sin(f * 0.57) * (f < 46 ? 1 : 0);
  const base = animate(f, { ...TJ_IDLE, headTurn: -0.5, gaze: [-0.6, 0] }, [
    { f: 0, pose: {} },
    { f: QUY4 + 4, pose: { gaze: [-1, -0.2], eyeOpen: 1.2, browAngle: 16 }, ease: Easing.out(Easing.quad) }, // eyes first
    { f: QUY4 + 12, pose: { headTurn: -0.75, headTilt: 4, lean: 4 } }, // then the head
    { f: XUAT4, pose: { mouth: "grit", browAngle: 20 } },
  ]);
  base.handL = [-120 + swing * 30, 222];
  base.handR = [140 - swing * 30, 222];
  base.hip = [base.hip[0], base.hip[1] + Math.abs(Math.sin(f * 0.57)) * (f < 46 ? 6 : 0)];
  return { pose: walkFeet(f, x, H.tanjiro, { L: plan(Ls, 2), R: plan(Rs, 7) }, base), x };
};

export const Seg04: React.FC = () => {
  const f = useCurrentFrame();
  const tj = tanjiroWalk(f);
  const eyes = ramp(f, XUAT4, XUAT4 + 4);
  return (
    <AbsoluteFill>
      <Stage bloom={1.2} vignette={0.65} saturation={0.1}>
        <ShotCam
          f={f}
          end={SEG4}
          shots={[
            { at: 0, cam: [1.55, 1.5, 3.3], camTo: [0.6, 1.45, 3.05], look: [1.45, 1.2, 0], lookTo: [0.45, 1.2, 0] },
            { at: QUY4, cam: [0.55, 1.45, 1.6], camTo: [0.5, 1.42, 1.35], look: [0.45, 1.36, 0] },
            { at: QUY4 + 30, cam: [0.2, 1.5, 3.2], camTo: [-1.35, 1.0, -0.9], look: [-0.4, 1.2, -1], lookTo: [-1.74, 0.9, -2.5], brake: 16 },
          ]}
        />
        <DuskTown />
        <ambientLight intensity={0.1} color="#5060a0" />
        <SceneTint.Provider value="#c9c6ee">
          <Rig spec={TANJIRO_DEMON} pose={tj.pose} x={tj.x} z={0} height={H.tanjiro} facing={-1} blinkSeed={6} />
        </SceneTint.Provider>
        {/* the hidden demon: eyes in the dark gap and claws on the barrel rim */}
        {eyes > 0 && (
          <group>
            {[-0.045, 0.045].map((dx) => (
              <React.Fragment key={dx}>
                <Glow at={[BARRELS[0] + dx, BARRELS[1], BARRELS[2]]} size={0.15 * eyes} color="#ff2030" opacity={eyes} />
                <mesh position={[BARRELS[0] + dx, BARRELS[1], BARRELS[2] + 0.01]}>
                  <planeGeometry args={[0.006, 0.03 * eyes]} />
                  <meshBasicMaterial color="#000" />
                </mesh>
              </React.Fragment>
            ))}
            {[0, 1, 2].map((i) => (
              <mesh key={i} position={[BARRELS[0] + 0.02, 0.8 - i * 0.03, BARRELS[2] + 0.2]} rotation={[0, 0, -0.4 - i * 0.15]} scale={[eyes, 1, 1]}>
                <planeGeometry args={[0.09, 0.012]} />
                <meshBasicMaterial color="#e8e0d0" />
              </mesh>
            ))}
          </group>
        )}
      </Stage>
      <Voice line={4} at={AT4} />
      <Bed file="wind_loop" vol={0.3} vo={[AT4, AT4 + lineFrames(4)]} frames={SEG4} />
      <Sfx
        list={[
          { at: QUY4 + 2, file: "heartbeat", volume: 0.45 },
          { at: QUY4 + 30, file: "whoosh", volume: 0.4 },
          { at: XUAT4, file: "slam", volume: 0.4 },
        ]}
      />
    </AbsoluteFill>
  );
};

// keep TS from flagging the helper type as unused when segments change
export type _P = P2;
