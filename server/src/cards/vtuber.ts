// @ts-nocheck
// VTuber
// カードデータ（作品別ファイル。旧 generate.ts L6639-L6675）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- VTuber -------------------------------------------------------------
// Fixed SP cards with generated full-card art (species keys
// kizunaai, mito, pekora, houshou, shirakami, suisei, miko, korone
// in sprite.tsx FULL_CARD_ART). HP stays at or below 200, こうげき
// at or below 40 and skill power at or below 300.
export const KIZUNAAI_NAMES = ["キズナアイ", "Kizuna AI", "キズナアイちゃん"];
export function kizunaaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バーチャルYouTuberの始祖", classId: "hero", elementId: "lovely", subElementId: null, hp: 140, atk: 25, spd: 28, form: "humanoid", species: "kizunaai", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#ffffff", secondary: "#f06292", accent: "#f06292", s1: ["ハイ、どーも！", 200, "lovely"], s2: ["キズナビーム", 230, "lovely"] });
}
export const MITO_NAMES = ["月ノ美兎", "美兎", "委員長", "Mito Tsukino", "Tsukino Mito"];
export function mitoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "清楚な委員長", classId: "hero", elementId: "normal", subElementId: null, hp: 135, atk: 24, spd: 26, form: "humanoid", species: "mito", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["委員長の号令", 190, "normal"], s2: ["清楚アタック", 220, "normal"] });
}
export const PEKORA_NAMES = ["兎田ぺこら", "ぺこら", "Pekora Usada", "Usada Pekora"];
export function pekoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ぺこーらの女王", classId: "assassin", elementId: "wind", subElementId: null, hp: 145, atk: 28, spd: 31, form: "humanoid", species: "pekora", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#ffffff", secondary: "#7cc7ff", accent: "#f49a3c", s1: ["ぺこらキック", 230, "wind"], s2: ["ニンジンミサイル", 210, "fire"] });
}
export const HOUSHOU_NAMES = ["宝鐘マリン", "マリン船長", "マリン", "Marine Houshou", "Houshou Marine"];
export function houshouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宝鐘海賊団船長", classId: "swordsman", elementId: "water", subElementId: null, hp: 150, atk: 29, spd: 25, form: "humanoid", species: "houshou", skin: "#ffe0d0", hair: "#d92b3a", primary: "#a01828", secondary: "#1a1a22", accent: "#f4b92f", s1: ["出航ヨーソロー", 240, "water"], s2: ["宝剣スラッシュ", 200, "battle"] });
}
export const SHIRAKAMI_NAMES = ["白上フブキ", "白上", "Shirakami Fubuki", "Fubuki Shirakami"];
export function shirakamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白き狐の配信者", classId: "mage", elementId: "wind", subElementId: null, hp: 140, atk: 26, spd: 30, form: "humanoid", species: "shirakami", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#26355e", accent: "#7cc7ff", s1: ["狐の舞", 220, "wind"], s2: ["すこん部アタック", 190, "lovely"] });
}
export const SUISEI_NAMES = ["星街すいせい", "すいせい", "Suisei Hoshimachi", "Hoshimachi Suisei"];
export function suiseiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "彗星の如く現れたアイドル", classId: "mage", elementId: "light", subElementId: null, hp: 145, atk: 28, spd: 29, form: "humanoid", species: "suisei", skin: "#ffe0d0", hair: "#3a6ad9", primary: "#5a6890", secondary: "#ffffff", accent: "#f4b92f", s1: ["スペクトラムシャワー", 240, "light"], s2: ["彗星の一撃", 210, "light"] });
}
export const MIKO_NAMES = ["さくらみこ", "みこ", "みこち", "Miko Sakura", "Sakura Miko"];
export function mikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エリート巫女アイドル", classId: "mage", elementId: "fire", subElementId: null, hp: 140, atk: 25, spd: 27, form: "humanoid", species: "miko", skin: "#ffe0d0", hair: "#f49ac1", primary: "#ffffff", secondary: "#d92b3a", accent: "#f06292", s1: ["桜舞う炎", 220, "fire"], s2: ["エリート巫女キック", 200, "battle"] });
}
export const KORONE_NAMES = ["戌神ころね", "ころね", "Korone Inugami", "Inugami Korone"];
export function koroneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パン屋の看板犬", classId: "hero", elementId: "normal", subElementId: null, hp: 150, atk: 27, spd: 27, form: "humanoid", species: "korone", skin: "#ffe0d0", hair: "#c89a62", primary: "#6b4a2a", secondary: "#ffffff", accent: "#f4b92f", s1: ["ゆびゆび", 230, "normal"], s2: ["パン投げアタック", 190, "normal"] });
}
