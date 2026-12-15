// Host-side privileged functions for this space. Action code only
// carries the contract descriptors (imported from
// "@space/privileged"); the implementations here run on the host
// with real filesystem access.

import { readFile } from "node:fs/promises";
import { putObjectStorage } from "./object-storage";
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
  // Second/third free image generators (standalone server):
  // credentials live only in server-side environment
  // variables. Action code cannot read the process global,
  // so the host reads them here and hands them to the one
  // action that calls the generator APIs. They are never
  // committed to GitHub and never sent to the client.
  // Unset variables come back as empty strings and the
  // generator is skipped.
  // Canonical art to external object storage (R2 etc.)
  // when its env vars are set; url=null when unset/failed
  // and the caller keeps the built-in blob storage.
  putCanonicalArt: {
    request: z.object({
      key: z.string(),
      dataBase64: z.string(),
      contentType: z.string(),
    }),
    response: z.object({ url: z.string().nullable() }),
    timeoutMs: 60000,
  },
  readGeneratorEnv: {
    request: z.object({}),
    response: z.object({
      cfAccountId: z.string(),
      cfApiToken: z.string(),
      aiHordeApiKey: z.string(),
      hfApiToken: z.string(),
    }),
    timeoutMs: 10000,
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
  async putCanonicalArt(args) {
    const key = args.key.replace(/[^a-zA-Z0-9/_.-]/g, "");
    if (!key.startsWith("canonical-art/")) return { url: null };
    const url = await putObjectStorage(
      key,
      Buffer.from(args.dataBase64, "base64"),
      args.contentType,
    );
    return { url };
  },
  async readGeneratorEnv() {
    const env = process.env;
    return {
      cfAccountId: (env.CF_ACCOUNT_ID || env.CLOUDFLARE_ACCOUNT_ID || "").trim(),
      cfApiToken: (env.CF_API_TOKEN || env.CLOUDFLARE_API_TOKEN || "").trim(),
      aiHordeApiKey: (env.AI_HORDE_API_KEY || "").trim(),
      hfApiToken: (env.HF_API_TOKEN || env.HUGGINGFACE_API_TOKEN || "").trim(),
    };
  },
});
