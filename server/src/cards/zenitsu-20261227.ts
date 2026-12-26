// @ts-nocheck
// nda-zenitsu-v1 我妻善逸乃木憂助仕様 (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図)
// 通常SSRエレキ・ブレイブ「眠りで冴える雷の剣士」HP965こうげき42ぼうぎょ31すばやさ49。
// アビリティ「眠りの集中・覚醒」すばやさ相手より高い時こうげき+15%常時、
// HP半分以下で我妻善逸（覚醒）に覚醒1回・HP引き継ぐ（battle側）。
// 霹靂一閃262近単・必中・クリティカル率上昇、神速282近単・30%麻痺・使用後すばやさ1段階ダウン・CT4。
// 覚醒URエレキ・ブレイブ「覚醒した雷の剣士」HP1040こうげき48ぼうぎょ34すばやさ50。
// アビリティ「覚醒の集中」クリティカル率上昇常時、攻撃を受けた時30%回避（1ターン1回まで）。
// 霹靂一閃272近単、神速290近単CT4、わざ3火雷神300近単・30%麻痺・必中・CT5（battle thirdSkillOf）。
// 既存species kimetsu002を維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const ZENITSU_RARITY = { kimetsu002: "ultra", "zenitsu-awakened": "legend" };
export const ZENITSU_HP = { kimetsu002: 965, "zenitsu-awakened": 1040 };
const ALIASES = ["我妻善逸", "あがつまぜんいつ", "善逸", "ぜんいつ", "Zenitsu Agatsuma", "Zenitsu", "我妻善逸（鬼滅の刃）", "鬼滅の刃の我妻善逸", "鬼滅の我妻善逸"];
const AWAKENED_ALIASES = ["我妻善逸（覚醒）", "我妻善逸(覚醒)", "覚醒我妻善逸", "あがつまぜんいつ（かくせい）", "Zenitsu Agatsuma (Awakened)"];
export function zenitsu20261227Card(name) {
  if (AWAKENED_ALIASES.includes(name)) {
    const c = extraFixedCard("我妻善逸（覚醒）", {
      epithet: "覚醒した雷の剣士", classId: "swordsman", elementId: "thunder", subElementId: "brave",
      hp: 1040, atk: 48, spd: 50, form: "humanoid", species: "zenitsu-awakened",
      skin: "#f2c79b", hair: "#f4c92f", primary: "#f59e0b", secondary: "#1f2937", accent: "#22d3ee",
      s1: ["雷の呼吸 壱ノ型・霹靂一閃", 272, "thunder"],
      d1: "居合の踏み込みで一閃し、必中してクリティカル率が上がる。",
      s2: ["霹靂一閃・神速", 290, "thunder"],
      d2: "神速の踏み込みで斬り抜け、30%で麻痺。使った後はすばやさが1段階下がる。使った後は4ターン使えない。わざ3「雷の呼吸 漆ノ型・火雷神」威力300・近単・30%麻痺・必中・CT5も使える。",
      ab: ["覚醒の集中", "クリティカル率が上がる（常時）。攻撃を受けた時、30%の確率で回避する（1ターンに1回まで）。"],
    });
    return { ...c, rarity: "legend", def: 34 };
  }
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("我妻善逸", {
    epithet: "眠りで冴える雷の剣士", classId: "swordsman", elementId: "thunder", subElementId: "brave",
    hp: 965, atk: 42, spd: 49, form: "humanoid", species: "kimetsu002",
    skin: "#f2c79b", hair: "#f4c92f", primary: "#f59e0b", secondary: "#1f2937", accent: "#22d3ee",
    s1: ["雷の呼吸 壱ノ型・霹靂一閃", 262, "thunder"],
    d1: "居合の踏み込みで一閃し、必中してクリティカル率が上がる。",
    s2: ["霹靂一閃・神速", 282, "thunder"],
    d2: "神速の踏み込みで斬り抜け、30%で麻痺。使った後はすばやさが1段階下がる。使った後は4ターン使えない。",
    ab: ["眠りの集中・覚醒", "自身のすばやさが相手より高い時、こうげきが15%上がる（常時）。HPが半分以下になると我妻善逸（覚醒）に覚醒する（1回のみ、HPは引き継ぐ）。イラスト・ステータス・アビリティ・わざが変わり、わざ3「雷の呼吸 漆ノ型・火雷神」が追加される。"],
  });
  return { ...c, rarity: "ultra", def: 31 };
}
