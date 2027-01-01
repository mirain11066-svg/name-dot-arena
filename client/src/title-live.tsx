// nda-title-live-v2 (2027-01-02 未來指示「より元画像に近づけて」):
// 参考(黑箱之外 @BeyondTheBoxCN の5層ピクセル雲)へさらに寄せる。
// 遠景/中遠景/中景/近景/前景雲海の5層パララックス、雲スプライトは
// ノイズ密度場+光源方向の勾配で7階調シェーディングし、太陽側に
// 金色の縁、階調境界と縁の侵食は4x4 Bayerディザ、縁の透明度は
// 0/0.34/0.72/1.0の段階。近景雲には連動する雲影、前景の薄雲が
// 時々画面を横切る。低解像度Canvas 15fps・ニアレスト拡大、
// スプライト焼き込み済みで再描画は drawImage のみ。タブ非表示で
// 停止、reduced-motionでは静止1枚。ロゴ等UIは従来どおり前面。
import { useEffect, useRef } from "react";

type Cloud = { x: number; y: number; s: number; v: number; spr: number; layer: number };
type Bird = { x: number; y: number; v: number; ph: number; s: number };
type Mote = { x: number; y: number; v: number; ph: number };

// 7階調パレット: 影(青紫)→中間→白→暖色の照り。金縁は最上段。
const PALETTE = ["#7e9fe0", "#9db9ec", "#bcd2f6", "#d9e8fd", "#f2f7ff", "#ffffff", "#fffaf0"];
const GOLD = "#ffd98a";
const BAYER = [
  [0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5],
];

function makeCloudSprite(seed: number, w: number, h: number, warm: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d")!;
  let s = (seed * 2654435761) % 4294967296;
  const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  // 値ノイズ格子(複数オクターブ)
  const grids: { n: number; v: Float32Array }[] = [6, 12, 24, 48].map((n) => {
    const v = new Float32Array((n + 1) * (n + 1));
    for (let i = 0; i < v.length; i++) v[i] = rnd();
    return { n, v };
  });
  const noise = (u: number, v: number, gi: number) => {
    const { n, v: gv } = grids[gi];
    const x = Math.min(n - 0.001, Math.max(0, u * n)), y = Math.min(n - 0.001, Math.max(0, v * n));
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const sm = (t: number) => t * t * (3 - 2 * t);
    const a = gv[yi * (n + 1) + xi], b = gv[yi * (n + 1) + xi + 1];
    const cc = gv[(yi + 1) * (n + 1) + xi], d = gv[(yi + 1) * (n + 1) + xi + 1];
    return a + (b - a) * sm(xf) + (cc - a) * sm(yf) + (a - b - cc + d) * sm(xf) * sm(yf);
  };
  const fbm = (u: number, v: number) =>
    noise(u, v, 0) * 0.42 + noise(u, v, 1) * 0.28 + noise(u, v, 2) * 0.19 + noise(u, v, 3) * 0.11;
  // 塊(積雲の膨らみ)の集合
  const puffs: { x: number; y: number; rx: number; ry: number }[] = [];
  const n = 13 + Math.floor(rnd() * 5);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const bulge = Math.sin(t * Math.PI);
    puffs.push({
      x: 0.08 + t * 0.84 + (rnd() - 0.5) * 0.05,
      y: 0.70 - bulge * 0.36 + (rnd() - 0.5) * 0.16,
      rx: (0.06 + bulge * 0.085) * (0.8 + rnd() * 0.55),
      ry: (0.17 + bulge * 0.27) * (0.8 + rnd() * 0.5),
    });
  }
  // 密度場: 塊の内側ほど濃く、ノイズで縁を侵食する
  const density = (u: number, v: number) => {
    let d = -1;
    for (const p of puffs) {
      const q = 1 - (((u - p.x) / p.rx) ** 2 + ((v - p.y) / p.ry) ** 2);
      if (q > d) d = q;
    }
    return d + (fbm(u, v) - 0.5) * 0.85;
  };
  const cell = 2;
  for (let y = 0; y < h; y += cell) {
    for (let x = 0; x < w; x += cell) {
      const u = (x + cell / 2) / w, v = (y + cell / 2) / h;
      const env = Math.min(1, u / 0.09, (1 - u) / 0.09, v / 0.2, (1 - v) / 0.16);
      const d = density(u, v) - (1 - env) * 1.1;
      const bayer = BAYER[(y / cell) % 4][(x / cell) % 4] / 16;
      // 縁の透明度段階 0 / 0.34 / 0.72 / 1.0 (Bayerで遷移)
      let alpha = 0;
      if (d > 0.16) alpha = 1;
      else if (d > 0.02) alpha = bayer < 0.72 ? 0.72 : 1;
      else if (d > -0.1) alpha = bayer < 0.34 ? 0.34 : 0;
      if (alpha === 0) continue;
      // 光源は左上: 光源側の密度が薄いほど照らされている
      const lit = density(u - 0.045, v - 0.09);
      const shade = Math.max(0, Math.min(1,
        0.52 + (d - lit) * 1.15 - v * 0.38 + (fbm(u + 0.37, v + 0.11) - 0.5) * 0.22 + warm * 0.05));
      // 7階調へ量子化し、境界だけBayerで混ぜる
      const tone = shade * (PALETTE.length - 1);
      const ti = Math.min(PALETTE.length - 1, Math.floor(tone + (bayer - 0.5) * 0.55));
      let col = PALETTE[Math.max(0, ti)];
      // 太陽側の金色の縁: 上端で強く照らされた細い帯
      if (d < 0.14 && lit < d - 0.16 && shade > 0.68 && v < 0.6 && bayer < 0.8) col = GOLD;
      g.globalAlpha = alpha;
      g.fillStyle = col;
      g.fillRect(x, y, cell, cell);
    }
  }
  g.globalAlpha = 1;
  return c;
}

export function TitleLiveCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sprites = [
      makeCloudSprite(11, 150, 80, 1), makeCloudSprite(23, 200, 100, 1),
      makeCloudSprite(37, 120, 64, 0), makeCloudSprite(53, 240, 124, 1),
      makeCloudSprite(71, 180, 90, 0), makeCloudSprite(97, 290, 140, 1),
      makeCloudSprite(131, 220, 110, 1), makeCloudSprite(167, 170, 76, 0),
    ];
    let W = 480, H = 270;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const portrait = r.height > r.width;
      W = portrait ? 270 : 480;
      H = portrait ? 480 : 270;
      canvas.width = W; canvas.height = H;
    };
    resize();
    // 5層: 遠景→前景雲海。初期配置は画面が埋まるよう決め打ち気味に。
    const layers = [
      { v: 1.6, s: 0.5, alpha: 0.5, shadow: 0 },
      { v: 3.0, s: 0.72, alpha: 0.72, shadow: 0 },
      { v: 5.2, s: 0.98, alpha: 0.92, shadow: 0.1 },
      { v: 8.5, s: 1.12, alpha: 0.96, shadow: 0.16 },
      { v: 13, s: 1.45, alpha: 0.97, shadow: 0 },
    ];
    const seedPos: { layer: number; x: number; y: number; spr: number }[] = [
      { layer: 0, x: -40, y: 0.05, spr: 2 }, { layer: 0, x: 150, y: 0.12, spr: 7 },
      { layer: 0, x: 330, y: 0.03, spr: 0 }, { layer: 0, x: 60, y: 0.3, spr: 4 },
      { layer: 0, x: 380, y: 0.34, spr: 2 },
      { layer: 1, x: -70, y: 0.16, spr: 1 }, { layer: 1, x: 210, y: 0.08, spr: 6 },
      { layer: 1, x: 400, y: 0.22, spr: 0 }, { layer: 1, x: 90, y: 0.44, spr: 7 },
      { layer: 2, x: -90, y: 0.26, spr: 3 }, { layer: 2, x: 260, y: 0.18, spr: 5 },
      { layer: 2, x: 430, y: 0.48, spr: 1 },
      { layer: 3, x: -160, y: 0.58, spr: 5 }, { layer: 3, x: 330, y: 0.66, spr: 3 },
      // 前景雲海: 下端を覆って横へ流れる
      { layer: 4, x: -220, y: 0.88, spr: 5 }, { layer: 4, x: 60, y: 0.93, spr: 3 },
      { layer: 4, x: 330, y: 0.87, spr: 6 },
    ];
    const clouds: Cloud[] = seedPos.map((p) => ({
      x: p.x, y: p.y * 480, s: layers[p.layer].s, v: layers[p.layer].v, spr: p.spr, layer: p.layer,
    }));
    const birds: Bird[] = Array.from({ length: 5 }, (_, i) => ({
      x: Math.random() * 520, y: 30 + i * 16 + Math.random() * 20,
      v: 14 + Math.random() * 10, ph: Math.random() * 6.28, s: i % 2 ? 1 : 1.4,
    }));
    const motes: Mote[] = Array.from({ length: 26 }, () => ({
      x: Math.random() * 480, y: Math.random() * 480, v: 4 + Math.random() * 7, ph: Math.random() * 6.28,
    }));
    let star = { x: -99, y: 0, t: 4 + Math.random() * 6 };
    let raf = 0, last = 0, acc = 0, t = 0, alive = true;
    const draw = (dt: number) => {
      t += dt;
      ctx.clearRect(0, 0, W, H);
      const sx = W / 480, sy = H / 480;
      const portrait = H > W;
      for (const c of clouds) {
        const spr = sprites[c.spr];
        const w = spr.width * c.s * (portrait ? 1 : sx), h = spr.height * c.s * (portrait ? 1 : sy);
        const dx = c.x * sx, dy = c.y * sy;
        // 連動する雲影(近景のみ・段階アルファの楕円)
        const sh = layers[c.layer].shadow;
        if (sh > 0) {
          ctx.globalAlpha = sh;
          ctx.fillStyle = "#5f83c4";
          const sw = w * 0.66, shh = Math.max(2, h * 0.07);
          for (let r = 0; r < 3; r++) {
            ctx.globalAlpha = sh * (1 - r * 0.3);
            const rw = sw * (1 - Math.abs(r - 1) * 0.22);
            ctx.fillRect(dx + w * 0.17 + (sw - rw) / 2, dy + h * 0.94 + r * shh, rw, shh);
          }
        }
        ctx.globalAlpha = layers[c.layer].alpha;
        ctx.drawImage(spr, dx, dy, w, h);
        c.x += c.v * dt;
        if (c.x * sx > W + 10) c.x = -spr.width * c.s / sx - 30;
      }
      ctx.globalAlpha = 1;
      // 鳥: 硬いドットの羽ばたき(2値の縁)
      ctx.fillStyle = "#22355e";
      for (const b of birds) {
        b.x += b.v * dt; b.ph += dt * 9;
        if (b.x > 540) { b.x = -30; b.y = 26 + Math.random() * 90; }
        const flap = Math.sin(b.ph) > 0 ? -2 : 2;
        const x = Math.round(b.x * sx), y = Math.round((b.y + Math.sin(t * 1.7 + b.ph) * 2) * sy * (portrait ? 1 : 0.56));
        const u = Math.max(1, Math.round(b.s * sx));
        ctx.fillRect(x, y, u * 2, u);
        ctx.fillRect(x - u * 3, y + flap * u, u * 3, u);
        ctx.fillRect(x + u * 2, y + flap * u, u * 3, u);
      }
      // 光の粒
      for (const m of motes) {
        m.y -= m.v * dt; m.ph += dt * 2.4;
        if (m.y < -4) { m.y = 484; m.x = Math.random() * 480; }
        const a = 0.35 + 0.35 * Math.sin(m.ph);
        ctx.globalAlpha = Math.max(0, a);
        ctx.fillStyle = "#fff3c4";
        ctx.fillRect(Math.round(m.x * sx), Math.round(m.y * sy), 2, 2);
      }
      ctx.globalAlpha = 1;
      // 流れ星(たまに)
      star.t -= dt;
      if (star.t <= 0 && star.x < -50) { star = { x: 120 + Math.random() * 300, y: 20 + Math.random() * 70, t: 7 + Math.random() * 8 }; }
      if (star.x > -50) {
        star.x -= 260 * dt; star.y += 110 * dt;
        for (let i = 0; i < 9; i++) {
          ctx.globalAlpha = 0.9 - i * 0.1;
          ctx.fillStyle = i < 2 ? "#ffffff" : "#ffe9a8";
          ctx.fillRect(Math.round((star.x + i * 7) * sx), Math.round((star.y - i * 3) * sy * (portrait ? 1 : 0.56)), 3, 2);
        }
        ctx.globalAlpha = 1;
        if (star.x < -60) star.x = -99;
      }
    };
    if (reduced) { draw(0); return; }
    const loop = (now: number) => {
      if (!alive) return;
      raf = requestAnimationFrame(loop);
      if (document.hidden) { last = now; return; }
      const dt = Math.min(0.1, (now - last) / 1000 || 0);
      last = now;
      acc += dt;
      if (acc < 1 / 15) return; // 参考と同じ15fpsの硬い動き
      draw(acc);
      acc = 0;
    };
    raf = requestAnimationFrame(loop);
    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    return () => { alive = false; cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);
  return <canvas ref={ref} className="nda-title-live" aria-hidden="true" />;
}
