ALTER TABLE `cards` ADD COLUMN `serial_no` integer;
--> statement-breakpoint
ALTER TABLE `cards` ADD COLUMN `cert_code` text;
--> statement-breakpoint
CREATE UNIQUE INDEX `cards_serial_no_unique` ON `cards` (`serial_no`);
--> statement-breakpoint
CREATE UNIQUE INDEX `cards_cert_code_unique` ON `cards` (`cert_code`);
