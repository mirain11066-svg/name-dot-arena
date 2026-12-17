// @ts-nocheck
// バッチ76: SPY×FAMILY残り10＋逃げ上手の若君10。ロイド・アーニャ・ヨル・ボンド・ユーリ・フィオナ・フランキー・ヘンリー・ベッキー・ダミアン・ドノバン・メリンダ・シルヴィア等は追加済みのため飛ばし、SPY残りと逃げ若を繰り上げて20枚。ユーイン・アッジは正式名ユーイン・エッジバーグの別名として召喚可。（続き）
// カードデータ（作品別ファイル。旧 generate.ts L19898-L21097）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";
import {
B104_0_NAMES, B104_1_NAMES, B104_2_NAMES, B104_3_NAMES, B104_4_NAMES, B104_5_NAMES,
B104_6_NAMES, B104_7_NAMES, B104_8_NAMES, b104_0Card, b104_1Card, b104_2Card, b104_3Card,
b104_4Card, b104_5Card, b104_6Card, b104_7Card, b104_8Card
} from "./batch-076-2";

export const B104_9_NAMES = ["保登ちよこ", "ほとちよこ", "ホトチヨコ", "保登母", "ほとはは", "ホトハハ", "ココアの母", "ここあのはは", "保登ちよこ（ご注文はうさぎですか？）", "保登母（ご注文はうさぎですか？）"];
export function b104_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベーカリー保登のお母さん", classId: "priest", elementId: "earth", subElementId: "light", hp: 258, atk: 36, spd: 38, form: "humanoid", species: "gucchiyoko", skin: "#ffe3d0", hair: "#c88a5a", primary: "#8a5a3a", secondary: "#ffffff", accent: "#f28bb4", s1: ["ちよこのあんぱん", 256, "earth"], d1: "ちよこのあんぱんで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["保登家の味", 0, "light"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["ちよこの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_10_NAMES = ["田沼翼", "たぬまつばさ", "タヌマツバサ", "翼", "つばさ", "田沼翼（かぐや様は告らせたい）"];
export function b104_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ボランティア部の彼氏", classId: "priest", elementId: "light", subElementId: "lovely", hp: 254, atk: 36, spd: 40, form: "humanoid", species: "kgtanuma", skin: "#ffe3d0", hair: "#a87a4a", primary: "#1a1a22", secondary: "#ffffff", accent: "#7ac8e8", s1: ["翼の恋愛相談", 254, "light"], d1: "翼の恋愛相談で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ボランティアの号令", 0, "lovely"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["翼の絆", "味方が全員生存している間、与えるダメージが1.2倍になる。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_11_NAMES = ["白銀父", "しろがねちち", "シロガネチチ", "白銀パパ", "しろがねぱぱ", "白銀の父", "しろがねのちち", "白銀父（かぐや様は告らせたい）"];
export function b104_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "借金返済中の配信者父", classId: "mage", elementId: "faker", subElementId: "battle", hp: 260, atk: 37, spd: 39, form: "humanoid", species: "kgshiroganedad", skin: "#ffe3d0", hair: "#e8d8a8", primary: "#2a6a6a", secondary: "#ffffff", accent: "#f0c040", s1: ["白銀パパの配信", 258, "faker"], d1: "白銀パパの配信で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["白銀パパの人生相談", 168, "battle"], d2: "白銀パパの人生相談で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["白銀パパの根性", "致命傷を受けてもHP1で一度だけ耐える。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_12_NAMES = ["四宮雲鷹", "しのみやうんよう", "シノミヤウンヨウ", "雲鷹", "うんよう", "四宮雲鷹（かぐや様は告らせたい）"];
export function b104_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四宮家の三男", classId: "mage", elementId: "dark", subElementId: "faker", hp: 262, atk: 39, spd: 43, form: "humanoid", species: "kgunyo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#8a2a2a", accent: "#d83a3a", s1: ["雲鷹の策謀", 266, "dark"], d1: "雲鷹の策謀で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["雲鷹の威圧演説", 170, "faker"], d2: "雲鷹の威圧演説で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["雲鷹の急所", "急所に当たりやすい。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_13_NAMES = ["四宮黄光", "しのみやおうこう", "シノミヤオウコウ", "黄光", "おうこう", "四宮黄光（かぐや様は告らせたい）"];
export function b104_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四宮家の長男", classId: "knight", elementId: "battle", subElementId: "dark", hp: 266, atk: 40, spd: 38, form: "humanoid", species: "kgohko", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#f0c040", accent: "#d83a3a", s1: ["黄光の買収", 268, "battle"], d1: "黄光の買収で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["黄光の号令", 0, "dark"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["黄光の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_14_NAMES = ["四宮青龍", "しのみやせいりゅう", "シノミヤセイリュウ", "青龍", "せいりゅう", "四宮青龍（かぐや様は告らせたい）"];
export function b104_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四宮家の次男", classId: "mage", elementId: "water", subElementId: "dark", hp: 260, atk: 38, spd: 40, form: "humanoid", species: "kgseiryu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#2a5a9a", accent: "#d83a3a", s1: ["青龍の書類攻め", 260, "water"], d1: "青龍の書類攻めで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["青龍の冷徹な指示", 168, "dark"], d2: "青龍の冷徹な指示で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["青龍の巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_15_NAMES = ["四宮雁庵", "しのみやがんあん", "シノミヤガンアン", "雁庵", "がんあん", "四宮雁庵（かぐや様は告らせたい）"];
export function b104_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四宮グループ総帥", classId: "mage", elementId: "dark", subElementId: "earth", hp: 268, atk: 39, spd: 36, form: "humanoid", species: "kgganan", skin: "#ffe3d0", hair: "#c8c8c8", primary: "#1a1a22", secondary: "#5a6a4a", accent: "#f0c040", s1: ["雁庵の鶴の一声", 270, "dark"], d1: "雁庵の鶴の一声で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["雁庵の財閥圧力", 172, "earth"], d2: "雁庵の財閥圧力で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["雁庵の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_16_NAMES = ["四条眞妃", "しじょうまき", "シジョウマキ", "眞妃", "まき", "四条真妃", "しじょうまき", "四条眞妃（かぐや様は告らせたい）"];
export function b104_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "片思いのツンデレ令嬢", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 252, atk: 37, spd: 42, form: "humanoid", species: "kgmaki", skin: "#ffe3d0", hair: "#3a2a3a", primary: "#1a1a22", secondary: "#ffffff", accent: "#d83a3a", s1: ["眞妃のツンデレ", 258, "psycho"], d1: "眞妃のツンデレで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["眞妃の片思い嵐", 168, "lovely"], d2: "眞妃の片思い嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["眞妃の執念", "ダメージを受けるたび、こうげき段階が1上がる。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_17_NAMES = ["風野", "かぜの", "カゼノ", "風野（かぐや様は告らせたい）"];
export function b104_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熱血応援団長", classId: "knight", elementId: "battle", subElementId: "flame", hp: 264, atk: 39, spd: 41, form: "humanoid", species: "kgkazeno", skin: "#ffe3d0", hair: "#2a2a2a", primary: "#1a1a22", secondary: "#d83a3a", accent: "#f0c040", s1: ["風野の応援拳", 264, "battle"], d1: "風野の応援拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["応援団の大合唱", 170, "flame"], d2: "応援団の大合唱で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["風野の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_18_NAMES = ["荻野コウ", "おぎのこう", "オギノコウ", "荻野", "おぎの", "荻野コウ（かぐや様は告らせたい）"];
export function b104_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "石上を追い詰めた同級生", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 254, atk: 38, spd: 44, form: "humanoid", species: "kgogino", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#ffffff", accent: "#7ac8e8", s1: ["荻野の噂工作", 262, "dark"], d1: "荻野の噂工作で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["荻野の冷笑", 166, "faker"], d2: "荻野の冷笑で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["荻野の悪戯", "攻撃が当たったとき、25%の確率で相手を呪い状態にする。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_19_NAMES = ["龍珠桃", "りゅうじゅもも", "リュウジュモモ", "桃", "もも", "龍珠桃（かぐや様は告らせたい）"];
export function b104_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天文部部長の組長令嬢", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 256, atk: 37, spd: 41, form: "humanoid", species: "kgmomo", skin: "#ffe3d0", hair: "#a87a5a", primary: "#1a1a22", secondary: "#ffffff", accent: "#f28bb4", s1: ["桃の天文観測", 260, "psycho"], d1: "桃の天文観測で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["桃の星空嵐", 170, "dark"], d2: "桃の星空嵐で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["桃の先手", "すばやさに関係なく先に行動する。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH104_CARDS: [string[], (name: string) => GeneratedCard][] = [[B104_0_NAMES, b104_0Card], [B104_1_NAMES, b104_1Card], [B104_2_NAMES, b104_2Card], [B104_3_NAMES, b104_3Card], [B104_4_NAMES, b104_4Card], [B104_5_NAMES, b104_5Card], [B104_6_NAMES, b104_6Card], [B104_7_NAMES, b104_7Card], [B104_8_NAMES, b104_8Card], [B104_9_NAMES, b104_9Card], [B104_10_NAMES, b104_10Card], [B104_11_NAMES, b104_11Card], [B104_12_NAMES, b104_12Card], [B104_13_NAMES, b104_13Card], [B104_14_NAMES, b104_14Card], [B104_15_NAMES, b104_15Card], [B104_16_NAMES, b104_16Card], [B104_17_NAMES, b104_17Card], [B104_18_NAMES, b104_18Card], [B104_19_NAMES, b104_19Card]];
export function batch104Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH104_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ105: かぐや様は告らせたい残り5（紀かれん、巨瀬エリカ、白銀の母、四宮名夜竹、ナレーション）＋株式会社マジルミエ15（桜木カナ、越谷仁美、重本浩司、二子山和央、翠川楓、土刃メイ、古賀圭、槇野あかね、葵リリー、麻生美弥子、銀次ハナ、アスト、ナナ、神田、五条）。追加済みなし。裸名が他作品と衝突するものは衝突候補登録。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。全員絵あり。
export const B105_0_NAMES = ["紀かれん", "きのかれん", "キノカレン", "かれん", "カレン", "紀かれん（かぐや様は告らせたい）", "かれん（かぐや様は告らせたい）"];
export function b105_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マスメディア部の妄想漫画家", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 252, atk: 36, spd: 41, form: "humanoid", species: "kgkaren", skin: "#ffe3d0", hair: "#b08968", primary: "#1a1a22", secondary: "#ffffff", accent: "#d92b3a", s1: ["かれんの妄想原稿", 258, "psycho"], d1: "かれんの妄想原稿で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["かれんの同人誌嵐", 168, "lovely"], d2: "かれんの同人誌嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["かれんの策謀", "急所に当たりやすい。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_1_NAMES = ["巨瀬エリカ", "こせえりか", "コセエリカ", "エリカ", "えりか", "巨瀬エリカ（かぐや様は告らせたい）", "エリカ（かぐや様は告らせたい）"];
export function b105_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "味噌屋の令嬢", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 250, atk: 36, spd: 42, form: "humanoid", species: "kgerika", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#ffffff", accent: "#d92b3a", s1: ["エリカの推し活", 254, "lovely"], d1: "エリカの推し活で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["エリカの尊さ嵐", 166, "psycho"], d2: "エリカの尊さ嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["エリカの悪戯", "攻撃が当たったとき、25%の確率で相手を興奮状態にする。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_2_NAMES = ["白銀の母", "しろがねのはは", "シロガネノハハ", "白銀母", "しろがねはは", "御行の母", "みゆきのはは", "白銀の母（かぐや様は告らせたい）"];
export function b105_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "家を出た母", classId: "priest", elementId: "water", subElementId: "dark", hp: 248, atk: 35, spd: 39, form: "humanoid", species: "kgshiroganemom", skin: "#ffe3d0", hair: "#e8dcc0", primary: "#23232e", secondary: "#ffffff", accent: "#7ac8e8", s1: ["白銀母の手紙", 250, "water"], d1: "白銀母の手紙で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["白銀母の帰郷", 0, "lovely"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["白銀母の癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_3_NAMES = ["四宮名夜竹", "しのみやなよたけ", "シノミヤナヨタケ", "名夜竹", "なよたけ", "清水名夜竹", "しみずなよたけ", "四宮名夜竹（かぐや様は告らせたい）"];
export function b105_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "かぐやの母", classId: "priest", elementId: "dark", subElementId: "light", hp: 256, atk: 37, spd: 38, form: "humanoid", species: "kgnayotake", skin: "#ffe3d0", hair: "#1a1a22", primary: "#8a1a2a", secondary: "#ffffff", accent: "#d92b3a", s1: ["名夜竹の子守唄", 256, "dark"], d1: "名夜竹の子守唄で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["名夜竹の竹林嵐", 170, "light"], d2: "名夜竹の竹林嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["名夜竹の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_4_NAMES = ["ナレーション", "なれーしょん", "ナレーション（かぐや様は告らせたい）", "語り部", "かたりべ"];
export function b105_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "恋愛頭脳戦の語り部", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 260, atk: 37, spd: 40, form: "humanoid", species: "kgnarration", skin: "#ffe3d0", hair: "#3a3f4a", primary: "#1a1a22", secondary: "#ffffff", accent: "#d92b3a", s1: ["ナレーションの実況", 260, "psycho"], d1: "ナレーションの実況で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["ナレーションの総括", 172, "faker"], d2: "ナレーションの総括で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ナレーションの先手", "すばやさに関係なく先に行動する。かぐや様は告らせたいの共鳴：自分以外のかぐや様は告らせたいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_5_NAMES = ["桜木カナ", "さくらぎかな", "サクラギカナ", "カナ", "かな", "桜木カナ（株式会社マジルミエ）", "カナ（株式会社マジルミエ）"];
export function b105_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マジルミエ新人魔法少女", classId: "mage", elementId: "light", subElementId: "lovely", hp: 258, atk: 37, spd: 43, form: "humanoid", species: "mgkana", skin: "#ffe3d0", hair: "#f28bb4", primary: "#2a6ad8", secondary: "#ffffff", accent: "#f28bb4", s1: ["カナの魔法弾", 258, "light"], d1: "カナの魔法弾で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["カナの広域魔法陣", 175, "light"], d2: "カナの広域魔法陣で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["カナの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_6_NAMES = ["越谷仁美", "こしがやひとみ", "コシガヤヒトミ", "仁美", "ひとみ", "越谷仁美（株式会社マジルミエ）", "仁美（株式会社マジルミエ）"];
export function b105_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才魔法少女", classId: "knight", elementId: "battle", subElementId: "light", hp: 266, atk: 39, spd: 44, form: "humanoid", species: "mghitomi", skin: "#ffe3d0", hair: "#f2d06a", primary: "#2a6ad8", secondary: "#ffffff", accent: "#f2d06a", s1: ["仁美のホーキ突撃", 268, "battle"], d1: "仁美のホーキ突撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["仁美の封印魔法", 172, "light"], d2: "仁美の封印魔法で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["仁美の執念", "ダメージを受けるたび、こうげき段階が1上がる。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_7_NAMES = ["重本浩司", "しげもとこうじ", "シゲモトコウジ", "浩司", "こうじ", "重本社長", "しげもとしゃちょう", "重本浩司（株式会社マジルミエ）"];
export function b105_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法少女コスプレ社長", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 272, atk: 38, spd: 39, form: "humanoid", species: "mgshigemoto", skin: "#ffe3d0", hair: "#1a1a22", primary: "#f28bb4", secondary: "#ffffff", accent: "#d92b3a", s1: ["重本の号令", 0, "lovely"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["重本の魔法少女ポーズ", 255, "lovely"], d2: "重本の魔法少女ポーズで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["重本の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_8_NAMES = ["二子山和央", "にこやまかずお", "ニコヤマカズオ", "和央", "かずお", "二子山和夫", "にこやまかずお", "二子山和央（株式会社マジルミエ）"];
export function b105_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法エンジニア", classId: "mage", elementId: "metal", subElementId: "thunder", hp: 250, atk: 36, spd: 40, form: "humanoid", species: "mgnikoyama", skin: "#ffe3d0", hair: "#2e7d5b", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["和央の魔法プログラミング", 256, "metal"], d1: "和央の魔法プログラミングで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["和央のシステム嵐", 168, "thunder"], d2: "和央のシステム嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["和央の策謀", "急所に当たりやすい。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_9_NAMES = ["翠川楓", "みどりかわかえで", "ミドリカワカエデ", "楓", "かえで", "翠川楓（株式会社マジルミエ）", "楓（株式会社マジルミエ）"];
export function b105_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "楽天家営業マン", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 254, atk: 36, spd: 42, form: "humanoid", species: "mgmidorikawa", skin: "#ffe3d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#ffffff", accent: "#3ecf5a", s1: ["楓の営業トーク", 252, "wind"], d1: "楓の営業トークで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["楓のスカウト嵐", 166, "lovely"], d2: "楓のスカウト嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["楓の悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_10_NAMES = ["土刃メイ", "つちばめい", "ツチバメイ", "メイ", "めい", "土刃メイ（株式会社マジルミエ）", "メイ（株式会社マジルミエ）"];
export function b105_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アストのエース", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 260, atk: 39, spd: 45, form: "humanoid", species: "mgmei", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#c8ccd8", accent: "#7ac8e8", s1: ["メイの精密斬撃", 270, "dark"], d1: "メイの精密斬撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["メイの効率魔法", 170, "metal"], d2: "メイの効率魔法で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["メイの先手", "すばやさに関係なく先に行動する。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_11_NAMES = ["古賀圭", "こがけい", "コガケイ", "圭", "けい", "古賀社長", "こがしゃちょう", "古賀圭（株式会社マジルミエ）"];
export function b105_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アスト社長", classId: "mage", elementId: "dark", subElementId: "faker", hp: 264, atk: 38, spd: 40, form: "humanoid", species: "mgkoga", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#ffffff", accent: "#7ac8e8", s1: ["古賀の経営戦略", 262, "dark"], d1: "古賀の経営戦略で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["古賀の号令", 0, "faker"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["古賀の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_12_NAMES = ["槇野あかね", "まきのあかね", "マキノアカネ", "あかね", "アカネ", "槇野あかね（株式会社マジルミエ）", "あかね（株式会社マジルミエ）"];
export function b105_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "燦然たる魔法少女", classId: "knight", elementId: "flame", subElementId: "light", hp: 258, atk: 38, spd: 43, form: "humanoid", species: "mgakane", skin: "#ffe3d0", hair: "#e86a2a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f28c28", s1: ["あかねの炎魔法", 260, "flame"], d1: "あかねの炎魔法で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。", s2: ["あかねの燦然嵐", 172, "flame"], d2: "あかねの燦然嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["あかねの執念", "ダメージを受けるたび、こうげき段階が1上がる。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_13_NAMES = ["葵リリー", "あおいりりー", "アオイリリー", "リリー", "りりー", "葵リリー（株式会社マジルミエ）", "リリー（株式会社マジルミエ）"];
export function b105_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミヤコ堂の看板魔法少女", classId: "priest", elementId: "water", subElementId: "lovely", hp: 256, atk: 37, spd: 41, form: "humanoid", species: "mglily", skin: "#ffe3d0", hair: "#bfe3f2", primary: "#f28bb4", secondary: "#ffffff", accent: "#d92b3a", s1: ["リリーの優雅な魔法", 254, "water"], d1: "リリーの優雅な魔法で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["リリーのおもてなし", 0, "lovely"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["リリーの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_14_NAMES = ["麻生美弥子", "あそうみやこ", "アソウミヤコ", "美弥子", "みやこ", "麻生美弥子（株式会社マジルミエ）"];
export function b105_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミヤコ堂社長", classId: "mage", elementId: "lovely", subElementId: "light", hp: 262, atk: 37, spd: 39, form: "humanoid", species: "mgmiyako", skin: "#ffe3d0", hair: "#4a2a3a", primary: "#ffffff", secondary: "#f2d06a", accent: "#f28bb4", s1: ["美弥子の化粧魔法", 258, "lovely"], d1: "美弥子の化粧魔法で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["美弥子の宣伝嵐", 170, "light"], d2: "美弥子の宣伝嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["美弥子の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_15_NAMES = ["銀次ハナ", "ぎんじはな", "ギンジハナ", "ハナ", "はな", "銀次ハナ（株式会社マジルミエ）", "ハナ（株式会社マジルミエ）"];
export function b105_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ホーキ職人の少女", classId: "mage", elementId: "earth", subElementId: "metal", hp: 246, atk: 35, spd: 42, form: "humanoid", species: "mghana", skin: "#ffe3d0", hair: "#4a3220", primary: "#2e7d5b", secondary: "#ffffff", accent: "#d92b3a", s1: ["ハナのホーキ調整", 250, "earth"], d1: "ハナのホーキ調整で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ハナの工具嵐", 164, "metal"], d2: "ハナの工具嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ハナの根性", "致命傷を受けてもHP1で一度だけ耐える。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_16_NAMES = ["アスト（株式会社マジルミエ）", "アスト", "あすと", "アスト株式会社", "あすとかぶしきがいしゃ", "AST"];
export function b105_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "業界最大手の魔法少女企業", classId: "knight", elementId: "metal", subElementId: "dark", hp: 276, atk: 39, spd: 38, form: "humanoid", species: "mgast", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#1a1a22", secondary: "#c8ccd8", accent: "#7ac8e8", s1: ["アストの企業魔法", 264, "metal"], d1: "アストの企業魔法で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["アストの総力嵐", 176, "dark"], d2: "アストの総力嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["アストの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_17_NAMES = ["ナナ（株式会社マジルミエ）", "ナナ", "なな", "ナナ（マジルミエ）"];
export function b105_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マジルミエの魔法少女", classId: "mage", elementId: "thunder", subElementId: "lovely", hp: 252, atk: 36, spd: 44, form: "humanoid", species: "mgnana", skin: "#ffe3d0", hair: "#8a4ad8", primary: "#f2d06a", secondary: "#ffffff", accent: "#8a4ad8", s1: ["ナナの雷魔法", 256, "thunder"], d1: "ナナの雷魔法で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ナナの七色嵐", 168, "lovely"], d2: "ナナの七色嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ナナの悪戯", "攻撃が当たったとき、25%の確率で相手を興奮状態にする。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_18_NAMES = ["神田", "かんだ", "カンダ", "神田（株式会社マジルミエ）"];
export function b105_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法少女協会の職員", classId: "hero", elementId: "normal", subElementId: "psycho", hp: 258, atk: 36, spd: 40, form: "humanoid", species: "mgkanda", skin: "#ffe3d0", hair: "#8a8f9a", primary: "#232a3a", secondary: "#ffffff", accent: "#7ac8e8", s1: ["神田の書類審査", 254, "normal"], d1: "神田の書類審査で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["神田の協会号令", 0, "psycho"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["神田の策謀", "急所に当たりやすい。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B105_19_NAMES = ["五条（株式会社マジルミエ）", "五条", "ごじょう", "ゴジョウ", "五条（マジルミエ）"];
export function b105_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法少女協会の若手職員", classId: "hero", elementId: "wind", subElementId: "battle", hp: 254, atk: 37, spd: 43, form: "humanoid", species: "mggojo", skin: "#ffe3d0", hair: "#1a4a4a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#3ecf5a", s1: ["五条の現場対応", 258, "wind"], d1: "五条の現場対応で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["五条の連携嵐", 168, "battle"], d2: "五条の連携嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["五条の絆", "味方が全員生存している間、与えるダメージが1.2倍になる。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH105_CARDS: [string[], (name: string) => GeneratedCard][] = [[B105_0_NAMES, b105_0Card], [B105_1_NAMES, b105_1Card], [B105_2_NAMES, b105_2Card], [B105_3_NAMES, b105_3Card], [B105_4_NAMES, b105_4Card], [B105_5_NAMES, b105_5Card], [B105_6_NAMES, b105_6Card], [B105_7_NAMES, b105_7Card], [B105_8_NAMES, b105_8Card], [B105_9_NAMES, b105_9Card], [B105_10_NAMES, b105_10Card], [B105_11_NAMES, b105_11Card], [B105_12_NAMES, b105_12Card], [B105_13_NAMES, b105_13Card], [B105_14_NAMES, b105_14Card], [B105_15_NAMES, b105_15Card], [B105_16_NAMES, b105_16Card], [B105_17_NAMES, b105_17Card], [B105_18_NAMES, b105_18Card], [B105_19_NAMES, b105_19Card]];
export function batch105Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH105_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ106: 株式会社マジルミエ残り1（魔法少女協会の関係者）＋コードギアス 反逆のルルーシュ19（ルルーシュ・ランペルージ、枢木スザク、C.C.、紅月カレン、ナナリー・ランペルージ、ロロ・ランペルージ、シャーリー・フェネット、ミレイ・アッシュフォード、リヴァル・カルデモンド、ニーナ・アインシュタイン、ジェレミア・ゴットバルト、ヴィレッタ・ヌゥ、扇要、玉城真一郎、藤堂鏡志朗、ディートハルト・リート、ラクシャータ・チャウラー、篠崎咲世子、ユーフェミア・リ・ブリタニア）。追加済みなし。裸名が他作品と衝突するものは衝突候補登録。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。全員絵あり。
export const B106_0_NAMES = ["魔法少女協会の関係者", "まほうしょうじょきょうかいのかんけいしゃ", "マホウショウジョキョウカイノカンケイシャ", "魔法少女協会関係者", "まほうしょうじょきょうかいかんけいしゃ", "魔法少女協会の関係者（株式会社マジルミエ）"];
export function b106_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法少女業界を束ねる協会の職員", classId: "mage", elementId: "light", subElementId: "psycho", hp: 254, atk: 36, spd: 41, form: "humanoid", species: "mgkyokai", skin: "#ffe3d0", hair: "#1a1a22", primary: "#232a5e", secondary: "#ffffff", accent: "#f28bb4", s1: ["協会の審査印", 256, "light"], d1: "協会の審査印で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["協会の通達嵐", 168, "psycho"], d2: "協会の通達嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["関係者の策謀", "急所に当たりやすい。株式会社マジルミエの共鳴：自分以外の株式会社マジルミエの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_1_NAMES = ["ルルーシュ・ランペルージ", "るるーしゅらんぺるーじ", "ルルーシュランペルージ", "ルルーシュ", "るるーしゅ", "ゼロ", "ぜろ", "ルルーシュ・ヴィ・ブリタニア", "るるーしゅゔぃぶりたにあ", "ルルーシュ・ランペルージ（コードギアス 反逆のルルーシュ）"];
export function b106_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "反逆の皇子ゼロ", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 262, atk: 39, spd: 42, form: "humanoid", species: "cglelouch", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#d92b3a", accent: "#f2d06a", s1: ["絶対遵守のギアス", 268, "psycho"], d1: "絶対遵守のギアスで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["黒の騎士団号令", 0, "dark"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ギアスの王", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_2_NAMES = ["枢木スザク", "くるるぎすざく", "クルルギスザク", "スザク", "すざく", "枢木スザク（コードギアス 反逆のルルーシュ）"];
export function b106_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナイトオブセブン", classId: "knight", elementId: "brave", subElementId: "battle", hp: 270, atk: 40, spd: 46, form: "humanoid", species: "cgsuzaku", skin: "#ffe3d0", hair: "#6b4a2a", primary: "#ffffff", secondary: "#2a4d9b", accent: "#f2d06a", s1: ["ランスロット突撃", 272, "battle"], d1: "ランスロット突撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["生きろのギアス", 170, "brave"], d2: "生きろのギアスで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["枢木の執念", "ダメージを受けるたび、こうげき段階が1上がる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_3_NAMES = ["C.C.", "シーツー", "しーつー", "CC", "C2", "C.C.（コードギアス 反逆のルルーシュ）", "シーツー（コードギアス 反逆のルルーシュ）"];
export function b106_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不老不死の魔女", classId: "mage", elementId: "dark", subElementId: "light", hp: 266, atk: 37, spd: 40, form: "humanoid", species: "cgcc", skin: "#ffe3d0", hair: "#7ac74f", primary: "#ffffff", secondary: "#1a1a22", accent: "#7ac74f", s1: ["不老不死の契約", 260, "dark"], d1: "不老不死の契約で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["ピザの宴", 0, "lovely"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["魔女の癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_4_NAMES = ["紅月カレン", "こうづきかれん", "コウヅキカレン", "カレン", "かれん", "カレン・シュタットフェルト", "かれんしゅたっとふぇると", "紅月カレン（コードギアス 反逆のルルーシュ）", "カレン（コードギアス 反逆のルルーシュ）"];
export function b106_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅蓮のエースパイロット", classId: "assassin", elementId: "flame", subElementId: "battle", hp: 264, atk: 40, spd: 45, form: "humanoid", species: "cgkallen", skin: "#ffe3d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#1a1a22", accent: "#f28c28", s1: ["紅蓮の輻射波動", 274, "flame"], d1: "紅蓮の輻射波動で敵1体を近距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["紅月旋風脚", 172, "battle"], d2: "紅月旋風脚で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["紅月の先手", "すばやさに関係なく先に行動する。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_5_NAMES = ["ナナリー・ランペルージ", "ななりーらんぺるーじ", "ナナリーランペルージ", "ナナリー", "ななりー", "ナナリー・ヴィ・ブリタニア", "ななりーゔぃぶりたにあ", "ナナリー・ランペルージ（コードギアス 反逆のルルーシュ）"];
export function b106_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優しき皇女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 248, atk: 35, spd: 36, form: "humanoid", species: "cgnunnally", skin: "#ffe3d0", hair: "#c8a06a", primary: "#f7c8d8", secondary: "#ffffff", accent: "#f28bb4", s1: ["折り鶴の願い", 250, "light"], d1: "折り鶴の願いで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ナナリーの微笑み", 0, "lovely"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["優しさの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_6_NAMES = ["ロロ・ランペルージ", "ろろらんぺるーじ", "ロロランペルージ", "ロロ", "ろろ", "ロロ・ランペルージ（コードギアス 反逆のルルーシュ）"];
export function b106_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "時を止める弟", classId: "assassin", elementId: "dark", subElementId: "psycho", hp: 252, atk: 38, spd: 47, form: "humanoid", species: "cgrolo", skin: "#ffe3d0", hair: "#a8845a", primary: "#1a1a22", secondary: "#f2d06a", accent: "#8a4ad8", s1: ["時止めのギアス", 262, "psycho"], d1: "時止めのギアスで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["ヴィンセント突撃", 168, "metal"], d2: "ヴィンセント突撃で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["弟の悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_7_NAMES = ["シャーリー・フェネット", "しゃーりーふぇねっと", "シャーリーフェネット", "シャーリー", "しゃーりー", "シャーリー・フェネット（コードギアス 反逆のルルーシュ）", "シャーリー（コードギアス 反逆のルルーシュ）"];
export function b106_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水泳部の元気娘", classId: "hero", elementId: "water", subElementId: "lovely", hp: 250, atk: 36, spd: 43, form: "humanoid", species: "cgshirley", skin: "#ffe3d0", hair: "#d97a3a", primary: "#f2e3c0", secondary: "#d92b3a", accent: "#3ecf5a", s1: ["水泳部の飛び込み", 254, "water"], d1: "水泳部の飛び込みで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["シャーリーの応援嵐", 166, "lovely"], d2: "シャーリーの応援嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["シャーリーの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_8_NAMES = ["ミレイ・アッシュフォード", "みれいあっしゅふぉーど", "ミレイアッシュフォード", "ミレイ", "みれい", "ミレイ・アッシュフォード（コードギアス 反逆のルルーシュ）"];
export function b106_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アッシュフォード学園生徒会長", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 256, atk: 37, spd: 42, form: "humanoid", species: "cgmilly", skin: "#ffe3d0", hair: "#f2d06a", primary: "#f2e3c0", secondary: "#d92b3a", accent: "#f28bb4", s1: ["生徒会長の号令", 0, "lovely"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["学園祭カーニバル", 176, "wind"], d2: "学園祭カーニバルで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ミレイの策謀", "急所に当たりやすい。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_9_NAMES = ["リヴァル・カルデモンド", "りゔぁるかるでもんど", "リヴァルカルデモンド", "リヴァル", "りゔぁる", "リヴァル・カルデモンド（コードギアス 反逆のルルーシュ）"];
export function b106_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生徒会のムードメーカー", classId: "hero", elementId: "wind", subElementId: "battle", hp: 252, atk: 36, spd: 44, form: "humanoid", species: "cgrivalz", skin: "#ffe3d0", hair: "#2a4d8a", primary: "#1a1a22", secondary: "#f2d06a", accent: "#3ecf5a", s1: ["サイドカー突進", 258, "battle"], d1: "サイドカー突進で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["リヴァルの実況嵐", 164, "wind"], d2: "リヴァルの実況嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["リヴァルの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_10_NAMES = ["ニーナ・アインシュタイン", "にーなあいんしゅたいん", "ニーナアインシュタイン", "ニーナ", "にーな", "ニーナ・アインシュタイン（コードギアス 反逆のルルーシュ）", "ニーナ（コードギアス 反逆のルルーシュ）"];
export function b106_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フレイヤの開発者", classId: "mage", elementId: "thunder", subElementId: "metal", hp: 246, atk: 38, spd: 39, form: "humanoid", species: "cgnina", skin: "#ffe3d0", hair: "#2e5b3a", primary: "#f2e3c0", secondary: "#2e7d5b", accent: "#7ac8e8", s1: ["フレイヤの理論", 270, "thunder"], d1: "フレイヤの理論で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["ニーナの計算嵐", 168, "metal"], d2: "ニーナの計算嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["ニーナの策謀", "急所に当たりやすい。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_11_NAMES = ["ジェレミア・ゴットバルト", "じぇれみあごっとばると", "ジェレミアゴットバルト", "ジェレミア", "じぇれみあ", "オレンジ", "おれんじ", "ジェレミア・ゴットバルト（コードギアス 反逆のルルーシュ）"];
export function b106_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オレンジの忠臣", classId: "knight", elementId: "metal", subElementId: "brave", hp: 272, atk: 39, spd: 41, form: "humanoid", species: "cgjeremiah", skin: "#ffe3d0", hair: "#1a7a6a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f28c28", s1: ["オレンジの忠誠", 266, "metal"], d1: "オレンジの忠誠で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ギアスキャンセラー", 0, "light"], d2: "味方全体のこうげきを1段階アップさせる。クールタイム2ターン。", ab: ["ジェレミアの根性", "致命傷を受けてもHP1で一度だけ耐える。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_12_NAMES = ["ヴィレッタ・ヌゥ", "ゔぃれったぬぅ", "ヴィレッタヌゥ", "ヴィレッタ", "ゔぃれった", "ヴィレッタ・ヌゥ（コードギアス 反逆のルルーシュ）"];
export function b106_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブリタニアの女軍人", classId: "knight", elementId: "dark", subElementId: "metal", hp: 260, atk: 38, spd: 44, form: "humanoid", species: "cgvilletta", skin: "#ffe3d0", hair: "#b8c8d8", primary: "#6a2a7a", secondary: "#f2d06a", accent: "#8a4ad8", s1: ["ヴィレッタの狙撃", 262, "metal"], d1: "ヴィレッタの狙撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["紫の軍靴嵐", 170, "dark"], d2: "紫の軍靴嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ヴィレッタの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_13_NAMES = ["扇要", "おうぎかなめ", "オウギカナメ", "扇", "おうぎ", "扇要（コードギアス 反逆のルルーシュ）"];
export function b106_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒の騎士団副司令", classId: "hero", elementId: "earth", subElementId: "battle", hp: 258, atk: 36, spd: 40, form: "humanoid", species: "cgohgi", skin: "#ffe3d0", hair: "#4a3220", primary: "#232a5e", secondary: "#d92b3a", accent: "#f2d06a", s1: ["扇の指揮", 0, "battle"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["黒の騎士団連携", 172, "battle"], d2: "黒の騎士団連携で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["扇の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_14_NAMES = ["玉城真一郎", "たまきしんいちろう", "タマキシンイチロウ", "玉城", "たまき", "玉城真一郎（コードギアス 反逆のルルーシュ）", "玉城（コードギアス 反逆のルルーシュ）"];
export function b106_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒の騎士団の熱血漢", classId: "hero", elementId: "flame", subElementId: "battle", hp: 262, atk: 37, spd: 41, form: "humanoid", species: "cgtamaki", skin: "#ffe3d0", hair: "#1a1a22", primary: "#232a5e", secondary: "#d92b3a", accent: "#f28c28", s1: ["玉城の拳", 260, "battle"], d1: "玉城の拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["玉城の大声嵐", 166, "flame"], d2: "玉城の大声嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["玉城の根性", "致命傷を受けてもHP1で一度だけ耐える。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_15_NAMES = ["藤堂鏡志朗", "とうどうきょうしろう", "トウドウキョウシロウ", "藤堂", "とうどう", "藤堂鏡志朗（コードギアス 反逆のルルーシュ）", "藤堂（コードギアス 反逆のルルーシュ）"];
export function b106_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "奇跡の藤堂", classId: "swordsman", elementId: "battle", subElementId: "brave", hp: 268, atk: 40, spd: 43, form: "humanoid", species: "cgtodo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e4a2e", secondary: "#c8ccd8", accent: "#f2d06a", s1: ["藤堂流居合", 270, "battle"], d1: "藤堂流居合で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["四聖剣連携", 174, "brave"], d2: "四聖剣連携で敵全体を近距離から打つ。20%の確率で相手を封印状態にする。", ab: ["藤堂の執念", "ダメージを受けるたび、こうげき段階が1上がる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_16_NAMES = ["ディートハルト・リート", "でぃーとはるとりーと", "ディートハルトリート", "ディートハルト", "でぃーとはると", "ディートハルト・リート（コードギアス 反逆のルルーシュ）"];
export function b106_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゼロを演出する報道人", classId: "mage", elementId: "faker", subElementId: "psycho", hp: 250, atk: 36, spd: 42, form: "humanoid", species: "cgdiethard", skin: "#ffe3d0", hair: "#e8d08a", primary: "#232a5e", secondary: "#d92b3a", accent: "#7ac8e8", s1: ["ゼロの演出", 256, "faker"], d1: "ゼロの演出で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["報道嵐", 168, "psycho"], d2: "報道嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ディートハルトの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_17_NAMES = ["ラクシャータ・チャウラー", "らくしゃーたちゃうらー", "ラクシャータチャウラー", "ラクシャータ", "らくしゃーた", "ラクシャータ・チャウラー（コードギアス 反逆のルルーシュ）"];
export function b106_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅蓮の開発者", classId: "mage", elementId: "metal", subElementId: "flame", hp: 254, atk: 37, spd: 40, form: "humanoid", species: "cgrakshata", skin: "#ffe3d0", hair: "#f2d06a", primary: "#6a2a7a", secondary: "#f2d06a", accent: "#f28bb4", s1: ["輻射波動の設計", 264, "metal"], d1: "輻射波動の設計で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["ラクシャータの工房嵐", 170, "flame"], d2: "ラクシャータの工房嵐で敵全体を遠距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["ラクシャータの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_18_NAMES = ["篠崎咲世子", "しのざきさよこ", "シノザキサヨコ", "咲世子", "さよこ", "篠崎咲世子（コードギアス 反逆のルルーシュ）"];
export function b106_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍者メイド", classId: "assassin", elementId: "battle", subElementId: "wind", hp: 256, atk: 38, spd: 48, form: "humanoid", species: "cgsayoko", skin: "#ffe3d0", hair: "#6b4a2a", primary: "#1a1a22", secondary: "#ffffff", accent: "#f28bb4", s1: ["咲世子のクナイ", 258, "battle"], d1: "咲世子のクナイで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["メイドの舞嵐", 166, "wind"], d2: "メイドの舞嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["咲世子の先手", "すばやさに関係なく先に行動する。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B106_19_NAMES = ["ユーフェミア・リ・ブリタニア", "ゆーふぇみありぶりたにあ", "ユーフェミアリブリタニア", "ユーフェミア", "ゆーふぇみあ", "ユーフェミア・リ・ブリタニア（コードギアス 反逆のルルーシュ）"];
export function b106_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "慈愛の皇女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 258, atk: 36, spd: 39, form: "humanoid", species: "cgeuphemia", skin: "#ffe3d0", hair: "#f28bb4", primary: "#ffffff", secondary: "#f7c8d8", accent: "#f2d06a", s1: ["ユーフェミアの慈愛", 0, "lovely"], d1: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", s2: ["行政特区の光", 172, "light"], d2: "行政特区の光で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ユーフェミアの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH106_CARDS: [string[], (name: string) => GeneratedCard][] = [[B106_0_NAMES, b106_0Card], [B106_1_NAMES, b106_1Card], [B106_2_NAMES, b106_2Card], [B106_3_NAMES, b106_3Card], [B106_4_NAMES, b106_4Card], [B106_5_NAMES, b106_5Card], [B106_6_NAMES, b106_6Card], [B106_7_NAMES, b106_7Card], [B106_8_NAMES, b106_8Card], [B106_9_NAMES, b106_9Card], [B106_10_NAMES, b106_10Card], [B106_11_NAMES, b106_11Card], [B106_12_NAMES, b106_12Card], [B106_13_NAMES, b106_13Card], [B106_14_NAMES, b106_14Card], [B106_15_NAMES, b106_15Card], [B106_16_NAMES, b106_16Card], [B106_17_NAMES, b106_17Card], [B106_18_NAMES, b106_18Card], [B106_19_NAMES, b106_19Card]];
export function batch106Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH106_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ107: コードギアス 反逆のルルーシュ残り15（コーネリア・リ・ブリタニア、シュナイゼル・エル・ブリタニア、ギルフォード、ダールトン、V.V.、マオ、天子、黎星刻、ジノ・ヴァインベルグ、アーニャ・アールストレイム、ルキアーノ・ブラッドリー、ビスマルク・ヴァルトシュタイン、マリアンヌ・ヴィ・ブリタニア、シャルル・ジ・ブリタニア、皇神楽耶）。追加済みなし。裸名が他作品と衝突するものは衝突候補登録。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。全員絵あり。これでキュー終了。
export const B107_0_NAMES = ["コーネリア・リ・ブリタニア", "こーねりありぶりたにあ", "コーネリアリブリタニア", "コーネリア", "こーねりあ", "コーネリア・リ・ブリタニア（コードギアス 反逆のルルーシュ）"];
export function b107_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブリタニアの女神", classId: "knight", elementId: "flame", subElementId: "battle", hp: 270, atk: 40, spd: 42, form: "humanoid", species: "cgcornelia", skin: "#ffe3d0", hair: "#c94a8a", primary: "#6a1a2e", secondary: "#1a1a22", accent: "#f2d06a", s1: ["グロースター突撃", 272, "battle"], d1: "グロースター突撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["コーネリアの号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["コーネリアの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_1_NAMES = ["シュナイゼル・エル・ブリタニア", "しゅないぜるえるぶりたにあ", "シュナイゼルエルブリタニア", "シュナイゼル", "しゅないぜる", "シュナイゼル・エル・ブリタニア（コードギアス 反逆のルルーシュ）"];
export function b107_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白の皇子", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 260, atk: 38, spd: 40, form: "humanoid", species: "cgschneizel", skin: "#ffe3d0", hair: "#f2d98a", primary: "#ffffff", secondary: "#232a5e", accent: "#d92b3a", s1: ["ダモクレスの策", 268, "psycho"], d1: "ダモクレスの策で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["チェスの盤面", 170, "dark"], d2: "チェスの盤面で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["シュナイゼルの策謀", "急所に当たりやすい。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_2_NAMES = ["ギルフォード", "ぎるふぉーど", "ギルバート・G・P・ギルフォード", "ぎるばーとぎるふぉーど", "ギルバートギルフォード", "ギルフォード（コードギアス 反逆のルルーシュ）"];
export function b107_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "帝国の先槍", classId: "knight", elementId: "battle", subElementId: "brave", hp: 266, atk: 39, spd: 43, form: "humanoid", species: "cggilford", skin: "#ffe3d0", hair: "#1a1a22", primary: "#6a1a2e", secondary: "#f2d06a", accent: "#c8ccd8", s1: ["帝国の先槍", 266, "battle"], d1: "帝国の先槍で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ギルフォード連携", 170, "brave"], d2: "ギルフォード連携で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["ギルフォードの根性", "致命傷を受けてもHP1で一度だけ耐える。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_3_NAMES = ["ダールトン", "だーるとん", "アンドレアス・ダールトン", "あんどれあすだーるとん", "アンドレアスダールトン", "ダールトン（コードギアス 反逆のルルーシュ）"];
export function b107_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コーネリアの懐刀", classId: "knight", elementId: "earth", subElementId: "battle", hp: 272, atk: 38, spd: 38, form: "humanoid", species: "cgdalton", skin: "#ffe3d0", hair: "#8a8f9a", primary: "#6a1a2e", secondary: "#f2d06a", accent: "#ffffff", s1: ["ダールトンの重撃", 264, "earth"], d1: "ダールトンの重撃で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["グラストンベリー連携", 172, "battle"], d2: "グラストンベリー連携で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ダールトンの執念", "ダメージを受けるたび、こうげき段階が1上がる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_4_NAMES = ["V.V.", "ブイツー", "ぶイツー", "ぶいつー", "VV", "V2", "V.V.（コードギアス 反逆のルルーシュ）"];
export function b107_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不老不死の教主", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 254, atk: 37, spd: 44, form: "humanoid", species: "cgvv", skin: "#ffe3d0", hair: "#f2e3a0", primary: "#ffffff", secondary: "#6a2a7a", accent: "#8a4ad8", s1: ["不死の契約", 262, "dark"], d1: "不死の契約で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["ギアス教団の闇", 168, "psycho"], d2: "ギアス教団の闇で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["V.V.の癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_5_NAMES = ["マオ（コードギアス 反逆のルルーシュ）", "コードギアスのマオ"];
export function b107_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心を読むギアス使い", classId: "assassin", elementId: "psycho", subElementId: "dark", hp: 250, atk: 38, spd: 46, form: "humanoid", species: "cgmao", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#1a1a22", secondary: "#8a4ad8", accent: "#d92b3a", s1: ["心を読むギアス", 260, "psycho"], d1: "心を読むギアスで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["マオの絶叫", 166, "dark"], d2: "マオの絶叫で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["マオの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_6_NAMES = ["天子", "てんこ", "テンコ", "蒋麗華", "しょうれいか", "ショウレイカ", "天子（コードギアス 反逆のルルーシュ）", "天子（コードギアス 反逆のルルーシュ）"];
export function b107_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "中華連邦の天子", classId: "priest", elementId: "lovely", subElementId: "light", hp: 246, atk: 35, spd: 37, form: "humanoid", species: "cgtianzi", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#d92b3a", secondary: "#f2d06a", accent: "#7ac8e8", s1: ["天子の祈り", 0, "lovely"], d1: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", s2: ["朱禁城の光", 170, "light"], d2: "朱禁城の光で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["天子の絆", "味方が全員生存している間、与えるダメージが1.2倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_7_NAMES = ["黎星刻", "りーしんくー", "リーシンクー", "星刻", "しんくー", "黎星刻（コードギアス 反逆のルルーシュ）"];
export function b107_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "中華連邦の麒麟児", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 268, atk: 40, spd: 47, form: "humanoid", species: "cgxingke", skin: "#ffe3d0", hair: "#1a2a4a", primary: "#ffffff", secondary: "#232a5e", accent: "#f2d06a", s1: ["星刻の剣閃", 274, "battle"], d1: "星刻の剣閃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["神虎の咆哮", 172, "wind"], d2: "神虎の咆哮で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["星刻の先手", "すばやさに関係なく先に行動する。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_8_NAMES = ["ジノ・ヴァインベルグ", "じのゔぁいんべるぐ", "ジノヴァインベルグ", "ジノ", "じの", "ジノ・ヴァインベルグ（コードギアス 反逆のルルーシュ）"];
export function b107_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナイトオブスリー", classId: "knight", elementId: "wind", subElementId: "battle", hp: 262, atk: 39, spd: 48, form: "humanoid", species: "cggino", skin: "#ffe3d0", hair: "#f2d06a", primary: "#2e5b4a", secondary: "#6a2a7a", accent: "#7ac8e8", s1: ["トリスタン急降下", 268, "wind"], d1: "トリスタン急降下で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ジノの旋風", 170, "battle"], d2: "ジノの旋風で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ジノの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_9_NAMES = ["アーニャ・アールストレイム", "あーにゃあーるすとれいむ", "アーニャアールストレイム", "アーニャ", "あーにゃ", "アーニャ・アールストレイム（コードギアス 反逆のルルーシュ）", "アーニャ（コードギアス 反逆のルルーシュ）"];
export function b107_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナイトオブシックス", classId: "knight", elementId: "metal", subElementId: "lovely", hp: 258, atk: 38, spd: 41, form: "humanoid", species: "cganya", skin: "#ffe3d0", hair: "#f28bb4", primary: "#ffffff", secondary: "#f7c8d8", accent: "#d92b3a", s1: ["モルドレッド砲撃", 270, "metal"], d1: "モルドレッド砲撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["記録の嵐", 168, "lovely"], d2: "記録の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["アーニャの策謀", "急所に当たりやすい。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_10_NAMES = ["ルキアーノ・ブラッドリー", "るきあーのぶらっどりー", "ルキアーノブラッドリー", "ルキアーノ", "るきあーの", "ルキアーノ・ブラッドリー（コードギアス 反逆のルルーシュ）"];
export function b107_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブリタニアの吸血鬼", classId: "assassin", elementId: "dark", subElementId: "flame", hp: 260, atk: 40, spd: 45, form: "humanoid", species: "cgluciano", skin: "#ffe3d0", hair: "#f28c28", primary: "#1a1a22", secondary: "#6a1a2e", accent: "#d92b3a", s1: ["パーシヴァルの爪", 272, "dark"], d1: "パーシヴァルの爪で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["虐殺の炎嵐", 172, "flame"], d2: "虐殺の炎嵐で敵全体を遠距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["ルキアーノの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_11_NAMES = ["ビスマルク・ヴァルトシュタイン", "びすまるくゔぁるとしゅたいん", "ビスマルクヴァルトシュタイン", "ビスマルク", "びすまるく", "ビスマルク・ヴァルトシュタイン（コードギアス 反逆のルルーシュ）"];
export function b107_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナイトオブワン", classId: "knight", elementId: "brave", subElementId: "metal", hp: 274, atk: 40, spd: 39, form: "humanoid", species: "cgbismarck", skin: "#ffe3d0", hair: "#2a2a3a", primary: "#ffffff", secondary: "#f2d06a", accent: "#232a5e", s1: ["ギャラハッドの聖剣", 274, "brave"], d1: "ギャラハッドの聖剣で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["ナイトオブワンの号令", 0, "metal"], d2: "味方全体のこうげきを1段階アップさせる。クールタイム2ターン。", ab: ["ビスマルクの根性", "致命傷を受けてもHP1で一度だけ耐える。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_12_NAMES = ["マリアンヌ・ヴィ・ブリタニア", "まりあんぬゔぃぶりたにあ", "マリアンヌヴィブリタニア", "マリアンヌ", "まりあんぬ", "マリアンヌ・ヴィ・ブリタニア（コードギアス 反逆のルルーシュ）"];
export function b107_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "閃光のマリアンヌ", classId: "knight", elementId: "light", subElementId: "brave", hp: 264, atk: 39, spd: 44, form: "humanoid", species: "cgmarianne", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#f2d06a", accent: "#f28bb4", s1: ["閃光のマリアンヌ", 268, "light"], d1: "閃光のマリアンヌで敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ガニメデ連携", 170, "brave"], d2: "ガニメデ連携で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["マリアンヌの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_13_NAMES = ["シャルル・ジ・ブリタニア", "しゃるるじぶりたにあ", "シャルルジブリタニア", "シャルル", "しゃるる", "シャルル・ジ・ブリタニア（コードギアス 反逆のルルーシュ）", "シャルル（コードギアス 反逆のルルーシュ）"];
export function b107_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神聖ブリタニア帝国皇帝", classId: "mage", elementId: "dark", subElementId: "light", hp: 272, atk: 39, spd: 36, form: "humanoid", species: "cgcharles", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#ffffff", secondary: "#f2d06a", accent: "#6a2a7a", s1: ["嘘のない世界", 270, "dark"], d1: "嘘のない世界で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["皇帝の威圧嵐", 174, "light"], d2: "皇帝の威圧嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["シャルルの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B107_14_NAMES = ["皇神楽耶", "すめらぎかぐや", "スメラギカグヤ", "神楽耶", "かぐや", "皇神楽耶（コードギアス 反逆のルルーシュ）"];
export function b107_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "日本解放戦線の姫君", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 252, atk: 36, spd: 40, form: "humanoid", species: "cgkaguya", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#d92b3a", accent: "#f2d06a", s1: ["神楽耶の采配", 0, "lovely"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["桜花の舞嵐", 172, "wind"], d2: "桜花の舞嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["神楽耶の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。コードギアス 反逆のルルーシュの共鳴：自分以外のコードギアス 反逆のルルーシュの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH107_CARDS: [string[], (name: string) => GeneratedCard][] = [[B107_0_NAMES, b107_0Card], [B107_1_NAMES, b107_1Card], [B107_2_NAMES, b107_2Card], [B107_3_NAMES, b107_3Card], [B107_4_NAMES, b107_4Card], [B107_5_NAMES, b107_5Card], [B107_6_NAMES, b107_6Card], [B107_7_NAMES, b107_7Card], [B107_8_NAMES, b107_8Card], [B107_9_NAMES, b107_9Card], [B107_10_NAMES, b107_10Card], [B107_11_NAMES, b107_11Card], [B107_12_NAMES, b107_12Card], [B107_13_NAMES, b107_13Card], [B107_14_NAMES, b107_14Card]];
export function batch107Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH107_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ108: 女子高生の無駄づかい16（バカ、ヲタ、ロボ、ロリ、ヤマイ、マジメ、マジョ、リリィ、ワセダ、USB、コハク、ノラ、ヒメ、シーキョン、ぴーなっつP、スズキ）＋バイオハザード先頭4（クリス、ジル、レオン、クレア）。追加済みなし。裸名が他作品と衝突するものは衝突候補登録。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。スズキのみ絵未生成。
export const B108_0_NAMES = ["バカ", "ばか", "田中望", "たなかのぞむ", "タナカノゾム", "田中望（女子高生の無駄づかい）", "バカ（女子高生の無駄づかい）"];
export function b108_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無駄づかいの元凶", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 258, atk: 37, spd: 44, form: "humanoid", species: "jkmbaka", skin: "#ffe3d0", hair: "#a86a3a", primary: "#f2e3c0", secondary: "#d92b3a", accent: "#f28c28", s1: ["バカの無駄話", 256, "normal"], d1: "バカの無駄話で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["教室の大騒ぎ", 170, "lovely"], d2: "教室の大騒ぎで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["バカの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_1_NAMES = ["ヲタ", "をた", "オタ", "おた", "菊池茜", "きくちあかね", "キクチアカネ", "菊池茜（女子高生の無駄づかい）", "ヲタ（女子高生の無駄づかい）"];
export function b108_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "恋多き漫画家志望", classId: "hero", elementId: "lovely", subElementId: "psycho", hp: 252, atk: 36, spd: 42, form: "humanoid", species: "jkmwota", skin: "#ffe3d0", hair: "#a84a3a", primary: "#f2e3c0", secondary: "#d92b3a", accent: "#f28bb4", s1: ["ヲタの原稿嵐", 168, "psycho"], d1: "ヲタの原稿嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["尊さの叫び", 262, "lovely"], d2: "尊さの叫びで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["ヲタの策謀", "急所に当たりやすい。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_2_NAMES = ["ロボ（女子高生の無駄づかい）", "ロボ", "ろぼ", "鷺宮しおり", "さぎのみやしおり", "サギノミヤシオリ", "鷺宮しおり（女子高生の無駄づかい）"];
export function b108_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無表情の天才少女", classId: "mage", elementId: "water", subElementId: "psycho", hp: 260, atk: 38, spd: 40, form: "humanoid", species: "jkmrobo", skin: "#ffe3d0", hair: "#3a4a6a", primary: "#7ac8e8", secondary: "#ffffff", accent: "#2a9df4", s1: ["微生物の培養", 266, "water"], d1: "微生物の培養で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["ロボの論理嵐", 170, "psycho"], d2: "ロボの論理嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["ロボの策謀", "急所に当たりやすい。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_3_NAMES = ["ロリ", "ろり", "百井咲久", "ももいさく", "モモイサク", "百井咲久（女子高生の無駄づかい）", "ロリ（女子高生の無駄づかい）"];
export function b108_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "反抗期中の良い子", classId: "hero", elementId: "flame", subElementId: "battle", hp: 248, atk: 38, spd: 46, form: "humanoid", species: "jkmloli", skin: "#ffe3d0", hair: "#c9a06a", primary: "#f2e3c0", secondary: "#d92b3a", accent: "#f28c28", s1: ["ロリの反抗キック", 264, "battle"], d1: "ロリの反抗キックで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["かわいい言うな嵐", 166, "flame"], d2: "かわいい言うな嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ロリの執念", "ダメージを受けるたび、こうげき段階が1上がる。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_4_NAMES = ["ヤマイ", "やまい", "山本美波", "やまもとみなみ", "ヤマモトミナミ", "山本美波（女子高生の無駄づかい）", "ヤマイ（女子高生の無駄づかい）"];
export function b108_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "重度の中二病", classId: "mage", elementId: "dark", subElementId: "wind", hp: 254, atk: 37, spd: 43, form: "humanoid", species: "jkmyamai", skin: "#ffe3d0", hair: "#f2d06a", primary: "#5a5a72", secondary: "#ffffff", accent: "#3ecf5a", s1: ["ヤマイの封印されし右腕", 268, "dark"], d1: "ヤマイの封印されし右腕で敵1体を近距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["闇の眷属召喚嵐", 168, "wind"], d2: "闇の眷属召喚嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ヤマイの悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_5_NAMES = ["マジメ", "まじめ", "一奏", "にのまえかなで", "ニノマエカナデ", "一奏（女子高生の無駄づかい）", "マジメ（女子高生の無駄づかい）"];
export function b108_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "体と頭が弱い優等生", classId: "hero", elementId: "light", subElementId: "battle", hp: 262, atk: 38, spd: 41, form: "humanoid", species: "jkmmajime", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#f2e3c0", secondary: "#d92b3a", accent: "#232a5e", s1: ["マジメの数学解法", 260, "light"], d1: "マジメの数学解法で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["優等生の号令", 0, "battle"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["マジメの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_6_NAMES = ["マジョ", "まじょ", "久条翡翠", "くじょうひすい", "クジョウヒスイ", "久条翡翠（女子高生の無駄づかい）", "マジョ（女子高生の無駄づかい）"];
export function b108_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オカルト少女", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 250, atk: 37, spd: 38, form: "humanoid", species: "jkmmajo", skin: "#ffe3d0", hair: "#4a2a6a", primary: "#8a8f9a", secondary: "#ffffff", accent: "#8a4ad8", s1: ["マジョの呪術", 264, "dark"], d1: "マジョの呪術で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["オカルト嵐", 168, "psycho"], d2: "オカルト嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["マジョの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_7_NAMES = ["リリィ（女子高生の無駄づかい）", "リリィ", "りりぃ", "染谷リリィ", "そめやりりぃ", "ソメヤリリィ", "染谷リリィ（女子高生の無駄づかい）"];
export function b108_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小悪魔百合少女", classId: "hero", elementId: "lovely", subElementId: "light", hp: 256, atk: 37, spd: 44, form: "humanoid", species: "jkmlily", skin: "#ffe3d0", hair: "#f2e3a0", primary: "#f2e3c0", secondary: "#d92b3a", accent: "#f28bb4", s1: ["リリィの百合の香り", 258, "lovely"], d1: "リリィの百合の香りで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["小悪魔の微笑み嵐", 170, "light"], d2: "小悪魔の微笑み嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["リリィの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_8_NAMES = ["ワセダ", "わせだ", "佐渡正敬", "さわたりまさたか", "サワタリマサタカ", "低所得P", "ていしょとくぴー", "テイショトクピー", "佐渡正敬（女子高生の無駄づかい）", "ワセダ（女子高生の無駄づかい）"];
export function b108_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "有名大学卒の担任教師", classId: "mage", elementId: "psycho", subElementId: "thunder", hp: 264, atk: 38, spd: 42, form: "humanoid", species: "jkmwaseda", skin: "#ffe3d0", hair: "#1a1a22", primary: "#232a5e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ワセダの数学講義", 262, "psycho"], d1: "ワセダの数学講義で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["低所得Pの楽曲嵐", 172, "thunder"], d2: "低所得Pの楽曲嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ワセダの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_9_NAMES = ["USB", "usb", "ユーエスビー", "ゆーえすびー", "三上理恵", "みかみりえ", "ミカミリエ", "三上理恵（女子高生の無駄づかい）", "USB（女子高生の無駄づかい）"];
export function b108_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "充電が命の少女", classId: "mage", elementId: "thunder", subElementId: "metal", hp: 248, atk: 36, spd: 45, form: "humanoid", species: "jkmusb", skin: "#ffe3d0", hair: "#1a1a22", primary: "#f2e3c0", secondary: "#d92b3a", accent: "#f4c92f", s1: ["USBケーブル接続", 256, "thunder"], d1: "USBケーブル接続で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["充電切れの嵐", 166, "metal"], d2: "充電切れの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["USBの先手", "すばやさに関係なく先に行動する。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_10_NAMES = ["コハク（女子高生の無駄づかい）", "コハク", "こはく", "久条琥珀", "くじょうこはく", "クジョウコハク", "久条琥珀（女子高生の無駄づかい）"];
export function b108_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マジョの双子の妹", classId: "priest", elementId: "light", subElementId: "lovely", hp: 252, atk: 35, spd: 40, form: "humanoid", species: "jkmkohaku", skin: "#ffe3d0", hair: "#4a2a6a", primary: "#232a5e", secondary: "#ffffff", accent: "#f2a03a", s1: ["コハクの手当て", 0, "lovely"], d1: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", s2: ["琥珀色の光嵐", 168, "light"], d2: "琥珀色の光嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["コハクの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_11_NAMES = ["ノラ（女子高生の無駄づかい）", "ノラ", "のら", "野原愛莉", "のばらあいり", "ノバラアイリ", "野原愛莉（女子高生の無駄づかい）"];
export function b108_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人間不信の愛猫家", classId: "hero", elementId: "earth", subElementId: "wind", hp: 250, atk: 36, spd: 47, form: "humanoid", species: "jkmnora", skin: "#ffe3d0", hair: "#4a3220", primary: "#f2e3c0", secondary: "#d92b3a", accent: "#f28c28", s1: ["ノラ猫の爪", 258, "earth"], d1: "ノラ猫の爪で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["野良猫の大集合嵐", 166, "wind"], d2: "野良猫の大集合嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ノラの先手", "すばやさに関係なく先に行動する。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_12_NAMES = ["ヒメ（女子高生の無駄づかい）", "ヒメ", "ひめ", "中村詩子", "なかむらうたこ", "ナカムラウタコ", "中村詩子（女子高生の無駄づかい）"];
export function b108_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お姫様気分の少女", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 248, atk: 35, spd: 43, form: "humanoid", species: "jkmhime", skin: "#ffe3d0", hair: "#f7a8c8", primary: "#ffffff", secondary: "#f28bb4", accent: "#f2d06a", s1: ["ヒメのわがまま", 254, "lovely"], d1: "ヒメのわがままで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["お姫様の号令", 0, "wind"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ヒメの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_13_NAMES = ["シーキョン", "しーきょん", "しいなきょうこ", "シイナキョウコ", "シーキョン（女子高生の無駄づかい）"];
export function b108_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謎の養護教諭", classId: "priest", elementId: "light", subElementId: "water", hp: 258, atk: 35, spd: 39, form: "humanoid", species: "jkmshikyon", skin: "#ffe3d0", hair: "#c9a06a", primary: "#ffffff", secondary: "#f2e3c0", accent: "#7ac8e8", s1: ["シーキョンの保健室", 0, "light"], d1: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", s2: ["眠気の嵐", 166, "water"], d2: "眠気の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["シーキョンの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_14_NAMES = ["ぴーなっつP", "ぴーなっつぴー", "ピーナッツピー", "ぴーなっつ", "ピーナッツP", "ぴーなっつP（女子高生の無駄づかい）"];
export function b108_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "比喩だらけの音楽P", classId: "mage", elementId: "earth", subElementId: "thunder", hp: 266, atk: 37, spd: 38, form: "humanoid", species: "jkmpeanuts", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#e8d8b0", secondary: "#8a6a3a", accent: "#f28c28", s1: ["ぴーなっつの比喩", 260, "earth"], d1: "ぴーなっつの比喩で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["即売会の熱気嵐", 170, "thunder"], d2: "即売会の熱気嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ぴーなっつの根性", "致命傷を受けてもHP1で一度だけ耐える。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_15_NAMES = ["スズキ", "すずき", "鈴木正義", "すずきまさよし", "スズキマサヨシ", "鈴木正義（女子高生の無駄づかい）", "スズキ（女子高生の無駄づかい）"];
export function b108_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義感の強い警察官", classId: "knight", elementId: "brave", subElementId: "battle", hp: 268, atk: 39, spd: 41, form: "humanoid", species: "jkmsuzuki", skin: "#ffe3d0", hair: "#1a1a22", primary: "#232a5e", secondary: "#ffffff", accent: "#d92b3a", s1: ["スズキの職務質問", 264, "brave"], d1: "スズキの職務質問で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["交番の号令", 0, "battle"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["スズキの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。女子高生の無駄づかいの共鳴：自分以外の女子高生の無駄づかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_16_NAMES = ["クリス・レッドフィールド", "くりすれっどふぃーるど", "クリスレッドフィールド", "クリス", "くりす", "クリス・レッドフィールド（バイオハザード）", "Chris Redfield"];
export function b108_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "BSAAの英雄", classId: "knight", elementId: "battle", subElementId: "brave", hp: 274, atk: 40, spd: 42, form: "humanoid", species: "bhchris", skin: "#ffe3d0", hair: "#4a3220", primary: "#3a3f4a", secondary: "#8a7a5a", accent: "#d92b3a", s1: ["クリスの格闘術", 272, "battle"], d1: "クリスの格闘術で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["BSAAの援護射撃", 170, "brave"], d2: "BSAAの援護射撃で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["クリスの根性", "致命傷を受けてもHP1で一度だけ耐える。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_17_NAMES = ["ジル・バレンタイン", "じるばれんたいん", "ジルバレンタイン", "ジル", "じる", "ジル・バレンタイン（バイオハザード）", "Jill Valentine"];
export function b108_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "S.T.A.R.S.の鍵開け名人", classId: "assassin", elementId: "metal", subElementId: "battle", hp: 262, atk: 39, spd: 46, form: "humanoid", species: "bhjill", skin: "#ffe3d0", hair: "#6b4a2a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7ac8e8", s1: ["ジルの精密射撃", 268, "metal"], d1: "ジルの精密射撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ラクーンシティ脱出嵐", 168, "battle"], d2: "ラクーンシティ脱出嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ジルの先手", "すばやさに関係なく先に行動する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_18_NAMES = ["レオン・S・ケネディ", "れおんえすけねでぃ", "レオンSケネディ", "レオンケネディ", "レオン", "れおん", "レオン・S・ケネディ（バイオハザード）", "Leon S. Kennedy"];
export function b108_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ラクーンシティの新人警官", classId: "knight", elementId: "brave", subElementId: "metal", hp: 266, atk: 40, spd: 45, form: "humanoid", species: "bhleon", skin: "#ffe3d0", hair: "#6b4a2a", primary: "#6a4a2a", secondary: "#1a1a22", accent: "#c8ccd8", s1: ["レオンのナイフ捌き", 270, "brave"], d1: "レオンのナイフ捌きで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["大統領直属の援護嵐", 170, "metal"], d2: "大統領直属の援護嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["レオンの執念", "ダメージを受けるたび、こうげき段階が1上がる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B108_19_NAMES = ["クレア・レッドフィールド", "くれあれっどふぃーるど", "クレアレッドフィールド", "クレア", "くれあ", "クレア・レッドフィールド（バイオハザード）", "Claire Redfield"];
export function b108_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "兄を探す大学生", classId: "hero", elementId: "flame", subElementId: "brave", hp: 258, atk: 38, spd: 44, form: "humanoid", species: "bhclaire", skin: "#ffe3d0", hair: "#6b4a2a", primary: "#d92b3a", secondary: "#1a1a22", accent: "#f28c28", s1: ["クレアのグレネード", 266, "flame"], d1: "クレアのグレネードで敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["テラセイブの救援嵐", 168, "brave"], d2: "テラセイブの救援嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["クレアの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH108_CARDS: [string[], (name: string) => GeneratedCard][] = [[B108_0_NAMES, b108_0Card], [B108_1_NAMES, b108_1Card], [B108_2_NAMES, b108_2Card], [B108_3_NAMES, b108_3Card], [B108_4_NAMES, b108_4Card], [B108_5_NAMES, b108_5Card], [B108_6_NAMES, b108_6Card], [B108_7_NAMES, b108_7Card], [B108_8_NAMES, b108_8Card], [B108_9_NAMES, b108_9Card], [B108_10_NAMES, b108_10Card], [B108_11_NAMES, b108_11Card], [B108_12_NAMES, b108_12Card], [B108_13_NAMES, b108_13Card], [B108_14_NAMES, b108_14Card], [B108_15_NAMES, b108_15Card], [B108_16_NAMES, b108_16Card], [B108_17_NAMES, b108_17Card], [B108_18_NAMES, b108_18Card], [B108_19_NAMES, b108_19Card]];
export function batch108Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH108_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ109: バイオハザード残り16（ウェスカー〜マーカス、タイラントは追加済みのため無視）＋重複なし先頭4（シェバ、カルロス、ミハイル、ニコライ）＋繰り上げブラッド。裸名が他作品と衝突するものは衝突候補登録。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。全員絵あり。作品固有ギミック「バイオハザードの共鳴」＋ウイルス感染（毒）系効果。
export const B109_0_NAMES = ["アルバート・ウェスカー", "あるばーと・うぇすかー", "アルバートウェスカー", "ウェスカー", "うぇすかー", "ウェスカー（バイオハザード）", "Albert Wesker"];
export function b109_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "完全なる進化を望む男", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 276, atk: 40, spd: 48, form: "humanoid", species: "bhwesker", skin: "#ffe3d0", hair: "#d8c27a", primary: "#1a1a22", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["ウェスカーダッシュ", 272, "dark"], d1: "ウェスカーダッシュで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ウロボロスの触手嵐", 172, "battle"], d2: "ウロボロスの触手嵐で敵全体を近距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", ab: ["ウェスカープラン", "すばやさに関係なく先に行動する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_1_NAMES = ["エイダ・ウォン", "えいだ・うぉん", "エイダウォン", "エイダ・ウォン（バイオハザード）", "Ada Wong"];
export function b109_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謎多き女スパイ", classId: "assassin", elementId: "lovely", subElementId: "metal", hp: 260, atk: 39, spd: 47, form: "humanoid", species: "bhada", skin: "#ffe3d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#1a1a22", accent: "#f28bb4", s1: ["エイダのフックショット", 266, "metal"], d1: "エイダのフックショットで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["赤いドレスの魅了嵐", 168, "lovely"], d2: "赤いドレスの魅了嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["エイダの策謀", "急所に当たりやすい。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_2_NAMES = ["レベッカ・チェンバース", "れべっか・ちぇんばーす", "レベッカチェンバース", "レベッカ", "れべっか", "レベッカ・チェンバース（バイオハザード）", "Rebecca Chambers"];
export function b109_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "S.T.A.R.S.の衛生兵", classId: "priest", elementId: "light", subElementId: "water", hp: 254, atk: 36, spd: 42, form: "humanoid", species: "bhrebecca", skin: "#ffe3d0", hair: "#6b4a2a", primary: "#3a7d44", secondary: "#ffffff", accent: "#d92b3a", s1: ["レベッカの救急スプレー", 0, "light"], d1: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", s2: ["レベッカの援護射撃", 170, "water"], d2: "レベッカの援護射撃で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["レベッカの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_3_NAMES = ["バリー・バートン", "ばりー・ばーとん", "バリーバートン", "バリー", "ばりー", "バリー・バートン（バイオハザード）", "Barry Burton"];
export function b109_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "頼れるマグナム使い", classId: "knight", elementId: "battle", subElementId: "flame", hp: 272, atk: 40, spd: 38, form: "humanoid", species: "bhbarry", skin: "#ffe3d0", hair: "#4a3220", primary: "#b03a2a", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["バリーのマグナム", 274, "battle"], d1: "バリーのマグナムで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["バリーの家族愛嵐", 166, "flame"], d2: "バリーの家族愛嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["バリーの根性", "致命傷を受けてもHP1で一度だけ耐える。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_4_NAMES = ["ジェイク・ミューラー", "じぇいく・みゅーらー", "ジェイクミューラー", "ジェイク", "じぇいく", "ジェイク・ミューラー（バイオハザード）", "Jake Muller"];
export function b109_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ウェスカーの息子", classId: "hero", elementId: "battle", subElementId: "dark", hp: 268, atk: 40, spd: 44, form: "humanoid", species: "bhjake", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#23232e", secondary: "#5a5a72", accent: "#3ecf5a", s1: ["ジェイクの格闘術", 270, "battle"], d1: "ジェイクの格闘術で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["Cウイルスの拳嵐", 170, "dark"], d2: "Cウイルスの拳嵐で敵全体を近距離から打つ。20%の確率で相手を毒状態にする。", ab: ["ジェイクの執念", "ダメージを受けるたび、こうげき段階が1上がる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_5_NAMES = ["シェリー・バーキン", "しぇりー・ばーきん", "シェリーバーキン", "シェリー", "しぇりー", "シェリー・バーキン（バイオハザード）", "Sherry Birkin"];
export function b109_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Gウイルスの抗体を持つ少女", classId: "hero", elementId: "light", subElementId: "thunder", hp: 258, atk: 38, spd: 45, form: "humanoid", species: "bhsherry", skin: "#ffe3d0", hair: "#e8d27a", primary: "#ffffff", secondary: "#2a4d9b", accent: "#7ac8e8", s1: ["シェリーのスタンロッド", 264, "thunder"], d1: "シェリーのスタンロッドで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["シェリーの再生嵐", 0, "light"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["シェリーの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_6_NAMES = ["ヘレナ・ハーパー", "へれな・はーぱー", "ヘレナハーパー", "ヘレナ", "へれな", "ヘレナ・ハーパー（バイオハザード）", "Helena Harper"];
export function b109_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妹を想うシークレットサービス", classId: "knight", elementId: "brave", subElementId: "metal", hp: 264, atk: 39, spd: 43, form: "humanoid", species: "bhhelena", skin: "#ffe3d0", hair: "#6b4a2a", primary: "#8a6a3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ヘレナのショットガン", 268, "metal"], d1: "ヘレナのショットガンで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ヘレナの贖罪嵐", 168, "brave"], d2: "ヘレナの贖罪嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ヘレナの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_7_NAMES = ["ピアーズ・ニヴァンス", "ぴあーず・にゔぁんす", "ピアーズニヴァンス", "ピアーズ", "ぴあーず", "ピアーズ・ニヴァンス（バイオハザード）", "Piers Nivans"];
export function b109_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "BSAAの若き狙撃手", classId: "ranger", elementId: "wind", subElementId: "metal", hp: 262, atk: 39, spd: 46, form: "humanoid", species: "bhpiers", skin: "#ffe3d0", hair: "#4a3220", primary: "#3a5a3a", secondary: "#23232e", accent: "#7ac8e8", s1: ["ピアーズの対物ライフル", 270, "metal"], d1: "ピアーズの対物ライフルで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["ピアーズの援護嵐", 0, "wind"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ピアーズの先手", "すばやさに関係なく先に行動する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_8_NAMES = ["ルイス・セラ", "るいす・せら", "ルイスセラ", "ルイス", "るいす", "ルイス・セラ（バイオハザード）", "Luis Serra"];
export function b109_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陽気な元研究員", classId: "mage", elementId: "flame", subElementId: "psycho", hp: 256, atk: 38, spd: 44, form: "humanoid", species: "bhluis", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#8a4a2a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ルイスのレッド9", 262, "flame"], d1: "ルイスのレッド9で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。", s2: ["ルイスの機転嵐", 170, "psycho"], d2: "ルイスの機転嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ルイスの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_9_NAMES = ["アシュリー・グラハム", "あしゅりー・ぐらはむ", "アシュリーグラハム", "アシュリー", "あしゅりー", "アシュリー・グラハム（バイオハザード）", "Ashley Graham"];
export function b109_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大統領の娘", classId: "hero", elementId: "lovely", subElementId: "light", hp: 250, atk: 35, spd: 42, form: "humanoid", species: "bhashley", skin: "#ffe3d0", hair: "#e8d27a", primary: "#f28c28", secondary: "#8a6a3a", accent: "#f28bb4", s1: ["アシュリーのランタン", 256, "light"], d1: "アシュリーのランタンで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["アシュリーの応援嵐", 0, "lovely"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["アシュリーの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_10_NAMES = ["イーサン・ウィンターズ", "いーさん・うぃんたーず", "イーサンウィンターズ", "イーサン", "いーさん", "イーサン・ウィンターズ（バイオハザード）", "Ethan Winters"];
export function b109_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "家族を守る父親", classId: "hero", elementId: "earth", subElementId: "brave", hp: 266, atk: 39, spd: 41, form: "humanoid", species: "bhethan", skin: "#ffe3d0", hair: "#4a3220", primary: "#3a5a3a", secondary: "#23232e", accent: "#f4c92f", s1: ["イーサンの必死の抵抗", 266, "earth"], d1: "イーサンの必死の抵抗で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["菌根の再生嵐", 168, "brave"], d2: "菌根の再生嵐で敵全体を近距離から打つ。20%の確率で相手を毒状態にする。", ab: ["イーサンの根性", "致命傷を受けてもHP1で一度だけ耐える。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_11_NAMES = ["ミア・ウィンターズ", "みあ・うぃんたーず", "ミアウィンターズ", "ミア", "みあ", "ミア・ウィンターズ（バイオハザード）", "Mia Winters"];
export function b109_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベイカー家に囚われた妻", classId: "priest", elementId: "water", subElementId: "dark", hp: 254, atk: 37, spd: 40, form: "humanoid", species: "bhmia", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#e8d8b0", secondary: "#8a8f9a", accent: "#7ac8e8", s1: ["ミアの手当て", 0, "water"], d1: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", s2: ["ミアの豹変嵐", 172, "dark"], d2: "ミアの豹変嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["ミアの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_12_NAMES = ["ネメシス（バイオハザード）", "ねめしす", "ネメシス", "バイオハザードのネメシス", "追跡者", "ついせきしゃ", "Nemesis"];
export function b109_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "S.T.A.R.S.を追う追跡者", classId: "monster", elementId: "horror", subElementId: "dark", hp: 282, atk: 40, spd: 36, form: "humanoid", species: "bhnemesis", skin: "#ffe3d0", hair: "#5a4a4a", primary: "#23232e", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["ネメシスのロケットランチャー", 276, "horror"], d1: "ネメシスのロケットランチャーで敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["ネメシスの触手嵐", 174, "dark"], d2: "ネメシスの触手嵐で敵全体を近距離から打つ。20%の確率で相手を毒状態にする。", ab: ["ネメシスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_13_NAMES = ["ウィリアム・バーキン", "うぃりあむ・ばーきん", "ウィリアムバーキン", "ウィリアム", "うぃりあむ", "ウィリアム・バーキン（バイオハザード）", "William Birkin"];
export function b109_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Gウイルスの開発者", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 258, atk: 38, spd: 39, form: "humanoid", species: "bhwilliam", skin: "#ffe3d0", hair: "#d8c27a", primary: "#ffffff", secondary: "#8a8f9a", accent: "#8a4ad8", s1: ["Gウイルスの投与", 268, "dark"], d1: "Gウイルスの投与で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["ウィリアムの研究嵐", 168, "psycho"], d2: "ウィリアムの研究嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ウィリアムの策謀", "急所に当たりやすい。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_14_NAMES = ["ジェームス・マーカス", "じぇーむす・まーかす", "ジェームスマーカス", "マーカス", "まーかす", "ジェームス・マーカス（バイオハザード）", "James Marcus"];
export function b109_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アンブレラ創設者の一人", classId: "mage", elementId: "dark", subElementId: "water", hp: 262, atk: 38, spd: 40, form: "humanoid", species: "bhmarcus", skin: "#ffe3d0", hair: "#a86a3a", primary: "#e8e2d0", secondary: "#5a5a72", accent: "#3ecf5a", s1: ["ヒルの女王の襲撃", 266, "dark"], d1: "ヒルの女王の襲撃で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["マーカスの復讐嵐", 170, "water"], d2: "マーカスの復讐嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["マーカスの悪戯", "攻撃が当たったとき、25%の確率で相手を毒状態にする。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_15_NAMES = ["シェバ・アロマー", "しぇば・あろまー", "シェバアロマー", "シェバ", "しぇば", "シェバ・アロマー（バイオハザード）", "Sheva Alomar"];
export function b109_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "BSAA西アフリカ支部隊員", classId: "ranger", elementId: "earth", subElementId: "battle", hp: 264, atk: 39, spd: 46, form: "humanoid", species: "bhsheva", skin: "#ffe3d0", hair: "#1a1a22", primary: "#8a4ad8", secondary: "#23232e", accent: "#f4c92f", s1: ["シェバのロングボウ", 268, "earth"], d1: "シェバのロングボウで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["シェバの連携嵐", 170, "battle"], d2: "シェバの連携嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["シェバの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_16_NAMES = ["カルロス・オリヴェイラ", "かるろす・おりゔぇいら", "カルロスオリヴェイラ", "カルロス", "かるろす", "カルロス・オリヴェイラ（バイオハザード）", "Carlos Oliveira"];
export function b109_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "UBCSの陽気な傭兵", classId: "knight", elementId: "battle", subElementId: "flame", hp: 270, atk: 40, spd: 43, form: "humanoid", species: "bhcarlos", skin: "#ffe3d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#23232e", accent: "#f28c28", s1: ["カルロスのアサルトライフル", 270, "battle"], d1: "カルロスのアサルトライフルで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["カルロスの突撃嵐", 168, "flame"], d2: "カルロスの突撃嵐で敵全体を近距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["カルロスの執念", "ダメージを受けるたび、こうげき段階が1上がる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_17_NAMES = ["ミハイル・ヴィクトール", "みはいる・ゔぃくとーる", "ミハイルヴィクトール", "ミハイル", "みはいる", "ミハイル・ヴィクトール（バイオハザード）", "Mikhail Victor"];
export function b109_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "UBCSデルタ小隊隊長", classId: "knight", elementId: "metal", subElementId: "earth", hp: 274, atk: 39, spd: 37, form: "humanoid", species: "bhmikhail", skin: "#ffe3d0", hair: "#8a8f9a", primary: "#3a5a3a", secondary: "#23232e", accent: "#d92b3a", s1: ["ミハイルの号令射撃", 266, "metal"], d1: "ミハイルの号令射撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ミハイルの殿嵐", 0, "earth"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ミハイルの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_18_NAMES = ["ニコライ・ジノビエフ", "にこらい・じのびえふ", "ニコライジノビエフ", "ニコライ", "にこらい", "ニコライ・ジノビエフ（バイオハザード）", "Nikolai Zinoviev"];
export function b109_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷酷な監視員", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 264, atk: 39, spd: 44, form: "humanoid", species: "bhnikolai", skin: "#ffe3d0", hair: "#8a8f9a", primary: "#3a3f4a", secondary: "#23232e", accent: "#d92b3a", s1: ["ニコライの暗殺", 270, "dark"], d1: "ニコライの暗殺で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ニコライの取引嵐", 166, "metal"], d2: "ニコライの取引嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ニコライの策謀", "急所に当たりやすい。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B109_19_NAMES = ["ブラッド・ヴィッカーズ", "ぶらっど・ゔぃっかーず", "ブラッドヴィッカーズ", "ブラッド", "ぶらっど", "ブラッド・ヴィッカーズ（バイオハザード）", "Brad Vickers"];
export function b109_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "S.T.A.R.S.のヘリパイロット", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 256, atk: 37, spd: 45, form: "humanoid", species: "bhbrad", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#f4c92f", secondary: "#23232e", accent: "#7ac8e8", s1: ["ブラッドの援護射撃", 260, "battle"], d1: "ブラッドの援護射撃で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ブラッドの脱出嵐", 168, "wind"], d2: "ブラッドの脱出嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ブラッドの先手", "すばやさに関係なく先に行動する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH109_CARDS: [string[], (name: string) => GeneratedCard][] = [[B109_0_NAMES, b109_0Card], [B109_1_NAMES, b109_1Card], [B109_2_NAMES, b109_2Card], [B109_3_NAMES, b109_3Card], [B109_4_NAMES, b109_4Card], [B109_5_NAMES, b109_5Card], [B109_6_NAMES, b109_6Card], [B109_7_NAMES, b109_7Card], [B109_8_NAMES, b109_8Card], [B109_9_NAMES, b109_9Card], [B109_10_NAMES, b109_10Card], [B109_11_NAMES, b109_11Card], [B109_12_NAMES, b109_12Card], [B109_13_NAMES, b109_13Card], [B109_14_NAMES, b109_14Card], [B109_15_NAMES, b109_15Card], [B109_16_NAMES, b109_16Card], [B109_17_NAMES, b109_17Card], [B109_18_NAMES, b109_18Card], [B109_19_NAMES, b109_19Card]];
export function batch109Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH109_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ110: バイオハザード(重複なし)残り15（エンリコ〜ミランダ）＋バイオハザード(重複なし)先頭5（ビリー、アルフレッド、ケンド、ベン、ジョセフ）。裸名が他作品と衝突するものは衝突候補登録し、裸名は候補経由でのみ召喚する。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。スティーブ・バーンサイドのみ絵未生成。作品固有ギミック「バイオハザードの共鳴」＋ウイルス感染（毒）系効果。
export const B110_0_NAMES = ["エンリコ・マリーニ", "えんりこ・まりーに", "エンリコマリーニ", "エンリコ", "えんりこ", "エンリコ・マリーニ（バイオハザード）", "Enrico Marini"];
export function b110_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "S.T.A.R.S.ブラヴォーチーム隊長", classId: "knight", elementId: "brave", subElementId: "metal", hp: 268, atk: 38, spd: 40, form: "humanoid", species: "bhenrico", skin: "#ffe3d0", hair: "#8a8f9a", primary: "#3a5a3a", secondary: "#8a8f9a", accent: "#f4c92f", s1: ["エンリコの号令射撃", 264, "metal"], d1: "エンリコの号令射撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["アルファチーム連携嵐", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["エンリコの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_1_NAMES = ["リチャード・エイケン", "りちゃーど・えいけん", "リチャードエイケン", "リチャード・エイケン（バイオハザード）", "Richard Aiken"];
export function b110_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "通信担当の若き隊員", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 258, atk: 38, spd: 44, form: "humanoid", species: "bhrichard", skin: "#ffe3d0", hair: "#6b4a2a", primary: "#b06a2a", secondary: "#3a5a3a", accent: "#f4c92f", s1: ["リチャードのショットガン", 262, "battle"], d1: "リチャードのショットガンで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["書庫の死闘嵐", 168, "wind"], d2: "書庫の死闘嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["リチャードの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_2_NAMES = ["ブライアン・アイアンズ", "ぶらいあん・あいあんず", "ブライアンアイアンズ", "ブライアン・アイアンズ（バイオハザード）", "Brian Irons"];
export function b110_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "腐敗したラクーン署長", classId: "knight", elementId: "earth", subElementId: "dark", hp: 274, atk: 39, spd: 36, form: "humanoid", species: "bhirons", skin: "#ffe3d0", hair: "#8a8f9a", primary: "#5a4a3a", secondary: "#23232e", accent: "#d92b3a", s1: ["署長の剥製コレクション", 266, "dark"], d1: "署長の剥製コレクションで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ラクーン署の威圧嵐", 166, "earth"], d2: "ラクーン署の威圧嵐で敵全体を近距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["ブライアンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_3_NAMES = ["アネット・バーキン", "あねっと・ばーきん", "アネットバーキン", "アネット", "あねっと", "アネット・バーキン（バイオハザード）", "Annette Birkin"];
export function b110_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Gウイルスを守る研究員", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 256, atk: 38, spd: 41, form: "humanoid", species: "bhannette", skin: "#ffe3d0", hair: "#a86a3a", primary: "#ffffff", secondary: "#8a4ad8", accent: "#3ecf5a", s1: ["Gウイルスのサンプル", 264, "dark"], d1: "Gウイルスのサンプルで敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["研究員の執念嵐", 168, "psycho"], d2: "研究員の執念嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["アネットの悪戯", "攻撃が当たったとき、25%の確率で相手を毒状態にする。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_4_NAMES = ["ハンク（バイオハザード）", "はんく（ばいおはざーど）", "ハンク", "はんく", "バイオハザードのハンク", "HUNK"];
export function b110_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死神と呼ばれる工作員", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 270, atk: 40, spd: 47, form: "humanoid", species: "bhhunk", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["ハンクのサブマシンガン", 272, "metal"], d1: "ハンクのサブマシンガンで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["死神の脱出嵐", 170, "dark"], d2: "死神の脱出嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ハンクの先手", "すばやさに関係なく先に行動する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_5_NAMES = ["アレクシア・アシュフォード", "あれくしあ・あしゅふぉーど", "アレクシアアシュフォード", "アレクシア", "あれくしあ", "アレクシア・アシュフォード（バイオハザード）", "Alexia Ashford"];
export function b110_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アシュフォード家の女王", classId: "mage", elementId: "flame", subElementId: "dark", hp: 272, atk: 40, spd: 40, form: "humanoid", species: "bhalexia", skin: "#ffe3d0", hair: "#e8d27a", primary: "#5a2a6a", secondary: "#23232e", accent: "#f4c92f", s1: ["アレクシアの炎", 274, "flame"], d1: "アレクシアの炎で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["女王アリの号令嵐", 172, "dark"], d2: "女王アリの号令嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["アレクシアの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_6_NAMES = ["スティーブ・バーンサイド", "すてぃーぶ・ばーんさいど", "スティーブバーンサイド", "スティーブ・バーンサイド（バイオハザード）", "Steve Burnside"];
export function b110_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロックフォート島の少年", classId: "hero", elementId: "battle", subElementId: "flame", hp: 260, atk: 39, spd: 45, form: "humanoid", species: "bhsteve", skin: "#ffe3d0", hair: "#a86a3a", primary: "#3a5a3a", secondary: "#23232e", accent: "#f28c28", s1: ["スティーブの双拳銃", 264, "battle"], d1: "スティーブの双拳銃で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["刑務所脱出嵐", 168, "flame"], d2: "刑務所脱出嵐で敵全体を近距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["スティーブの執念", "ダメージを受けるたび、こうげき段階が1上がる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_7_NAMES = ["オズムンド・サドラー", "おずむんど・さどらー", "オズムンドサドラー", "サドラー", "さどらー", "オズムンド・サドラー（バイオハザード）", "Osmund Saddler"];
export function b110_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロス・イルミナドス教祖", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 268, atk: 39, spd: 38, form: "humanoid", species: "bhsaddler", skin: "#ffe3d0", hair: "#8a8f9a", primary: "#2a4d9b", secondary: "#f4c92f", accent: "#3ecf5a", s1: ["プラーガの触手", 270, "dark"], d1: "プラーガの触手で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["ロス・イルミナドスの説教嵐", 170, "psycho"], d2: "ロス・イルミナドスの説教嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["サドラーの悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_8_NAMES = ["ラモン・サラザール", "らもん・さらざーる", "ラモンサラザール", "サラザール", "さらざーる", "ラモン・サラザール（バイオハザード）", "Ramon Salazar"];
export function b110_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "古城の若き城主", classId: "mage", elementId: "earth", subElementId: "dark", hp: 254, atk: 37, spd: 42, form: "humanoid", species: "bhsalazar", skin: "#ffe3d0", hair: "#e8e2d0", primary: "#2a3a5e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["サラザールの罠", 260, "earth"], d1: "サラザールの罠で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["古城の仕掛け嵐", 166, "dark"], d2: "古城の仕掛け嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["サラザールの策謀", "急所に当たりやすい。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_9_NAMES = ["ジャック・ベイカー", "じゃっく・べいかー", "ジャックベイカー", "ジャック・ベイカー（バイオハザード）", "Jack Baker"];
export function b110_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベイカー家の家長", classId: "monster", elementId: "horror", subElementId: "earth", hp: 280, atk: 40, spd: 37, form: "humanoid", species: "bhjackbaker", skin: "#ffe3d0", hair: "#8a8f9a", primary: "#d8c27a", secondary: "#5a4a3a", accent: "#d92b3a", s1: ["ジャックのシャベル", 274, "earth"], d1: "ジャックのシャベルで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ベイカー家の食卓嵐", 172, "horror"], d2: "ベイカー家の食卓嵐で敵全体を近距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", ab: ["ジャックの根性", "致命傷を受けてもHP1で一度だけ耐える。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_10_NAMES = ["マルガレット・ベイカー", "まるがれっと・べいかー", "マルガレットベイカー", "マルガレット", "まるがれっと", "マルガレット・ベイカー（バイオハザード）", "Marguerite Baker"];
export function b110_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "虫を操るベイカー夫人", classId: "mage", elementId: "horror", subElementId: "wind", hp: 262, atk: 38, spd: 39, form: "humanoid", species: "bhmarguerite", skin: "#ffe3d0", hair: "#5a4a3a", primary: "#e8d8b0", secondary: "#3a5a3a", accent: "#f28c28", s1: ["マルガレットのランタン", 264, "horror"], d1: "マルガレットのランタンで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["虫の群れ嵐", 170, "wind"], d2: "虫の群れ嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["マルガレットの悪戯", "攻撃が当たったとき、25%の確率で相手を毒状態にする。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_11_NAMES = ["ルーカス・ベイカー", "るーかす・べいかー", "ルーカスベイカー", "ルーカス", "るーかす", "ルーカス・ベイカー（バイオハザード）", "Lucas Baker"];
export function b110_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トラップ好きの長男", classId: "assassin", elementId: "flame", subElementId: "psycho", hp: 258, atk: 38, spd: 46, form: "humanoid", species: "bhlucas", skin: "#ffe3d0", hair: "#a86a3a", primary: "#23232e", secondary: "#3a3f4a", accent: "#f28c28", s1: ["ルーカスの爆弾トラップ", 268, "flame"], d1: "ルーカスの爆弾トラップで敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["誕生日パーティー嵐", 168, "psycho"], d2: "誕生日パーティー嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ルーカスの策謀", "急所に当たりやすい。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_12_NAMES = ["ゾイ・ベイカー", "ぞい・べいかー", "ゾイベイカー", "ゾイ", "ぞい", "ゾイ・ベイカー（バイオハザード）", "Zoe Baker"];
export function b110_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "家族を案じる娘", classId: "priest", elementId: "water", subElementId: "light", hp: 256, atk: 36, spd: 43, form: "humanoid", species: "bhzoe", skin: "#ffe3d0", hair: "#1a1a22", primary: "#8a4a2a", secondary: "#ffffff", accent: "#7ac8e8", s1: ["ゾイの血清", 0, "light"], d1: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", s2: ["トレーラーの援護嵐", 166, "water"], d2: "トレーラーの援護嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ゾイの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_13_NAMES = ["エヴリン", "えゔりん", "エブリン", "えぶりん", "エヴリン（バイオハザード）", "Eveline"];
export function b110_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "菌を操る少女", classId: "mage", elementId: "horror", subElementId: "psycho", hp: 266, atk: 39, spd: 40, form: "humanoid", species: "bheveline", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a3a", secondary: "#e8e2d0", accent: "#3ecf5a", s1: ["エヴリンの精神支配", 272, "psycho"], d1: "エヴリンの精神支配で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["菌糸の悪夢嵐", 172, "horror"], d2: "菌糸の悪夢嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["エヴリンの悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_14_NAMES = ["マザー・ミランダ", "まざー・みらんだ", "マザーミランダ", "ミランダ（バイオハザード）", "Mother Miranda"];
export function b110_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "村を支配する教祖", classId: "mage", elementId: "dark", subElementId: "light", hp: 278, atk: 40, spd: 41, form: "humanoid", species: "bhmiranda", skin: "#ffe3d0", hair: "#e8e2d0", primary: "#1a1a22", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ミランダの黒翼", 274, "dark"], d1: "ミランダの黒翼で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["カラス群の嵐", 172, "wind"], d2: "カラス群の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["ミランダの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_15_NAMES = ["ビリー・コーエン", "びりー・こーえん", "ビリーコーエン", "ビリー・コーエン（バイオハザード）", "Billy Coen"];
export function b110_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元海兵隊の逃亡者", classId: "hero", elementId: "battle", subElementId: "metal", hp: 270, atk: 40, spd: 42, form: "humanoid", species: "bhbilly", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a5a72", secondary: "#2a4d9b", accent: "#8a8f9a", s1: ["ビリーのマグナム", 272, "metal"], d1: "ビリーのマグナムで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["元海兵隊の格闘嵐", 170, "battle"], d2: "元海兵隊の格闘嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ビリーの執念", "ダメージを受けるたび、こうげき段階が1上がる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_16_NAMES = ["アルフレッド・アシュフォード", "あるふれっど・あしゅふぉーど", "アルフレッドアシュフォード", "アルフレッド", "あるふれっど", "アルフレッド・アシュフォード（バイオハザード）", "Alfred Ashford"];
export function b110_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アシュフォード家の当主", classId: "assassin", elementId: "metal", subElementId: "dark", hp: 260, atk: 39, spd: 44, form: "humanoid", species: "bhalfred", skin: "#ffe3d0", hair: "#e8d27a", primary: "#b03a2a", secondary: "#f4c92f", accent: "#d92b3a", s1: ["アルフレッドの狙撃", 268, "metal"], d1: "アルフレッドの狙撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["アシュフォード家の狂気嵐", 168, "dark"], d2: "アシュフォード家の狂気嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["アルフレッドの策謀", "急所に当たりやすい。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_17_NAMES = ["ロバート・ケンド", "ろばーと・けんど", "ロバートケンド", "ケンド", "けんど", "ロバート・ケンド（バイオハザード）", "Robert Kendo"];
export function b110_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ラクーンの銃砲店主", classId: "knight", elementId: "flame", subElementId: "earth", hp: 264, atk: 38, spd: 39, form: "humanoid", species: "bhkendo", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#e8d8b0", secondary: "#2a4d9b", accent: "#b03a2a", s1: ["ケンドのショットガン", 266, "flame"], d1: "ケンドのショットガンで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["銃砲店の防衛嵐", 0, "earth"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ケンドの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_18_NAMES = ["ベン・ベルトリッチ", "べん・べるとりっち", "ベンベルトリッチ", "ベン・ベルトリッチ（バイオハザード）", "Ben Bertolucci"];
export function b110_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真相を追う記者", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 254, atk: 36, spd: 41, form: "humanoid", species: "bhben", skin: "#ffe3d0", hair: "#5a5a72", primary: "#8a6a3a", secondary: "#2a4d9b", accent: "#f28c28", s1: ["ベンのスクープ", 258, "psycho"], d1: "ベンのスクープで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["留置場の情報嵐", 166, "wind"], d2: "留置場の情報嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ベンの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B110_19_NAMES = ["ジョセフ・フロスト", "じょせふ・ふろすと", "ジョセフフロスト", "ジョセフ・フロスト（バイオハザード）", "Joseph Frost"];
export function b110_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "S.T.A.R.S.ブラヴォーチーム隊員", classId: "ranger", elementId: "thunder", subElementId: "wind", hp: 258, atk: 37, spd: 46, form: "humanoid", species: "bhjoseph", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d92b3a", s1: ["ジョセフのショットガン", 262, "thunder"], d1: "ジョセフのショットガンで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ビデオカメラの記録嵐", 168, "wind"], d2: "ビデオカメラの記録嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ジョセフの先手", "すばやさに関係なく先に行動する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH110_CARDS: [string[], (name: string) => GeneratedCard][] = [[B110_0_NAMES, b110_0Card], [B110_1_NAMES, b110_1Card], [B110_2_NAMES, b110_2Card], [B110_3_NAMES, b110_3Card], [B110_4_NAMES, b110_4Card], [B110_5_NAMES, b110_5Card], [B110_6_NAMES, b110_6Card], [B110_7_NAMES, b110_7Card], [B110_8_NAMES, b110_8Card], [B110_9_NAMES, b110_9Card], [B110_10_NAMES, b110_10Card], [B110_11_NAMES, b110_11Card], [B110_12_NAMES, b110_12Card], [B110_13_NAMES, b110_13Card], [B110_14_NAMES, b110_14Card], [B110_15_NAMES, b110_15Card], [B110_16_NAMES, b110_16Card], [B110_17_NAMES, b110_17Card], [B110_18_NAMES, b110_18Card], [B110_19_NAMES, b110_19Card]];
export function batch110Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH110_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ111: バイオハザード(重複なし)残り15（フォレスト〜ウスタナク）＋ロックマン先頭5（ロックマン、ロール、ライト博士、ワイリー博士、ブルース）。ベネビエントとドナは別カード（アンジー主体／ドナ本人）。裸名が他作品と衝突するもの（ジャック、モイラ、カーラ、ロール）は衝突候補登録し、裸名は候補経由でのみ召喚する。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。全員絵あり。作品固有ギミック「バイオハザードの共鳴」「ロックマンの共鳴」＋ウイルス感染（毒）系効果。
export const B111_0_NAMES = ["フォレスト・スペイヤー", "ふぉれすと・すぺいやー", "フォレストスペイヤー", "フォレスト", "ふぉれすと", "フォレスト・スペイヤー（バイオハザード）", "Forest Speyer"];
export function b111_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "S.T.A.R.S.ブラヴォーチーム狙撃手", classId: "ranger", elementId: "battle", subElementId: "metal", hp: 262, atk: 38, spd: 40, form: "humanoid", species: "bhforest", skin: "#f2c79b", hair: "#5a3a22", primary: "#2a3a2a", secondary: "#1a1a22", accent: "#d92b3a", s1: ["グレネードランチャー", 268, "metal"], d1: "グレネードランチャーで敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。", s2: ["狙撃の嵐", 165, "battle"], d2: "狙撃の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["フォレストの先手", "すばやさに関係なく先に行動する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_1_NAMES = ["ケネス・J・サリバン", "けねす・じぇい・さりばん", "ケネスJサリバン", "ケネス・サリバン", "ケネス", "けねす", "ケネス・J・サリバン（バイオハザード）", "Kenneth J. Sullivan", "Kenneth Sullivan"];
export function b111_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "S.T.A.R.S.ブラヴォーチーム隊員", classId: "ranger", elementId: "metal", subElementId: "wind", hp: 258, atk: 37, spd: 38, form: "humanoid", species: "bhkenneth", skin: "#8a5a3a", hair: "#1a1a22", primary: "#3a5a3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["記録射撃", 260, "metal"], d1: "記録射撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ケネスの手当て", 0, "light"], d2: "味方全体のHPを40回復する", ab: ["ケネスの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_2_NAMES = ["マービン・ブラナー", "まーびん・ぶらなー", "マービンブラナー", "マービン", "まーびん", "マービン・ブラナー（バイオハザード）", "Marvin Branagh"];
export function b111_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ラクーン警察署の警部補", classId: "knight", elementId: "brave", subElementId: "metal", hp: 270, atk: 38, spd: 34, form: "humanoid", species: "bhmarvin", skin: "#8a5a3a", hair: "#1a1a22", primary: "#7ac8e8", secondary: "#26355e", accent: "#f4c92f", s1: ["R.P.D.の号令射撃", 264, "metal"], d1: "R.P.D.の号令射撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["警察署防衛嵐", 168, "earth"], d2: "警察署防衛嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["マービンの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_3_NAMES = ["ジャック・クラウザー", "じゃっく・くらうざー", "ジャッククラウザー", "クラウザー", "くらうざー", "ジャック・クラウザー（バイオハザード）", "Jack Krauser"];
export function b111_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "プラーガを宿した元特殊部隊員", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 278, atk: 40, spd: 42, form: "humanoid", species: "bhkrauser", skin: "#f2c79b", hair: "#e8c85a", primary: "#3a3f4a", secondary: "#23232e", accent: "#d92b3a", s1: ["クラウザーナイフ", 282, "battle"], d1: "クラウザーナイフで敵1体を近距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["プラーガの腕", 170, "dark"], d2: "プラーガの腕で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["クラウザーの執念", "ダメージを受けるたび、こうげき段階が1上がる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_4_NAMES = ["カール・ハイゼンベルク", "かーる・はいぜんべるく", "カールハイゼンベルク", "ハイゼンベルク", "はいぜんべるく", "カール・ハイゼンベルク（バイオハザード）", "Karl Heisenberg"];
export function b111_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "磁力を操る四貴族", classId: "mage", elementId: "metal", subElementId: "thunder", hp: 284, atk: 39, spd: 36, form: "humanoid", species: "bhheisenberg", skin: "#ffe3d0", hair: "#8a8f9a", primary: "#3a3f4a", secondary: "#5a3a22", accent: "#f4c92f", s1: ["磁力ハンマー", 276, "metal"], d1: "磁力ハンマーで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["金属片の嵐", 172, "thunder"], d2: "金属片の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ハイゼンベルクの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_5_NAMES = ["オルチーナ・ドミトレスク", "おるちーな・どみとれすく", "オルチーナドミトレスク", "ドミトレスク夫人", "どみとれすくふじん", "ドミトレスク", "どみとれすく", "オルチーナ・ドミトレスク（バイオハザード）", "Alcina Dimitrescu", "Lady Dimitrescu"];
export function b111_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "城の女主人たる四貴族", classId: "monster", elementId: "horror", subElementId: "dark", hp: 292, atk: 40, spd: 30, form: "humanoid", species: "bhdimitrescu", skin: "#ffffff", hair: "#1a1a22", primary: "#f6e3c0", secondary: "#1a1a22", accent: "#d92b3a", s1: ["ドミトレスクの爪", 285, "dark"], d1: "ドミトレスクの爪で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["血のワイン嵐", 170, "horror"], d2: "血のワイン嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ドミトレスクの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_6_NAMES = ["ベネビエント", "べねびえんと", "ベネビエント（バイオハザード）", "アンジー", "あんじー", "Angie Beneviento"];
export function b111_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人形アンジーを操る四貴族", classId: "mage", elementId: "creepy", subElementId: "horror", hp: 254, atk: 36, spd: 44, form: "humanoid", species: "bhbeneviento", skin: "#ffffff", hair: "#1a1a22", primary: "#ffffff", secondary: "#1a1a22", accent: "#d92b3a", s1: ["アンジーの絶叫", 262, "horror"], d1: "アンジーの絶叫で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["人形たちの嵐", 168, "creepy"], d2: "人形たちの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ベネビエントの悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_7_NAMES = ["サルヴァトーレ・モロー", "さるゔぁとーれ・もろー", "サルヴァトーレモロー", "モロー", "もろー", "サルヴァトーレ・モロー（バイオハザード）", "Salvatore Moreau"];
export function b111_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "貯水池に棲む四貴族", classId: "monster", elementId: "water", subElementId: "horror", hp: 288, atk: 37, spd: 22, form: "beast", species: "bhmoreau", skin: "#c9d4c5", hair: "#8a8f9a", primary: "#3a4a3a", secondary: "#23232e", accent: "#7ac8e8", s1: ["酸の雨", 270, "water"], d1: "酸の雨で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["貯水池の津波", 175, "water"], d2: "貯水池の津波で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["モローの根性", "致命傷を受けてもHP1で一度だけ耐える。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_8_NAMES = ["ドナ・ベネビエント", "どな・べねびえんと", "ドナベネビエント", "ドナ", "どな", "ドナ・ベネビエント（バイオハザード）", "Donna Beneviento"];
export function b111_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "喪服の人形遣い", classId: "mage", elementId: "dark", subElementId: "creepy", hp: 260, atk: 36, spd: 32, form: "humanoid", species: "bhdonna", skin: "#ffffff", hair: "#1a1a22", primary: "#1a1a22", secondary: "#23232e", accent: "#f4c92f", s1: ["幻覚の花粉", 266, "creepy"], d1: "幻覚の花粉で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["黄色い花の嵐", 0, "dark"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ドナの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_9_NAMES = ["モイラ・バートン", "もいら・ばーとん", "モイラバートン", "モイラ・バートン（バイオハザード）", "Moira Burton"];
export function b111_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バリーの娘", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 256, atk: 37, spd: 43, form: "humanoid", species: "bhmoira", skin: "#ffe3d0", hair: "#5a3a22", primary: "#3a2a2a", secondary: "#f06292", accent: "#7ac8e8", s1: ["バールの殴打", 258, "battle"], d1: "バールの殴打で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["懐中電灯の眩惑嵐", 165, "light"], d2: "懐中電灯の眩惑嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["モイラの先手", "すばやさに関係なく先に行動する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_10_NAMES = ["ナタリア・コルダ", "なたりあ・こるだ", "ナタリアコルダ", "ナタリア", "なたりあ", "ナタリア・コルダ（バイオハザード）", "Natalia Korda"];
export function b111_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "気配を感じる少女", classId: "priest", elementId: "light", subElementId: "psycho", hp: 252, atk: 34, spd: 40, form: "humanoid", species: "bhnatalia", skin: "#ffe3d0", hair: "#5a3a22", primary: "#ffffff", secondary: "#7ac8e8", accent: "#d92b3a", s1: ["気配感知の導き", 0, "light"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["テディベアの嵐", 160, "lovely"], d2: "テディベアの嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ナタリアの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_11_NAMES = ["デレク・C・シモンズ", "でれく・しー・しもんず", "デレクCシモンズ", "シモンズ", "しもんず", "デレク・C・シモンズ（バイオハザード）", "Derek C. Simmons"];
export function b111_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ファミリーの首領", classId: "mage", elementId: "dark", subElementId: "metal", hp: 280, atk: 39, spd: 35, form: "humanoid", species: "bhsimmons", skin: "#ffe3d0", hair: "#8a8f9a", primary: "#9aa5b8", secondary: "#23232e", accent: "#3ecf5a", s1: ["C-ウイルスの注射", 278, "dark"], d1: "C-ウイルスの注射で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["ファミリーの謀略嵐", 170, "metal"], d2: "ファミリーの謀略嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["シモンズの策謀", "急所に当たりやすい。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_12_NAMES = ["カーラ・ラダメス", "かーら・らだめす", "カーララダメス", "カーラ・ラダメス（バイオハザード）", "Carla Radames"];
export function b111_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ネオアンブレラの首領", classId: "assassin", elementId: "water", subElementId: "dark", hp: 264, atk: 38, spd: 42, form: "humanoid", species: "bhcarla", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#26355e", accent: "#d92b3a", s1: ["カーラの射撃", 270, "metal"], d1: "カーラの射撃で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ネオアンブレラ嵐", 168, "dark"], d2: "ネオアンブレラ嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["カーラの策謀", "急所に当たりやすい。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_13_NAMES = ["ジョシュ・ストーン", "じょしゅ・すとーん", "ジョシュストーン", "ジョシュ", "じょしゅ", "ジョシュ・ストーン（バイオハザード）", "Josh Stone"];
export function b111_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "BSAA西アフリカ支部隊員", classId: "ranger", elementId: "earth", subElementId: "battle", hp: 272, atk: 38, spd: 39, form: "humanoid", species: "bhjosh", skin: "#8a5a3a", hair: "#1a1a22", primary: "#5a6a4a", secondary: "#f6e3c0", accent: "#f28c28", s1: ["BSAA援護射撃", 266, "battle"], d1: "BSAA援護射撃で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ヘリ連携嵐", 170, "wind"], d2: "ヘリ連携嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ジョシュの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_14_NAMES = ["ウスタナク", "うすたなく", "ウスタナク（バイオハザード）", "Ustanak"];
export function b111_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "追跡者B.O.W.", classId: "monster", elementId: "horror", subElementId: "metal", hp: 295, atk: 40, spd: 28, form: "beast", species: "bhustanak", skin: "#e8e0d8", hair: "#8a8f9a", primary: "#5a4a4a", secondary: "#23232e", accent: "#7ac8e8", s1: ["ウスタナクの爪", 288, "metal"], d1: "ウスタナクの爪で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["追跡者の咆哮嵐", 172, "horror"], d2: "追跡者の咆哮嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ウスタナクの根性", "致命傷を受けてもHP1で一度だけ耐える。バイオハザードの共鳴：自分以外のバイオハザードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_15_NAMES = ["ロックマン", "ろっくまん", "ロックマン（ロックマン）", "Mega Man", "Rockman"];
export function b111_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青いロボットヒーロー", classId: "hero", elementId: "metal", subElementId: "thunder", hp: 268, atk: 39, spd: 44, form: "humanoid", species: "rmmegaman", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a6ad9", secondary: "#7ac8e8", accent: "#f4c92f", s1: ["ロックバスター", 272, "thunder"], d1: "ロックバスターで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["チャージショット嵐", 170, "light"], d2: "チャージショット嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ロックマンの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_16_NAMES = ["ロール（ロックマン）", "ろーる", "ロールちゃん", "Mega Man Roll", "Roll"];
export function b111_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "家事手伝いロボット", classId: "priest", elementId: "lovely", subElementId: "light", hp: 254, atk: 35, spd: 42, form: "humanoid", species: "rmroll", skin: "#ffe3d0", hair: "#f6e3c0", primary: "#d92b3a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["ロールのほうき", 252, "wind"], d1: "ロールのほうきで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ロールの手当て", 0, "light"], d2: "味方全体のHPを40回復する", ab: ["ロールの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_17_NAMES = ["ライト博士", "らいとはかせ", "ドクターライト", "Dr.ライト", "トーマス・ライト", "とーます・らいと", "トーマスライト", "Dr. Light", "Thomas Light"];
export function b111_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロボット工学の権威", classId: "mage", elementId: "light", subElementId: "metal", hp: 260, atk: 36, spd: 30, form: "humanoid", species: "rmdrlight", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#d92b3a", accent: "#7ac8e8", s1: ["エネルギーカプセル", 0, "light"], d1: "味方1体のHPを60回復する", s2: ["ライト研究所の嵐", 165, "metal"], d2: "ライト研究所の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ライト博士の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_18_NAMES = ["ワイリー博士", "わいりーはかせ", "ドクターワイリー", "Dr.ワイリー", "ワイリー", "わいりー", "アルバート・W・ワイリー", "Dr. Wily", "Albert W. Wily"];
export function b111_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "世界征服を企む悪の科学者", classId: "mage", elementId: "dark", subElementId: "metal", hp: 262, atk: 38, spd: 34, form: "humanoid", species: "rmdrwily", skin: "#ffe3d0", hair: "#8a8f9a", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["ワイリーマシン砲", 274, "metal"], d1: "ワイリーマシン砲で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。", s2: ["ロボット軍団嵐", 172, "dark"], d2: "ロボット軍団嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ワイリー博士の策謀", "急所に当たりやすい。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B111_19_NAMES = ["ブルース", "ぶるーす", "ブルース（ロックマン）", "Proto Man", "Blues"];
export function b111_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "孤高の試作ロボット", classId: "assassin", elementId: "flame", subElementId: "metal", hp: 270, atk: 39, spd: 46, form: "humanoid", species: "rmproto", skin: "#ffe3d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#8a8f9a", accent: "#f4c92f", s1: ["ブルースバスター", 276, "flame"], d1: "ブルースバスターで敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。", s2: ["ブルースシールド嵐", 168, "metal"], d2: "ブルースシールド嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ブルースの先手", "すばやさに関係なく先に行動する。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH111_CARDS: [string[], (name: string) => GeneratedCard][] = [[B111_0_NAMES, b111_0Card], [B111_1_NAMES, b111_1Card], [B111_2_NAMES, b111_2Card], [B111_3_NAMES, b111_3Card], [B111_4_NAMES, b111_4Card], [B111_5_NAMES, b111_5Card], [B111_6_NAMES, b111_6Card], [B111_7_NAMES, b111_7Card], [B111_8_NAMES, b111_8Card], [B111_9_NAMES, b111_9Card], [B111_10_NAMES, b111_10Card], [B111_11_NAMES, b111_11Card], [B111_12_NAMES, b111_12Card], [B111_13_NAMES, b111_13Card], [B111_14_NAMES, b111_14Card], [B111_15_NAMES, b111_15Card], [B111_16_NAMES, b111_16Card], [B111_17_NAMES, b111_17Card], [B111_18_NAMES, b111_18Card], [B111_19_NAMES, b111_19Card]];
export function batch111Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH111_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ112: ロックマン残り15（フォルテ〜ヒートマン）＋ソニック先頭5（ソニック、テイルス、ナックルズ、エミー、シャドウ）。キュー表記「ボンバーマン」はロックマンのボムマンとして登録し両表記で召喚可。同名衝突（フォルテ／クラッシュマン／ソニック／シャドウ）は作品付き名＋衝突候補、裸名は候補経由。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。ソニックのみ絵未生成。作品固有ギミック「ロックマンの共鳴」「ソニックの共鳴」。
export const B112_0_NAMES = ["フォルテ（ロックマン）", "フォルテ（ロックマン）", "ふぉるて（ろっくまん）", "ロックマンのフォルテ", "Bass", "Forte (Mega Man)"];
export function b112_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ワイリーの最強ロボット", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 276, atk: 40, spd: 45, form: "humanoid", species: "rmforte", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#f4c92f", accent: "#8a2be2", s1: ["フォルテバスター", 284, "dark"], d1: "フォルテバスターで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ダークネスオーバーロード", 172, "dark"], d2: "ダークネスオーバーロードで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["フォルテの執念", "ダメージを受けるたび、こうげき段階が1上がる。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_1_NAMES = ["ラッシュ", "らっしゅ", "ラッシュ（ロックマン）", "Rush"];
export function b112_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロックマンの相棒犬", classId: "ranger", elementId: "flame", subElementId: "metal", hp: 252, atk: 35, spd: 47, form: "beast", species: "rmrush", skin: "#f2c79b", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ラッシュジェット突進", 248, "wind"], d1: "ラッシュジェット突進で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["ラッシュの手当て", 0, "light"], d2: "味方全体のHPを40回復する", ab: ["ラッシュの先手", "すばやさに関係なく先に行動する。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_2_NAMES = ["カットマン", "かっとまん", "カットマン（ロックマン）", "Cut Man", "Cutman"];
export function b112_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "森林伐採ロボット", classId: "swordsman", elementId: "leaf", subElementId: "metal", hp: 258, atk: 37, spd: 42, form: "humanoid", species: "rmcutman", skin: "#ffe3d0", hair: "#f28c28", primary: "#f28c28", secondary: "#ffffff", accent: "#8a8f9a", s1: ["ローリングカッター", 266, "metal"], d1: "ローリングカッターで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["カッター嵐", 164, "leaf"], d2: "カッター嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["カットマンの悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_3_NAMES = ["ガッツマン", "がっつまん", "ガッツマン（ロックマン）", "Guts Man", "Gutsman"];
export function b112_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "土木作業の怪力ロボット", classId: "fighter", elementId: "earth", subElementId: "metal", hp: 292, atk: 40, spd: 24, form: "humanoid", species: "rmgutsman", skin: "#ffe3d0", hair: "#d92b3a", primary: "#f4c92f", secondary: "#d92b3a", accent: "#1a1a22", s1: ["スーパーアーム", 286, "earth"], d1: "スーパーアームで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["鉄骨投げ嵐", 168, "metal"], d2: "鉄骨投げ嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ガッツマンの根性", "致命傷を受けてもHP1で一度だけ耐える。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_4_NAMES = ["アイスマン", "あいすまん", "アイスマン（ロックマン）", "Ice Man", "Iceman"];
export function b112_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "極地探査ロボット", classId: "mage", elementId: "ice", subElementId: "water", hp: 254, atk: 36, spd: 38, form: "humanoid", species: "rmiceman", skin: "#ffe3d0", hair: "#ffffff", primary: "#2a6ad9", secondary: "#ffffff", accent: "#7ac8e8", s1: ["アイススラッシャー", 260, "ice"], d1: "アイススラッシャーで敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["吹雪の嵐", 166, "ice"], d2: "吹雪の嵐で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["アイスマンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_5_NAMES = ["ボムマン", "ぼむまん", "ボンバーマン", "ぼんばーまん", "ボムマン（ロックマン）", "Bomb Man", "Bombman"];
export function b112_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆破作業ロボット", classId: "monster", elementId: "flame", subElementId: "earth", hp: 268, atk: 38, spd: 33, form: "humanoid", species: "rmbombman", skin: "#f4c92f", hair: "#f28c28", primary: "#f28c28", secondary: "#1a1a22", accent: "#d92b3a", s1: ["ハイパーボム", 278, "flame"], d1: "ハイパーボムで敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["爆風嵐", 170, "flame"], d2: "爆風嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ボムマンの策謀", "急所に当たりやすい。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_6_NAMES = ["ファイヤーマン", "ふぁいやーまん", "ファイヤーマン（ロックマン）", "Fire Man", "Fireman"];
export function b112_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "廃棄物焼却ロボット", classId: "mage", elementId: "flame", subElementId: "metal", hp: 266, atk: 39, spd: 36, form: "humanoid", species: "rmfireman", skin: "#ffffff", hair: "#f28c28", primary: "#d92b3a", secondary: "#8a8f9a", accent: "#f4c92f", s1: ["ファイヤーストーム", 274, "flame"], d1: "ファイヤーストームで敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。", s2: ["火柱嵐", 169, "flame"], d2: "火柱嵐で敵全体を近距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["ファイヤーマンの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_7_NAMES = ["エレキマン", "えれきまん", "エレキマン（ロックマン）", "Elec Man", "Elecman"];
export function b112_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "発電所管理ロボット", classId: "assassin", elementId: "thunder", subElementId: "metal", hp: 260, atk: 38, spd: 48, form: "humanoid", species: "rmelecman", skin: "#ffe3d0", hair: "#1a1a22", primary: "#f4c92f", secondary: "#1a1a22", accent: "#2a6ad9", s1: ["サンダービーム", 270, "thunder"], d1: "サンダービームで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["落雷嵐", 167, "thunder"], d2: "落雷嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["エレキマンの先手", "すばやさに関係なく先に行動する。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_8_NAMES = ["メタルマン", "めたるまん", "メタルマン（ロックマン）", "Metal Man", "Metalman"];
export function b112_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鋸刃のロボットマスター", classId: "assassin", elementId: "metal", subElementId: "dark", hp: 264, atk: 39, spd: 44, form: "humanoid", species: "rmmetalman", skin: "#ffe3d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#f4c92f", accent: "#8a8f9a", s1: ["メタルブレード", 276, "metal"], d1: "メタルブレードで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["鋸刃嵐", 168, "metal"], d2: "鋸刃嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["メタルマンの策謀", "急所に当たりやすい。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_9_NAMES = ["エアーマン", "えあーまん", "エアーマン（ロックマン）", "Air Man", "Airman"];
export function b112_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風を操るロボットマスター", classId: "monster", elementId: "wind", subElementId: "metal", hp: 280, atk: 38, spd: 30, form: "humanoid", species: "rmairman", skin: "#7ac8e8", hair: "#2a6ad9", primary: "#2a6ad9", secondary: "#f4c92f", accent: "#ffffff", s1: ["エアーシューター", 268, "wind"], d1: "エアーシューターで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["竜巻嵐", 173, "wind"], d2: "竜巻嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["エアーマンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_10_NAMES = ["バブルマン", "ばぶるまん", "バブルマン（ロックマン）", "Bubble Man", "Bubbleman"];
export function b112_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水中戦ロボットマスター", classId: "mage", elementId: "water", subElementId: "metal", hp: 258, atk: 36, spd: 35, form: "humanoid", species: "rmbubbleman", skin: "#c9e8c5", hair: "#2e7d32", primary: "#2e9e6a", secondary: "#7ac8e8", accent: "#f4c92f", s1: ["バブルリード", 258, "water"], d1: "バブルリードで敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["泡の嵐", 165, "water"], d2: "泡の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["バブルマンの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_11_NAMES = ["クイックマン", "くいっくまん", "クイックマン（ロックマン）", "Quick Man", "Quickman"];
export function b112_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "高速ロボットマスター", classId: "assassin", elementId: "wind", subElementId: "flame", hp: 262, atk: 38, spd: 50, form: "humanoid", species: "rmquickman", skin: "#ffe3d0", hair: "#f4c92f", primary: "#d92b3a", secondary: "#f4c92f", accent: "#ffffff", s1: ["クイックブーメラン", 264, "wind"], d1: "クイックブーメランで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["残像嵐", 166, "flame"], d2: "残像嵐で敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["クイックマンの先手", "すばやさに関係なく先に行動する。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_12_NAMES = ["クラッシュマン（ロックマン）", "くらっしゅまん（ろっくまん）", "ロックマンのクラッシュマン", "クラッシュボム", "Crash Man", "Clash Man"];
export function b112_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆弾ドリルのロボットマスター", classId: "fighter", elementId: "earth", subElementId: "flame", hp: 272, atk: 39, spd: 34, form: "humanoid", species: "rmcrashman", skin: "#ffe3d0", hair: "#f28c28", primary: "#f28c28", secondary: "#f4c92f", accent: "#8a8f9a", s1: ["クラッシュボム", 280, "flame"], d1: "クラッシュボムで敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["ドリル嵐", 169, "earth"], d2: "ドリル嵐で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["クラッシュマンの執念", "ダメージを受けるたび、こうげき段階が1上がる。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_13_NAMES = ["フラッシュマン", "ふらっしゅまん", "フラッシュマン（ロックマン）", "Flash Man", "Flashman"];
export function b112_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "時間を止めるロボットマスター", classId: "mage", elementId: "light", subElementId: "thunder", hp: 260, atk: 37, spd: 40, form: "humanoid", species: "rmflashman", skin: "#ffe3d0", hair: "#2a6ad9", primary: "#2a6ad9", secondary: "#7ac8e8", accent: "#f28c28", s1: ["タイムストッパー", 0, "light"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["閃光嵐", 170, "light"], d2: "閃光嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["フラッシュマンの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_14_NAMES = ["ヒートマン", "ひーとまん", "ヒートマン（ロックマン）", "Heat Man", "Heatman"];
export function b112_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ライター型ロボットマスター", classId: "monster", elementId: "flame", subElementId: "metal", hp: 270, atk: 40, spd: 32, form: "humanoid", species: "rmheatman", skin: "#ffe3d0", hair: "#f28c28", primary: "#f28c28", secondary: "#8a8f9a", accent: "#d92b3a", s1: ["アトミックファイヤー", 282, "flame"], d1: "アトミックファイヤーで敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["炎の体当たり嵐", 171, "flame"], d2: "炎の体当たり嵐で敵全体を近距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["ヒートマンの根性", "致命傷を受けてもHP1で一度だけ耐える。ロックマンの共鳴：自分以外のロックマンの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_15_NAMES = ["ソニック・ザ・ヘッジホッグ", "そにっく・ざ・へっじほっぐ", "ソニックザヘッジホッグ", "そにっくざへっじほっぐ", "ソニック（ソニック）", "Sonic the Hedgehog"];
export function b112_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "音速の青いハリネズミ", classId: "hero", elementId: "wind", subElementId: "brave", hp: 268, atk: 39, spd: 50, form: "beast", species: "snsonic", skin: "#f2c79b", hair: "#2a6ad9", primary: "#2a6ad9", secondary: "#f2c79b", accent: "#d92b3a", s1: ["スピンダッシュ", 272, "wind"], d1: "スピンダッシュで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["音速嵐", 170, "wind"], d2: "音速嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ソニックの先手", "すばやさに関係なく先に行動する。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_16_NAMES = ["テイルス", "ているす", "マイルス・テイルス・パウアー", "まいする・ているす・ぱうあー", "マイルステイルスパウアー", "まいするているすぱうあー", "テイルス（ソニック）", "Miles Tails Prower", "Tails"];
export function b112_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "二本の尻尾の天才キツネ", classId: "ranger", elementId: "wind", subElementId: "light", hp: 252, atk: 35, spd: 46, form: "beast", species: "sntails", skin: "#ffffff", hair: "#f28c28", primary: "#f28c28", secondary: "#ffffff", accent: "#d92b3a", s1: ["テイルスプロペラ", 250, "wind"], d1: "テイルスプロペラで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["トルネードの手当て", 0, "light"], d2: "味方全体のHPを40回復する", ab: ["テイルスの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_17_NAMES = ["ナックルズ", "なっくるず", "ナックルズ・ザ・エキドゥナ", "なっくるず・ざ・えきどぅな", "ナックルズザエキドゥナ", "なっくるずざえきどぅな", "Knuckles the Echidna", "Knuckles"];
export function b112_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マスターエメラルドの守護者", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 282, atk: 40, spd: 38, form: "beast", species: "snknuckles", skin: "#f2c79b", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["ナックルズパンチ", 284, "battle"], d1: "ナックルズパンチで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["ドリルクロー嵐", 168, "earth"], d2: "ドリルクロー嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ナックルズの根性", "致命傷を受けてもHP1で一度だけ耐える。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_18_NAMES = ["エミー・ローズ", "えみー・ろーず", "エミーローズ", "えみーろーず", "エミー", "えみー", "Amy Rose"];
export function b112_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピコピコハンマーの少女", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 258, atk: 37, spd: 42, form: "beast", species: "snamy", skin: "#ffe3d0", hair: "#f06292", primary: "#f06292", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ピコピコハンマー", 266, "lovely"], d1: "ピコピコハンマーで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ハンマー嵐", 165, "lovely"], d2: "ハンマー嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["エミーの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B112_19_NAMES = ["シャドウ・ザ・ヘッジホッグ", "しゃどう・ざ・へっじほっぐ", "シャドウザヘッジホッグ", "しゃどうざへっじほっぐ", "シャドウ（ソニック）", "Shadow the Hedgehog"];
export function b112_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "究極生命体", classId: "assassin", elementId: "dark", subElementId: "brave", hp: 274, atk: 40, spd: 48, form: "beast", species: "snshadow", skin: "#f2c79b", hair: "#1a1a22", primary: "#1a1a22", secondary: "#d92b3a", accent: "#f4c92f", s1: ["カオススピア", 280, "dark"], d1: "カオススピアで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["カオスコントロール嵐", 172, "dark"], d2: "カオスコントロール嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["シャドウの執念", "ダメージを受けるたび、こうげき段階が1上がる。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH112_CARDS: [string[], (name: string) => GeneratedCard][] = [[B112_0_NAMES, b112_0Card], [B112_1_NAMES, b112_1Card], [B112_2_NAMES, b112_2Card], [B112_3_NAMES, b112_3Card], [B112_4_NAMES, b112_4Card], [B112_5_NAMES, b112_5Card], [B112_6_NAMES, b112_6Card], [B112_7_NAMES, b112_7Card], [B112_8_NAMES, b112_8Card], [B112_9_NAMES, b112_9Card], [B112_10_NAMES, b112_10Card], [B112_11_NAMES, b112_11Card], [B112_12_NAMES, b112_12Card], [B112_13_NAMES, b112_13Card], [B112_14_NAMES, b112_14Card], [B112_15_NAMES, b112_15Card], [B112_16_NAMES, b112_16Card], [B112_17_NAMES, b112_17Card], [B112_18_NAMES, b112_18Card], [B112_19_NAMES, b112_19Card]];
export function batch112Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH112_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ113: ソニック残り15（ルージュ〜キューボット）＋F-ZERO先頭5（キャプテン・ファルコン〜ジョディ・サマー）。同名衝突（ルージュ／シルバー／ブレイズ／チャーミー／ジェット）は作品付き名＋衝突候補、裸名は候補経由。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、顔・髪型・特徴を照合し違う絵（クリーム／ウェーブ／オーボット）は作り直し済み。全20枚絵あり。作品固有ギミック「ソニックの共鳴」「F-ZEROの共鳴」。
export const B113_0_NAMES = ["ルージュ・ザ・バット", "るーじゅざばっと", "ルージュザバット", "ソニックのルージュ", "Rouge the Bat"];
export function b113_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宝石を狙う怪盗コウモリ", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 256, atk: 37, spd: 45, form: "humanoid", species: "snrouge", skin: "#f2c79b", hair: "#ffffff", primary: "#1a1a22", secondary: "#f28bb4", accent: "#d92b3a", s1: ["スクリューダイブキック", 268, "dark"], d1: "スクリューダイブキックで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ハートボム嵐", 166, "lovely"], d2: "ハートボム嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ルージュの悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_1_NAMES = ["シルバー・ザ・ヘッジホッグ", "しるばーざへっじほっぐ", "シルバーザヘッジホッグ", "ソニックのシルバー", "Silver the Hedgehog"];
export function b113_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未来から来た超能力者", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 262, atk: 38, spd: 40, form: "humanoid", species: "snsilver", skin: "#f2c79b", hair: "#e8ecf2", primary: "#e8ecf2", secondary: "#2a4d9b", accent: "#37c8d9", s1: ["サイコキネシス圧縮", 276, "psycho"], d1: "サイコキネシス圧縮で敵1体を遠距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["サイコウェーブ嵐", 170, "psycho"], d2: "サイコウェーブ嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["シルバーの策謀", "急所に当たりやすい（急所率30%）。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_2_NAMES = ["ブレイズ・ザ・キャット", "ぶれいずざきゃっと", "ブレイズザキャット", "ソニックのブレイズ", "Blaze the Cat"];
export function b113_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "異世界の炎の王女", classId: "mage", elementId: "flame", subElementId: "brave", hp: 264, atk: 39, spd: 44, form: "humanoid", species: "snblaze", skin: "#ffe3d0", hair: "#b48ce0", primary: "#6a3fa0", secondary: "#ffffff", accent: "#d92b3a", s1: ["バーストダッシュ", 272, "flame"], d1: "バーストダッシュで敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ファイヤートルネード嵐", 172, "flame"], d2: "ファイヤートルネード嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["ブレイズの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_3_NAMES = ["クリーム・ザ・ラビット", "くりーむ", "クリーム", "くりーむざらびっと", "クリームザラビット", "ソニックのクリーム", "Cream the Rabbit"];
export function b113_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "やさしいうさぎの女の子", classId: "priest", elementId: "lovely", subElementId: "light", hp: 248, atk: 34, spd: 38, form: "humanoid", species: "sncream", skin: "#fff3d6", hair: "#f28c28", primary: "#f28c28", secondary: "#ffffff", accent: "#2a7fd9", s1: ["チーズアタック", 252, "lovely"], d1: "チーズアタックで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["クリームの手当て", 0, "light"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["クリームの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_4_NAMES = ["ビッグ・ザ・キャット", "びっぐ", "ビッグ", "びっぐざきゃっと", "ビッグザキャット", "ソニックのビッグ", "Big the Cat"];
export function b113_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "のんびり釣り好きの大猫", classId: "fighter", elementId: "water", subElementId: "earth", hp: 296, atk: 39, spd: 24, form: "beast", species: "snbig", skin: "#f6e3c0", hair: "#7a4fd0", primary: "#7a4fd0", secondary: "#f6e3c0", accent: "#f4c92f", s1: ["フロッギー探し大暴れ", 284, "earth"], d1: "フロッギー探し大暴れで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["釣り竿ぶん回し嵐", 168, "water"], d2: "釣り竿ぶん回し嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ビッグの巨躯", "受けるダメージが常に20%減る。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_5_NAMES = ["ベクター・ザ・クロコダイル", "べくたー", "ベクター", "べくたーざくろこだいる", "ベクターザクロコダイル", "ソニックのベクター", "Vector the Crocodile"];
export function b113_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "探偵事務所の所長", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 288, atk: 40, spd: 32, form: "beast", species: "snvector", skin: "#f6e3c0", hair: "#2e9e4f", primary: "#2e9e4f", secondary: "#f6e3c0", accent: "#d92b3a", s1: ["ワニの大顎", 282, "battle"], d1: "ワニの大顎で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["探偵の号令嵐", 170, "battle"], d2: "探偵の号令嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["ベクターの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_6_NAMES = ["エスピオ・ザ・カメレオン", "えすぴお", "エスピオ", "えすぴおざかめれおん", "エスピオザカメレオン", "ソニックのエスピオ", "Espio the Chameleon"];
export function b113_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍びのカメレオン", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 258, atk: 38, spd: 48, form: "humanoid", species: "snespio", skin: "#f2c79b", hair: "#c22a8a", primary: "#c22a8a", secondary: "#f4c92f", accent: "#6a3fa0", s1: ["手裏剣・影縫い", 270, "metal"], d1: "手裏剣・影縫いで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["忍術・竜巻嵐", 166, "wind"], d2: "忍術・竜巻嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["エスピオの先手", "すばやさに関係なく先に行動する。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_7_NAMES = ["チャーミー・ビー", "ちゃーみーびー", "チャーミービー", "ソニックのチャーミー", "Charmy Bee"];
export function b113_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元気いっぱいのハチ少年", classId: "ranger", elementId: "lovely", subElementId: "wind", hp: 250, atk: 35, spd: 50, form: "beast", species: "sncharmy", skin: "#ffe3d0", hair: "#f4c92f", primary: "#f4c92f", secondary: "#1a1a22", accent: "#f28c28", s1: ["ハチの針ダッシュ", 254, "lovely"], d1: "ハチの針ダッシュで敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["ハニー嵐", 164, "lovely"], d2: "ハニー嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["チャーミーの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_8_NAMES = ["ジェット・ザ・ホーク", "じぇっとざほーく", "ジェットザホーク", "ソニックのジェット", "Jet the Hawk"];
export function b113_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風を操るバビロン盗賊", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 260, atk: 38, spd: 49, form: "bird", species: "snjet", skin: "#f2c79b", hair: "#2e9e4f", primary: "#2e9e4f", secondary: "#ffffff", accent: "#d92b3a", s1: ["エクストリームギア突進", 274, "wind"], d1: "エクストリームギア突進で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["バビロンの旋風嵐", 171, "wind"], d2: "バビロンの旋風嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ジェットの執念", "ダメージを受けるたび、こうげき段階が1上がる。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_9_NAMES = ["ウェーブ・ザ・スワロー", "うぇーぶ", "ウェーブ", "うぇーぶざすわろー", "ウェーブザスワロー", "ソニックのウェーブ", "Wave the Swallow"];
export function b113_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バビロンの天才メカニック", classId: "ranger", elementId: "wind", subElementId: "metal", hp: 256, atk: 37, spd: 46, form: "bird", species: "snwave", skin: "#f2c79b", hair: "#7a3fd0", primary: "#7a3fd0", secondary: "#ffffff", accent: "#d92b3a", s1: ["レンチブーメラン", 262, "metal"], d1: "レンチブーメランで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ギアチューン嵐", 167, "wind"], d2: "ギアチューン嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["ウェーブの策謀", "急所に当たりやすい（急所率30%）。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_10_NAMES = ["ストーム・ザ・アルバトロス", "すとーむ", "ストーム", "すとーむざあるばとろす", "ストームザアルバトロス", "ソニックのストーム", "Storm the Albatross"];
export function b113_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怪力のアホウドリ", classId: "fighter", elementId: "wind", subElementId: "thunder", hp: 292, atk: 40, spd: 28, form: "bird", species: "snstorm", skin: "#ffffff", hair: "#8a8f9a", primary: "#8a8f9a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ストームプレス", 286, "battle"], d1: "ストームプレスで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["雷雲の突風嵐", 169, "thunder"], d2: "雷雲の突風嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ストームの根性", "致命傷を受けてもHP1で一度だけ耐える。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_11_NAMES = ["メタルソニック", "めたるそにっく", "メタルソニック（ソニック）", "ソニックのメタルソニック", "Metal Sonic"];
export function b113_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "音速の殺戮マシン", classId: "assassin", elementId: "metal", subElementId: "dark", hp: 278, atk: 40, spd: 48, form: "robot", species: "snmetalsonic", skin: "#c0c6d0", hair: "#2a4dd9", primary: "#2a4dd9", secondary: "#c0c6d0", accent: "#d92b3a", s1: ["メタルクロー", 280, "metal"], d1: "メタルクローで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["プラズマパルス嵐", 172, "thunder"], d2: "プラズマパルス嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["メタルソニックの吸収", "与えたダメージの25%を回復する。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_12_NAMES = ["エッグマン", "えっぐまん", "ドクターエッグマン", "どくたーえっぐまん", "ドクター・エッグマン", "ソニックのエッグマン", "Dr. Eggman", "Eggman"];
export function b113_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "世界征服を企む天才科学者", classId: "mage", elementId: "metal", subElementId: "dark", hp: 284, atk: 39, spd: 30, form: "humanoid", species: "sneggman", skin: "#ffe3d0", hair: "#8a5a2a", primary: "#d92b3a", secondary: "#1a1a22", accent: "#f4c92f", s1: ["エッグモービル砲撃", 278, "metal"], d1: "エッグモービル砲撃で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["バドニック大進撃嵐", 173, "metal"], d2: "バドニック大進撃嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["エッグマンの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_13_NAMES = ["オーボット", "おーぼっと", "ソニックのオーボット", "Orbot"];
export function b113_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "礼儀正しい丸型ロボット", classId: "priest", elementId: "metal", subElementId: "light", hp: 252, atk: 34, spd: 36, form: "robot", species: "snorbot", skin: "#1a1a22", hair: "#d92b3a", primary: "#d92b3a", secondary: "#1a1a22", accent: "#37c8d9", s1: ["お茶の時間ビーム", 250, "light"], d1: "お茶の時間ビームで敵1体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", s2: ["オーボットの手当て", 0, "light"], d2: "味方1体のHPを60回復する。クールタイム2。", ab: ["オーボットの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_14_NAMES = ["キューボット", "きゅーぼっと", "ソニックのキューボット", "Cubot"];
export function b113_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "おっちょこちょい四角ロボット", classId: "ranger", elementId: "metal", subElementId: "faker", hp: 254, atk: 35, spd: 38, form: "robot", species: "sncubot", skin: "#1a1a22", hair: "#f4c92f", primary: "#f4c92f", secondary: "#1a1a22", accent: "#37c8d9", s1: ["キューブタックル", 256, "metal"], d1: "キューブタックルで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["故障回路スパーク嵐", 165, "thunder"], d2: "故障回路スパーク嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["キューボットの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。ソニックの共鳴：自分以外のソニックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_15_NAMES = ["キャプテン・ファルコン", "きゃぷてんふぁるこん", "キャプテンファルコン", "ふぁるこん", "ファルコン", "F-ZEROのキャプテンファルコン", "Captain Falcon"];
export function b113_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説の賞金稼ぎレーサー", classId: "hero", elementId: "battle", subElementId: "flame", hp: 282, atk: 40, spd: 46, form: "humanoid", species: "fzfalcon", skin: "#f2c79b", hair: "#d92b3a", primary: "#2a4d9b", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ファルコンパンチ", 288, "flame"], d1: "ファルコンパンチで敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["ブルーファルコン突進嵐", 172, "battle"], d2: "ブルーファルコン突進嵐で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["ファルコンの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_16_NAMES = ["サムライゴロー", "さむらいごろー", "サムライ・ゴロー", "ごろー", "ゴロー", "F-ZEROのサムライゴロー", "Samurai Goroh"];
export function b113_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙の山賊レーサー", classId: "swordsman", elementId: "battle", subElementId: "earth", hp: 286, atk: 40, spd: 36, form: "humanoid", species: "fzgoroh", skin: "#f2c79b", hair: "#1a1a22", primary: "#8a5a2a", secondary: "#ffffff", accent: "#d92b3a", s1: ["居合斬り・ファイアスティングレイ", 280, "battle"], d1: "居合斬り・ファイアスティングレイで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["山賊の大暴れ嵐", 170, "earth"], d2: "山賊の大暴れ嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ゴローの執念", "ダメージを受けるたび、こうげき段階が1上がる。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_17_NAMES = ["ドクター・スチュワート", "どくたーすちゅわーと", "ドクタースチュワート", "すちゅわーと", "スチュワート", "F-ZEROのドクタースチュワート", "Dr. Stewart"];
export function b113_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "医師にしてベテランレーサー", classId: "priest", elementId: "light", subElementId: "metal", hp: 266, atk: 36, spd: 38, form: "humanoid", species: "fzstewart", skin: "#ffe3d0", hair: "#c0c6d0", primary: "#f4c92f", secondary: "#2e9e4f", accent: "#d92b3a", s1: ["ゴールデンフォックス砲撃", 264, "metal"], d1: "ゴールデンフォックス砲撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["スチュワートの手当て", 0, "light"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["スチュワートの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_18_NAMES = ["ピコ", "ぴこ", "ピコ（F-ZERO）", "F-ZEROのピコ", "Pico (F-ZERO)"];
export function b113_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元軍人の亀型異星人", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 280, atk: 39, spd: 34, form: "beast", species: "fzpico", skin: "#7ac74f", hair: "#2e9e4f", primary: "#2a4d9b", secondary: "#f4c92f", accent: "#2e9e4f", s1: ["ワイルドグース突撃", 276, "earth"], d1: "ワイルドグース突撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["レーザーブラスター嵐", 168, "thunder"], d2: "レーザーブラスター嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ピコの巨躯", "受けるダメージが常に20%減る。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B113_19_NAMES = ["ジョディ・サマー", "じょでぃさまー", "ジョディサマー", "じょでぃ", "ジョディ", "F-ZEROのジョディサマー", "Jody Summer"];
export function b113_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "銀河連邦の女性レーサー", classId: "ranger", elementId: "brave", subElementId: "wind", hp: 262, atk: 38, spd: 44, form: "humanoid", species: "fzjody", skin: "#ffe3d0", hair: "#8a5a2a", primary: "#ffffff", secondary: "#2a4d9b", accent: "#d92b3a", s1: ["ホワイトキャット突進", 270, "brave"], d1: "ホワイトキャット突進で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["サマーの援護射撃嵐", 169, "metal"], d2: "サマーの援護射撃嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ジョディの先手", "すばやさに関係なく先に行動する。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH113_CARDS: [string[], (name: string) => GeneratedCard][] = [[B113_0_NAMES, b113_0Card], [B113_1_NAMES, b113_1Card], [B113_2_NAMES, b113_2Card], [B113_3_NAMES, b113_3Card], [B113_4_NAMES, b113_4Card], [B113_5_NAMES, b113_5Card], [B113_6_NAMES, b113_6Card], [B113_7_NAMES, b113_7Card], [B113_8_NAMES, b113_8Card], [B113_9_NAMES, b113_9Card], [B113_10_NAMES, b113_10Card], [B113_11_NAMES, b113_11Card], [B113_12_NAMES, b113_12Card], [B113_13_NAMES, b113_13Card], [B113_14_NAMES, b113_14Card], [B113_15_NAMES, b113_15Card], [B113_16_NAMES, b113_16Card], [B113_17_NAMES, b113_17Card], [B113_18_NAMES, b113_18Card], [B113_19_NAMES, b113_19Card]];
export function batch113Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH113_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ114: F-ZERO残り15（マイティ・ガゼル〜ミシェル・チェーン）＋スターフォックス先頭5（フォックス〜クリスタル）。同名衝突（ビリー／フォックス／ファルコ／クリスタル）は作品付き名＋衝突候補、裸名は候補経由。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、顔・髪型・特徴を照合済み。全20枚絵あり。作品固有ギミック「F-ZEROの共鳴」（拡張）「スターフォックスの共鳴」。
export const B114_0_NAMES = ["マイティ・ガゼル", "まいてぃがぜる", "マイティガゼル", "まいてぃ・がぜる", "F-ZEROのマイティガゼル", "Mighty Gazelle"];
export function b114_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蘇ったサイボーグレーサー", classId: "fighter", elementId: "metal", subElementId: "thunder", hp: 276, atk: 39, spd: 44, form: "robot", species: "fzmightygazelle", skin: "#c0c6d0", hair: "#d92b3a", primary: "#e8ecf2", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["レッドガゼル突進", 274, "metal"], d1: "レッドガゼル突進で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["サイボーグ電撃嵐", 168, "thunder"], d2: "サイボーグ電撃嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ガゼルの根性", "致命傷を受けてもHP1で一度だけ耐える。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_1_NAMES = ["ミスターEAD", "みすたーいーえーでぃー", "ミスターイーエーディー", "みすたーead", "F-ZEROのミスターEAD", "Mr. EAD"];
export function b114_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "筋肉自慢の謎のレーサー", classId: "fighter", elementId: "battle", subElementId: "light", hp: 294, atk: 40, spd: 30, form: "humanoid", species: "fzmread", skin: "#ffe3d0", hair: "#1a1a22", primary: "#e8ecf2", secondary: "#2a4d9b", accent: "#d92b3a", s1: ["EADマッスルプレス", 286, "battle"], d1: "EADマッスルプレスで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["星型ベルトの雄叫び嵐", 166, "light"], d2: "星型ベルトの雄叫び嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["EADの巨躯", "受けるダメージが常に20%減る。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_2_NAMES = ["オクトマン", "おくとまん", "F-ZEROのオクトマン", "Octoman"];
export function b114_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "タコ型異星人レーサー", classId: "mage", elementId: "water", subElementId: "creepy", hp: 268, atk: 38, spd: 36, form: "beast", species: "fzoctoman", skin: "#d92b3a", hair: "#d92b3a", primary: "#ffffff", secondary: "#c0c6d0", accent: "#f4c92f", s1: ["ディープクロウ触手鞭", 266, "water"], d1: "ディープクロウ触手鞭で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["八本触手の大渦嵐", 170, "water"], d2: "八本触手の大渦嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["オクトマンの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_3_NAMES = ["ドクター・クラッシュ", "どくたーくらっしゅ", "ドクタークラッシュ", "どくたー・くらっしゅ", "ドクター・クラッシュ（F-ZERO）", "F-ZEROのドクタークラッシュ", "Dr. Clash"];
export function b114_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才発明家レーサー", classId: "mage", elementId: "metal", subElementId: "earth", hp: 272, atk: 37, spd: 32, form: "humanoid", species: "fzdrcrash", skin: "#ffe3d0", hair: "#8a5a2a", primary: "#f4c92f", secondary: "#d92b3a", accent: "#2a4d9b", s1: ["クレイジーベア砲撃", 270, "metal"], d1: "クレイジーベア砲撃で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["発明品の手当て", 0, "light"], d2: "味方1体のHPを60回復する。クールタイム2。", ab: ["クラッシュの策謀", "急所に当たりやすい（急所率30%）。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_4_NAMES = ["ビリー（F-ZERO）", "びりー（f-zero）", "F-ZEROのビリー", "Billy (F-ZERO)"];
export function b114_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マッドウルフの猿レーサー", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 282, atk: 40, spd: 38, form: "beast", species: "fzbilly", skin: "#8a5a2a", hair: "#5a3a1a", primary: "#d92b3a", secondary: "#c0c6d0", accent: "#f4c92f", s1: ["マッドウルフ大暴れ", 280, "earth"], d1: "マッドウルフ大暴れで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["猿の雄叫び嵐", 165, "battle"], d2: "猿の雄叫び嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ビリーの執念", "ダメージを受けるたび、こうげき段階が1上がる。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_5_NAMES = ["ブラッド・ファルコン", "ぶらっどふぁるこん", "ブラッドファルコン", "ぶらっど・ふぁるこん", "F-ZEROのブラッドファルコン", "Blood Falcon"];
export function b114_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "血のファルコン", classId: "assassin", elementId: "dark", subElementId: "flame", hp: 278, atk: 40, spd: 46, form: "humanoid", species: "fzbloodfalcon", skin: "#f2c79b", hair: "#6a3fa0", primary: "#d92b3a", secondary: "#6a3fa0", accent: "#f4e04a", s1: ["ブラッドパンチ", 284, "flame"], d1: "ブラッドパンチで敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["ヘルホーク突進嵐", 169, "dark"], d2: "ヘルホーク突進嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ブラッドの吸収", "与えたダメージの25%を回復する。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_6_NAMES = ["ブラックシャドー", "ぶらっくしゃどー", "ブラック・シャドー", "ぶらっく・しゃどー", "F-ZEROのブラックシャドー", "Black Shadow"];
export function b114_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の帝王", classId: "fighter", elementId: "dark", subElementId: "battle", hp: 296, atk: 40, spd: 34, form: "humanoid", species: "fzblackshadow", skin: "#6a3fa0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#6a3fa0", accent: "#c0c6d0", s1: ["ブラックブル突撃", 288, "dark"], d1: "ブラックブル突撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["闇の帝王の圧殺嵐", 172, "dark"], d2: "闇の帝王の圧殺嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["ブラックシャドーの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_7_NAMES = ["ジェームズ・マクラウド", "じぇーむずまくらうど", "ジェームズマクラウド", "じぇーむず・まくらうど", "F-ZEROのジェームズマクラウド", "James McCloud (F-ZERO)"];
export function b114_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リトルワイバーンの操縦士", classId: "ranger", elementId: "wind", subElementId: "brave", hp: 264, atk: 38, spd: 45, form: "humanoid", species: "fzjamesmccloud", skin: "#f2c79b", hair: "#8a5a2a", primary: "#ffffff", secondary: "#2e9e4f", accent: "#d92b3a", s1: ["リトルワイバーン射撃", 268, "metal"], d1: "リトルワイバーン射撃で敵1体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["ワイバーン旋回嵐", 167, "wind"], d2: "ワイバーン旋回嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ジェームズの先手", "すばやさに関係なく先に行動する。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_8_NAMES = ["ジャック・レビン", "じゃっくれびん", "ジャックレビン", "じゃっく・れびん", "F-ZEROのジャックレビン", "Jack Levin"];
export function b114_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歌って踊れるアイドルレーサー", classId: "ranger", elementId: "light", subElementId: "lovely", hp: 256, atk: 36, spd: 47, form: "humanoid", species: "fzjacklevin", skin: "#ffe3d0", hair: "#f4e04a", primary: "#2a6ad9", secondary: "#ffffff", accent: "#37c8d9", s1: ["アストロロビン突進", 260, "light"], d1: "アストロロビン突進で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["レビンのライブ嵐", 164, "lovely"], d2: "レビンのライブ嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ジャックの応援", "場にいる間、味方全体のこうげきが1.15倍になる。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_9_NAMES = ["ケイト・アーレン", "けいとあーれん", "ケイトアーレン", "けいと・あーれん", "F-ZEROのケイトアーレン", "Kate Alen"];
export function b114_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歌姫レーサー", classId: "ranger", elementId: "flame", subElementId: "lovely", hp: 260, atk: 37, spd: 43, form: "humanoid", species: "fzkatealen", skin: "#8a5a3a", hair: "#3a2a5a", primary: "#f28c28", secondary: "#ffffff", accent: "#37c8d9", s1: ["スーパーピラニア突進", 264, "flame"], d1: "スーパーピラニア突進で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ケイトの歌声嵐", 166, "lovely"], d2: "ケイトの歌声嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ケイトの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_10_NAMES = ["ビーストマン", "びーすとまん", "F-ZEROのビーストマン", "Beastman"];
export function b114_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "恐竜型異星人レーサー", classId: "fighter", elementId: "earth", subElementId: "creepy", hp: 288, atk: 40, spd: 33, form: "beast", species: "fzbeastman", skin: "#2e9e4f", hair: "#2e9e4f", primary: "#2e7d32", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ハイパースピード突撃", 282, "earth"], d1: "ハイパースピード突撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["恐竜の咆哮嵐", 168, "earth"], d2: "恐竜の咆哮嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ビーストマンの巨躯", "受けるダメージが常に20%減る。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_11_NAMES = ["スーパーアロー", "すーぱーあろー", "スーパー・アロー", "F-ZEROのスーパーアロー", "Super Arrow"];
export function b114_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義のヒーローレーサー", classId: "hero", elementId: "brave", subElementId: "wind", hp: 274, atk: 39, spd: 42, form: "humanoid", species: "fzsuperarrow", skin: "#8a5a3a", hair: "#ffffff", primary: "#ffffff", secondary: "#6a3fa0", accent: "#d92b3a", s1: ["キングメテオパンチ", 276, "brave"], d1: "キングメテオパンチで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["正義の旋風嵐", 167, "wind"], d2: "正義の旋風嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["スーパーアローの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_12_NAMES = ["ゾーダ", "ぞーだ", "F-ZEROのゾーダ", "Zoda"];
export function b114_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "復活した異星人の犯罪者", classId: "assassin", elementId: "dark", subElementId: "psycho", hp: 270, atk: 39, spd: 41, form: "humanoid", species: "fzzoda", skin: "#7a3fd0", hair: "#7a3fd0", primary: "#3a2a5a", secondary: "#d92b3a", accent: "#37c8d9", s1: ["デスアンカー爪撃", 278, "dark"], d1: "デスアンカー爪撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ゾーダの念波嵐", 169, "psycho"], d2: "ゾーダの念波嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ゾーダの悪戯", "攻撃が当たったとき、25%の確率で相手を恐怖状態にする。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_13_NAMES = ["アントニオ・ガスター", "あんとにおがすたー", "アントニオガスター", "あんとにお・がすたー", "F-ZEROのアントニオガスター", "Antonio Guster"];
export function b114_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "賞金稼ぎの軍人レーサー", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 284, atk: 40, spd: 35, form: "humanoid", species: "fzantonioguster", skin: "#8a5a3a", hair: "#1a1a22", primary: "#ffffff", secondary: "#2a4d9b", accent: "#d92b3a", s1: ["グリーンアンブレラ突撃", 280, "battle"], d1: "グリーンアンブレラ突撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["軍人の制圧射撃嵐", 166, "metal"], d2: "軍人の制圧射撃嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["アントニオの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_14_NAMES = ["ミシェル・チェーン", "みしぇるちぇーん", "ミシェルチェーン", "みしぇる・ちぇーん", "ミセス・アロー", "みせすあろー", "ミセスアロー", "F-ZEROのミシェルチェーン", "Mrs. Arrow"];
export function b114_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義のヒロインレーサー", classId: "hero", elementId: "lovely", subElementId: "brave", hp: 266, atk: 38, spd: 44, form: "humanoid", species: "fzmichellechain", skin: "#ffe3d0", hair: "#f4e04a", primary: "#d92b3a", secondary: "#ffffff", accent: "#6a3fa0", s1: ["クイーンメテオキック", 272, "lovely"], d1: "クイーンメテオキックで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["愛の旋風嵐", 165, "wind"], d2: "愛の旋風嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ミシェルの応援", "場にいる間、味方全体のこうげきが1.15倍になる。F-ZEROの共鳴：自分以外のF-ZEROの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_15_NAMES = ["フォックス・マクラウド", "ふぉっくすまくらうど", "フォックスマクラウド", "ふぉっくす・まくらうど", "スターフォックスのフォックス", "Fox McCloud"];
export function b114_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "遊撃隊のリーダー", classId: "hero", elementId: "brave", subElementId: "wind", hp: 270, atk: 39, spd: 46, form: "beast", species: "sffox", skin: "#f28c28", hair: "#f28c28", primary: "#ffffff", secondary: "#2e9e4f", accent: "#d92b3a", s1: ["ブラスター連射", 272, "metal"], d1: "ブラスター連射で敵1体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["アーウィン援護嵐", 168, "wind"], d2: "アーウィン援護嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["フォックスの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_16_NAMES = ["ファルコ・ランバルディ", "ふぁるこらんばるでぃ", "ファルコランバルディ", "ふぁるこ・らんばるでぃ", "スターフォックスのファルコ", "Falco Lombardi"];
export function b114_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一匹狼のエースパイロット", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 264, atk: 39, spd: 48, form: "bird", species: "sffalco", skin: "#2a6ad9", hair: "#2a6ad9", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ファルコの精密射撃", 276, "metal"], d1: "ファルコの精密射撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["スカイクロー旋回嵐", 166, "wind"], d2: "スカイクロー旋回嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ファルコの策謀", "急所に当たりやすい（急所率30%）。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_17_NAMES = ["ペッピー・ヘア", "ぺっぴーへあ", "ペッピーヘア", "ぺっぴー", "ペッピー", "スターフォックスのペッピー", "Peppy Hare"];
export function b114_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベテランの助言者", classId: "priest", elementId: "light", subElementId: "earth", hp: 262, atk: 35, spd: 34, form: "beast", species: "sfpeppy", skin: "#c89a6a", hair: "#8a5a2a", primary: "#d92b3a", secondary: "#c0c6d0", accent: "#f4c92f", s1: ["ペッピーの援護射撃", 252, "metal"], d1: "ペッピーの援護射撃で敵1体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", s2: ["ペッピーの手当て", 0, "light"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["ペッピーの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_18_NAMES = ["スリッピー・トード", "すりっぴーとーど", "スリッピートード", "すりっぴー", "スリッピー", "スターフォックスのスリッピー", "Slippy Toad"];
export function b114_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才メカニックのカエル", classId: "ranger", elementId: "water", subElementId: "metal", hp: 254, atk: 35, spd: 40, form: "beast", species: "sfslippy", skin: "#7ac74f", hair: "#7ac74f", primary: "#2a6ad9", secondary: "#ffffff", accent: "#d92b3a", s1: ["スリッピーのレンチ投げ", 254, "metal"], d1: "スリッピーのレンチ投げで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["修理ドローン嵐", 164, "thunder"], d2: "修理ドローン嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["スリッピーの応援", "場にいる間、味方全体のこうげきが1.15倍になる。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B114_19_NAMES = ["クリスタル（スターフォックス）", "くりすたる（すたーふぉっくす）", "スターフォックスのクリスタル", "Krystal"];
export function b114_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テレパシーの青いキツネ", classId: "mage", elementId: "psycho", subElementId: "light", hp: 262, atk: 38, spd: 43, form: "beast", species: "sfkrystal", skin: "#2a6ad9", hair: "#2a6ad9", primary: "#2a4d9b", secondary: "#1a1a22", accent: "#f4c92f", s1: ["クラゾアスタッフ撃", 270, "psycho"], d1: "クラゾアスタッフ撃で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["テレパシー波動嵐", 167, "psycho"], d2: "テレパシー波動嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["クリスタルの悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH114_CARDS: [string[], (name: string) => GeneratedCard][] = [[B114_0_NAMES, b114_0Card], [B114_1_NAMES, b114_1Card], [B114_2_NAMES, b114_2Card], [B114_3_NAMES, b114_3Card], [B114_4_NAMES, b114_4Card], [B114_5_NAMES, b114_5Card], [B114_6_NAMES, b114_6Card], [B114_7_NAMES, b114_7Card], [B114_8_NAMES, b114_8Card], [B114_9_NAMES, b114_9Card], [B114_10_NAMES, b114_10Card], [B114_11_NAMES, b114_11Card], [B114_12_NAMES, b114_12Card], [B114_13_NAMES, b114_13Card], [B114_14_NAMES, b114_14Card], [B114_15_NAMES, b114_15Card], [B114_16_NAMES, b114_16Card], [B114_17_NAMES, b114_17Card], [B114_18_NAMES, b114_18Card], [B114_19_NAMES, b114_19Card]];
export function batch114Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH114_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ115: スターフォックス残り15（ウルフ〜アパロイドクイーン）＋めだかボックス先頭5（黒神めだか〜雲仙冥利）。同名衝突（ウルフ／レオン／パンサー／アンドリュー／ジェームズ・マクラウド／ペッパー／ビル／ルーシー／ダッシュ）は作品付き名＋衝突候補、裸名は候補経由。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、顔・髪型・特徴を照合済み。全20枚絵あり。作品固有ギミック「スターフォックスの共鳴」（拡張）「めだかボックスの共鳴」。
export const B115_0_NAMES = ["ウルフ・オドネル", "うるふおどねる", "ウルフオドネル", "うるふ・おどねる", "スターフォックスのウルフ", "Wolf O'Donnell"];
export function b115_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スターウルフのリーダー", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 278, atk: 40, spd: 45, form: "beast", species: "sfwolf", skin: "#8a8f98", hair: "#e8ecf2", primary: "#3a3f8a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ウルフェン爪撃", 282, "dark"], d1: "ウルフェン爪撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ウルフのブラスター嵐", 168, "metal"], d2: "ウルフのブラスター嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ウルフの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_1_NAMES = ["レオン・ポワルスキー", "れおんぽわるすきー", "レオンポワルスキー", "れおん・ぽわるすきー", "スターフォックスのレオン", "Leon Powalski"];
export function b115_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カメレオンの暗殺者", classId: "assassin", elementId: "creepy", subElementId: "dark", hp: 262, atk: 38, spd: 47, form: "beast", species: "sfleon", skin: "#3fae5a", hair: "#3fae5a", primary: "#3a2a6a", secondary: "#ffffff", accent: "#f4e04a", s1: ["カメレオンの狙撃", 274, "metal"], d1: "カメレオンの狙撃で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["レオンの毒霧嵐", 166, "creepy"], d2: "レオンの毒霧嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["レオンの悪戯", "攻撃が当たったとき、25%の確率で相手を毒状態にする。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_2_NAMES = ["パンサー・カルロッソ", "ぱんさーかるろっそ", "パンサーカルロッソ", "ぱんさー・かるろっそ", "スターフォックスのパンサー", "Panther Caroso"];
export function b115_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "薔薇を愛する黒豹", classId: "ranger", elementId: "lovely", subElementId: "dark", hp: 268, atk: 38, spd: 44, form: "beast", species: "sfpanther", skin: "#23232e", hair: "#23232e", primary: "#6a3fa0", secondary: "#ffffff", accent: "#d92b3a", s1: ["薔薇の爪撃", 270, "lovely"], d1: "薔薇の爪撃で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["パンサーのブラスター嵐", 167, "metal"], d2: "パンサーのブラスター嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["パンサーの応援", "場にいる間、味方全体のこうげきが1.15倍になる。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_3_NAMES = ["ピグマ・デンガー", "ぴぐまでんがー", "ピグマデンガー", "ぴぐま・でんがー", "ピグマ", "ぴぐま", "スターフォックスのピグマ", "Pigma Dengar"];
export function b115_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "裏切り者の豚", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 286, atk: 39, spd: 33, form: "beast", species: "sfpigma", skin: "#f2a0b5", hair: "#f2a0b5", primary: "#3a2a6a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ピグマの体当たり", 280, "earth"], d1: "ピグマの体当たりで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ピグマの嘲笑嵐", 165, "battle"], d2: "ピグマの嘲笑嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ピグマの執念", "ダメージを受けるたび、こうげき段階が1上がる。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_4_NAMES = ["アンドルフ", "あんどるふ", "スターフォックスのアンドルフ", "Andross"];
export function b115_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベノムの支配者", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 292, atk: 40, spd: 36, form: "beast", species: "sfandross", skin: "#8a5a3a", hair: "#e8ecf2", primary: "#f4c92f", secondary: "#6a3fa0", accent: "#d92b3a", s1: ["アンドルフの念力圧殺", 286, "psycho"], d1: "アンドルフの念力圧殺で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ベノムの瘴気嵐", 172, "dark"], d2: "ベノムの瘴気嵐で敵全体を遠距離から打つ。20%の確率で相手を呪い状態にする。", ab: ["アンドルフの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_5_NAMES = ["アンドリュー・オイッコニー", "あんどりゅーおいっこにー", "アンドリューオイッコニー", "あんどりゅー・おいっこにー", "スターフォックスのアンドリュー", "Andrew Oikonny"];
export function b115_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アンドルフの甥", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 266, atk: 38, spd: 40, form: "beast", species: "sfandrew", skin: "#c0c6d0", hair: "#c0c6d0", primary: "#d92b3a", secondary: "#f4c92f", accent: "#c0c6d0", s1: ["アンドリューのブラスター連射", 268, "metal"], d1: "アンドリューのブラスター連射で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["アンドリューの大暴れ嵐", 166, "battle"], d2: "アンドリューの大暴れ嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["アンドリューの執念", "ダメージを受けるたび、こうげき段階が1上がる。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_6_NAMES = ["ジェームズ・マクラウド（スターフォックス）", "じぇーむずまくらうど（すたーふぉっくす）", "スターフォックスのジェームズ", "すたーふぉっくすのじぇーむず", "James McCloud (Star Fox)"];
export function b115_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説の創設者", classId: "hero", elementId: "brave", subElementId: "wind", hp: 272, atk: 39, spd: 44, form: "beast", species: "sfjames", skin: "#c47a3a", hair: "#8a5a2a", primary: "#ffffff", secondary: "#2e9e4f", accent: "#d92b3a", s1: ["ジェームズの精密射撃", 276, "metal"], d1: "ジェームズの精密射撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["伝説の援護嵐", 168, "wind"], d2: "伝説の援護嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ジェームズの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_7_NAMES = ["ジェネラル・ペッパー", "じぇねらるぺっぱー", "ジェネラルペッパー", "じぇねらる・ぺっぱー", "スターフォックスのジェネラルペッパー", "General Pepper"];
export function b115_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コーネリア軍総司令", classId: "priest", elementId: "light", subElementId: "earth", hp: 270, atk: 36, spd: 32, form: "beast", species: "sfpepper", skin: "#c89a6a", hair: "#c89a6a", primary: "#d92b3a", secondary: "#f4c92f", accent: "#ffffff", s1: ["ペッパー将軍の号令砲撃", 262, "metal"], d1: "ペッパー将軍の号令砲撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ペッパー将軍の手当て", 0, "light"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["ジェネラル・ペッパーの応援", "場にいる間、味方全体のこうげきが1.15倍になる。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_8_NAMES = ["ビル・グレイ", "びるぐれい", "ビルグレイ", "びる・ぐれい", "スターフォックスのビル", "Bill Grey"];
export function b115_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カティナ基地の守護者", classId: "ranger", elementId: "wind", subElementId: "brave", hp: 266, atk: 38, spd: 43, form: "beast", species: "sfbill", skin: "#c89a6a", hair: "#8a5a2a", primary: "#2e9e4f", secondary: "#ffffff", accent: "#f28c28", s1: ["ビルの援護射撃", 268, "metal"], d1: "ビルの援護射撃で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["カティナ防衛嵐", 167, "wind"], d2: "カティナ防衛嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ビルの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_9_NAMES = ["キャット・モンロー", "きゃっともんろー", "キャットモンロー", "きゃっと・もんろー", "キャット", "きゃっと", "スターフォックスのキャット", "Katt Monroe"];
export function b115_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピンクの女海賊", classId: "ranger", elementId: "lovely", subElementId: "flame", hp: 260, atk: 38, spd: 46, form: "beast", species: "sfkatt", skin: "#f28cb5", hair: "#ffffff", primary: "#f4c92f", secondary: "#23232e", accent: "#d92b3a", s1: ["キャットのブラスター連射", 270, "metal"], d1: "キャットのブラスター連射で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["キャットの爪撃嵐", 165, "lovely"], d2: "キャットの爪撃嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["キャットの先手", "すばやさに関係なく先に行動する。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_10_NAMES = ["ミユ（スターフォックス）", "みゆ（すたーふぉっくす）", "ミユ", "みゆ", "スターフォックスのミユ", "Miyu"];
export function b115_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オオヤマネコのパイロット", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 262, atk: 38, spd: 47, form: "beast", species: "sfmiyu", skin: "#c47a3a", hair: "#c47a3a", primary: "#8a8f98", secondary: "#6a3fa0", accent: "#37c8d9", s1: ["ミユの爪撃", 272, "battle"], d1: "ミユの爪撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ミユのブラスター嵐", 166, "metal"], d2: "ミユのブラスター嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ミユの策謀", "急所に当たりやすい（急所率30%）。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_11_NAMES = ["ロブ64", "ろぶ64", "ロブ", "ろぶ", "スターフォックスのロブ", "ROB 64"];
export function b115_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "グレートフォックスの航海士", classId: "priest", elementId: "metal", subElementId: "light", hp: 274, atk: 35, spd: 34, form: "robot", species: "sfrob64", skin: "#f4c92f", hair: "#f4c92f", primary: "#f4c92f", secondary: "#2e9e4f", accent: "#d92b3a", s1: ["ロブの補給コンテナ投げ", 254, "metal"], d1: "ロブの補給コンテナ投げで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ロブの修理支援", 0, "light"], d2: "味方1体のHPを60回復する。クールタイム2。", ab: ["ロブの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_12_NAMES = ["ルーシー・ヘア", "るーしーへあ", "ルーシーヘア", "るーしー・へあ", "スターフォックスのルーシー", "Lucy Hare"];
export function b115_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ペッピーの娘", classId: "ranger", elementId: "lovely", subElementId: "wind", hp: 258, atk: 37, spd: 45, form: "beast", species: "sflucy", skin: "#f2a0c8", hair: "#f2a0c8", primary: "#f28c28", secondary: "#2e9e4f", accent: "#c0c6d0", s1: ["ルーシーのブラスター射撃", 264, "metal"], d1: "ルーシーのブラスター射撃で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ルーシーの手当て", 0, "light"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["ルーシーの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_13_NAMES = ["ダッシュ・ボウマン", "だっしゅぼうまん", "ダッシュボウマン", "だっしゅ・ぼうまん", "スターフォックスのダッシュ", "Dash Bowman"];
export function b115_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アンドルフの孫", classId: "fighter", elementId: "brave", subElementId: "flame", hp: 264, atk: 38, spd: 42, form: "beast", species: "sfdash", skin: "#8a5a3a", hair: "#d8e8d0", primary: "#3a4a5a", secondary: "#c0c6d0", accent: "#f4c92f", s1: ["ダッシュの突進拳", 272, "brave"], d1: "ダッシュの突進拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ダッシュのブラスター嵐", 166, "metal"], d2: "ダッシュのブラスター嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ダッシュの根性", "致命傷を受けてもHP1で一度だけ耐える。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_14_NAMES = ["アパロイドクイーン", "あぱろいどくいーん", "アパロイド・クイーン", "あぱろいど・くいーん", "スターフォックスのアパロイドクイーン", "Aparoid Queen"];
export function b115_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アパロイドの女王", classId: "mage", elementId: "creepy", subElementId: "dark", hp: 294, atk: 40, spd: 38, form: "beast", species: "sfaparoidqueen", skin: "#3a2a6a", hair: "#6a3fa0", primary: "#6a3fa0", secondary: "#23232e", accent: "#f4c92f", s1: ["アパロイドの侵食光線", 284, "creepy"], d1: "アパロイドの侵食光線で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["女王の羽ばたき嵐", 171, "dark"], d2: "女王の羽ばたき嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["アパロイドクイーンの吸収", "与えたダメージの25%を回復する。スターフォックスの共鳴：自分以外のスターフォックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_15_NAMES = ["黒神めだか", "くろかみめだか", "クロカミメダカ", "めだか", "めだかボックスの黒神めだか", "Medaka Kurokami"];
export function b115_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生徒会長", classId: "hero", elementId: "brave", subElementId: "light", hp: 280, atk: 40, spd: 44, form: "humanoid", species: "mbmedaka", skin: "#ffe3d0", hair: "#2a2a6a", primary: "#23233e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["黒神ファントム", 284, "battle"], d1: "黒神ファントムで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["めだかの号令嵐", 169, "light"], d2: "めだかの号令嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["めだかの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_16_NAMES = ["人吉善吉", "ひとよしぜんきち", "ヒトヨシゼンキチ", "人吉", "善吉", "めだかボックスの人吉善吉", "Zenkichi Hitoyoshi"];
export function b115_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "めだかの幼なじみ", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 272, atk: 39, spd: 42, form: "humanoid", species: "mbzenkichi", skin: "#ffe3d0", hair: "#f4e04a", primary: "#ffffff", secondary: "#23233e", accent: "#d92b3a", s1: ["人吉の正拳突き", 276, "battle"], d1: "人吉の正拳突きで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["善吉の雄叫び嵐", 166, "earth"], d2: "善吉の雄叫び嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["善吉の執念", "ダメージを受けるたび、こうげき段階が1上がる。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_17_NAMES = ["球磨川禊", "くまがわみそぎ", "クマガワミソギ", "球磨川", "めだかボックスの球磨川禊", "Misogi Kumagawa"];
export function b115_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マイナスの男", classId: "assassin", elementId: "dark", subElementId: "creepy", hp: 270, atk: 39, spd: 45, form: "humanoid", species: "mbkumagawa", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#2a6ad9", accent: "#c0c6d0", s1: ["球磨川の巨大ネジ撃ち", 280, "metal"], d1: "球磨川の巨大ネジ撃ちで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["オールフィクション嵐", 170, "dark"], d2: "オールフィクション嵐で敵全体を遠距離から打つ。20%の確率で相手を呪い状態にする。", ab: ["球磨川の悪戯", "攻撃が当たったとき、25%の確率で相手を封印状態にする。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_18_NAMES = ["阿久根高貴", "あくねこうき", "アクネコウキ", "阿久根", "めだかボックスの阿久根高貴", "Kouki Akune"];
export function b115_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "柔道部の王子", classId: "fighter", elementId: "earth", subElementId: "lovely", hp: 278, atk: 39, spd: 38, form: "humanoid", species: "mbakune", skin: "#ffe3d0", hair: "#f4e04a", primary: "#23233e", secondary: "#ffffff", accent: "#d92b3a", s1: ["阿久根の一本背負い", 282, "earth"], d1: "阿久根の一本背負いで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["阿久根の柔道嵐", 167, "battle"], d2: "阿久根の柔道嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["阿久根の巨躯", "受けるダメージが常に20%減る。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B115_19_NAMES = ["雲仙冥利", "うんぜんみより", "ウンゼンミヨリ", "雲仙", "めだかボックスの雲仙冥利", "Myouri Unzen"];
export function b115_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風紀委員長", classId: "assassin", elementId: "thunder", subElementId: "creepy", hp: 258, atk: 38, spd: 48, form: "humanoid", species: "mbunzen", skin: "#ffe3d0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["雲仙の糸爆弾", 272, "flame"], d1: "雲仙の糸爆弾で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["雲仙の爆弾嵐", 168, "flame"], d2: "雲仙の爆弾嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["雲仙の先手", "すばやさに関係なく先に行動する。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH115_CARDS: [string[], (name: string) => GeneratedCard][] = [[B115_0_NAMES, b115_0Card], [B115_1_NAMES, b115_1Card], [B115_2_NAMES, b115_2Card], [B115_3_NAMES, b115_3Card], [B115_4_NAMES, b115_4Card], [B115_5_NAMES, b115_5Card], [B115_6_NAMES, b115_6Card], [B115_7_NAMES, b115_7Card], [B115_8_NAMES, b115_8Card], [B115_9_NAMES, b115_9Card], [B115_10_NAMES, b115_10Card], [B115_11_NAMES, b115_11Card], [B115_12_NAMES, b115_12Card], [B115_13_NAMES, b115_13Card], [B115_14_NAMES, b115_14Card], [B115_15_NAMES, b115_15Card], [B115_16_NAMES, b115_16Card], [B115_17_NAMES, b115_17Card], [B115_18_NAMES, b115_18Card], [B115_19_NAMES, b115_19Card]];
export function batch115Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH115_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ116: めだかボックス残り15（喜界島もがな〜獅子目言彦）＋ToLOVEる先頭5（結城リト〜金色の闇）。同名衝突（ララ／ヤミ）は作品付き名＋衝突候補、裸名は候補経由。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、顔・髪型・特徴を照合済み。全20枚絵あり。作品固有ギミック「めだかボックスの共鳴」（拡張）「ToLOVEるの共鳴」。
export const B116_0_NAMES = ["喜界島もがな", "きかいじまもがな", "キカイジマモガナ", "喜界島", "もがな", "めだかボックスの喜界島もがな", "Mogana Kikaijima"];
export function b116_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生徒会書記", classId: "mage", elementId: "thunder", subElementId: "light", hp: 260, atk: 37, spd: 42, form: "humanoid", species: "mbmogana", skin: "#ffe3d0", hair: "#6d4c41", primary: "#23233e", secondary: "#7cc7ff", accent: "#f4c92f", s1: ["もがなの超聴覚ソニック", 268, "thunder"], d1: "もがなの超聴覚ソニックで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["書記の号令嵐", 165, "light"], d2: "書記の号令嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["もがなの応援", "場にいる間、味方全体のこうげきが1.15倍になる。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_1_NAMES = ["宗像形", "むなかたけい", "ムナカタケイ", "宗像", "むなかた", "めだかボックスの宗像形", "Kei Munakata"];
export function b116_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "武器を宿す男", classId: "assassin", elementId: "metal", subElementId: "dark", hp: 266, atk: 39, spd: 44, form: "humanoid", species: "mbmunakata", skin: "#ffe3d0", hair: "#2a2a6a", primary: "#ffffff", secondary: "#23233e", accent: "#d92b3a", s1: ["宗像の体内剣", 278, "metal"], d1: "宗像の体内剣で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["隠し武器の嵐", 167, "metal"], d2: "隠し武器の嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["宗像の策謀", "急所に当たりやすい（急所率30%）。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_2_NAMES = ["江迎怒江", "えむかえむかえ", "エムカエムカエ", "江迎", "怒江", "めだかボックスの江迎怒江", "Mukae Emukae"];
export function b116_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "腐らせる少女", classId: "mage", elementId: "creepy", subElementId: "earth", hp: 258, atk: 37, spd: 38, form: "humanoid", species: "mbemukae", skin: "#ffe3d0", hair: "#c89a6a", primary: "#23233e", secondary: "#ffffff", accent: "#d92b3a", s1: ["江迎の腐蝕タッチ", 270, "creepy"], d1: "江迎の腐蝕タッチで敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["腐敗の霧嵐", 166, "poison"], d2: "腐敗の霧嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["江迎の悪戯", "攻撃が当たったとき、25%の確率で相手を毒状態にする。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_3_NAMES = ["志布志飛沫", "しぶししぶき", "シブシシブキ", "志布志", "飛沫", "めだかボックスの志布志飛沫", "Shibuki Shibushi"];
export function b116_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "傷を開く女", classId: "assassin", elementId: "dark", subElementId: "creepy", hp: 264, atk: 39, spd: 43, form: "humanoid", species: "mbshibushi", skin: "#ffe3d0", hair: "#e8ecf2", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["スカーデッド", 280, "dark"], d1: "スカーデッドで敵1体を近距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["血の海の嵐", 168, "dark"], d2: "血の海の嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["飛沫の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_4_NAMES = ["都城王土", "みやこのじょうおうど", "ミヤコノジョウオウド", "都城", "王土", "めだかボックスの都城王土", "Oudo Miyakonojou"];
export function b116_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王の言葉", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 272, atk: 40, spd: 36, form: "humanoid", species: "mboudo", skin: "#ffe3d0", hair: "#f4c92f", primary: "#ffffff", secondary: "#37c8d9", accent: "#f4c92f", s1: ["王土の命令", 282, "psycho"], d1: "王土の命令で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["支配の号令嵐", 169, "psycho"], d2: "支配の号令嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["王土の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_5_NAMES = ["日之影空洞", "ひのかげくうどう", "ヒノカゲクウドウ", "日之影", "空洞", "めだかボックスの日之影空洞", "Kuudou Hinokage"];
export function b116_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "知られざる英雄", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 294, atk: 40, spd: 34, form: "humanoid", species: "mbhinokage", skin: "#ffe3d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["空洞の英雄拳", 286, "battle"], d1: "空洞の英雄拳で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["ギャングバン嵐", 170, "earth"], d2: "ギャングバン嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["空洞の巨躯", "受けるダメージが常に20%減る。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_6_NAMES = ["不知火半纏", "しらぬいはんてん", "シラヌイハンテン", "不知火", "半纏", "めだかボックスの不知火半纏", "Hanten Shiranui"];
export function b116_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "安心院の影", classId: "assassin", elementId: "dark", subElementId: "psycho", hp: 276, atk: 39, spd: 46, form: "humanoid", species: "mbhanten", skin: "#ffe3d0", hair: "#7cc7ff", primary: "#ffffff", secondary: "#23233e", accent: "#37c8d9", s1: ["半纏の影撃ち", 278, "dark"], d1: "半纏の影撃ちで敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["不等号の嵐", 167, "dark"], d2: "不等号の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["半纏の先手", "すばやさに関係なく先に行動する。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_7_NAMES = ["安心院なじみ", "あじむなじみ", "アジムナジミ", "安心院", "なじみ", "めだかボックスの安心院なじみ", "Najimi Ajimu"];
export function b116_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一京のスキル", classId: "mage", elementId: "psycho", subElementId: "light", hp: 288, atk: 40, spd: 42, form: "humanoid", species: "mbnajimi", skin: "#ffe3d0", hair: "#4a2c14", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["なじみのスキル弾", 284, "psycho"], d1: "なじみのスキル弾で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["アリバイブロック嵐", 170, "light"], d2: "アリバイブロック嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["なじみの吸収", "与えたダメージの25%を回復する。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_8_NAMES = ["行橋未造", "ゆくはしみぞう", "ユクハシミゾウ", "行橋", "未造", "めだかボックスの行橋未造", "Mizou Yukuhashi"];
export function b116_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心を読む少年", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 254, atk: 36, spd: 45, form: "humanoid", species: "mbyukuhashi", skin: "#ffe3d0", hair: "#c0c6d0", primary: "#23232e", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["ラビットラビリンス", 264, "psycho"], d1: "ラビットラビリンスで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["未造の読心嵐", 164, "psycho"], d2: "未造の読心嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["未造の先手", "すばやさに関係なく先に行動する。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_9_NAMES = ["鶴喰鴎", "つるばみかもめ", "ツルバミカモメ", "鶴喰", "鴎", "めだかボックスの鶴喰鴎", "Kamome Tsurubami"];
export function b116_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スタイル使い", classId: "fighter", elementId: "battle", subElementId: "wind", hp: 270, atk: 39, spd: 47, form: "humanoid", species: "mbkamome", skin: "#ffe3d0", hair: "#e8ecf2", primary: "#23232e", secondary: "#ffffff", accent: "#37c8d9", s1: ["鴎のスタイル蹴り", 276, "battle"], d1: "鴎のスタイル蹴りで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["鴎の旋風嵐", 166, "wind"], d2: "鴎の旋風嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["鴎の策謀", "急所に当たりやすい（急所率30%）。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_10_NAMES = ["黒神真黒", "くろかみまぐろ", "クロカミマグロ", "黒神真黒（めだかボックス）", "めだかボックスの黒神真黒", "Maguro Kurokami"];
export function b116_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "解析の兄", classId: "mage", elementId: "psycho", subElementId: "brave", hp: 268, atk: 38, spd: 40, form: "humanoid", species: "mbmaguro", skin: "#ffe3d0", hair: "#6a3fa0", primary: "#6a3fa0", secondary: "#2e7d32", accent: "#c0c6d0", s1: ["真黒の解析拳", 272, "psycho"], d1: "真黒の解析拳で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["真黒の指導嵐", 166, "brave"], d2: "真黒の指導嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["真黒の応援", "場にいる間、味方全体のこうげきが1.15倍になる。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_11_NAMES = ["古賀いたみ", "こがいたみ", "コガイタミ", "古賀", "いたみ", "めだかボックスの古賀いたみ", "Itami Koga"];
export function b116_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "いたみの意地", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 260, atk: 37, spd: 41, form: "humanoid", species: "mbitami", skin: "#ffe3d0", hair: "#6d4c41", primary: "#f06292", secondary: "#ffffff", accent: "#f6e3c0", s1: ["いたみの全力タックル", 268, "earth"], d1: "いたみの全力タックルで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["いたみの応援回復", 0, "light"], d2: "味方1体のHPを60回復する。クールタイム2。", ab: ["いたみの根性", "致命傷を受けてもHP1で一度だけ耐える。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_12_NAMES = ["蝶ヶ崎蛾々丸", "ちょうがさきががまる", "チョウガサキガガマル", "蝶ヶ崎", "蛾々丸", "めだかボックスの蝶ヶ崎蛾々丸", "Gagamaru Chougasaki"];
export function b116_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ダメージを跳ね返す男", classId: "fighter", elementId: "earth", subElementId: "metal", hp: 292, atk: 38, spd: 33, form: "humanoid", species: "mbgagamaru", skin: "#ffe3d0", hair: "#23232e", primary: "#23233e", secondary: "#ffffff", accent: "#d92b3a", s1: ["蛾々丸の反撃拳", 274, "earth"], d1: "蛾々丸の反撃拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["エンカウント嵐", 168, "metal"], d2: "エンカウント嵐で敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["蛾々丸の巨躯", "受けるダメージが常に20%減る。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_13_NAMES = ["鰐塚処理", "わにづかしょり", "ワニヅカショリ", "鰐塚", "処理", "めだかボックスの鰐塚処理", "Shori Wanizuka"];
export function b116_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眼帯の処理屋", classId: "assassin", elementId: "metal", subElementId: "dark", hp: 262, atk: 38, spd: 44, form: "humanoid", species: "mbwanizuka", skin: "#ffe3d0", hair: "#c0c6d0", primary: "#23232e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["処理の斬撃", 274, "metal"], d1: "処理の斬撃で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["鰐塚の弾丸嵐", 166, "metal"], d2: "鰐塚の弾丸嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["処理の悪戯", "攻撃が当たったとき、25%の確率で相手を恐怖状態にする。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_14_NAMES = ["獅子目言彦", "ししめいいひこ", "シシメイイヒコ", "獅子目", "言彦", "めだかボックスの獅子目言彦", "Iihiko Shishime"];
export function b116_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不可逆の英雄", classId: "hero", elementId: "dark", subElementId: "battle", hp: 294, atk: 40, spd: 38, form: "humanoid", species: "mbiihiko", skin: "#ffe3d0", hair: "#e8ecf2", primary: "#23232e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["言彦の不可逆剣", 286, "dark"], d1: "言彦の不可逆剣で敵1体を近距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["英雄の破壊嵐", 171, "battle"], d2: "英雄の破壊嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["言彦の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。めだかボックスの共鳴：自分以外のめだかボックスの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_15_NAMES = ["結城リト", "ゆうきりと", "ユウキリト", "結城", "リト", "りと", "ToLOVEるの結城リト", "とらぶるのゆうきりと", "Rito Yuuki"];
export function b116_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ラッキースケベ", classId: "hero", elementId: "lovely", subElementId: "brave", hp: 262, atk: 36, spd: 40, form: "humanoid", species: "tlrito", skin: "#ffe3d0", hair: "#c47a3a", primary: "#ffffff", secondary: "#23233e", accent: "#f06292", s1: ["リトの転倒タックル", 264, "lovely"], d1: "リトの転倒タックルで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["リトの手当て", 0, "light"], d2: "味方1体のHPを60回復する。クールタイム2。", ab: ["リトの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_16_NAMES = ["ララ・サタリン・デビルーク", "ららさたりんでびるーく", "ララサタリンデビルーク", "らら・さたりん・でびるーく", "ToLOVEるのララ", "とらぶるのらら", "Lala Satalin Deviluke"];
export function b116_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "デビルークの王女", classId: "mage", elementId: "lovely", subElementId: "thunder", hp: 270, atk: 39, spd: 43, form: "humanoid", species: "tllala", skin: "#ffe3d0", hair: "#f28cb5", primary: "#ffffff", secondary: "#6a3fa0", accent: "#d92b3a", s1: ["ララの発明ブラスター", 276, "thunder"], d1: "ララの発明ブラスターで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ペケの変身嵐", 168, "lovely"], d2: "ペケの変身嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ララの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_17_NAMES = ["西連寺春菜", "さいれんじはるな", "サイレンジハルナ", "西連寺", "春菜", "はるな", "ToLOVEるの西連寺春菜", "とらぶるのさいれんじはるな", "Haruna Sairenji"];
export function b116_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優しい同級生", classId: "priest", elementId: "light", subElementId: "lovely", hp: 256, atk: 35, spd: 38, form: "humanoid", species: "tlharuna", skin: "#ffe3d0", hair: "#2a2a6a", primary: "#ffffff", secondary: "#f4c92f", accent: "#2a6ad9", s1: ["春菜の花束アタック", 258, "light"], d1: "春菜の花束アタックで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["春菜の手当て", 0, "light"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["春菜の癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_18_NAMES = ["古手川唯", "こてがわゆい", "コテガワユイ", "古手川", "こてがわ", "ToLOVEるの古手川唯", "とらぶるのこてがわゆい", "Yui Kotegawa"];
export function b116_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風紀委員", classId: "fighter", elementId: "brave", subElementId: "lovely", hp: 264, atk: 38, spd: 42, form: "humanoid", species: "tlyui", skin: "#ffe3d0", hair: "#23232e", primary: "#f6e3c0", secondary: "#2e7d32", accent: "#23233e", s1: ["唯の風紀チョップ", 272, "brave"], d1: "唯の風紀チョップで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["恥ずかしいです嵐", 166, "lovely"], d2: "恥ずかしいです嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["唯の執念", "ダメージを受けるたび、こうげき段階が1上がる。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B116_19_NAMES = ["金色の闇", "こんじきのやみ", "コンジキノヤミ", "ToLOVEるの金色の闇", "とらぶるのこんじきのやみ", "Golden Darkness"];
export function b116_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙の殺し屋", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 268, atk: 40, spd: 48, form: "humanoid", species: "tlyami", skin: "#ffe3d0", hair: "#f4e04a", primary: "#23232e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["闇の髪刃", 282, "metal"], d1: "闇の髪刃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["トランスの刃嵐", 169, "dark"], d2: "トランスの刃嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["金色の闇の先手", "すばやさに関係なく先に行動する。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH116_CARDS: [string[], (name: string) => GeneratedCard][] = [[B116_0_NAMES, b116_0Card], [B116_1_NAMES, b116_1Card], [B116_2_NAMES, b116_2Card], [B116_3_NAMES, b116_3Card], [B116_4_NAMES, b116_4Card], [B116_5_NAMES, b116_5Card], [B116_6_NAMES, b116_6Card], [B116_7_NAMES, b116_7Card], [B116_8_NAMES, b116_8Card], [B116_9_NAMES, b116_9Card], [B116_10_NAMES, b116_10Card], [B116_11_NAMES, b116_11Card], [B116_12_NAMES, b116_12Card], [B116_13_NAMES, b116_13Card], [B116_14_NAMES, b116_14Card], [B116_15_NAMES, b116_15Card], [B116_16_NAMES, b116_16Card], [B116_17_NAMES, b116_17Card], [B116_18_NAMES, b116_18Card], [B116_19_NAMES, b116_19Card]];
export function batch116Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH116_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ117: ToLOVEる残り15（結城美柑〜ネメシス）＋あやかしトライアングル先頭5（祭里〜武牙）。同名衝突（ナナ／ギド／レン／ネメシス／すず）は作品付き名＋衝突候補、裸名は候補経由。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、顔・髪型・特徴を照合済み。猿山ケンイチのみ絵未生成。作品固有ギミック「ToLOVEるの共鳴」（拡張）「あやかしトライアングルの共鳴」。
export const B117_0_NAMES = ["結城美柑", "ゆうきみかん", "ユウキミカン", "美柑", "みかん", "ToLOVEるの結城美柑", "とらぶるのゆうきみかん", "Mikan Yuuki"];
export function b117_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "しっかり者の妹", classId: "priest", elementId: "lovely", subElementId: "light", hp: 256, atk: 35, spd: 39, form: "humanoid", species: "tlmikan", skin: "#ffe3d0", hair: "#8a5a2b", primary: "#f59e0b", secondary: "#ffffff", accent: "#2e7d32", s1: ["美柑の夕食アタック", 260, "lovely"], d1: "美柑の夕食アタックで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["美柑の手当て", 0, "light"], d2: "味方1体のHPを60回復する。クールタイム2。", ab: ["美柑の癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_1_NAMES = ["ナナ・アスタ・デビルーク", "ななあすたでびるーく", "ナナアスタデビルーク", "なな・あすた・でびるーく", "ToLOVEるのナナ", "とらぶるのなな", "Nana Astar Deviluke"];
export function b117_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "動物と話す王女", classId: "mage", elementId: "lovely", subElementId: "earth", hp: 266, atk: 38, spd: 44, form: "humanoid", species: "tlnana", skin: "#ffe3d0", hair: "#f28cb5", primary: "#ffffff", secondary: "#2e7d32", accent: "#d92b3a", s1: ["ナナの獣呼び", 272, "earth"], d1: "ナナの獣呼びで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["動物たちの突進嵐", 166, "lovely"], d2: "動物たちの突進嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ナナの悪戯", "攻撃が当たったとき、25%の確率で相手を興奮状態にする。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_2_NAMES = ["モモ・ベリア・デビルーク", "ももべりあでびるーく", "モモベリアデビルーク", "もも・べりあ・でびるーく", "モモ", "もも", "ToLOVEるのモモ", "とらぶるのもも", "Momo Belia Deviluke"];
export function b117_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "植物と話す王女", classId: "mage", elementId: "lovely", subElementId: "leaf", hp: 264, atk: 38, spd: 41, form: "humanoid", species: "tlmomo", skin: "#ffe3d0", hair: "#f28cb5", primary: "#ffffff", secondary: "#2e7d32", accent: "#f06292", s1: ["モモの蔓鞭", 270, "leaf"], d1: "モモの蔓鞭で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["ハーレム計画の花嵐", 167, "lovely"], d2: "ハーレム計画の花嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["モモの策謀", "急所に当たりやすい（急所率30%）。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_3_NAMES = ["御門涼子", "みかどりょうこ", "ミカドリョウコ", "御門", "涼子", "りょうこ", "ToLOVEるの御門涼子", "とらぶるのみかどりょうこ", "Ryoko Mikado"];
export function b117_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙の名医", classId: "priest", elementId: "light", subElementId: "creepy", hp: 268, atk: 37, spd: 40, form: "humanoid", species: "tlmikado", skin: "#ffe3d0", hair: "#a0522d", primary: "#ffffff", secondary: "#23233e", accent: "#2e7d32", s1: ["御門の注射ショット", 268, "creepy"], d1: "御門の注射ショットで敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["御門の治療", 0, "light"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["御門の応援", "場にいる間、味方全体のこうげきが1.15倍になる。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_4_NAMES = ["籾岡里紗", "もみおかりさ", "モミオカリサ", "籾岡", "里紗", "りさ", "ToLOVEるの籾岡里紗", "とらぶるのもみおかりさ", "Risa Momioka"];
export function b117_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "恋愛相談役", classId: "fighter", elementId: "lovely", subElementId: "brave", hp: 258, atk: 36, spd: 42, form: "humanoid", species: "tlmomioka", skin: "#ffe3d0", hair: "#c89a6a", primary: "#f4c92f", secondary: "#2e7d32", accent: "#f06292", s1: ["里紗のからかいタックル", 264, "lovely"], d1: "里紗のからかいタックルで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["里紗のおしゃべり嵐", 164, "brave"], d2: "里紗のおしゃべり嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["里紗の悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_5_NAMES = ["沢田未央", "さわだみお", "サワダミオ", "沢田", "未央", "みお", "ToLOVEるの沢田未央", "とらぶるのさわだみお", "Mio Sawada"];
export function b117_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眼鏡のクラスメイト", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 254, atk: 36, spd: 43, form: "humanoid", species: "tlsawada", skin: "#ffe3d0", hair: "#23232e", primary: "#f4c92f", secondary: "#2e7d32", accent: "#23233e", s1: ["未央の眼鏡ビーム", 262, "psycho"], d1: "未央の眼鏡ビームで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["未央の猫耳嵐", 163, "lovely"], d2: "未央の猫耳嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["未央の策謀", "急所に当たりやすい（急所率30%）。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_6_NAMES = ["ザスティン", "ざすてぃん", "ザスティン（ToLOVEる）", "ToLOVEるのザスティン", "とらぶるのざすてぃん", "Zastin"];
export function b117_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "デビルークの騎士", classId: "knight", elementId: "metal", subElementId: "brave", hp: 282, atk: 39, spd: 38, form: "humanoid", species: "tlzastin", skin: "#ffe3d0", hair: "#e8ecf2", primary: "#c0c6d0", secondary: "#6a3fa0", accent: "#f4c92f", s1: ["ザスティンの剣撃", 278, "metal"], d1: "ザスティンの剣撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["騎士の突撃嵐", 168, "brave"], d2: "騎士の突撃嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ザスティンの巨躯", "受けるダメージが常に20%減る。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_7_NAMES = ["ペケ", "ぺけ", "ToLOVEるのペケ", "とらぶるのぺけ", "Peke"];
export function b117_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "変身ロボット", classId: "mage", elementId: "thunder", subElementId: "lovely", hp: 252, atk: 35, spd: 47, form: "humanoid", species: "tlpeke", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#37c8d9", accent: "#f06292", s1: ["ペケの変身ショット", 258, "thunder"], d1: "ペケの変身ショットで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ペケの衣装チェンジ嵐", 162, "lovely"], d2: "ペケの衣装チェンジ嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ペケの先手", "すばやさに関係なく先に行動する。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_8_NAMES = ["ギド・ルシオン・デビルーク", "ぎどるしおんでびるーく", "ギドルシオンデビルーク", "ぎど・るしおん・でびるーく", "ToLOVEるのギド", "とらぶるのぎど", "Gid Lucion Deviluke"];
export function b117_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "銀河の覇王", classId: "hero", elementId: "dark", subElementId: "brave", hp: 292, atk: 40, spd: 42, form: "humanoid", species: "tlgid", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#6a3fa0", accent: "#f4c92f", s1: ["ギドの覇王拳", 286, "dark"], d1: "ギドの覇王拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["銀河統一の号令嵐", 171, "brave"], d2: "銀河統一の号令嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["ギドの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_9_NAMES = ["レン・エルシ・ジュエリア", "れんえるしじゅえりあ", "レンエルシジュエリア", "れん・えるし・じゅえりあ", "ToLOVEるのレン", "とらぶるのれん", "Ren Elsie Jewelria"];
export function b117_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "変身する少年", classId: "fighter", elementId: "wind", subElementId: "lovely", hp: 262, atk: 37, spd: 44, form: "humanoid", species: "tlren", skin: "#ffe3d0", hair: "#2e9e6b", primary: "#23233e", secondary: "#ffffff", accent: "#37c8d9", s1: ["レンの全力パンチ", 268, "wind"], d1: "レンの全力パンチで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["レンの疾風嵐", 165, "wind"], d2: "レンの疾風嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["レンの執念", "ダメージを受けるたび、こうげき段階が1上がる。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_10_NAMES = ["ルン・エルシ・ジュエリア", "るんえるしじゅえりあ", "ルンエルシジュエリア", "るん・えるし・じゅえりあ", "ルン", "るん", "ToLOVEるのルン", "とらぶるのるん", "Run Elsie Jewelria"];
export function b117_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人気アイドル", classId: "mage", elementId: "lovely", subElementId: "thunder", hp: 260, atk: 37, spd: 45, form: "humanoid", species: "tlrun", skin: "#ffe3d0", hair: "#2e9e6b", primary: "#b388ff", secondary: "#ffffff", accent: "#f06292", s1: ["ルンのアイドルボイス", 266, "lovely"], d1: "ルンのアイドルボイスで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ルンのライブ嵐", 166, "thunder"], d2: "ルンのライブ嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ルンの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_11_NAMES = ["天条院沙姫", "てんじょういんさき", "テンジョウインサキ", "天条院", "沙姫", "さき", "ToLOVEるの天条院沙姫", "とらぶるのてんじょういんさき", "Saki Tenjouin"];
export function b117_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "高笑いのお嬢様", classId: "mage", elementId: "light", subElementId: "lovely", hp: 262, atk: 37, spd: 40, form: "humanoid", species: "tltenjouin", skin: "#ffe3d0", hair: "#f4c92f", primary: "#f6e3c0", secondary: "#2e7d32", accent: "#d92b3a", s1: ["沙姫の高笑いビーム", 268, "light"], d1: "沙姫の高笑いビームで敵1体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["天条院家の財力嵐", 166, "lovely"], d2: "天条院家の財力嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["沙姫の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_12_NAMES = ["九条凛", "くじょうりん", "クジョウリン", "九条", "凛", "りん", "ToLOVEるの九条凛", "とらぶるのくじょうりん", "Rin Kujou"];
export function b117_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "沙姫の側近", classId: "fighter", elementId: "brave", subElementId: "metal", hp: 266, atk: 38, spd: 43, form: "humanoid", species: "tlkujou", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#f6e3c0", secondary: "#2e7d32", accent: "#ffffff", s1: ["凛の竹刀打ち", 272, "brave"], d1: "凛の竹刀打ちで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["凛の護衛嵐", 166, "metal"], d2: "凛の護衛嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["凛の根性", "致命傷を受けてもHP1で一度だけ耐える。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_13_NAMES = ["猿山ケンイチ", "さるやまけんいち", "サルヤマケンイチ", "猿山", "ケンイチ", "けんいち", "ToLOVEるの猿山ケンイチ", "とらぶるのさるやまけんいち", "Kenichi Saruyama"];
export function b117_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リトの悪友", classId: "fighter", elementId: "brave", subElementId: "lovely", hp: 258, atk: 36, spd: 41, form: "humanoid", species: "tlsaruyama", skin: "#ffe3d0", hair: "#a0522d", primary: "#23233e", secondary: "#ffffff", accent: "#f59e0b", s1: ["猿山の悪友タックル", 264, "brave"], d1: "猿山の悪友タックルで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["猿山のナンパ嵐", 164, "lovely"], d2: "猿山のナンパ嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["猿山の絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_14_NAMES = ["ネメシス（ToLOVEる）", "ねめしす", "ToLOVEるのネメシス", "とらぶるのねめしす", "Nemesis ToLOVEる"];
export function b117_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ダークマターの少女", classId: "assassin", elementId: "dark", subElementId: "psycho", hp: 274, atk: 40, spd: 46, form: "humanoid", species: "tlnemesis", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ネメシスのダークマター", 282, "dark"], d1: "ネメシスのダークマターで敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["闇の霧嵐", 169, "psycho"], d2: "闇の霧嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ネメシスの吸収", "与えたダメージの25%を回復する。ToLOVEるの共鳴：自分以外のToLOVEるの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_15_NAMES = ["風巻祭里（♂）", "風巻祭里", "かざまきまつり", "カザマキマツリ", "風巻", "祭里", "まつり", "あやかしトライアングルの祭里", "Matsuri Kazamaki"];
// 【SP】風巻祭里（♂） (player spec 2026-12-13, strict
// replacement): 二つ名 祓忍の後継者, ウィンド, HP950
// (pinned in remapHpForBalance), こうげき39, すばやさ46.
// Summoning 「風巻祭里」 still hits this ♂ form (canonical
// name 風巻祭里（♂）; the old 風巻祭里 row is renamed and
// upgraded on re-summon). 性転換の術 transforms him once
// per battle on his own action into 風巻祭里（♀）
// (game.ts matsuriFemaleForm, battle.tsx transformMatsuri /
// CPU auto-transform); HP carries over as-is and he cannot
// revert until the battle ends. 風遁・鎌鼬 200 is 遠・単;
// 祓忍の体術 150 is 近・単 and strips one of the target's
// buffs (battle.tsx matsuriOnHit). Art generated from the
// player's reference image (spiky dark-red hair, dark
// navy-purple ninja garb, red flowing cloth, katana) as
// ultra-dense dot art with an original shrine-at-dusk
// background, face visible, whole head in frame.
export function b117_15Card(_name: string): GeneratedCard {
  return extraFixedCard("風巻祭里（♂）", { epithet: "祓忍の後継者", classId: "fighter", elementId: "wind", subElementId: null, hp: 300, atk: 39, spd: 46, form: "humanoid", species: "atmatsuri", skin: "#ffe3d0", hair: "#b03040", primary: "#3a2a5a", secondary: "#d92b3a", accent: "#c0c6d0", s1: ["風遁・鎌鼬", 200, "wind"], d1: "風の刃を敵1体へ遠距離から放つ。", s2: ["祓忍の体術", 150, "wind"], d2: "祓忍の体術で敵1体を近距離から打つ。相手の強化効果を1つ解除する。", ab: ["性転換の術", "バトル中1回、自分の行動時に発動できる。女性の姿に変身する。変身時、HPはそのまま引き継ぎ、能力値・わざ・アビリティが変化する。変身後はバトル終了まで元に戻れない。"] });
}
export const B117_16_NAMES = ["花奏すず", "かなですず", "カナデスズ", "花奏", "あやかしトライアングルのすず", "Suzu Kanade"];
export function b117_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖巫女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 258, atk: 36, spd: 40, form: "humanoid", species: "atsuzu", skin: "#ffe3d0", hair: "#4a2c6a", primary: "#23232e", secondary: "#f06292", accent: "#ffffff", s1: ["すずの鈴の音", 262, "light"], d1: "すずの鈴の音で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["すずの手当て", 0, "light"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["すずの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_17_NAMES = ["シロガネ", "しろがね", "あやかしトライアングルのシロガネ", "Shirogane"];
export function b117_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖の王", classId: "beast", elementId: "dark", subElementId: "wind", hp: 290, atk: 40, spd: 43, form: "humanoid", species: "atshirogane", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["シロガネの性醒流転", 284, "dark"], d1: "シロガネの性醒流転で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["妖王の咆哮嵐", 170, "wind"], d2: "妖王の咆哮嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["シロガネの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_18_NAMES = ["二ノ曲宗牙", "にのくるそうが", "ニノクルソウガ", "二ノ曲", "宗牙", "宋牙", "そうが", "ソウガ", "あやかしトライアングルの宗牙", "Souga Ninokuru"];
export function b117_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熱血祓忍", classId: "fighter", elementId: "battle", subElementId: "metal", hp: 270, atk: 39, spd: 44, form: "humanoid", species: "atsouga", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#c0c6d0", accent: "#d92b3a", s1: ["宗牙の鎖鎌", 276, "metal"], d1: "宗牙の鎖鎌で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["宗牙の突進嵐", 167, "battle"], d2: "宗牙の突進嵐で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["宗牙の悪戯", "攻撃が当たったとき、25%の確率で相手を恐怖状態にする。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B117_19_NAMES = ["二ノ曲武牙", "にのくるむが", "ニノクルムガ", "二ノ曲武牙（あやかしトライアングル）", "武牙", "むが", "ムガ", "あやかしトライアングルの武牙", "Muga Ninokuru"];
export function b117_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神速の祓忍", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 288, atk: 40, spd: 48, form: "humanoid", species: "atbuga", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#37c8d9", accent: "#c0c6d0", s1: ["武牙の神速拳", 284, "wind"], d1: "武牙の神速拳で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["武牙の残像嵐", 170, "battle"], d2: "武牙の残像嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["武牙の先手", "すばやさに関係なく先に行動する。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH117_CARDS: [string[], (name: string) => GeneratedCard][] = [[B117_0_NAMES, b117_0Card], [B117_1_NAMES, b117_1Card], [B117_2_NAMES, b117_2Card], [B117_3_NAMES, b117_3Card], [B117_4_NAMES, b117_4Card], [B117_5_NAMES, b117_5Card], [B117_6_NAMES, b117_6Card], [B117_7_NAMES, b117_7Card], [B117_8_NAMES, b117_8Card], [B117_9_NAMES, b117_9Card], [B117_10_NAMES, b117_10Card], [B117_11_NAMES, b117_11Card], [B117_12_NAMES, b117_12Card], [B117_13_NAMES, b117_13Card], [B117_14_NAMES, b117_14Card], [B117_15_NAMES, b117_15Card], [B117_16_NAMES, b117_16Card], [B117_17_NAMES, b117_17Card], [B117_18_NAMES, b117_18Card], [B117_19_NAMES, b117_19Card]];
export function batch117Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH117_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const B118_0_NAMES = ["二ノ曲ポ之助", "にのくるぽのすけ", "ニノクルポノスケ", "ポ之助", "ぽのすけ", "ポノスケ", "あやかしトライアングルのポ之助", "Ponosuke Ninokuru"];
export function b118_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鳩天狗の式鬼", classId: "mage", elementId: "wind", subElementId: "light", hp: 254, atk: 35, spd: 46, form: "beast", species: "atponosuke", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#2a4d9b", accent: "#2e9e6b", s1: ["ポ之助の伝令ポ", 258, "wind"], d1: "ポ之助の伝令ポで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["鳩の羽ばたき嵐", 162, "light"], d2: "鳩の羽ばたき嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ポ之助の先手", "すばやさに関係なく先に行動する。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_1_NAMES = ["鳥羽弥生", "とばやよい", "トバヤヨイ", "鳥羽", "弥生", "やよい", "ヤヨ", "やよ", "あやかしトライアングルのヤヨ", "Yayoi Toba"];
export function b118_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "八重歯の優等生", classId: "fighter", elementId: "lovely", subElementId: "brave", hp: 258, atk: 36, spd: 43, form: "humanoid", species: "atyayo", skin: "#ffe3d0", hair: "#8a5a2b", primary: "#23233e", secondary: "#ffffff", accent: "#2e7d32", s1: ["ヤヨのスキンシップ", 264, "lovely"], d1: "ヤヨのスキンシップで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ヤヨの八重歯スマイル嵐", 164, "brave"], d2: "ヤヨの八重歯スマイル嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ヤヨの悪戯", "攻撃が当たったとき、25%の確率で相手を興奮状態にする。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_2_NAMES = ["月丘ルーシー", "つきおかるーしー", "ツキオカルーシー", "つきおかるし", "月丘", "ルーシー", "るーしー", "あやかしトライアングルのルー", "Lucy Tsukioka"];
