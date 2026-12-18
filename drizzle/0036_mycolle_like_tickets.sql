-- いいねチケット (nda-mycolle-like-ticket-v1)
CREATE TABLE IF NOT EXISTS my_colle_like_tickets (
  collection_id INTEGER NOT NULL, liker_id TEXT NOT NULL,
  owner_id TEXT NOT NULL, claimed INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (collection_id, liker_id));
