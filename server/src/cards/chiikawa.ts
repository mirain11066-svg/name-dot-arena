// @ts-nocheck
// ちいかわ
// カードデータ（作品別ファイル。旧 generate.ts L6994-L7031）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ちいかわ -----------------------------------------------------------
// Fixed SP cards (species keys chiikawa, hachiware, usagi,
// momonga, kurimanju, shisa, rakko, furuhonya) with generated
// full-card art in sprite.tsx FULL_CARD_ART. HP stays at or below
// 200, こうげき at or below 40 and skill power at or below 300.
export const CHIIKAWA_NAMES = ["ちいかわ", "Chiikawa"];
export function chiikawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さくてかわいいやつ", classId: "monster", elementId: "lovely", subElementId: "normal", hp: 120, atk: 20, spd: 25, form: "beast", species: "chiikawa", skin: "#ffffff", hair: "#ffffff", primary: "#ffffff", secondary: "#ffd7ec", accent: "#f49ac1", s1: ["さすまた突き", 190, "lovely"], s2: ["むちゃうまプリン", 150, "normal"] });
}
export const HACHIWARE_NAMES = ["ハチワレ", "Hachiware"];
export function hachiwareCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "朗らかな友達", classId: "monster", elementId: "water", subElementId: "lovely", hp: 128, atk: 22, spd: 26, form: "beast", species: "hachiware", skin: "#ffffff", hair: "#5a7ba6", primary: "#7aa2c9", secondary: "#ffffff", accent: "#f4c92f", s1: ["さすまた連撃", 200, "water"], s2: ["なんとかなれーっ！", 160, "lovely"] });
}
export const USAGI_NAMES = ["うさぎ", "Usagi"];
export function usagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハイテンションなうさぎ", classId: "monster", elementId: "flame", subElementId: "battle", hp: 135, atk: 27, spd: 36, form: "beast", species: "usagi", skin: "#f6e3a1", hair: "#f4c92f", primary: "#f6c945", secondary: "#fff6d8", accent: "#e8862a", s1: ["ウラヤハボウズ", 230, "flame"], s2: ["謎の踊り", 190, "battle"] });
}
export const MOMONGA_NAMES = ["モモンガ", "Momonga"];
export function momongaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "褒められたい飛膜", classId: "monster", elementId: "wind", subElementId: "faker", hp: 122, atk: 21, spd: 32, form: "beast", species: "momonga", skin: "#ffffff", hair: "#8fa8c8", primary: "#bcd2e8", secondary: "#ffffff", accent: "#ffd7ec", s1: ["グライドアタック", 195, "wind"], s2: ["褒めてアピール", 165, "faker"] });
}
export const KURIMANJU_NAMES = ["くりまんじゅう", "くりまんじゅう先輩", "Kurimanju"];
export function kurimanjuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "渋い先輩", classId: "monster", elementId: "earth", subElementId: "normal", hp: 140, atk: 24, spd: 18, form: "beast", species: "kurimanju", skin: "#a9743f", hair: "#7a4a21", primary: "#a9743f", secondary: "#e8c898", accent: "#5d3a1a", s1: ["ハーッの一杯", 185, "earth"], s2: ["先輩の貫禄", 170, "normal"] });
}
export const SHISA_NAMES = ["シーサー", "Shisa"];
export function shisaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ラーメンの鎧さん", classId: "monster", elementId: "flame", subElementId: "lovely", hp: 138, atk: 25, spd: 23, form: "beast", species: "shisa", skin: "#e8a34c", hair: "#e8862a", primary: "#e8862a", secondary: "#fff3d6", accent: "#d92b3a", s1: ["ラーメン熱波", 215, "flame"], s2: ["おもてなし", 175, "lovely"] });
}
export const RAKKO_NAMES = ["ラッコ", "ラッコ先生", "Rakko"];
export function rakkoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "憧れの勇者", classId: "monster", elementId: "water", subElementId: "battle", hp: 155, atk: 30, spd: 24, form: "beast", species: "rakko", skin: "#7a5a3a", hair: "#5d4037", primary: "#6d4c41", secondary: "#e8dcc8", accent: "#c0c8d4", s1: ["勇者の剣", 240, "battle"], s2: ["潮騒スラッシュ", 205, "water"] });
}
export const FURUHONYA_NAMES = ["古本屋", "カニちゃん", "Furuhonya"];
export function furuhonyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "恥ずかしがりなカニ", classId: "monster", elementId: "horror", subElementId: "lovely", hp: 118, atk: 19, spd: 22, form: "beast", species: "furuhonya", skin: "#e88a7a", hair: "#d95f4a", primary: "#e88a7a", secondary: "#fff0e6", accent: "#7a4a21", s1: ["ハサミチョキ", 180, "horror"], s2: ["古本の山", 155, "lovely"] });
}
