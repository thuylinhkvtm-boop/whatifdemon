import React, { useMemo } from "react";
import * as THREE from "three";
import { Prop } from "../../demo/assets";
import { glow, planks, plaster, shoji, thatch } from "../../demo/textures";

// Small interior/exterior sets for the episode. Floor at y = 0, the camera
// looks toward −z, characters stand around z ≈ 0.

const WOOD = "#5a3622";
const WOOD_DARK = "#33200f";

const Box: React.FC<{
  p: [number, number, number];
  s: [number, number, number];
  color?: string;
  map?: THREE.Texture;
  rough?: number;
  emissive?: string;
  ei?: number;
  rot?: [number, number, number];
}> = ({ p, s, color = "#fff", map, rough = 0.85, emissive, ei = 0, rot }) => (
  <mesh position={p} rotation={rot} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={color} map={map} roughness={rough} emissive={emissive ?? "#000"} emissiveIntensity={ei} />
  </mesh>
);

const useTex = (make: () => THREE.Texture, repeat: [number, number], rot = 0) =>
  useMemo(() => {
    const t = make().clone();
    t.repeat.set(repeat[0], repeat[1]);
    if (rot) {
      t.center.set(0.5, 0.5);
      t.rotation = rot;
    }
    t.needsUpdate = true;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

// ---------------- Hideout: a dark storehouse that keeps the sun out ----------------

export const Hideout: React.FC = () => {
  const floor = useTex(() => planks("#4a3322"), [3, 4], Math.PI / 2);
  const wall = useTex(() => planks("#3b2a1c"), [4, 1.5]);
  const roof = useTex(() => thatch(), [3, 2]);
  return (
    <group>
      <ambientLight intensity={0.22} color="#8a90c0" />
      {/* one thin slit of moonlight through the boards */}
      <spotLight position={[1.6, 3.4, 1.4]} angle={0.35} penumbra={0.6} intensity={22} distance={9} color="#a8b6ff" castShadow target-position={[0.2, 0, -0.2]} />
      <pointLight position={[-1.6, 1.4, 0.6]} intensity={2.4} distance={4} color="#ff9a4a" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial map={floor} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.8, -1.6]} receiveShadow>
        <planeGeometry args={[10, 3.6]} />
        <meshStandardMaterial map={wall} roughness={0.95} />
      </mesh>
      {/* bamboo blinds over the window: the demon's cover */}
      <group position={[0.4, 1.9, -1.55]}>
        <Box p={[0, 0, 0]} s={[1.5, 1.0, 0.03]} color="#2a1a10" />
        {Array.from({ length: 16 }, (_, i) => (
          <Box key={i} p={[0, -0.47 + i * 0.063, 0.03]} s={[1.46, 0.045, 0.02]} color="#b89a5a" />
        ))}
      </group>
      {/* sloped thatch roof edge, low beams */}
      <mesh position={[0, 3.3, -0.6]} rotation={[0.45, 0, 0]}>
        <planeGeometry args={[10, 2.6]} />
        <meshStandardMaterial map={roof} roughness={1} side={THREE.DoubleSide} />
      </mesh>
      <Box p={[0, 2.9, -0.4]} s={[10, 0.16, 0.16]} color={WOOD_DARK} />
      {[-2.2, 2.4].map((x) => (
        <Box key={x} p={[x, 1.5, -1.3]} s={[0.18, 3, 0.18]} color={WOOD_DARK} />
      ))}
      {/* stores: crates, barrels, a lantern */}
      <Prop id="wooden_crate_01" position={[-1.9, 0, -0.9]} rotationY={0.3} />
      <Prop id="wooden_crate_02" position={[-1.6, 0, -1.1]} rotationY={1.1} scale={1.1} />
      <Prop id="wooden_barrels_01" position={[1.9, 0, -0.9]} rotationY={0.4} only="wooden_barrels_01_barrel01" />
      <Prop id="wooden_lantern_01" position={[-1.5, 0, 0.3]} rotationY={0.2} />
      <Prop id="wooden_bucket_01" position={[1.4, 0, 0.2]} />
    </group>
  );
};

// ---------------- Muzan's room: dark, one oil lamp, sliding screens ----------------

export const MuzanRoom: React.FC = () => {
  const floor = useTex(() => planks("#2a1a14"), [3, 4], Math.PI / 2);
  const screens = useTex(() => shoji(), [4, 1]);
  return (
    <group>
      <ambientLight intensity={0.12} color="#6a5a8a" />
      <pointLight position={[0.9, 1.3, 0.4]} intensity={5} distance={5} color="#ff8a40" castShadow />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial map={floor} roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.8, -1.6]}>
        <planeGeometry args={[10, 3.6]} />
        <meshStandardMaterial map={screens} color="#5a4636" roughness={1} />
      </mesh>
      {/* low lacquer table with the lamp */}
      <Box p={[0.9, 0.38, 0.1]} s={[1.0, 0.06, 0.6]} color="#3a0f12" rough={0.4} />
      {[-0.42, 0.42].map((x) => (
        <Box key={x} p={[0.9 + x, 0.18, 0.1]} s={[0.06, 0.36, 0.5]} color="#250a0c" />
      ))}
      <mesh position={[0.9, 0.62, 0.1]}>
        <cylinderGeometry args={[0.07, 0.09, 0.42, 20]} />
        <meshStandardMaterial color="#f8d9a0" emissive="#ffb050" emissiveIntensity={2.2} toneMapped={false} />
      </mesh>
      {/* deep red hanging scroll */}
      <Box p={[-0.9, 2.0, -1.55]} s={[0.5, 1.3, 0.02]} color="#5a0e16" rough={0.9} />
    </group>
  );
};

// ---------------- Tamayo's clinic: warm, shelves of medicine ----------------

export const TamayoRoom: React.FC = () => {
  const floor = useTex(() => planks("#7a5434"), [3, 4], Math.PI / 2);
  const wall = useTex(() => plaster("#d9c8a8"), [3, 1]);
  const bottles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        x: -2.2 + (i % 8) * 0.22 + ((i * 37) % 7) * 0.01,
        y: 0.95 + Math.floor(i / 8) * 0.5,
        h: 0.12 + ((i * 13) % 5) * 0.02,
        c: ["#6aa2c8", "#b46ac8", "#7ac88a", "#c8a06a"][i % 4],
      })),
    [],
  );
  return (
    <group>
      <ambientLight intensity={0.35} color="#ffe0c0" />
      <pointLight position={[0.2, 2.4, 1.0]} intensity={6} distance={7} color="#ffc890" castShadow />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial map={floor} roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.8, -1.6]}>
        <planeGeometry args={[10, 3.6]} />
        <meshStandardMaterial map={wall} roughness={0.95} />
      </mesh>
      {/* shelves with bottles */}
      {[0.9, 1.4, 1.9].map((y) => (
        <Box key={y} p={[-1.45, y - 0.03, -1.45]} s={[1.9, 0.05, 0.28]} color={WOOD} />
      ))}
      {bottles.map((b, i) => (
        <mesh key={i} position={[b.x, b.y + b.h / 2, -1.42]}>
          <cylinderGeometry args={[0.045, 0.05, b.h, 14]} />
          <meshStandardMaterial color={b.c} roughness={0.15} metalness={0.1} transparent opacity={0.85} />
        </mesh>
      ))}
      {/* low table with a mortar */}
      <Box p={[1.5, 0.35, -0.6]} s={[1.1, 0.06, 0.6]} color={WOOD} />
      <Box p={[1.5, 0.16, -0.6]} s={[0.9, 0.32, 0.4]} color={WOOD_DARK} />
      <mesh position={[1.35, 0.45, -0.6]}>
        <cylinderGeometry args={[0.1, 0.07, 0.14, 18]} />
        <meshStandardMaterial color="#9a8a78" roughness={0.6} />
      </mesh>
      <Prop id="potted_plant_02" position={[2.3, 0, -1.2]} scale={1.2} />
    </group>
  );
};

// ---------------- Veranda at sunrise: the sun / shade boundary ----------------

export const SUN_X = 0.35; // floor is in sunlight for x > SUN_X

export const Veranda: React.FC<{ sun?: number }> = ({ sun = 1 }) => {
  const floor = useTex(() => planks("#8a6040"), [4, 3], Math.PI / 2);
  const wall = useTex(() => shoji(), [3, 1]);
  const g = glow();
  return (
    <group>
      <ambientLight intensity={0.28} color="#8090c8" />
      {/* low morning sun from the right, outside the roof line */}
      <directionalLight position={[6, 3.2, 1.5]} intensity={3.2 * sun} color="#ffd29a" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial map={floor} roughness={0.85} />
      </mesh>
      {/* the sunlit patch (bright, warm) and the sharp shade edge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[SUN_X + 3, 0.003, 0]}>
        <planeGeometry args={[6, 6]} />
        <meshBasicMaterial color="#ffd894" transparent opacity={0.78 * sun} toneMapped={false} depthWrite={false} />
      </mesh>
      {/* the shade side is cool and dark */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[SUN_X - 6, 0.003, 0]}>
        <planeGeometry args={[12, 6]} />
        <meshBasicMaterial color="#141a3a" transparent opacity={0.45} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[SUN_X, 0.004, 0]}>
        <planeGeometry args={[0.03, 6]} />
        <meshBasicMaterial color="#fff2c8" transparent opacity={0.8 * sun} toneMapped={false} />
      </mesh>
      {/* shade side: the house wall and the roof overhang */}
      <mesh position={[-2.6, 1.6, -1.6]}>
        <planeGeometry args={[7, 3.2]} />
        <meshStandardMaterial map={wall} roughness={1} />
      </mesh>
      <Box p={[-2.3, 3.0, -0.3]} s={[5.4, 0.12, 3.0]} color={WOOD_DARK} />
      {[-4.8, SUN_X - 0.05].map((x) => (
        <Box key={x} p={[x, 1.5, -1.45]} s={[0.14, 3.0, 0.14]} color={WOOD} />
      ))}
      {/* outside: garden and sky in the sun */}
      <mesh position={[4, 2.2, -3]}>
        <planeGeometry args={[9, 5]} />
        <meshBasicMaterial color={new THREE.Color("#ffd9a0").lerp(new THREE.Color("#7a90c8"), 1 - sun)} toneMapped={false} />
      </mesh>
      <sprite position={[5.2, 2.6, -2.9]} scale={[3.4 * sun + 0.1, 3.4 * sun + 0.1, 1]}>
        <spriteMaterial map={g} color="#fff0c0" transparent opacity={sun} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </sprite>
      {/* light shafts slanting into the veranda */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[SUN_X + 0.9 + i * 0.7, 1.6, -0.4 + i * 0.3]} rotation={[0, 0, 0.55]}>
          <planeGeometry args={[0.35, 4]} />
          <meshBasicMaterial color="#ffe6b0" transparent opacity={0.09 * sun} depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
      <Prop id="potted_plant_02" position={[2.8, 0, -1.0]} scale={1.3} />
      <Prop id="planter_box_01" position={[3.6, 0, -1.6]} rotationY={0.2} />
    </group>
  );
};
