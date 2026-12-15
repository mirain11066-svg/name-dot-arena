// @ts-nocheck
// 妖怪ウォッチ
// カードデータ（作品別ファイル。旧 generate.ts L8303-L8501）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 妖怪ウォッチ -------------------------------------------------------------
// Fixed SP cards with generated full-card art in sprite.tsx FULL_CARD_ART.
export const KOMASAN_NAMES = ["コマさん", "Komasan"];
export function komasanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "田舎育ちの狛犬", classId: "monster", elementId: "ice", subElementId: "lovely", hp: 130, atk: 24, spd: 24, form: "beast", species: "komasan", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["ヒョーイ！アタック", 220, "ice"], s2: ["田舎の勇気", 200, "lovely"] });
}
export const KOMAJIRO_NAMES = ["コマじろう", "Komajiro"];
export function komajiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "兄想いの狛犬", classId: "monster", elementId: "thunder", subElementId: "lovely", hp: 128, atk: 23, spd: 25, form: "beast", species: "komajiro", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["雷アタック", 220, "thunder"], s2: ["兄への憧れ", 200, "lovely"] });
}
export const USAPYON_NAMES = ["USAピョン", "Usapyon"];
export function usapyonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙のウサギ妖怪", classId: "monster", elementId: "metal", subElementId: "battle", hp: 135, atk: 26, spd: 28, form: "beast", species: "usapyon", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["レーザー銃", 230, "metal"], s2: ["インベーダーモード", 240, "dark"] });
}
export const MERAMELION_NAMES = ["メラメライオン", "Meramelion"];
export function meramelionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎のライオン", classId: "monster", elementId: "flame", subElementId: "battle", hp: 160, atk: 30, spd: 26, form: "beast", species: "meramelion", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8542a", secondary: "#ffffff", accent: "#e8542a", s1: ["メラメラ炎", 240, "flame"], s2: ["燃える鬣", 220, "flame"] });
}
export const OROCHIYW_NAMES = ["オロチ", "Orochi"];
export function orochiywCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の忍者妖怪", classId: "monster", elementId: "dark", subElementId: "wind", hp: 165, atk: 31, spd: 32, form: "beast", species: "orochiyw", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["影縫い", 240, "dark"], s2: ["八岐の連撃", 230, "dark"] });
}
export const KYUBI_NAMES = ["キュウビ", "Kyubi"];
export function kyubiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "九尾の狐", classId: "monster", elementId: "flame", subElementId: "faker", hp: 160, atk: 30, spd: 29, form: "beast", species: "kyubi", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["九尾の炎", 250, "flame"], s2: ["狐火の舞", 230, "flame"] });
}
export const FUBUKIHIME_NAMES = ["ふぶき姫", "Fubuki-hime"];
export function fubukihimeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雪のプリンセス", classId: "mage", elementId: "ice", subElementId: "lovely", hp: 150, atk: 28, spd: 25, form: "humanoid", species: "fubukihime", skin: "#ffe0d0", hair: "#2a2018", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["吹雪の舞", 240, "ice"], s2: ["雪のプリンセス", 220, "lovely"] });
}
export const NAMAHAGE_NAMES = ["なまはげ", "Namahage"];
export function namahageCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼の妖怪", classId: "monster", elementId: "horror", subElementId: "battle", hp: 165, atk: 30, spd: 22, form: "beast", species: "namahage", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["泣く子はいねがー", 240, "horror"], s2: ["包丁の一振り", 220, "battle"] });
}
export const TSUCHIGUMO_NAMES = ["土蜘蛛", "Tsuchigumo"];
export function tsuchigumoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地の蜘蛛妖怪", classId: "monster", elementId: "earth", subElementId: "dark", hp: 160, atk: 29, spd: 24, form: "beast", species: "tsuchigumo", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["地蜘蛛の糸", 230, "earth"], s2: ["毒牙", 220, "dark"] });
}
export const SHUTENDOJI_NAMES = ["酒呑童子", "Shuten-doji"];
export function shutendojiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼の頭領", classId: "monster", elementId: "dark", subElementId: "flame", hp: 175, atk: 33, spd: 24, form: "beast", species: "shutendoji", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["鬼の酒宴", 250, "dark"], s2: ["頭領の一撃", 240, "flame"] });
}
export const BAKUROBAA_NAMES = ["バクロ婆", "Bakurobaa"];
export function bakurobaaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "占い婆の妖怪", classId: "mage", elementId: "faker", subElementId: "dark", hp: 140, atk: 25, spd: 22, form: "humanoid", species: "bakurobaa", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["本音バクロ", 230, "faker"], s2: ["占いの一言", 200, "dark"] });
}
export const HIKIKOUMORI_NAMES = ["ヒキコウモリ", "Hikikoumori"];
export function hikikoumoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "引きこもりコウモリ", classId: "monster", elementId: "dark", subElementId: "wind", hp: 135, atk: 24, spd: 30, form: "beast", species: "hikikoumori", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["引きこもりダッシュ", 220, "dark"], s2: ["超音波", 210, "wind"] });
}
export const ROKUROKUBI_NAMES = ["ろくろ首", "Rokurokubi"];
export function rokurokubiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "首の長い妖怪", classId: "monster", elementId: "horror", subElementId: "normal", hp: 150, atk: 25, spd: 24, form: "humanoid", species: "rokurokubi", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["首伸ばし", 230, "horror"], s2: ["夜の散歩", 200, "normal"] });
}
export const KARAKASA_NAMES = ["から傘お化け", "Karakasa"];
export function karakasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "傘のお化け", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 145, atk: 25, spd: 27, form: "beast", species: "karakasa", skin: "#ffe0d0", hair: "#2a2018", primary: "#f06292", secondary: "#ffffff", accent: "#f06292", s1: ["傘の舞", 220, "wind"], s2: ["びっくり舌", 200, "lovely"] });
}
export const HITOTSUME_NAMES = ["一つ目小僧", "Hitotsume-kozo"];
export function hitotsumeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一つ目の小僧", classId: "monster", elementId: "normal", subElementId: "lovely", hp: 130, atk: 22, spd: 26, form: "beast", species: "hitotsume", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["一つ目ビーム", 210, "normal"], s2: ["豆腐アタック", 190, "lovely"] });
}
export const TOHOHOGISU_NAMES = ["トホホギス", "Tohohogisu"];
export function tohohogisuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不幸を呼ぶ鳥", classId: "monster", elementId: "dark", subElementId: "wind", hp: 140, atk: 24, spd: 28, form: "beast", species: "tohohogisu", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["トホホの歌", 220, "dark"], s2: ["不幸の羽ばたき", 200, "wind"] });
}
export const WAKAMEKUN_NAMES = ["ワカメくん", "Wakame-kun"];
export function wakamekunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海藻の妖怪", classId: "monster", elementId: "water", subElementId: "lovely", hp: 125, atk: 20, spd: 24, form: "beast", species: "wakamekun", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["ワカメダンス", 200, "water"], s2: ["海の恵み", 190, "lovely"] });
}
export const KONBUSAN_NAMES = ["コンブさん", "Konbu-san"];
export function konbusanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "昆布の妖怪", classId: "monster", elementId: "water", subElementId: "earth", hp: 130, atk: 21, spd: 22, form: "beast", species: "konbusan", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["コンブの知恵", 200, "water"], s2: ["出汁の力", 190, "earth"] });
}
export const MEKABUCHAN_NAMES = ["メカブちゃん", "Mekabu-chan"];
export function mekabuchanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "芽かぶの妖怪", classId: "monster", elementId: "water", subElementId: "lovely", hp: 122, atk: 19, spd: 25, form: "beast", species: "mekabuchan", skin: "#ffe0d0", hair: "#2a2018", primary: "#3ecf5a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["メカブダンス", 195, "water"], s2: ["海の元気", 185, "lovely"] });
}
export const HIMOJII_NAMES = ["ひも爺", "Himojii"];
export function himojiiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空腹の老人妖怪", classId: "monster", elementId: "normal", subElementId: "earth", hp: 135, atk: 21, spd: 20, form: "humanoid", species: "himojii", skin: "#ffe0d0", hair: "#2a2018", primary: "#c89a62", secondary: "#ffffff", accent: "#c89a62", s1: ["ひもじい叫び", 200, "normal"], s2: ["空腹パワー", 190, "earth"] });
}
export const MUDAZUKAI_NAMES = ["ムダヅカイ", "Mudazukai"];
export function mudazukaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無駄遣いの妖怪", classId: "monster", elementId: "faker", subElementId: "normal", hp: 140, atk: 23, spd: 24, form: "beast", species: "mudazukai", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["浪費アタック", 210, "faker"], s2: ["札束の舞", 200, "normal"] });
}
export const GURERURIN_NAMES = ["グレるりん", "Gurerurin"];
export function gurerurinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "グレる妖怪", classId: "monster", elementId: "dark", subElementId: "battle", hp: 145, atk: 25, spd: 26, form: "beast", species: "gurerurin", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["グレるパンチ", 220, "dark"], s2: ["反抗の一撃", 210, "battle"] });
}
export const NOGAPPA_NAMES = ["ノガッパ", "Nogappa"];
export function nogappaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "河童の妖怪", classId: "monster", elementId: "water", subElementId: "wind", hp: 140, atk: 24, spd: 27, form: "beast", species: "nogappa", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["水かけ", 220, "water"], s2: ["皿の力", 200, "wind"] });
}
export const ATSUGARURU_NAMES = ["あつガルル", "Atsugaruru"];
export function atsugaruruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暑がり狼", classId: "monster", elementId: "flame", subElementId: "battle", hp: 150, atk: 27, spd: 29, form: "beast", species: "atsugaruru", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8542a", secondary: "#ffffff", accent: "#e8542a", s1: ["熱波アタック", 230, "flame"], s2: ["暑がりの遠吠え", 210, "flame"] });
}
export const SAMUGARI_NAMES = ["さむガリ", "Samugari"];
export function samugariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "寒がりな妖怪", classId: "monster", elementId: "ice", subElementId: "battle", hp: 148, atk: 26, spd: 28, form: "beast", species: "samugari", skin: "#ffe0d0", hair: "#2a2018", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["寒波アタック", 230, "ice"], s2: ["震えパンチ", 210, "battle"] });
}
export const GABUNYAN_NAMES = ["ガブニャン", "Gabunyan"];
export function gabunyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "噛みつき猫", classId: "monster", elementId: "battle", subElementId: "dark", hp: 135, atk: 26, spd: 30, form: "beast", species: "gabunyan", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["ガブガブ噛み", 230, "battle"], s2: ["肉球パンチ", 210, "battle"] });
}
export const ROBONYAN_NAMES = ["ロボニャン", "Robonyan"];
export function robonyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロボット猫", classId: "monster", elementId: "metal", subElementId: "battle", hp: 145, atk: 28, spd: 24, form: "beast", species: "robonyan", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["ロケットパンチ", 240, "metal"], s2: ["ロボの力", 220, "metal"] });
}
export const BUSHINYAN_NAMES = ["ブシニャン", "Bushinyan"];
export function bushinyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "武士猫", classId: "monster", elementId: "battle", subElementId: "metal", hp: 150, atk: 29, spd: 27, form: "beast", species: "bushinyan", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["居合斬り", 240, "battle"], s2: ["武士道", 220, "metal"] });
}
export const SHISHIKOMA_NAMES = ["ししコマ", "Shishikoma"];
export function shishikomaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "獅子の狛犬", classId: "monster", elementId: "battle", subElementId: "flame", hp: 155, atk: 29, spd: 25, form: "beast", species: "shishikoma", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["獅子の一撃", 240, "battle"], s2: ["狛犬の威厳", 220, "earth"] });
}
export const HANAKOSAN_NAMES = ["花子さん", "Hanako-san"];
export function hanakosanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トイレの花子さん", classId: "monster", elementId: "horror", subElementId: "dark", hp: 140, atk: 25, spd: 26, form: "humanoid", species: "hanakosan", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["トイレの呼び声", 230, "horror"], s2: ["赤いスカート", 210, "dark"] });
}
export const ENMA_NAMES = ["エンマ大王", "Enma"];
export function enmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "閻魔大王", classId: "mage", elementId: "dark", subElementId: "light", hp: 180, atk: 35, spd: 26, form: "humanoid", species: "enma", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["閻魔の裁き", 270, "dark"], s2: ["大王の一喝", 240, "battle"] });
}
export const NURARIHYON_NAMES = ["ぬらりひょん", "Nurarihyon"];
export function nurarihyonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖怪の総大将", classId: "mage", elementId: "dark", subElementId: "faker", hp: 170, atk: 32, spd: 24, form: "humanoid", species: "nurarihyon", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["総大将の威厳", 260, "dark"], s2: ["すり抜け", 230, "faker"] });
}
export const KABUKIROID_NAMES = ["カブキロイド", "Kabukiroid"];
export function kabukiroidCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歌舞伎ロボ", classId: "monster", elementId: "metal", subElementId: "battle", hp: 160, atk: 29, spd: 26, form: "beast", species: "kabukiroid", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["見得斬り", 240, "battle"], s2: ["歌舞伎ダンス", 220, "metal"] });
}
export const DARKNYAN_NAMES = ["ダークニャン", "Darknyan"];
export function darknyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の猫ヒーロー", classId: "monster", elementId: "dark", subElementId: "battle", hp: 140, atk: 27, spd: 31, form: "beast", species: "darknyan", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ダークパンチ", 240, "dark"], s2: ["闇夜の疾走", 220, "dark"] });
}
export const GOLDNYAN_NAMES = ["ゴルニャン", "Goldnyan"];
export function goldnyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黄金の猫", classId: "monster", elementId: "metal", subElementId: "lovely", hp: 138, atk: 25, spd: 25, form: "beast", species: "goldnyan", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["黄金パンチ", 230, "metal"], s2: ["キラキラ肉球", 210, "lovely"] });
}
export const SAPPHIRNYAN_NAMES = ["サファイニャン", "Sapphirnyan"];
export function sapphirnyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サファイアの猫", classId: "monster", elementId: "water", subElementId: "lovely", hp: 136, atk: 24, spd: 26, form: "beast", species: "sapphirnyan", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["サファイアパンチ", 225, "water"], s2: ["宝石の輝き", 205, "lovely"] });
}
export const RUBINYAN_NAMES = ["ルビニャン", "Rubinyan"];
export function rubinyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ルビーの猫", classId: "monster", elementId: "flame", subElementId: "lovely", hp: 136, atk: 24, spd: 26, form: "beast", species: "rubinyan", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ルビーパンチ", 225, "flame"], s2: ["宝石の輝き", 205, "lovely"] });
}
export const EMERALDNYAN_NAMES = ["エメラルニャン", "Emeraldnyan"];
export function emeraldnyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エメラルドの猫", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 136, atk: 24, spd: 26, form: "beast", species: "emeraldnyan", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["エメラルドパンチ", 225, "wind"], s2: ["宝石の輝き", 205, "lovely"] });
}
export const TOPANYAN_NAMES = ["トパニャン", "Topanyan"];
export function topanyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トパーズの猫", classId: "monster", elementId: "thunder", subElementId: "lovely", hp: 136, atk: 24, spd: 26, form: "beast", species: "topanyan", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["トパーズパンチ", 225, "thunder"], s2: ["宝石の輝き", 205, "lovely"] });
}
export const DIAMONDNYAN_NAMES = ["ダイヤニャン", "Diamondnyan"];
export function diamondnyanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ダイヤの猫", classId: "monster", elementId: "ice", subElementId: "lovely", hp: 140, atk: 26, spd: 27, form: "beast", species: "diamondnyan", skin: "#ffe0d0", hair: "#2a2018", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["ダイヤパンチ", 235, "ice"], s2: ["宝石の輝き", 215, "lovely"] });
}
export const INAHO_NAMES = ["未空イナホ", "イナホ", "Inaho Misora", "Inaho"];
export function inahoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "UFOガールの探偵", classId: "hero", elementId: "faker", subElementId: "wind", hp: 142, atk: 24, spd: 28, form: "humanoid", species: "inaho", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["USAピョン召喚", 230, "faker"], s2: ["探偵の推理", 200, "wind"] });
}
export const FUMICHAN_NAMES = ["フミちゃん", "文花", "Fumika Kodama", "Fumi"];
export function fumichanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クラスのアイドル", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 140, atk: 22, spd: 25, form: "humanoid", species: "fumichan", skin: "#ffe0d0", hair: "#2a2018", primary: "#f06292", secondary: "#ffffff", accent: "#f06292", s1: ["アイドルスマイル", 210, "lovely"], s2: ["文花の応援", 190, "normal"] });
}
export const KUMAYW_NAMES = ["クマ", "熊島五郎", "Goro Kumashima"];
export function kumaywCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガキ大将", classId: "hero", elementId: "battle", subElementId: "earth", hp: 165, atk: 29, spd: 22, form: "humanoid", species: "kumayw", skin: "#ffe0d0", hair: "#2a2018", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["ガキ大将パンチ", 230, "battle"], s2: ["クマの一撃", 210, "earth"] });
}
export const KANCHI_NAMES = ["カンチ", "今田干治", "Kanchi"];
export function kanchiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "耳の大きい少年", classId: "hero", elementId: "normal", subElementId: "faker", hp: 148, atk: 23, spd: 25, form: "humanoid", species: "kanchi", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["地獄耳", 210, "faker"], s2: ["カンチのツッコミ", 190, "normal"] });
}
export const MERAMERA_NAMES = ["メラメラの妖怪ウォッチ", "メラメラ"];
export function merameraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "燃える闘志", classId: "monster", elementId: "flame", subElementId: "battle", hp: 150, atk: 28, spd: 27, form: "beast", species: "meramera", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8542a", secondary: "#ffffff", accent: "#e8542a", s1: ["闘志の炎", 235, "flame"], s2: ["メラメラパワー", 215, "flame"] });
}
export const POKAPOKA_NAMES = ["ポカポカの妖怪", "ポカポカ"];
export function pokapokaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暖かい妖怪", classId: "monster", elementId: "lovely", subElementId: "flame", hp: 138, atk: 22, spd: 23, form: "beast", species: "pokapoka", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["ポカポカ抱擁", 210, "lovely"], s2: ["暖かビーム", 195, "flame"] });
}
export const IRAIRA_NAMES = ["イライラの妖怪", "イライラ"];
export function irairaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "苛立つ妖怪", classId: "monster", elementId: "thunder", subElementId: "dark", hp: 142, atk: 25, spd: 27, form: "beast", species: "iraira", skin: "#ffe0d0", hair: "#2a2018", primary: "#9a7bff", secondary: "#ffffff", accent: "#9a7bff", s1: ["イライラ放電", 225, "thunder"], s2: ["苛立ちパンチ", 205, "dark"] });
}
export const GAMAN_NAMES = ["ガマンの妖怪", "ガマン"];
export function gamanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍耐の妖怪", classId: "monster", elementId: "earth", subElementId: "normal", hp: 155, atk: 26, spd: 20, form: "beast", species: "gaman", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["我慢の構え", 220, "earth"], s2: ["耐える力", 200, "normal"] });
}
export const KANPOKU_NAMES = ["センポクカンポク", "カンポク"];
export function kanpokuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "漢方の妖怪", classId: "mage", elementId: "earth", subElementId: "lovely", hp: 145, atk: 24, spd: 23, form: "humanoid", species: "kanpoku", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["漢方パワー", 220, "earth"], s2: ["薬草の香り", 200, "lovely"] });
}
