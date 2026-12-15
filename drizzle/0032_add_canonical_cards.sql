CREATE TABLE canonical_cards (
  name_key TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  card_json TEXT NOT NULL,
  art_blob_key TEXT,
  art_hash TEXT,
  source TEXT NOT NULL DEFAULT 'summon',
  created_at INTEGER NOT NULL
);
