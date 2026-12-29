// ペイント (nda-paint-v1, 2026-12-27 / nda-paint-mobile-v1 2026-12-29 スマホ一画面整理 /
// nda-paint-finger-v1 2026-12-29 「指」ツール: ドラッグで表示位置の移動、
// 2本指ピンチ／ホイールで拡大縮小のみ。絵には一切描かれない。
// nda-paint-zoom500-v1 2026-12-29 拡大上限を3倍→5倍 (500%) に上げた。
// 縮小下限0.5倍は維持。ピンチ／ホイール／＋ボタン共通。
// nda-paint-zoom500fix-v1 2026-12-29 「400%以上拡大しても何も
// 変わらない」対策: スマホ表示幅をCSS変数(--pz)×calc(min(100%,…))
// の計算式に任せず、枠の実測幅から基準幅をJSで出し、表示幅を
// 基準幅×倍率のpxで直接指定する。400%→500%でも必ず1.25倍に
// 伸びる。＋−ボタンも枠中心を基準点に拡大縮小する)
// マイコレの横に置く入口から開く、所持カードのイラストを
// 自分で描いて適用する画面。
// - ドットペイント: 100×140 のドット格子。ドット単位のペン、
//   塗りつぶし、スポイト、消しゴム、色パレット、グリッド
//   表示切替、表示倍率。描いたドットがにじまずそのまま絵になる。
// - ノーマルペイント: 500×700 の自由描画。ブラシ太さ、色、
//   消しゴム、塗りつぶし、スポイト。
// どちらもカード枠と同じ 5:7。既存イラストを下地に読み込んで
// 上から描け、白紙からも描ける。適用した絵は paint-store.ts
// 経由でコレクション／デッキ／詳細／バトル共通に反映され、
// 端末内 (IndexedDB) に残る。「元の絵に戻す」で適用を外せる。
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { CardTile } from "./card";
import type { Card } from "./game";
import {
  applyPaint,
  clearPaint,
  getPaintEntry,
  loadPaintCache,
  originalArtOf,
  usePaintTick,
  type PaintMode,
} from "./paint-store";

const DOT_W = 100;
const DOT_H = 140;
const NORMAL_W = 500;
const NORMAL_H = 700;
// 表示倍率の範囲 (nda-paint-zoom500-v1)。ピンチ／ホイール／
// ＋−ボタン全部この上限・下限で止まる。描画座標は表示サイズ
// からの比率で出すので、倍率が変わってもずれしない。
const PAINT_ZOOM_MIN = 0.5;
const PAINT_ZOOM_MAX = 5;

type Tool = "finger" | "pen" | "fill" | "picker" | "eraser";

const PALETTE = [
  "#000000", "#3a3a3a", "#7a7a7a", "#c8c8c8", "#ffffff", "#f7e8c8",
  "#8a5a2b", "#c98a4b", "#f2c894", "#ffd9b0", "#ffe9d6", "#fff6e8",
  "#e60033", "#ff5c5c", "#ff9a3d", "#ffd21f", "#fff36b", "#b8e62e",
  "#3ecf5a", "#1d9e5f", "#2ec4b6", "#38bdf8", "#2a7ab0", "#2743c7",
  "#5b21b6", "#9a5cf0", "#e879f9", "#ff6bb5", "#ffb3d9", "#7c2d12",
];

const panelStyle = {
  background:
    "radial-gradient(rgba(56,189,248,0.14) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(180deg,#ffffff,#eef7ff 58%,#d9ecff)",
  border: "2.5px solid #a87b14",
  boxShadow: "0 4px 0 #6e4f08, 0 16px 30px rgba(74,48,8,0.35), inset 0 2px 0 #fff",
} as const;

function chipStyle(on: boolean) {
  return {
    background: on
      ? "linear-gradient(180deg,#ffe27a,#e8b81e)"
      : "linear-gradient(180deg,#ffffff,#e3f1ff)",
    color: on ? "#2a1c00" : "#5a3d05",
    border: `1.5px solid ${on ? "#a87b14" : "#b98d2f"}`,
    boxShadow: on
      ? "0 2px 0 rgba(110,79,8,0.8), inset 0 1px 0 #fff"
      : "0 1.5px 0 rgba(110,79,8,0.55), inset 0 1px 0 #fff",
    fontWeight: on ? 800 : 700,
  } as const;
}

function hexToRgba(hex: string): [number, number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 255];
}

function rgbaToHex(r: number, g: number, b: number): string {
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

// 画像をカード枠 (5:7) に object-cover と同じ切り取りで描く。
// objectPosition の % を尊重する。
function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  objectPosition: string,
) {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  const m = objectPosition.match(/([\d.]+)%\s+([\d.]+)%/);
  const px = m ? parseFloat(m[1]) / 100 : 0.5;
  const py = m ? parseFloat(m[2]) / 100 : 0.5;
  ctx.drawImage(img, (w - dw) * px, (h - dh) * py, dw, dh);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    // 下地を描いた後も書き出せるよう CORS で読む (jsDelivr /
    // 同一オリジン / data URL は通る)。通らない絵は下地なしで
    // 白紙から描く形に落とす。
    if (!src.startsWith("data:") && !src.startsWith("blob:")) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("load failed"));
    img.src = src;
  });
}

export function PaintView({ cards }: { cards: Card[] }) {
  usePaintTick();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [mode, setMode] = useState<PaintMode>("dot");
  const [tool, setTool] = useState<Tool>("pen");
  const [color, setColor] = useState("#e60033");
  const [dotSize, setDotSize] = useState(1);
  const [brushSize, setBrushSize] = useState(14);
  const [grid, setGrid] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const [fingerDown, setFingerDown] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const zoomRef = useRef(1);
  // 「指」ツールのポインタ追跡。1本で移動 (枠内スクロール)、
  // 2本でピンチ拡大縮小。描画・undo・dirty には触れない。
  const fingerPointersRef = useRef(new Map<number, { x: number; y: number }>());
  const pinchRef = useRef<{ dist: number; zoom: number } | null>(null);
  const drawingRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number } | null>(null);
  const undoRef = useRef<string[]>([]);
  const redoRef = useRef<string[]>([]);
  const loadSeqRef = useRef(0);

  const selected = useMemo(
    () => cards.find((c) => c.id === selectedId) ?? cards[0] ?? null,
    [cards, selectedId],
  );
  const painted = selected ? getPaintEntry(selected) : null;

  const filtered = useMemo(() => {
    const q = query.trim();
    const list = q ? cards.filter((c) => c.name.includes(q)) : cards;
    return list.slice(0, 90);
  }, [cards, query]);

  const size = mode === "dot" ? { w: DOT_W, h: DOT_H } : { w: NORMAL_W, h: NORMAL_H };

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  // 100%時の基準幅 (nda-paint-zoom500fix-v1)。表示幅はこの基準幅×
  // 倍率をpxで直接指定するので、CSS計算式の解釈差で400%超が
  // 頭打ちにならない。スマホは従来どおり枠幅と画面高さ連動
  // ((--app-h - 500px) × 5/7) の小さい方、PCは400pxと枠幅の
  // 小さい方を基準にする。
  const [baseW, setBaseW] = useState(400);
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const measure = () => {
      const cs = getComputedStyle(wrap);
      const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      const border =
        (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.borderRightWidth) || 0);
      // clientWidthだとスクロールバー出現で基準幅が揺れるので
      // offsetWidth (バー込み) から出す。
      const contentW = Math.max(80, wrap.offsetWidth - pad - border);
      let next: number;
      if (window.innerWidth <= 767) {
        const appH =
          parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--app-h")) ||
          window.innerHeight;
        next = Math.min(contentW, Math.max(120, (appH - 500) * 0.7143));
      } else {
        next = Math.min(400, contentW);
      }
      setBaseW((prev) => (Math.abs(prev - next) > 1 ? Math.round(next) : prev));
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(wrap);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [cards.length]);

  // 指定した画面位置の絵がその場に残るよう、倍率変更後に
  // 枠内スクロールを合わせ直す (ピンチ／ホイールの基準点保持)。
  const zoomAt = useCallback((clientX: number, clientY: number, nextRaw: number) => {
    const wrap = wrapRef.current;
    const old = zoomRef.current;
    const next = Math.min(PAINT_ZOOM_MAX, Math.max(PAINT_ZOOM_MIN, Math.round(nextRaw * 1000) / 1000));
    if (next === old) return;
    const inner = wrap?.firstElementChild as HTMLElement | null;
    const before = inner?.getBoundingClientRect();
    const ratio = next / old;
    zoomRef.current = next;
    setZoom(next);
    if (!wrap || !inner || !before) return;
    const ix = clientX - before.left;
    const iy = clientY - before.top;
    requestAnimationFrame(() => {
      const after = inner.getBoundingClientRect();
      wrap.scrollLeft += after.left - (clientX - ix * ratio);
      wrap.scrollTop += after.top - (clientY - iy * ratio);
    });
  }, []);

  // 「指」ツール中だけホイールで拡大縮小 (ページスクロールに流さない)。
  useEffect(() => {
    const wrap = wrapRef.current;
    if (tool !== "finger" || !wrap) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, zoomRef.current * Math.exp(-e.deltaY * 0.0015));
    };
    wrap.addEventListener("wheel", onWheel, { passive: false });
    return () => wrap.removeEventListener("wheel", onWheel);
  }, [tool, zoomAt, cards.length]);

  const snapshot = useCallback((): string | null => {
    try {
      return canvasRef.current?.toDataURL("image/png") ?? null;
    } catch {
      return null;
    }
  }, []);

  const pushUndo = useCallback(() => {
    const snap = snapshot();
    if (!snap) return;
    undoRef.current = [...undoRef.current.slice(-29), snap];
    redoRef.current = [];
    setCanUndo(true);
    setCanRedo(false);
  }, [snapshot]);

  const restore = useCallback(
    async (src: string) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const img = await loadImage(src).catch(() => null);
      if (!img) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = mode === "normal";
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    },
    [mode],
  );

  // カードを選んだら、適用済みペイントがあればそれを、なければ
  // 元の絵を下地に読み込む。元の絵もなければ白紙。
  const loadCard = useCallback(
    async (card: Card, nextMode?: PaintMode) => {
      const seq = ++loadSeqRef.current;
      await loadPaintCache();
      if (seq !== loadSeqRef.current) return;
      const entry = getPaintEntry(card);
      const useMode = nextMode ?? entry?.mode ?? "dot";
      setMode(useMode);
      const w = useMode === "dot" ? DOT_W : NORMAL_W;
      const h = useMode === "dot" ? DOT_H : NORMAL_H;
      // canvas の内部解像度が切り替わるのを待ってから描く。
      await new Promise((r) => requestAnimationFrame(() => r(null)));
      if (seq !== loadSeqRef.current) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      undoRef.current = [];
      redoRef.current = [];
      setCanUndo(false);
      setCanRedo(false);
      setDirty(false);
      const src = entry?.src ?? originalArtOf(card)?.src;
      if (!src) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        setNotice("元の絵がないので白紙から描ける");
        return;
      }
      const img = await loadImage(src).catch(() => null);
      if (seq !== loadSeqRef.current) return;
      if (!img) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        setNotice("元の絵を下地に読めなかったので白紙から描ける");
        return;
      }
      ctx.imageSmoothingEnabled = useMode === "normal";
      if (entry) {
        ctx.drawImage(img, 0, 0, w, h);
        setNotice("適用済みのペイントを読み込んだ");
      } else {
        drawCover(ctx, img, w, h, originalArtOf(card)?.objectPosition ?? "50% 50%");
        setNotice("元の絵を下地に読み込んだ");
      }
    },
    [],
  );

  useEffect(() => {
    if (selected) void loadCard(selected);
    // カード切り替え時だけ読み直す (適用後の再読み込みで
    // 描きかけを消さない)。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected?.id]);

  const switchMode = async (next: PaintMode) => {
    if (next === mode || !selected) return;
    const current = snapshot();
    setMode(next);
    await new Promise((r) => requestAnimationFrame(() => r(null)));
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = next === "dot" ? DOT_W : NORMAL_W;
    canvas.height = next === "dot" ? DOT_H : NORMAL_H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (current) {
      const img = await loadImage(current).catch(() => null);
      if (img) {
        ctx.imageSmoothingEnabled = next === "normal";
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
    }
    undoRef.current = [];
    redoRef.current = [];
    setCanUndo(false);
    setCanRedo(false);
    setNotice(next === "dot" ? "ドットペイントに切り替えた" : "ノーマルペイントに切り替えた");
  };

  const canvasPoint = (e: ReactPointerEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const paintDotAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const cx = Math.floor(x);
    const cy = Math.floor(y);
    const half = Math.floor(dotSize / 2);
    if (tool === "eraser") {
      ctx.clearRect(cx - half, cy - half, dotSize, dotSize);
    } else {
      ctx.fillStyle = color;
      ctx.fillRect(cx - half, cy - half, dotSize, dotSize);
    }
  };

  const strokeTo = (x: number, y: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const last = lastRef.current ?? { x, y };
    if (mode === "dot") {
      const steps = Math.max(1, Math.ceil(Math.hypot(x - last.x, y - last.y)));
      for (let i = 0; i <= steps; i++) {
        paintDotAt(last.x + ((x - last.x) * i) / steps, last.y + ((y - last.y) * i) / steps);
      }
    } else {
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = brushSize;
      if (tool === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
        ctx.strokeStyle = "rgba(0,0,0,1)";
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = color;
      }
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.globalCompositeOperation = "source-over";
    }
    lastRef.current = { x, y };
  };

  const floodFill = (startX: number, startY: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const sx = Math.floor(startX);
    const sy = Math.floor(startY);
    if (sx < 0 || sy < 0 || sx >= w || sy >= h) return;
    const image = ctx.getImageData(0, 0, w, h);
    const data = image.data;
    const at = (x: number, y: number) => (y * w + x) * 4;
    const target = [
      data[at(sx, sy)], data[at(sx, sy) + 1], data[at(sx, sy) + 2], data[at(sx, sy) + 3],
    ];
    const fill: [number, number, number, number] =
      tool === "eraser" ? [0, 0, 0, 0] : hexToRgba(color);
    if (target.every((v, i) => v === fill[i])) return;
    const tol = mode === "dot" ? 24 : 40;
    const match = (x: number, y: number) => {
      const i = at(x, y);
      return (
        Math.abs(data[i] - target[0]) <= tol &&
        Math.abs(data[i + 1] - target[1]) <= tol &&
        Math.abs(data[i + 2] - target[2]) <= tol &&
        Math.abs(data[i + 3] - target[3]) <= tol
      );
    };
    const seen = new Uint8Array(w * h);
    const stack: [number, number][] = [[sx, sy]];
    while (stack.length) {
      const [x, y] = stack.pop()!;
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      const idx = y * w + x;
      if (seen[idx]) continue;
      seen[idx] = 1;
      if (!match(x, y)) continue;
      const i = at(x, y);
      data[i] = fill[0];
      data[i + 1] = fill[1];
      data[i + 2] = fill[2];
      data[i + 3] = fill[3];
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
    ctx.putImageData(image, 0, 0);
  };

  const pickColor = (x: number, y: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const px = Math.min(canvas.width - 1, Math.max(0, Math.floor(x)));
    const py = Math.min(canvas.height - 1, Math.max(0, Math.floor(y)));
    const [r, g, b, a] = ctx.getImageData(px, py, 1, 1).data;
    if (a === 0) {
      setNotice("透明な場所からは色を取れない");
      return;
    }
    setColor(rgbaToHex(r, g, b));
    setTool("pen");
    setNotice("色を取った");
  };

  const onPointerDown = (e: ReactPointerEvent) => {
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    if (tool === "finger") {
      // 移動・拡大のみ。絵・undo・未適用フラグには触れない。
      fingerPointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      setFingerDown(true);
      const pts = [...fingerPointersRef.current.values()];
      if (pts.length === 2) {
        pinchRef.current = {
          dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y),
          zoom: zoomRef.current,
        };
      }
      return;
    }
    const p = canvasPoint(e);
    if (!p) return;
    if (tool === "picker") {
      pickColor(p.x, p.y);
      return;
    }
    pushUndo();
    setDirty(true);
    if (tool === "fill") {
      floodFill(p.x, p.y);
      return;
    }
    drawingRef.current = true;
    lastRef.current = p;
    strokeTo(p.x, p.y);
  };

  const onPointerMove = (e: ReactPointerEvent) => {
    if (tool === "finger") {
      const prev = fingerPointersRef.current.get(e.pointerId);
      if (!prev) return;
      e.preventDefault();
      const wrap = wrapRef.current;
      const before = [...fingerPointersRef.current.values()];
      fingerPointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const pts = [...fingerPointersRef.current.values()];
      if (pts.length === 1) {
        // 1本ドラッグ: 絵をつかんで表示位置を移動する。
        if (wrap) {
          wrap.scrollLeft -= e.clientX - prev.x;
          wrap.scrollTop -= e.clientY - prev.y;
        }
      } else if (pts.length >= 2 && pinchRef.current) {
        // 2本指: 中点の移動でパンし、間隔の比で拡大縮小する。
        const midBefore = {
          x: (before[0].x + before[1].x) / 2,
          y: (before[0].y + before[1].y) / 2,
        };
        const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
        if (wrap) {
          wrap.scrollLeft -= mid.x - midBefore.x;
          wrap.scrollTop -= mid.y - midBefore.y;
        }
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (pinchRef.current.dist > 0) {
          zoomAt(mid.x, mid.y, pinchRef.current.zoom * (dist / pinchRef.current.dist));
        }
      }
      return;
    }
    if (!drawingRef.current) return;
    e.preventDefault();
    const p = canvasPoint(e);
    if (p) strokeTo(p.x, p.y);
  };

  const endStroke = (e?: ReactPointerEvent) => {
    if (e) fingerPointersRef.current.delete(e.pointerId);
    if (fingerPointersRef.current.size < 2) pinchRef.current = null;
    if (fingerPointersRef.current.size === 0) setFingerDown(false);
    drawingRef.current = false;
    lastRef.current = null;
  };

  const undo = async () => {
    const prev = undoRef.current.pop();
    if (!prev) return;
    const current = snapshot();
    if (current) redoRef.current.push(current);
    setCanUndo(undoRef.current.length > 0);
    setCanRedo(true);
    await restore(prev);
    setDirty(true);
  };

  const redo = async () => {
    const next = redoRef.current.pop();
    if (!next) return;
    const current = snapshot();
    if (current) undoRef.current.push(current);
    setCanRedo(redoRef.current.length > 0);
    setCanUndo(true);
    await restore(next);
    setDirty(true);
  };

  const blank = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    pushUndo();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setDirty(true);
    setNotice("白紙にした");
  };

  const reloadUnderlay = async () => {
    if (!selected) return;
    pushUndo();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const art = originalArtOf(selected);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!art) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      setNotice("元の絵がないので白紙にした");
      return;
    }
    const img = await loadImage(art.src).catch(() => null);
    if (!img) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      setNotice("元の絵を下地に読めなかったので白紙にした");
      return;
    }
    ctx.imageSmoothingEnabled = mode === "normal";
    drawCover(ctx, img, canvas.width, canvas.height, art.objectPosition);
    setDirty(true);
    setNotice("元の絵を下地に読み直した");
  };

  const apply = async () => {
    if (!selected || busy) return;
    const src = snapshot();
    if (!src) {
      setNotice("この絵は保存できなかった。白紙から描き直してね");
      return;
    }
    setBusy(true);
    try {
      await applyPaint(selected, src, mode);
      setDirty(false);
      setNotice(`「${selected.name}」にペイントを適用した`);
    } catch {
      setNotice("保存できなかった。端末の空き容量を確認してね");
    } finally {
      setBusy(false);
    }
  };

  const revert = async () => {
    if (!selected || busy) return;
    setBusy(true);
    try {
      await clearPaint(selected);
      setNotice(`「${selected.name}」を元の絵に戻した`);
      await loadCard(selected, mode);
    } catch {
      setNotice("戻せなかった。もう一度試してね");
    } finally {
      setBusy(false);
    }
  };

  if (cards.length === 0) {
    return (
      <section aria-label="ペイント" className="nda-paint mx-auto w-full max-w-4xl px-4 pb-8 pt-2">
        <div className="rounded-2xl px-4 py-6 text-center" style={panelStyle}>
          <p className="font-dot text-[18px] font-black text-[#5a3d05]">ペイント</p>
          <p className="mt-2 text-[13.5px] font-bold text-[#6b4d12]">
            カードを手に入れると、その絵を自分で描いて変えられる
          </p>
        </div>
      </section>
    );
  }

  const toolBtn = (id: Tool, label: string, ariaLabel = label) => (
    <button
      key={id}
      type="button"
      aria-pressed={tool === id}
      aria-label={`${ariaLabel}を使う`}
      onClick={() => {
        fingerPointersRef.current.clear();
        pinchRef.current = null;
        setFingerDown(false);
        setTool(id);
        if (id === "finger") {
          setNotice("指：ドラッグで移動、2本指で拡大縮小。絵には描かれない");
        }
      }}
      className="nda-paint-tool-btn font-dot min-h-[40px] flex-[1_1_28%] rounded-xl px-1 text-[13px]"
      style={chipStyle(tool === id)}
    >
      {label}
    </button>
  );

  return (
    <section aria-label="ペイント" className="nda-paint mx-auto w-full max-w-4xl px-3 pb-8 pt-1 sm:px-4">
      <div className="nda-paint-panel rounded-2xl p-3" style={panelStyle}>
        <div className="nda-paint-head flex flex-wrap items-center gap-2">
          <h2 className="nda-paint-title font-dot text-[18px] font-black text-[#4a3200]">ペイント</h2>
          <span className="nda-paint-desc font-dot text-[12px] font-bold text-[#7a5a1e]">
            描いた絵がカードのイラストになる
          </span>
          <span className="nda-paint-modes ml-auto flex gap-1.5" role="group" aria-label="ペイントの種類">
            <button
              type="button"
              aria-pressed={mode === "dot"}
              onClick={() => void switchMode("dot")}
              className="nda-paint-mode-btn font-dot min-h-[40px] rounded-xl px-3 text-[13px]"
              style={chipStyle(mode === "dot")}
            >
              ドットペイント
            </button>
            <button
              type="button"
              aria-pressed={mode === "normal"}
              onClick={() => void switchMode("normal")}
              className="nda-paint-mode-btn font-dot min-h-[40px] rounded-xl px-3 text-[13px]"
              style={chipStyle(mode === "normal")}
            >
              ノーマルペイント
            </button>
          </span>
        </div>

        <label className="nda-paint-search mt-3 block">
          <span className="nda-paint-search-label font-dot text-[12px] font-black text-[#7a5a1e]">カードを選ぶ</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="名前で探す"
            aria-label="ペイントするカードを名前で探す"
            className="nda-paint-search-input font-dot mt-1 min-h-[42px] w-full rounded-xl px-3 text-[14px] text-[#4a3200] outline-none"
            style={{ background: "#fffdf4", border: "1.5px solid #b98d2f" }}
          />
        </label>
        <div
          className="nda-paint-strip mt-2 flex gap-2 overflow-x-auto pb-1 pt-1"
          style={{ scrollbarWidth: "none" }}
          aria-label="所持カード一覧"
        >
          {filtered.map((c) => {
            const on = selected?.id === c.id;
            const has = !!getPaintEntry(c);
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                aria-label={`${c.name}をペイントする${has ? "（ペイント済み）" : ""}`}
                onClick={() => setSelectedId(c.id)}
                className="nda-paint-card relative block shrink-0"
                style={{
                  width: 72,
                  outline: on ? "3px solid #e8b81e" : "none",
                  outlineOffset: 2,
                  borderRadius: 10,
                }}
              >
                <CardTile fighter={c} selected={on} />
                {has && (
                  <span
                    className="font-dot absolute left-0.5 top-0.5 z-20 rounded-md px-1 py-px text-[9px] font-black"
                    style={{ background: "#e8b81e", color: "#2a1c00", border: "1px solid #8a5a00" }}
                  >
                    ペイント済
                  </span>
                )}
              </button>
            );
          })}
          {!query.trim() && cards.length > filtered.length && (
            <p className="font-dot shrink-0 self-center text-[12px] font-bold text-[#7a5a1e]">
              名前で探すと全部出る（全{cards.length}枚）
            </p>
          )}
          {filtered.length === 0 && (
            <p className="font-dot py-4 text-[13px] font-bold text-[#7a5a1e]">
              その名前のカードがない
            </p>
          )}
        </div>

        {selected && (
          <p className="nda-paint-selname font-dot mt-1 text-[14px] font-black text-[#4a3200]" aria-live="polite">
            {selected.name}
            <span className="ml-2 text-[12px] font-bold text-[#7a5a1e]">
              {painted ? "ペイント適用中" : "元の絵"}
              {dirty ? " ・ 未適用の変更あり" : ""}
            </span>
          </p>
        )}

        <div className="nda-paint-main mt-2 grid gap-3 md:grid-cols-[minmax(0,1fr)_240px]">
          <div className="nda-paint-stage">
            <div
              ref={wrapRef}
              className="nda-paint-canvaswrap overflow-auto rounded-2xl p-2"
              style={{
                background:
                  "repeating-conic-gradient(#d7e9f7 0% 25%, #f2f9ff 0% 50%) 0 0 / 18px 18px",
                border: "2px solid #a87b14",
                maxHeight: "72dvh",
              }}
            >
              <div
                className="nda-paint-canvas-inner relative mx-auto"
                data-paint-zoom={`${Math.round(zoom * 100)}%`}
                data-paint-canvas-w={Math.round(baseW * zoom)}
                style={{ width: `${Math.round(baseW * zoom)}px`, maxWidth: "none", ["--pz" as string]: String(zoom) }}
              >
                <canvas
                  ref={canvasRef}
                  width={size.w}
                  height={size.h}
                  aria-label={`${selected?.name ?? "カード"}のペイントキャンバス`}
                  className="block h-auto w-full rounded-lg"
                  style={{
                    maxWidth: "none",
                    aspectRatio: "5 / 7",
                    touchAction: "none",
                    imageRendering: mode === "dot" ? "pixelated" : "auto",
                    background: "#ffffff",
                    boxShadow: "0 6px 18px rgba(74,48,8,0.35)",
                    cursor:
                      tool === "finger"
                        ? fingerDown
                          ? "grabbing"
                          : "grab"
                        : tool === "picker"
                          ? "copy"
                          : "crosshair",
                  }}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={endStroke}
                  onPointerCancel={endStroke}
                  onPointerLeave={endStroke}
                />
                {mode === "dot" && grid && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-lg"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(60,40,0,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(60,40,0,0.28) 1px, transparent 1px)",
                      backgroundSize: `calc(100% / ${DOT_W}) calc(100% / ${DOT_H})`,
                    }}
                  />
                )}
              </div>
            </div>
            <div
              className="nda-paint-zoomrow mt-2 flex flex-wrap items-center gap-1.5"
              data-paint-zoom-max="500%"
              data-paint-zoom-min="50%"
            >
              <span className="nda-paint-zoom-label font-dot text-[12px] font-black text-[#7a5a1e]">表示倍率</span>
              <button
                type="button"
                aria-label="表示を小さくする"
                onClick={() => {
                  const r = wrapRef.current?.getBoundingClientRect();
                  zoomAt(r ? r.left + r.width / 2 : 0, r ? r.top + r.height / 2 : 0, zoomRef.current - 0.25);
                }}
                className="font-dot min-h-[38px] rounded-xl px-3 text-[14px]"
                style={chipStyle(false)}
              >
                −
              </button>
              <span className="font-dot min-w-[52px] text-center text-[13px] font-black text-[#4a3200]">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="表示を大きくする"
                onClick={() => {
                  const r = wrapRef.current?.getBoundingClientRect();
                  zoomAt(r ? r.left + r.width / 2 : 0, r ? r.top + r.height / 2 : 0, zoomRef.current + 0.25);
                }}
                className="font-dot min-h-[38px] rounded-xl px-3 text-[14px]"
                style={chipStyle(false)}
              >
                ＋
              </button>
              {mode === "dot" && (
                <button
                  type="button"
                  aria-pressed={grid}
                  aria-label="ドットのグリッド表示を切り替える"
                  onClick={() => setGrid((g) => !g)}
                  className="font-dot min-h-[38px] rounded-xl px-3 text-[12.5px]"
                  style={chipStyle(grid)}
                >
                  グリッド {grid ? "あり" : "なし"}
                </button>
              )}
              <span className="nda-paint-undorow ml-auto flex gap-1.5">
                <button
                  type="button"
                  disabled={!canUndo}
                  onClick={() => void undo()}
                  className="font-dot min-h-[38px] rounded-xl px-3 text-[12.5px] disabled:opacity-40"
                  style={chipStyle(false)}
                >
                  ひとつ戻す
                </button>
                <button
                  type="button"
                  disabled={!canRedo}
                  onClick={() => void redo()}
                  className="font-dot min-h-[38px] rounded-xl px-3 text-[12.5px] disabled:opacity-40"
                  style={chipStyle(false)}
                >
                  やり直す
                </button>
              </span>
            </div>
          </div>

          <div className="nda-paint-tools flex flex-col gap-2.5">
            <div className="nda-paint-toolrow flex flex-wrap gap-1.5" role="group" aria-label="道具">
              {toolBtn("finger", "指", "指（移動・拡大のみ、描かれない）")}
              {toolBtn("pen", mode === "dot" ? "ペン" : "ブラシ", mode === "dot" ? "ドットペン" : "ブラシ")}
              {toolBtn("fill", "塗る", "塗りつぶし")}
              {toolBtn("picker", "スポイト")}
              {toolBtn("eraser", "消す", "消しゴム")}
            </div>

            {mode === "dot" ? (
              <div className="nda-paint-size">
                <p className="nda-paint-size-label font-dot text-[12px] font-black text-[#7a5a1e]">ペンの太さ（ドット）</p>
                <div className="mt-1 flex gap-1.5" role="group" aria-label="ドットペンの太さ">
                  {[1, 2, 3, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={dotSize === n}
                      aria-label={`${n}ドットの太さ`}
                      onClick={() => setDotSize(n)}
                      className="font-dot min-h-[38px] flex-1 rounded-xl text-[13px]"
                      style={chipStyle(dotSize === n)}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <label className="nda-paint-size block">
                <span className="nda-paint-size-label font-dot text-[12px] font-black text-[#7a5a1e]">
                  ブラシの太さ {brushSize}
                </span>
                <input
                  type="range"
                  min={2}
                  max={80}
                  step={1}
                  value={brushSize}
                  aria-label="ブラシの太さ"
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className="mt-1 w-full"
                />
              </label>
            )}

            <div className="nda-paint-palette">
              <p className="nda-paint-palette-label font-dot text-[12px] font-black text-[#7a5a1e]">色</p>
              <div className="nda-paint-palette-grid mt-1 grid grid-cols-6 gap-1.5" role="group" aria-label="色パレット">
                {PALETTE.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={color === c}
                    aria-label={`色 ${c}`}
                    onClick={() => {
                      setColor(c);
                      if (tool === "eraser" || tool === "picker" || tool === "finger") setTool("pen");
                    }}
                    className="nda-paint-swatch h-[34px] rounded-lg"
                    style={{
                      background: c,
                      border: color === c ? "3px solid #2a1c00" : "1.5px solid rgba(90,58,0,0.45)",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5)",
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="nda-paint-colorrow">
              <label className="flex items-center gap-2">
                <span className="nda-paint-color-label font-dot text-[12px] font-black text-[#7a5a1e]">好きな色</span>
                <input
                  type="color"
                  value={color}
                  aria-label="好きな色を選ぶ"
                  onChange={(e) => {
                    setColor(e.target.value);
                    if (tool === "eraser" || tool === "picker" || tool === "finger") setTool("pen");
                  }}
                  className="h-[38px] w-[64px] cursor-pointer rounded-lg"
                  style={{ border: "1.5px solid #b98d2f", background: "#fffdf4" }}
                />
                <span
                  aria-hidden="true"
                  className="h-[26px] w-[26px] rounded-full"
                  style={{ background: color, border: "2px solid #8a5a00" }}
                />
              </label>
            </div>

            <div className="nda-paint-underlayrow flex gap-1.5">
              <button
                type="button"
                onClick={() => void reloadUnderlay()}
                className="nda-paint-underlay-btn font-dot min-h-[40px] flex-1 rounded-xl px-2 text-[12.5px]"
                style={chipStyle(false)}
              >
                元の絵を下地に
              </button>
              <button
                type="button"
                onClick={blank}
                className="nda-paint-underlay-btn font-dot min-h-[40px] flex-1 rounded-xl px-2 text-[12.5px]"
                style={chipStyle(false)}
              >
                白紙にする
              </button>
            </div>

            <button
              type="button"
              disabled={busy || !selected}
              onClick={() => void apply()}
              className="nda-paint-apply font-dot min-h-[52px] rounded-2xl text-[16px] font-black disabled:opacity-50"
              style={{
                background: "linear-gradient(180deg,#3ecf8a,#1d9e5f)",
                color: "#06281a",
                border: "2px solid #1d7a4a",
                boxShadow: "0 3px 0 #14532d, inset 0 1px 0 #d8ffe9",
              }}
            >
              {busy ? "保存中…" : "この絵を適用する"}
            </button>
            {painted && (
              <button
                type="button"
                disabled={busy}
                onClick={() => void revert()}
                className="nda-paint-revert font-dot min-h-[44px] rounded-2xl text-[13.5px] font-black disabled:opacity-50"
                style={{
                  background: "linear-gradient(180deg,#fffdf4,#f3e5bd)",
                  color: "#8a2b12",
                  border: "2px solid #c98a4b",
                  boxShadow: "0 2.5px 0 rgba(110,79,8,0.7), inset 0 1px 0 #fff",
                }}
              >
                元の絵に戻す
              </button>
            )}
            {notice && (
              <p role="status" className="nda-paint-notice font-dot text-[12.5px] font-bold leading-relaxed text-[#5a3d05]">
                {notice}
              </p>
            )}
            <p className="nda-paint-foot text-[11.5px] font-bold leading-relaxed text-[#8a6d2f]">
              適用した絵はこの端末に保存され、コレクション・デッキ・詳細・バトルで表示される
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
