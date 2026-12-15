// @ts-nocheck
// 名探偵コナン
// カードデータ（作品別ファイル。旧 generate.ts L8981-L9043）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 名探偵コナン -------------------------------------------------------
// Fixed SP cards with generated full-card art in sprite.tsx FULL_CARD_ART.
// HP stays at or below 200, atk at or below 40, skill power at or below 300.
export const CONAN_NAMES = ["江戸川コナン", "コナン", "Edogawa Conan", "Conan Edogawa"];
export function conanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "見た目は子供、頭脳は大人", classId: "hero", elementId: "brave", subElementId: "light", hp: 150, atk: 28, spd: 30, form: "humanoid", species: "conan", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["キック力増強シューズ", 240, "battle"], s2: ["麻酔銃", 200, "normal"] });
}
export const SHINICHI_NAMES = ["工藤新一", "新一", "Shinichi Kudo", "Kudo Shinichi"];
export function shinichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "平成のホームズ", classId: "hero", elementId: "brave", subElementId: "light", hp: 165, atk: 30, spd: 32, form: "humanoid", species: "shinichi", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["推理の一閃", 250, "brave"], s2: ["サッカーボール蹴撃", 220, "battle"] });
}
export const MORIRAN_NAMES = ["毛利蘭", "蘭", "Ran Mori", "Mori Ran"];
export function moriranCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空手の女王", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 160, atk: 32, spd: 28, form: "humanoid", species: "moriran", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["空手・回し蹴り", 250, "battle"], s2: ["蘭の鉄拳", 210, "battle"] });
}
export const KOGORO_NAMES = ["毛利小五郎", "小五郎", "Kogoro Mori", "Mori Kogoro"];
export function kogoroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眠りの小五郎", classId: "hero", elementId: "normal", subElementId: "battle", hp: 155, atk: 26, spd: 18, form: "humanoid", species: "kogoro", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["眠りの推理", 230, "normal"], s2: ["柔道一本背負い", 200, "battle"] });
}
export const HAIBARA_NAMES = ["灰原哀", "哀", "Ai Haibara", "Haibara Ai", "宮野志保"];
export function haibaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷静な科学者", classId: "mage", elementId: "ice", subElementId: "dark", hp: 135, atk: 27, spd: 24, form: "humanoid", species: "haibara", skin: "#ffe0d0", hair: "#2a2018", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["冷徹な分析", 230, "ice"], s2: ["APTXの知識", 190, "dark"] });
}
export const AGASA_NAMES = ["阿笠博士", "博士", "Dr. Agasa", "Hiroshi Agasa"];
export function agasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "発明家の博士", classId: "mage", elementId: "metal", subElementId: "thunder", hp: 170, atk: 24, spd: 15, form: "humanoid", species: "agasa", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["発明品ラッシュ", 220, "metal"], s2: ["蝶ネクタイ型変声機", 180, "thunder"] });
}
export const HEIJI_NAMES = ["服部平次", "平次", "Heiji Hattori", "Hattori Heiji"];
export function heijiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "西の高校生探偵", classId: "hero", elementId: "brave", subElementId: "battle", hp: 168, atk: 31, spd: 31, form: "humanoid", species: "heiji", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["剣道一閃", 240, "battle"], s2: ["関西の推理", 210, "brave"] });
}
export const KAZUHA_NAMES = ["遠山和葉", "和葉", "Kazuha Toyama", "Toyama Kazuha"];
export function kazuhaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "合気道の達人", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 150, atk: 28, spd: 27, form: "humanoid", species: "kazuha", skin: "#ffe0d0", hair: "#2a2018", primary: "#f06292", secondary: "#ffffff", accent: "#f06292", s1: ["合気道投げ", 230, "wind"], s2: ["お守りの力", 180, "lovely"] });
}
export const KAITOKID_NAMES = ["怪盗キッド", "キッド", "キッド様", "Kaito Kid", "怪盗1412号"];
export function kaitokidCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月下の奇術師", classId: "assassin", elementId: "wind", subElementId: "faker", hp: 160, atk: 29, spd: 36, form: "humanoid", species: "kaitokid", skin: "#ffe0d0", hair: "#2a2018", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["トランプ銃", 230, "wind"], s2: ["マジックショー", 250, "faker"] });
}
export const AMURO_NAMES = ["安室透", "安室", "バーボン", "Toru Amuro", "Amuro Toru", "降谷零"];
export function amuroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トリプルフェイス", classId: "hero", elementId: "light", subElementId: "dark", hp: 170, atk: 33, spd: 33, form: "humanoid", species: "amuro", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["公安の狙撃", 250, "battle"], s2: ["トリプルフェイス", 220, "faker"] });
}
export const AKAI_NAMES = ["赤井秀一", "赤井", "ライ", "Shuichi Akai", "Akai Shuichi", "諸星大"];
export function akaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "FBIの狙撃手", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 175, atk: 34, spd: 29, form: "humanoid", species: "akai", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["長距離狙撃", 270, "dark"], s2: ["銀の弾丸", 240, "battle"] });
}
export const SERA_NAMES = ["世良真純", "世良", "Masumi Sera", "Sera Masumi"];
export function seraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "女子高生探偵", classId: "hero", elementId: "battle", subElementId: "wind", hp: 155, atk: 30, spd: 34, form: "humanoid", species: "sera", skin: "#ffe0d0", hair: "#2a2018", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["ジークンドー", 245, "battle"], s2: ["バイクアクション", 210, "wind"] });
}
export const SONOKO_NAMES = ["鈴木園子", "園子", "Sonoko Suzuki", "Suzuki Sonoko"];
export function sonokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鈴木財閥の令嬢", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 140, atk: 23, spd: 22, form: "humanoid", species: "sonoko", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["令嬢の財力", 210, "lovely"], s2: ["推理クイーン", 190, "normal"] });
}
export const GIN_NAMES = ["ジン", "Gin"];
export function ginCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒ずくめの組織の幹部", classId: "assassin", elementId: "dark", subElementId: "horror", hp: 180, atk: 35, spd: 26, form: "humanoid", species: "gin", skin: "#ffe0d0", hair: "#2a2018", primary: "#1a1a22", secondary: "#ffffff", accent: "#1a1a22", s1: ["冷酷な銃撃", 260, "dark"], s2: ["組織の威圧", 220, "horror"] });
}
export const VERMOUTH_NAMES = ["ベルモット", "Vermouth", "クリス・ヴィンヤード"];
export function vermouthCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "千の顔を持つ魔女", classId: "mage", elementId: "faker", subElementId: "dark", hp: 165, atk: 31, spd: 28, form: "humanoid", species: "vermouth", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["変装の魔術", 250, "faker"], s2: ["秘密の微笑み", 210, "dark"] });
}
