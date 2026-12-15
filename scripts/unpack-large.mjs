// Restores source files that are stored gzip+base64 in this
// repository because a single file (client/src/battle.tsx,
// ~4.8MB) exceeds the upload limit of the connector used to
// publish updates from Muse. build-pages.mjs runs this first;
// run it by hand before editing or typechecking locally:
//   bun scripts/unpack-large.mjs

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

const ROOT = join(import.meta.dir, "..");

for (const dir of ["client/src", "server/src"]) {
  const abs = join(ROOT, dir);
  if (!existsSync(abs)) continue;
  for (const entry of readdirSync(abs)) {
    if (!entry.endsWith(".gz.b64")) continue;
    const packed = readFileSync(join(abs, entry), "utf8").replace(/\s/g, "");
    const restored = entry.slice(0, -".gz.b64".length);
    writeFileSync(join(abs, restored), gunzipSync(Buffer.from(packed, "base64")));
    console.log(`unpacked ${dir}/${restored}`);
  }
}
