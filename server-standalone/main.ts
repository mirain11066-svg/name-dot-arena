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
//   - Personal data is per device (2026-12-16): collection,
//     decks, profile, energy, name, avatar, rank and CP live
//     in a database keyed by the device id header
//     (x-nda-device), one save per device, never shared or
//     synced between devices. Only the canonical original
//     card registry, the art-box claims, online matches and
//     score-attack rankings are shared (synced through
//     shared.db before/after every action).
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
import { putObjectStorage } from "../server/src/object-storage";
import * as schema from "../server/src/schema";

const ROOT = join(import.meta.dir, "..");
const DATA_DIR = process.env.DATA_DIR ?? join(ROOT, "data");
const ART_DIR = process.env.ART_DIR ?? join(ROOT, "client", "src", "assets");
const DIST_DIR = join(ROOT, "dist");
mkdirSync(join(DATA_DIR, "blobs"), { recursive: true });

// ---- Databases: one personal save per device + shared ----
// Personal tables (cards, decks, profile, quests, blanks)
// stay in the device database. Shared tables (canonical
// registry, art-box claims, online players/matches, score
// attack) are synced with shared.db around every action:
// first-wins insert-ignore for canonical/box, newer-wins
// for online/score rows.
const migrationDir = join(ROOT, "drizzle");
function openDb(path: string) {
  const sqlite = new Database(path);
  sqlite.exec("PRAGMA journal_mode = WAL;");
  sqlite.exec(
    "CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY, applied_at INTEGER NOT NULL)",
  );
  const applied = new Set(
    (sqlite.query("SELECT name FROM _migrations").all() as { name: string }[]).map((r) => r.name),
  );
  for (const file of readdirSync(migrationDir).filter((f) => f.endsWith(".sql")).sort()) {
    if (applied.has(file)) continue;
    const sql = readFileSync(join(migrationDir, file), "utf8");
    for (const stmt of sql.split("--> statement-breakpoint")) {
      if (stmt.trim()) sqlite.exec(stmt);
    }
    sqlite.query("INSERT INTO _migrations (name, applied_at) VALUES (?, ?)").run(file, Date.now());
  }
  return sqlite;
}
mkdirSync(join(DATA_DIR, "devices"), { recursive: true });
const sharedSqlite = openDb(join(DATA_DIR, "shared.db"));
const deviceDbs = new Map<string, ReturnType<typeof drizzle>>();
const deviceSqlites = new Map<string, Database>();
function deviceDb(deviceId: string) {
  const safe = deviceId.replace(/[^a-zA-Z0-9-]/g, "").slice(0, 64) || "unknown";
  let db = deviceDbs.get(safe);
  if (!db) {
    const sqlite = openDb(join(DATA_DIR, "devices", `${safe}.db`));
    // Random id base for online matches so two devices
    // creating matches locally do not collide when synced.
    try {
      sqlite.exec(
        `INSERT OR IGNORE INTO sqlite_sequence(name, seq) VALUES('online_matches', ${Math.floor(Math.random() * 1e9)})`,
      );
    } catch { /* table may not exist on very old saves */ }
    deviceSqlites.set(safe, sqlite);
    db = drizzle(sqlite, { schema });
    deviceDbs.set(safe, db);
  }
  return { db, sqlite: deviceSqlites.get(safe)! };
}
const SHARED_TABLES: { table: string; pk: string; newer?: string }[] = [
  { table: "canonical_cards", pk: "name_key" },
  { table: "art_box_claims", pk: "box_id" },
  { table: "online_players", pk: "key", newer: "updated_at" },
  { table: "online_matches", pk: "id", newer: "updated_at" },
  { table: "score_attack", pk: "id", newer: "updated_at" },
];
function syncShared(sqlite: Database, direction: "pull" | "push") {
  const [from, to] = direction === "pull" ? [sharedSqlite, sqlite] : [sqlite, sharedSqlite];
  for (const { table, pk, newer } of SHARED_TABLES) {
    try {
      const rows = from.query(`SELECT * FROM ${table}`).all() as Record<string, unknown>[];
      for (const row of rows) {
        const cols = Object.keys(row);
        const placeholders = cols.map(() => "?").join(",");
        const values = cols.map((c) => row[c] as string | number | null);
        if (newer) {
          const existing = to
            .query(`SELECT ${newer} AS u FROM ${table} WHERE ${pk} = ?`)
            .get(row[pk] as string | number) as { u: number } | null;
          if (existing && Number(existing.u) >= Number(row[newer])) continue;
          to.query(
            `INSERT OR REPLACE INTO ${table} (${cols.join(",")}) VALUES (${placeholders})`,
          ).run(...values);
        } else {
          to.query(
            `INSERT OR IGNORE INTO ${table} (${cols.join(",")}) VALUES (${placeholders})`,
          ).run(...values);
        }
      }
    } catch {
      // Table missing on an old save: skip, migrations create it.
    }
  }
}

// ---- ctx shim: the shape the action handlers expect ----
function makeCtx(origin: string, deviceId: string) {
  const { db } = deviceDb(deviceId);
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
    async executePrivileged(
      contract: { name?: string } | unknown,
      args: { fileName?: string },
    ) {
      // Generator credentials: server-side env only, handed
      // to the action that calls the generator APIs. Never
      // sent to the client.
      if ((contract as { name?: string })?.name === "readGeneratorEnv") {
        return {
          cfAccountId: (process.env.CF_ACCOUNT_ID || process.env.CLOUDFLARE_ACCOUNT_ID || "").trim(),
          cfApiToken: (process.env.CF_API_TOKEN || process.env.CLOUDFLARE_API_TOKEN || "").trim(),
          aiHordeApiKey: (process.env.AI_HORDE_API_KEY || "").trim(),
          hfApiToken: (process.env.HF_API_TOKEN || process.env.HUGGINGFACE_API_TOKEN || "").trim(),
        };
      }
      if ((contract as { name?: string })?.name === "putCanonicalArt") {
        const a = args as unknown as {
          key?: string; dataBase64?: string; contentType?: string;
        };
        const key = String(a.key ?? "").replace(/[^a-zA-Z0-9/_.-]/g, "");
        if (!key.startsWith("canonical-art/")) return { url: null };
        const url = await putObjectStorage(
          key,
          Buffer.from(String(a.dataBase64 ?? ""), "base64"),
          String(a.contentType ?? "image/webp"),
        );
        return { url };
      }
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
    "access-control-allow-headers": "content-type, x-nda-token, x-nda-device",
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
  const actionName =
    payload.action === "onlineCreate" ? "onlineJoin" : payload.action;
  const def = (Actions as Record<string, any>)[actionName ?? ""];
  if (!def) return json(req, { ok: false, error: `未対応の操作です: ${payload.action}` }, 404);
  const origin = new URL(req.url).origin;
  try {
    const args = def.request ? def.request.parse(payload.args ?? {}) : payload.args;
    const deviceId = req.headers.get("x-nda-device") ?? "unknown";
    const { sqlite } = deviceDb(deviceId);
    syncShared(sqlite, "pull");
    try {
      const result = await def.handler(makeCtx(origin, deviceId), args);
      syncShared(sqlite, "push");
      return json(req, { ok: true, result });
    } catch (e) {
      syncShared(sqlite, "push");
      throw e;
    }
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
