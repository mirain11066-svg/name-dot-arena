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

// Stale-cache self-heal (2026-12-17): GitHub Pages caches
// index.html for up to 10 minutes (max-age=600, no header
// control), so right after a deploy the browser could keep
// running the previous build ("反映されてない"). The Pages
// build stamps window.__NDA_BUILD__ and publishes version.json;
// if they differ at startup, reload once with a cache-busting
// query. Startup only — never reload mid-battle. Inert inside
// Muse (no __NDA_BUILD__ there).
const ndaBuild = (window as unknown as { __NDA_BUILD__?: string }).__NDA_BUILD__;
if (ndaBuild) {
  fetch(`./version.json?t=${Date.now()}`, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((v: { build?: string } | null) => {
      if (!v?.build || v.build === ndaBuild) return;
      const key = "nda-build-reload";
      if (sessionStorage.getItem(key) === v.build) return;
      sessionStorage.setItem(key, v.build);
      const u = new URL(location.href);
      u.searchParams.set("v", v.build);
      location.replace(u.toString());
    })
    .catch(() => {});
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
