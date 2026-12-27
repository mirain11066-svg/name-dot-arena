// @ts-nocheck
// nda-cofagrigus-v2 デスカーン乃木憂助仕様で既存上書き (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図・古代の墓所と青い炎)
// SRホラー・ファイア「かんおけポケモン」HP860こうげき38ぼうぎょ45すばやさ26。
// たたりめ150遠単・状態異常の相手には威力2倍・CT3、おにび50遠単・必ずやけど。
// アビリティ「ミイラ」は自分をこうげきした相手のアビリティを35%でミイラにする（battle側、
// ミイラ化した相手の元アビリティは無効化され表示もミイラになる）。
// speciesは既存"cofagrigus"のまま。
import { extraFixedCard } from "../card-core";
export const COFAGRIGUS_RARITY = { "cofagrigus": "sr" };
export const COFAGRIGUS_HP = { "cofagrigus": 860 };
const ALIASES = ["デスカーン", "ですかーん", "Cofagrigus", "cofagrigus", "ポケモンのデスカーン", "デスカーン（ポケモン）", "ポケットモンスターのデスカーン", "デスカーン（ポケットモンスター）", "ぽけもんのですかーん"];
export function cofagrigus20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("デスカーン", {
    epithet: "かんおけポケモン", classId: "monster", elementId: "horror", subElementId: "fire",
    hp: 860, atk: 38, spd: 26, form: "golem", species: "cofagrigus",
    skin: "#c9a227", hair: "#2e6f73", primary: "#c9a227", secondary: "#2e6f73", accent: "#3ec6e0",
    s1: ["たたりめ", 150, "horror"],
    d1: "怨念のまなざしで相手1体を遠距離から攻撃する。状態異常の相手には威力が2倍になる。使った後は3ターン使えない。",
    s2: ["おにび", 50, "fire"],
    d2: "青い炎を相手1体へ遠距離から放つ。ヒットした相手を必ずやけど状態にする。",
    ab: ["ミイラ", "自分をこうげきした相手のアビリティを35%の確率でミイラにする。"],
  });
  return { ...c, rarity: "sr", def: 45 };
}
