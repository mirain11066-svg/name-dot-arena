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

import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import tailwind from "bun-plugin-tailwind";

// Restore any gzip+base64-packed large source files first.
await import("./unpack-large.mjs");

const ROOT = join(import.meta.dir, "..");
const DIST = join(ROOT, "dist");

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
    build.onResolve({ filter: /\.(webp|png|jpe?g|gif|mp3|ogg|wav)$/ }, (args) => ({
      path: args.path,
      namespace: "nda-asset",
    }));
    build.onLoad({ filter: /.*/, namespace: "nda-asset" }, (args) => {
      const file = basename(args.path);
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
  naming: "[name].[ext]",
  plugins: [aliasPlugin, tailwind],
  define: { "process.env.NODE_ENV": '"production"' },
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

// index.html: same shell as the Muse space, plus config.js
// (apiBase / artBase) loaded before the bundle.
let html = readFileSync(join(ROOT, "client/index.html"), "utf8");
html = html
  .replace('<script src="./src/main.tsx" type="module"></script>', "")
  .replace(
    "</head>",
    '    <link rel="stylesheet" href="./main.css" />\n  </head>',
  )
  .replace(
    "</body>",
    '    <script src="./config.js"></script>\n    <script src="./main.js" type="module"></script>\n  </body>',
  );
writeFileSync(join(DIST, "index.html"), html);
cpSync(join(ROOT, "public/config.js"), join(DIST, "config.js"));

// Art/audio is deliberately NOT copied into dist/: it is served
// from the art branches via jsDelivr (config.js artBase), which
// keeps the Pages site far under the 1GB cap.

for (const out of result.outputs) {
  console.log(`built ${basename(out.path)} ${(out.size / 1024 / 1024).toFixed(1)}MB`);
}
console.log("dist/ ready for GitHub Pages");
