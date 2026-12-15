UPDATE cards SET hp = CASE
  WHEN rarity = 'splr' THEN CAST(min(900, max(650, ROUND(480 + hp))) AS INTEGER)
  ELSE CAST(min(400, max(200, ROUND(140 + hp * 1.05))) AS INTEGER)
END;
