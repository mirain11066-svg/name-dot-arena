// @ts-nocheck
// nda-meowscarada-v2 マスカーニャ乃木憂助仕様で既存上書き (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図・舞台と花吹雪)
// SRリーフ・フェイカー「マジシャンポケモン」HP920こうげき40ぼうぎょ33すばやさ47。
// トリックフラワー220遠単・必ずクリティカル・CT1、つじぎり200近単・30%クリティカル。
// アビリティ「へんげんじざい」は自分の番に選んだ技の属性へ自分の属性が変化する（battle側meowscaradaProtean、タイプ一致・相性・表示へ反映）。
// speciesは既存"meowscarada"のまま。
import { extraFixedCard } from "../card-core";
export const MEOWSCARADA_RARITY = { "meowscarada": "sr" };
export const MEOWSCARADA_HP = { "meowscarada": 920 };
const ALIASES = ["マスカーニャ", "ますかーにゃ", "Meowscarada", "meowscarada", "ポケモンのマスカーニャ", "マスカーニャ（ポケモン）", "ポケットモンスターのマスカーニャ", "マスカーニャ（ポケットモンスター）", "ぽけもんのますかーにゃ"];
export function meowscarada20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("マスカーニャ", {
    epithet: "マジシャンポケモン", classId: "monster", elementId: "leaf", subElementId: "faker",
    hp: 920, atk: 40, spd: 47, form: "cat", species: "meowscarada",
    skin: "#f4f1e4", hair: "#1e4630", primary: "#2e7d32", secondary: "#f4f1e4", accent: "#ec407a",
    s1: ["トリックフラワー", 220, "leaf"],
    d1: "仕込んだ花爆弾を相手1体へ遠距離から投げつける。必ずクリティカルになる。使った後は1ターン使えない。",
    s2: ["つじぎり", 200, "dark"],
    d2: "闇に紛れて相手1体を近距離から切りつける。30%の確率でクリティカルになる。",
    ab: ["へんげんじざい", "自分の番が来ると、自分の属性が選んだ技の属性に変化する。"],
  });
  return { ...c, rarity: "sr", def: 33 };
}
