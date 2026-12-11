import type { Rank } from "./ranking";

export type ThemeId = "thunder" | "water" | "flame";
export const themes = {
  thunder: {
    color: "#ffbd48",
    core: "#fff4c2",
    particles: "branches",
    light: 3.4,
    activation: "snap",
  },
  water: {
    color: "#53c8ff",
    core: "#d6fcff",
    particles: "ripples",
    light: 2.6,
    activation: "whoosh",
  },
  flame: {
    color: "#ff5739",
    core: "#ffe089",
    particles: "embers",
    light: 3.0,
    activation: "flame",
  },
} as const;

type RankEffect = {
  color: string;
  ink: string;
  letterSpacing: number;
  entry: number;
  particles: number;
  push: number;
  sound: string;
  exit: number;
  label: string;
  skew: number;
  seal: boolean;
};
export const rankEffects: Record<Rank, RankEffect> = {
  D: {
    color: "#bdc4cd",
    ink: "#373e4a",
    letterSpacing: 0,
    entry: 1.02,
    particles: 4,
    push: 0.1,
    sound: "ding",
    exit: 8,
    label: "INCOMPATIBLE",
    skew: 0,
    seal: false,
  },
  C: {
    color: "#85c9fc",
    ink: "#24457b",
    letterSpacing: 0,
    entry: 1.12,
    particles: 8,
    push: 0.17,
    sound: "clang",
    exit: 9,
    label: "STANDARD",
    skew: 0,
    seal: false,
  },
  B: {
    color: "#7cf5b3",
    ink: "#155848",
    letterSpacing: -3,
    entry: 1.2,
    particles: 13,
    push: 0.24,
    sound: "score",
    exit: 10,
    label: "ADVANCED",
    skew: -5,
    seal: false,
  },
  A: {
    color: "#ffc76a",
    ink: "#614016",
    letterSpacing: -5,
    entry: 1.28,
    particles: 18,
    push: 0.3,
    sound: "slam",
    exit: 12,
    label: "ELITE",
    skew: -7,
    seal: false,
  },
  S: {
    color: "#fff1b4",
    ink: "#9a551a",
    letterSpacing: -9,
    entry: 1.38,
    particles: 27,
    push: 0.41,
    sound: "boom",
    exit: 14,
    label: "LEGENDARY",
    skew: -9,
    seal: false,
  },
  SS: {
    color: "#f8e5ff",
    ink: "#7842bf",
    letterSpacing: -18,
    entry: 1.45,
    particles: 38,
    push: 0.48,
    sound: "rumble",
    exit: 18,
    label: "GOD TIER",
    skew: -10,
    seal: true,
  },
};

export function hookBeats(
  durationSeconds: number,
  timing: "early" | "standard",
) {
  if (
    !Number.isFinite(durationSeconds) ||
    durationSeconds < 10 ||
    durationSeconds > 15
  ) {
    throw new Error("Hook duration must be between 10 and 15 seconds");
  }
  const end = durationSeconds * 30;
  const rank = Math.round(end * (timing === "early" ? 0.54 : 0.77));
  return {
    end,
    transform: Math.round(rank * 0.24),
    lock: Math.round(rank * 0.51),
    launch: Math.round(rank * 0.64),
    impact: Math.round(rank * 0.73),
    stats: Math.round(rank * 0.79),
    rank,
    challenge: Math.round(end * (timing === "early" ? 0.8 : 0.88)),
  };
}
export type Beats = ReturnType<typeof hookBeats>;

type V3 = [number, number, number];
type CameraPreset = { cam: V3; camTo: V3; look: V3; lookTo?: V3; fov: number };
export const cameras = {
  hero: {
    cam: [-0.52, 1.52, 3.35],
    camTo: [0.37, 1.43, 2.95],
    look: [-0.17, 1.08, 0],
    fov: 39,
  },
  low: {
    cam: [-0.9, 0.68, 3.55],
    camTo: [-0.37, 0.9, 3.12],
    look: [-0.14, 1.03, 0],
    fov: 42,
  },
  wide: {
    cam: [0.15, 2.17, 5.8],
    camTo: [0.48, 1.98, 5.25],
    look: [0.24, 1.03, 0],
    fov: 48,
  },
  transform: {
    cam: [0.75, 1.21, 2.12],
    camTo: [0.64, 1.17, 1.77],
    look: [0.07, 0.84, 0.12],
    lookTo: [0.24, 0.91, 0.12],
    fov: 43,
  },
  detail: {
    cam: [0.32, 1.5, 1.38],
    camTo: [0.27, 1.47, 1.16],
    look: [0.0, 1.44, 0],
    fov: 33,
  },
  "side-tracking": {
    cam: [-0.08, 1.54, 4.34],
    camTo: [0.8, 1.43, 4.27],
    look: [0.16, 0.91, 0],
    lookTo: [1.08, 0.95, 0],
    fov: 43,
  },
  "front-tracking": {
    cam: [1.0, 1.35, 4.1],
    camTo: [1.26, 1.21, 3.0],
    look: [0.48, 0.92, 0],
    lookTo: [0.9, 1.03, 0],
    fov: 43,
  },
  orbit: {
    cam: [-1.07, 1.37, 3.8],
    camTo: [1.09, 1.4, 3.7],
    look: [0, 1.04, 0],
    fov: 42,
  },
  shoulder: {
    cam: [-1.41, 1.59, 3.9],
    camTo: [-1.11, 1.49, 3.66],
    look: [0.44, 1.1, 0],
    fov: 42,
  },
  opponent: {
    cam: [0.43, 1.61, 5.01],
    camTo: [0.67, 1.52, 4.27],
    look: [0.66, 1.08, -0.4],
    fov: 43,
  },
  freeze: {
    cam: [0.61, 1.25, 4.25],
    camTo: [0.48, 1.24, 4.11],
    look: [0.3, 0.91, 0],
    fov: 42,
  },
  impact: {
    cam: [0.65, 1.19, 4.25],
    camTo: [0.91, 1.31, 4.62],
    look: [0.89, 0.83, 0],
    fov: 43,
  },
  "ultimate-wide": {
    cam: [0.15, 1.9, 6.11],
    camTo: [0.8, 1.72, 5.4],
    look: [0.58, 1.2, 0],
    fov: 50,
  },
  rank: {
    cam: [0.9, 1.36, 4.62],
    camTo: [0.85, 1.31, 4.16],
    look: [0.4, 1.0, 0],
    fov: 42,
  },
} satisfies Record<string, CameraPreset>;
export type CameraId = keyof typeof cameras;
