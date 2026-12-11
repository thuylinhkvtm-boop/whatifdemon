import { Head } from "../characters/Characters";
import { spikyMass } from "./hair";
import { RigSpec } from "./Rig";

// A nameless lesser demon for the hunting scene (V2, sequence 03): wiry,
// grey-green skin, two crooked horns, ragged trousers, long claws.

const INK = "#141414";
const S = 9;
const SKIN = "#8fa38a";
const RAG = "#4a3b4f";

export const LESSER_DEMON: RigSpec = {
  id: "lesser-demon",
  build: { shoulder: [80, 206], hipJ: 30, neck: [0, 238], upper: 104, fore: 104, thigh: 84, shin: 88 },
  headScale: 0.92,
  torso: {
    vb: [80, 330, 240, 290],
    svg: (
      <g>
        {/* thin ribby torso */}
        <path d="M120,350 Q200,330 280,350 L262,560 Q200,574 138,560 Z" fill={SKIN} stroke={INK} strokeWidth={S} strokeLinejoin="round" />
        <path d="M150,410 Q200,420 250,410 M154,444 Q200,454 246,444 M158,478 Q200,488 242,478" stroke="#5d6e58" strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* torn sash + trouser top */}
        <path d="M132,540 Q200,556 268,540 L272,600 L248,586 L226,604 L200,588 L174,606 L152,588 L128,600 Z" fill={RAG} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
    ),
  },
  hairBack: {
    vb: [-30, -30, 460, 340],
    svg: (
      <path
        d={spikyMass(
          200,
          200,
          126,
          110,
          [190, 160, 130, 100, 70, 40, 10].map((a, i) => ({ a, len: [40, 56, 44, 60, 44, 56, 40][i], w: 18, sweep: a > 100 ? 6 : -6 })),
        )}
        fill="#2b2a30"
        stroke={INK}
        strokeWidth={S}
        strokeLinejoin="round"
      />
    ),
  },
  head: {
    vb: [40, 0, 320, 348],
    svg: (
      <g>
        {/* crooked horns */}
        <path d="M128,96 Q96,40 120,6 Q138,48 160,86 Z" fill="#e7dcc0" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M272,96 Q312,52 292,14 Q262,54 242,88 Z" fill="#e7dcc0" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <Head fill={SKIN}>
          <path d="M70,150 Q120,100 200,104 Q280,100 330,150 Q290,128 250,140 Q220,118 200,140 Q176,118 148,140 Q110,128 70,150 Z" fill="#2b2a30" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
        </Head>
      </g>
    ),
  },
  faceArt: {
    vb: [100, 130, 200, 180],
    svg: <path d="M128,236 L158,252 M272,236 L242,252" stroke="#5d6e58" strokeWidth={6} strokeLinecap="round" />,
  },
  arm: { color: SKIN, width: 20, outline: 4 },
  hand: { color: "#c9c1a8", r: 18, outline: 4 },
  leg: { color: RAG, width: 30, outline: 5 },
  foot: { color: SKIN, outline: 4 },
  eye: { iris: "#e8d21c", pupil: "slit" },
  brow: { color: "#2b2a30", width: 9 },
  mouthFangs: true,
};
