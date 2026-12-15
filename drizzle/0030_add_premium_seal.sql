ALTER TABLE cards ADD COLUMN premium integer DEFAULT 0 NOT NULL;
--> statement-breakpoint
ALTER TABLE profile ADD COLUMN premium_seals integer DEFAULT 0 NOT NULL;
