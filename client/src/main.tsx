import { spaceQueryClient } from "@hatch/space-sdk/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { Component, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./iframe-boot"; // nda-iframe-boot-v3: Appより先にStorageを安全化
// nda-iframe-boot-v5: App(重いchunk)は後読み。先にタイトル起動画面を出す
import { installArtFallback } from "./nda-config";
import { applyFpsMode } from "./fps"; // nda-fps-setting-v1
import { installI18nDom } from "./i18n"; // nda-i18n-major-v2 nda-lang-after-title-v1
import "./theme.css";
import "./kourin-dopa.css";
import "./battle-start-3d.css"; // nda-battle-start-3d-dopa-v1 theme.cssの登場キーフレームを3D回転に差し替え
import "./timing-bachiin.css"; // nda-timing-bachiin-v1 バトル常設タイミングバチィン
import "./title-live.css"; // nda-title-live-v1 動くタイトル層
import { installBattleStart3d } from "./battle-start-3d"; // nda-battle-start-3d-dopa-v1
import "./kourin-ui-art";
import { currentBuild, isChunkLoadError, recoverFromChunkFailure, reloadToLatest, withChunkRecovery } from "./lazy-recover"; // nda-chunk-recover-v2
import faceChuriaHappy from "./assets/story-face-churia-happy.webp"; // nda-update-churia-v1

// Hosted-build art files that fail on the CDN (jsDelivr 403)
// retry once from the GitHub-raw mirror; inert inside Muse.
// nda-fresh-isolated-v1: ?fresh=1 は iframe-boot で別保存領域
installArtFallback();
// nda-no-lite-mode-v1 (2027-01-02 未來指示): かるいモードは撤廃。
// 旧クラッシュガードの保存印だけ消して、自動で軽い起動に
// ならないようにする。処理落ち対策は art-preload.ts の常時上限
// (同時先読み・デコード保持・待ち行列) と非表示タブ停止で行う。
try {
  window.localStorage.removeItem("nda-crash-guard-lite-v1");
  window.localStorage.removeItem("nda-crash-guard-alive-v1");
  window.sessionStorage.removeItem("nda-crash-guard-alive-v1");
} catch { /* storage unavailable */ }
applyFpsMode(); // nda-fps-setting-v1: 保存済みFPS設定を起動時に反映
installI18nDom(); // nda-i18n-major-v2: 主要画面の直書きUI文言を辞書で置換
installBattleStart3d(); // nda-battle-start-3d-dopa-v1: バトル開始3D回転＋ドパ音

// nda-dotfont-all-v1 (2026-12-27): 全文字ドット化。CSSが届かない
// canvas描画(マップ名・数字等)の ctx.font も DotGothic16 に寄せ、
// 起動直後に読み込みを始めて字面の切り替わりを最小にする。
try {
  document.fonts?.load('16px "DotGothic16"').catch(() => { /* ignore */ });
  const proto = CanvasRenderingContext2D.prototype;
  const desc = Object.getOwnPropertyDescriptor(proto, "font");
  if (desc?.get && desc?.set && !(proto as unknown as { __ndaDotFont?: boolean }).__ndaDotFont) {
    (proto as unknown as { __ndaDotFont?: boolean }).__ndaDotFont = true;
    Object.defineProperty(proto, "font", {
      configurable: true,
      enumerable: desc.enumerable,
      get() { return desc.get!.call(this); },
      set(v: string) {
        try {
          const m = String(v).match(/^(.*?)([\d.]+(?:px|pt|em|rem|%)(?:\/\S+)?)\s+(.+)$/);
          desc.set!.call(this, m ? `${m[1]}${m[2]} "DotGothic16", "Hiragino Kaku Gothic ProN", sans-serif` : v);
        } catch { desc.set!.call(this, v); }
      },
    });
  }
} catch { /* ignore */ }
// nda-surume-deep-v3: 通信が切れたら画面上部に理由と復帰方法を出す。
// 無反応＝壊れた、に見えるのを防ぐ。戻ったら自動で消える。
{
  let banner: HTMLDivElement | null = null;
  const syncOnline = () => {
    if (navigator.onLine) { banner?.remove(); banner = null; return; }
    if (banner) return;
    banner = document.createElement("div");
    banner.className = "nda-offline-banner";
    banner.setAttribute("role", "alert");
    banner.textContent = "通信が切れているよ。つながったら自動で戻るよ。カードやジュエルは消えていないよ。";
    document.body.appendChild(banner);
  };
  window.addEventListener("offline", syncOnline);
  window.addEventListener("online", syncOnline);
  syncOnline();
}
// nda-surume-deep-v4: PC初見のEsc。入力中以外は一番手前の
// 「閉じる」を押した扱いにして、ダイアログから戻れるようにする。
window.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || e.defaultPrevented) return;
  const ae = document.activeElement as HTMLElement | null;
  if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.isContentEditable)) return;
  const closes = Array.from(document.querySelectorAll<HTMLButtonElement>('button[aria-label="閉じる"],button[aria-label*="閉じる"]'))
    .filter((b) => b.offsetParent !== null && !b.disabled);
  const last = closes[closes.length - 1];
  if (last) { e.preventDefault(); last.click(); }
});

// nda-card-detail-ceiling-floor-v3 (2026-12-27): カード詳細は
// 天井（上部UIの下）・底（下部ナビの上）で止める。iOS Safariは
// overscroll-behavior だけだと端でスワイプ中だけ先へ行く
// バウンスが残ることがあるので、詳細内の縦スワイプが
// スクロール上限・下限を越えようとしたらその場で止める。
// 内側パネルがまだスクロールできる間はそちらを優先する。
{
  let lastY: number | null = null;
  document.addEventListener("touchstart", (e) => {
    lastY = e.touches.length === 1 ? e.touches[0]!.clientY : null;
  }, { passive: true });
  document.addEventListener("touchmove", (e) => {
    if (lastY === null || e.touches.length !== 1) return;
    const y = e.touches[0]!.clientY;
    const dy = y - lastY;
    lastY = y;
    if (!dy) return;
    const target = e.target instanceof Element ? e.target : null;
    const overlay = target?.closest(".collection-detail-overlay");
    if (!overlay) return;
    // 詳細の外枠（天井・底の余白）での縦スワイプは画面ごと動かさない
    const scroller = target?.closest(".collection-detail-scroll");
    if (!scroller) { e.preventDefault(); return; }
    // 一番内側の、実際にスクロールできる要素で端判定する
    let el: Element | null = target;
    let box: HTMLElement | null = null;
    while (el && el !== overlay) {
      if (el instanceof HTMLElement && el.scrollHeight > el.clientHeight + 1) { box = el; break; }
      el = el.parentElement;
    }
    if (!box) { e.preventDefault(); return; }
    const atTop = box.scrollTop <= 0;
    const atBottom = box.scrollTop + box.clientHeight >= box.scrollHeight - 1;
    if ((dy > 0 && atTop) || (dy < 0 && atBottom)) e.preventDefault();
  }, { passive: false });
  document.addEventListener("touchend", () => { lastY = null; }, { passive: true });
  document.addEventListener("touchcancel", () => { lastY = null; }, { passive: true });
}

// nda-inapp-viewport-v1 (2026-12-21): X等のアプリ内ブラウザは
// 上下に自前UIバーが被り、100dvh が「見えている高さ」と
// 一致しないことがある（下部ナビがバーの下に隠れる・画面が
// 押し込まれる）。visualViewport の実寸を --app-h に流し、
// theme.css の高さ計算は全部これ基準にする。下端・上端の
// 隠れ分も --nda-vv-bottom / --nda-vv-top として渡し、固定
// ナビと上部バーを可視領域の中へ寄せる。
{
  const rootStyle = document.documentElement.style;
  const inAppUa = /Twitter|FBAN|FBAV|Instagram|Line\/|MicroMessenger|Snapchat|Pinterest/i.test(navigator.userAgent);
  let raf = 0;
  // nda-kb-freeze-v1 (2026-12-22): スマホでチケットに文字入力
  // するとキーボードで visualViewport が縮み、--app-h 基準の
  // ガチャ機体・チケット配置が全部圧縮されて位置が変になる。
  // 入力中はキーボード前の高さで --app-h を固定し（相対位置・
  // 大きさの比率不変）、代わりに画面全体を --nda-kb-scale で
  // 均一に縮めてキーボードの上に全部収める。閉じたら戻る。
  let fullH = 0;
  let fullW = 0;
  let appliedH = 0;
  let appliedBottom = -1;
  let hTimer = 0;
  let bTimer = 0;
  let kbScale = 1;
  let kbY = 0;
  // nda-nav-swipe-stable-v1 (2026-12-29 未來指示「コレクションなどで
  // スワイプしていると下部UIが一瞬上下にブレる」): スワイプ中と
  // 終了直後はSafariバー出入り由来の高さ/下端変化を反映せず、
  // 落ち着いてから一度だけ反映する。
  let touching = false;
  let touchEndAt = 0;
  // nda-kb-close-stable-v1 (2026-12-30 未來指摘「名前入れて
  // キーボード閉じた時に一瞬ガチャ圧縮される」): blur直後は
  // キーボードが閉じ切っておらず visualViewport がまだ縮んだ
  // まま。従来はその瞬間に nda-kb-open が外れて通常レイアウト
  // へ戻り、--app-h だけ縮んだ値のまま（タッチ直後の安定化
  // ガードと260msデバウンスで復帰も遅れる）ため、機体
  // ステージ高さ calc(--app-h - …) が潰れて機体だけ極小・
  // チケットはvw基準で巨大、という圧縮が一瞬見えた。あわせて
  // fullH が縮んだ高さで上書きされていた。閉鎖中（高さが
  // キーボード前の fullH へ戻り切るまで）は kb-open レイアウト
  // を維持し、fullH を守り、--app-h は即時追従させる。
  let kbWasOpen = false;
  let kbClosingUntil = 0;
  document.addEventListener("touchstart", () => { touching = true; }, { passive: true });
  const touchDone = () => { touching = false; touchEndAt = Date.now(); };
  document.addEventListener("touchend", touchDone, { passive: true });
  document.addEventListener("touchcancel", touchDone, { passive: true });
  const syncViewport = () => {
    raf = 0;
    const vv = window.visualViewport;
    // ピンチズーム中は visualViewport が縮むだけなので追従しない
    if (vv && vv.scale && Math.abs(vv.scale - 1) > 0.01) return;
    const h = vv ? vv.height : window.innerHeight;
    const w = vv ? vv.width : window.innerWidth;
    if (!(h > 0) || !(w > 0)) return;
    const typingEl = /INPUT|TEXTAREA/.test(document.activeElement?.tagName ?? "")
      ? (document.activeElement as HTMLElement)
      : null;
    const widthChanged = Math.abs(w - fullW) > 2;
    if (widthChanged) { kbWasOpen = false; kbClosingUntil = 0; }
    // nda-kb-close-stable-v1: キーボード閉鎖中は縮んだ高さで
    // fullH（キーボード前の通常高さ）を上書きしない。
    // nda-kb-close-stable-v2 (2026-12-30 未來「キーボード消した
    // 時のガチャが上に一瞬だけ圧縮される」): 従来は fullH まで
    // 40px 以内に入った時点で kb-open を外していたため、まだ
    // 高さが戻り切らないまま通常レイアウトへ戻り、タッチ直後の
    // 安定化ガードで --app-h の復帰も遅れて一瞬圧縮して見えた。
    // 高さが戻り切る（2px以内）まで kb-open を維持し、復帰した
    // 同期でガードを迂回して --app-h を即時反映する。入力欄に
    // フォーカスが残ったままスワイプで閉じた場合も同じ。
    // 戻らないまま上限を過ぎたら（画面分割等）新しい高さを受け入れる。
    let kbClosing = false;
    let kbRecovered = false;
    if (kbWasOpen && fullH - h > 2) {
      if (typingEl || Date.now() < kbClosingUntil) kbClosing = true;
      else { kbWasOpen = false; kbClosingUntil = 0; kbRecovered = true; }
    } else if (kbWasOpen && !typingEl) {
      kbWasOpen = false; kbClosingUntil = 0; kbRecovered = true;
    }
    if (!typingEl && !kbClosing) { fullH = h; fullW = w; }
    else if (widthChanged || fullH === 0) { fullH = h; fullW = w; }
    else if (h > fullH) { fullH = h; }
    if (typingEl && fullH - h > 48) { kbWasOpen = true; kbClosing = true; }
    const kbH = kbClosing ? Math.max(0, fullH - h) : 0;
    // nda-kb-fit-v2 (2026-12-22): 全体scaleはSafari実機で
    // 縮んだ画面の下に水色空白が残ったため廃止。可視高さを
    // そのまま --app-h にし、theme.css の kb-open 専用
    // レイアウトで機体・チケットを可視領域に収める。
    kbScale = 1;
    kbY = 0;
    document.documentElement.classList.toggle("nda-kb-open", kbH > 0);
    // nda-kb-pin-v3 (2026-12-22): Safariはキーボード表示時に
    // フォーカス欄へ自動パンし visualViewport.offsetTop が
    // 大きくなる。レイアウトは上端基準のままなので、機体が
    // 可視領域の上へ消えチケットだけ上端に見切れた
    // (18:57実機)。kb-open中は画面を offsetTop に固定して
    // 可視領域そのものに重ねる。vv scrollで追従する。
    rootStyle.setProperty("--nda-kb-top", `${kbH > 0 && vv ? Math.round(vv.offsetTop) : 0}px`);
    rootStyle.setProperty("--nda-kb-shift", `${Math.round(kbH)}px`);
    rootStyle.setProperty("--nda-kb-scale", kbScale.toFixed(4));
    rootStyle.setProperty("--nda-kb-y", `${Math.round(kbY)}px`);
    // nda-nav-stable-v1: Safariバーの出入りで--app-h/下端が連続変化し
    // 下部ナビ帯が上下にブレるのを止める。小さい変化は安定してから
    // 一度だけ反映（入力中・大きな変化は即時）。
    // nda-kb-close-stable-v1: 閉鎖中はタッチ安定化ガードで止めない
    // （外側タップで閉じる操作自体が touchend 直後になるため）。
    if (!typingEl && !kbClosing && !kbRecovered && appliedH !== 0 && (touching || Date.now() - touchEndAt < 400)) { // nda-kb-close-stable-v2
      if (hTimer) window.clearTimeout(hTimer);
      if (bTimer) window.clearTimeout(bTimer);
      hTimer = window.setTimeout(() => { hTimer = 0; queueSync(); }, 460);
      return;
    }
    const applyH = (v: number) => { appliedH = v; rootStyle.setProperty("--app-h", `${v}px`); };
    if (typingEl || kbClosing || kbRecovered || appliedH === 0 || Math.abs(h - appliedH) >= 48) { if (hTimer) { window.clearTimeout(hTimer); hTimer = 0; } applyH(h); } // nda-kb-close-stable-v2
    else if (Math.abs(h - appliedH) >= 3) {
      if (hTimer) window.clearTimeout(hTimer);
      const target = h;
      hTimer = window.setTimeout(() => { hTimer = 0; applyH(target); }, 260);
    }
    rootStyle.setProperty("--nda-kb-vis", `${h}px`);
    // nda-kb-natural-size-v9: キーボード前の通常高さ。機体・チケットを通常サイズのまま置く基準。
    rootStyle.setProperty("--nda-full-h", `${Math.round(fullH || h)}px`);
    rootStyle.setProperty("--nda-vvw", `${w}px`);
    const topGap = vv ? Math.max(0, vv.offsetTop) : 0;
    const bottomGap = vv ? Math.max(0, window.innerHeight - vv.offsetTop - vv.height) : 0;
    // ページスクロール由来の offsetTop は上部バー被りではない。
    // 最上部にいる時だけ上端の隠れとして扱い、どちらも
    // キーボード分まで持ち上げないよう上限を付ける。
    const atTop = window.scrollY < 2;
    rootStyle.setProperty("--nda-vv-top", `${atTop ? Math.min(topGap, 120) : 0}px`);
    const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName ?? "") || kbClosing;
    const wantBottom = typing ? 0 : Math.min(bottomGap, 120);
    if (typing || appliedBottom < 0 || Math.abs(wantBottom - appliedBottom) >= 48) {
      if (bTimer) { window.clearTimeout(bTimer); bTimer = 0; }
      appliedBottom = wantBottom;
      rootStyle.setProperty("--nda-vv-bottom", `${wantBottom}px`);
    } else if (Math.abs(wantBottom - appliedBottom) >= 6) {
      if (bTimer) window.clearTimeout(bTimer);
      bTimer = window.setTimeout(() => { bTimer = 0; appliedBottom = wantBottom; rootStyle.setProperty("--nda-vv-bottom", `${wantBottom}px`); }, 300);
    }
    document.documentElement.classList.toggle(
      "nda-inapp",
      inAppUa || topGap > 2 || bottomGap > 2 || h < window.innerHeight - 2,
    );
  };
  const queueSync = () => { if (!raf) raf = requestAnimationFrame(syncViewport); };
  syncViewport();
  window.visualViewport?.addEventListener("resize", queueSync);
  window.visualViewport?.addEventListener("scroll", queueSync);
  window.addEventListener("resize", queueSync);
  window.addEventListener("orientationchange", queueSync);
  window.addEventListener("pageshow", queueSync);
  // nda-kb-freeze-v1: フォーカス出入りでも固定/解除を即反映。
  // blur直後はキーボードがまだ閉じ切っていないので少し遅らせる。
  document.addEventListener("focusin", queueSync);
  // nda-kb-close-stable-v1: blurから高さ復帰までを閉鎖中として
  // 扱い、閉じ切るまでの間も数回同期して復帰を取りこぼさない。
  document.addEventListener("focusout", () => {
    if (kbWasOpen) kbClosingUntil = Date.now() + 1500;
    queueSync();
    window.setTimeout(queueSync, 120);
    window.setTimeout(queueSync, 350);
    window.setTimeout(queueSync, 700);
    window.setTimeout(queueSync, 1550);
  });
}

// Stale-cache self-heal (2026-12-17, revised same day): GitHub
// Pages serves index.html/version.json with max-age=600 and no
// header control, and deploys land every few minutes while the
// player keeps the tab open. The first version only checked at
// startup, so an open tab never noticed new builds and the
// player kept seeing the old game ("反映されていない"). Now:
// check at startup, every 60s, and whenever the tab regains
// focus/visibility. At startup a stale build reloads itself
// (cache-busting query, at most 3 tries per build, 2 minutes
// apart, so a lagging CDN edge cannot loop or lock us out).
// Later detections show a tap-to-update banner instead of
// reloading mid-battle. Inert inside Muse (no __NDA_BUILD__).
const ndaBuild = (window as unknown as { __NDA_BUILD__?: string }).__NDA_BUILD__;
// nda-pwa-kill-v4 (2026-12-18): SW完全無効化。背景だけ固まる
// 不具合がSW v3でも直らなかったため新規登録を廃止し、既存の
// 登録とキャッシュを毎回掃除する。standalone表示はmanifestと
// apple-mobile-web-app-capableだけで維持できる。
if (ndaBuild && "serviceWorker" in navigator) {
  navigator.serviceWorker
    .getRegistrations()
    .then((rs) => Promise.all(rs.map((r) => r.unregister().catch(() => false))))
    .catch(() => {});
  if (window.caches) {
    caches.keys().then((ks) => Promise.all(ks.map((k) => caches.delete(k)))).catch(() => {});
  }
}
if (ndaBuild && window.self === window.top) { // nda-iframe-boot-v5 iframeでは自動更新リロードしない
  // nda-auto-update-v2 (2026-12-17): banner-only updates never
  // reached the player ("PC下部UI修正からすべて反映されて
  // いない") — the gold banner blends into the gold UI and an
  // open tab stayed on the old build indefinitely. Now an
  // open tab reloads itself: check every 20s / on focus /
  // visibility / online / pageshow / pointerdown (throttled),
  // show a countdown banner, and auto-reload after 8s unless
  // the player is mid-battle (bottom nav is hidden then) or
  // actively touching (postpone 60s). Tap = update now.
  const startedAt = Date.now();
  let pendingBuild = "";
  let bannerEl: HTMLButtonElement | null = null;
  let reloadTimer: number | undefined;
  let lastCheck = 0;
  let postponeUntil = 0;
  let pendingSince = 0;
  const reloadTo = (build: string) => {
    const u = new URL(location.href);
    u.searchParams.set("v", build);
    u.searchParams.set("t", String(Date.now()));
    location.replace(u.toString());
  };
  // nda-chunk-recover-v2: 「バトル中」は App が dataset で明示する。
  // 旧判定 (下部ナビもタイトルも無い) は、読み込み失敗画面・
  // バトル読み込み中・ストーリー・初回フローまでバトル扱いして
  // 自動更新を永久に止め、旧タブが新版へ移れなかった。
  const inBattle = () => document.body?.dataset.ndaBattleActive === "1";
  const inLoadError = () => !!document.querySelector(".nda-load-error");
  // nda-tutorial-start-noload-v1: チュートリアル案内・進行中は
  // 自動更新リロードを割り込ませない。「ガチャからはじめる」を
  // 押した直後に新版検知のリロードが走ると、読み込み失敗画面に
  // なってチュートリアルが始まらなかった。終わってから更新する。
  const inTutorial = () =>
    // nda-story-save-atomic-v1: ストーリー会話中（勝利後会話含む）も
    // 自動更新を割り込ませない。進行は勝利時点で保存済みだが、
    // 会話途中で飛ぶとクリア演出・報酬受取が途切れる。
    !!document.querySelector(".nda-conv-root, [data-nda-conv-window]");
  // nda-no-update-during-gacha-v1: ガチャ生成・開封・候補選択中は
  // 自動更新リロードもバナーも出さない（開封が飛ぶ事故防止）。
  const inGacha = () =>
    !!document.querySelector(".gacha-generating-blocker, .summon-reveal, .nda-candidate-frame, .gacha-dial-closeup, .nda-eject-cinema");
  // nda-paint-mobile-v1 (2026-12-29 未來指示「スマホ版のペイント
  // 画面を整理」): ペイント中は更新ポップアップを出さず、自動更新
  // リロードも割り込ませない。カード選択を塞ぐ被りと、描きかけの
  // 絵が更新で飛ぶ事故の両方を防ぐ。ペイントを閉じたら通常どおり
  // 次のチェックでポップアップが出る。
  const inPaint = () => !!document.querySelector(".nda-paint");
  const scheduleReload = () => {
    window.clearTimeout(reloadTimer);
    reloadTimer = window.setTimeout(() => {
      if (!pendingBuild) return;
      // nda-surume-deep-v2: バトル・結果・入場中は90秒経っても強制リロードしない
      // nda-auto-update-v7 (2026-12-18): 90s pending forces reload
      // even if the player keeps touching, and even on screens
      // without the bottom nav (inBattle() also matches name
      // entry / tutorial / other nav-less screens, which starved
      // the update forever: "毎回入ってない"). The banner has
      // warned for 90s by then; tap updates immediately.
      const forced = pendingSince > 0 && Date.now() - pendingSince > 90000;
      // 読み込み失敗画面では待たずに新版へ。実バトル中・
      // チュートリアル・ガチャ開封中だけは割り込まない。
      if (!inLoadError() && (inTutorial() || inGacha() || inPaint() || inBattle() || (!forced && Date.now() < postponeUntil) || document.visibilityState !== "visible")) {
        scheduleReload();
        return;
      }
      reloadTo(pendingBuild);
    }, 5000);
  };
  const showUpdateBanner = (build: string) => {
    if (pendingBuild === build && bannerEl) return;
    pendingBuild = build;
    pendingSince = Date.now();
    bannerEl?.remove();
    const bar = document.createElement("button");
    bar.type = "button";
    bar.className = "nda-update-churia-v1";
    bar.setAttribute("role", "status");
    bar.setAttribute("aria-label", "新しいバージョンになったみたいよ。タップして更新してミナイ？");
    // nda-update-churia-v1 (2026-12-29 未來指示): バージョン更新UIは
    // チュリアが出て左からスタイリッシュに。タップで更新。
    const img = document.createElement("img");
    img.src = faceChuriaHappy;
    img.alt = "";
    img.setAttribute("aria-hidden", "true");
    img.draggable = false;
    img.setAttribute("style", "width:40px;height:40px;object-fit:contain;flex-shrink:0;filter:drop-shadow(0 3px 5px rgba(0,0,0,.45))");
    const txt = document.createElement("span");
    txt.textContent = "新しいバージョンになったみたいよ♡タップして更新してミナイ？";
    bar.append(img, txt);
    bar.setAttribute(
      "style",
      "position:fixed;left:10px;top:calc(env(safe-area-inset-top,0px) + 62px);" +
        "z-index:2147483647;width:min(320px,calc(100vw - 20px));display:flex;align-items:center;gap:8px;" +
        "padding:8px 10px;border-radius:10px;cursor:pointer;text-align:left;" +
        "background:rgba(13,20,30,.88);border:1px solid rgba(255,233,168,.35);border-left:4px solid #f4c92f;" +
        "color:#fff;font-weight:800;font-size:13.5px;line-height:1.35;" +
        "box-shadow:0 10px 26px rgba(0,0,0,.45);font-family:inherit;" +
        "animation:nda-popup-in-left .45s cubic-bezier(.2,.9,.25,1) both",
    );
    bar.addEventListener("click", () => reloadTo(build));
    document.body.appendChild(bar);
    bannerEl = bar;
    scheduleReload();
  };
  const checkForUpdate = () => {
    // nda-boot-guard-v4: 起動完了前に自動更新リロードが割り込むと
    // 読み込み途中の再読み込みループになる。起動完了（または45秒）
    // まで更新チェックを遅らせる。
    const booted = (window as unknown as { __NDA_BOOTED__?: boolean }).__NDA_BOOTED__;
    if (!booted && Date.now() - startedAt < 45000) return;
    // nda-lang-after-title-v1: 言語選択中は自動更新で割り込まない
    if (document.documentElement.dataset.ndaLangGate) return;
    // nda-sp-battle-perf-v4: バトル中は更新チェック通信を止める
    // （タップのたびに5秒間隔でfetchしていた）。バトルを出たら
    // focus/intervalで拾う。ただし読み込み失敗画面では止めない
    // (nda-chunk-recover-v2: そこで止めると旧タブが詰む)。
    if (!inLoadError() && (inBattle() || inTutorial() || inGacha() || inPaint())) return;
    const now = Date.now();
    if (now - lastCheck < 15000) return;
    lastCheck = now;
    fetch(`./version.json?t=${now}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((v: { build?: string } | null) => {
        if (!v?.build || v.build === ndaBuild) return;
        if (Date.now() - startedAt < 30000 && !inBattle()) {
          const key = "nda-build-reload";
          let tries: { build: string; count: number; at: number } | null = null;
          try { tries = JSON.parse(sessionStorage.getItem(key) ?? "null"); } catch { tries = null; }
          const count = tries?.build === v.build ? tries.count : 0;
          const lastAt = tries?.build === v.build ? tries.at : 0;
          if (count < 5 && Date.now() - lastAt >= 15000) {
            sessionStorage.setItem(key, JSON.stringify({ build: v.build, count: count + 1, at: Date.now() }));
            reloadTo(v.build);
            return;
          }
        }
        showUpdateBanner(v.build);
      })
      .catch(() => {});
  };
  // Active play postpones the auto-reload (banner tap still works).
  let postponedFor = "";
  const postpone = () => {
    if (pendingBuild && postponedFor !== pendingBuild) {
      postponedFor = pendingBuild;
      postponeUntil = Date.now() + 60000;
    }
  };
  document.addEventListener("pointerdown", () => { postpone(); checkForUpdate(); }, { passive: true });
  document.addEventListener("keydown", postpone);
  checkForUpdate();
  setInterval(checkForUpdate, 20000);
  // nda-paint-mobile-v1: 先に出ていた更新ポップアップも、ペイントを
  // 開いたら引っ込める (pendingBuild は保持し、閉じた後の通常
  // チェックで再表示される)。
  setInterval(() => {
    if (bannerEl && inPaint()) { bannerEl.remove(); bannerEl = null; }
  }, 800);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") { lastCheck = 0; checkForUpdate(); }
  });
  window.addEventListener("focus", () => { lastCheck = 0; checkForUpdate(); });
  window.addEventListener("online", () => { lastCheck = 0; checkForUpdate(); });
  window.addEventListener("pageshow", (e) => { if (e.persisted) { lastCheck = 0; checkForUpdate(); } });
}

// nda-scroll-restoration-v1 (2026-12-18): 自動更新リロードや
// 戻る操作でブラウザが前回のスクロール位置を復元すると、
// 一画面固定のゲーム画面がずれた位置から始まってしまう。
// 復元を止めて常に最上部から始める。
(window as unknown as { __NDA_POLISH__?: string }).__NDA_POLISH__ =
  "nda-scroll-restoration-v1";
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);
window.addEventListener("pageshow", (e) => {
  if (e.persisted) window.scrollTo(0, 0);
});

// No browser zoom in game: iOS Safari ignores user-scalable=no,
// so also swallow its proprietary pinch-gesture events. Double-tap
// zoom is disabled via touch-action in theme.css.
document.addEventListener("gesturestart", (e) => e.preventDefault());
document.addEventListener("gesturechange", (e) => e.preventDefault());

const rootEl = document.querySelector<HTMLElement>("[data-generated-space-root]");
if (!rootEl) {
  throw new Error("missing generated space root element");
}

// If you edit this file: keep `<QueryClientProvider client={spaceQueryClient}>`
// wrapping the app (every space shares the SDK's QueryClient), and keep
// BOTH the `hatch-space-root` class AND the `data-hatch-space-root`
// attribute on the outer div. The SDK styles select on
// `.hatch-space-root[data-hatch-space-root]` to apply mobile safe-area
// insets (notches, gesture bars, etc.), correct viewport sizing, and the
// hosting header/chrome offsets — dropping either breaks layout silently.

// nda-boot-guard-v4: 初期描画エラーで真っ白/背景だけに固まらない
// ように。壊れたUI系保存キー（チュートリアル等）を退避してから
// 1回だけ自動回復し、それでも駄目ならタップ読み直しを出す。
// プレイヤーデータ系キーは消さない。
class NdaErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean; detail: string }> {
  state = { failed: false, detail: "" };
  static getDerivedStateFromError(error: unknown) {
    return { failed: true, detail: String((error as { message?: unknown } | null)?.message ?? error ?? "").slice(0, 160) };
  }
  componentDidCatch(error: unknown) {
    // nda-chunk-recover-v2: 公開切替で消えた旧chunkが原因なら
    // 失敗画面で止めず、最新buildへ読み直して入口へ戻す。
    if (isChunkLoadError(error)) { void recoverFromChunkFailure("battle"); return; }
    try {
      const KEY = "nda-error-recover-v4";
      if (sessionStorage.getItem(KEY)) return;
      sessionStorage.setItem(KEY, "1");
      const backup: Record<string, string> = {};
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        // nda-tutorial-start-noload-v1: チュートリアル記録は消さない。
        // 消すと案内が最初から出直して、同じ所で読み込み失敗を繰り返す。
        if (k && /guide|onboard|popup|banner|notice/i.test(k) && !/tutorial/i.test(k)) {
          backup[k] = localStorage.getItem(k) ?? "";
          localStorage.removeItem(k);
        }
      }
      if (Object.keys(backup).length) {
        localStorage.setItem(`nda-backup-${Date.now()}`, JSON.stringify(backup));
      }
      const u = new URL(location.href);
      u.searchParams.set("t", String(Date.now()));
      location.replace(u.toString());
    } catch { /* ignore */ }
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="nda-load-error" style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, background: "linear-gradient(180deg,#4f9fe0,#cfeafb 58%,#e8d29a)", color: "#4a3200", fontFamily: "\"DotGothic16\", sans-serif", textAlign: "center", padding: 24 }}>
        <div style={{ fontSize: "clamp(28px,7vw,56px)", fontWeight: 800 }}>ネームドットアリーナ</div>
        {/* nda-chunk-recover-v2: 素の reload は古い index を掴み直す。
            最新 build へ cache-busting で読み直す。原因も小さく出す
            (スクショで build とエラーが分かるように)。 */}
        <button type="button" onClick={() => { void reloadToLatest(); }} style={{ fontSize: 18, fontWeight: 700, padding: "12px 22px", borderRadius: 999, border: "3px solid #b8860b", background: "#fff8e1", color: "#4a3200", cursor: "pointer" }}>
          読み込みに失敗したよ。タップして読み直す
        </button>
        <div style={{ fontSize: 12, opacity: 0.75, maxWidth: "92vw", overflowWrap: "anywhere" }}>
          {currentBuild() ? `build ${currentBuild()}` : ""}{this.state.detail ? ` / ${this.state.detail}` : ""}
        </div>
      </div>
    );
  }
}

const reactRoot = createRoot(rootEl);
// nda-lang-after-title-v1 (2026-12-29 未來指示): 言語選択は
// ロード完了・タイトル画面表示後に出す。App本体は最初から
// 読み込み、タイトルが出てからApp側モーダルが全面ロックで
// 言語選択を出す（旧・暗転前先出しは廃止）。
const startApp = () => {
withChunkRecovery("app", import("./App")).then(({ App }) => { // nda-chunk-recover-v1
  reactRoot.render(
    <StrictMode>
      <QueryClientProvider client={spaceQueryClient}>
        <div className="hatch-space-root" data-hatch-space-root>
          <NdaErrorBoundary><App /></NdaErrorBoundary>
        </div>
      </QueryClientProvider>
    </StrictMode>,
  );
}).catch((e) => {
  const m = document.getElementById("nda-boot-msg");
  if (m) m.textContent = "読み込み失敗。タップして読み直す: " + String(e && e.message ? e.message : e).slice(0, 160);
  // nda-chunk-recover-v2: 45秒待たせず、その場でタップ回復できる形に。
  const sp = document.getElementById("nda-boot-splash");
  if (sp) {
    sp.classList.add("nda-load-error");
    sp.style.pointerEvents = "auto";
    sp.style.cursor = "pointer";
    sp.addEventListener("click", () => { void reloadToLatest(); }, { once: true });
  }
});
};
startApp(); // nda-lang-after-title-v1

// nda-boot-splash-v3: 以前は2フレーム後に無条件で起動画面を
// 消していたため、Appが空白描画だと背景だけ残り、ガードの
// タップ回復先まで消えて固まった。タイトル/ナビが実際に
// 見えるまで起動画面を残す。
{
  let splashStarted = Date.now();
  const splashTimer = window.setInterval(() => {
    // nda-lang-after-title-v1: 言語選択中は起動画面の時計を進めない
    if (document.documentElement.dataset.ndaLangGate) { splashStarted = Date.now(); return; }
    // nda-boot-guard-v5: 描画済みなのに起動画面が残って
    // 固まって見える事故を防ぐ。ルートに内容があれば消す。
    const rootReady = rootEl.childNodes.length > 0 && Date.now() - splashStarted > 1200;
    const ready = rootReady || [".title-screen", ".rivals-nav", "header.topbar"].some((sel) => {
      const el = document.querySelector(sel);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      const st = window.getComputedStyle(el);
      return r.width > 40 && r.height > 20 && st.display !== "none" && st.visibility !== "hidden" && Number(st.opacity || 1) > 0.05;
    });
    if (ready) {
      (window as unknown as { __NDA_BOOTED__?: boolean }).__NDA_BOOTED__ = true;
      window.clearInterval(splashTimer);
      { const sp = document.getElementById("nda-boot-splash"); if (sp && !sp.dataset.fading) { sp.dataset.fading = "1"; sp.classList.add("nda-boot-fadeout"); window.setTimeout(() => sp.remove(), 950); } }
      try { sessionStorage.removeItem("nda-boot-guard-v3"); } catch { /* ignore */ }
    }
  }, 300);
  window.setTimeout(() => {
    if (!document.documentElement.dataset.ndaLangGate) window.clearInterval(splashTimer);
    else window.setTimeout(() => window.clearInterval(splashTimer), 60000); // nda-lang-first-v1
  }, 30000);
}

// nda-polish-offline-badge-v1 (2026-12-18): 通信が切れている間
// だけ画面上部に「オフライン」の小さな札を出す。オンライン対戦や
// 生成が失敗する理由が分からず固まったように見えるのを防ぐ。
// 復帰したら自動で消える。操作は邪魔しない (pointer-events:none)。
{
  let badge: HTMLDivElement | null = null;
  document.documentElement.dataset.ndaOfflineBadge = "nda-polish-offline-badge-v1";
  const syncOfflineBadge = () => {
    if (navigator.onLine) {
      badge?.remove();
      badge = null;
      return;
    }
    if (badge) return;
    badge = document.createElement("div");
    badge.textContent = "オフライン";
    badge.setAttribute("role", "status");
    badge.style.cssText =
      "position:fixed;left:50%;transform:translateX(-50%);" +
      "top:calc(env(safe-area-inset-top, 0px) + 8px);z-index:2147483646;" +
      "pointer-events:none;padding:5px 16px;border-radius:999px;" +
      "border:2px solid #b8860b;background:linear-gradient(180deg,#fffaf0,#f3e2b3);" +
      "color:#6b4d12;font:800 13px \"DotGothic16\",sans-serif;letter-spacing:.12em;" +
      "box-shadow:0 2px 8px rgba(74,48,0,.35)";
    document.body.appendChild(badge);
  };
  window.addEventListener("offline", syncOfflineBadge);
  window.addEventListener("online", syncOfflineBadge);
  syncOfflineBadge();
}

// nda-polish-storage-persist-v1 (2026-12-18): ホーム画面アプリ
// (standalone) で遊んでいる端末では、保存データ（カード・
// コレクション等）が端末の容量不足時にブラウザの自動削除
// 対象にならないよう、永続ストレージを要求する。ブラウザ
// タブでは許可ポップアップが出る環境があるため要求しない。
// 未対応・拒否でも今まで通り遊べるだけ。UIは出さない。
{
  document.documentElement.dataset.ndaStoragePersist =
    "nda-polish-storage-persist-v1";
  const standalone =
    window.matchMedia?.("(display-mode: standalone)").matches ||
    (navigator as unknown as { standalone?: boolean }).standalone === true;
  if (standalone && navigator.storage?.persist && navigator.storage.persisted) {
    navigator.storage
      .persisted()
      .then((already) => (already ? true : navigator.storage.persist()))
      .catch(() => {});
  }
}

// nda-polish-no-img-drag-v1 (2026-12-18): カード絵のドラッグ
// ゴースト抑制はCSSの -webkit-user-drag だけだとFirefoxで
// 効かず、PCでカードを掴んだ時に絵が半透明で付いてくる。
// 画像のドラッグ開始だけ止める（保存はカードメニューから）。
{
  document.documentElement.dataset.ndaNoImgDrag =
    "nda-polish-no-img-drag-v1";
  document.addEventListener("dragstart", (e) => {
    if (e.target instanceof HTMLImageElement) e.preventDefault();
  });
}
