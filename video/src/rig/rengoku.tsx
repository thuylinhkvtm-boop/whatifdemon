import { Head, Uniform } from "../characters/Characters";
import { spikyMass } from "./hair";
import { RigSpec } from "./Rig";

// EP002 "The Fallen Flame" — Rengoku, two locked looks on ONE silhouette:
//   RENGOKU_HUMAN — flame mane (red tips, gold roots), white cape with a
//     flame hem, black uniform, battle-worn (torn hem, scuffs; no gore).
//   RENGOKU_DEMON — same mane shape and cape cut, so the audience reads him
//     instantly; hair darkens to ember/black, cape flames turn black-orange,
//     amber-red slit eyes, thin crimson flame marks on the cheeks, fangs.
// Drawing coordinates match Characters.tsx (head centre 200,200; neck y 330;
// hip y 590). Gradient ids are prefixed per look because each Art is
// rasterised as its own SVG texture.

const INK = "#141414";
const S = 9;

type Look = {
  id: string;
  hair: [string, string, string]; // root, mid, tip
  bangs: [string, string];
  cape: string;
  flameOuter: string;
  flameInner: string;
  worn: boolean;
};

const HUMAN: Look = {
  id: "rh",
  hair: ["#ffd23a", "#ff8a1f", "#e2321f"],
  bangs: ["#ffd23a", "#e2321f"],
  cape: "#fbf8f0",
  flameOuter: "#e8452c",
  flameInner: "#ffb12a",
  worn: true,
};

const DEMON: Look = {
  id: "rd",
  hair: ["#ff7a1a", "#9c2a10", "#1a0a08"],
  bangs: ["#ff8a1f", "#3a0d08"],
  cape: "#ece6da",
  flameOuter: "#1a0f0c",
  flameInner: "#ff6a12",
  worn: false,
};

// Flame mane: long upswept spikes all round the head
const mane = (L: Look) => (
  <g>
    <defs>
      <radialGradient id={`${L.id}Mane`} cx={200} cy={200} r={270} gradientUnits="userSpaceOnUse">
        <stop offset="0.45" stopColor={L.hair[0]} />
        <stop offset="0.72" stopColor={L.hair[1]} />
        <stop offset="1" stopColor={L.hair[2]} />
      </radialGradient>
    </defs>
    <path
      d={spikyMass(200, 196, 146, 134, [
        { a: 214, len: 62, w: 20, sweep: 10 },
        { a: 188, len: 96, w: 22, sweep: 12 },
        { a: 160, len: 118, w: 23, sweep: 10 },
        { a: 132, len: 104, w: 22, sweep: 8 },
        { a: 104, len: 128, w: 23, sweep: 4 },
        { a: 76, len: 128, w: 23, sweep: -4 },
        { a: 48, len: 104, w: 22, sweep: -8 },
        { a: 20, len: 118, w: 23, sweep: -10 },
        { a: -8, len: 96, w: 22, sweep: -12 },
        { a: -34, len: 62, w: 20, sweep: -10 },
      ])}
      fill={`url(#${L.id}Mane)`}
      stroke={INK}
      strokeWidth={S}
      strokeLinejoin="round"
    />
  </g>
);

// Cape panels (open overcoat) with the flame hem; the worn look gets a
// ragged hem and a tear on the left panel.
const cape = (L: Look) => (
  <g strokeLinejoin="round">
    <path
      d={
        L.worn
          ? "M118,335 Q95,340 92,420 L86,600 L100,592 L112,612 L128,596 L144,612 L172,604 L162,345 Z"
          : "M118,335 Q95,340 92,420 L86,610 L172,610 L162,345 Z"
      }
      fill={L.cape}
      stroke={INK}
      strokeWidth={S}
    />
    <path
      d={
        L.worn
          ? "M282,335 Q305,340 308,420 L314,604 L298,612 L284,596 L266,612 L248,598 L228,606 L238,345 Z"
          : "M282,335 Q305,340 308,420 L314,610 L228,610 L238,345 Z"
      }
      fill={L.cape}
      stroke={INK}
      strokeWidth={S}
    />
    <g fill={L.flameOuter} stroke={INK} strokeWidth={5}>
      <path d="M88,598 L90,530 L108,572 L118,505 L138,575 L152,520 L170,600 Z" />
      <path d="M230,600 L248,520 L262,575 L282,505 L292,572 L310,530 L312,598 Z" />
    </g>
    <g fill={L.flameInner}>
      <path d="M98,592 L100,566 L112,588 L120,552 L134,590 L146,566 L160,594 Z" />
      <path d="M240,594 L254,566 L266,590 L280,552 L288,588 L300,566 L302,592 Z" />
    </g>
    {L.worn && (
      // tear and scuffs on the cape, dust smudges on the uniform edge
      <g>
        <path d="M110,440 L132,462 L118,470 L138,494" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        <g fill="#8a8278" opacity={0.45}>
          <ellipse cx={270} cy={420} rx={16} ry={9} />
          <ellipse cx={124} cy={380} rx={12} ry={7} />
        </g>
      </g>
    )}
  </g>
);

const torso = (L: Look) => (
  <g>
    <Uniform />
    {L.worn && (
      <g>
        {/* torn chest seam and a dark bruise; no blood */}
        <path d="M186,410 L200,428 L214,412 L222,432" stroke="#3a3f52" strokeWidth={6} fill="none" strokeLinecap="round" />
        <ellipse cx={214} cy={470} rx={22} ry={14} fill="#0d0f16" opacity={0.6} />
      </g>
    )}
    {!L.worn && (
      // demon: faint ember veins glowing through the uniform collar
      <g stroke="#ff5a14" strokeWidth={3} fill="none" opacity={0.7} strokeLinecap="round">
        <path d="M176,342 q-6,14 4,26 M224,342 q6,14 -4,26" />
      </g>
    )}
    {cape(L)}
  </g>
);

const head = (L: Look) => (
  <Head fill={L.worn ? "#f7f1e6" : "#f3e7dc"}>
    <defs>
      <linearGradient id={`${L.id}Bangs`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.45" stopColor={L.bangs[0]} />
        <stop offset="1" stopColor={L.bangs[1]} />
      </linearGradient>
    </defs>
    <path
      d="M56,196 C66,86 140,56 200,56 C266,56 336,86 344,196 L312,140 L288,162 L258,116 L228,152 L200,106 L172,152 L142,116 L112,162 L88,140 Z"
      fill={`url(#${L.id}Bangs)`}
      stroke={INK}
      strokeWidth={S}
      strokeLinejoin="round"
    />
  </Head>
);

// marks that slide with the face: forked brow tips (his signature), plus
// scuffs (human) or crimson flame markings (demon)
const faceArt = (L: Look) => (
  <g>
    <path d="M140,168 L160,158 M260,168 L240,158" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    {L.worn ? (
      <g>
        <path d="M108,252 l22,-6 M112,262 l18,-4" stroke="#b5776a" strokeWidth={4} strokeLinecap="round" />
        <ellipse cx={286} cy={168} rx={14} ry={8} fill="#a8796e" opacity={0.35} />
      </g>
    ) : (
      <g fill="#b3122a" stroke="none">
        <path d="M114,232 q-6,22 6,40 q-14,-8 -18,-26 q4,-10 12,-14 z" />
        <path d="M286,232 q6,22 -6,40 q14,-8 18,-26 q-4,-10 -12,-14 z" />
        <path d="M194,112 q6,-16 12,0 q-6,10 -12,0 z" />
      </g>
    )}
  </g>
);

const build = { shoulder: [90, 218] as [number, number], hipJ: 36, neck: [0, 266] as [number, number], upper: 98, fore: 96, thigh: 86, shin: 86 };

export const RENGOKU_HUMAN: RigSpec = {
  id: "rengoku-human",
  build,
  headScale: 0.94,
  hairBack: { vb: [-40, -60, 480, 520], svg: mane(HUMAN) },
  torso: { vb: [74, 322, 252, 296], svg: torso(HUMAN) },
  head: { vb: [20, 20, 362, 330], svg: head(HUMAN) },
  faceArt: { vb: [90, 100, 220, 180], svg: faceArt(HUMAN) },
  arm: { color: "#1c1f2b", width: 22, outline: 4 },
  hand: { color: "#f7f1e6", r: 17, outline: 4 },
  leg: { color: "#1c1f2b", width: 30, outline: 5, wraps: "#f2efe6" },
  foot: { color: INK },
  eye: { iris: "#ffcf33", ring: "#e2321f", pupil: "none" },
  brow: { color: INK, width: 11 },
  sword: { blade: "#e2321f", edge: "#ffd9a8", guard: "#ff7a1f", guardShape: "round", hilt: "#e9e1c9", length: 266 },
  sheath: { mouth: [-84, 34], angle: -148, length: 276, color: "#1e1e1e" },
};

export const RENGOKU_DEMON: RigSpec = {
  ...RENGOKU_HUMAN,
  id: "rengoku-demon",
  hairBack: { vb: [-40, -60, 480, 520], svg: mane(DEMON) },
  torso: { vb: [74, 322, 252, 296], svg: torso(DEMON) },
  head: { vb: [20, 20, 362, 330], svg: head(DEMON) },
  faceArt: { vb: [90, 100, 220, 180], svg: faceArt(DEMON) },
  hand: { color: "#f3e7dc", r: 17, outline: 4 },
  eye: { iris: "#ff8a1a", ring: "#b3122a", pupil: "slit" },
  mouthFangs: true,
  sword: { blade: "#2a0c08", edge: "#ff6a12", guard: "#ff7a1f", guardShape: "round", hilt: "#3a2a22", length: 266 },
};
