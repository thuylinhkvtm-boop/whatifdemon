import { Defs, Haori, Head, Uniform } from "../../../src/characters/Characters";
import { AKAZA } from "../../../src/rig/characters";
import type { RigSpec } from "../../../src/rig/Rig";
import { animate, STAND, type PoseDelta } from "../../../src/rig/pose";
import { ramp } from "../../../src/whatif/v2/kit2";

const zenitsu: RigSpec = {
  id: "zenitsu",
  torso: {
    vb: [74, 322, 252, 296],
    svg: (
      <g>
        <Defs />
        <Uniform />
        <Haori fill="url(#zenG)" />
        <path
          d="M118 335 Q95 340 92 420 L86 610 H172 L162 345 Z M282 335 Q305 340 308 420 L314 610 H228 L238 345 Z"
          fill="url(#tri)"
        />
      </g>
    ),
  },
  head: {
    vb: [20, 20, 362, 330],
    svg: (
      <g>
        <Defs />
        <Head>
          <path
            d="M52 215 C45 88 140 36 200 36 C270 36 358 88 348 215 L332 150 306 172 288 122 254 162 232 112 200 156 168 112 146 162 112 122 94 172 68 150Z"
            fill="url(#zenHair)"
            stroke="#15151a"
            strokeWidth="9"
            strokeLinejoin="round"
          />
        </Head>
      </g>
    ),
  },
  headScale: 0.77,
  arm: { color: "#dc8733", width: 46, outline: 7 },
  hand: { color: "#f2cfad", r: 22, outline: 5 },
  leg: { color: "#222331", width: 52, outline: 6, wraps: "#e9dec3" },
  foot: { color: "#24242e", outline: 6 },
  eye: { iris: "#c78b2d", pupil: "round" },
  brow: { color: "#7b4c25", width: 8 },
};

export const actors = {
  zenitsu: { name: "Zenitsu Agatsuma", spec: zenitsu, height: 2.36, native: 1 },
  akaza: { name: "Akaza", spec: AKAZA, height: 2.53, native: -1 },
} as const;
export type ActorId = keyof typeof actors;

const ready: PoseDelta = {
  hip: [0, 166],
  lean: 9,
  footL: [-73, 13],
  footR: [69, 13],
  handL: [-155, 223],
  handR: [160, 300],
  frontR: 1,
  headTurn: 0.42,
  gaze: [0.7, 0],
  eyeOpen: 0.2,
};
const grip: PoseDelta = {
  ...ready,
  hip: [-18, 146],
  lean: 13,
  handL: [-60, 283],
  handR: [127, 342],
  frontL: 1,
  headTilt: 10,
  eyeOpen: 0.08,
};
const launch: PoseDelta = {
  ...grip,
  hip: [37, 132],
  lean: 37,
  footL: [-116, 29],
  footR: [92, 42],
  handL: [-116, 232],
  handR: [222, 279],
  headTilt: -11,
  eyeOpen: 0.25,
};
const land: PoseDelta = {
  ...ready,
  hip: [16, 132],
  lean: 15,
  footL: [-102, 13],
  footR: [104, 13],
  handL: [-134, 237],
  handR: [194, 284],
  headTilt: 8,
};
const lift: PoseDelta = {
  ...grip,
  hip: [6, 211],
  handL: [-124, 393],
  handR: [110, 505],
  footL: [-77, 64],
  footR: [75, 80],
  lean: -12,
};

export const animationLibrary = {
  "single-dash": [grip, launch, land, ready],
  "chain-dash": [grip, launch, { ...land, lean: -21, handR: [96, 281] }, ready],
  godspeed: [
    { ...grip, hip: [-40, 115] },
    { ...launch, lean: 47 },
    { ...land, hip: [20, 111] },
    ready,
  ],
  ascension: [grip, lift, { ...land, handR: [173, 195] }, ready],
  "hero-reveal": [ready, grip],
  "relic-transform": [grip, { ...grip, handR: [170, 375], headTilt: 3 }, grip],
  "opponent-reveal": [
    ready,
    {
      ...ready,
      hip: [-18, 143],
      handL: [-174, 391],
      handR: [142, 400],
      eyeOpen: 1,
    },
  ],
} satisfies Record<string, PoseDelta[]>;
export type AnimationId = keyof typeof animationLibrary;
export const motionMetadata = Object.fromEntries(
  Object.entries(animationLibrary).map(([id, poses]) => [
    id,
    {
      id,
      duration: 1,
      clock: "normalized",
      compatibleRig: "v2-ik",
      requiredProps: id === "opponent-reveal" ? [] : ["nichirin-relic"],
      entryPose: poses[0],
      exitPose: poses[poses.length - 1],
      compatibility: "2D front plane",
      limitations: ["Camera offset within 25 degrees"],
      approvalState: "DRAFT",
    },
  ]),
);

export function sampleMotion(id: AnimationId, progress: number) {
  const poses = animationLibrary[id];
  const keys =
    poses.length === 4
      ? [0, 0.28, 0.57, 1]
      : poses.map((_, index) => index / (poses.length - 1));
  return animate(
    progress,
    STAND,
    poses.map((pose, index) => ({ f: keys[index], pose })),
  );
}
export function actionX(id: AnimationId, p: number) {
  if (id === "chain-dash")
    return (
      ramp(p, 0.22, 0.41) * 0.87 -
      ramp(p, 0.44, 0.58) * 0.53 +
      ramp(p, 0.61, 0.8) * 0.9
    );
  if (id === "ascension") return ramp(p, 0.36, 0.57) * 0.82;
  return (
    ramp(p, 0.28, id === "godspeed" ? 0.39 : 0.49) *
    (id === "godspeed" ? 1.58 : 1.25)
  );
}
