CREATE TABLE score_attack (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  week_key TEXT NOT NULL,
  player_key TEXT NOT NULL,
  player_name TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  reward_claimed INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX score_attack_week_player ON score_attack (week_key, player_key);
