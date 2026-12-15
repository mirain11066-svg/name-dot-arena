// @ts-nocheck
// キングダム
// カードデータ（作品別ファイル。旧 generate.ts L7629-L7665）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- キングダム ---------------------------------------------------------
// Fixed SP cards (species keys shin, eisei, ouki, kyoukai,
// riboku, kanki, youtanwa, karyouten) with generated full-card
// art in sprite.tsx FULL_CARD_ART.
export const SHIN_NAMES = ["信", "李信", "Shin", "Ri Shin"];
export function shinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "飛信隊隊長", classId: "hero", elementId: "battle", subElementId: "flame", hp: 170, atk: 34, spd: 30, form: "humanoid", species: "shin", skin: "#f2c79b", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#5d4037", accent: "#d92b3a", s1: ["王騎の矛", 260, "battle"], s2: ["飛信隊突撃", 240, "battle"] });
}
export const EISEI_NAMES = ["嬴政", "政", "Ei Sei", "Eisei"];
export function eiseiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "秦の若き王", classId: "hero", elementId: "light", subElementId: "battle", hp: 155, atk: 28, spd: 24, form: "humanoid", species: "eisei", skin: "#ffe0d0", hair: "#1a1a22", primary: "#26355e", secondary: "#f4c92f", accent: "#f4c92f", s1: ["王の剣", 230, "light"], s2: ["中華統一の覇気", 220, "battle"] });
}
export const OUKI_NAMES = ["王騎", "Ouki"];
export function oukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "秦の怪鳥", classId: "hero", elementId: "battle", subElementId: "flame", hp: 195, atk: 38, spd: 22, form: "humanoid", species: "ouki", skin: "#e8b48c", hair: "#2a2018", primary: "#5e2a8a", secondary: "#23232e", accent: "#f4c92f", s1: ["怪鳥の一撃", 280, "battle"], s2: ["天下無双の矛", 250, "battle"] });
}
export const KYOUKAI_NAMES = ["羌瘣", "Kyoukai"];
export function kyoukaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巫舞の使い手", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 150, atk: 33, spd: 38, form: "humanoid", species: "kyoukai", skin: "#ffe8e0", hair: "#1a1a22", primary: "#2e7d4f", secondary: "#ffffff", accent: "#7cc7ff", s1: ["巫舞", 260, "wind"], s2: ["緑穂の剣", 230, "battle"] });
}
export const RIBOKU_NAMES = ["李牧", "Riboku"];
export function ribokuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "趙の三大天", classId: "hero", elementId: "battle", subElementId: "normal", hp: 160, atk: 30, spd: 26, form: "humanoid", species: "riboku", skin: "#f2c79b", hair: "#8a6a4a", primary: "#23232e", secondary: "#3a3f4a", accent: "#c0c8d4", s1: ["深慮遠謀", 240, "normal"], s2: ["合従軍の采配", 230, "battle"] });
}
export const KANKI_NAMES = ["桓騎", "Kanki"];
export function kankiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "首斬り桓騎", classId: "hero", elementId: "dark", subElementId: "battle", hp: 175, atk: 35, spd: 27, form: "humanoid", species: "kanki", skin: "#f2c79b", hair: "#2a2018", primary: "#3a2a1a", secondary: "#5d4037", accent: "#d92b3a", s1: ["奇襲虐殺", 270, "dark"], s2: ["桓騎兵の猛攻", 240, "battle"] });
}
export const YOUTANWA_NAMES = ["楊端和", "Youtanwa"];
export function youtanwaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山の王", classId: "hero", elementId: "battle", subElementId: "wind", hp: 170, atk: 34, spd: 31, form: "humanoid", species: "youtanwa", skin: "#ffe0d0", hair: "#f6c945", primary: "#7a3a2a", secondary: "#e8c898", accent: "#3ecf5a", s1: ["山界双剣", 255, "battle"], s2: ["犬戎討伐", 230, "wind"] });
}
export const KARYOUTEN_NAMES = ["河了貂", "貂", "Karyou Ten", "Karyouten"];
export function karyoutenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "若き軍師", classId: "mage", elementId: "normal", subElementId: "wind", hp: 135, atk: 24, spd: 28, form: "humanoid", species: "karyouten", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2e7d4f", secondary: "#e8c898", accent: "#f4c92f", s1: ["軍師の策", 210, "normal"], s2: ["吹き矢", 180, "wind"] });
}
