// @ts-nocheck
// nda-umbreon-v2 ブラッキー（ポケモン）未來・乃木憂助仕様で既存上書き (2026-12-28、添付参考をあんまり変えず最高峰ドット品質で新規生成・文字なし・横構図・満月と夜森)
// SRダークネス・ノーン「げっこうポケモン」HP990こうげき37ぼうぎょ47すばやさ38。
// イカサマ250近単（相手のこうげきが高いほど威力上昇、最大300、battle側）CTなし、
// つきのひかり威力なし遠自身（自分のHPを最大HPの50%回復し、状態異常を1つ治す、battle側）CT2。
// アビリティ「せいしんりょく」はひるみ（すくみ）にならない（battle側 sukumiActive / applyStatusKind）。
// 既存ブラッキー（species umbreon）を上書きし、所持済みも更新される。species umbreon維持。
import { extraFixedCard } from "../card-core";
export const UMBREON_RARITY = { "umbreon": "sr" };
export const UMBREON_HP = { "umbreon": 990 };
const ALIASES = ["ブラッキー", "ぶらっきー", "Umbreon", "umbreon", "ポケモンのブラッキー", "ブラッキー（ポケモン）", "ポケットモンスターのブラッキー", "ブラッキー（ポケットモンスター）", "ぽけもんのぶらっきー"];
export function umbreon20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ブラッキー", {
    epithet: "げっこうポケモン", classId: "monster", elementId: "dark", subElementId: "normal",
    hp: 990, atk: 37, spd: 38, form: "beast", species: "umbreon",
    skin: "#23232e", hair: "#23232e", primary: "#23232e", secondary: "#f4c92f", accent: "#e23a2e",
    s1: ["イカサマ", 250, "dark"],
    d1: "相手の力を利用して敵1体を近距離から叩く。相手のこうげきが高いほど威力が上がる。",
    s2: ["つきのひかり", 0, "normal"],
    d2: "月の光を浴びて、自分のHPを最大HPの50%回復し、状態異常を1つ治す。使った後は2ターン使えない。",
    ab: ["せいしんりょく", "ひるみ状態にならない。"],
  });
  return { ...c, rarity: "sr", def: 47 };
}
