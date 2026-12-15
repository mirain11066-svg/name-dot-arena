UPDATE `cards` SET `hp` = 200 WHERE `hp` > 200 AND `rarity` != 'splr' AND `appearance` NOT LIKE '%buchinyan%';
