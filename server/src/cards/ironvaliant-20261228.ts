// @ts-nocheck
// nda-ironvaliant-v2 テツノブジン（ポケットモンスター）未來・乃木憂助仕様で既存上書き (2026-12-28、添付参考でドット絵新規生成・文字なし・横構図・エリアゼロとエレキフィールドの光)
// SSRラブリー・ブレイブ「未来の武神」HP1005こうげき44ぼうぎょ35すばやさ48。
// ソウルクラッシュ272近単（30%で相手こうげき1段階ダウン、battle側）CTなし、
// インファイト288近単（使用後自身ぼうぎょ・すばやさ1段階ダウン、battle側）CT1。
// アビリティ「クォークチャージ」は登場時こうげき・すばやさ1段階上昇（battle側）。
// 既存species ironvaliantを維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const IRONVALIANT_RARITY = { "ironvaliant": "ultra" };
export const IRONVALIANT_HP = { "ironvaliant": 1005 };
const ALIASES = ["テツノブジン", "てつのぶじん", "Iron Valiant", "iron valiant", "ironvaliant", "ポケモンのテツノブジン", "テツノブジン（ポケモン）", "ポケットモンスターのテツノブジン", "テツノブジン（ポケットモンスター）", "ぽけもんのてつのぶじん"];
export function ironvaliant20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("テツノブジン", {
    epithet: "未来の武神", classId: "monster", elementId: "lovely", subElementId: "brave",
    hp: 1005, atk: 44, spd: 48, form: "robot", species: "ironvaliant",
    skin: "#a5d6a7", hair: "#f48fb1", primary: "#1b7a43", secondary: "#c0c8d0", accent: "#ff5fa2",
    s1: ["ソウルクラッシュ", 272, "lovely"],
    d1: "ピンクの光刃で相手1体へ近距離から斬りかかる。30%の確率で相手のこうげきを1段階下げる。",
    s2: ["インファイト", 288, "brave"],
    d2: "捨て身で相手1体へ近距離から突っ込む。使用後、自分のぼうぎょとすばやさが1段階下がる。使った後は1ターン使えない。",
    ab: ["クォークチャージ", "登場時、こうげきとすばやさが1段階上がる。"],
  });
  return { ...c, rarity: "ultra", def: 35 };
}
