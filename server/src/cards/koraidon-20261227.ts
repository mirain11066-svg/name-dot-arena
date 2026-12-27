// @ts-nocheck
// nda-koraidon-v2 コライドン（ポケットモンスター）乃木憂助仕様で既存上書き (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図・パルデアの大穴と晴天)
// URブレイブ・ドラゴン「翼ある王」HP1080こうげき50ぼうぎょ40すばやさ47。
// アクセルブレイク292近単（弱点で威力30%上昇・30%ひるみ、battle側）、
// フレアドライブ288近単（30%やけど・自分も最大HPの8%ダメージ）CT1。
// アビリティ「ひひいろのこどう」は登場時こうげき1段階上昇＋自身ファイアわざ威力15%上昇（battle側）。
// 既存species koraidonを維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const KORAIDON_RARITY = { "koraidon": "legend" };
export const KORAIDON_HP = { "koraidon": 1080 };
const ALIASES = ["コライドン", "こらいどん", "Koraidon", "koraidon", "ポケモンのコライドン", "コライドン（ポケモン）", "ポケットモンスターのコライドン", "コライドン（ポケットモンスター）", "ぽけもんのこらいどん"];
export function koraidon20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("コライドン", {
    epithet: "翼ある王", classId: "monster", elementId: "brave", subElementId: "dragon",
    hp: 1080, atk: 50, spd: 47, form: "dragon", species: "koraidon",
    skin: "#c62828", hair: "#1e40af", primary: "#c62828", secondary: "#1e40af", accent: "#f59e0b",
    s1: ["アクセルブレイク", 292, "brave"],
    d1: "翼ある王の突進を相手1体へ近距離から叩き込む。相手の弱点を突くと威力が30%上がり、30%の確率でひるみ状態にする。",
    s2: ["フレアドライブ", 288, "flame"],
    d2: "炎をまとって相手1体へ近距離から突っ込む。30%の確率でやけど状態にし、自分も最大HPの8%ダメージを受ける。使った後は1ターン使えない。",
    ab: ["ひひいろのこどう", "登場時、こうげきが1段階上がる。自身のファイアわざの威力が15%上がる。"],
  });
  return { ...c, rarity: "legend", def: 40 };
}
