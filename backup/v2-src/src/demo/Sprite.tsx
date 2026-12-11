import React, { createContext, useContext } from "react";
import {
  Akaza,
  Expression,
  Giyu,
  Heart,
  Muzan,
  Nezuko,
  Inosuke,
  Rengoku,
  Tanjiro,
  Zenitsu,
} from "../characters/Characters";
import { useSvgTexture } from "./svgTexture";

type V3 = [number, number, number];

// Light color of the current set, multiplied into character sprites so the
// flat cut-outs sit in the scene's light (warm at dusk, blue at night).
// Provide it inside the <ThreeCanvas>.
export const SceneTint = createContext("#ffffff");

// A flat, unlit picture standing in the 3D scene (the Ricks Clips look:
// 2D cut-outs on a 3D set). `position` is the point under its bottom edge.
export const SvgSprite: React.FC<{
  untinted?: boolean;
  svg: React.ReactElement;
  cacheKey: string;
  viewW: number;
  viewH: number;
  height: number;
  position: V3;
  scale?: number;
  opacity?: number;
  rotationZ?: number;
  visible?: boolean;
}> = ({ untinted, svg, cacheKey, viewW, viewH, height, position, scale = 1, opacity = 1, rotationZ = 0, visible = true }) => {
  const tint = useContext(SceneTint);
  const px = 1024;
  const tex = useSvgTexture(svg, Math.round((px * viewW) / viewH), px, cacheKey);
  const width = (height * viewW) / viewH;
  if (!tex) return null;
  return (
    <group position={position} scale={scale} rotation={[0, 0, rotationZ]} visible={visible}>
      <mesh position={[0, height / 2, 0]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial
          map={tex}
          color={untinted ? "#ffffff" : tint}
          transparent
          opacity={opacity}
          toneMapped={false}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
};

// Character viewBox: x -30..430, y -160..800; feet sit at y≈765.
const CHAR_VB = "-30 -160 460 960";
const FEET = (800 - 765) / 960; // fraction of height below the feet

export type CharName =
  | "tanjiro"
  | "tanjiro_demon"
  | "rengoku"
  | "akaza"
  | "zenitsu"
  | "inosuke"
  | "muzan"
  | "nezuko"
  | "nezuko_slayer"
  | "giyu";

type Look = { expr?: Expression; blink?: boolean; arms?: boolean };

const draw = (name: CharName, { expr, blink = false, arms = true }: Look) => {
  switch (name) {
    case "tanjiro":
      return <Tanjiro expr={expr} blink={blink} arms={arms} heart={false} />;
    case "rengoku":
      return <Rengoku expr={expr} blink={blink} arms={arms} heart={false} />;
    case "akaza":
      return <Akaza expr={expr} blink={blink} arms={arms} />;
    case "zenitsu":
      return <Zenitsu expr={expr} blink={blink} arms={arms} heart={false} />;
    case "inosuke":
      return <Inosuke heart={false} />;
    case "tanjiro_demon":
      return <Tanjiro demon expr={expr} blink={blink} arms={arms} heart={false} />;
    case "muzan":
      return <Muzan expr={expr} blink={blink} arms={arms} />;
    case "nezuko":
      return <Nezuko expr={expr} blink={blink} arms={arms} />;
    case "nezuko_slayer":
      return <Nezuko slayer expr={expr} blink={blink} arms={arms} />;
    case "giyu":
      return <Giyu expr={expr} blink={blink} arms={arms} />;
  }
};

// Shoulder pivots and arm colors in the character drawing (see Characters.tsx)
const SHOULDER = { left: [112, 378], right: [288, 378] } as const;
const ARM_COLOR: Record<CharName, string> = {
  tanjiro: "#141414",
  rengoku: "#141414",
  zenitsu: "#141414",
  akaza: "#f0dfe3",
  inosuke: "#e9c9a6",
  tanjiro_demon: "#141414",
  muzan: "#141414",
  nezuko: "#141414",
  nezuko_slayer: "#141414",
  giyu: "#141414",
};

// An arm pose: `a` is the shoulder angle in degrees away from hanging straight
// down (outward is positive, 180 = straight up); `b` bends the elbow.
export type ArmPose = { a: number; b: number };
export type ArmsPose = { left: ArmPose; right: ArmPose };
export const REST: ArmPose = { a: 18, b: 0 };

const deg = Math.PI / 180;

// A two-segment stick arm with a round hand, pivoting at the shoulder.
// Built from flat shapes so it can move every frame without new textures.
const Arm: React.FC<{ side: 1 | -1; pose: ArmPose; k: number; color: string; shoulder: V3 }> = ({
  side,
  pose,
  k,
  color,
  shoulder,
}) => {
  const w = 12 * k;
  const seg = 83 * k;
  const hand = 14 * k;
  const mat = <meshBasicMaterial color={color} toneMapped={false} />;
  return (
    <group position={shoulder} rotation={[0, 0, side * pose.a * deg]}>
      <mesh position={[0, -seg / 2, 0]}>
        <planeGeometry args={[w, seg]} />
        {mat}
      </mesh>
      <mesh>
        <circleGeometry args={[w / 2, 12]} />
        {mat}
      </mesh>
      <group position={[0, -seg, 0]} rotation={[0, 0, side * pose.b * deg]}>
        <mesh>
          <circleGeometry args={[w / 2, 12]} />
          {mat}
        </mesh>
        <mesh position={[0, -seg / 2, 0]}>
          <planeGeometry args={[w, seg]} />
          {mat}
        </mesh>
        <mesh position={[0, -seg - 4 * k, 0.001]}>
          <circleGeometry args={[hand, 20]} />
          <meshBasicMaterial color="#141414" toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
};

// A character cut-out. Every expression it will use in the shot is listed in
// `looks` so all textures load before the first frame; switching between them
// is then just visibility. With `arms`, the drawn arms are replaced by
// jointed ones that follow the pose (Inosuke keeps his drawn arms: his
// swords are part of them).
export const CharacterSprite: React.FC<{
  name: CharName;
  expr?: Expression;
  blink?: boolean;
  looks?: Expression[];
  blinks?: boolean;
  arms?: ArmsPose;
  height?: number;
  position: V3;
}> = ({ name, expr, blink = false, looks, blinks = false, arms, height = 2.4, position }) => {
  const posed = !!arms && name !== "inosuke";
  const exprs = Array.from(new Set([expr, ...(looks ?? [])]));
  const variants = exprs.flatMap((e) => (blinks && name !== "inosuke" ? [{ e, b: false }, { e, b: true }] : [{ e, b: false }]));
  const k = height / 960;
  const at = (sx: number, sy: number): V3 => [(sx - 200) * k, (765 - sy) * k, -0.01];
  return (
    <group position={position}>
      {variants.map(({ e, b }) => (
        <SvgSprite
          key={`${e}-${b}`}
          svg={
            <svg xmlns="http://www.w3.org/2000/svg" viewBox={CHAR_VB}>
              {draw(name, { expr: e, blink: b, arms: !posed })}
            </svg>
          }
          cacheKey={`${name}-${e ?? "default"}-${b ? "blink" : "open"}-${posed ? "posed" : "drawn"}`}
          viewW={460}
          viewH={960}
          height={height}
          position={[0, -FEET * height, 0]}
          visible={e === expr && b === (blinks && blink && name !== "inosuke")}
        />
      ))}
      {posed && arms && (
        <>
          <Arm side={-1} pose={arms.left} k={k} color={ARM_COLOR[name]} shoulder={at(...SHOULDER.left)} />
          <Arm side={1} pose={arms.right} k={k} color={ARM_COLOR[name]} shoulder={at(...SHOULDER.right)} />
        </>
      )}
    </group>
  );
};

// Where above the feet a character's heart floats (fraction of sprite height)
export const heartHeight = (name: CharName, height = 2.4) => {
  const y = name === "rengoku" ? -120 : name === "inosuke" ? -60 : -40;
  return ((765 - y) / 960) * height;
};

export const HeartSprite: React.FC<{ position: V3; size?: number; scale?: number; opacity?: number }> = ({
  position,
  size = 0.3,
  scale = 1,
  opacity = 1,
}) => (
  <SvgSprite
    svg={
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <Heart x={50} y={46} />
      </svg>
    }
    cacheKey="heart"
    untinted
    viewW={100}
    viewH={100}
    height={size}
    position={[position[0], position[1] - (size * scale) / 2, position[2]]}
    scale={scale}
    opacity={opacity}
  />
);

// A dashed empty heart: the missing extra life
export const EmptyHeartSprite: React.FC<{ position: V3; size?: number; opacity?: number }> = ({
  position,
  size = 0.3,
  opacity = 1,
}) => (
  <SvgSprite
    svg={
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <path
          transform="translate(10 10) scale(0.8)"
          d="M50,95 C10,65 0,40 12,22 C25,4 45,8 50,28 C55,8 75,4 88,22 C100,40 90,65 50,95 Z"
          fill="rgba(255,255,255,0.15)"
          stroke="#ffffff"
          strokeWidth={7}
          strokeDasharray="12 9"
          strokeLinejoin="round"
        />
      </svg>
    }
    cacheKey="heart-empty"
    viewW={100}
    viewH={100}
    height={size}
    position={[position[0], position[1] - size / 2, position[2]]}
    opacity={opacity}
  />
);

export const CrossSprite: React.FC<{ position: V3; size?: number; scale?: number }> = ({
  position,
  size = 0.5,
  scale = 1,
}) => (
  <SvgSprite
    svg={
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <path d="M18,18 L82,82 M82,18 L18,82" stroke="#141414" strokeWidth={30} strokeLinecap="round" />
        <path d="M18,18 L82,82 M82,18 L18,82" stroke="#ff2a3a" strokeWidth={17} strokeLinecap="round" />
      </svg>
    }
    cacheKey="cross"
    untinted
    viewW={100}
    viewH={100}
    height={size}
    position={[position[0], position[1] - (size * scale) / 2, position[2]]}
    scale={scale}
  />
);
