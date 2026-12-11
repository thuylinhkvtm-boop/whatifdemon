import React from "react";
import { useCurrentFrame } from "remotion";
import { Expression } from "../characters/Characters";
import { blinking, rest } from "./pose";
import { ArmsPose, CharacterSprite, CharName } from "./Sprite";

// Soft contact shadow under a cut-out
export const Blob: React.FC<{ x: number; z: number; color?: string }> = ({ x, z, color = "#2a1a20" }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.03, z]}>
    <circleGeometry args={[0.45, 32]} />
    <meshBasicMaterial color={color} transparent opacity={0.35} depthWrite={false} />
  </mesh>
);

// A standing character with a frame-driven idle sway, blinks, and jointed
// arms posed per frame. `looks` lists every expression used in the shot so
// they all load up front; `hop` lifts the whole body (0..1). `visible` keeps
// it loaded but hidden (for swapping outfits mid-shot).
export const Actor: React.FC<{
  name: CharName;
  expr?: Expression;
  looks?: Expression[];
  arms?: ArmsPose;
  hop?: number;
  x: number;
  z: number;
  phase: number;
  height?: number;
  visible?: boolean;
  shadow?: string;
  scale?: number;
}> = ({ name, expr, looks, arms, hop = 0, x, z, phase, height = 2.4, visible = true, shadow, scale = 1 }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.12 + phase) * 0.025;
  const bob = Math.abs(Math.sin(frame * 0.12 + phase)) * 0.02 + hop * 0.35;
  return (
    <group visible={visible}>
      <Blob x={x} z={z} color={shadow} />
      <group
        position={[x, bob, z]}
        rotation={[0, 0, sway]}
        scale={[(1 - hop * 0.04) * scale, (1 + hop * 0.06) * scale, 1]}
      >
        <CharacterSprite
          name={name}
          expr={expr}
          looks={looks}
          blinks
          blink={blinking(frame, Math.round(phase * 10))}
          arms={arms ?? rest()}
          height={height}
          position={[0, 0, 0]}
        />
      </group>
    </group>
  );
};
