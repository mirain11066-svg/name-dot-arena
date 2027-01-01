// Ultra-fine pixel-art character renderer. A character is composed from
// layered pixel maps (back / body / hair / headgear / weapon) on a 30x36
// grid; each map character resolves to a shaded palette color derived from
// the character's appearance, so every name produces a distinct detailed
// sprite. Rendered as SVG rects with pixelated scaling.

// 高田健志's illustration is the bead-style dot picture the user
// sent (59x89, background made transparent), used as-is.
import takadaImg from "./assets/takada-sprite.png";

// はんじょう's illustration is likewise the bead-style dot
// picture the user sent (a tight face shot, used as-is).
import hanjouImg from "./assets/hanjou-sprite.png";

// Full-card illustrations for every fixed character: generated
// dot-art scenes in which the character stands in a place that
// fits them — ジバニャン at a crosswalk, ウィスパー before the
// Yo-kai Gasha on Mt. Wildwood, ノクティス on the Galdin Quay
// pier, ルザミーネ in the Aether Paradise conservation area
// with Nihilego drifting around her, and so on. Each picture is
// a complete opaque scene at the card's own 5:7 ratio, painted
// full-bleed on the card face (see FULL_CARD_ART usage in
// card.tsx): nothing is transparent, nothing is colour-keyed,
// so a character's own black or purple pixels can never be
// eaten and no background colour can survive as a fringe — the
// failures that plagued the old transparent cut-outs. The two
// streamer portraits the user supplied （高田健志 / もこう) keep
// every one of their pixels: their cut-outs are composited over
// a generated streaming-room background, so only the formerly
// transparent surroundings gained a scene. The code-authored
// pixel maps below still serve the small battle pop-ups and the
// summon materialisation, where a cut-out silhouette is wanted.

// カード絵（FULL_CARD_ART / ITEM_ART）は作品ごとに
// client/src/art/ 配下へ分けてある。対戦・コレクションでは
// art/index.ts が全作品を読み込むため、どの作品の絵も
// 常に対戦に反映される。
// Outside Muse (GitHub Pages) the illustration files can be
// hosted elsewhere (config.js artBase — see nda-config.ts);
// when set, every art src is rewritten to that host. Inside
// Muse artBase is never set and the bundled files are used
// exactly as before.
import { FULL_CARD_ART as BUNDLED_FULL_CARD_ART, ITEM_ART as BUNDLED_ITEM_ART } from "./art/index";
import { artUrl, ndaConfig } from "./nda-config";

type ArtEntry = { src: string; objectPosition: string };

function hostedArt(table: Record<string, ArtEntry>): Record<string, ArtEntry> {
  if (!ndaConfig().artBase) return table;
  return new Proxy(table, {
    get(target, prop, receiver) {
      const entry = Reflect.get(target, prop, receiver) as ArtEntry | undefined;
      return entry ? { ...entry, src: artUrl(entry.src) } : entry;
    },
  });
}

export const FULL_CARD_ART: Record<string, ArtEntry> = hostedArt(BUNDLED_FULL_CARD_ART);
export const ITEM_ART: Record<string, ArtEntry> = hostedArt(BUNDLED_ITEM_ART);

export type BodyForm =
  | "humanoid"
  | "slime"
  | "dragon"
  | "beast"
  | "bird"
  | "serpent"
  | "golem"
  | "ghost";

export interface Appearance {
  species?: string;
  form?: string; // body shape; absent or "humanoid" = the humanoid layers
  skin: string;
  hairStyle: number;
  hair: string;
  primary: string;
  secondary: string;
  accent: string;
  headgear: string;
  weapon: string;
  back: string;
  eye: string;
  gender?: "male" | "female"; // nda-first-gender-v1
  customArtInstruction?: string; // nda-orica-custom-art-v1 初回オリカだけ・イラスト指示
  originalForced?: boolean;
}

function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * f)));
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * f)));
  const b = Math.min(255, Math.max(0, Math.round((n & 255) * f)));
  return `rgb(${r},${g},${b})`;
}

type Palette = Record<string, string>;

function buildPalette(a: Appearance): Palette {
  return {
    k: "#17122b",
    s: a.skin,
    S: shade(a.skin, 1.18),
    "1": shade(a.skin, 0.78),
    h: a.hair,
    H: shade(a.hair, 1.35),
    "2": shade(a.hair, 0.7),
    p: a.primary,
    P: shade(a.primary, 1.3),
    "3": shade(a.primary, 0.68),
    q: a.secondary,
    Q: shade(a.secondary, 1.3),
    "4": shade(a.secondary, 0.68),
    m: "#9aa3b8",
    M: "#d7dce8",
    "5": "#6b7387",
    a: a.accent,
    A: shade(a.accent, 1.45),
    "6": shade(a.accent, 0.7),
    "7": shade(a.skin, 0.55),
    "8": shade(a.primary, 1.55),
    "9": shade(a.secondary, 1.5),
    "0": shade(a.accent, 1.25),
    e: a.eye,
    w: "#f4f6ff",
    r: "#e88aa0",
    b: "#33241a",
    B: "#57402c",
    g: "#e8c33a",
    G: "#f7e08a",
    n: "#ece2c8",
    N: "#cbbd97",
    y: "#f6cf2e",
    Y: "#ffe680",
    C: "#e23a2e",
    t: "#63b995",
    T: "#9adbbe",
    D: "#2f7d5a",
    L: "#6abe30",
  };
}

// Dedicated pixel map for Pikachu (30 wide x 36 tall canvas): long ears
// with black tips, red cheeks, and the lightning-bolt tail on its right.
const PIKACHU: string[] = [
  "kkk.......................kkk.",
  "kyyk......................kyyk",
  ".kyyk....................kyyk.",
  ".kyyyk..................kyyyk.",
  "..kyyyk................kyyyk..",
  "...kyyyk..............kyyyk...",
  "....kyyyk............kyyyk....",
  ".....kyyykkkkkkkkkkkyyyk......",
  "....kkyyyyyyyyyyyyyyyyyykk....",
  "....kyyyyyyyyyyyyyyyyyyyyyk...",
  "....kyyyyykkyyyyyykkyyyyyk....",
  "....kyyyyywkyyyyyywkyyyyyk....",
  "....kCCCyyyyyykyyyyyyyCCCk....",
  "....kCCyyyyyykyykyyyyyyCCk....",
  ".....kkyyyyyyyyyyyyyyyykk.....",
  "......kkyyyyyyyyyyyyyykk......",
  ".......kkyyyyyyyyyyyykk.kyyk..",
  "......kyykyyyyyyyyyyyykkyyyyk.",
  "......kyykyyyyyyyyyyyykkyyyyk.",
  ".......kkyyyyYYYYYYyyykkyyk...",
  ".......kkyyyyYYYYYYyyyykkyyk..",
  ".......kkyyyyYYYYYYyyykkyyyyk.",
  ".......kkyyyyYYYYYYyyykkyyyyk.",
  ".......kkyyyyYYYYYYyyykBBBkk..",
  "........kkyyyyyyyyyykk........",
  ".....kyyyyyk......kyyyyyk.....",
  ".....kkkkkkk......kkkkkkk.....",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Body layer, 24 wide x 34 tall. Head rows 2-10, torso 11-22, legs 23-33.
const BODY: string[] = [
  "........................",
  "........................",
  "......kkkkkkkkkkkk......",
  "....kksssssssssssskk....",
  "...kssSSSSSSSSSSSSssk...",
  "...ksSSssssssssssSSsk...",
  "...ksssweesssweessssk...",
  "...ksssweesssweessssk...",
  "...kssrssssddssssrssk...",
  "....kssssssssssssssk....",
  ".....kkssddddddsskk.....",
  ".......kss1111ssk.......",
  "....kkkppppppppppkkk....",
  "...kqqkppPPPPPPPPkqqk...",
  "..kqqqqkpPqqqqqqPpkq1k..",
  "..kqqqqkpPqaggaqPpkq1k..",
  "..k5mm5kpPqaggaqPpk51k..",
  "..k5mm5kpPqqqqqqPpk51k..",
  "..kqqqqkpPPPPPPPPpkq1k..",
  "...kqqkppppppppppkqqk...",
  "...ksskppkkkkkkppkssk...",
  "....kkkpkqggggggqkpk....",
  ".......kpkkgGGGGkpk.....",
  ".......k44kkkkkk44k.....",
  ".......k44k....k44k.....",
  ".......k44k....k44k.....",
  ".......k44k....k44k.....",
  ".......k44k....k44k.....",
  ".......kbbbk...kbbbk....",
  ".....kbbbbbk...kbbbbbk..",
  "....kbbbbbbbk.kbbbbbbbk.",
  "....kkkkkkkkk.kkkkkkkkk.",
  "........................",
  "........................",
];

const HAIR_STYLES: string[][] = [
  // 0: short
  [
    "........................",
    "......kkkkkkkkkkkk......",
    "....kkhhhhhhhhhhhhkk....",
    "...khHHhhhhhhhhhhHHhk...",
    "...khHhhhhhhhhhhhhHhk...",
    "...k2hh..........hh2k...",
    "...k2h............h2k...",
  ],
  // 1: long
  [
    "........................",
    "......kkkkkkkkkkkk......",
    "....kkhhhhhhhhhhhhkk....",
    "...khHHhhhhhhhhhhHHhk...",
    "..khHHhhhhhhhhhhhhHHhk..",
    "..kh2hh..........hh2hk..",
    "..kh2h............h2hk..",
    "..kh2h............h2hk..",
    "..kh2h............h2hk..",
    "..kh2h............h2hk..",
    "..kh2h............h2hk..",
    "..kh2h............h2hk..",
    "..kh2h............h2hk..",
    "..kh2hh..........hh2hk..",
    "..kh2hhh........hhh2hk..",
    "...k2hhh......hhh2k....",
    "....kkkk......kkkk......",
  ],
  // 2: twin tails
  [
    "........................",
    "......kkkkkkkkkkkk......",
    "....kkhhhhhhhhhhhhkk....",
    "..kkhHHhhhhhhhhhhHHhkk..",
    ".khhkhHhhhhhhhhhhHhkhhk.",
    ".khhk.kh..........hk.k..",
    ".khhk..k..........k..k..",
    ".khhk..k..........k..k..",
    ".khhk..k..........k..k..",
    ".khhk..k..........k..k..",
    ".khhk..k..........k..k..",
    ".khhk...k........k...k..",
    "..kk.....k......k...kk..",
    "..........kk....kk......",
  ],
  // 3: mohawk
  [
    ".........kkkkkk.........",
    "........khHHHHhk........",
    "........khHHHHhk........",
    "........khhhhhhk........",
    "........khhhhhhk........",
    ".........kkkkkk.........",
  ],
  // 4: ponytail
  [
    "........................",
    "......kkkkkkkkkkkk......",
    "....kkhhhhhhhhhhhhkk....",
    "...khHHhhhhhhhhhhHHhkkk.",
    "...khHhhhhhhhhhhhhHhkhhk",
    "...k2hh..........hh2khhk",
    "...k2h............h2khhk",
    ".....................khk",
    ".....................khk",
    "....................khhk",
    "....................khhk",
    "....................khhk",
    ".....................kk.",
  ],
  // 5: bob
  [
    "........................",
    "......kkkkkkkkkkkk......",
    "....kkhhhhhhhhhhhhkk....",
    "...khHHhhhhhhhhhhHHhk...",
    "...khHhhhhhhhhhhhhHhk...",
    "...kh2hh........hh2hk...",
    "...kh2h..........h2hk...",
    "...kh2h..........h2hk...",
    "...kh2h..........h2hk...",
    "....khhh........hhhk....",
    ".....kkkk......kkkk.....",
  ],
  // 6: spiky
  [
    "....k.k..kk..k.k........",
    "....khkhkhHHkhkhk.......",
    ".....khHHHHHHHHhk.......",
    "....kkhhhhhhhhhhkk......",
    "...khHHhhhhhhhhHHhk.....",
    "...k2hh..........hh2k...",
  ],
  // 7: curly / afro puffs
  [
    ".....kkk..kkk..kkk......",
    "....khHHkhHHHHkhHHk.....",
    "...khHHHHHHHHHHHHHhk....",
    "...khHHhhhhhhhhHHHhk....",
    "....kkhh........hhkk....",
  ],
  // 8: long straight with hime cut
  [
    "........................",
    "......kkkkkkkkkkkk......",
    "....kkhhhhhhhhhhhhkk....",
    "...khHHhhhhhhhhhhHHhk...",
    "..khHHhhhhhhhhhhhhHHhk..",
    "..kh2hhhhhhhhhhhhhh2hk..",
    "..kh2h............h2hk..",
    "..kh2h............h2hk..",
    "..kh2h............h2hk..",
    "..kh2h............h2hk..",
    "..kh2hh..........hh2hk..",
    "..kh2hhhh......hhhh2hk..",
    "...kkkk........kkkk.....",
  ],
  // 9: bun / topknot
  [
    "...........kkk..........",
    "..........khHHk.........",
    "...........kkk..........",
    "......kkkkkkkkkkkk......",
    "....kkhhhhhhhhhhhhkk....",
    "...khHHhhhhhhhhhhHHhk...",
    "...k2hh..........hh2k...",
  ],
];

const HEADGEAR: Record<string, string[]> = {
  helmet: [
    "........................",
    "......kkkkkkkkkkkk......",
    "....kkmmmmmmmmmmmmkk....",
    "...kmMMmmmmmmmmmmMMmk...",
    "...kmMmmmmmmmmmmmmMmk...",
    "...k5mm....aa....mm5k...",
    "...k5m.....aa.....m5k...",
    "...k5m.....mm.....m5k...",
    "...k5m.....mm.....m5k...",
    "....km.....mm....mk....",
  ],
  horned: [
    "...kk................kk.",
    "..knnNk............knNnk",
    "..knNNnk..........knNNk.",
    "...knnkkkkkkkkkkkkknk...",
    "....kkmmmmmmmmmmmmkk....",
    "...kmMMmmmmmmmmmmMMmk...",
    "...kmMmmmmmmmmmmmmMmk...",
    "...k5mm....aa....mm5k...",
    "...k5m.....mm.....m5k...",
    "...k5m.....mm.....m5k...",
    "....km.....mm....mk....",
  ],
  hood: [
    "........................",
    "......kkkkkkkkkkkk......",
    "....kk333333333333kk....",
    "...k33PPPPPPPPPPPP33k...",
    "...k3PPppppppppppPP3k...",
    "...k3Pp..........pP3k...",
    "...k3p............p3k...",
    "...k3p............p3k...",
    "...k3p............p3k...",
    "....k3............3k....",
    "....kk............kk....",
  ],
  hat: [
    "..........kkk...........",
    ".........kppppk.........",
    "........kpppppk.........",
    "........kppPpppk........",
    ".......kpppPpppk........",
    "..kkkkkqqqqqqqqqkkkkk...",
    ".kqqqqqqqqqqqqqqqqqqqk..",
    ".k44444444444444444444k.",
    "..kkkkkkkkkkkkkkkkkkkk..",
  ],
  crown: [
    "........................",
    ".....kgk.kggk.kgk.......",
    ".....kggkkgGGkkggk......",
    "......kgGGGGGGGGgk......",
    "......kgGgaGGgaGGk......",
    ".......kkkkkkkkkk.......",
  ],
  circlet: [
    "........................",
    "........................",
    "........................",
    "...kggggggggggggggggk...",
    "...kgGGGGGgaaGGGGGGgk...",
    "....kkkkkkkaakkkkkkk....",
  ],
  mask: [
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "...k444444444444444k....",
    "...k4qqqqqqqqqqqqq4k....",
    "...k4qq4qqqqqq4qqq4k....",
    "....k44qqqqqqqq44k......",
    ".....kkk444444kkk.......",
  ],
  ears: [
    "...kk................kk.",
    "..kppk..............kppk",
    "..kpPpk............kpPpk",
    "...kppkkkkkkkkkkkkkppk..",
    "....kkkkkkkkkkkkkkkkk...",
  ],
  antenna: [
    "...........kaak.........",
    "..........kaAAak........",
    "...........kaak.........",
    "............kk..........",
    "............kk..........",
  ],
  flower: [
    "........................",
    ".....krrrrk.............",
    "....krggggrk............",
    ".....krrrrk.............",
    "........................",
  ],
  ribbon: [
    "........................",
    "....krrk....krrk........",
    "....krrrrkkkrrrrk.......",
    ".....krrrraarrrk........",
    ".......kkkkkkkk.........",
  ],
};

// Weapon layers drawn on the full 30x36 canvas.
const WEAPONS: Record<string, { dx: number; dy: number; map: string[] }> = {
  sword: {
    dx: 24, dy: 12,
    map: [
      ".kk...",
      "kMMk..",
      "kMMk..",
      "kMMk..",
      "kMMk..",
      "kMMk..",
      "kMMk..",
      "kMMk..",
      "kggk..",
      ".kk...",
      ".bk...",
      "kbBk..",
      ".kk...",
    ],
  },
  greatsword: {
    dx: 23, dy: 6,
    map: [
      "..kkk...",
      ".kMMMk..",
      ".kMMak..",
      ".kMMak..",
      ".kMMak..",
      ".kMMak..",
      ".kMMak..",
      ".kMMak..",
      ".kMMak..",
      ".kMMak..",
      ".kMMak..",
      ".kMMak..",
      "kkggggkk",
      "...bk...",
      "..kbBk..",
      "...kk...",
    ],
  },
  staff: {
    dx: 24, dy: 2,
    map: [
      ".kaak.",
      "kaAAak",
      "kaAAak",
      ".kaak.",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
      "..bk..",
    ],
  },
  bow: {
    dx: 23, dy: 8,
    map: [
      "...kkk..",
      "..kbbbk.",
      ".kb...bk",
      ".kb....k",
      "kb.....k",
      "kb.....k",
      "kb.....k",
      "kb..a..k",
      "kb.....k",
      "kb.....k",
      "kb.....k",
      ".kb....k",
      ".kb...bk",
      "..kbbbk.",
      "...kkk..",
    ],
  },
  dagger: {
    dx: 24, dy: 16,
    map: [
      "kMMk..",
      "kMMk..",
      "kMMk..",
      "kggk..",
      ".bk...",
      "kbBk..",
      ".kk...",
    ],
  },
  spear: {
    dx: 25, dy: 1,
    map: [
      ".kk.",
      "kMMk",
      "kMMk",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
      ".bk.",
    ],
  },
  mace: {
    dx: 23, dy: 10,
    map: [
      ".kmmk...",
      "kmMMmk..",
      "kmMaMk..",
      "kmMMmk..",
      ".kmmk...",
      "..bk....",
      "..bk....",
      "..bk....",
      "..bk....",
      "..bk....",
      "..bk....",
    ],
  },
  flask: {
    dx: 23, dy: 15,
    map: [
      "...kk...",
      "...bk...",
      "..kbBk..",
      ".kkaakk.",
      "kaAAAAak",
      "kaAAAAak",
      "kaAAAAak",
      ".kaaaak.",
      "..kkkk..",
    ],
  },
};

const BACKS: Record<string, { dx: number; dy: number; map: string[] }> = {
  cape: {
    dx: 2, dy: 10,
    map: [
      "..kkkkkkkkkkkkkkkkkkkkkk..",
      ".k4444444444444444444444k.",
      ".k4qqqqqqqqqqqqqqqqqqqq4k.",
      ".k4qqqqqqqqqqqqqqqqqqqq4k.",
      ".k4qqqqqqqqqqqqqqqqqqqq4k.",
      ".k4qqqqqqqqqqqqqqqqqqqq4k.",
      ".k4qqqqqqqqqqqqqqqqqqqq4k.",
      ".k4qqqqqqqqqqqqqqqqqqqq4k.",
      ".k4qqqqqqqqqqqqqqqqqqqq4k.",
      ".k4qqqqqqqqqqqqqqqqqqqq4k.",
      ".k4qqqqqqqqqqqqqqqqqqqq4k.",
      ".k4qqqqqqqqqqqqqqqqqqqq4k.",
      ".k4qqqqqqqqqqqqqqqqqqqq4k.",
      "..k4qqqqqqqqqqqqqqqqqq4k..",
      "..k44qqqqqqqqqqqqqqqq44k..",
      "...k444444444444444444k...",
      "....kkkkkkkkkkkkkkkkkk....",
    ],
  },
  wings: {
    dx: 0, dy: 5,
    map: [
      ".kk......................kk.",
      "kwwk....................kwwk",
      "kwwwk..................kwwwk",
      ".kwwwk................kwwwk.",
      ".kwwwwk..............kwwwwk.",
      "..kwwwwk............kwwwwk..",
      "..kaaaawk..........kwaaaak..",
      "...kaaaawk........kwaaaak...",
      "...kwwwwk..........kwwwwk...",
      "....kwwwk..........kwwwk....",
      "....kwwk............kwwk....",
      ".....kk..............kk.....",
    ],
  },
};

// Dedicated pixel map for Satoshi (30 wide x 36 tall canvas): red-and-
// white cap, black hair, blue jacket with gold trim, green gloves and
// red sneakers. Palette keys come from the appearance (hair = black,
// primary = jacket blue, secondary = pants, accent = glove green) plus
// the fixed C (red) / w (white) / g (gold) entries.
const SATOSHI: string[] = [
  "..............................",
  "..............................",
  ".......kkkkkkkkkkkkkkkk.......",
  ".....kkCCCCCCCCCCCCCCCCkk.....",
  "....kCCCCCCwwwwwwwwCCCCCCk....",
  "....kCCCCCwwwwwwwwwwCCCCCk....",
  "...kCCCCCCCCCCCCCCCCCCCCCCk...",
  ".....kkhhsssssssssshhkk.......",
  "....khhsssssssssssssshhsk.....",
  "....khhsssskksssskksssssk.....",
  "....khhsssswksssswksssssk.....",
  "....khhBBssssssssssssBBsk.....",
  "....khhssssssskkssssssssk.....",
  ".....kksssssssssssssskk.......",
  ".......kksswwwwwwsskk.........",
  "....kkkppppppppppppppkkk......",
  ".....kpppppkkkkppppppkk.......",
  "....kppkppppppggppppppkppk....",
  "....kppkppppppppppppppkppk....",
  "....kppkppppppppppppppkppk....",
  "....kppkppppppkkppppppkppk....",
  "....kppkbbbbbbggbbbbbbkppk....",
  "....kaakqqqqqqqqqqqqqqkaak....",
  "....kaakqqqqqkkkqqqqqkaak.....",
  ".....kkkqqqqqkkkqqqqqkkk......",
  ".......kqqqk...kqqqk..........",
  ".......kqqqk...kqqqk..........",
  ".......kqqqk...kqqqk..........",
  ".......kqqqk...kqqqk..........",
  "......kCCCCk...kCCCCk.........",
  "......kwwwwk...kwwwwk.........",
  "......kkkkkk...kkkkkk.........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Bulbasaur (30 wide x 36 tall canvas): the
// green bulb on its back, pointed ears, red eyes and dark-green spots.
// Palette keys: t/T body greens, D dark green, L bulb green, C red eyes.
const BULBASAUR: string[] = [
  "..............................",
  "..............................",
  "..............................",
  ".............kkkk.............",
  "...........kkLLLLkk...........",
  "..........kLLLLLLLLk..........",
  ".........kLLLLLLLLLLk.........",
  ".........kLDLLLLLDLk..........",
  "...........kkDDDDkk...........",
  ".....kk..................kk...",
  "....kttk..............kttk....",
  "....kttkkkkkkkkkkkkkkkkttk....",
  "....kttttttttttttttttttttk....",
  "....kttDDttttttttttttDDttk....",
  "....kttttCCCttttttCCCttttk....",
  "....kttttwCCttttttwCCttttk....",
  "....ktttttttttkktttttttttk....",
  "....kttttkkkkkkkkkkkkttttk....",
  "....ktttttTTTTTTTTTTtttttk....",
  ".....kkttttttttttttttkk.......",
  "....kttttttttttttttttttttk....",
  "....ktDDttttttttttttttDDtk....",
  "....kttttttttttttttttttttk....",
  "....kkttttttttttttttttttkk....",
  "......kttttk....kttttk........",
  "......ktktk......ktktk........",
  "......kkkkk......kkkkk........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Ivysaur (30x36): Bulbasaur's shape grown
// larger, with a pink bud (accent) swelling on its back and dark
// spots (primary shade) across its body. Red eyes like its seed.
const IVYSAUR: string[] = [
  "..............................",
  "..............................",
  "..............................",
  ".............kkkk.............",
  "...........kkaaaakk...........",
  "..........kaaaaaaaaak.........",
  ".........kaaAAAAAAaak.........",
  ".........kaaaaaaaaaaaak.......",
  "..........kkaaaaaakk..........",
  ".....kk....kkkkkkkk....kk.....",
  "....kppk..kppppppppk..kppk....",
  "....kppppppppppppppppppppk....",
  "....kpp33pppppppppppp33ppk....",
  "....kppppCCCppppppCCCppppk....",
  "....kppppwCCppppppwCCppppk....",
  "....kpppppppkkkkkkpppppppk....",
  "....kppppppkkkkkkkkppppppk....",
  ".....kkppppppppppppppkk.......",
  "....kppppppppppppppppppppk....",
  "....kp33pppppppppppppp33pk....",
  "....kppppppppppppppppppppk....",
  "....kkppppppppppppppppppkk....",
  "......kppppk....kppppk........",
  "......kpkpk......kpkpk........",
  "......kkkkk......kkkkk........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Venusaur (30x36): the family's final
// form — a huge flower (accent petals, gold heart) blooming over a
// broad, heavy body.
const VENUSAUR: string[] = [
  "..............................",
  ".....kkkkkkkkkkkkkkkkkkk......",
  "...kkaaaaaaaaaaaaaaaaaaaakk...",
  "..kaaaaakkkkkkkkkkkkkaaaaak...",
  "..kaaaakkyyyyyyyyyyykkaaaak...",
  "..kaaaaaaaaaaaaaaaaaaaaaaaak..",
  "...kkkkkkkkkkkkkkkkkkkkkk.....",
  "....kk..kkppppppppppkk..kk....",
  "...kppk.kppppppppppppk.kppk...",
  "...kppppppppppppppppppppppk...",
  "...kpp33pppppppppppppp33ppk...",
  "...kppppCCCppppppppCCCppppk...",
  "...kppppwCCppppppppwCCppppk...",
  "...kpppppppkkkkkkkkpppppppk...",
  "....kkppppppppppppppppppkk....",
  "..kppppppppppppppppppppppppk..",
  "..kp33pppppppppppppppp33pk....",
  "..kppppppppppppppppppppppppk..",
  "...kkppppppppppppppppppppkk...",
  ".....kppppk......kppppk.......",
  ".....kpkpk........kpkpk.......",
  ".....kkkkk........kkkkk.......",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Charmander (30x36): round orange head,
// cream belly (secondary), little arms and a tail whose tip carries
// the flame (red heart in gold).
const CHARMANDER: string[] = [
  "..............................",
  "..............................",
  ".........kkkkkkkkkk...........",
  ".......kkppppppppppkk.........",
  "......kppppppppppppppk........",
  "......kppppppppppppppk........",
  "......kppkkppppppkkppk........",
  "......kppwkppppppwkppk........",
  "......kpppppkppkpppppk........",
  ".......kkppppppppppkk.........",
  "........kkppppppppkk..........",
  "....kk..kppppqqppppk..kk......",
  "...kppk.kppppqqppppk.kppk.....",
  "...kppk.kppppqqppppk.kppk.....",
  "....kk..kppppqqppppk..kkk.....",
  "........kppppqqppppk..kyyk....",
  "........kppppqqppppk.kYyyyYk..",
  ".........kkppqqppkk..kYCYk....",
  "........kpppk..kpppk..kkkk....",
  ".......kppppk..kppppk.........",
  ".......kkkkkk..kkkkkk.........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Charmeleon (30x36): deeper red, a single
// horn sweeping back from its head, white claws and a hotter tail
// flame.
const CHARMELEON: string[] = [
  "..........kk..................",
  ".........kppk.................",
  "........kppppk................",
  ".......kkppppppkkk............",
  "......kppppppppppppk..........",
  "......kppppppppppppppk........",
  "......kppkkkppppkkkppk........",
  "......kppwkkppppwkkppk........",
  "......kpppppkkkkkkpppk........",
  ".......kkppppppppppkk.........",
  "........kkppppppppkk..........",
  "....kk..kppppqqppppk..kk......",
  "...kppk.kppppqqppppk.kppk.....",
  "...kwpk.kppppqqppppk.kwpk.....",
  "....kk..kppppqqppppk..kkk.....",
  "........kppppqqppppk..kyyk....",
  "........kppppqqppppk.kYyyyYk..",
  ".........kkppqqppkk..kYCYk....",
  "........kpppk..kpppk..kkkk....",
  ".......kppppk..kppppk.........",
  ".......kkkkkk..kkkkkk.........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Charizard (30x36): twin head horns, great
// wings (accent teal-green on the inner membrane), cream belly and
// a roaring tail flame.
const CHARIZARD: string[] = [
  "..............................",
  ".....kk..................kk...",
  "....kppk................kppk..",
  ".......kkppppppppppkk.........",
  "......kppppppppppppppk........",
  "......kppppppppppppppk........",
  "......kppkkppppppkkppk........",
  "......kppwkppppppwkppk........",
  "......kpppppkkkkpppppk........",
  ".......kkppppppppppkk.........",
  "..kk....kkppppppppkk....kk....",
  ".kaaak.kppppppppppppk.kaaak...",
  ".kaaak.kppppqqqqppppk.kaaak...",
  "..kaak.kppppqqqqppppk.kaak....",
  "..kaak.kppppqqqqppppk.kaak....",
  "...kk..kppppqqqqppppk...kyyk..",
  ".......kppppqqqqppppk..kYyyyYk",
  ".......kkpppqqqqpppk...kYCYk..",
  "......kppppk....kppppk..kkkk..",
  "......kppppk....kppppk........",
  "......kwwpwk....kwwpwk........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Squirtle (30x36): round blue head, cream belly (secondary) ringed by the brown shell rim (accent), little arms and feet.
const SQUIRTLE: string[] = [
  "..............................",
  "..............................",
  ".........kkkkkkkkkk...........",
  ".......kkppppppppppkk.........",
  "......kppppppppppppppk........",
  "......kppppppppppppppk........",
  "......kppkkppppppkkppk........",
  "......kppwkppppppwkppk........",
  "......kpppppkppkpppppk........",
  ".......kkppppppppppkk.........",
  ".........kkppppppkk...........",
  "....kk..kaaaaaaaaak..kk.......",
  "...kppk.kaqqqqqqqqak.kppk.....",
  "...kppk.kaqqqqqqqqak.kppk.....",
  "....kk..kaqqqqqqqqak..kk......",
  "........kaqqqqqqqqak..........",
  "........kaqqqqqqqqak..........",
  ".........kkaaaaakk............",
  "........kpppk..kpppk..........",
  ".......kppppk..kppppk.........",
  ".......kkkkkk..kkkkkk.........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Wartortle (30x36): deeper blue, fluffy white ear fins and the wavy white tail on its right, brown shell rim around the cream belly.
const WARTORTLE: string[] = [
  "..............................",
  "....kk................kk......",
  "...kwwk..............kwwk.....",
  "...kwwwkkkkkkkkkkkkwwwk.......",
  "....kkkkppppppppppkkkk........",
  "......kppppppppppppppk........",
  "......kppppppppppppppk........",
  "......kppkkppppppkkppk........",
  "......kppwkppppppwkppk........",
  "......kpppppkppkpppppk........",
  ".......kkppppppppppkk.........",
  ".........kkppppppkk...........",
  "....kk..kaaaaaaaaak..kk.......",
  "...kppk.kaqqqqqqqqak.kppk.....",
  "...kppk.kaqqqqqqqqak.kppk.....",
  "....kk..kaqqqqqqqqak..kk......",
  "........kaqqqqqqqqak.www......",
  "........kaqqqqqqqqak..ww......",
  ".........kkaaaaakk....w.......",
  "........kpppk..kpppk..........",
  ".......kppppk..kppppk.........",
  ".......kkkkkk..kkkkkk.........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Blastoise (30x36): the family's final form — a broad brown shell (accent) around the cream belly and twin steel cannons (metal gray) over its shoulders.
const BLASTOISE: string[] = [
  "..............................",
  "....kkmmkk........kkmmkk......",
  "....kmmmmk........kmmmmk......",
  "....kkmmkk.kkkkkk.kkmmkk......",
  ".......kkppppppppppkk.........",
  "......kppppppppppppppk........",
  "......kppppppppppppppk........",
  "......kppkkppppppkkppk........",
  "......kppwkppppppwkppk........",
  "......kpppppkkkkpppppk........",
  ".......kkppppppppppkk.........",
  "..kk.kkaaaaaaaaaaaakk.kk......",
  ".kppk.kaaaaaaaaaaaaaak.kppk...",
  ".kppk.kaqqqqqqqqqqqqak.kppk...",
  "..kk..kaqqqqqqqqqqqqak..kk....",
  "......kaqqqqqqqqqqqqak........",
  "......kaqqqqqqqqqqqqak........",
  ".......kkaaaaaaaaakk..........",
  "......kppppk....kppppk........",
  ".....kpppppk....kpppppk.......",
  ".....kkkkkkk....kkkkkkk.......",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Saitama (30 wide x 36 tall canvas): bald head,
// yellow suit with black zipper and belt, white cape, red gloves and
// boots. Palette keys: s/S skin, y/Y suit yellows, w/n cape whites,
// C red.
const SAITAMA: string[] = [
  "..............................",
  "..............................",
  "........kkkkkkkkkkkkkk........",
  "......kksssssssssssssskk......",
  ".....kssSSSSSSSSSSSSSSssk.....",
  "....kssssssssssssssssssssk....",
  "....kssssssssssssssssssssk....",
  "....ksssskkksssssskkkssssk....",
  "....ksssskkksssssskkkssssk....",
  "....kssssssssssssssssssssk....",
  "....kssssssssssssssssssssk....",
  "....ksssssssskkkkssssssssk....",
  ".....kssssssssssssssssssk.....",
  "......kksssssssssssssskk......",
  "...kkwwwwwwwwwwwwwwwwwwwwkk...",
  "....kwwkyyyyyyyyyyyyyykwwk....",
  "....kwwkyyyyyykkyyyyyykwwk....",
  "....kwkkyyyyyyyyyyyyyykkwk....",
  "....kwkkyyyyyyyyyyyyyykkwk....",
  "....kwkkyyyyyyyyyyyyyykkwk....",
  "...kwkkkkkkkkkkkkkkkkkkkkwk...",
  "....kwkkyyyyyyyyyyyyyykkwk....",
  "....kwkCCyyyyyyyyyyyyCCkwk....",
  "....kwkCCyyyyyyyyyyyyCCkwk....",
  ".....kkCCyyyyyykkyyyyCCkk.....",
  "......kkkyyyyykkkyyyyykkk.....",
  ".......kyyyyk..kyyyyk.........",
  ".......kyyyyk..kyyyyk.........",
  ".......kyyyyk..kyyyyk.........",
  "......kCCCCk...kCCCCk.........",
  "......kkkkkk...kkkkkk.........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];



// Dedicated pixel map for Kirby (30x36): round pink body, blue eyes,
// rosy cheeks, red feet and little arms.
const KIRBY: string[] = [
  "..............................",
  "..............................",
  "..............................",
  "........kkkkkkkkkkkkkk........",
  "......kkppppppppppppppkk......",
  ".....kppPPPPppppppppPPPPpk.....",
  "....kppppppppppppppppppppk....",
  "...kppppppppppppppppppppppk...",
  "..kppppppkkppkkppkkpppppppk...",
  "..kppppppkwkppkkpwkpppppppk...",
  "..kppppppkkppkkppkkpppppppk...",
  ".kppppppppppppkkpppppppppppk..",
  ".kppkppppppppsssspppppppkppk..",
  ".kppkppppppppppppppppppkppk...",
  "..kk.krrpppppppppppprrk.kk....",
  "....kppppppppppppppppppk......",
  "....kppppppppppppppppppk......",
  ".....kkppppppppppppkkk........",
  "...kkCCCCkk........kkCCCCk....",
  "..kCCCCCCCk........kCCCCCCk...",
  "..kkkkkkkkk........kkkkkkkk...",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Doraemon (30x36): blue robot cat, white face
// and belly, red nose and collar, gold bell, four-dimensional pocket.
// Palette: p/P blue body, w white, C red, g/G gold bell, s face white.
const DORAEMON: string[] = [
  "..............................",
  "..............................",
  "......kkkkkkkkkkkkkkkkkk......",
  "....kkppppppppppppppppppkk....",
  "...kpppwwwwwwwwwwwwwwwwpppk...",
  "..kppwwwwwwwwwwwwwwwwwwwwppk..",
  "..kpwwwwwwwwwwwwwwwwwwwwwwpk..",
  "..kpwwwwkkwwwwwwwwwwkkwwwwpk..",
  "..kpwwwwkwkwwwwwwwwkwkwwwwpk..",
  "..kpwwwwwwwwwwCCwwwwwwwwwwpk..",
  "..kpwwwwwwwwwCCCwwwwwwwwwwpk..",
  "...kwwwwwwwwwwwwwwwwwwwwwwk...",
  "...kwwwwwwwwwwkkwwwwwwwwwwk...",
  "....kkwwwwwwwwwwwwwwwwkk......",
  "......kkCCCCCCCCCCCCkk........",
  ".........kkkgGGGgkkk..........",
  "....kkppppppppppppppppkk......",
  "...kpppppwwwwwwwwwwwwpppppk...",
  "...kppppwwwwwwwwwwwwwwppppk...",
  "...kpppkwwwwkkkkkkwwwwkpppk...",
  "...kpppkwwwkppppppkwwwkpppk...",
  "...kpppkwwwwkkkkkkwwwwkpppk...",
  "....kkppwwwwwwwwwwwwppkk......",
  "......kppppppppppppppk........",
  "......kppppk....kppppk........",
  "......kppppk....kppppk........",
  ".....kwwwwwwk..kwwwwwwk.......",
  ".....kkkkkkkk..kkkkkkkk.......",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Tornadus (30x36): green wind genie with a
// white cloud of hair and moustache, purple spots, riding a cloud,
// long tail curling out behind. Palette: s = green skin, h/H = white
// hair, a = purple spots and tail, q/Q = cloud.
const TORNADUS: string[] = [
  "..............................",
  "..........kkkkkkk.............",
  "........kkhhhhhhhkk...........",
  ".......khHHHHHHHHHhk..........",
  "......khHHHHHHHHHHHhk.........",
  "......khHHHkkkkkHHHHk.........",
  ".....kkhhhhhhhhhhhkk..........",
  "....kksssssssssssssskk........",
  "....ksskweeksssskweekssk......",
  "....ksssssssssssssssssk.......",
  "....kssshhhhhhhhhhhsssk.......",
  ".....kkhhhhhhhhhhhkk..........",
  ".......kksssssskk.............",
  "....kkksssssssssssskkk........",
  "..kksskssssssssssssksskk......",
  ".ksssskssaaassssaakssssk......",
  ".kssskssssssssssssssksssk.....",
  "..kkksssssaaaaaassssskkk......",
  "....kssssssssssssssssk........",
  "....kksssssssssssskk..........",
  "...kkkqqqqqqqqqqqqkkk.........",
  "..kqqqqqqqqqqqqqqqqqqk........",
  "..kqQqqqqqqqqqqqqqqQqk...kk...",
  "...kkqqqqqqqqqqqqkk...kaak....",
  ".....kkkkkkkkkkkkk....kaak....",
  "........................kkk...",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Mimikyu (30x36): a ragged Pikachu-like
// costume with one bent ear, scribbled eyes and mouth, swirl cheeks,
// a wooden zigzag tail and a dark shadow peeking from under the rag.
// Palette: p/P/3 = rag shades, s = face, a = brown markings/shadow,
// r = cheeks, b/B = tail wood.
const MIMIKYU: string[] = [
  "..............................",
  ".....kk.......................",
  "....kppk......................",
  "....kppk..................kk..",
  "....kpppk................kppk.",
  ".....kpppk..............kpppk.",
  "......kppkkkkkkkkkkkkkkppk....",
  ".......kpppppppppppppppk......",
  "......kppPPPPPPPPPPPPppk......",
  ".....kppPppppppppppppPppk.....",
  ".....kppppppppppppppppppk.....",
  ".....kppkkkppppppkkkpppk......",
  ".....kppkkkppppppkkkpppk......",
  ".....kppppppppppppppppppk.....",
  ".....krrapppaakppppparrpk.....",
  ".....kpppppaaaappppppppk......",
  "......kppppppppppppppk........",
  ".....kppppppppppppppppk.......",
  "....kpp3pppppppppppp3ppk......",
  "....kp33pppppppppppp33pk......",
  "....kppppppppppppppppppk...kk.",
  "....kppapppppppppppapppk..kbBk",
  ".....kpppppppppppppppk...kbBk.",
  ".....kpppkppppppkpppk....kbBk.",
  "......kkk.kpppk.kkk.....kbBk..",
  "..........kpppk.........kkk...",
  ".........kpppppk..............",
  "........kpppkpppk.............",
  "........kkk..kkk..............",
  ".......kaak...kaak............",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for the Slime (30x36): the classic teardrop
// body with big oval eyes, a wide smile and rosy cheeks. Palette:
// p/P = body blue shades, k = outline and mouth, w/e = eyes, r =
// cheeks.
const SLIME: string[] = [
  "..............................",
  "..............................",
  "..............kk..............",
  ".............kppk.............",
  ".............kppk.............",
  "............kppppk............",
  "............kppppk............",
  "...........kPPppppk...........",
  "...........kPpppppk...........",
  "..........kPpppppppk..........",
  "..........kppppppppk..........",
  ".........kppppppppppk.........",
  ".........kppppppppppk.........",
  "........kppppppppppppk........",
  "........kppppppppppppk........",
  ".......kppkkkppppkkkppk.......",
  ".......kppkwkppppkwkppk.......",
  "......kpppkekppppkekpppk......",
  "......kpppkekppppkekpppk......",
  "......kpppkkkppppkkkpppk......",
  ".....kppppppppppppppppppk.....",
  ".....kpprrpppppppppprrppk.....",
  ".....kppppkppppppppkppppk.....",
  ".....kpppppkkkkkkkkpppppk.....",
  ".....kppppppkppppkppppppk.....",
  ".....kppppppppppppppppppk.....",
  ".....kppppppppppppppppppk.....",
  ".....kppppppppppppppppppk.....",
  "......kppppppppppppppppk......",
  "......kppppppppppppppppk......",
  ".......kppppppppppppppk.......",
  "........kkkkkkkkkkkkkk........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for the Hero (30x36), drawn after the
// Dragon Quest XI Luminary: rounded brown hair, purple vest over a
// cream shirt, a steel shield with a gold rim and gem on the left
// arm, a diagonal sword in the right hand, gold belt buckle and
// brown boots. Numbered variants (勇者N / ドラクエN) reuse the map
// with their own protagonist's palette. Palette: h/H = hair,
// s = skin, e = eyes, p = vest, q = cream cloth, M/g = shield,
// a = gem and pendant, b = boots.
const YUSHA: string[] = [
  "..............................",
  ".......kkkkkkkkkkkkkkk........",
  ".....kkhhhhhhhhhhhhhhkk.......",
  "....khhhhhhhhhhhhhhhhhhk......",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khHhhhhhhhhhhhhhhhhhhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhk....",
  "...khssssssssssssssssshhk.....",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....ksssseesssssseessssk......",
  "....kssssssssssssssssssk......",
  "....ksssssskkkkssssssk........",
  ".....ksssssssssssssssk........",
  ".....kkppppppppppppkk.........",
  "....kppppppppppppppppppk......",
  "..gMMgpppppqqqaaqppppppk......",
  ".gMMMMgkpppppqqpppppkpppk.....",
  "gMMMMMMgppppppppppppkppgM.....",
  "gMMaaMMgppppppppppppkpppgM....",
  "gMMaaMMgppppppppppppkqqqkM....",
  "gMMMMMMgppppppppppppksssk.M...",
  ".gMMMMgkppppppppppppkkkkk.M...",
  "..gMMgkkqqqqqqggqqqqkkkk...M..",
  "....kpppqqqqkqqqqqkpppk....M..",
  "....kppppppppppppppppppk....M.",
  "....kppppppppppppppppppk....M.",
  "....kpppppppk..kpppppppk.....M",
  "....kpppppppk..kpppppppk......",
  "....kpppppppk..kpppppppk......",
  "....kpppppppk..kpppppppk......",
  "....kpppppppk..kpppppppk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "...kkbbbbbbbbk.kkbbbbbbbbk....",
  "..............................",
];

// Dedicated pixel maps for Ayanokoji Kiyotaka (30x36): neat brown
// hair, a deadpan face with flat line eyes, a tan school blazer over
// a white shirt with a red tie, and dark trousers. The SHARP variant
// is his released state (能ある鷹): thick brows and narrowed, sharp
// eyes. Palette: h/H = hair, s = skin, e = eyes/brows, p = blazer,
// q = shirt, a = tie, b = trousers and shoes, g = buckle.
const AYANOKOJI: string[] = [
  "..............................",
  ".......kkkkkkkkkkkkkkk........",
  ".....kkhhhhhhhhhhhhhhkk.......",
  "....khhhhhhhhhhhhhhhhhhk......",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khHhhhhhhhhhhhhhhhhhhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhk....",
  "...khssssssssssssssssshhk.....",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....ksssseeessssseeesssk......",
  "....kssssssssssssssssssk......",
  "....kssssssskksssssssk........",
  ".....ksssssssssssssssk........",
  ".....kkppppppppppppkk.........",
  "....kppppppppqaaqppppppk......",
  "....kppppppqqqaaqppppppk......",
  "...kpppkpppppqaappppkpppk.....",
  "...kpppkppppppaappppkpppk.....",
  "...kpppkppppppaappppkpppk.....",
  "...kqqqkppppppaappppkqqqk.....",
  "...kssskppppppaappppksssk.....",
  "...kkkkkppppppaappppkkkkk.....",
  "....kkkkbbbbbbggbbbbkkkk......",
  "....kbbbbbbbbbbbbbbbbbk.......",
  "....kbbbbbbbbbbbbbbbbbbk......",
  "....kbbbbbbbbbbbbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "...kkbbbbbbbbk.kkbbbbbbbbk....",
  "..............................",
];

const AYANOKOJI_SHARP: string[] = [
  "..............................",
  ".......kkkkkkkkkkkkkkk........",
  ".....kkhhhhhhhhhhhhhhkk.......",
  "....khhhhhhhhhhhhhhhhhhk......",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khHhhhhhhhhhhhhhhhhhhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhk....",
  "...khssssssssssssssssshhk.....",
  "....kssssssssssssssssssk......",
  "....kssseeesssssssseeesk......",
  "....ksssseessssssseesssk......",
  "....kssssssssssssssssssk......",
  "....kssssssskksssssssk........",
  ".....ksssssssssssssssk........",
  ".....kkppppppppppppkk.........",
  "....kppppppppqaaqppppppk......",
  "....kppppppqqqaaqppppppk......",
  "...kpppkpppppqaappppkpppk.....",
  "...kpppkppppppaappppkpppk.....",
  "...kpppkppppppaappppkpppk.....",
  "...kqqqkppppppaappppkqqqk.....",
  "...kssskppppppaappppksssk.....",
  "...kkkkkppppppaappppkkkkk.....",
  "....kkkkbbbbbbggbbbbkkkk......",
  "....kbbbbbbbbbbbbbbbbbk.......",
  "....kbbbbbbbbbbbbbbbbbbk......",
  "....kbbbbbbbbbbbbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "...kkbbbbbbbbk.kkbbbbbbbbk....",
  "..............................",
];

// Dedicated pixel map for Lusamine (30x36): very long blonde hair
// falling down both sides, a white dress with a gold chest gem, a
// flared skirt, bare legs and white heels. Palette: h/H = hair,
// s = skin, e = eyes, p = dress and heels, q = dress shading,
// a = gem.
const LUSAMINE: string[] = [
  "..............................",
  ".......kkkkkkkkkkkkkkk........",
  ".....kkhhhhhhhhhhhhhhkk.......",
  "....khhhhhhhhhhhhhhhhhhk......",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khHhhhhhhhhhhhhhhhhhhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhk....",
  ".khhhssssssssssssssssshhkhhhk.",
  ".khhhssssssssssssssssssk.hhhk.",
  ".khhhssssssssssssssssssk.hhhk.",
  ".khhhsssseesssssseessssk.hhhk.",
  ".khhhssssssssssssssssssk.hhhk.",
  ".khhhsssssskkkkssssssk...hhhk.",
  ".khhhksssssssssssssssk...hhhk.",
  ".khhhkkppppppppppppkk....hhhk.",
  ".khhhpppppppppaapppppppk.hhhk.",
  ".khhhppppppqqqqqqppppppk.hhhk.",
  ".khhhppkpppppqqpppppkpppkhhhk.",
  ".khhhppkppppppppppppkpppkhhhk.",
  ".khhhppkppppppppppppkpppkhhhk.",
  ".khhhqqkppppppppppppkqqqkhhhk.",
  ".khhhsskppppppppppppkssskhhhk.",
  ".khhhkkkppppppppppppkkkkkhhhk.",
  ".khhhkppppppppppppppppppkhhhk.",
  ".khhkppppppppppppppppppppkhhk.",
  ".khhkppppppppppppppppppppkhhk.",
  "...kppppppppppppppppppppppk...",
  "...kppppppppppppppppppppppk...",
  "..kppppppppppppppppppppppppk..",
  "..........kssssk..kssssk......",
  "..........kssssk..kssssk......",
  "..........kssssk..kssssk......",
  "....kpppppppk..kpppppppk......",
  "....kpppppppk..kpppppppk......",
  "...kkppppppppk.kkppppppppk....",
  "..............................",
];

// Dedicated pixel map for the Monster Hunter (30x36): a red
// headband and scarf, steel pauldrons over brown leather armor, a
// bulky armored left arm and the greatsword carried on his back
// (the bright blade down the right side). Palette: h = hair,
// s = skin, e = eyes, p = leather armor, q = dark cloth,
// a = headband/scarf red, m/M = steel.
const HUNTER: string[] = [
  "..............................",
  ".......kkkkkkkkkkkkkkk........",
  ".....kkhhhhhhhhhhhhhhkk.......",
  "....khhhhhhhhhhhhhhhhhhk......",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khHhhhhhhhhhhhhhhhhhhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhk....",
  "...khaaaaaaaaaaaaaaaaahhk.....",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....ksssseesssssseessssk......",
  "....kssssssssssssssssssk......",
  "....ksssssskkkkssssssk........",
  ".....ksssssssssssssssk........",
  ".....kkaaaaaaaaaaaakk.........",
  "....kmmmppppppppppppmmmk......",
  "..kmmkpppppqqqaaqppppppk......",
  ".kmmmmkkpppppqqpppppkpppk.....",
  "kmmmmmmkppppppppppppkppkM.....",
  "kmmmmmmkppppppppppppkpppkM....",
  "kmmmmmmkppppppppppppkqqqkM....",
  "kmmmmmmkppppppppppppksssk.M...",
  ".kmmmmkkppppppppppppkkkkk.M...",
  "..kmmkkkqqqqqqkkqqqqkkkk...M..",
  "....kpppqqqqkqqqqqkpppk....M..",
  "....kppppppppppppppppppk....M.",
  "....kppppppppppppppppppk....M.",
  "....kpppppppk..kpppppppk.....M",
  "....kqqqqqqqk..kqqqqqqqk......",
  "....kqqqqqqqk..kqqqqqqqk......",
  "....kqqqqqqqk..kqqqqqqqk......",
  "....kqqqqqqqk..kqqqqqqqk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "...kkbbbbbbbbk.kkbbbbbbbbk....",
  "..............................",
];

// Dedicated pixel map for Link (30x36): a green cap over long
// blonde hair, a green tunic with a brown belt, the blue Hylian
// shield with its red emblem and gold triforce on his left, and
// the Master Sword down his right side. Palette: h = blonde hair,
// s = skin, e = blue (eyes and shield field), p = green tunic,
// q = cream cloth, a = belt brown, C = shield emblem, g = gold,
// M = sword steel, b = boots.
const LINK: string[] = [
  "..............................",
  ".......kkkkkkkkkkkkkkk........",
  ".....kkppppppppppppppkk.......",
  "....kppppppppppppppppppk......",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khHhhhhhhhhhhhhhhhhhhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhk....",
  "...khssssssssssssssssshhk.....",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....ksssseesssssseessssk......",
  "....kssssssssssssssssssk......",
  "....ksssssskkkkssssssk........",
  ".....ksssssssssssssssk........",
  ".....kkppppppppppppkk.........",
  "....kppppppppppppppppppk......",
  "..keekpppppqqqaaqppppppk......",
  ".keeeekkpppppqqpppppkpppk.....",
  "keeegeekppppppppppppkppgM.....",
  "keeCCeekppppppppppppkpppgM....",
  "keeCCeekppppppppppppkqqqkM....",
  "keeeeeekppppppppppppksssk.M...",
  ".keeeekkppppppppppppkkkkk.M...",
  "..keekkkaaaaaaggaaaakkkk...M..",
  "....kpppqqqqkqqqqqkpppk....M..",
  "....kppppppppppppppppppk....M.",
  "....kppppppppppppppppppk....M.",
  "....kpppppppk..kpppppppk.....M",
  "....kqqqqqqqk..kqqqqqqqk......",
  "....kqqqqqqqk..kqqqqqqqk......",
  "....kqqqqqqqk..kqqqqqqqk......",
  "....kqqqqqqqk..kqqqqqqqk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "...kkbbbbbbbbk.kkbbbbbbbbk....",
  "..............................",
];

// Dedicated pixel maps for Hanakappa (30x36): a kappa boy with a
// small pink wakaran flower in the dish on his head, a green vest
// and orange shorts. The BLOOM variant is his ability state: the
// flower on his head opens wide and golden. Palette: s = light
// green skin, D = dish green, r = petals, Y = flower heart,
// p = vest, q = belly, a = shorts, b = sandals.
const HANAKAPPA: string[] = [
  "..............................",
  ".............krrrrk...........",
  "............krrYYrrk..........",
  ".............krrrrk...........",
  "..............kLLk............",
  "..ksDDDDDDDDDDDDDDDDDDDDsk....",
  "..ksDDDDDDDDDDDDDDDDDDDDsk....",
  "..ksDDDDDDDDDDDDDDDDDDDDsk....",
  "..kssssssssssssssssssssssk....",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....ksssseesssssseessssk......",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....ksssssskkkkssssssk........",
  ".....ksssssssssssssssk........",
  ".....ksssssssssssssssk........",
  ".....kkppppppppppppkk.........",
  "....kppppppppppppppppppk......",
  "...kppkpppppqqqqqppppkppk.....",
  "...kppkppppqqqqqqppppkppk.....",
  "...kppkppppqqqqqqppppkppk.....",
  "...kppkppppqqqqqqppppkppk.....",
  "...kppkppppqqqqqqppppkppk.....",
  "...kppkppppqqqqqqppppkppk.....",
  "...ksskppppqqqqqqppppkssk.....",
  "....kkkkppppqqqqqqppppkkkk....",
  "....kkkkaaaaaaaaaaaakkkk......",
  "....kaaaaaaaak..kaaaaaaaak....",
  "....kaaaaaaaak..kaaaaaaaak....",
  "....kssssssssk..kssssssssk....",
  "....kssssssssk..kssssssssk....",
  "....kbbbbbbbbk..kbbbbbbbbk....",
  "....kbbbbbbbbk..kbbbbbbbbk....",
  "...kkbbbbbbbbk.kkbbbbbbbbk....",
  "..............................",
];

const HANAKAPPA_BLOOM: string[] = [
  "..............................",
  "...........krrrrrrrrk.........",
  "..........krrrYYYYrrrk........",
  "...........krrYYYYrrk.........",
  "..............kLLk............",
  "..ksDDDDDDDDDDDDDDDDDDDDsk....",
  "..ksDDDDDDDDDDDDDDDDDDDDsk....",
  "..ksDDDDDDDDDDDDDDDDDDDDsk....",
  "..kssssssssssssssssssssssk....",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....ksssseesssssseessssk......",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....ksssssskkkkssssssk........",
  ".....ksssssssssssssssk........",
  ".....ksssssssssssssssk........",
  ".....kkppppppppppppkk.........",
  "....kppppppppppppppppppk......",
  "...kppkpppppqqqqqppppkppk.....",
  "...kppkppppqqqqqqppppkppk.....",
  "...kppkppppqqqqqqppppkppk.....",
  "...kppkppppqqqqqqppppkppk.....",
  "...kppkppppqqqqqqppppkppk.....",
  "...kppkppppqqqqqqppppkppk.....",
  "...ksskppppqqqqqqppppkssk.....",
  "....kkkkppppqqqqqqppppkkkk....",
  "....kkkkaaaaaaaaaaaakkkk......",
  "....kaaaaaaaak..kaaaaaaaak....",
  "....kaaaaaaaak..kaaaaaaaak....",
  "....kssssssssk..kssssssssk....",
  "....kssssssssk..kssssssssk....",
  "....kbbbbbbbbk..kbbbbbbbbk....",
  "....kbbbbbbbbk..kbbbbbbbbk....",
  "...kkbbbbbbbbk.kkbbbbbbbbk....",
  "..............................",
];

// Dedicated pixel map for Metagross (30x36): a steel quadruped —
// a wide dome body in blue steel, the gold cross on its face, red
// eyes, and four jointed legs ending in claws. Palette: m/M/5 =
// steel shades, a = gold cross, e = red eyes.
const METAGROSS: string[] = [
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..........kkmmmmmmkk..........",
  "........kmmmmmmmmmmmmmmk......",
  "......kMMMMMMMMMMMMMMMMMMk....",
  ".....kMMMMMMMMMMMMMMMMMMMMk...",
  "....kmmmmmmmmmmmmmmmmmmmmmmk..",
  "...kmmmmmmmmmmmmmmmmmmmmmmmmk.",
  "...kmmmmmmmmmmmmmmmmmmmmmmmmk.",
  "...kmmmmmmmmmmmaammmmmmmmmmmk.",
  "...kmmmmmmmmmmmaammmmmmmmmmmk.",
  "...kmmeemmmmmmmaammmmmmmeemmk.",
  "...kmmmmaaaaaaaaaaaaaaaammmmk.",
  "...kmmmmmmmmmmmaammmmmmmmmmmk.",
  "...kmmmmmmmmmmmaammmmmmmmmmmk.",
  "...kmmmmmmmmmmmaammmmmmmmmmmk.",
  "...kmmmmmmmmmmmmmmmmmmmmmmmmk.",
  "...k555555555555555555555555k.",
  "....k5555555555555555555555k..",
  "....k5555555555555555555555k..",
  "....kmmmk....kmmmk....kmmmk...",
  "....kmmmk....kmmmk....kmmmk...",
  "....kmmmk....kmmmk....kmmmk...",
  "....kmmmk....kmmmk....kmmmk...",
  "....kmmmk....kmmmk....kmmmk...",
  "....kmmmk....kmmmk....kmmmk...",
  "....k555k....k555k....k555k...",
  "....k555k....k555k....k555k...",
  "....k555k....k555k....k555k...",
  "....k555k....k555k....k555k...",
  "....k555k....k555k....k555k...",
  "....k555k....k555k....k555k...",
  "...kkMMMkk..kkMMMkk..kkMMMkk..",
  "..............................",
];

// Dedicated pixel maps for Son Goku (30x36): spiky black hair and
// the orange gi with blue undershirt, belt, wristbands and boots.
// The Super Saiyan version stands its golden hair on end, turns the
// eyes teal and wraps him in a gold aura; the Kaioken version wraps
// the base art in a red aura. Palette: h/H = hair, s = skin, e/t =
// eyes, p = gi orange, q = blue cloth, y/Y = gold, C/a = red aura.
const GOKU: string[] = [
  "..............................",
  "....kk.....kk.....kk....kk....",
  "...khhk...khhk...khhk..khhk...",
  "...khhhkkkhhhkkkhhhkkkhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khHhhhhhhhhhhhhhhhhhhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhk....",
  "...khssssssssssssssssshhk.....",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....ksssseesssssseessssk......",
  "....kssssssssssssssssssk......",
  "....ksssssskkkkssssssk........",
  ".....ksssssssssssssssk........",
  ".....kkppppppppppppkk.........",
  "....kppppppppppppppppppk......",
  "....kppppppqqqqqqppppppk......",
  "...kpppkpppppqqpppppkpppk.....",
  "...kpppkppppppppppppkpppk.....",
  "...kpppkppppppppppppkpppk.....",
  "...kqqqkppppppppppppkqqqk.....",
  "...kssskppppppppppppksssk.....",
  "...kkkkkppppppppppppkkkkk.....",
  "....kkkkqqqqqqqqqqqqkkkk......",
  "....kpppqqqqkqqqqqkpppk.......",
  "....kppppppppppppppppppk......",
  "....kppppppppppppppppppk......",
  "....kpppppppk..kpppppppk......",
  "....kpppppppk..kpppppppk......",
  "....kpppppppk..kpppppppk......",
  "....kpppppppk..kpppppppk......",
  "....kpppppppk..kpppppppk......",
  "....kqqqqqqqk..kqqqqqqqk......",
  "....kqqqqqqqk..kqqqqqqqk......",
  "...kkqqqqqqqqk.kkqqqqqqqqk....",
  "..............................",
];

const GOKU_SSJ: string[] = [
  "....kk....kk....kk....kk......",
  "....kyyk..kyyk..kyyk..kyyk....",
  "...kyyykkkyyykkkyyykkkyyyk....",
  "...kyyyyyyyyyyyyyyyyyyyyyk....",
  "..kyYyyyyyyyyyyyyyyyyyyyyyk...",
  "..kyyyyyyyyyyyyyyyyyyyyyyk....",
  "..kyyyyyyyyyyyyyyyyyyyyyk.....",
  "...kyssssssssssssssssssyk.....",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....kssssttssssssttssssk......",
  "....kssssssssssssssssssk......",
  "....kssssssskkkksssssssk......",
  ".....ksssssssssssssssk........",
  ".....kkppppppppppppkk.........",
  "Yy..kppppppppppppppppppk....Yy",
  "yY..kppppppqqqqqqppppppk....yY",
  "Yy.kpppkpppppqqpppppkpppk...Yy",
  "yY.kpppkppppppppppppkpppk...yY",
  "Yy.kpppkppppppppppppkpppk...Yy",
  "yY.kqqqkppppppppppppkqqqk...yY",
  "Yy.kssskppppppppppppksssk...Yy",
  "yY.kkkkkppppppppppppkkkkk...yY",
  "Yy..kkkkqqqqqqqqqqqqkkkk....Yy",
  "yY..kpppqqqqkqqqqqkpppk.....yY",
  "Yy..kppppppppppppppppppk....Yy",
  "yY..kppppppppppppppppppk....yY",
  "Yy..kpppppppk..kpppppppk....Yy",
  "yY..kpppppppk..kpppppppk....yY",
  "Yy..kpppppppk..kpppppppk....Yy",
  "yY..kpppppppk..kpppppppk....yY",
  "Yy..kpppppppk..kpppppppk....Yy",
  "yY..kqqqqqqqk..kqqqqqqqk....yY",
  "Yy..kqqqqqqqk..kqqqqqqqk....Yy",
  "...kkqqqqqqqqk.kkqqqqqqqqk....",
  "..............................",
];

const GOKU_KAIOKEN: string[] = [
  ".C....a....C....a....C....a...",
  "....kk.....kk.....kk....kk....",
  "...khhk...khhk...khhk..khhk...",
  "...khhhkkkhhhkkkhhhkkkhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khHhhhhhhhhhhhhhhhhhhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhk....",
  "...khssssssssssssssssshhk.....",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....ksssseesssssseessssk......",
  "....kssssssssssssssssssk......",
  "....ksssssskkkkssssssk........",
  ".....ksssssssssssssssk........",
  "aC...kkppppppppppppkk.......aC",
  "aC..kppppppppppppppppppk....aC",
  "aC..kppppppqqqqqqppppppk....aC",
  "aC.kpppkpppppqqpppppkpppk...aC",
  "aC.kpppkppppppppppppkpppk...aC",
  "aC.kpppkppppppppppppkpppk...aC",
  "aC.kqqqkppppppppppppkqqqk...aC",
  "aC.kssskppppppppppppksssk...aC",
  "aC.kkkkkppppppppppppkkkkk...aC",
  "aC..kkkkqqqqqqqqqqqqkkkk....aC",
  "aC..kpppqqqqkqqqqqkpppk.....aC",
  "aC..kppppppppppppppppppk....aC",
  "aC..kppppppppppppppppppk....aC",
  "aC..kpppppppk..kpppppppk....aC",
  "aC..kpppppppk..kpppppppk....aC",
  "aC..kpppppppk..kpppppppk....aC",
  "aC..kpppppppk..kpppppppk....aC",
  "aC..kpppppppk..kpppppppk....aC",
  "aC..kqqqqqqqk..kqqqqqqqk....aC",
  "aC..kqqqqqqqk..kqqqqqqqk....aC",
  "...kkqqqqqqqqk.kkqqqqqqqqk....",
  "..............................",
];

// Dedicated pixel map for Noctis (30x36): spiky black hair, pale
// face, black jacket and pants, holding the silver Engine Blade
// diagonally in his right hand. Palette: h/H/2 = hair shades,
// s/S/1 = skin, e = eyes, p/P/3 = jacket, q/Q = pants, m/M/5 =
// sword steel, g = gold guard, a = accent trim.
const NOCTIS: string[] = [
  "..............................",
  ".......kk..kk..kk..kk.........",
  "......khhkkhhkkhhkkhhk........",
  ".....khhhhhhhhhhhhhhhhk.......",
  ".....khHHhhhhhhhhhhhhhk.......",
  "....khhhhhhhhhhhhhhhhhhk......",
  "....khhhhhhhhhhhhhhhhhhk......",
  "....khhsssssssssssssshhhk.....",
  ".....khsssssssssssssshhk......",
  ".....kssssssssssssssssk.......",
  ".....kssseessssseessssk.......",
  ".....kssssssssssssssssk.......",
  ".....ksssssskkkkssssssk.......",
  "......kssssssssssssssk........",
  ".......kksssssssssskk.........",
  "....kkkppppppppppppppkkk......",
  "...kpppkppppppppppppkpppk.....",
  "...kpppkpppppaapppppkpppk.....",
  "...kpppkppppppppppppkpppkggk..",
  "...kpppkppppppppppppkpppkkMk..",
  "...ksppkppppppppppppkppk..kMk.",
  "...ksspkppppppppppppkpk....kMk",
  "....kkkpppppppppppppkk......kM",
  "......kpppppppppppppk......kMk",
  "......kpppppppppppppk.....kMk.",
  "......kqqqqqqqqqqqqqk....kMk..",
  "......kqqqqk..kqqqqqk...kMk...",
  "......kqqqqk..kqqqqqk..kMk....",
  "......kqqqqk..kqqqqqk..kMk....",
  "......kqqqqk..kqqqqqk.........",
  "......kqqqqk..kqqqqqk.........",
  "......kqqqqk..kqqqqqk.........",
  ".....kkqqqqkk.kkqqqqkk........",
  ".....kkkkkkk...kkkkkkk........",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Hiiragi Nana (30x36): long pink hair
// falling down both sides, a white blouse with a red ribbon, a navy
// pleated skirt, white socks and loafers — and the knife in her
// right hand. Palette: h/H = hair, s = skin, e = eyes, p = skirt,
// q = blouse and socks, a = ribbon, b = shoes, m/M = knife.
const NANA: string[] = [
  "..............................",
  ".......kkkkkkkkkkkkkkk........",
  ".....kkhhhhhhhhhhhhhhkk.......",
  "....khhhhhhhhhhhhhhhhhhk......",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khHhhhhhhhhhhhhhhhhhhhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhk......",
  ".khhhssssssssssssssssshhhk....",
  ".khhhssssssssssssssssskhhhk...",
  ".khhhssssssssssssssssskhhhk...",
  ".khhhsssseesssssseessskhhhk...",
  ".khhhssssssssssssssssskhhhk...",
  ".khhhsssssskkkkssssssskhhhk...",
  ".khhhkssssssssssssssskhhhk....",
  ".khhhkkqqqqqqqqqqqqkkhhhk.....",
  ".khhhqqqqqqqaaaqqqqqqqkhhhk...",
  ".khhhqqqqqqqaaaqqqqqqqkhhhk...",
  ".khhhqkkqqqqqaaqqqqqkqkhhhk...",
  ".khhhqkkqqqqqqqqqqqkqk.hhk....",
  ".khhhqqkqqqqqqqqqqkqqk..hk....",
  ".khhhsskkqqqqqqqqkkssk..hk....",
  "..khhkkkkqqqqqqqqkkkkk..hkM...",
  "...kkkppppppppppppppkk...kM...",
  "...kpppkppppppppppkpppk..mk...",
  "..kppppppppppppppppppppk......",
  "..kp3pp3pp3pp3pp3pp3pp3pk.....",
  "..kppppppppppppppppppppk......",
  "...kkppppppppppppppppkk.......",
  ".....kssssk......kssssk.......",
  ".....kssssk......kssssk.......",
  ".....kqqqqk......kqqqqk.......",
  ".....kqqqqk......kqqqqk.......",
  "....kbbbbbbk....kbbbbbbk......",
  "....kbbbbbbk....kbbbbbbk......",
  "...kkbbbbbbbk..kkbbbbbbbk.....",
  "..............................",
];

// Dedicated pixel map for Hanako-kun (30x36): short black hair,
// pale skin with red eyes and the white seal on his left cheek, a
// black gakuran with gold buttons, and the kitchen knife in his
// right hand. Palette: h/H = hair, s = skin, e = eyes, w = seal,
// p = uniform and trousers, q = sleeve shading, g = buttons,
// b = shoes, m/M = knife.
const HANAKO: string[] = [
  "..............................",
  ".......kkkkkkkkkkkkkkk........",
  ".....kkhhhhhhhhhhhhhhkk.......",
  "....khhhhhhhhhhhhhhhhhhk......",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khHhhhhhhhhhhhhhhhhhhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhk....",
  "...khssssssssssssssssshhk.....",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....ksssseesssssseessssk......",
  "....kssswssssssssssssssk......",
  "....kssssssskksssssssk........",
  ".....ksssssssssssssssk........",
  ".....kkppppppppppppkk.........",
  "....kpppppppgppppppppk........",
  "....kpppppppgppppppppk........",
  "...kpppkppppgppppkpppk........",
  "...kpppkppppgppppkpppk........",
  "...kpppkppppgppppkpppk........",
  "...kqqqkppppgppppkqqqk........",
  "...kssskppppgppppksssk..M.....",
  "...kkkkkppppgppppkkkkk.Mk.....",
  "....kkkkppppgppppkkkk..kMk....",
  "....kpppppppppppppppk...k.....",
  "....kppppppppppppppppk........",
  "....kppppppppppppppppk........",
  "....kpppppppk..kpppppppk......",
  "....kpppppppk..kpppppppk......",
  "....kpppppppk..kpppppppk......",
  "....kpppppppk..kpppppppk......",
  "....kpppppppk..kpppppppk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "...kkbbbbbbbbk.kkbbbbbbbbk....",
  "..............................",
];

// Dedicated pixel map for Terrakion (30x36), drawn from the
// official art: a gray quadruped whose tan face is framed by a
// mass of dark-brown sweeping horns and crest spikes, orange eyes
// over gritted white teeth, a dark chin tuft, cream chest fur,
// orange shoulder pads, and banded legs ending in dark hooves.
// Palette: h = horns and crest, s = face, e = eyes, w = teeth,
// b = chin and hooves, q/4 = chest fur, p = body and legs,
// a = shoulder pads, n = leg bands.
const TERRAKION: string[] = [
  "..............................",
  "..........kk..kk..kk..........",
  ".........khhkkhhkkhhhk........",
  "......khhhhhhhhhhhhhhhhk......",
  ".....khhhhhhhhhhhhhhhhhhk.....",
  "....khhhhksssssssssskhhhhk....",
  "....khhhsssssssssssssshhhk....",
  "...khhhhsssssssssssssshhhhk...",
  "...khhhhsssssssssssssshhhhk...",
  "...khhhhsseeksssskeesshhhhk...",
  "...khhhhsskksssssskksshhhhk...",
  "....khhssssssssssssssshhk.....",
  "....khhsssskwwwwkssssshhk.....",
  "....khhsssskwkkwkssssshhk.....",
  ".....kksssssssssssssskk.......",
  ".......kkkbbbbbbbbkkk.........",
  "..kaakkkppppppppppkkkaak......",
  "..kaakppppppppppppppkaak......",
  "..kaakppqqqqqqqqqqppkaak......",
  "...kkpppqqqqqqqqqqpppk........",
  "....kpppqq4qqqq4qqpppk........",
  "....kppppqqqqqqqqppppk........",
  "....kpppppqqqqqqpppppk........",
  "....kpkpppkppppkppkppk........",
  "....kpkpppkppppkppkppk........",
  "....kpkpppkppppkppkppk........",
  "....kpkpppkppppkppkppk........",
  "....knkpppkppppkppknpk........",
  "....knkpppkppppkppknpk........",
  "....knkkkkkppppkkkknpk........",
  "....kkppppppppppppppkk........",
  ".....kppppppppppppppk.........",
  ".....kbbbk.kbbbk.kbbbk........",
  "....kbbbbk.kbbbk.kbbbbk.......",
  "....kkkkkk.kkkkk.kkkkkk.......",
  "..............................",
];

// Dedicated pixel map for Duo (30x36), drawn from the supplied
// figure photo: a round green owl whose light-green face mask
// carries two huge white eyes with sideways pupils, a small
// orange beak open over a pink tongue, tiny darker-green wings,
// pale belly feather marks and orange feet. Palette: p = body,
// q = face mask, Q = belly marks, w = eyes, e = pupils,
// a = beak and feet, b = mouth, r = tongue, 3 = wings.
const DUO: string[] = [
  "..............................",
  "......kkkkkkkkkkkkkkkkkk......",
  "....kkppppppppppppppppppkk....",
  "...kppppppppppppppppppppppk...",
  "..kppppppppppppppppppppppppk..",
  "..kpppkkqqqqqqqqqqqqqqkkpppk..",
  "..kppkqqqqqqqqqqqqqqqqqqkppk..",
  "..kppkqqwwwwwkqqqqkwwwwwkpk...",
  "..kppkqwwwwwwwkqqkwwwwwwwkpk..",
  "..kppkqwwwkkwwkqqkwwkkwwwkppk.",
  "..kppkqwwwkeekkqqkeekwwwkppk..",
  "..kppkqwwwkeekkqqkeekwwwkppk..",
  "...kpkqwwwwwwwkqqkwwwwwwwkpk..",
  "...kppkqqwwwwwkqqkwwwwwkppk...",
  ".3..kkppkkqqqqqaaqqqqqkkppk.3.",
  ".33..kppppppkaaaakppppppk..33.",
  "..33..kppppppkabakpppppk..33..",
  "...33..kpppppkrrkpppppk..33...",
  "....33..kppppppppppppk..33....",
  ".....33..kppppppppppk..33.....",
  "......3...kppppppppk...3......",
  "....kpppppppQQQppppppppk......",
  "....kppppppppppppppppppk......",
  "....kppppppppQQQpppppppk......",
  "....kppppppppppppppppppk......",
  "....kppppppQQQQQpppppppk......",
  "....kppppppppppppppppppk......",
  ".....kppppppppppppppppk.......",
  "......kppppppppppppppk........",
  "...........kaaaak.............",
  "..........kaaaakaaak..........",
  "..........kkkkk.kkkk..........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Jibanyan (30x36), drawn cute from the
// official art the user supplied: bright red-orange fur, pink
// inner ears, a white blaze down the face, big round black eyes
// with shines, a tiny pink nose over an open smiling mouth, a
// pale-cyan collar charm, a yellow segmented haramaki, white
// paw tips, and the two hitodama flames floating at his sides.
// Palette: p = fur, s = white blaze/belly/paws, r = inner ears,
// nose and tongue, e/w = eyes, a/A = flames and charm,
// q = haramaki, 3 = haramaki segment lines, b = mouth.
const JIBANYAN: string[] = [
  "..............................",
  "...kk....................kk...",
  "..kppk..................kppk..",
  "..kprpk................kprpk..",
  "..kprrpk..............kprpk...",
  "...kppppppppppppppppppppk.....",
  "..kppppppppppssppppppppppk....",
  "..kppppppppssssspppppppppk....",
  "..kppeeeeppssssspppeeeeppk....",
  "..kppeeeeeppsspppeeeeeeppk....",
  "..kppweeepppssppppeewpppk.....",
  "...kpppssssssssssssspppk......",
  "....kppsssssrkssssssppk.......",
  "....kppsssbbbbbbsssppk........",
  ".....kppssbrrrrbssppk.........",
  "......kkppssssssppkk..........",
  "........kppkakppk.............",
  "...aa....kpppppk.....aa.......",
  "..aaaa....kpsspk....aaaa......",
  "..aAAa....kpqqpk....aAAa......",
  "..aaaa...kpqqqqpk...aaaa......",
  "...aa...kpq3q3q3pk...aa.......",
  "........kpq3q3q3pk............",
  "........kpqqqqqqpk............",
  ".........kppppppk.............",
  "........kppk..kppk............",
  ".......kssk....kssk...........",
  ".......kkkk....kkkk...........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Whisper (30x36), drawn from the
// official art the user supplied: a white ghost with a swirl
// tuft, a black eye band with two white eyes, a huge
// blue-lipped grin full of white teeth, small arms with round
// hands and a wispy tail sweeping to the side.
// Palette: p = body, e = eye band and pupils, w = eyes and
// teeth, a = lips, s = shading.
const WHISPER: string[] = [
  "..............................",
  ".............kkkkk............",
  "............kpppppk...........",
  "...........kppk...............",
  "...........kppk....k..........",
  "............kppk..kpk.........",
  ".............kkkkpk...........",
  "......kkkkkkkkkkkkk...........",
  "....kkpppppppppppppkk.........",
  "...kpppppppppppppppppk........",
  "..kpppppppppppppppppppk.......",
  "..kpppeeeeppppeeeeppppk.......",
  "..kpppeweeppppeweeppppk.......",
  "..kpppeeeeppppeeeeppppk.......",
  "..kpppaaaaaaaaaaaaapppk.......",
  "..kppaawwwwwwwwwwwaappk.......",
  ".kpkppaawwwwwwwwwwaappkpk.....",
  ".kpk.kppaawwwwwwwaappk.kpk....",
  "..kk..kppaaaaaaaaappk...kk....",
  ".......kppppppppppk...........",
  "........kpppppppk.............",
  ".........kpppppk..............",
  ".........kppppk...............",
  "..........kpppk...............",
  "..........kpppk...............",
  "...........kppk...............",
  "...........kppk...............",
  "............kpk...............",
  "............kpk...............",
  ".............kpk..............",
  ".............kppk.............",
  "..............kppkk...........",
  "................kkkk..........",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Buchinyan (30x36): the Jibanyan map
// with its viewer-right half turned Whisper-white and a white
// swirl tuft on top — the fused form of Jibanyan and Whisper.
const BUCHINYAN: string[] = [
  "..............kkkk............",
  "...kk........kssssk.....kk....",
  "..kppk..................kssk..",
  "..kprpk................ksssk..",
  "..kprrpk..............ksssk...",
  "...kpppppppppppppsssssssk.....",
  "..kppppppppppssppssssssssk....",
  "..kppppppppssssspssssssssk....",
  "..kppeeeeppssssspsseeeessk....",
  "..kppeeeeeppsspppeeeeeessk....",
  "..kppweeepppsspppseewsssk.....",
  "...kpppssssssssssssssssk......",
  "....kppsssssrkssssssssk.......",
  "....kppsssbbbbbbsssssk........",
  ".....kppssbrrrrbssssk.........",
  "......kkppsssssspskk..........",
  "........kppkakppk.............",
  "...aa....kpppppk.....aa.......",
  "..aaaa....kpsspk....aaaa......",
  "..aAAa....kpqqpk....aAAa......",
  "..aaaa...kpqqqqpk...aaaa......",
  "...aa...kpq3q3q3pk...aa.......",
  "........kpq3q3q3pk............",
  "........kpqqqqqqpk............",
  ".........kppppppk.............",
  "........kppk..kppk............",
  ".......kssk....kssk...........",
  ".......kkkk....kkkk...........",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Keita Amano (30x36): spiky brown
// hair, a red jacket open over a white shirt, navy shorts,
// and the Yo-kai Watch — white band, silver face — on his
// viewer-right wrist. Palette: h/H = hair, s = skin, e = eyes,
// p = jacket, w = shirt, q = shorts, a/M = the watch, b = shoes.
const KEITA: string[] = [
  "..............................",
  ".......kkkkkkkkkkkkkkk........",
  ".....kkhhhhhhhhhhhhhhkk.......",
  "....khhhhhhhhhhhhhhhhhhk......",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khHhhhhhhhhhhhhhhhhhhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhk....",
  "...khssssssssssssssssshhk.....",
  "....kssssssssssssssssssk......",
  "....kssssssssssssssssssk......",
  "....ksssseesssssseessssk......",
  "....kssssssssssssssssssk......",
  "....kssssssskksssssssk........",
  ".....ksssssssssssssssk........",
  ".....kkppppppppppppkk.........",
  "....kpppppwwwwpppppppk........",
  "....kpppppwwwwpppppppk........",
  "...kpppkppppwwwwpppkpppk......",
  "...kpppkppppwwwwpppkpppk......",
  "...kpppkppppwwwwpppkpppk......",
  "...kpppkppppwwwwpppkaMpk......",
  "...kssskppppwwwwpppksssk......",
  "...kkkkkppppwwwwppppkkkkk.....",
  "....kkkkppppwwwwppppkkkk......",
  "....kppppppppppppppppk........",
  "....kqqqqqqqqqqqqqqqqk........",
  "....kqqqqqqqqqqqqqqqqk........",
  "....ksssssssk..ksssssssk......",
  "....ksssssssk..ksssssssk......",
  "....ksssssssk..ksssssssk......",
  "....ksssssssk..ksssssssk......",
  "....ksssssssk..ksssssssk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "...kkbbbbbbbbk.kkbbbbbbbbk....",
  "..............................",
];

// Dedicated pixel map for Mokou (30x36), drawn from the
// photo the user sent: voluminous messy black hair falling
// over the forehead and ears, black wayfarer sunglasses with
// a white glint, a white button-down shirt with a dark
// piping line down the placket, arms crossed over the
// chest, and dark trousers. Palette: h/H = hair, k =
// outline and sunglasses, w = lens glint, s = skin, r =
// lips, p/3 = shirt and its shadow side, q = trousers,
// b = shoes.
const MOKOU: string[] = [
  "..............................",
  ".....kk..kk...kk...kk..k......",
  "....khhhhhhhhhhhhhhhhhhhhk....",
  "...khhhhhhhhhhhhhhhhhhhhhk....",
  "...khHhhhhhhhhhhhhhhhhhhhk....",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khhhhhhhhhhhhhhhhhhhhhhhk...",
  "..khhhhhkkkkkkkkkkkkhhhhhk....",
  "..khhksssssssssssssssssskhhk..",
  "..khhkskkkkkkkkkkkkkkkkkkskhk.",
  "..khhkskwwkkkkkkkwwkkkkkkskhk.",
  "..khhkskkkkkkkkkkkkkkkkkkskhk.",
  "....khhkssssssssssssssskhhk...",
  "....kkkssssssrrrrsssssskkk....",
  ".....kksssssssssssssskk.......",
  ".......kkkkppppppppkkkk.......",
  "....kkppppppppppppppppppkk....",
  "...kppppppppppppppppppppppk...",
  "...kppppppppppkkppppppppppk...",
  "..kpppppppppppkkpppppppppppk..",
  "..kpppppppppppkkpppppppppppk..",
  "..kss3333333333kk3333333ssk...",
  "..ksssppppppppkkppppppssssk...",
  "...kppppppppppkkppppppppk.....",
  "...kppppppppppkkppppppppk.....",
  "....kpppppppppkkpppppppk......",
  "....kkppppppppkkppppppkk......",
  "....kqqqqqqqqqqqqqqqqqqk......",
  "....kqqqqqqqqk.kqqqqqqqk......",
  "....kqqqqqqqqk.kqqqqqqqk......",
  "....kqqqqqqqqk.kqqqqqqqk......",
  "....kqqqqqqqqk.kqqqqqqqk......",
  "....kbbbbbbbbk.kbbbbbbbk......",
  "...kkbbbbbbbbk.kkbbbbbbbk.....",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Futon-chan (30x36), drawn in code
// like every other fixed character: jagged short black hair,
// thick stern brows over a flat glare, a charcoal shirt with a
// burnt-orange collar, slate trousers, and the frying pan of
// 魔神流フルパワークッキング in his left hand — pan in steel
// greys with sizzling orange food. Palette: h = hair, s =
// skin, e = eyes, p/3 = shirt, a = collar and food, q =
// trousers, m/M = pan, b = shoes.
const FUTON: string[] = [
  "..............................",
  ".....kkkkkkkkkkkkkkkkkkkk.....",
  "....khhhhhhhhhhhhhhhhhhhhk....",
  "....khhhhhhhhhhhhhhhhhhhhk....",
  "...khhhhhhhhhhhhhhhhhhhhhhk...",
  "...khhhhhhhhhhhhhhhhhhhhhhk...",
  "...khhhhhhhhhhhhhhhhhhhhhhk...",
  "...khhksssssssssssssssskhhk...",
  "...khhksssssssssssssssskhhk...",
  "....kksssssssssssssssssskk....",
  "....kssskkkkksssskkkkksssk....",
  "....kssskksssssssskksssssk....",
  "....kssssssssssssssssssssk....",
  "....ksssssssskkkkssssssssk....",
  ".....kksssssssssssssssskk.....",
  "...........kssssssk...........",
  ".....kkppppppaaapppppppkk.....",
  "....kpppkppppppppppppkpppk....",
  "....kpppkppppppppppppkpppk....",
  "...kssskppppppppppppkssskmm...",
  "...kssskppppppppppppksskmmmm..",
  "...kssskppppppppppppksskmaamk.",
  "....kkkppppppppppppppkkkmk....",
  "......kppppppppppppppk..kk....",
  "......kppppppppppppppk........",
  "......kqqqqqqqqqqqqqqk........",
  "......kqqqqqqqqqqqqqqk........",
  "......kqqqqk....kqqqqk........",
  "......kqqqqk....kqqqqk........",
  "......kqqqqk....kqqqqk........",
  "......kqqqqk....kqqqqk........",
  ".....kbbbbbk....kbbbbbk.......",
  "....kbbbbbbbk..kbbbbbbbk......",
  "....kkkkkkkkk..kkkkkkkkk......",
  "..............................",
  "..............................",
];

// Dedicated pixel map for the Ender Dragon (30x36), drawn in
// code (the standing fallback for a fixed character): a black
// dragon in profile — a great wing rising over its back, gray
// horns and back spikes, a glowing purple eye, a spade-tipped
// tail curling at the left and clawed legs. Palette: p/P/3 =
// black body shades, q = wing membrane and belly, m = horns
// and spikes, a = ender-purple accents, e = eye, w = claws.
const ENDERDRAGON: string[] = [
  "..............................",
  "..............................",
  "...kk.........................",
  "..kqqk...............kk.......",
  "..kqqqk.............kmmk......",
  ".kqqqqqk...........kmmmmk.....",
  ".kqqqqqqk.........kmmmmmk.....",
  ".kqqkqqqqk.......kmkmmmmk.....",
  ".kqqk.kqqqk.....kpppppppk.....",
  "..kkk.kqqqqk...kpppppppppk....",
  "......kqqqqqk.kppppeeppppk....",
  ".......kqqqqqkpppppppppppk....",
  "........kkqqk.kppppppppppk....",
  "..........kkkppppppppkwwpk....",
  "............kpppppppk.kkk.....",
  ".....mm....kpppppppk..........",
  "....kppmk.kpppppppk...........",
  "...kpppppppppppppk............",
  "..kppppppppppppppppk..........",
  "..kppqqppppppppppppk..........",
  ".kppqqqqqqpppppppppk..........",
  ".kppqqqqqqqpppppppk...........",
  "kappqqqqqqpppppppk............",
  "kaakppqqqqppppppk.............",
  ".kaak.kppppppppk..............",
  "..kk...kppppppk...............",
  ".......kpppk.kppk.............",
  ".......kpppk.kppk.............",
  ".......kpppk.kppk.............",
  ".......kwwwk.kwwwk............",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Dedicated pixel map for Salamence (ボーマンダ), the dragon
// Mokou summons (30x36 canvas, creature in the upper half):
// huge red wings spread above a blue quadruped body, cream
// belly, a crested head with a pale jaw at the right, a
// tapering tail at the left and white-clawed legs. Palette:
// a/A/6 = wing reds, p/P/3 = body blues, q = belly and jaw,
// s = pale head shade, e = eye, w = claws, k = outline.
const BOOMANDA: string[] = [
  "..............................",
  "..............................",
  ".aa......................aa...",
  "kaaa....................aaak..",
  "kaaaa..................aaaak..",
  ".kaaaa................aaaak...",
  ".kaaaaa..............aaaaak...",
  "..kaaaaa............aaaaak....",
  "..kaaaaaa..........aaaaaak....",
  "...kaaaaaaa......aaaaaaak.....",
  "....kaaaaaaaaaaaaaaaaak.......",
  "....kkppppppppppppppkkkk......",
  "....kpppppppppppppppppppk.....",
  "...kppppppppppppppppppppepk...",
  "..kpppppppppppppppppppppqqk...",
  ".kppppppppppppppppppppppqqqk..",
  "...kppppppppppppppppppk.......",
  "....kppqqqqqqqqqqqqppk........",
  "....kkpqqqqqqqqqqqqpk.........",
  "....kppk..kppk...kppk..kppk...",
  "....kppk..kppk...kppk..kppk...",
  "....kwwk..kwwk...kwwk..kwwk...",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
];

// Non-humanoid body shapes on the same 30x36 canvas, drawn from the
// character's palette: p/P/3 = main body shades, q/Q/4 = belly/underside,
// a/A/6 = accent, h/H/2 = mane/crest, s = muzzle/inner ear, e/w = eyes.
// Each map sits at its own dy so the silhouette grounds like the humanoid.
const FORM_MAPS: Record<string, { dy: number; label: string; map: string[] }> = {
  slime: {
    dy: 13,
    label: "スライムのドット絵",
    map: [
      "..........kkkkkkkk..........",
      "........kkppppppppkk........",
      ".......kpPPPPPPPPPPpk.......",
      "......kpPPpppppppppppk......",
      ".....kpPppppppppppppppk.....",
      "....kppppppppppppppppppk....",
      "...kppppppppppppppppppppk...",
      "..kppppppppppppppppppppppk..",
      "..kppppkkkkppppppkkkkppppk..",
      "..kpppkweeekppppkweeekpppk..",
      "..kpppkweeekppppkweeekpppk..",
      "..kppppkkkkppppppkkkkppppk..",
      "..kppppppppkkkkkkppppppppk..",
      "..kppaappppppppppppppaappk..",
      "..kppppppppppppppppppppppk..",
      "...kqqqqqqqqqqqqqqqqqqk....",
      "...kqpkqqpkqqpkqqpkqqpk.....",
      "....kk.kk.kk.kk.kk.kk.......",
    ],
  },
  dragon: {
    dy: 3,
    label: "ドラゴンのドット絵",
    map: [
      ".knnk..................knnk.",
      ".knnk..................knnk.",
      "..knkkkkkkkkkkkkkkkkkkknk...",
      ".kqqqkkhhhhhhhhhhhhkkqqqk...",
      "kqaqaqkhHHhhhhhhHHhkqaqaqk..",
      "kqaaaqkkppppppppppkkaaaaqk..",
      ".kqqq.kppppppppppppk.qqqk...",
      "..kk.kppkweekppkweekppk.kk..",
      "....kppppppppppppppppppk....",
      "....kpppsssssssssssssppk....",
      "....kppppksssssssskppppk....",
      ".....kkpppssssssssppkk......",
      "..kkk.kppppppppppppk.kkk....",
      ".kqqqk.kppqqqqqqppk.kqqqk...",
      ".kqqqkk.kpqqqqqqpk.kkqqqk...",
      "..kkk...kpqqqqqqpk...kkk....",
      "........kpqqqqqqpk..........",
      ".......kppqqqqqqppk.........",
      "......kpppqqqqqqpppk...kkk..",
      ".....kppppppppppppppkkkaaak.",
      ".....kkkkppppppppkkk..kaaaak",
      ".........kkkkkkkk......kkk..",
      "........kpppk.kpppk.........",
      "........kpppk.kpppk.........",
      ".......kkpppk.kkpppk........",
      ".......kaaaak.kaaaak........",
      "........kkkk...kkkk.........",
    ],
  },
  beast: {
    dy: 11,
    label: "けものドット絵",
    map: [
      "..kk........................",
      ".kpppk......................",
      ".kpPppk.................kk..",
      "..kpppk................kppk.",
      ".kkppppkkkkkkkkkkkkkkppppk..",
      "kpspppppppppppppppppppppppk.",
      "kppkwepppppaapppppppppppppk.",
      ".kkppppppppppppppppppppppk..",
      "...kqqqqqqqqqqqqqqqqqqqqk...",
      "...kppppppppppppppppppppk...",
      "....kppk..kppk...kppk.kppk..",
      "....kppk..kppk...kppk.kppk..",
      "....kppk..kppk...kppk.kppk..",
      "....kppk..kppk...kppk.kppk..",
      "...kkppkk.kppk...kppk.kppk..",
      "...kaaaak.kaak..kaaaak.kaak.",
      "....kkkk...kkk....kkkk..kk..",
    ],
  },
  bird: {
    dy: 6,
    label: "とりのドット絵",
    map: [
      ".............khk............",
      "............khHHk...........",
      ".............khk............",
      ".......kkkkkkkkkkkkk........",
      ".....kkpppppppppppppkk......",
      "....kpPPpppppppppppppPk.....",
      "...kpppppppppppppppppppk....",
      "..kqqkppkweekppkweekppkqqk..",
      "..kqqqkppppppppppppppkqqqk..",
      "..kqaqkpppppkaakpppppkqaqk..",
      "...kkk.kppppkaaaakpppk.kkk..",
      "....kqqkpppppkaakppppkqqk...",
      "....kqqqkpppppppppppkqqqk...",
      ".....kqqqkqqqqqqqqkqqqk.....",
      "......kkkkqqqqqqqqkkkk......",
      ".........kqqqqqqqqk.........",
      "........khhkqqqqkhhk........",
      ".......khhhk.kk.khhhk.......",
      "......khhhhk....khhhhk......",
      ".......kkkk......kkkk.......",
      "..........kggkkggk..........",
      ".........kggggggggk.........",
    ],
  },
  serpent: {
    dy: 5,
    label: "へびのドット絵",
    map: [
      "..........kkkkkkkk..........",
      "........kkppppppppkk..kCk...",
      ".......kpPPpppppppppk.kCk...",
      ".......kpppkweekpppk..k.....",
      ".......kpppppppppppk........",
      "........kpppsssspppk........",
      ".........kkppppppkk.........",
      "...........kppppk...........",
      "..........kpppppk...........",
      ".........kppppppk...........",
      "........kpppppppk..kkk......",
      ".......kppppppppkkkpppk.....",
      "......kpppppppppppppppk.....",
      ".....kppppppppppppppppk.....",
      "....kppqqqqqqqqqqqqqqppk....",
      "...kpqqqqqqqqqqqqqqqqqqpk...",
      "..kpqqkqqkqqkqqkqqkqqkqqpk..",
      "..kppppppppppppppppppppppk..",
      "...kkkkkkkkkkkkkkkkkkkkkk...",
    ],
  },
  golem: {
    dy: 6,
    label: "ゴーレムのドット絵",
    map: [
      ".........kkkkkkkkk..........",
      "........kmmmmmmmmmmk........",
      "........kmMmmmmmmmMk........",
      "........kmmkaakmmmMk........",
      "........kmmmmmmmmmMk........",
      ".........kkkkkkkkkk.........",
      "..kkkkkkkkkkkkkkkkkkkkkkk...",
      ".kmmmmmmmmmmmmmmmmmmmmmmmk..",
      ".kmMMmmmmmkaakmmmmmmmmMMmk..",
      ".kmmmmmmmmmmmmmmmmmmmmmmmk..",
      "..k5mmmmmmmmmmmmmmmmmm5mk...",
      "..kmmk.kpppppppppppk.kmmk...",
      "..kmmk.kpqqqqqqqqqpk.kmmk...",
      "..kmmk.kpqqqqqqqqqpk.kmmk...",
      "..kmmk.kpqqqqqqqqqpk.kmmk...",
      "..kmmk.kpppppppppppk.kmmk...",
      "...kk..kkppppppppkk..kk.....",
      ".......kp33pppp33ppk........",
      ".......kp33pk..kp33pk.......",
      ".......kp33pk..kp33pk.......",
      ".......kp33pk..kp33pk.......",
      "......kmmmmmk..kmmmmmk......",
      "......kkkkkkk..kkkkkkk......",
    ],
  },
  ghost: {
    dy: 7,
    label: "おばけのドット絵",
    map: [
      ".......kkkkkkkkkkkkkk.......",
      ".....kkwwwwwwwwwwwwwwkk.....",
      "....kwwNNNNNNNNNNNNNNwwk....",
      "...kwNNNNwwwwwwwwwwwwNNwk...",
      "...kwNNwwwwwwwwwwwwwwNNwk...",
      "..kwNNwwkweekwwkweekwwNNwk..",
      "..kwNNwwkweekwwkweekwwNNwk..",
      ".kawNNwwwwwwwwwwwwwwwwNNwak.",
      ".kaawNwwwwwwkkkwwwwwwNwaak..",
      "..kk.kwwwwwwwwwwwwwwk.kk....",
      ".....kwNNwwwwwwwwwwNNwk.....",
      ".....kwNNNwwwwwwwwNNNwk.....",
      ".....kwNNNNwwwwwwNNNNwk.....",
      ".....kwNNNNNNwwNNNNNNwk.....",
      ".....kwNNNwwwwwwNNNwk.......",
      ".....kwNNwkwwwwkwNNwk.......",
      ".....kwwk.kwwwwk.kwwk.......",
      ".....kkk...kkkk...kkk.......",
    ],
  },
  fish: {
    dy: 10,
    label: "さかなのドット絵",
    map: [
      "............................",
      ".................kk.........",
      "................kppk..kk....",
      "...............kppppkkppk...",
      "..kk.........kppppppppppk...",
      ".kppk......kppppppppppppk...",
      ".kpppk...kpppp8pppppppppk...",
      "..kppppkkpppkweekpppppppk...",
      "..kppppppppppppppppppppk....",
      ".kpppk...kpppaappppppppk....",
      ".kppk......kppppppppppk.....",
      "..kk.........kkppppkk.......",
      ".................kk..kqqk...",
      "......................kqqk..",
      ".......................kk...",
    ],
  },
  octopus: {
    dy: 7,
    label: "たこのドット絵",
    map: [
      ".......kkkkkkkkkkkkkk.......",
      ".....kkppppppppppppppkk.....",
      "....kpPPppppppppppppppPk....",
      "...kppppppppppppppppppppk...",
      "...kppppkweekppkweekppppk...",
      "...kppppkweekppkweekppppk...",
      "....kppppssssssssssppppk....",
      "....kppppppkkkkkkppppppk....",
      ".....kkppppppppppppkkk......",
      "....kppk.kppk..kppk.kppk....",
      "...kpppk.kpppk.kppk.kpppk...",
      "...kpPk...kppk..kpPk..kpk...",
      "....kk.....kk....kk....kk...",
    ],
  },
  plant: {
    dy: 6,
    label: "しょくぶつのドット絵",
    map: [
      "..........khhk..............",
      ".........khHHHhk....khk.....",
      "..........khhk....khHHhk....",
      "............k......khhk.....",
      ".....kkkkkkkkkkkkkkkkk......",
      "....kpppppppppppppppppk.....",
      "...kpPPppppppppppppppPpk....",
      "...kppppkweekppkweekpppk....",
      "...kppppppppkkpppppppppk....",
      "....kppppssssssssppppk......",
      ".....kkppppppppppkkk........",
      ".........kqqqqqqk...........",
      "........kqqqqqqqqk..........",
      ".......k4444444444k.........",
      ".......k4qqqqqqqq4k.........",
      "........kkkkkkkkkk..........",
    ],
  },
  robot: {
    dy: 5,
    label: "ロボットのドット絵",
    map: [
      "............kaak............",
      "...........kaAAak...........",
      "............kaak............",
      ".........kkkkkkkkkk.........",
      "........kmmmmmmmmmmk........",
      "........kmMmmmmmmMmk........",
      "........kmmkAAkmmAAk........",
      "........kmmmmmmmmmmk........",
      "........kmMmmkkmmMmk........",
      ".........kkkkkkkkkk.........",
      "..kkk.kppppppppppppk.kkk....",
      ".kmmmk.kpqqqqqqqqqpk.kmmmk..",
      ".kmmmk.kpqqkaaaakqqpk.kmmmk.",
      "..kkk..kpqqkaaaakqqpk..kkk..",
      ".......kpqqqqqqqqqpk........",
      ".......kpppppppppppk........",
      "........kkkk..kkkkk.........",
      ".......kpppk...kpppk........",
      ".......kpppk...kpppk........",
      "......kmmmmmk..kmmmmmk......",
      "......kkkkkkk..kkkkkkk......",
    ],
  },
  cat: {
    dy: 9,
    label: "ねこのドット絵",
    map: [
      "..kk..................kk....",
      ".kppk................kppk...",
      ".kpPpk..............kpPpk...",
      "..kppppkkkkkkkkkkkkppppk....",
      "...kppppppppppppppppppk.....",
      "...kpppkweekppppkweekppk....",
      "...kpppppppppppppppppppk....",
      "....kppppssssssssspppk......",
      "....kkppppppppppppppkk......",
      "..kppppppppppppppppppppk.kk.",
      ".kpppppppppppppppppppppkppk.",
      ".kqqqqqqqqqqqqqqqqqqqqkppk..",
      "..kpppppppppppppppppppk.kk..",
      "...kppk....kppk....kppk.....",
      "...kaak....kaak....kaak.....",
      "....kk......kk......kk......",
    ],
  },
  sushi_nigiri: {
    dy: 9,
    label: "にぎり寿司のドット絵",
    map: [
      ".....kkkkkkkkkkkkkkkkkk.....",
      "...kkppppppppppppppppppkk...",
      "..kpPPPPppppppppppppppppPk..",
      "..kppppppppppppppppppppppk..",
      "...kkppppppppppppppppkkk....",
      ".....kkkkkkkkkkkkkkkk.......",
      "...kkwwwwwwwwwwwwwwwwkk.....",
      "..kwwNNNNwwwwwwwwwwNNwwk....",
      "..kwNwwkweekwwwwkweekwNwk...",
      "..kwNwwkweekwwwwkweekwNwk...",
      "..kwwwwwsssssssswwwwwwk.....",
      "...kwwwwwwkkkkwwwwwwk.......",
      "....kkkkkkkkkkkkkkkkk.......",
      "......kwwk......kwwk........",
      "......kaak......kaak........",
      ".......kk........kk.........",
    ],
  },
  sushi_maki: {
    dy: 8,
    label: "巻き寿司のドット絵",
    map: [
      "......kkkkkkkkkkkkkkkk......",
      "....kk1111111111111111kk....",
      "...k11wwwwwwwwwwwwwwww11k...",
      "..k1wwwwwwwwwwwwwwwwwwww1k..",
      "..k1wwwkkkkkkkkkkkkkkwww1k..",
      "..k1wwkppppppppppppkww1k....",
      "..k1wwkpPPppppppPPpkww1k....",
      "..k1wwkpppaaaappppkww1k.....",
      "..k1wwkpppaaaappppkww1k.....",
      "..k1wwkpppppppppppkww1k.....",
      "..k1wwwkkkkkkkkkkkkwww1k....",
      "...k11wwwwwwwwwwwwww11k.....",
      "....kk11111111111111kk......",
      "......kkkkkkkkkkkkkk........",
      ".....kweek..........kweek...",
      "......kkk............kkk....",
    ],
  },
  shrimp: {
    dy: 8,
    label: "エビ寿司のドット絵",
    map: [
      ".....................kkkk...",
      "...................kkppppk..",
      ".................kkppPPppk..",
      "...............kppppppppk...",
      ".............kppkppppkppk...",
      "...........kppppkppkppppk...",
      ".........kppppppppppppppk...",
      "........kppkweekppppppppk...",
      ".......kppppppppppppppk.....",
      "...kkwwwwwwwwwwwwwwwwkk.....",
      "..kwwNNNNwwwwwwwwwwNNwwk....",
      "..kwNwwwwwwwwwwwwwwNNwwk....",
      "...kwwwwwwkkkkwwwwwwk.......",
      "....kkkkkkkkkkkkkkkkk.......",
      "......kwwk......kwwk........",
      ".......kk........kk.........",
    ],
  },
};

interface Rect {
  x: number;
  y: number;
  w: number;
  color: string;
}

// Scale a palette color (#rrggbb or rgb(r,g,b)) by a light
// factor, for the realistic shading pass below.
function scaleColor(color: string, f: number): string {
  if (f === 1) return color;
  let r = 0;
  let g = 0;
  let b = 0;
  if (color.startsWith("#")) {
    const n = parseInt(color.slice(1), 16);
    r = (n >> 16) & 255;
    g = (n >> 8) & 255;
    b = n & 255;
  } else {
    const m = color.match(/\d+(?:\.\d+)?/g);
    if (!m || m.length < 3) return color;
    r = Number(m[0]);
    g = Number(m[1]);
    b = Number(m[2]);
  }
  const cl = (v: number) => Math.min(255, Math.max(0, Math.round(v * f)));
  return `rgb(${cl(r)},${cl(g)},${cl(b)})`;
}

// Realistic light: a soft key light from the upper left over a
// gentle top-to-bottom falloff, quantized so horizontal runs of
// one tone still merge into single rects. This gives every
// sprite volumetric shading and finer tonal steps instead of
// flat color fills.
function lightFactor(x: number, y: number): number {
  const fy = 1.12 - (Math.min(35, Math.max(0, y)) / 35) * 0.24;
  const fx = 1.06 - (Math.min(29, Math.max(0, x)) / 29) * 0.12;
  return Math.round((fy * fx) / 0.03) * 0.03;
}

// Merge horizontal runs of identical shaded color into single
// rects. Every pixel is lit by lightFactor, so flat palette
// fills become smooth, realistic gradations.
function layerRects(
  map: string[],
  dx: number,
  dy: number,
  pal: Palette,
): Rect[] {
  const rects: Rect[] = [];
  map.forEach((row, y) => {
    let runColor = "";
    let runStart = 0;
    for (let x = 0; x <= row.length; x++) {
      const ch = x < row.length ? (row[x] as string) : ".";
      const base = ch !== "." && ch !== " " ? pal[ch] : undefined;
      const color = base ? scaleColor(base, lightFactor(dx + x, dy + y)) : "";
      if (color !== runColor) {
        if (runColor) {
          rects.push({ x: dx + runStart, y: dy + y, w: x - runStart, color: runColor });
        }
        runColor = color;
        runStart = x;
      }
    }
  });
  return rects;
}

// The layered pixel composition for a non-fixed character
// (body form, or humanoid body + hair + headgear + weapon +
// back), as shaded rects on the 30x36 grid. This is only
// the small cut-out silhouette for battle pop-ups — never a
// card illustration (player rule 2026-12-15: card faces wear
// real generated pictures only, in every build).
export interface SpriteRect {
  x: number;
  y: number;
  w: number;
  color: string;
}

export function spriteRects(appearance: Appearance): SpriteRect[] {
  const pal = buildPalette(appearance);
  const formMap =
    appearance.form && appearance.form !== "humanoid"
      ? FORM_MAPS[appearance.form]
      : undefined;
  if (formMap) return layerRects(formMap.map, 0, formMap.dy, pal);
  const rects: Rect[] = [];
  const back = BACKS[appearance.back];
  if (back) rects.push(...layerRects(back.map, back.dx, back.dy, pal));
  rects.push(...layerRects(BODY, 3, 2, pal));
  const hair = HAIR_STYLES[appearance.hairStyle] ?? HAIR_STYLES[0];
  if (hair && appearance.headgear !== "helmet" && appearance.headgear !== "horned") {
    rects.push(...layerRects(hair, 3, 2, pal));
  }
  const gear = HEADGEAR[appearance.headgear];
  if (gear) rects.push(...layerRects(gear, 3, 2, pal));
  const weapon = WEAPONS[appearance.weapon];
  if (weapon) rects.push(...layerRects(weapon.map, weapon.dx, weapon.dy, pal));
  return rects;
}

export function Sprite({
  appearance,
  className,
  disguiseBroken = false,
  superSaiyan = false,
  kaioken = false,
  talentReleased = false,
  bloomed = false,
}: {
  appearance: Appearance;
  className?: string;
  // Mimikyu only: once ばけのかわ has triggered, the costume's head
  // flops limply backwards and stays tilted for the rest of the battle.
  disguiseBroken?: boolean;
  // Goku only: his transformation states swap in dedicated artwork.
  superSaiyan?: boolean;
  kaioken?: boolean;
  // Ayanokoji only: once 能ある鷹 releases his hidden ability, the
  // sharp-eyed art replaces the base art.
  talentReleased?: boolean;
  // Hanakappa only: once とりあえず花を咲かせよう has triggered,
  // the flower on his head blooms wide.
  bloomed?: boolean;
}) {
  const pal = buildPalette(appearance);
  if (appearance.species === "takada") {
    // The user's own dot picture, used as-is (see the import above).
    return (
      <img
        src={takadaImg}
        className={className}
        style={{ imageRendering: "pixelated", objectFit: "contain" }}
        role="img"
        aria-label="高田健志のドット絵"
        alt=""
      />
    );
  }
  if (appearance.species === "hanjou") {
    // The user's own dot picture, used as-is (see the import above).
    return (
      <img
        src={hanjouImg}
        className={className}
        style={{ imageRendering: "pixelated", objectFit: "contain" }}
        role="img"
        aria-label="はんじょうのドット絵"
        alt=""
      />
    );
  }
  // All remaining fixed characters render from their dedicated
  // pixel maps below — transparent from the first pixel, in
  // every state (transformed, disguise-broken, bloomed…).
  if (appearance.species === "goku") {
    const map = superSaiyan ? GOKU_SSJ : kaioken ? GOKU_KAIOKEN : GOKU;
    const rects = layerRects(map, 0, 0, pal);
    return (
      <svg
        viewBox="0 0 30 36"
        className={className}
        style={{ imageRendering: "pixelated", objectFit: "contain" }}
        role="img"
        aria-label={
          superSaiyan
            ? "スーパーサイヤ人孫悟空のドット絵"
            : kaioken
              ? "界王拳孫悟空のドット絵"
              : "孫悟空のドット絵"
        }
      >
        <ellipse cx="15" cy="35" rx="10" ry="1.1" fill="#000" opacity="0.28" />
        {rects.map((r, i) => (
          <rect key={i} x={r.x} y={r.y} width={r.w} height={1.02} fill={r.color} />
        ))}
      </svg>
    );
  }
  if (appearance.species === "mimikyu") {
    // Head and body are separate layers so the head can flop back
    // around the neck (y=17) when the disguise breaks.
    const headRects = layerRects(MIMIKYU.slice(0, 17), 0, 0, pal);
    const bodyRects = layerRects(MIMIKYU.slice(17), 0, 17, pal);
    return (
      <svg
        viewBox="0 0 30 36"
        className={className}
        style={{ imageRendering: "pixelated", objectFit: "contain" }}
        role="img"
        aria-label="ミミッキュのドット絵"
      >
        <ellipse cx="15" cy="35" rx="10" ry="1.1" fill="#000" opacity="0.28" />
        {bodyRects.map((r, i) => (
          <rect key={`b-${i}`} x={r.x} y={r.y} width={r.w} height={1.02} fill={r.color} />
        ))}
        <g
          style={
            disguiseBroken
              ? {
                  transform: "rotate(-18deg)",
                  transformOrigin: "15px 17px",
                  transformBox: "view-box",
                  animation: "head-flop 0.7s ease-out both",
                }
              : undefined
          }
        >
          {headRects.map((r, i) => (
            <rect key={`h-${i}`} x={r.x} y={r.y} width={r.w} height={1.02} fill={r.color} />
          ))}
        </g>
      </svg>
    );
  }
  if (appearance.species === "hanakappa") {
    const map = bloomed ? HANAKAPPA_BLOOM : HANAKAPPA;
    const rects = layerRects(map, 0, 0, pal);
    return (
      <svg
        viewBox="0 0 30 36"
        className={className}
        style={{ imageRendering: "pixelated", objectFit: "contain" }}
        role="img"
        aria-label={bloomed ? "はなかっぱのドット絵（花が咲き誇っている）" : "はなかっぱのドット絵"}
      >
        <ellipse cx="15" cy="35" rx="10" ry="1.1" fill="#000" opacity="0.28" />
        {rects.map((r, i) => (
          <rect key={i} x={r.x} y={r.y} width={r.w} height={1.02} fill={r.color} />
        ))}
      </svg>
    );
  }
  const speciesMap =
    appearance.species === "pikachu"
      ? { map: PIKACHU, label: "ピカチュウのドット絵" }
      : appearance.species === "satoshi"
        ? { map: SATOSHI, label: "サトシのドット絵" }
        : appearance.species === "bulbasaur"
          ? { map: BULBASAUR, label: "フシギダネのドット絵" }
          : appearance.species === "ivysaur"
            ? { map: IVYSAUR, label: "フシギソウのドット絵" }
            : appearance.species === "venusaur"
              ? { map: VENUSAUR, label: "フシギバナのドット絵" }
              : appearance.species === "charmander"
                ? { map: CHARMANDER, label: "ヒトカゲのドット絵" }
                : appearance.species === "charmeleon"
                  ? { map: CHARMELEON, label: "リザードのドット絵" }
                  : appearance.species === "charizard"
                    ? { map: CHARIZARD, label: "リザードンのドット絵" }
                    : appearance.species === "squirtle"
                      ? { map: SQUIRTLE, label: "ゼニガメのドット絵" }
                      : appearance.species === "wartortle"
                        ? { map: WARTORTLE, label: "カメールのドット絵" }
                        : appearance.species === "blastoise"
                          ? { map: BLASTOISE, label: "カメックスのドット絵" }
          : appearance.species === "saitama"
            ? { map: SAITAMA, label: "サイタマのドット絵" }
            : appearance.species === "doraemon"
              ? { map: DORAEMON, label: "ドラえもんのドット絵" }
              : appearance.species === "kirby"
                ? { map: KIRBY, label: "カービィのドット絵" }
                : appearance.species === "tornadus"
                  ? { map: TORNADUS, label: "トルネロスのドット絵" }
                  : appearance.species === "mimikyu"
                    ? { map: MIMIKYU, label: "ミミッキュのドット絵" }
                    : appearance.species === "noctis"
                      ? { map: NOCTIS, label: "ノクティスのドット絵" }
                      : appearance.species === "slime"
                        ? { map: SLIME, label: "スライムのドット絵" }
                        : appearance.species === "yusha"
                          ? { map: YUSHA, label: "勇者のドット絵" }
                          : appearance.species === "ayanokoji"
                            ? talentReleased
                              ? { map: AYANOKOJI_SHARP, label: "綾小路清隆のドット絵（実力解放）" }
                              : { map: AYANOKOJI, label: "綾小路清隆のドット絵" }
                            : appearance.species === "lusamine"
                              ? { map: LUSAMINE, label: "ルザミーネのドット絵" }
                              : appearance.species === "hunter"
                                ? { map: HUNTER, label: "ハンターのドット絵" }
                                : appearance.species === "link"
                                  ? { map: LINK, label: "リンクのドット絵" }
                                  : appearance.species === "metagross"
                                    ? { map: METAGROSS, label: "メタグロスのドット絵" }
                                    : appearance.species === "nana"
                                      ? { map: NANA, label: "柊ナナのドット絵" }
                                      : appearance.species === "hanako"
                                        ? { map: HANAKO, label: "花子くんのドット絵" }
                                        : appearance.species === "terrakion"
                                          ? { map: TERRAKION, label: "テラキオンのドット絵" }
                                          : appearance.species === "duo"
                                            ? { map: DUO, label: "デュオのドット絵" }
                                            : appearance.species === "jibanyan"
                                              ? { map: JIBANYAN, label: "ジバニャンのドット絵" }
                                              : appearance.species === "whisper"
                                                ? { map: WHISPER, label: "ウィスパーのドット絵" }
                                                : appearance.species === "buchinyan"
                                                  ? { map: BUCHINYAN, label: "ブチニャンのドット絵" }
                                                  : appearance.species === "keita"
                                                    ? { map: KEITA, label: "天野ケータのドット絵" }
                                                    : appearance.species === "mokou"
                                                        ? { map: MOKOU, label: "もこうのドット絵" }
                                                        : appearance.species === "futon"
                                                          ? { map: FUTON, label: "布団ちゃんのドット絵" }
                                                          : appearance.species === "boomanda"
                                                          ? { map: BOOMANDA, label: "ボーマンダのドット絵" }
                                                          : appearance.species === "enderdragon"
                                                            ? { map: ENDERDRAGON, label: "エンダードラゴンのドット絵" }
                                                            : null;
  if (speciesMap) {
    const rects = layerRects(speciesMap.map, 0, 0, pal);
    return (
      <svg
        viewBox="0 0 30 36"
        className={className}
        style={{ imageRendering: "pixelated", objectFit: "contain" }}
        role="img"
        aria-label={speciesMap.label}
      >
        <ellipse cx="15" cy="35" rx="10" ry="1.1" fill="#000" opacity="0.28" />
        {rects.map((r, i) => (
          <rect key={i} x={r.x} y={r.y} width={r.w} height={1.02} fill={r.color} />
        ))}
      </svg>
    );
  }
  const formMap =
    appearance.form && appearance.form !== "humanoid"
      ? FORM_MAPS[appearance.form]
      : undefined;
  if (formMap) {
    const rects = layerRects(formMap.map, 0, formMap.dy, pal);
    return (
      <svg
        viewBox="0 0 30 36"
        className={className}
        style={{ imageRendering: "pixelated", objectFit: "contain" }}
        role="img"
        aria-label={formMap.label}
      >
        <ellipse cx="15" cy="35" rx="10" ry="1.1" fill="#000" opacity="0.28" />
        {rects.map((r, i) => (
          <rect key={i} x={r.x} y={r.y} width={r.w} height={1.02} fill={r.color} />
        ))}
      </svg>
    );
  }
  const rects: Rect[] = [];
  const back = BACKS[appearance.back];
  if (back) rects.push(...layerRects(back.map, back.dx, back.dy, pal));
  rects.push(...layerRects(BODY, 3, 2, pal));
  const hair = HAIR_STYLES[appearance.hairStyle] ?? HAIR_STYLES[0];
  if (hair && appearance.headgear !== "helmet" && appearance.headgear !== "horned") {
    rects.push(...layerRects(hair, 3, 2, pal));
  }
  const gear = HEADGEAR[appearance.headgear];
  if (gear) rects.push(...layerRects(gear, 3, 2, pal));
  const weapon = WEAPONS[appearance.weapon];
  if (weapon) rects.push(...layerRects(weapon.map, weapon.dx, weapon.dy, pal));

  return (
    <svg
      viewBox="0 0 30 36"
      className={className}
      style={{ imageRendering: "pixelated", objectFit: "contain" }}
      role="img"
      aria-label="キャラクターのドット絵"
    >
      <ellipse cx="15" cy="35" rx="10" ry="1.1" fill="#000" opacity="0.28" />
        {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1.02} fill={r.color} />
      ))}
    </svg>
  );
}

// Item-card illustrations keyed by item name: the two mega
// stones wear their orb designs (light-blue with a black /
// blue flame swirl for X, orange with a red / yellow swirl
// for Y).
