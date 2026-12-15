// @ts-nocheck
// バッチ149: 絶体絶命でんぢゃらすじーさん残り2枚+ペンギンの問題15枚+その他コロコロ3枚。「でんぢゃらすじーさんの日常」拡張+新ギミック「桐野小学校の日常」(ペンギン同士+7%/体、battle.tsx pg149Mult)+「コロコロギャグ魂」(その他コロコロ同士+7%/体、cc149Mult)。ナレーション・校長先生・担任の先生は作品付き名・作品選択候補。
// カードデータ（作品別ファイル。旧 generate.ts L23717-L23804）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ149: 絶体絶命でんぢゃらすじーさん残り2枚+ペンギンの問題15枚+その他コロコロ3枚。「でんぢゃらすじーさんの日常」拡張+新ギミック「桐野小学校の日常」(ペンギン同士+7%/体、battle.tsx pg149Mult)+「コロコロギャグ魂」(その他コロコロ同士+7%/体、cc149Mult)。ナレーション・校長先生・担任の先生は作品付き名・作品選択候補。
export const B149_0_NAMES = ["ナレーション（でんぢゃらすじーさん）", "ナレーション", "なれーしょん", "ナレーション（絶体絶命でんぢゃらすじーさん）", "Narration Dangerous"];
export function b149_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "状況を説明する語り手", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 256, atk: 44, spd: 40, form: "humanoid", species: "djnarration", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#2a3a5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ナレーションの実況", 290, "psycho"], d1: "冷静な実況の波動で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["次回予告の圧力", 162, "faker"], d2: "次回予告の圧力で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["語り手の俯瞰", "敵カードがHPを回復するたびに、こうげきが1段階上がる。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_1_NAMES = ["近所の人（でんぢゃらすじーさん）", "近所の人", "きんじょのひと", "キンジョノヒト", "Neighbor Dangerous"];
export function b149_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "騒動に巻き込まれる近所の人", classId: "fighter", elementId: "earth", subElementId: "lovely", hp: 258, atk: 43, spd: 38, form: "humanoid", species: "djkinjo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#7cc7ff", secondary: "#ffffff", accent: "#2e7d32", s1: ["近所の人の苦情", 288, "earth"], d1: "苦情の圧力で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["井戸端会議", 0, "lovely"], d2: "味方全体のHPを120回復する。", ab: ["ご近所の絆", "味方のHPを回復すると、自分もその半分回復する。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_2_NAMES = ["木下ベッカム", "きのしたべっかむ", "キノシタベッカム", "ベッカム", "木下ベッカム（ペンギンの問題）", "Beckham Kinoshita"];
export function b149_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "面白カッコいいペンギン", classId: "fighter", elementId: "water", subElementId: "faker", hp: 272, atk: 46, spd: 46, form: "beast", species: "pgkinoshita", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2f9df4", secondary: "#ffffff", accent: "#f5821f", s1: ["ベッカムファイヤー", 294, "flame"], d1: "炎をまとった突進で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["ペンギン変身ラッシュ", 164, "water"], d2: "変身ラッシュで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["面白カッコいいぜ", "攻撃を回避されると、こうげきが3段階上がる。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_3_NAMES = ["山田なおと", "やまだなおと", "ヤマダナオト", "なおと", "山田なおと（ペンギンの問題）", "Naoto Yamada"];
export function b149_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベッカムの相棒のツッコミ役", classId: "fighter", elementId: "brave", subElementId: "wind", hp: 254, atk: 43, spd: 45, form: "humanoid", species: "pgyamada", skin: "#ffe3d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#ffffff", accent: "#2f9df4", s1: ["なおとのツッコミ", 288, "brave"], d1: "鋭いツッコミで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["なおとの応援", 0, "wind"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["相棒の絆", "味方のHPを回復すると、自分もその半分回復する。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_4_NAMES = ["松井ゆみ", "まついゆみ", "マツイユミ", "ゆみ", "松井ゆみ（ペンギンの問題）", "Yumi Matsui"];
export function b149_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クラスのヒロインゆみ", classId: "mage", elementId: "lovely", subElementId: "light", hp: 250, atk: 43, spd: 44, form: "humanoid", species: "pgmatsui", skin: "#ffe3d0", hair: "#6a4230", primary: "#ff8fc7", secondary: "#ffffff", accent: "#f4c92f", s1: ["ゆみのスマイル", 288, "lovely"], d1: "スマイルの光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ゆみの手当て", 150, "light"], d2: "味方1人のHPを回復する。", ab: ["クラスの華", "毎ターン終了時、HPが60回復する。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_5_NAMES = ["渡辺ゴードン", "わたなべごーどん", "ワタナベゴードン", "ゴードン（ペンギンの問題）", "Gordon Watanabe"];
export function b149_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "力自慢のゴードン", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 276, atk: 47, spd: 34, form: "humanoid", species: "pgwatanabe", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e7d32", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ゴードンのパワープレス", 296, "earth"], d1: "怪力のプレスで敵1体を近距離から押しつぶす。20%の確率で相手を麻痺状態にする。", s2: ["ゴードンの雄叫び", 164, "battle"], d2: "雄叫びで敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["力自慢の意地", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_6_NAMES = ["井上マイケル", "いのうえまいける", "イノウエマイケル", "マイケル（ペンギンの問題）", "Michael Inoue"];
export function b149_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お金持ちのマイケル", classId: "mage", elementId: "metal", subElementId: "faker", hp: 262, atk: 45, spd: 40, form: "humanoid", species: "pginoue", skin: "#ffe3d0", hair: "#f4c92f", primary: "#2a3a5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["マイケルの金ピカ砲", 292, "metal"], d1: "金ピカの砲撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["札束シャワー", 162, "faker"], d2: "札束のシャワーで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["お金持ちの余裕", "状態異常をかけるたびに、HPを60回復する。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_7_NAMES = ["小林エミリー", "こばやしえみりー", "コバヤシエミリー", "エミリー（ペンギンの問題）", "Emily Kobayashi"];
export function b149_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お嬢様エミリー", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 252, atk: 44, spd: 42, form: "humanoid", species: "pgkobayashi", skin: "#ffe3d0", hair: "#e8c85a", primary: "#ff8fc7", secondary: "#ffffff", accent: "#7cc7ff", s1: ["エミリーのお嬢様ビーム", 290, "lovely"], d1: "お嬢様ビームで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["エミリーのティーパーティー", 0, "psycho"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["お嬢様の品格", "敵カードがHPを回復するたびに、こうげきが1段階上がる。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_8_NAMES = ["岡本ポール", "おかもとぽーる", "オカモトポール", "ポール", "岡本ポール（ペンギンの問題）", "Paul Okamoto"];
export function b149_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クラスのポール", classId: "fighter", elementId: "wind", subElementId: "brave", hp: 252, atk: 43, spd: 46, form: "humanoid", species: "pgokamoto", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#7cc7ff", secondary: "#ffffff", accent: "#2e7d32", s1: ["ポールのダッシュキック", 288, "wind"], d1: "疾走キックで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ポールの声援", 162, "brave"], d2: "声援の波動で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["クラスのムードメーカー", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_9_NAMES = ["校長先生（ペンギンの問題）", "校長先生", "こうちょうせんせい", "コウチョウセンセイ", "Principal Penguin"];
export function b149_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桐野小学校の校長先生", classId: "mage", elementId: "earth", subElementId: "brave", hp: 266, atk: 44, spd: 32, form: "humanoid", species: "pgkoucho", skin: "#ffe3d0", hair: "#8a8a9a", primary: "#2a3a5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["校長先生の説教", 290, "earth"], d1: "長い説教の圧力で敵1体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", s2: ["朝礼の号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["学校の守り手", "毎ターン終了時、HPが60回復する。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_10_NAMES = ["担任の先生（ペンギンの問題）", "担任の先生", "たんにんのせんせい", "タンニンノセンセイ", "Homeroom Teacher Penguin"];
export function b149_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "5年1組の担任の先生", classId: "mage", elementId: "light", subElementId: "lovely", hp: 258, atk: 44, spd: 38, form: "humanoid", species: "pgtannin", skin: "#ffe3d0", hair: "#6a4230", primary: "#7cc7ff", secondary: "#ffffff", accent: "#ff8fc7", s1: ["担任の先生の指導", 288, "light"], d1: "指導の光で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["担任の先生の見守り", 0, "lovely"], d2: "味方全体のHPを120回復する。", ab: ["先生の見守り", "味方のHPを回復すると、自分もその半分回復する。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_11_NAMES = ["木下ベッカムの父", "きのしたべっかむのちち", "キノシタベッカムノチチ", "ベッカムの父", "パパベッカム", "Beckham Father"];
export function b149_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベッカムのお父さん", classId: "fighter", elementId: "water", subElementId: "earth", hp: 270, atk: 46, spd: 36, form: "beast", species: "pgpapa", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a5a", secondary: "#ffffff", accent: "#f5821f", s1: ["父ベッカムの突進", 294, "water"], d1: "大きな突進で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["父の威厳", 164, "earth"], d2: "威厳の圧力で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["父の背中", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_12_NAMES = ["木下ベッカムの母", "きのしたべっかむのはは", "キノシタベッカムノハハ", "ベッカムの母", "ママベッカム", "Beckham Mother"];
export function b149_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベッカムのお母さん", classId: "mage", elementId: "lovely", subElementId: "water", hp: 258, atk: 44, spd: 38, form: "beast", species: "pgmama", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ff8fc7", secondary: "#ffffff", accent: "#7cc7ff", s1: ["母ベッカムの手料理", 160, "lovely"], d1: "味方1人のHPを回復する。", s2: ["母の説教シャワー", 162, "water"], d2: "説教のシャワーで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["母の愛情", "毎ターン終了時、HPが70回復する。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_13_NAMES = ["山田なおとの父", "やまだなおとのちち", "ヤマダナオトノチチ", "なおとの父", "Naoto Father"];
export function b149_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "なおとのお父さん", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 264, atk: 45, spd: 36, form: "humanoid", species: "pgypapa", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a5a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["父の仕事帰りパンチ", 292, "battle"], d1: "仕事帰りの拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["家族を守る号令", 0, "earth"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["一家の大黒柱", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_14_NAMES = ["山田なおとの母", "やまだなおとのはは", "ヤマダナオトノハハ", "なおとの母", "Naoto Mother"];
export function b149_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "なおとのお母さん", classId: "mage", elementId: "lovely", subElementId: "wind", hp: 256, atk: 43, spd: 40, form: "humanoid", species: "pgymama", skin: "#ffe3d0", hair: "#6a4230", primary: "#7cc7ff", secondary: "#ffffff", accent: "#ff8fc7", s1: ["母の手料理", 160, "lovely"], d1: "味方1人のHPを回復する。", s2: ["洗濯物の風", 162, "wind"], d2: "洗濯物を干す風で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["家族の太陽", "味方のHPを回復すると、自分もその半分回復する。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_15_NAMES = ["ペンギン先生", "ぺんぎんせんせい", "ペンギンセンセイ", "ペンギン先生（ペンギンの問題）", "Penguin Sensei"];
export function b149_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ペンギンの先生", classId: "mage", elementId: "water", subElementId: "psycho", hp: 268, atk: 45, spd: 42, form: "beast", species: "pgpenguin", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2f9df4", secondary: "#ffffff", accent: "#f4c92f", s1: ["ペンギン先生の授業", 292, "psycho"], d1: "不思議な授業の波動で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["氷の宿題シャワー", 164, "water"], d2: "氷の宿題で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", ab: ["先生の知恵", "状態異常をかけるたびに、HPを60回復する。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_16_NAMES = ["ブラックベッカム", "ぶらっくべっかむ", "ブラックベッカム", "ブラックベッカム（ペンギンの問題）", "Black Beckham"];
export function b149_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒いベッカム", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 274, atk: 47, spd: 47, form: "beast", species: "pgblack", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#5a1f2a", accent: "#d92b3a", s1: ["ブラックベッカムファイヤー", 296, "dark"], d1: "黒炎の突進で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["黒ペンギンラッシュ", 166, "faker"], d2: "黒いラッシュで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["黒い面白カッコよさ", "状態異常の間、与えるダメージが1.5倍になる。桐野小学校の日常：自分以外のペンギンの問題の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_17_NAMES = ["ゴクオーくん", "ごくおーくん", "ゴクオークン", "ゴクオー", "Gokuou-kun"];
export function b149_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄の王ゴクオーくん", classId: "fighter", elementId: "dark", subElementId: "flame", hp: 276, atk: 47, spd: 44, form: "humanoid", species: "ccgokuou", skin: "#ffe3d0", hair: "#d92b3a", primary: "#1a1a22", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ゴクオーの地獄パンチ", 296, "dark"], d1: "地獄の拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["地獄の炎シャワー", 166, "flame"], d2: "地獄の炎で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", ab: ["地獄の王の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。コロコロギャグ魂：自分以外のその他コロコロの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_18_NAMES = ["ベッカムくん", "べっかむくん", "ベッカムクン", "Beckham-kun"];
export function b149_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ペンギンのベッカムくん", classId: "fighter", elementId: "water", subElementId: "brave", hp: 260, atk: 45, spd: 46, form: "beast", species: "ccbeckham", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2f9df4", secondary: "#ffffff", accent: "#f5821f", s1: ["ベッカムくんキック", 292, "water"], d1: "ペンギンキックで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ベッカムくんスライディング", 162, "brave"], d2: "スライディングで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ペンギンの意地", "攻撃を回避されると、こうげきが3段階上がる。コロコロギャグ魂：自分以外のその他コロコロの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B149_19_NAMES = ["ケシカスくん", "けしかすくん", "ケシカスクン", "ケシカス", "Keshikasu-kun"];
export function b149_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "文具界の王ケシゴム", classId: "fighter", elementId: "earth", subElementId: "faker", hp: 266, atk: 46, spd: 43, form: "humanoid", species: "cckeshikasu", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#7cc7ff", accent: "#d92b3a", s1: ["ケシカス消しゴムアタック", 294, "earth"], d1: "消しゴムの体当たりで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["消しカスシャワー", 164, "faker"], d2: "消しカスのシャワーで敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["文具界ナンバーワン", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。コロコロギャグ魂：自分以外のその他コロコロの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH149_CARDS: [string[], (name: string) => GeneratedCard][] = [[B149_0_NAMES, b149_0Card], [B149_1_NAMES, b149_1Card], [B149_2_NAMES, b149_2Card], [B149_3_NAMES, b149_3Card], [B149_4_NAMES, b149_4Card], [B149_5_NAMES, b149_5Card], [B149_6_NAMES, b149_6Card], [B149_7_NAMES, b149_7Card], [B149_8_NAMES, b149_8Card], [B149_9_NAMES, b149_9Card], [B149_10_NAMES, b149_10Card], [B149_11_NAMES, b149_11Card], [B149_12_NAMES, b149_12Card], [B149_13_NAMES, b149_13Card], [B149_14_NAMES, b149_14Card], [B149_15_NAMES, b149_15Card], [B149_16_NAMES, b149_16Card], [B149_17_NAMES, b149_17Card], [B149_18_NAMES, b149_18Card], [B149_19_NAMES, b149_19Card]];
export function batch149Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH149_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
