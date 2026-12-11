import { ThreeCanvas } from "@remotion/three";
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraRig, V3 } from "../CameraRig";
import { Actor } from "../Actor";
import { DuskTown } from "../sets/DuskTown";
import { Post } from "../Post";
import {
  ArmsPose,
  CharName,
  CrossSprite,
  EmptyHeartSprite,
  HeartSprite,
  heartHeight,
  REST,
  SceneTint,
} from "../Sprite";
import { envelope, FIST_UP, FLAIL, SHRUG, mix, POINT_UP, ramp, rest, waving } from "../pose";
import { Expression } from "../../characters/Characters";

const H = 2.4; // character height in world units
const DUSK_TINT = "#f3dcc4"; // warm golden-hour light on the cut-outs

// Shot 1 (L1): the four slayers in a row, a heart over every head but Rengoku's.
// Wide, eye level, slow push-in that settles on "extra life".
// Acting: Tanjiro waves hello, Rengoku pumps a fist, then on "extra life"
// Tanjiro and Zenitsu point up at their hearts, Zenitsu lights up and
// Inosuke hops.
export const Shot1: React.FC<{ frames: number; popAt: number }> = ({ frames, popAt }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const pop = interpolate(frame, [popAt - 2, popAt + 2, popAt + 9], [1, 1.55, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const point = envelope(frame, popAt - 8, frames + 20, 7);
  const tanWave = envelope(frame, 6, 44, 7);
  const renFist = envelope(frame, 18, 58, 6);
  const inoHop = frame >= popAt && frame < popAt + 12 ? Math.sin(((frame - popAt) / 12) * Math.PI) : 0;

  const cast: {
    name: CharName;
    x: number;
    expr?: Expression;
    looks?: Expression[];
    arms: ArmsPose;
    hop?: number;
  }[] = [
    {
      name: "zenitsu",
      x: -1.55,
      expr: frame >= popAt ? "bigsmile" : "neutral",
      looks: ["neutral", "bigsmile"],
      arms: { left: REST, right: mix(REST, POINT_UP, point) },
    },
    {
      name: "tanjiro",
      x: -0.52,
      expr: "smile",
      arms: { left: mix(REST, POINT_UP, point), right: mix(REST, waving(frame), tanWave) },
    },
    {
      name: "rengoku",
      x: 0.52,
      expr: "bigsmile",
      arms: { left: REST, right: mix(REST, FIST_UP, renFist) },
    },
    { name: "inosuke", x: 1.55, arms: rest(), hop: inoHop },
  ];
  return (
    <ThreeCanvas width={width} height={height} shadows camera={{ fov: 50, near: 0.1, far: 200 }}>
      <CameraRig from={[0, 1.35, 8.4]} to={[0, 1.25, 7.7]} lookFrom={[0, 1.05, 0]} lookTo={[0, 1.1, 0]} frames={frames} fov={50} />
      <DuskTown />
      <SceneTint.Provider value={DUSK_TINT}>
        {cast.map((c, i) => (
          <React.Fragment key={c.name}>
            <Actor name={c.name} expr={c.expr} looks={c.looks} arms={c.arms} hop={c.hop} x={c.x} z={0} phase={i * 1.3} />
            {c.name !== "rengoku" && (
              <HeartSprite
                position={[c.x, heartHeight(c.name, H) + Math.sin(frame * 0.15 + i) * 0.03 + (c.hop ?? 0) * 0.35, 0.01]}
                size={0.32}
                scale={pop}
              />
            )}
          </React.Fragment>
        ))}
      </SceneTint.Provider>
      <Post />
    </ThreeCanvas>
  );
};

// Shot 2 (L2): low-angle push-in on Rengoku. An empty heart fades in over his
// head, then a red X slams onto it on "used his".
// Acting: Rengoku cheers with both fists up; the X lands and he drops into a
// sheepish shrug. Behind him Tanjiro's face falls and Zenitsu flails.
export const Shot2: React.FC<{ frames: number; crossAt: number }> = ({ frames, crossAt }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const ghost = interpolate(frame, [crossAt - 12, crossAt - 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slam = interpolate(frame, [crossAt, crossAt + 3, crossAt + 8], [2.2, 0.85, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hy = heartHeight("rengoku", H);
  const shake = (f: number) => (f >= crossAt && f < crossAt + 6 ? 0.04 : 0);
  const pos: V3 = [0, 0, 0];
  const after = frame >= crossAt;
  const cheer = envelope(frame, 0, crossAt + 6, 6);
  const sheepish = ramp(frame, crossAt + 4, 8);
  const alarm = envelope(frame, crossAt + 2, frames + 20, 5);
  return (
    <ThreeCanvas width={width} height={height} shadows camera={{ fov: 50, near: 0.1, far: 200 }}>
      <CameraRig
        from={[0.35, 0.85, 3.9]}
        to={[0.12, 0.95, 3.3]}
        lookFrom={[0, 1.3, 0]}
        lookTo={[0, 1.35, 0]}
        frames={frames}
        fov={50}
        shake={shake}
      />
      <DuskTown />
      <SceneTint.Provider value={DUSK_TINT}>
        <Actor
          name="tanjiro"
          expr={after ? "sad" : "neutral"}
          looks={["neutral", "sad"]}
          x={-1.6}
          z={-3.5}
          phase={1}
        />
        <Actor
          name="zenitsu"
          expr="scared"
          arms={{ left: mix(REST, FLAIL(frame), alarm), right: mix(REST, FLAIL(frame + 9), alarm) }}
          x={1.7}
          z={-4.5}
          phase={2}
        />
        <Actor
          name="rengoku"
          expr={after ? "smile" : "bigsmile"}
          looks={["bigsmile", "smile"]}
          arms={{
            left: mix(mix(REST, FIST_UP, cheer), SHRUG, sheepish),
            right: mix(mix(REST, FIST_UP, cheer), SHRUG, sheepish),
          }}
          x={pos[0]}
          z={pos[2]}
          phase={0}
        />
      </SceneTint.Provider>
      {ghost > 0 && <EmptyHeartSprite position={[0, hy, 0.02]} size={0.34} opacity={ghost} />}
      {frame >= crossAt && <CrossSprite position={[0, hy, 0.04]} size={0.42} scale={slam} />}
      <Post />
    </ThreeCanvas>
  );
};
