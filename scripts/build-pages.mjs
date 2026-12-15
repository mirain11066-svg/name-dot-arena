// Builds the game for GitHub Pages (dist/).
//
//   bun install && bun scripts/build-pages.mjs
//
// The card illustrations / audio (~1.7GB) are NOT in this
// repository — GitHub Pages sites are capped at 1GB and the
// files could not be uploaded through the connector at all.
// Asset imports therefore become plain relative URLs
// ("art/<file>"), resolved at runtime:
//   - if dist/art/ holds the files (the Pages workflow unpacks
//     an optional art-pack release asset there, or you copy
//     client/src/assets in yourself), they just work;
//   - or point config.js artBase at wherever the art lives
//     (e.g. the free server's /art/);
//   - with neither, cards show their frame without a picture
//     and the game is still fully playable.

import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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
    // Illustrations & audio: URL strings, files served from art/.
    build.onResolve({ filter: /\.(webp|png|jpe?g|gif|mp3|ogg|wav)$/ }, (args) => ({
      path: args.path,
      namespace: "nda-asset",
    }));
    build.onLoad({ filter: /.*/, namespace: "nda-asset" }, (args) => ({
      contents: `export default ${JSON.stringify(`art/${basename(args.path)}`)};`,
      loader: "js",
    }));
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

// Art/audio files that ARE in the repo checkout (added by hand
// or unpacked by the workflow into client/src/assets) ship too.
const assetsDir = join(ROOT, "client/src/assets");
if (existsSync(assetsDir)) {
  cpSync(assetsDir, join(DIST, "art"), {
    recursive: true,
    filter: (src) => !src.endsWith(".json"),
  });
}

for (const out of result.outputs) {
  console.log(`built ${basename(out.path)} ${(out.size / 1024 / 1024).toFixed(1)}MB`);
}
console.log("dist/ ready for GitHub Pages");
