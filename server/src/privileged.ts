// Host-side privileged functions for this space. Action code only
// carries the contract descriptors (imported from
// "@space/privileged"); the implementations here run on the host
// with real filesystem access.

import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import {
definePrivilegedContracts,
definePrivilegedHandlers,
z,
} from "@hatch/space-sdk";

export const privileged = definePrivilegedContracts({
  // Reads one of the game's bundled illustration files
  // (client/src/assets/<species>-art.webp) so a fixed character's
  // dedicated art can also be served to the client as the card's
  // artUrl, not only painted from the client bundle.
  readBundledArt: {
    request: z.object({ spaceDir: z.string(), fileName: z.string() }),
    response: z.object({ dataBase64: z.string(), contentType: z.string() }),
    timeoutMs: 30000,
  },
});

export const privilegedHandlers = definePrivilegedHandlers(privileged, {
  async readBundledArt(args) {
    // Only ever a bare bundled-art file name: no path traversal
    // out of the assets folder is possible through this contract.
    const name = basename(args.fileName);
    if (!/^[a-z0-9-]+-art\.webp$/.test(name)) {
      throw new Error("許可されていないイラストファイルです");
    }
    const bytes = await readFile(
      join(args.spaceDir, "client", "src", "assets", name),
    );
    return {
      dataBase64: Buffer.from(bytes).toString("base64"),
      contentType: "image/webp",
    };
  },
});
