// nda-card-art-preload-v1 (2026-12-27)
// カード絵を「見える前に」読み込み・デコードしておく優先度付き
// 先読みキュー。コレクション表示分を最優先に、次ページ・デッキ・
// 所持カードの順で裏読みする。スマホで重くならないよう同時実行数を
// 絞り、デコード済み絵の保持数にも上限を付け、通信節約モードや
// 非表示タブでは低優先の先読みを止める。仮絵は一切出さない:
// ここは実物の絵URLだけを先に温める仕組み。
import { artFallbackUrl } from "./nda-config";

// 0=いま見えている / 1=次ページ・デッキ / 2=その先 / 3=所持分を裏で
export type ArtPriority = 0 | 1 | 2 | 3;

type Job = { src: string; priority: ArtPriority; seq: number };

const readySrc = new Map<string, string>(); // 元URL -> 実際に読めたURL
const decodedCache = new Map<string, HTMLImageElement>(); // LRU保持（上限あり）
const queue: Job[] = [];
const queued = new Map<string, Job>();
const loading = new Set<string>();
const waiters = new Map<string, Set<() => void>>();
let seq = 0;
let idleTimer: number | null = null;

// nda-no-lite-mode-v1 (2027-01-02 未來指示「軽いモードで起動
// しないように。撤廃。何やってもすぐ落ちる」): かるいモードは
// 撤廃し、代わりに常時上限でメモリ圧を抑える。iOS Safariは
// デコード済み画像の保持がタブ落ちの主因になりやすいので、
// デコード保持は24→6、待ち行列は160→36に常時絞る。表示分
// (優先度0/1) は止めない。見た目とFPS設定は変えない。
const MAX_DECODED = 6;
const MAX_QUEUE = 36;
function maxDecoded(): number { return MAX_DECODED; }
function maxQueue(): number { return MAX_QUEUE; }

function connectionInfo(): { saveData: boolean; slow: boolean } {
  try {
    const c = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    return {
      saveData: !!c?.saveData,
      slow: c?.effectiveType === "slow-2g" || c?.effectiveType === "2g",
    };
  } catch {
    return { saveData: false, slow: false };
  }
}

function concurrency(): number {
  // nda-no-lite-mode-v1: 同時先読みは常時2本まで (旧4本)。
  // デコードが同時に走る数を抑えてメモリの山を作らない。
  return 2;
}

export function isCardArtReady(src: string): boolean {
  return readySrc.has(src);
}

// 先読みでフォールバック先が読めた場合はそちらを返す（表示側が
// 同じ失敗をもう一度踏まないため）。
export function resolvedCardArtSrc(src: string): string {
  return readySrc.get(src) ?? src;
}

export function markCardArtReady(src: string, actualSrc?: string): void {
  if (!src) return;
  const wasReady = readySrc.has(src);
  // nda-no-lite-mode-v1: ready印も無上限に溜めない (古い順に落とす)。
  readySrc.delete(src);
  readySrc.set(src, actualSrc || src);
  while (readySrc.size > 160) {
    const oldest = readySrc.keys().next().value as string | undefined;
    if (!oldest) break;
    readySrc.delete(oldest);
  }
  if (!wasReady) {
    const set = waiters.get(src);
    if (set) {
      waiters.delete(src);
      for (const cb of set) cb();
    }
  }
  const job = queued.get(src);
  if (job) {
    queued.delete(src);
    const i = queue.indexOf(job);
    if (i >= 0) queue.splice(i, 1);
  }
}

// 先読み完了を待っている表示側へ知らせる（見える前に描ける形へ）。
export function onCardArtReady(src: string, cb: () => void): () => void {
  if (readySrc.has(src)) {
    cb();
    return () => {};
  }
  let set = waiters.get(src);
  if (!set) {
    set = new Set();
    waiters.set(src, set);
  }
  set.add(cb);
  return () => {
    set.delete(cb);
  };
}

function keepDecoded(src: string, img: HTMLImageElement): void {
  decodedCache.delete(src);
  decodedCache.set(src, img);
  while (decodedCache.size > maxDecoded()) {
    const oldest = decodedCache.keys().next().value as string | undefined;
    if (!oldest) break;
    decodedCache.delete(oldest);
  }
}

function scheduleIdlePump(): void {
  if (idleTimer != null || typeof window === "undefined") return;
  const run = () => {
    idleTimer = null;
    pump();
  };
  const ric = (window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  }).requestIdleCallback;
  idleTimer = ric ? ric(run, { timeout: 1500 }) : window.setTimeout(run, 600);
}

function pump(): void {
  if (typeof window === "undefined") return;
  const { saveData, slow } = connectionInfo();
  const hidden = typeof document !== "undefined" && document.hidden;
  // nda-no-lite-mode-v1: 非表示タブでは新規の先読みを始めない。
  // 表示に戻った時にvisibilitychangeから再開する。
  if (hidden) return;
  queue.sort((a, b) => a.priority - b.priority || a.seq - b.seq);
  while (loading.size < concurrency() && queue.length > 0) {
    const job = queue[0]!;
    // 低優先は条件が悪い間は始めない（表示分・次ページは止めない）。
    if (job.priority >= 2 && (hidden || saveData || slow)) break;
    if (job.priority >= 3 && loading.size >= 2) {
      // 裏読みは同時2本まで。表示分が来たら割り込める余地を残す。
      scheduleIdlePump();
      break;
    }
    queue.shift();
    queued.delete(job.src);
    if (readySrc.has(job.src)) continue;
    loading.add(job.src);
    void loadOne(job.src).finally(() => {
      loading.delete(job.src);
      pump();
    });
  }
  if (queue.length > 0 && queue[0]!.priority >= 2) scheduleIdlePump();
}

function loadOne(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    try {
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = "low";
    } catch {
      // fetchPriority未対応でも読み込み自体は進む。
    }
    let settled = false;
    let triedFallback = false;
    const done = (ok: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      if (ok && img.naturalWidth > 0) {
        markCardArtReady(src, img.currentSrc || img.src);
        keepDecoded(src, img);
      }
      resolve();
    };
    const timer = window.setTimeout(() => done(false), 30_000);
    img.onload = () => {
      // 読み込みだけでなくデコードまで済ませ、表示した瞬間に
      // 描ける状態にする（デコード待ちの空白を消す）。
      if (typeof img.decode === "function") {
        img.decode().then(() => done(true), () => done(true));
      } else {
        done(true);
      }
    };
    img.onerror = () => {
      const fallback = artFallbackUrl(src);
      if (!triedFallback && fallback !== src) {
        triedFallback = true;
        img.src = fallback;
        return;
      }
      done(false);
    };
    img.src = src;
  });
}

export function preloadCardArt(
  src: string | null | undefined,
  priority: ArtPriority = 2,
): void {
  if (!src || typeof window === "undefined") return;
  // data URL（ペイント絵等）は通信が無いのでキューに積まない。
  if (src.startsWith("data:") || src.startsWith("blob:")) {
    markCardArtReady(src, src);
    return;
  }
  if (readySrc.has(src) || loading.has(src)) return;
  const existing = queued.get(src);
  if (existing) {
    if (priority < existing.priority) {
      existing.priority = priority;
      pump();
    }
    return;
  }
  // nda-no-lite-mode-v1: 裏読み (優先度3=所持分をまとめて温める)
  // は常時しない。表示・次ページ・その先 (0/1/2) だけ先読みし、
  // 落ちる原因のデコード churn を止める。
  if (priority >= 3) return;
  if (queue.length >= maxQueue() && priority >= 2) return;
  const job: Job = { src, priority, seq: seq++ };
  queue.push(job);
  queued.set(src, job);
  if (priority <= 1) pump();
  else scheduleIdlePump();
}

export function preloadCardArts(
  srcs: Iterable<string | null | undefined>,
  priority: ArtPriority = 2,
): void {
  for (const src of srcs) preloadCardArt(src, priority);
  if (priority <= 1) pump();
  else scheduleIdlePump();
}

if (typeof document !== "undefined") {
  document.documentElement.dataset.ndaArtPreload = "nda-card-art-preload-v1";
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      // nda-no-lite-mode-v1: 非表示になったら待機タイマーも止める。
      if (idleTimer != null) {
        const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
        if (cic) cic(idleTimer);
        window.clearTimeout(idleTimer);
        idleTimer = null;
      }
    } else {
      pump();
    }
  });
  // nda-no-lite-mode-v1: 非表示タブではアニメーションも止める
  // (旧クラッシュガードのこの部分だけ常時対策として残す。
  // かるいモードのぼかし停止は撤廃し、見た目は変えない)。
  try {
    const style = document.createElement("style");
    style.id = "nda-tab-hidden-style";
    style.textContent =
      'html[data-nda-tab-hidden="1"] *,html[data-nda-tab-hidden="1"] *::before,html[data-nda-tab-hidden="1"] *::after{animation-play-state:paused !important}';
    document.head.appendChild(style);
    document.documentElement.dataset.ndaTabHidden = document.hidden ? "1" : "0";
    document.addEventListener("visibilitychange", () => {
      document.documentElement.dataset.ndaTabHidden = document.hidden ? "1" : "0";
    });
  } catch { /* ignore */ }
}
