// @ts-nocheck
// ダークギャザリング
// カードデータ（作品別ファイル。旧 generate.ts L27920-L27983）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ダークギャザリング -----------------------------------------------------
// Fixed SP cards (15). Horror-themed, again with varied
// ranges, scopes and a real heal.
export const YAYOI_NAMES = ["寶月夜宵", "夜宵", "Yayoi Hozuki"];
export function yayoiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霊が見える少女", classId: "hero", elementId: "horror", subElementId: "light", hp: 150, atk: 27, spd: 30, form: "humanoid", species: "yayoi", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["霊視", 230, "horror"], s2: ["霊の癒し", 180, "light"], d2: "味方1人のHPを回復する" });
}
export const EIKO_NAMES = ["寶月詠子", "詠子", "Eiko Hozuki"];
export function eikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オカルト配信者", classId: "hero", elementId: "light", subElementId: "faker", hp: 138, atk: 24, spd: 28, form: "humanoid", species: "eiko", skin: "#ffe0d0", hair: "#f4c92f", primary: "#f06292", secondary: "#ffffff", accent: "#f4c92f", s1: ["カメラフラッシュ", 220, "light"], s2: ["ビデオ撮影", 200, "faker"], d1: "フラッシュを放つ遠距離攻撃" });
}
export const KEITARO_NAMES = ["神代慶", "慶", "Keitaro Gentoga"];
export function keitaroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "呪われた青年", classId: "hero", elementId: "horror", subElementId: "dark", hp: 155, atk: 26, spd: 27, form: "humanoid", species: "keitaro", skin: "#ffe0d0", hair: "#23232e", primary: "#3a3f4a", secondary: "#ffffff", accent: "#d92b3a", s1: ["呪いの右手", 250, "horror"], s2: ["霊障ガード", 210, "dark"] });
}
export const SEIRA_NAMES = ["寶月星羅", "星羅", "Seira Hozuki"];
export function seiraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星の霊媒師", classId: "mage", elementId: "light", subElementId: "horror", hp: 142, atk: 25, spd: 29, form: "humanoid", species: "seira", skin: "#ffe0d0", hair: "#b39ddb", primary: "#3a2a6e", secondary: "#ffffff", accent: "#f4c92f", s1: ["星の加護", 230, "light"], s2: ["霊符", 240, "light"], d2: "霊符を飛ばす遠距離攻撃" });
}
export const AYANE_NAMES = ["城崎絢音", "絢音", "Ayane Shirosaki"];
export function ayaneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人形遣いの少女", classId: "hero", elementId: "horror", subElementId: "faker", hp: 160, atk: 28, spd: 26, form: "humanoid", species: "ayane", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#7a1a3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ドールアタック", 240, "horror"], s2: ["人形遣い", 230, "faker"] });
}
export const SAKURAKO_NAMES = ["淡宮桜子", "桜子", "Sakurako Tamamiya"];
export function sakurakoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神社の巫女", classId: "mage", elementId: "light", subElementId: "lovely", hp: 148, atk: 26, spd: 27, form: "humanoid", species: "sakurako", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#ffffff", secondary: "#d92b3a", accent: "#f2a0b5", s1: ["桜の霊力", 240, "light"], s2: ["結界", 220, "light"] });
}
export const SAYO_NAMES = ["刑部小夜", "小夜", "Sayo Keibu"];
export function sayoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "祈りの巫女", classId: "mage", elementId: "light", subElementId: "horror", hp: 145, atk: 25, spd: 28, form: "humanoid", species: "sayo", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#ffffff", accent: "#2a4d9b", s1: ["小夜の祈り", 230, "light"], s2: ["浄化の光", 250, "light"], d2: "浄化の光を放つ遠距離攻撃" });
}
export const WATARU_NAMES = ["黒岩院渡", "渡", "Wataru Kuroiwa"];
export function wataruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒岩院の男", classId: "monster", elementId: "battle", subElementId: "dark", hp: 170, atk: 29, spd: 25, form: "humanoid", species: "wataru", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#8a2a2a", s1: ["黒岩の怪力", 260, "battle"], s2: ["呪縛", 230, "dark"] });
}
export const SOTSUGYOSEI_NAMES = ["卒業生", "Sotsugyosei"];
export function sotsugyoseiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "卒業できない霊", classId: "monster", elementId: "horror", subElementId: "dark", hp: 175, atk: 31, spd: 26, form: "ghost", species: "sotsugyosei", skin: "#e8e2d0", hair: "#23232e", primary: "#3a3f4a", secondary: "#ffffff", accent: "#d92b3a", s1: ["卒業生の怨念", 270, "horror"], s2: ["闇の抱擁", 240, "dark"] });
}
export const NINGYOU_NAMES = ["人形の霊", "Ningyou no Rei"];
export function ningyouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "呪いの人形", classId: "monster", elementId: "horror", subElementId: "faker", hp: 130, atk: 24, spd: 27, form: "humanoid", species: "ningyou", skin: "#ffe0d0", hair: "#23232e", primary: "#7a1a3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["人形の呪い", 240, "horror"], s2: ["糸操り", 220, "faker"] });
}
export const HJOUSHI_NAMES = ["H城址の霊", "H Joushi no Rei"];
export function hjoushiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "城址の亡霊", classId: "monster", elementId: "horror", subElementId: "earth", hp: 165, atk: 29, spd: 25, form: "ghost", species: "hjoushi", skin: "#e8e2d0", hair: "#3a4a2a", primary: "#3a4a2a", secondary: "#ffffff", accent: "#8a9aab", s1: ["城址の怨念", 260, "horror"], s2: ["石垣崩し", 240, "earth"] });
}
export const FTUNNEL_NAMES = ["Fトンネルの霊", "F Tunnel no Rei"];
export function ftunnelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トンネルの霊", classId: "monster", elementId: "dark", subElementId: "horror", hp: 158, atk: 28, spd: 27, form: "ghost", species: "ftunnel", skin: "#e8e2d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["トンネルの闇", 250, "dark"], s2: ["非常電話", 220, "horror"], d2: "非常電話の音で脅かす遠距離攻撃" });
}
export const SSCHOOL_NAMES = ["S小学校の霊", "S Shougakkou no Rei"];
export function sschoolCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "廃校の霊", classId: "monster", elementId: "horror", subElementId: "faker", hp: 150, atk: 27, spd: 29, form: "ghost", species: "sschool", skin: "#e8e2d0", hair: "#5a7fd9", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d92b3a", s1: ["廃校の歌声", 240, "horror"], s2: ["理科室の標本", 230, "faker"], d1: "廃校に響く歌声の遠距離攻撃" });
}
export const AI_NAMES = ["愛依", "Ai"];
export function aiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "微笑む人形", classId: "monster", elementId: "lovely", subElementId: "horror", hp: 136, atk: 25, spd: 28, form: "humanoid", species: "ai", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#d92b3a", s1: ["愛依の微笑み", 230, "lovely"], s2: ["抱擁", 220, "horror"] });
}
export const KAMISAMA_NAMES = ["ダークギャザリングの神", "DGの神"];
export function kamisamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神", classId: "monster", elementId: "light", subElementId: "horror", hp: 185, atk: 33, spd: 28, form: "humanoid", species: "kamisama", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#ffffff", secondary: "#ffffff", accent: "#f4c92f", s1: ["天罰", 280, "light"], s2: ["神域", 250, "light"], d1: "天罰の光を落とす遠距離攻撃" });
}
