ALTER TABLE profile ADD COLUMN user_id TEXT;
--> statement-breakpoint
CREATE UNIQUE INDEX profile_user_id_unique ON profile (user_id);
--> statement-breakpoint
ALTER TABLE profile ADD COLUMN rank_rate INTEGER NOT NULL DEFAULT 1200;
--> statement-breakpoint
ALTER TABLE profile ADD COLUMN rank_wins INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE profile ADD COLUMN rank_losses INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE profile ADD COLUMN rank_streak INTEGER NOT NULL DEFAULT 0;
