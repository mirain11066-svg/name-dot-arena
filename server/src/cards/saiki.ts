// @ts-nocheck
// 斉木楠雄のΨ難
// カードデータ（作品別ファイル。旧 generate.ts L6737-L6766）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 斉木楠雄のΨ難 -------------------------------------------------------
// Fixed SP cards with generated full-card art (species keys saiki,
// nendou, kaidou, teruhashi, kuboyasu, toritsuka in sprite.tsx
// FULL_CARD_ART). Anime/manga characters are SP per the game's
// rule; HP stays at or below 200, こうげき at or below 40 and
// skill power at or below 300.
export const SAIKI_NAMES = ["斉木楠雄", "楠雄", "さいきくすお", "Kusuo Saiki", "Saiki Kusuo"];
export function saikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の超能力者", classId: "mage", elementId: "faker", subElementId: "light", hp: 150, atk: 30, spd: 34, form: "humanoid", species: "saiki", skin: "#ffe0d0", hair: "#f49ac1", primary: "#2e7d32", secondary: "#ffffff", accent: "#f06292", s1: ["テレキネシス", 240, "faker"], s2: ["瞬間移動アタック", 200, "battle"] });
}
export const NENDOU_NAMES = ["燃堂力", "燃堂", "ねんどう", "Riki Nendou", "Nendou"];
export function nendouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "脳筋の相棒", classId: "hero", elementId: "battle", subElementId: null, hp: 190, atk: 35, spd: 18, form: "humanoid", species: "nendou", skin: "#e8b48c", hair: "#1a1a22", primary: "#2e7d32", secondary: "#ffffff", accent: "#e8862a", s1: ["ラーメンパンチ", 230, "battle"], s2: ["おっふ連打", 190, "normal"] });
}
export const KAIDOU_NAMES = ["海藤瞬", "海藤", "かいどう", "Shun Kaidou", "Kaidou"];
export function kaidouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "漆黒の翼", classId: "hero", elementId: "dark", subElementId: null, hp: 130, atk: 24, spd: 26, form: "humanoid", species: "kaidou", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#2e7d32", secondary: "#d92b3a", accent: "#9a7bff", s1: ["ジャッジメントナイツオブサンダー", 250, "dark"], s2: ["包帯封印斬", 180, "dark"] });
}
export const TERUHASHI_NAMES = ["照橋心美", "照橋", "てるはし", "Kokomi Teruhashi", "Teruhashi"];
export function teruhashiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "完璧美少女", classId: "hero", elementId: "lovely", subElementId: "light", hp: 135, atk: 23, spd: 25, form: "humanoid", species: "teruhashi", skin: "#ffe8e0", hair: "#26355e", primary: "#2e7d32", secondary: "#ffffff", accent: "#ffd94d", s1: ["おっふスマイル", 220, "lovely"], s2: ["女神の微笑み", 190, "light"] });
}
export const KUBOYASU_NAMES = ["窪谷須亜蓮", "窪谷須", "亜蓮", "Aren Kuboyasu", "Kuboyasu"];
export function kuboyasuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元ヤンの転校生", classId: "hero", elementId: "battle", subElementId: "flame", hp: 170, atk: 33, spd: 27, form: "humanoid", species: "kuboyasu", skin: "#f2c79b", hair: "#5e2a8a", primary: "#2e7d32", secondary: "#ffffff", accent: "#c0c8d4", s1: ["元ヤンパンチ", 240, "battle"], s2: ["本気の一撃", 210, "battle"] });
}
export const TORITSUKA_NAMES = ["鳥束零太", "鳥束", "とりつか", "Reita Toritsuka", "Toritsuka"];
export function toritsukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霊能力者", classId: "mage", elementId: "horror", subElementId: "light", hp: 140, atk: 26, spd: 24, form: "humanoid", species: "toritsuka", skin: "#f2c79b", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#7cc7ff", s1: ["幽霊召喚", 230, "horror"], s2: ["除霊パンチ", 180, "light"] });
}
