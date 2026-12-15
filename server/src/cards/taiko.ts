// @ts-nocheck
// 太鼓の達人
// カードデータ（作品別ファイル。旧 generate.ts L27795-L27919）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 太鼓の達人 -------------------------------------------------------------
// Fixed SP cards (30). Rhythm-themed skills with the same
// variety rule: ranged calls, all-target finales, a heal and
// plenty of mid-power flavour.
export const DONTYAN_NAMES = ["どんちゃん", "和田どん", "Don-chan"];
export function dontyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お祭り太鼓", classId: "hero", elementId: "battle", subElementId: "light", hp: 150, atk: 27, spd: 30, form: "humanoid", species: "dontyan", skin: "#ffe0d0", hair: "#f47a2a", primary: "#f47a2a", secondary: "#ffffff", accent: "#2a4d9b", s1: ["ドンドコ太鼓", 240, "battle"], s2: ["おまつり回復", 170, "light"], d2: "お祭りの力で味方1人のHPを回復する" });
}
export const KATTYAN_NAMES = ["かっちゃん", "和田かつ", "Katsu-chan"];
export function kattyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青い相棒太鼓", classId: "hero", elementId: "battle", subElementId: "wind", hp: 145, atk: 26, spd: 31, form: "humanoid", species: "kattyan", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f47a2a", s1: ["カッコイイ太鼓", 230, "battle"], s2: ["連打ラッシュ", 100, "wind"], d2: "嵐のような連打で敵全体を攻撃する" });
}
export const WADADON_NAMES = ["わだどん", "Wadadon"];
export function wadadonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魂の太鼓打ち", classId: "hero", elementId: "battle", subElementId: "flame", hp: 160, atk: 29, spd: 28, form: "humanoid", species: "wadadon", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["和田太鼓", 250, "battle"], s2: ["魂の連打", 260, "battle"] });
}
export const DONKO_NAMES = ["どん子", "Donko"];
export function donkoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太鼓の女の子", classId: "hero", elementId: "lovely", subElementId: "light", hp: 135, atk: 24, spd: 30, form: "humanoid", species: "donko", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#d92b3a", s1: ["どん子アタック", 210, "lovely"], s2: ["おうえんリズム", 200, "lovely"], d2: "応援のリズムを遠くまで響かせる遠距離攻撃" });
}
export const YOMOGIMARU_NAMES = ["よもぎまる", "Yomogimaru"];
export function yomogimaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "よもぎの忍者", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 140, atk: 25, spd: 29, form: "humanoid", species: "yomogimaru", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#7ed07e", s1: ["よもぎパンチ", 220, "wind"], s2: ["草餅", 150, "lovely"] });
}
export const SUZUDON_NAMES = ["すずどん", "Suzudon"];
export function suzudonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鈴の太鼓", classId: "hero", elementId: "light", subElementId: "lovely", hp: 130, atk: 23, spd: 32, form: "humanoid", species: "suzudon", skin: "#ffe0d0", hair: "#f4c92f", primary: "#f4c92f", secondary: "#ffffff", accent: "#d92b3a", s1: ["鈴の音", 210, "light"], s2: ["すずダンス", 200, "lovely"], d1: "鈴の音色を響かせる遠距離攻撃" });
}
export const KONTA_NAMES = ["コン太", "Konta"];
export function kontaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "きつね太鼓", classId: "monster", elementId: "wind", subElementId: "battle", hp: 125, atk: 22, spd: 33, form: "beast", species: "konta", skin: "#ffe0d0", hair: "#f47a2a", primary: "#f47a2a", secondary: "#ffffff", accent: "#ffffff", s1: ["コン太ダッシュ", 220, "wind"], s2: ["きつね太鼓", 210, "battle"] });
}
export const TAMAKI_NAMES = ["たまき（太鼓の達人）", "たまき", "Tamaki"];
export function tamakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お祭り娘", classId: "hero", elementId: "light", subElementId: "lovely", hp: 128, atk: 22, spd: 30, form: "humanoid", species: "tamaki", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f2a0b5", s1: ["たまきビーム", 230, "light"], s2: ["お祭りダンス", 200, "lovely"], d1: "光のビームを放つ遠距離攻撃" });
}
export const SORAMARU_NAMES = ["そらまる", "Soramaru"];
export function soramaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空飛ぶ太鼓", classId: "hero", elementId: "wind", subElementId: "light", hp: 132, atk: 23, spd: 31, form: "humanoid", species: "soramaru", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#7cc7ff", secondary: "#ffffff", accent: "#ffffff", s1: ["空太鼓", 220, "wind"], s2: ["羽ばたき", 200, "wind"] });
}
export const OTOHIME_NAMES = ["おとひめ", "Otohime"];
export function otohimeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜宮の姫", classId: "mage", elementId: "lovely", subElementId: "water", hp: 148, atk: 25, spd: 27, form: "humanoid", species: "otohime", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#b39ddb", secondary: "#ffffff", accent: "#f4c92f", s1: ["乙姫の舞", 230, "lovely"], s2: ["竜宮の宝", 240, "water"] });
}
export const ROBODON_NAMES = ["ロボどん", "Robodon"];
export function robodonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロボット太鼓", classId: "monster", elementId: "metal", subElementId: "battle", hp: 175, atk: 30, spd: 24, form: "robot", species: "robodon", skin: "#ffe0d0", hair: "#8a9aab", primary: "#8a9aab", secondary: "#ffffff", accent: "#d92b3a", s1: ["ロケットパンチ", 260, "battle"], s2: ["たいこビーム", 240, "metal"], d2: "ビームを放つ遠距離攻撃" });
}
export const MECADON_NAMES = ["メカどん", "Mecadon"];
export function mecadonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "メカ太鼓", classId: "monster", elementId: "metal", subElementId: "thunder", hp: 170, atk: 29, spd: 25, form: "robot", species: "mecadon", skin: "#ffe0d0", hair: "#3a3f4a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#f4c92f", s1: ["メカアーム", 250, "metal"], s2: ["電磁パルス", 240, "thunder"], d2: "電磁波を放つ遠距離攻撃" });
}
export const HAKASEDON_NAMES = ["博士どん", "Hakasedon"];
export function hakasedonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太鼓博士", classId: "mage", elementId: "faker", subElementId: "metal", hp: 140, atk: 24, spd: 26, form: "humanoid", species: "hakasedon", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#ffffff", secondary: "#ffffff", accent: "#2a4d9b", s1: ["実験フラスコ", 230, "faker"], s2: ["発明太鼓", 220, "metal"], d1: "フラスコを投げる遠距離攻撃" });
}
export const NINJADON_NAMES = ["ニンジャどん", "Ninjadon"];
export function ninjadonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍者太鼓", classId: "hero", elementId: "wind", subElementId: "faker", hp: 150, atk: 28, spd: 34, form: "humanoid", species: "ninjadon", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["手裏剣", 250, "wind"], s2: ["分身太鼓", 240, "faker"], d1: "手裏剣を投げる遠距離攻撃" });
}
export const SAMURAIDON_NAMES = ["サムライどん", "Samuraidon"];
export function samuraidonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "侍太鼓", classId: "swordsman", elementId: "battle", subElementId: "lovely", hp: 165, atk: 31, spd: 27, form: "humanoid", species: "samuraidon", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f2a0b5", s1: ["居合太鼓", 270, "battle"], s2: ["桜吹雪", 100, "lovely"], d2: "桜の花びらで敵全体を攻撃する" });
}
export const ONIGIRIDON_NAMES = ["おにぎりどん", "Onigiridon"];
export function onigiridonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "おにぎり太鼓", classId: "monster", elementId: "normal", subElementId: "battle", hp: 155, atk: 26, spd: 26, form: "humanoid", species: "onigiridon", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#ffffff", accent: "#23232e", s1: ["おにぎりラッシュ", 100, "normal"], s2: ["梅干しパンチ", 220, "battle"], d1: "おにぎりを投げつける全体攻撃" });
}
export const TAIYAKIDON_NAMES = ["たい焼きどん", "Taiyakidon"];
export function taiyakidonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "たい焼き太鼓", classId: "monster", elementId: "flame", subElementId: "lovely", hp: 138, atk: 24, spd: 28, form: "fish", species: "taiyakidon", skin: "#ffe0d0", hair: "#c98a4a", primary: "#c98a4a", secondary: "#ffffff", accent: "#d92b3a", s1: ["あんこビーム", 220, "flame"], s2: ["たい焼きアタック", 210, "battle"], d1: "あんこのビームを放つ遠距離攻撃" });
}
export const KAMEDON_NAMES = ["かめどん", "Kamedon"];
export function kamedonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "のんびり亀太鼓", classId: "monster", elementId: "earth", subElementId: "water", hp: 180, atk: 27, spd: 20, form: "beast", species: "kamedon", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#f4c92f", s1: ["甲羅タックル", 250, "earth"], s2: ["みずしぶき", 220, "water"] });
}
export const PENGINDON_NAMES = ["ぺんぎんどん", "Pengindon"];
export function pengindonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ペンギン太鼓", classId: "monster", elementId: "ice", subElementId: "water", hp: 142, atk: 25, spd: 29, form: "bird", species: "pengindon", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["氷太鼓", 240, "ice"], s2: ["スライディング", 220, "water"] });
}
export const UNADON_NAMES = ["うなどん", "Unadon"];
export function unadonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "うなぎ太鼓", classId: "monster", elementId: "water", subElementId: "flame", hp: 136, atk: 24, spd: 30, form: "fish", species: "unadon", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#3a2a1a", secondary: "#ffffff", accent: "#f47a2a", s1: ["うなぎダッシュ", 230, "water"], s2: ["蒲焼きパンチ", 220, "flame"] });
}
export const BACHIO_NAMES = ["バチお先生", "Bachio Sensei"];
export function bachioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バチの先生", classId: "hero", elementId: "battle", subElementId: "light", hp: 158, atk: 28, spd: 27, form: "humanoid", species: "bachio", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#f4c92f", s1: ["バチさばき", 260, "battle"], s2: ["応援太鼓", 210, "light"], d2: "応援の太鼓を響かせる遠距離攻撃" });
}
export const MEIJINDON_NAMES = ["名人どん", "Meijindon"];
export function meijindonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太鼓名人", classId: "hero", elementId: "battle", subElementId: "light", hp: 168, atk: 32, spd: 29, form: "humanoid", species: "meijindon", skin: "#ffe0d0", hair: "#f4c92f", primary: "#f4c92f", secondary: "#ffffff", accent: "#d92b3a", s1: ["フルコンボだドン", 110, "battle"], s2: ["鬼連打", 270, "battle"], d1: "フルコンボの連打で敵全体を攻撃する" });
}
export const ONIDON_NAMES = ["おにどん", "Onidon"];
export function onidonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼太鼓", classId: "monster", elementId: "battle", subElementId: "thunder", hp: 185, atk: 33, spd: 26, form: "humanoid", species: "onidon", skin: "#ffe0d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["鬼の金棒", 280, "battle"], s2: ["雷太鼓", 250, "thunder"], d2: "雷を呼ぶ遠距離攻撃" });
}
export const YUKIDON_NAMES = ["ゆきどん", "Yukidon"];
export function yukidonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雪太鼓", classId: "monster", elementId: "ice", subElementId: "lovely", hp: 134, atk: 23, spd: 28, form: "humanoid", species: "yukidon", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["雪玉太鼓", 220, "ice"], s2: ["かまくら", 180, "ice"] });
}
export const SAKURADON_NAMES = ["さくらどん", "Sakuradon"];
export function sakuradonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桜太鼓", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 146, atk: 25, spd: 30, form: "humanoid", species: "sakuradon", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#ffffff", s1: ["桜太鼓", 240, "lovely"], s2: ["花吹雪", 230, "lovely"], d2: "花びらを舞わせる遠距離攻撃" });
}
export const MATSURIDON_NAMES = ["まつりどん", "Matsuridon"];
export function matsuridonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "祭り太鼓", classId: "hero", elementId: "flame", subElementId: "battle", hp: 152, atk: 27, spd: 29, form: "humanoid", species: "matsuridon", skin: "#ffe0d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["祭り太鼓", 250, "flame"], s2: ["神輿ラッシュ", 240, "battle"] });
}
export const KINGYODON_NAMES = ["金魚どん", "Kingyodon"];
export function kingyodonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "金魚太鼓", classId: "monster", elementId: "water", subElementId: "lovely", hp: 122, atk: 21, spd: 31, form: "fish", species: "kingyodon", skin: "#ffe0d0", hair: "#f47a2a", primary: "#f47a2a", secondary: "#ffffff", accent: "#d92b3a", s1: ["金魚すくい", 200, "water"], s2: ["水玉ダンス", 210, "water"] });
}
export const KABUTODON_NAMES = ["カブトどん", "Kabutodon"];
export function kabutodonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カブトムシ太鼓", classId: "monster", elementId: "earth", subElementId: "battle", hp: 172, atk: 30, spd: 24, form: "beast", species: "kabutodon", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#3a2a1a", secondary: "#ffffff", accent: "#d92b3a", s1: ["カブト割り", 260, "earth"], s2: ["角アタック", 240, "battle"] });
}
export const KUWAGATADON_NAMES = ["クワガタどん", "Kuwagatadon"];
export function kuwagatadonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クワガタ太鼓", classId: "monster", elementId: "battle", subElementId: "dark", hp: 166, atk: 29, spd: 26, form: "beast", species: "kuwagatadon", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#c03a2a", s1: ["ハサミギリ", 250, "battle"], s2: ["夏祭りの夜", 210, "dark"] });
}
export const TENGUDON_NAMES = ["テングどん", "Tengudon"];
export function tengudonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天狗太鼓", classId: "monster", elementId: "wind", subElementId: "battle", hp: 158, atk: 28, spd: 32, form: "humanoid", species: "tengudon", skin: "#ffe0d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#2e7d5b", s1: ["天狗の羽団扇", 110, "wind"], s2: ["高下駄キック", 230, "battle"], d1: "羽団扇の突風で敵全体を攻撃する" });
}
