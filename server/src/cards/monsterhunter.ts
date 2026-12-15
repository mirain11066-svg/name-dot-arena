// @ts-nocheck
// モンスターハンター
// カードデータ（作品別ファイル。旧 generate.ts L6707-L6736）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- モンスターハンター -------------------------------------------------
// Fixed SP cards with generated full-card art (species keys
// rathalos, rathian, tigrex, nargacuga, zinogre, fatalis in
// sprite.tsx FULL_CARD_ART), joining the already-present
// ハンター. HP stays at or below 200, こうげき at or below 40
// and skill power at or below 300.
export const RATHALOS_NAMES = ["リオレウス", "Rathalos"];
export function rathalosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空の王", classId: "monster", elementId: "flame", subElementId: "dragon", hp: 185, atk: 34, spd: 28, form: "dragon", species: "rathalos", skin: "#c0272d", hair: "#7a1a1a", primary: "#c0272d", secondary: "#f49a3c", accent: "#1a1a22", s1: ["火炎ブレス", 240, "flame"], s2: ["猛毒の爪", 200, "dragon"] });
}
export const RATHIAN_NAMES = ["リオレイア", "Rathian"];
export function rathianCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大地の女王", classId: "monster", elementId: "earth", subElementId: "flame", hp: 180, atk: 32, spd: 24, form: "dragon", species: "rathian", skin: "#5a7a3a", hair: "#3d5c26", primary: "#5a7a3a", secondary: "#8a6a3a", accent: "#d9c9a0", s1: ["サマーソルト", 230, "battle"], s2: ["火球連弾", 200, "flame"] });
}
export const TIGREX_NAMES = ["ティガレックス", "てぃがれっくす", "Tigrex"];
export function tigrexCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "轟竜", classId: "monster", elementId: "battle", subElementId: "ice", hp: 190, atk: 36, spd: 30, form: "beast", species: "tigrex", skin: "#e8862a", hair: "#5d4037", primary: "#e8862a", secondary: "#5d4037", accent: "#e8ecf2", s1: ["怒涛の突進", 250, "battle"], s2: ["轟く咆哮", 180, "normal"] });
}
export const NARGACUGA_NAMES = ["ナルガクルガ", "なるがくるが", "Nargacuga"];
export function nargacugaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "迅竜", classId: "monster", elementId: "dark", subElementId: "wind", hp: 170, atk: 33, spd: 38, form: "beast", species: "nargacuga", skin: "#23232e", hair: "#1a1a22", primary: "#23232e", secondary: "#3a3a4a", accent: "#ff2d2d", s1: ["尾刃旋回", 240, "dark"], s2: ["棘飛ばし", 190, "battle"] });
}
export const ZINOGRE_NAMES = ["ジンオウガ", "じんおうが", "Zinogre"];
export function zinogreCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雷狼竜", classId: "monster", elementId: "thunder", subElementId: null, hp: 185, atk: 35, spd: 32, form: "beast", species: "zinogre", skin: "#2a4d9b", hair: "#3a6ad9", primary: "#2a4d9b", secondary: "#7cc7ff", accent: "#f6cf2e", s1: ["超帯電突進", 260, "thunder"], s2: ["雷光弾", 210, "thunder"] });
}
export const FATALIS_NAMES = ["ミラボレアス", "Fatalis", "黒龍"];
export function fatalisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒龍", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 200, atk: 38, spd: 26, form: "dragon", species: "fatalis", skin: "#1a1a22", hair: "#23232e", primary: "#1a1a22", secondary: "#3a3a4a", accent: "#ff5a2a", s1: ["黒龍の炎", 280, "dragon"], s2: ["滅びの咆哮", 220, "dark"] });
}
