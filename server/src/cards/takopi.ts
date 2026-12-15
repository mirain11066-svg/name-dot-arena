// @ts-nocheck
// タコピーの原罪
// カードデータ（作品別ファイル。旧 generate.ts L6541-L6561）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- タコピーの原罪 ---------------------------------------------------
// Fixed SP cards with generated full-card art (species keys takopi,
// shizuka, marina, naoki in sprite.tsx FULL_CARD_ART). Manga
// characters are SP per the game's rule; HP stays at or below 200,
// こうげき at or below 40 and skill power at or below 300.
export const TAKOPI_NAMES = ["タコピー", "タコピーの原罪", "Takopi"];
export function takopiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハッピー星のタコ型宇宙人", classId: "monster", elementId: "lovely", subElementId: null, hp: 150, atk: 26, spd: 28, form: "beast", species: "takopi", skin: "#ffb7d5", hair: "#ffb7d5", primary: "#ff8fbf", secondary: "#fff3f8", accent: "#ffd94d", s1: ["ハッピービーム", 220, "lovely"], s2: ["ハッピーカメラ", 170, "lovely"] });
}
export const SHIZUKA_NAMES = ["久世しずか", "しずか", "しずかちゃん", "Shizuka Kuze", "Kuze Shizuka"];
export function shizukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チャッピーを想う少女", classId: "hero", elementId: "normal", subElementId: null, hp: 125, atk: 22, spd: 25, form: "humanoid", species: "shizuka", skin: "#ffe0d0", hair: "#1a1a22", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["チャッピー突進", 210, "normal"], s2: ["ランドセルアタック", 170, "normal"] });
}
export const MARINA_NAMES = ["雲母坂まりな", "まりな", "まりなちゃん", "Marina Kirarazaka", "Kirarazaka Marina"];
export function marinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クラスの人気者", classId: "hero", elementId: "dark", subElementId: null, hp: 135, atk: 27, spd: 24, form: "humanoid", species: "marina", skin: "#ffe0d0", hair: "#f2d06b", primary: "#1a1a22", secondary: "#ffffff", accent: "#f06292", s1: ["言葉の刃", 200, "dark"], s2: ["意地悪ビンタ", 180, "dark"] });
}
export const NAOKI_NAMES = ["東直樹", "直樹", "なおき", "Naoki Azuma", "Azuma Naoki"];
export function naokiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才少年", classId: "hero", elementId: "normal", subElementId: null, hp: 130, atk: 24, spd: 23, form: "humanoid", species: "naoki", skin: "#f2c79b", hair: "#1a1a22", primary: "#2f5f8f", secondary: "#ffffff", accent: "#2f5f8f", s1: ["集中の一撃", 210, "normal"], s2: ["本の角アタック", 170, "normal"] });
}
