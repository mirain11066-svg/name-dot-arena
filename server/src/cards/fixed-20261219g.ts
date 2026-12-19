// @ts-nocheck
// nda-all-20261219g: player photo cards 2026-12-19
// スグリ / ゼイユ は既存仕様維持・絵差し替えのみ (ひらがな別名だけ追加)
// サザレ / スグリ（青の円盤） は新規・仮仕様
import type { GeneratedCard } from "../card-core";
import { generatePokeHumanBatchCard } from "./series-defs-9";
function base(o): GeneratedCard {
  const appearance = { form: "humanoid", skin: "#f2c79b", hairStyle: 0, hair: "#2a2a2a",
    primary: "#5cc94a", secondary: "#2a5a3a", accent: "#f6cf2e",
    headgear: "none", weapon: "none", back: "none", eye: "#2a2a2a", ...o.appearance };
  return { classId: "trainer", intel: 36, def: 36,
    scene: { bgTop: "#1d3a24", bgBottom: "#0a1a10", pattern: "rays", effect: "sparkles", effectColor: "#a8e88a" },
    ...o, appearance };
}
// サザレ ポケモン写真家 リーフ・フェイカー (仮仕様)
export const SAZARE_NAMES = ["サザレ", "さざれ", "Perrin", "ポケモンのサザレ", "サザレ（ポケモン）"];
export function sazareCard(): GeneratedCard {
  return base({ name: "サザレ", epithet: "ポケモン写真家", elementId: "leaf", subElementId: "faker",
    rarity: "sr", hp: 880, atk: 34, spd: 40,
    skill1Name: "ガーディのフレアドライブ", skill1Power: 240, skill1Element: "flame",
    skill1Desc: "相棒のガーディが炎をまとって敵1体に近距離から突進する。30%の確率でやけどを付与する。",
    skill2Name: "シャッターチャンス", skill2Power: 0, skill2Element: "faker",
    skill2Desc: "決定的瞬間を撮って相手全員を驚かせる。30%の確率で幻状態にする。使用後は1ターン休む。",
    abilityName: "写真家の目", abilityDesc: "自分の技が命中するたび、25%の確率で敵のバフを1つ消す。",
    appearance: { species: "sazare2026", primary: "#3a6a8a", secondary: "#e86a3a", accent: "#f6cf2e", hair: "#3a3a4a" },
    scene: { bgTop: "#1d3a24", bgBottom: "#0a1a10", pattern: "grid", effect: "motes", effectColor: "#a8e88a" } });
}
// スグリ（青の円盤） ブルーベリー学園チャンピオン ダークネス・ブレイブ (仮仕様)
export const KIERAN_BB_NAMES = ["スグリ（青の円盤）", "スグリ(青の円盤)", "スグリ青の円盤", "すぎり（あおのえんばん）", "すぎりあおのえんばん", "青の円盤のスグリ", "あおのえんばんのすぎり", "ブルーベリー学園のスグリ", "ぶるーべりーがくえんのすぎり"];
export function kieranBlueberryCard(): GeneratedCard {
  return base({ name: "スグリ（青の円盤）", epithet: "ブルーベリー学園チャンピオン", elementId: "brave", subElementId: "dark",
    rarity: "ultra", hp: 980, atk: 44, spd: 38,
    skill1Name: "カミツオロチのりゅうせいぐん", skill1Power: 270, skill1Element: "dragon",
    skill1Desc: "カミツオロチを繰り出し、りゅうせいぐんで遠距離の敵1体を打つ。30%の確率で相手のこうげきが1段階低下する。使った後は1ターン使えない。",
    skill2Name: "テラパゴスのテラクラスター", skill2Power: 140, skill2Element: "light",
    skill2Desc: "テラパゴスを繰り出し、テラクラスターで遠距離の相手全員を打つ。30%の確率ですくみを付与する。使った後は2ターン使えない。",
    abilityName: "チャンピオンの執念", abilityDesc: "自身の与ダメが20%アップする。",
    appearance: { species: "suguri-blueberry", primary: "#c43a4a", secondary: "#2a4a8a", accent: "#f6cf2e", hair: "#2a2a3a" },
    scene: { bgTop: "#1a3a5a", bgBottom: "#08182a", pattern: "grid", effect: "sparkles", effectColor: "#57b8e8" } });
}
// 既存2枚のひらがな別名 (仕様は既存のまま、名前は正規名で返す)
export const SUGURI_HIRA_NAMES = ["すぎり"];
export const ZEIYU_HIRA_NAMES = ["ぜいゆ"];
export function fixed20261219gCard(name: string): GeneratedCard | null {
  if (SAZARE_NAMES.includes(name)) return sazareCard();
  if (KIERAN_BB_NAMES.includes(name)) return kieranBlueberryCard();
  if (SUGURI_HIRA_NAMES.includes(name)) return generatePokeHumanBatchCard("スグリ");
  if (ZEIYU_HIRA_NAMES.includes(name)) return generatePokeHumanBatchCard("ゼイユ");
  return null;
}
