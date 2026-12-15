// Runtime configuration for running this game outside Muse
// (GitHub Pages + a free server — see GITHUB.md).
//
// Inside Muse nothing sets any of this and the game behaves
// exactly as before: actions go to the space's own server and
// card art comes from the bundled assets.
//
// On GitHub Pages, public/config.js (loaded before the bundle,
// committed by the repository owner) sets
// window.__NDA_CONFIG__ = { apiBase, artBase }:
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
//
// Only that owner-committed config.js is trusted. There is
// deliberately no query-string or localStorage override: a
// crafted link must never be able to redirect save / online
// traffic (or art loads) to an arbitrary origin. Values must
// be https URLs (http only for localhost development).

export interface NdaConfig {
  apiBase: string;
  artBase: string;
  apiToken: string;
}

declare global {
  interface Window {
    __NDA_CONFIG__?: { apiBase?: string; artBase?: string; apiToken?: string };
  }
}

function trustedUrl(value: string | undefined): string {
  if (!value) return "";
  try {
    const url = new URL(value);
    const local =
      url.hostname === "localhost" || url.hostname === "127.0.0.1";
    if (url.protocol !== "https:" && !(local && url.protocol === "http:")) {
      return "";
    }
    return value;
  } catch {
    return "";
  }
}

let cached: NdaConfig | null = null;

export function ndaConfig(): NdaConfig {
  if (cached) return cached;
  const w = typeof window !== "undefined" ? window.__NDA_CONFIG__ : undefined;
  const artBase = trustedUrl(w?.artBase);
  cached = {
    apiBase: trustedUrl(w?.apiBase).replace(/\/+$/, ""),
    artBase: artBase && !artBase.endsWith("/") ? `${artBase}/` : artBase,
    apiToken: typeof w?.apiToken === "string" ? w.apiToken : "",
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
