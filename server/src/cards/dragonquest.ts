// @ts-nocheck
// ドラゴンクエスト
// カードデータ（作品別ファイル。旧 generate.ts L7032-L7069）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ドラゴンクエスト ---------------------------------------------------
// Fixed SP cards (species keys ryuou, zoma, baramos, pisaro,
// estark, terry, arena, clift) with generated full-card art in
// sprite.tsx FULL_CARD_ART. HP stays at or below 200, こうげき at
// or below 40 and skill power at or below 300.
export const RYUOU_NAMES = ["竜王", "りゅうおう", "Dragonlord", "Ryuou"];
export function ryuouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜の王", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 190, atk: 36, spd: 20, form: "humanoid", species: "ryuou", skin: "#c8b8e8", hair: "#3a2a6e", primary: "#5e2a8a", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["メラゾーマ", 250, "flame"], s2: ["竜の息吹", 260, "dragon"] });
}
export const ZOMA_NAMES = ["ゾーマ", "大魔王ゾーマ", "Zoma"];
export function zomaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の大魔王", classId: "monster", elementId: "dark", subElementId: "ice", hp: 370, atk: 45, spd: 30, form: "humanoid", species: "zoma", skin: "#7aa2e8", hair: "#23232e", primary: "#23232e", secondary: "#3a4a8a", accent: "#bfe8ff", s1: ["マヒャド", 130, "ice"], s2: ["いてつくはどう", 80, "dark"], d1: "マヒャドで敵全体を遠距離から凍てつかせる。", d2: "いてつくはどうで敵全員の能力変化をすべて解除する。クールタイム3。", ab: ["闇の衣", "ぼうぎょが上がって受けるダメージを20%減らす。ブレイブタイプのわざを受けると闇の衣が解除される。HPが最大HPの1/2以下になると、1回だけマホカンタで次に受ける遠距離・単体のわざを跳ね返す。"] });
}
export const BARAMOS_NAMES = ["バラモス", "魔王バラモス", "Baramos"];
export function baramosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔王", classId: "monster", elementId: "dark", subElementId: "flame", hp: 180, atk: 35, spd: 22, form: "humanoid", species: "baramos", skin: "#e8e2d0", hair: "#e8e2d0", primary: "#7a1a3a", secondary: "#5e2a8a", accent: "#f4c92f", s1: ["イオナズン", 260, "light"], s2: ["メラゾーマ", 240, "flame"] });
}
export const PISARO_NAMES = ["ピサロ", "デスピサロ", "地獄の帝王ピサロ", "Psaro"];
export function pisaroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄の帝王", classId: "swordsman", elementId: "dark", subElementId: "battle", hp: 175, atk: 36, spd: 27, form: "humanoid", species: "pisaro", skin: "#ffe0d0", hair: "#d8dce8", primary: "#2a2f4a", secondary: "#c0c8d4", accent: "#d92b3a", s1: ["魔神斬り", 270, "battle"], s2: ["地獄の炎", 240, "flame"] });
}
export const ESTARK_NAMES = ["エスターク", "地獄の帝王エスターク", "Estark"];
export function estarkCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄の帝王", classId: "monster", elementId: "dark", subElementId: "metal", hp: 370, atk: 50, spd: 20, form: "beast", species: "estark", skin: "#5a7fd9", hair: "#2a3a6e", primary: "#3a4a8a", secondary: "#c0c8d4", accent: "#ff9a3c", s1: ["剣を勢いよく振りかざす", 240, "metal"], s2: ["こごえる吹雪", 120, "ice"], d1: "剣を勢いよく振りかざして敵1体を斬る。クールタイム2。", d2: "こごえる吹雪で敵全体を遠距離から凍てつかせる。", ab: ["眠れる帝王", "戦闘開始から2ターンの間、眠っていて行動できない。眠っている間、ターン終了時に相手全員に威力50のダメージを与える。眠りから覚めるとこうげき段階が1上がる。状態異常を受けない。"] });
}
export const TERRY_NAMES = ["テリー", "Terry"];
export function terryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神童剣士", classId: "hero", elementId: "battle", subElementId: "wind", hp: 150, atk: 30, spd: 33, form: "humanoid", species: "terry", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#2a4d9b", secondary: "#6b4a2a", accent: "#f4c92f", s1: ["しっぷうづき", 240, "battle"], s2: ["はやぶさ斬り", 230, "battle"] });
}
export const ARENA_NAMES = ["アリーナ", "アリーナ姫", "Alena"];
export function arenaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サントハイムの姫", classId: "hero", elementId: "battle", subElementId: "flame", hp: 155, atk: 32, spd: 34, form: "humanoid", species: "arena", skin: "#ffe0d0", hair: "#e8862a", primary: "#f4c92f", secondary: "#e8862a", accent: "#d92b3a", s1: ["まわしげり", 230, "battle"], s2: ["炎の爪", 240, "flame"] });
}
export const CLIFT_NAMES = ["クリフト", "Clift"];
export function cliftCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "緑の神官", classId: "mage", elementId: "light", subElementId: "wind", hp: 145, atk: 26, spd: 24, form: "humanoid", species: "clift", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2e7d4f", secondary: "#ffffff", accent: "#f4c92f", s1: ["ザキ", 260, "dark"], s2: ["ベホマラー", 60, "light"] });
}
