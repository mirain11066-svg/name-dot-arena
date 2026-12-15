// @ts-nocheck
// ダンボール戦機
// カードデータ（作品別ファイル。旧 generate.ts L8201-L8302）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ダンボール戦機 -----------------------------------------------------------
// Fixed SP cards with generated full-card art in sprite.tsx FULL_CARD_ART.
export const BAN_NAMES = ["山野バン", "バン", "Ban Yamano", "Yamano Ban"];
export function banCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "LBXの勇者", classId: "hero", elementId: "battle", subElementId: "metal", hp: 155, atk: 28, spd: 30, form: "humanoid", species: "ban", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["アキレス操縦", 240, "battle"], s2: ["勇者の一撃", 220, "metal"] });
}
export const AMILBX_NAMES = ["川村アミ", "アミ", "Ami Kawamura", "Kawamura"];
export function amilbxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狙撃の少女", classId: "assassin", elementId: "metal", subElementId: "wind", hp: 150, atk: 26, spd: 29, form: "humanoid", species: "amilbx", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["パンドラ操縦", 230, "metal"], s2: ["狙撃の一手", 210, "battle"] });
}
export const KAZUYALBX_NAMES = ["青島カズヤ", "カズヤ", "Kazuya Aoshima", "Aoshima"];
export function kazuyalbxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "策士の少年", classId: "mage", elementId: "faker", subElementId: "metal", hp: 158, atk: 27, spd: 28, form: "humanoid", species: "kazuyalbx", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["トルーパー操縦", 230, "metal"], s2: ["策士の罠", 210, "faker"] });
}
export const RANLBX_NAMES = ["花咲ラン", "ラン", "Ran Hanasaki", "Hanasaki"];
export function ranlbxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "格闘少女", classId: "hero", elementId: "battle", subElementId: "flame", hp: 152, atk: 29, spd: 31, form: "humanoid", species: "ranlbx", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8542a", secondary: "#ffffff", accent: "#e8542a", s1: ["ミネルバ操縦", 240, "battle"], s2: ["格闘コンボ", 220, "battle"] });
}
export const SENDO_NAMES = ["仙道ダイキ", "ダイキ", "Daiki Sendo", "Sendo"];
export function sendoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "孤高の天才", classId: "mage", elementId: "dark", subElementId: "metal", hp: 165, atk: 30, spd: 28, form: "humanoid", species: "sendo", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ナイトメア操縦", 240, "dark"], s2: ["天才の読み", 220, "faker"] });
}
export const GOUDA_NAMES = ["郷田ハンゾウ", "ハンゾウ", "Hanzo Gouda", "Gouda"];
export function goudaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "力の戦士", classId: "hero", elementId: "battle", subElementId: "earth", hp: 175, atk: 31, spd: 22, form: "humanoid", species: "gouda", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["ブルド操縦", 240, "earth"], s2: ["力押し", 220, "battle"] });
}
export const ZAIZEN_NAMES = ["財前創介", "創介", "Sosuke Zaizen", "Zaizen"];
export function zaizenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "御曹司の戦士", classId: "hero", elementId: "metal", subElementId: "battle", hp: 160, atk: 28, spd: 27, form: "humanoid", species: "zaizen", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["ハンター操縦", 230, "metal"], s2: ["御曹司の意地", 210, "battle"] });
}
export const HIRO_NAMES = ["大空ヒロ", "ヒロ", "Hiro Oozora", "Oozora"];
export function hiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "予知の少年", classId: "mage", elementId: "faker", subElementId: "light", hp: 158, atk: 28, spd: 29, form: "humanoid", species: "hiro", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["ペルセウス操縦", 240, "metal"], s2: ["予知の回避", 220, "faker"] });
}
export const JESSICA_NAMES = ["ジェシカ・カイオス", "ジェシカ", "Jessica Kaios", "Jessica"];
export function jessicaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "NICSのエージェント", classId: "assassin", elementId: "metal", subElementId: "battle", hp: 160, atk: 29, spd: 30, form: "humanoid", species: "jessica", skin: "#ffe0d0", hair: "#2a2018", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["ジャンヌD操縦", 240, "metal"], s2: ["エージェント射撃", 220, "battle"] });
}
export const ASUKALBX_NAMES = ["古城アスカ", "アスカLBX", "Asuka Kojou", "Kojou Asuka"];
export function asukalbxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "野生の戦士", classId: "hero", elementId: "battle", subElementId: "wind", hp: 155, atk: 29, spd: 32, form: "humanoid", species: "asukalbx", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["ヴァンパイアキャット操縦", 230, "battle"], s2: ["野生の勘", 210, "wind"] });
}
export const KAIDOJIN_NAMES = ["海道ジン", "ジンLBX", "Jin Kaido", "Kaido Jin"];
export function kaidojinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "皇帝と呼ばれた男", classId: "hero", elementId: "metal", subElementId: "dark", hp: 168, atk: 32, spd: 29, form: "humanoid", species: "kaidojin", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["エンペラー操縦", 250, "metal"], s2: ["皇帝の威圧", 230, "dark"] });
}
export const YAGAMI_NAMES = ["八神英二", "英二", "Eiji Yagami", "Yagami"];
export function yagamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "探偵の戦士", classId: "mage", elementId: "faker", subElementId: "metal", hp: 170, atk: 29, spd: 26, form: "humanoid", species: "yagami", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["プロト・I操縦", 230, "metal"], s2: ["探偵の推理", 210, "faker"] });
}
export const JUNICHIRO_NAMES = ["山野淳一郎", "淳一郎", "Junichiro Yamano", "Yamano Junichiro"];
export function junichiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "LBXの開発者", classId: "mage", elementId: "metal", subElementId: "light", hp: 172, atk: 28, spd: 22, form: "humanoid", species: "junichiro", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["開発者の知識", 230, "metal"], s2: ["父の設計", 210, "light"] });
}
export const ACHILLES_NAMES = ["アキレス", "Achilles"];
export function achillesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白き騎士LBX", classId: "monster", elementId: "metal", subElementId: "battle", hp: 160, atk: 30, spd: 28, form: "beast", species: "achilles", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["必殺・ライトニングランス", 250, "metal"], s2: ["騎士の剣", 230, "battle"] });
}
export const ODINLBX_NAMES = ["オーディーン", "Odin"];
export function odinlbxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蒼き騎士LBX", classId: "monster", elementId: "metal", subElementId: "wind", hp: 162, atk: 31, spd: 29, form: "beast", species: "odinlbx", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["必殺・ジェットストライカー", 250, "metal"], s2: ["蒼き突撃", 230, "wind"] });
}
export const PANDORA_NAMES = ["パンドラ", "Pandora"];
export function pandoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "希望のLBX", classId: "monster", elementId: "metal", subElementId: "dark", hp: 155, atk: 29, spd: 30, form: "beast", species: "pandora", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["必殺・ダークバグ", 240, "dark"], s2: ["希望の刃", 220, "metal"] });
}
export const ELYSION_NAMES = ["エルシオン", "Elysion"];
export function elysionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "聖騎士LBX", classId: "monster", elementId: "metal", subElementId: "light", hp: 163, atk: 31, spd: 27, form: "beast", species: "elysion", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["必殺・聖剣", 250, "light"], s2: ["聖騎士の盾", 230, "metal"] });
}
export const MINERVA_NAMES = ["ミネルバ", "Minerva"];
export function minervaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅き格闘LBX", classId: "monster", elementId: "metal", subElementId: "flame", hp: 158, atk: 30, spd: 31, form: "beast", species: "minerva", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["必殺・烈火拳", 250, "flame"], s2: ["格闘連撃", 230, "battle"] });
}
export const JEANNED_NAMES = ["ジャンヌD", "Jeanne D"];
export function jeannedCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白き聖女LBX", classId: "monster", elementId: "metal", subElementId: "light", hp: 156, atk: 29, spd: 28, form: "beast", species: "jeanned", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["必殺・聖女の槍", 240, "light"], s2: ["白き祈り", 220, "lovely"] });
}
export const TRITON_NAMES = ["トリトーン", "Triton"];
export function tritonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海のLBX", classId: "monster", elementId: "metal", subElementId: "water", hp: 160, atk: 30, spd: 27, form: "beast", species: "triton", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["必殺・海神の槍", 240, "water"], s2: ["深海の突撃", 220, "metal"] });
}
export const PERSEUS_NAMES = ["ペルセウス", "Perseus"];
export function perseusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "英雄LBX", classId: "monster", elementId: "metal", subElementId: "battle", hp: 161, atk: 31, spd: 29, form: "beast", species: "perseus", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["必殺・英雄斬", 250, "battle"], s2: ["英雄の剣", 230, "metal"] });
}
export const ICARUS_NAMES = ["イカロス", "Icarus"];
export function icarusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空飛ぶLBX", classId: "monster", elementId: "metal", subElementId: "wind", hp: 158, atk: 29, spd: 32, form: "beast", species: "icarus", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["必殺・天空落とし", 240, "wind"], s2: ["翼の突撃", 220, "metal"] });
}
export const LUCIFERLBX_NAMES = ["ルシファー", "Lucifer"];
export function luciferlbxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "堕天使LBX", classId: "monster", elementId: "metal", subElementId: "dark", hp: 165, atk: 32, spd: 28, form: "beast", species: "luciferlbx", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["必殺・堕天の一撃", 250, "dark"], s2: ["堕天使の翼", 230, "dark"] });
}
export const EMPERORLBX_NAMES = ["ジ・エンペラー", "エンペラー", "The Emperor"];
export function emperorlbxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "皇帝LBX", classId: "monster", elementId: "metal", subElementId: "dark", hp: 168, atk: 33, spd: 26, form: "beast", species: "emperorlbx", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["必殺・皇帝の裁き", 260, "dark"], s2: ["皇帝の剣", 240, "metal"] });
}
export const ZENON_NAMES = ["ゼノン", "Zenon"];
export function zenonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強クラスのLBX", classId: "monster", elementId: "metal", subElementId: "battle", hp: 166, atk: 32, spd: 29, form: "beast", species: "zenon", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["必殺・ゼノンブレイク", 260, "metal"], s2: ["最強の連撃", 240, "battle"] });
}
