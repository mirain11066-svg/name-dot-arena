// @ts-nocheck
// nda-drum-vivant-v2 ドラム（VIVANT）乃木憂助仕様で既存上書き (2026-12-28、新規生成ドット絵・文字なし・横構図・バルカ砂漠と車の砂煙)
// SRブレイブ・ノーン「野崎の右腕」HP925こうげき38ぼうぎょ36すばやさ42。
// 翻訳アプリの声238遠単（30%で混乱、effects表）CTなし、暴走運転262近単（30%でひるみ、effects表）CT1。
// アビリティ「SNSの情報網」は登場時味方全体すばやさ1段階上昇＋味方が状態異常になった時30%で回復（battle側）。
// 既存species drumを維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const DRUM_RARITY = { "drum": "sr" };
export const DRUM_HP = { "drum": 925 };
const ALIASES = ["ドラム", "どらむ", "Drum", "drum", "VIVANTのドラム", "ドラム（VIVANT）", "vivantのどらむ", "VIVANTのどらむ"];
export function drum20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ドラム", {
    epithet: "野崎の右腕", classId: "hero", elementId: "brave", subElementId: "normal",
    hp: 925, atk: 38, spd: 42, form: "humanoid", species: "drum",
    skin: "#e8b48c", hair: "#2a2018", primary: "#d8c9a3", secondary: "#f4f0e6", accent: "#e8762a",
    s1: ["翻訳アプリの声", 238, "normal"],
    d1: "翻訳アプリの声で相手1体へ遠距離から呼びかける。30%の確率で相手を混乱状態にする。",
    s2: ["暴走運転", 262, "brave"],
    d2: "車で相手1体へ近距離から突っ込む。30%の確率で相手をひるみ状態にする。",
    ab: ["SNSの情報網", "登場時、味方全体のすばやさが1段階上がる。味方が状態異常になった時、30%の確率でその状態異常を回復する。"],
  });
  return { ...c, rarity: "sr", def: 36 };
}
