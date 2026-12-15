// @ts-nocheck
// 進撃の巨人
// カードデータ（作品別ファイル。旧 generate.ts L25804-L25840）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 進撃の巨人 ---------------------------------------------------------
// Fixed SP cards (species keys eren, mikasa, armin, levi, erwin,
// hange, sasha, reiner) with generated full-card art in sprite.tsx
// FULL_CARD_ART.
export const EREN_NAMES = ["エレン・イェーガー", "エレン", "Eren Yeager", "Eren"];
export function erenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "進撃の巨人", classId: "hero", elementId: "battle", subElementId: "dark", hp: 175, atk: 34, spd: 27, form: "humanoid", species: "eren", skin: "#f2c79b", hair: "#2a2018", primary: "#5d4037", secondary: "#3a4a2a", accent: "#3ecf5a", s1: ["巨人化", 260, "battle"], s2: ["硬質化パンチ", 230, "battle"] });
}
export const MIKASA_NAMES = ["ミカサ・アッカーマン", "ミカサ", "Mikasa Ackerman", "Mikasa"];
export function mikasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アッカーマンの末裔", classId: "hero", elementId: "battle", subElementId: "wind", hp: 165, atk: 36, spd: 36, form: "humanoid", species: "mikasa", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5d4037", secondary: "#3a4a2a", accent: "#d92b3a", s1: ["立体機動斬撃", 270, "battle"], s2: ["アッカーマンの力", 240, "wind"] });
}
export const ARMIN_NAMES = ["アルミン・アルレルト", "アルミン", "Armin Arlert", "Armin"];
export function arminCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "超大型巨人の継承者", classId: "hero", elementId: "normal", subElementId: "flame", hp: 145, atk: 27, spd: 24, form: "humanoid", species: "armin", skin: "#ffe0d0", hair: "#f6c945", primary: "#5d4037", secondary: "#3a4a2a", accent: "#7cc7ff", s1: ["超大型巨人化", 280, "flame"], s2: ["戦略の閃き", 200, "normal"] });
}
export const LEVI_NAMES = ["リヴァイ・アッカーマン", "リヴァイ", "兵長", "Levi Ackerman", "Levi"];
export function leviCard(name: string): GeneratedCard {
  return { ...extraFixedCard(name, { epithet: "人類最強の兵士", classId: "hero", elementId: "battle", subElementId: "wind", hp: 200, atk: 38, spd: 39, form: "humanoid", species: "levi", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5d4037", secondary: "#3a4a2a", accent: "#ffffff", s1: ["回転斬", 280, "wind"], s2: ["人類最強の一撃", 250, "battle"] }), rarity: "splr", abilityName: "超立体機動", abilityDesc: "毎ターン接近するか距離を取るか選べる。接近すると遠距離攻撃を受けず、距離を取ると近距離攻撃を受けない" };
}
export const ERWIN_NAMES = ["エルヴィン・スミス", "エルヴィン", "団長", "Erwin Smith", "Erwin"];
export function erwinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "調査兵団団長", classId: "hero", elementId: "light", subElementId: "battle", hp: 160, atk: 30, spd: 26, form: "humanoid", species: "erwin", skin: "#f2c79b", hair: "#f6c945", primary: "#5d4037", secondary: "#3a4a2a", accent: "#f4c92f", s1: ["心臓を捧げよ", 240, "light"], s2: ["突撃の号令", 230, "battle"] });
}
export const HANGE_NAMES = ["ハンジ・ゾエ", "ハンジ", "Hange Zoe", "Hange"];
export function hangeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巨人研究家", classId: "mage", elementId: "thunder", subElementId: "wind", hp: 150, atk: 29, spd: 30, form: "humanoid", species: "hange", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#5d4037", secondary: "#3a4a2a", accent: "#7cc7ff", s1: ["雷槍", 260, "thunder"], s2: ["巨人解剖実験", 210, "wind"] });
}
export const SASHA_NAMES = ["サシャ・ブラウス", "サシャ", "芋女", "Sasha Blouse", "Sasha"];
export function sashaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "芋女", classId: "hero", elementId: "earth", subElementId: "lovely", hp: 145, atk: 28, spd: 29, form: "humanoid", species: "sasha", skin: "#ffe0d0", hair: "#8a4a2a", primary: "#5d4037", secondary: "#3a4a2a", accent: "#f4c92f", s1: ["狙撃の弓矢", 240, "earth"], s2: ["芋ダッシュ", 180, "lovely"] });
}
export const REINER_NAMES = ["ライナー・ブラウン", "ライナー", "鎧の巨人", "Reiner Braun", "Reiner"];
export function reinerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鎧の巨人", classId: "hero", elementId: "earth", subElementId: "battle", hp: 190, atk: 35, spd: 20, form: "humanoid", species: "reiner", skin: "#f2c79b", hair: "#d8b25a", primary: "#5d4037", secondary: "#3a4a2a", accent: "#c0c8d4", s1: ["鎧の突進", 260, "earth"], s2: ["硬質化タックル", 240, "battle"] });
}
