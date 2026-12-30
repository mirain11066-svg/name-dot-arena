CREATE TABLE IF NOT EXISTS card_owners (
  card_key TEXT PRIMARY KEY NOT NULL,
  owner_key TEXT NOT NULL,
  card_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'owned',
  source TEXT NOT NULL DEFAULT 'summon',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS card_owner_stats (
  id INTEGER PRIMARY KEY,
  total_copies INTEGER NOT NULL DEFAULT 0,
  unique_cards INTEGER NOT NULL DEFAULT 0,
  duplicate_copies INTEGER NOT NULL DEFAULT 0,
  duplicate_keys INTEGER NOT NULL DEFAULT 0,
  seeded_at INTEGER NOT NULL DEFAULT 0
);
