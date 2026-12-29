// @ts-nocheck
// nda-genos-v2 ジェノス（ワンパンマン）乃木憂助仕様で既存上書き (2026-12-29、未來添付参考をあまり変えず最高峰ドット品質で描き直し・文字なし・暗い背景＋金色の発光)
// URヒート・メタル「鬼サイボーグ」HP1065こうげき49ぼうぎょ38すばやさ47。
// 焼却砲290ヒート遠単（30%でやけど、effects表）CTなし、超螺旋焼却砲140ヒート遠全（各10%でやけど、effects表）CT2。
// アビリティ「バトルモード」はターン開始時30%でこうげき・すばやさ1段階上昇（battle側 beginRound）。
// 既存ジェノス（species genos、旧仕様）を同キャラ上書き。species genos維持で所持・絵を引き継ぐ。
import { extraFixedCard } from "../card-core";
export const GENOS_RARITY = { "genos": "legend" };
export const GENOS_HP = { "genos": 1065 };
const ALIASES = ["ジェノス", "じぇのす", "Genos", "genos", "ワンパンマンのジェノス", "ジェノス（ワンパンマン）", "わんぱんまんのじぇのす", "鬼サイボーグ", "おにさいぼーぐ"];
export function genos20261229Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ジェノス", {
    epithet: "鬼サイボーグ", classId: "hero", elementId: "flame", subElementId: "metal",
    hp: 1065, atk: 49, spd: 47, form: "humanoid", species: "genos",
    skin: "#f2c79b", hair: "#f6cf2e", primary: "#2a2f3a", secondary: "#1a1a22", accent: "#ff9a3c",
    s1: ["焼却砲", 290, "flame"],
    d1: "掌の砲口から熱線を放ち、相手1体を焼き尽くす。ヒットした相手は30%でやけどになる。",
    s2: ["超螺旋焼却砲", 140, "flame"],
    d2: "胸のコアから極太の熱線を放ち、相手全体を薙ぎ払う。各相手は10%でやけどになる。使った後は2ターン使えない。",
    ab: ["バトルモード", "ターン開始時、30%で自分のこうげきとすばやさが1段階上がる。サイボーグの機体を戦闘用に切り替え、加速と火力を引き上げる。"],
  });
  return { ...c, rarity: "legend", def: 38 };
}
