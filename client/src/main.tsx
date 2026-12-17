import { spaceQueryClient } from "@hatch/space-sdk/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { installArtFallback } from "./nda-config";
import "./theme.css";

// Hosted-build art files that fail on the CDN (jsDelivr 403)
// retry once from the GitHub-raw mirror; inert inside Muse.
installArtFallback();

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
// nda-pwa-v1: ホーム画面に追加してアプリ化（standalone）するため
// Service Workerを登録する。ネットワーク優先なので自動更新は止まらない。
if (ndaBuild && "serviceWorker" in navigator) {
  // nda-pwa-v3: sw.js自体をHTTPキャッシュから読むと旧SWに
  // 掴まったままになる。updateViaCache:"none"＋明示updateで
  // 常に最新のSWを取りに行く（新SWはactivateで固まった画面を
  // 強制再読み込みして脱出させる）。
  const registerSw = () => {
    navigator.serviceWorker
      .register("./sw.js", { updateViaCache: "none" })
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  };
  if (document.readyState === "complete") registerSw();
  else window.addEventListener("load", registerSw);
}
if (ndaBuild) {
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
  const inBattle = () => !document.querySelector(".rivals-nav");
  const scheduleReload = () => {
    window.clearTimeout(reloadTimer);
    reloadTimer = window.setTimeout(() => {
      if (!pendingBuild) return;
      // nda-auto-update-v3: 90s pending forces reload even if
      // the player keeps touching (postpone must not starve it).
      const forced = pendingSince > 0 && Date.now() - pendingSince > 90000;
      if (inBattle() || (!forced && Date.now() < postponeUntil) || document.visibilityState !== "visible") {
        scheduleReload();
        return;
      }
      reloadTo(pendingBuild);
    }, 8000);
  };
  const showUpdateBanner = (build: string) => {
    if (pendingBuild === build && bannerEl) return;
    pendingBuild = build;
    pendingSince = Date.now();
    bannerEl?.remove();
    const bar = document.createElement("button");
    bar.type = "button";
    bar.textContent = "新しいバージョン！ まもなく自動で更新するよ（タップで今すぐ）";
    bar.setAttribute("role", "status");
    bar.setAttribute(
      "style",
      "position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 8px);" +
        "transform:translateX(-50%);z-index:2147483647;max-width:94vw;" +
        "padding:12px 20px;border-radius:999px;cursor:pointer;" +
        "background:linear-gradient(180deg,#ff5f6d,#c9184a);" +
        "border:3px solid #fff;color:#fff;font-weight:800;" +
        "font-size:16px;line-height:1.35;text-align:center;" +
        "box-shadow:0 6px 22px rgba(0,0,0,.45);" +
        "font-family:inherit;white-space:normal",
    );
    bar.addEventListener("click", () => reloadTo(build));
    document.body.appendChild(bar);
    bannerEl = bar;
    scheduleReload();
  };
  const checkForUpdate = () => {
    const now = Date.now();
    if (now - lastCheck < 10000) return;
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
createRoot(rootEl).render(
  <StrictMode>
    <QueryClientProvider client={spaceQueryClient}>
      <div className="hatch-space-root" data-hatch-space-root>
        <App />
      </div>
    </QueryClientProvider>
  </StrictMode>,
);

// nda-boot-splash-v2: 描画できたら静的起動画面を消し、自己回復
// ガードの記録も消す（次回失敗時も自動回復できるように）。
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    document.getElementById("nda-boot-splash")?.remove();
    try { sessionStorage.removeItem("nda-boot-guard-v2"); } catch { /* ignore */ }
  });
});
