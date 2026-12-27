// @ts-nocheck
// nda-kizuna-v1 キズナアイ乃木憂助仕様 (2026-12-27、添付参考でドット絵新規生成)
// URラブリー・フェイカー「始祖のVTuber」HP1065こうげき48ぼうぎょ37すばやさ45。
// はいどうもー！286遠単・30%興奮・クリティカル率30%、A.I.Channel配信128遠全CT2・各10%混乱。
// アビリティ「あなたとつながりたい」は登場時味方全体のすばやさ（x1.2）とクリティカル率（30%）が2ターン上昇、
// 味方が状態異常になった時30%で治す（battle側）。
// 既存species kizunaaiを維持し、旧定義（HP140等）より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const KIZUNA_RARITY = { kizunaai: "legend" };
export const KIZUNA_HP = { kizunaai: 1065 };
const ALIASES = ["キズナアイ", "きずなあい", "Kizuna AI", "AI Kizuna", "キズナアイちゃん", "キズナアイ（VTuber）", "VTuberのキズナアイ"];
export function kizuna20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("キズナアイ", {
    epithet: "始祖のVTuber", classId: "hero", elementId: "lovely", subElementId: "faker",
    hp: 1065, atk: 48, spd: 45, form: "humanoid", species: "kizunaai",
    skin: "#ffe0d0", hair: "#5a3a2a", primary: "#ffffff", secondary: "#f06292", accent: "#29b6e8",
    s1: ["はいどうもー！", 286, "lovely"],
    d1: "元気な挨拶の声で相手1体を遠距離から攻撃する。ヒットした相手を30%で興奮状態にする。クリティカル率が30%になる。",
    s2: ["A.I.Channel配信", 128, "faker"],
    d2: "配信の映像と声で相手全体を遠距離から攻撃する。ヒットした相手をそれぞれ10%で混乱状態にする。使った後は2ターン使えない。",
    ab: ["あなたとつながりたい", "登場時に味方全体のすばやさとクリティカル率が2ターンの間上がる。味方が状態異常になった時、30%の確率でその状態異常を治す。"],
  });
  return { ...c, rarity: "legend", def: 37 };
}
