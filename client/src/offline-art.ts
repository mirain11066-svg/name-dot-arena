// nda-offline-orica-art-v1: 通信しないモードでもオリカ生成。
//
// 外部通信を拒否した端末内モードでは、イラスト生成サービスへ
// 名前や見た目の指示を送れない。以前は箱絵が名前と一致しない
// オリカが「イラスト生成が完了しなかった」で詰み、チュート
// リアル初回で先へ進めない新規ユーザーが出た（2027-01-02
// ほりだしレビュー感想）。そこで、通信を一切使わず端末内の
// Canvasだけでドット絵イラストを生成する。
//
// - 名前・性別・カスタム指示から決まるseedで、同じ名前は
//   必ず同じ絵になる（オンライン生成と同じ約束）。
// - 属性で背景の場所・色・粒子が、姿（form）で体の形が、
//   appearanceの色・髪型・頭装備・武器・背中装備で見た目が
//   決まる。カスタム指示の色・猫耳・翼などの言葉も拾う。
// - 256x358ドット格子に描いて階調を落とし、x3ニアレスト
//   拡大する。オンライン生成のdotifyと同じ寸法・質感。
// - 覚醒は元カードと同じseed・同じ姿で、オーラと装飾だけ
//   強くする（別キャラにしない）。
// - 通信ONの通常生成は今まで通り生成サービスが正で、
//   これは通信OFFの時だけ使う。

export interface OfflineArtCard {
  name: string;
  epithet?: string;
  classId?: string;
  elementId?: string;
  subElementId?: string | null;
  rarity?: string;
  appearance: {
    form?: string;
    skin?: string;
    hairStyle?: number;
    hair?: string;
    primary?: string;
    secondary?: string;
    accent?: string;
    headgear?: string;
    weapon?: string;
    back?: string;
    eye?: string;
    gender?: "male" | "female";
    customArtInstruction?: string;
    species?: string;
  };
}

const W = 256;
const H = 358;
const OUTLINE = "#17122b";

function hashSeed(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Rgb = [number, number, number];
function rgb(hex: string | undefined, fallback: string): Rgb {
  const s = /^#[0-9a-fA-F]{6}$/.test(hex ?? "") ? (hex as string) : fallback;
  const n = parseInt(s.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function css(c: Rgb): string {
  return `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
}
function shade(c: Rgb, f: number): Rgb {
  return [
    Math.min(255, Math.max(0, c[0] * f)),
    Math.min(255, Math.max(0, c[1] * f)),
    Math.min(255, Math.max(0, c[2] * f)),
  ];
}
function mix(a: Rgb, b: Rgb, t: number): Rgb {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
const WHITE: Rgb = [255, 255, 255];
const BLACK: Rgb = [23, 18, 43];

interface Scene {
  skyTop: Rgb; skyMid: Rgb; skyBot: Rgb; far: Rgb; mid: Rgb;
  ground: Rgb; groundDark: Rgb; glow: Rgb; particle: Rgb; kind: string;
}

const SCENES: Record<string, [string, string, string, string, string, string, string, string]> = {
  // skyTop, skyMid, skyBot, far, mid, ground, glow, kind
  fire: ["#2a0f2e", "#7a1e2e", "#e85a2a", "#4a1626", "#6e2430", "#3a1a24", "#ffb03a", "volcano"],
  flame: ["#2a0f2e", "#7a1e2e", "#e85a2a", "#4a1626", "#6e2430", "#3a1a24", "#ffb03a", "volcano"],
  water: ["#0b2a5e", "#14639e", "#3ab0d9", "#0e3a6e", "#175e8a", "#0d4a6e", "#aee9ff", "sea"],
  wind: ["#2a7ab0", "#5ac2d9", "#c8f2e8", "#3a8a9e", "#4aa88a", "#3a8a5a", "#ffffff", "sky"],
  leaf: ["#173a2e", "#2e7a4a", "#8ad98a", "#1e4a34", "#2e6e42", "#245e36", "#e8ffb0", "forest"],
  forest: ["#173a2e", "#2e7a4a", "#8ad98a", "#1e4a34", "#2e6e42", "#245e36", "#e8ffb0", "forest"],
  thunder: ["#1a1a4a", "#3a3a8a", "#8a7ad9", "#24245e", "#3a3a72", "#2a2a4e", "#ffe680", "storm"],
  electric: ["#1a1a4a", "#3a3a8a", "#8a7ad9", "#24245e", "#3a3a72", "#2a2a4e", "#ffe680", "storm"],
  light: ["#4a7ad9", "#8ac2f2", "#fff2c8", "#6a9ad9", "#8ab88a", "#5a9a6a", "#fff8d8", "castle"],
  holy: ["#4a7ad9", "#8ac2f2", "#fff2c8", "#6a9ad9", "#8ab88a", "#5a9a6a", "#fff8d8", "castle"],
  psycho: ["#2a1450", "#5a2a8a", "#c86ad9", "#3a1e66", "#4e2a7a", "#331a52", "#ffb0f2", "cosmos"],
  dark: ["#0d0a24", "#241a4a", "#4a2a72", "#171233", "#241a4a", "#171233", "#b08aff", "cosmos"],
  metal: ["#2a3442", "#4e5e72", "#9ab0c2", "#36424e", "#46586a", "#2e3a46", "#e8f2ff", "factory"],
  lovely: ["#7a2a5e", "#d95a9a", "#ffc2dd", "#9a3a72", "#b04a7a", "#7a3a5e", "#fff0f7", "garden"],
  horror: ["#12081c", "#2e1438", "#5e2442", "#1c0e28", "#2e1838", "#1c1024", "#ff5a6a", "graveyard"],
  brave: ["#8a3a1e", "#e88a3a", "#ffd98a", "#7a4a2e", "#9a6a42", "#6e4e30", "#fff2b0", "plains"],
  battle: ["#8a3a1e", "#e88a3a", "#ffd98a", "#7a4a2e", "#9a6a42", "#6e4e30", "#fff2b0", "plains"],
  faker: ["#1e2a3a", "#3a5a72", "#7ab0a8", "#26364a", "#33505e", "#22303e", "#a8ffe8", "town"],
  creepy: ["#14241a", "#2e4a34", "#6a9a5a", "#1c3324", "#2a4630", "#1e3626", "#c8ffa8", "swamp"],
  poison: ["#14241a", "#2e4a34", "#6a9a5a", "#1c3324", "#2a4630", "#1e3626", "#c8ffa8", "swamp"],
  dragon: ["#241038", "#5e2a72", "#d98a5a", "#33184a", "#47245e", "#2e1a42", "#ffd98a", "volcano"],
  earth: ["#4a3420", "#9a6e42", "#e8c28a", "#6e4e30", "#86603c", "#5e442a", "#ffe8b0", "canyon"],
  ground: ["#4a3420", "#9a6e42", "#e8c28a", "#6e4e30", "#86603c", "#5e442a", "#ffe8b0", "canyon"],
  ice: ["#2a5a8a", "#6ab0d9", "#e8f7ff", "#4a84b0", "#6a9ec2", "#d8eef7", "#ffffff", "snow"],
  normal: ["#3a6ab0", "#6ab0e8", "#c8e8ff", "#4a7ab0", "#5a9a72", "#4a8a5a", "#fff2b0", "plains"],
  none: ["#3a6ab0", "#6ab0e8", "#c8e8ff", "#4a7ab0", "#5a9a72", "#4a8a5a", "#fff2b0", "plains"],
};

function sceneFor(elementId: string | undefined): Scene {
  const s = SCENES[elementId ?? "normal"] ?? SCENES.normal!;
  return {
    skyTop: rgb(s[0], "#3a6ab0"), skyMid: rgb(s[1], "#6ab0e8"), skyBot: rgb(s[2], "#c8e8ff"),
    far: rgb(s[3], "#4a7ab0"), mid: rgb(s[4], "#5a9a72"), ground: rgb(s[5], "#4a8a5a"),
    groundDark: shade(rgb(s[5], "#4a8a5a"), 0.62), glow: rgb(s[6], "#fff2b0"),
    particle: rgb(s[6], "#fff2b0"), kind: s[7],
  };
}

const COLOR_WORDS: [RegExp, string][] = [
  [/赤|レッド|red/i, "#d92b3a"], [/青|ブルー|blue/i, "#2a6ad9"],
  [/水色|空色|シアン|cyan/i, "#3ab0d9"], [/緑|グリーン|green/i, "#2e9d5a"],
  [/黄|イエロー|yellow/i, "#f4c92f"], [/紫|パープル|purple/i, "#7a3ab0"],
  [/ピンク|pink/i, "#e86a9a"], [/白|ホワイト|white/i, "#f2f2f7"],
  [/黒|ブラック|black/i, "#23232e"], [/金|ゴールド|gold/i, "#e8c33a"],
  [/銀|シルバー|silver/i, "#c8ccd8"], [/茶|ブラウン|brown/i, "#8a5a3a"],
  [/オレンジ|orange/i, "#f07f2e"],
];

interface Painter {
  g: CanvasRenderingContext2D;
  rng: () => number;
  scene: Scene;
  accent: Rgb;
}

function poly(p: Painter, pts: [number, number][], fill: Rgb, stroke = true, lw = 2.2): void {
  const g = p.g;
  g.beginPath();
  pts.forEach(([x, y], i) => (i === 0 ? g.moveTo(x, y) : g.lineTo(x, y)));
  g.closePath();
  g.fillStyle = css(fill);
  g.fill();
  if (stroke) {
    g.strokeStyle = OUTLINE;
    g.lineWidth = lw;
    g.lineJoin = "round";
    g.stroke();
  }
}

function ellipse(p: Painter, x: number, y: number, rx: number, ry: number, fill: Rgb, stroke = true, lw = 2.2): void {
  const g = p.g;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fillStyle = css(fill);
  g.fill();
  if (stroke) {
    g.strokeStyle = OUTLINE;
    g.lineWidth = lw;
    g.stroke();
  }
}

function circle(p: Painter, x: number, y: number, r: number, fill: Rgb, stroke = true): void {
  ellipse(p, x, y, r, r, fill, stroke);
}

function line(p: Painter, x1: number, y1: number, x2: number, y2: number, color: Rgb, lw: number): void {
  const g = p.g;
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.strokeStyle = css(color);
  g.lineWidth = lw;
  g.lineCap = "round";
  g.stroke();
}

function limb(p: Painter, x1: number, y1: number, x2: number, y2: number, w: number, fill: Rgb): void {
  line(p, x1, y1, x2, y2, rgb(OUTLINE, OUTLINE), w + 4);
  line(p, x1, y1, x2, y2, fill, w);
  line(p, x1 - w * 0.18, y1, x2 - w * 0.18, y2, shade(fill, 1.22), Math.max(2, w * 0.32));
}

function sparkle(p: Painter, x: number, y: number, r: number, color: Rgb): void {
  poly(p, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
    [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], color, false);
}

// ---- Background: a place that fits the element ----
function drawBackground(p: Painter): void {
  const { g, rng, scene } = p;
  // Sky in hard bands (dot-art steps, no smooth gradient).
  const bands = 9;
  for (let i = 0; i < bands; i++) {
    const t = i / (bands - 1);
    const c = t < 0.5 ? mix(scene.skyTop, scene.skyMid, t * 2) : mix(scene.skyMid, scene.skyBot, (t - 0.5) * 2);
    g.fillStyle = css(c);
    g.fillRect(0, Math.floor((H * 0.78 * i) / bands), W, Math.ceil((H * 0.78) / bands) + 1);
  }
  // Big disc behind the character: sun / moon / portal ring.
  const discX = 128 + (rng() - 0.5) * 36;
  const discY = 118 + rng() * 26;
  const discR = 74 + rng() * 16;
  circle(p, discX, discY, discR + 7, mix(scene.glow, scene.skyMid, 0.45), false);
  circle(p, discX, discY, discR, mix(scene.glow, WHITE, 0.35), false);
  circle(p, discX - discR * 0.22, discY - discR * 0.18, discR * 0.72, mix(scene.glow, WHITE, 0.62), false);
  // Ring ticks around the disc.
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 + rng() * 0.05;
    const r1 = discR + 12, r2 = discR + (i % 2 ? 18 : 24);
    line(p, discX + Math.cos(a) * r1, discY + Math.sin(a) * r1,
      discX + Math.cos(a) * r2, discY + Math.sin(a) * r2, mix(scene.glow, WHITE, 0.2), 3);
  }
  // Clouds / mist bands.
  g.globalAlpha = 0.55;
  for (let i = 0; i < 6; i++) {
    const y = 26 + rng() * 150;
    const x = rng() * W;
    const w = 40 + rng() * 64;
    const c = mix(scene.skyBot, WHITE, 0.35);
    ellipse(p, x, y, w / 2, 5 + rng() * 4, c, false);
    ellipse(p, x + w * 0.24, y - 5, w / 3.4, 4 + rng() * 4, c, false);
  }
  g.globalAlpha = 1;
  // Far silhouettes by place kind.
  const horizon = 252 + rng() * 14;
  const far = scene.far, mid = scene.mid;
  if (scene.kind === "volcano") {
    poly(p, [[-10, horizon], [52, horizon - 92], [76, horizon - 92], [128, horizon]], far, false);
    poly(p, [[44, horizon - 92], [84, horizon - 92], [76, horizon - 76], [52, horizon - 76]], mix(scene.glow, [255, 90, 40], 0.6), false);
    poly(p, [[140, horizon], [198, horizon - 64], [266, horizon]], shade(far, 1.15), false);
  } else if (scene.kind === "sea") {
    for (let i = 0; i < 5; i++) {
      const y = horizon - 46 + i * 13;
      for (let x = -10; x < W; x += 34) {
        poly(p, [[x, y], [x + 17, y - 8], [x + 34, y]], mix(mid, WHITE, i * 0.08), false);
      }
    }
    poly(p, [[196, horizon - 58], [214, horizon - 96], [232, horizon - 58]], far, false);
  } else if (scene.kind === "forest" || scene.kind === "swamp") {
    for (let x = -14; x < W + 20; x += 26) {
      const th = 66 + rng() * 62;
      poly(p, [[x, horizon], [x + 15, horizon - th], [x + 30, horizon]], x % 52 ? far : mid, false);
      poly(p, [[x + 5, horizon - th * 0.45], [x + 15, horizon - th - 18], [x + 25, horizon - th * 0.45]], shade(mid, 1.12), false);
    }
  } else if (scene.kind === "castle" || scene.kind === "town" || scene.kind === "factory") {
    for (let x = -8; x < W; x += 38) {
      const bh = 54 + rng() * 74;
      g.fillStyle = css(x % 76 ? far : shade(far, 1.18));
      g.fillRect(x, horizon - bh, 34, bh);
      poly(p, [[x - 3, horizon - bh], [x + 17, horizon - bh - 22], [x + 37, horizon - bh]], shade(far, 0.8), false);
      for (let wy = horizon - bh + 12; wy < horizon - 12; wy += 18) {
        g.fillStyle = css(mix(scene.glow, WHITE, 0.3));
        g.fillRect(x + 8 + (rng() < 0.5 ? 0 : 12), wy, 6, 8);
      }
    }
  } else if (scene.kind === "graveyard") {
    poly(p, [[-10, horizon], [70, horizon - 70], [150, horizon]], far, false);
    poly(p, [[120, horizon], [205, horizon - 56], [266, horizon]], shade(far, 1.2), false);
    for (let i = 0; i < 7; i++) {
      const x = 12 + rng() * 232, y = horizon - 6 - rng() * 20;
      g.fillStyle = css(mix(mid, WHITE, 0.25));
      g.fillRect(x, y - 20, 12, 20);
      ellipse(p, x + 6, y - 20, 6, 6, mix(mid, WHITE, 0.25), false);
    }
  } else if (scene.kind === "snow" || scene.kind === "canyon" || scene.kind === "storm") {
    for (let x = -20; x < W + 30; x += 58) {
      const mh = 74 + rng() * 66;
      poly(p, [[x, horizon], [x + 34, horizon - mh], [x + 72, horizon]], x % 116 ? far : shade(far, 1.18), false);
      if (scene.kind === "snow") {
        poly(p, [[x + 24, horizon - mh + 20], [x + 34, horizon - mh], [x + 45, horizon - mh + 20],
          [x + 38, horizon - mh + 14], [x + 34, horizon - mh + 22], [x + 29, horizon - mh + 14]], WHITE, false);
      }
    }
    if (scene.kind === "storm") {
      poly(p, [[196, 30], [172, 96], [192, 96], [164, 168], [214, 84], [194, 84], [220, 30]], scene.glow, false);
    }
  } else {
    // plains / sky / cosmos / garden: rolling hills.
    ellipse(p, 36, horizon + 26, 120, 52, far, false);
    ellipse(p, 224, horizon + 30, 124, 58, shade(far, 1.16), false);
    ellipse(p, 128, horizon + 44, 150, 52, mid, false);
  }
  // Ground.
  g.fillStyle = css(scene.ground);
  g.fillRect(0, horizon + 34, W, H - horizon - 34);
  ellipse(p, 128, horizon + 40, 170, 34, mix(scene.ground, WHITE, 0.12), false);
  ellipse(p, 128, 322, 96, 20, scene.groundDark, false);
  ellipse(p, 128, 318, 82, 16, mix(scene.ground, WHITE, 0.08), false);
  // Foreground tufts / rocks / crystals.
  for (let i = 0; i < 26; i++) {
    const x = rng() * W;
    const y = horizon + 44 + rng() * (H - horizon - 52);
    const s = 4 + rng() * 8;
    if (scene.kind === "snow" || scene.kind === "cosmos" || scene.kind === "volcano") {
      poly(p, [[x, y], [x + s * 0.5, y - s * 1.8], [x + s, y]], mix(p.accent, WHITE, 0.25), false);
    } else if (scene.kind === "sea") {
      ellipse(p, x, y, s, s * 0.4, mix(scene.glow, WHITE, 0.4), false);
    } else {
      poly(p, [[x, y], [x + 2, y - s * 1.6], [x + 4, y]], shade(scene.ground, 1.35), false);
      poly(p, [[x + 4, y], [x + 8, y - s * 1.2], [x + 10, y]], shade(scene.ground, 1.2), false);
    }
  }
  // Particles: stars / sparks / petals / bubbles / snow.
  for (let i = 0; i < 54; i++) {
    const x = rng() * W, y = rng() * 300;
    const r = 1 + rng() * 2.6;
    if (i % 7 === 0) sparkle(p, x, y, 4 + rng() * 5, mix(scene.particle, WHITE, 0.4));
    else circle(p, x, y, r, mix(scene.particle, WHITE, rng() * 0.6), false);
  }
}

function drawAura(p: Painter, cx: number, cy: number, rx: number, ry: number, strong: boolean): void {
  const { g, rng } = p;
  const layers = strong ? 4 : 2;
  for (let i = layers; i >= 1; i--) {
    g.beginPath();
    const wob = 6 + i * 5;
    for (let a = 0; a <= Math.PI * 2 + 0.01; a += Math.PI / 14) {
      const rr = 1 + Math.sin(a * 5 + rng() * 0.4) * 0.05;
      const x = cx + Math.cos(a) * (rx + wob) * rr;
      const y = cy + Math.sin(a) * (ry + wob) * rr;
      if (a === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.closePath();
    g.fillStyle = css(mix(p.accent, WHITE, 0.55 - i * 0.09));
    g.globalAlpha = strong ? 0.34 : 0.2;
    g.fill();
    g.globalAlpha = 1;
  }
  for (let i = 0; i < (strong ? 30 : 14); i++) {
    const a = rng() * Math.PI * 2;
    const x = cx + Math.cos(a) * (rx + rng() * 26);
    const y = cy + Math.sin(a) * (ry + rng() * 26);
    sparkle(p, x, y, 3 + rng() * 6, mix(p.accent, WHITE, 0.45));
  }
}

// ---- Humanoid ----
interface Look {
  skin: Rgb; hair: Rgb; primary: Rgb; secondary: Rgb; accent: Rgb; eye: Rgb;
  hairStyle: number; headgear: string; weapon: string; back: string;
  female: boolean; awakened: boolean; catEars: boolean; glasses: boolean;
  dress: boolean; armor: boolean;
}

function drawWeapon(p: Painter, kind: string, hx: number, hy: number, look: Look): void {
  const steel: Rgb = [216, 224, 238];
  const steelDark: Rgb = [130, 142, 165];
  const gold: Rgb = [232, 195, 58];
  const wood: Rgb = [110, 72, 40];
  if (kind === "sword" || kind === "greatsword" || kind === "dagger") {
    const len = kind === "greatsword" ? 118 : kind === "dagger" ? 52 : 88;
    const wdt = kind === "greatsword" ? 13 : 8;
    const tipX = hx + len * 0.62, tipY = hy - len * 0.78;
    poly(p, [[hx - wdt * 0.4, hy - 6], [tipX - wdt * 0.32, tipY + 14], [tipX, tipY],
      [tipX + wdt * 0.5, tipY + 18], [hx + wdt * 0.7, hy + 2]], steel);
    line(p, hx + 2, hy - 4, tipX - 3, tipY + 12, steelDark, 2.4);
    line(p, hx - 14, hy + 8, hx + 14, hy - 10, gold, 7);
    line(p, hx, hy, hx - 12, hy + 18, wood, 7);
    circle(p, hx - 14, hy + 21, 6, look.accent);
  } else if (kind === "staff" || kind === "spear" || kind === "mace") {
    line(p, hx - 16, hy + 74, hx + 30, hy - 108, rgb(OUTLINE, OUTLINE), 11);
    line(p, hx - 16, hy + 74, hx + 30, hy - 108, kind === "mace" ? steelDark : wood, 7);
    if (kind === "staff") {
      circle(p, hx + 34, hy - 122, 17, look.accent);
      circle(p, hx + 28, hy - 129, 6, mix(look.accent, WHITE, 0.65), false);
      sparkle(p, hx + 58, hy - 138, 9, mix(look.accent, WHITE, 0.4));
      sparkle(p, hx + 10, hy - 146, 7, mix(look.accent, WHITE, 0.4));
    } else if (kind === "spear") {
      poly(p, [[hx + 22, hy - 104], [hx + 42, hy - 150], [hx + 46, hy - 100]], steel);
      poly(p, [[hx + 28, hy - 100], [hx + 52, hy - 86], [hx + 30, hy - 78]], look.accent);
    } else {
      circle(p, hx + 34, hy - 118, 20, steel);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        poly(p, [[hx + 34 + Math.cos(a) * 17, hy - 118 + Math.sin(a) * 17],
          [hx + 34 + Math.cos(a) * 30, hy - 118 + Math.sin(a) * 30],
          [hx + 34 + Math.cos(a + 0.5) * 17, hy - 118 + Math.sin(a + 0.5) * 17]], steelDark);
      }
      circle(p, hx + 27, hy - 126, 6, WHITE, false);
    }
  } else if (kind === "bow") {
    const g = p.g;
    g.beginPath();
    g.arc(hx + 6, hy - 34, 66, -Math.PI * 0.62, Math.PI * 0.62);
    g.strokeStyle = OUTLINE; g.lineWidth = 10; g.stroke();
    g.beginPath();
    g.arc(hx + 6, hy - 34, 66, -Math.PI * 0.62, Math.PI * 0.62);
    g.strokeStyle = css(wood); g.lineWidth = 6; g.stroke();
    line(p, hx + 6 + Math.cos(-Math.PI * 0.62) * 66, hy - 34 + Math.sin(-Math.PI * 0.62) * 66,
      hx + 6 + Math.cos(Math.PI * 0.62) * 66, hy - 34 + Math.sin(Math.PI * 0.62) * 66, WHITE, 2);
    line(p, hx - 34, hy - 34, hx + 52, hy - 34, wood, 4);
    poly(p, [[hx + 52, hy - 40], [hx + 70, hy - 34], [hx + 52, hy - 28]], steel);
    poly(p, [[hx - 34, hy - 34], [hx - 48, hy - 44], [hx - 44, hy - 34], [hx - 48, hy - 24]], look.accent);
  } else if (kind === "flask") {
    circle(p, hx + 8, hy - 26, 24, mix(look.accent, WHITE, 0.25));
    poly(p, [[hx - 2, hy - 44], [hx + 18, hy - 44], [hx + 14, hy - 62], [hx + 2, hy - 62]], mix(look.accent, WHITE, 0.45));
    g_fillRect(p, hx - 3, hy - 70, 22, 10, wood);
    circle(p, hx, hy - 34, 6, WHITE, false);
    circle(p, hx + 14, hy - 18, 4, WHITE, false);
    sparkle(p, hx + 38, hy - 58, 8, mix(look.accent, WHITE, 0.4));
  }
}

function g_fillRect(p: Painter, x: number, y: number, w: number, h: number, fill: Rgb): void {
  p.g.fillStyle = css(fill);
  p.g.fillRect(x, y, w, h);
  p.g.strokeStyle = OUTLINE;
  p.g.lineWidth = 2.2;
  p.g.strokeRect(x, y, w, h);
}

function drawHumanoid(p: Painter, look: Look): void {
  const cx = 128;
  const { primary, secondary, accent, skin, hair } = look;
  // Back: wings / cape.
  if (look.back === "wings" || look.awakened) {
    for (const dir of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const spread = 62 + i * 20;
        poly(p, [[cx + dir * 16, 158 + i * 8],
          [cx + dir * spread, 96 + i * 26],
          [cx + dir * (spread - 8), 150 + i * 30],
          [cx + dir * 30, 196 + i * 14]],
          shade(mix(accent, WHITE, 0.35 - i * 0.1), 1 - i * 0.12));
      }
    }
  } else if (look.back === "cape") {
    poly(p, [[cx - 34, 146], [cx + 34, 146], [cx + 58, 306], [cx + 20, 292],
      [cx, 308], [cx - 24, 292], [cx - 58, 306]], shade(secondary, 0.72));
    poly(p, [[cx - 34, 146], [cx - 8, 146], [cx - 26, 300], [cx - 58, 306]], shade(secondary, 0.88), false);
  }
  // Long hair behind body.
  if ([1, 2, 4, 8].includes(look.hairStyle) || look.female) {
    const len = look.hairStyle === 2 ? 150 : 128;
    poly(p, [[cx - 40, 84], [cx + 40, 84], [cx + 46, 84 + len], [cx + 24, 84 + len - 18],
      [cx, 84 + len + 4], [cx - 24, 84 + len - 18], [cx - 46, 84 + len]], shade(hair, 0.82));
  }
  if (look.hairStyle === 2) {
    for (const dir of [-1, 1]) {
      poly(p, [[cx + dir * 34, 76], [cx + dir * 62, 96], [cx + dir * 56, 208],
        [cx + dir * 40, 222], [cx + dir * 34, 150]], hair);
      circle(p, cx + dir * 38, 82, 9, accent);
    }
  }
  if (look.hairStyle === 4) {
    poly(p, [[cx + 30, 62], [cx + 66, 84], [cx + 58, 196], [cx + 38, 208], [cx + 30, 120]], hair);
    circle(p, cx + 34, 68, 9, accent);
  }
  // Legs / skirt / robe.
  if (look.dress || look.female) {
    poly(p, [[cx - 30, 206], [cx + 30, 206], [cx + 56, 292], [cx + 28, 282],
      [cx, 294], [cx - 28, 282], [cx - 56, 292]], primary);
    poly(p, [[cx - 30, 206], [cx - 4, 206], [cx - 18, 290], [cx - 56, 292]], shade(primary, 1.16), false);
    poly(p, [[cx - 52, 282], [cx + 52, 282], [cx + 56, 292], [cx - 56, 292]], accent, false);
    limb(p, cx - 16, 286, cx - 20, 314, 13, skin);
    limb(p, cx + 16, 286, cx + 22, 314, 13, skin);
  } else {
    limb(p, cx - 17, 214, cx - 26, 292, 21, secondary);
    limb(p, cx + 17, 214, cx + 28, 292, 21, shade(secondary, 0.88));
    poly(p, [[cx - 34, 202], [cx + 34, 202], [cx + 30, 232], [cx - 30, 232]], shade(secondary, 0.8));
  }
  // Boots.
  for (const dir of [-1, 1]) {
    const bx = cx + dir * 24;
    poly(p, [[bx - 13, 306], [bx + 13, 306], [bx + 16, 326], [bx + dir * 22, 326],
      [bx + dir * 22, 334], [bx - 14, 334]], shade(secondary, 0.55));
    g_fillRect(p, bx - 13, 302, 26, 8, accent);
  }
  // Torso.
  poly(p, [[cx - 36, 146], [cx + 36, 146], [cx + 30, 216], [cx - 30, 216]], primary);
  poly(p, [[cx - 36, 146], [cx - 8, 146], [cx - 12, 216], [cx - 30, 216]], shade(primary, 1.18), false);
  poly(p, [[cx + 14, 146], [cx + 36, 146], [cx + 30, 216], [cx + 16, 216]], shade(primary, 0.78), false);
  if (look.armor) {
    poly(p, [[cx - 34, 148], [cx + 34, 148], [cx + 28, 196], [cx, 208], [cx - 28, 196]],
      [196, 206, 224]);
    poly(p, [[cx - 34, 148], [cx - 6, 148], [cx - 10, 200], [cx - 28, 196]], [228, 236, 248], false);
    line(p, cx, 152, cx, 202, [130, 142, 165], 3);
  }
  // Collar, belt, gem.
  poly(p, [[cx - 22, 142], [cx + 22, 142], [cx, 168]], secondary);
  g_fillRect(p, cx - 31, 206, 62, 13, shade(secondary, 0.6));
  poly(p, [[cx, 196], [cx + 11, 210], [cx, 226], [cx - 11, 210]], accent);
  circle(p, cx - 3, 206, 3, WHITE, false);
  // Arms: left down, right raised holding the weapon.
  limb(p, cx - 34, 156, cx - 58, 214, 17, shade(primary, 0.92));
  circle(p, cx - 60, 220, 11, skin);
  limb(p, cx + 34, 156, cx + 62, 196, 17, primary);
  drawWeapon(p, look.weapon, cx + 66, 198, look);
  circle(p, cx + 64, 198, 11, skin);
  if (look.armor) {
    poly(p, [[cx - 86, 176], [cx - 52, 168], [cx - 50, 226], [cx - 68, 252], [cx - 86, 226]],
      [196, 206, 224]);
    poly(p, [[cx - 80, 182], [cx - 58, 176], [cx - 57, 220], [cx - 68, 238], [cx - 80, 220]], accent);
  }
  // Head.
  ellipse(p, cx, 104, 37, 42, skin);
  ellipse(p, cx - 13, 92, 20, 26, shade(skin, 1.1), false);
  ellipse(p, cx - 37, 108, 6, 10, skin);
  ellipse(p, cx + 37, 108, 6, 10, skin);
  // Face.
  for (const dir of [-1, 1]) {
    const ex = cx + dir * 15;
    ellipse(p, ex, 108, 7.5, look.female ? 10 : 8.5, WHITE);
    ellipse(p, ex, 109, 5, look.female ? 7.5 : 6.5, look.eye, false);
    circle(p, ex, 110, 2.6, BLACK, false);
    circle(p, ex - 2, 105, 2, WHITE, false);
    line(p, ex - 8, 100, ex + 8, 98, shade(hair, 0.7), 3.4);
    if (look.female) {
      line(p, ex + dir * 7, 102, ex + dir * 12, 98, BLACK, 3);
      ellipse(p, cx + dir * 24, 122, 8, 5, [244, 150, 165], false);
    }
  }
  poly(p, [[cx - 2, 116], [cx + 3, 121], [cx - 2, 122]], shade(skin, 0.82), false);
  p.g.beginPath();
  p.g.arc(cx, 126, 9, Math.PI * 0.15, Math.PI * 0.85);
  p.g.strokeStyle = "#8a4a3a";
  p.g.lineWidth = 3.4;
  p.g.lineCap = "round";
  p.g.stroke();
  if (look.glasses) {
    for (const dir of [-1, 1]) {
      p.g.beginPath();
      p.g.ellipse(cx + dir * 15, 108, 13, 12, 0, 0, Math.PI * 2);
      p.g.strokeStyle = OUTLINE; p.g.lineWidth = 3; p.g.stroke();
    }
    line(p, cx - 2, 106, cx + 2, 106, BLACK, 3);
  }
  // Hair top by style.
  const hs = look.hairStyle;
  if (look.headgear !== "helmet" && look.headgear !== "hood") {
    if (hs === 3) {
      poly(p, [[cx - 10, 78], [cx, 34], [cx + 12, 78], [cx + 4, 66], [cx - 4, 66]], hair);
    } else if (hs === 6) {
      for (let i = -3; i <= 3; i++) {
        poly(p, [[cx + i * 11 - 9, 82], [cx + i * 13, 40 + Math.abs(i) * 7], [cx + i * 11 + 10, 82]], hair);
      }
    } else if (hs === 7) {
      for (let i = 0; i < 9; i++) {
        const a = Math.PI + (i / 8) * Math.PI;
        circle(p, cx + Math.cos(a) * 32, 86 + Math.sin(a) * 26, 15, i % 2 ? shade(hair, 1.12) : hair);
      }
    } else if (hs === 9) {
      circle(p, cx, 52, 17, hair);
      circle(p, cx - 5, 46, 6, shade(hair, 1.3), false);
      poly(p, [[cx - 38, 92], [cx - 36, 64], [cx, 56], [cx + 36, 64], [cx + 38, 92],
        [cx + 20, 78], [cx, 84], [cx - 20, 78]], hair);
    } else {
      poly(p, [[cx - 40, 100], [cx - 38, 66], [cx - 16, 54], [cx + 16, 54], [cx + 38, 66],
        [cx + 40, 100], [cx + 28, 84], [cx + 14, 94], [cx, 80], [cx - 14, 94], [cx - 28, 84]], hair);
      poly(p, [[cx - 34, 72], [cx - 12, 60], [cx + 8, 62], [cx - 16, 76]], shade(hair, 1.28), false);
      if (hs === 5 || hs === 8) {
        poly(p, [[cx - 42, 84], [cx - 30, 84], [cx - 32, 142], [cx - 44, 146]], hair);
        poly(p, [[cx + 42, 84], [cx + 30, 84], [cx + 32, 142], [cx + 44, 146]], hair);
      }
    }
  }
  if (look.catEars) {
    for (const dir of [-1, 1]) {
      poly(p, [[cx + dir * 16, 66], [cx + dir * 34, 34], [cx + dir * 40, 72]], hair);
      poly(p, [[cx + dir * 24, 62], [cx + dir * 33, 44], [cx + dir * 36, 66]], [244, 150, 165], false);
    }
  }
  // Headgear.
  const gold: Rgb = [232, 195, 58];
  if (look.headgear === "hat") {
    ellipse(p, cx, 74, 58, 13, secondary);
    poly(p, [[cx - 30, 74], [cx - 8, 18], [cx + 16, 30], [cx + 30, 74]], secondary);
    poly(p, [[cx - 27, 62], [cx + 27, 62], [cx + 30, 74], [cx - 30, 74]], accent, false);
    sparkle(p, cx + 44, 40, 8, mix(accent, WHITE, 0.4));
  } else if (look.headgear === "hood") {
    poly(p, [[cx - 44, 128], [cx - 42, 70], [cx, 48], [cx + 42, 70], [cx + 44, 128],
      [cx + 34, 96], [cx + 30, 70], [cx, 60], [cx - 30, 70], [cx - 34, 96]], shade(secondary, 0.85));
  } else if (look.headgear === "helmet" || look.headgear === "horned") {
    poly(p, [[cx - 40, 102], [cx - 36, 62], [cx, 50], [cx + 36, 62], [cx + 40, 102],
      [cx + 26, 88], [cx - 26, 88]], [196, 206, 224]);
    g_fillRect(p, cx - 40, 92, 80, 10, accent);
    if (look.headgear === "horned") {
      for (const dir of [-1, 1]) {
        poly(p, [[cx + dir * 34, 72], [cx + dir * 66, 44], [cx + dir * 70, 66], [cx + dir * 40, 88]],
          [240, 230, 205]);
      }
    } else {
      poly(p, [[cx - 6, 52], [cx + 6, 52], [cx + 10, 30], [cx - 10, 30]], accent);
    }
  } else if (look.headgear === "crown") {
    poly(p, [[cx - 30, 70], [cx - 30, 42], [cx - 16, 58], [cx, 36], [cx + 16, 58],
      [cx + 30, 42], [cx + 30, 70]], gold);
    circle(p, cx, 60, 6, accent);
    circle(p, cx - 18, 62, 4, [217, 43, 58], false);
    circle(p, cx + 18, 62, 4, [42, 106, 217], false);
  } else if (look.headgear === "circlet" || look.headgear === "ribbon" || look.headgear === "flower") {
    p.g.beginPath();
    p.g.arc(cx, 92, 38, Math.PI * 1.08, Math.PI * 1.92);
    p.g.strokeStyle = css(gold); p.g.lineWidth = 6; p.g.stroke();
    poly(p, [[cx, 58], [cx + 8, 70], [cx, 82], [cx - 8, 70]], accent);
  } else if (look.headgear === "mask") {
    poly(p, [[cx - 34, 96], [cx + 34, 96], [cx + 28, 124], [cx, 132], [cx - 28, 124]],
      shade(secondary, 0.7));
    for (const dir of [-1, 1]) ellipse(p, cx + dir * 15, 108, 8, 6, WHITE, false);
  } else if (look.headgear === "antenna") {
    line(p, cx, 62, cx + 8, 34, BLACK, 4);
    circle(p, cx + 10, 30, 9, accent);
    circle(p, cx + 7, 27, 3, WHITE, false);
  }
  if (look.awakened) {
    p.g.beginPath();
    p.g.ellipse(cx, 40, 30, 9, 0, 0, Math.PI * 2);
    p.g.strokeStyle = css(mix(accent, WHITE, 0.35));
    p.g.lineWidth = 5;
    p.g.stroke();
  }
}

// ---- Monster forms ----
function creatureFace(p: Painter, cx: number, cy: number, s: number, look: Look, cute = true): void {
  for (const dir of [-1, 1]) {
    ellipse(p, cx + dir * s * 0.42, cy, s * 0.2, s * 0.26, WHITE);
    ellipse(p, cx + dir * s * 0.42, cy + s * 0.03, s * 0.13, s * 0.19, look.eye, false);
    circle(p, cx + dir * s * 0.42, cy + s * 0.05, s * 0.07, BLACK, false);
    circle(p, cx + dir * s * 0.36, cy - s * 0.07, s * 0.05, WHITE, false);
    if (cute) ellipse(p, cx + dir * s * 0.72, cy + s * 0.34, s * 0.18, s * 0.11, [244, 150, 165], false);
  }
  p.g.beginPath();
  p.g.arc(cx, cy + s * 0.34, s * 0.22, Math.PI * 0.12, Math.PI * 0.88);
  p.g.strokeStyle = "#5e2a3a";
  p.g.lineWidth = Math.max(3, s * 0.09);
  p.g.lineCap = "round";
  p.g.stroke();
}

function elementFeature(p: Painter, x: number, y: number, s: number, elementId: string, look: Look): void {
  const a = look.accent;
  if (elementId === "fire" || elementId === "flame" || elementId === "dragon") {
    poly(p, [[x - s * 0.5, y], [x - s * 0.2, y - s * 0.9], [x, y - s * 0.4],
      [x + s * 0.24, y - s * 1.25], [x + s * 0.5, y]], [244, 83, 42]);
    poly(p, [[x - s * 0.24, y], [x, y - s * 0.62], [x + s * 0.26, y]], [255, 176, 58], false);
  } else if (elementId === "water") {
    poly(p, [[x, y - s * 1.1], [x + s * 0.55, y - s * 0.1], [x + s * 0.34, y + s * 0.34],
      [x - s * 0.34, y + s * 0.34], [x - s * 0.55, y - s * 0.1]], [58, 176, 217]);
    circle(p, x - s * 0.16, y, s * 0.12, WHITE, false);
  } else if (elementId === "leaf" || elementId === "forest") {
    poly(p, [[x, y + s * 0.3], [x + s * 0.8, y - s * 0.7], [x + s * 0.1, y - s * 0.15]], [46, 157, 90]);
    poly(p, [[x, y + s * 0.3], [x - s * 0.8, y - s * 0.7], [x - s * 0.1, y - s * 0.15]], [90, 190, 110]);
  } else if (elementId === "thunder" || elementId === "electric") {
    poly(p, [[x + s * 0.3, y - s * 1.2], [x - s * 0.5, y - s * 0.1], [x - s * 0.05, y - s * 0.1],
      [x - s * 0.34, y + s * 0.7], [x + s * 0.55, y - s * 0.34], [x + s * 0.08, y - s * 0.34]], [244, 201, 47]);
  } else if (elementId === "ice") {
    poly(p, [[x, y - s * 1.15], [x + s * 0.4, y], [x, y + s * 0.4], [x - s * 0.4, y]], [174, 233, 255]);
    poly(p, [[x, y - s * 1.15], [x + s * 0.4, y], [x, y]], WHITE, false);
  } else if (elementId === "light" || elementId === "holy") {
    p.g.beginPath();
    p.g.ellipse(x, y - s * 0.5, s * 0.85, s * 0.3, 0, 0, Math.PI * 2);
    p.g.strokeStyle = css([255, 230, 128]);
    p.g.lineWidth = 6;
    p.g.stroke();
  } else if (elementId === "dark" || elementId === "horror" || elementId === "creepy" || elementId === "poison") {
    for (const dir of [-1, 1]) {
      poly(p, [[x + dir * s * 0.3, y], [x + dir * s * 0.95, y - s * 0.95], [x + dir * s * 0.72, y + s * 0.1]],
        shade(a, 0.75));
    }
  } else if (elementId === "lovely") {
    poly(p, [[x, y + s * 0.55], [x - s * 0.85, y - s * 0.15], [x - s * 0.5, y - s * 0.75],
      [x, y - s * 0.35], [x + s * 0.5, y - s * 0.75], [x + s * 0.85, y - s * 0.15]], [232, 106, 154]);
  } else {
    poly(p, [[x, y - s * 1.05], [x + s * 0.42, y - s * 0.2], [x + s * 0.3, y + s * 0.42],
      [x - s * 0.3, y + s * 0.42], [x - s * 0.42, y - s * 0.2]], a);
    poly(p, [[x, y - s * 1.05], [x + s * 0.42, y - s * 0.2], [x, y]], mix(a, WHITE, 0.45), false);
  }
}

function drawMonster(p: Painter, form: string, elementId: string, look: Look): void {
  const cx = 128;
  const { primary, secondary, accent, skin } = look;
  const body = mix(primary, skin, 0.25);
  if (form === "slime") {
    ellipse(p, cx, 300, 86, 26, shade(body, 0.72));
    p.g.beginPath();
    p.g.moveTo(cx - 82, 302);
    p.g.bezierCurveTo(cx - 84, 196, cx - 44, 138, cx, 134);
    p.g.bezierCurveTo(cx + 44, 138, cx + 84, 196, cx + 82, 302);
    p.g.closePath();
    p.g.fillStyle = css(mix(body, WHITE, 0.18));
    p.g.fill();
    p.g.strokeStyle = OUTLINE; p.g.lineWidth = 3; p.g.stroke();
    ellipse(p, cx - 34, 196, 26, 42, mix(body, WHITE, 0.5), false);
    ellipse(p, cx + 40, 258, 30, 34, shade(body, 0.86), false);
    creatureFace(p, cx, 224, 46, look);
    elementFeature(p, cx, 128, 34, elementId, look);
  } else if (form === "dragon" || form === "bird") {
    for (const dir of [-1, 1]) {
      poly(p, [[cx + dir * 26, 190], [cx + dir * 112, 104], [cx + dir * 104, 176],
        [cx + dir * 78, 158], [cx + dir * 88, 214], [cx + dir * 34, 238]],
        form === "bird" ? shade(secondary, 1.05) : shade(accent, 0.85));
      poly(p, [[cx + dir * 30, 196], [cx + dir * 88, 136], [cx + dir * 82, 196], [cx + dir * 40, 224]],
        mix(form === "bird" ? secondary : accent, WHITE, 0.3), false);
    }
    poly(p, [[cx + 30, 286], [cx + 96, 318], [cx + 104, 296], [cx + 52, 262]], shade(body, 0.85));
    poly(p, [[cx + 92, 300], [cx + 118, 282], [cx + 112, 318]], accent);
    ellipse(p, cx, 246, 56, 68, body);
    ellipse(p, cx, 262, 34, 46, mix(secondary, WHITE, 0.35));
    for (let i = 0; i < 4; i++) line(p, cx - 28, 238 + i * 20, cx + 28, 238 + i * 20, shade(secondary, 0.8), 3);
    for (const dir of [-1, 1]) {
      limb(p, cx + dir * 44, 292, cx + dir * 58, 322, 20, shade(body, 0.9));
      poly(p, [[cx + dir * 44, 326], [cx + dir * 76, 326], [cx + dir * 70, 336], [cx + dir * 42, 336]], shade(body, 0.7));
      limb(p, cx + dir * 48, 216, cx + dir * 76, 252, 16, body);
    }
    circle(p, cx, 156, 48, body);
    ellipse(p, cx - 16, 138, 22, 26, shade(body, 1.14), false);
    if (form === "dragon") {
      for (const dir of [-1, 1]) {
        poly(p, [[cx + dir * 30, 122], [cx + dir * 58, 84], [cx + dir * 52, 130]], [240, 230, 205]);
        ellipse(p, cx + dir * 46, 162, 14, 20, shade(accent, 0.9));
      }
      ellipse(p, cx, 182, 30, 20, mix(body, WHITE, 0.22));
      for (const dx of [-16, 0, 16]) poly(p, [[cx + dx - 5, 192], [cx + dx + 5, 192], [cx + dx, 206]], WHITE);
      circle(p, cx - 10, 176, 3.4, BLACK, false);
      circle(p, cx + 10, 176, 3.4, BLACK, false);
      creatureFace(p, cx, 148, 38, look, false);
    } else {
      poly(p, [[cx - 8, 116], [cx + 4, 78], [cx + 16, 114]], accent);
      poly(p, [[cx - 24, 120], [cx - 16, 86], [cx - 2, 116]], shade(accent, 1.15));
      poly(p, [[cx - 18, 168], [cx + 18, 168], [cx, 202]], [244, 160, 47]);
      poly(p, [[cx - 18, 168], [cx + 18, 168], [cx, 184]], [255, 190, 80], false);
      creatureFace(p, cx, 146, 38, look);
    }
    elementFeature(p, cx, 96, 26, elementId, look);
  } else if (form === "beast" || form === "cat") {
    poly(p, [[cx + 52, 252], [cx + 104, 214], [cx + 112, 240], [cx + 66, 282]], shade(body, 0.88));
    circle(p, cx + 108, 226, 15, accent);
    ellipse(p, cx, 262, 70, 52, body);
    ellipse(p, cx - 22, 244, 38, 30, shade(body, 1.13), false);
    for (const dir of [-1, 1]) {
      limb(p, cx + dir * 42, 296, cx + dir * 46, 326, 20, shade(body, 0.9));
      ellipse(p, cx + dir * 50, 332, 17, 8, shade(body, 0.7));
      poly(p, [[cx + dir * 34, 118], [cx + dir * 58, 76], [cx + dir * 66, 124]], body);
      poly(p, [[cx + dir * 42, 112], [cx + dir * 55, 88], [cx + dir * 59, 116]], [244, 150, 165], false);
    }
    circle(p, cx, 162, 56, body);
    ellipse(p, cx - 20, 140, 28, 30, shade(body, 1.14), false);
    ellipse(p, cx, 188, 34, 24, mix(secondary, WHITE, 0.72));
    poly(p, [[cx - 8, 178], [cx + 8, 178], [cx, 190]], [190, 80, 100]);
    for (const dx of [-14, 14]) poly(p, [[cx + dx - 5, 198], [cx + dx + 5, 198], [cx + dx, 212]], WHITE);
    creatureFace(p, cx, 156, 42, look);
    if (form === "cat") {
      for (const dir of [-1, 1]) for (let i = 0; i < 3; i++) {
        line(p, cx + dir * 30, 182 + i * 7, cx + dir * 66, 176 + i * 9, WHITE, 2.4);
      }
    } else {
      for (let i = -2; i <= 2; i++) poly(p, [[cx + i * 18 - 10, 122], [cx + i * 20, 88], [cx + i * 18 + 12, 122]], shade(look.hair, 0.9));
    }
    elementFeature(p, cx, 92, 26, elementId, look);
  } else if (form === "serpent" || form === "fish") {
    ellipse(p, cx, 306, 92, 28, shade(body, 0.78));
    ellipse(p, cx - 8, 282, 76, 30, body);
    ellipse(p, cx + 6, 256, 58, 28, shade(body, 1.1));
    for (let i = 0; i < 7; i++) {
      ellipse(p, cx - 62 + i * 20, 282 + (i % 2) * 8, 13, 9, shade(body, 0.86), false);
    }
    p.g.beginPath();
    p.g.moveTo(cx + 18, 262);
    p.g.bezierCurveTo(cx + 66, 226, cx + 30, 176, cx + 8, 150);
    p.g.strokeStyle = OUTLINE; p.g.lineWidth = 52; p.g.lineCap = "round"; p.g.stroke();
    p.g.beginPath();
    p.g.moveTo(cx + 18, 262);
    p.g.bezierCurveTo(cx + 66, 226, cx + 30, 176, cx + 8, 150);
    p.g.strokeStyle = css(body); p.g.lineWidth = 44; p.g.stroke();
    for (const dir of [-1, 1]) {
      poly(p, [[cx + dir * 30, 150], [cx + dir * 74, 118], [cx + dir * 66, 168]], accent);
    }
    ellipse(p, cx, 136, 44, 38, body);
    ellipse(p, cx - 14, 120, 22, 20, shade(body, 1.15), false);
    if (form === "fish") {
      ellipse(p, cx, 158, 24, 14, mix(secondary, WHITE, 0.4));
      for (let i = 0; i < 6; i++) circle(p, 44 + i * 8, 96 - i * 12, 4 + i, mix(WHITE, accent, 0.3), false);
    } else {
      poly(p, [[cx - 4, 166], [cx + 4, 166], [cx + 2, 188], [cx + 14, 200], [cx + 4, 192],
        [cx - 8, 202], [cx - 2, 188]], [217, 43, 58], false);
      for (const dx of [-16, 16]) poly(p, [[cx + dx - 5, 162], [cx + dx + 5, 162], [cx + dx, 178]], WHITE);
    }
    creatureFace(p, cx, 132, 38, look);
    elementFeature(p, cx, 82, 28, elementId, look);
  } else if (form === "golem" || form === "robot") {
    const rock = form === "robot" ? mix(body, [170, 182, 200], 0.55) : mix(body, [140, 128, 112], 0.5);
    for (const dir of [-1, 1]) {
      limb(p, cx + dir * 56, 196, cx + dir * 84, 272, 30, shade(rock, 0.9));
      circle(p, cx + dir * 88, 284, 24, shade(rock, 0.8));
      limb(p, cx + dir * 34, 286, cx + dir * 40, 324, 28, shade(rock, 0.85));
      ellipse(p, cx + dir * 44, 332, 24, 9, shade(rock, 0.65));
      poly(p, [[cx + dir * 52, 168], [cx + dir * 84, 138], [cx + dir * 88, 186], [cx + dir * 56, 204]], shade(rock, 1.08));
    }
    poly(p, [[cx - 58, 176], [cx + 58, 176], [cx + 48, 292], [cx - 48, 292]], rock);
    poly(p, [[cx - 58, 176], [cx - 14, 176], [cx - 20, 292], [cx - 48, 292]], shade(rock, 1.16), false);
    poly(p, [[cx, 206], [cx + 24, 238], [cx, 272], [cx - 24, 238]], accent);
    poly(p, [[cx, 206], [cx + 24, 238], [cx, 238]], mix(accent, WHITE, 0.5), false);
    g_fillRect(p, cx - 38, 104, 76, 66, rock);
    g_fillRect(p, cx - 38, 104, 76, 16, shade(rock, 1.18));
    for (const dir of [-1, 1]) {
      circle(p, cx + dir * 18, 138, 10, form === "robot" ? accent : [255, 230, 128]);
      circle(p, cx + dir * 15, 135, 3.4, WHITE, false);
    }
    g_fillRect(p, cx - 18, 156, 36, 7, shade(rock, 0.55));
    if (form === "robot") {
      line(p, cx, 104, cx, 72, BLACK, 5);
      circle(p, cx, 64, 11, accent);
      circle(p, cx - 4, 60, 3.6, WHITE, false);
      for (const dir of [-1, 1]) g_fillRect(p, cx + dir * 48 - 8, 122, 16, 30, shade(rock, 0.8));
    } else {
      poly(p, [[cx - 30, 104], [cx - 12, 72], [cx + 8, 104]], shade(rock, 1.1));
      poly(p, [[cx + 6, 104], [cx + 26, 78], [cx + 38, 104]], shade(rock, 0.92));
      elementFeature(p, cx, 70, 24, elementId, look);
    }
  } else if (form === "ghost") {
    p.g.beginPath();
    p.g.moveTo(cx - 66, 312);
    p.g.bezierCurveTo(cx - 74, 210, cx - 58, 118, cx, 108);
    p.g.bezierCurveTo(cx + 58, 118, cx + 74, 210, cx + 66, 312);
    for (let i = 0; i < 5; i++) {
      const x = cx + 66 - (i + 0.5) * 26.4;
      p.g.quadraticCurveTo(x, 286, x - 13.2, 312);
    }
    p.g.closePath();
    p.g.fillStyle = css(mix(body, WHITE, 0.55));
    p.g.fill();
    p.g.strokeStyle = OUTLINE; p.g.lineWidth = 3; p.g.stroke();
    ellipse(p, cx - 28, 176, 24, 52, mix(body, WHITE, 0.75), false);
    for (const dir of [-1, 1]) {
      ellipse(p, cx + dir * 72, 226, 24, 15, mix(body, WHITE, 0.45));
    }
    creatureFace(p, cx, 188, 48, look);
    ellipse(p, cx, 238, 15, 20, shade(body, 0.55));
    elementFeature(p, cx, 96, 30, elementId, look);
  } else if (form === "octopus") {
    for (let i = 0; i < 6; i++) {
      const x = cx - 70 + i * 28;
      p.g.beginPath();
      p.g.moveTo(x, 258);
      p.g.bezierCurveTo(x - 16, 300, x + 22, 306, x + 8, 334);
      p.g.strokeStyle = OUTLINE; p.g.lineWidth = 26; p.g.lineCap = "round"; p.g.stroke();
      p.g.beginPath();
      p.g.moveTo(x, 258);
      p.g.bezierCurveTo(x - 16, 300, x + 22, 306, x + 8, 334);
      p.g.strokeStyle = css(shade(body, 0.92 + (i % 2) * 0.12)); p.g.lineWidth = 19; p.g.stroke();
      circle(p, x + 4, 308, 5, mix(body, WHITE, 0.55), false);
    }
    ellipse(p, cx, 196, 72, 78, body);
    ellipse(p, cx - 28, 156, 30, 42, shade(body, 1.16), false);
    for (let i = 0; i < 6; i++) circle(p, cx - 44 + (i % 3) * 40, 138 + Math.floor(i / 3) * 30, 7, shade(body, 0.82), false);
    creatureFace(p, cx, 208, 48, look);
    elementFeature(p, cx, 104, 30, elementId, look);
  } else if (form === "plant") {
    poly(p, [[cx - 58, 336], [cx + 58, 336], [cx + 40, 282], [cx - 40, 282]], [150, 92, 58]);
    g_fillRect(p, cx - 62, 272, 124, 18, [176, 110, 70]);
    line(p, cx, 282, cx, 196, rgb(OUTLINE, OUTLINE), 17);
    line(p, cx, 282, cx, 196, [46, 140, 80], 11);
    for (const dir of [-1, 1]) {
      poly(p, [[cx, 252], [cx + dir * 72, 214], [cx + dir * 78, 252], [cx + dir * 26, 272]], [58, 170, 96]);
      poly(p, [[cx, 222], [cx + dir * 56, 186], [cx + dir * 58, 220], [cx + dir * 20, 238]], [90, 196, 120]);
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ellipse(p, cx + Math.cos(a) * 52, 146 + Math.sin(a) * 52, 30, 19, i % 2 ? shade(accent, 1.08) : accent);
    }
    circle(p, cx, 146, 46, mix(secondary, [255, 230, 150], 0.45));
    creatureFace(p, cx, 146, 38, look);
  } else if (form === "sushi_nigiri" || form === "sushi_maki" || form === "shrimp") {
    if (form === "sushi_maki") {
      circle(p, cx, 216, 88, [31, 42, 31]);
      circle(p, cx, 216, 74, [247, 243, 230]);
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        ellipse(p, cx + Math.cos(a) * 60, 216 + Math.sin(a) * 60, 11, 7, WHITE, false);
      }
      circle(p, cx, 216, 40, primary);
      circle(p, cx - 14, 200, 13, shade(primary, 1.2), false);
    } else {
      ellipse(p, cx, 268, 84, 58, [247, 243, 230]);
      for (let i = 0; i < 12; i++) {
        ellipse(p, cx - 62 + (i % 6) * 25, 244 + Math.floor(i / 6) * 34, 12, 8, WHITE, false);
      }
      p.g.beginPath();
      p.g.moveTo(cx - 92, 232);
      p.g.bezierCurveTo(cx - 70, 150, cx + 70, 150, cx + 92, 232);
      p.g.bezierCurveTo(cx + 50, 258, cx - 50, 258, cx - 92, 232);
      p.g.closePath();
      p.g.fillStyle = css(primary);
      p.g.fill();
      p.g.strokeStyle = OUTLINE; p.g.lineWidth = 3; p.g.stroke();
      for (let i = 0; i < 4; i++) {
        line(p, cx - 58 + i * 34, 196 - Math.abs(i - 1.5) * 8, cx - 42 + i * 34, 232, shade(primary, 1.3), 8);
      }
      if (form === "shrimp") {
        poly(p, [[cx + 78, 196], [cx + 122, 152], [cx + 116, 214]], primary);
        poly(p, [[cx + 84, 220], [cx + 126, 206], [cx + 104, 244]], shade(primary, 0.88));
      }
    }
    creatureFace(p, cx, form === "sushi_maki" ? 216 : 214, 42, look);
    elementFeature(p, cx, 116, 28, elementId, look);
  } else {
    // Unknown form: round creature with ears and a tail.
    poly(p, [[cx + 48, 270], [cx + 102, 232], [cx + 108, 262], [cx + 60, 300]], shade(body, 0.88));
    ellipse(p, cx, 258, 64, 58, body);
    for (const dir of [-1, 1]) {
      limb(p, cx + dir * 38, 300, cx + dir * 44, 326, 19, shade(body, 0.9));
      poly(p, [[cx + dir * 30, 122], [cx + dir * 54, 82], [cx + dir * 62, 128]], body);
    }
    circle(p, cx, 166, 54, body);
    creatureFace(p, cx, 166, 42, look);
    elementFeature(p, cx, 96, 28, elementId, look);
  }
}

// ---- SP / item ----
function drawItem(p: Painter, card: OfflineArtCard, look: Look): void {
  const cx = 128, cy = 196;
  const name = `${card.name} ${card.epithet ?? ""} ${lookText(card)}`;
  const gold: Rgb = [232, 195, 58];
  const steel: Rgb = [216, 224, 238];
  // Pedestal and rays.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(p, cx + Math.cos(a) * 62, cy + Math.sin(a) * 62,
      cx + Math.cos(a) * (i % 2 ? 84 : 98), cy + Math.sin(a) * (i % 2 ? 84 : 98),
      mix(look.accent, WHITE, 0.35), 5);
  }
  ellipse(p, cx, 316, 86, 20, shade(p.scene.ground, 0.7));
  poly(p, [[cx - 62, 316], [cx + 62, 316], [cx + 44, 282], [cx - 44, 282]],
    mix(look.secondary, [150, 140, 170], 0.45));
  g_fillRect(p, cx - 70, 272, 140, 16, gold);
  const a = look.accent;
  if (/剣|刀|ブレード|ソード/.test(name)) {
    poly(p, [[cx - 12, 262], [cx + 34, 84], [cx + 52, 62], [cx + 40, 96], [cx + 14, 262]], steel);
    line(p, cx + 8, 252, cx + 40, 96, [130, 142, 165], 3);
    line(p, cx - 30, 262, cx + 38, 262, gold, 11);
    line(p, cx + 4, 262, cx + 4, 292, [110, 72, 40], 11);
    circle(p, cx + 4, 300, 10, a);
  } else if (/盾|シールド/.test(name)) {
    poly(p, [[cx - 58, 104], [cx + 58, 104], [cx + 58, 196], [cx, 272], [cx - 58, 196]], steel);
    poly(p, [[cx - 44, 118], [cx + 44, 118], [cx + 44, 190], [cx, 252], [cx - 44, 190]], look.primary);
    poly(p, [[cx, 138], [cx + 20, 176], [cx, 216], [cx - 20, 176]], a);
    circle(p, cx, 176, 9, gold);
  } else if (/薬|ポーション|瓶|フラスコ|しずく|雫/.test(name)) {
    circle(p, cx, 216, 58, mix(a, WHITE, 0.2));
    poly(p, [[cx - 20, 176], [cx + 20, 176], [cx + 14, 124], [cx - 14, 124]], mix(a, WHITE, 0.45));
    g_fillRect(p, cx - 22, 104, 44, 22, [150, 92, 58]);
    ellipse(p, cx, 238, 42, 26, shade(a, 0.9), false);
    circle(p, cx - 22, 204, 11, WHITE, false);
    circle(p, cx + 18, 232, 8, WHITE, false);
    circle(p, cx + 4, 190, 6, WHITE, false);
  } else if (/本|書|魔導|グリモワール/.test(name)) {
    poly(p, [[cx, 150], [cx - 64, 128], [cx - 64, 256], [cx, 276]], [247, 240, 218]);
    poly(p, [[cx, 150], [cx + 64, 128], [cx + 64, 256], [cx, 276]], [255, 248, 228]);
    poly(p, [[cx - 70, 122], [cx, 144], [cx, 282], [cx - 70, 262]], look.primary);
    poly(p, [[cx + 70, 122], [cx, 144], [cx, 282], [cx + 70, 262]], shade(look.primary, 0.85));
    poly(p, [[cx, 150], [cx - 58, 132], [cx - 58, 250], [cx, 268]], [247, 240, 218], false);
    poly(p, [[cx, 150], [cx + 58, 132], [cx + 58, 250], [cx, 268]], [255, 248, 228], false);
    for (let i = 0; i < 5; i++) {
      line(p, cx - 46, 162 + i * 19, cx - 12, 170 + i * 19, [150, 130, 100], 3.4);
      line(p, cx + 12, 170 + i * 19, cx + 46, 162 + i * 19, [150, 130, 100], 3.4);
    }
    sparkle(p, cx, 104, 16, mix(a, WHITE, 0.35));
  } else if (/鍵|キー/.test(name)) {
    circle(p, cx - 34, 150, 38, gold);
    circle(p, cx - 34, 150, 22, mix(p.scene.skyMid, WHITE, 0.2));
    line(p, cx - 8, 176, cx + 58, 242, gold, 15);
    line(p, cx + 34, 218, cx + 58, 196, gold, 12);
    line(p, cx + 52, 236, cx + 78, 214, gold, 12);
    circle(p, cx - 46, 138, 7, WHITE, false);
  } else if (/王冠|冠|クラウン/.test(name)) {
    poly(p, [[cx - 66, 238], [cx - 66, 150], [cx - 34, 196], [cx, 128], [cx + 34, 196],
      [cx + 66, 150], [cx + 66, 238]], gold);
    g_fillRect(p, cx - 66, 232, 132, 24, shade(gold, 0.85));
    circle(p, cx, 216, 15, a);
    circle(p, cx - 40, 220, 10, [217, 43, 58]);
    circle(p, cx + 40, 220, 10, [42, 106, 217]);
  } else if (/指輪|リング/.test(name)) {
    p.g.beginPath();
    p.g.arc(cx, 222, 52, 0, Math.PI * 2);
    p.g.strokeStyle = OUTLINE; p.g.lineWidth = 24; p.g.stroke();
    p.g.beginPath();
    p.g.arc(cx, 222, 52, 0, Math.PI * 2);
    p.g.strokeStyle = css(gold); p.g.lineWidth = 16; p.g.stroke();
    poly(p, [[cx, 104], [cx + 34, 142], [cx + 18, 182], [cx - 18, 182], [cx - 34, 142]], a);
    poly(p, [[cx, 104], [cx + 34, 142], [cx, 142]], mix(a, WHITE, 0.55), false);
  } else if (/杖|ワンド/.test(name)) {
    line(p, cx - 30, 282, cx + 36, 128, rgb(OUTLINE, OUTLINE), 15);
    line(p, cx - 30, 282, cx + 36, 128, [110, 72, 40], 10);
    circle(p, cx + 42, 108, 30, a);
    circle(p, cx + 31, 97, 10, mix(a, WHITE, 0.65), false);
    sparkle(p, cx + 82, 78, 13, mix(a, WHITE, 0.4));
    sparkle(p, cx + 4, 66, 10, mix(a, WHITE, 0.4));
  } else if (/弓/.test(name)) {
    p.g.beginPath();
    p.g.arc(cx - 16, cy, 92, -Math.PI * 0.62, Math.PI * 0.62);
    p.g.strokeStyle = OUTLINE; p.g.lineWidth = 15; p.g.stroke();
    p.g.beginPath();
    p.g.arc(cx - 16, cy, 92, -Math.PI * 0.62, Math.PI * 0.62);
    p.g.strokeStyle = css([110, 72, 40]); p.g.lineWidth = 10; p.g.stroke();
    line(p, cx - 16 + Math.cos(-Math.PI * 0.62) * 92, cy + Math.sin(-Math.PI * 0.62) * 92,
      cx - 16 + Math.cos(Math.PI * 0.62) * 92, cy + Math.sin(Math.PI * 0.62) * 92, WHITE, 3);
    line(p, cx - 58, cy, cx + 66, cy, [150, 100, 60], 6);
    poly(p, [[cx + 66, cy - 10], [cx + 92, cy], [cx + 66, cy + 10]], steel);
    poly(p, [[cx - 58, cy], [cx - 80, cy - 16], [cx - 74, cy], [cx - 80, cy + 16]], a);
  } else if (/槍|ランス/.test(name)) {
    line(p, cx - 44, 282, cx + 40, 110, rgb(OUTLINE, OUTLINE), 14);
    line(p, cx - 44, 282, cx + 40, 110, [110, 72, 40], 9);
    poly(p, [[cx + 26, 124], [cx + 62, 56], [cx + 66, 128]], steel);
    poly(p, [[cx + 40, 128], [cx + 84, 148], [cx + 42, 168]], a);
  } else if (/卵|エッグ/.test(name)) {
    ellipse(p, cx, 204, 56, 72, mix(a, WHITE, 0.35));
    ellipse(p, cx - 20, 168, 22, 34, mix(a, WHITE, 0.62), false);
    for (let i = 0; i < 7; i++) {
      circle(p, cx - 34 + (i % 3) * 32, 176 + Math.floor(i / 3) * 42, 9, shade(a, 0.85), false);
    }
  } else if (/花|桜|薔薇|バラ/.test(name)) {
    line(p, cx, 282, cx, 204, [46, 140, 80], 10);
    poly(p, [[cx, 252], [cx - 52, 224], [cx - 48, 258], [cx - 10, 268]], [58, 170, 96]);
    poly(p, [[cx, 236], [cx + 52, 208], [cx + 48, 242], [cx + 10, 252]], [90, 196, 120]);
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      ellipse(p, cx + Math.cos(ang) * 42, 156 + Math.sin(ang) * 42, 27, 18, i % 2 ? shade(a, 1.1) : a);
    }
    circle(p, cx, 156, 30, [255, 230, 128]);
  } else if (/星|スター/.test(name)) {
    const pts: [number, number][] = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const r = i % 2 ? 38 : 84;
      pts.push([cx + Math.cos(ang) * r, cy + Math.sin(ang) * r]);
    }
    poly(p, pts, [255, 214, 64]);
    poly(p, [[cx, cy - 84], [cx + 24, cy - 30], [cx, cy]], [255, 240, 160], false);
    circle(p, cx - 14, cy - 8, 6, BLACK, false);
    circle(p, cx + 14, cy - 8, 6, BLACK, false);
  } else if (/月|ムーン/.test(name)) {
    circle(p, cx, cy, 74, [255, 240, 190]);
    circle(p, cx + 42, cy - 26, 62, mix(p.scene.skyMid, p.scene.skyBot, 0.5), false);
    sparkle(p, cx - 52, cy - 62, 13, WHITE);
    sparkle(p, cx + 58, cy + 56, 10, WHITE);
  } else if (/ハート|愛|ラブ/.test(name)) {
    poly(p, [[cx, 276], [cx - 82, 176], [cx - 58, 112], [cx, 150], [cx + 58, 112], [cx + 82, 176]], a);
    ellipse(p, cx - 38, 152, 20, 14, mix(a, WHITE, 0.55), false);
  } else {
    // Relic orb with a rune ring: places / concepts / events.
    circle(p, cx, cy, 66, mix(a, WHITE, 0.18));
    circle(p, cx - 24, cy - 28, 24, mix(a, WHITE, 0.55), false);
    p.g.beginPath();
    p.g.ellipse(cx, cy, 92, 34, -0.32, 0, Math.PI * 2);
    p.g.strokeStyle = css(mix(a, WHITE, 0.4));
    p.g.lineWidth = 7;
    p.g.stroke();
    elementFeature(p, cx, cy + 22, 44, card.elementId ?? "normal", look);
    sparkle(p, cx - 72, cy - 72, 12, mix(a, WHITE, 0.45));
    sparkle(p, cx + 76, cy - 54, 9, mix(a, WHITE, 0.45));
  }
}

function lookText(card: OfflineArtCard): string {
  return card.appearance.customArtInstruction ?? "";
}

function lookFor(card: OfflineArtCard, rng: () => number): Look {
  const a = card.appearance;
  const text = lookText(card);
  let primary = rgb(a.primary, "#b03a2e");
  let secondary = rgb(a.secondary, "#2e5ab0");
  let hair = rgb(a.hair, "#3a2a1a");
  const found = COLOR_WORDS.filter(([re]) => re.test(text)).map(([, c]) => rgb(c, c));
  if (found[0]) primary = found[0];
  if (found[1]) secondary = found[1];
  if (/髪/.test(text) && found[0]) hair = found[0];
  const female = a.gender === "female" || /少女|女性|女の子|姫|ドレス|スカート/.test(text);
  let hairStyle = a.hairStyle ?? Math.floor(rng() * 10);
  if (/ツインテール/.test(text)) hairStyle = 2;
  else if (/ポニーテール/.test(text)) hairStyle = 4;
  else if (/ロング|長髪/.test(text)) hairStyle = 1;
  else if (/ショート|短髪/.test(text)) hairStyle = 0;
  else if (/ボブ/.test(text)) hairStyle = 5;
  else if (/お団子|シニヨン/.test(text)) hairStyle = 9;
  let weapon = a.weapon ?? "none";
  if (/大剣/.test(text)) weapon = "greatsword";
  else if (/剣|刀/.test(text)) weapon = "sword";
  else if (/杖/.test(text)) weapon = "staff";
  else if (/弓/.test(text)) weapon = "bow";
  else if (/槍/.test(text)) weapon = "spear";
  else if (/短剣|ナイフ|ダガー/.test(text)) weapon = "dagger";
  let headgear = a.headgear ?? "none";
  if (/魔女|とんがり帽子|帽子/.test(text)) headgear = "hat";
  else if (/王冠|冠/.test(text)) headgear = "crown";
  else if (/フード/.test(text)) headgear = "hood";
  else if (/兜|ヘルメット/.test(text)) headgear = "helmet";
  const awakened = a.species === "generic-awakened" || /（覚醒）$/.test(card.name);
  return {
    skin: rgb(a.skin, "#f2c79b"), hair, primary, secondary,
    accent: rgb(a.accent, "#e8c33a"), eye: rgb(a.eye, "#20242e"),
    hairStyle, headgear, weapon,
    back: /翼|羽/.test(text) ? "wings" : /マント|ケープ/.test(text) ? "cape" : (a.back ?? "none"),
    female, awakened,
    catEars: /猫耳|ねこみみ|獣耳/.test(text),
    glasses: /眼鏡|メガネ/.test(text),
    dress: /ドレス|ワンピース|スカート|ローブ/.test(text) || card.classId === "mage" || card.classId === "priest",
    armor: /鎧|アーマー/.test(text) || card.classId === "knight" || card.classId === "dragoon",
  };
}

/** 端末内だけでオリカ/SPのドット絵を生成する。通信は使わない。 */
export async function generateOfflineArt(card: OfflineArtCard): Promise<string> {
  const a = card.appearance;
  const baseName = card.name.replace(/（覚醒）$/, "");
  const seed = hashSeed(
    `${baseName}|${a.gender ?? ""}|${a.customArtInstruction ?? ""}|${a.form ?? ""}|${card.elementId ?? ""}`,
  );
  const rng = mulberry32(seed);
  const scene = sceneFor(card.elementId);
  const look = lookFor(card, rng);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("端末内イラスト生成に失敗しました");
  const p: Painter = { g, rng, scene, accent: look.accent };
  drawBackground(p);
  const form = a.form ?? "humanoid";
  if (card.classId === "item") {
    drawAura(p, 128, 196, 74, 84, look.awakened);
    drawItem(p, card, look);
  } else if (form === "humanoid") {
    drawAura(p, 128, 198, 72, 128, look.awakened);
    drawHumanoid(p, look);
  } else {
    drawAura(p, 128, 214, 84, 108, look.awakened);
    drawMonster(p, form, card.elementId ?? "normal", look);
  }
  // Posterise to a game palette + seeded dither, like dotify.
  const pixels = g.getImageData(0, 0, W, H);
  const d = pixels.data;
  const dither = mulberry32(seed ^ 0x9e3779b9);
  for (let i = 0; i < d.length; i += 4) {
    const n = (dither() - 0.5) * 14;
    for (let c = 0; c < 3; c++) {
      const v = Math.max(0, Math.min(255, (d[i + c] ?? 0) + n));
      d[i + c] = ((Math.round(v) >> 3) << 3) | (Math.round(v) >> 5);
    }
    d[i + 3] = 255;
  }
  g.putImageData(pixels, 0, 0);
  const out = document.createElement("canvas");
  out.width = W * 3;
  out.height = H * 3;
  const og = out.getContext("2d");
  if (!og) throw new Error("端末内イラスト生成に失敗しました");
  og.imageSmoothingEnabled = false;
  og.drawImage(canvas, 0, 0, out.width, out.height);
  const webp = out.toDataURL("image/webp", 0.88);
  return webp.startsWith("data:image/webp") ? webp : out.toDataURL("image/png");
}
