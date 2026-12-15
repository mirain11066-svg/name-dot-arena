// Runtime configuration for running this game outside Muse
// (GitHub Pages + a free server — see GITHUB.md).
//
// Inside Muse nothing sets any of this and the game behaves
// exactly as before: actions go to the space's own server and
// card art comes from the bundled assets.
//
// On GitHub Pages, public/config.js (loaded before the bundle)
// sets window.__NDA_CONFIG__ = { apiBase, artBase }:
//   apiBase — origin of the standalone server that hosts the
//             save / online actions (e.g. a Render free web
//             service). Empty = no server: the standalone
//             build then saves in the browser (localStorage)
//             and online versus is unavailable.
//   artBase — where the card illustration files live, when
//             they are not bundled next to the page (the art
//             is ~1.7GB, far over the GitHub Pages limit, so
//             it is served from elsewhere: the free server's
//             /art, a release asset unpacked by the Pages
//             workflow, or any static host). A trailing slash
//             is added when missing.
// For quick checks both can also be overridden per browser:
//   ?api=https://example.onrender.com  /  ?art=https://…/art/
// or localStorage keys "nda:api-base" / "nda:art-base".

export interface NdaConfig {
  apiBase: string;
  artBase: string;
}

declare global {
  interface Window {
    __NDA_CONFIG__?: { apiBase?: string; artBase?: string };
  }
}

function pick(queryKey: string, storageKey: string, fromWindow?: string): string {
  try {
    const q = new URLSearchParams(window.location.search).get(queryKey);
    if (q) return q;
    const stored = window.localStorage.getItem(storageKey);
    if (stored) return stored;
  } catch {
    // No window / storage (build-time, privacy mode): fall through.
  }
  return fromWindow ?? "";
}

function withSlash(v: string): string {
  return v && !v.endsWith("/") ? `${v}/` : v;
}

let cached: NdaConfig | null = null;

export function ndaConfig(): NdaConfig {
  if (cached) return cached;
  const w = typeof window !== "undefined" ? window.__NDA_CONFIG__ : undefined;
  cached = {
    apiBase: pick("api", "nda:api-base", w?.apiBase).replace(/\/+$/, ""),
    artBase: withSlash(pick("art", "nda:art-base", w?.artBase)),
  };
  return cached;
}

// Rewrites a bundled art URL ("assets/pikachu-art-ab12cd.webp"
// inside Muse, "art/pikachu-art.webp" in the standalone build)
// to the configured art host, keeping only the file name and
// dropping the bundler's content hash. Without an artBase the
// URL is returned untouched.
export function artUrl(src: string): string {
  const { artBase } = ndaConfig();
  if (!artBase || !src) return src;
  const path = src.split(/[?#]/)[0] ?? "";
  const file = path.split("/").pop() ?? "";
  // Only the Muse bundle ("assets/<name>-<8-char hash>.webp")
  // carries a hash to strip; standalone URLs already use the
  // original file name.
  const unhashed = path.includes("assets/")
    ? file.replace(/-[a-z0-9]{8}(\.[a-z0-9]+)$/i, "$1")
    : file;
  return artBase + unhashed;
}
