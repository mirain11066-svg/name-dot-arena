ALTER TABLE cards ADD COLUMN intel INTEGER NOT NULL DEFAULT 10;
--> statement-breakpoint
UPDATE cards SET intel = atk;
