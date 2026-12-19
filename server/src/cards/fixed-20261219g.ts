// @ts-nocheck
// nda-suguri-blueberry-v1: player photo card 2026-12-19
// スグリ（青の円盤）通常スグリとは別カード (仮仕様)
import type { GeneratedCard } from "../card-core";
function base(o): GeneratedCard {
  const appearance = { form: "humanoid", skin: "#ffe0d0", hairStyle: 0, hair: "#2a2a3a",
    primary: "#c43a4a", secondary: "#2a4a8a", accent: "#f6cf2e",
    headgear: "none", weapon: "none", back: "none", eye: "#d8a81a", ...o.appearance };
  return { classId: "trainer", intel: 40, def: 36,
    scene: { bgTop: "#1a3a5a", bgBottom: "#08182a", pattern: "grid", effect: "sparkles", effectColor: "#57b8e8" },
    ...o, appearance };
}
// スグリ（青の円盤） ブルーベリー学園チャンピオン ブレイブ・ダークネス (仮仕様)
export const SUGURI_BLUEBERRY_NAMES = ["スグリ（青の円盤）", "スグリ(青の円盤)", "すぎり（あおのえんばん）", "すぎりあおのえんばん", "青の円盤のスグリ", "あおのえんばんのすぎり", "ブルーベリー学園のスグリ", "ぶるーべりーがくえんのすぎり"];
export function suguriBlueberryCard(): GeneratedCard {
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
export function fixed20261219gCard(name: string): GeneratedCard | null {
  if (SUGURI_BLUEBERRY_NAMES.includes(name)) return suguriBlueberryCard();
  return null;
}
