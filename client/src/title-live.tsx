// nda-title-live-v1 (2027-01-02 未來指示「タイトル画面、工夫して
// これぐらいのクオリティに。静止画じゃないね」): 参考
// (黑箱之外 @BeyondTheBoxCN の5層ピクセル雲) の考え方を吸収し、
// 既存の生成ドット背景の上に「動く層」だけを低解像度Canvas
// (480x270相当・15fps・ニアレスト拡大) で重ねる。遠景雲/中景雲/
// 前景雲の3層パララックス、雲は事前に焼いたスプライト(段階
// シェーディング+金色の縁+Bayer風ディザ縁)を使い回すので
// スマホでも再描画は drawImage 数枚だけ。鳥の羽ばたき、光の粒、
// たまに流れる星。タブ非表示で停止、reduced-motionでは静止1枚。
import { useEffect, useRef } from "react";

type Cloud = { x: number; y: number; s: number; v: number; spr: number; layer: number };
type Bird = { x: number; y: number; v: number; ph: number; s: number };
type Mote = { x: number; y: number; v: number; ph: number };

function makeCloudSprite(seed: number, w: number, h: number, warm: boolean): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d")!;
  let s = seed * 2654435761 % 4294967296;
  const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  // 塊の集合で雲の輪郭を作る
  const puffs: { x: number; y: number; rx: number; ry: number }[] = [];
  const n = 11 + Math.floor(rnd() * 5);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const bulge = Math.sin(t * Math.PI);
    puffs.push({
      x: w * (0.1 + t * 0.8) + (rnd() - 0.5) * w * 0.06,
      y: h * (0.66 - bulge * 0.3) + (rnd() - 0.5) * h * 0.22,
      rx: w * (0.07 + bulge * 0.09) * (0.75 + rnd() * 0.6),
      ry: h * (0.16 + bulge * 0.2) * (0.75 + rnd() * 0.55),
    });
  }
  const cell = 3;
  const inside = (x: number, y: number) => puffs.some((p) => ((x - p.x) / p.rx) ** 2 + ((y - p.y) / p.ry) ** 2 < 1);
  for (let y = 0; y < h; y += cell) {
    for (let x = 0; x < w; x += cell) {
      if (!inside(x + cell / 2, y + cell / 2)) continue;
      const top = !inside(x + cell / 2, y - cell * 1.5);
      const bottom = !inside(x + cell / 2, y + cell * 2.5);
      const depth = y / h;
      let col: string;
      if (top) col = warm ? "#ffe9b8" : "#fff6df";
      else if (bottom || depth > 0.82) col = "#b3c4ea";
      else if (depth > 0.64) col = "#dbe7fc";
      else if (depth > 0.45) col = "#f0f5ff";
      else col = "#ffffff";
      if (!top && ((x / cell + y / cell) % 2 === 0) && depth > 0.58 && depth < 0.86) col = "#c9d8f6";
      g.fillStyle = col;
      g.fillRect(x, y, cell, cell);
    }
  }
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
      makeCloudSprite(11, 150, 54, true), makeCloudSprite(23, 190, 64, true),
      makeCloudSprite(37, 120, 44, false), makeCloudSprite(53, 230, 76, true),
      makeCloudSprite(71, 170, 58, false), makeCloudSprite(97, 260, 84, true),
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
    const clouds: Cloud[] = [];
    const layers = [
      { count: 4, v: 2.2, s: 0.55, y: [0.04, 0.3], alpha: 0.55 },
      { count: 3, v: 4.5, s: 0.85, y: [0.1, 0.42], alpha: 0.8 },
      { count: 2, v: 9, s: 1.25, y: [0.78, 0.94], alpha: 0.75 },
    ];
    layers.forEach((L, li) => {
      for (let i = 0; i < L.count; i++) {
        clouds.push({
          x: Math.random() * 560 - 80,
          y: (L.y[0] + Math.random() * (L.y[1] - L.y[0])) * 480,
          s: L.s * (0.85 + Math.random() * 0.4), v: L.v, spr: (i + li * 2) % sprites.length, layer: li,
        });
      }
    });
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
      for (const c of clouds) {
        const spr = sprites[c.spr];
        const w = spr.width * c.s * (H > W ? 1 : sx), h = spr.height * c.s * (H > W ? 1 : sy);
        ctx.globalAlpha = layers[c.layer].alpha;
        ctx.drawImage(spr, c.x * sx, c.y * sy, w, h);
        c.x += c.v * dt;
        if (c.x * sx > W + 10) { c.x = -spr.width * c.s - 20; c.y = (layers[c.layer].y[0] + Math.random() * (layers[c.layer].y[1] - layers[c.layer].y[0])) * 480; }
      }
      ctx.globalAlpha = 1;
      // 鳥: 硬いドットの羽ばたき(2値の縁)
      ctx.fillStyle = "#22355e";
      for (const b of birds) {
        b.x += b.v * dt; b.ph += dt * 9;
        if (b.x > 540) { b.x = -30; b.y = 26 + Math.random() * 90; }
        const flap = Math.sin(b.ph) > 0 ? -2 : 2;
        const x = Math.round(b.x * sx), y = Math.round((b.y + Math.sin(t * 1.7 + b.ph) * 2) * sy * (H > W ? 1 : 0.56));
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
          ctx.fillRect(Math.round((star.x + i * 7) * sx), Math.round((star.y - i * 3) * sy * (H > W ? 1 : 0.56)), 3, 2);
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
