// @ts-nocheck
// nda-iris-bw2-v2 両わざCTなし・白いヴェール復活絵（未來指示）
// nda-iris-bw2-v1 アイリス（ポケモンBW2）未來指定＋乃木憂助補完仕様 (2026-12-27、参考画像でドット絵生成済み・文字なし・横構図・背景はドットの宇宙)
// URドラゴン・ブレイブ「イッシュチャンピオン」HP1065こうげき49ぼうぎょ38すばやさ45。
// りゅうのまい威力-・近/自身・オノノクスを繰り出す演出・こうげきとすばやさ2段階上昇・CTなし、
// りゅうのはどう280遠単・サザンドラを繰り出す演出・クリティカル率上昇・CTなし。
// アビリティ「チャンピオンの威厳」はHP30%以下で与ダメ80%アップ（battle側 rikyuDamageMult、species iris-bw2 限定。
// シロナの同名アビリティとは別species・別効果）。
// 既存アイリス（このすば／白猫プロジェクト／アイリス・ワトソン）とは別species iris-bw2。
// 裸名アイリス/あいりすは候補選択（collisions）で分け、このカードは作品名付き表記でのみ解決する。
import { extraFixedCard } from "../card-core";
export const IRIS_BW2_RARITY = { "iris-bw2": "legend" };
export const IRIS_BW2_HP = { "iris-bw2": 1065 };
const ALIASES = ["アイリス（ポケモンBW2）", "ポケモンBW2のアイリス", "あいりす（ぽけもんBW2）", "ぽけもんBW2のあいりす", "アイリス（ポケットモンスター ブラック2・ホワイト2）", "アイリス（ポケモンブラック2・ホワイト2）", "ポケットモンスターBW2のアイリス", "アイリスBW2", "BW2のアイリス", "イッシュチャンピオンのアイリス", "Iris (Pokemon BW2)", "Iris (Pokémon Black 2 and White 2)"];
export function irisBw220261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("アイリス（ポケモンBW2）", {
    epithet: "イッシュチャンピオン", classId: "trainer", elementId: "dragon", subElementId: "brave",
    hp: 1065, atk: 49, spd: 45, form: "humanoid", species: "iris-bw2",
    skin: "#b07a4a", hair: "#3a2a5e", primary: "#e86a8a", secondary: "#ffffff", accent: "#7ee08a",
    s1: ["りゅうのまい", 0, "dragon"],
    d1: "オノノクスを繰り出し、りゅうのまいで自分のこうげきとすばやさを2段階上げる。",
    s2: ["りゅうのはどう", 280, "dragon"],
    d2: "サザンドラを繰り出し、りゅうのはどうで相手1体を遠距離から攻撃する。クリティカル率が上がる。",
    ab: ["チャンピオンの威厳", "HPが30%以下になると、与えるダメージが80%上がる。"],
  });
  return { ...c, rarity: "legend", def: 38 };
}
