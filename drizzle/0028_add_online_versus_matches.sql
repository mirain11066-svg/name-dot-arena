CREATE TABLE `online_players` (
	`key` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`rating` integer DEFAULT 1200 NOT NULL,
	`wins` integer DEFAULT 0 NOT NULL,
	`losses` integer DEFAULT 0 NOT NULL,
	`streak` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `online_matches` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`code` text,
	`mode` text NOT NULL,
	`status` text NOT NULL,
	`host_key` text NOT NULL,
	`guest_key` text,
	`host_name` text NOT NULL,
	`guest_name` text,
	`host_deck` text NOT NULL,
	`guest_deck` text,
	`round` integer DEFAULT 1 NOT NULL,
	`phase` text DEFAULT 'select' NOT NULL,
	`state_json` text,
	`host_submit_json` text,
	`guest_submit_json` text,
	`playback_json` text,
	`playback_round` integer DEFAULT 0 NOT NULL,
	`winner_side` text,
	`rank_json` text,
	`host_seen_at` integer NOT NULL,
	`guest_seen_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `online_matches_code_unique` ON `online_matches` (`code`);
