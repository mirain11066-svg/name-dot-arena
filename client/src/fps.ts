// FPS設定 (nda-fps-setting-v1): 30/60/120の3段階を設定メニューで
// 選べて端末に保存。スマホ軽量化と連動する:
//  30 = 軽い（装飾アニメ・影を止め、HP数字更新も間引く）
//  60 = 標準（スマホ軽量化v4）
// 120 = なめらか（スマホでも動きを戻す。高負荷・発熱注意）
export type FpsMode = 30 | 60 | 120;
const KEY = "nda-fps-mode-v1";

export function getFpsMode(): FpsMode {
  try {
    const v = Number(window.localStorage.getItem(KEY));
    if (v === 30 || v === 60 || v === 120) return v;
  } catch { /* storage unavailable */ }
  return 60;
}

export function applyFpsMode(mode: FpsMode = getFpsMode()): FpsMode {
  try {
    document.documentElement.dataset.ndaFps = String(mode);
  } catch { /* no document */ }
  return mode;
}

export function setFpsMode(mode: FpsMode): FpsMode {
  try {
    window.localStorage.setItem(KEY, String(mode));
  } catch { /* storage unavailable */ }
  return applyFpsMode(mode);
}

// HP数字カウントの更新間隔。30は100ms、60はスマホ50ms、
// 120は毎フレーム。
export function hpTickIntervalMs(): number {
  const mode = getFpsMode();
  if (mode === 30) return 100;
  if (mode === 120) return 0;
  return typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches
    ? 50
    : 0;
}

// 初回スマホ案内 (nda-perf-guide-v1): チュートリアル前に
// パフォーマンス設定を選んでもらう。一度見たら出さない。
const GUIDE_KEY = "nda-perf-guide-v1";
export function shouldShowPerfGuide(): boolean {
  try {
    if (window.localStorage.getItem(GUIDE_KEY)) return false;
  } catch { return false; }
  return window.matchMedia?.("(max-width: 820px)").matches === true;
}
export function markPerfGuideSeen(): void {
  try { window.localStorage.setItem(GUIDE_KEY, "1"); } catch { /* ignore */ }
}
