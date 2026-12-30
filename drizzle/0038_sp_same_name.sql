-- nda-sp-same-name-v1: モンスターとSPの同名共存
CREATE TABLE cards_spname_new (
  id integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  name text NOT NULL, epithet text NOT NULL,
  class_id text NOT NULL, element_id text NOT NULL,
  rarity text NOT NULL,
  level integer DEFAULT 1 NOT NULL, exp integer DEFAULT 0 NOT NULL,
  hp integer NOT NULL, atk integer NOT NULL,
  intel integer DEFAULT 10 NOT NULL,
  def integer NOT NULL, spd integer NOT NULL,
  skill1_name text NOT NULL, skill1_power integer NOT NULL,
  skill1_desc text, skill1_element text,
  skill2_name text NOT NULL, skill2_power integer NOT NULL,
  skill2_desc text, skill2_element text,
  ability_name text, ability_desc text, sub_element_id text,
  appearance text NOT NULL, scene text, art_blob_key text,
  serial_no integer, cert_code text,
  premium integer DEFAULT 0 NOT NULL,
  effect_sleeve text,
  atk_boost integer DEFAULT 0 NOT NULL,
  def_boost integer DEFAULT 0 NOT NULL,
  spd_boost integer DEFAULT 0 NOT NULL,
  ai_designed integer DEFAULT 0 NOT NULL,
  wins integer DEFAULT 0 NOT NULL, losses integer DEFAULT 0 NOT NULL,
  created_at integer NOT NULL
);
INSERT INTO cards_spname_new (id,name,epithet,class_id,element_id,rarity,level,exp,hp,atk,intel,def,spd,skill1_name,skill1_power,skill1_desc,skill1_element,skill2_name,skill2_power,skill2_desc,skill2_element,ability_name,ability_desc,sub_element_id,appearance,scene,art_blob_key,serial_no,cert_code,premium,effect_sleeve,atk_boost,def_boost,spd_boost,ai_designed,wins,losses,created_at) SELECT id,name,epithet,class_id,element_id,rarity,level,exp,hp,atk,intel,def,spd,skill1_name,skill1_power,skill1_desc,skill1_element,skill2_name,skill2_power,skill2_desc,skill2_element,ability_name,ability_desc,sub_element_id,appearance,scene,art_blob_key,serial_no,cert_code,premium,effect_sleeve,atk_boost,def_boost,spd_boost,ai_designed,wins,losses,created_at FROM cards;
DROP TABLE cards;
ALTER TABLE cards_spname_new RENAME TO cards;
CREATE UNIQUE INDEX cards_serial_no_unique ON cards (serial_no);
CREATE UNIQUE INDEX cards_cert_code_unique ON cards (cert_code);
CREATE UNIQUE INDEX cards_name_mode_unique ON cards (name, (class_id = 'item'));
