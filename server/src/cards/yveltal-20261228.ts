// @ts-nocheck
// nda-yveltal-v2 イベルタル（ポケモン）乃木憂助仕様で既存上書き (2026-12-28、添付参考でドット絵新規生成・文字なし・横構図・カロスの空と黒オーラ)
// URダークネス・ウィンド「破壊ポケモン」HP1085こうげき50ぼうぎょ38すばやさ45。
// デスウイング292遠単（与ダメ30%HP回復、battle側）CTなし、ぼうふう128遠全（各10%で混乱、effects表）CT2。
// アビリティ「ダークオーラ」は自身ダークネスわざ威力15%上昇＋状態異常の相手へのクリティカル率上昇（battle側）。
// 既存イベルタル（species yveltal）を上書きし、所持済みも更新される。species yveltal維持。
import { extraFixedCard } from "../card-core";
export const YVELTAL_RARITY = { "yveltal": "legend" };
export const YVELTAL_HP = { "yveltal": 1085 };
const ALIASES = ["イベルタル", "いべるたる", "Yveltal", "ポケモンのイベルタル", "イベルタル（ポケモン）", "ぽけもんのいべるたる"];
export function yveltal20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("イベルタル", {
    epithet: "破壊ポケモン", classId: "monster", elementId: "dark", subElementId: "wind",
    hp: 1085, atk: 50, spd: 45, form: "bird", species: "yveltal",
    skin: "#d83a3a", hair: "#1a1a22", primary: "#e83a5a", secondary: "#23232e", accent: "#7ec3ee",
    s1: ["デスウイング", 292, "dark"],
    d1: "破壊の翼で相手1体へ遠距離から襲いかかる。与えたダメージの30%だけ自分のHPが回復する。",
    s2: ["ぼうふう", 128, "wind"],
    d2: "激しい暴風を敵全体へ遠距離から放つ。それぞれ10%の確率で相手を混乱状態にする。使った後は2ターン使えない。",
    ab: ["ダークオーラ", "自身のダークネスわざの威力が15%上がる。状態異常の相手へのクリティカル率が上がる。"],
  });
  return { ...c, rarity: "legend", def: 38 };
}
