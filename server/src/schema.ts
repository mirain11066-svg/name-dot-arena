// Drizzle schema for this space: the player's card collection and coin wallet.

import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const cards = sqliteTable("cards", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull().unique(),
  epithet: text("epithet").notNull(),
  classId: text("class_id").notNull(),
  elementId: text("element_id").notNull(),
  rarity: text("rarity", {
    enum: ["normal", "rare", "sr", "super", "ultra", "legend", "sp", "splr"],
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
  rankRate: integer("rank_rate").notNull().default(1200),
  rankWins: integer("rank_wins").notNull().default(0),
  rankLosses: integer("rank_losses").notNull().default(0),
  rankStreak: integer("rank_streak").notNull().default(0),
  // The player's own in-game name and chosen avatar type
  // (avatar-m01..m30 / f01..f30 artwork in the client),
  // decided on first launch — name first, then avatar —
  // and changeable any time from the top bar. Null until
  // the player has set them up.
  playerName: text("player_name"),
  avatarId: text("avatar_id"),
});

export const blankCards = sqliteTable("blank_cards", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  rarity: text("rarity", {
    enum: ["normal", "rare", "super", "ultra", "legend"],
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
  rating: integer("rating").notNull().default(1200),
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
