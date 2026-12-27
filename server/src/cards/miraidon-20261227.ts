// @ts-nocheck
// nda-miraidon-v2 ミライドン（ポケットモンスター）乃木憂助仕様で既存上書き (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図・エリアゼロとエレキフィールドの光)
// URエレキ・ドラゴン「鉄の蛇」HP1075こうげき50ぼうぎょ38すばやさ48。
// イナズマドライブ292遠単（弱点で威力30%上昇・30%麻痺、battle側）、
// りゅうのはどう288遠単（クリティカル率上昇、battle側）CT1。
// アビリティ「ハドロンエンジン」は登場時こうげき1段階上昇＋自身エレキわざ威力15%上昇（battle側）。
// 既存species miraidonを維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const MIRAIDON_RARITY = { "miraidon": "legend" };
export const MIRAIDON_HP = { "miraidon": 1075 };
const ALIASES = ["ミライドン", "みらいどん", "Miraidon", "miraidon", "ポケモンのミライドン", "ミライドン（ポケモン）", "ポケットモンスターのミライドン", "ミライドン（ポケットモンスター）", "ぽけもんのみらいどん"];
export function miraidon20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ミライドン", {
    epithet: "鉄の蛇", classId: "monster", elementId: "thunder", subElementId: "dragon",
    hp: 1075, atk: 50, spd: 48, form: "dragon", species: "miraidon",
    skin: "#5e35b1", hair: "#fdd835", primary: "#5e35b1", secondary: "#fdd835", accent: "#4fc3f7",
    s1: ["イナズマドライブ", 292, "thunder"],
    d1: "未来の鉄蛇が稲妻をまとって相手1体へ遠距離から突っ込む。相手の弱点を突くと威力が30%上がり、30%の確率で麻痺状態にする。",
    s2: ["りゅうのはどう", 288, "dragon"],
    d2: "竜の波動を相手1体へ遠距離から放つ。クリティカルが出やすい。使った後は1ターン使えない。",
    ab: ["ハドロンエンジン", "登場時、こうげきが1段階上がる。自身のエレキわざの威力が15%上がる。"],
  });
  return { ...c, rarity: "legend", def: 38 };
}
