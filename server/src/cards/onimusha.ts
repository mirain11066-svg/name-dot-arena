// @ts-nocheck
// 鬼武者
// カードデータ（作品別ファイル。旧 generate.ts L6676-L6706）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 鬼武者 -------------------------------------------------------------
// Fixed SP cards with generated full-card art (species keys
// samanosuke, jubei, jacques, kaede, nobunaga, hideyoshi in
// sprite.tsx FULL_CARD_ART), joining the already-present
// 宮本武蔵（鬼武者）. Game characters are SP per the game's rule;
// HP stays at or below 200, こうげき at or below 40 and skill
// power at or below 300.
export const SAMANOSUKE_NAMES = ["明智左馬介秀満", "左馬介", "明智左馬介", "サマノスケ", "Samanosuke Akechi", "Samanosuke"];
export function samanosukeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼の籠手を持つ侍", classId: "swordsman", elementId: "battle", subElementId: "thunder", hp: 175, atk: 34, spd: 30, form: "humanoid", species: "samanosuke", skin: "#f2c79b", hair: "#1a1a22", primary: "#26355e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["稲妻斬り", 250, "thunder"], s2: ["旋風斬", 200, "wind"] });
}
export const JUBEI_NAMES = ["柳生十兵衛", "十兵衛", "ジュウベエ", "Jubei Yagyu", "Jubei"];
export function jubeiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼武者を受け継ぐ剣士", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 170, atk: 33, spd: 32, form: "humanoid", species: "jubei", skin: "#e8b48c", hair: "#2a2018", primary: "#5a7a4a", secondary: "#6b4a2a", accent: "#7cc7ff", s1: ["竜巻斬り", 230, "wind"], s2: ["雷光一閃", 210, "thunder"] });
}
export const JACQUES_NAMES = ["ジャック・ブラン", "ジャック", "Jacques Blanc", "Jacques"];
export function jacquesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "時を越えた戦士", classId: "hero", elementId: "battle", subElementId: null, hp: 160, atk: 30, spd: 27, form: "humanoid", species: "jacques", skin: "#f2c79b", hair: "#e8c85a", primary: "#3a4030", secondary: "#23232e", accent: "#c0c8d4", s1: ["蛇剣乱舞", 220, "battle"], s2: ["ライフル連射", 200, "battle"] });
}
export const KAEDE_NAMES = ["かえで", "楓", "Kaede"];
export function kaedeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影のくノ一", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 140, atk: 28, spd: 36, form: "humanoid", species: "kaede", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a2a5e", secondary: "#d92b3a", accent: "#c0c8d4", s1: ["苦無連投", 210, "dark"], s2: ["影縫い斬", 190, "battle"] });
}
export const NOBUNAGA_NAMES = ["織田信長", "信長", "魔王信長", "Nobunaga Oda", "Nobunaga"];
export function nobunagaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第六天魔王", classId: "swordsman", elementId: "dark", subElementId: "flame", hp: 195, atk: 36, spd: 24, form: "humanoid", species: "nobunaga", skin: "#e8b48c", hair: "#1a1a22", primary: "#1a1a22", secondary: "#f4c92f", accent: "#d92b3a", s1: ["魔王の覇気", 260, "dark"], s2: ["紅蓮業火", 230, "flame"] });
}
export const HIDEYOSHI_NAMES = ["豊臣秀吉", "秀吉", "木下藤吉郎", "藤吉郎", "Hideyoshi Toyotomi", "Hideyoshi"];
export function hideyoshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天下人の野望", classId: "hero", elementId: "dark", subElementId: "normal", hp: 165, atk: 29, spd: 25, form: "humanoid", species: "hideyoshi", skin: "#f2c79b", hair: "#2a2018", primary: "#f4c92f", secondary: "#6b4a2a", accent: "#f4c92f", s1: ["黄金の野望", 220, "dark"], s2: ["太閤の采配", 180, "normal"] });
}
