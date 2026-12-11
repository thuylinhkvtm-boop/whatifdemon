import { ThreeCanvas } from "@remotion/three";
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Actor } from "../demo/Actor";
import { CameraRig } from "../demo/CameraRig";
import { envelope, FIST_UP, mix, ramp } from "../demo/pose";
import { Post } from "../demo/Post";
import { FOREST, SnowMountain } from "../demo/sets/SnowMountain";
import { ArmPose, HeartSprite, heartHeight, REST, SceneTint } from "../demo/Sprite";

// Shots for "WHAT IF: Nếu Tanjiro hóa quỷ thay vì Nezuko?" (lines 1–2).
// All timing is in frames local to each shot, taken from the voice timing.

const NIGHT_TINT = "#dfe4ff"; // cool moonlight on the cut-outs
const SNOW_SHADOW = "#1a2048";
const CLAWS: ArmPose = { a: 118, b: 48 };
const REACH: ArmPose = { a: 84, b: -8 };

const Canvas: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} shadows camera={{ fov: 50, near: 0.1, far: 300 }}>
      {children}
      <Post bloom={1.1} vignette={0.6} saturation={0.14} />
    </ThreeCanvas>
  );
};

// A: "Nếu Muzan biến Tanjiro thành quỷ" — Muzan reaches out behind Tanjiro;
// on "quỷ" a red flash, a jolt, and Tanjiro is a demon.
export const ShotTurn: React.FC<{ frames: number; turnAt: number }> = ({ frames, turnAt }) => {
  const frame = useCurrentFrame();
  const turned = frame >= turnAt;
  const reach = envelope(frame, 6, frames + 30, 10);
  const red = interpolate(frame, [turnAt - 1, turnAt + 2, frames], [0, 22, 9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const jolt = turned && frame < turnAt + 10 ? Math.sin(((frame - turnAt) / 10) * Math.PI) : 0;
  const claws = ramp(frame, turnAt + 1, 6);
  return (
    <Canvas>
      <CameraRig
        from={[0.35, 0.9, 9.6]}
        to={[0.2, 1.0, 8.3]}
        lookFrom={[0.1, 0.95, 2]}
        lookTo={[0.05, 0.95, 2]}
        frames={frames}
        shake={(f) => (f >= turnAt && f < turnAt + 8 ? 0.06 : 0.004)}
      />
      <SnowMountain snowAt={[0, 0, 5]} />
      <pointLight position={[-0.5, 1.4, 4.4]} intensity={red} distance={6} color="#ff2a3a" />
      <SceneTint.Provider value={NIGHT_TINT}>
        <Actor
          name="muzan"
          expr={turned ? "grin" : "smirk"}
          looks={["smirk", "grin"]}
          arms={{ left: mix(REST, REACH, reach), right: REST }}
          x={0.8}
          z={1.7}
          phase={2}
          shadow={SNOW_SHADOW}
        />
        <Actor name="tanjiro" expr="scared" x={-0.5} z={3.2} phase={0} visible={!turned} shadow={SNOW_SHADOW} />
        <Actor
          name="tanjiro_demon"
          expr="angry"
          arms={{ left: mix(REST, CLAWS, claws), right: mix(REST, CLAWS, claws) }}
          hop={jolt * 0.5}
          x={-0.5}
          z={3.2}
          phase={0}
          visible={turned}
          shadow={SNOW_SHADOW}
        />
      </SceneTint.Provider>
    </Canvas>
  );
};

// B1: "thay vì Nezuko" — Nezuko by the door, still human; a heart pops over her.
export const ShotNezuko: React.FC<{ frames: number; heartAt: number }> = ({ frames, heartAt }) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [heartAt - 1, heartAt + 3, heartAt + 9], [0, 1.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <Canvas>
      <CameraRig from={[-0.85, 1.25, 5.9]} to={[-1.1, 1.4, 5.0]} lookFrom={[-1.3, 1.3, 2.6]} frames={frames} />
      <SnowMountain snowAt={[-1, 0, 4]} />
      <SceneTint.Provider value={NIGHT_TINT}>
        <Actor name="nezuko" expr="sad" x={-1.3} z={2.6} phase={1.5} shadow={SNOW_SHADOW} />
      </SceneTint.Provider>
      {pop > 0 && <HeartSprite position={[-1.3, heartHeight("tanjiro") - 0.05, 2.61]} size={0.34} scale={pop} />}
    </Canvas>
  );
};

// B2: "toàn bộ cốt truyện Demon Slayer có thể bị đảo ngược" — demon Tanjiro
// and human Nezuko; on "đảo ngược" the whole world flips upside down.
export const ShotFlip: React.FC<{ frames: number; flipAt: number }> = ({ frames, flipAt }) => {
  const frame = useCurrentFrame();
  const roll = (f: number) =>
    interpolate(f, [flipAt - 3, flipAt + 13], [0, Math.PI], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
  const growl = Math.sin(frame * 0.5) * 6;
  return (
    <Canvas>
      <CameraRig
        from={[0, 1.1, 8.4]}
        to={[0, 1.2, 7.7]}
        lookFrom={[0, 0.9, 2]}
        frames={frames}
        roll={roll}
        shake={(f) => (f >= flipAt + 13 && f < flipAt + 19 ? 0.05 : 0)}
      />
      <SnowMountain snowAt={[0, 0, 5]} />
      <pointLight position={[-1, 1.4, 4]} intensity={8} distance={5} color="#ff2a3a" />
      <SceneTint.Provider value={NIGHT_TINT}>
        <Actor
          name="tanjiro_demon"
          expr="angry"
          arms={{ left: { a: CLAWS.a + growl, b: CLAWS.b }, right: { a: CLAWS.a - growl, b: CLAWS.b } }}
          x={-0.7}
          z={2.8}
          phase={0}
          shadow={SNOW_SHADOW}
        />
        <Actor name="nezuko" expr="scared" x={0.7} z={2.8} phase={1.5} shadow={SNOW_SHADOW} />
      </SceneTint.Provider>
    </Canvas>
  );
};

// C: "Đầu tiên, Nezuko sẽ được Giyu đưa đi huấn luyện trở thành kiếm sĩ diệt quỷ"
// — forest clearing; Giyu points the way, Nezuko becomes a slayer.
export const ShotTraining: React.FC<{ frames: number; pointAt: number; slayerAt: number }> = ({
  frames,
  pointAt,
  slayerAt,
}) => {
  const frame = useCurrentFrame();
  const [fx, fz] = FOREST;
  const point = envelope(frame, pointAt - 4, frames + 30, 8);
  const slayer = frame >= slayerAt;
  const fist = ramp(frame, slayerAt + 6, 7);
  const jump = frame >= slayerAt && frame < slayerAt + 12 ? Math.sin(((frame - slayerAt) / 12) * Math.PI) : 0;
  return (
    <Canvas>
      <CameraRig
        from={[fx + 0.25, 1.05, fz + 5.6]}
        to={[fx + 0.05, 1.2, fz + 5.4]}
        lookFrom={[fx, 1.0, fz]}
        frames={frames}
      />
      <SnowMountain snowAt={[fx, 0, fz + 3]} />
      <SceneTint.Provider value={NIGHT_TINT}>
        <Actor
          name="giyu"
          expr="neutral"
          arms={{ left: mix(REST, { a: 96, b: -6 }, point), right: REST }}
          x={fx - 0.7}
          z={fz + 0.1}
          phase={0.7}
          shadow={SNOW_SHADOW}
        />
        <Actor name="nezuko" expr="neutral" looks={["neutral"]} x={fx + 0.7} z={fz + 0.3} phase={1.5} visible={!slayer} shadow={SNOW_SHADOW} />
        <Actor
          name="nezuko_slayer"
          expr="determined"
          arms={{ left: REST, right: mix(REST, FIST_UP, fist) }}
          hop={jump * 0.6}
          x={fx + 0.7}
          z={fz + 0.3}
          phase={1.5}
          visible={slayer}
          shadow={SNOW_SHADOW}
        />
      </SceneTint.Provider>
    </Canvas>
  );
};
