// @ts-nocheck
// Dr.STONE
// カードデータ（作品別ファイル。旧 generate.ts L7703-L7736）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- Dr.STONE -------------------------------------------------------------
// Fixed SP cards with generated full-card art in sprite.tsx FULL_CARD_ART.
export const SENKU_NAMES = ["石神千空", "千空", "Senku Ishigami", "Senku"];
export function senkuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "科学王国の王", classId: "mage", elementId: "metal", subElementId: "thunder", hp: 150, atk: 30, spd: 26, form: "humanoid", species: "senku", skin: "#ffe0d0", hair: "#2a2018", primary: "#3ecf5a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["科学の発明", 250, "metal"], s2: ["唆るぜ、これは", 220, "thunder"] });
}
export const TAIJU_NAMES = ["大木大樹", "大樹", "Taiju Oki", "Taiju"];
export function taijuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "体力バカの親友", classId: "hero", elementId: "battle", subElementId: "earth", hp: 190, atk: 33, spd: 24, form: "humanoid", species: "taiju", skin: "#ffe0d0", hair: "#2a2018", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["全力パンチ", 240, "battle"], s2: ["無限の体力", 210, "earth"] });
}
export const YUZURIHA_NAMES = ["小川杠", "杠", "Yuzuriha Ogawa", "Yuzuriha"];
export function yuzurihaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "手芸部の少女", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 145, atk: 24, spd: 25, form: "humanoid", species: "yuzuriha", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["裁縫の技", 210, "lovely"], s2: ["復活液の調合", 200, "metal"] });
}
export const KOHAKU_NAMES = ["コハク（Dr.STONE）", "コハク", "Kohaku"];
export function kohakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "原始の戦士", classId: "hero", elementId: "battle", subElementId: "wind", hp: 160, atk: 31, spd: 34, form: "humanoid", species: "kohaku", skin: "#ffe0d0", hair: "#2a2018", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["双剣乱舞", 250, "battle"], s2: ["原始の狩り", 220, "wind"] });
}
export const CHROME_NAMES = ["クロム", "Chrome"];
export function chromeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "科学使いの少年", classId: "mage", elementId: "earth", subElementId: "metal", hp: 150, atk: 27, spd: 27, form: "humanoid", species: "chrome", skin: "#ffe0d0", hair: "#2a2018", primary: "#c89a62", secondary: "#ffffff", accent: "#c89a62", s1: ["鉱石コレクション", 230, "earth"], s2: ["科学のひらめき", 210, "metal"] });
}
export const GENDC_NAMES = ["あさぎりゲン", "ゲン", "Gen Asagiri", "Asagiri Gen"];
export function gendcCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "メンタリスト", classId: "mage", elementId: "faker", subElementId: "dark", hp: 155, atk: 26, spd: 29, form: "humanoid", species: "gendc", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["心理操作", 240, "faker"], s2: ["コーラの誘惑", 200, "dark"] });
}
export const RYUSUI_NAMES = ["七海龍水", "龍水", "Ryusui Nanami", "Ryusui"];
export function ryusuiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の船長", classId: "hero", elementId: "water", subElementId: "battle", hp: 170, atk: 30, spd: 28, form: "humanoid", species: "ryusui", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["船長の号令", 240, "water"], s2: ["欲望の航海", 220, "battle"] });
}
export const TSUKASA_NAMES = ["獅子王司", "司", "Tsukasa Shishio", "Tsukasa"];
export function tsukasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霊長類最強の男", classId: "hero", elementId: "battle", subElementId: "earth", hp: 185, atk: 36, spd: 30, form: "humanoid", species: "tsukasa", skin: "#ffe0d0", hair: "#2a2018", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["最強の一撃", 270, "battle"], s2: ["ライオン狩り", 240, "earth"] });
}
