// @ts-nocheck
// nda-exploud-v2 バクオング乃木憂助仕様で既存上書き (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図・洞窟と音波の輪)
// SRノーン・ブレイブ「そうおんポケモン」HP935こうげき40ぼうぎょ34すばやさ35。
// ばくおんぱ140遠全・シールドやみがわり等の効果を貫通・CT2、きあいだま270遠単・20%ミス・CT1。
// アビリティ「きもったま」はホラー相手へのダメージが等倍になる（相性不利/無効を等倍化、battle側calcDamage）。
// speciesは既存"exploud"のまま。
import { extraFixedCard } from "../card-core";
export const EXPLOUD_RARITY = { "exploud": "sr" };
export const EXPLOUD_HP = { "exploud": 935 };
const ALIASES = ["バクオング", "ばくおんぐ", "Exploud", "exploud", "ポケモンのバクオング", "バクオング（ポケモン）", "ポケットモンスターのバクオング", "バクオング（ポケットモンスター）", "ぽけもんのばくおんぐ"];
export function exploud20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("バクオング", {
    epithet: "そうおんポケモン", classId: "monster", elementId: "none", subElementId: "brave",
    hp: 935, atk: 40, spd: 35, form: "beast", species: "exploud",
    skin: "#8a6ac8", hair: "#62468c", primary: "#7d5f9c", secondary: "#f7e08a", accent: "#e23a2e",
    s1: ["ばくおんぱ", 140, "none"],
    d1: "爆音の波で敵全体を遠距離から攻撃する。シールドやみがわり等の効果を貫通する。使った後は2ターン使えない。",
    s2: ["きあいだま", 270, "brave"],
    d2: "気合を込めた弾で相手1体を遠距離から攻撃する。20%の確率でミスする。使った後は1ターン使えない。",
    ab: ["きもったま", "ホラー相手へのダメージが等倍になる。相性で不利になったり効かなくなったりする分も等倍になる。"],
  });
  return { ...c, rarity: "sr", def: 34 };
}
