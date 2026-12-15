// @ts-nocheck
// ハンターハンター追加（+50）
// カードデータ（作品別ファイル。旧 generate.ts L26734-L26938）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ハンターハンター追加（+50） ------------------------------------------------
// Fifty more fixed SP cards (the series now totals 149 here,
// 150 with ゴン), each with generated full-card art in
// FULL_CARD_ART.
export const MITOHXH_NAMES = ["ミト・フリークス", "ミト", "Mito Freecss", "Mito"];
export function mitohxhCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クジラ島の母", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 140, atk: 20, spd: 22, form: "humanoid", species: "mitohxh", skin: "#ffe0d0", hair: "#c8542a", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["母の平手打ち", 200, "normal"], s2: ["故郷の味", 180, "lovely"] });
}
export const DWUN_NAMES = ["ドゥーン", "Dwun"];
export function dwunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "GI制作者", classId: "mage", elementId: "wind", subElementId: "metal", hp: 155, atk: 26, spd: 24, form: "humanoid", species: "dwun", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["磁力", 220, "wind"], s2: ["ゲームマスターの権限", 210, "metal"] });
}
export const LIST_NAMES = ["リスト", "List"];
export function listCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "GI制作者", classId: "mage", elementId: "water", subElementId: "faker", hp: 155, atk: 26, spd: 25, form: "humanoid", species: "list", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["呪文カード解析", 220, "faker"], s2: ["同行", 200, "water"] });
}
export const ELENA_NAMES = ["エレナ", "Elena"];
export function elenaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "GIの受付", classId: "mage", elementId: "light", subElementId: "normal", hp: 145, atk: 23, spd: 26, form: "humanoid", species: "elena", skin: "#ffe0d0", hair: "#e8b48c", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["ゲーム案内", 200, "light"], s2: ["リーブ", 190, "normal"] });
}
export const ETA_NAMES = ["イータ", "Eta"];
export function etaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "GIの案内人", classId: "mage", elementId: "light", subElementId: "wind", hp: 145, atk: 23, spd: 27, form: "humanoid", species: "eta", skin: "#ffe0d0", hair: "#3a2a4a", primary: "#7a5aa0", secondary: "#ffffff", accent: "#7a5aa0", s1: ["通信案内", 200, "light"], s2: ["転送", 190, "wind"] });
}
export const BATTERA_NAMES = ["バッテラ", "Battera"];
export function batteraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大富豪", classId: "trainer", elementId: "normal", subElementId: "metal", hp: 160, atk: 21, spd: 18, form: "humanoid", species: "battera", skin: "#ffe0d0", hair: "#8a8a8a", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["莫大な報酬", 230, "metal"], s2: ["クリアへの執念", 200, "normal"] });
}
export const NICKES_NAMES = ["ニッケス", "Nickes"];
export function nickesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "GIプレイヤー", classId: "hero", elementId: "battle", subElementId: "normal", hp: 160, atk: 27, spd: 24, form: "humanoid", species: "nickes", skin: "#ffe0d0", hair: "#2a2018", primary: "#3a5a7a", secondary: "#ffffff", accent: "#3a5a7a", s1: ["統率パンチ", 220, "battle"], s2: ["交渉", 190, "normal"] });
}
export const PUHAT_NAMES = ["プーハット", "Puhat"];
export function puhatCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "GIプレイヤー", classId: "hero", elementId: "earth", subElementId: "battle", hp: 165, atk: 27, spd: 23, form: "humanoid", species: "puhat", skin: "#d8a878", hair: "#1a1a22", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["力任せの一撃", 230, "earth"], s2: ["崖登り", 190, "battle"] });
}
export const TSUBONE_NAMES = ["ツボネ", "Tsubone"];
export function tsuboneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾルディック執事長", classId: "hero", elementId: "battle", subElementId: "dark", hp: 175, atk: 31, spd: 30, form: "humanoid", species: "tsubone", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["執事の鉄拳", 250, "battle"], s2: ["乗り物変身", 230, "metal"] });
}
export const AMANE_NAMES = ["アマネ", "Amane"];
export function amaneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "執事見習い", classId: "hero", elementId: "wind", subElementId: "battle", hp: 150, atk: 26, spd: 31, form: "humanoid", species: "amane", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["執事の蹴り", 220, "wind"], s2: ["忠誠の一撃", 210, "battle"] });
}
export const BODORO_NAMES = ["ボドロ", "Bodoro"];
export function bodoroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "老練の武道家", classId: "hero", elementId: "battle", subElementId: "earth", hp: 170, atk: 29, spd: 24, form: "humanoid", species: "bodoro", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["武道家の型", 240, "battle"], s2: ["老練の拳", 220, "earth"] });
}
export const GERETA_NAMES = ["ゲレタ", "Gereta"];
export function geretaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "吹き矢の狙撃手", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 150, atk: 28, spd: 26, form: "humanoid", species: "gereta", skin: "#d8a878", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["毒の吹き矢", 230, "dark"], s2: ["スナイプ", 210, "metal"] });
}
export const COCCO_NAMES = ["コッコ", "Cocco"];
export function coccoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天空闘技場の実況", classId: "trainer", elementId: "lovely", subElementId: "normal", hp: 135, atk: 19, spd: 25, form: "humanoid", species: "cocco", skin: "#ffe0d0", hair: "#e8862a", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["実況ボルテージ", 200, "lovely"], s2: ["マイクアタック", 180, "normal"] });
}
export const SQUALA_NAMES = ["スクワラ", "Squala"];
export function squalaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "犬使いの組員", classId: "hero", elementId: "battle", subElementId: "dark", hp: 158, atk: 27, spd: 25, form: "humanoid", species: "squala", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["番犬突撃", 230, "battle"], s2: ["犬の嗅覚", 190, "dark"] });
}
export const ZENJI_NAMES = ["ゼンジ", "Zenji"];
export function zenjiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マフィア幹部", classId: "monster", elementId: "dark", subElementId: "battle", hp: 165, atk: 27, spd: 21, form: "humanoid", species: "zenji", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["幹部の威圧", 220, "dark"], s2: ["裏社会の拳", 210, "battle"] });
}
export const YAMAINU_NAMES = ["ヤマイヌ", "病犬", "Rabid Dog"];
export function yamainuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陰獣・病犬", classId: "monster", elementId: "dark", subElementId: "battle", hp: 168, atk: 30, spd: 27, form: "humanoid", species: "yamainu", skin: "#d8a878", hair: "#6b4a2a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["狂犬の牙", 240, "dark"], s2: ["噛み千切り", 230, "battle"] });
}
export const MIMIZU_NAMES = ["ミミズ", "Worm"];
export function mimizuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陰獣・ミミズ", classId: "monster", elementId: "dark", subElementId: "earth", hp: 160, atk: 27, spd: 22, form: "humanoid", species: "mimizu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#4a2a3a", secondary: "#ffffff", accent: "#4a2a3a", s1: ["地中潜行", 230, "earth"], s2: ["地底の襲撃", 220, "dark"] });
}
export const YAMAARASHI_NAMES = ["ヤマアラシ", "Porcupine"];
export function yamaarashiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陰獣・山嵐", classId: "monster", elementId: "dark", subElementId: "metal", hp: 162, atk: 28, spd: 24, form: "humanoid", species: "yamaarashi", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["針の嵐", 240, "metal"], s2: ["トゲトゲボディ", 210, "dark"] });
}
export const HIRU_NAMES = ["ヒル", "Leech"];
export function hiruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陰獣・蛭", classId: "monster", elementId: "dark", subElementId: "horror", hp: 158, atk: 26, spd: 23, form: "humanoid", species: "hiru", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2a3a2a", secondary: "#ffffff", accent: "#2a3a2a", s1: ["医療用ヒル", 230, "horror"], s2: ["吸血", 210, "dark"] });
}
export const FUKUROU_NAMES = ["フクロウ", "Owl"];
export function fukurouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陰獣・梟", classId: "monster", elementId: "dark", subElementId: "wind", hp: 155, atk: 27, spd: 29, form: "humanoid", species: "fukurou", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["梟の急襲", 240, "wind"], s2: ["妖怪布", 220, "faker"] });
}
export const PEGGY_NAMES = ["ペギー", "Peggy"];
export function peggyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キメラアントの分析官", classId: "monster", elementId: "horror", subElementId: "dark", hp: 150, atk: 24, spd: 22, form: "beast", species: "peggy", skin: "#bcd2e8", hair: "#bcd2e8", primary: "#3a5a7a", secondary: "#ffffff", accent: "#3a5a7a", s1: ["解剖分析", 210, "horror"], s2: ["アントの爪", 200, "dark"] });
}
export const BROVUDA_NAMES = ["ブロヴーダ", "Brovuda"];
export function brovudaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロブスターアント", classId: "monster", elementId: "water", subElementId: "battle", hp: 168, atk: 29, spd: 25, form: "beast", species: "brovuda", skin: "#e8542a", hair: "#e8542a", primary: "#c03a2a", secondary: "#ffffff", accent: "#c03a2a", s1: ["ロブスタークロー", 240, "water"], s2: ["尾の連打", 220, "battle"] });
}
export const FLUTTER_NAMES = ["フラッター", "Flutter"];
export function flutterCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トンボアント", classId: "monster", elementId: "wind", subElementId: "faker", hp: 148, atk: 25, spd: 33, form: "beast", species: "flutter", skin: "#7cc7ff", hair: "#7cc7ff", primary: "#2a7ab0", secondary: "#ffffff", accent: "#2a7ab0", s1: ["偵察飛行", 210, "wind"], s2: ["衛星中継", 190, "faker"] });
}
export const YUNJU_NAMES = ["ユンジュ", "Yunju"];
export function yunjuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "残虐なアント", classId: "monster", elementId: "horror", subElementId: "battle", hp: 170, atk: 30, spd: 24, form: "beast", species: "yunju", skin: "#8a9a5b", hair: "#8a9a5b", primary: "#4a5a2a", secondary: "#ffffff", accent: "#4a5a2a", s1: ["残虐な爪", 240, "horror"], s2: ["人間狩り", 220, "battle"] });
}
export const KOALAANT_NAMES = ["コアラ", "Koala"];
export function koalaantCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "贖罪のアント", classId: "monster", elementId: "dark", subElementId: "battle", hp: 160, atk: 28, spd: 26, form: "beast", species: "koalaant", skin: "#b8b8b8", hair: "#b8b8b8", primary: "#5a5a6a", secondary: "#ffffff", accent: "#5a5a6a", s1: ["狙撃", 240, "dark"], s2: ["贖罪の一撃", 220, "battle"] });
}
export const SHIMANO_NAMES = ["シマヌ", "Shimano"];
export function shimanoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ワブルの世話係", classId: "trainer", elementId: "normal", subElementId: "lovely", hp: 138, atk: 20, spd: 24, form: "humanoid", species: "shimano", skin: "#ffe0d0", hair: "#2a2018", primary: "#7a5aa0", secondary: "#ffffff", accent: "#7a5aa0", s1: ["世話係の機転", 200, "normal"], s2: ["王子のお守り", 180, "lovely"] });
}
export const TSUBEPPA_NAMES = ["ツベッパ", "Tsubeppa"];
export function tsubeppaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第5王子", classId: "mage", elementId: "faker", subElementId: "dark", hp: 155, atk: 26, spd: 24, form: "humanoid", species: "tsubeppa", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["念獣の毒", 230, "faker"], s2: ["科学者の策謀", 210, "dark"] });
}
export const TYSON_NAMES = ["タイソン", "Tyson"];
export function tysonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第6王子", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 150, atk: 23, spd: 23, form: "humanoid", species: "tyson", skin: "#ffe0d0", hair: "#e8b48c", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["タイソン教の布教", 210, "lovely"], s2: ["信者の祈り", 190, "faker"] });
}
export const LUZURUS_NAMES = ["ルズールス", "Luzurus"];
export function luzurusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第7王子", classId: "monster", elementId: "dark", subElementId: "horror", hp: 158, atk: 26, spd: 24, form: "humanoid", species: "luzurus", skin: "#d8a878", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["麻薬王の威圧", 220, "dark"], s2: ["念獣の幻覚", 230, "horror"] });
}
export const SALESALE_NAMES = ["サレサレ", "Sale-sale"];
export function salesaleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第8王子", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 152, atk: 24, spd: 25, form: "humanoid", species: "salesale", skin: "#d8a878", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["宴の舞い", 210, "lovely"], s2: ["念獣の香り", 200, "wind"] });
}
export const MOMOZE_NAMES = ["モモゼ", "Momoze"];
export function momozeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第12王子", classId: "mage", elementId: "faker", subElementId: "dark", hp: 142, atk: 22, spd: 23, form: "humanoid", species: "momoze", skin: "#ffe0d0", hair: "#1a1a22", primary: "#4a2a3a", secondary: "#ffffff", accent: "#4a2a3a", s1: ["念獣の質問", 220, "faker"], s2: ["操りの糸", 200, "dark"] });
}
export const MARAYAM_NAMES = ["マラヤム", "Marayam"];
export function marayamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第13王子", classId: "hero", elementId: "normal", subElementId: "faker", hp: 140, atk: 20, spd: 21, form: "humanoid", species: "marayam", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#7a5aa0", secondary: "#ffffff", accent: "#7a5aa0", s1: ["結界の部屋", 200, "faker"], s2: ["王子の意地", 180, "normal"] });
}
export const WOBLE_NAMES = ["ワブル", "Woble"];
export function wobleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第14王子", classId: "hero", elementId: "lovely", subElementId: "light", hp: 120, atk: 15, spd: 18, form: "humanoid", species: "woble", skin: "#ffe0d0", hair: "#2a2018", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["念獣の守り", 190, "light"], s2: ["赤子の泣き声", 170, "lovely"] });
}
export const OITO_NAMES = ["オイト", "Oito"];
export function oitoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第8王妃", classId: "trainer", elementId: "normal", subElementId: "brave", hp: 138, atk: 20, spd: 23, form: "humanoid", species: "oito", skin: "#ffe0d0", hair: "#1a1a22", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["母の決意", 210, "brave"], s2: ["護衛の連携", 190, "normal"] });
}
export const SAIYU_NAMES = ["サイユウ", "Saiyu"];
export function saiyuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十二支ん・申", classId: "hero", elementId: "battle", subElementId: "faker", hp: 168, atk: 30, spd: 31, form: "humanoid", species: "saiyu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["三猿の念獣", 250, "battle"], s2: ["目隠しの一撃", 220, "faker"] });
}
export const CLUCK_NAMES = ["クルック", "Cluck"];
export function cluckCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十二支ん・酉", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 150, atk: 25, spd: 28, form: "humanoid", species: "cluck", skin: "#ffe0d0", hair: "#3ecf5a", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["鳥の伝令", 220, "wind"], s2: ["薬草の知識", 190, "lovely"] });
}
export const MAHA_NAMES = ["マハ・ゾルディック", "マハ", "Maha Zoldyck"];
export function mahaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾルディック曾祖父", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 165, atk: 32, spd: 30, form: "humanoid", species: "maha", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["最古の暗殺術", 260, "dark"], s2: ["曾祖父の一撃", 240, "battle"] });
}
export const NANIKA_NAMES = ["ナニカ", "Nanika"];
export function nanikaCard(name: string): GeneratedCard {
  return { ...extraFixedCard(name, { epithet: "願いを叶える妹", classId: "monster", elementId: "dark", subElementId: "lovely", hp: 770, atk: 20, spd: 35, form: "humanoid", species: "nanika", skin: "#f2f2f2", hair: "#1a1a22", primary: "#f2a0b5", secondary: "#2e7d32", accent: "#d92b3a", s1: ["破壊", 200, "dark"], s2: ["お願い", 300, "lovely"], d1: "触れたものを壊してしまう、近距離の一撃。", d2: "おねだりカウントが3のときだけ使える強力な回復。使ったあと眠りに落ち、次のターンは行動できない。", ab: ["おねだり", "ターン開始時、ランダムな相手1体におねだりする。そのターン相手が行動すると「断った」扱いで最大HPの1/4のダメージを受け、行動しなければ「応えた」扱いでカウントが1増える。カウントが3になると「お願い」が使える。"] }), rarity: "splr" };
}
export const BIZEFF_NAMES = ["ビゼフ", "Bizeff"];
export function bizeffCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "東ゴルトー秘書官", classId: "trainer", elementId: "normal", subElementId: "dark", hp: 145, atk: 21, spd: 20, form: "humanoid", species: "bizeff", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["権力の傘", 200, "normal"], s2: ["裏工作", 190, "dark"] });
}
export const LINSSEN_NAMES = ["リンセン", "Linssen"];
export function linssenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ノストラード組員", classId: "hero", elementId: "battle", subElementId: "normal", hp: 155, atk: 26, spd: 25, form: "humanoid", species: "linssen", skin: "#ffe0d0", hair: "#2a2018", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["組員の銃撃", 220, "battle"], s2: ["護衛の構え", 190, "normal"] });
}
export const BEYOND_NAMES = ["ビヨンド・ネテロ", "ビヨンド", "Beyond Netero"];
export function beyondCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗黒大陸遠征隊長", classId: "hero", elementId: "dark", subElementId: "battle", hp: 185, atk: 33, spd: 29, form: "humanoid", species: "beyond", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["遠征隊長の覇気", 260, "dark"], s2: ["父を超える一撃", 250, "battle"] });
}
export const DONFREECSS_NAMES = ["ドン・フリークス", "ドン", "Don Freecss"];
export function donfreecssCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説の探検家", classId: "hero", elementId: "wind", subElementId: "brave", hp: 170, atk: 29, spd: 28, form: "humanoid", species: "donfreecss", skin: "#ffe0d0", hair: "#2a2018", primary: "#3a5a7a", secondary: "#ffffff", accent: "#3a5a7a", s1: ["新世界紀行", 240, "wind"], s2: ["探検家の直感", 220, "brave"] });
}
export const ABE_NAMES = ["アベ", "Abe"];
export function abeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クジラ島の曾祖母", classId: "trainer", elementId: "normal", subElementId: "lovely", hp: 130, atk: 17, spd: 18, form: "humanoid", species: "abe", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#8a5a2a", secondary: "#ffffff", accent: "#8a5a2a", s1: ["曾祖母の知恵", 180, "normal"], s2: ["クジラ島の薬草", 170, "lovely"] });
}
export const KON_NAMES = ["コン", "Kon"];
export function konCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フォックスベア", classId: "monster", elementId: "earth", subElementId: "battle", hp: 155, atk: 27, spd: 26, form: "beast", species: "kon", skin: "#c8542a", hair: "#c8542a", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["フォックスベアの爪", 230, "earth"], s2: ["子を守る咆哮", 210, "battle"] });
}
export const DIEGOG_NAMES = ["ディーゴ", "Diego"];
export function diegogCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "東ゴルトー総帥", classId: "trainer", elementId: "normal", subElementId: "dark", hp: 148, atk: 20, spd: 19, form: "humanoid", species: "diegog", skin: "#ffe0d0", hair: "#1a1a22", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["総帥の命令", 200, "normal"], s2: ["将棋の采配", 190, "dark"] });
}
export const SEDOKAN_NAMES = ["セドカン", "Sedokan"];
export function sedokanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心理戦の詐欺師", classId: "mage", elementId: "faker", subElementId: "dark", hp: 145, atk: 22, spd: 22, form: "humanoid", species: "sedokan", skin: "#d8a878", hair: "#1a1a22", primary: "#4a2a3a", secondary: "#ffffff", accent: "#4a2a3a", s1: ["心理爆弾", 220, "faker"], s2: ["詐欺師の話術", 190, "dark"] });
}
export const BENDOT_NAMES = ["ベンドット", "Bendot"];
export function bendotCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "屈強な囚人", classId: "monster", elementId: "battle", subElementId: "horror", hp: 168, atk: 29, spd: 23, form: "humanoid", species: "bendot", skin: "#d8a878", hair: "#1a1a22", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["屈強な一撃", 240, "battle"], s2: ["死刑囚の凶行", 220, "horror"] });
}
export const MAJITANI_NAMES = ["マジタニ", "Majitani"];
export function majitaniCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "虚勢の囚人", classId: "monster", elementId: "horror", subElementId: "faker", hp: 150, atk: 24, spd: 22, form: "humanoid", species: "majitani", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["心臓のタトゥー", 220, "horror"], s2: ["虚勢の脅し", 190, "faker"] });
}
export const JOHNESS_NAMES = ["ジョネス", "Johness"];
export function johnessCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "解体屋", classId: "monster", elementId: "horror", subElementId: "dark", hp: 160, atk: 28, spd: 24, form: "humanoid", species: "johness", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["解体の手際", 250, "horror"], s2: ["殺人鬼の握力", 230, "dark"] });
}
export const NICOLE_NAMES = ["ニコル（HUNTER×HUNTER）", "ニコル", "Nicole"];
export function nicoleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "情報通の受験生", classId: "mage", elementId: "faker", subElementId: "metal", hp: 140, atk: 21, spd: 23, form: "humanoid", species: "nicole", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2a7ab0", secondary: "#ffffff", accent: "#2a7ab0", s1: ["ノートPC解析", 200, "metal"], s2: ["情報収集", 180, "faker"] });
}
