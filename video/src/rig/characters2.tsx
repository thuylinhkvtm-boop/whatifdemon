import { Defs, Haori, Head, Uniform } from "../characters/Characters";
import { NEZUKO_SLAYER, TANJIRO_DEMON } from "./characters";
import { fringe, spikyMass } from "./hair";
import { RigSpec } from "./Rig";

// The rest of the WHAT IF cast, each with its own build and hair:
//   Giyu   — tall and lean, low spiky ponytail, half-and-half haori, blue blade
//   Muzan  — tall, narrow-shouldered, black suit, WHITE FEDORA, wavy hair
//   Tamayo — small, soft kimono silhouette, big flower-pinned bun
// plus the "before" versions of Tanjiro (human) and Nezuko (kimono) for line 1.

const INK = "#141414";
const S = 9;

// ---------------- Tanjiro, human (line 1, before the turn) ----------------

export const TANJIRO_HUMAN: RigSpec = {
  ...TANJIRO_DEMON,
  id: "tanjiro-human",
  torso: {
    vb: [74, 322, 252, 296],
    svg: (
      <g>
        <Defs />
        <Uniform />
        <Haori fill="url(#check)" />
      </g>
    ),
  },
  faceArt: {
    vb: [220, 140, 80, 60],
    svg: <path d="M238,176 q10,-22 26,-18 q-6,6 4,12 q12,-2 18,-14 q4,18 -14,26 q-20,6 -34,-6 z" fill="#b8352b" />,
  },
  eye: { iris: "#a33a2e", pupil: "round" },
  mouthFangs: false,
};

// ---------------- Nezuko in her kimono (human, line 1) ----------------

export const NEZUKO_KIMONO: RigSpec = {
  ...NEZUKO_SLAYER,
  id: "nezuko-kimono",
  torso: {
    vb: [80, 318, 240, 360],
    svg: (
      <g>
        <Defs />
        <g transform="translate(200 590) scale(0.86 0.94) translate(-200 -590)">
          <path
            d="M112,340 Q110,330 140,328 L260,328 Q290,330 288,340 L300,660 L100,660 Z"
            fill="url(#asanoha)"
            stroke={INK}
            strokeWidth={S}
            strokeLinejoin="round"
          />
          <path d="M170,330 L200,380 L230,330" fill="none" stroke="#fbe1e8" strokeWidth={6} />
          <Haori fill="#4a2a24" />
          <rect x={112} y={470} width={176} height={46} fill="#d9452f" stroke={INK} strokeWidth={5} />
          <path d="M112,494 L288,494" stroke="#f2e6c8" strokeWidth={6} />
        </g>
      </g>
    ),
  },
  sword: undefined,
  sheath: undefined,
};

// ---------------- Giyu ----------------

export const GIYU: RigSpec = {
  id: "giyu",
  build: { shoulder: [84, 220], hipJ: 34, neck: [0, 270], upper: 100, fore: 98, thigh: 88, shin: 88 },
  headScale: 0.9,
  hairBack: {
    vb: [-40, -40, 520, 560],
    svg: (
      <g>
        {/* low spiky ponytail sticking out behind his neck */}
        <path
          d="M290,250 L372,282 L340,300 L396,338 L344,342 L378,400 L322,370 L330,430 L290,370 Z"
          fill="#141418"
          stroke={INK}
          strokeWidth={S}
          strokeLinejoin="round"
        />
        {/* messy mass, longer at the sides */}
        <path
          d={spikyMass(200, 200, 140, 128, [
            { a: 222, len: 70, w: 14, sweep: 14 },
            { a: 196, len: 66, w: 15, sweep: 8 },
            { a: 168, len: 58, w: 15 },
            { a: 140, len: 64, w: 16 },
            { a: 112, len: 52, w: 15 },
            { a: 84, len: 60, w: 16 },
            { a: 56, len: 66, w: 16 },
            { a: 28, len: 60, w: 15 },
            { a: 0, len: 66, w: 15, sweep: -8 },
            { a: -26, len: 72, w: 14, sweep: -14 },
          ])}
          fill="#141418"
          stroke={INK}
          strokeWidth={S}
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  torso: {
    vb: [74, 322, 252, 296],
    svg: (
      <g>
        <Defs />
        <Uniform />
        <path d="M118,335 Q95,340 92,420 L86,610 L172,610 L162,345 Z" fill="#7b2333" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
        <path d="M282,335 Q305,340 308,420 L314,610 L228,610 L238,345 Z" fill="url(#kikko)" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
      </g>
    ),
  },
  head: {
    vb: [20, 20, 362, 330],
    svg: (
      <Head>
        <path
          d={fringe(
            [
              [62, 214],
              [92, 170],
              [124, 200],
              [160, 160],
              [196, 196],
              [232, 158],
              [268, 198],
              [304, 168],
              [338, 214],
            ],
            [50, 240],
            [350, 240],
            34,
          )}
          fill="#141418"
          stroke={INK}
          strokeWidth={S}
          strokeLinejoin="round"
        />
      </Head>
    ),
  },
  arm: { color: INK, width: 10 },
  hand: { color: INK, r: 14 },
  leg: { color: INK, width: 10, wraps: "#f2efe6" },
  foot: { color: INK },
  eye: { iris: "#2b4f9e", pupil: "round" },
  brow: { color: INK, width: 8 },
  sword: { blade: "#3d6fd1", edge: "#d6e4ff", guard: "#2a2f3a", guardShape: "round", hilt: "#2b2f3a", length: 262 },
  sheath: { mouth: [-84, 34], angle: -148, length: 272, color: "#1e2230" },
};

// ---------------- Muzan ----------------

export const MUZAN: RigSpec = {
  id: "muzan",
  build: { shoulder: [78, 226], hipJ: 30, neck: [0, 286], upper: 104, fore: 104, thigh: 92, shin: 92 },
  headScale: 0.84,
  hairBack: {
    vb: [0, 60, 400, 300],
    svg: (
      // wavy curls spilling out from under the hat
      <path
        d="M46,250 q-26,-30 -4,-60 q-22,-34 8,-58 L350,132 q30,24 8,58 q24,30 -2,60 q18,34 -16,52 q-20,22 -44,4 L94,306 q-26,16 -42,-8 q-28,-18 -6,-48 Z"
        fill="#16141a"
        stroke={INK}
        strokeWidth={S}
        strokeLinejoin="round"
      />
    ),
  },
  torso: {
    vb: [90, 310, 220, 320],
    svg: (
      <g>
        {/* slim black suit, white shirt, dark red tie */}
        <path d="M118,326 Q200,312 282,326 L276,612 L124,612 Z" fill="#1d1d24" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
        <path d="M168,330 L200,430 L232,330 Z" fill="#f4f1ea" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M193,344 L207,344 L211,414 L200,430 L189,414 Z" fill="#7a1426" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M168,330 L192,476 M232,330 L208,476" stroke="#3a3a46" strokeWidth={6} />
        <circle cx={200} cy={506} r={6} fill="#3a3a46" />
      </g>
    ),
  },
  head: {
    vb: [-10, -50, 420, 400],
    svg: (
      <g>
        <Head fill="#f6ede8">
          <path
            d="M58,190 C70,110 140,84 200,84 C262,84 330,110 342,190 Q300,150 262,160 Q232,126 200,150 Q168,126 136,160 Q100,150 58,190 Z"
            fill="#16141a"
            stroke={INK}
            strokeWidth={S}
            strokeLinejoin="round"
          />
        </Head>
        {/* the white fedora */}
        <ellipse cx={200} cy={92} rx={196} ry={34} fill="#f4f1ea" stroke={INK} strokeWidth={S} />
        <path d="M86,92 C86,-10 120,-34 200,-34 C280,-34 314,-10 314,92 Z" fill="#f4f1ea" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
        <path d="M90,58 L310,58 L313,90 L87,90 Z" fill="#1d1d24" />
        <path d="M150,-24 Q200,-4 250,-24" fill="none" stroke="#c9c4b8" strokeWidth={5} />
      </g>
    ),
  },
  arm: { color: "#1d1d24", width: 18, outline: 4 },
  hand: { color: "#f6ede8", r: 14, outline: 4 },
  leg: { color: "#202028", width: 20, outline: 4 },
  foot: { color: "#101014", outline: 3 },
  eye: { iris: "#c4224a", pupil: "slit" },
  brow: { color: INK, width: 8 },
  mouthFangs: true,
};

// ---------------- Tamayo ----------------

const TAMAYO_SKIN = "#f8efe6";

export const TAMAYO: RigSpec = {
  id: "tamayo",
  build: { shoulder: [70, 196], hipJ: 26, neck: [0, 236], upper: 86, fore: 84, thigh: 78, shin: 78 },
  headScale: 0.92,
  hairBack: {
    vb: [0, -110, 400, 360],
    svg: (
      <g>
        {/* big rounded bun on top, side volume */}
        <ellipse cx={200} cy={40} rx={150} ry={92} fill="#191319" stroke={INK} strokeWidth={S} />
        <ellipse cx={200} cy={190} rx={172} ry={146} fill="#191319" stroke={INK} strokeWidth={S} />
        {/* flower hairpins */}
        {[
          [96, 10],
          [304, 10],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx={0} cy={-16} rx={10} ry={16} transform={`rotate(${a})`} fill="#c88ad8" stroke={INK} strokeWidth={4} />
            ))}
            <circle r={8} fill="#f2d36a" stroke={INK} strokeWidth={3} />
          </g>
        ))}
      </g>
    ),
  },
  torso: {
    vb: [80, 300, 240, 440],
    svg: (
      <g>
        <Defs />
        <defs>
          <pattern id="tamayoK" width={44} height={44} patternUnits="userSpaceOnUse">
            <rect width={44} height={44} fill="#6b3a8a" />
            <circle cx={11} cy={11} r={6} fill="#a46cc4" />
            <circle cx={33} cy={33} r={6} fill="#a46cc4" />
          </pattern>
        </defs>
        {/* long kimono to the shins, soft wide sleeves at the shoulders */}
        <path
          d="M132,330 Q200,318 268,330 Q300,400 290,520 L300,700 L100,700 L110,520 Q100,400 132,330 Z"
          fill="url(#tamayoK)"
          stroke={INK}
          strokeWidth={S}
          strokeLinejoin="round"
        />
        <path d="M172,330 L200,392 L228,330" fill="none" stroke="#f1e6f4" strokeWidth={7} />
        <rect x={116} y={476} width={168} height={42} fill="#2d1a3a" stroke={INK} strokeWidth={5} />
        <path d="M200,518 L200,700" stroke="#3d2350" strokeWidth={5} />
      </g>
    ),
  },
  head: {
    vb: [30, 30, 340, 320],
    svg: (
      <Head fill={TAMAYO_SKIN}>
        {/* smooth parted fringe, framing the face */}
        <path
          d="M52,230 C40,80 130,40 200,44 C270,40 360,80 348,230 C330,170 300,120 244,112 Q216,108 200,130 Q184,108 156,112 C100,120 70,170 52,230 Z"
          fill="#191319"
          stroke={INK}
          strokeWidth={S}
          strokeLinejoin="round"
        />
      </Head>
    ),
  },
  arm: { color: "#6b3a8a", width: 24, outline: 4 },
  hand: { color: TAMAYO_SKIN, r: 12, outline: 4 },
  leg: { color: INK, width: 9 },
  foot: { color: "#f2efe6", outline: 4 },
  eye: { iris: "#a0457a", ring: "#e9b6d0", pupil: "round" },
  brow: { color: INK, width: 6 },
};
