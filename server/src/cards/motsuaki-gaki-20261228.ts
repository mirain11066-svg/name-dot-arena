// @ts-nocheck
// nda-motsuaki-gaki-v1 もつあきのガキ未來仕様で新規追加 (2026-12-28、添付参考でドット絵新規生成・文字なし・横構図・薄暗い部屋と漫画ゲームお菓子の山)
// SRクリーピー単独「ゴブリンみてえなクソガキ」HP890こうげき35ぼうぎょ30すばやさ45。
// これ僕のぉおおお！230近単（20%で相手の能力上昇をすべて自分のものにする、battle側）CTなし、ヘコヘコ200近単（30%で拘束、effects表）CTなし。
// アビリティ「剥き出しの欲望」は相手の能力が上昇すると自分も同じ能力が上昇し、その度に最大HP2%のダメージを受ける（battle側、段階制）。
// 「もつガキ」でもヒット。既存に同名登録なし（照合済み）。species motsugaki。
import { extraFixedCard } from "../card-core";
export const MOTSUAKI_GAKI_RARITY = { "motsugaki": "sr" };
export const MOTSUAKI_GAKI_HP = { "motsugaki": 890 };
const ALIASES = ["もつあきのガキ", "もつあきのがき", "もつガキ", "もつがき"];
export function motsuakiGaki20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("もつあきのガキ", {
    epithet: "ゴブリンみてえなクソガキ", classId: "assassin", elementId: "creepy",
    hp: 890, atk: 35, spd: 45, form: "humanoid", species: "motsugaki",
    skin: "#ffe3d6", hair: "#1a1a22", primary: "#f4f0e6", secondary: "#3a3f4a", accent: "#e8762a",
    s1: ["これ僕のぉおおお！", 230, "creepy"],
    d1: "醜い独占欲で敵単体に近距離から襲いかかる。20%の確率で相手の能力上昇をすべて自分のものにする。",
    s2: ["ヘコヘコ", 200, "creepy"],
    d2: "必死になってアレを振り、敵単体に近距離から襲いかかる。30%の確率で相手を拘束状態にする。",
    ab: ["剥き出しの欲望", "相手の能力が上昇すると、自分も同じ能力が上昇する。その度に最大HPの2%のダメージを受ける。"],
  });
  return { ...c, rarity: "sr", def: 30 };
}
