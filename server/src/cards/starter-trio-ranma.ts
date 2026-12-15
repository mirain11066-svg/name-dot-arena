// @ts-nocheck
// ポムケン / ミオリー / ハブロウ と らんま1/2
// カードデータ（作品別ファイル。旧 generate.ts L6460-L6540）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard, sceneForElement } from "../card-core";
import type { BodyForm, ExtraCfg, GeneratedCard } from "../card-core";

// ---- ポムケン / ミオリー / ハブロウ と らんま1/2 -------------------------
// Fixed SP cards with generated full-card art (species keys pomuken,
// miori, haburou, ranma, ranmaonna, akane, shampoo, ryoga, ukyo,
// tatewaki, mousse, happosai, genma in sprite.tsx FULL_CARD_ART).
// Anime/manga characters are SP per the game's rule; HP stays at or
// below 200, こうげき at or below 40 and skill power at or below 300.
// ExtraCfg / extraFixedCard は card-core.ts へ移設した。
export const POMUKEN_NAMES = ["ポムケン", "Pomuken"];
export function pomukenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ほのおの御三家", classId: "monster", elementId: "flame", subElementId: "battle", hp: 145, atk: 28, spd: 30, form: "beast", species: "pomuken", skin: "#f6c177", hair: "#f6c177", primary: "#2a4d9b", secondary: "#f6e3c0", accent: "#d92b3a", s1: ["ポム剣・炎斬", 230, "flame"], s2: ["しっぽ回転斬り", 180, "flame"] });
}
export const MIORI_NAMES = ["ミオリー", "Miori"];
export function mioriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "みずの御三家", classId: "mage", elementId: "water", subElementId: "lovely", hp: 135, atk: 24, spd: 26, form: "humanoid", species: "miori", skin: "#ffe0d0", hair: "#7fd8b8", primary: "#2f7fa8", secondary: "#ffffff", accent: "#ffd7ec", s1: ["ミオリ・アクアランス", 220, "water"], s2: ["百合のきらめき", 180, "lovely"] });
}
export const HABUROU_NAMES = ["ハブロウ", "Haburou", "Haburo"];
export function haburouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "くさの御三家", classId: "monster", elementId: "wind", subElementId: null, hp: 150, atk: 30, spd: 22, form: "serpent", species: "haburou", skin: "#e8c85a", hair: "#2e7d32", primary: "#2e7d32", secondary: "#e8c85a", accent: "#1a1a22", s1: ["はっぱ毒牙", 230, "wind"], s2: ["つるしめつけ", 190, "wind"] });
}
export const RANMA_NAMES = ["早乙女乱馬", "乱馬", "らんま", "Ranma Saotome", "Ranma"];
export function ranmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無差別格闘早乙女流二代目", classId: "hero", elementId: "battle", subElementId: null, hp: 175, atk: 34, spd: 36, form: "humanoid", species: "ranma", skin: "#f2c79b", hair: "#1a1a22", primary: "#d92b3a", secondary: "#1a1a22", accent: "#1a1a22", s1: ["飛竜昇天破", 280, "battle"], s2: ["猛虎高飛車", 210, "battle"] });
}
export const RANMAONNA_NAMES = ["女らんま", "らんま（女）", "女乱馬", "早乙女らんま（女）", "Ranma-chan"];
export function ranmaonnaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水をかぶった乱馬", classId: "hero", elementId: "water", subElementId: "battle", hp: 165, atk: 32, spd: 38, form: "humanoid", species: "ranmaonna", skin: "#ffe0d0", hair: "#e53935", primary: "#d92b3a", secondary: "#1a1a22", accent: "#1a1a22", s1: ["飛竜昇天破", 260, "water"], s2: ["猫拳", 200, "battle"] });
}
export const AKANE_NAMES = ["天道あかね", "あかね", "Akane Tendo"];
export function akaneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天道道場の跡取り娘", classId: "hero", elementId: "battle", subElementId: null, hp: 160, atk: 31, spd: 28, form: "humanoid", species: "akane", skin: "#ffe0d0", hair: "#26355e", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["あかねハンマー", 230, "battle"], s2: ["道場破り返し", 190, "battle"] });
}
export const SHAMPOO_NAMES = ["シャンプー", "Shampoo", "珊璞"];
export function shampooCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "女傑族の戦士", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 155, atk: 30, spd: 34, form: "humanoid", species: "shampoo", skin: "#ffe0d0", hair: "#9a7bff", primary: "#f06292", secondary: "#d92b3a", accent: "#f4c92f", s1: ["双槌乱舞", 240, "battle"], s2: ["猫拳連撃", 200, "lovely"] });
}
export const RYOGA_NAMES = ["響良牙", "良牙", "Pちゃん", "Ryoga Hibiki"];
export function ryogaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "永遠の迷い子", classId: "hero", elementId: "earth", subElementId: "battle", hp: 180, atk: 36, spd: 20, form: "humanoid", species: "ryoga", skin: "#f2c79b", hair: "#1a1a22", primary: "#e8a12a", secondary: "#5d4037", accent: "#f4c92f", s1: ["獅子咆哮弾", 260, "battle"], s2: ["爆砕点穴", 240, "earth"] });
}
export const UKYO_NAMES = ["久遠寺右京", "右京", "うっちゃん", "Ukyo Kuonji"];
export function ukyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お好み焼きの右京", classId: "hero", elementId: "flame", subElementId: "battle", hp: 150, atk: 28, spd: 27, form: "humanoid", species: "ukyo", skin: "#ffe0d0", hair: "#6d4c41", primary: "#2a4d9b", secondary: "#ffffff", accent: "#e8862a", s1: ["巨大ヘラ投げ", 220, "flame"], s2: ["小ヘラ手裏剣乱舞", 180, "battle"] });
}
export const TATEWAKI_NAMES = ["九能帯刀", "帯刀", "Tatewaki Kuno"];
export function tatewakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風林館の青い雷", classId: "swordsman", elementId: "battle", subElementId: null, hp: 155, atk: 29, spd: 26, form: "humanoid", species: "tatewaki", skin: "#f2c79b", hair: "#1a1a22", primary: "#ffffff", secondary: "#26355e", accent: "#26355e", s1: ["九能流・突風剣", 230, "battle"], s2: ["木刀一閃", 200, "battle"] });
}
export const MOUSSE_NAMES = ["ムース", "Mousse", "沐絲"];
export function mousseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗器の使い手", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 145, atk: 27, spd: 30, form: "humanoid", species: "mousse", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#9aa5b8", accent: "#5a6890", s1: ["暗器乱舞", 240, "dark"], s2: ["鎖鎌旋風", 190, "battle"] });
}
export const HAPPOSAI_NAMES = ["八宝斎", "Happosai"];
export function happosaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無差別格闘流の開祖", classId: "hero", elementId: "horror", subElementId: "battle", hp: 130, atk: 33, spd: 35, form: "humanoid", species: "happosai", skin: "#f2c79b", hair: "#ffffff", primary: "#26355e", secondary: "#26355e", accent: "#8d99b8", s1: ["八宝大華輪", 250, "battle"], s2: ["八宝五元爆", 200, "flame"] });
}
export const GENMA_NAMES = ["早乙女玄馬", "玄馬", "パンダ玄馬", "Genma Saotome"];
export function genmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パンダになった父", classId: "monster", elementId: "normal", subElementId: "battle", hp: 185, atk: 32, spd: 18, form: "beast", species: "genma", skin: "#ffffff", hair: "#1a1a22", primary: "#ffffff", secondary: "#1a1a22", accent: "#d9c9a0", s1: ["パンダ猛打", 230, "normal"], s2: ["看板アタック", 180, "battle"] });
}
