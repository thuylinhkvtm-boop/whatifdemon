import React, { useLayoutEffect, useMemo, useRef } from "react";
import { useBeat } from "../../time";
import * as THREE from "three";
import { Prop } from "../assets";
import { noise } from "../CameraRig";
import { glow, planks, shoji, skyGradient, snow, thatch } from "../textures";

// Snowy mountain at night: the Kamado family's charcoal-burner hut in a
// clearing, snow-capped pines all around, distant peaks, a big moon and
// falling snow. The hut sits at the origin facing +z; the open ground in
// front of it (z 0..10) is where characters stand. A second clearing in the
// forest at FOREST = (14, 6) is free for other shots.

export const FOREST: [number, number] = [14, 6];

const PINE = "#1d3a3c";

// Pines as two instanced meshes (needles and snow caps), placed with a
// seeded scatter that keeps the hut clearing, the forest clearing and the
// camera lanes empty.
const Pines: React.FC = () => {
  const needles = useRef<THREE.InstancedMesh>(null);
  const caps = useRef<THREE.InstancedMesh>(null);
  const trunks = useRef<THREE.InstancedMesh>(null);
  const spots = useMemo(() => {
    const out: { x: number; z: number; s: number }[] = [];
    for (let i = 0; out.length < 230 && i < 4000; i++) {
      const x = noise(i, 51) * 60;
      const z = -55 + Math.abs(noise(i, 52)) * 75;
      const clearHut = Math.hypot(x, z - 3) < 8.5 || (Math.abs(x) < 4.5 && z > -2);
      const clearForest = Math.hypot(x - FOREST[0], z - FOREST[1]) < 4.2 || (Math.abs(x - FOREST[0]) < 3 && z > FOREST[1]);
      if (clearHut || clearForest) continue;
      out.push({ x, z, s: 0.8 + Math.abs(noise(i, 53)) * 1.1 });
    }
    return out;
  }, []);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    spots.forEach((p, i) => {
      m.compose(new THREE.Vector3(p.x, 2.6 * p.s, p.z), new THREE.Quaternion(), new THREE.Vector3(p.s, p.s, p.s));
      needles.current!.setMatrixAt(i, m);
      m.compose(new THREE.Vector3(p.x, 3.9 * p.s, p.z), new THREE.Quaternion(), new THREE.Vector3(p.s, p.s, p.s));
      caps.current!.setMatrixAt(i, m);
      m.compose(new THREE.Vector3(p.x, 0.5 * p.s, p.z), new THREE.Quaternion(), new THREE.Vector3(p.s, p.s, p.s));
      trunks.current!.setMatrixAt(i, m);
    });
    needles.current!.instanceMatrix.needsUpdate = true;
    caps.current!.instanceMatrix.needsUpdate = true;
    trunks.current!.instanceMatrix.needsUpdate = true;
  }, [spots]);
  return (
    <>
      <instancedMesh ref={trunks} args={[undefined, undefined, spots.length]} castShadow>
        <cylinderGeometry args={[0.14, 0.2, 1, 6]} />
        <meshStandardMaterial color="#3a2a22" roughness={1} />
      </instancedMesh>
      <instancedMesh ref={needles} args={[undefined, undefined, spots.length]} castShadow receiveShadow>
        <coneGeometry args={[1.5, 4.4, 7]} />
        <meshStandardMaterial color={PINE} roughness={1} flatShading />
      </instancedMesh>
      <instancedMesh ref={caps} args={[undefined, undefined, spots.length]} castShadow>
        <coneGeometry args={[0.85, 1.9, 7]} />
        <meshStandardMaterial color="#e9f0ff" roughness={0.9} flatShading />
      </instancedMesh>
    </>
  );
};

// The Kamado hut: plank walls, a steep thatched roof under a layer of snow,
// a glowing paper door and window.
const Hut: React.FC<{ glowing: number }> = ({ glowing }) => {
  const w = 6;
  const d = 4.4;
  const h = 2.5;
  const pitch = 0.75;
  const half = d / 2 + 0.5;
  const slab = half / Math.cos(pitch);
  const rise = Math.tan(pitch) * half;
  return (
    <group position={[0, 0, -2.2]}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial map={planks("#6b4a32", [3, 1])} roughness={0.95} />
      </mesh>
      {/* gable ends */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[(s * w) / 2, h, 0]} rotation={[0, (s * Math.PI) / 2, 0]}>
          <shapeGeometry
            args={[new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, rise - 0.2)])]}
          />
          <meshStandardMaterial map={planks("#5c3f2a", [2, 1])} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {/* thatch slopes, then snow on top */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[0, h + rise / 2, (s * half) / 2]} rotation={[s * pitch, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[w + 0.9, 0.35, slab]} />
            <meshStandardMaterial map={thatch([3, 2])} roughness={1} />
          </mesh>
          <mesh position={[0, h + rise / 2 + 0.2 * Math.cos(pitch), (s * half) / 2 - s * 0.2 * Math.sin(pitch)]} rotation={[s * pitch, 0, 0]} castShadow>
            <boxGeometry args={[w + 1, 0.14, slab * 0.92]} />
            <meshStandardMaterial map={snow([2, 1])} roughness={0.9} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, h + rise + 0.12, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.22, 0.22, w + 1, 8]} />
        <meshStandardMaterial map={snow()} roughness={0.9} />
      </mesh>
      {/* sliding paper door and window, lit from inside */}
      <mesh position={[-1.2, 1.0, d / 2 + 0.01]}>
        <planeGeometry args={[1.3, 2.0]} />
        <meshStandardMaterial map={shoji()} emissive="#ffb35a" emissiveIntensity={0.9 * glowing} emissiveMap={shoji()} />
      </mesh>
      <mesh position={[1.6, 1.45, d / 2 + 0.01]}>
        <planeGeometry args={[1.2, 0.8]} />
        <meshStandardMaterial map={shoji()} emissive="#ffb35a" emissiveIntensity={1.1 * glowing} emissiveMap={shoji()} />
      </mesh>
      {/* stone step and eave beam */}
      <mesh position={[-1.2, 0.08, d / 2 + 0.45]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.16, 0.7]} />
        <meshStandardMaterial color="#7d7f88" roughness={1} />
      </mesh>
      <pointLight position={[-1.2, 1.2, d / 2 + 1.2]} intensity={5 * glowing} distance={7} color="#ffa64a" />
    </group>
  );
};

// Falling snow around `center`, driven by the frame.
const Snowfall: React.FC<{ center: [number, number, number]; count?: number }> = ({ center, count = 1400 }) => {
  const frame = useBeat();
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    return g;
  }, [count]);
  useLayoutEffect(() => {
    const a = geo.attributes.position.array as Float32Array;
    const box = 14;
    const height = 9;
    for (let i = 0; i < count; i++) {
      const fall = 0.025 + Math.abs(noise(i, 61)) * 0.025;
      const y = (((Math.abs(noise(i, 62)) * height - frame * fall) % height) + height) % height;
      a[i * 3] = center[0] + noise(i, 63) * box + Math.sin(frame * 0.05 + i) * 0.15;
      a[i * 3 + 1] = y;
      a[i * 3 + 2] = center[2] + noise(i, 64) * box;
    }
    geo.attributes.position.needsUpdate = true;
  }, [frame, geo, center, count]);
  return (
    <points geometry={geo}>
      <pointsMaterial map={glow()} color="#ffffff" size={0.09} transparent depthWrite={false} opacity={0.9} sizeAttenuation />
    </points>
  );
};

export const SnowMountain: React.FC<{ snowAt?: [number, number, number]; hutGlow?: number }> = ({
  snowAt = [0, 0, 4],
  hutGlow = 1,
}) => {
  const sky = useMemo(
    () =>
      skyGradient([
        [0, "#070b24"],
        [0.45, "#18245a"],
        [0.75, "#34488a"],
        [1, "#7186c4"],
      ]),
    [],
  );
  return (
    <>
      <primitive attach="background" object={sky} />
      <fog attach="fog" args={["#24346c", 14, 70]} />
      <hemisphereLight args={["#a9bcff", "#2b2a44", 1.25]} />
      {/* moonlight from behind-left, cool fill from the camera side */}
      <directionalLight
        position={[-16, 22, -30]}
        intensity={1.6}
        color="#c9d5ff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      <directionalLight position={[6, 9, 24]} intensity={0.9} color="#9fb0ee" />

      {/* moon and glow */}
      <mesh position={[-34, 42, -120]}>
        <circleGeometry args={[7, 48]} />
        <meshBasicMaterial color="#f6f4ff" toneMapped={false} fog={false} />
      </mesh>
      <mesh position={[-34, 42, -121]}>
        <planeGeometry args={[70, 70]} />
        <meshBasicMaterial map={glow()} color="#8fa6ff" transparent blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
      </mesh>

      {/* distant snowy peaks */}
      {[
        { x: -60, s: 34, h: 40, z: -110 },
        { x: -18, s: 40, h: 52, z: -130 },
        { x: 30, s: 36, h: 44, z: -120 },
        { x: 70, s: 30, h: 36, z: -100 },
      ].map((m) => (
        <group key={m.x} position={[m.x, m.h / 2 - 2, m.z]}>
          <mesh>
            <coneGeometry args={[m.s, m.h, 7]} />
            <meshStandardMaterial color="#2c3b6e" roughness={1} flatShading />
          </mesh>
          <mesh position={[0, m.h * 0.3, 0]}>
            <coneGeometry args={[m.s * 0.42, m.h * 0.42, 7]} />
            <meshStandardMaterial color="#dfe7ff" roughness={1} flatShading />
          </mesh>
        </group>
      ))}

      {/* snow ground with soft drifts */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[240, 240]} />
        <meshStandardMaterial map={snow([50, 50])} roughness={0.92} />
      </mesh>
      {Array.from({ length: 26 }).map((_, i) => (
        <mesh
          key={i}
          position={[noise(i, 71) * 30, -0.15, -30 + Math.abs(noise(i, 72)) * 40]}
          scale={[1.5 + Math.abs(noise(i, 73)) * 2.5, 0.45, 1.2 + Math.abs(noise(i, 74)) * 2]}
          receiveShadow
        >
          <sphereGeometry args={[1, 16, 10]} />
          <meshStandardMaterial map={snow([2, 2])} roughness={0.92} />
        </mesh>
      ))}

      <Pines />
      <Hut glowing={hutGlow} />

      {/* the charcoal family's yard: downloaded CC0 props */}
      <Prop id="wooden_crate_01" position={[-3.6, 0, 0.6]} rotationY={0.3} />
      <Prop id="wicker_basket_01" position={[-3.6, 0.48, 0.6]} rotationY={0.9} />
      <Prop id="wooden_lantern_01" position={[-2.3, 0, 0.9]} />
      <Prop id="wooden_bucket_01" position={[2.9, 0, 0.5]} rotationY={0.4} />
      <Prop id="wooden_stool_02" position={[3.6, 0, 1.1]} rotationY={-0.3} />
      <Prop id="wooden_barrels_01" only="wooden_barrels_01_barrel01" position={[3.9, 0, -0.2]} rotationY={1} />
      <pointLight position={[-2.3, 0.6, 1.1]} intensity={2.5} distance={4} color="#ffb060" />

      <Snowfall center={snowAt} />
    </>
  );
};
