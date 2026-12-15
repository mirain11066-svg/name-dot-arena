// @ts-nocheck
// 転生したらスライムだった件
// カードデータ（作品別ファイル。旧 generate.ts L7737-L7778）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 転生したらスライムだった件 -------------------------------------------
// Fixed SP cards with generated full-card art in sprite.tsx FULL_CARD_ART.
export const RIMURU_NAMES = ["リムル・テンペスト", "リムル", "Rimuru Tempest", "Rimuru"];
export function rimuruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔王にして王", classId: "mage", elementId: "faker", subElementId: "water", hp: 130, atk: 33, spd: 30, form: "humanoid", species: "rimuru", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["捕食者", 260, "faker"], s2: ["黒稲妻", 240, "thunder"] });
}
export const MILIM_NAMES = ["ミリム・ナーヴァ", "ミリム", "Milim Nava", "Milim"];
export function milimCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破壊の暴君", classId: "monster", elementId: "dragon", subElementId: "battle", hp: 180, atk: 36, spd: 34, form: "beast", species: "milim", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["竜星拡散爆", 270, "dragon"], s2: ["ミリムパンチ", 240, "battle"] });
}
export const SHUNA_NAMES = ["シュナ", "Shuna"];
export function shunaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼人の巫女", classId: "mage", elementId: "light", subElementId: "lovely", hp: 150, atk: 27, spd: 24, form: "humanoid", species: "shuna", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["神聖魔法", 240, "light"], s2: ["巫女の祈り", 200, "lovely"] });
}
export const SHION_NAMES = ["シオン", "Shion"];
export function shionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "豪快な秘書", classId: "hero", elementId: "battle", subElementId: "dark", hp: 170, atk: 33, spd: 26, form: "humanoid", species: "shion", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["剛力の大太刀", 250, "battle"], s2: ["料理の恐怖", 200, "horror"] });
}
export const BENIMARU_NAMES = ["ベニマル", "Benimaru"];
export function benimaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼人の侍大将", classId: "swordsman", elementId: "flame", subElementId: "battle", hp: 175, atk: 34, spd: 29, form: "humanoid", species: "benimaru", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["黒炎獄", 260, "flame"], s2: ["紅蓮の太刀", 240, "battle"] });
}
export const SOUEI_NAMES = ["ソウエイ", "Souei"];
export function soueiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の忍者", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 165, atk: 30, spd: 35, form: "humanoid", species: "souei", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["影分身斬", 250, "dark"], s2: ["糸縛り", 210, "faker"] });
}
export const HAKUROU_NAMES = ["ハクロウ", "Hakurou"];
export function hakurouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣鬼の老師", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 160, atk: 31, spd: 28, form: "humanoid", species: "hakurou", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["朧流・居合", 250, "battle"], s2: ["剣鬼の指導", 210, "wind"] });
}
export const RANGA_NAMES = ["ランガ", "Ranga"];
export function rangaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "牙狼族の長", classId: "monster", elementId: "thunder", subElementId: "wind", hp: 165, atk: 30, spd: 36, form: "beast", species: "ranga", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["黒雷嵐", 250, "thunder"], s2: ["牙狼の遠吠え", 210, "wind"] });
}
export const GOBUTA_NAMES = ["ゴブタ", "Gobuta"];
export function gobutaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才ゴブリン", classId: "monster", elementId: "battle", subElementId: "normal", hp: 140, atk: 25, spd: 28, form: "beast", species: "gobuta", skin: "#ffe0d0", hair: "#2a2018", primary: "#3ecf5a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["ゴブタキック", 220, "battle"], s2: ["天才のひらめき", 200, "faker"] });
}
export const VELDORA_NAMES = ["ヴェルドラ・テンペスト", "ヴェルドラ", "Veldora Tempest", "Veldora"];
export function veldoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暴風竜", classId: "monster", elementId: "dragon", subElementId: "thunder", hp: 195, atk: 37, spd: 27, form: "dragon", species: "veldora", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["黒稲妻嵐", 270, "dragon"], s2: ["暴風竜の咆哮", 250, "thunder"] });
}
