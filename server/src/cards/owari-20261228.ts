// @ts-nocheck
// nda-owari-v1 尾張（アズールレーン）乃木憂助仕様で新規追加 (2026-12-28、衣装を変えて生成したドット絵・文字なし・横構図・海と夕焼け、白い着物風軍装＋艦の艤装)
// SSRウォータ・メタル「重桜の戦艦」HP1040こうげき45ぼうぎょ42すばやさ29。
// 主砲斉射280遠単（30%でひるみ、effects表）CTなし、副砲弾幕128遠全（各10%でやけど、effects表）CT2。
// アビリティ「重装甲」は攻撃された時30%でダメージ半減（battle側 owariDmg）、HP半分以下でぼうぎょ1段階上昇・1試合1回（battle側）。
// 既存に尾張／アズールレーンのカードなし（照合済み、「おわりのだいち」は別物）。species azowari。
import { extraFixedCard } from "../card-core";
export const OWARI_RARITY = { "azowari": "ultra" };
export const OWARI_HP = { "azowari": 1040 };
const ALIASES = ["尾張", "おわり", "アズールレーンの尾張", "尾張（アズールレーン）", "あずーるれーんのおわり", "アズレンの尾張", "あずれんのおわり", "Owari", "owari"];
export function owari20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("尾張", {
    epithet: "重桜の戦艦", classId: "warrior", elementId: "water", subElementId: "metal",
    hp: 1040, atk: 45, spd: 29, form: "humanoid", species: "azowari",
    skin: "#ffe3d6", hair: "#e8e0c8", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f",
    s1: ["主砲斉射", 280, "metal"],
    d1: "主砲を一斉に撃ち、相手1体を遠距離から砲撃する。30%の確率で相手をひるみ状態にする。",
    s2: ["副砲弾幕", 128, "flame"],
    d2: "副砲の弾幕で敵全体を遠距離から焼く。それぞれ10%の確率で相手をやけど状態にする。使った後は2ターン使えない。",
    ab: ["重装甲", "攻撃された時、30%の確率で受けるダメージが半分になる。HPが半分以下になると、1試合に1回だけぼうぎょが1段階上がる。"],
  });
  return { ...c, rarity: "ultra", def: 42 };
}
