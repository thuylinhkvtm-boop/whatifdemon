import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { planks, plaster } from "../textures";

// Mugen Train passenger car at night, built as a cutaway (the near wall is
// removed so the camera sits "inside the wall"). The car runs along x.
//   floor y = 0, aisle runner z −0.55..0.15, far wall z = −1.3
//   benches along the far wall, windows above them, brass luggage racks,
//   lamps hanging from the ceiling, a sliding end door at x = DOOR_X.
// The night outside is a 2D layer that scrolls past the windows.
// Everything moves only from useCurrentFrame().

export const DOOR_X = 2.5;
export const WALL_Z = -1.3;
const CAR_LEN = 14;
const CEIL = 3.4;
const WIN_PITCH = 1.6;
const WIN_W = 1.2;
const WIN_Y0 = 1.08;
const WIN_Y1 = 2.42;

const WOOD = "#5a3622";
const WOOD_DARK = "#3a2114";
const VELVET = "#2f5a3c";
const BRASS = "#c9a24a";

const useNightTexture = () =>
  useMemo(() => {
    const W = 2048;
    const H = 512;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d")!;
    const sky = g.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#0b1238");
    sky.addColorStop(0.7, "#1d2a5e");
    sky.addColorStop(1, "#2a3468");
    g.fillStyle = sky;
    g.fillRect(0, 0, W, H);
    let seed = 7;
    const r = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    // distant hills
    g.fillStyle = "#141c44";
    g.beginPath();
    g.moveTo(0, H);
    for (let x = 0; x <= W; x += 32) g.lineTo(x, H * 0.62 - Math.sin(x / 190) * 30 - Math.sin(x / 67) * 12);
    g.lineTo(W, H);
    g.fill();
    // near pine silhouettes (these streak past)
    g.fillStyle = "#070a1c";
    for (let x = 0; x < W; x += 26 + r() * 50) {
      const h = H * (0.25 + r() * 0.35);
      const w = 24 + r() * 30;
      g.beginPath();
      g.moveTo(x, H);
      g.lineTo(x + w / 2, H - h);
      g.lineTo(x + w, H);
      g.fill();
    }
    // telegraph poles
    g.fillStyle = "#04050f";
    for (let x = 140; x < W; x += 512) g.fillRect(x, H * 0.12, 9, H);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    return tex;
  }, []);

// Box with a standard material
const Box: React.FC<{
  p: [number, number, number];
  s: [number, number, number];
  color: string;
  map?: THREE.Texture;
  rough?: number;
  metal?: number;
  emissive?: string;
  ei?: number;
}> = ({ p, s, color, map, rough = 0.8, metal = 0, emissive, ei = 0 }) => (
  <mesh position={p} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={color} map={map} roughness={rough} metalness={metal} emissive={emissive ?? "#000"} emissiveIntensity={ei} />
  </mesh>
);

const Bench: React.FC<{ x: number; facing: 1 | -1 }> = ({ x, facing }) => (
  <group position={[x, 0, WALL_Z + 0.36]}>
    {/* seat */}
    <Box p={[0, 0.42, 0]} s={[1.3, 0.12, 0.6]} color={VELVET} rough={0.95} />
    <Box p={[0, 0.2, 0.05]} s={[1.24, 0.36, 0.48]} color={WOOD_DARK} />
    {/* back rest at the aisle end, facing along the car */}
    <Box p={[facing * 0.62, 0.78, 0]} s={[0.12, 0.64, 0.6]} color={VELVET} rough={0.95} />
    <Box p={[facing * 0.62, 1.13, 0]} s={[0.16, 0.06, 0.64]} color={WOOD} />
    {/* arm rest */}
    <Box p={[facing * 0.6, 0.62, 0.3]} s={[0.16, 0.06, 0.08]} color={WOOD} />
  </group>
);

export const Lamp: React.FC<{ x: number; swing: number; on: number }> = ({ x, swing, on }) => (
  <group position={[x, CEIL, -0.25]} rotation={[0, 0, swing]}>
    <mesh position={[0, -0.18, 0]}>
      <cylinderGeometry args={[0.008, 0.008, 0.36]} />
      <meshStandardMaterial color={BRASS} metalness={0.8} roughness={0.35} />
    </mesh>
    <mesh position={[0, -0.4, 0]}>
      <sphereGeometry args={[0.09, 20, 16]} />
      <meshStandardMaterial color="#fff2c8" emissive="#ffcf7a" emissiveIntensity={2.4 * on} toneMapped={false} />
    </mesh>
    <mesh position={[0, -0.33, 0]}>
      <coneGeometry args={[0.15, 0.1, 20, 1, true]} />
      <meshStandardMaterial color={BRASS} metalness={0.8} roughness={0.35} side={THREE.DoubleSide} />
    </mesh>
    <pointLight position={[0, -0.48, 0]} intensity={3.2 * on} distance={4.5} decay={1.6} color="#ffc98a" />
  </group>
);

export const TrainInterior: React.FC<{
  speed?: number; // scroll speed of the night outside (texture widths per second)
  doorRattle?: (frame: number) => number; // door shake (m)
  lampSwing?: (frame: number) => number; // lamp angle (rad)
  dim?: number; // lamp brightness multiplier
  lamps?: number[]; // x of the hanging lamps (leave one out to drop it as a prop)
}> = ({ speed = 0.35, doorRattle, lampSwing, dim = 1, lamps = [-3.2, -1.6, 0, 1.6] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const night = useNightTexture();
  night.offset.x = ((frame / fps) * speed) % 1;
  const floorTex = useMemo(() => {
    const t = planks("#6e4a30", [1, 1]).clone();
    t.center.set(0.5, 0.5);
    t.rotation = Math.PI / 2;
    t.repeat.set(2.5, CAR_LEN / 1.2);
    t.needsUpdate = true;
    return t;
  }, []);
  const wallTex = useMemo(() => {
    const t = plaster("#e8dcc0", [1, 1]).clone();
    t.repeat.set(CAR_LEN / 1.6, 1);
    t.needsUpdate = true;
    return t;
  }, []);
  const rattle = doorRattle ? doorRattle(frame) : 0;
  const swing = lampSwing ? lampSwing(frame) : 0;

  const windows: number[] = [];
  for (let x = -CAR_LEN / 2 + WIN_PITCH / 2; x < DOOR_X - 0.6; x += WIN_PITCH) windows.push(x);

  return (
    <group>
      <ambientLight intensity={0.35} color="#ffe2b8" />
      <hemisphereLight args={["#9fb0ff", "#3a2414", 0.35]} />
      {/* moonlight through the windows */}
      <directionalLight position={[1.5, 3, -4]} intensity={0.5} color="#a8b8ff" />

      {/* floor and aisle runner */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -0.15]} receiveShadow>
        <planeGeometry args={[CAR_LEN, 2.4]} />
        <meshStandardMaterial map={floorTex} roughness={0.75} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, -0.2]} receiveShadow>
        <planeGeometry args={[CAR_LEN, 0.7]} />
        <meshStandardMaterial color="#6d1f22" roughness={1} />
      </mesh>
      {[-0.56, 0.16].map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, z]}>
          <planeGeometry args={[CAR_LEN, 0.03]} />
          <meshStandardMaterial color="#c9a24a" roughness={0.6} />
        </mesh>
      ))}
      {/* front floor edge (the cut of the cutaway) */}
      <Box p={[0, -0.08, 1.06]} s={[CAR_LEN, 0.16, 0.08]} color={WOOD_DARK} />
      {/* car body below the floor (the cut face of the cutaway) */}
      <Box p={[0, -0.9, 1.04]} s={[CAR_LEN, 1.6, 0.06]} color="#2a1410" />
      <Box p={[0, -0.2, 1.08]} s={[CAR_LEN, 0.05, 0.03]} color={BRASS} metal={0.8} rough={0.35} />

      {/* far wall: wainscot, pillars between windows, upper wall */}
      <Box p={[0, 0.5, WALL_Z]} s={[CAR_LEN, 1.0, 0.08]} color={WOOD} />
      <Box p={[0, 1.0, WALL_Z + 0.06]} s={[CAR_LEN, 0.05, 0.06]} color={WOOD_DARK} />
      <mesh position={[0, (WIN_Y1 + CEIL) / 2, WALL_Z]}>
        <boxGeometry args={[CAR_LEN, CEIL - WIN_Y1, 0.08]} />
        <meshStandardMaterial map={wallTex} roughness={0.9} />
      </mesh>
      {windows.map((x) => (
        <group key={x}>
          <Box p={[x + WIN_PITCH / 2, (WIN_Y0 + WIN_Y1) / 2, WALL_Z]} s={[WIN_PITCH - WIN_W, WIN_Y1 - WIN_Y0, 0.08]} color={WOOD} />
          {/* window frame and the cross bar */}
          <Box p={[x, WIN_Y1, WALL_Z + 0.05]} s={[WIN_W + 0.08, 0.05, 0.04]} color={WOOD_DARK} />
          <Box p={[x, WIN_Y0, WALL_Z + 0.05]} s={[WIN_W + 0.08, 0.05, 0.04]} color={WOOD_DARK} />
          <Box p={[x, WIN_Y0 + 0.86, WALL_Z + 0.02]} s={[WIN_W, 0.03, 0.03]} color={WOOD_DARK} />
          {/* glass: faint reflection of the lamps */}
          <mesh position={[x, (WIN_Y0 + WIN_Y1) / 2, WALL_Z + 0.01]}>
            <planeGeometry args={[WIN_W, WIN_Y1 - WIN_Y0]} />
            <meshStandardMaterial color="#9fb4ff" transparent opacity={0.1} roughness={0.05} metalness={0.4} depthWrite={false} />
          </mesh>
        </group>
      ))}
      {/* the night outside, scrolling past */}
      <mesh position={[0, 1.75, WALL_Z - 0.6]}>
        <planeGeometry args={[CAR_LEN, 2.9]} />
        <meshBasicMaterial map={night} toneMapped={false} />
      </mesh>

      {/* brass luggage rack */}
      {[WALL_Z + 0.12, WALL_Z + 0.38].map((z) => (
        <mesh key={z} position={[0, 2.78, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, CAR_LEN]} />
          <meshStandardMaterial color={BRASS} metalness={0.85} roughness={0.3} />
        </mesh>
      ))}
      {windows.map((x) => (
        <Box key={x} p={[x + WIN_PITCH / 2, 2.76, WALL_Z + 0.24]} s={[0.03, 0.05, 0.5]} color={BRASS} metal={0.85} rough={0.3} />
      ))}

      {/* ceiling with a center beam */}
      <mesh position={[0, CEIL, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[CAR_LEN, 2.4]} />
        <meshStandardMaterial color="#d9caa6" roughness={1} side={THREE.DoubleSide} />
      </mesh>
      <Box p={[0, CEIL - 0.04, -0.25]} s={[CAR_LEN, 0.08, 0.22]} color={WOOD} />

      {/* benches: pairs facing each other between the windows */}
      {windows.map((x) => (
        <React.Fragment key={x}>
          <Bench x={x - 0.68} facing={-1} />
          <Bench x={x + 0.68} facing={1} />
        </React.Fragment>
      ))}

      {lamps.map((x, i) => (
        <Lamp key={x} x={x} swing={swing * (i % 2 ? 1 : 0.8)} on={dim} />
      ))}

      {/* end wall with the sliding door */}
      <group position={[DOOR_X, 0, 0]}>
        <Box p={[0.04, CEIL / 2, -0.9]} s={[0.08, CEIL, 0.9]} color={WOOD} />
        <Box p={[0.04, CEIL / 2, 0.66]} s={[0.08, CEIL, 0.8]} color={WOOD} />
        <Box p={[0.04, (2.0 + CEIL) / 2, -0.1]} s={[0.08, CEIL - 2.0, 0.8]} color={WOOD} />
        {/* door leaf (rattles on the impact) */}
        <group position={[0, 0, rattle]}>
          <Box p={[0.0, 0.98, -0.1]} s={[0.05, 1.94, 0.72]} color={WOOD_DARK} />
          <mesh position={[-0.03, 1.42, -0.1]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[0.46, 0.62]} />
            <meshStandardMaterial color="#c8d4ff" emissive="#3a4a8a" emissiveIntensity={0.6} roughness={0.1} />
          </mesh>
          <Box p={[-0.04, 0.95, -0.38]} s={[0.03, 0.18, 0.03]} color={BRASS} metal={0.85} rough={0.3} />
        </group>
        {/* sign above the door */}
        <Box p={[-0.05, 2.3, -0.1]} s={[0.02, 0.16, 0.5]} color="#1d1d1d" />
      </group>
    </group>
  );
};
