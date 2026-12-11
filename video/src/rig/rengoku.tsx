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

// first demon pass, kept for reference (read as too close to the human look)
export const DEMON_V1: Look = {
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
  sheath: { mouth: [-84, 34], angle: -148, length: 222, color: "#1e1e1e" },
};

// ---------------------------------------------------------------------
// DEMON LOOK (v2, after review: "make the demon clearly different and creepier").
// Kept from the human: the flame-mane silhouette, the forked brows, the cape
// cut and the sword, so he still reads as Rengoku at a glance. Changed: ash-grey
// skin, black mane burning orange only at the tips, bangs hanging over the eyes,
// black sclera with burning slit irises, dark sockets, crack-like marks that glow
// from inside, a black sigil on the brow, a black tattered cape whose hem is
// living orange fire, charred hands and glowing cracks across the chest. No gore.
const DSKIN = "#c9bfc6";
const DINK = "#0d0607";
const EMBER = "#ff5a12";

const demonMane = (
  <g>
    <defs>
      <radialGradient id="rd2Mane" cx={200} cy={200} r={300} gradientUnits="userSpaceOnUse">
        <stop offset="0.42" stopColor="#0c0708" />
        <stop offset="0.6" stopColor="#3a0b07" />
        <stop offset="0.76" stopColor="#d8380e" />
        <stop offset="1" stopColor="#ffd24a" />
      </radialGradient>
    </defs>
    <path
      d={spikyMass(200, 196, 146, 134, [
        { a: 224, len: 70, w: 15, sweep: 14 },
        { a: 202, len: 112, w: 16, sweep: 18 },
        { a: 180, len: 136, w: 17, sweep: 16 },
        { a: 156, len: 120, w: 16, sweep: 12 },
        { a: 134, len: 150, w: 17, sweep: 10 },
        { a: 112, len: 128, w: 16, sweep: 6 },
        { a: 90, len: 166, w: 17, sweep: 0 },
        { a: 68, len: 128, w: 16, sweep: -6 },
        { a: 46, len: 150, w: 17, sweep: -10 },
        { a: 24, len: 120, w: 16, sweep: -12 },
        { a: 0, len: 136, w: 17, sweep: -16 },
        { a: -22, len: 112, w: 16, sweep: -18 },
        { a: -44, len: 70, w: 15, sweep: -14 },
      ])}
      fill="url(#rd2Mane)"
      stroke={DINK}
      strokeWidth={S}
      strokeLinejoin="round"
    />
  </g>
);

const demonCape = (
  <g strokeLinejoin="round">
    {/* black tattered panels */}
    <path d="M118,335 Q95,340 90,420 L80,612 L96,590 L104,620 L122,594 L134,624 L150,596 L170,612 L162,345 Z" fill="#17110f" stroke={DINK} strokeWidth={S} />
    <path d="M282,335 Q305,340 310,420 L320,612 L304,590 L296,620 L278,594 L266,624 L250,596 L230,612 L238,345 Z" fill="#17110f" stroke={DINK} strokeWidth={S} />
    {/* inner ember edge along the opening */}
    <path d="M160,350 L168,606 M240,350 L232,606" stroke={EMBER} strokeWidth={4} opacity={0.85} />
    {/* the hem is living fire: tall tongues licking up the panels */}
    <g fill="#3a0a06" stroke={DINK} strokeWidth={4}>
      <path d="M84,604 L86,500 L102,560 L108,452 L124,548 L138,470 L150,556 L166,494 L170,606 Z" />
      <path d="M230,606 L234,494 L250,556 L262,470 L276,548 L292,452 L298,560 L314,500 L316,604 Z" />
    </g>
    <g fill={EMBER}>
      <path d="M94,600 L96,540 L108,578 L114,500 L126,570 L138,512 L150,580 L160,540 L162,602 Z" />
      <path d="M238,602 L240,540 L250,580 L262,512 L274,570 L286,500 L292,578 L304,540 L306,600 Z" />
    </g>
    <g fill="#ffd36a">
      <path d="M104,600 L110,566 L118,590 L126,548 L134,592 L146,572 L150,602 Z" />
      <path d="M250,602 L254,572 L266,592 L274,548 L282,590 L290,566 L296,600 Z" />
    </g>
  </g>
);

const demonTorso = (
  <g>
    <Uniform />
    {/* cracks glowing through the chest, no wound */}
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M200,352 L188,384 L204,404 L186,438 L198,470 M188,384 L164,398 M204,404 L230,420 L222,452" stroke={DINK} strokeWidth={9} />
      <path d="M200,352 L188,384 L204,404 L186,438 L198,470 M188,384 L164,398 M204,404 L230,420 L222,452" stroke={EMBER} strokeWidth={3.5} />
    </g>
    {demonCape}
  </g>
);

const demonHead = (
  <Head fill={DSKIN}>
    <defs>
      <linearGradient id="rd2Bangs" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.5" stopColor="#0c0708" />
        <stop offset="1" stopColor="#5a1208" />
      </linearGradient>
    </defs>
    {/* bangs hang lower and sharper, shading the eyes */}
    <path
      d="M54,200 C62,84 140,52 200,52 C266,52 340,84 346,200 L318,150 L300,190 L270,128 L246,176 L222,120 L200,168 L178,120 L154,176 L130,128 L100,190 L82,150 Z"
      fill="url(#rd2Bangs)"
      stroke={DINK}
      strokeWidth={S}
      strokeLinejoin="round"
    />
  </Head>
);

const crack = (d: string) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={DINK} strokeWidth={7} />
    <path d={d} stroke={EMBER} strokeWidth={2.4} />
  </g>
);

const demonFaceArt = (
  <g>
    {/* sunken sockets */}
    <g fill="#3b1c2c" opacity={0.6}>
      <ellipse cx={158} cy={216} rx={42} ry={44} />
      <ellipse cx={242} cy={216} rx={42} ry={44} />
    </g>
    {/* forked brow tips: his signature, kept */}
    <path d="M140,168 L160,158 M260,168 L240,158" stroke={DINK} strokeWidth={9} strokeLinecap="round" />
    {/* cracks running from the eyes down the cheeks */}
    {crack("M128,240 L118,256 L126,264 L112,282 M118,256 L104,262")}
    {crack("M272,240 L282,256 L274,264 L288,282 M282,256 L296,262")}
    {crack("M150,250 L146,270")}
    {crack("M250,250 L254,270")}
    {/* black flame sigil on the brow with a burning core */}
    <path d="M200,104 Q214,120 208,134 Q222,128 224,114 Q232,140 212,152 L200,160 L188,152 Q168,140 176,114 Q178,128 192,134 Q186,120 200,104 Z" fill={DINK} />
    <path d="M200,124 Q208,136 204,146 L200,150 L196,146 Q192,136 200,124 Z" fill={EMBER} />
  </g>
);

export const RENGOKU_DEMON: RigSpec = {
  ...RENGOKU_HUMAN,
  id: "rengoku-demon",
  hairBack: { vb: [-40, -60, 480, 520], svg: demonMane },
  torso: { vb: [74, 322, 252, 310], svg: demonTorso },
  head: { vb: [20, 20, 362, 330], svg: demonHead },
  faceArt: { vb: [90, 100, 220, 180], svg: demonFaceArt },
  arm: { color: "#14121a", width: 22, outline: 4 },
  hand: { color: "#2b2226", r: 17, outline: 4 },
  leg: { color: "#14121a", width: 30, outline: 5, wraps: "#3a3236" },
  eye: { iris: "#ffb21f", ring: "#ff3a0a", pupil: "slit", sclera: "#120607", glint: false, slitW: 3 },
  brow: { color: DINK, width: 12 },
  mouthFangs: true,
  sword: { blade: "#1a0806", edge: "#ff6a12", guard: "#ff5a12", guardShape: "round", hilt: "#2a1a16", length: 266 },
};
