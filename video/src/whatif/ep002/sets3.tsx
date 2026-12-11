import React, { useMemo } from "react";
import * as THREE from "three";
import { glow, skyGradient } from "../../demo/textures";
import { useBeat } from "../../time";
import { rnd } from "../v2/kit2";
import { TrainWreck } from "../v2/sets2";

// EP002 sets: the red-black mind space where Muzan speaks, and the edge of
// the clearing at sunrise (TrainWreck at dawn + a big tree whose shade is
// the only safe ground).

// ---------------- mind space ----------------
export const MindSpace: React.FC<{ pulse?: number }> = ({ pulse = 0 }) => {
  const f = useBeat();
  const sky = useMemo(
    () =>
      skyGradient([
        [0, "#020001"],
        [0.45, "#1a0206"],
        [0.75, "#4a0610"],
        [1, "#12020a"],
      ]),
    [],
  );
  return (
    <>
      <primitive attach="background" object={sky} />
      <fog attach="fog" args={["#1a0306", 6, 34]} />
      <hemisphereLight args={["#ff4050", "#100004", 0.7 + pulse * 0.6]} />
      <directionalLight position={[3, 8, 6]} intensity={0.9} color="#ff8080" />
      <pointLight position={[0, 3, -6]} intensity={8 + pulse * 20} distance={18} color="#ff1030" />
      {/* glassy black floor with a red sheen */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#0a0204" roughness={0.25} metalness={0.6} />
      </mesh>
      {/* concentric curse rings on the floor */}
      {[2.2, 4.0, 6.2, 9].map((r, i) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01 + i * 0.001, -4]}>
          <ringGeometry args={[r, r + 0.05, 96]} />
          <meshBasicMaterial color="#ff1a30" transparent opacity={0.35 + 0.25 * Math.sin(f * 0.08 - i) + pulse * 0.3} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
      {/* drifting red motes */}
      {Array.from({ length: 60 }, (_, i) => {
        const life = (((f * 0.006 + rnd(i, 1)) % 1) + 1) % 1;
        const s = 0.04 + rnd(i, 2) * 0.06;
        return (
          <sprite key={i} position={[(rnd(i, 3) - 0.5) * 16, life * 7, -8 + rnd(i, 4) * 10]} scale={[s, s, 1]}>
            <spriteMaterial map={glow()} color="#ff3040" transparent opacity={Math.sin(life * Math.PI) * 0.8} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
          </sprite>
        );
      })}
    </>
  );
};

// ---------------- dawn edge ----------------
export const TREE = { x: 4.3, z: 2.2 };
export const SHADE_X = 2.9; // shade covers x > SHADE_X near the front of the clearing

export const BigTree: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={s}>
    <mesh position={[0, 1.6, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.28, 0.42, 3.2, 10]} />
      <meshStandardMaterial color="#2c1d12" roughness={1} />
    </mesh>
    {[0, 1, 2, 3].map((k) => (
      <mesh key={k} position={[(k % 2 ? 0.3 : -0.25) * (k / 3), 3.0 + k * 0.95, 0]} castShadow>
        <coneGeometry args={[2.6 - k * 0.5, 2.0, 9]} />
        <meshStandardMaterial color={k % 2 ? "#1d3a26" : "#173020"} roughness={1} flatShading />
      </mesh>
    ))}
  </group>
);

// TrainWreck at sunrise, a big tree at the right, and its shade on the ground.
export const DawnEdge: React.FC<{ dawn: number; dark?: number }> = ({ dawn, dark = 0 }) => (
  <>
    <TrainWreck dawn={dawn} />
    <BigTree x={TREE.x} z={TREE.z} s={1.15} />
    <BigTree x={6.4} z={1.2} s={1.3} />
    <BigTree x={8.6} z={2.8} s={1.2} />
    <BigTree x={5.6} z={4.6} s={0.9} />
    {/* the shade: a dark cool pool on the ground under the trees */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[SHADE_X + 4.5, 0.015, 3]}>
      <planeGeometry args={[9, 6]} />
      <meshBasicMaterial color="#05070c" transparent opacity={0.55 + dark * 0.3} depthWrite={false} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[SHADE_X - 0.25, 0.016, 3]}>
      <planeGeometry args={[0.5, 6]} />
      <meshBasicMaterial map={glow()} color="#05070c" transparent opacity={0.4} depthWrite={false} />
    </mesh>
    {/* god rays of the sunrise from the left */}
    {[0, 1, 2].map((i) => (
      <mesh key={i} position={[-2 + i * 1.6, 3, -2 - i]} rotation={[0, 0, 0.55]}>
        <planeGeometry args={[0.8 + i * 0.3, 14]} />
        <meshBasicMaterial color="#ffc27a" transparent opacity={dawn * 0.08} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
    ))}
    {/* darkness deeper in the forest: a wall of black fog past the tree line */}
    <mesh position={[11, 3, 2]} rotation={[0, -Math.PI / 2, 0]}>
      <planeGeometry args={[30, 10]} />
      <meshBasicMaterial color="#020304" transparent opacity={0.85} depthWrite={false} />
    </mesh>
  </>
);
