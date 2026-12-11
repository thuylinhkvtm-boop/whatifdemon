import { useThree } from "@react-three/fiber";
import { useLayoutEffect } from "react";
import { Easing, interpolate } from "remotion";
import { useBeat } from "../time";
import * as THREE from "three";

export type V3 = [number, number, number];

// Deterministic pseudo-random in [-1, 1] for a frame and a seed
export const noise = (frame: number, seed: number) => {
  const x = Math.sin(frame * 12.9898 + seed * 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};

const lerp3 = (a: V3, b: V3, t: number): V3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

// Camera that moves from one pose to another over `frames`, driven only by
// useCurrentFrame(). `shake` returns the shake strength for a frame.
export const CameraRig: React.FC<{
  from: V3;
  to: V3;
  lookFrom: V3;
  lookTo?: V3;
  frames: number;
  fov?: number;
  roll?: number | ((frame: number) => number);
  shake?: (frame: number) => number;
  position?: (frame: number) => V3 | null;
  look?: (frame: number) => V3 | null;
}> = ({ from, to, lookFrom, lookTo, frames, fov = 50, roll = 0, shake, position, look }) => {
  const frame = useBeat();
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const t = interpolate(frame, [0, frames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  useLayoutEffect(() => {
    const p = position?.(frame) ?? lerp3(from, to, t);
    const l = look?.(frame) ?? lerp3(lookFrom, lookTo ?? lookFrom, t);
    const s = shake ? shake(frame) : 0;
    camera.fov = fov;
    camera.position.set(p[0] + noise(frame, 1) * s, p[1] + noise(frame, 2) * s, p[2]);
    camera.lookAt(l[0], l[1], l[2]);
    const r = typeof roll === "function" ? roll(frame) : roll;
    camera.rotateZ(r + noise(frame, 3) * s * 0.05);
    camera.updateProjectionMatrix();
  }, [camera, frame, t, from, to, lookFrom, lookTo, fov, roll, shake, position, look]);
  return null;
};
