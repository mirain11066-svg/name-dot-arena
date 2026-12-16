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
//             it lives apart from the Pages site: the default
//             config.js points at the free jsDelivr CDN over
//             this repository's art-0 / art-1 branches, which
//             the Pages workflow fills from the art pack —
//             see GITHUB.md). A "%s" in the URL is replaced
//             by the file's shard number (artShard below), so
//             one base URL can span several art branches /
//             hosts. A trailing slash is added when missing.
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

// Which art shard a file lives in. The art is split across
// ART_SHARDS branches (art-0, art-1) so each stays under
// ~1GB / 10,000 files. This exact function is duplicated in
// scripts/art-pack.mjs (pack building) and in the standalone
// build's asset plugin (github/scripts/build-pages.mjs) —
// keep all three in sync.
export const ART_SHARDS = 2;

export function artShard(file: string): number {
  let sum = 0;
  for (let i = 0; i < file.length; i++) sum += file.charCodeAt(i);
  return sum % ART_SHARDS;
}

// Rewrites a bundled art URL ("assets/pikachu-art-ab12cd.webp"
// inside Muse, "art/pikachu-art.webp" in the standalone build)
// to the configured art host, keeping only the file name and
// dropping the bundler's content hash. Without an artBase the
// URL is returned untouched.
export function artUrl(src: string): string {
  const { artBase } = ndaConfig();
  if (!artBase || !src) return src;
  // Embedded art ships with the Pages site itself
  // (dist/embedded-art/, decoded from embedded-art/*.b64 at
  // build time) precisely because it is NOT in the art pack
  // on the art-0/art-1 branches. Rewriting it to artBase
  // sent every post-pack illustration (Naruto fixed cards,
  // Gigantamax forms, ダイキノコ, ...) to a stale/missing
  // file on jsDelivr, so the new art never showed.
  if (src.includes("embedded-art/")) return src;
  const path = src.split(/[?#]/)[0] ?? "";
  const file = path.split("/").pop() ?? "";
  // Only the Muse bundle ("assets/<name>-<8-char hash>.webp")
  // carries a hash to strip; standalone URLs already use the
  // original file name.
  const unhashed = path.includes("assets/")
    ? file.replace(/-[a-z0-9]{8}(\.[a-z0-9]+)$/i, "$1")
    : file;
  return artBase.replace("%s", String(artShard(unhashed))) + unhashed;
}

// jsDelivr occasionally answers 403 for individual files on
// the art branches (seen 2026-12-16 for box014/box019 while
// neighbouring files loaded fine), which left those cards
// picture-less even though the file exists. The same file on
// the same branch is always reachable straight from GitHub,
// so a failed jsDelivr art load retries once against
// raw.githubusercontent.com. Only the exact jsDelivr GitHub
// URL shape is rewritten; every other URL is untouched.
export function artFallbackUrl(src: string): string {
  const match =
    /^https:\/\/cdn\.jsdelivr\.net\/gh\/([^/]+)\/([^/@]+)@([^/]+)\/(.+)$/.exec(
      src,
    );
  if (!match) return src;
  const [, owner, repo, branch, file] = match;
  return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${file}`;
}

let artFallbackInstalled = false;

// One capture-phase listener for every <img> in the game:
// when a hosted art file fails to load (jsDelivr 403 etc.)
// the element retries once from the GitHub-raw mirror above.
// Inside Muse art URLs are same-origin bundle files and
// never match, so this is inert there.
export function installArtFallback(): void {
  if (artFallbackInstalled || typeof document === "undefined") return;
  artFallbackInstalled = true;
  document.addEventListener(
    "error",
    (event) => {
      const el = event.target;
      if (!(el instanceof HTMLImageElement)) return;
      if (el.dataset.ndaArtFallback) return;
      const fallback = artFallbackUrl(el.src);
      if (fallback === el.src) return;
      el.dataset.ndaArtFallback = "1";
      el.src = fallback;
    },
    true,
  );
}
