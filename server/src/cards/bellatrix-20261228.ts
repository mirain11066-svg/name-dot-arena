// @ts-nocheck
// nda-bellatrix-v1 ベラトリックス・レストレンジ（ハリー・ポッター）未來・乃木憂助仕様で新規追加 (2026-12-28、添付参考でドット絵新規生成・文字なし・横構図・アズカバンと緑閃光)
// SSRダークネス・サイコ「狂信の魔女」HP1005こうげき45ぼうぎょ34すばやさ43。
// クルーシオ272遠単（30%で恐怖、effects表）CTなし、アバダ・ケダブラ288遠単（30%で封印、effects表）CT1。
// アビリティ「闇の帝王への忠誠」はHP半分以下で1試合1回こうげき2段階上昇＋クリティカル率上昇（battle側）。
// 既存に同名キャラなし（照合済み）。species bellatrix。
import { extraFixedCard } from "../card-core";
export const BELLATRIX_RARITY = { "bellatrix": "ultra" };
export const BELLATRIX_HP = { "bellatrix": 1005 };
const ALIASES = ["ベラトリックス・レストレンジ", "べらとりっくす・れすとれんじ", "ベラトリックス", "べらとりっくす", "Bellatrix Lestrange", "bellatrix lestrange", "Bellatrix", "ハリー・ポッターのベラトリックス・レストレンジ", "ベラトリックス・レストレンジ（ハリー・ポッター）", "はりー・ぽったーのべらとりっくす・れすとれんじ"];
export function bellatrix20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ベラトリックス・レストレンジ", {
    epithet: "狂信の魔女", classId: "mage", elementId: "dark", subElementId: "psycho",
    hp: 1005, atk: 45, spd: 43, form: "humanoid", species: "bellatrix",
    skin: "#e8ecf2", hair: "#1a1a22", primary: "#1a1a22", secondary: "#23232e", accent: "#3ecf5a",
    s1: ["クルーシオ", 272, "dark"],
    d1: "磔の呪文で相手1体へ遠距離から激痛を与える。30%の確率で相手を恐怖状態にする。",
    s2: ["アバダ・ケダブラ", 288, "dark"],
    d2: "緑の閃光を相手1体へ遠距離から放つ。30%の確率で相手を封印状態にする。",
    ab: ["闇の帝王への忠誠", "HPが半分以下になると、1試合に1回こうげきが2段階上がり、クリティカル率が上がる。"],
  });
  return { ...c, rarity: "ultra", def: 34 };
}
