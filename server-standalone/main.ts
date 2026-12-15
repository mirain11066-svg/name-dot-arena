// Standalone server for ネームドットアリーナ outside Muse:
// hosts the save data and online versus on any free host that
// runs Bun (Render / Fly.io / Koyeb / a home machine…).
//
// It runs the exact same action handlers as the Muse space
// (server/src/actions.ts + online.ts) against a local SQLite
// file, so the GitHub Pages client only needs config.js
// apiBase pointed here. Differences from Muse, by design:
//   - No AI name-reading / AI card design (those are Muse
//     channels): summoning falls back to the deterministic
//     generator, fixed characters resolve as-is. The card
//     illustration is still a real generated picture: the
//     action handlers fall back to the free Pollinations
//     image service and store the bytes (see
//     generateAndStoreArt in server/src/actions.ts), and the
//     client reveal waits for it to complete.
//   - One shared save (one profile / collection), exactly like
//     the shared Muse space. Online players are still told
//     apart by their device token.
//   - Browser access is restricted by CORS to the owner's
//     GitHub Pages origin (plus localhost for development), so
//     other websites cannot read or modify the save from a
//     player's browser. Set ALLOWED_ORIGINS (comma-separated)
//     to change that. There is still no per-player login —
//     anyone who knows the URL can play and share the save,
//     like the shared Muse space; set NDA_API_TOKEN and the
//     matching apiToken in config.js to require a shared
//     token on every action call, or put the host's access
//     control in front of it.
//
// Env: PORT (default 8787), DATA_DIR (default ./data),
//      ART_DIR (default ./client/src/assets) for /art files,
//      ALLOWED_ORIGINS, NDA_API_TOKEN (optional).

import { Database } from "bun:sqlite";
import { drizzle } from "drizzle-orm/bun-sqlite";
import { existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { basename, join, normalize } from "node:path";
import { Actions } from "../server/src/actions";
import * as schema from "../server/src/schema";

const ROOT = join(import.meta.dir, "..");
const DATA_DIR = process.env.DATA_DIR ?? join(ROOT, "data");
const ART_DIR = process.env.ART_DIR ?? join(ROOT, "client", "src", "assets");
const DIST_DIR = join(ROOT, "dist");
mkdirSync(join(DATA_DIR, "blobs"), { recursive: true });

// ---- Database: same schema + migrations as the Muse space ----
const sqlite = new Database(join(DATA_DIR, "app.db"));
sqlite.exec("PRAGMA journal_mode = WAL;");
sqlite.exec(
  "CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY, applied_at INTEGER NOT NULL)",
);
const applied = new Set(
  (sqlite.query("SELECT name FROM _migrations").all() as { name: string }[]).map((r) => r.name),
);
const migrationDir = join(ROOT, "drizzle");
for (const file of readdirSync(migrationDir).filter((f) => f.endsWith(".sql")).sort()) {
  if (applied.has(file)) continue;
  const sql = readFileSync(join(migrationDir, file), "utf8");
  for (const stmt of sql.split("--> statement-breakpoint")) {
    if (stmt.trim()) sqlite.exec(stmt);
  }
  sqlite.query("INSERT INTO _migrations (name, applied_at) VALUES (?, ?)").run(file, Date.now());
  console.log(`migration applied: ${file}`);
}
const db = drizzle(sqlite, { schema });

// ---- ctx shim: the shape the action handlers expect ----
function makeCtx(origin: string) {
  return {
    db: () => db,
    blobs: {
      async put(key: string, bytes: Uint8Array, _opts?: { contentType?: string }) {
        const path = join(DATA_DIR, "blobs", normalize(key).replace(/^(\.\.[/\\])+/, ""));
        mkdirSync(join(path, ".."), { recursive: true });
        await Bun.write(path, bytes);
      },
      async getUrl(key: string) {
        return `${origin}/blobs/${key}`;
      },
    },
    inference: {
      async complete(): Promise<never> {
        throw new Error("AI inference is only available inside Muse");
      },
    },
    tool: {
      async generate_media(): Promise<never> {
        throw new Error("AI illustration is only available inside Muse");
      },
    },
    async executePrivileged(_contract: unknown, args: { fileName?: string }) {
      const name = basename(args?.fileName ?? "");
      if (!/^[a-z0-9-]+-art\.webp$/.test(name)) throw new Error("許可されていないイラストファイルです");
      const path = join(ART_DIR, name);
      if (!existsSync(path)) throw new Error("イラストファイルがありません");
      return {
        dataBase64: Buffer.from(readFileSync(path)).toString("base64"),
        contentType: "image/webp",
      };
    },
    invalidateQueries() {},
    spaceDir: ROOT,
  };
}

// Only the owner's Pages site (and localhost in development)
// may call this server from a browser; other websites get no
// CORS grant and cannot read or modify the shared save.
const ALLOWED_ORIGINS = new Set(
  (process.env.ALLOWED_ORIGINS ??
    "https://mirain11066-svg.github.io,http://localhost:8787,http://127.0.0.1:8787")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
);
const API_TOKEN = process.env.NDA_API_TOKEN ?? "";

function corsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("origin") ?? "";
  if (!ALLOWED_ORIGINS.has(origin)) return {};
  return {
    "access-control-allow-origin": origin,
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type, x-nda-token",
    vary: "origin",
  };
}

function json(req: Request, body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", ...corsHeaders(req) },
  });
}

async function handleAction(req: Request): Promise<Response> {
  if (API_TOKEN && req.headers.get("x-nda-token") !== API_TOKEN) {
    return json(req, { ok: false, error: "認証が必要です" }, 401);
  }
  let payload: { action?: string; args?: unknown };
  try {
    payload = (await req.json()) as typeof payload;
  } catch {
    return json(req, { ok: false, error: "リクエストが正しくありません" }, 400);
  }
  const def = (Actions as Record<string, any>)[payload.action ?? ""];
  if (!def) return json(req, { ok: false, error: `未対応の操作です: ${payload.action}` }, 404);
  const origin = new URL(req.url).origin;
  try {
    const args = def.request ? def.request.parse(payload.args ?? {}) : payload.args;
    const result = await def.handler(makeCtx(origin), args);
    return json(req, { ok: true, result });
  } catch (e) {
    const message = e instanceof Error ? e.message : "サーバーエラー";
    return json(req, { ok: false, error: message }, 400);
  }
}

function serveFile(req: Request, baseDir: string, rel: string): Response | null {
  const path = join(baseDir, normalize(rel).replace(/^(\.\.[/\\])+/, ""));
  if (!path.startsWith(baseDir) || !existsSync(path)) return null;
  return new Response(Bun.file(path), { headers: corsHeaders(req) });
}

const port = Number(process.env.PORT ?? 8787);
Bun.serve({
  port,
  async fetch(req) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders(req) });
    if (url.pathname === "/health") return json(req, { ok: true, game: "name-dot-arena" });
    if (url.pathname === "/actions" && req.method === "POST") return handleAction(req);
    if (url.pathname.startsWith("/blobs/")) {
      return serveFile(req, join(DATA_DIR, "blobs"), url.pathname.slice("/blobs/".length)) ??
        json(req, { ok: false, error: "not found" }, 404);
    }
    if (url.pathname.startsWith("/art/")) {
      return serveFile(req, ART_DIR, url.pathname.slice("/art/".length)) ??
        json(req, { ok: false, error: "not found" }, 404);
    }
    // The built game itself, when dist/ exists next to the server
    // (one free host can then serve everything, no Pages needed).
    if (existsSync(DIST_DIR)) {
      const rel = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
      return serveFile(req, DIST_DIR, rel) ?? serveFile(req, DIST_DIR, "index.html") ??
        json(req, { ok: false, error: "not found" }, 404);
    }
    return json(req, { ok: true, game: "name-dot-arena", hint: "POST /actions" });
  },
});

console.log(`ネームドットアリーナ server: http://localhost:${port} (data: ${DATA_DIR})`);
