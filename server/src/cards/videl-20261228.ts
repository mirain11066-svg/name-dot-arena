// @ts-nocheck
// nda-videl-v1 ビーデル（ドラゴンボール）未來・乃木憂助仕様で既存上書き (2026-12-28、添付参考をあんまり変えずドット絵生成・文字なし・横構図・サタンシティの空)
// SRブレイブ・ラブリー「グレートサイヤマンの相棒」HP915こうげき38ぼうぎょ33すばやさ43。
// グレートサイヤマン2号キック248近単（30%でひるみ、effects表）CTなし、舞空術威力なし遠味方全体（すばやさ1段階上昇＋状態異常1つ回復、battle側 useVidelSupport）CT1。
// アビリティ「正義感」は登場時味方全体すばやさ1段階上昇＋攻撃された時30%回避（1ターン1回、battle側）。
// 既存ビーデル（species videl、旧仕様）を同キャラ上書き。species videl維持で所持・絵を引き継ぐ。
import { extraFixedCard } from "../card-core";
export const VIDEL_RARITY = { "videl": "sr" };
export const VIDEL_HP = { "videl": 915 };
const ALIASES = ["ビーデル", "びーでる", "Videl", "videl", "ドラゴンボールのビーデル", "ビーデル（ドラゴンボール）", "どらごんぼーるのびーでる", "グレートサイヤマン2号", "ぐれーとさいやまん2ごう"];
export function videl20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ビーデル", {
    epithet: "グレートサイヤマンの相棒", classId: "hero", elementId: "brave", subElementId: "lovely",
    hp: 915, atk: 38, spd: 43, form: "humanoid", species: "videl",
    skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#23232e", accent: "#3a7bd5",
    s1: ["グレートサイヤマン2号キック", 248, "brave"],
    d1: "正義のキックで相手1体に近距離から攻撃する。30%の確率で相手をひるみ状態にする。",
    s2: ["舞空術", 0, "wind"],
    d2: "空を飛んで味方全体のすばやさが1段階上がり、状態異常を1つ治す。使った後は1ターン使えない。",
    ab: ["正義感", "登場時、味方全体のすばやさが1段階上がる。攻撃された時、30%の確率で回避する（1ターンに1回まで）。"],
  });
  return { ...c, rarity: "sr", def: 33 };
}
