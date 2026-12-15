// @ts-nocheck
// ブラッククローバー
// カードデータ（作品別ファイル。旧 generate.ts L9044-L9105）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ブラッククローバー -------------------------------------------------
// Fixed SP cards with generated full-card art in sprite.tsx FULL_CARD_ART.
export const ASTA_NAMES = ["アスタ", "Asta"];
export function astaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法帝を目指す少年", classId: "hero", elementId: "battle", subElementId: "dark", hp: 170, atk: 34, spd: 30, form: "humanoid", species: "asta", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["断魔の剣", 260, "dark"], s2: ["宿魔の剣", 230, "dark"] });
}
export const YUNO_NAMES = ["ユノ", "Yuno"];
export function yunoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四つ葉の魔導書の持ち主", classId: "mage", elementId: "wind", subElementId: "light", hp: 165, atk: 32, spd: 29, form: "humanoid", species: "yuno", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["風精霊の加護", 250, "wind"], s2: ["天穿つ風槍", 230, "wind"] });
}
export const NOELLE_NAMES = ["ノエル・シルヴァ", "ノエル", "Noelle Silva", "Noelle"];
export function noelleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王族の水魔導士", classId: "mage", elementId: "water", subElementId: "ice", hp: 155, atk: 30, spd: 26, form: "humanoid", species: "noelle", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["海竜の咆哮", 250, "water"], s2: ["ヴァルキリードレス", 230, "water"] });
}
export const YAMI_NAMES = ["ヤミ・スケヒロ", "ヤミ", "Yami Sukehiro", "Yami"];
export function yamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒の暴牛団長", classId: "swordsman", elementId: "dark", subElementId: "battle", hp: 185, atk: 36, spd: 27, form: "humanoid", species: "yami", skin: "#ffe0d0", hair: "#2a2018", primary: "#1a1a22", secondary: "#ffffff", accent: "#1a1a22", s1: ["闇魔法・次元斬り", 270, "dark"], s2: ["暗纏・居合斬り", 240, "dark"] });
}
export const VANGEANCE_NAMES = ["ウィリアム・ヴァンジャンス", "ヴァンジャンス", "William Vangeance", "Vangeance"];
export function vangeanceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "金色の夜明け団長", classId: "mage", elementId: "light", subElementId: "wind", hp: 170, atk: 31, spd: 25, form: "humanoid", species: "vangeance", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["世界樹魔法", 250, "light"], s2: ["大樹の根", 210, "wind"] });
}
export const JULIUS_NAMES = ["ユリウス・ノヴァクロノ", "ユリウス", "Julius Novachrono", "Julius"];
export function juliusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法帝", classId: "mage", elementId: "light", subElementId: "faker", hp: 175, atk: 35, spd: 30, form: "humanoid", species: "julius", skin: "#ffe0d0", hair: "#2a2018", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["時間拘束魔法", 270, "light"], s2: ["クロノスタシス", 240, "faker"] });
}
export const MAGNA_NAMES = ["マグナ・スウィング", "マグナ", "Magna Swing", "Magna"];
export function magnaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎の不良魔導士", classId: "mage", elementId: "flame", subElementId: "battle", hp: 160, atk: 28, spd: 24, form: "humanoid", species: "magna", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["炎魔法・獄殺烈火球", 230, "flame"], s2: ["全力投球", 200, "battle"] });
}
export const LUCKBC_NAMES = ["ラック・ボルティア", "ラック", "Luck Voltia", "Luck"];
export function luckbcCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雷の狂戦士", classId: "mage", elementId: "thunder", subElementId: "battle", hp: 150, atk: 29, spd: 36, form: "humanoid", species: "luckbc", skin: "#ffe0d0", hair: "#2a2018", primary: "#f6cf2e", secondary: "#ffffff", accent: "#f6cf2e", s1: ["雷魔法・迅雷の戦靴", 240, "thunder"], s2: ["雷神の戦斧", 220, "thunder"] });
}
export const FINRAL_NAMES = ["フィンラル・ルーラケイス", "フィンラル", "Finral Roulacase", "Finral"];
export function finralCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空間魔法の使い手", classId: "mage", elementId: "faker", subElementId: "wind", hp: 155, atk: 25, spd: 27, form: "humanoid", species: "finral", skin: "#ffe0d0", hair: "#2a2018", primary: "#b39ddb", secondary: "#ffffff", accent: "#b39ddb", s1: ["空間魔法・堕天使の羽撃", 210, "faker"], s2: ["転移ゲート", 190, "wind"] });
}
export const VANESSA_NAMES = ["バネッサ・エノテーカ", "バネッサ", "Vanessa Enoteca", "Vanessa"];
export function vanessaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "運命の糸の魔女", classId: "mage", elementId: "faker", subElementId: "lovely", hp: 150, atk: 27, spd: 23, form: "humanoid", species: "vanessa", skin: "#ffe0d0", hair: "#2a2018", primary: "#f06292", secondary: "#ffffff", accent: "#f06292", s1: ["糸魔法・運命の赤い糸", 240, "faker"], s2: ["縫い針連撃", 190, "lovely"] });
}
export const CHARMY_NAMES = ["チャーミー・パピットソン", "チャーミー", "Charmy Pappitson", "Charmy"];
export function charmyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "綿魔法の大食漢", classId: "mage", elementId: "lovely", subElementId: "normal", hp: 140, atk: 26, spd: 20, form: "humanoid", species: "charmy", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["綿魔法・羊の番頭", 220, "lovely"], s2: ["大食いパワー", 200, "normal"] });
}
export const GAUCHE_NAMES = ["ゴーシュ・アドレイ", "ゴーシュ", "Gauche Adlai", "Gauche"];
export function gaucheCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鏡魔法の妹想い", classId: "mage", elementId: "metal", subElementId: "light", hp: 165, atk: 29, spd: 25, form: "humanoid", species: "gauche", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["鏡魔法・反射光線", 210, "metal"], d1: "鏡魔法の光線で敵1体を遠距離から打つ。30%の確率で相手を幻状態にする。幻状態の相手への威力が1.5倍になる。", s2: ["リフレク", 0, "metal"], d2: "このターン自分を攻撃した相手へ、受けたダメージの1.5倍を反射する。使用後は2ターン休む。", ab: ["鏡魔法の加護", "攻撃を回避されると、こうげきが3段階上がる。"] });
}
export const GORDON_NAMES = ["ゴードン・アグリッパ", "ゴードン", "Gordon Agrippa", "Gordon"];
export function gordonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "毒魔法の心優しき青年", classId: "mage", elementId: "dark", subElementId: "horror", hp: 160, atk: 27, spd: 21, form: "humanoid", species: "gordon", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["毒魔法・呪いの歌", 230, "dark"], s2: ["友達パワー", 190, "horror"] });
}
export const ZORA_NAMES = ["ゾラ・イデアーレ", "ゾラ", "Zora Ideale", "Zora"];
export function zoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "罠魔法の下民", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 168, atk: 30, spd: 28, form: "humanoid", species: "zora", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["灰魔法・罠魔法陣", 250, "dark"], s2: ["反撃の罠", 220, "faker"] });
}
export const MIMOSA_NAMES = ["ミモザ・ヴァーミリオン", "ミモザ", "Mimosa Vermilion", "Mimosa"];
export function mimosaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "植物魔法の令嬢", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 148, atk: 26, spd: 22, form: "humanoid", species: "mimosa", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["植物魔法・魔花の導き", 220, "wind"], s2: ["回復の花園", 200, "lovely"] });
}
