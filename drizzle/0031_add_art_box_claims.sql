CREATE TABLE art_box_claims (
  box_id TEXT PRIMARY KEY NOT NULL,
  card_name TEXT NOT NULL UNIQUE,
  claimed_at INTEGER NOT NULL
);
