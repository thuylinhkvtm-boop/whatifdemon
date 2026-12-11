import React, { useMemo } from "react";
import * as THREE from "three";
import { noise } from "../../demo/CameraRig";
import { carriageSide, glow, gravel, grass, skyGradient } from "../../demo/textures";
import { useBeat } from "../../time";

// Mugen Train wreck: a forest clearing at night, derailed cars, rails,
// smoke and embers. `dawn` (0..1) brings up the sunrise behind the trees
// (sun direction: −x, far back), warming the light.

export const CAR_B = { x: 3.5, z: -0.4, face: 2.62 }; // the car Tanjiro is thrown into (its side faces −x at x = face)

const Car: React.FC<{ p: [number, number, number]; rot: [number, number, number]; len?: number }> = ({ p, rot, len = 7 }) => {
  const side = useMemo(() => {
    const t = carriageSide().clone();
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.set(len / 7, 1);
    t.needsUpdate = true;
    return t;
  }, [len]);
  return (
    <group position={p} rotation={rot}>
      <mesh castShadow receiveShadow position={[0, 0.95, 0]}>
        <boxGeometry args={[len, 1.6, 1.25]} />
        <meshStandardMaterial attach="material-0" color="#3a3530" />
        <meshStandardMaterial attach="material-1" color="#3a3530" />
        <meshStandardMaterial attach="material-2" color="#2b2724" />
        <meshStandardMaterial attach="material-3" color="#1c1a18" />
        <meshStandardMaterial attach="material-4" map={side} roughness={0.8} />
        <meshStandardMaterial attach="material-5" map={side} roughness={0.8} />
      </mesh>
      {/* roof */}
      <mesh castShadow position={[0, 1.85, 0]} scale={[1, 0.25, 1]}>
        <cylinderGeometry args={[0.66, 0.66, len, 16, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#26221f" roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      {/* bogies */}
      {[-len / 2 + 1, len / 2 - 1].map((x) => (
        <mesh key={x} position={[x, 0.12, 0]} castShadow>
          <boxGeometry args={[1.1, 0.3, 1.0]} />
          <meshStandardMaterial color="#141210" />
        </mesh>
      ))}
    </group>
  );
};

const Pines: React.FC = () => {
  const spots = useMemo(() => {
    const out: { x: number; z: number; s: number }[] = [];
    for (let i = 0; out.length < 120 && i < 3000; i++) {
      const x = noise(i, 11) * 45;
      const z = -6 - Math.abs(noise(i, 12)) * 40;
      const side = Math.abs(x) > 7 && z > -8;
      if (z > -7 && !side) continue;
      out.push({ x, z, s: 0.8 + Math.abs(noise(i, 13)) * 0.9 });
    }
    // a few at the sides of the clearing
    out.push({ x: -7.5, z: 1.5, s: 1.1 }, { x: 8.2, z: 0.5, s: 1.2 }, { x: -9, z: -3, s: 1.3 }, { x: 9.5, z: -4, s: 1 });
    return out;
  }, []);
  return (
    <group>
      {spots.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]} scale={p.s}>
          <mesh position={[0, 0.6, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.14, 1.2, 6]} />
            <meshStandardMaterial color="#2a1c14" roughness={1} />
          </mesh>
          {[0, 1, 2].map((k) => (
            <mesh key={k} position={[0, 1.6 + k * 0.9, 0]} castShadow>
              <coneGeometry args={[1.3 - k * 0.32, 1.6, 7]} />
              <meshStandardMaterial color={k % 2 ? "#1b3326" : "#17301f"} roughness={1} flatShading />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

// a tree that can be struck: `hit` beat when the trunk snaps, top falls toward `fallDir`
export const StrikeTree: React.FC<{ x: number; z: number; hit?: number; fallDir?: 1 | -1 }> = ({ x, z, hit, fallDir = -1 }) => {
  const f = useBeat();
  const t = hit === undefined ? 0 : Math.min(1, Math.max(0, (f - hit) / 22));
  const fall = t * t * (Math.PI / 2.1) * fallDir;
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.2, 1.0, 8]} />
        <meshStandardMaterial color="#3a2618" roughness={1} />
      </mesh>
      {/* everything above the snap point pivots at the break */}
      <group position={[0, 1.0, 0]} rotation={[0, 0, fall]}>
        <mesh position={[0, 0.8, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.16, 1.6, 8]} />
          <meshStandardMaterial color="#3a2618" roughness={1} />
        </mesh>
        {[0, 1, 2].map((k) => (
          <mesh key={k} position={[0, 1.4 + k * 0.85, 0]} castShadow>
            <coneGeometry args={[1.1 - k * 0.28, 1.5, 8]} />
            <meshStandardMaterial color={k % 2 ? "#21402c" : "#1b3826"} roughness={1} flatShading />
          </mesh>
        ))}
      </group>
      {hit !== undefined && f >= hit && (
        <mesh position={[0, 1.0, 0.17]}>
          <circleGeometry args={[0.15, 7]} />
          <meshBasicMaterial color="#e8c890" />
        </mesh>
      )}
    </group>
  );
};

const Smoke: React.FC<{ at: [number, number, number]; color?: string }> = ({ at, color = "#5a5560" }) => {
  const f = useBeat();
  return (
    <group position={at}>
      {Array.from({ length: 10 }, (_, i) => {
        const life = (((f * 0.006 + i * 0.1) % 1) + 1) % 1;
        const s = 0.8 + life * 2.6;
        return (
          <sprite key={i} position={[Math.sin(i * 2.3) * 0.4 + life * 1.2, life * 5, Math.cos(i) * 0.3]} scale={[s, s, 1]}>
            <spriteMaterial map={glow()} color={color} transparent opacity={(1 - life) * 0.35} depthWrite={false} />
          </sprite>
        );
      })}
    </group>
  );
};

const Embers: React.FC = () => {
  const f = useBeat();
  return (
    <group>
      {Array.from({ length: 40 }, (_, i) => {
        const life = (((f * 0.01 + i * 0.137) % 1) + 1) % 1;
        const x = noise(i, 3) * 6 + Math.sin(life * 6 + i) * 0.3;
        const z = -2 - Math.abs(noise(i, 4)) * 3;
        return (
          <sprite key={i} position={[x, life * 3, z]} scale={[0.05, 0.05, 1]}>
            <spriteMaterial map={glow()} color="#ff8a3a" transparent opacity={(1 - life) * 0.9} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
          </sprite>
        );
      })}
    </group>
  );
};

export const TrainWreck: React.FC<{ dawn?: number; carHole?: number; tree?: React.ReactNode }> = ({ dawn = 0, carHole = 0, tree }) => {
  const sky = useMemo(
    () =>
      skyGradient([
        [0, "#05071a"],
        [0.5, "#121a44"],
        [0.8, "#243066"],
        [1, "#3a3f78"],
      ]),
    [],
  );
  const ground = useMemo(() => {
    const t = grass("#3c4a30", [40, 40]);
    return t;
  }, []);
  const warm = new THREE.Color("#9aa8ff").lerp(new THREE.Color("#ffc890"), dawn);
  return (
    <>
      <primitive attach="background" object={sky} />
      <fog attach="fog" args={[new THREE.Color("#1a2048").lerp(new THREE.Color("#7a5a70"), dawn), 12, 60]} />
      <hemisphereLight args={[warm, "#1a1a22", 0.9 + dawn * 0.6]} />
      <directionalLight
        position={[-14, 16, -20]}
        intensity={1.5 + dawn * 1.5}
        color={warm}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
      />
      <directionalLight position={[4, 6, 14]} intensity={0.6} color="#8a96d8" />
      {/* burning wreck light */}
      <pointLight position={[-1.5, 1.2, -3.2]} intensity={5} distance={7} color="#ff7a30" />

      {/* dawn glow over the far treeline */}
      <mesh position={[-30, 4, -80]}>
        <planeGeometry args={[160, 40]} />
        <meshBasicMaterial map={glow()} color="#ff9a50" transparent opacity={dawn * 0.95} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} toneMapped={false} />
      </mesh>
      <mesh position={[-24, 1 + dawn * 3, -79]}>
        <circleGeometry args={[3.2, 40]} />
        <meshBasicMaterial color="#fff0c0" transparent opacity={Math.max(0, dawn - 0.4) / 0.6} fog={false} toneMapped={false} />
      </mesh>
      {/* moon */}
      <mesh position={[22, 30, -90]}>
        <circleGeometry args={[4, 40]} />
        <meshBasicMaterial color="#e8ecff" transparent opacity={1 - dawn * 0.7} fog={false} toneMapped={false} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[160, 160]} />
        <meshStandardMaterial map={ground} roughness={1} />
      </mesh>
      {/* track bed and rails, running along x behind the arena */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -2.4]} receiveShadow>
        <planeGeometry args={[80, 1.8]} />
        <meshStandardMaterial map={gravel([40, 1])} roughness={1} />
      </mesh>
      {[-2.75, -2.05].map((z) => (
        <mesh key={z} position={[0, 0.06, z]} castShadow>
          <boxGeometry args={[80, 0.08, 0.06]} />
          <meshStandardMaterial color="#5a5a62" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      {Array.from({ length: 40 }, (_, i) => (
        <mesh key={i} position={[-20 + i, 0.03, -2.4]} receiveShadow>
          <boxGeometry args={[0.18, 0.05, 1.2]} />
          <meshStandardMaterial color="#2a2018" />
        </mesh>
      ))}

      {/* derailed cars */}
      <Car p={[-4.5, 0.2, -4.4]} rot={[0.05, 0.25, 0.42]} len={7} />
      <Car p={[-11, 0, -3.2]} rot={[0, -0.1, 0]} len={7} />
      <Car p={[CAR_B.x + 0.62, 0, CAR_B.z]} rot={[0, Math.PI / 2, 0.06]} len={6} />
      <Car p={[6, 0.4, -5.5]} rot={[0.3, -0.5, 1.2]} len={6} />
      {/* the hole Tanjiro leaves in car B (faces −x) */}
      {carHole > 0 && (
        <group position={[CAR_B.face - 0.005, 1.0, CAR_B.z]} rotation={[0, -Math.PI / 2, 0]} scale={carHole}>
          <mesh>
            <circleGeometry args={[0.55, 9]} />
            <meshBasicMaterial color="#0c0a09" />
          </mesh>
          {Array.from({ length: 9 }, (_, i) => (
            <mesh key={i} position={[Math.cos(i * 0.7) * 0.55, Math.sin(i * 0.7) * 0.55, 0.01]} rotation={[0, 0, i * 0.7]}>
              <planeGeometry args={[0.22, 0.05]} />
              <meshBasicMaterial color="#6a5a4a" />
            </mesh>
          ))}
        </group>
      )}
      {tree}
      <Pines />
      <Smoke at={[-4.2, 1.5, -4.6]} />
      <Smoke at={[6, 1.5, -5.8]} color="#4a4550" />
      <Embers />
    </>
  );
};
