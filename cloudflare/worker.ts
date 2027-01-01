// Cloudflare Worker server for ネームドットアリーナ.
//
// The GitHub Pages client points public/config.js apiBase at
// this Worker's URL and then talks to it exactly as it talks
// to the standalone Bun server (POST /actions {action,args}).
// It runs the very same action handlers as the Muse space
// (server/src/actions.ts + online.ts), so online versus,
// rank match, the score-attack weekly ranking and the
// canonical original-card registry all work from Pages.
//
//   Workers  this file (CORS, /actions, /blobs, /art)
//   D1       env.DB    — one database for everything:
//             personal tables (cards/profile/decks/…) are
//             created per device with a hashed table prefix
//             (d_<hash>_cards …) so one device = one save,
//             never shared or synced between devices;
//             shared tables (canonical_cards, art_box_claims,
//             online_players, online_matches, score_attack)
//             are single tables everyone shares.
//   R2       env.ART   — generated / canonical / box art
//             bytes (ctx.blobs), served back at /blobs/<key>.
//   Workers AI env.AI  — FLUX illustration generation (the
//             "cloudflare" stage of the generator chain) and
//             the name-intent / original-design inference.
//             No API token is needed: the binding is the
//             credential, and it never reaches GitHub or the
//             client.
//
// Secrets (NDA_API_TOKEN, AI_HORDE_API_KEY, HF_API_TOKEN)
// are set with `wrangler secret put` and live only in
// Cloudflare — never in this repository. See
// cloudflare/README.md for the deploy procedure.
//
// Bundled illustration files (box art etc.) are not in the
// Worker: readBundledArt fetches them from the repository's
// art branches (jsDelivr first, GitHub-raw mirror when
// jsDelivr answers 403 — seen for box014/box019) and caches
// the bytes in R2, so each file is fetched at most once.

import { drizzle } from "drizzle-orm/sqlite-proxy";
import { Actions } from "../server/src/actions";
import * as schema from "../server/src/schema";

// ---- Minimal binding shapes (no workers-types dependency) ----

interface D1Prepared {
  bind(...values: unknown[]): D1Prepared;
  run(): Promise<unknown>;
  raw(): Promise<unknown[][]>;
  first<T>(): Promise<T | null>;
}
interface D1 {
  prepare(sql: string): D1Prepared;
  batch(statements: D1Prepared[]): Promise<unknown[]>;
}
interface R2Object {
  body: ReadableStream;
  httpMetadata?: { contentType?: string };
  arrayBuffer(): Promise<ArrayBuffer>;
}
interface R2 {
  put(
    key: string,
    value: Uint8Array | ArrayBuffer,
    opts?: { httpMetadata?: { contentType?: string } },
  ): Promise<unknown>;
  get(key: string): Promise<R2Object | null>;
  head(key: string): Promise<unknown | null>;
}
interface Ai {
  run(model: string, input: Record<string, unknown>): Promise<unknown>;
}
export interface Env {
  DB: D1;
  // Optional until R2 is enabled on the account (dashboard +
  // payment method): without the binding, art bytes live in
  // the D1 blob_store table instead (see blobPut/blobGet).
  ART?: R2;
  AI?: Ai;
  // Vars (wrangler.toml [vars]) — not secret.
  ALLOWED_ORIGINS?: string;
  ART_REPO?: string; // "owner/repo" holding the art-0/art-1 branches
  AI_TEXT_MODEL?: string;
  AI_IMAGE_MODEL?: string;
  // Secrets (wrangler secret put) — never committed.
  NDA_API_TOKEN?: string;
  AI_HORDE_API_KEY?: string;
  HF_API_TOKEN?: string;
}

const DEFAULT_ORIGINS =
  "https://mirain11066-svg.github.io,https://game16.net"; // nda-surume-server-v1: 無料ゲームnet掲載（iframe/ファイル置き両対応）
const DEFAULT_ART_REPO = "mirain11066-svg/name-dot-arena";
// Same design spec as the Muse space needs a model that
// can actually read a Japanese name and answer the full
// design JSON: the 8B model failed the schema and every
// Pages original silently fell back to the deterministic
// generator. The 70B fp8-fast model designs properly;
// a summon costs roughly 100 neurons of design + intent.
const DEFAULT_TEXT_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
// FLUX.2 klein takes width/height, so the card art is a
// real 5:7 portrait (flux-1-schnell always answers a
// 1024x1024 square, which the card then crops — faces
// cut off at the edges). Schnell stays as the fallback
// when the klein call fails for any reason.
const DEFAULT_IMAGE_MODEL = "@cf/black-forest-labs/flux-2-klein-4b";
const FALLBACK_IMAGE_MODEL = "@cf/black-forest-labs/flux-1-schnell";

// ---- Schema (final state of drizzle/*.sql, server/src/schema.ts) ----
// Personal tables get the per-device prefix; shared tables
// keep their plain names. Keep in sync with schema.ts when a
// table/column is added (new columns also need an
// ensureColumn below for databases created earlier).

const PERSONAL_TABLES = [
  "cards",
  "profile",
  "blank_cards",
  "decks",
  "quest_claims",
] as const;

function personalDdl(p: string): string[] {
  return [
    `CREATE TABLE IF NOT EXISTS "${p}cards" (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL, epithet TEXT NOT NULL, -- nda-sp-same-name-v1
      class_id TEXT NOT NULL, element_id TEXT NOT NULL,
      rarity TEXT NOT NULL,
      level INTEGER NOT NULL DEFAULT 1, exp INTEGER NOT NULL DEFAULT 0,
      hp INTEGER NOT NULL, atk INTEGER NOT NULL,
      intel INTEGER NOT NULL DEFAULT 10,
      def INTEGER NOT NULL, spd INTEGER NOT NULL,
      skill1_name TEXT NOT NULL, skill1_power INTEGER NOT NULL,
      skill1_desc TEXT, skill1_element TEXT,
      skill2_name TEXT NOT NULL, skill2_power INTEGER NOT NULL,
      skill2_desc TEXT, skill2_element TEXT,
      ability_name TEXT, ability_desc TEXT, sub_element_id TEXT,
      appearance TEXT NOT NULL, scene TEXT, art_blob_key TEXT,
      serial_no INTEGER, cert_code TEXT,
      premium INTEGER NOT NULL DEFAULT 0,
      effect_sleeve TEXT,
      atk_boost INTEGER NOT NULL DEFAULT 0,
      def_boost INTEGER NOT NULL DEFAULT 0,
      spd_boost INTEGER NOT NULL DEFAULT 0,
      ai_designed INTEGER NOT NULL DEFAULT 0,
      wins INTEGER NOT NULL DEFAULT 0, losses INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS "${p}cards_serial_no_unique" ON "${p}cards" (serial_no)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS "${p}cards_cert_code_unique" ON "${p}cards" (cert_code)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS "${p}cards_name_mode_unique" ON "${p}cards" (name, (class_id = 'item'))`,
    `CREATE TABLE IF NOT EXISTS "${p}profile" (
      id INTEGER PRIMARY KEY, coins INTEGER NOT NULL DEFAULT 0,
      user_id TEXT,
      rank_rate INTEGER NOT NULL DEFAULT 1200,
      rank_wins INTEGER NOT NULL DEFAULT 0,
      rank_losses INTEGER NOT NULL DEFAULT 0,
      rank_streak INTEGER NOT NULL DEFAULT 0,
      player_name TEXT, avatar_id TEXT,
      summon_energy INTEGER NOT NULL DEFAULT 50, summon_energy_at INTEGER,
      premium_seals INTEGER NOT NULL DEFAULT 0,
      power_fruits INTEGER NOT NULL DEFAULT 0,
      reset_fruits INTEGER NOT NULL DEFAULT 0,
      def_fruits INTEGER NOT NULL DEFAULT 0,
      spd_fruits INTEGER NOT NULL DEFAULT 0,
      heart_sleeves INTEGER NOT NULL DEFAULT 0,
      star_sleeves INTEGER NOT NULL DEFAULT 0,
      sound_sleeves INTEGER NOT NULL DEFAULT 0,
      player_exp INTEGER NOT NULL DEFAULT 0, title_id TEXT)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS "${p}profile_user_id_unique" ON "${p}profile" (user_id)`,
    `CREATE TABLE IF NOT EXISTS "${p}blank_cards" (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rarity TEXT NOT NULL, created_at INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS "${p}decks" (
      id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL,
      card_ids TEXT NOT NULL DEFAULT '[]',
      item_ids TEXT NOT NULL DEFAULT '[]',
      created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS "${p}quest_claims" (
      quest_key TEXT PRIMARY KEY NOT NULL, claimed_at INTEGER NOT NULL)`,
  ];
}

const SHARED_DDL = [
  `CREATE TABLE IF NOT EXISTS online_players (
    key TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL,
    rating INTEGER NOT NULL DEFAULT 1200,
    wins INTEGER NOT NULL DEFAULT 0, losses INTEGER NOT NULL DEFAULT 0,
    streak INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS online_matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT,
    mode TEXT NOT NULL, status TEXT NOT NULL,
    host_key TEXT NOT NULL, guest_key TEXT,
    host_name TEXT NOT NULL, guest_name TEXT,
    host_deck TEXT NOT NULL, guest_deck TEXT,
    round INTEGER NOT NULL DEFAULT 1, phase TEXT NOT NULL DEFAULT 'select',
    state_json TEXT, host_submit_json TEXT, guest_submit_json TEXT,
    playback_json TEXT, playback_round INTEGER NOT NULL DEFAULT 0,
    winner_side TEXT, rank_json TEXT,
    host_seen_at INTEGER NOT NULL, guest_seen_at INTEGER,
    created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS online_matches_code_unique ON online_matches (code)`,
  `CREATE TABLE IF NOT EXISTS art_box_claims (
    box_id TEXT PRIMARY KEY NOT NULL,
    card_name TEXT NOT NULL UNIQUE, claimed_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS canonical_cards (
    name_key TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL,
    card_json TEXT NOT NULL, art_blob_key TEXT, art_hash TEXT,
    source TEXT NOT NULL DEFAULT 'summon', created_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS score_attack (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
    week_key TEXT NOT NULL, player_key TEXT NOT NULL,
    player_name TEXT NOT NULL, score INTEGER NOT NULL DEFAULT 0,
    reward_claimed INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS score_attack_week_player ON score_attack (week_key, player_key)`,
  // Art bytes when the R2 binding is absent (R2 not enabled
  // yet). Base64 text; one canonical picture per name keeps
  // this small. Ignored once ART is bound.
  `CREATE TABLE IF NOT EXISTS friend_players (
    user_id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL,
    avatar_id TEXT, updated_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS friendships (
    from_id TEXT NOT NULL, to_id TEXT NOT NULL,
    status TEXT NOT NULL,
    created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL,
    PRIMARY KEY (from_id, to_id))`,
  `CREATE TABLE IF NOT EXISTS friend_gifts (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
    from_id TEXT NOT NULL, to_id TEXT NOT NULL,
    day_key TEXT NOT NULL, claimed INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS friend_gifts_daily ON friend_gifts (from_id, to_id, day_key)`,
  `CREATE TABLE IF NOT EXISTS friend_challenges (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
    from_id TEXT NOT NULL, to_id TEXT NOT NULL,
    room_code TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending',
    created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)`,
  // マイコレ (nda-mycolle-v1): showcase collections, profile
  // visibility, likes / saves / comments, chest backgrounds.
  `CREATE TABLE IF NOT EXISTS my_collections (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
    owner_id TEXT NOT NULL, name TEXT NOT NULL,
    bg_id TEXT NOT NULL DEFAULT 'castle',
    visibility TEXT NOT NULL DEFAULT 'friend',
    cards_json TEXT NOT NULL DEFAULT '[]',
    created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS my_colle_profile (
    user_id TEXT PRIMARY KEY NOT NULL,
    visibility TEXT NOT NULL DEFAULT 'friend',
    updated_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS my_colle_likes (
    collection_id INTEGER NOT NULL, user_id TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (collection_id, user_id))`,
  `CREATE TABLE IF NOT EXISTS my_colle_saves (
    collection_id INTEGER NOT NULL, user_id TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (collection_id, user_id))`,
  `CREATE TABLE IF NOT EXISTS my_colle_comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
    collection_id INTEGER NOT NULL, user_id TEXT NOT NULL,
    name TEXT NOT NULL, text TEXT NOT NULL,
    created_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS my_colle_bgs (
    user_id TEXT NOT NULL, bg_id TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, bg_id))`,
  // いいねチケット (nda-mycolle-like-ticket-v1): 1マイコレ×
  // 1いいねした人で生涯1枚、受け取りまで数字通知。
  `CREATE TABLE IF NOT EXISTS my_colle_like_tickets (
    collection_id INTEGER NOT NULL, liker_id TEXT NOT NULL,
    owner_id TEXT NOT NULL, claimed INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (collection_id, liker_id))`,
  // トレード (nda-trade-v1): セッション(ランダム/ルーム)と
  // GTS風募集。提示カードは預け方式でスナップショット保持。
  `CREATE TABLE IF NOT EXISTS trade_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT,
    mode TEXT NOT NULL, status TEXT NOT NULL,
    host_key TEXT NOT NULL, guest_key TEXT,
    host_name TEXT NOT NULL, guest_name TEXT,
    host_card_json TEXT, guest_card_json TEXT,
    host_confirm INTEGER NOT NULL DEFAULT 0,
    guest_confirm INTEGER NOT NULL DEFAULT 0,
    host_claimed INTEGER NOT NULL DEFAULT 0,
    guest_claimed INTEGER NOT NULL DEFAULT 0,
    host_seen_at INTEGER NOT NULL, guest_seen_at INTEGER,
    created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS trade_sessions_code_unique ON trade_sessions (code)`,
  `CREATE TABLE IF NOT EXISTS trade_listings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL DEFAULT 'gts',
    status TEXT NOT NULL,
    owner_key TEXT NOT NULL, owner_name TEXT NOT NULL,
    card_json TEXT NOT NULL,
    want_name TEXT, want_rarity TEXT, want_element TEXT,
    want_min_level INTEGER NOT NULL DEFAULT 1,
    fulfiller_key TEXT, fulfiller_name TEXT, fulfiller_card_json TEXT,
    owner_claimed INTEGER NOT NULL DEFAULT 0,
    fulfiller_claimed INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)`,
  // 世界で1枚だけ所有 (nda-world-unique-owner-v1)
  `CREATE TABLE IF NOT EXISTS card_owners (
    card_key TEXT PRIMARY KEY NOT NULL,
    owner_key TEXT NOT NULL, card_name TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'owned',
    source TEXT NOT NULL DEFAULT 'summon',
    created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS card_owner_stats (
    id INTEGER PRIMARY KEY,
    total_copies INTEGER NOT NULL DEFAULT 0,
    unique_cards INTEGER NOT NULL DEFAULT 0,
    duplicate_copies INTEGER NOT NULL DEFAULT 0,
    duplicate_keys INTEGER NOT NULL DEFAULT 0,
    seeded_at INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS blob_store (
    key TEXT PRIMARY KEY NOT NULL, content_type TEXT NOT NULL,
    data_b64 TEXT NOT NULL, updated_at INTEGER NOT NULL)`,
];

// Tables already ensured in this isolate (schema creation is
// idempotent; this only saves the round trips).
const ensured = new Set<string>();


// nda-world-unique-owner-v1: 既存の全端末セーブを一度だけ走査し、
// 各カードの先着所持者を所有者として記録する。既存の重複所持は
// 削除せず、件数だけ card_owner_stats に残す（新規取得だけ止める）。
async function seedCardOwners(env: Env): Promise<void> {
  const done = await env.DB.prepare(
    "SELECT seeded_at FROM card_owner_stats WHERE id = 1",
  ).first().catch(() => null);
  if (done && Number((done as any).seeded_at) > 0) return;
  const tables = await env.DB.prepare(
    "SELECT name FROM sqlite_master WHERE type='table' AND name LIKE 'd\\_%\\_cards' ESCAPE '\\'",
  ).all().catch(() => ({ results: [] as any[] }));
  type Row = { owner: string; name: string; classId: string; appearance: string; createdAt: number };
  const rows: Row[] = [];
  for (const t of (tables as any).results ?? []) {
    const table = String(t.name);
    const prefix = table.slice(0, -"cards".length);
    const got = await env.DB.prepare(
      `SELECT name, class_id, appearance, created_at FROM "${table}"`,
    ).all().catch(() => ({ results: [] as any[] }));
    for (const r of (got as any).results ?? []) {
      rows.push({
        owner: prefix,
        name: String(r.name ?? ""),
        classId: String(r.class_id ?? ""),
        appearance: String(r.appearance ?? "{}"),
        createdAt: Number(r.created_at ?? 0),
      });
    }
  }
  rows.sort((a, b) => a.createdAt - b.createdAt);
  const keyOf = (r: Row): string => {
    let species = "";
    let originalForced = false;
    try {
      const app = JSON.parse(r.appearance);
      species = String(app?.species ?? "");
      originalForced = !!app?.originalForced;
    } catch { /* ignore */ }
    const mode = r.classId === "item" ? "sp" : "monster";
    if (mode === "monster" && species && !originalForced) {
      const base = species === "zzjane-ex" ? "jane-doe" : species.replace(/-ex$/, "");
      return `${mode}:species:${base}`;
    }
    const norm = r.name.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
    return `${mode}:name:${norm}`;
  };
  const seen = new Map<string, number>();
  const stmts: any[] = [];
  const now = Date.now();
  for (const r of rows) {
    const key = keyOf(r);
    seen.set(key, (seen.get(key) ?? 0) + 1);
    if (seen.get(key) === 1) {
      stmts.push(env.DB.prepare(
        "INSERT OR IGNORE INTO card_owners (card_key, owner_key, card_name, status, source, created_at, updated_at) VALUES (?, ?, ?, 'owned', 'backfill', ?, ?)",
      ).bind(key, r.owner, r.name, r.createdAt || now, now));
    }
  }
  let duplicateCopies = 0;
  let duplicateKeys = 0;
  for (const n of seen.values()) {
    if (n > 1) { duplicateKeys += 1; duplicateCopies += n - 1; }
  }
  stmts.push(env.DB.prepare(
    "INSERT OR REPLACE INTO card_owner_stats (id, total_copies, unique_cards, duplicate_copies, duplicate_keys, seeded_at) VALUES (1, ?, ?, ?, ?, ?)",
  ).bind(rows.length, seen.size, duplicateCopies, duplicateKeys, now));
  for (let i = 0; i < stmts.length; i += 50) {
    await env.DB.batch(stmts.slice(i, i + 50));
  }
}

async function ensureSchema(env: Env, prefix: string): Promise<void> {
  const jobs: Promise<unknown>[] = [];
  if (!ensured.has("shared")) {
    ensured.add("shared");
    jobs.push((async () => {
      await env.DB.batch(SHARED_DDL.map((sql) => env.DB.prepare(sql)));
      await seedCardOwners(env).catch(() => undefined); // nda-world-unique-owner-v1
      // フレンド対戦申し込みの在席列 (nda-friend-challenge-v1)
      for (const sql of [
        "ALTER TABLE friend_players ADD COLUMN presence_at INTEGER NOT NULL DEFAULT 0",
        "ALTER TABLE friend_players ADD COLUMN in_battle INTEGER NOT NULL DEFAULT 0",
        "ALTER TABLE friend_players ADD COLUMN level INTEGER NOT NULL DEFAULT 1",
        "ALTER TABLE friend_players ADD COLUMN title_id TEXT",
        // nda-mystery-trade-v1: 募集の種類 (gts / mystery)
        "ALTER TABLE trade_listings ADD COLUMN kind TEXT NOT NULL DEFAULT 'gts'",
      ]) await env.DB.prepare(sql).run().catch(() => undefined);
    })());
  }
  if (!ensured.has(prefix)) {
    ensured.add(prefix);
    jobs.push(
      (async () => {
        await env.DB.batch(
          personalDdl(prefix).map((sql) => env.DB.prepare(sql)),
        );
        // Columns added after a device table was created
        // (SQLite has no ADD COLUMN IF NOT EXISTS; a
        // duplicate-column error just means it is there).
        await env.DB.prepare(
          `ALTER TABLE "${prefix}cards" ADD COLUMN ai_designed INTEGER NOT NULL DEFAULT 0`,
        )
          .run()
          .catch(() => undefined);
        // プレイヤーレベル・称号 (nda-player-level-v1)
        for (const sql of [
          `ALTER TABLE "${prefix}profile" ADD COLUMN player_exp INTEGER NOT NULL DEFAULT 0`,
          `ALTER TABLE "${prefix}profile" ADD COLUMN title_id TEXT`,
          `ALTER TABLE "${prefix}profile" ADD COLUMN power_fruits INTEGER NOT NULL DEFAULT 0`,
          `ALTER TABLE "${prefix}profile" ADD COLUMN reset_fruits INTEGER NOT NULL DEFAULT 0`,
          `ALTER TABLE "${prefix}profile" ADD COLUMN def_fruits INTEGER NOT NULL DEFAULT 0`,
          `ALTER TABLE "${prefix}profile" ADD COLUMN spd_fruits INTEGER NOT NULL DEFAULT 0`,
          `ALTER TABLE "${prefix}cards" ADD COLUMN atk_boost INTEGER NOT NULL DEFAULT 0`,
          `ALTER TABLE "${prefix}cards" ADD COLUMN def_boost INTEGER NOT NULL DEFAULT 0`,
          `ALTER TABLE "${prefix}cards" ADD COLUMN spd_boost INTEGER NOT NULL DEFAULT 0`,
          // エフェクトスリーブ (nda-effect-sleeve-v1)
          `ALTER TABLE "${prefix}cards" ADD COLUMN effect_sleeve TEXT`,
          `ALTER TABLE "${prefix}profile" ADD COLUMN heart_sleeves INTEGER NOT NULL DEFAULT 0`,
          `ALTER TABLE "${prefix}profile" ADD COLUMN star_sleeves INTEGER NOT NULL DEFAULT 0`,
          // nda-sound-sleeve-v1: サウンドエフェクトスリーブ所持数
          `ALTER TABLE "${prefix}profile" ADD COLUMN sound_sleeves INTEGER NOT NULL DEFAULT 0`,
          // 英霊のしずく (nda-eirei-shizuku-v1)
          `ALTER TABLE "${prefix}profile" ADD COLUMN eirei_drops INTEGER NOT NULL DEFAULT 0`,
          // 虹色の大結晶 (nda-rainbow-crystal-v1)
          `ALTER TABLE "${prefix}profile" ADD COLUMN rainbow_crystals INTEGER NOT NULL DEFAULT 0`,
        ]) await env.DB.prepare(sql).run().catch(() => undefined);
        // nda-sp-same-name-v1: 旧cards表の name UNIQUE を外し、
        // モンスターとSPの同名共存を許す（名前+SPかどうかで一意）。
        try {
          const row = await env.DB.prepare(
            "SELECT sql FROM sqlite_master WHERE type='table' AND name=?",
          ).bind(`${prefix}cards`).first();
          const ddl = String((row as any)?.sql ?? "");
          if (/name\s+TEXT\s+NOT\s+NULL\s+UNIQUE/i.test(ddl)) {
            const cols = "id,name,epithet,class_id,element_id,rarity,level,exp,hp,atk,intel,def,spd,skill1_name,skill1_power,skill1_desc,skill1_element,skill2_name,skill2_power,skill2_desc,skill2_element,ability_name,ability_desc,sub_element_id,appearance,scene,art_blob_key,serial_no,cert_code,premium,effect_sleeve,atk_boost,def_boost,spd_boost,ai_designed,wins,losses,created_at";
            await env.DB.batch([
              env.DB.prepare(`DROP TABLE IF EXISTS "${prefix}cards_spname_new"`),
              env.DB.prepare(`CREATE TABLE "${prefix}cards_spname_new" (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL, epithet TEXT NOT NULL,
                class_id TEXT NOT NULL, element_id TEXT NOT NULL,
                rarity TEXT NOT NULL,
                level INTEGER NOT NULL DEFAULT 1, exp INTEGER NOT NULL DEFAULT 0,
                hp INTEGER NOT NULL, atk INTEGER NOT NULL,
                intel INTEGER NOT NULL DEFAULT 10,
                def INTEGER NOT NULL, spd INTEGER NOT NULL,
                skill1_name TEXT NOT NULL, skill1_power INTEGER NOT NULL,
                skill1_desc TEXT, skill1_element TEXT,
                skill2_name TEXT NOT NULL, skill2_power INTEGER NOT NULL,
                skill2_desc TEXT, skill2_element TEXT,
                ability_name TEXT, ability_desc TEXT, sub_element_id TEXT,
                appearance TEXT NOT NULL, scene TEXT, art_blob_key TEXT,
                serial_no INTEGER, cert_code TEXT,
                premium INTEGER NOT NULL DEFAULT 0,
                effect_sleeve TEXT,
                atk_boost INTEGER NOT NULL DEFAULT 0,
                def_boost INTEGER NOT NULL DEFAULT 0,
                spd_boost INTEGER NOT NULL DEFAULT 0,
                ai_designed INTEGER NOT NULL DEFAULT 0,
                wins INTEGER NOT NULL DEFAULT 0, losses INTEGER NOT NULL DEFAULT 0,
                created_at INTEGER NOT NULL)`),
              env.DB.prepare(`INSERT INTO "${prefix}cards_spname_new" (${cols}) SELECT ${cols} FROM "${prefix}cards"`),
              env.DB.prepare(`DROP TABLE "${prefix}cards"`),
              env.DB.prepare(`ALTER TABLE "${prefix}cards_spname_new" RENAME TO "${prefix}cards"`),
              env.DB.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS "${prefix}cards_serial_no_unique" ON "${prefix}cards" (serial_no)`),
              env.DB.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS "${prefix}cards_cert_code_unique" ON "${prefix}cards" (cert_code)`),
              env.DB.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS "${prefix}cards_name_mode_unique" ON "${prefix}cards" (name, (class_id = 'item'))`),
            ]);
          }
        } catch { /* 移行失敗時は旧表のまま（召喚は従来どおり） */ }
      })(),
    );
  }
  await Promise.all(jobs);
}

// Drizzle quotes every table name ("cards", "cards"."id"),
// so personal tables are redirected to this device's copies
// by exact quoted-name replacement. Shared tables and column
// names pass through untouched.
function rewriteSql(sql: string, prefix: string): string {
  let out = sql;
  for (const table of PERSONAL_TABLES) {
    out = out.split(`"${table}"`).join(`"${prefix}${table}"`);
  }
  return out;
}

async function devicePrefix(deviceId: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(deviceId || "unknown"),
  );
  const hex = [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `d_${hex.slice(0, 16)}_`;
}

function makeDb(env: Env, prefix: string) {
  return drizzle(
    async (sql, params, method) => {
      const stmt = env.DB.prepare(rewriteSql(sql, prefix)).bind(
        ...params.map((v) =>
          v === undefined ? null : typeof v === "boolean" ? (v ? 1 : 0) : v,
        ),
      );
      if (method === "run") {
        await stmt.run();
        return { rows: [] };
      }
      const rows = await stmt.raw();
      // sqlite-proxy "get" expects the single row itself.
      if (method === "get") return { rows: (rows[0] ?? undefined) as never };
      return { rows };
    },
    { schema },
  );
}

// ---- Bundled art (box pictures etc.) from the art branches ----

function artShard(file: string): number {
  let sum = 0;
  for (let i = 0; i < file.length; i++) sum += file.charCodeAt(i);
  return sum % 2;
}

function base64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

function unbase64(text: string): Uint8Array {
  return Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
}

// Art byte storage: R2 when bound, D1 blob_store otherwise,
// so the game runs before R2 is enabled on the account and
// switches over by just adding the binding + redeploying.
async function blobPut(
  env: Env,
  key: string,
  bytes: Uint8Array,
  contentType: string,
): Promise<void> {
  if (env.ART) {
    await env.ART.put(key, bytes, { httpMetadata: { contentType } });
    return;
  }
  await env.DB.prepare(
    `INSERT INTO blob_store (key, content_type, data_b64, updated_at)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(key) DO UPDATE SET content_type = excluded.content_type,
       data_b64 = excluded.data_b64, updated_at = excluded.updated_at`,
  )
    .bind(key, contentType, base64(bytes), Date.now())
    .run();
}

async function blobGet(
  env: Env,
  key: string,
): Promise<{ bytes: Uint8Array; contentType: string } | null> {
  if (env.ART) {
    const object = await env.ART.get(key);
    if (!object) return null;
    return {
      bytes: new Uint8Array(await object.arrayBuffer()),
      contentType: object.httpMetadata?.contentType ?? "application/octet-stream",
    };
  }
  const row = await env.DB.prepare(
    "SELECT content_type, data_b64 FROM blob_store WHERE key = ?",
  )
    .bind(key)
    .first<{ content_type: string; data_b64: string }>();
  if (!row) return null;
  return { bytes: unbase64(row.data_b64), contentType: row.content_type };
}

async function readBundledArt(
  env: Env,
  fileName: string,
): Promise<{ dataBase64: string; contentType: string }> {
  const name = fileName.split("/").pop() ?? "";
  if (!/^[a-z0-9-]+-art\.webp$/.test(name)) {
    throw new Error("許可されていないイラストファイルです");
  }
  const cacheKey = `bundled-art/${name}`;
  const cached = await blobGet(env, cacheKey);
  if (cached) {
    return { dataBase64: base64(cached.bytes), contentType: "image/webp" };
  }
  const repo = (env.ART_REPO || DEFAULT_ART_REPO).trim();
  const shard = artShard(name);
  // jsDelivr first (CDN), GitHub-raw mirror second: jsDelivr
  // has answered 403 for individual files that exist
  // (box014/box019, 2026-12-16) while raw served them fine.
  const urls = [
    `https://cdn.jsdelivr.net/gh/${repo}@art-${shard}/${name}`,
    `https://raw.githubusercontent.com/${repo}/art-${shard}/${name}`,
  ];
  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const bytes = new Uint8Array(await res.arrayBuffer());
      const isWebp =
        bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[8] === 0x57;
      if (!isWebp || bytes.length < 1_000) continue;
      await blobPut(env, cacheKey, bytes, "image/webp");
      return { dataBase64: base64(bytes), contentType: "image/webp" };
    } catch {
      // Try the mirror.
    }
  }
  throw new Error("イラストファイルがありません");
}

// ---- ctx: the shape the action handlers expect ----

function makeCtx(env: Env, origin: string, prefix: string) {
  const db = makeDb(env, prefix);
  // The primary generation stage must answer clientGenerate
  // (the device calls Pollinations itself, spreading its
  // per-IP limit across players), so generate_media refuses
  // until the cloudflare stage has asked for the generator
  // env — that is the signal the Workers AI binding may be
  // spent. See generateArtViaCloudflare in actions.ts.
  let aiStageArmed = false;
  return {
    // nda-world-unique-owner-v1: このセーブの所有者キー
    ownerKey: prefix,
    db: () => db,
    blobs: {
      async put(
        key: string,
        bytes: Uint8Array,
        opts?: { contentType?: string },
      ) {
        await blobPut(
          env,
          key,
          bytes,
          opts?.contentType ?? "application/octet-stream",
        );
      },
      async getUrl(key: string) {
        return `${origin}/blobs/${key}`;
      },
    },
    inference: {
      // Name-intent reading / original-card design on Workers
      // AI. The caller validates with its zod schema; any
      // failure throws and the action falls back to the
      // deterministic generator, exactly as outside Muse.
      async complete(
        prompt: string,
        opts: { schema: { parse(value: unknown): unknown }; timeout_secs?: number },
      ): Promise<unknown> {
        if (!env.AI) throw new Error("Workers AI is not bound");
        const model = env.AI_TEXT_MODEL || DEFAULT_TEXT_MODEL;
        const run = env.AI.run(model, {
          messages: [
            {
              role: "system",
              content:
                "You answer with a single JSON object only. No prose, no code fence.",
            },
            { role: "user", content: prompt },
          ],
          max_tokens: 1536,
          temperature: 0.65,
        });
        const timeoutMs = (opts.timeout_secs ?? 20) * 1000;
        const result = (await Promise.race([
          run,
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("inference timeout")), timeoutMs),
          ),
        ])) as { response?: unknown };
        const text =
          typeof result?.response === "string"
            ? result.response
            : JSON.stringify(result?.response ?? "");
        const start = text.indexOf("{");
        const end = text.lastIndexOf("}");
        if (start < 0 || end <= start) throw new Error("inference: no JSON");
        return opts.schema.parse(JSON.parse(text.slice(start, end + 1)));
      },
    },
    tool: {
      async generate_media(prompt: string): Promise<{ blobKey: string }> {
        if (!aiStageArmed || !env.AI) {
          throw new Error("AI illustration is only available inside Muse");
        }
        const model = env.AI_IMAGE_MODEL || DEFAULT_IMAGE_MODEL;
        // Portrait card art (5:7) with the whole character
        // inside the frame, matching the Muse generation
        // spec; flux-1-schnell ignores dimensions and always
        // answers square, so it is only the fallback.
        const runImage = async (
          m: string,
          input: Record<string, unknown>,
        ): Promise<string | null> => {
          try {
            const r = (await env.AI!.run(m, input)) as { image?: string };
            return r?.image ?? null;
          } catch {
            return null;
          }
        };
        // FLUX.2 klein only accepts multipart form input
        // through the binding (a plain object throws and we
        // silently fell back to square flux-1-schnell, which
        // ignores the prompt far more). Build the form the
        // documented way, then fall back to the object form.
        const runKlein = async (): Promise<string | null> => {
          try {
            const form = new FormData();
            form.append("prompt", prompt.slice(0, 2048));
            form.append("width", "768");
            form.append("height", "1075");
            const formResponse = new Response(form);
            const r = (await env.AI!.run(model, {
              multipart: {
                body: formResponse.body,
                contentType: formResponse.headers.get("content-type"),
              },
            })) as { image?: string };
            return r?.image ?? null;
          } catch {
            return null;
          }
        };
        const image =
          (await runKlein()) ??
          (await runImage(model, {
            prompt: prompt.slice(0, 2048),
            width: 768,
            height: 1075,
          })) ??
          (model !== FALLBACK_IMAGE_MODEL
            ? await runImage(FALLBACK_IMAGE_MODEL, {
                prompt: prompt.slice(0, 2048),
                steps: 8,
              })
            : null);
        if (!image) throw new Error("Workers AI returned no picture");
        const result = { image };
        const bytes = Uint8Array.from(atob(result.image), (c) =>
          c.charCodeAt(0),
        );
        // Same quality floor as every other generator route.
        const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8;
        const isPng = bytes[0] === 0x89 && bytes[1] === 0x50;
        if (bytes.length < 20_000 || (!isJpeg && !isPng)) {
          throw new Error("Workers AI picture below quality floor");
        }
        const digest = await crypto.subtle.digest(
          "SHA-256",
          bytes as unknown as ArrayBuffer,
        );
        const hash = [...new Uint8Array(digest)]
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("")
          .slice(0, 24);
        // generated-art/*.jpg marks a raw free-service picture
        // the client dot-finishes (artNeedsDot), like the
        // Pollinations / REST-Cloudflare routes.
        const key = `generated-art/cf-${hash}.jpg`;
        await blobPut(env, key, bytes, "image/jpeg");
        return { blobKey: key };
      },
    },
    async executePrivileged(
      contract: { name?: string } | unknown,
      args: Record<string, string>,
    ): Promise<unknown> {
      const name = (contract as { name?: string })?.name;
      if (name === "readGeneratorEnv") {
        aiStageArmed = true;
        return {
          // Marker: generate through the AI binding, no
          // account id / token anywhere (see actions.ts).
          cfAccountId: env.AI ? "workers-ai-binding" : "",
          cfApiToken: "",
          aiHordeApiKey: (env.AI_HORDE_API_KEY ?? "").trim(),
          hfApiToken: (env.HF_API_TOKEN ?? "").trim(),
        };
      }
      if (name === "putCanonicalArt") {
        const key = String(args.key ?? "").replace(/[^a-zA-Z0-9/_.-]/g, "");
        if (!key.startsWith("canonical-art/")) return { url: null };
        const bytes = Uint8Array.from(atob(String(args.dataBase64 ?? "")), (c) =>
          c.charCodeAt(0),
        );
        await blobPut(
          env,
          key,
          bytes,
          String(args.contentType ?? "image/webp"),
        );
        // Served by this Worker at /blobs/<key>; returning the
        // plain key (url null) keeps artKeyUrl on that path.
        return { url: null };
      }
      // readBundledArt
      return readBundledArt(env, String(args.fileName ?? ""));
    },
    invalidateQueries() {},
    spaceDir: "",
  };
}

// ---- HTTP surface (same as server-standalone/main.ts) ----

function allowedOrigins(env: Env): Set<string> {
  return new Set(
    (env.ALLOWED_ORIGINS ?? DEFAULT_ORIGINS)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  );
}

function corsHeaders(req: Request, env: Env): Record<string, string> {
  const origin = req.headers.get("origin") ?? "";
  if (!allowedOrigins(env).has(origin)) return {};
  return {
    "access-control-allow-origin": origin,
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type, x-nda-token, x-nda-device",
    vary: "origin",
  };
}

function json(
  req: Request,
  env: Env,
  body: unknown,
  status = 200,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", ...corsHeaders(req, env) },
  });
}

async function handleAction(req: Request, env: Env): Promise<Response> {
  if (env.NDA_API_TOKEN && req.headers.get("x-nda-token") !== env.NDA_API_TOKEN) {
    return json(req, env, { ok: false, error: "認証が必要です" }, 401);
  }
  let payload: { action?: string; args?: unknown };
  try {
    payload = (await req.json()) as typeof payload;
  } catch {
    return json(req, env, { ok: false, error: "リクエストが正しくありません" }, 400);
  }
  const actionName =
    payload.action === "onlineCreate" ? "onlineJoin" : payload.action;
  const def = (
    Actions as Record<
      string,
      | {
          request?: { parse(value: unknown): unknown };
          handler(ctx: unknown, args: unknown): Promise<unknown>;
        }
      | undefined
    >
  )[actionName ?? ""];
  if (!def) {
    return json(
      req,
      env,
      { ok: false, error: `未対応の操作です: ${payload.action}` },
      404,
    );
  }
  try {
    const args = def.request
      ? def.request.parse(payload.args ?? {})
      : payload.args;
    const deviceId = req.headers.get("x-nda-device") ?? "unknown";
    const prefix = await devicePrefix(deviceId);
    await ensureSchema(env, prefix);
    const origin = new URL(req.url).origin;
    const result = await def.handler(makeCtx(env, origin, prefix), args);
    return json(req, env, { ok: true, result });
  } catch (e) {
    const message = e instanceof Error ? e.message : "サーバーエラー";
    return json(req, env, { ok: false, error: message }, 400);
  }
}

async function serveBlob(
  req: Request,
  env: Env,
  key: string,
): Promise<Response> {
  const object = await blobGet(env, key);
  if (!object) return json(req, env, { ok: false, error: "not found" }, 404);
  return new Response(object.bytes as unknown as BodyInit, {
    headers: {
      "content-type": object.contentType,
      // Art bytes under a key never change (canonical art is
      // content-hashed, box art is fixed per name).
      "cache-control": "public, max-age=31536000, immutable",
      "x-content-type-options": "nosniff",
      ...corsHeaders(req, env),
    },
  });
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders(req, env) });
    }
    if (url.pathname === "/health") {
      return json(req, env, {
        ok: true,
        game: "name-dot-arena",
        runtime: "cloudflare-workers",
        ai: !!env.AI,
        r2: !!env.ART,
      });
    }
    if (url.pathname === "/actions" && req.method === "POST") {
      return handleAction(req, env);
    }
    if (url.pathname.startsWith("/blobs/")) {
      return serveBlob(req, env, decodeURIComponent(url.pathname.slice(7)));
    }
    // Bundled art file by name, cached in R2 after the first
    // fetch (jsDelivr -> GitHub-raw fallback inside).
    if (url.pathname.startsWith("/art/")) {
      const file = decodeURIComponent(url.pathname.slice(5));
      try {
        const art = await readBundledArt(env, file);
        const bytes = Uint8Array.from(atob(art.dataBase64), (c) =>
          c.charCodeAt(0),
        );
        return new Response(bytes, {
          headers: {
            "content-type": art.contentType,
            "cache-control": "public, max-age=31536000, immutable",
            "x-content-type-options": "nosniff",
            ...corsHeaders(req, env),
          },
        });
      } catch {
        return json(req, env, { ok: false, error: "not found" }, 404);
      }
    }
    return json(req, env, {
      ok: true,
      game: "name-dot-arena",
      hint: "POST /actions",
    });
  },
};
