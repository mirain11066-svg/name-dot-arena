DROP TABLE entries;
--> statement-breakpoint
CREATE TABLE cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  epithet TEXT NOT NULL,
  class_id TEXT NOT NULL,
  element_id TEXT NOT NULL,
  rarity TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 1,
  exp INTEGER NOT NULL DEFAULT 0,
  hp INTEGER NOT NULL,
  atk INTEGER NOT NULL,
  def INTEGER NOT NULL,
  spd INTEGER NOT NULL,
  skill1_name TEXT NOT NULL,
  skill1_power INTEGER NOT NULL,
  skill2_name TEXT NOT NULL,
  skill2_power INTEGER NOT NULL,
  appearance TEXT NOT NULL,
  wins INTEGER NOT NULL DEFAULT 0,
  losses INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE profile (
  id INTEGER PRIMARY KEY,
  coins INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
INSERT INTO profile (id, coins) VALUES (1, 0);
