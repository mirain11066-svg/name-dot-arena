// Builds the game for GitHub Pages (dist/).
//
//   bun install && bun scripts/build-pages.mjs
//
// The card illustrations / audio (~1.7GB) are NOT part of the
// Pages site — GitHub Pages sites are capped at 1GB. They live
// apart, on this repository's art-0 / art-1 branches (filled by
// the Pages workflow from the art pack, see art-pack.json),
// and are served by the free jsDelivr CDN. Asset imports
// therefore become runtime URLs resolved from config.js
// artBase (loaded before the bundle); "%s" in artBase is the
// file's shard number. With no artBase they fall back to a
// relative "art/<file>" (e.g. the standalone server's /art).

import { createHash } from "node:crypto";
import {
  cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync,
} from "node:fs";
import { basename, join } from "node:path";
import tailwind from "bun-plugin-tailwind";

// Restore any gzip+base64-packed large source files first.
await import("./unpack-large.mjs");

const ROOT = join(import.meta.dir, "..");
const DIST = join(ROOT, "dist");

// Embedded UI art: embedded-art/<name>.<ext>.b64 in the repo
// (the snapshot push only carries UTF-8 text, so binaries
// travel base64-encoded, like battle.tsx.gz.b64). Keyed by
// file stem so an import of avatar-m50.png resolves to the
// embedded avatar-m50.webp.
const EMBEDDED_DIR = join(ROOT, "embedded-art");
const EMBEDDED_ART = new Map();
// Files too large for one snapshot push (the menu BGM mp3,
// 2026-12-17) travel split as <name>.<ext>.b64.part1/.part2/…
// and are reassembled at decode time below.
const EMBEDDED_PARTS = new Map();
if (existsSync(EMBEDDED_DIR)) {
  for (const entry of readdirSync(EMBEDDED_DIR)) {
    const part = entry.match(/^(.+)\.b64\.part(\d+)$/);
    if (part) {
      const file = part[1];
      if (!EMBEDDED_PARTS.has(file)) EMBEDDED_PARTS.set(file, []);
      EMBEDDED_PARTS.get(file).push([Number(part[2]), entry]);
      EMBEDDED_ART.set(file.replace(/\.[^.]+$/, ""), file);
      continue;
    }
    if (!entry.endsWith(".b64")) continue;
    // nda-hero-ab-v1: 旧130種アバター素材は同梱しない（参照も削除済み）。
    if (/^avatar-(m|f|mon)\d+\.webp\.b64$/.test(entry)) continue;
    const file = entry.slice(0, -".b64".length);
    EMBEDDED_ART.set(file.replace(/\.[^.]+$/, ""), file);
  }
}

const aliasPlugin = {
  name: "nda-standalone",
  setup(build) {
    const shims = {
      "@hatch/space-sdk": "shims/space-sdk.ts",
      "@hatch/space-sdk/client": "shims/space-sdk-client.ts",
      "@hatch/space-sdk/fields": "shims/space-sdk-fields.ts",
      "@space/privileged": "shims/privileged.ts",
    };
    for (const [spec, file] of Object.entries(shims)) {
      build.onResolve({ filter: new RegExp(`^${spec.replace(/[/]/g, "\\/")}$`) }, () => ({
        path: join(ROOT, file),
      }));
    }
    // Illustrations & audio: resolve against config.js artBase
    // at runtime. The shard function must match artShard in
    // client/src/nda-config.ts and scripts/art-pack.mjs in the
    // Muse space (sum of char codes % 2).
    //
    // Exception: files in embedded-art/ (base64 text in the
    // repo, decoded into dist/embedded-art/ below) ship with
    // the Pages site itself. This covers UI art added after
    // the current art pack was issued — the avatar types
    // m31-m50 / f31-f50 (2026-12-16) — without re-issuing the
    // ~1.7GB pack or touching the art-0 / art-1 branches.
    // Card art and audio still come from artBase / jsDelivr.
    build.onResolve({ filter: /\.(webp|png|jpe?g|gif|mp3|ogg|wav)$/ }, (args) => {
      // CSS url(./embedded-art/...) references ship as-is: the
      // decoded files land in dist/embedded-art/ next to
      // main.css, so the relative URL already resolves. Routing
      // them through the JS asset namespace breaks the CSS build
      // ("Cannot import a .js file into a CSS file").
      if (args.importer && args.importer.endsWith(".css")) {
        return { path: args.path, external: true };
      }
      return { path: args.path, namespace: "nda-asset" };
    });
    build.onLoad({ filter: /.*/, namespace: "nda-asset" }, (args) => {
      const file = basename(args.path);
      const embedded = EMBEDDED_ART.get(file.replace(/\.[^.]+$/, ""));
      if (embedded) {
        return {
          contents: `export default ${JSON.stringify(`./embedded-art/${embedded}`)};`,
          loader: "js",
        };
      }
      let sum = 0;
      for (let i = 0; i < file.length; i++) sum += file.charCodeAt(i);
      const shard = sum % 2;
      return {
        contents:
          `const b = (typeof window !== "undefined" && window.__NDA_CONFIG__ && window.__NDA_CONFIG__.artBase) || "";` +
          `export default b ? b.replace("%s", ${JSON.stringify(String(shard))}).replace(/\\/?$/, "/") + ${JSON.stringify(file)} : ${JSON.stringify(`art/${file}`)};`,
        loader: "js",
      };
    });
  },
};

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

const result = await Bun.build({
  entrypoints: [join(ROOT, "client/src/main.tsx")],
  outdir: DIST,
  target: "browser",
  minify: true,
  splitting: true, // nda-iframe-boot-v1 後読み分割で起動軽量化
  naming: { entry: "[name].[ext]", chunk: "chunk-[hash].[ext]" },
  plugins: [aliasPlugin, tailwind],
  define: { "process.env.NODE_ENV": '"production"' },
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

cpSync(join(ROOT, "public/config.js"), join(DIST, "config.js"));
// nda-pwa-v1: ホーム画面に追加してアプリ化するための manifest / SW。
cpSync(join(ROOT, "public/manifest.webmanifest"), join(DIST, "manifest.webmanifest"));
cpSync(join(ROOT, "public/sw.js"), join(DIST, "sw.js"));
// nda-seo-v1: 検索エンジン向け robots.txt / sitemap.xml を dist へ
cpSync(join(ROOT, "public/robots.txt"), join(DIST, "robots.txt"));
cpSync(join(ROOT, "public/sitemap.xml"), join(DIST, "sitemap.xml"));

// Cache busting (2026-12-17): GitHub Pages serves everything
// with Cache-Control: max-age=600 and cannot set headers, so
// unversioned main.js/main.css meant browsers kept showing the
// previous build for up to 10 minutes after every deploy
// ("反映されてない"). Stamp asset URLs with a content hash so
// a fresh index always pulls fresh assets, and publish
// version.json so the client can detect a stale cached index
// at startup and reload itself once (see client/src/main.tsx).
const buildId = createHash("sha256")
  .update(readFileSync(join(DIST, "main.js")))
  .update(readFileSync(join(DIST, "main.css")))
  .update(readFileSync(join(DIST, "config.js")))
  .digest("hex")
  .slice(0, 12);
writeFileSync(join(DIST, "version.json"), JSON.stringify({ build: buildId }) + "\n");

// index.html: same shell as the Muse space, plus config.js
// (apiBase / artBase) loaded before the bundle.
let html = readFileSync(join(ROOT, "client/index.html"), "utf8");
html = html
  .replace('<script src="./src/main.tsx" type="module"></script>', "")
  .replace(
    "</head>",
    `    <meta name="nda-build" content="${buildId}" />\n` +
      `    <link rel="preload" as="style" href="./main.css?v=${buildId}" onload="this.onload=null;this.rel=\'stylesheet\'" />\n    <noscript><link rel="stylesheet" href="./main.css?v=${buildId}" /></noscript>\n  </head>`,
  )
  .replace(
    "</body>",
    `    <script>window.__NDA_BUILD__=${JSON.stringify(buildId)};</script>\n` +
      `    <script src="./config.js?v=${buildId}"></script>\n` +
      `    <script src="./main.js?v=${buildId}" type="module"></script>\n  </body>`,
  );
writeFileSync(join(DIST, "index.html"), html);
console.log(`build id ${buildId} (version.json + ?v= asset URLs)`);

// nda-chunk-archive-v1 (2026-12-28): 公開前に開いていた旧タブの
// バトル／降臨が「読み込みに失敗」になる根本対策。chunk 名は
// 内容ハッシュで公開のたびに変わり、旧 chunk は Pages から
// 消えるため、旧タブが押した瞬間に import 先が 404 になる。
// 自動回復コードは旧タブには入っていないので、回復任せでは
// 直らない。そこで公開時に「今 live の世代」の chunk 一式を
// dist へ残し、前世代のタブでも import がそのまま成功する
// ようにする (次回公開ではその世代が前世代として残り、
// 常に現行＋前世代の2世代が配信される)。live が取れない
// 時は警告だけ出して公開自体は止めない。
if (!process.env.NDA_SKIP_CHUNK_ARCHIVE) {
  try {
    const LIVE = "https://mirain11066-svg.github.io/name-dot-arena/";
    const getText = async (url) => {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw new Error(`${url} -> ${r.status}`);
      return await r.text();
    };
    const liveVersion = JSON.parse(await getText(`${LIVE}version.json?t=${Date.now()}`));
    if (liveVersion?.build && liveVersion.build !== buildId) {
      const seen = new Set();
      const queue = [];
      const scan = (text) => {
        for (const m of text.matchAll(/chunk-[a-z0-9]+\.js/g)) {
          if (!seen.has(m[0])) { seen.add(m[0]); queue.push(m[0]); }
        }
      };
      scan(await getText(`${LIVE}main.js?v=${liveVersion.build}`));
      let archived = 0;
      let archivedBytes = 0;
      const CAP = 48 * 1024 * 1024;
      while (queue.length) {
        const name = queue.shift();
        const dest = join(DIST, name);
        if (existsSync(dest)) continue; // 現行世代と同一内容
        const r = await fetch(`${LIVE}${name}`, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) { console.warn(`chunk archive: skip ${name} (${r.status})`); continue; }
        const buf = Buffer.from(await r.arrayBuffer());
        if (archivedBytes + buf.length > CAP) { console.warn("chunk archive: cap reached"); break; }
        writeFileSync(dest, buf);
        archived++;
        archivedBytes += buf.length;
        scan(buf.toString("utf8"));
      }
      console.log(`chunk archive: kept ${archived} previous-generation chunks (${(archivedBytes / 1024 / 1024).toFixed(1)}MB) from build ${liveVersion.build}`);
    } else {
      console.log("chunk archive: live is already this build, nothing to keep");
    }
  } catch (e) {
    console.warn(`chunk archive: skipped (${e?.message ?? e})`);
  }
}

// Decode the embedded UI art into dist/embedded-art/ (see
// EMBEDDED_ART above). Everything else stays on artBase.
if (EMBEDDED_ART.size) {
  mkdirSync(join(DIST, "embedded-art"), { recursive: true });
  for (const file of EMBEDDED_ART.values()) {
    const parts = EMBEDDED_PARTS.get(file);
    const b64 = parts
      ? parts
          .sort((a, b) => a[0] - b[0])
          .map(([, entry]) => readFileSync(join(EMBEDDED_DIR, entry), "utf8"))
          .join("")
      : readFileSync(join(EMBEDDED_DIR, `${file}.b64`), "utf8");
    writeFileSync(join(DIST, "embedded-art", file), Buffer.from(b64, "base64"));
  }
  console.log(`embedded art: ${EMBEDDED_ART.size} files -> dist/embedded-art/`);
}

// Art/audio is deliberately NOT copied into dist/: it is served
// from the art branches via jsDelivr (config.js artBase), which
// keeps the Pages site far under the 1GB cap.

for (const out of result.outputs) {
  console.log(`built ${basename(out.path)} ${(out.size / 1024 / 1024).toFixed(1)}MB`);
}
console.log("dist/ ready for GitHub Pages");
