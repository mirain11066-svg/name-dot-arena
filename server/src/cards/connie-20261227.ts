// @ts-nocheck
// nda-connie-v1 コニー・スプリンガー乃木憂助仕様・未來指定SR固定 (2026-12-27、新規生成ドット絵)
// SRウィンド・ブレイブ「小柄なムードメーカー」HP925こうげき39ぼうぎょ33すばやさ47。
// 立体機動の斬撃248近単・30%ひるみ・クリティカル率20%、陽気な声かけ威力-遠味方全体CT4・
// こうげきとすばやさ1段階上昇＋状態異常1つ治す（battle側）。
// アビリティ「身軽な機動」は攻撃を受けた時30%で回避（1ターン1回まで）、回避時にすばやさ1段階上昇（battle側）。
// 既存species shingeki002を維持し、旧定義（HP902等）より先に解決して所持済みも寄せる。
// 裸名「コニー」「こにー」は約束のネバーランドのコニーと衝突するため別名に入れず、
// collisions.ts の作品選択候補で選べるようにする。
import { extraFixedCard } from "../card-core";
export const CONNIE_RARITY = { shingeki002: "sr" };
export const CONNIE_HP = { shingeki002: 925 };
const ALIASES = ["コニー・スプリンガー", "こにー・すぷりんがー", "コニースプリンガー", "こにーすぷりんがー", "Connie Springer", "Springer Connie", "コニー・スプリンガー（進撃の巨人）", "進撃の巨人のコニー・スプリンガー", "進撃の巨人のコニー"];
export function connie20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("コニー・スプリンガー", {
    epithet: "小柄なムードメーカー", classId: "ranger", elementId: "wind", subElementId: "brave",
    hp: 925, atk: 39, spd: 47, form: "humanoid", species: "shingeki002",
    skin: "#ffe0d0", hair: "#8a7a68", primary: "#8a5a34", secondary: "#5a6b46", accent: "#c8d4dc",
    s1: ["立体機動の斬撃", 248, "wind"],
    d1: "立体機動で急接近して相手1体を近距離から斬り込む。ヒットした相手を30%でひるみ状態にし、クリティカル率が20%になる。",
    s2: ["陽気な声かけ", 0, "brave"],
    d2: "陽気な声かけで味方全体のこうげきとすばやさを1段階上げ、状態異常を1つ治す。使った後は4ターン使えない。",
    ab: ["身軽な機動", "攻撃を受けた時、30%の確率で回避する（1ターンに1回まで）。回避した時、自分のすばやさが1段階上がる。"],
  });
  return { ...c, rarity: "sr", def: 33 };
}
