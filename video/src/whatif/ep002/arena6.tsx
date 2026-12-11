import React, { useMemo } from "react";
import { AbsoluteFill } from "remotion";
import * as THREE from "three";
import { V3 } from "../../demo/CameraRig";
import { glow, skyGradient } from "../../demo/textures";
import { rnd } from "../v2/kit2";

// EP002 scene 6 (fight v2): the burning arena. When demon Rengoku stops holding
// back, his black fire walls the clearing off into a ring under a blood moon.
// Built for this scene only (not the V2.1 train-wreck set).

const addMat = (opacity: number, color: string) => (
  <spriteMaterial map={glow()} color={color} transparent opacity={Math.max(0, Math.min(1, opacity))} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
);
const darkMat = (opacity: number, color: string) => (
  <spriteMaterial map={glow()} color={color} transparent opacity={Math.max(0, Math.min(1, opacity))} depthWrite={false} toneMapped={false} />
);

export const RING_R = 3.4;

// amount 0..1 overall; lit 0..1 sweeps the ignition round the circle
export const FlameRing: React.FC<{ f: number; amount: number; lit?: number; r?: number; n?: number }> = ({ f, amount, lit = 1, r = RING_R, n = 56 }) => {
  if (amount <= 0.01) return null;
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const on = Math.max(0, Math.min(1, (lit * 1.15 - i / n) * 6));
        if (on <= 0) return null;
        const life = (((f * 0.05 + rnd(i, 1)) % 1) + 1) % 1;
        const x = Math.sin(a) * r;
        const z = Math.cos(a) * r;
        const hgt = (0.9 + rnd(i, 2) * 0.9) * on * amount;
        const s = 0.55 + rnd(i, 3) * 0.35;
        return (
          <React.Fragment key={i}>
            <sprite position={[x, 0.2 + life * hgt, z]} scale={[s, s * 1.9 * (1 - life * 0.4), 1]}>
              {darkMat(amount * on * (1 - life) * 0.9, "#120806")}
            </sprite>
            <sprite position={[x, 0.1 + life * hgt * 0.8, z + 0.02]} scale={[s * 0.6, s * 1.4 * (1 - life * 0.5), 1]}>
              {addMat(amount * on * (1 - life) * 0.85, i % 2 ? "#ff5a12" : "#ff7a1a")}
            </sprite>
          </React.Fragment>
        );
      })}
      {/* glowing line on the floor where the wall stands */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[r - 0.12, r + 0.12, 96, 1, 0, Math.PI * 2 * Math.min(1, lit)]} />
        <meshBasicMaterial color="#ff4a10" transparent opacity={0.8 * amount} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
};

export const Arena: React.FC<{ f: number; heat?: number }> = ({ f, heat = 1 }) => {
  const sky = useMemo(
    () =>
      skyGradient([
        [0, "#000000"],
        [0.5, "#0b0304"],
        [0.78, "#3a0806"],
        [1, "#120304"],
      ]),
    [],
  );
  return (
    <>
      <primitive attach="background" object={sky} />
      <fog attach="fog" args={["#140404", 9, 46]} />
      <hemisphereLight args={["#ff7040", "#0a0204", 0.55 + 0.25 * heat]} />
      <directionalLight position={[-6, 9, -10]} intensity={1.1} color="#ff5a3a" />
      <pointLight position={[0, 1.6, 0]} intensity={6 * heat} distance={9} color="#ff6a1a" />
      {/* charred ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[160, 160]} />
        <meshStandardMaterial color="#120c0c" roughness={0.95} />
      </mesh>
      {/* blood moon, huge and low behind the treeline */}
      <mesh position={[-7, 15, -42]}>
        <circleGeometry args={[7, 64]} />
        <meshBasicMaterial color="#d8301a" fog={false} toneMapped={false} />
      </mesh>
      <sprite position={[-7, 15, -42.5]} scale={[30, 30, 1]}>
        <spriteMaterial map={glow()} color="#ff3a1a" transparent opacity={0.55} fog={false} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </sprite>
      {/* dead pine silhouettes */}
      {Array.from({ length: 26 }, (_, i) => {
        const a = -1.5 + (i / 25) * 3.0 + (rnd(i, 1) - 0.5) * 0.1;
        const d = 13 + rnd(i, 2) * 9;
        const hh = 4 + rnd(i, 3) * 5;
        return (
          <mesh key={i} position={[Math.sin(a) * d, hh / 2, -Math.cos(a) * d]}>
            <coneGeometry args={[0.9 + rnd(i, 4) * 0.6, hh, 6]} />
            <meshBasicMaterial color="#050203" />
          </mesh>
        );
      })}
      {/* falling ash */}
      {Array.from({ length: 70 }, (_, i) => {
        const life = (((f * 0.004 + rnd(i, 5)) % 1) + 1) % 1;
        const s = 0.025 + rnd(i, 6) * 0.04;
        return (
          <sprite key={`a${i}`} position={[(rnd(i, 7) - 0.5) * 12 + Math.sin(f * 0.03 + i) * 0.3, 6 - life * 6, -4 + rnd(i, 8) * 8]} scale={[s, s, 1]}>
            <spriteMaterial map={glow()} color={i % 5 ? "#9a8a86" : "#ff8a3a"} transparent opacity={Math.sin(life * Math.PI) * 0.8} depthWrite={false} toneMapped={false} />
          </sprite>
        );
      })}
    </>
  );
};

// Akaza's air punches: rings of compressed air flying from the fist to x1
export const AirRings: React.FC<{ f: number; shots: number[]; from: V3; toX: number; len?: number }> = ({ f, shots, from, toX, len = 7 }) => (
  <group>
    {shots.map((t0, k) => {
      const t = (f - t0) / len;
      if (t < 0 || t > 1.15) return null;
      const x = from[0] + (toX - from[0]) * Math.min(1, t);
      const s = 0.18 + t * 0.35;
      const y = from[1] + (k % 2 ? 0.08 : -0.06);
      return (
        <group key={k} position={[x, y, from[2] + 0.2]}>
          <mesh scale={[s * 0.55, s, 1]}>
            <ringGeometry args={[0.7, 1, 40]} />
            <meshBasicMaterial color="#9af4ff" transparent opacity={(1.15 - t) * 0.9} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
          <sprite scale={[s * 1.4, s * 1.4, 1]}>{addMat((1.15 - t) * 0.5, "#7af0ff")}</sprite>
        </group>
      );
    })}
  </group>
);

// two-tone impact frame: the picture is crushed to black shapes on a flat colour
export const twoToneFilter = (on: boolean) => (on ? "grayscale(1) contrast(30) brightness(1.15)" : undefined);
export const TwoTone: React.FC<{ on: boolean; color: string }> = ({ on, color }) =>
  on ? <AbsoluteFill style={{ backgroundColor: color, mixBlendMode: "multiply" }} /> : null;

// one bright horizontal cut drawn across the whole frame (screen space)
export const ScreenSlash: React.FC<{ f: number; t0: number; y?: number; tilt?: number }> = ({ f, t0, y = 46, tilt = -7 }) => {
  const t = f - t0;
  if (t < 0 || t > 14) return null;
  const draw = Math.min(1, t / 2);
  const fade = t < 6 ? 1 : 1 - (t - 6) / 8;
  const w = t < 3 ? 0.9 : 0.9 + (t - 3) * 0.5;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">
        <g transform={`rotate(${tilt} 50 ${y})`} opacity={fade}>
          <line x1={110 - draw * 120} y1={y} x2={110} y2={y} stroke="#ff5a12" strokeWidth={w * 2.2} strokeLinecap="round" opacity={0.6} />
          <line x1={110 - draw * 120} y1={y} x2={110} y2={y} stroke="#fff4d8" strokeWidth={w * 0.7} strokeLinecap="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// jagged glowing seam between the two halves of the split screen
export const SplitSeam: React.FC<{ a: number; b: number }> = ({ a, b }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">
      <polyline points={`0,${a} 22,${a - 1.2} 40,${(a + b) / 2 + 1} 61,${(a + b) / 2 - 1.4} 80,${b + 1} 100,${b}`} fill="none" stroke="#ff5a12" strokeWidth={1.6} opacity={0.55} />
      <polyline points={`0,${a} 22,${a - 1.2} 40,${(a + b) / 2 + 1} 61,${(a + b) / 2 - 1.4} 80,${b + 1} 100,${b}`} fill="none" stroke="#ffe0b0" strokeWidth={0.45} />
    </svg>
  </AbsoluteFill>
);
