CREATE TABLE IF NOT EXISTS my_collections (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  owner_id TEXT NOT NULL, name TEXT NOT NULL,
  bg_id TEXT NOT NULL DEFAULT 'castle',
  visibility TEXT NOT NULL DEFAULT 'friend',
  cards_json TEXT NOT NULL DEFAULT '[]',
  created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS my_colle_profile (
  user_id TEXT PRIMARY KEY NOT NULL,
  visibility TEXT NOT NULL DEFAULT 'friend',
  updated_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS my_colle_likes (
  collection_id INTEGER NOT NULL, user_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (collection_id, user_id));
CREATE TABLE IF NOT EXISTS my_colle_saves (
  collection_id INTEGER NOT NULL, user_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (collection_id, user_id));
CREATE TABLE IF NOT EXISTS my_colle_comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  collection_id INTEGER NOT NULL, user_id TEXT NOT NULL,
  name TEXT NOT NULL, text TEXT NOT NULL,
  created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS my_colle_bgs (
  user_id TEXT NOT NULL, bg_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, bg_id));
