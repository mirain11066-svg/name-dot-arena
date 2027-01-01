// トレード (nda-trade-v1, 2026-12-29 未來指示):
// オンラインでカードを自由にトレードできる。3導線:
//   ①トレード相手を探す (ランダムマッチ)
//   ②ルームを作って探す (コード合流)
//   ③カードを公開して募集 (GTS風: 公開＋欲しい条件、
//     条件に合うカードを出した人と成立)
// 安全性: 提示カードは預ける方式 (エスクロー)。提示した
// 時点で自分のコレクションから外れ、スナップショット
// (Lv/EXP/ドーピング/プレミアム/スリーブ/EX姿) が共有
// テーブルに残る。双方提示＋双方合意で初めて成立し、
// 成立は条件付き更新で一度だけ。受け取り・返却も
// claimed フラグで一度だけ (同名所持時は合体して消えない)。
// 無料枠内: 一覧は上限付き、募集は1人5件まで、期限切れは
// 自動で expired にして返却可能にする。

import { defineAction, z, type Ctx } from "@hatch/space-sdk";
import { and, asc, desc, eq, ne, or } from "drizzle-orm";
import * as schema from "./schema";
import { stripCardTextFields } from "./card-core";
import { escrowCardOwnership, transferCardOwnershipToMe } from "./ownership"; // nda-world-unique-owner-v1

const tokenSchema = z.string().min(16).max(128);
const nameSchema = z.string().trim().min(1).max(16);
const raritySchema = z.enum(["normal", "rare", "sr", "ultra", "legend", "lr"]);

type CardRow = typeof schema.cards.$inferSelect;
type SessionRow = typeof schema.tradeSessions.$inferSelect;
type ListingRow = typeof schema.tradeListings.$inferSelect;

// Full individual snapshot of a deposited card.
type Snapshot = {
  name: string; epithet: string; classId: string; elementId: string;
  rarity: string; level: number; exp: number;
  hp: number; atk: number; intel: number; def: number; spd: number;
  skill1Name: string; skill1Power: number; skill1Desc: string | null;
  skill1Element: string | null;
  skill2Name: string; skill2Power: number; skill2Desc: string | null;
  skill2Element: string | null;
  abilityName: string | null; abilityDesc: string | null;
  subElementId: string | null; appearance: string; scene: string | null;
  artBlobKey: string | null; premium: number; effectSleeve: string | null;
  atkBoost: number; defBoost: number; spdBoost: number;
  aiDesigned: number; wins: number; losses: number;
};

function snapshotOf(row: CardRow): Snapshot {
  const { id: _id, serialNo: _s, certCode: _c, createdAt: _t, ...rest } = row;
  return stripCardTextFields(rest as unknown as Record<string, unknown>) as unknown as Snapshot; // nda-internal-text-strip-v1
}
function parseSnapshot(json: string | null): Snapshot | null {
  if (!json) return null;
  try { return stripCardTextFields(JSON.parse(json) as Record<string, unknown>) as unknown as Snapshot; } catch { return null; }
}

async function hashToken(token: string): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest(
    "SHA-256", new TextEncoder().encode(`nda-online:${token}`),
  );
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const SESSION_TTL_MS = 30 * 60 * 1000;
const LISTING_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_LISTINGS = 5;

// Deposit: remove the card from my collection (and decks) and
// return its snapshot. From here the shared table owns it.
async function depositCard(ctx: Ctx, cardId: number): Promise<Snapshot> {
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, cardId)).limit(1);
  const row = rows[0];
  if (!row) throw new Error("そのカードが見つからない");
  const snap = snapshotOf(row);
  await escrowCardOwnership(ctx, row); // nda-world-unique-owner-v1 預け中は再取得で複製させない
  await db.delete(schema.cards).where(eq(schema.cards.id, cardId));
  const decks = await db.select().from(schema.decks);
  for (const deck of decks) {
    const cardIds = (JSON.parse(deck.cardIds) as number[]).filter((i) => i !== cardId);
    const itemIds = (JSON.parse(deck.itemIds) as number[]).filter((i) => i !== cardId);
    if (cardIds.length !== (JSON.parse(deck.cardIds) as number[]).length ||
        itemIds.length !== (JSON.parse(deck.itemIds) as number[]).length) {
      await db.update(schema.decks)
        .set({ cardIds: JSON.stringify(cardIds), itemIds: JSON.stringify(itemIds), updatedAt: new Date() })
        .where(eq(schema.decks.id, deck.id));
    }
  }
  return snap;
}

function speciesOf(snap: Snapshot): string {
  try { return (JSON.parse(snap.appearance) as { species?: string }).species ?? ""; }
  catch { return ""; }
}

// Give a snapshot into my collection. Same-name already owned
// (collection is unique by name): merge the individual values
// (level/exp/boosts/premium/sleeve, EX form wins) instead of
// losing either card. Idempotent for claim retries.
async function receiveCard(ctx: Ctx, snap: Snapshot): Promise<void> {
  // nda-world-unique-owner-v1: 成立受取・返却とも所有権を受け取った
  // 人へ移す（既存重複の先着が第三者の場合は奪わない）。
  await transferCardOwnershipToMe(ctx, snap, "trade");
  const db = ctx.db<typeof schema>();
  // nda-same-name-reward-v1: 同名モンスター/SPを混ぜない。
  // 受け取る側と同じclassId区分（SPか否か）の行だけ合体対象。
  const rows = await db.select().from(schema.cards).where(eq(schema.cards.name, snap.name));
  const existing = rows.find((r) => (r.classId === "item") === (snap.classId === "item"));
  if (!existing) {
    await db.insert(schema.cards).values({
      ...snap,
      rarity: (raritySchema.safeParse(snap.rarity).success ? snap.rarity : "normal") as CardRow["rarity"],
    });
    return;
  }
  const exFormOf = (a: string) => { try { return !!(JSON.parse(a) as { exForm?: boolean }).exForm; } catch { return false; } };
  const exWins = (speciesOf(snap).endsWith("-ex") || exFormOf(snap.appearance))
    && !(speciesOf(snapshotOf(existing)).endsWith("-ex") || exFormOf(existing.appearance));
  await db.update(schema.cards).set({
    ...(exWins ? {
      epithet: snap.epithet, classId: snap.classId, elementId: snap.elementId,
      rarity: (raritySchema.safeParse(snap.rarity).success ? snap.rarity : existing.rarity) as CardRow["rarity"],
      hp: snap.hp, atk: snap.atk, intel: snap.intel, def: snap.def, spd: snap.spd,
      skill1Name: snap.skill1Name, skill1Power: snap.skill1Power, skill1Desc: snap.skill1Desc,
      skill1Element: snap.skill1Element, skill2Name: snap.skill2Name, skill2Power: snap.skill2Power,
      skill2Desc: snap.skill2Desc, skill2Element: snap.skill2Element,
      abilityName: snap.abilityName, abilityDesc: snap.abilityDesc,
      subElementId: snap.subElementId, appearance: snap.appearance, scene: snap.scene,
      artBlobKey: snap.artBlobKey ?? existing.artBlobKey,
    } : {}),
    level: Math.max(existing.level, snap.level),
    exp: Math.max(existing.exp, snap.exp),
    atkBoost: Math.max(existing.atkBoost, snap.atkBoost),
    defBoost: Math.max(existing.defBoost, snap.defBoost),
    spdBoost: Math.max(existing.spdBoost, snap.spdBoost),
    premium: Math.max(existing.premium, snap.premium),
    effectSleeve: existing.effectSleeve ?? snap.effectSleeve,
    wins: Math.max(existing.wins, snap.wins),
    losses: Math.max(existing.losses, snap.losses),
  }).where(eq(schema.cards.id, existing.id));
}

// ---- Views (fighter-shaped so the client CardTile can draw) ----
const cardViewSchema = z.object({
  name: z.string(), epithet: z.string(), classId: z.string(),
  elementId: z.string(), subElementId: z.string().nullable(),
  rarity: raritySchema, level: z.number(), exp: z.number(),
  hp: z.number(), atk: z.number(), def: z.number(), spd: z.number(),
  atkBoost: z.number(), defBoost: z.number(), spdBoost: z.number(),
  skill1Name: z.string(), skill1Power: z.number(), skill1Desc: z.string().nullable(),
  skill1Element: z.string(), skill2Name: z.string(), skill2Power: z.number(),
  skill2Desc: z.string().nullable(), skill2Element: z.string(),
  abilityName: z.string().nullable(), abilityDesc: z.string().nullable(),
  appearance: z.record(z.string(), z.unknown()),
  scene: z.record(z.string(), z.unknown()),
  artUrl: z.string().nullable(), premium: z.boolean(),
  effectSleeve: z.enum(["heart", "star", "sound"]).nullable(),
  wins: z.number(), losses: z.number(),
});
type CardView = z.infer<typeof cardViewSchema>;

async function cardView(ctx: Ctx, snap: Snapshot | null): Promise<CardView | null> {
  if (!snap) return null;
  let appearance: Record<string, unknown> = {};
  let scene: Record<string, unknown> = {};
  try { appearance = JSON.parse(snap.appearance) as Record<string, unknown>; } catch { /* keep */ }
  try { scene = snap.scene ? JSON.parse(snap.scene) as Record<string, unknown> : {}; } catch { /* keep */ }
  let artUrl: string | null = null;
  if (snap.artBlobKey) {
    try { artUrl = await ctx.blobs.getUrl(snap.artBlobKey); } catch { artUrl = null; }
  }
  return {
    name: snap.name, epithet: snap.epithet, classId: snap.classId,
    elementId: snap.elementId, subElementId: snap.subElementId,
    rarity: raritySchema.safeParse(snap.rarity).success ? snap.rarity as CardView["rarity"] : "normal",
    level: snap.level, exp: snap.exp, hp: snap.hp, atk: snap.atk, def: snap.def, spd: snap.spd,
    atkBoost: snap.atkBoost, defBoost: snap.defBoost, spdBoost: snap.spdBoost,
    skill1Name: snap.skill1Name, skill1Power: snap.skill1Power, skill1Desc: snap.skill1Desc,
    skill1Element: snap.skill1Element ?? snap.elementId,
    skill2Name: snap.skill2Name, skill2Power: snap.skill2Power, skill2Desc: snap.skill2Desc,
    skill2Element: snap.skill2Element ?? snap.elementId,
    abilityName: snap.abilityName, abilityDesc: snap.abilityDesc,
    appearance, scene, artUrl, premium: snap.premium === 1,
    effectSleeve: snap.effectSleeve === "heart" || snap.effectSleeve === "star" || snap.effectSleeve === "sound"
      ? snap.effectSleeve : null,
    wins: snap.wins, losses: snap.losses,
  };
}

const sessionViewSchema = z.object({
  id: z.number(), code: z.string().nullable(),
  mode: z.enum(["random", "room"]),
  status: z.enum(["waiting", "active", "completed", "cancelled", "expired"]),
  youAre: z.enum(["host", "guest"]),
  yourName: z.string(), opponentName: z.string().nullable(),
  yourCard: cardViewSchema.nullable(), opponentCard: cardViewSchema.nullable(),
  yourConfirm: z.boolean(), opponentConfirm: z.boolean(),
  yourClaimed: z.boolean(), opponentSeenAgoSec: z.number().nullable(),
});
type SessionView = z.infer<typeof sessionViewSchema>;

async function sessionView(ctx: Ctx, row: SessionRow, key: string): Promise<SessionView> {
  const host = row.hostKey === key;
  const oppSeen = host ? row.guestSeenAt : row.hostSeenAt;
  return {
    id: row.id, code: row.code, mode: row.mode, status: row.status,
    youAre: host ? "host" : "guest",
    yourName: host ? row.hostName : (row.guestName ?? ""),
    opponentName: host ? row.guestName : row.hostName,
    yourCard: await cardView(ctx, parseSnapshot(host ? row.hostCardJson : row.guestCardJson)),
    opponentCard: await cardView(ctx, parseSnapshot(host ? row.guestCardJson : row.hostCardJson)),
    yourConfirm: (host ? row.hostConfirm : row.guestConfirm) === 1,
    opponentConfirm: (host ? row.guestConfirm : row.hostConfirm) === 1,
    yourClaimed: (host ? row.hostClaimed : row.guestClaimed) === 1,
    opponentSeenAgoSec: oppSeen ? Math.max(0, Math.round((Date.now() - oppSeen) / 1000)) : null,
  };
}

const listingViewSchema = z.object({
  id: z.number(),
  kind: z.enum(["gts", "mystery"]), // nda-mystery-trade-v1
  status: z.enum(["open", "completed", "cancelled", "expired"]),
  mine: z.boolean(), ownerName: z.string(),
  card: cardViewSchema,
  wantName: z.string().nullable(), wantRarity: z.string().nullable(),
  wantElement: z.string().nullable(), wantMinLevel: z.number(),
  fulfillerName: z.string().nullable(),
  fulfillerCard: cardViewSchema.nullable(),
  yourClaimed: z.boolean(), createdAt: z.number(),
});
type ListingView = z.infer<typeof listingViewSchema>;

async function listingView(ctx: Ctx, row: ListingRow, key: string): Promise<ListingView> {
  const mine = row.ownerKey === key;
  const card = await cardView(ctx, parseSnapshot(row.cardJson));
  return {
    id: row.id, kind: row.kind ?? "gts", status: row.status, mine, ownerName: row.ownerName,
    card: card!, wantName: row.wantName, wantRarity: row.wantRarity,
    wantElement: row.wantElement, wantMinLevel: row.wantMinLevel,
    fulfillerName: row.fulfillerName,
    fulfillerCard: await cardView(ctx, parseSnapshot(row.fulfillerCardJson)),
    yourClaimed: (mine ? row.ownerClaimed : row.fulfillerClaimed) === 1,
    createdAt: row.createdAt.getTime(),
  };
}

async function expireStale(ctx: Ctx): Promise<void> {
  const db = ctx.db<typeof schema>();
  const now = Date.now();
  const sessions = await db.select().from(schema.tradeSessions)
    .where(or(eq(schema.tradeSessions.status, "waiting"), eq(schema.tradeSessions.status, "active")))
    .orderBy(asc(schema.tradeSessions.id)).limit(100);
  for (const s of sessions) {
    if (now - s.updatedAt.getTime() > SESSION_TTL_MS) {
      await db.update(schema.tradeSessions)
        .set({ status: "expired", updatedAt: new Date() })
        .where(and(eq(schema.tradeSessions.id, s.id), eq(schema.tradeSessions.status, s.status)));
    }
  }
  const listings = await db.select().from(schema.tradeListings)
    .where(eq(schema.tradeListings.status, "open"))
    .orderBy(asc(schema.tradeListings.id)).limit(100);
  for (const l of listings) {
    if (now - l.createdAt.getTime() > LISTING_TTL_MS) {
      await db.update(schema.tradeListings)
        .set({ status: "expired", updatedAt: new Date() })
        .where(and(eq(schema.tradeListings.id, l.id), eq(schema.tradeListings.status, "open")));
    }
  }
}

async function myLiveSession(ctx: Ctx, key: string): Promise<SessionRow | null> {
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.tradeSessions)
    .where(or(eq(schema.tradeSessions.hostKey, key), eq(schema.tradeSessions.guestKey, key)))
    .orderBy(desc(schema.tradeSessions.id)).limit(10);
  // Live = waiting/active, or finished with my card still unclaimed.
  return rows.find((r) => {
    const claimed = (r.hostKey === key ? r.hostClaimed : r.guestClaimed) === 1;
    const hasCard = !!(r.hostKey === key ? r.hostCardJson : r.guestCardJson);
    if (r.status === "waiting" || r.status === "active") return true;
    return hasCard && !claimed;
  }) ?? null;
}

function newRoomCode(): string {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  globalThis.crypto.getRandomValues(bytes);
  return [...bytes].map((b) => alphabet[b % alphabet.length]).join("");
}

const claimResponse = z.object({ claimed: z.boolean(), cardName: z.string().nullable() });

export const tradeActions = {
  // Current session + my listings (incl. unclaimed finished ones).
  tradeState: defineAction({
    description: "トレードの現在状態: 進行中セッションと自分の募集一覧。",
    request: z.object({ token: tokenSchema, name: nameSchema }),
    response: z.object({
      session: sessionViewSchema.nullable(),
      listings: z.array(listingViewSchema),
    }),
    async handler(ctx, args) {
      const key = await hashToken(args.token);
      await expireStale(ctx);
      const db = ctx.db<typeof schema>();
      const session = await myLiveSession(ctx, key);
      const rows = await db.select().from(schema.tradeListings)
        .where(or(eq(schema.tradeListings.ownerKey, key), eq(schema.tradeListings.fulfillerKey, key)))
        .orderBy(desc(schema.tradeListings.id)).limit(20);
      const listings: ListingView[] = [];
      for (const r of rows) {
        const mine = r.ownerKey === key;
        const claimed = (mine ? r.ownerClaimed : r.fulfillerClaimed) === 1;
        if (r.status !== "open" && claimed) continue;
        listings.push(await listingView(ctx, r, key));
      }
      return { session: session ? await sessionView(ctx, session, key) : null, listings };
    },
  }),

  // ① ランダムマッチ: deposit my card and pair with a waiter,
  // or wait with the card deposited.
  tradeMatch: defineAction({
    description: "トレード相手を探す（ランダムマッチ）。提示カードを預けて相手と組む。",
    request: z.object({ token: tokenSchema, name: nameSchema, cardId: z.number().int().positive() }),
    response: sessionViewSchema,
    async handler(ctx, args): Promise<SessionView> {
      const key = await hashToken(args.token);
      await expireStale(ctx);
      const existing = await myLiveSession(ctx, key);
      if (existing && (existing.status === "waiting" || existing.status === "active")) {
        return sessionView(ctx, existing, key);
      }
      const db = ctx.db<typeof schema>();
      const snap = await depositCard(ctx, args.cardId);
      const now = Date.now();
      const waiting = await db.select().from(schema.tradeSessions)
        .where(and(
          eq(schema.tradeSessions.mode, "random"),
          eq(schema.tradeSessions.status, "waiting"),
          ne(schema.tradeSessions.hostKey, key),
        ))
        .orderBy(asc(schema.tradeSessions.id)).limit(20);
      for (const room of waiting) {
        if (now - room.hostSeenAt > 120 * 1000) continue;
        const joined = await db.update(schema.tradeSessions).set({
          status: "active", guestKey: key, guestName: args.name,
          guestCardJson: JSON.stringify(snap), guestSeenAt: now, updatedAt: new Date(),
        }).where(and(
          eq(schema.tradeSessions.id, room.id),
          eq(schema.tradeSessions.status, "waiting"),
        )).returning();
        if (joined[0]) return sessionView(ctx, joined[0], key);
      }
      const inserted = await db.insert(schema.tradeSessions).values({
        mode: "random", status: "waiting", hostKey: key, hostName: args.name,
        hostCardJson: JSON.stringify(snap), hostSeenAt: now,
      }).returning();
      return sessionView(ctx, inserted[0]!, key);
    },
  }),

  // ② ルームを作る (nda-trade-room-code-set-v1, 2026-12-29
  // 未來指示「ルーム作る時はルームコード設定する前提で」):
  // コードは作成者が設定する。相手はそのコードで入る。
  tradeRoomCreate: defineAction({
    description: "設定したコードでトレードルームを作る。",
    request: z.object({
      token: tokenSchema, name: nameSchema,
      code: z.string().trim().min(4).max(12).regex(/^[A-Za-z0-9-]+$/),
    }),
    response: sessionViewSchema,
    async handler(ctx, args): Promise<SessionView> {
      const key = await hashToken(args.token);
      const code = args.code.toUpperCase();
      await expireStale(ctx);
      const existing = await myLiveSession(ctx, key);
      if (existing && (existing.status === "waiting" || existing.status === "active")) {
        if (existing.code === code) return sessionView(ctx, existing, key);
        throw new Error("今のトレードを先に終わらせてね");
      }
      const db = ctx.db<typeof schema>();
      const clash = await db.select().from(schema.tradeSessions)
        .where(eq(schema.tradeSessions.code, code)).limit(1);
      if (clash[0]) {
        const r = clash[0];
        const settled = r.status !== "waiting" && r.status !== "active" &&
          (!r.hostCardJson || r.hostClaimed === 1) &&
          (!r.guestCardJson || r.guestClaimed === 1);
        if (!settled) throw new Error("そのコードは使われている。別のコードにしてね");
        await db.delete(schema.tradeSessions).where(eq(schema.tradeSessions.id, r.id));
      }
      try {
        const inserted = await db.insert(schema.tradeSessions).values({
          code, mode: "room", status: "waiting",
          hostKey: key, hostName: args.name, hostSeenAt: Date.now(),
        }).returning();
        return sessionView(ctx, inserted[0]!, key);
      } catch {
        throw new Error("そのコードは使われている。別のコードにしてね");
      }
    },
  }),

  tradeRoomJoin: defineAction({
    description: "コードでトレードルームに入る。",
    request: z.object({ token: tokenSchema, name: nameSchema, code: z.string().trim().min(4).max(12) }),
    response: sessionViewSchema,
    async handler(ctx, args): Promise<SessionView> {
      const key = await hashToken(args.token);
      await expireStale(ctx);
      const existing = await myLiveSession(ctx, key);
      if (existing && (existing.status === "waiting" || existing.status === "active")) {
        if (existing.code === args.code.toUpperCase()) return sessionView(ctx, existing, key);
        throw new Error("今のトレードを先に終わらせてね");
      }
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.tradeSessions)
        .where(eq(schema.tradeSessions.code, args.code.toUpperCase())).limit(1);
      const room = rows[0];
      if (!room) throw new Error("そのコードのルームがない");
      if (room.hostKey === key) throw new Error("自分のルームには入れない");
      if (room.status !== "waiting") throw new Error("そのルームはもう始まっている");
      const joined = await db.update(schema.tradeSessions).set({
        status: "active", guestKey: key, guestName: args.name,
        guestSeenAt: Date.now(), updatedAt: new Date(),
      }).where(and(
        eq(schema.tradeSessions.id, room.id),
        eq(schema.tradeSessions.status, "waiting"),
      )).returning();
      if (!joined[0]) throw new Error("そのルームはもう始まっている");
      return sessionView(ctx, joined[0], key);
    },
  }),

  tradePoll: defineAction({
    description: "トレードセッションの状態を見る（生存確認つき）。",
    request: z.object({ token: tokenSchema, sessionId: z.number().int().positive() }),
    response: sessionViewSchema,
    async handler(ctx, args): Promise<SessionView> {
      const key = await hashToken(args.token);
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.tradeSessions)
        .where(eq(schema.tradeSessions.id, args.sessionId)).limit(1);
      const row = rows[0];
      if (!row || (row.hostKey !== key && row.guestKey !== key)) throw new Error("トレードが見つからない");
      if (row.status === "waiting" || row.status === "active") {
        const host = row.hostKey === key;
        const updated = await db.update(schema.tradeSessions).set({
          ...(host ? { hostSeenAt: Date.now() } : { guestSeenAt: Date.now() }),
          updatedAt: new Date(),
        }).where(eq(schema.tradeSessions.id, row.id)).returning();
        return sessionView(ctx, updated[0] ?? row, key);
      }
      return sessionView(ctx, row, key);
    },
  }),

  // Offer / change / withdraw my card in a session. Changing
  // returns the previous deposit and resets both confirms.
  tradeOffer: defineAction({
    description: "セッションで出すカードを決める・変える・下げる。",
    request: z.object({
      token: tokenSchema, sessionId: z.number().int().positive(),
      cardId: z.number().int().positive().nullable(),
    }),
    response: sessionViewSchema,
    async handler(ctx, args): Promise<SessionView> {
      const key = await hashToken(args.token);
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.tradeSessions)
        .where(eq(schema.tradeSessions.id, args.sessionId)).limit(1);
      const row = rows[0];
      if (!row || (row.hostKey !== key && row.guestKey !== key)) throw new Error("トレードが見つからない");
      if (row.status !== "waiting" && row.status !== "active") throw new Error("このトレードはもう終わっている");
      const host = row.hostKey === key;
      const prev = parseSnapshot(host ? row.hostCardJson : row.guestCardJson);
      const next = args.cardId ? await depositCard(ctx, args.cardId) : null;
      const updated = await db.update(schema.tradeSessions).set({
        ...(host ? { hostCardJson: next ? JSON.stringify(next) : null } : { guestCardJson: next ? JSON.stringify(next) : null }),
        hostConfirm: 0, guestConfirm: 0, updatedAt: new Date(),
      }).where(and(
        eq(schema.tradeSessions.id, row.id),
        or(eq(schema.tradeSessions.status, "waiting"), eq(schema.tradeSessions.status, "active")),
      )).returning();
      if (!updated[0]) {
        if (next) await receiveCard(ctx, next);
        throw new Error("このトレードはもう終わっている");
      }
      if (prev) await receiveCard(ctx, prev);
      return sessionView(ctx, updated[0], key);
    },
  }),

  // Agree. Both offered + both agreed => completed exactly once.
  tradeConfirm: defineAction({
    description: "提示内容に合意する。双方合意で成立。",
    request: z.object({
      token: tokenSchema, sessionId: z.number().int().positive(), confirm: z.boolean(),
    }),
    response: sessionViewSchema,
    async handler(ctx, args): Promise<SessionView> {
      const key = await hashToken(args.token);
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.tradeSessions)
        .where(eq(schema.tradeSessions.id, args.sessionId)).limit(1);
      const row = rows[0];
      if (!row || (row.hostKey !== key && row.guestKey !== key)) throw new Error("トレードが見つからない");
      if (row.status !== "active") throw new Error("相手がまだ来ていない");
      if (args.confirm && (!row.hostCardJson || !row.guestCardJson)) {
        throw new Error("双方のカードがそろってから合意できる");
      }
      const host = row.hostKey === key;
      await db.update(schema.tradeSessions).set({
        ...(host ? { hostConfirm: args.confirm ? 1 : 0 } : { guestConfirm: args.confirm ? 1 : 0 }),
        updatedAt: new Date(),
      }).where(and(
        eq(schema.tradeSessions.id, row.id),
        eq(schema.tradeSessions.status, "active"),
      ));
      const fresh = (await db.select().from(schema.tradeSessions)
        .where(eq(schema.tradeSessions.id, row.id)).limit(1))[0]!;
      if (fresh.status === "active" && fresh.hostConfirm === 1 && fresh.guestConfirm === 1 &&
          fresh.hostCardJson && fresh.guestCardJson) {
        const done = await db.update(schema.tradeSessions)
          .set({ status: "completed", updatedAt: new Date() })
          .where(and(
            eq(schema.tradeSessions.id, row.id),
            eq(schema.tradeSessions.status, "active"),
            eq(schema.tradeSessions.hostConfirm, 1),
            eq(schema.tradeSessions.guestConfirm, 1),
          )).returning();
        if (done[0]) return sessionView(ctx, done[0], key);
        const again = (await db.select().from(schema.tradeSessions)
          .where(eq(schema.tradeSessions.id, row.id)).limit(1))[0]!;
        return sessionView(ctx, again, key);
      }
      return sessionView(ctx, fresh, key);
    },
  }),

  tradeCancel: defineAction({
    description: "トレードセッションをやめる。預けたカードは受け取りで戻る。",
    request: z.object({ token: tokenSchema, sessionId: z.number().int().positive() }),
    response: sessionViewSchema,
    async handler(ctx, args): Promise<SessionView> {
      const key = await hashToken(args.token);
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.tradeSessions)
        .where(eq(schema.tradeSessions.id, args.sessionId)).limit(1);
      const row = rows[0];
      if (!row || (row.hostKey !== key && row.guestKey !== key)) throw new Error("トレードが見つからない");
      if (row.status === "waiting" || row.status === "active") {
        await db.update(schema.tradeSessions)
          .set({ status: "cancelled", updatedAt: new Date() })
          .where(and(
            eq(schema.tradeSessions.id, row.id),
            or(eq(schema.tradeSessions.status, "waiting"), eq(schema.tradeSessions.status, "active")),
          ));
      }
      const fresh = (await db.select().from(schema.tradeSessions)
        .where(eq(schema.tradeSessions.id, row.id)).limit(1))[0]!;
      return sessionView(ctx, fresh, key);
    },
  }),

  // ③ GTS募集を作る: deposit + want condition.
  tradeListCreate: defineAction({
    description: "カードを公開して募集する（欲しい条件つき）。",
    request: z.object({
      token: tokenSchema, name: nameSchema, cardId: z.number().int().positive(),
      wantName: z.string().trim().max(40).optional(),
      wantRarity: raritySchema.optional(),
      wantElement: z.string().trim().max(24).optional(),
      wantMinLevel: z.number().int().min(1).max(100).optional(),
    }),
    response: listingViewSchema,
    async handler(ctx, args): Promise<ListingView> {
      const key = await hashToken(args.token);
      await expireStale(ctx);
      const db = ctx.db<typeof schema>();
      const mine = await db.select().from(schema.tradeListings)
        .where(and(eq(schema.tradeListings.ownerKey, key), eq(schema.tradeListings.status, "open"),
          eq(schema.tradeListings.kind, "gts")))
        .limit(MAX_LISTINGS + 1);
      if (mine.length >= MAX_LISTINGS) throw new Error(`募集は${MAX_LISTINGS}件まで`);
      const snap = await depositCard(ctx, args.cardId);
      const inserted = await db.insert(schema.tradeListings).values({
        kind: "gts", status: "open", ownerKey: key, ownerName: args.name,
        cardJson: JSON.stringify(snap),
        wantName: args.wantName?.trim() || null,
        wantRarity: args.wantRarity ?? null,
        wantElement: args.wantElement?.trim() || null,
        wantMinLevel: args.wantMinLevel ?? 1,
      }).returning();
      return listingView(ctx, inserted[0]!, key);
    },
  }),

  tradeListBrowse: defineAction({
    description: "公開募集の一覧・検索。",
    request: z.object({
      token: tokenSchema,
      query: z.string().trim().max(40).optional(),
      rarity: raritySchema.optional(),
    }),
    response: z.object({ listings: z.array(listingViewSchema) }),
    async handler(ctx, args) {
      const key = await hashToken(args.token);
      await expireStale(ctx);
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.tradeListings)
        .where(and(eq(schema.tradeListings.status, "open"), eq(schema.tradeListings.kind, "gts"),
          ne(schema.tradeListings.ownerKey, key)))
        .orderBy(desc(schema.tradeListings.id)).limit(200);
      const q = (args.query ?? "").trim();
      const picked: ListingView[] = [];
      for (const r of rows) {
        const snap = parseSnapshot(r.cardJson);
        if (!snap) continue;
        if (args.rarity && snap.rarity !== args.rarity) continue;
        if (q && !snap.name.includes(q) && !(r.wantName ?? "").includes(q)) continue;
        picked.push(await listingView(ctx, r, key));
        if (picked.length >= 60) break;
      }
      return { listings: picked };
    },
  }),

  tradeListCancel: defineAction({
    description: "自分の募集を取り消す。預けたカードは受け取りで戻る。",
    request: z.object({ token: tokenSchema, listingId: z.number().int().positive() }),
    response: listingViewSchema,
    async handler(ctx, args): Promise<ListingView> {
      const key = await hashToken(args.token);
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.tradeListings)
        .where(eq(schema.tradeListings.id, args.listingId)).limit(1);
      const row = rows[0];
      if (!row || row.ownerKey !== key) throw new Error("募集が見つからない");
      if (row.status === "open") {
        await db.update(schema.tradeListings)
          .set({ status: "cancelled", updatedAt: new Date() })
          .where(and(eq(schema.tradeListings.id, row.id), eq(schema.tradeListings.status, "open")));
      }
      const fresh = (await db.select().from(schema.tradeListings)
        .where(eq(schema.tradeListings.id, row.id)).limit(1))[0]!;
      return listingView(ctx, fresh, key);
    },
  }),

  // Fulfill a GTS listing with a card matching the want
  // condition. Conditional update makes completion once-only;
  // on a race the deposited card goes straight back.
  tradeListFulfill: defineAction({
    description: "募集の条件に合うカードを出して成立させる。",
    request: z.object({
      token: tokenSchema, name: nameSchema,
      listingId: z.number().int().positive(), cardId: z.number().int().positive(),
    }),
    response: listingViewSchema,
    async handler(ctx, args): Promise<ListingView> {
      const key = await hashToken(args.token);
      await expireStale(ctx);
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.tradeListings)
        .where(eq(schema.tradeListings.id, args.listingId)).limit(1);
      const row = rows[0];
      if (!row) throw new Error("募集が見つからない");
      if (row.ownerKey === key) throw new Error("自分の募集には出せない");
      if (row.kind === "mystery") throw new Error("ミステリートレードは登録同士で成立するよ");
      if (row.status !== "open") throw new Error("この募集はもう終わっている");
      const mine = (await db.select().from(schema.cards)
        .where(eq(schema.cards.id, args.cardId)).limit(1))[0];
      if (!mine) throw new Error("そのカードが見つからない");
      if (row.wantName && mine.name !== row.wantName) throw new Error(`欲しいカードは「${row.wantName}」だよ`);
      if (row.wantRarity && mine.rarity !== row.wantRarity) throw new Error("レアリティが条件と合わない");
      if (row.wantElement && mine.elementId !== row.wantElement && mine.subElementId !== row.wantElement) {
        throw new Error("属性が条件と合わない");
      }
      if (mine.level < row.wantMinLevel) throw new Error(`Lv${row.wantMinLevel}以上が条件だよ`);
      const snap = await depositCard(ctx, args.cardId);
      const done = await db.update(schema.tradeListings).set({
        status: "completed", fulfillerKey: key, fulfillerName: args.name,
        fulfillerCardJson: JSON.stringify(snap), updatedAt: new Date(),
      }).where(and(
        eq(schema.tradeListings.id, row.id),
        eq(schema.tradeListings.status, "open"),
      )).returning();
      if (!done[0]) {
        await receiveCard(ctx, snap);
        throw new Error("この募集はもう終わっている");
      }
      return listingView(ctx, done[0], key);
    },
  }),


  // ④ ミステリートレード (nda-mystery-trade-v1, 2027-01-01
  // 未來指示): トレードしたいカードを登録すると、他の
  // プレイヤーの登録と勝手に成立する。先に待っている登録が
  // あれば最古のものと即成立（条件付き更新で一度だけ）、
  // なければ自分の登録が待機になる。相手のカードは成立
  // するまで見えない。受け取りは tradeClaim 共通。
  tradeMysteryRegister: defineAction({
    description: "ミステリートレードにカードを登録する。待っている相手がいれば即成立。",
    request: z.object({
      token: tokenSchema, name: nameSchema, cardId: z.number().int().positive(),
    }),
    response: listingViewSchema,
    async handler(ctx, args): Promise<ListingView> {
      const key = await hashToken(args.token);
      await expireStale(ctx);
      const db = ctx.db<typeof schema>();
      const myOpen = await db.select().from(schema.tradeListings)
        .where(and(eq(schema.tradeListings.ownerKey, key),
          eq(schema.tradeListings.status, "open"),
          eq(schema.tradeListings.kind, "mystery")))
        .limit(MAX_LISTINGS + 1);
      const waiting = await db.select().from(schema.tradeListings)
        .where(and(eq(schema.tradeListings.status, "open"),
          eq(schema.tradeListings.kind, "mystery"),
          ne(schema.tradeListings.ownerKey, key)))
        .orderBy(asc(schema.tradeListings.id)).limit(20);
      if (waiting.length === 0 && myOpen.length >= MAX_LISTINGS) {
        throw new Error(`ミステリートレードの登録は${MAX_LISTINGS}件まで`);
      }
      const snap = await depositCard(ctx, args.cardId);
      for (const room of waiting) {
        const done = await db.update(schema.tradeListings).set({
          status: "completed", fulfillerKey: key, fulfillerName: args.name,
          fulfillerCardJson: JSON.stringify(snap), updatedAt: new Date(),
        }).where(and(
          eq(schema.tradeListings.id, room.id),
          eq(schema.tradeListings.status, "open"),
          eq(schema.tradeListings.kind, "mystery"),
        )).returning();
        if (done[0]) return listingView(ctx, done[0], key);
      }
      if (myOpen.length >= MAX_LISTINGS) {
        await receiveCard(ctx, snap);
        throw new Error(`ミステリートレードの登録は${MAX_LISTINGS}件まで`);
      }
      const inserted = await db.insert(schema.tradeListings).values({
        kind: "mystery", status: "open", ownerKey: key, ownerName: args.name,
        cardJson: JSON.stringify(snap), wantMinLevel: 1,
      }).returning();
      return listingView(ctx, inserted[0]!, key);
    },
  }),

  // Claim once: completed => opponent's card; cancelled/expired
  // => my deposited card back. Works for sessions and listings.
  tradeClaim: defineAction({
    description: "成立した相手のカード、または中止で戻る自分のカードを受け取る（一度だけ）。",
    request: z.object({
      token: tokenSchema,
      sessionId: z.number().int().positive().optional(),
      listingId: z.number().int().positive().optional(),
    }),
    response: claimResponse,
    async handler(ctx, args): Promise<z.infer<typeof claimResponse>> {
      const key = await hashToken(args.token);
      const db = ctx.db<typeof schema>();
      if (args.sessionId) {
        const row = (await db.select().from(schema.tradeSessions)
          .where(eq(schema.tradeSessions.id, args.sessionId)).limit(1))[0];
        if (!row || (row.hostKey !== key && row.guestKey !== key)) throw new Error("トレードが見つからない");
        const host = row.hostKey === key;
        if ((host ? row.hostClaimed : row.guestClaimed) === 1) return { claimed: false, cardName: null };
        if (row.status === "waiting" || row.status === "active") throw new Error("まだ成立していない");
        const snap = parseSnapshot(row.status === "completed"
          ? (host ? row.guestCardJson : row.hostCardJson)
          : (host ? row.hostCardJson : row.guestCardJson));
        if (!snap) {
          await db.update(schema.tradeSessions)
            .set(host ? { hostClaimed: 1 } : { guestClaimed: 1 })
            .where(eq(schema.tradeSessions.id, row.id));
          return { claimed: false, cardName: null };
        }
        await receiveCard(ctx, snap);
        const marked = await db.update(schema.tradeSessions)
          .set({ ...(host ? { hostClaimed: 1 } : { guestClaimed: 1 }), updatedAt: new Date() })
          .where(and(
            eq(schema.tradeSessions.id, row.id),
            eq(host ? schema.tradeSessions.hostClaimed : schema.tradeSessions.guestClaimed, 0),
          )).returning();
        ctx.invalidateQueries();
        return { claimed: !!marked[0], cardName: snap.name };
      }
      if (args.listingId) {
        const row = (await db.select().from(schema.tradeListings)
          .where(eq(schema.tradeListings.id, args.listingId)).limit(1))[0];
        if (!row || (row.ownerKey !== key && row.fulfillerKey !== key)) throw new Error("募集が見つからない");
        const owner = row.ownerKey === key;
        if ((owner ? row.ownerClaimed : row.fulfillerClaimed) === 1) return { claimed: false, cardName: null };
        if (row.status === "open") throw new Error("まだ成立していない");
        const snap = parseSnapshot(row.status === "completed"
          ? (owner ? row.fulfillerCardJson : row.cardJson)
          : (owner ? row.cardJson : row.fulfillerCardJson));
        if (!snap) {
          await db.update(schema.tradeListings)
            .set(owner ? { ownerClaimed: 1 } : { fulfillerClaimed: 1 })
            .where(eq(schema.tradeListings.id, row.id));
          return { claimed: false, cardName: null };
        }
        await receiveCard(ctx, snap);
        const marked = await db.update(schema.tradeListings)
          .set({ ...(owner ? { ownerClaimed: 1 } : { fulfillerClaimed: 1 }), updatedAt: new Date() })
          .where(and(
            eq(schema.tradeListings.id, row.id),
            eq(owner ? schema.tradeListings.ownerClaimed : schema.tradeListings.fulfillerClaimed, 0),
          )).returning();
        ctx.invalidateQueries();
        return { claimed: !!marked[0], cardName: snap.name };
      }
      throw new Error("受け取るトレードを指定してね");
    },
  }),
};
