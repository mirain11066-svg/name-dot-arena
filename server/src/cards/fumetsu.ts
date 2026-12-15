// @ts-nocheck
// 不滅のあなたへ
// カードデータ（作品別ファイル。旧 generate.ts L26939-L27181）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 不滅のあなたへ -----------------------------------------------------------
// Fixed SP cards (60) with generated full-card art in FULL_CARD_ART.
export const FUSHI_NAMES = ["フシ", "Fushi"];
export function fushiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不滅の存在", classId: "hero", elementId: "faker", subElementId: "light", hp: 170, atk: 28, spd: 26, form: "humanoid", species: "fushi", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["刺激の再現", 260, "faker"], s2: ["再生", 250, "light"] });
}
export const JOANNE_NAMES = ["ジョアン", "Joanne"];
export function joanneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オオカミ", classId: "monster", elementId: "wind", subElementId: "battle", hp: 150, atk: 26, spd: 32, form: "beast", species: "joanne", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["かみつき", 240, "battle"], s2: ["疾走", 230, "wind"] });
}
export const MARCH_NAMES = ["マーチ", "March"];
export function marchCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生贄の少女", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 130, atk: 20, spd: 28, form: "humanoid", species: "march", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["おままごと", 220, "lovely"], s2: ["木登り", 210, "normal"] });
}
export const PARONA_NAMES = ["パロナ", "Parona"];
export function paronaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狩人の少女", classId: "hero", elementId: "battle", subElementId: "wind", hp: 155, atk: 27, spd: 30, form: "humanoid", species: "parona", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["弓矢", 250, "battle"], s2: ["狩りの勘", 240, "wind"] });
}
export const PIORAN_NAMES = ["ピオラン", "Pioran"];
export function pioranCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "老婆", classId: "hero", elementId: "normal", subElementId: "faker", hp: 140, atk: 22, spd: 20, form: "humanoid", species: "pioran", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["人生経験", 230, "normal"], s2: ["酒瓶", 220, "battle"] });
}
export const GUGU_NAMES = ["グーグー", "Gugu"];
export function guguCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "仮面の少年", classId: "hero", elementId: "flame", subElementId: "battle", hp: 160, atk: 27, spd: 26, form: "humanoid", species: "gugu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["酒の炎", 260, "flame"], s2: ["怪力", 250, "battle"] });
}
export const REEN_NAMES = ["リーン", "Reen"];
export function reenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お嬢様", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 150, atk: 22, spd: 25, form: "humanoid", species: "reen", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["お嬢様の命令", 230, "lovely"], s2: ["犬のシン", 220, "normal"] });
}
export const SHIN_FUMETSU_NAMES = ["シン"];
export function shinFumetsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リーンの犬", classId: "monster", elementId: "normal", subElementId: "lovely", hp: 120, atk: 20, spd: 30, form: "beast", species: "shinfumetsu", skin: "#ffe0d0", hair: "#e8c85a", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["かみつき", 220, "battle"], s2: ["お供", 210, "lovely"] });
}
export const ONIGUMA_NAMES = ["オニグマ", "Oniguma"];
export function onigumaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巨大熊", classId: "monster", elementId: "earth", subElementId: "battle", hp: 195, atk: 34, spd: 20, form: "beast", species: "oniguma", skin: "#ffe0d0", hair: "#5d4037", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["熊の拳", 270, "battle"], s2: ["咆哮", 110, "earth"] });
}
export const HAYASE_NAMES = ["ハヤセ", "Hayase"];
export function hayaseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヤノメの女", classId: "monster", elementId: "dark", subElementId: "horror", hp: 165, atk: 29, spd: 27, form: "humanoid", species: "hayase", skin: "#ffe0d0", hair: "#1a1a22", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["執着", 260, "dark"], s2: ["ヤノメの剣", 250, "battle"] });
}
export const KAHAKU_NAMES = ["カハク", "Kahaku"];
export function kahakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハヤセの子孫", classId: "hero", elementId: "battle", subElementId: "dark", hp: 168, atk: 28, spd: 28, form: "humanoid", species: "kahaku", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["左手のノッカー", 260, "dark"], s2: ["守護者の剣", 250, "battle"] });
}
export const HISAME_NAMES = ["ヒサメ", "Hisame"];
export function hisameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハヤセの末裔", classId: "hero", elementId: "dark", subElementId: "battle", hp: 160, atk: 26, spd: 29, form: "humanoid", species: "hisame", skin: "#ffe0d0", hair: "#1a1a22", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["ノッカーの腕", 250, "dark"], s2: ["末裔の執念", 240, "dark"] });
}
export const TONARI_NAMES = ["トナリ", "Tonari"];
export function tonariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジャナンダの少女", classId: "hero", elementId: "battle", subElementId: "wind", hp: 155, atk: 27, spd: 31, form: "humanoid", species: "tonari", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["毒の短剣", 260, "dark"], s2: ["身軽な一撃", 250, "wind"] });
}
export const SANDEL_NAMES = ["サンデル", "Sandel"];
export function sandelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トナリの仲間", classId: "hero", elementId: "normal", subElementId: "battle", hp: 160, atk: 25, spd: 26, form: "humanoid", species: "sandel", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["仲間の援護", 240, "battle"], s2: ["石投げ", 230, "normal"] });
}
export const MIA_NAMES = ["ミア（不滅のあなたへ）", "ミア", "Mia"];
export function miaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トナリの仲間", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 150, atk: 23, spd: 27, form: "humanoid", species: "mia", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["応援", 230, "lovely"], s2: ["看護", 60, "light"] });
}
export const UROI_NAMES = ["ウーロイ", "Uroi"];
export function uroiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トナリの仲間", classId: "hero", elementId: "battle", subElementId: "earth", hp: 165, atk: 26, spd: 25, form: "humanoid", species: "uroi", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["力自慢", 250, "battle"], s2: ["岩投げ", 240, "earth"] });
}
export const FUUNA_NAMES = ["フウナ", "Fuuna"];
export function fuunaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "島の少女", classId: "hero", elementId: "wind", subElementId: "normal", hp: 148, atk: 22, spd: 28, form: "humanoid", species: "fuuna", skin: "#ffe0d0", hair: "#4a2c14", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["風読み", 230, "wind"], s2: ["島の知恵", 220, "normal"] });
}
export const TAKUNAHA_NAMES = ["タクナハ", "Takunaha"];
export function takunahaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "タクナハ村の長", classId: "hero", elementId: "earth", subElementId: "normal", hp: 170, atk: 26, spd: 22, form: "humanoid", species: "takunaha", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["長の采配", 240, "earth"], s2: ["村の守り", 230, "normal"] });
}
export const OBSERVER_NAMES = ["観察者", "黒いの", "Observer"];
export function observerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "球を投げた者", classId: "monster", elementId: "dark", subElementId: "faker", hp: 175, atk: 30, spd: 30, form: "humanoid", species: "observer", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["創造", 270, "faker"], s2: ["回収", 260, "dark"] });
}
export const KNOCKER_NAMES = ["ノッカー", "Knocker"];
export function knockerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魂を奪う者", classId: "monster", elementId: "horror", subElementId: "dark", hp: 160, atk: 28, spd: 30, form: "beast", species: "knocker", skin: "#ffe0d0", hair: "#7a8a4a", primary: "#7a8a4a", secondary: "#ffffff", accent: "#7a8a4a", s1: ["核奪取", 270, "horror"], s2: ["触手", 250, "dark"] });
}
export const BONSHEN_NAMES = ["ボンシェン", "ボン王子", "Bonchien"];
export function bonshenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レンリルの王子", classId: "hero", elementId: "faker", subElementId: "battle", hp: 170, atk: 28, spd: 27, form: "humanoid", species: "bonshen", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["王子の変装", 260, "faker"], s2: ["側近召喚", 250, "battle"] });
}
export const MESSAR_NAMES = ["メサール", "Messar"];
export function messarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ボンの兄", classId: "hero", elementId: "battle", subElementId: "dark", hp: 178, atk: 30, spd: 27, form: "humanoid", species: "messar", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["王子の剣", 260, "battle"], s2: ["冷徹な判断", 250, "dark"] });
}
export const ALME_NAMES = ["アルメ", "Alme"];
export function almeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ボンの側近", classId: "hero", elementId: "battle", subElementId: "wind", hp: 168, atk: 27, spd: 29, form: "humanoid", species: "alme", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["側近の剣", 250, "battle"], s2: ["忠誠", 240, "battle"] });
}
export const CAM_NAMES = ["カム", "Cam"];
export function camCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ボンの側近", classId: "hero", elementId: "battle", subElementId: "earth", hp: 180, atk: 29, spd: 25, form: "humanoid", species: "cam", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["側近の怪力", 260, "battle"], s2: ["盾", 240, "earth"] });
}
export const TODO_NAMES = ["トド", "Todo"];
export function todoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ボンの側近", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 162, atk: 26, spd: 28, form: "humanoid", species: "todo", skin: "#ffe0d0", hair: "#c03a2a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["側近の槍", 250, "battle"], s2: ["おっちょこちょい", 230, "lovely"] });
}
export const CHABO_NAMES = ["チャボ", "Chabo"];
export function chaboCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トナリの相棒", classId: "hero", elementId: "wind", subElementId: "battle", hp: 145, atk: 23, spd: 30, form: "humanoid", species: "chabo", skin: "#ffe0d0", hair: "#4a2c14", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["素早い一撃", 240, "wind"], s2: ["相棒の援護", 230, "battle"] });
}
export const EKO_NAMES = ["エコ", "Eko"];
export function ekoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盲目の少女", classId: "hero", elementId: "faker", subElementId: "light", hp: 148, atk: 21, spd: 25, form: "humanoid", species: "eko", skin: "#ffe0d0", hair: "#2a2018", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["心の目", 250, "faker"], s2: ["祈り", 240, "light"] });
}
export const MIZUHA_NAMES = ["ミズハ", "Mizuha"];
export function mizuhaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "現代の少女", classId: "hero", elementId: "normal", subElementId: "faker", hp: 155, atk: 22, spd: 26, form: "humanoid", species: "mizuha", skin: "#ffe0d0", hair: "#1a1a22", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["守護者の血", 250, "faker"], s2: ["平凡な日常", 220, "normal"] });
}
export const HANNA_NAMES = ["ハンナ", "Hanna"];
export function hannaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミズハの母", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 160, atk: 21, spd: 24, form: "humanoid", species: "hanna", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["母の愛", 240, "lovely"], s2: ["日常の守り", 230, "normal"] });
}
export const YUKI_NAMES = ["ユーキ", "Yuki"];
export function yukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミズハの父", classId: "hero", elementId: "normal", subElementId: "battle", hp: 172, atk: 24, spd: 25, form: "humanoid", species: "yuki", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["父の背中", 240, "normal"], s2: ["家族の守り", 230, "battle"] });
}
export const AOKI_NAMES = ["アオキ", "Aoki"];
export function aokiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミズハの友人", classId: "hero", elementId: "normal", subElementId: "wind", hp: 158, atk: 22, spd: 27, form: "humanoid", species: "aoki", skin: "#ffe0d0", hair: "#4a2c14", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["友人の援護", 240, "normal"], s2: ["素早い判断", 230, "wind"] });
}
export const MIMORI_NAMES = ["ミモリ", "Mimori"];
export function mimoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミズハの友人", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 152, atk: 21, spd: 26, form: "humanoid", species: "mimori", skin: "#ffe0d0", hair: "#c03a2a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["友情", 240, "lovely"], s2: ["応援", 220, "normal"] });
}
export const KAI_NAMES = ["カイ", "Kai"];
export function kaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レンリルの戦士", classId: "hero", elementId: "battle", subElementId: "flame", hp: 175, atk: 30, spd: 28, form: "humanoid", species: "kai", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["レンリルの剣", 260, "battle"], s2: ["戦士の誇り", 250, "battle"] });
}
export const HYLO_NAMES = ["ハイロ", "Hylo"];
export function hyloCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レンリルの戦士", classId: "hero", elementId: "battle", subElementId: "earth", hp: 178, atk: 29, spd: 26, form: "humanoid", species: "hylo", skin: "#ffe0d0", hair: "#2a2018", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["城壁の守り", 260, "earth"], s2: ["戦士の拳", 250, "battle"] });
}
export const SERA_FUMETSU_NAMES = ["セラ", "Sera"];
export function seraFumetsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レンリルの少女", classId: "hero", elementId: "light", subElementId: "lovely", hp: 155, atk: 23, spd: 27, form: "humanoid", species: "serafumetsu", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["癒し", 60, "light"], s2: ["祈り", 230, "light"] });
}
export const ISAKU_NAMES = ["イサク", "Isaku"];
export function isakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヤノメの戦士", classId: "hero", elementId: "battle", subElementId: "dark", hp: 172, atk: 28, spd: 27, form: "humanoid", species: "isaku", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["ヤノメの剣", 250, "battle"], s2: ["部族の誇り", 240, "battle"] });
}
export const FUSHILION_NAMES = ["フシ（オオカミ）", "狼のフシ"];
export function fushilionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オオカミの姿", classId: "monster", elementId: "wind", subElementId: "battle", hp: 150, atk: 27, spd: 33, form: "beast", species: "fushiwolf", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["狼の牙", 250, "battle"], s2: ["雪原疾走", 240, "wind"] });
}
export const FUSHIBEAR_NAMES = ["フシ（オニグマ）", "熊のフシ"];
export function fushibearCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オニグマの姿", classId: "monster", elementId: "earth", subElementId: "battle", hp: 195, atk: 34, spd: 20, form: "beast", species: "fushibear", skin: "#ffe0d0", hair: "#5d4037", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["熊の怪力", 270, "battle"], s2: ["咆哮", 110, "earth"] });
}
export const FUSHIMARCH_NAMES = ["フシ（マーチ）", "マーチの姿のフシ"];
export function fushimarchCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マーチの姿", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 130, atk: 20, spd: 28, form: "humanoid", species: "fushimarch", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["マーチの笑顔", 230, "lovely"], s2: ["再現の一撃", 240, "normal"] });
}
export const FUSHIGUGU_NAMES = ["フシ（グーグー）", "グーグーの姿のフシ"];
export function fushiguguCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "グーグーの姿", classId: "hero", elementId: "flame", subElementId: "battle", hp: 160, atk: 27, spd: 26, form: "humanoid", species: "fushigugu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["酒の炎再現", 260, "flame"], s2: ["怪力再現", 250, "battle"] });
}
export const FUSHIPIORAN_NAMES = ["フシ（ピオラン）", "ピオランの姿のフシ"];
export function fushipioranCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピオランの姿", classId: "hero", elementId: "normal", subElementId: "faker", hp: 140, atk: 22, spd: 20, form: "humanoid", species: "fushipioran", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["経験の再現", 240, "normal"], s2: ["瓶の一撃", 230, "battle"] });
}
export const FUSHITONARI_NAMES = ["フシ（トナリ）", "トナリの姿のフシ"];
export function fushitonariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トナリの姿", classId: "hero", elementId: "battle", subElementId: "wind", hp: 155, atk: 27, spd: 31, form: "humanoid", species: "fushitonari", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["短剣再現", 260, "battle"], s2: ["身軽さ再現", 250, "wind"] });
}
export const FUSHIMOLE_NAMES = ["フシ（モグラ）", "モグラのフシ"];
export function fushimoleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "モグラの姿", classId: "monster", elementId: "earth", subElementId: "dark", hp: 120, atk: 20, spd: 26, form: "beast", species: "fushimole", skin: "#ffe0d0", hair: "#5d4037", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["土掘り", 230, "earth"], s2: ["地中奇襲", 240, "dark"] });
}
export const FUSHIFISH_NAMES = ["フシ（魚）", "魚のフシ"];
export function fushifishCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魚の姿", classId: "monster", elementId: "water", subElementId: "wind", hp: 120, atk: 20, spd: 30, form: "fish", species: "fushifish", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["跳躍", 230, "water"], s2: ["水流", 240, "water"] });
}
export const FUSHIBIRD_NAMES = ["フシ（鳥）", "鳥のフシ"];
export function fushibirdCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鳥の姿", classId: "monster", elementId: "wind", subElementId: "normal", hp: 120, atk: 20, spd: 34, form: "bird", species: "fushibird", skin: "#ffe0d0", hair: "#bcd2e8", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["急降下", 240, "wind"], s2: ["羽ばたき", 230, "wind"] });
}
export const FUSHIHORSE_NAMES = ["フシ（馬）", "馬のフシ"];
export function fushihorseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "馬の姿", classId: "monster", elementId: "earth", subElementId: "wind", hp: 170, atk: 26, spd: 32, form: "beast", species: "fushihorse", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["疾走", 250, "wind"], s2: ["蹴り", 240, "battle"] });
}
export const FUSHICRAB_NAMES = ["フシ（カニ）", "カニのフシ"];
export function fushicrabCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カニの姿", classId: "monster", elementId: "water", subElementId: "battle", hp: 130, atk: 22, spd: 26, form: "beast", species: "fushicrab", skin: "#ffe0d0", hair: "#e8542a", primary: "#e8542a", secondary: "#ffffff", accent: "#e8542a", s1: ["ハサミ", 240, "battle"], s2: ["横歩き", 230, "water"] });
}
export const FUSHISNAKE_NAMES = ["フシ（ヘビ）", "ヘビのフシ"];
export function fushisnakeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヘビの姿", classId: "monster", elementId: "dark", subElementId: "earth", hp: 140, atk: 24, spd: 30, form: "serpent", species: "fushisnake", skin: "#ffe0d0", hair: "#7a8a4a", primary: "#7a8a4a", secondary: "#ffffff", accent: "#7a8a4a", s1: ["締め付け", 250, "earth"], s2: ["毒牙", 240, "dark"] });
}
export const FUSHIBOAR_NAMES = ["フシ（イノシシ）", "イノシシのフシ"];
export function fushiboarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イノシシの姿", classId: "monster", elementId: "earth", subElementId: "battle", hp: 160, atk: 28, spd: 30, form: "beast", species: "fushiboar", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["突進", 260, "earth"], s2: ["牙", 240, "battle"] });
}
export const FUSHIDEER_NAMES = ["フシ（シカ）", "シカのフシ"];
export function fushideerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シカの姿", classId: "monster", elementId: "wind", subElementId: "normal", hp: 160, atk: 24, spd: 33, form: "beast", species: "fushideer", skin: "#ffe0d0", hair: "#c8a878", primary: "#c8a878", secondary: "#ffffff", accent: "#c8a878", s1: ["跳躍", 240, "wind"], s2: ["角", 230, "battle"] });
}
export const FUSHICAT_NAMES = ["フシ（ネコ）", "ネコのフシ"];
export function fushicatCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ネコの姿", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 110, atk: 20, spd: 34, form: "beast", species: "fushicat", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["猫パンチ", 230, "lovely"], s2: ["身軽", 240, "wind"] });
}
export const FUSHIDOG_NAMES = ["フシ（犬）", "犬のフシ"];
export function fushidogCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "犬の姿", classId: "monster", elementId: "normal", subElementId: "lovely", hp: 120, atk: 21, spd: 32, form: "beast", species: "fushidog", skin: "#ffe0d0", hair: "#e8c85a", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["かみつき", 230, "battle"], s2: ["お供", 220, "lovely"] });
}
export const KNOCKERCORE_NAMES = ["ノッカー（核）", "核を持つノッカー"];
export function knockercoreCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "核を持つノッカー", classId: "monster", elementId: "horror", subElementId: "dark", hp: 150, atk: 26, spd: 28, form: "beast", species: "knockercore", skin: "#ffe0d0", hair: "#7a8a4a", primary: "#7a8a4a", secondary: "#ffffff", accent: "#7a8a4a", s1: ["核の防衛", 260, "horror"], s2: ["根の攻撃", 250, "dark"] });
}
export const GUARDIANS_NAMES = ["守護団", "守護者たち"];
export function guardiansCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フシの守護者たち", classId: "hero", elementId: "battle", subElementId: "light", hp: 170, atk: 28, spd: 27, form: "humanoid", species: "guardians", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["守護の剣", 260, "battle"], s2: ["団の結束", 250, "light"] });
}
export const OYAJI_NAMES = ["酒場の主人", "主人"];
export function oyajiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "グーグーの雇い主", classId: "hero", elementId: "normal", subElementId: "earth", hp: 170, atk: 24, spd: 22, form: "humanoid", species: "oyaji", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["酒場の腕力", 240, "battle"], s2: ["経験", 230, "normal"] });
}
export const ORB_NAMES = ["球", "Orb"];
export function orbCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "すべての始まり", classId: "monster", elementId: "faker", subElementId: "normal", hp: 100, atk: 15, spd: 20, form: "slime", species: "orb", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#e8e2d0", secondary: "#ffffff", accent: "#e8e2d0", s1: ["転がり", 200, "normal"], s2: ["刺激", 210, "faker"] });
}
export const FUSHIPARONA_NAMES = ["フシ（パロナ）", "パロナの姿のフシ"];
export function fushiparonaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パロナの姿", classId: "hero", elementId: "battle", subElementId: "wind", hp: 155, atk: 27, spd: 30, form: "humanoid", species: "fushiparona", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["弓矢再現", 250, "battle"], s2: ["狩り再現", 240, "wind"] });
}
export const FUSHIKAHAKU_NAMES = ["フシ（カハク）", "カハクの姿のフシ"];
export function fushikahakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カハクの姿", classId: "hero", elementId: "battle", subElementId: "dark", hp: 168, atk: 28, spd: 28, form: "humanoid", species: "fushikahaku", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["剣再現", 260, "battle"], s2: ["守護再現", 250, "battle"] });
}
export const YANOMEELDER_NAMES = ["ヤノメの長老", "長老"];
export function yanomeelderCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヤノメの長老", classId: "hero", elementId: "dark", subElementId: "earth", hp: 165, atk: 25, spd: 20, form: "humanoid", species: "yanomeelder", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["生贄の儀式", 250, "dark"], s2: ["部族の掟", 240, "earth"] });
}
export const KINGRENLIL_NAMES = ["レンリルの王", "国王"];
export function kingrenlilCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レンリルの国王", classId: "hero", elementId: "brave", subElementId: "earth", hp: 175, atk: 27, spd: 22, form: "humanoid", species: "kingrenlil", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["王の采配", 250, "brave"], s2: ["城の守り", 240, "earth"] });
}
