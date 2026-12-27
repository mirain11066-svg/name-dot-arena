// @ts-nocheck
// nda-fluttermane-v2 ハバタクカミ（ポケットモンスター）未來・乃木憂助仕様で既存上書き (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図・エリアゼロと月の光)
// SSRホラー・ラブリー「羽ばたく古代」HP1030こうげき44ぼうぎょ35すばやさ44。
// ムーンフォース250遠単（30%で相手こうげき1段階ダウン、battle側）CTなし、
// シャドーボール240遠単（30%で相手ぼうぎょ1段階ダウン、battle側）CTなし。
// アビリティ「こだいかっせい」は登場時こうげき・すばやさ1段階上昇（battle側）。
// 既存species fluttermaneを維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const FLUTTERMANE_RARITY = { "fluttermane": "ultra" };
export const FLUTTERMANE_HP = { "fluttermane": 1030 };
const ALIASES = ["ハバタクカミ", "はばたくかみ", "Flutter Mane", "fluttermane", "ポケモンのハバタクカミ", "ハバタクカミ（ポケモン）", "ポケットモンスターのハバタクカミ", "ハバタクカミ（ポケットモンスター）", "ぽけもんのはばたくかみ"];
export function fluttermane20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ハバタクカミ", {
    epithet: "羽ばたく古代", classId: "monster", elementId: "horror", subElementId: "lovely",
    hp: 1030, atk: 44, spd: 44, form: "ghost", species: "fluttermane",
    skin: "#14586b", hair: "#f48fb1", primary: "#14586b", secondary: "#f48fb1", accent: "#d32f2f",
    s1: ["ムーンフォース", 250, "lovely"],
    d1: "月の光を集めて相手1体へ遠距離から放つ。30%の確率で相手のこうげきを1段階下げる。",
    s2: ["シャドーボール", 240, "horror"],
    d2: "影の球を相手1体へ遠距離から放つ。30%の確率で相手のぼうぎょを1段階下げる。",
    ab: ["こだいかっせい", "登場時、こうげきとすばやさが1段階上がる。"],
  });
  return { ...c, rarity: "ultra", def: 35 };
}
