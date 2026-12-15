// @ts-nocheck
// ゼルダの伝説
// カードデータ（作品別ファイル。旧 generate.ts L7107-L7149）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ゼルダの伝説 -------------------------------------------------------
// Fixed SP cards (species keys zelda, ganondorf, midna, tetra,
// mipha, urbosa, impa) with generated full-card art in sprite.tsx
// FULL_CARD_ART. リンク already exists as his own preset.
export const ZELDA_NAMES = ["ゼルダ姫", "ゼルダ", "Princess Zelda", "Zelda"];
export function zeldaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハイラルの姫", classId: "mage", elementId: "light", subElementId: "wind", hp: 150, atk: 30, spd: 26, form: "humanoid", species: "zelda", skin: "#ffe8e0", hair: "#f6c945", primary: "#ffffff", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["光の弓矢", 220, "light"], s2: ["知恵のトライフォース", 0, "light"], d2: "このターン、味方全員の攻撃がすべて効果ばつぐんになる。クールタイム1ターン" });
}
export const GANONDORF_NAMES = ["ガノンドロフ", "ガノン", "Ganondorf", "Ganon"];
export function ganondorfCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔王", classId: "monster", elementId: "dark", subElementId: "battle", hp: 195, atk: 38, spd: 21, form: "humanoid", species: "ganondorf", skin: "#4a6e4a", hair: "#d92b3a", primary: "#1a1a22", secondary: "#f4c92f", accent: "#d92b3a", s1: ["魔王の斬撃", 270, "battle"], s2: ["力のトライフォース", 260, "dark"] });
}
export const MIDNA_NAMES = ["ミドナ", "Midna"];
export function midnaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黄昏の姫", classId: "mage", elementId: "dark", subElementId: "horror", hp: 140, atk: 29, spd: 31, form: "humanoid", species: "midna", skin: "#3a4a5e", hair: "#e8862a", primary: "#23232e", secondary: "#5ad2c8", accent: "#ff9a3c", s1: ["影の分身", 230, "dark"], s2: ["黄昏の魔法", 220, "horror"] });
}
export const TETRA_NAMES = ["テトラ", "Tetra"];
export function tetraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海賊団の船長", classId: "hero", elementId: "water", subElementId: "wind", hp: 145, atk: 27, spd: 30, form: "humanoid", species: "tetra", skin: "#e8b48c", hair: "#f6c945", primary: "#d92b3a", secondary: "#2a4d9b", accent: "#ffffff", s1: ["海賊の剣撃", 220, "battle"], s2: ["大海原の嵐", 210, "water"] });
}
export const MIPHA_NAMES = ["ミファー", "Mipha"];
export function miphaCard(name: string): GeneratedCard {
  // Player spec revision (2026-12-10): epithet 水の英傑,
  // ウォータ/ホーリー, HP 350, こうげき 30, すばやさ 38.
  // Ability ミファーの祈り revives her once at half HP
  // (battle.tsx's tryPhoenixRevive). 光鱗の槍 (ウォータ,
  // melee, single, power 210) can leave the foe
  // flinching at 20%, and 癒やしの祈り (ホーリー,
  // power 100) heals the whole ally side (battle.tsx's
  // ALL_HEAL_SKILLS; scope in game.ts). Her illustration
  // is the ultra-quality dot art drawn from the user's
  // own reference image.
  return extraFixedCard(name, { epithet: "水の英傑", classId: "mage", elementId: "water", subElementId: "holy", hp: 350, atk: 30, spd: 38, form: "humanoid", species: "mipha", skin: "#d94f6a", hair: "#d94f6a", primary: "#c0c8d4", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["光鱗の槍", 210, "water"], d1: "光鱗の槍で敵1体を近距離から突き刺す。20%の確率で相手をすくみ状態にする。", s2: ["癒やしの祈り", 100, "holy"], d2: "癒やしの祈りで味方全体のHPを回復する。", ab: ["ミファーの祈り", "自身が倒されたとき、1度だけHPを最大HPの1/2回復して復活する。"] });
}
export const URBOSA_NAMES = ["ウルボザ", "Urbosa"];
export function urbosaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゲルドの族長", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 165, atk: 33, spd: 29, form: "humanoid", species: "urbosa", skin: "#8a5a3a", hair: "#c0272d", primary: "#2e7d4f", secondary: "#f4c92f", accent: "#f4c92f", s1: ["ウルボザの怒り", 260, "thunder"], s2: ["曲刀連撃", 225, "battle"] });
}
export const IMPA_NAMES = ["インパ", "Impa"];
export function impaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シーカー族の忍者", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 150, atk: 30, spd: 35, form: "humanoid", species: "impa", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d92b3a", s1: ["分身の術", 235, "wind"], s2: ["太刀斬撃", 215, "battle"] });
}
