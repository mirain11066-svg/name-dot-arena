// @ts-nocheck
// 東京リベンジャーズ
// カードデータ（作品別ファイル。旧 generate.ts L28876-L28999）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 東京リベンジャーズ -------------------------------------------------------
// Fixed SP cards (30) with generated full-card art in sprite.tsx
// FULL_CARD_ART.
export const MIKEY_NAMES = ["佐野万次郎", "マイキー", "Manjiro Sano", "Mikey"];
export function mikeyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無敵のマイキー", classId: "hero", elementId: "battle", subElementId: "dark", hp: 170, atk: 34, spd: 34, form: "humanoid", species: "mikey", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["核弾頭キック", 280, "battle"], s2: ["総長の蹴り", 250, "battle"] });
}
export const DRAKEN_NAMES = ["龍宮寺堅", "ドラケン", "Ken Ryuguji", "Draken"];
export function drakenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "東京卍會副総長", classId: "hero", elementId: "battle", subElementId: "flame", hp: 180, atk: 33, spd: 28, form: "humanoid", species: "draken", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ドラケンの鉄拳", 260, "battle"], s2: ["怒りの一撃", 250, "battle"] });
}
export const TAKEMICHI_NAMES = ["花垣武道", "タケミチ", "Takemichi Hanagaki", "Takemichi"];
export function takemichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "泣き虫のヒーロー", classId: "hero", elementId: "brave", subElementId: "normal", hp: 160, atk: 26, spd: 26, form: "humanoid", species: "takemichi", skin: "#ffe0d0", hair: "#f4c92f", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["諦めない拳", 240, "battle"], s2: ["タイムリープ", 230, "faker"] });
}
export const BAJI_NAMES = ["場地圭介", "場地", "Keisuke Baji", "Baji"];
export function bajiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "壱番隊隊長", classId: "hero", elementId: "battle", subElementId: "flame", hp: 172, atk: 32, spd: 30, form: "humanoid", species: "baji", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["場地の乱打", 260, "battle"], s2: ["牙", 240, "battle"] });
}
export const CHIFUYU_NAMES = ["松野千冬", "千冬", "Chifuyu Matsuno", "Chifuyu"];
export function chifuyuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "壱番隊副隊長", classId: "hero", elementId: "battle", subElementId: "wind", hp: 165, atk: 29, spd: 31, form: "humanoid", species: "chifuyu", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["千冬の連携", 250, "battle"], s2: ["疾風キック", 240, "wind"] });
}
export const MITSUYA_NAMES = ["三ツ谷隆", "三ツ谷", "Takashi Mitsuya", "Mitsuya"];
export function mitsuyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "弐番隊隊長", classId: "hero", elementId: "battle", subElementId: "normal", hp: 168, atk: 30, spd: 28, form: "humanoid", species: "mitsuya", skin: "#ffe0d0", hair: "#b39ddb", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["三ツ谷の鉄拳", 250, "battle"], s2: ["兄貴の背中", 220, "normal"] });
}
export const PAHCHIN_NAMES = ["林田春樹", "パーちん", "Haruki Hayashida", "Pah-chin"];
export function pahchinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "参番隊隊長", classId: "hero", elementId: "battle", subElementId: "earth", hp: 175, atk: 32, spd: 24, form: "humanoid", species: "pahchin", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["パーちんの猛攻", 250, "battle"], s2: ["頭突き", 240, "battle"] });
}
export const PEHYAN_NAMES = ["林良平", "ペーやん", "Ryohei Hayashi", "Peh-yan"];
export function pehyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "参番隊副隊長", classId: "hero", elementId: "battle", subElementId: "earth", hp: 178, atk: 31, spd: 27, form: "humanoid", species: "pehyan", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ペーやんの怪力", 250, "battle"], s2: ["突進", 230, "battle"] });
}
export const SMILEY_NAMES = ["河田ナホヤ", "スマイリー", "Nahoya Kawata", "Smiley"];
export function smileyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "肆番隊隊長", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 165, atk: 30, spd: 31, form: "humanoid", species: "smiley", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["笑顔の鉄拳", 250, "battle"], s2: ["スマイリーキック", 240, "battle"] });
}
export const ANGRY_NAMES = ["河田ソウヤ", "アングリー", "Souya Kawata", "Angry"];
export function angryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "肆番隊副隊長", classId: "hero", elementId: "battle", subElementId: "dark", hp: 165, atk: 31, spd: 29, form: "humanoid", species: "angry", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["泣き虫の怒り", 260, "battle"], s2: ["アングリー連打", 250, "battle"] });
}
export const MUCHO_NAMES = ["武藤泰宏", "ムーチョ", "Yasuhiro Muto", "Mucho"];
export function muchoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伍番隊隊長", classId: "hero", elementId: "battle", subElementId: "earth", hp: 185, atk: 33, spd: 24, form: "humanoid", species: "mucho", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ムーチョの怪力", 260, "battle"], s2: ["柔道投げ", 240, "battle"] });
}
export const HANMA_NAMES = ["半間修二", "半間", "Shuji Hanma", "Hanma"];
export function hanmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死神", classId: "hero", elementId: "horror", subElementId: "battle", hp: 185, atk: 33, spd: 29, form: "humanoid", species: "hanma", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["半間の鉄拳", 260, "battle"], s2: ["ゾンビの打撃", 250, "battle"] });
}
export const KISAKI_NAMES = ["稀咲鉄太", "稀咲", "Tetta Kisaki", "Kisaki"];
export function kisakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "策士", classId: "hero", elementId: "dark", subElementId: "faker", hp: 168, atk: 28, spd: 27, form: "humanoid", species: "kisaki", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["策謀", 250, "faker"], s2: ["裏の顔", 240, "dark"] });
}
export const KAZUTORA_NAMES = ["羽宮一虎", "一虎", "Kazutora Hanemiya", "Kazutora"];
export function kazutoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "反逆者", classId: "hero", elementId: "dark", subElementId: "battle", hp: 172, atk: 31, spd: 30, form: "humanoid", species: "kazutora", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["一虎の凶刃", 260, "dark"], s2: ["狂気の連打", 250, "battle"] });
}
export const INUPI_NAMES = ["乾青宗", "イヌピー", "Seishu Inui", "Inupi"];
export function inupiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十代目黒龍総長", classId: "hero", elementId: "battle", subElementId: "wind", hp: 168, atk: 30, spd: 30, form: "humanoid", species: "inupi", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["イヌピーの鉄拳", 250, "battle"], s2: ["黒龍の誇り", 230, "battle"] });
}
export const KOKO_NAMES = ["九井一", "ココ", "Hajime Kokonoi", "Koko"];
export function kokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "金の亡者", classId: "hero", elementId: "dark", subElementId: "metal", hp: 168, atk: 28, spd: 28, form: "humanoid", species: "koko", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ココの策謀", 240, "faker"], s2: ["金の力", 230, "metal"] });
}
export const TAIJU_TR_NAMES = ["柴大寿", "大寿", "Taiju Shiba"];
export function taijuTrCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暴君", classId: "hero", elementId: "battle", subElementId: "dark", hp: 195, atk: 36, spd: 26, form: "humanoid", species: "taijutr", skin: "#ffe0d0", hair: "#26355e", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["大寿の暴力", 280, "battle"], s2: ["支配者の拳", 260, "battle"] });
}
export const HAKKAI_NAMES = ["柴八戒", "八戒", "Hakkai Shiba", "Hakkai"];
export function hakkaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "弐番隊副隊長", classId: "hero", elementId: "battle", subElementId: "water", hp: 172, atk: 29, spd: 28, form: "humanoid", species: "hakkai", skin: "#ffe0d0", hair: "#26355e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["八戒の鉄拳", 240, "battle"], s2: ["弟の意地", 230, "battle"] });
}
export const YUZUHA_NAMES = ["柴柚葉", "柚葉", "Yuzuha Shiba", "Yuzuha"];
export function yuzuhaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "柴家の長女", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 162, atk: 28, spd: 29, form: "humanoid", species: "yuzuha", skin: "#ffe0d0", hair: "#e8b48c", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["柚葉の蹴り", 240, "battle"], s2: ["守る覚悟", 230, "lovely"] });
}
export const IZANA_NAMES = ["黒川イザナ", "イザナ", "Izana Kurokawa", "Izana"];
export function izanaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天竺総長", classId: "hero", elementId: "dark", subElementId: "battle", hp: 172, atk: 33, spd: 32, form: "humanoid", species: "izana", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["イザナの蹴り", 270, "battle"], s2: ["孤独の王", 250, "dark"] });
}
export const KAKUCHO_NAMES = ["鶴蝶", "Kakucho"];
export function kakuchoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天竺四天王", classId: "hero", elementId: "battle", subElementId: "dark", hp: 180, atk: 32, spd: 28, form: "humanoid", species: "kakucho", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["鶴蝶の鉄拳", 260, "battle"], s2: ["王の右腕", 240, "battle"] });
}
export const RAN_NAMES = ["灰谷蘭", "Ran Haitani", "Ran"];
export function ranCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天竺四天王", classId: "hero", elementId: "battle", subElementId: "faker", hp: 175, atk: 31, spd: 30, form: "humanoid", species: "ran", skin: "#ffe0d0", hair: "#b39ddb", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["蘭の警棒", 250, "battle"], s2: ["兄弟の連携", 240, "battle"] });
}
export const RINDO_NAMES = ["灰谷竜胆", "竜胆", "Rindo Haitani", "Rindo"];
export function rindoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天竺四天王", classId: "hero", elementId: "battle", subElementId: "dark", hp: 172, atk: 31, spd: 30, form: "humanoid", species: "rindo", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["竜胆の関節技", 250, "battle"], s2: ["骨砕き", 260, "battle"] });
}
export const MOCCHI_NAMES = ["望月莞爾", "モッチー", "Kanji Mochizuki", "Mocchi"];
export function mocchiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天竺四天王", classId: "hero", elementId: "battle", subElementId: "earth", hp: 185, atk: 32, spd: 25, form: "humanoid", species: "mocchi", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["モッチーの怪力", 260, "battle"], s2: ["突進", 240, "battle"] });
}
export const SHION_TR_NAMES = ["斑目獅音", "獅音", "Shion Madarame"];
export function shionTrCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天竺四天王", classId: "hero", elementId: "battle", subElementId: "flame", hp: 178, atk: 30, spd: 27, form: "humanoid", species: "shiontr", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["獅音の鉄拳", 250, "battle"], s2: ["元黒龍の意地", 230, "battle"] });
}
export const SHINICHIRO_NAMES = ["佐野真一郎", "真一郎", "Shinichiro Sano", "Shinichiro"];
export function shinichiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "初代黒龍総長", classId: "hero", elementId: "brave", subElementId: "battle", hp: 178, atk: 32, spd: 29, form: "humanoid", species: "shinichiro", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["真一郎の鉄拳", 250, "battle"], s2: ["伝説の背中", 240, "brave"] });
}
export const EMMA_NAMES = ["佐野エマ", "エマ", "Emma Sano", "Emma"];
export function emmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マイキーの妹", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 158, atk: 22, spd: 26, form: "humanoid", species: "emma", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["エマの応援", 200, "lovely"], s2: ["お守り", 190, "light"] });
}
export const HINA_TR_NAMES = ["橘日向", "Hinata Tachibana"];
export function hinaTrCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヒロイン", classId: "hero", elementId: "lovely", subElementId: "light", hp: 158, atk: 23, spd: 25, form: "humanoid", species: "hinatr", skin: "#ffe0d0", hair: "#e8b48c", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ヒナの平手打ち", 230, "lovely"], s2: ["支える笑顔", 60, "light"] });
}
export const NAOTO_NAMES = ["橘直人", "直人", "Naoto Tachibana", "Naoto"];
export function naotoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トリガー", classId: "hero", elementId: "normal", subElementId: "faker", hp: 172, atk: 24, spd: 27, form: "humanoid", species: "naoto", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["握手のトリガー", 220, "faker"], s2: ["刑事の直感", 200, "normal"] });
}
export const AKKUN_NAMES = ["千堂敦", "アッくん", "Atsushi Sendo", "Akku"];
export function akkunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "溝中五人衆リーダー", classId: "hero", elementId: "battle", subElementId: "flame", hp: 168, atk: 27, spd: 27, form: "humanoid", species: "akkun", skin: "#ffe0d0", hair: "#c03a2a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["アッくんの鉄拳", 240, "battle"], s2: ["親友の覚悟", 230, "flame"] });
}
