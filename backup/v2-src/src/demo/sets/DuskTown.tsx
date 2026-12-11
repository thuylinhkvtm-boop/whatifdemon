import React, { useMemo } from "react";
import { useBeat } from "../../time";
import * as THREE from "three";
import { HdrEnvironment, Prop, PropId } from "../assets";
import { cloud, cobbles, glow, grass, planks, plaster, roofTiles, shoji, skyGradient } from "../textures";

// Golden-hour town street in the busy, painted look of the reference sets:
// plaster-and-timber houses with tiled roofs, paper lanterns, bunting,
// cherry trees with drifting petals, a station at the end, a low sun.

const WALLS = ["#ecd6b2", "#e2c39a", "#f2e3c8", "#d9b48e", "#e8cfa8"];
const ROOFS = ["#46576e", "#6b3a2e", "#3b4a5a", "#7a4a30"];
const NOREN = ["#2c4f86", "#9a2f2f", "#2f6b4f", "#6a3a7a"];

const Gable: React.FC<{ w: number; rise: number; d: number; color: string }> = ({ w, rise, d, color }) => {
  const geom = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0);
    s.lineTo(w / 2, 0);
    s.lineTo(0, rise);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
    g.translate(0, 0, -d / 2);
    return g;
  }, [w, rise, d]);
  return (
    <mesh geometry={geom} castShadow>
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
  );
};

const PaperLantern: React.FC<{ position: [number, number, number]; color?: string }> = ({ position, color = "#e8452c" }) => (
  <group position={position}>
    <mesh position={[0, 0.28, 0]}>
      <cylinderGeometry args={[0.012, 0.012, 0.3, 4]} />
      <meshStandardMaterial color="#222" />
    </mesh>
    <mesh scale={[1, 1.25, 1]}>
      <sphereGeometry args={[0.2, 16, 12]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.4} />
    </mesh>
    <mesh position={[0, 0.24, 0]}>
      <cylinderGeometry args={[0.1, 0.1, 0.05, 12]} />
      <meshStandardMaterial color="#1a1a1a" />
    </mesh>
  </group>
);

const House: React.FC<{ x: number; z: number; i: number; side: 1 | -1 }> = ({ x, z, i, side }) => {
  const h = 2.8 + (i % 3) * 0.8;
  const w = 3.2;
  const d = 3.6;
  const wall = WALLS[i % WALLS.length];
  const roof = ROOFS[i % ROOFS.length];
  const a = 0.55;
  const hs = w / 2 + 0.45;
  const slab = hs / Math.cos(a);
  const face = -side * (w / 2); // x of the wall facing the street
  const out = -side; // outward normal (x) of that wall
  const wallTex = plaster(wall, [1, 1]);
  const tileTex = roofTiles(roof, [2, 3]);
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial map={wallTex} roughness={0.95} />
      </mesh>
      {/* gable end + tiled roof slabs */}
      <group position={[0, h, 0]}>
        <Gable w={w} rise={Math.tan(a) * (w / 2)} d={d} color={wall} />
      </group>
      {[1, -1].map((s) => (
        <mesh
          key={s}
          position={[(s * hs) / 2, h + (Math.tan(a) * hs) / 2 + 0.05, 0]}
          rotation={[0, 0, -s * a]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[slab, 0.14, d + 0.8]} />
          <meshStandardMaterial map={tileTex} roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[0, h + Math.tan(a) * hs + 0.1, 0]} castShadow>
        <boxGeometry args={[0.24, 0.2, d + 0.9]} />
        <meshStandardMaterial color="#2a2a30" />
      </mesh>
      {/* street-facing details */}
      <group position={[face + out * 0.01, 0, 0]} rotation={[0, out > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
        {/* upstairs paper windows */}
        {[-0.8, 0.8].map((dz) => (
          <mesh key={dz} position={[dz, h * 0.74, 0]}>
            <planeGeometry args={[0.85, 0.7]} />
            <meshStandardMaterial map={shoji()} emissive="#ffb050" emissiveMap={shoji()} emissiveIntensity={1.6} />
          </mesh>
        ))}
        {/* wooden shop front */}
        <mesh position={[0, 0.85, 0.01]}>
          <planeGeometry args={[2.4, 1.7]} />
          <meshStandardMaterial map={planks("#6b4630", [2, 1])} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.95, 0.02]}>
          <planeGeometry args={[1.1, 1.3]} />
          <meshStandardMaterial map={shoji()} emissive="#ffb050" emissiveMap={shoji()} emissiveIntensity={1.2} />
        </mesh>
        {/* noren curtain with a white crest */}
        <mesh position={[0, 1.62, 0.05]}>
          <planeGeometry args={[1.3, 0.42]} />
          <meshStandardMaterial color={NOREN[i % NOREN.length]} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 1.62, 0.06]}>
          <circleGeometry args={[0.12, 20]} />
          <meshStandardMaterial color="#f4efe2" />
        </mesh>
        {/* small eave over the shop */}
        <mesh position={[0, 1.95, 0.35]} rotation={[0.45, 0, 0]} castShadow>
          <boxGeometry args={[2.8, 0.08, 0.8]} />
          <meshStandardMaterial map={tileTex} />
        </mesh>
      </group>
      <PaperLantern position={[face + out * 0.55, 1.7, (i % 2 ? 1 : -1) * 1.25]} color={i % 3 ? "#e8452c" : "#ffb030"} />
    </group>
  );
};

const StreetLamp: React.FC<{ x: number; z: number }> = ({ x, z }) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, 0.15, 0]} castShadow>
      <boxGeometry args={[0.35, 0.3, 0.35]} />
      <meshStandardMaterial color="#8d8a84" roughness={1} />
    </mesh>
    <mesh position={[0, 1.2, 0]} castShadow>
      <cylinderGeometry args={[0.05, 0.07, 2.2, 8]} />
      <meshStandardMaterial color="#2b2420" />
    </mesh>
    <mesh position={[0, 2.45, 0]}>
      <boxGeometry args={[0.36, 0.4, 0.36]} />
      <meshStandardMaterial color="#fff0c0" emissive="#ffb04a" emissiveIntensity={3} />
    </mesh>
    <mesh position={[0, 2.72, 0]} rotation={[0, Math.PI / 4, 0]}>
      <coneGeometry args={[0.36, 0.22, 4]} />
      <meshStandardMaterial color="#2b2420" />
    </mesh>
  </group>
);

const CherryTree: React.FC<{ x: number; z: number; s: number }> = ({ x, z, s }) => {
  const blobs = useMemo(
    () =>
      Array.from({ length: 9 }).map((_, i) => ({
        p: [Math.sin(i * 2.3) * 0.8, 2.3 + Math.cos(i * 1.7) * 0.45, Math.cos(i * 2.9) * 0.7] as [number, number, number],
        r: 0.55 + ((i * 37) % 10) / 25,
        c: i % 3 === 0 ? "#f7b6c8" : i % 3 === 1 ? "#ec8fab" : "#ffd0dc",
      })),
    [],
  );
  return (
    <group position={[x, 0, z]} scale={s}>
      <mesh position={[0, 1, 0]} rotation={[0, 0, 0.08]} castShadow>
        <cylinderGeometry args={[0.1, 0.18, 2.1, 8]} />
        <meshStandardMaterial map={planks("#5a3d2b")} />
      </mesh>
      {blobs.map((b, i) => (
        <mesh key={i} position={b.p} castShadow>
          <icosahedronGeometry args={[b.r, 1]} />
          <meshStandardMaterial color={b.c} roughness={0.9} flatShading />
        </mesh>
      ))}
    </group>
  );
};

const Bunting: React.FC<{ z: number; y: number; colors: string[] }> = ({ z, y, colors }) => {
  const tri = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.12, 0);
    s.lineTo(0.12, 0);
    s.lineTo(0, -0.28);
    s.closePath();
    return new THREE.ShapeGeometry(s);
  }, []);
  const n = 13;
  return (
    <group position={[0, 0, z]}>
      {Array.from({ length: n }).map((_, i) => {
        const t = i / (n - 1);
        const x = -3.1 + t * 6.2;
        const sag = 0.55 * (1 - (2 * t - 1) ** 2);
        return (
          <mesh key={i} geometry={tri} position={[x, y - sag, 0]}>
            <meshStandardMaterial color={colors[i % colors.length]} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
      <mesh position={[0, y - 0.3, 0]}>
        <boxGeometry args={[6.2, 0.015, 0.015]} />
        <meshStandardMaterial color="#222" />
      </mesh>
    </group>
  );
};

const Petals: React.FC = () => {
  const frame = useBeat();
  const seeds = useMemo(() => Array.from({ length: 70 }).map((_, i) => i), []);
  return (
    <group>
      {seeds.map((i) => {
        const fall = 7;
        const y = fall - ((frame * 0.025 + i * 0.37) % fall);
        const x = Math.sin(i * 12.7) * 4 + Math.sin(frame * 0.05 + i) * 0.3;
        const z = 3 - ((i * 1.93) % 24);
        return (
          <mesh key={i} position={[x, y, z]} rotation={[frame * 0.07 + i, frame * 0.05, i]}>
            <planeGeometry args={[0.07, 0.05]} />
            <meshBasicMaterial color="#ffc4d6" side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
};

const Station: React.FC = () => (
  <group position={[0, 0, -40]}>
    <mesh position={[0, 3.2, 0]} castShadow receiveShadow>
      <boxGeometry args={[15, 6.4, 5]} />
      <meshStandardMaterial map={plaster("#c27a55", [4, 2])} roughness={0.9} />
    </mesh>
    <mesh position={[0, 6.6, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[2.7, 2.7, 15.6, 24, 1, false, 0, Math.PI]} />
      <meshStandardMaterial map={roofTiles("#3f566e", [6, 3])} roughness={0.6} />
    </mesh>
    <mesh position={[0, 5.3, 2.55]}>
      <circleGeometry args={[1, 32]} />
      <meshStandardMaterial color="#fff6dc" emissive="#ffe6a8" emissiveIntensity={1.2} />
    </mesh>
    <mesh position={[0.25, 5.45, 2.58]} rotation={[0, 0, -0.9]}>
      <planeGeometry args={[0.08, 0.7]} />
      <meshBasicMaterial color="#1a1a1a" />
    </mesh>
    {[-5, -2.5, 2.5, 5].map((x) => (
      <mesh key={x} position={[x, 2.4, 2.52]}>
        <planeGeometry args={[1.6, 2.8]} />
        <meshStandardMaterial map={shoji()} emissive="#ffae52" emissiveMap={shoji()} emissiveIntensity={2} />
      </mesh>
    ))}
    <mesh position={[0, 1.4, 2.53]}>
      <planeGeometry args={[2.2, 2.8]} />
      <meshStandardMaterial color="#2a1a14" />
    </mesh>
  </group>
);

const Clouds: React.FC = () => {
  const frame = useBeat();
  const list: { x: number; y: number; z: number; s: number; c: string; seed: number }[] = [
    { x: -30, y: 26, z: -110, s: 34, c: "#ffd2b0", seed: 1 },
    { x: 26, y: 32, z: -120, s: 40, c: "#f7b1a6", seed: 2 },
    { x: -6, y: 40, z: -130, s: 46, c: "#c58fb4", seed: 3 },
    { x: 40, y: 18, z: -100, s: 28, c: "#ffe0b8", seed: 4 },
  ];
  return (
    <group>
      {list.map((c) => (
        <mesh key={c.seed} position={[c.x + frame * 0.02, c.y, c.z]}>
          <planeGeometry args={[c.s, c.s / 2]} />
          <meshBasicMaterial map={cloud(c.seed)} color={c.c} transparent depthWrite={false} fog={false} />
        </mesh>
      ))}
    </group>
  );
};

// Downloaded CC0 props (Poly Haven) dressing the shop fronts on both sides
// of the street: [model, x, z, rotationY, node to keep]
const STREET_PROPS: [PropId, number, number, number, string?][] = [
  ["wooden_barrels_01", -2.35, -2.6, 0.3, "wooden_barrels_01_barrel01"],
  ["wooden_barrels_01", -2.4, -3.5, 1.2, "wooden_barrels_01_barrel02"],
  ["wooden_bucket_01", -2.0, -4.2, 0],
  ["wooden_crate_01", -2.45, -6.6, 1.57],
  ["wicker_basket_01", -2.45, -6.6, 0.4],
  ["planter_box_01", -2.5, -9.6, 1.57],
  ["wooden_barrels_01", -2.35, -13.2, 2.1, "wooden_barrels_01_barrel01"],
  ["wooden_crate_02", 2.4, -2.2, 0.15],
  ["potted_plant_02", 2.35, -4.6, 0],
  ["wooden_stool_02", 2.2, -7.2, 0.6],
  ["wooden_lantern_01", 2.2, -7.2, 0],
  ["wooden_crate_01", 2.45, -10.4, 1.4],
  ["wooden_bucket_01", 2.1, -11.2, 0],
  ["potted_plant_02", 2.4, -15.5, 1],
];
// Items that sit on top of another one
const STACKED: Partial<Record<string, number>> = { "wicker_basket_01:-6.6": 0.48, "wooden_lantern_01:-7.2": 0.25 };

const StreetProps: React.FC = () => (
  <>
    {STREET_PROPS.map(([id, x, z, r, only], i) => (
      <Prop key={i} id={id} position={[x, STACKED[`${id}:${z}`] ?? 0, z]} rotationY={r} only={only} />
    ))}
  </>
);

export const DuskTown: React.FC = () => {
  const sky = useMemo(
    () =>
      skyGradient([
        [0, "#27306e"],
        [0.35, "#7c4c8e"],
        [0.6, "#f0866a"],
        [0.8, "#ffc07c"],
        [1, "#ffe0a8"],
      ]),
    [],
  );
  const houses = useMemo(() => {
    const out: { x: number; z: number; i: number; side: 1 | -1 }[] = [];
    for (let k = 0; k < 7; k++) {
      out.push({ x: -4.7, z: 2 - k * 4.5, i: k, side: -1 });
      out.push({ x: 4.7, z: -0.5 - k * 4.5, i: k + 3, side: 1 });
    }
    return out;
  }, []);
  return (
    <>
      <primitive attach="background" object={sky} />
      <fog attach="fog" args={["#f2a27a", 16, 75]} />

      <hemisphereLight args={["#ffd7a8", "#4a3550", 1.15]} />
      <HdrEnvironment file="qwantani_dusk_2_1k.hdr" intensity={0.55} />
      <directionalLight
        position={[9, 8, -30]}
        intensity={3}
        color="#ffb36b"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
        shadow-camera-far={90}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-3, 6, 12]} intensity={0.8} color="#c8c2ff" />
      <pointLight position={[-2.8, 2.6, -2]} intensity={6} distance={7} color="#ffa04a" />
      <pointLight position={[2.8, 2.6, -6]} intensity={6} distance={7} color="#ffa04a" />
      <pointLight position={[-2.8, 2.6, -12]} intensity={6} distance={7} color="#ffa04a" />

      {/* low sun with a soft glow, distant hills in layers */}
      <mesh position={[9, 9, -95]}>
        <circleGeometry args={[5, 48]} />
        <meshBasicMaterial color="#fff3c8" toneMapped={false} fog={false} />
      </mesh>
      <mesh position={[9, 9, -96]}>
        <planeGeometry args={[46, 46]} />
        <meshBasicMaterial map={glow()} color="#ffb070" transparent blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
      </mesh>
      <Clouds />
      {[
        { x: -40, s: 30, h: 16, c: "#8a5a7a", z: -85 },
        { x: -10, s: 34, h: 12, c: "#9a6680", z: -90 },
        { x: 30, s: 30, h: 18, c: "#7a4f74", z: -88 },
        { x: 55, s: 26, h: 12, c: "#a07090", z: -80 },
      ].map((m) => (
        <mesh key={m.x} position={[m.x, m.h / 2 - 1, m.z]}>
          <coneGeometry args={[m.s, m.h, 7]} />
          <meshStandardMaterial color={m.c} roughness={1} flatShading />
        </mesh>
      ))}

      {/* ground, cobbled road, curbs */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[140, 180]} />
        <meshStandardMaterial map={grass("#7d8a52", [30, 40])} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -16]} receiveShadow>
        <planeGeometry args={[5.6, 62]} />
        <meshStandardMaterial map={cobbles([6, 66])} roughness={0.95} />
      </mesh>
      {[-2.95, 2.95].map((x) => (
        <mesh key={x} position={[x, 0.06, -16]} receiveShadow castShadow>
          <boxGeometry args={[0.35, 0.12, 62]} />
          <meshStandardMaterial color="#9a8a78" roughness={1} />
        </mesh>
      ))}

      {houses.map((h) => (
        <House key={`${h.x}:${h.z}`} {...h} />
      ))}
      {[-3, -9, -15, -21].map((z) => (
        <React.Fragment key={z}>
          <StreetLamp x={-2.75} z={z} />
          <StreetLamp x={2.75} z={z - 3} />
        </React.Fragment>
      ))}
      <Bunting z={-5} y={4.3} colors={["#e8452c", "#ffd23a", "#2e9a6a", "#3a6fd8", "#ffffff"]} />
      <Bunting z={-14} y={4.6} colors={["#ffd23a", "#e8452c", "#ffffff", "#ec8fab"]} />
      <Bunting z={-24} y={4.8} colors={["#3a6fd8", "#ffd23a", "#e8452c"]} />
      <CherryTree x={-7.6} z={-4} s={1.4} />
      <CherryTree x={7.9} z={-11} s={1.6} />
      <CherryTree x={-7.9} z={-19} s={1.5} />
      <CherryTree x={7.6} z={-27} s={1.3} />
      <StreetProps />
      <Petals />
      <Station />
    </>
  );
};
