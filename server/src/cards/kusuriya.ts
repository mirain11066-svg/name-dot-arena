// @ts-nocheck
// 薬屋のひとりごと
// カードデータ（作品別ファイル。旧 generate.ts L6842-L6918）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard, sceneForElement } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 薬屋のひとりごと ---------------------------------------------------
// Fixed SP cards (species keys maomao, jinshi, gaoshun, gyokuyou,
// rifa, shaoran, rihaku, rouran) with generated full-card art in
// sprite.tsx FULL_CARD_ART. HP stays at or below 200, こうげき at
// or below 40 and skill power at or below 300.
export const MAOMAO_NAMES = ["猫猫", "マオマオ", "Maomao"];
// 猫猫's ability 毒耐性 nullifies every status ailment
// (battle.tsx's statusImmune).
export function maomaoCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "毒見役の薬屋",
    classId: "mage",
    elementId: "dark",
    rarity: "sp",
    hp: 140,
    atk: 26,
    intel: 22,
    def: 18,
    spd: 27,
    skill1Name: "劇毒キノコ",
    skill1Power: 230,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "薬草の知識",
    skill2Power: 170,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: "毒耐性",
    abilityDesc: "さまざまな状態異常を無効化する",
    subElementId: "wind",
    appearance: {
      species: "maomao",
      form: "humanoid",
      skin: "#ffe0d0",
      hairStyle: 0,
      hair: "#2e5d4b",
      primary: "#2f7f76",
      secondary: "#ffffff",
      accent: "#7cc7ff",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: sceneForElement("dark"),
  };
}
export const JINSHI_NAMES = ["壬氏", "ジンシ", "Jinshi"];
export function jinshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美しき宦官", classId: "hero", elementId: "lovely", subElementId: "light", hp: 150, atk: 27, spd: 25, form: "humanoid", species: "jinshi", skin: "#ffe8e0", hair: "#1a1a22", primary: "#5e2a8a", secondary: "#f4c92f", accent: "#ffd7ec", s1: ["蜂蜜の微笑み", 220, "lovely"], s2: ["月下の誘惑", 190, "light"] });
}
export const GAOSHUN_NAMES = ["高順", "ガオシュン", "Gaoshun"];
export function gaoshunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忠実なる副官", classId: "hero", elementId: "battle", subElementId: "earth", hp: 170, atk: 31, spd: 21, form: "humanoid", species: "gaoshun", skin: "#f2c79b", hair: "#2a2018", primary: "#2a4d5e", secondary: "#5d4037", accent: "#c0c8d4", s1: ["護衛の剣", 230, "battle"], s2: ["鉄壁の構え", 180, "earth"] });
}
export const GYOKUYOU_NAMES = ["玉葉妃", "ギョクヨウ", "玉葉", "Gyokuyou"];
export function gyokuyouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "翡翠宮の貴妃", classId: "mage", elementId: "lovely", subElementId: "wind", hp: 145, atk: 25, spd: 23, form: "humanoid", species: "gyokuyou", skin: "#ffe0d0", hair: "#c03a2a", primary: "#2e7d5b", secondary: "#f4c92f", accent: "#ffd7ec", s1: ["翡翠の微笑み", 210, "lovely"], s2: ["貴妃の采配", 180, "wind"] });
}
export const RIFA_NAMES = ["梨花妃", "リファ", "梨花", "Rifa"];
export function rifaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "賢妃", classId: "mage", elementId: "ice", subElementId: "light", hp: 148, atk: 28, spd: 24, form: "humanoid", species: "rifa", skin: "#ffe8e0", hair: "#d8d4c8", primary: "#bcd2e8", secondary: "#ffffff", accent: "#7cc7ff", s1: ["梨花の知略", 220, "ice"], s2: ["凛とした眼差し", 185, "light"] });
}
export const SHAORAN_NAMES = ["小蘭", "シャオラン", "Xiaolan"];
export function shaoranCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元気な下女", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 130, atk: 22, spd: 29, form: "humanoid", species: "shaoran", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f2a0b5", secondary: "#fff3d6", accent: "#f4c92f", s1: ["噂話ネットワーク", 190, "lovely"], s2: ["肉まんアタック", 170, "normal"] });
}
export const RIHAKU_NAMES = ["李白", "リハク", "Rihaku"];
export function rihakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真っ直ぐな武官", classId: "hero", elementId: "battle", subElementId: "flame", hp: 175, atk: 33, spd: 20, form: "humanoid", species: "rihaku", skin: "#f2c79b", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["豪槍突き", 240, "battle"], s2: ["真っ直ぐな告白", 180, "flame"] });
}
export const ROURAN_NAMES = ["楼蘭妃", "ロウラン", "楼蘭", "Rouran"];
export function rouranCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "変幻自在の淑妃", classId: "mage", elementId: "faker", subElementId: "dark", hp: 142, atk: 29, spd: 31, form: "humanoid", species: "rouran", skin: "#ffe0d0", hair: "#14424a", primary: "#e8862a", secondary: "#2a7f8a", accent: "#f06292", s1: ["千変万化", 235, "faker"], s2: ["香の煙幕", 195, "dark"] });
}
