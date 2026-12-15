// @ts-nocheck
// キングダムハーツ
// カードデータ（作品別ファイル。旧 generate.ts L27182-L27629）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- キングダムハーツ -----------------------------------------------------------
// Fixed SP cards (100) with generated full-card art in FULL_CARD_ART.
export const SORA_NAMES = ["ソラ", "Sora"];
export function soraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キーブレードの勇者", classId: "hero", elementId: "brave", subElementId: "light", hp: 145, atk: 31, spd: 32, form: "humanoid", species: "sora", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["キーブレード", 260, "battle"], s2: ["ファイガ", 250, "flame"] });
}
export const RIKU_NAMES = ["リク", "Riku"];
export function rikuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇と光の狭間", classId: "hero", elementId: "dark", subElementId: "light", hp: 172, atk: 32, spd: 30, form: "humanoid", species: "riku", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["夜明けへの道", 270, "dark"], s2: ["ダークブレイカー", 260, "dark"] });
}
export const KAIRI_NAMES = ["カイリ", "Kairi"];
export function kairiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セブンプリンセス", classId: "hero", elementId: "light", subElementId: "lovely", hp: 158, atk: 26, spd: 29, form: "humanoid", species: "kairi", skin: "#ffe0d0", hair: "#c03a2a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["デスティニーズエンブレイス", 250, "light"], s2: ["回復の加護", 190, "light"], d2: "光の加護で味方1人のHPを回復する" });
}
export const ROXAS_NAMES = ["ロクサス", "Roxas"];
export function roxasCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黄昏の少年", classId: "hero", elementId: "light", subElementId: "dark", hp: 165, atk: 30, spd: 31, form: "humanoid", species: "roxas", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["約束の鍵と過ぎ去りし思い出", 270, "light"], s2: ["二刀流", 260, "battle"] });
}
export const NAMINE_NAMES = ["ナミネ", "Namine"];
export function namineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "記憶の魔女", classId: "mage", elementId: "faker", subElementId: "light", hp: 155, atk: 22, spd: 26, form: "humanoid", species: "namine", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["記憶の鎖", 250, "faker"], s2: ["絵の力", 240, "faker"] });
}
export const XION_NAMES = ["シオン（キングダムハーツ）", "シオンKH", "Xion"];
export function xionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "14番目", classId: "hero", elementId: "light", subElementId: "dark", hp: 158, atk: 27, spd: 29, form: "humanoid", species: "xion", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["キーブレード", 260, "light"], s2: ["光の模倣", 250, "faker"] });
}
export const AXEL_NAMES = ["アクセル", "Axel"];
export function axelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎の暗殺者", classId: "hero", elementId: "flame", subElementId: "battle", hp: 185, atk: 31, spd: 30, form: "humanoid", species: "axel", skin: "#ffe0d0", hair: "#c03a2a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["チャクラム", 270, "flame"], s2: ["バーニング", 260, "flame"] });
}
export const TERRA_NAMES = ["テラ", "Terra"];
export function terraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大地の戦士", classId: "hero", elementId: "earth", subElementId: "battle", hp: 185, atk: 34, spd: 27, form: "humanoid", species: "terra", skin: "#ffe0d0", hair: "#4a2c14", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["アースシェイカー", 270, "earth"], s2: ["ダークインパルス", 260, "dark"] });
}
export const AQUA_KH_NAMES = ["アクア（キングダムハーツ）", "アクアKH"];
export function aquaKhCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水のマスター", classId: "mage", elementId: "water", subElementId: "light", hp: 168, atk: 30, spd: 30, form: "humanoid", species: "aquakh", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["ブライトクレスト", 270, "water"], s2: ["バブルブラスター", 250, "water"], d2: "水の泡を放ち続ける遠距離攻撃" });
}
export const VENTUS_NAMES = ["ヴェントゥス", "ヴェン", "Ventus", "Ven"];
export function ventusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風の少年", classId: "hero", elementId: "wind", subElementId: "light", hp: 162, atk: 29, spd: 34, form: "humanoid", species: "ventus", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["ウェイウォードウィンド", 270, "wind"], s2: ["フェイス", 250, "wind"] });
}
export const VANITAS_NAMES = ["ヴァニタス", "Vanitas"];
export function vanitasCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の分身", classId: "monster", elementId: "dark", subElementId: "horror", hp: 168, atk: 32, spd: 32, form: "humanoid", species: "vanitas", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ヴォイドギア", 270, "dark"], s2: ["アンヴァース", 260, "dark"] });
}
export const XEANORT_NAMES = ["マスター・ゼアノート", "ゼアノート", "Master Xehanort", "Xehanort"];
export function xeanortCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇を求める者", classId: "monster", elementId: "dark", subElementId: "faker", hp: 175, atk: 35, spd: 28, form: "humanoid", species: "xehanort", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ノーネーム", 280, "dark"], s2: ["闇の探求", 270, "dark"] });
}
export const ANSEM_NAMES = ["アンセム", "Ansem"];
export function ansemCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の探求者", classId: "monster", elementId: "dark", subElementId: "horror", hp: 185, atk: 34, spd: 28, form: "humanoid", species: "ansem", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["闇の守護者", 280, "dark"], s2: ["闇への誘い", 270, "dark"] });
}
export const XEMNAS_NAMES = ["ゼムナス", "Xemnas"];
export function xemnasCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "存在しない者の長", classId: "monster", elementId: "dark", subElementId: "faker", hp: 185, atk: 35, spd: 29, form: "humanoid", species: "xemnas", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["エアリアルブレード", 280, "dark"], s2: ["無の力", 270, "dark"] });
}
export const SAIX_NAMES = ["サイクス", "Saix"];
export function saixCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月の側近", classId: "monster", elementId: "dark", subElementId: "battle", hp: 182, atk: 33, spd: 29, form: "humanoid", species: "saix", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ルナティック", 270, "battle"], s2: ["バーサク", 280, "battle"] });
}
export const XIGBAR_NAMES = ["シグバール", "Xigbar"];
export function xigbarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔眼の射手", classId: "hero", elementId: "dark", subElementId: "metal", hp: 178, atk: 31, spd: 30, form: "humanoid", species: "xigbar", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["シャープシューター", 270, "metal"], s2: ["空間射撃", 260, "dark"] });
}
export const XALDIN_NAMES = ["ザルディン", "Xaldin"];
export function xaldinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旋風の槍", classId: "hero", elementId: "wind", subElementId: "battle", hp: 185, atk: 32, spd: 29, form: "humanoid", species: "xaldin", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["リンドブルム", 270, "wind"], s2: ["槍の旋風", 260, "wind"] });
}
export const VEXEN_NAMES = ["ヴィクセン", "Vexen"];
export function vexenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "凍てつく学者", classId: "mage", elementId: "ice", subElementId: "faker", hp: 182, atk: 28, spd: 27, form: "humanoid", species: "vexen", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["フローズンプライド", 260, "ice"], s2: ["レプリカ実験", 250, "faker"] });
}
export const LEXAEUS_NAMES = ["レクセウス", "Lexaeus"];
export function lexaeusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "静かなる巨人", classId: "hero", elementId: "earth", subElementId: "battle", hp: 195, atk: 35, spd: 24, form: "humanoid", species: "lexaeus", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["スカイスプリッター", 280, "earth"], s2: ["大地の力", 270, "earth"] });
}
export const ZEXION_NAMES = ["ゼクシオン", "Zexion"];
export function zexionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の策謀家", classId: "mage", elementId: "faker", subElementId: "dark", hp: 168, atk: 27, spd: 29, form: "humanoid", species: "zexion", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["恐怖の書", 270, "faker"], s2: ["幻影", 260, "faker"] });
}
export const DEMYX_NAMES = ["デミックス", "Demyx"];
export function demyxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水の奏者", classId: "hero", elementId: "water", subElementId: "lovely", hp: 178, atk: 27, spd: 29, form: "humanoid", species: "demyx", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["アリオン", 260, "water"], s2: ["ウォーターダンス", 250, "water"] });
}
export const LUXORD_NAMES = ["ルクソード", "Luxord"];
export function luxordCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "時の賭博師", classId: "hero", elementId: "faker", subElementId: "metal", hp: 182, atk: 29, spd: 29, form: "humanoid", species: "luxord", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["フェアゲーム", 270, "faker"], s2: ["カード勝負", 260, "faker"] });
}
export const MARLUXIA_NAMES = ["マールーシャ", "Marluxia"];
export function marluxiaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優雅なる凶手", classId: "monster", elementId: "lovely", subElementId: "dark", hp: 182, atk: 31, spd: 30, form: "humanoid", species: "marluxia", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["グレイスフルダリア", 270, "lovely"], s2: ["死の宣告", 280, "dark"] });
}
export const LARXENE_NAMES = ["ラクシーヌ", "Larxene"];
export function larxeneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "残忍なる雷", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 165, atk: 29, spd: 33, form: "humanoid", species: "larxene", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["フードル", 270, "thunder"], s2: ["雷の爪", 260, "thunder"] });
}
export const DONALD_NAMES = ["ドナルドダック", "ドナルド", "Donald"];
export function donaldCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王宮魔術師", classId: "mage", elementId: "thunder", subElementId: "flame", hp: 130, atk: 27, spd: 28, form: "humanoid", species: "donald", skin: "#ffe0d0", hair: "#ffffff", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["サンダガ", 260, "thunder"], s2: ["ファイガ", 250, "flame"] });
}
export const GOOFY_NAMES = ["グーフィー", "Goofy"];
export function goofyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王宮騎士団長", classId: "hero", elementId: "battle", subElementId: "earth", hp: 180, atk: 28, spd: 24, form: "humanoid", species: "goofy", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["シールドタックル", 250, "battle"], s2: ["トルネド", 240, "wind"] });
}
export const MICKEY_NAMES = ["ミッキーマウス", "ミッキー", "Mickey"];
export function mickeyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王様", classId: "hero", elementId: "light", subElementId: "battle", hp: 120, atk: 30, spd: 34, form: "humanoid", species: "mickey", skin: "#ffe0d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["キングダムチェーン", 270, "light"], s2: ["パール", 260, "light"] });
}
export const MINNIE_NAMES = ["ミニーマウス", "ミニー", "Minnie"];
export function minnieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王妃", classId: "mage", elementId: "light", subElementId: "lovely", hp: 118, atk: 24, spd: 28, form: "humanoid", species: "minnie", skin: "#ffe0d0", hair: "#1a1a22", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["光の祈り", 250, "light"], s2: ["回復の祈り", 160, "light"], d2: "祈りの光で味方全員のHPを回復する" });
}
export const DAISY_NAMES = ["デイジーダック", "デイジー", "Daisy"];
export function daisyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王宮の貴婦人", classId: "mage", elementId: "lovely", subElementId: "light", hp: 125, atk: 23, spd: 27, form: "humanoid", species: "daisy", skin: "#ffe0d0", hair: "#ffffff", primary: "#b39ddb", secondary: "#ffffff", accent: "#b39ddb", s1: ["貴婦人の魔法", 240, "lovely"], s2: ["ヒール", 150, "light"], d2: "味方1人のHPを回復する" });
}
export const PLUTO_NAMES = ["プルート", "Pluto"];
export function plutoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王室の愛犬", classId: "monster", elementId: "normal", subElementId: "lovely", hp: 120, atk: 20, spd: 30, form: "beast", species: "pluto", skin: "#ffe0d0", hair: "#f4c92f", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["突進", 230, "battle"], s2: ["掘り出し物", 220, "normal"] });
}
export const PETE_NAMES = ["ピート", "Pete"];
export function peteCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪党", classId: "monster", elementId: "battle", subElementId: "dark", hp: 190, atk: 30, spd: 20, form: "humanoid", species: "pete", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["怪力", 260, "battle"], s2: ["悪だくみ", 240, "dark"] });
}
export const CHIP_NAMES = ["チップ", "Chip"];
export function chipCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レスキュー隊", classId: "hero", elementId: "normal", subElementId: "wind", hp: 90, atk: 18, spd: 34, form: "beast", species: "chip", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["どんぐり", 180, "normal"], s2: ["素早い動き", 230, "wind"] });
}
export const DALE_NAMES = ["デール", "Dale"];
export function daleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レスキュー隊", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 90, atk: 18, spd: 33, form: "beast", species: "dale", skin: "#ffe0d0", hair: "#c8a878", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["どんぐり", 180, "normal"], s2: ["おっちょこちょい", 220, "lovely"] });
}
export const SCROOGE_NAMES = ["スクルージ・マクダック", "スクルージ", "Scrooge"];
export function scroogeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大富豪", classId: "hero", elementId: "metal", subElementId: "normal", hp: 130, atk: 22, spd: 22, form: "humanoid", species: "scrooge", skin: "#ffe0d0", hair: "#ffffff", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["金の力", 250, "metal"], s2: ["アイス商売", 230, "normal"] });
}
export const HUEY_NAMES = ["ヒューイ", "Huey"];
export function hueyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三つ子の長男", classId: "hero", elementId: "normal", subElementId: "flame", hp: 100, atk: 18, spd: 30, form: "humanoid", species: "huey", skin: "#ffe0d0", hair: "#ffffff", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["冒険", 230, "normal"], s2: ["元気いっぱい", 220, "flame"] });
}
export const DEWEY_NAMES = ["デューイ", "Dewey"];
export function deweyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三つ子の次男", classId: "hero", elementId: "normal", subElementId: "water", hp: 100, atk: 18, spd: 30, form: "humanoid", species: "dewey", skin: "#ffe0d0", hair: "#ffffff", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["冒険", 230, "normal"], s2: ["ショータイム", 220, "water"] });
}
export const LOUIE_NAMES = ["ルーイ", "Louie"];
export function louieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三つ子の三男", classId: "hero", elementId: "normal", subElementId: "wind", hp: 100, atk: 18, spd: 30, form: "humanoid", species: "louie", skin: "#ffe0d0", hair: "#ffffff", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["冒険", 230, "normal"], s2: ["のんびり", 220, "wind"] });
}
export const MALEFICENT_NAMES = ["マレフィセント", "Maleficent"];
export function maleficentCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔女", classId: "monster", elementId: "dark", subElementId: "flame", hp: 178, atk: 33, spd: 27, form: "humanoid", species: "maleficent", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["茨の呪い", 270, "dark"], s2: ["ドラゴンの炎", 280, "flame"] });
}
export const HADES_NAMES = ["ハデス", "Hades"];
export function hadesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死者の国の王", classId: "monster", elementId: "flame", subElementId: "dark", hp: 185, atk: 32, spd: 29, form: "humanoid", species: "hades", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["冥界の炎", 270, "flame"], s2: ["契約", 260, "dark"] });
}
export const JAFAR_NAMES = ["ジャファー", "Jafar"];
export function jafarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宮廷魔術師", classId: "monster", elementId: "dark", subElementId: "faker", hp: 185, atk: 31, spd: 28, form: "humanoid", species: "jafar", skin: "#ffe0d0", hair: "#e8b48c", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["蛇の杖", 260, "dark"], s2: ["魔人の願い", 280, "faker"] });
}
export const URSULA_NAMES = ["アースラ", "Ursula"];
export function ursulaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海の魔女", classId: "monster", elementId: "water", subElementId: "dark", hp: 180, atk: 30, spd: 24, form: "beast", species: "ursula", skin: "#ffe0d0", hair: "#b39ddb", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["触手", 260, "water"], s2: ["契約の歌声", 270, "dark"] });
}
export const OOGIE_NAMES = ["ウーギー・ブーギー", "Oogie Boogie"];
export function oogieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バグマン", classId: "monster", elementId: "horror", subElementId: "dark", hp: 185, atk: 29, spd: 24, form: "humanoid", species: "oogie", skin: "#ffe0d0", hair: "#7a8a4a", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["サイコロ勝負", 260, "faker"], s2: ["虫の群れ", 110, "horror"] });
}
export const HOOK_NAMES = ["フック船長", "Captain Hook"];
export function hookCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海賊船長", classId: "hero", elementId: "battle", subElementId: "metal", hp: 180, atk: 29, spd: 28, form: "humanoid", species: "hook", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["フックの剣", 260, "battle"], s2: ["大砲", 250, "metal"] });
}
export const FROLLO_NAMES = ["クロード・フロロー", "Frollo"];
export function frolloCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "判事", classId: "monster", elementId: "dark", subElementId: "flame", hp: 182, atk: 29, spd: 26, form: "humanoid", species: "frollo", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["地獄の炎", 270, "flame"], s2: ["断罪", 260, "dark"] });
}
export const SCAR_NAMES = ["スカー", "Scar"];
export function scarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ライオンの弟王", classId: "monster", elementId: "dark", subElementId: "battle", hp: 175, atk: 31, spd: 30, form: "beast", species: "scar", skin: "#ffe0d0", hair: "#c8a878", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["爪", 260, "battle"], s2: ["ハイエナの群れ", 110, "dark"], d2: "ハイエナの群れをけしかける全体攻撃" });
}
// クラウド (fixed SP, player spec 2026-12-10 —
// supersedes the older 元ソルジャー def): epithet
// 元ソルジャー・クラス1st, バトル/ウィンド, HP 340,
// こうげき 37, すばやさ 30. Ability リミットブレイク:
// every hit he takes charges his limit gauge by one
// (max 3, battle.tsx's applyGenericOnHit); at gauge 3
// his skill 1 破晄撃 becomes 超究武神覇斬 (バトル,
// melee, single, 100 x3) and firing it empties the
// gauge (the swap lives in applyAttackMe /
// applyAttackFoe; the dot gauge renders under his HP
// bar in HpBar). 凶斬り (バトル, melee, single,
// 70 x3) paralyzes at 10% (STATUS_ON_HIT).
export const CLOUD_NAMES = ["クラウド・ストライフ", "クラウド", "くらうど", "Cloud"];
export function cloudCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元ソルジャー・クラス1st", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 340, atk: 37, spd: 30, form: "humanoid", species: "cloud", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#3a4a6e", accent: "#7cc7ff", s1: ["破晄撃", 200, "wind"], d1: "光の斬撃を敵1体に遠距離から放つ。", s2: ["凶斬り", 70, "battle"], d2: "敵1体を近距離で3回斬る。10%の確率で相手を麻痺状態にする。", ab: ["リミットブレイク", "自分がダメージを受けるたびに、リミットゲージが1たまる（最大3）。ゲージが3のとき、わざ1が超究武神覇斬に変わり、使うとゲージは0に戻る。"] });
}
export const LEONKH_NAMES = ["レオン（キングダムハーツ）", "レオン", "スコール", "Leon"];
export function leonkhCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シーファーのリーダー", classId: "swordsman", elementId: "battle", subElementId: "flame", hp: 178, atk: 32, spd: 29, form: "humanoid", species: "leonkh", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ガンブレード", 270, "battle"], s2: ["ラフディバイド", 260, "battle"] });
}
// ユフィ・キサラギ (fixed SP, player spec
// 2026-12-10, superseding the older 忍者 spec):
// ウータイのシノビ, バトル/ウィンド, HP320. Her
// ability 忍術変化 lets her 忍術 take one of
// ファイア・アイス・エレキ・ウィンド each time it
// is used (rolled per use in battle.tsx, announced
// in the log). 忍術 is 遠・全体 only for her — the
// name is shared with ハンゾー's close single-target
// 忍術, so range/scope key on species in game.ts
// (skillRangeMarkFor / skillScopeMarkFor) and in the
// battle dispatcher's species-keyed blast routing.
// Its 30% すばやさ-drop rides yuffieOnHit.
export const YUFFIE_NAMES = ["ユフィ・キサラギ", "ユフィ", "ゆふぃ・きさらぎ", "Yuffie"];
export function yuffieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ウータイのシノビ", classId: "hero", elementId: "battle", subElementId: "wind", hp: 320, atk: 35, spd: 45, form: "humanoid", species: "yuffie", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["手裏剣", 150, "battle"], d1: "巨大手裏剣で敵1体を斬りつける。", s2: ["忍術", 110, "wind"], d2: "敵全体を襲う忍術。忍術変化でファイア・アイス・エレキ・ウィンドのどれかのタイプになる。30%の確率で相手のすばやさが1段階下がる。", ab: ["忍術変化", "自分の忍術は、ファイア・アイス・エレキ・ウィンドのどれかのタイプで使える（毎回選択）。"] });
}
// エアリス・ゲインズブール (fixed SP, player spec
// 2026-12-10 — supersedes the older 花売り def):
// epithet 古代種の生き残り, ホーリー/ウィンド, HP 320,
// こうげき 25, すばやさ 35. Ability リミットブレイク:
// her limit gauge charges on damage taken like
// Cloud's (max 3); at gauge 3 her skill 2
// はんいかケアルガ (ウィンド, all-ally heal, power
// 140) becomes 癒しの風 (ホーリー, all-ally heal,
// power 200) and firing it empties the gauge (the
// swap routes in the battle dispatcher and lands in
// useBehoma). 魔法攻撃 (ホーリー, ranged, single,
// 170) has no rider.
export const AERITH_NAMES = ["エアリス・ゲインズブール", "エアリス", "えありす・げいんずぶーる", "えありす", "Aerith"];
export function aerithCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "古代種の生き残り", classId: "mage", elementId: "light", subElementId: "wind", hp: 320, atk: 25, spd: 35, form: "humanoid", species: "aerith", skin: "#ffe0d0", hair: "#8a6844", primary: "#c23a4a", secondary: "#f6d7e0", accent: "#f2a0b5", s1: ["魔法攻撃", 170, "light"], d1: "聖なる魔法で敵1体を遠距離から攻撃する。", s2: ["はんいかケアルガ", 140, "wind"], d2: "癒しの魔法で味方全体のHPを140回復する。", ab: ["リミットブレイク", "自分がダメージを受けるたびに、リミットゲージが1たまる（最大3）。ゲージが3のとき、わざ2が癒しの風に変わり、使うとゲージは0に戻る。"] });
}
// ティファ・ロックハート (fixed SP, player spec
// 2026-12-10, superseding the older 格闘家 spec):
// ザンガン流の格闘家, バトル only, HP320. Her ability
// 秘技解放 raises her 秘技 stage by 1 whenever she
// uses a skill (max 3, tracked as tifaStage in
// battle.tsx); her 強打 becomes 爆裂拳 (50×4) at
// stage 1 and 掌打ラッシュ (60×4) at stage 3, and
// firing skill 1 spends one stage. サマーソルト
// flinches （すくみ) at 30% (tifaOnHit in battle.tsx).
export const TIFA_NAMES = ["ティファ・ロックハート", "ティファ", "てぃふぁ・ろっくはーと", "Tifa"];
export function tifaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ザンガン流の格闘家", classId: "hero", elementId: "battle", subElementId: null, hp: 320, atk: 37, spd: 40, form: "humanoid", species: "tifa", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["強打", 150, "battle"], d1: "ザンガン流の強烈な一打。秘技の段階1で爆裂拳（50×4）、段階3で掌打ラッシュ（60×4）に変わり、使うと段階が1下がる。", s2: ["サマーソルト", 180, "battle"], d2: "宙返りからの蹴り上げ。30%の確率で相手をすくみ状態にする。", ab: ["秘技解放", "自分がわざを使うたびに、秘技の段階が1上がる（最大3）。わざ1の強打は段階で変化し、使うと段階が1下がる。"] });
}
export const SEPHIROTH_NAMES = ["セフィロス", "Sephiroth"];
export function sephirothCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "片翼の天使", classId: "monster", elementId: "dark", subElementId: "battle", hp: 188, atk: 37, spd: 32, form: "humanoid", species: "sephiroth", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["居合", 290, "battle"], s2: ["スーパーノヴァ", 110, "dark"], d2: "惑星をも砕く全体攻撃" });
}
export const ZACK_NAMES = ["ザックス・フェア", "ザックス", "Zack"];
export function zackCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ソルジャー1st", classId: "swordsman", elementId: "brave", subElementId: "battle", hp: 182, atk: 32, spd: 30, form: "humanoid", species: "zack", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["バスターソード", 270, "battle"], s2: ["英雄の夢", 260, "brave"] });
}
export const AURON_NAMES = ["アーロン（キングダムハーツ）", "アーロンKH", "Auron"];
export function auronCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説のガード", classId: "swordsman", elementId: "battle", subElementId: "dark", hp: 182, atk: 33, spd: 26, form: "humanoid", species: "auron", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["牙", 270, "battle"], s2: ["征伐", 280, "battle"] });
}
export const SELPHIE_NAMES = ["セルフィ・ティルミット", "セルフィ", "Selphie"];
export function selphieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "見習いシーファー", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 158, atk: 25, spd: 31, form: "humanoid", species: "selphie", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["ヌンチャク", 250, "battle"], s2: ["スロット", 260, "faker"] });
}
export const TIDUS_NAMES = ["ティーダ", "Tidus"];
export function tidusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブリッツのエース", classId: "hero", elementId: "water", subElementId: "battle", hp: 175, atk: 30, spd: 32, form: "humanoid", species: "tidus", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["エース・オブ・ブリッツ", 270, "water"], s2: ["スパイラルカット", 260, "battle"] });
}
export const WAKKA_NAMES = ["ワッカ", "Wakka"];
export function wakkaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブリッツの主将", classId: "hero", elementId: "water", subElementId: "battle", hp: 182, atk: 29, spd: 27, form: "humanoid", species: "wakka", skin: "#ffe0d0", hair: "#e8862a", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["ブリッツボール", 260, "water"], s2: ["アタックリール", 270, "battle"] });
}
export const CID_NAMES = ["シド・ハイウィンド", "シド", "Cid"];
export function cidCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "技師", classId: "hero", elementId: "metal", subElementId: "wind", hp: 175, atk: 27, spd: 28, form: "humanoid", species: "cidkh", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["槍", 250, "battle"], s2: ["修理", 240, "metal"] });
}
export const MOOGLE_NAMES = ["モーグリ", "Moogle"];
export function moogleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "合成屋", classId: "monster", elementId: "lovely", subElementId: "faker", hp: 110, atk: 20, spd: 28, form: "beast", species: "moogle", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["合成", 240, "faker"], s2: ["ポンポン", 220, "lovely"] });
}
export const HERCULES_NAMES = ["ヘラクレス", "Hercules"];
export function herculesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "英雄", classId: "hero", elementId: "battle", subElementId: "light", hp: 185, atk: 34, spd: 28, form: "humanoid", species: "hercules", skin: "#ffe0d0", hair: "#e8862a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["英雄の怪力", 280, "battle"], s2: ["オリンポス投げ", 260, "battle"] });
}
export const PHIL_NAMES = ["フィル", "Phil"];
export function philCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "英雄のトレーナー", classId: "hero", elementId: "battle", subElementId: "normal", hp: 140, atk: 24, spd: 26, form: "beast", species: "phil", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["特訓", 240, "battle"], s2: ["小言", 230, "normal"] });
}
export const MEGARA_NAMES = ["メガラ", "メグ", "Megara"];
export function megaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヒロイン", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 168, atk: 24, spd: 27, form: "humanoid", species: "megara", skin: "#ffe0d0", hair: "#c03a2a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["皮肉", 240, "faker"], s2: ["英雄への想い", 230, "lovely"] });
}
export const ALADDIN_NAMES = ["アラジン", "Aladdin"];
export function aladdinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ダイヤの原石", classId: "hero", elementId: "battle", subElementId: "wind", hp: 172, atk: 28, spd: 31, form: "humanoid", species: "aladdin", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["シミター", 260, "battle"], s2: ["魔法の絨毯", 250, "wind"] });
}
export const JASMINE_NAMES = ["ジャスミン", "Jasmine"];
export function jasmineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王女", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 165, atk: 24, spd: 28, form: "humanoid", species: "jasmine", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a7f8a", secondary: "#ffffff", accent: "#2a7f8a", s1: ["王女の威厳", 240, "lovely"], s2: ["虎のラジャー", 250, "battle"] });
}
export const GENIE_NAMES = ["ジーニー", "Genie"];
export function genieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ランプの魔人", classId: "monster", elementId: "faker", subElementId: "light", hp: 185, atk: 30, spd: 30, form: "humanoid", species: "genie", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#5a7fd9", secondary: "#ffffff", accent: "#5a7fd9", s1: ["願いの力", 280, "faker"], s2: ["コメディ変化", 260, "faker"] });
}
export const SIMBA_NAMES = ["シンバ", "Simba"];
export function simbaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ライオンの王", classId: "hero", elementId: "brave", subElementId: "battle", hp: 170, atk: 30, spd: 31, form: "beast", species: "simba", skin: "#ffe0d0", hair: "#e8c85a", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["王の咆哮", 110, "brave"], s2: ["爪", 250, "battle"] });
}
export const JACKSK_NAMES = ["ジャック・スケリントン", "Jack Skellington"];
export function jackskCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パンプキンキング", classId: "monster", elementId: "horror", subElementId: "faker", hp: 190, atk: 28, spd: 29, form: "humanoid", species: "jacksk", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ソウルロバー", 260, "horror"], s2: ["ハロウィンの恐怖", 110, "horror"] });
}
export const SALLY_NAMES = ["サリー", "Sally"];
export function sallyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人形", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 165, atk: 24, spd: 27, form: "humanoid", species: "sally", skin: "#ffe0d0", hair: "#bcd2e8", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["毒草", 250, "dark"], s2: ["縫い目", 230, "lovely"] });
}
export const JACKSPARROW_NAMES = ["ジャック・スパロウ", "Jack Sparrow"];
export function jacksparrowCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海賊船長", classId: "hero", elementId: "faker", subElementId: "battle", hp: 178, atk: 29, spd: 30, form: "humanoid", species: "jacksparrow", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["海賊の剣", 260, "battle"], s2: ["奇策", 250, "faker"] });
}
export const WILL_NAMES = ["ウィル・ターナー", "Will Turner"];
export function willCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鍛冶屋の剣士", classId: "swordsman", elementId: "battle", subElementId: "brave", hp: 178, atk: 30, spd: 29, form: "humanoid", species: "will", skin: "#ffe0d0", hair: "#4a2c14", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["鍛冶の剣", 260, "battle"], s2: ["決闘", 250, "battle"] });
}
export const ELIZABETH_NAMES = ["エリザベス・スワン", "エリザベス", "Elizabeth"];
export function elizabethCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海賊王", classId: "hero", elementId: "battle", subElementId: "brave", hp: 168, atk: 27, spd: 29, form: "humanoid", species: "elizabeth", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["海賊王の剣", 260, "battle"], s2: ["演説", 240, "brave"] });
}
export const BARBOSSA_NAMES = ["ヘクター・バルボッサ", "バルボッサ", "Barbossa"];
export function barbossaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "呪われた船長", classId: "monster", elementId: "dark", subElementId: "battle", hp: 180, atk: 30, spd: 27, form: "humanoid", species: "barbossa", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["呪いの剣", 260, "dark"], s2: ["大砲斉射", 110, "metal"], d2: "大砲を一斉に撃ち込む全体攻撃" });
}
export const TARZAN_NAMES = ["ターザン", "Tarzan"];
export function tarzanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジャングルの王", classId: "hero", elementId: "battle", subElementId: "wind", hp: 180, atk: 32, spd: 33, form: "humanoid", species: "tarzan", skin: "#ffe0d0", hair: "#4a2c14", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["槍", 260, "battle"], s2: ["獣の咆哮", 250, "battle"] });
}
export const JANE_NAMES = ["ジェーン・ポーター", "ジェーン", "Jane"];
export function janeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "画家", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 165, atk: 23, spd: 27, form: "humanoid", species: "jane", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["スケッチ", 240, "lovely"], s2: ["日傘", 230, "normal"] });
}
export const MULAN_NAMES = ["ムーラン", "Mulan"];
export function mulanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "女戦士", classId: "hero", elementId: "battle", subElementId: "brave", hp: 165, atk: 29, spd: 31, form: "humanoid", species: "mulan", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["剣術", 260, "battle"], s2: ["雪崩の策", 110, "earth"] });
}
export const MUSHU_NAMES = ["ムーシュー", "Mushu"];
export function mushuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "守護竜", classId: "monster", elementId: "flame", subElementId: "lovely", hp: 110, atk: 22, spd: 32, form: "dragon", species: "mushu", skin: "#ffe0d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["炎", 240, "flame"], s2: ["お守り", 230, "lovely"] });
}
export const BELLE_NAMES = ["ベル", "Belle"];
export function belleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "読書家の美女", classId: "hero", elementId: "lovely", subElementId: "light", hp: 165, atk: 24, spd: 27, form: "humanoid", species: "belle", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["本の知識", 250, "light"], s2: ["心の美しさ", 240, "lovely"] });
}
export const BEAST_NAMES = ["野獣", "ビースト", "Beast"];
export function beastCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "呪われた王子", classId: "monster", elementId: "battle", subElementId: "lovely", hp: 195, atk: 33, spd: 26, form: "beast", species: "beast", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["野獣の咆哮", 110, "battle"], s2: ["爪", 260, "battle"] });
}
export const ALICE_NAMES = ["アリス", "Alice"];
export function aliceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不思議の国の少女", classId: "hero", elementId: "faker", subElementId: "lovely", hp: 150, atk: 22, spd: 29, form: "humanoid", species: "alice", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["好奇心", 250, "faker"], s2: ["お茶会", 240, "lovely"] });
}
export const CHESHIRE_NAMES = ["チェシャ猫", "Cheshire Cat"];
export function cheshireCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不思議な猫", classId: "monster", elementId: "faker", subElementId: "dark", hp: 130, atk: 24, spd: 34, form: "beast", species: "cheshire", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#b39ddb", secondary: "#ffffff", accent: "#b39ddb", s1: ["神出鬼没", 260, "faker"], s2: ["笑い", 240, "faker"] });
}
export const PETERPAN_NAMES = ["ピーター・パン", "Peter Pan"];
export function peterpanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "永遠の少年", classId: "hero", elementId: "wind", subElementId: "battle", hp: 155, atk: 27, spd: 34, form: "humanoid", species: "peterpan", skin: "#ffe0d0", hair: "#e8862a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["短剣", 250, "battle"], s2: ["飛行", 260, "wind"] });
}
export const TINKERBELL_NAMES = ["ティンカー・ベル", "Tinker Bell"];
export function tinkerbellCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖精", classId: "monster", elementId: "light", subElementId: "wind", hp: 90, atk: 20, spd: 36, form: "humanoid", species: "tinkerbell", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["妖精の粉", 250, "light"], s2: ["鈴の音", 230, "light"] });
}
export const CINDERELLA_NAMES = ["シンデレラ", "Cinderella"];
export function cinderellaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガラスの靴の姫", classId: "hero", elementId: "light", subElementId: "lovely", hp: 165, atk: 23, spd: 27, form: "humanoid", species: "cinderella", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["夢への願い", 250, "light"], s2: ["ガラスの靴", 240, "light"] });
}
export const SNOWWHITE_NAMES = ["白雪姫", "Snow White"];
export function snowwhiteCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "姫", classId: "hero", elementId: "lovely", subElementId: "light", hp: 160, atk: 22, spd: 27, form: "humanoid", species: "snowwhite", skin: "#ffe0d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["動物たち", 240, "lovely"], s2: ["歌声", 230, "light"] });
}
export const AURORA_NAMES = ["オーロラ姫", "オーロラ", "Aurora"];
export function auroraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眠れる姫", classId: "mage", elementId: "light", subElementId: "lovely", hp: 165, atk: 23, spd: 26, form: "humanoid", species: "aurora", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["祝福", 250, "light"], s2: ["眠りの歌", 240, "faker"] });
}
export const RAPUNZEL_NAMES = ["ラプンツェル", "Rapunzel"];
export function rapunzelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "塔の姫", classId: "hero", elementId: "light", subElementId: "battle", hp: 165, atk: 26, spd: 29, form: "humanoid", species: "rapunzel", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#b39ddb", secondary: "#ffffff", accent: "#b39ddb", s1: ["フライパン", 260, "battle"], s2: ["癒しの髪", 170, "light"], d2: "魔法の髪の力で味方1人のHPを回復する" });
}
export const FLYNN_NAMES = ["フリン・ライダー", "Flynn Rider"];
export function flynnCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大泥棒", classId: "hero", elementId: "battle", subElementId: "faker", hp: 178, atk: 28, spd: 30, form: "humanoid", species: "flynn", skin: "#ffe0d0", hair: "#4a2c14", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["泥棒の剣", 250, "battle"], s2: ["スマルダー", 240, "faker"] });
}
export const ANNA_NAMES = ["アナ", "Anna"];
export function annaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アレンデール王女", classId: "hero", elementId: "brave", subElementId: "lovely", hp: 165, atk: 26, spd: 29, form: "humanoid", species: "anna", skin: "#ffe0d0", hair: "#c03a2a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["勇気の一撃", 250, "battle"], s2: ["姉妹の絆", 240, "lovely"] });
}
export const ELSA_NAMES = ["エルサ", "Elsa"];
export function elsaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雪の女王", classId: "mage", elementId: "ice", subElementId: "light", hp: 168, atk: 30, spd: 28, form: "humanoid", species: "elsa", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["氷の魔法", 270, "ice"], s2: ["レット・イット・ゴー", 260, "ice"] });
}
export const OLAF_NAMES = ["オラフ", "Olaf"];
export function olafCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雪だるま", classId: "monster", elementId: "lovely", subElementId: "ice", hp: 120, atk: 20, spd: 28, form: "humanoid", species: "olaf", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["温かい抱擁", 230, "lovely"], s2: ["雪玉", 220, "ice"] });
}
export const KRISTOFF_NAMES = ["クリストフ", "Kristoff"];
export function kristoffCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷職人", classId: "hero", elementId: "ice", subElementId: "battle", hp: 180, atk: 29, spd: 26, form: "humanoid", species: "kristoff", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["氷の斧", 250, "ice"], s2: ["トナカイのスヴェン", 240, "battle"] });
}
export const HIRO_KH_NAMES = ["ヒロ・ハマダ", "Hiro Hamada", "Hiro"];
export function hiroKhCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才少年", classId: "hero", elementId: "metal", subElementId: "faker", hp: 150, atk: 24, spd: 30, form: "humanoid", species: "hirokh", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["マイクロボット", 270, "metal"], s2: ["発明", 250, "faker"] });
}
export const BAYMAX_NAMES = ["ベイマックス", "Baymax"];
export function baymaxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ケアロボット", classId: "monster", elementId: "metal", subElementId: "lovely", hp: 190, atk: 28, spd: 20, form: "humanoid", species: "baymax", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["ロケットパンチ", 260, "battle"], s2: ["ケア", 200, "light"], d2: "ケアロボットの治療で味方1人のHPを回復する" });
}
export const WOODY_NAMES = ["ウッディ", "Woody"];
export function woodyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カウボーイ保安官", classId: "hero", elementId: "battle", subElementId: "normal", hp: 170, atk: 26, spd: 29, form: "humanoid", species: "woody", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["保安官の投げ縄", 250, "battle"], s2: ["相棒への忠誠", 240, "brave"] });
}
export const BUZZ_NAMES = ["バズ・ライトイヤー", "バズ", "Buzz"];
export function buzzCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スペースレンジャー", classId: "hero", elementId: "metal", subElementId: "light", hp: 165, atk: 28, spd: 30, form: "humanoid", species: "buzz", skin: "#ffe0d0", hair: "#ffffff", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["レーザー", 260, "metal"], s2: ["無限の彼方へ", 270, "light"] });
}
export const SULLY_NAMES = ["サリー（モンスターズ・インク）", "Sulley"];
export function sullyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怖がらせ屋", classId: "monster", elementId: "battle", subElementId: "lovely", hp: 200, atk: 33, spd: 24, form: "beast", species: "sulley", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#5a7fd9", secondary: "#ffffff", accent: "#5a7fd9", s1: ["咆哮", 110, "battle"], s2: ["優しい怪力", 260, "battle"] });
}
export const MIKE_NAMES = ["マイク・ワゾウスキ", "マイク", "Mike"];
export function mikeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怖がらせ屋助手", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 130, atk: 22, spd: 30, form: "beast", species: "mike", skin: "#ffe0d0", hair: "#7ed07e", primary: "#7ed07e", secondary: "#ffffff", accent: "#7ed07e", s1: ["笑い", 250, "lovely"], s2: ["一ツ目の観察", 230, "normal"] });
}
export const RALPH_NAMES = ["ラルフ", "Ralph"];
export function ralphCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪役", classId: "monster", elementId: "battle", subElementId: "earth", hp: 195, atk: 34, spd: 22, form: "humanoid", species: "ralph", skin: "#ffe0d0", hair: "#c03a2a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["破壊パンチ", 280, "battle"], s2: ["メダルへの想い", 250, "brave"] });
}
export const REMI_NAMES = ["レミー", "Remy"];
export function remiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才シェフネズミ", classId: "monster", elementId: "lovely", subElementId: "normal", hp: 90, atk: 20, spd: 32, form: "beast", species: "remi", skin: "#ffe0d0", hair: "#8a9aab", primary: "#8a9aab", secondary: "#ffffff", accent: "#8a9aab", s1: ["料理", 250, "lovely"], s2: ["嗅覚", 230, "normal"] });
}
export const ERAQUS_NAMES = ["マスター・エラクゥス", "エラクゥス", "Eraqus"];
export function eraqusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "光のマスター", classId: "hero", elementId: "light", subElementId: "battle", hp: 178, atk: 33, spd: 27, form: "humanoid", species: "eraqus", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["マスターキーパー", 270, "light"], s2: ["光の守護", 260, "light"] });
}
export const YOUNGX_NAMES = ["若きゼアノート", "Young Xehanort"];
export function youngxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "時間を渡る者", classId: "monster", elementId: "dark", subElementId: "faker", hp: 170, atk: 31, spd: 32, form: "humanoid", species: "youngx", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["時間操作", 280, "faker"], s2: ["ヤングキーブレード", 260, "dark"] });
}
