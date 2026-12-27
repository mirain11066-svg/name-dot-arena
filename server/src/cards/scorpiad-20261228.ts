// @ts-nocheck
// nda-scorpiad-v1 紅殻魔スコルパイド（ドラゴンクエスト）未來・乃木憂助仕様で新規追加 (2026-12-28、添付参考をあんまり変えず最高峰ドット品質で生成・文字なし・横構図・摩天の聖廟と赤魔方陣、ドラクエ風画風)
// URファイア・ホラー「紅殻魔」HP1095こうげき50ぼうぎょ42すばやさ40。
// デス・スコルピオ296近単（30%で恐怖、effects表）CTなし、死毒の旋風130近全（各10%で毒、effects表）CT2。
// アビリティ「ザオトーン」はHP半分以下で1試合1回、状態異常を全て回復しこうげき2段階上昇（battle側）。
// 既存に紅殻魔スコルパイドなし（照合済み）。species dqscorpiad。
import { extraFixedCard } from "../card-core";
export const SCORPIAD_RARITY = { "dqscorpiad": "legend" };
export const SCORPIAD_HP = { "dqscorpiad": 1095 };
const ALIASES = ["紅殻魔スコルパイド", "べにがらますこるぱいど", "スコルパイド", "すこるぱいど", "紅殻魔", "ドラクエの紅殻魔スコルパイド", "紅殻魔スコルパイド（ドラクエ）", "どらくえのべにがらますこるぱいど", "ドラゴンクエストの紅殻魔スコルパイド", "紅殻魔スコルパイド（ドラゴンクエスト）"];
export function scorpiad20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("紅殻魔スコルパイド", {
    epithet: "紅殻魔", classId: "monster", elementId: "fire", subElementId: "horror",
    hp: 1095, atk: 50, spd: 40, form: "beast", species: "dqscorpiad",
    skin: "#d92b3a", hair: "#23232e", primary: "#d92b3a", secondary: "#23232e", accent: "#2ee6a8",
    s1: ["デス・スコルピオ", 296, "horror"],
    d1: "死の槍で相手1体を近距離から貫く。30%の確率で相手を恐怖状態にする。",
    s2: ["死毒の旋風", 130, "horror"],
    d2: "死毒をまとった旋風で敵全体を近距離からなぎ払う。それぞれ10%の確率で相手を毒状態にする。使った後は2ターン使えない。",
    ab: ["ザオトーン", "HPが半分以下になると、1試合に1回だけ状態異常を全て回復し、こうげきが2段階上がる。"],
  });
  return { ...c, rarity: "legend", def: 42 };
}
