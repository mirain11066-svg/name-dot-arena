// @ts-nocheck
// nda-mitsuri-v1 甘露寺蜜璃乃木憂助仕様 (2026-12-27、添付参考でドット絵新規生成・文字なし)
// URラブリー・ブレイブ「ときめく恋柱」HP1045こうげき48ぼうぎょ36すばやさ45。
// 恋の呼吸 壱ノ型・初恋のわななき288近単・30%興奮・クリティカル率30%、
// 恋の呼吸 伍ノ型・揺らめく恋情・乱れ爪128近全・各10%混乱・CT2。
// アビリティ「常人の八倍の筋肉」は自身ラブリーわざ威力+15%常時、
// HP半分以下で1回こうげき・すばやさ1段階上昇（battle側）。
// 既存species kimetsu011を維持し、旧定義（HP972等）より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const MITSURI_RARITY = { kimetsu011: "legend" };
export const MITSURI_HP = { kimetsu011: 1045 };
const ALIASES = ["甘露寺蜜璃", "かんろじみつり", "甘露寺蜜璃（鬼滅の刃）", "鬼滅の刃の甘露寺蜜璃", "鬼滅の甘露寺蜜璃", "Mitsuri Kanroji"];
export function mitsuri20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("甘露寺蜜璃", {
    epithet: "ときめく恋柱", classId: "hero", elementId: "lovely", subElementId: "brave",
    hp: 1045, atk: 48, spd: 45, form: "humanoid", species: "kimetsu011",
    skin: "#ffe0d0", hair: "#f2a0c0", primary: "#23283d", secondary: "#ffffff", accent: "#7ac74f",
    s1: ["恋の呼吸 壱ノ型・初恋のわななき", 288, "lovely"],
    d1: "鞭のような刀身をしならせて相手1体を近距離から切り刻む。ヒットした相手を30%で興奮状態にする。クリティカル率が30%になる。",
    s2: ["恋の呼吸 伍ノ型・揺らめく恋情・乱れ爪", 128, "lovely"],
    d2: "広範囲を嵐のように乱れ斬り、敵全体にダメージを与えそれぞれ10%で混乱状態にする。使った後は2ターン使えない。",
    ab: ["常人の八倍の筋肉", "自身のラブリー属性わざの威力が15%上がる（常時）。HPが半分以下になると1回だけ、こうげきとすばやさが1段階上がる。"],
  });
  return { ...c, rarity: "legend", def: 36 };
}
