// @ts-nocheck
// nda-anarchy-stocking-v1 アナーキー・ストッキング乃木憂助仕様 (2026-12-27、添付参考でドット絵新規生成・文字署名なし・横構図・背景は紫の夜空とお菓子と天使の羽)
// URホーリー・ダークネス「メンヘラ天使」HP1055こうげき49ぼうぎょ37すばやさ45。
// ストライプI & II 292近単・30%でひるみ・クリティカル率上昇、
// ホネコネコの火炎128遠全・各10%でやけど・CT5。
// アビリティ「甘党の天使」は毎ターン終了時HPを最大HPの5%回復（genericTurnEndRegen）、
// 状態異常の相手へのクリティカル率上昇（battle側 anarchyCritChance）。
// 英語「Anarchy Stocking」でも召喚ヒット（未來指定の例外）。
import { extraFixedCard } from "../card-core";
export const ANARCHY_STOCKING_RARITY = { "anarchy-stocking": "legend" };
export const ANARCHY_STOCKING_HP = { "anarchy-stocking": 1055 };
const ALIASES = ["アナーキー・ストッキング", "あなーきー・すとっきんぐ", "アナーキーストッキング", "あなーきーすとっきんぐ", "Anarchy Stocking", "anarchy stocking", "Stocking Anarchy", "ストッキング・アナーキー", "パンティ＆ストッキングのアナーキー・ストッキング", "アナーキー・ストッキング（パンティ＆ストッキング）"];
export function anarchyStocking20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("アナーキー・ストッキング", {
    epithet: "メンヘラ天使", classId: "hero", elementId: "holy", subElementId: "dark",
    hp: 1055, atk: 49, spd: 45, form: "humanoid", species: "anarchy-stocking",
    skin: "#ffe0d0", hair: "#1b1b6b", primary: "#1b1b6b", secondary: "#f28bb4", accent: "#37c8d9",
    s1: ["ストライプI & II", 292, "holy"],
    d1: "ストッキングを変えた光の剣で相手1体を近距離から斬る。ヒットした相手を30%でひるみ状態にする。クリティカル率が上がる。",
    s2: ["ホネコネコの火炎", 128, "fire"],
    d2: "ホネコネコの炎を放ち、相手全体を遠距離から攻撃する。ヒットした相手をそれぞれ10%でやけど状態にする。使った後は5ターン使えない。",
    ab: ["甘党の天使", "毎ターン終了時、HPを最大HPの5%回復する。状態異常の相手を攻撃する時、クリティカル率が上がる。"],
  });
  return { ...c, rarity: "legend", def: 37 };
}
