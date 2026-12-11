import { Defs, Haori, Head, Uniform } from "../characters/Characters";
import { fringe, spikyMass } from "./hair";
import { RigSpec } from "./Rig";

// Rig specs for the WHAT IF cast. Each character has its own build (not one
// body recolored): Akaza is taller and broad-shouldered with a V torso and
// thick tattooed arms; Nezuko is shorter and slimmer with long hair behind
// her and her sword always visible; demon Tanjiro keeps the checked haori and
// the forehead scar, now with a horn out of the scar.
// Art is in the drawing coordinates of Characters.tsx (head centre 200,200;
// neck at y 330; hip at y 590).

const INK = "#141414";
const S = 9;

// ---------------- Tanjiro (demon) ----------------

// swept, spiky burgundy hair with red tips, sticking out around the head
const tanjiroBack = (
  <g>
    <defs>
      <radialGradient id="tjR" cx={200} cy={200} r={250} gradientUnits="userSpaceOnUse">
        <stop offset="0.5" stopColor="#2b0f0f" />
        <stop offset="0.78" stopColor="#6e1d18" />
        <stop offset="1" stopColor="#d2452f" />
      </radialGradient>
    </defs>
    <path
      d={spikyMass(200, 196, 136, 126, [
        { a: 212, len: 58, w: 18, sweep: 14 },
        { a: 182, len: 92, w: 20, sweep: 14 },
        { a: 150, len: 104, w: 21, sweep: 12 },
        { a: 118, len: 86, w: 19, sweep: 10 },
        { a: 90, len: 98, w: 20, sweep: 10 },
        { a: 60, len: 108, w: 21, sweep: 12 },
        { a: 30, len: 92, w: 20, sweep: 14 },
        { a: 2, len: 74, w: 19, sweep: 16 },
        { a: -26, len: 54, w: 17, sweep: 16 },
      ])}
      fill="url(#tjR)"
      stroke={INK}
      strokeWidth={S}
      strokeLinejoin="round"
    />
  </g>
);

const tanjiroFringe = (
  <g>
    <path
      d={fringe(
        [
          [68, 204],
          [100, 176],
          [138, 196],
          [174, 164],
          [212, 194],
          [248, 150],
          [292, 182],
          [332, 204],
        ],
        [50, 232],
        [350, 232],
        30,
      )}
      fill="url(#tanHair)"
      stroke={INK}
      strokeWidth={S}
      strokeLinejoin="round"
    />
    {/* a few strand lines for texture */}
    <path d="M120,70 Q150,110 140,160 M200,48 Q214,100 196,150 M276,74 Q262,120 280,160" stroke="#14080a" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

export const TANJIRO_DEMON: RigSpec = {
  id: "tanjiro-demon",
  torso: {
    vb: [74, 322, 252, 296],
    svg: (
      <g>
        <Defs />
        <Uniform />
        <Haori fill="url(#check)" />
        {/* demon veins creeping up from the collar */}
        <path d="M184,338 q-6,16 4,26 M222,338 q8,14 -2,28" stroke="#a3172c" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    ),
  },
  hairBack: { vb: [-50, -50, 500, 380], svg: tanjiroBack },
  head: {
    vb: [20, 20, 362, 330],
    svg: (
      <g>
        <Defs />
        <Head>{tanjiroFringe}</Head>
        {/* hanafuda earrings */}
        {[34, 346].map((x) => (
          <g key={x}>
            <rect x={x} y={234} width={22} height={44} fill="#f5f0e0" stroke={INK} strokeWidth={4} />
            <circle cx={x + 11} cy={250} r={7} fill="#d93a2b" />
          </g>
        ))}
      </g>
    ),
  },
  faceArt: {
    vb: [90, 40, 220, 270],
    svg: (
      <g>
        {/* flame scar with a horn growing out of it */}
        <path d="M238,176 q10,-22 26,-18 q-6,6 4,12 q12,-2 18,-14 q4,18 -14,26 q-20,6 -34,-6 z" fill="#b8352b" />
        <path d="M242,156 L266,62 L284,152 Z" fill="#efe4d0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <g stroke="#a3172c" strokeWidth={5} fill="none" strokeLinecap="round">
          <path d="M284,188 q12,10 8,26 q-2,12 8,20" />
          <path d="M118,238 q-10,14 -4,30 q4,10 -4,22" />
        </g>
      </g>
    ),
  },
  arm: { color: INK, width: 11 },
  hand: { color: INK, r: 15 },
  leg: { color: INK, width: 11, wraps: "#f2efe6" },
  foot: { color: INK },
  eye: { iris: "#e0304a", pupil: "slit" },
  brow: { color: INK, width: 10 },
  mouthFangs: true,
  sword: { blade: "#3a4252", edge: "#e6edf8", guard: "#1a1a1a", guardShape: "square", hilt: "#2b2b2b", length: 250 },
  sheath: { mouth: [-84, 34], angle: -148, length: 262, color: "#1e1e1e" },
};

// ---------------- Akaza ----------------

const AKAZA_SKIN = "#f0dfe3";
const TATTOO = "#2a52c9";

export const AKAZA: RigSpec = {
  id: "akaza",
  build: { shoulder: [104, 228], hipJ: 40, neck: [0, 282], upper: 104, fore: 100, thigh: 84, shin: 84 },
  headScale: 0.86,
  torso: {
    vb: [70, 290, 260, 330],
    svg: (
      <g>
        {/* broad bare V-shaped torso (shoulders wider than the hips) */}
        <path
          d="M96,318 Q200,300 304,318 Q320,330 314,360 L282,548 Q200,566 118,548 L86,360 Q80,330 96,318 Z"
          fill={AKAZA_SKIN}
          stroke={INK}
          strokeWidth={S}
          strokeLinejoin="round"
        />
        {/* stripe tattoos across the chest and belly */}
        <g stroke={TATTOO} strokeWidth={8} strokeLinecap="round" fill="none">
          <path d="M112,370 L288,370 M118,408 L282,408 M126,446 L274,446 M134,484 L266,484" />
        </g>
        {/* dark sash */}
        <path d="M114,530 Q200,546 286,530 L288,566 Q200,580 112,566 Z" fill="#2b2f5a" stroke={INK} strokeWidth={5} />
        {/* short open magenta jacket */}
        <path d="M98,320 Q74,334 74,410 L84,500 L130,500 L136,326 Z" fill="#b8306a" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
        <path d="M302,320 Q326,334 326,410 L316,500 L270,500 L264,326 Z" fill="#b8306a" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
      </g>
    ),
  },
  // short hair bristling outward in many stiff points
  hairBack: {
    vb: [-30, -30, 460, 340],
    svg: (
      <path
        d={spikyMass(
          200,
          192,
          136,
          124,
          [204, 178, 152, 126, 100, 74, 48, 22, -4].map((a, i) => ({
            a,
            len: [58, 76, 86, 72, 84, 72, 86, 76, 58][i],
            w: 14,
            sweep: a > 100 ? 8 : a < 80 ? -8 : 0,
          })),
        )}
        fill="#f28fb8"
        stroke={INK}
        strokeWidth={S}
        strokeLinejoin="round"
      />
    ),
  },
  head: {
    vb: [40, 30, 320, 318],
    svg: (
      <g>
        <Head fill={AKAZA_SKIN}>
          <path
            d={fringe(
              [
                [64, 172],
                [94, 146],
                [126, 176],
                [160, 136],
                [200, 168],
                [240, 136],
                [274, 176],
                [306, 146],
                [336, 172],
              ],
              [54, 200],
              [346, 200],
              40,
            )}
            fill="#f28fb8"
            stroke={INK}
            strokeWidth={S}
            strokeLinejoin="round"
          />
          <path d="M130,70 Q150,100 146,130 M200,52 Q206,90 200,124 M270,70 Q252,100 256,130" stroke="#c9578a" strokeWidth={4} fill="none" strokeLinecap="round" />
        </Head>
      </g>
    ),
  },
  faceArt: {
    vb: [100, 130, 200, 180],
    svg: (
      <g stroke={TATTOO} strokeWidth={7} strokeLinecap="round">
        <path d="M200,142 L200,170 M186,150 L186,168 M214,150 L214,168" />
        <path d="M140,248 L136,298 M260,248 L264,298 M122,244 L116,284 M278,244 L284,284" />
        <path d="M182,300 L218,300" />
      </g>
    ),
  },
  arm: { color: AKAZA_SKIN, width: 24, outline: 4, bands: TATTOO },
  hand: { color: AKAZA_SKIN, r: 19, outline: 4 },
  leg: { color: "#ece7dc", width: 34, outline: 5 },
  foot: { color: AKAZA_SKIN, outline: 4 },
  eye: { iris: "#e8b81c", pupil: "slit" },
  brow: { color: "#c9578a", width: 9 },
};

// ---------------- Nezuko (slayer) ----------------

const NEZ_BODY = "translate(200 590) scale(0.86 0.94) translate(-200 -590)";

export const NEZUKO_SLAYER: RigSpec = {
  id: "nezuko-slayer",
  build: { shoulder: [76, 200], hipJ: 30, neck: [0, 244], upper: 90, fore: 88, thigh: 80, shin: 80 },
  headScale: 0.95,
  hairBack: {
    vb: [0, -10, 400, 630],
    svg: (
      <g>
        <Defs />
        <path
          d="M36,214 C16,0 384,0 364,214 C378,350 360,480 334,586 L292,556 L266,598 L222,566 L184,600 L146,562 L112,592 L70,570 C44,476 24,350 36,214 Z"
          fill="url(#nezHair)"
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
        <g transform={NEZ_BODY}>
          <Uniform />
          <Haori fill="url(#asanoha)" />
        </g>
      </g>
    ),
  },
  head: {
    vb: [20, 20, 362, 370],
    svg: (
      <g>
        <Defs />
        <Head>
          <path
            d={fringe(
              [
                [76, 196],
                [110, 170],
                [144, 184],
                [176, 166],
                [208, 182],
                [242, 166],
                [276, 184],
                [310, 170],
                [330, 196],
              ],
              [50, 230],
              [350, 230],
              34,
            )}
            fill="#1b1416"
            stroke={INK}
            strokeWidth={S}
            strokeLinejoin="round"
          />
        </Head>
        {/* long side locks framing the face, flame-orange at the ends */}
        {[1, -1].map((m) => (
          <path
            key={m}
            transform={m < 0 ? "translate(400 0) scale(-1 1)" : undefined}
            d="M54,176 C34,250 40,320 62,378 L78,352 L92,384 C104,300 98,232 96,180 Z"
            fill="url(#nezHair)"
            stroke={INK}
            strokeWidth={7}
            strokeLinejoin="round"
          />
        ))}
        <g transform="translate(318 78) rotate(20)" stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <path d="M0,0 L-46,-26 L-40,24 Z M0,0 L46,-26 L40,24 Z" fill="#f07aa0" />
          <circle r={11} fill="#f07aa0" />
        </g>
      </g>
    ),
  },
  arm: { color: INK, width: 10 },
  hand: { color: INK, r: 13 },
  leg: { color: INK, width: 10, wraps: "#f2efe6" },
  foot: { color: INK },
  eye: { iris: "#e85a9a", pupil: "round" },
  brow: { color: INK, width: 8 },
  sword: { blade: "#e7a3bd", edge: "#fff4f8", guard: "#f2a0b6", guardShape: "round", hilt: "#3a1f2a", length: 232 },
  sheath: { mouth: [-76, 34], angle: -148, length: 244, color: "#3a1f2a" },
};
