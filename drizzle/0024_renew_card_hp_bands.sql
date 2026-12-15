UPDATE cards SET hp = CASE
  WHEN rarity = 'splr' THEN CAST(min(1650, max(1200, ROUND(1200 + (hp - 650) * 1.8))) AS INTEGER)
  WHEN rarity = 'legend' THEN CAST(min(1650, max(1200, ROUND(1200 + (hp - 200) * 2.25))) AS INTEGER)
  WHEN hp >= 400 AND hp <= 600 THEN hp
  ELSE CAST(min(600, max(400, ROUND(400 + (hp - 200)))) AS INTEGER)
END;
