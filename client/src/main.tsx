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
if (ndaBuild) {
  const startedAt = Date.now();
  let bannerShownFor = "";
  const reloadTo = (build: string) => {
    const u = new URL(location.href);
    u.searchParams.set("v", build);
    u.searchParams.set("t", String(Date.now()));
    location.replace(u.toString());
  };
  const showUpdateBanner = (build: string) => {
    if (bannerShownFor === build) return;
    bannerShownFor = build;
    const bar = document.createElement("button");
    bar.type = "button";
    bar.textContent = "新しいバージョンがあるよ！ タップして更新";
    bar.setAttribute("role", "status");
    // nda-update-banner-float: gentle bob so the banner is noticed
    // without shouting; skipped when the player prefers less motion.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const style = document.createElement("style");
      style.textContent =
        "@keyframes nda-update-banner-float{0%,100%{transform:translate(-50%,0)}" +
        "50%{transform:translate(-50%,4px)}}";
      document.head.appendChild(style);
    }
    bar.setAttribute(
      "style",
      "position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 8px);" +
        "transform:translateX(-50%);z-index:2147483647;max-width:92vw;" +
        "padding:10px 18px;border-radius:999px;cursor:pointer;" +
        "background:linear-gradient(180deg,#fff3cf,#f3d98b);" +
        "border:2px solid #b8860b;color:#5b3a00;font-weight:800;" +
        "font-size:15px;line-height:1.35;text-align:center;" +
        "box-shadow:0 4px 16px rgba(91,58,0,.35);" +
        "font-family:inherit;white-space:normal;" +
        "animation:nda-update-banner-float 2.4s ease-in-out infinite",
    );
    bar.addEventListener("click", () => reloadTo(build));
    document.body.appendChild(bar);
  };
  const checkForUpdate = () => {
    fetch(`./version.json?t=${Date.now()}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((v: { build?: string } | null) => {
        if (!v?.build || v.build === ndaBuild) return;
        // Fresh page load on a stale cached index: heal silently.
        if (Date.now() - startedAt < 30000) {
          const key = "nda-build-reload";
          let tries: { build: string; count: number; at: number } | null = null;
          try {
            tries = JSON.parse(sessionStorage.getItem(key) ?? "null");
          } catch {
            tries = null;
          }
          const count = tries?.build === v.build ? tries.count : 0;
          const lastAt = tries?.build === v.build ? tries.at : 0;
          if (count >= 3 || Date.now() - lastAt < 120000) {
            showUpdateBanner(v.build);
            return;
          }
          sessionStorage.setItem(
            key,
            JSON.stringify({ build: v.build, count: count + 1, at: Date.now() }),
          );
          reloadTo(v.build);
          return;
        }
        // Tab was already open when the deploy landed: offer update.
        showUpdateBanner(v.build);
      })
      .catch(() => {});
  };
  checkForUpdate();
  setInterval(checkForUpdate, 60000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") checkForUpdate();
  });
  window.addEventListener("focus", checkForUpdate);
  // Coming back online is another moment a deploy may have landed.
  window.addEventListener("online", checkForUpdate);
  // Back/forward-cache restore revives the old page without a
  // reload or focus change, so check there too (nda-pageshow-check).
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) checkForUpdate();
  });
}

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
