// Generated illustrations for builds with no AI illustration
// service (the GitHub Pages / hosted build — see GITHUB.md).
//
// Inside Muse every original card's picture is AI-generated on
// the server. Outside Muse there is no such service, so the
// card's illustration is generated here instead: a complete
// dot-art scene painted on a canvas from the card's own
// name-derived design (appearance colours / form / hair /
// headgear / weapon, scene gradient / pattern / effect), the
// same design data the server generator uses. The painting is
// deterministic — the same card always generates the same
// picture — and it is a finished illustration, never a
// placeholder: the summon reveal waits for it (and for the
// image to decode) before the card is output, exactly like
// the AI picture inside Muse.

import { spriteRects, type Appearance } from "./sprite";
import { ndaConfig } from "./nda-config";

// The hosted build is recognised by its owner-committed
// config.js art host; inside Muse artBase is never set.
export function isHostedBuild(): boolean {
  return !!ndaConfig().artBase;
}

export interface LocalArtCard {
  name: string;
  classId?: string;
  elementId?: string;
  rarity?: string;
  appearance: Appearance;
  scene: {
    bgTop: string;
    bgBottom: string;
    pattern: string;
    effect: string;
    effectColor: string;
  };
}

// Waits until an illustration has fully loaded AND decoded,
// so a card is never output with a half-loaded picture.
// Resolves false when the picture cannot be loaded.
export function preloadArt(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().then(
          () => resolve(img.naturalWidth > 0),
          () => resolve(img.naturalWidth > 0),
        );
      } else {
        resolve(img.naturalWidth > 0);
      }
    };
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

function hashSeed(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  if (!Number.isFinite(n)) return [40, 48, 80];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mix(a: string, b: string, t: number): string {
  const [ar, ag, ab] = rgb(a);
  const [br, bg, bb] = rgb(b);
  const c = (x: number, y: number) => Math.round(x + (y - x) * t);
  return `rgb(${c(ar, br)},${c(ag, bg)},${c(ab, bb)})`;
}

function withAlpha(hex: string, alpha: number): string {
  const [r, g, b] = rgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

const cache = new Map<string, string>();

// Paints the card's full 5:7 illustration and returns it as a
// data URL. Drawn on a 150x210 dot grid and upscaled x5 with
// pixelated scaling, so the picture reads as chunky dot art
// at card size.
export function generateLocalArt(card: LocalArtCard): string {
  const a = card.appearance;
  const key = [
    card.name,
    a.form ?? "",
    a.skin,
    a.hairStyle,
    a.hair,
    a.primary,
    a.secondary,
    a.accent,
    a.headgear,
    a.weapon,
    a.back,
    card.scene.bgTop,
    card.scene.bgBottom,
    card.scene.pattern,
    card.scene.effect,
    card.scene.effectColor,
  ].join("|");
  const hit = cache.get(key);
  if (hit) return hit;

  const W = 150;
  const H = 210;
  const rng = mulberry32(hashSeed(key));
  const small = document.createElement("canvas");
  small.width = W;
  small.height = H;
  const g = small.getContext("2d");
  if (!g) return "";
  const { bgTop, bgBottom, pattern, effect, effectColor } = card.scene;
  const px = (x: number, y: number, w: number, h: number, color: string) => {
    g.fillStyle = color;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Sky: banded gradient (dot-art dithering between bands).
  const bands = 28;
  for (let i = 0; i < bands; i++) {
    const y = (i / bands) * H;
    px(0, y, W, H / bands + 1, mix(bgTop, bgBottom, i / (bands - 1)));
  }
  for (let i = 0; i < 420; i++) {
    const x = Math.floor(rng() * W);
    const y = Math.floor(rng() * H);
    px(x, y, 1, 1, mix(bgTop, bgBottom, Math.min(1, Math.max(0, y / H + (rng() - 0.5) * 0.35))));
  }

  // Big moon / sun disc behind the character, with a halo.
  const cx = W / 2 + (rng() - 0.5) * 18;
  const cy = 74 + (rng() - 0.5) * 14;
  const discR = 40 + rng() * 9;
  for (let r = discR + 16; r > discR; r -= 4) {
    g.fillStyle = withAlpha(effectColor, 0.05 + (discR + 16 - r) * 0.006);
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = mix(effectColor, "#ffffff", 0.55);
  g.beginPath();
  g.arc(cx, cy, discR, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = withAlpha(effectColor, 0.35);
  for (let i = 0; i < 26; i++) {
    const ang = rng() * Math.PI * 2;
    const rr = rng() * discR * 0.92;
    px(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, 2, 2, withAlpha(effectColor, 0.30));
  }

  // Pattern motifs over the sky.
  if (pattern === "rays") {
    g.fillStyle = withAlpha(effectColor, 0.16);
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 + rng() * 0.1;
      g.beginPath();
      g.moveTo(cx, cy);
      g.arc(cx, cy, 150, ang, ang + 0.13);
      g.closePath();
      g.fill();
    }
  } else if (pattern === "waves" || pattern === "vortex" || pattern === "rings") {
    for (let r = 14; r < 170; r += 11) {
      g.strokeStyle = withAlpha(effectColor, 0.20);
      g.lineWidth = 2;
      g.beginPath();
      g.arc(cx, pattern === "waves" ? H + 26 : cy, r, 0, Math.PI * 2);
      g.stroke();
    }
  } else if (pattern === "grid") {
    g.fillStyle = withAlpha(effectColor, 0.14);
    for (let x = 0; x < W; x += 10) px(x, 0, 1, H, withAlpha(effectColor, 0.14));
    for (let y = 0; y < H; y += 10) px(0, y, W, 1, withAlpha(effectColor, 0.14));
  } else if (pattern === "aurora") {
    for (let i = 0; i < 5; i++) {
      g.fillStyle = withAlpha(effectColor, 0.10 + rng() * 0.08);
      g.beginPath();
      const baseY = 12 + i * 15 + rng() * 6;
      g.moveTo(0, baseY);
      for (let x = 0; x <= W; x += 10) {
        g.lineTo(x, baseY + Math.sin(x / 26 + i * 1.7) * 9);
      }
      g.lineTo(W, baseY + 16);
      g.lineTo(0, baseY + 16);
      g.closePath();
      g.fill();
    }
  } else if (pattern === "flames") {
    for (let i = 0; i < 46; i++) {
      const x = rng() * W;
      const h = 16 + rng() * 46;
      px(x, H - h, 3, h, withAlpha(effectColor, 0.14 + rng() * 0.16));
      px(x + 1, H - h - 4, 1, 4, withAlpha(effectColor, 0.30));
    }
  }
  // Stars / sparkle dots in every sky.
  for (let i = 0; i < 110; i++) {
    const x = Math.floor(rng() * W);
    const y = Math.floor(rng() * H * 0.82);
    const bright = rng();
    px(x, y, bright > 0.9 ? 2 : 1, bright > 0.9 ? 2 : 1,
      bright > 0.75 ? "rgba(255,255,255,0.9)" : withAlpha(effectColor, 0.55));
  }

  // Distant silhouette: mountains or towers, then the ground.
  const horizon = 168;
  const silhouette = mix(bgBottom, "#000000", 0.45);
  if (rng() > 0.5) {
    // Mountain ridge.
    g.fillStyle = withAlpha(silhouette, 0.85);
    g.beginPath();
    g.moveTo(0, horizon);
    let x = 0;
    while (x < W) {
      const peak = horizon - 14 - rng() * 34;
      const step = 14 + rng() * 22;
      g.lineTo(x + step / 2, peak);
      g.lineTo(x + step, horizon - rng() * 8);
      x += step;
    }
    g.lineTo(W, horizon);
    g.closePath();
    g.fill();
  } else {
    // Towers with lit windows.
    for (let x = -4; x < W; x += 13 + Math.floor(rng() * 10)) {
      const w = 10 + rng() * 9;
      const h = 30 + rng() * 58;
      px(x, horizon - h, w, h, withAlpha(silhouette, 0.88));
      px(x + w / 2 - 1, horizon - h - 5, 2, 5, withAlpha(silhouette, 0.88));
      for (let wy = horizon - h + 5; wy < horizon - 5; wy += 6) {
        for (let wx = x + 2; wx < x + w - 2; wx += 4) {
          if (rng() > 0.55) px(wx, wy, 2, 3, withAlpha(effectColor, 0.75));
        }
      }
    }
  }
  // Ground with a lit rim and scattered stones / tufts.
  px(0, horizon, W, H - horizon, mix(bgBottom, "#000000", 0.30));
  px(0, horizon, W, 2, withAlpha(effectColor, 0.45));
  for (let i = 0; i < 90; i++) {
    const x = rng() * W;
    const y = horizon + 3 + rng() * (H - horizon - 5);
    px(x, y, 2 + rng() * 3, 1, withAlpha(effectColor, 0.16 + rng() * 0.2));
  }

  // The character: the name-derived layered sprite, painted
  // large with a dark drop silhouette and an effect-colour
  // rim light so it stands off the scene like the AI art.
  const rects = spriteRects(a);
  const scale = 3.1;
  const charW = 30 * scale;
  const charH = 36 * scale;
  const ox = (W - charW) / 2;
  const oy = horizon + 8 - charH;
  // Ground shadow.
  g.fillStyle = "rgba(0,0,0,0.42)";
  g.beginPath();
  g.ellipse(W / 2, horizon + 10, charW * 0.40, 6, 0, 0, Math.PI * 2);
  g.fill();
  const paint = (dx: number, dy: number, color: string | null) => {
    for (const r of rects) {
      px(ox + r.x * scale + dx, oy + r.y * scale + dy, r.w * scale + 0.6, scale + 0.6, color ?? r.color);
    }
  };
  paint(2.4, 2.4, "rgba(4,4,14,0.55)");
  paint(-1.6, -1.2, withAlpha(effectColor, 0.55));
  paint(0, 0, null);

  // Floating effect particles in front, by effect kind.
  const particleCount = effect === "none" ? 0 : 64;
  for (let i = 0; i < particleCount; i++) {
    const x = rng() * W;
    const y = rng() * H;
    if (effect === "bubbles") {
      g.strokeStyle = withAlpha(effectColor, 0.65);
      g.lineWidth = 1;
      g.beginPath();
      g.arc(x, y, 1.6 + rng() * 2.6, 0, Math.PI * 2);
      g.stroke();
      px(x - 1, y - 1, 1, 1, "rgba(255,255,255,0.85)");
    } else if (effect === "bolts") {
      if (rng() > 0.72) {
        px(x, y, 2, 5, withAlpha(effectColor, 0.9));
        px(x - 2, y + 4, 2, 5, withAlpha(effectColor, 0.9));
      }
    } else if (effect === "petals" || effect === "leaves") {
      px(x, y, 3, 2, withAlpha(effectColor, 0.55 + rng() * 0.35));
      px(x + 1, y - 1, 1, 1, "rgba(255,255,255,0.5)");
    } else if (effect === "embers") {
      px(x, y, 2, 2, withAlpha(effectColor, 0.6 + rng() * 0.4));
      if (rng() > 0.6) px(x, y - 3, 1, 2, withAlpha(effectColor, 0.4));
    } else {
      // sparkles / snow / motes: four-point twinkles and dots.
      if (rng() > 0.62) {
        px(x - 2, y, 5, 1, "rgba(255,255,255,0.85)");
        px(x, y - 2, 1, 5, "rgba(255,255,255,0.85)");
        px(x, y, 1, 1, withAlpha(effectColor, 0.95));
      } else {
        px(x, y, 2, 2, withAlpha(effectColor, 0.5 + rng() * 0.4));
      }
    }
  }

  // Vignette to seat the picture in the frame.
  const grad = g.createRadialGradient(W / 2, H * 0.44, H * 0.30, W / 2, H * 0.5, H * 0.78);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, "rgba(0,0,0,0.42)");
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);

  // Upscale x5, pixelated, as the finished illustration.
  const out = document.createElement("canvas");
  out.width = W * 5;
  out.height = H * 5;
  const og = out.getContext("2d");
  if (!og) return "";
  og.imageSmoothingEnabled = false;
  og.drawImage(small, 0, 0, out.width, out.height);
  const url = out.toDataURL("image/png");
  cache.set(key, url);
  return url;
}
