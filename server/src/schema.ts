// Drizzle schema for this space: the player's card collection and coin wallet.

import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const cards = sqliteTable("cards", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(), // nda-sp-same-name-v1 モンスターとSPは同名共存（名前+SPかどうかで一意はDB側index）
  epithet: text("epithet").notNull(),
  classId: text("class_id").notNull(),
  elementId: text("element_id").notNull(),
  rarity: text("rarity", {
    enum: ["normal", "rare", "sr", "ultra", "legend", "lr"],
  }).notNull(),
  level: integer("level").notNull().default(1),
  exp: integer("exp").notNull().default(0),
  hp: integer("hp").notNull(),
  atk: integer("atk").notNull(),
  intel: integer("intel").notNull().default(10),
  def: integer("def").notNull(),
  spd: integer("spd").notNull(),
  skill1Name: text("skill1_name").notNull(),
  skill1Power: integer("skill1_power").notNull(),
  skill1Desc: text("skill1_desc"),
  skill1Element: text("skill1_element"),
  skill2Name: text("skill2_name").notNull(),
  skill2Power: integer("skill2_power").notNull(),
  skill2Desc: text("skill2_desc"),
  skill2Element: text("skill2_element"),
  abilityName: text("ability_name"),
  abilityDesc: text("ability_desc"),
  subElementId: text("sub_element_id"),
  appearance: text("appearance").notNull(),
  scene: text("scene"),
  artBlobKey: text("art_blob_key"),
  serialNo: integer("serial_no").unique(),
  certCode: text("cert_code").unique(),
  // プレミアム化 (shop プレミアムスリーブ, 5000CP): 1 once
  // the seal has been stuck on — the card wears the gold
  // rainbow premium frame everywhere it appears.
  premium: integer("premium").notNull().default(0),
  // エフェクトスリーブ (nda-effect-sleeve-v1 / nda-sound-sleeve-v1):
  // "heart" | "star" | "sound" | null。
  // ショップで各3000CP、カードに装着すると表示・バトルで演出が出る。
  effectSleeve: text("effect_sleeve"),
  // ステータス強化 (パワーベリー等): こうげき/ぼうぎょ/すばやさ
  // 合計+10まで。atk/def/spd本体は基礎値のまま。
  atkBoost: integer("atk_boost").notNull().default(0),
  defBoost: integer("def_boost").notNull().default(0),
  spdBoost: integer("spd_boost").notNull().default(0),
  // 1 when this original card's design came from the AI
  // name-reading design (Muse inference / Workers AI),
  // 0 for fixed characters and the deterministic fallback.
  // Only AI designs are locked into the canonical registry,
  // so a fallback card made while generation was down never
  // becomes the shared canonical design for its name.
  aiDesigned: integer("ai_designed").notNull().default(0),
  wins: integer("wins").notNull().default(0),
  losses: integer("losses").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const profile = sqliteTable("profile", {
  id: integer("id").primaryKey(),
  coins: integer("coins").notNull().default(0),
  // The player's unique, permanent user ID (assigned once,
  // never reassigned — even a data reset keeps it), shown
  // on the ランクマッチ screen.
  userId: text("user_id").unique(),
  // ランクマッチ ladder state: rating, record and the
  // current win streak (streak feeds the rating bonus).
  rankRate: integer("rank_rate").notNull().default(1000),
  rankWins: integer("rank_wins").notNull().default(0),
  rankLosses: integer("rank_losses").notNull().default(0),
  rankStreak: integer("rank_streak").notNull().default(0),
  // The player's own in-game name and chosen avatar type
  // (avatar-m01..m50 / f01..f50 artwork in the client),
  // decided on first launch — name first, then avatar —
  // and changeable any time from the top bar. Null until
  // the player has set them up.
  playerName: text("player_name"),
  avatarId: text("avatar_id"),
  // サモンエナジー (player request 2026-12-15): summoning a
  // new card costs 1, max 50, +1 every 10 minutes.
  // summonEnergyAt is the ms timestamp the stored energy
  // count was last settled at (regen remainder anchor).
  summonEnergy: integer("summon_energy").notNull().default(50),
  summonEnergyAt: integer("summon_energy_at"),
  // プレミアムスリーブ inventory bought in the ショップ
  // (5000CP each); applying one premium-izes a card.
  premiumSeals: integer("premium_seals").notNull().default(0),
  // パワーベリー (ショップ1500CP): 使うとカードのこうげき+1。
  powerFruits: integer("power_fruits").notNull().default(0),
  // マッサラサラダ (ショップ100CP): 強化分を全部元に戻す。
  resetFruits: integer("reset_fruits").notNull().default(0),
  // カチコチメロン (ショップ1500CP): ぼうぎょ+1。
  defFruits: integer("def_fruits").notNull().default(0),
  // スピードグレープ (ショップ1500CP): すばやさ+1。
  spdFruits: integer("spd_fruits").notNull().default(0),
  // 英霊のしずく (nda-eirei-shizuku-v1、ショップ10000ジュエル): 使うと大量EXP。
  eireiDrops: integer("eirei_drops").notNull().default(0),
  // 虹色の大結晶 (nda-rainbow-crystal-v1、あいことば「レベルマックス」専用・ショップ販売なし): 使うとモンスターがLv100。
  rainbowCrystals: integer("rainbow_crystals").notNull().default(0),
  // エフェクトスリーブ所持数 (nda-effect-sleeve-v1、各3000CP)。
  heartSleeves: integer("heart_sleeves").notNull().default(0),
  starSleeves: integer("star_sleeves").notNull().default(0),
  soundSleeves: integer("sound_sleeves").notNull().default(0), // nda-sound-sleeve-v1
  // プレイヤーレベル (nda-player-level-v1): 累計経験値と
  // 選択中の称号ID。レベルは経験値から算出 (1〜100)。
  playerExp: integer("player_exp").notNull().default(0),
  titleId: text("title_id"),
});

export const blankCards = sqliteTable("blank_cards", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  rarity: text("rarity", {
    enum: ["normal", "rare", "sr", "ultra", "legend"],
  }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// A named deck the player built ahead of battle: up to three
// monster card ids and up to three item card ids, stored as
// JSON arrays in deployment order.
export const decks = sqliteTable("decks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  cardIds: text("card_ids").notNull().default("[]"),
  itemIds: text("item_ids").notNull().default("[]"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// One row per claimed quest （お題）: the claim itself is the
// record that a reward was handed out, and claiming
// "collect10" is what unlocks item summoning.
export const questClaims = sqliteTable("quest_claims", {
  questKey: text("quest_key").primaryKey(),
  claimedAt: integer("claimed_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// ---- Online versus （だれかと) ----
// A player is identified by the hash of a random token the
// client keeps on its device (never the token itself), so
// two browsers / two shared-space viewers are two players
// even though the collection and profile rows are shared.
// Rating moves only in ランクマッチ (mode "league").
export const onlinePlayers = sqliteTable("online_players", {
  key: text("key").primaryKey(),
  name: text("name").notNull(),
  rating: integer("rating").notNull().default(1000),
  wins: integer("wins").notNull().default(0),
  losses: integer("losses").notNull().default(0),
  streak: integer("streak").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// One online match. The host's client is authoritative for
// battle resolution (the engine lives in the client): both
// players submit their round selections, the host resolves
// the round and publishes a playback of state snapshots plus
// the next round's selection state, which the guest mirrors.
// Decks, states, submissions and playbacks are JSON text.
export const onlineMatches = sqliteTable("online_matches", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  // Room code for カスタムマッチ (null for matchmade games).
  code: text("code").unique(),
  mode: text("mode", { enum: ["league", "random", "custom"] }).notNull(),
  status: text("status", {
    enum: ["waiting", "active", "finished", "cancelled"],
  }).notNull(),
  hostKey: text("host_key").notNull(),
  guestKey: text("guest_key"),
  hostName: text("host_name").notNull(),
  guestName: text("guest_name"),
  hostDeck: text("host_deck").notNull(),
  guestDeck: text("guest_deck"),
  round: integer("round").notNull().default(1),
  phase: text("phase", { enum: ["select", "resolving", "finished"] })
    .notNull()
    .default("select"),
  // Canonical selection-phase battle state (host orientation)
  // published by the host at each round start.
  stateJson: text("state_json"),
  hostSubmitJson: text("host_submit_json"),
  guestSubmitJson: text("guest_submit_json"),
  // Snapshots of the last resolved round, for the guest's
  // mirrored playback.
  playbackJson: text("playback_json"),
  playbackRound: integer("playback_round").notNull().default(0),
  winnerSide: text("winner_side", { enum: ["host", "guest"] }),
  // Per-side rating movement once finished (league only).
  rankJson: text("rank_json"),
  hostSeenAt: integer("host_seen_at").notNull(),
  guestSeenAt: integer("guest_seen_at"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// ---- オリジナルイラスト箱 (2026-12-16) ----
// One row per box illustration that has been taken out of
// the box for an original summon (see server/src/art-box.ts).
// boxId is the primary key so an illustration can never be
// assigned twice; cardName is unique so the same name always
// re-attaches to the same illustration, even after the card
// is deleted or the save is reset (claims survive resetAllData
// on purpose — a used illustration never returns to the box).
export const artBoxClaims = sqliteTable("art_box_claims", {
  boxId: text("box_id").primaryKey(),
  cardName: text("card_name").notNull().unique(),
  claimedAt: integer("claimed_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// ---- 正規カード台帳 (canonical registry, 2026-12-16) ----
// Original cards generated on a player's device are
// integrated into the server when they appear via QR code
// summon or online versus (and when their picture is stored
// through saveCardArt). The FIRST registration for a
// normalized name is canonical and shared by everyone:
// later duplicates for the same name are discarded and the
// canonical card / illustration is served instead. QR codes
// and online decks reference cards by id / canonical name
// key, and the opponent fetches the canonical illustration.
export const canonicalCards = sqliteTable("canonical_cards", {
  // Normalized name (NFKC, trimmed, spaces collapsed,
  // latin lower-cased) — the canonical identity.
  nameKey: text("name_key").primaryKey(),
  name: text("name").notNull(),
  // Sanitized fighter JSON of the first-registered card.
  cardJson: text("card_json").notNull(),
  // Canonical illustration: blob key, or "ext:<url>" when
  // stored in external object storage (R2 etc.).
  artBlobKey: text("art_blob_key"),
  // SHA-256 of the canonical illustration bytes (dedupe).
  artHash: text("art_hash"),
  source: text("source").notNull().default("summon"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// ---- スコアアタック weekly ranking (2026-12-16) ----
// One row per player per week (best score). Shared across
// devices (rankings are public top-100 + own rank), unlike
// personal collection/profile data which stays per device.
export const scoreAttack = sqliteTable("score_attack", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  weekKey: text("week_key").notNull(),
  playerKey: text("player_key").notNull(),
  playerName: text("player_name").notNull(),
  score: integer("score").notNull().default(0),
  rewardClaimed: integer("reward_claimed").notNull().default(0),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// ---- フレンド (2026-12-18) ----
// Shared tables: a public registry keyed by the permanent
// user ID (NDA-XXXX-XXXX) so ID / QR search can find a
// player, directed friend requests, and a daily gift inbox
// (ガチャチケット1枚 + 100CP, once per friend per JST day;
// the recipient claims from the inbox, which credits their
// own per-device profile).
export const friendPlayers = sqliteTable("friend_players", {
  userId: text("user_id").primaryKey(),
  name: text("name").notNull(),
  avatarId: text("avatar_id"),
  // フレンド対戦申し込み (nda-friend-challenge-v1): 在席と
  // 対戦中かどうか。クライアントが数秒ごとに更新する。
  presenceAt: integer("presence_at").notNull().default(0),
  // 他人のレベル・称号表示 (nda-player-level-v1)。
  level: integer("level").notNull().default(1),
  titleId: text("title_id"),
  inBattle: integer("in_battle").notNull().default(0),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const friendships = sqliteTable("friendships", {
  fromId: text("from_id").notNull(),
  toId: text("to_id").notNull(),
  status: text("status", { enum: ["pending", "accepted"] }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// フレンド対戦申し込み (nda-friend-challenge-v1): 申し込む側が
// カスタムルームを作り、そのコードを相手へ送る。相手が承諾
// したらデッキを選んでその部屋に入る。
export const friendChallenges = sqliteTable("friend_challenges", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fromId: text("from_id").notNull(),
  toId: text("to_id").notNull(),
  roomCode: text("room_code").notNull(),
  status: text("status", { enum: ["pending", "accepted", "declined", "cancelled"] })
    .notNull().default("pending"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
});

export const friendGifts = sqliteTable("friend_gifts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fromId: text("from_id").notNull(),
  toId: text("to_id").notNull(),
  dayKey: text("day_key").notNull(),
  claimed: integer("claimed").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// ---- マイコレ (nda-mycolle-v1, 2026-12-18) ----
// Shared tables: a player's showcase collections (max 20,
// max 3x30 cards each) with a generated background, a name
// and a visibility (private / friend / public). Card
// snapshots are stored as JSON so other players can view
// cards they do not own. Likes / comments / saves
// (bookmarks) and unlocked treasure-chest backgrounds.
export const myCollections = sqliteTable("my_collections", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  ownerId: text("owner_id").notNull(),
  name: text("name").notNull(),
  bgId: text("bg_id").notNull().default("castle"),
  visibility: text("visibility", { enum: ["private", "friend", "public"] })
    .notNull().default("friend"),
  cardsJson: text("cards_json").notNull().default("[]"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
});

export const myColleProfile = sqliteTable("my_colle_profile", {
  userId: text("user_id").primaryKey(),
  visibility: text("visibility", { enum: ["private", "friend", "public"] })
    .notNull().default("friend"),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
});

export const myColleLikes = sqliteTable("my_colle_likes", {
  collectionId: integer("collection_id").notNull(),
  userId: text("user_id").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
});

export const myColleSaves = sqliteTable("my_colle_saves", {
  collectionId: integer("collection_id").notNull(),
  userId: text("user_id").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
});

export const myColleComments = sqliteTable("my_colle_comments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  collectionId: integer("collection_id").notNull(),
  userId: text("user_id").notNull(),
  name: text("name").notNull(),
  text: text("text").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
});

export const myColleBgs = sqliteTable("my_colle_bgs", {
  userId: text("user_id").notNull(),
  bgId: text("bg_id").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
});

// いいねチケット (nda-mycolle-like-ticket-v1): 他人のマイコレに
// いいねされた分だけ持ち主にガチャチケット1枚。1マイコレ×
// 1いいねした人につき生涯1回だけ（いいね解除→再いいねでも
// 増えない）。持ち主が受け取るまで claimed=0 で残り、画面上の
// 数字通知になる。
export const myColleLikeTickets = sqliteTable("my_colle_like_tickets", {
  collectionId: integer("collection_id").notNull(),
  likerId: text("liker_id").notNull(),
  ownerId: text("owner_id").notNull(),
  claimed: integer("claimed").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// ---- トレード (nda-trade-v1, 2026-12-29) ----
// Shared tables. Offered cards are deposited (escrow): the
// row leaves the owner's per-device collection and its full
// snapshot (level/exp/boosts/premium/sleeve/EX species in
// appearance) lives here until the trade completes or is
// cancelled, then the receiver/owner claims it exactly once
// (claimed flags). Sessions = random match / room trade;
// listings = GTS-style public offers with a want condition.
export const tradeSessions = sqliteTable("trade_sessions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").unique(),
  mode: text("mode", { enum: ["random", "room"] }).notNull(),
  status: text("status", {
    enum: ["waiting", "active", "completed", "cancelled", "expired"],
  }).notNull(),
  hostKey: text("host_key").notNull(),
  guestKey: text("guest_key"),
  hostName: text("host_name").notNull(),
  guestName: text("guest_name"),
  hostCardJson: text("host_card_json"),
  guestCardJson: text("guest_card_json"),
  hostConfirm: integer("host_confirm").notNull().default(0),
  guestConfirm: integer("guest_confirm").notNull().default(0),
  hostClaimed: integer("host_claimed").notNull().default(0),
  guestClaimed: integer("guest_claimed").notNull().default(0),
  hostSeenAt: integer("host_seen_at").notNull(),
  guestSeenAt: integer("guest_seen_at"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
});

export const tradeListings = sqliteTable("trade_listings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  // nda-mystery-trade-v1: "gts" 公開募集 / "mystery" 登録同士で
  // 勝手に成立するミステリートレード。
  kind: text("kind", { enum: ["gts", "mystery"] }).notNull().default("gts"),
  status: text("status", {
    enum: ["open", "completed", "cancelled", "expired"],
  }).notNull(),
  ownerKey: text("owner_key").notNull(),
  ownerName: text("owner_name").notNull(),
  cardJson: text("card_json").notNull(),
  wantName: text("want_name"),
  wantRarity: text("want_rarity"),
  wantElement: text("want_element"),
  wantMinLevel: integer("want_min_level").notNull().default(1),
  fulfillerKey: text("fulfiller_key"),
  fulfillerName: text("fulfiller_name"),
  fulfillerCardJson: text("fulfiller_card_json"),
  ownerClaimed: integer("owner_claimed").notNull().default(0),
  fulfillerClaimed: integer("fulfiller_claimed").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull().$defaultFn(() => new Date()),
});

// ---- 世界で1枚だけ所有 (nda-world-unique-owner-v1) ----
// Shared table: one row per card identity (monster/SP +
// species or normalized original name). ownerKey is the
// save identity (device-prefix hash on the Worker). status
// "escrow" while deposited in a trade. Existing duplicate
// holders keep their cards; the first holder is recorded
// here and new acquisition by anyone else is refused.
export const cardOwners = sqliteTable("card_owners", {
  cardKey: text("card_key").primaryKey(),
  ownerKey: text("owner_key").notNull(),
  cardName: text("card_name").notNull(),
  status: text("status", { enum: ["owned", "escrow"] }).notNull().default("owned"),
  source: text("source").notNull().default("summon"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// Backfill bookkeeping for the world-unique rollout: how many
// pre-existing duplicate copies were found across device
// saves (kept, not deleted) when ownership was first seeded.
export const cardOwnerStats = sqliteTable("card_owner_stats", {
  id: integer("id").primaryKey(),
  totalCopies: integer("total_copies").notNull().default(0),
  uniqueCards: integer("unique_cards").notNull().default(0),
  duplicateCopies: integer("duplicate_copies").notNull().default(0),
  duplicateKeys: integer("duplicate_keys").notNull().default(0),
  seededAt: integer("seeded_at").notNull().default(0),
});
