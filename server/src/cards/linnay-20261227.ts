// @ts-nocheck
// nda-linnay-v1 リンネー乃木憂助仕様 (2026-12-27、鳴潮、添付参考でドット絵新規生成・文字なし・横構図)
// URホーリー・ラブリー「色彩の共鳴者」HP1045こうげき48ぼうぎょ36すばやさ47。
// リンネー流イマジネーション286遠単・30%で混乱、ダイナマイト・スプレー130遠全・各10%で幻＋味方全体こうげき1段階上昇・CT2。
// アビリティ「プリズマティック・カラー」は登場時味方全体こうげき1段階上昇、自身クリティカル率30%常時（battle側）。
// 既存リンネー／鳴潮カードなしのため新規species linnay。
import { extraFixedCard } from "../card-core";
export const LINNAY_RARITY = { linnay: "legend" };
export const LINNAY_HP = { linnay: 1045 };
const ALIASES = ["リンネー", "りんねー", "Linnay", "リンネー（鳴潮）", "鳴潮のリンネー", "リンネー（めいちょう）", "めいちょうのりんねー", "鳴潮リンネー"];
export function linnay20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("リンネー", {
    epithet: "色彩の共鳴者", classId: "hero", elementId: "light", subElementId: "lovely",
    hp: 1045, atk: 48, spd: 47, form: "humanoid", species: "linnay",
    skin: "#ffe0d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#1a1a22", accent: "#19d3da",
    s1: ["リンネー流イマジネーション", 286, "light"],
    d1: "色彩の想像力を解き放ち、相手1体を遠距離から攻撃する。ヒットした相手を30%で混乱状態にする。",
    s2: ["ダイナマイト・スプレー", 130, "light"],
    d2: "鮮やかなスプレーをまき散らして相手全体を遠距離から攻撃する。ヒットした相手をそれぞれ10%で幻状態にし、味方全体のこうげきが1段階上がる。使った後は2ターン使えない。",
    ab: ["プリズマティック・カラー", "登場した時、味方全体のこうげきが1段階上がる。自分のクリティカル率が常時30%になる。"],
  });
  return { ...c, rarity: "legend", def: 36 };
}
