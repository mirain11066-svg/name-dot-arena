// @ts-nocheck
// ゴールデンカムイ
// カードデータ（作品別ファイル。旧 generate.ts L7666-L7702）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ゴールデンカムイ ---------------------------------------------------
// Fixed SP cards (species keys sugimoto, asirpa, shiraishi,
// ogata, hijikata, tsurumi, tanigaki, tsukishima) with generated
// full-card art in sprite.tsx FULL_CARD_ART.
export const SUGIMOTO_NAMES = ["杉元佐一", "杉元", "不死身の杉元", "Saichi Sugimoto", "Sugimoto"];
export function sugimotoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不死身の男", classId: "hero", elementId: "battle", subElementId: "earth", hp: 180, atk: 33, spd: 26, form: "humanoid", species: "sugimoto", skin: "#f2c79b", hair: "#2a2018", primary: "#3a4a2a", secondary: "#5d5037", accent: "#c0c8d4", s1: ["銃剣突撃", 250, "battle"], s2: ["不死身の反撃", 230, "earth"] });
}
export const ASIRPA_NAMES = ["アシㇼパ", "アシリパ", "Asirpa"];
export function asirpaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アイヌの少女", classId: "hero", elementId: "wind", subElementId: "water", hp: 140, atk: 27, spd: 30, form: "humanoid", species: "asirpa", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["弓矢の一撃", 230, "wind"], s2: ["山の恵み", 190, "water"] });
}
export const SHIRAISHI_NAMES = ["白石由竹", "白石", "脱獄王", "Yoshitake Shiraishi", "Shiraishi"];
export function shiraishiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "脱獄王", classId: "hero", elementId: "faker", subElementId: "normal", hp: 145, atk: 24, spd: 33, form: "humanoid", species: "shiraishi", skin: "#f2c79b", hair: "#2a2018", primary: "#5d5037", secondary: "#8a7a5a", accent: "#f4c92f", s1: ["関節外し", 210, "faker"], s2: ["脱獄ダッシュ", 190, "normal"] });
}
export const OGATA_NAMES = ["尾形百之助", "尾形", "Hyakunosuke Ogata", "Ogata"];
export function ogataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "孤高の狙撃手", classId: "hero", elementId: "battle", subElementId: "dark", hp: 160, atk: 34, spd: 25, form: "humanoid", species: "ogata", skin: "#f2c79b", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#23232e", accent: "#d92b3a", s1: ["狙撃", 260, "battle"], s2: ["山猫の眼", 220, "dark"] });
}
export const HIJIKATA_NAMES = ["土方歳三", "土方", "鬼の副長", "Toshizo Hijikata", "Hijikata"];
export function hijikataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼の副長", classId: "swordsman", elementId: "battle", subElementId: "ice", hp: 170, atk: 35, spd: 28, form: "humanoid", species: "hijikata", skin: "#e8b48c", hair: "#c8ccd8", primary: "#1a1a22", secondary: "#23232e", accent: "#7cc7ff", s1: ["和泉守兼定", 270, "battle"], s2: ["新選組の意地", 240, "ice"] });
}
export const TSURUMI_NAMES = ["鶴見中尉", "鶴見", "鶴見篤四郎", "Tokushiro Tsurumi", "Tsurumi"];
export function tsurumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第七師団の情報将校", classId: "hero", elementId: "faker", subElementId: "dark", hp: 165, atk: 31, spd: 27, form: "humanoid", species: "tsurumi", skin: "#f2c79b", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#23232e", accent: "#c0c8d4", s1: ["洗脳演説", 250, "faker"], s2: ["師団の号令", 220, "dark"] });
}
export const TANIGAKI_NAMES = ["谷垣源次郎", "谷垣", "Genjiro Tanigaki", "Tanigaki"];
export function tanigakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マタギの巨漢", classId: "hero", elementId: "earth", subElementId: "battle", hp: 185, atk: 32, spd: 20, form: "humanoid", species: "tanigaki", skin: "#e8b48c", hair: "#2a2018", primary: "#3a4a2a", secondary: "#5d5037", accent: "#f4c92f", s1: ["マタギの一撃", 245, "earth"], s2: ["熊撃ちライフル", 235, "battle"] });
}
export const TSUKISHIMA_NAMES = ["月島軍曹", "月島", "Hajime Tsukishima", "Tsukishima"];
export function tsukishimaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無表情な軍曹", classId: "hero", elementId: "normal", subElementId: "battle", hp: 155, atk: 28, spd: 24, form: "humanoid", species: "tsukishima", skin: "#f2c79b", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#23232e", accent: "#c0c8d4", s1: ["軍曹の鉄拳", 225, "battle"], s2: ["ロシア語通訳", 180, "normal"] });
}
