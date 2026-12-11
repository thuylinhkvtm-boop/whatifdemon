import { ThreeCanvas } from "@remotion/three";
import React, { useLayoutEffect, useMemo, useRef } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { CameraRig, noise, V3 } from "../CameraRig";
import { Post } from "../Post";
import { Prop } from "../assets";
import { carriageSide, cloud, glow, grass, gravel, planks } from "../textures";

// Pine silhouettes along both sides of the line
const Pines: React.FC = () => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = 160;
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    for (let i = 0; i < count; i++) {
      const side = i % 2 ? 1 : -1;
      const x = side * (7 + Math.abs(noise(i, 31)) * 30);
      const z = 20 - i * 2.6 + noise(i, 32) * 2;
      const s = 2.5 + Math.abs(noise(i, 33)) * 3;
      m.compose(new THREE.Vector3(x, s * 1.1, z), q, new THREE.Vector3(s, s * 2.2, s));
      ref.current!.setMatrixAt(i, m);
    }
    ref.current!.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <coneGeometry args={[0.6, 1, 7]} />
      <meshStandardMaterial color="#14223a" roughness={1} flatShading />
    </instancedMesh>
  );
};

// Telegraph poles with a sagging wire, right of the track
const Poles: React.FC = () => (
  <group>
    {Array.from({ length: 40 }).map((_, i) => (
      <group key={i} position={[3.4, 0, 10 - i * 12]}>
        <mesh position={[0, 2.4, 0]}>
          <cylinderGeometry args={[0.07, 0.09, 4.8, 6]} />
          <meshStandardMaterial map={planks("#4a3426")} />
        </mesh>
        <mesh position={[0, 4.5, 0]}>
          <boxGeometry args={[1.1, 0.08, 0.08]} />
          <meshStandardMaterial color="#3a2a20" />
        </mesh>
        <mesh position={[0.4, 4.35, -6]} rotation={[Math.PI / 2 - 0.02, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 12, 4]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      </group>
    ))}
  </group>
);

// Shot 3 (L3): moonlit night, the camera races low along the rails behind the
// train (FPV), catches up, and the rear carriages tip and leave the tracks.

const SPEED = 0.85; // world units per frame
const CAR_LEN = 6;
const GAP = 0.7;

const gradient = () => {
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 512;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#050820");
  grad.addColorStop(0.55, "#16205a");
  grad.addColorStop(0.85, "#3a3f86");
  grad.addColorStop(1, "#5a5a9a");
  g.fillStyle = grad;
  g.fillRect(0, 0, 4, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const Sleepers: React.FC = () => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = 520;
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    for (let i = 0; i < count; i++) {
      m.makeTranslation(0, 0.08, 30 - i * 0.9);
      ref.current!.setMatrixAt(i, m);
    }
    ref.current!.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[2.3, 0.12, 0.32]} />
      <meshStandardMaterial map={planks("#5a3e2c")} roughness={1} />
    </instancedMesh>
  );
};

const Stars: React.FC = () => {
  const geom = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < 500; i++) {
      const a = noise(i, 7) * Math.PI;
      const e = 0.15 + Math.abs(noise(i, 9)) * 0.8;
      const r = 300;
      pts.push(Math.sin(a) * Math.cos(e) * r, Math.sin(e) * r, -Math.abs(Math.cos(a)) * Math.cos(e) * r - 50);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  return (
    <points geometry={geom}>
      <pointsMaterial color="#dfe6ff" size={1.4} sizeAttenuation={false} fog={false} />
    </points>
  );
};

const Carriage: React.FC<{ z: number; tilt: number; slide: number; lift: number }> = ({ z, tilt, slide, lift }) => (
  // pivot on the right rail so the car tips over to the right
  <group position={[0.75 + slide, 0.25 + lift, z]} rotation={[0, slide * 0.06, -tilt]}>
    <group position={[-0.75, 0, 0]}>
      <mesh position={[0, 1.45, 0]}>
        <boxGeometry args={[2.2, 2.2, CAR_LEN]} />
        <meshStandardMaterial map={carriageSide()} roughness={0.5} metalness={0.2} />
      </mesh>
      <mesh position={[0, 2.68, 0]}>
        <boxGeometry args={[2.35, 0.26, CAR_LEN + 0.2]} />
        <meshStandardMaterial color="#26262c" roughness={0.5} />
      </mesh>
      {/* gold trim */}
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[2.24, 0.08, CAR_LEN]} />
        <meshStandardMaterial color="#c9a24a" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* lit window strips */}
      {[-1.11, 1.11].map((x) => (
        <mesh key={x} position={[x, 1.75, 0]} rotation={[0, (x > 0 ? 1 : -1) * Math.PI / 2, 0]}>
          <planeGeometry args={[CAR_LEN - 0.8, 0.7]} />
          <meshStandardMaterial color="#ffd690" emissive="#ffae4a" emissiveIntensity={2.4} />
        </mesh>
      ))}
      {/* rear door with a lit window and a red tail lamp */}
      <mesh position={[0, 1.6, CAR_LEN / 2 + 0.01]}>
        <planeGeometry args={[0.8, 0.9]} />
        <meshStandardMaterial color="#ffd690" emissive="#ffae4a" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0.8, 0.9, CAR_LEN / 2 + 0.02]}>
        <circleGeometry args={[0.12, 16]} />
        <meshBasicMaterial color="#ff3030" toneMapped={false} />
      </mesh>
      {/* wheels */}
      {[-2, 2].map((dz) =>
        [-0.75, 0.75].map((x) => (
          <mesh key={`${dz}${x}`} position={[x, 0.32, dz]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.36, 0.36, 0.2, 16]} />
            <meshStandardMaterial color="#1b1b1e" metalness={0.7} roughness={0.4} />
          </mesh>
        )),
      )}
    </group>
  </group>
);

const Locomotive: React.FC<{ z: number }> = ({ z }) => (
  <group position={[0, 0.25, z]}>
    <mesh position={[0, 1.4, -0.8]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.95, 0.95, 4.6, 24]} />
      <meshStandardMaterial color="#1f2126" metalness={0.5} roughness={0.45} />
    </mesh>
    <mesh position={[0, 1.6, 2.2]}>
      <boxGeometry args={[2.2, 2.4, 1.8]} />
      <meshStandardMaterial color="#1f2126" metalness={0.4} roughness={0.5} />
    </mesh>
    <mesh position={[0, 2.9, -2.2]}>
      <cylinderGeometry args={[0.28, 0.2, 0.9, 12]} />
      <meshStandardMaterial color="#141416" />
    </mesh>
    <mesh position={[0, 0.5, 0]}>
      <boxGeometry args={[2.0, 0.4, 6]} />
      <meshStandardMaterial color="#8c1f1f" />
    </mesh>
    {/* headlight */}
    <mesh position={[0, 1.4, -3.12]}>
      <circleGeometry args={[0.34, 24]} />
      <meshBasicMaterial color="#fff5c8" toneMapped={false} />
    </mesh>
    <mesh position={[0, 1.4, -3.2]}>
      <planeGeometry args={[4, 4]} />
      <meshBasicMaterial map={glow()} color="#ffe2a0" transparent blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
    <spotLight position={[0, 1.4, -3.3]} angle={0.5} penumbra={0.5} intensity={60} distance={40} color="#fff0c0" target-position={[0, 0, -30]} />
  </group>
);

const Smoke: React.FC<{ z: number; frame: number }> = ({ z, frame }) => (
  <group>
    {Array.from({ length: 9 }).map((_, i) => {
      const age = (frame * 0.9 + i * 6) % 54;
      return (
        <mesh key={i} position={[noise(i, 4) * 0.4, 3.3 + age * 0.07, z - 2.2 + age * 0.55]}>
          <sphereGeometry args={[0.35 + age * 0.03, 12, 10]} />
          <meshStandardMaterial color="#8d8fa8" transparent opacity={Math.max(0, 0.55 - age / 60)} depthWrite={false} />
        </mesh>
      );
    })}
  </group>
);

const Sparks: React.FC<{ z: number; frame: number; on: number }> = ({ z, frame, on }) => {
  if (on <= 0) return null;
  return (
    <group>
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (frame + i * 3) % 12;
        return (
          <mesh key={i} position={[0.9 + a * 0.12 + noise(i + frame, 5) * 0.2, 0.2 + a * 0.08 - a * a * 0.008, z + noise(i, 6) * 2.5 + a * 0.3]}>
            <sphereGeometry args={[0.05, 6, 6]} />
            <meshBasicMaterial color="#ffb347" toneMapped={false} transparent opacity={on * (1 - a / 12)} />
          </mesh>
        );
      })}
      <pointLight position={[1.2, 0.6, z]} intensity={8 * on} distance={8} color="#ff9a3a" />
    </group>
  );
};

// Mossy boulders from the downloaded rock set, scattered along both sides of
// the line so the ground rushing past the camera has real detail.
const Rocks: React.FC = () => (
  <>
    {Array.from({ length: 26 }).map((_, i) => {
      const side = i % 2 ? 1 : -1;
      const x = side * (3.1 + Math.abs(noise(i, 41)) * 3.5);
      const z = 46 - i * 5.2 + noise(i, 42) * 2;
      return (
        <Prop
          key={i}
          id="rock_moss_set_01"
          only={`rock_moss_set_01_rock0${(i % 6) + 1}`}
          position={[x, -0.05, z]}
          rotationY={noise(i, 43) * 3}
          scale={0.7 + Math.abs(noise(i, 44)) * 0.5}
          shadows={false}
        />
      );
    })}
  </>
);

export const Shot3: React.FC<{ frames: number; derailAt: number }> = ({ frames, derailAt }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const sky = useMemo(gradient, []);

  const trainZ = -frame * SPEED; // locomotive front moves toward -z
  const carZ = (i: number) => trainZ + 4 + CAR_LEN / 2 + i * (CAR_LEN + GAP) + 1.5;
  const derail = (i: number) =>
    interpolate(frame, [derailAt + (2 - i) * 5, derailAt + (2 - i) * 5 + 28], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.quad),
    });
  const lastZ = carZ(2);
  const sparksOn = interpolate(frame, [derailAt - 4, derailAt + 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // FPV: low behind-left of the rear car, closing the distance
  const camPos = (f: number): V3 => {
    const close = interpolate(f, [0, frames], [22, 9], { extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
    return [-2.4, 1.3 + Math.sin(f * 0.3) * 0.04, -f * SPEED + 4 + CAR_LEN / 2 + 2 * (CAR_LEN + GAP) + 1.5 + close];
  };
  const shake = (f: number) => 0.025 + (f >= derailAt ? 0.12 : 0);

  return (
    <ThreeCanvas width={width} height={height} camera={{ fov: 62, near: 0.1, far: 400 }}>
      <CameraRig
        from={[0, 0, 0]}
        to={[0, 0, 0]}
        lookFrom={[0.6, 1.4, lastZ - 6]}
        frames={frames}
        fov={62}
        roll={-0.06}
        shake={shake}
        position={camPos}
        look={(f) => [0.6, 1.3, -f * SPEED + 4 + CAR_LEN / 2 + 2 * (CAR_LEN + GAP) + 1.5 - 7]}
      />
      <primitive attach="background" object={sky} />
      <fog attach="fog" args={["#1c2458", 25, 140]} />
      <Stars />
      <mesh position={[-60, 45, -260]}>
        <circleGeometry args={[11, 48]} />
        <meshBasicMaterial color="#f3f1ff" toneMapped={false} fog={false} />
      </mesh>

      <hemisphereLight args={["#8090e0", "#1a1630", 1.6]} />
      <directionalLight position={[-30, 40, -60]} intensity={1.4} color="#b9c6ff" />
      {/* moonlight fill from behind the camera so the carriages read */}
      <directionalLight position={[-20, 25, 60]} intensity={1.8} color="#9fb0ff" />

      {/* moon glow and drifting night clouds */}
      <mesh position={[-60, 45, -262]}>
        <planeGeometry args={[90, 90]} />
        <meshBasicMaterial map={glow()} color="#8fa6ff" transparent blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
      </mesh>
      {[
        { x: -20, y: 60, s: 120, seed: 11 },
        { x: 70, y: 75, s: 140, seed: 12 },
        { x: -95, y: 85, s: 110, seed: 13 },
      ].map((c) => (
        <mesh key={c.seed} position={[c.x - frame * 0.05, c.y, -280]}>
          <planeGeometry args={[c.s, c.s / 2]} />
          <meshBasicMaterial map={cloud(c.seed)} color="#5a66a8" transparent opacity={0.8} depthWrite={false} fog={false} />
        </mesh>
      ))}

      {/* ground and distant hills */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -150]}>
        <planeGeometry args={[400, 500]} />
        <meshStandardMaterial map={grass("#2e3d62", [80, 100])} roughness={1} />
      </mesh>
      <Pines />
      <Poles />
      <Rocks />
      {/* distant village lights */}
      {Array.from({ length: 18 }).map((_, i) => (
        <mesh key={i} position={[30 + noise(i, 21) * 25, 1 + Math.abs(noise(i, 22)) * 3, -120 - Math.abs(noise(i, 23)) * 40]}>
          <sphereGeometry args={[0.35, 8, 6]} />
          <meshBasicMaterial color="#ffc070" toneMapped={false} />
        </mesh>
      ))}
      {[-70, -30, 25, 60, 95].map((x, i) => (
        <mesh key={x} position={[x, 0, -190 - i * 15]}>
          <coneGeometry args={[28 + i * 4, 30 + (i % 2) * 14, 6]} />
          <meshStandardMaterial color="#121a33" roughness={1} />
        </mesh>
      ))}

      {/* track bed, sleepers, rails */}
      <mesh position={[0, 0.03, -200]}>
        <boxGeometry args={[3.6, 0.1, 470]} />
        <meshStandardMaterial map={gravel([2, 260])} roughness={1} />
      </mesh>
      <Sleepers />
      {[-0.75, 0.75].map((x) => (
        <mesh key={x} position={[x, 0.22, -200]}>
          <boxGeometry args={[0.1, 0.16, 470]} />
          <meshStandardMaterial color="#9aa0ad" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}

      <Locomotive z={trainZ + 0.5} />
      <Smoke z={trainZ + 0.5} frame={frame} />
      {[0, 1, 2].map((i) => {
        const p = derail(i);
        return <Carriage key={i} z={carZ(i)} tilt={p * 0.55} slide={p * 2.2} lift={Math.sin(p * Math.PI) * 0.4} />;
      })}
      <Sparks z={lastZ} frame={frame} on={sparksOn} />
      <Post bloom={1.3} vignette={0.6} saturation={0.15} />
    </ThreeCanvas>
  );
};
