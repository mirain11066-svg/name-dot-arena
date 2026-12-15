// @ts-nocheck
// VIVANT
// カードデータ（作品別ファイル。旧 generate.ts L7070-L7106）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- VIVANT -------------------------------------------------------------
// Fixed SP cards (species keys nogi, nozaki, drum, beki, nokoru,
// jamine, kurosu, shinjo) with generated full-card art in
// sprite.tsx FULL_CARD_ART.
export const NOGI_NAMES = ["乃木憂助", "乃木", "憂助", "Yusuke Nogi", "Nogi"];
export function nogiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "別班の男", classId: "hero", elementId: "normal", subElementId: "battle", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "nogi", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#3a3f4a", accent: "#c0c8d4", s1: ["別班の格闘術", 240, "battle"], s2: ["二重スパイの策謀", 210, "faker"] });
}
export const NOZAKI_NAMES = ["野崎守", "野崎", "Mamoru Nozaki", "Nozaki"];
export function nozakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "公安の刑事", classId: "hero", elementId: "battle", subElementId: "normal", hp: 165, atk: 29, spd: 23, form: "humanoid", species: "nozaki", skin: "#e8b48c", hair: "#5a5a5a", primary: "#4a3a2a", secondary: "#6b5a4a", accent: "#7cc7ff", s1: ["刑事の直感", 220, "battle"], s2: ["執念の追跡", 200, "normal"] });
}
export const DRUM_NAMES = ["ドラム", "Drum"];
export function drumCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "頼れる運転手", classId: "hero", elementId: "earth", subElementId: "lovely", hp: 170, atk: 27, spd: 20, form: "humanoid", species: "drum", skin: "#e8b48c", hair: "#2a2018", primary: "#d92b3a", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["砂漠ドライブ", 210, "earth"], s2: ["翻訳アプリ", 170, "lovely"] });
}
export const BEKI_NAMES = ["ベキ", "べき", "ノゴーン・ベキ", "のごーん・べき", "Beki"];
export function bekiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テントの指導者", classId: "hero", elementId: "dark", subElementId: "battle", hp: 180, atk: 34, spd: 24, form: "humanoid", species: "beki", skin: "#e8b48c", hair: "#2a2018", primary: "#1a1a22", secondary: "#23232e", accent: "#d92b3a", s1: ["指導者の号令", 250, "battle"], s2: ["砂漠の制圧", 230, "dark"] });
}
export const NOKORU_NAMES = ["ノコル", "Nokoru"];
export function nokoruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テントのNo.2", classId: "hero", elementId: "dark", subElementId: "thunder", hp: 160, atk: 31, spd: 30, form: "humanoid", species: "nokoru", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#2a2f3a", accent: "#7cc7ff", s1: ["ハッキング", 230, "thunder"], s2: ["忠誠の一撃", 220, "dark"] });
}
export const JAMINE_NAMES = ["ジャミーン", "Jamine"];
export function jamineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "草原の少女", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 130, atk: 22, spd: 27, form: "humanoid", species: "jamine", skin: "#e8b48c", hair: "#2a2018", primary: "#d94f8d", secondary: "#f4c92f", accent: "#ffffff", s1: ["草原の歌", 190, "lovely"], s2: ["希望の祈り", 170, "light"] });
}
export const KUROSU_NAMES = ["黒須駿", "黒須", "Shun Kurosu", "Kurosu"];
export function kurosuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "若き別班員", classId: "hero", elementId: "battle", subElementId: "thunder", hp: 155, atk: 29, spd: 32, form: "humanoid", species: "kurosu", skin: "#f2c79b", hair: "#1a1a22", primary: "#1a1a22", secondary: "#23232e", accent: "#7cc7ff", s1: ["別班の連携", 235, "battle"], s2: ["電光の判断", 210, "thunder"] });
}
export const SHINJO_NAMES = ["新庄浩太郎", "新庄", "Kotaro Shinjo", "Shinjo"];
export function shinjoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真っ直ぐな警部補", classId: "hero", elementId: "normal", subElementId: "battle", hp: 150, atk: 26, spd: 25, form: "humanoid", species: "shinjo", skin: "#f2c79b", hair: "#1a1a22", primary: "#2a3a5e", secondary: "#ffffff", accent: "#d92b3a", s1: ["正義の捜査", 210, "normal"], s2: ["熱血アタック", 200, "battle"] });
}
