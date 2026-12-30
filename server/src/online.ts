// Online versus （だれかと): matchmaking, room codes and the
// round-by-round exchange between two real players.
//
// The battle engine lives in the client, so the host's
// client is authoritative for resolution: both players
// submit their selections for a round, the host resolves it
// with the full engine and publishes a playback (state
// snapshots) plus the next round's selection state, which
// the guest mirrors. The server never sees a player's
// selections before both are in — the guest's submission is
// only handed to the host once the round is resolving, and
// the host's is never handed to the guest at all.
//
// A player is the hash of a random token kept on their
// device, so two browsers are two players even though the
// collection/profile rows are shared by everyone who opens
// this space. Rating moves only in ランクマッチ (league).

import { defineAction, z, type Ctx } from "@hatch/space-sdk";
import { and, asc, desc, eq, isNull, ne } from "drizzle-orm";
import * as schema from "./schema";
import { registerCanonical } from "./canonical";

type MatchRow = typeof schema.onlineMatches.$inferSelect;
type PlayerRow = typeof schema.onlinePlayers.$inferSelect;

const tokenSchema = z.string().min(16).max(128);
const nameSchema = z.string().trim().min(1).max(16);
const deckSchema = z.object({
  cardIds: z.array(z.number().int().positive()).min(1).max(3),
  itemIds: z.array(z.number().int().positive()).max(3),
  // Full card snapshots: ids are per-device, so the host
  // cannot resolve the guest's deck from its own collection.
  // Sending the cards themselves makes online versus work
  // between any two devices (including the same WiFi).
  avatarId: z.string().regex(/^(type-[ab]|[mf](0[1-9]|[1-4][0-9]|50)|mon(0[1-9]|[12][0-9]|30))$/).optional(), // nda-hero-ab-v3: タイプA/B＋旧ID互換
  // フレンドID (nda-friend-after-battle-v1): 対戦後に相手へ
  // フレンド申請できるよう、自分のIDをデッキに添える。
  userId: z.string().regex(/^NDA-[A-Z0-9]{4}-[A-Z0-9]{4}$/).optional(),
  // レベル・称号 (nda-player-level-v1): 対戦時に相手へ見せる。
  level: z.number().int().min(1).max(100).optional(),
  titleId: z.string().regex(/^lv(1|5|10|15|20|25|30|35|40|45|50|55|60|65|70|75|80|85|90|95|100)$/).optional(),
  cards: z.array(z.record(z.string(), z.unknown())).max(3).optional(),
  items: z.array(z.record(z.string(), z.unknown())).max(3).optional(),
});
type Deck = z.infer<typeof deckSchema>;

const rankSideSchema = z.object({
  delta: z.number(),
  rateBefore: z.number(),
  rateAfter: z.number(),
  wins: z.number(),
  losses: z.number(),
  streak: z.number(),
  tier: z.string(),
  subRank: z.string(),
  position: z.number(),
});
type RankSide = z.infer<typeof rankSideSchema>;

const matchViewSchema = z.object({
  matchId: z.number(),
  code: z.string().nullable(),
  mode: z.enum(["league", "random", "custom"]),
  status: z.enum(["waiting", "active", "finished", "cancelled"]),
  phase: z.enum(["select", "resolving", "finished"]),
  round: z.number(),
  youAre: z.enum(["host", "guest"]),
  yourName: z.string(),
  opponentName: z.string().nullable(),
  yourAvatarId: z.string().nullable(),
  opponentAvatarId: z.string().nullable(),
  yourLevel: z.number(),
  opponentLevel: z.number().nullable(),
  yourTitleId: z.string(),
  opponentTitleId: z.string().nullable(),
  opponentUserId: z.string().nullable(),
  yourDeck: deckSchema,
  opponentDeck: deckSchema.nullable(),
  stateJson: z.string().nullable(),
  yourSubmitted: z.boolean(),
  opponentSubmitted: z.boolean(),
  yourSubmitJson: z.string().nullable(),
  // Only ever set for the host, once both selections are in.
  opponentSubmitJson: z.string().nullable(),
  playbackJson: z.string().nullable(),
  playbackRound: z.number(),
  winnerSide: z.enum(["host", "guest"]).nullable(),
  rank: rankSideSchema.nullable(),
  opponentSeenAgoSec: z.number().nullable(),
  updatedAt: z.number(),
});
type MatchView = z.infer<typeof matchViewSchema>;

const playerViewSchema = z.object({
  name: z.string(),
  rating: z.number(),
  wins: z.number(),
  losses: z.number(),
  streak: z.number(),
  tier: z.string(),
  subRank: z.string(),
  position: z.number(),
  activeMatchId: z.number().nullable(),
  // nda-matching-waiting-count-v1: モード別に今待機中の人数
  waitingCounts: z.object({
    league: z.number(),
    random: z.number(),
    custom: z.number(),
  }),
});

// Same tier bands / position curve as the profile ladder.
const RANK_TIERS: { min: number; name: string }[] = [
  // nda-rank-rivals-v1: ライバルズ仕様。ビギナー(銅)級Vから開始、
  // 各級V→I、ランキング(順位)はマスター級から
  { min: 1000, name: "ビギナー級" },
  { min: 1200, name: "ルーキー級" },
  { min: 1400, name: "ブロンズ級" },
  { min: 1550, name: "シルバー級" },
  { min: 1700, name: "ゴールド級" },
  { min: 1850, name: "プラチナ級" },
  { min: 2000, name: "ダイヤモンド級" },
  { min: 2150, name: "マスター級" },
  { min: 2300, name: "グランドマスター級" },
];

function rankStanding(rate: number): { tier: string; subRank: string; position: number } {
  let idx = 0;
  for (let i = 0; i < RANK_TIERS.length; i++) {
    if (rate >= RANK_TIERS[i]!.min) idx = i;
  }
  const tier = RANK_TIERS[idx]!;
  const next = RANK_TIERS[idx + 1];
  let subRank = "V";
  if (next) {
    const progress = (rate - tier.min) / (next.min - tier.min);
    subRank = progress >= 4 / 5 ? "I" : progress >= 3 / 5 ? "II" : progress >= 2 / 5 ? "III" : progress >= 1 / 5 ? "IV" : "V";
  }
  const position = rate >= 2150 ? Math.max(1, Math.round(30000 * Math.exp(-(rate - 1000) / 450))) : 0; // ランキングはマスター級から
  return { tier: tier.name, subRank, position };
}

async function hashToken(token: string): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`nda-online:${token}`),
  );
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function ensurePlayer(ctx: Ctx, key: string, name: string): Promise<PlayerRow> {
  const db = ctx.db<typeof schema>();
  const rows = await db
    .select()
    .from(schema.onlinePlayers)
    .where(eq(schema.onlinePlayers.key, key))
    .limit(1);
  const row = rows[0];
  if (row) {
    if (row.name !== name) {
      const updated = await db
        .update(schema.onlinePlayers)
        .set({ name, updatedAt: new Date() })
        .where(eq(schema.onlinePlayers.key, key))
        .returning();
      return updated[0] ?? row;
    }
    return row;
  }
  const inserted = await db
    .insert(schema.onlinePlayers)
    .values({ key, name })
    .returning();
  return inserted[0]!;
}

async function validateDeck(ctx: Ctx, deck: Deck): Promise<void> {
  const db = ctx.db<typeof schema>();
  const cardIds = [...new Set(deck.cardIds)];
  const itemIds = [...new Set(deck.itemIds)];
  if (cardIds.length !== deck.cardIds.length || itemIds.length !== deck.itemIds.length) {
    throw new Error("同じカードは重複して出撃できない");
  }
  let lr = 0;
  for (const id of cardIds) {
    const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, id)).limit(1);
    const card = rows[0];
    if (!card || card.classId === "item") throw new Error("出撃カードが見つからない");
    if (card.rarity === "lr" || card.rarity === "splr") lr += 1;
    // オンライン統合登録: a deck card appearing in online
    // versus is registered into the canonical registry
    // (first registration wins, shared by everyone). Decks
    // reference cards by id; the opponent resolves the
    // canonical illustration from the registry / card row.
    const canonical = await registerCanonical(ctx, {
      name: card.name,
      cardJson: JSON.stringify(card),
      artBlobKey: card.artBlobKey,
      source: "online",
    });
    if (canonical.artBlobKey && canonical.artBlobKey !== card.artBlobKey) {
      await db
        .update(schema.cards)
        .set({ artBlobKey: canonical.artBlobKey })
        .where(eq(schema.cards.id, card.id));
    }
  }
  // nda-lr-one-slot-v2: LRも1枚分、デッキに1枚まで。
  if (lr > 1) throw new Error("LRカードはデッキに1枚まで");
  for (const id of itemIds) {
    const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, id)).limit(1);
    const card = rows[0];
    if (!card || card.classId !== "item") throw new Error("持ち込みSPカードが見つからない");
  }
}

function parseDeck(json: string | null): Deck | null {
  if (!json) return null;
  try {
    const parsed = deckSchema.safeParse(JSON.parse(json));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

function matchView(row: MatchRow, key: string): MatchView {
  const youAre = row.hostKey === key ? "host" : "guest";
  const yourDeck = parseDeck(youAre === "host" ? row.hostDeck : row.guestDeck) ?? {
    cardIds: [],
    itemIds: [],
  };
  const opponentDeck = parseDeck(youAre === "host" ? row.guestDeck : row.hostDeck);
  const yourSubmit = youAre === "host" ? row.hostSubmitJson : row.guestSubmitJson;
  const opponentSubmit = youAre === "host" ? row.guestSubmitJson : row.hostSubmitJson;
  const opponentSeenAt = youAre === "host" ? row.guestSeenAt : row.hostSeenAt;
  let rank: RankSide | null = null;
  if (row.rankJson) {
    try {
      const parsed = JSON.parse(row.rankJson) as { host?: RankSide; guest?: RankSide };
      rank = (youAre === "host" ? parsed.host : parsed.guest) ?? null;
    } catch {
      rank = null;
    }
  }
  return {
    matchId: row.id,
    code: row.code,
    mode: row.mode,
    status: row.status,
    phase: row.phase,
    round: row.round,
    youAre,
    yourName: youAre === "host" ? row.hostName : (row.guestName ?? ""),
    opponentName: youAre === "host" ? row.guestName : row.hostName,
    yourAvatarId: yourDeck.avatarId ?? null,
    opponentAvatarId: opponentDeck?.avatarId ?? null,
    yourLevel: yourDeck.level ?? 1,
    opponentLevel: row.status === "waiting" ? null : (opponentDeck?.level ?? 1),
    yourTitleId: yourDeck.titleId ?? "lv1",
    opponentTitleId: row.status === "waiting" ? null : (opponentDeck?.titleId ?? "lv1"),
    opponentUserId: row.status === "waiting" ? null : (opponentDeck?.userId ?? null),
    yourDeck,
    opponentDeck: row.status === "waiting" ? null : opponentDeck,
    stateJson: row.stateJson,
    yourSubmitted: yourSubmit != null,
    opponentSubmitted: opponentSubmit != null,
    yourSubmitJson: yourSubmit,
    opponentSubmitJson:
      youAre === "host" && row.phase === "resolving" ? opponentSubmit : null,
    playbackJson: row.playbackJson,
    playbackRound: row.playbackRound,
    winnerSide: row.winnerSide,
    rank,
    opponentSeenAgoSec:
      opponentSeenAt == null
        ? null
        : Math.max(0, Math.round((Date.now() - opponentSeenAt) / 1000)),
    updatedAt: row.updatedAt.getTime(),
  };
}

async function loadMatch(ctx: Ctx, matchId: number, key: string): Promise<MatchRow> {
  const db = ctx.db<typeof schema>();
  const rows = await db
    .select()
    .from(schema.onlineMatches)
    .where(eq(schema.onlineMatches.id, matchId))
    .limit(1);
  const row = rows[0];
  if (!row || (row.hostKey !== key && row.guestKey !== key)) {
    throw new Error("対戦が見つからない");
  }
  return row;
}

async function touchSeen(ctx: Ctx, row: MatchRow, key: string): Promise<MatchRow> {
  const now = Date.now();
  const seenAt = row.hostKey === key ? row.hostSeenAt : row.guestSeenAt;
  if (seenAt != null && now - seenAt < 8000) return row;
  const db = ctx.db<typeof schema>();
  const patch =
    row.hostKey === key ? { hostSeenAt: now } : { guestSeenAt: now };
  const updated = await db
    .update(schema.onlineMatches)
    .set(patch)
    .where(eq(schema.onlineMatches.id, row.id))
    .returning();
  return updated[0] ?? row;
}

// Settles a finished match exactly once: records W/L for
// both players and, in league, moves both ratings (Elo
// against the opponent's rating, plus a small streak bonus).
async function finishMatch(
  ctx: Ctx,
  row: MatchRow,
  winnerSide: "host" | "guest",
): Promise<MatchRow> {
  if (row.status === "finished") return row;
  const db = ctx.db<typeof schema>();
  const host = await ensurePlayer(ctx, row.hostKey, row.hostName);
  const guest = row.guestKey
    ? await ensurePlayer(ctx, row.guestKey, row.guestName ?? "ゲスト")
    : null;
  const settle = (
    player: PlayerRow,
    opponent: PlayerRow | null,
    won: boolean,
  ): RankSide => {
    const rateBefore = player.rating;
    let delta = 0;
    if (row.mode === "league" && opponent) {
      const expected = 1 / (1 + Math.pow(10, (opponent.rating - player.rating) / 400));
      delta = Math.round(32 * ((won ? 1 : 0) - expected));
      if (won) delta += Math.min(10, Math.max(0, player.streak) * 2);
      if (won && delta < 8) delta = 8;
      if (!won && delta > -8) delta = -8;
    }
    const rateAfter = Math.max(1000, rateBefore + delta);
    const standing = rankStanding(rateAfter);
    return {
      delta: rateAfter - rateBefore,
      rateBefore,
      rateAfter,
      wins: player.wins + (won ? 1 : 0),
      losses: player.losses + (won ? 0 : 1),
      streak: won ? player.streak + 1 : 0,
      tier: standing.tier,
      subRank: standing.subRank,
      position: standing.position,
    };
  };
  const hostRank = settle(host, guest, winnerSide === "host");
  const guestRank = guest ? settle(guest, host, winnerSide === "guest") : null;
  await db
    .update(schema.onlinePlayers)
    .set({
      rating: hostRank.rateAfter,
      wins: hostRank.wins,
      losses: hostRank.losses,
      streak: hostRank.streak,
      updatedAt: new Date(),
    })
    .where(eq(schema.onlinePlayers.key, host.key));
  if (guest && guestRank) {
    await db
      .update(schema.onlinePlayers)
      .set({
        rating: guestRank.rateAfter,
        wins: guestRank.wins,
        losses: guestRank.losses,
        streak: guestRank.streak,
        updatedAt: new Date(),
      })
      .where(eq(schema.onlinePlayers.key, guest.key));
  }
  const updated = await db
    .update(schema.onlineMatches)
    .set({
      status: "finished",
      phase: "finished",
      winnerSide,
      rankJson: JSON.stringify({ host: hostRank, guest: guestRank }),
      hostSubmitJson: null,
      guestSubmitJson: null,
      updatedAt: new Date(),
    })
    .where(eq(schema.onlineMatches.id, row.id))
    .returning();
  ctx.invalidateQueries();
  return updated[0] ?? row;
}

function newRoomCode(): string {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  globalThis.crypto.getRandomValues(bytes);
  return [...bytes].map((b) => alphabet[b % alphabet.length]).join("");
}

export const onlineActions = {
  onlineProfile: defineAction({
    description:
      "Returns the online-versus player's rating and record for ランクマッチ (creating the player on first use) and any match they are currently in.",
    request: z.object({ token: tokenSchema, name: nameSchema }),
    response: playerViewSchema,
    async handler(ctx, args): Promise<z.infer<typeof playerViewSchema>> {
      const key = await hashToken(args.token);
      const player = await ensurePlayer(ctx, key, args.name);
      const db = ctx.db<typeof schema>();
      const mine = await db
        .select()
        .from(schema.onlineMatches)
        .where(
          and(
            ne(schema.onlineMatches.status, "finished"),
            ne(schema.onlineMatches.status, "cancelled"),
          ),
        )
        .orderBy(desc(schema.onlineMatches.id))
        .limit(20);
      const active = mine.find(
        (m) =>
          (m.hostKey === key || m.guestKey === key) &&
          Date.now() - m.updatedAt.getTime() < 15 * 60 * 1000,
      );
      const standing = rankStanding(player.rating);
      // nda-matching-waiting-count-v1: 直近2分に生存確認のある
      // 待機中の部屋をモード別に数える（自分は除く）。
      const waitingRows = await db
        .select()
        .from(schema.onlineMatches)
        .where(eq(schema.onlineMatches.status, "waiting"))
        .limit(200);
      const waitingCounts = { league: 0, random: 0, custom: 0 };
      for (const row of waitingRows) {
        if (row.hostKey === key) continue;
        if (Date.now() - row.hostSeenAt > 120 * 1000) continue;
        waitingCounts[row.mode] += 1;
      }
      return {
        name: player.name,
        rating: player.rating,
        wins: player.wins,
        losses: player.losses,
        streak: player.streak,
        tier: standing.tier,
        subRank: standing.subRank,
        position: standing.position,
        activeMatchId: active?.id ?? null,
        waitingCounts,
      };
    },
  }),

  onlineJoin: defineAction({
    description:
      "Enters online matchmaking （だれかと): ランクマッチ/フリーマッチ pair with a waiting player or wait for one; カスタムマッチ creates a room code or joins the room named by the code. Returns the match to poll.",
    request: z.object({
      token: tokenSchema,
      name: nameSchema,
      mode: z.enum(["league", "random", "custom"]),
      deck: deckSchema,
      code: z.string().trim().max(12).optional(),
    }),
    response: matchViewSchema,
    async handler(ctx, args): Promise<MatchView> {
      const key = await hashToken(args.token);
      await ensurePlayer(ctx, key, args.name);
      await validateDeck(ctx, args.deck);
      // 対戦後フレンド申請 (nda-friend-after-battle-v1):
      // 相手が申請できるよう、自分のフレンドIDを登録しておく
      // （フレンド画面を開いたことがなくても申請を受けられる）。
      if (args.deck.userId) {
        // nda-friend-register-v1: deck内userIdを無条件に信じず、
        // 自分のプロフィール（この端末のprofile行）のIDと一致
        // する時だけ登録・更新する（他人IDの名前上書き防止）。
        const fdb = ctx.db<typeof schema>();
        const profRows = await fdb.select().from(schema.profile).limit(1);
        const prof = profRows[0];
        if (prof?.userId === args.deck.userId) {
          const existing = await fdb.select().from(schema.friendPlayers)
            .where(eq(schema.friendPlayers.userId, args.deck.userId)).limit(1);
          if (existing[0]) {
            await fdb.update(schema.friendPlayers)
              .set({ name: prof.playerName ?? args.name, avatarId: prof.avatarId ?? args.deck.avatarId ?? existing[0].avatarId, updatedAt: new Date() })
              .where(eq(schema.friendPlayers.userId, args.deck.userId));
          } else {
            await fdb.insert(schema.friendPlayers)
              .values({ userId: args.deck.userId, name: prof.playerName ?? args.name, avatarId: prof.avatarId ?? args.deck.avatarId ?? null });
          }
        }
      }
      const db = ctx.db<typeof schema>();
      const now = Date.now();

      // Resume a live match instead of starting a second one.
      const mine = await db
        .select()
        .from(schema.onlineMatches)
        .where(eq(schema.onlineMatches.status, "active"))
        .orderBy(desc(schema.onlineMatches.id))
        .limit(20);
      const live = mine.find(
        (m) =>
          (m.hostKey === key || m.guestKey === key) &&
          now - m.updatedAt.getTime() < 15 * 60 * 1000,
      );
      if (live) return matchView(await touchSeen(ctx, live, key), key);

      // Drop my own stale waiting rooms.
      await db
        .update(schema.onlineMatches)
        .set({ status: "cancelled", updatedAt: new Date() })
        .where(
          and(
            eq(schema.onlineMatches.hostKey, key),
            eq(schema.onlineMatches.status, "waiting"),
          ),
        );

      const deckJson = JSON.stringify(args.deck);
      const joinRow = async (row: MatchRow): Promise<MatchRow | null> => {
        const updated = await db
          .update(schema.onlineMatches)
          .set({
            status: "active",
            guestKey: key,
            guestName: args.name,
            guestDeck: deckJson,
            guestSeenAt: now,
            updatedAt: new Date(),
          })
          .where(
            and(
              eq(schema.onlineMatches.id, row.id),
              eq(schema.onlineMatches.status, "waiting"),
              isNull(schema.onlineMatches.guestKey),
            ),
          )
          .returning();
        return updated[0] ?? null;
      };

      if (args.mode === "custom" && args.code) {
        const code = args.code.toUpperCase();
        const rows = await db
          .select()
          .from(schema.onlineMatches)
          .where(eq(schema.onlineMatches.code, code))
          .limit(1);
        const room = rows[0];
        if (!room) throw new Error("そのルームコードの部屋がない");
        if (room.hostKey === key) throw new Error("自分の部屋には入れない");
        if (room.status !== "waiting") throw new Error("その部屋はもう対戦中");
        const joined = await joinRow(room);
        if (!joined) throw new Error("その部屋はもう対戦中");
        ctx.invalidateQueries();
        return matchView(joined, key);
      }

      if (args.mode !== "custom") {
        const waiting = await db
          .select()
          .from(schema.onlineMatches)
          .where(
            and(
              eq(schema.onlineMatches.mode, args.mode),
              eq(schema.onlineMatches.status, "waiting"),
              ne(schema.onlineMatches.hostKey, key),
            ),
          )
          .orderBy(asc(schema.onlineMatches.id))
          .limit(10);
        for (const row of waiting) {
          if (now - row.hostSeenAt > 120 * 1000) continue;
          const joined = await joinRow(row);
          if (joined) {
            ctx.invalidateQueries();
            return matchView(joined, key);
          }
        }
      }

      // Nobody waiting: host a new match (with a room code
      // for custom) and wait for an opponent.
      for (let attempt = 0; attempt < 10; attempt++) {
        try {
          const inserted = await db
            .insert(schema.onlineMatches)
            .values({
              code: args.mode === "custom" ? newRoomCode() : null,
              mode: args.mode,
              status: "waiting",
              hostKey: key,
              hostName: args.name,
              hostDeck: deckJson,
              hostSeenAt: now,
            })
            .returning();
          ctx.invalidateQueries();
          return matchView(inserted[0]!, key);
        } catch {
          // Room-code collision: roll another.
        }
      }
      throw new Error("マッチングに失敗した。もう一度試して");
    },
  }),

  onlineMatch: defineAction({
    description:
      "Returns the current state of an online match for one of its players (poll while waiting, selecting, or for the round playback), refreshing their presence heartbeat.",
    request: z.object({ token: tokenSchema, matchId: z.number().int().positive() }),
    response: matchViewSchema,
    async handler(ctx, args): Promise<MatchView> {
      const key = await hashToken(args.token);
      const row = await loadMatch(ctx, args.matchId, key);
      return matchView(await touchSeen(ctx, row, key), key);
    },
  }),

  onlineCancel: defineAction({
    description: "Cancels a waiting online match the player is hosting.",
    request: z.object({ token: tokenSchema, matchId: z.number().int().positive() }),
    response: matchViewSchema,
    async handler(ctx, args): Promise<MatchView> {
      const key = await hashToken(args.token);
      const row = await loadMatch(ctx, args.matchId, key);
      if (row.status !== "waiting" || row.hostKey !== key) {
        throw new Error("キャンセルできるのは待機中の部屋だけ");
      }
      const db = ctx.db<typeof schema>();
      const updated = await db
        .update(schema.onlineMatches)
        .set({ status: "cancelled", updatedAt: new Date() })
        .where(eq(schema.onlineMatches.id, row.id))
        .returning();
      ctx.invalidateQueries();
      return matchView(updated[0] ?? row, key);
    },
  }),

  onlineSurrender: defineAction({
    description: "Surrenders an active online match; the opponent wins and ratings settle.",
    request: z.object({ token: tokenSchema, matchId: z.number().int().positive() }),
    response: matchViewSchema,
    async handler(ctx, args): Promise<MatchView> {
      const key = await hashToken(args.token);
      const row = await loadMatch(ctx, args.matchId, key);
      if (row.status !== "active") throw new Error("対戦中ではない");
      const winner = row.hostKey === key ? "guest" : "host";
      return matchView(await finishMatch(ctx, row, winner), key);
    },
  }),

  onlineClaimTimeout: defineAction({
    description:
      "Claims the win in an active online match whose opponent has been unreachable for over 90 seconds.",
    request: z.object({ token: tokenSchema, matchId: z.number().int().positive() }),
    response: matchViewSchema,
    async handler(ctx, args): Promise<MatchView> {
      const key = await hashToken(args.token);
      const row = await loadMatch(ctx, args.matchId, key);
      if (row.status !== "active") throw new Error("対戦中ではない");
      const opponentSeenAt = row.hostKey === key ? row.guestSeenAt : row.hostSeenAt;
      if (opponentSeenAt == null || Date.now() - opponentSeenAt < 90 * 1000) {
        throw new Error("相手はまだ接続中");
      }
      const winner = row.hostKey === key ? "host" : "guest";
      return matchView(await finishMatch(ctx, row, winner), key);
    },
  }),

  onlinePublishState: defineAction({
    description:
      "Host only: publishes the round's selection-phase battle state so the guest can mirror it and choose their skills.",
    request: z.object({
      token: tokenSchema,
      matchId: z.number().int().positive(),
      stateJson: z.string().min(2).max(400_000),
    }),
    response: matchViewSchema,
    async handler(ctx, args): Promise<MatchView> {
      const key = await hashToken(args.token);
      const row = await loadMatch(ctx, args.matchId, key);
      if (row.hostKey !== key || row.status !== "active") {
        throw new Error("ホストだけが状態を公開できる");
      }
      JSON.parse(args.stateJson);
      const db = ctx.db<typeof schema>();
      const updated = await db
        .update(schema.onlineMatches)
        .set({ stateJson: args.stateJson, hostSeenAt: Date.now(), updatedAt: new Date() })
        .where(eq(schema.onlineMatches.id, row.id))
        .returning();
      ctx.invalidateQueries();
      return matchView(updated[0] ?? row, key);
    },
  }),

  onlineSubmitRound: defineAction({
    description:
      "Submits one player's selections for the current round of an online match; when both are in, the round moves to resolving on the host.",
    request: z.object({
      token: tokenSchema,
      matchId: z.number().int().positive(),
      round: z.number().int().positive(),
      submitJson: z.string().min(2).max(400_000),
    }),
    response: matchViewSchema,
    async handler(ctx, args): Promise<MatchView> {
      const key = await hashToken(args.token);
      const row = await loadMatch(ctx, args.matchId, key);
      if (row.status !== "active" || row.phase !== "select") {
        throw new Error("今は選択を受け付けていない");
      }
      if (args.round !== row.round) throw new Error("ターンがずれている");
      JSON.parse(args.submitJson);
      const db = ctx.db<typeof schema>();
      const isHost = row.hostKey === key;
      const patch = isHost
        ? { hostSubmitJson: args.submitJson, hostSeenAt: Date.now() }
        : { guestSubmitJson: args.submitJson, guestSeenAt: Date.now() };
      const bothIn =
        (isHost ? args.submitJson : row.hostSubmitJson) != null &&
        (isHost ? row.guestSubmitJson : args.submitJson) != null;
      const updated = await db
        .update(schema.onlineMatches)
        .set({
          ...patch,
          phase: bothIn ? ("resolving" as const) : row.phase,
          updatedAt: new Date(),
        })
        .where(eq(schema.onlineMatches.id, row.id))
        .returning();
      ctx.invalidateQueries();
      return matchView(updated[0] ?? row, key);
    },
  }),

  // 同時演出 (2026-12-17): the host streams the resolving
  // round's snapshots as they happen, so the guest watches
  // the same演出 at the same time instead of seeing
  // nothing until the host's whole round has played out.
  onlinePublishStream: defineAction({
    description:
      "Host only: streams the in-progress round playback snapshots to the guest during resolution.",
    request: z.object({
      token: tokenSchema,
      matchId: z.number().int().positive(),
      round: z.number().int().positive(),
      playbackJson: z.string().min(2).max(2_000_000),
    }),
    response: matchViewSchema,
    async handler(ctx, args): Promise<MatchView> {
      const key = await hashToken(args.token);
      const row = await loadMatch(ctx, args.matchId, key);
      if (row.hostKey !== key || row.status !== "active") {
        throw new Error("ホストだけがストリームを公開できる");
      }
      if (row.phase !== "resolving" || args.round !== row.round) {
        throw new Error("解決中のターンではない");
      }
      JSON.parse(args.playbackJson);
      const db = ctx.db<typeof schema>();
      const updated = await db
        .update(schema.onlineMatches)
        .set({
          playbackJson: args.playbackJson,
          playbackRound: args.round,
          hostSeenAt: Date.now(),
          updatedAt: new Date(),
        })
        .where(eq(schema.onlineMatches.id, row.id))
        .returning();
      return matchView(updated[0] ?? row, key);
    },
  }),

  // 同時演出 (2026-12-17): either player publishes an
  // instant event (item use) the moment its cut-in starts,
  // so the opponent sees the same演出 at the same time.
  // Events for the current round accumulate in playbackJson
  // until the round's streamed playback replaces them.
  onlinePublishEvent: defineAction({
    description:
      "Publishes an instant in-battle event (item use) so the opponent sees the演出 immediately.",
    request: z.object({
      token: tokenSchema,
      matchId: z.number().int().positive(),
      eventJson: z.string().min(2).max(50_000),
    }),
    response: matchViewSchema,
    async handler(ctx, args): Promise<MatchView> {
      const key = await hashToken(args.token);
      const row = await loadMatch(ctx, args.matchId, key);
      if (row.status !== "active") throw new Error("対戦中ではない");
      const ev = JSON.parse(args.eventJson) as Record<string, unknown>;
      ev.side = row.hostKey === key ? "host" : "guest";
      let events: unknown[] = [];
      try {
        const cur = row.playbackJson
          ? (JSON.parse(row.playbackJson) as { kind?: string; round?: number; events?: unknown[] })
          : null;
        if (cur?.kind === "events" && cur.round === row.round && Array.isArray(cur.events)) {
          events = cur.events;
        }
      } catch {
        events = [];
      }
      events.push(ev);
      const db = ctx.db<typeof schema>();
      const updated = await db
        .update(schema.onlineMatches)
        .set({
          playbackJson: JSON.stringify({ kind: "events", round: row.round, events }),
          playbackRound: row.round,
          ...(row.hostKey === key
            ? { hostSeenAt: Date.now() }
            : { guestSeenAt: Date.now() }),
          updatedAt: new Date(),
        })
        .where(eq(schema.onlineMatches.id, row.id))
        .returning();
      return matchView(updated[0] ?? row, key);
    },
  }),

  onlinePublishRound: defineAction({
    description:
      "Host only: publishes a resolved round's playback and the next round's selection state, or settles the match when the battle ended.",
    request: z.object({
      token: tokenSchema,
      matchId: z.number().int().positive(),
      resolvedRound: z.number().int().positive(),
      nextRound: z.number().int().positive(),
      playbackJson: z.string().min(2).max(2_000_000),
      nextStateJson: z.string().min(2).max(400_000).nullable(),
      finished: z.boolean(),
      winnerSide: z.enum(["host", "guest"]).nullable(),
    }),
    response: matchViewSchema,
    async handler(ctx, args): Promise<MatchView> {
      const key = await hashToken(args.token);
      const row = await loadMatch(ctx, args.matchId, key);
      if (row.hostKey !== key || row.status !== "active") {
        throw new Error("ホストだけがターンを公開できる");
      }
      if (row.phase !== "resolving" || args.resolvedRound !== row.round) {
        throw new Error("解決中のターンではない");
      }
      JSON.parse(args.playbackJson);
      if (args.nextStateJson) JSON.parse(args.nextStateJson);
      const db = ctx.db<typeof schema>();
      const updated = await db
        .update(schema.onlineMatches)
        .set({
          playbackJson: args.playbackJson,
          playbackRound: args.resolvedRound,
          stateJson: args.nextStateJson ?? row.stateJson,
          round: args.finished ? row.round : args.nextRound,
          phase: args.finished ? ("finished" as const) : ("select" as const),
          hostSubmitJson: null,
          guestSubmitJson: null,
          hostSeenAt: Date.now(),
          updatedAt: new Date(),
        })
        .where(eq(schema.onlineMatches.id, row.id))
        .returning();
      const next = updated[0] ?? row;
      if (args.finished) {
        if (!args.winnerSide) throw new Error("勝者が指定されていない");
        return matchView(await finishMatch(ctx, next, args.winnerSide), key);
      }
      ctx.invalidateQueries();
      return matchView(next, key);
    },
  }),
};
