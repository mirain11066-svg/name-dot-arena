// @ts-nocheck
// ワンパンマン
// カードデータ（作品別ファイル。旧 generate.ts L6562-L6599）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ワンパンマン -------------------------------------------------------
// Fixed SP cards with generated full-card art (species keys genos,
// king, garou, tatsumaki, fubuki, mumen, bang, atomic in sprite.tsx
// FULL_CARD_ART), joining the already-present サイタマ. Anime/manga
// characters are SP per the game's rule; HP stays at or below 200,
// こうげき at or below 40 and skill power at or below 300.
export const GENOS_NAMES = ["ジェノス", "Genos"];
export function genosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼サイボーグ", classId: "hero", elementId: "metal", subElementId: "flame", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "genos", skin: "#f2c79b", hair: "#f6cf2e", primary: "#2a2f3a", secondary: "#c0c8d4", accent: "#ff9a3c", s1: ["焼却砲", 240, "flame"], s2: ["マシンガンブロー", 200, "battle"] });
}
export const OPMKING_NAMES = ["キング", "King"];
export function opmKingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地上最強の男", classId: "hero", elementId: "normal", subElementId: null, hp: 120, atk: 20, spd: 14, form: "humanoid", species: "king", skin: "#f2c79b", hair: "#e8d28a", primary: "#1a1a22", secondary: "#2a2f3a", accent: "#d92b3a", s1: ["キングエンジン", 0, "normal"], s2: ["煉獄無双爆熱波動砲", 260, "normal"] });
}
export const GAROU_NAMES = ["ガロウ", "Garou", "人間モンスター"];
export function garouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人間モンスター", classId: "monster", elementId: "battle", subElementId: null, hp: 180, atk: 36, spd: 34, form: "humanoid", species: "garou", skin: "#e8b48c", hair: "#e8542a", primary: "#23232e", secondary: "#7a2a1a", accent: "#ff2d2d", s1: ["流水岩砕拳", 250, "battle"], s2: ["怪害神殺拳", 290, "battle"] });
}
export const TATSUMAKI_NAMES = ["タツマキ", "Tatsumaki", "戦慄のタツマキ"];
export function tatsumakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "戦慄のタツマキ", classId: "mage", elementId: "wind", subElementId: null, hp: 140, atk: 33, spd: 28, form: "humanoid", species: "tatsumaki", skin: "#ffe0d0", hair: "#3ecf5a", primary: "#1a1a22", secondary: "#23232e", accent: "#3ecf5a", s1: ["超能力の竜巻", 260, "wind"], s2: ["念動砲", 220, "wind"] });
}
export const FUBUKI_NAMES = ["フブキ", "Fubuki", "地獄のフブキ"];
export function fubukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄のフブキ", classId: "mage", elementId: "wind", subElementId: null, hp: 145, atk: 28, spd: 26, form: "humanoid", species: "fubuki", skin: "#ffe0d0", hair: "#1e5c3a", primary: "#14532d", secondary: "#ffffff", accent: "#3ecf5a", s1: ["地獄嵐", 230, "wind"], s2: ["念動・嵐", 200, "wind"] });
}
export const MUMEN_NAMES = ["無免ライダー", "むめんライダー", "Mumen Rider"];
export function mumenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義のサイクリスト", classId: "hero", elementId: "normal", subElementId: null, hp: 130, atk: 24, spd: 24, form: "humanoid", species: "mumen", skin: "#f2c79b", hair: "#6b4a2a", primary: "#2e7d32", secondary: "#c0c8d4", accent: "#2e7d32", s1: ["ジャスティスクラッシュ", 200, "normal"], s2: ["自転車投げ", 170, "normal"] });
}
export const BANG_NAMES = ["バング", "Bang", "シルバーファング", "Silver Fang"];
export function bangCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シルバーファング", classId: "hero", elementId: "battle", subElementId: null, hp: 165, atk: 34, spd: 32, form: "humanoid", species: "bang", skin: "#e8b48c", hair: "#e8ecf2", primary: "#23232e", secondary: "#2a2f3a", accent: "#7cc7ff", s1: ["流水岩砕拳", 270, "battle"], s2: ["爆心解放拳", 240, "battle"] });
}
export const ATOMIC_NAMES = ["アトミック侍", "Atomic Samurai", "カミカゼ"];
export function atomicCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アトミック侍", classId: "hero", elementId: "battle", subElementId: "metal", hp: 160, atk: 35, spd: 33, form: "humanoid", species: "atomic", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#1a1a22", accent: "#d9c9a0", s1: ["アトミック斬", 280, "battle"], s2: ["居合い斬", 230, "battle"] });
}
