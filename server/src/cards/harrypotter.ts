// @ts-nocheck
// ハリー・ポッター
// カードデータ（作品別ファイル。旧 generate.ts L6767-L6841）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ハリー・ポッター ---------------------------------------------------
// Fixed SP cards (species keys harry, ron, hermione, dumbledore,
// snape, voldemort, draco, hagrid). All eight carry generated
// full-card art in sprite.tsx FULL_CARD_ART (Harry's dot art was
// regenerated and is applied as harry-art). HP stays at or below 200,
// こうげき at or below 40 and skill power at or below 300.
export const HARRY_NAMES = ["ハリー・ポッター", "ハリー", "Harry Potter", "Harry"];
export function harryCard(name: string): GeneratedCard {
  // ハリー・ポッター (fixed SP, player spec
  // 2026-12-10): 二つ名 生き残った男の子,
  // ホーリー/ブレイブ, HP 370 (pinned in
  // remapHpForBalance), こうげき 38, すばやさ 43.
  // 選ばれし者 lifts his すばやさ a stage once his
  // HP falls to half or below, and nullifies one
  // lethal blow (battle.tsx applyHarryChosenOne /
  // tryPhoenixRevive). エクスペリアームス seals at
  // 30% (STATUS_ON_HIT); エクスペクト・
  // パトローナム hits ホラー foes 1.5x harder
  // (battle.tsx harryPatronumLift).
  return extraFixedCard(name, { epithet: "生き残った男の子", classId: "hero", elementId: "light", subElementId: "brave", hp: 370, atk: 38, spd: 43, form: "humanoid", species: "harry", skin: "#ffe0d0", hair: "#1a1a22", primary: "#7a1a1a", secondary: "#f4c92f", accent: "#d92b3a", s1: ["エクスペリアームス", 200, "light"], d1: "武装解除の呪文で敵1体を遠距離から攻撃する。30%の確率で相手を封印状態にする。", s2: ["エクスペクト・パトローナム", 120, "light"], d2: "守護霊を放ち、敵全体を遠距離から攻撃する。ホラータイプには威力が1.5倍になる。", ab: ["選ばれし者", "HPが最大HPの1/2以下になると、すばやさが1段階アップする。相手の即死効果を一度だけ無効化する。"] });
}
export const RON_NAMES = ["ロン・ウィーズリー", "ロン", "Ron Weasley", "Ron"];
export function ronCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忠実な親友", classId: "hero", elementId: "normal", subElementId: "battle", hp: 155, atk: 26, spd: 22, form: "humanoid", species: "ron", skin: "#ffe0d0", hair: "#e8542a", primary: "#7a1a1a", secondary: "#5d2a1a", accent: "#f4c92f", s1: ["チェス騎士の一撃", 200, "battle"], s2: ["いたずら花火", 180, "flame"] });
}
export const HERMIONE_NAMES = ["ハーマイオニー・グレンジャー", "ハーマイオニー", "Hermione Granger", "Hermione"];
export function hermioneCard(name: string): GeneratedCard {
  // Fixed SP per the player's spec (2026-12-10):
  // サイコ/ホーリー, HP 330, atk 36, spd 40. Ability
  // 天才的な知識: before taking a foe's skill, 20%
  // chance to read it and halve the damage
  // (battle.tsx hermioneKnowledgeMult). Skill 1
  // ステューピファイ (far/single/psycho/200, 30%
  // paralysis — STATUS_ON_HIT), skill 2
  // ウィンガーディアム・レヴィオーサ (far/single/
  // psycho/180, 30% すくみ — hermioneOnHit).
  return extraFixedCard(name, { epithet: "ホグワーツの優等生", classId: "mage", elementId: "psycho", subElementId: "light", hp: 330, atk: 36, spd: 40, form: "humanoid", species: "hermione", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#1a1a22", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["ステューピファイ", 200, "psycho"], d1: "失神の呪文で敵1体を遠距離から攻撃する。30%の確率で相手を麻痺状態にする。", s2: ["ウィンガーディアム・レヴィオーサ", 180, "psycho"], d2: "浮遊の呪文で敵1体を遠距離から攻撃する。30%の確率で相手をすくみ状態にする。", ab: ["天才的な知識", "相手のわざを受ける前に、20%の確率でその攻撃を見切り、ダメージを半減する。"] });
}
export const NEVILLE_NAMES = ["ネビル・ロングボトム", "ネビル", "Neville Longbottom", "Neville"];
export function nevilleCard(name: string): GeneratedCard {
  // Fixed SP per the player's spec (2026-12-10):
  // リーフ/ブレイブ, HP 350, atk 36, spd 32. Ability
  // 薬草学の才能: his リーフ skills hit 1.2x harder
  // and poison never takes hold (battle.tsx
  // nevillePowerLift / applyStatusKind). Skill 1
  // マンドレイクの叫び (far/all/leaf/120, 30% すくみ
  // — nevilleOnHit), skill 2 グリフィンドールの剣
  // (close/single/brave/250, pierces damage cuts
  // and hits ヴォルデモート 1.5x harder —
  // nevillePowerLift). NOTE: his dot art could not
  // be generated this round, so the card renders
  // without a bundled illustration for now.
  return extraFixedCard(name, { epithet: "勇敢な魔法使い", classId: "hero", elementId: "leaf", subElementId: "brave", hp: 350, atk: 36, spd: 32, form: "humanoid", species: "neville", skin: "#ffe0d0", hair: "#2a2018", primary: "#7a1a1a", secondary: "#1a1a22", accent: "#3ecf5a", s1: ["マンドレイクの叫び", 120, "leaf"], d1: "マンドレイクの叫び声を放ち、敵全体を遠距離から攻撃する。30%の確率で相手をすくみ状態にする。", s2: ["グリフィンドールの剣", 250, "brave"], d2: "グリフィンドールの剣で敵1体を斬りつける。相手の防御効果を無視してダメージを与える。ヴォルデモートには威力が1.5倍になる。", ab: ["薬草学の才能", "リーフタイプのわざの威力が1.2倍になる。毒状態にならない。"] });
}
export const DUMBLEDORE_NAMES = ["アルバス・ダンブルドア", "ダンブルドア", "Albus Dumbledore", "Dumbledore"];
export function dumbledoreCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ホグワーツ校長", classId: "mage", elementId: "light", subElementId: null, hp: 175, atk: 36, spd: 28, form: "humanoid", species: "dumbledore", skin: "#ffe8e0", hair: "#e8ecf2", primary: "#5e2a8a", secondary: "#c0c8d4", accent: "#ff5a2a", s1: ["水の渦巻き", 250, "water"], s2: ["フェニックスの炎", 240, "flame"] });
}
export const SNAPE_NAMES = ["セブルス・スネイプ", "スネイプ", "Severus Snape", "Snape"];
export function snapeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "半純血のプリンス", classId: "mage", elementId: "dark", subElementId: null, hp: 160, atk: 33, spd: 27, form: "humanoid", species: "snape", skin: "#e8e0d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#23232e", accent: "#3ecf5a", s1: ["セクタムセンプラ", 260, "dark"], s2: ["オクルーメンシー", 180, "dark"] });
}
export const VOLDEMORT_NAMES = ["ヴォルデモート", "トム・リドル", "Voldemort", "Lord Voldemort", "Tom Riddle"];
export function voldemortCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の帝王", classId: "mage", elementId: "dark", subElementId: "horror", hp: 110, atk: 38, spd: 29, form: "humanoid", species: "voldemort", skin: "#e8ecf2", hair: "#e8ecf2", primary: "#1a1a22", secondary: "#23232e", accent: "#3ecf5a", s1: ["アバダ・ケダブラ", 290, "dark"], s2: ["クルーシオ", 220, "horror"] });
}
export const DRACO_NAMES = ["ドラコ・マルフォイ", "ドラコ", "Draco Malfoy", "Draco"];
export function dracoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スリザリンの後継者", classId: "mage", elementId: "dark", subElementId: "wind", hp: 145, atk: 27, spd: 28, form: "humanoid", species: "draco", skin: "#ffe8e0", hair: "#e8e2d0", primary: "#1a3a2a", secondary: "#c0c8d4", accent: "#3ecf5a", s1: ["サーペンソーティア", 210, "dark"], s2: ["父上の威光", 170, "normal"] });
}
export const HAGRID_NAMES = ["ルビウス・ハグリッド", "ハグリッド", "Rubeus Hagrid", "Hagrid"];
export function hagridCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "森の番人", classId: "hero", elementId: "earth", subElementId: "battle", hp: 195, atk: 32, spd: 16, form: "humanoid", species: "hagrid", skin: "#e8b48c", hair: "#2a2018", primary: "#5d4037", secondary: "#3a2a1a", accent: "#f06292", s1: ["ヒッポグリフ突進", 230, "earth"], s2: ["傘の魔法", 190, "battle"] });
}
