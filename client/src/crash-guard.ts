// nda-crash-guard-v1 (2027-01-02): iPhone Safariでタブが
// メモリ圧で落ちる (「問題が繰り返し起きました」) 対策。
// 起動時に生存印を残し、正常終了 (pagehide) で消す。印が
// 残ったまま再起動したら前回は異常終了とみなし、自動で
// かるいモード (FPS30相当・カード絵の先読み同時数と
// デコード保持を削減・低優先先読み停止) にする。保存済み
// FPS設定は書き換えないので、期限が切れるか設定・バナーで
// 戻せば元の動きに戻る。通常リロードはpagehideで印が消える
// ため誤爆しない。非表示タブでは先読みとアニメーションを止める。

export const CRASH_GUARD_EVENT = "nda-crash-guard-change";

const ALIVE_KEY = "nda-crash-guard-alive-v1";
const LITE_KEY = "nda-crash-guard-lite-v1";
// 前回の生存印がこの時間以内なら「落ちてすぐ戻ってきた」とみなす。
// 古い印 (何時間も前に閉じた等) では軽量モードにしない。
const CRASH_WINDOW_MS = 3 * 60 * 1000;
const LITE_MS = 30 * 60 * 1000;
const LITE_REPEAT_MS = 2 * 60 * 60 * 1000;
const HEARTBEAT_MS = 5000;

type AliveRec = { boot: number; beat: number; hiddenAt?: number };
type LiteRec = { until: number; manual: boolean; crashes: number; since: number };

let lite: LiteRec | null = null;
let installed = false;
let heartbeatTimer: number | null = null;
let expiryTimer: number | null = null;
let bannerEl: HTMLDivElement | null = null;

function readJson<T>(storage: Storage | undefined, key: string): T | null {
  try {
    const raw = storage?.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJson(storage: Storage | undefined, key: string, value: unknown): void {
  try {
    if (value == null) storage?.removeItem(key);
    else storage?.setItem(key, JSON.stringify(value));
  } catch { /* storage unavailable */ }
}

function localStore(): Storage | undefined {
  try { return window.localStorage; } catch { return undefined; }
}

function sessionStore(): Storage | undefined {
  try { return window.sessionStorage; } catch { return undefined; }
}

// 前回異常終了したか。同じタブのsessionStorageに印が残って
// いればpagehideを通っていない (クラッシュ再読み込み)。
// 別タブ・再起動でも、直近まで生きていた印が残っていれば
// 異常終了とみなす。通常リロード・タブを閉じるはpagehideで
// 印が消えるのでここに来ない。
export function isAbnormalExit(
  prev: AliveRec | null,
  sessionPrev: AliveRec | null,
  now: number,
): boolean {
  if (sessionPrev && typeof sessionPrev.beat === "number") return true;
  if (!prev || typeof prev.beat !== "number") return false;
  return now - prev.beat >= 0 && now - prev.beat <= CRASH_WINDOW_MS;
}

export function isLiteMode(): boolean {
  if (!lite) return false;
  if (lite.manual) return true;
  return Date.now() < lite.until;
}

function syncDataset(): void {
  try {
    document.documentElement.dataset.ndaCrashGuard = "nda-crash-guard-v1";
    document.documentElement.dataset.ndaLiteMode = isLiteMode() ? "1" : "0";
  } catch { /* no document */ }
}

function notify(): void {
  syncDataset();
  try {
    window.dispatchEvent(new Event(CRASH_GUARD_EVENT));
  } catch { /* ignore */ }
}

function armExpiry(): void {
  if (expiryTimer != null) {
    window.clearTimeout(expiryTimer);
    expiryTimer = null;
  }
  if (!lite || lite.manual) return;
  const wait = lite.until - Date.now();
  if (wait <= 0) return;
  // setTimeout上限を超えない範囲で、期限に自動で通常へ戻す。
  expiryTimer = window.setTimeout(() => {
    if (lite && !lite.manual && Date.now() >= lite.until) {
      lite = null;
      writeJson(localStore(), LITE_KEY, null);
      hideBanner();
      notify();
    } else {
      armExpiry();
    }
  }, Math.min(wait + 50, 2_147_000_000));
}

// 設定・バナーから手動で切り替える。手動ONは期限なし、
// OFFは自動分も含めて解除する (次に落ちたらまた自動ON)。
export function setLiteMode(on: boolean): boolean {
  if (on) {
    lite = { until: 0, manual: true, crashes: lite?.crashes ?? 0, since: Date.now() };
  } else {
    lite = null;
    hideBanner();
  }
  writeJson(localStore(), LITE_KEY, lite);
  armExpiry();
  notify();
  return isLiteMode();
}

function hideBanner(): void {
  bannerEl?.remove();
  bannerEl = null;
}

function showBanner(): void {
  if (typeof document === "undefined" || bannerEl) return;
  const show = () => {
    if (bannerEl || !isLiteMode() || !document.body) return;
    const el = document.createElement("div");
    el.setAttribute("role", "status");
    el.style.cssText = [
      "position:fixed", "left:50%", "transform:translateX(-50%)",
      "top:calc(env(safe-area-inset-top, 0px) + 10px)", "z-index:99999",
      "display:flex", "align-items:center", "gap:8px",
      "max-width:min(94vw, 430px)", "padding:8px 10px",
      "border-radius:14px", "border:2px solid #a87b14",
      "background:linear-gradient(180deg,#fffaf0,#f7ead0)",
      "box-shadow:0 3px 0 #6e4f08, 0 10px 24px rgba(74,48,8,.35)",
      "color:#4a3200", "font-family:\"DotGothic16\",sans-serif",
      "font-size:14px", "pointer-events:none",
    ].join(";");
    const label = document.createElement("span");
    label.textContent = "かるいモードで起動したよ";
    const btnStyle = [
      "pointer-events:auto", "min-height:40px", "padding:4px 12px",
      "border-radius:10px", "border:2px solid #a87b14",
      "background:linear-gradient(180deg,#ffe27a,#e8b81e)",
      "color:#4a3200", "font:inherit", "font-weight:700", "cursor:pointer",
    ].join(";");
    const back = document.createElement("button");
    back.type = "button";
    back.textContent = "もどす";
    back.style.cssText = btnStyle;
    back.addEventListener("click", () => setLiteMode(false));
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "とじる";
    close.setAttribute("aria-label", "とじる");
    close.style.cssText = btnStyle;
    close.addEventListener("click", hideBanner);
    el.append(label, back, close);
    document.body.appendChild(el);
    bannerEl = el;
    window.setTimeout(hideBanner, 12_000);
  };
  // タイトル表示を邪魔しないよう少し待ってから出す。
  if (document.body) window.setTimeout(show, 1200);
  else document.addEventListener("DOMContentLoaded", () => window.setTimeout(show, 1200), { once: true });
}

function installStyle(): void {
  try {
    if (document.getElementById("nda-crash-guard-style")) return;
    const style = document.createElement("style");
    style.id = "nda-crash-guard-style";
    // かるいモード: 合成コストの高いぼかし背景とwill-changeを
    // 止める。見せ場の演出そのものはFPS30側の既存ルールに任せ、
    // 一律には消さない。非表示タブではアニメーションを止める。
    style.textContent = [
      'html[data-nda-lite-mode="1"] *{backdrop-filter:none !important;-webkit-backdrop-filter:none !important;will-change:auto !important}',
      'html[data-nda-tab-hidden="1"] *,html[data-nda-tab-hidden="1"] *::before,html[data-nda-tab-hidden="1"] *::after{animation-play-state:paused !important}',
    ].join("\n");
    document.head.appendChild(style);
  } catch { /* ignore */ }
}

let bootAt = 0;

function armAlive(): void {
  bootAt = Date.now();
  const rec: AliveRec = { boot: bootAt, beat: bootAt };
  writeJson(localStore(), ALIVE_KEY, rec);
  writeJson(sessionStore(), ALIVE_KEY, rec);
}

function beat(hidden = false): void {
  const now = Date.now();
  const rec: AliveRec = { boot: bootAt || now, beat: now, ...(hidden ? { hiddenAt: now } : {}) };
  writeJson(localStore(), ALIVE_KEY, rec);
  writeJson(sessionStore(), ALIVE_KEY, rec);
}

function clearAlive(): void {
  writeJson(localStore(), ALIVE_KEY, null);
  writeJson(sessionStore(), ALIVE_KEY, null);
}

export function installCrashGuard(): boolean {
  if (installed || typeof window === "undefined") return isLiteMode();
  installed = true;
  const now = Date.now();

  const prev = readJson<AliveRec>(localStore(), ALIVE_KEY);
  const sessionPrev = readJson<AliveRec>(sessionStore(), ALIVE_KEY);
  const savedLite = readJson<LiteRec>(localStore(), LITE_KEY);
  if (savedLite && (savedLite.manual || now < savedLite.until)) {
    lite = savedLite;
  } else if (savedLite) {
    writeJson(localStore(), LITE_KEY, null);
  }

  const crashed = isAbnormalExit(prev, sessionPrev, now);
  if (crashed) {
    const recentCrashes =
      savedLite && now - savedLite.since < 24 * 60 * 60 * 1000
        ? savedLite.crashes
        : 0;
    const crashes = recentCrashes + 1;
    if (!lite?.manual) {
      lite = {
        until: now + (crashes >= 2 ? LITE_REPEAT_MS : LITE_MS),
        manual: false,
        crashes,
        since: now,
      };
      writeJson(localStore(), LITE_KEY, lite);
    }
  }

  installStyle();
  syncDataset();
  armExpiry();
  armAlive();

  heartbeatTimer = window.setInterval(() => {
    if (!document.hidden) beat();
  }, HEARTBEAT_MS);

  document.addEventListener("visibilitychange", () => {
    try {
      document.documentElement.dataset.ndaTabHidden = document.hidden ? "1" : "0";
    } catch { /* ignore */ }
    // 非表示の間は心拍を止める (印の時刻は隠れた時点で止まる)。
    beat(document.hidden);
  });
  try {
    document.documentElement.dataset.ndaTabHidden = document.hidden ? "1" : "0";
  } catch { /* ignore */ }

  // 正常終了・通常リロード・BFCache入りはここを通る。
  window.addEventListener("pagehide", clearAlive);
  // BFCacheから戻った時は異常終了ではない。印を張り直す。
  window.addEventListener("pageshow", (e) => {
    if ((e as PageTransitionEvent).persisted) armAlive();
  });

  if (crashed && isLiteMode()) showBanner();
  return isLiteMode();
}
