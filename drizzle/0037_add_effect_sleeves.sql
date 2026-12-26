ALTER TABLE cards ADD COLUMN effect_sleeve text;
ALTER TABLE profile ADD COLUMN heart_sleeves integer DEFAULT 0 NOT NULL;
ALTER TABLE profile ADD COLUMN star_sleeves integer DEFAULT 0 NOT NULL;
