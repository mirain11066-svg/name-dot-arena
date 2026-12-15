// @ts-nocheck
// マリオ
// カードデータ（作品別ファイル。旧 generate.ts L6919-L6993）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard, sceneForElement } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- マリオ -------------------------------------------------------------
// Fixed SP cards (species keys mario, luigi, peach, bowser,
// yoshi, donkeykong, wario, kinopio) with generated full-card art
// in sprite.tsx FULL_CARD_ART. HP stays at or below 200, こうげき
// at or below 40 and skill power at or below 300.
export const MARIO_NAMES = ["マリオ", "Mario"];
export function marioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キノコ王国の英雄", classId: "hero", elementId: "flame", subElementId: "battle", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "mario", skin: "#f2c79b", hair: "#4a2c14", primary: "#d92b3a", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["ファイアボール", 230, "flame"], s2: ["ジャンプアタック", 210, "battle"] });
}
export const LUIGI_NAMES = ["ルイージ", "Luigi"];
export function luigiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怖がりな弟", classId: "hero", elementId: "thunder", subElementId: "wind", hp: 150, atk: 27, spd: 27, form: "humanoid", species: "luigi", skin: "#f2c79b", hair: "#4a2c14", primary: "#2e9e4f", secondary: "#26355e", accent: "#ffffff", s1: ["サンダーハンド", 225, "thunder"], s2: ["オバケ退治ジャンプ", 195, "wind"] });
}
export const PEACH_NAMES = ["ピーチ姫", "ピーチ", "Peach", "Princess Peach"];
export function peachCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キノコ王国の姫", classId: "mage", elementId: "lovely", subElementId: "light", hp: 145, atk: 25, spd: 24, form: "humanoid", species: "peach", skin: "#ffe8e0", hair: "#f6c945", primary: "#f49ac1", secondary: "#ffffff", accent: "#d92b3a", s1: ["ピーチパラソル", 215, "lovely"], s2: ["ハートの魔法", 190, "light"] });
}
export const BOWSER_NAMES = ["クッパ", "Bowser", "Koopa"];
export function bowserCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "大魔王",
    classId: "monster",
    elementId: "flame",
    rarity: "sp",
    hp: 195,
    atk: 37,
    intel: 33,
    def: 18,
    spd: 17,
    skill1Name: "クッパブレス",
    skill1Power: 260,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "甲羅スピン",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: "鈍足の亀",
    abilityDesc: "このカードは必ず最後に行動する",
    subElementId: "dark",
    appearance: {
      species: "bowser",
      form: "beast",
      skin: "#e8c85a",
      hairStyle: 0,
      hair: "#d92b3a",
      primary: "#2e7d32",
      secondary: "#e8c85a",
      accent: "#1a1a22",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: sceneForElement("flame"),
  };
}
export const YOSHI_NAMES = ["ヨッシー", "Yoshi"];
export function yoshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "頼れる相棒", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 150, atk: 26, spd: 30, form: "beast", species: "yoshi", skin: "#7ed07e", hair: "#3ecf5a", primary: "#3ecf5a", secondary: "#ffffff", accent: "#e8862a", s1: ["タマゴ投げ", 220, "wind"], s2: ["ヒップドロップ", 205, "earth"] });
}
export const DONKEYKONG_NAMES = ["ドンキーコング", "ドンキー", "Donkey Kong"];
export function donkeykongCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジャングルの王", classId: "monster", elementId: "earth", subElementId: "battle", hp: 185, atk: 35, spd: 19, form: "beast", species: "donkeykong", skin: "#8a5a2a", hair: "#5d3a1a", primary: "#8a5a2a", secondary: "#e8c898", accent: "#d92b3a", s1: ["ジャイアントパンチ", 250, "battle"], s2: ["バレルスロー", 220, "earth"] });
}
export const WARIO_NAMES = ["ワリオ", "Wario"];
export function warioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "欲張りトレジャーハンター", classId: "hero", elementId: "thunder", subElementId: "earth", hp: 170, atk: 32, spd: 21, form: "humanoid", species: "wario", skin: "#f2c79b", hair: "#2a2018", primary: "#f4c92f", secondary: "#7a3ab0", accent: "#ffffff", s1: ["ワリオダッシュ", 235, "thunder"], s2: ["ガーリックボム", 200, "earth"] });
}
export const KINOPIO_NAMES = ["キノピオ", "Toad"];
export function kinopioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キノコ王国の従者", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 125, atk: 21, spd: 26, form: "humanoid", species: "kinopio", skin: "#ffe8d8", hair: "#ffffff", primary: "#d92b3a", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["キノコダッシュ", 185, "lovely"], s2: ["応援フラッグ", 160, "wind"] });
}
