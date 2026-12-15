// @ts-nocheck
// ジョジョの奇妙な冒険
// カードデータ（作品別ファイル。旧 generate.ts L25841-L26237）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ジョジョの奇妙な冒険 ---------------------------------------------------
// Fixed SP cards (98 here; with the existing 空条承太郎 and
// 花京院典明 the series totals 100) with generated full-card art
// in sprite.tsx FULL_CARD_ART.
export const JONATHAN_NAMES = ["ジョナサン・ジョースター", "ジョナサン", "Jonathan Joestar", "Jonathan"];
export function jonathanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紳士", classId: "hero", elementId: "brave", subElementId: "light", hp: 180, atk: 32, spd: 24, form: "humanoid", species: "jonathan", skin: "#ffe0d0", hair: "#26355e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["波紋疾走", 250, "light"], s2: ["山吹き色の波紋疾走", 270, "light"] });
}
export const SPEEDWAGON_NAMES = ["ロバート・E・O・スピードワゴン", "スピードワゴン", "Speedwagon"];
export function speedwagonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "頼れる男", classId: "hero", elementId: "normal", subElementId: "battle", hp: 165, atk: 26, spd: 24, form: "humanoid", species: "speedwagon", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["帽子ブレード", 230, "battle"], s2: ["漢の援護", 210, "normal"] });
}
export const ZEPPELI_NAMES = ["ウィル・A・ツェペリ", "ツェペリ", "Will Zeppeli", "Zeppeli"];
export function zeppeliCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "波紋の師", classId: "hero", elementId: "light", subElementId: "wind", hp: 170, atk: 29, spd: 27, form: "humanoid", species: "zeppeli", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["波紋カッター", 250, "light"], s2: ["仙道波紋疾走", 260, "light"] });
}
export const DIO1_NAMES = ["ディオ・ブランドー", "ディオ", "Dio Brando"];
export function dio1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪の帝王", classId: "monster", elementId: "dark", subElementId: "horror", hp: 185, atk: 34, spd: 30, form: "humanoid", species: "dio1", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["気化冷凍法", 260, "ice"], s2: ["空裂眼刺驚", 250, "dark"] });
}
export const JOSEPH_NAMES = ["ジョセフ・ジョースター", "ジョセフ", "Joseph Joestar", "Joseph"];
export function josephCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "策士", classId: "hero", elementId: "brave", subElementId: "faker", hp: 175, atk: 31, spd: 33, form: "humanoid", species: "joseph", skin: "#ffe0d0", hair: "#4a2c14", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["波紋疾走", 250, "light"], s2: ["クラッカーヴォレイ", 240, "faker"] });
}
export const CAESAR_NAMES = ["シーザー・A・ツェペリ", "シーザー", "Caesar Zeppeli", "Caesar"];
export function caesarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "波紋戦士", classId: "hero", elementId: "light", subElementId: "wind", hp: 172, atk: 30, spd: 30, form: "humanoid", species: "caesar", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["シャボンランチャー", 250, "light"], s2: ["シャボンカッター", 260, "wind"] });
}
export const LISA_NAMES = ["リサリサ", "Lisa Lisa"];
export function lisaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "波紋の達人", classId: "mage", elementId: "light", subElementId: "battle", hp: 165, atk: 30, spd: 28, form: "humanoid", species: "lisa", skin: "#ffe0d0", hair: "#1a1a22", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["波紋疾走", 260, "light"], s2: ["スカーフ波紋", 250, "light"] });
}
export const STROHEIM_NAMES = ["ルドル・フォン・シュトロハイム", "シュトロハイム", "Stroheim"];
export function stroheimCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ドイツの科学", classId: "hero", elementId: "metal", subElementId: "battle", hp: 178, atk: 30, spd: 26, form: "humanoid", species: "stroheim", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["紫外線照射装置", 260, "light"], s2: ["マシンガン", 250, "metal"] });
}
export const KARS_NAMES = ["カーズ", "Kars"];
export function karsCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "究極生命体", classId: "monster", elementId: "light", subElementId: "dark", hp: 190, atk: 36, spd: 32, form: "humanoid", species: "kars", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["光の流法・輝彩滑刀", 270, "light"], s2: ["究極生命体", 280, "dark"] });
}
export const ESIDISI_NAMES = ["エシディシ", "Esidisi"];
export function esidisiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎の流法", classId: "monster", elementId: "flame", subElementId: "dark", hp: 185, atk: 33, spd: 27, form: "humanoid", species: "esidisi", skin: "#ffe0d0", hair: "#26355e", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["炎の流法・怪焔王", 270, "flame"], s2: ["血管針", 240, "dark"] });
}
export const WAMUU_NAMES = ["ワムウ", "Wamuu"];
export function wamuuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風の流法", classId: "monster", elementId: "wind", subElementId: "battle", hp: 188, atk: 34, spd: 29, form: "humanoid", species: "wamuu", skin: "#ffe0d0", hair: "#e8b48c", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["神砂嵐", 270, "wind"], s2: ["風の流法", 250, "wind"] });
}
export const POLNAREFF_NAMES = ["ジャン・ピエール・ポルナレフ", "ポルナレフ", "Polnareff"];
export function polnareffCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "騎士道", classId: "hero", elementId: "battle", subElementId: "metal", hp: 175, atk: 31, spd: 31, form: "humanoid", species: "polnareff", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["シルバーチャリオッツ", 260, "battle"], s2: ["鎧脱ぎ", 250, "battle"] });
}
export const AVDOL_NAMES = ["モハメド・アヴドゥル", "アヴドゥル", "Avdol"];
export function avdolCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "占い師", classId: "mage", elementId: "flame", subElementId: "faker", hp: 178, atk: 30, spd: 26, form: "humanoid", species: "avdol", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["マジシャンズレッド", 260, "flame"], s2: ["クロスファイアハリケーン", 270, "flame"] });
}
export const IGGY_NAMES = ["イギー", "Iggy"];
export function iggyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "愚者", classId: "monster", elementId: "earth", subElementId: "wind", hp: 120, atk: 24, spd: 32, form: "beast", species: "iggy", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["ザ・フール", 250, "earth"], s2: ["砂のドーム", 230, "earth"] });
}
export const DIO3_NAMES = ["DIO", "ディオ（3部）", "DIO (Part 3)"];
export function dio3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "世界", classId: "monster", elementId: "dark", subElementId: "battle", hp: 190, atk: 37, spd: 34, form: "humanoid", species: "dio3", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["ザ・ワールド", 290, "dark"], s2: ["無駄無駄無駄", 280, "battle"] });
}
export const VANILLA_NAMES = ["ヴァニラ・アイス", "Vanilla Ice"];
export function vanillaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "亜空の瘴気", classId: "monster", elementId: "dark", subElementId: "horror", hp: 180, atk: 33, spd: 31, form: "humanoid", species: "vanilla", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["クリーム", 270, "dark"], s2: ["亜空の瘴気", 260, "horror"] });
}
export const HOLHORSE_NAMES = ["ホル・ホース", "Hol Horse"];
export function holhorseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "皇帝", classId: "hero", elementId: "metal", subElementId: "wind", hp: 175, atk: 29, spd: 30, form: "humanoid", species: "holhorse", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["エンペラー", 250, "metal"], s2: ["軌道変更", 240, "wind"] });
}
export const NDOUL_NAMES = ["ンドゥール", "N'Doul"];
export function ndoulCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水のスタンド", classId: "hero", elementId: "water", subElementId: "dark", hp: 175, atk: 30, spd: 26, form: "humanoid", species: "ndoul", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["ゲブ神", 260, "water"], s2: ["水の暗殺", 250, "water"] });
}
export const MARIAH_NAMES = ["マライア", "Mariah"];
export function mariahCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "磁力の女", classId: "mage", elementId: "metal", subElementId: "thunder", hp: 165, atk: 27, spd: 29, form: "humanoid", species: "mariah", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["バステト女神", 250, "metal"], s2: ["磁力", 240, "thunder"] });
}
export const PETSHOP_NAMES = ["ペット・ショップ", "Pet Shop"];
export function petshopCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪魔の鳥", classId: "monster", elementId: "ice", subElementId: "dark", hp: 130, atk: 28, spd: 36, form: "bird", species: "petshop", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#5a7fd9", secondary: "#ffffff", accent: "#5a7fd9", s1: ["ホルス神", 260, "ice"], s2: ["氷の嘴", 250, "ice"] });
}
export const JOSUKE_NAMES = ["東方仗助", "仗助", "Josuke Higashikata", "Josuke"];
export function josukeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クレイジー・ダイヤモンド", classId: "hero", elementId: "brave", subElementId: "lovely", hp: 175, atk: 32, spd: 30, form: "humanoid", species: "josuke", skin: "#ffe0d0", hair: "#26355e", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["クレイジーダイヤモンド", 270, "battle"], s2: ["直す", 60, "light"] });
}
export const OKUYASU_NAMES = ["虹村億泰", "億泰", "Okuyasu Nijimura", "Okuyasu"];
export function okuyasuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ザ・ハンド", classId: "hero", elementId: "battle", subElementId: "dark", hp: 175, atk: 31, spd: 27, form: "humanoid", species: "okuyasu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["ザ・ハンド", 260, "battle"], s2: ["空間削り", 270, "dark"] });
}
export const KOICHI_NAMES = ["広瀬康一", "康一", "Koichi Hirose", "Koichi"];
export function koichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エコーズ", classId: "hero", elementId: "wind", subElementId: "faker", hp: 150, atk: 25, spd: 27, form: "humanoid", species: "koichi", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["エコーズACT3", 260, "wind"], s2: ["音の重み", 250, "faker"] });
}
export const ROHAN_NAMES = ["岸辺露伴", "露伴", "Rohan Kishibe", "Rohan"];
export function rohanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "漫画家", classId: "hero", elementId: "faker", subElementId: "light", hp: 172, atk: 28, spd: 30, form: "humanoid", species: "rohan", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["ヘブンズ・ドアー", 270, "faker"], s2: ["天国への扉", 250, "faker"] });
}
export const KIRA_NAMES = ["吉良吉影", "吉良", "Yoshikage Kira", "Kira"];
export function kiraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "平穏に暮らしたい男", classId: "monster", elementId: "dark", subElementId: "horror", hp: 175, atk: 33, spd: 29, form: "humanoid", species: "kira", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#b39ddb", secondary: "#ffffff", accent: "#b39ddb", s1: ["キラークイーン", 280, "dark"], s2: ["シアーハートアタック", 270, "flame"] });
}
export const YUKAKO_NAMES = ["山岸由花子", "由花子", "Yukako Yamagishi", "Yukako"];
export function yukakoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "恋する女", classId: "mage", elementId: "horror", subElementId: "dark", hp: 165, atk: 28, spd: 27, form: "humanoid", species: "yukako", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ラブ・デラックス", 260, "horror"], s2: ["髪の束縛", 250, "dark"] });
}
export const SHIGECHI_NAMES = ["矢安宮重清", "重ちー", "Shigechi"];
export function shigechiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハーヴェスト", classId: "hero", elementId: "metal", subElementId: "normal", hp: 150, atk: 24, spd: 24, form: "humanoid", species: "shigechi", skin: "#ffe0d0", hair: "#1a1a22", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["ハーヴェスト", 240, "metal"], s2: ["収穫", 220, "normal"] });
}
export const AYA_NAMES = ["辻彩", "彩", "Aya Tsuji", "Aya"];
export function ayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シンデレラ", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 165, atk: 26, spd: 26, form: "humanoid", species: "aya", skin: "#ffe0d0", hair: "#c03a2a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["シンデレラ", 250, "lovely"], s2: ["顔の交換", 240, "faker"] });
}
export const MIKITAKA_NAMES = ["支倉未起隆", "未起隆", "Mikitaka Hazekura", "Mikitaka"];
export function mikitakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙人？", classId: "hero", elementId: "faker", subElementId: "metal", hp: 170, atk: 27, spd: 29, form: "humanoid", species: "mikitaka", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["アース・ウインド・アンド・ファイヤー", 250, "faker"], s2: ["変身", 240, "faker"] });
}
export const ANGELO_NAMES = ["片桐安十郎", "アンジェロ岩"];
export function angeloCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アクア・ネックレス", classId: "monster", elementId: "water", subElementId: "horror", hp: 175, atk: 30, spd: 25, form: "humanoid", species: "angelojojo", skin: "#ffe0d0", hair: "#2a2018", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["アクア・ネックレス", 260, "water"], s2: ["水の潜伏", 250, "water"] });
}
export const KEICHO_NAMES = ["虹村形兆", "形兆", "Keicho Nijimura", "Keicho"];
export function keichoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バッド・カンパニー", classId: "hero", elementId: "metal", subElementId: "battle", hp: 175, atk: 30, spd: 27, form: "humanoid", species: "keicho", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["バッド・カンパニー", 260, "metal"], s2: ["軍隊行進", 250, "battle"] });
}
export const TAMAMI_NAMES = ["小林玉美", "玉美", "Tamami Kobayashi", "Tamami"];
export function tamamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ザ・ロック", classId: "hero", elementId: "faker", subElementId: "dark", hp: 160, atk: 24, spd: 26, form: "humanoid", species: "tamami", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ザ・ロック", 250, "faker"], s2: ["心の錠", 240, "dark"] });
}
export const TONIO_NAMES = ["トニオ・トラサルディー", "トニオ", "Tonio Trussardi", "Tonio"];
export function tonioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "料理人", classId: "hero", elementId: "lovely", subElementId: "light", hp: 178, atk: 26, spd: 25, form: "humanoid", species: "tonio", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["パール・ジャム", 240, "lovely"], s2: ["癒しの料理", 60, "light"] });
}
export const HAZAMADA_NAMES = ["間田敏和", "間田", "Toshikazu Hazamada", "Hazamada"];
export function hazamadaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サーフィス", classId: "hero", elementId: "faker", subElementId: "dark", hp: 160, atk: 25, spd: 27, form: "humanoid", species: "hazamada", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["サーフィス", 250, "faker"], s2: ["木偶の操り", 240, "dark"] });
}
export const AKIRA_NAMES = ["音石明", "明", "Akira Otoishi", "Akira"];
export function akiraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レッド・ホット・チリ・ペッパー", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 172, atk: 29, spd: 30, form: "humanoid", species: "akira", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["レッド・ホット・チリ・ペッパー", 270, "thunder"], s2: ["電撃ギター", 250, "thunder"] });
}
export const GIORNO_NAMES = ["ジョルノ・ジョバァーナ", "ジョルノ", "Giorno Giovanna", "Giorno"];
export function giornoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黄金の精神", classId: "hero", elementId: "brave", subElementId: "light", hp: 175, atk: 32, spd: 31, form: "humanoid", species: "giorno", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ゴールド・エクスペリエンス", 270, "light"], s2: ["無駄無駄ラッシュ", 260, "battle"] });
}
export const BUCCIARATI_NAMES = ["ブローノ・ブチャラティ", "ブチャラティ", "Bucciarati"];
export function bucciaratiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スティッキィ・フィンガーズ", classId: "hero", elementId: "battle", subElementId: "faker", hp: 178, atk: 31, spd: 30, form: "humanoid", species: "bucciarati", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["スティッキィ・フィンガーズ", 270, "battle"], s2: ["アリーヴェデルチ", 260, "battle"] });
}
export const ABBACCHIO_NAMES = ["レオーネ・アバッキオ", "アバッキオ", "Abbacchio"];
export function abbacchioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ムーディー・ブルース", classId: "hero", elementId: "faker", subElementId: "wind", hp: 180, atk: 30, spd: 27, form: "humanoid", species: "abbacchio", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["ムーディー・ブルース", 250, "faker"], s2: ["再生", 240, "faker"] });
}
export const MISTA_NAMES = ["グイード・ミスタ", "ミスタ", "Mista"];
export function mistaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セックス・ピストルズ", classId: "hero", elementId: "metal", subElementId: "battle", hp: 178, atk: 30, spd: 29, form: "humanoid", species: "mista", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["セックス・ピストルズ", 260, "metal"], s2: ["弾丸操作", 250, "metal"] });
}
export const NARANCIA_NAMES = ["ナランチャ・ギルガ", "ナランチャ", "Narancia"];
export function naranciaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エアロスミス", classId: "hero", elementId: "flame", subElementId: "wind", hp: 168, atk: 28, spd: 32, form: "humanoid", species: "narancia", skin: "#ffe0d0", hair: "#1a1a22", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["エアロスミス", 260, "flame"], s2: ["ボラーレ・ヴィーア", 250, "wind"] });
}
export const FUGO_NAMES = ["パンナコッタ・フーゴ", "フーゴ", "Fugo"];
export function fugoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パープル・ヘイズ", classId: "hero", elementId: "dark", subElementId: "horror", hp: 172, atk: 29, spd: 28, form: "humanoid", species: "fugo", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["パープル・ヘイズ", 270, "dark"], s2: ["ウイルスカプセル", 260, "horror"] });
}
export const TRISH_NAMES = ["トリッシュ・ウナ", "トリッシュ", "Trish Una", "Trish"];
export function trishCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スパイス・ガール", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 165, atk: 28, spd: 29, form: "humanoid", species: "trish", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["スパイス・ガール", 260, "battle"], s2: ["柔らかくする", 240, "lovely"] });
}
export const DIAVOLO_NAMES = ["ディアボロ", "Diavolo"];
export function diavoloCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キング・クリムゾン", classId: "monster", elementId: "dark", subElementId: "faker", hp: 185, atk: 35, spd: 33, form: "humanoid", species: "diavolo", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["キング・クリムゾン", 290, "dark"], s2: ["エピタフ", 270, "faker"] });
}
export const DOPPIO_NAMES = ["ヴィネガー・ドッピオ", "ドッピオ", "Doppio"];
export function doppioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "もう一人のボス", classId: "hero", elementId: "faker", subElementId: "dark", hp: 172, atk: 28, spd: 30, form: "humanoid", species: "doppio", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["エピタフ", 250, "faker"], s2: ["電話", 230, "faker"] });
}
export const POLPO_NAMES = ["ポルポ", "Polpo"];
export function polpoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブラック・サバス", classId: "monster", elementId: "dark", subElementId: "horror", hp: 200, atk: 30, spd: 18, form: "humanoid", species: "polpo", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ブラック・サバス", 260, "dark"], s2: ["影の矢", 250, "dark"] });
}
export const PROSCIUTTO_NAMES = ["プロシュート", "Prosciutto"];
export function prosciuttoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "グレイトフル・デッド", classId: "monster", elementId: "horror", subElementId: "dark", hp: 178, atk: 30, spd: 27, form: "humanoid", species: "prosciutto", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["グレイトフル・デッド", 270, "horror"], s2: ["老化の霧", 260, "horror"] });
}
export const RISOTTO_NAMES = ["リゾット・ネエロ", "リゾット", "Risotto Nero", "Risotto"];
export function risottoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "メタリカ", classId: "monster", elementId: "metal", subElementId: "dark", hp: 185, atk: 33, spd: 30, form: "humanoid", species: "risotto", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["メタリカ", 280, "metal"], s2: ["鉄分操作", 260, "metal"] });
}
export const CIOCCOLATA_NAMES = ["チョコラータ", "Cioccolata"];
export function cioccolataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "グリーン・ディ", classId: "monster", elementId: "horror", subElementId: "dark", hp: 178, atk: 31, spd: 28, form: "humanoid", species: "cioccolata", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["グリーン・ディ", 270, "horror"], s2: ["カビの繁殖", 260, "horror"] });
}
export const JOLYNE_NAMES = ["空条徐倫", "徐倫", "Jolyne Cujoh", "Jolyne"];
export function jolyneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ストーン・フリー", classId: "hero", elementId: "brave", subElementId: "battle", hp: 172, atk: 31, spd: 31, form: "humanoid", species: "jolyne", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ストーン・フリー", 270, "battle"], s2: ["糸の結界", 250, "battle"] });
}
export const ERMES_NAMES = ["エルメェス・コステロ", "エルメェス", "Ermes Costello", "Ermes"];
export function ermesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キッス", classId: "hero", elementId: "battle", subElementId: "faker", hp: 175, atk: 30, spd: 29, form: "humanoid", species: "ermes", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["キッス", 260, "battle"], s2: ["シール複製", 250, "faker"] });
}
export const FF_NAMES = ["フー・ファイターズ", "F・F", "Foo Fighters"];
export function ffCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "プランクトン", classId: "monster", elementId: "water", subElementId: "battle", hp: 165, atk: 28, spd: 30, form: "humanoid", species: "ff", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["フー・ファイターズ", 260, "water"], s2: ["水の銃", 250, "water"] });
}
export const ANASUI_NAMES = ["ナルシソ・アナスイ", "アナスイ", "Anasui"];
export function anasuiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ダイバー・ダウン", classId: "hero", elementId: "battle", subElementId: "dark", hp: 178, atk: 31, spd: 30, form: "humanoid", species: "anasui", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["ダイバー・ダウン", 270, "battle"], s2: ["潜り込み", 250, "dark"] });
}
export const WEATHER_NAMES = ["ウェザー・リポート", "ウェザー", "Weather Report"];
export function weatherCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ウェザー・リポート", classId: "hero", elementId: "wind", subElementId: "water", hp: 180, atk: 32, spd: 29, form: "humanoid", species: "weather", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["ウェザー・リポート", 280, "wind"], s2: ["ヘビー・ウェザー", 270, "faker"] });
}
export const PUCCI_NAMES = ["エンリコ・プッチ", "プッチ", "Pucci"];
export function pucciCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ホワイトスネイク", classId: "monster", elementId: "dark", subElementId: "faker", hp: 178, atk: 33, spd: 30, form: "humanoid", species: "pucci", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ホワイトスネイク", 280, "dark"], s2: ["メイド・イン・ヘブン", 290, "faker"] });
}
export const EMPORIO_NAMES = ["エンポリオ・アルニーニョ", "エンポリオ", "Emporio"];
export function emporioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バーニング・ダウン・ザ・ハウス", classId: "hero", elementId: "normal", subElementId: "faker", hp: 145, atk: 22, spd: 28, form: "humanoid", species: "emporio", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["ゴーストルーム", 240, "normal"], s2: ["仲間への連絡", 220, "faker"] });
}
export const JOHNNY_NAMES = ["ジョニィ・ジョースター", "ジョニィ", "Johnny Joestar", "Johnny"];
export function johnnyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "タスク", classId: "hero", elementId: "battle", subElementId: "faker", hp: 170, atk: 29, spd: 30, form: "humanoid", species: "johnny", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["タスクACT4", 290, "battle"], s2: ["爪弾", 260, "battle"] });
}
export const GYRO_NAMES = ["ジャイロ・ツェペリ", "ジャイロ", "Gyro Zeppeli", "Gyro"];
export function gyroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉄球", classId: "hero", elementId: "metal", subElementId: "light", hp: 182, atk: 32, spd: 31, form: "humanoid", species: "gyro", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["鉄球", 270, "metal"], s2: ["黄金回転", 280, "light"] });
}
export const VALENTINE_NAMES = ["ファニー・ヴァレンタイン", "ヴァレンタイン", "Funny Valentine", "Valentine"];
export function valentineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "D4C", classId: "monster", elementId: "dark", subElementId: "faker", hp: 180, atk: 34, spd: 30, form: "humanoid", species: "valentine", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["D4C", 290, "dark"], s2: ["平行世界", 270, "faker"] });
}
export const DIEGO_NAMES = ["ディエゴ・ブランドー", "ディエゴ", "Diego Brando", "Diego"];
export function diegoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スケアリー・モンスターズ", classId: "monster", elementId: "dark", subElementId: "battle", hp: 175, atk: 32, spd: 32, form: "humanoid", species: "diego", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["スケアリー・モンスターズ", 270, "dark"], s2: ["恐竜化", 260, "battle"] });
}
export const HOTPANTS_NAMES = ["ホット・パンツ", "Hot Pants"];
export function hotpantsCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クリーム・スターター", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 172, atk: 29, spd: 30, form: "humanoid", species: "hotpants", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["クリーム・スターター", 260, "battle"], s2: ["肉のスプレー", 250, "lovely"] });
}
export const WEKAPIPO_NAMES = ["ウェカピポ", "Wekapipo"];
export function wekapipoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レッキング・ボール", classId: "hero", elementId: "metal", subElementId: "battle", hp: 178, atk: 30, spd: 28, form: "humanoid", species: "wekapipo", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["レッキング・ボール", 260, "metal"], s2: ["衛星球", 250, "metal"] });
}
export const JOSUKE8_NAMES = ["東方定助", "定助", "Josuke (Part 8)", "Gappy"];
export function josuke8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ソフト＆ウェット", classId: "hero", elementId: "brave", subElementId: "water", hp: 175, atk: 31, spd: 30, form: "humanoid", species: "josuke8", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["ソフト＆ウェット", 270, "water"], s2: ["シャボン玉", 260, "water"] });
}
export const YASUHO_NAMES = ["広瀬康穂", "康穂", "Yasuho Hirose", "Yasuho"];
export function yasuhoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ペイズリー・パーク", classId: "hero", elementId: "faker", subElementId: "wind", hp: 165, atk: 27, spd: 29, form: "humanoid", species: "yasuho", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ペイズリー・パーク", 250, "faker"], s2: ["道案内", 240, "faker"] });
}
export const JOBIN_NAMES = ["東方常敏", "常敏", "Jobin Higashikata", "Jobin"];
export function jobinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スピード・キング", classId: "monster", elementId: "flame", subElementId: "dark", hp: 178, atk: 31, spd: 28, form: "humanoid", species: "jobin", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["スピード・キング", 270, "flame"], s2: ["熱の蓄積", 260, "flame"] });
}
export const TOORU_NAMES = ["透龍", "トオル", "Tooru"];
export function tooruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ワンダー・オブ・U", classId: "monster", elementId: "dark", subElementId: "faker", hp: 175, atk: 33, spd: 29, form: "humanoid", species: "tooru", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ワンダー・オブ・U", 290, "dark"], s2: ["厄災", 280, "horror"] });
}
export const MAMEZUKU_NAMES = ["豆銑礼", "Mamezuku"];
export function mamezukuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ドッグ・スタイル", classId: "hero", elementId: "battle", subElementId: "faker", hp: 172, atk: 28, spd: 31, form: "humanoid", species: "mamezuku", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["ドッグ・スタイル", 260, "battle"], s2: ["機械化", 250, "faker"] });
}
export const JODIO_NAMES = ["ジョディオ・ジョースター", "ジョディオ", "Jodio Joestar", "Jodio"];
export function jodioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ノーヴェンバー・レイン", classId: "hero", elementId: "water", subElementId: "battle", hp: 172, atk: 30, spd: 31, form: "humanoid", species: "jodio", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["ノーヴェンバー・レイン", 270, "water"], s2: ["重い雨", 260, "water"] });
}
export const DRAGONA_NAMES = ["ドラゴナ・ジョースター", "ドラゴナ", "Dragona Joestar", "Dragona"];
export function dragonaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スムース・オペレイターズ", classId: "hero", elementId: "faker", subElementId: "battle", hp: 175, atk: 29, spd: 30, form: "humanoid", species: "dragona", skin: "#ffe0d0", hair: "#1a1a22", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["スムース・オペレイターズ", 260, "faker"], s2: ["表面操作", 250, "faker"] });
}
export const PACO_NAMES = ["パコ・ラブランテス", "パコ", "Paco Laburantes", "Paco"];
export function pacoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ザ・ハッスル", classId: "hero", elementId: "battle", subElementId: "normal", hp: 178, atk: 31, spd: 29, form: "humanoid", species: "paco", skin: "#ffe0d0", hair: "#1a1a22", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["ザ・ハッスル", 260, "battle"], s2: ["筋肉操作", 250, "battle"] });
}
export const USAGI_JOJO_NAMES = ["ウサギ・アロハオエ", "ウサギ", "Usagi Alohaoe"];
export function usagiJojoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ザ・マッテクダサイ", classId: "hero", elementId: "faker", subElementId: "metal", hp: 170, atk: 27, spd: 30, form: "humanoid", species: "usagijojo", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["ザ・マッテクダサイ", 250, "faker"], s2: ["変形カメラ", 240, "metal"] });
}
export const CHARMINGMAN_NAMES = ["チャーミング・マン", "Charming Man"];
export function charmingmanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ビッグマウス・ストライクス・アゲイン", classId: "hero", elementId: "battle", subElementId: "faker", hp: 178, atk: 30, spd: 29, form: "humanoid", species: "charmingman", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["皮膚迷彩", 260, "faker"], s2: ["奇襲", 250, "battle"] });
}
export const TARKUS_NAMES = ["タルカス", "Tarkas"];
export function tarkusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "77人の騎士", classId: "monster", elementId: "battle", subElementId: "earth", hp: 185, atk: 33, spd: 24, form: "humanoid", species: "tarkus", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["大剣", 270, "battle"], s2: ["騎士の執念", 250, "dark"] });
}
export const BRUFORD_NAMES = ["ブラフォード", "Bruford"];
export function brufordCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "77人の騎士", classId: "monster", elementId: "battle", subElementId: "dark", hp: 175, atk: 30, spd: 30, form: "humanoid", species: "bruford", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["髪の剣", 260, "battle"], s2: ["ラックとプラック", 250, "battle"] });
}
export const DIRE_NAMES = ["ダイアー", "Dire"];
export function direCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "波紋戦士", classId: "hero", elementId: "light", subElementId: "battle", hp: 178, atk: 29, spd: 28, form: "humanoid", species: "dire", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["稲妻十字空烈刃", 260, "light"], s2: ["波紋疾走", 250, "light"] });
}
export const STRAIZO_NAMES = ["ストレイツォ", "Straizo"];
export function straizoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "波紋法師", classId: "monster", elementId: "light", subElementId: "dark", hp: 178, atk: 30, spd: 29, form: "humanoid", species: "straizo", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["波紋疾走", 260, "light"], s2: ["空裂眼刺驚", 250, "dark"] });
}
export const SANTANA_NAMES = ["サンタナ", "Santana"];
export function santanaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "柱の男の末端", classId: "monster", elementId: "battle", subElementId: "earth", hp: 180, atk: 32, spd: 26, form: "humanoid", species: "santana", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["肉の侵食", 260, "battle"], s2: ["柱の肉体", 250, "earth"] });
}
export const DARBY_NAMES = ["ダニエル・J・ダービー", "ダービー兄", "Daniel D'Arby"];
export function darbyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ギャンブラー", classId: "monster", elementId: "faker", subElementId: "dark", hp: 178, atk: 30, spd: 28, form: "humanoid", species: "darby", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["オシリス神", 270, "faker"], s2: ["魂のコイン", 250, "faker"] });
}
export const TDARBY_NAMES = ["テレンス・T・ダービー", "ダービー弟", "Terence D'Arby"];
export function tdarbyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゲーマー", classId: "monster", elementId: "faker", subElementId: "dark", hp: 175, atk: 29, spd: 29, form: "humanoid", species: "tdarby", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["アトゥム神", 270, "faker"], s2: ["人形コレクション", 250, "faker"] });
}
export const ALESSI_NAMES = ["アレッシー", "Alessi"];
export function alessiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セト神", classId: "monster", elementId: "dark", subElementId: "faker", hp: 175, atk: 28, spd: 28, form: "humanoid", species: "alessi", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["セト神", 260, "dark"], s2: ["若返り", 250, "faker"] });
}
export const OINGO_NAMES = ["オインゴ", "Oingo"];
export function oingoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クヌム神", classId: "hero", elementId: "faker", subElementId: "normal", hp: 180, atk: 27, spd: 27, form: "humanoid", species: "oingo", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["クヌム神", 250, "faker"], s2: ["変装", 240, "faker"] });
}
export const BOINGO_NAMES = ["ボインゴ", "Boingo"];
export function boingoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トト神", classId: "hero", elementId: "faker", subElementId: "light", hp: 140, atk: 20, spd: 26, form: "humanoid", species: "boingo", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["トト神", 250, "faker"], s2: ["予言漫画", 240, "faker"] });
}
export const MIDLER_NAMES = ["ミドラー", "Midler"];
export function midlerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハイプリエステス", classId: "mage", elementId: "metal", subElementId: "dark", hp: 168, atk: 27, spd: 29, form: "humanoid", species: "midler", skin: "#ffe0d0", hair: "#c03a2a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ハイプリエステス", 260, "metal"], s2: ["金属操作", 250, "metal"] });
}
export const ENYA_NAMES = ["エンヤ婆", "Enya"];
export function enyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジャスティス", classId: "monster", elementId: "horror", subElementId: "dark", hp: 150, atk: 26, spd: 25, form: "humanoid", species: "enya", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ジャスティス", 260, "horror"], s2: ["霧の操り人形", 250, "horror"] });
}
export const JGEIL_NAMES = ["J・ガイル", "J. Geil"];
export function jgeilCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハングドマン", classId: "monster", elementId: "dark", subElementId: "metal", hp: 170, atk: 29, spd: 28, form: "humanoid", species: "jgeil", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ハングドマン", 260, "dark"], s2: ["鏡の世界", 250, "metal"] });
}
export const RUBBER_NAMES = ["ラバーソウル", "Rubber Soul"];
export function rubberCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イエローテンパランス", classId: "hero", elementId: "faker", subElementId: "flame", hp: 175, atk: 27, spd: 27, form: "humanoid", species: "rubber", skin: "#ffe0d0", hair: "#1a1a22", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["イエローテンパランス", 260, "faker"], s2: ["消化液", 250, "flame"] });
}
export const KENZO_NAMES = ["ケンゾー", "Kenzo"];
export function kenzoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ドラゴンズ・ドリーム", classId: "hero", elementId: "faker", subElementId: "wind", hp: 165, atk: 28, spd: 30, form: "humanoid", species: "kenzo", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["ドラゴンズ・ドリーム", 270, "faker"], s2: ["風水暗殺拳", 260, "battle"] });
}
export const GUCCIO_NAMES = ["グッチョ", "Guccio"];
export function guccioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サバイバー", classId: "monster", elementId: "horror", subElementId: "dark", hp: 170, atk: 27, spd: 28, form: "humanoid", species: "guccio", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["サバイバー", 260, "horror"], s2: ["争いの種", 250, "dark"] });
}
export const RIKIEL_NAMES = ["リキエル", "Rikiel"];
export function rikielCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スカイ・ハイ", classId: "hero", elementId: "wind", subElementId: "faker", hp: 178, atk: 29, spd: 31, form: "humanoid", species: "rikiel", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["スカイ・ハイ", 270, "wind"], s2: ["ロッズ", 260, "faker"] });
}
export const VERSUS_NAMES = ["ドナテロ・ヴェルサス", "ヴェルサス", "Donatello Versus"];
export function versusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アンダー・ワールド", classId: "monster", elementId: "earth", subElementId: "dark", hp: 178, atk: 30, spd: 29, form: "humanoid", species: "versus", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["アンダー・ワールド", 270, "earth"], s2: ["記憶の掘削", 260, "dark"] });
}
export const GHIACCIO_NAMES = ["ギアッチョ", "Ghiaccio"];
export function ghiaccioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ホワイト・アルバム", classId: "monster", elementId: "ice", subElementId: "battle", hp: 172, atk: 30, spd: 29, form: "humanoid", species: "ghiaccio", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["ホワイト・アルバム", 270, "ice"], s2: ["ジェントリー・ウィープス", 260, "ice"] });
}
export const MELONE_NAMES = ["メローネ", "Melone"];
export function meloneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベイビィ・フェイス", classId: "monster", elementId: "faker", subElementId: "dark", hp: 178, atk: 28, spd: 29, form: "humanoid", species: "melone", skin: "#ffe0d0", hair: "#b39ddb", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ベイビィ・フェイス", 260, "faker"], s2: ["ホムンクルス", 250, "dark"] });
}
export const PESCI_NAMES = ["ペッシ", "Pesci"];
export function pesciCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ビーチ・ボーイ", classId: "hero", elementId: "faker", subElementId: "water", hp: 170, atk: 26, spd: 28, form: "humanoid", species: "pesci", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["ビーチ・ボーイ", 260, "faker"], s2: ["心臓釣り", 250, "dark"] });
}
export const SECCO_NAMES = ["セッコ", "Secco"];
export function seccoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オアシス", classId: "monster", elementId: "earth", subElementId: "dark", hp: 175, atk: 30, spd: 32, form: "humanoid", species: "secco", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["オアシス", 270, "earth"], s2: ["泥の潜行", 260, "earth"] });
}
export const LUCY_NAMES = ["ルーシー・スティール", "Lucy Steel"];
export function lucyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大統領夫人", classId: "hero", elementId: "faker", subElementId: "light", hp: 160, atk: 24, spd: 29, form: "humanoid", species: "lucy", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["チケット・トゥ・ライド", 260, "faker"], s2: ["涙の刃", 250, "faker"] });
}
export const RINGO_NAMES = ["リンゴ・ロードアゲイン", "Ringo Roadagain"];
export function ringoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マンドム", classId: "hero", elementId: "metal", subElementId: "faker", hp: 178, atk: 31, spd: 30, form: "humanoid", species: "ringo", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["マンドム", 270, "faker"], s2: ["早撃ち", 260, "metal"] });
}
export const SANDMAN_NAMES = ["サンドマン", "Sandman"];
export function sandmanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イン・ア・サイレント・ウェイ", classId: "hero", elementId: "earth", subElementId: "wind", hp: 175, atk: 29, spd: 32, form: "humanoid", species: "sandman", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["イン・ア・サイレント・ウェイ", 260, "earth"], s2: ["砂の疾走", 250, "wind"] });
}
export const JOSHU_NAMES = ["東方常秀", "常秀", "Joshu Higashikata"];
export function joshuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナット・キング・コール", classId: "hero", elementId: "metal", subElementId: "faker", hp: 178, atk: 28, spd: 28, form: "humanoid", species: "joshu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["ナット・キング・コール", 260, "metal"], s2: ["ネジ外し", 250, "faker"] });
}
export const KAATO_NAMES = ["東方カアト", "カアト", "Kaato Higashikata"];
export function kaatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スペース・トラッキング", classId: "hero", elementId: "faker", subElementId: "dark", hp: 168, atk: 29, spd: 28, form: "humanoid", species: "kaato", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["スペース・トラッキング", 260, "faker"], s2: ["カード収納", 250, "faker"] });
}
