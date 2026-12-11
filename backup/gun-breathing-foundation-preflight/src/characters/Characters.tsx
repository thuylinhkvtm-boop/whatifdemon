import React from "react";

// Fan-art cast drawn in the Ricks Clips stick-figure look (big round head,
// thick outline, thin limbs) but with each character's signature details.
// Drawing space per character: x 0..400, y -160..800 (head center 200,200).

const INK = "#141414";
const SKIN = "#f7f1e6";
const STROKE = 9;

export type Expression =
  | "neutral"
  | "determined"
  | "smile"
  | "bigsmile"
  | "scared"
  | "grin"
  | "sad"
  | "smirk"
  | "angry";

type EyeStyle = { iris: string; ring?: string; pupil?: boolean; slit?: boolean };

const Eye: React.FC<{ cx: number; style: EyeStyle; tiny: boolean }> = ({ cx, style, tiny }) => (
  <g>
    <ellipse cx={cx} cy={212} rx={24} ry={27} fill="white" stroke={INK} strokeWidth={6} />
    {style.ring && !tiny && <circle cx={cx} cy={214} r={18} fill={style.ring} />}
    <circle cx={cx} cy={214} r={tiny ? 8 : style.ring ? 12 : 16} fill={style.iris} />
    {style.slit && !tiny ? (
      <ellipse cx={cx} cy={214} rx={3.5} ry={14} fill={INK} />
    ) : (
      style.pupil !== false && <circle cx={cx} cy={214} r={tiny ? 3 : 6} fill={INK} />
    )}
    {!tiny && <circle cx={cx - 6} cy={206} r={5} fill="white" />}
  </g>
);

const Face: React.FC<{
  expr: Expression;
  eye: EyeStyle;
  brows?: "thick" | "normal";
  blink?: boolean;
  fangs?: boolean;
}> = ({ expr, eye, brows = "normal", blink = false, fangs = false }) => {
  const bw = brows === "thick" ? 13 : 8;
  return (
    <g strokeLinecap="round">
      {blink ? (
        // closed eyes: a skin-colored lid over the eye socket and a lash line
        <g>
          {[158, 242].map((cx) => (
            <g key={cx}>
              <ellipse cx={cx} cy={212} rx={27} ry={30} fill={SKIN} />
              <path d={`M${cx - 24},212 Q${cx},226 ${cx + 24},212`} fill="none" stroke={INK} strokeWidth={7} />
            </g>
          ))}
        </g>
      ) : (
        <>
          <Eye cx={158} style={eye} tiny={expr === "scared"} />
          <Eye cx={242} style={eye} tiny={expr === "scared"} />
        </>
      )}
      {/* brows */}
      {(expr === "determined" || expr === "grin" || expr === "smirk" || expr === "angry") && (
        <path d="M128,172 L182,184 M272,172 L218,184" stroke={INK} strokeWidth={bw} />
      )}
      {(expr === "smile" || expr === "bigsmile" || expr === "neutral") && (
        <path d="M132,176 Q158,164 184,176 M268,176 Q242,164 216,176" stroke={INK} strokeWidth={bw} fill="none" />
      )}
      {(expr === "scared" || expr === "sad") && (
        <path d="M132,180 L182,164 M268,180 L218,164" stroke={INK} strokeWidth={bw} />
      )}
      {/* mouths */}
      {expr === "neutral" && <path d="M182,268 L218,268" stroke={INK} strokeWidth={7} />}
      {expr === "determined" && <path d="M176,268 Q200,262 224,268" stroke={INK} strokeWidth={7} fill="none" />}
      {expr === "smile" && <path d="M170,256 Q200,286 230,256" fill="none" stroke={INK} strokeWidth={7} />}
      {expr === "sad" && <path d="M176,274 Q200,256 224,274" fill="none" stroke={INK} strokeWidth={7} />}
      {expr === "bigsmile" && (
        <g>
          <path d="M150,250 Q200,318 250,250 Z" fill="#8c1f1f" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M156,254 L244,254 L238,266 L162,266 Z" fill="white" />
        </g>
      )}
      {expr === "scared" && (
        <g>
          <path d="M176,276 q8,-14 16,0 q8,-14 16,0 q8,-14 16,0" fill="none" stroke={INK} strokeWidth={6} />
          <path d="M300,150 q12,24 0,32 q-12,-8 0,-32z" fill="#6fc3ff" stroke={INK} strokeWidth={4} />
        </g>
      )}
      {expr === "smirk" && <path d="M174,266 Q204,276 230,252" fill="none" stroke={INK} strokeWidth={7} />}
      {expr === "angry" && (
        <path d="M164,262 Q200,248 236,262 L230,282 Q200,272 170,282 Z" fill="#7a1616" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      )}
      {fangs && (
        <path
          d={expr === "angry" ? "M178,262 l6,16 l6,-16 Z M210,262 l6,16 l6,-16 Z" : "M184,268 l5,14 l5,-14 Z M206,268 l5,14 l5,-14 Z"}
          fill="white"
          stroke={INK}
          strokeWidth={3}
          strokeLinejoin="round"
        />
      )}
      {expr === "grin" && (
        <g>
          <path d="M150,250 Q200,300 250,250 Z" fill="white" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M165,262 L235,262 M178,252 L178,276 M200,254 L200,285 M222,252 L222,276" stroke={INK} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

export const Head: React.FC<{ fill?: string; children?: React.ReactNode }> = ({ fill = SKIN, children }) => (
  <g>
    <ellipse cx={200} cy={200} rx={150} ry={140} fill={fill} stroke={INK} strokeWidth={STROKE} />
    {children}
  </g>
);

const Arms: React.FC<{ color?: string }> = ({ color = INK }) => (
  <g strokeLinecap="round">
    <path d="M112,378 L62,530" stroke={color} strokeWidth={10} />
    <path d="M288,378 L338,530" stroke={color} strokeWidth={10} />
    <circle cx={60} cy={536} r={14} fill={INK} />
    <circle cx={340} cy={536} r={14} fill={INK} />
  </g>
);

// Legs; `pants` thick when not ink; optional white leg wraps (kyahan)
const Legs: React.FC<{ pants?: string; wraps?: string; feet?: string }> = ({
  pants = INK,
  wraps,
  feet = INK,
}) => {
  const thick = pants !== INK;
  return (
    <g strokeLinecap="round">
      {thick && (
        <>
          <path d="M165,590 L155,745" stroke={INK} strokeWidth={36} />
          <path d="M235,590 L245,745" stroke={INK} strokeWidth={36} />
        </>
      )}
      <path d="M165,590 L155,745" stroke={pants} strokeWidth={thick ? 26 : 10} />
      <path d="M235,590 L245,745" stroke={pants} strokeWidth={thick ? 26 : 10} />
      {wraps && (
        <g>
          <path d="M159,675 L155,735" stroke={INK} strokeWidth={30} />
          <path d="M241,675 L245,735" stroke={INK} strokeWidth={30} />
          <path d="M159,675 L155,735" stroke={wraps} strokeWidth={22} />
          <path d="M241,675 L245,735" stroke={wraps} strokeWidth={22} />
          <path d="M146,695 L166,692 M146,715 L166,712 M234,692 L254,695 M234,712 L254,715" stroke="#9a968a" strokeWidth={3} />
        </g>
      )}
      <ellipse cx={145} cy={752} rx={26} ry={12} fill={feet} stroke={INK} strokeWidth={feet === INK ? 0 : 5} />
      <ellipse cx={255} cy={752} rx={26} ry={12} fill={feet} stroke={INK} strokeWidth={feet === INK ? 0 : 5} />
    </g>
  );
};

// Black slayer-corps uniform: gold buttons, white belt
export const Uniform: React.FC = () => (
  <g>
    <rect x={110} y={330} width={180} height={270} rx={40} fill="#1c1f2b" stroke={INK} strokeWidth={STROKE} />
    <path d="M170,335 L200,365 L230,335" fill="none" stroke="#3a3f52" strokeWidth={5} />
    <circle cx={200} cy={395} r={6} fill="#e8c35a" />
    <circle cx={200} cy={445} r={6} fill="#e8c35a" />
    <rect x={112} y={505} width={176} height={18} fill="#ece9df" stroke={INK} strokeWidth={4} />
  </g>
);

// Open overcoat drawn as two side panels
export const Haori: React.FC<{ fill: string; hem?: React.ReactNode }> = ({ fill, hem }) => (
  <g>
    <path d="M118,335 Q95,340 92,420 L86,610 L172,610 L162,345 Z" fill={fill} stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
    <path d="M282,335 Q305,340 308,420 L314,610 L228,610 L238,345 Z" fill={fill} stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
    {hem}
  </g>
);

// Sheathed sword at the hip
const Katana: React.FC<{ guard: React.ReactNode; sheath?: string; hilt?: string }> = ({
  guard,
  sheath = "#1e1e1e",
  hilt = "#2b2b2b",
}) => (
  <g strokeLinecap="round">
    <path d="M108,560 L18,705" stroke={INK} strokeWidth={18} />
    <path d="M108,560 L18,705" stroke={sheath} strokeWidth={11} />
    <path d="M120,545 L152,495" stroke={INK} strokeWidth={16} />
    <path d="M120,545 L152,495" stroke={hilt} strokeWidth={10} />
    <path d="M126,536 L130,530 M136,520 L140,514 M146,504" stroke="#d8d2c0" strokeWidth={4} />
    <g transform="translate(114 553) rotate(-57)">{guard}</g>
  </g>
);

export const Heart: React.FC<{ x?: number; y?: number; color?: string }> = ({
  x = 200,
  y = -40,
  color = "#ff3b4e",
}) => (
  <path
    transform={`translate(${x - 40} ${y - 36}) scale(0.8)`}
    d="M50,95 C10,65 0,40 12,22 C25,4 45,8 50,28 C55,8 75,4 88,22 C100,40 90,65 50,95 Z"
    fill={color}
    stroke={INK}
    strokeWidth={8}
    strokeLinejoin="round"
  />
);

export const Defs: React.FC = () => (
  <defs>
    {/* Tanjiro: green / black checks */}
    <pattern id="check" width={36} height={36} patternUnits="userSpaceOnUse">
      <rect width={36} height={36} fill="#141414" />
      <rect width={18} height={18} fill="#2e9a6a" />
      <rect x={18} y={18} width={18} height={18} fill="#2e9a6a" />
    </pattern>
    {/* Zenitsu: yellow-to-orange with white triangles */}
    <linearGradient id="zenG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffd23f" />
      <stop offset="1" stopColor="#f08a24" />
    </linearGradient>
    <pattern id="tri" width={40} height={36} patternUnits="userSpaceOnUse">
      <path d="M4,34 L20,6 L36,34 Z" fill="#fffbe8" />
    </pattern>
    {/* Inosuke fur */}
    <pattern id="fur" width={30} height={30} patternUnits="userSpaceOnUse">
      <rect width={30} height={30} fill="#7f8696" />
      <path d="M4,26 l6,-12 l6,12 M18,14 l5,-10 l5,10" stroke="#5a606e" strokeWidth={3} fill="none" />
    </pattern>
    <pattern id="pelt" width={34} height={30} patternUnits="userSpaceOnUse">
      <rect width={34} height={30} fill="#8a7563" />
      <path d="M2,28 q8,-18 15,0 q8,-18 15,0" stroke="#5c4a3c" strokeWidth={3} fill="none" />
    </pattern>
    {/* hair gradients: dark roots, colored tips at the bottom */}
    <linearGradient id="tanHair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.35" stopColor="#3a1412" />
      <stop offset="1" stopColor="#b33a2b" />
    </linearGradient>
    <linearGradient id="renHairOuter" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#e2321f" />
      <stop offset="0.55" stopColor="#ff8a1f" />
      <stop offset="0.85" stopColor="#ffd23a" />
    </linearGradient>
    <linearGradient id="renBangs" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.45" stopColor="#ffd23a" />
      <stop offset="1" stopColor="#e2321f" />
    </linearGradient>
    {/* Nezuko: pink asanoha (hemp-leaf) kimono, long hair with orange ends */}
    <pattern id="asanoha" width={40} height={46} patternUnits="userSpaceOnUse">
      <rect width={40} height={46} fill="#f2a0b6" />
      <path d="M20,0 L20,46 M0,11.5 L40,34.5 M0,34.5 L40,11.5 M20,23 L0,0 M20,23 L40,0 M20,23 L0,46 M20,23 L40,46" stroke="#fbe1e8" strokeWidth={2} />
    </pattern>
    <linearGradient id="nezHair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.55" stopColor="#1b1416" />
      <stop offset="1" stopColor="#e2702e" />
    </linearGradient>
    {/* Giyu: tortoiseshell (kikko) half of the haori */}
    <pattern id="kikko" width={48} height={42} patternUnits="userSpaceOnUse">
      <rect width={48} height={42} fill="#2f8f5b" />
      <path d="M12,0 L36,0 L44,10.5 L36,21 L12,21 L4,10.5 Z" fill="#e8c23a" stroke="#1f3b2a" strokeWidth={3} />
      <path d="M-12,21 L12,21 L20,31.5 L12,42 L-12,42 L-20,31.5 Z M36,21 L60,21 L68,31.5 L60,42 L36,42 L28,31.5 Z" fill="#e0703a" stroke="#1f3b2a" strokeWidth={3} />
    </pattern>
    <linearGradient id="zenHair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.45" stopColor="#ffd84a" />
      <stop offset="1" stopColor="#f08a24" />
    </linearGradient>
  </defs>
);

type CharProps = { expr?: Expression; heart?: boolean; blink?: boolean; arms?: boolean; demon?: boolean };

// `demon`: Tanjiro turned demon — red slit eyes, a horn by the scar, veins, fangs.
export const Tanjiro: React.FC<CharProps> = ({ expr = "determined", heart = true, blink = false, arms = true, demon = false }) => (
  <g>
    <Defs />
    {arms && <Arms />}
    <Legs wraps="#f2efe6" />
    <Uniform />
    <Haori fill="url(#check)" />
    <Katana
      guard={
        <g>
          <rect x={-16} y={-16} width={32} height={32} rx={6} fill="#1a1a1a" stroke="#5b5b5b" strokeWidth={3} />
        </g>
      }
    />
    <Head>
      {/* swept, spiky burgundy hair with red tips */}
      <path
        d="M52,220 C42,90 140,36 200,36 C272,36 360,92 348,220 L328,165 L300,186 L278,132 L246,170 L222,122 L196,166 L168,124 L142,170 L112,136 L92,190 L74,160 Z"
        fill="url(#tanHair)"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      {/* flame-shaped scar on his left forehead */}
      <path d="M238,176 q10,-22 26,-18 q-6,6 4,12 q12,-2 18,-14 q4,18 -14,26 q-20,6 -34,-6 z" fill="#b8352b" />
      {/* hanafuda earrings: white tile, red sun */}
      {[34, 346].map((x) => (
        <g key={x}>
          <rect x={x} y={234} width={22} height={44} fill="#f5f0e0" stroke={INK} strokeWidth={4} />
          <circle cx={x + 11} cy={250} r={7} fill="#d93a2b" />
          <path d={`M${x + 3},266 L${x + 19},266 M${x + 3},272 L${x + 19},272`} stroke={INK} strokeWidth={2} />
        </g>
      ))}
      {demon && (
        <g>
          {/* horn growing out of the scar */}
          <path d="M240,150 L268,58 L284,146 Z" fill="#efe4d0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          {/* veins over the forehead and left cheek */}
          <g stroke="#a3172c" strokeWidth={5} fill="none" strokeLinecap="round">
            <path d="M292,178 q14,10 10,28 q-2,14 12,24 M304,206 q14,-2 22,8" />
            <path d="M108,236 q-14,14 -6,32 q6,12 -6,26 M104,268 q-14,4 -20,16" />
          </g>
        </g>
      )}
      <Face expr={expr} blink={blink} fangs={demon} eye={demon ? { iris: "#e0304a", slit: true } : { iris: "#a33a2e" }} />
    </Head>
    {heart && <Heart />}
  </g>
);

export const Rengoku: React.FC<CharProps> = ({ expr = "bigsmile", heart = true, blink = false, arms = true }) => (
  <g>
    <Defs />
    {arms && <Arms />}
    <Legs wraps="#f2efe6" />
    <Uniform />
    <Haori
      fill="#fbf8f0"
      hem={
        <g strokeLinejoin="round">
          <g fill="#e8452c" stroke={INK} strokeWidth={5}>
            <path d="M87,610 L90,530 L108,572 L118,505 L138,575 L152,520 L172,610 Z" />
            <path d="M228,610 L248,520 L262,575 L282,505 L292,572 L310,530 L314,610 Z" />
          </g>
          <g fill="#ffb12a">
            <path d="M96,606 L100,566 L112,590 L120,552 L134,594 L146,566 L162,606 Z" />
            <path d="M238,606 L254,566 L266,594 L280,552 L288,590 L300,566 L304,606 Z" />
          </g>
        </g>
      }
    />
    <Katana
      hilt="#e9e1c9"
      guard={
        <g fill="#ff7a1f" stroke={INK} strokeWidth={3}>
          <path d="M-20,0 Q-22,-14 -10,-20 Q-12,-8 0,-22 Q4,-8 12,-20 Q22,-10 20,0 Q22,12 10,20 Q4,8 0,22 Q-6,8 -12,20 Q-24,12 -20,0 Z" />
        </g>
      }
    />
    {/* flame mane behind the head: red tips, yellow roots */}
    <path
      d="M30,230 L-5,115 L58,148 L36,30 L112,92 L116,-35 L180,62 L212,-55 L246,62 L304,-30 L298,92 L372,38 L346,148 L408,115 L372,230 Z"
      fill="url(#renHairOuter)"
      stroke={INK}
      strokeWidth={STROKE}
      strokeLinejoin="round"
    />
    <Head>
      <path
        d="M56,196 C66,86 140,56 200,56 C266,56 336,86 344,196 L312,140 L288,162 L258,116 L228,152 L200,106 L172,152 L142,116 L112,162 L88,140 Z"
        fill="url(#renBangs)"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      {/* forked thick brows */}
      <path d="M126,176 L186,184 M140,168 L160,160 M274,176 L214,184 M260,168 L240,160" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {/* wide eyes: gold iris with a red rim, no pupil */}
      <Face expr={expr} blink={blink} eye={{ iris: "#ffcf33", ring: "#e2321f", pupil: false }} />
    </Head>
    {heart && <Heart y={-120} />}
  </g>
);

export const Akaza: React.FC<CharProps> = ({ expr = "grin", blink = false, arms = true }) => (
  <g>
    <Defs />
    {arms && <Arms color="#f0dfe3" />}
    {/* blue tattoo bands on the arms */}
    <g stroke="#2a52c9" strokeWidth={5} strokeLinecap="round">
      <path d="M93,425 L108,432 M83,455 L98,462 M74,485 L89,492 M307,425 L292,432 M317,455 L302,462 M326,485 L311,492" />
    </g>
    <Legs pants="#ece7dc" feet="#f0dfe3" />
    <g stroke="#2a52c9" strokeWidth={4}>
      <path d="M140,758 L150,746 M260,758 L250,746" />
    </g>
    {/* bare pale torso with blue line tattoos */}
    <rect x={110} y={330} width={180} height={270} rx={40} fill="#f0dfe3" stroke={INK} strokeWidth={STROKE} />
    <g stroke="#2a52c9" strokeWidth={7} strokeLinecap="round" fill="none">
      <path d="M128,385 L272,385 M128,420 L272,420 M136,455 L264,455 M146,490 L254,490" />
    </g>
    {/* dark sash */}
    <rect x={112} y={520} width={176} height={22} fill="#2b2f5a" stroke={INK} strokeWidth={4} />
    {/* short open magenta jacket */}
    <path d="M118,335 Q96,345 94,420 L100,520 L150,520 L150,345 Z" fill="#b8306a" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
    <path d="M282,335 Q304,345 306,420 L300,520 L250,520 L250,345 Z" fill="#b8306a" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
    <Head fill="#f0dfe3">
      {/* short spiky pink hair */}
      <path
        d="M55,198 C48,92 140,44 200,44 C266,44 352,92 345,198 L332,136 L304,166 L288,104 L254,150 L232,90 L200,140 L168,90 L146,150 L112,104 L96,166 L68,136 Z"
        fill="#f28fb8"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      {/* face tattoos: forehead, under the eyes, chin */}
      <g stroke="#2a52c9" strokeWidth={6} strokeLinecap="round">
        <path d="M200,142 L200,168 M188,150 L188,166 M212,150 L212,166" />
        <path d="M138,244 L134,300 M262,244 L266,300 M120,240 L114,282 M280,240 L286,282" />
        <path d="M184,300 L216,300" />
      </g>
      {/* gold eyes with slit pupils */}
      <Face expr={expr} blink={blink} eye={{ iris: "#e8b81c", pupil: false }} />
      {!blink && <path d="M158,202 L158,226 M242,202 L242,226" stroke={INK} strokeWidth={4} />}
    </Head>
  </g>
);

export const Zenitsu: React.FC<CharProps> = ({ expr = "scared", heart = true, blink = false, arms = true }) => (
  <g>
    <Defs />
    {arms && <Arms />}
    <Legs wraps="#f2efe6" />
    <Uniform />
    <Haori fill="url(#zenG)" />
    <g>
      <path d="M118,335 Q95,340 92,420 L86,610 L172,610 L162,345 Z" fill="url(#tri)" />
      <path d="M282,335 Q305,340 308,420 L314,610 L228,610 L238,345 Z" fill="url(#tri)" />
    </g>
    <Katana
      guard={<rect x={-14} y={-14} width={28} height={28} rx={4} fill="#d9b23a" stroke={INK} strokeWidth={3} />}
    />
    <Head>
      <path
        d="M52,215 C45,88 140,36 200,36 C270,36 358,88 348,215 L332,150 L306,172 L288,122 L254,162 L232,112 L200,156 L168,112 L146,162 L112,122 L94,172 L68,150 Z"
        fill="url(#zenHair)"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <Face expr={expr} blink={blink} eye={{ iris: "#c98a2a" }} />
    </Head>
    {heart && <Heart />}
  </g>
);

const SawBlade: React.FC<{ flip?: boolean }> = ({ flip }) => (
  <g transform={flip ? "translate(400 0) scale(-1 1)" : undefined}>
    <path
      d="M52,520 L-40,330 L-30,352 L-48,350 L-20,380 L-38,380 L-8,410 L-26,412 L6,440 L-12,444 L22,470 L4,476 L40,500 Z"
      fill="#a9b1bd"
      stroke={INK}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <path d="M60,540 L48,512" stroke={INK} strokeWidth={14} strokeLinecap="round" />
  </g>
);

export const Inosuke: React.FC<CharProps> = ({ heart = true }) => (
  <g>
    <Defs />
    <SawBlade />
    <SawBlade flip />
    <Arms color="#e9c9a6" />
    <Legs pants="#2c3350" wraps="#9aa1ad" />
    {/* bare muscular torso */}
    <rect x={110} y={330} width={180} height={200} rx={40} fill="#efcfab" stroke={INK} strokeWidth={STROKE} />
    <path d="M150,390 Q172,404 196,390 M204,390 Q228,404 250,390 M200,420 L200,490 M168,440 L232,440 M170,468 L230,468" stroke="#c59a72" strokeWidth={5} fill="none" strokeLinecap="round" />
    {/* fur pelt skirt */}
    <path d="M102,505 L298,505 L314,615 L86,615 Z" fill="url(#pelt)" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
    {/* boar mask */}
    <path d="M70,125 L38,15 L138,78 Z" fill="#6f7686" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
    <path d="M330,125 L362,15 L262,78 Z" fill="#6f7686" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
    <Head fill="url(#fur)">
      {/* hollow blue-grey eyes */}
      <ellipse cx={148} cy={168} rx={26} ry={18} fill="#1d2230" stroke={INK} strokeWidth={4} />
      <ellipse cx={252} cy={168} rx={26} ry={18} fill="#1d2230" stroke={INK} strokeWidth={4} />
      <circle cx={142} cy={164} r={6} fill="#9fc3e6" />
      <circle cx={246} cy={164} r={6} fill="#9fc3e6" />
      {/* snout */}
      <ellipse cx={200} cy={258} rx={66} ry={48} fill="#d9b2aa" stroke={INK} strokeWidth={STROKE} />
      <ellipse cx={180} cy={258} rx={11} ry={17} fill={INK} />
      <ellipse cx={220} cy={258} rx={11} ry={17} fill={INK} />
      {/* tusks */}
      <path d="M138,300 l-16,34 l26,-12 Z M262,300 l16,34 l-26,-12 Z" fill="#fffdf2" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </Head>
    {heart && <Heart y={-60} />}
  </g>
);

// Kibutsuji Muzan in his Asakusa look: white fedora, black suit, wavy black
// hair, plum-red slit eyes.
export const Muzan: React.FC<CharProps> = ({ expr = "smirk", blink = false, arms = true }) => (
  <g>
    <Defs />
    {arms && <Arms />}
    <Legs pants="#202028" />
    {/* black suit, white shirt, dark red tie */}
    <rect x={110} y={330} width={180} height={280} rx={36} fill="#1d1d24" stroke={INK} strokeWidth={STROKE} />
    <path d="M162,336 L200,430 L238,336 Z" fill="#f4f1ea" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M193,350 L207,350 L211,420 L200,436 L189,420 Z" fill="#7a1426" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M162,336 L190,470 M238,336 L210,470" stroke="#3a3a46" strokeWidth={6} />
    <circle cx={200} cy={500} r={6} fill="#3a3a46" />
    {/* wavy hair curling out from under the hat */}
    <path
      d="M48,240 q-22,-30 0,-56 q-18,-30 10,-50 L342,134 q28,20 10,50 q22,26 0,56 q14,30 -14,44 L62,284 q-28,-14 -14,-44 Z"
      fill="#16141a"
      stroke={INK}
      strokeWidth={STROKE}
      strokeLinejoin="round"
    />
    <Head fill="#f6ede8">
      <path
        d="M58,190 C70,110 140,84 200,84 C262,84 330,110 342,190 Q300,150 262,160 Q232,126 200,150 Q168,126 136,160 Q100,150 58,190 Z"
        fill="#16141a"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <Face expr={expr} blink={blink} eye={{ iris: "#c4224a", slit: true }} />
    </Head>
    {/* white fedora */}
    <ellipse cx={200} cy={92} rx={196} ry={34} fill="#f4f1ea" stroke={INK} strokeWidth={STROKE} />
    <path d="M86,92 C86,-10 120,-34 200,-34 C280,-34 314,-10 314,92 Z" fill="#f4f1ea" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
    <path d="M90,58 L310,58 L313,90 L87,90 Z" fill="#1d1d24" />
    <path d="M150,-24 Q200,-4 250,-24" fill="none" stroke="#c9c4b8" strokeWidth={5} />
  </g>
);

// Nezuko as a human girl (no bamboo muzzle here: Muzan never turned her).
// `slayer`: in the corps uniform with her kimono worn as a haori and a sword.
export const Nezuko: React.FC<CharProps & { slayer?: boolean }> = ({
  expr = "neutral",
  blink = false,
  arms = true,
  slayer = false,
}) => (
  <g>
    <Defs />
    {/* long hair falling behind her back */}
    <path
      d="M58,200 C40,330 60,470 80,560 L130,540 L150,575 L200,548 L250,575 L270,540 L320,560 C340,470 360,330 342,200 Z"
      fill="url(#nezHair)"
      stroke={INK}
      strokeWidth={STROKE}
      strokeLinejoin="round"
    />
    {arms && <Arms />}
    <Legs feet="#141414" />
    {slayer ? (
      <>
        <Uniform />
        <Haori fill="url(#asanoha)" />
        <Katana
          sheath="#3a1f2a"
          guard={<circle r={16} fill="#f2a0b6" stroke={INK} strokeWidth={3} />}
        />
      </>
    ) : (
      <>
        {/* pink asanoha kimono to the shins, dark haori, red obi */}
        <path d="M112,340 Q110,330 140,328 L260,328 Q290,330 288,340 L300,650 L100,650 Z" fill="url(#asanoha)" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
        <path d="M170,330 L200,380 L230,330" fill="none" stroke="#fbe1e8" strokeWidth={6} />
        <Haori fill="#4a2a24" />
        <rect x={112} y={470} width={176} height={46} fill="#d9452f" stroke={INK} strokeWidth={5} />
        <path d="M112,494 L288,494" stroke="#f2e6c8" strokeWidth={6} />
      </>
    )}
    <Head>
      {/* straight bangs */}
      <path
        d="M54,206 C50,96 136,48 200,48 C266,48 352,96 346,206 L326,150 L298,170 L282,122 L250,158 L228,112 L200,152 L172,112 L150,158 L118,122 L102,170 L74,150 Z"
        fill="url(#nezHair)"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      {/* pink ribbon on the left side */}
      <g transform="translate(318 78) rotate(20)" stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <path d="M0,0 L-46,-26 L-40,24 Z M0,0 L46,-26 L40,24 Z" fill="#f07aa0" />
        <circle r={11} fill="#f07aa0" />
      </g>
      <Face expr={expr} blink={blink} eye={{ iris: "#e85a9a" }} />
    </Head>
  </g>
);

// Tomioka Giyu: half plain maroon, half tortoiseshell haori, low ponytail,
// calm dark-blue eyes.
export const Giyu: React.FC<CharProps> = ({ expr = "neutral", blink = false, arms = true }) => (
  <g>
    <Defs />
    {/* spiky ponytail behind the head */}
    <path d="M300,250 L360,300 L330,312 L372,360 L326,354 L344,410 L296,360 Z" fill="#141418" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
    {arms && <Arms />}
    <Legs wraps="#f2efe6" />
    <Uniform />
    <path d="M118,335 Q95,340 92,420 L86,610 L172,610 L162,345 Z" fill="#7b2333" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
    <path d="M282,335 Q305,340 308,420 L314,610 L228,610 L238,345 Z" fill="url(#kikko)" stroke={INK} strokeWidth={STROKE} strokeLinejoin="round" />
    <Katana guard={<rect x={-15} y={-15} width={30} height={30} rx={8} fill="#2a2f3a" stroke="#6a7080" strokeWidth={3} />} />
    <Head>
      {/* messy black hair */}
      <path
        d="M50,214 C40,90 136,40 200,40 C270,40 360,90 350,214 L336,156 L314,186 L300,128 L266,166 L248,110 L214,160 L196,104 L170,160 L146,112 L124,170 L100,124 L88,184 L66,150 Z"
        fill="#141418"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <Face expr={expr} blink={blink} eye={{ iris: "#2b4f9e" }} />
    </Head>
  </g>
);
