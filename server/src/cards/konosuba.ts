// @ts-nocheck
// この素晴らしい世界に祝福を！
// カードデータ（作品別ファイル。旧 generate.ts L7779-L7812）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- この素晴らしい世界に祝福を！ -----------------------------------------
// Fixed SP cards with generated full-card art in sprite.tsx FULL_CARD_ART.
export const KAZUMA_NAMES = ["佐藤和真", "カズマ", "Kazuma Satou", "Kazuma"];
export function kazumaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クズマと呼ばれる男", classId: "hero", elementId: "faker", subElementId: "battle", hp: 155, atk: 27, spd: 28, form: "humanoid", species: "kazuma", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["スティール", 230, "faker"], s2: ["狙撃", 220, "battle"] });
}
export const AQUA_NAMES = ["アクア", "Aqua"];
export function aquaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水の女神", classId: "mage", elementId: "water", subElementId: "light", hp: 150, atk: 28, spd: 25, form: "humanoid", species: "aqua", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["ゴッドブロー", 240, "water"], s2: ["浄化の泉", 220, "light"] });
}
export const MEGUMIN_NAMES = ["めぐみん", "Megumin"];
export function meguminCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆裂魔法の使い手", classId: "mage", elementId: "flame", subElementId: "dark", hp: 145, atk: 34, spd: 22, form: "humanoid", species: "megumin", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["エクスプロージョン", 290, "flame"], s2: ["爆裂の詠唱", 240, "dark"] });
}
export const DARKNESSKS_NAMES = ["ダクネス", "Darkness", "ララティーナ"];
export function darknessksCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クルセイダーの令嬢", classId: "hero", elementId: "battle", subElementId: "earth", hp: 180, atk: 30, spd: 20, form: "humanoid", species: "darknessks", skin: "#ffe0d0", hair: "#2a2018", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["デコイスラッシュ", 230, "battle"], s2: ["鉄壁の盾", 200, "earth"] });
}
export const WIZ_NAMES = ["ウィズ", "Wiz"];
export function wizCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リッチーの店主", classId: "mage", elementId: "ice", subElementId: "dark", hp: 155, atk: 29, spd: 23, form: "humanoid", species: "wiz", skin: "#ffe0d0", hair: "#2a2018", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["氷結魔法", 240, "ice"], s2: ["ドレインタッチ", 220, "dark"] });
}
export const YUNYUN_NAMES = ["ゆんゆん", "Yunyun"];
export function yunyunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅魔族の首席", classId: "mage", elementId: "thunder", subElementId: "light", hp: 150, atk: 28, spd: 26, form: "humanoid", species: "yunyun", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ライトニング", 240, "thunder"], s2: ["紅魔の魔法", 220, "light"] });
}
export const ERISKS_NAMES = ["エリス", "Eris"];
export function erisksCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幸運の女神", classId: "mage", elementId: "light", subElementId: "lovely", hp: 155, atk: 27, spd: 27, form: "humanoid", species: "erisks", skin: "#ffe0d0", hair: "#2a2018", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["幸運の加護", 240, "light"], s2: ["女神の裁き", 220, "battle"] });
}
export const VANIR_NAMES = ["バニル", "Vanir"];
export function vanirCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "仮面の悪魔", classId: "mage", elementId: "faker", subElementId: "dark", hp: 170, atk: 31, spd: 28, form: "humanoid", species: "vanir", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["見通す悪魔", 250, "faker"], s2: ["バニル式死刑宣告", 230, "dark"] });
}
