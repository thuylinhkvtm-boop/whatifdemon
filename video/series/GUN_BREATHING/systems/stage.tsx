import { AbsoluteFill } from "remotion";
import {
  Body,
  Glow,
  ImpactBurst,
  Shockwave,
  ramp,
  rnd,
  wpt,
  type ShotDef,
} from "../../../src/whatif/v2/kit2";
import type { Pose } from "../../../src/rig/pose";
import { actors, type ActorId, type AnimationId } from "./actors";
import { cameras, themes, type Beats, type ThemeId } from "./presets";

type Point = [number, number, number];

function Beam({
  a,
  b,
  color,
  width,
}: {
  a: Point;
  b: Point;
  color: string;
  width: number;
}) {
  const dx = b[0] - a[0],
    dy = b[1] - a[1];
  return (
    <mesh
      position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]]}
      rotation={[0, 0, Math.atan2(dy, dx)]}
    >
      <boxGeometry args={[Math.hypot(dx, dy), width, width]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

export function Arena({
  energy,
  t,
  challenge,
  hit,
  impactAt,
}: {
  energy: ThemeId;
  t: number;
  challenge: boolean;
  hit: number;
  impactAt: number;
}) {
  const theme = themes[energy];
  return (
    <>
      <color attach="background" args={["#101827"]} />
      <fog attach="fog" args={["#141c2b", 5, 17]} />
      <ambientLight intensity={1.2} />
      <directionalLight position={[1, 4, 4]} intensity={2.1} color="#a4b7f3" />
      <pointLight
        position={[0.7, 0.58, 0.36]}
        intensity={hit * theme.light}
        color={theme.color}
        distance={6}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#202734" roughness={0.72} />
      </mesh>
      {Array.from({ length: 54 }, (_, i) => (
        <mesh
          key={i}
          position={[
            ((i % 9) - 4) * 1.14,
            0.014,
            -Math.floor(i / 9) * 1.48 + 1.15,
          ]}
          receiveShadow
        >
          <boxGeometry args={[1.08, 0.026, 1.38]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? "#293342" : "#313d4e"}
            roughness={0.78}
          />
        </mesh>
      ))}
      {[-5, -3.1, 3.1, 5].flatMap((x, i) =>
        [-2.3, -5.7, -9].map((z, j) => (
          <group key={i * 3 + j} position={[x, 0, z]}>
            <mesh position={[0, 1.45, 0]}>
              <boxGeometry args={[0.26, 2.9, 0.31]} />
              <meshStandardMaterial color="#232837" />
            </mesh>
            <mesh position={[0, 2.89, 0]}>
              <boxGeometry args={[0.7, 0.17, 0.5]} />
              <meshStandardMaterial color="#251b24" />
            </mesh>
            <mesh position={[0, 2.3, 0.21]}>
              <boxGeometry args={[0.22, 0.28, 0.14]} />
              <meshBasicMaterial
                color={challenge ? "#ff5684" : "#ce8a40"}
                toneMapped={false}
              />
            </mesh>
          </group>
        )),
      )}
      <mesh position={[0.9, 4.6, -11]}>
        <circleGeometry args={[0.88, 40]} />
        <meshBasicMaterial color="#a0b0d2" fog={false} />
      </mesh>
      {t >= impactAt && !challenge && (
        <group>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh
              key={i}
              position={[
                1.38 + 0.23 * i + hit * (0.17 * i - 0.3),
                0.1 + hit * (0.12 + 0.095 * i),
                -0.06 + 0.09 * i,
              ]}
              rotation={[hit * (i - 2), i, hit * (2 - i)]}
            >
              <dodecahedronGeometry args={[0.06 + (i % 3) * 0.018]} />
              <meshStandardMaterial color="#7d7e8b" />
            </mesh>
          ))}
        </group>
      )}
      {t < impactAt && !challenge && (
        <group position={[1.78, 0.18, 0.08]} rotation={[0, 0.3, 0]}>
          <mesh>
            <boxGeometry args={[0.38, 0.31, 0.34]} />
            <meshStandardMaterial color="#727986" />
          </mesh>
          <mesh position={[0.02, 0.08, 0.18]}>
            <boxGeometry args={[0.24, 0.034, 0.012]} />
            <meshBasicMaterial color="#9b8e73" />
          </mesh>
        </group>
      )}
      {Array.from({ length: 28 }, (_, i) => (
        <mesh
          key={i}
          position={[
            (rnd(i, 44) - 0.5) * 12,
            0.1 + rnd(i, 53) * 4 + Math.sin(t / 63 + i) * 0.14,
            -rnd(i, 62) * 8,
          ]}
        >
          <sphereGeometry args={[0.009, 4, 4]} />
          <meshBasicMaterial
            color={i % 4 === 0 ? theme.color : "#6d89a9"}
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}
    </>
  );
}

export const propsById = { "nichirin-relic": true };
export function FictionalRelic({
  at,
  reveal,
  color,
}: {
  at: Point;
  reveal: number;
  color: string;
}) {
  const fold = Math.sin(Math.PI * reveal);
  return (
    <group position={at} rotation={[0, 0, 0.69 * (1 - reveal) + 0.08]}>
      <Beam a={[-0.12, 0, 0]} b={[0.07, 0, 0]} color="#9b6739" width={0.07} />
      <Beam
        a={[0.055, -0.08, 0]}
        b={[0.055, 0.08, 0]}
        color="#ffe3a4"
        width={0.046}
      />
      <Beam
        a={[0.07, 0, 0]}
        b={[0.53 - 0.31 * reveal, 0, 0]}
        color="#f6edda"
        width={0.037}
      />
      {reveal > 0 && (
        <group scale={[reveal, reveal, reveal]}>
          <Beam
            a={[0.06, 0.06, 0.013]}
            b={[0.39, 0.09 + fold * 0.12, 0.013]}
            color={color}
            width={0.078}
          />
          <Beam
            a={[0.09, 0.018, 0.016]}
            b={[0.39, -0.02 - fold * 0.12, 0.016]}
            color="#675a83"
            width={0.053}
          />
          <Beam
            a={[0.13, 0.01, 0.015]}
            b={[0.02, -0.16, 0.015]}
            color="#392f45"
            width={0.092}
          />
          <mesh position={[0.26, 0.043, 0.076]} rotation={[0, 0, Math.PI / 4]}>
            <octahedronGeometry args={[0.067]} />
            <meshBasicMaterial color={color} toneMapped={false} />
          </mesh>
        </group>
      )}
      <Glow
        at={[0.25, 0, 0.09]}
        size={0.46 + fold * 0.8}
        color={color}
        opacity={0.19 + fold * 0.55}
      />
    </group>
  );
}

export function Performer({
  id,
  x,
  z = 0,
  pose,
  prop,
}: {
  id: ActorId;
  x: number;
  z?: number;
  pose: Pose;
  prop?: { reveal: number; color: string };
}) {
  const actor = actors[id];
  return (
    <>
      <Body
        x={x}
        z={z}
        spec={actor.spec}
        native={actor.native}
        pose={pose}
        h={actor.height}
      />
      {prop && (
        <FictionalRelic
          at={wpt(x, z, actor.height, 1, pose.handR, 0.13)}
          {...prop}
        />
      )}
    </>
  );
}

export function Energy({
  theme: id,
  at,
  t,
  hit,
  impactAt,
  pattern,
}: {
  theme: ThemeId;
  at: Point;
  t: number;
  hit: number;
  impactAt: number;
  pattern: AnimationId;
}) {
  const theme = themes[id];
  if (hit <= 0.005) return null;
  const count = pattern === "chain-dash" ? 8 : 5;
  const lightning = Array.from({ length: count }, (_, i) => {
    const arc = pattern === "ascension";
    const points: Point[] = Array.from({ length: 7 }, (_, j) => [
      at[0] - 0.19 - j * (pattern === "godspeed" ? 0.43 : 0.27),
      at[1] +
        (arc ? Math.sin(j * 0.52) * 0.8 : -j * 0.075) +
        (rnd(i * 9 + j, 12) - 0.5) * 0.16 +
        i * 0.048,
      at[2] + i * 0.014,
    ]);
    return points
      .slice(1)
      .map((point, j) => (
        <Beam
          key={i * 10 + j}
          a={points[j]}
          b={point}
          color={i === 0 ? theme.core : theme.color}
          width={hit * (i === 0 ? 0.026 : 0.009)}
        />
      ));
  });
  return (
    <>
      {theme.particles === "branches" && lightning}
      {theme.particles === "ripples" &&
        [0, 1, 2].map((i) => (
          <mesh
            key={i}
            position={[at[0] - i * 0.33, 0.048 + i * 0.018, at[2]]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[1.9, 0.63, 1]}
          >
            <torusGeometry
              args={[0.27 + i * 0.15, hit * 0.023 + 0.001, 5, 40]}
            />
            <meshBasicMaterial color={i === 0 ? theme.core : theme.color} />
          </mesh>
        ))}
      {theme.particles === "embers" &&
        Array.from({ length: 14 }, (_, i) => (
          <mesh
            key={i}
            position={[
              at[0] - rnd(i, 68) * 1.5,
              at[1] + rnd(i, 81) * 0.9 + hit * 0.3,
              at[2] - rnd(i, 25) * 0.3,
            ]}
            rotation={[0, 0, 0.5 + i]}
          >
            <octahedronGeometry args={[hit * (0.025 + rnd(i, 11) * 0.052)]} />
            <meshBasicMaterial color={i % 3 ? theme.color : theme.core} />
          </mesh>
        ))}
      <ImpactBurst
        f={t}
        t0={impactAt}
        at={[1.78, 0.25, 0.1]}
        size={0.67}
        color={theme.color}
      />
      <Shockwave
        f={t}
        t0={impactAt}
        at={[1.78, 0.05, 0.1]}
        size={1.35}
        color={theme.color}
      />
    </>
  );
}

export function shotPlan(
  b: Beats,
  push: number,
  actionCamera: keyof typeof cameras,
): ShotDef[] {
  const rankCamera = cameras.rank;
  return [
    { ...cameras.hero, at: 0, name: "Hero reveal" },
    { ...cameras.transform, at: b.transform, name: "Relic transformation" },
    { ...cameras.low, at: b.lock, name: "Windup" },
    { ...cameras[actionCamera], at: b.launch, name: "Signature form" },
    { ...cameras.freeze, at: b.stats, name: "Stat reveal" },
    {
      ...rankCamera,
      at: b.rank,
      name: "Rank reveal",
      camTo: [
        rankCamera.camTo[0],
        rankCamera.camTo[1],
        rankCamera.cam[2] - push,
      ],
    },
    { ...cameras.opponent, at: b.challenge, name: "Opponent reveal" },
  ];
}

export const stageGradient = (
  <AbsoluteFill
    style={{
      background:
        "linear-gradient(90deg,#0b1020b5,transparent 58%),linear-gradient(0deg,#080b16bb,transparent 36%)",
      pointerEvents: "none",
    }}
  />
);
export const transformation = (t: number, b: Beats) =>
  ramp(t, b.transform + 4, b.lock - 2);
