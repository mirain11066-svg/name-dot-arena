// @ts-nocheck
// エヴァンゲリオン
// カードデータ（作品別ファイル。旧 generate.ts L6600-L6638）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- エヴァンゲリオン ---------------------------------------------------
// Fixed SP cards with generated full-card art (species keys shinji,
// rei, asuka, kaworu, misato, gendo, eva01, eva02 in sprite.tsx
// FULL_CARD_ART). Anime characters are SP per the game's rule; HP
// stays at or below 200, こうげき at or below 40 and skill power at
// or below 300. 白上フブキ's bare alias フブキ is NOT registered:
// it already belongs to the One Punch Man フブキ.
export const SHINJI_NAMES = ["碇シンジ", "シンジ", "Shinji Ikari", "Ikari Shinji"];
export function shinjiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エヴァに乗る少年", classId: "hero", elementId: "brave", subElementId: null, hp: 140, atk: 26, spd: 24, form: "humanoid", species: "shinji", skin: "#f2c79b", hair: "#4a3428", primary: "#ffffff", secondary: "#2a2f3a", accent: "#d98a3a", s1: ["パレットライフル", 210, "battle"], s2: ["プログレッシブナイフ", 190, "battle"] });
}
export const REI_NAMES = ["綾波レイ", "レイ", "Rei Ayanami", "Ayanami Rei"];
export function reiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ファーストチルドレン", classId: "hero", elementId: "water", subElementId: null, hp: 135, atk: 25, spd: 26, form: "humanoid", species: "rei", skin: "#ffe8e0", hair: "#a8c8e8", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ロンギヌスの槍", 240, "light"], s2: ["静寂の一撃", 180, "water"] });
}
export const ASUKA_NAMES = ["惣流・アスカ・ラングレー", "アスカ", "式波・アスカ・ラングレー", "Asuka Langley", "Asuka"];
export function asukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セカンドチルドレン", classId: "hero", elementId: "fire", subElementId: null, hp: 150, atk: 30, spd: 29, form: "humanoid", species: "asuka", skin: "#ffe0d0", hair: "#e8542a", primary: "#d92b3a", secondary: "#7a1a1a", accent: "#f4b92f", s1: ["炎の蹴撃", 230, "fire"], s2: ["連撃ラッシュ", 200, "battle"] });
}
export const KAWORU_NAMES = ["渚カヲル", "カヲル", "Kaworu Nagisa", "Nagisa Kaworu"];
export function kaworuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フィフスチルドレン", classId: "hero", elementId: "light", subElementId: "dark", hp: 145, atk: 29, spd: 27, form: "humanoid", species: "kaworu", skin: "#ffe8e0", hair: "#c0c8d4", primary: "#26355e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["A.T.フィールド", 220, "light"], s2: ["月光の旋律", 190, "light"] });
}
export const MISATO_NAMES = ["葛城ミサト", "ミサト", "Misato Katsuragi", "Katsuragi Misato"];
export function misatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ネルフ作戦部長", classId: "hero", elementId: "battle", subElementId: null, hp: 130, atk: 24, spd: 25, form: "humanoid", species: "misato", skin: "#e8b48c", hair: "#5e2a6e", primary: "#c0272d", secondary: "#1a1a22", accent: "#c0c8d4", s1: ["作戦指揮", 200, "battle"], s2: ["クロスボウ連射", 210, "battle"] });
}
export const GENDO_NAMES = ["碇ゲンドウ", "ゲンドウ", "Gendo Ikari", "Ikari Gendo"];
export function gendoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ネルフ司令", classId: "hero", elementId: "dark", subElementId: null, hp: 150, atk: 27, spd: 20, form: "humanoid", species: "gendo", skin: "#e8b48c", hair: "#2a2320", primary: "#23232e", secondary: "#1a1a22", accent: "#f49a3c", s1: ["人類補完計画", 250, "dark"], s2: ["冷徹な采配", 180, "dark"] });
}
export const EVA01_NAMES = ["エヴァンゲリオン初号機", "初号機", "エヴァ初号機", "EVA-01", "Evangelion Unit-01"];
export function eva01Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暴走する巨神", classId: "monster", elementId: "dark", subElementId: "battle", hp: 200, atk: 34, spd: 22, form: "beast", species: "eva01", skin: "#7a3aa0", hair: "#3ecf5a", primary: "#6a2a9a", secondary: "#3ecf5a", accent: "#f4b92f", s1: ["暴走", 280, "dark"], s2: ["咆哮", 100, "battle"] });
}
export const EVA02_NAMES = ["エヴァンゲリオン2号機", "2号機", "エヴァ2号機", "EVA-02", "Evangelion Unit-02"];
export function eva02Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅き巨神", classId: "monster", elementId: "fire", subElementId: "battle", hp: 195, atk: 33, spd: 26, form: "beast", species: "eva02", skin: "#c0272d", hair: "#f49a3c", primary: "#c0272d", secondary: "#f49a3c", accent: "#ffe680", s1: ["獣化咆哮", 260, "fire"], s2: ["連装ニードル", 210, "battle"] });
}
