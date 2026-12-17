// @ts-nocheck
// バッチ137: 宇宙兄弟残り15枚+彼方のアストラ先頭5枚。マルコム=マルコム・エルキン、ビンス=ビンセント・ボールドとして登録し両表記で召喚可。全20枚絵あり。新ギミック「アストラ号の絆」追加、宇宙兄弟は「宇宙への約束」を拡張。
// カードデータ（作品別ファイル。旧 generate.ts L22661-L22748）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ137: 宇宙兄弟残り15枚+彼方のアストラ先頭5枚。マルコム=マルコム・エルキン、ビンス=ビンセント・ボールドとして登録し両表記で召喚可。全20枚絵あり。新ギミック「アストラ号の絆」追加、宇宙兄弟は「宇宙への約束」を拡張。
export const B137_0_NAMES = ["ブライアン・ジェイ", "ブライアンジェイ", "ぶらいあんじぇい", "ブライエン・ジェイ", "ブライアン・J", "ブライアンJ", "ブライアン・ジェイ（宇宙兄弟）", "宇宙兄弟のブライアン・ジェイ", "Brian Jay"];
export function b137_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アメリカの英雄", classId: "hero", elementId: "light", subElementId: "brave", hp: 292, atk: 45, spd: 40, form: "humanoid", species: "uchubrian", skin: "#ffe3d0", hair: "#8a8a96", primary: "#ffffff", secondary: "#1a4a8a", accent: "#d92b3a", s1: ["ブライアンの遺志", 292, "light"], d1: "遺志の光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["酸素生成装置", 126, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["英雄の支え", "味方のHPを回復すると、自分もその半分回復する。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_1_NAMES = ["エディ・ジェイ", "エディジェイ", "えでぃじぇい", "エディ・J", "エディJ", "エディ・ジェイ（宇宙兄弟）", "宇宙兄弟のエディ・ジェイ", "Eddie Jay"];
export function b137_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジョーカーズの船長", classId: "knight", elementId: "light", subElementId: "lovely", hp: 288, atk: 43, spd: 36, form: "humanoid", species: "uchueddie", skin: "#ffe3d0", hair: "#d8d8e0", primary: "#1a4a8a", secondary: "#ffffff", accent: "#f4c92f", s1: ["エディのバイオリン", 286, "light"], d1: "バイオリンの音色で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["我々は孤独だ", 164, "lovely"], d2: "孤独ではないという言葉で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["孤独ではない", "場にいる間、味方全体のこうげきが1.15倍になる。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_2_NAMES = ["ピコ・ノートン", "ピコノートン", "ぴこのーとん", "ピコ・ノートン（宇宙兄弟）", "宇宙兄弟のピコ・ノートン", "Pico Norton"];
export function b137_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パラシュートの技術者", classId: "mage", elementId: "metal", subElementId: "earth", hp: 276, atk: 44, spd: 38, form: "humanoid", species: "uchupico", skin: "#f2c79b", hair: "#23232e", primary: "#4a5a3a", secondary: "#e8862a", accent: "#37a8d9", s1: ["ピコのパラシュート", 290, "metal"], d1: "設計したパラシュートの索で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。封印状態の相手への威力が1.5倍になる。", s2: ["ピコの玩具嵐", 96, "earth"], d2: "ランダムな相手へ3回攻撃する。", ab: ["最善を尽くせ", "自分の攻撃は状態異常耐性・無効化を無視する。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_3_NAMES = ["デニール・ヤング", "デニールヤング", "でにーるやんぐ", "デニール", "でにーる", "デニール・ヤング（宇宙兄弟）", "宇宙兄弟のデニール・ヤング", "Deneil Young"];
export function b137_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破天荒な老教官", classId: "ranger", elementId: "wind", subElementId: "thunder", hp: 278, atk: 42, spd: 46, form: "humanoid", species: "uchudeneil", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#6e3a1a", secondary: "#ffffff", accent: "#d92b3a", s1: ["デニールの荒い操縦", 288, "wind"], d1: "T-38の急旋回で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ソニックペナルティ", 0, "thunder"], d2: "すばやさがいちばん高いカードに220のダメージを与える（敵味方問わない）。使用後は2ターン休む。", ab: ["最低ランクの教官", "すばやさに関係なく先に行動する。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_4_NAMES = ["吾妻滝生", "あずまたきお", "アズマタキオ", "吾妻", "あずま", "吾妻滝生（宇宙兄弟）", "宇宙兄弟の吾妻滝生", "Takio Azuma"];
export function b137_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月周回の先駆者", classId: "knight", elementId: "earth", subElementId: "brave", hp: 290, atk: 45, spd: 41, form: "humanoid", species: "uchuazuma", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a4a8a", secondary: "#ffffff", accent: "#d92b3a", s1: ["吾妻のキャッチボール", 290, "earth"], d1: "日課のキャッチボールの球で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["吾妻の月面歩行", 168, "brave"], d2: "月面からの跳躍で敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["繊細な熱さ", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_5_NAMES = ["紫三世", "むらさきさんせい", "ムラサキサンセイ", "紫三世（宇宙兄弟）", "宇宙兄弟の紫三世", "Sansei Murasaki"];
export function b137_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ニンジャのいたずら者", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 282, atk: 44, spd: 48, form: "humanoid", species: "uchumurasaki", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23235e", secondary: "#8a5ac8", accent: "#f4c92f", s1: ["紫の蜘蛛の玩具", 286, "dark"], d1: "蜘蛛の玩具で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。恐怖状態の相手への威力が1.5倍になる。", s2: ["ニンジャの逃げ足", 166, "wind"], d2: "素早い逃げ足の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ニンジャ", "攻撃を回避されると、こうげきが3段階上がる。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_6_NAMES = ["福田直人", "ふくだなおと", "フクダナオト", "福田直人（宇宙兄弟）", "宇宙兄弟の福田直人", "Naoto Fukuda"];
export function b137_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最年長のロケット男", classId: "knight", elementId: "flame", subElementId: "metal", hp: 284, atk: 42, spd: 34, form: "humanoid", species: "uchufukuda", skin: "#ffe3d0", hair: "#8a8a96", primary: "#c8b898", secondary: "#23232e", accent: "#e8862a", s1: ["福田のロケット", 288, "flame"], d1: "開発したロケットの噴射で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["福田の応援嵐", 166, "metal"], d2: "明るい応援の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["夢を諦めない", "状態異常の間、与えるダメージが1.5倍になる。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_7_NAMES = ["古谷やすし", "ふるややすし", "フルヤヤスシ", "やっさん", "古谷やすし（宇宙兄弟）", "宇宙兄弟の古谷やすし", "Yasushi Furuya"];
export function b137_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小柄な霊長類研究者", classId: "mage", elementId: "leaf", subElementId: "psycho", hp: 262, atk: 40, spd: 44, form: "humanoid", species: "uchufuruya", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e7d32", secondary: "#f8e8c8", accent: "#7fe8c8", s1: ["やっさんの寿限無", 286, "psycho"], d1: "寿限無の一席で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。混乱状態の相手への威力が1.5倍になる。", s2: ["カルピス牛乳割り", 124, "leaf"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["驚異の記憶力", "自分の攻撃は状態異常耐性・無効化を無視する。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_8_NAMES = ["アマンティ・パテル", "アマンティパテル", "あまんてぃぱてる", "アマンティ", "あまんてぃ", "アマンティ・パテル（宇宙兄弟）", "宇宙兄弟のアマンティ・パテル", "Amanti Patel"];
export function b137_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未来を見通す占い師", classId: "mage", elementId: "psycho", subElementId: "light", hp: 268, atk: 42, spd: 42, form: "humanoid", species: "uchuamanti", skin: "#c98a5a", hair: "#1a1a22", primary: "#8a2432", secondary: "#f4c92f", accent: "#37a8d9", s1: ["アマンティの占い", 288, "psycho"], d1: "当たる占いで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["アマンティの計算嵐", 166, "light"], d2: "高速計算の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["未来予知", "戦闘開始時、相手は2ターンの間アイテムを使えない。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_9_NAMES = ["ビンス・ボールド", "ビンスボールド", "びんすぼーるど", "ビンセント・ボールド", "ビンセントボールド", "びんせんとぼーるど", "ビンス", "びんす", "ビンス・ボールド（宇宙兄弟）", "宇宙兄弟のビンス・ボールド", "Vincent Bold"];
export function b137_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "せっかちな訓練教官", classId: "fighter", elementId: "thunder", subElementId: "battle", hp: 286, atk: 45, spd: 47, form: "humanoid", species: "uchuvince", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#1a4a8a", secondary: "#23232e", accent: "#f4c92f", s1: ["ビンスの過密訓練", 292, "battle"], d1: "過密スケジュールの圧で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["ビンスの効率嵐", 168, "thunder"], d2: "効率重視の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["効率と度胸", "場にいる間、敵全体の与えるダメージが0.9倍になる。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_10_NAMES = ["カルロ・グレコ", "カルログレコ", "かるろぐれこ", "カルロ", "かるろ", "カルロ・L・グレコ", "カルロ・グレコ（宇宙兄弟）", "宇宙兄弟のカルロ・グレコ", "Carlo Greco"];
export function b137_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナルシストな天才", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 274, atk: 44, spd: 43, form: "humanoid", species: "uchucarlo", skin: "#ffe3d0", hair: "#3a2018", primary: "#23235e", secondary: "#d92b3a", accent: "#f28ab8", s1: ["カルロのキザな一言", 288, "lovely"], d1: "キザな一言で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["カルロの頭脳嵐", 168, "psycho"], d2: "桁外れの頭脳の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["桁外れの頭脳", "勘でクリティカル率が30%になる。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_11_NAMES = ["ベティ・レイン", "ベティレイン", "べてぃれいん", "ベティ", "べてぃ", "ベティ・レイン（宇宙兄弟）", "宇宙兄弟のベティ・レイン", "Betty Lane"];
export function b137_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "気が強いシングルマザー", classId: "fighter", elementId: "earth", subElementId: "brave", hp: 280, atk: 44, spd: 42, form: "humanoid", species: "uchubetty", skin: "#ffe3d0", hair: "#4a2a1a", primary: "#1a4a8a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ベティの現役復帰", 290, "earth"], d1: "期するもののある一撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ベティの拒絶嵐", 166, "brave"], d2: "人を寄せ付けない嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["息子への想い", "受けるダメージが常に20%減る。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_12_NAMES = ["フィリップ・ルイス", "フィリップルイス", "ふぃりっぷるいす", "フィリップ・ルイス（宇宙兄弟）", "宇宙兄弟のフィリップ・ルイス", "Philip Lewis"];
export function b137_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヤァマンの陽気者", classId: "ranger", elementId: "wind", subElementId: "lovely", hp: 276, atk: 42, spd: 48, form: "humanoid", species: "uchuphilip", skin: "#a86a42", hair: "#1a1a22", primary: "#2e7d32", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ヤァマン！", 286, "wind"], d1: "ハイテンションな挨拶で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["レゲエの目覚まし", 168, "lovely"], d2: "レゲエのリズムで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["耳型イヤホン", "毎ターン終了時、HPが70回復する。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_13_NAMES = ["リンダ・クリフ", "リンダクリフ", "りんだくりふ", "リンダ", "りんだ", "リンダ・クリフ（宇宙兄弟）", "宇宙兄弟のリンダ・クリフ", "Linda Cliff"];
export function b137_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "金髪ショートのクルー", classId: "ranger", elementId: "light", subElementId: "wind", hp: 270, atk: 41, spd: 44, form: "humanoid", species: "uchulinda", skin: "#ffe3d0", hair: "#e8b84a", primary: "#ffffff", secondary: "#1a4a8a", accent: "#f28ab8", s1: ["リンダのレゴリス", 286, "earth"], d1: "月の砂レゴリスで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["リンダの家族の絆", 164, "light"], d2: "家族への想いの光で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["家族支援プログラム", "状態異常が治るとHPが最大HPの1/4回復する。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_14_NAMES = ["マルコム・エルキン", "マルコムエルキン", "まるこむえるきん", "マルコム", "まるこむ", "マルコム・エルキン（宇宙兄弟）", "宇宙兄弟のマルコム・エルキン", "Malcolm Elkin"];
export function b137_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チーム・ボルツの男", classId: "knight", elementId: "metal", subElementId: "faker", hp: 278, atk: 42, spd: 40, form: "humanoid", species: "uchumalcolm", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#1a3a6e", secondary: "#ffffff", accent: "#37a8d9", s1: ["マルコムの絡み", 286, "metal"], d1: "事あるごとに絡む圧で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["ボルツの嵐", 166, "faker"], d2: "チーム・ボルツの嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ボルツの誇り", "自分以外の味方の能力が1段階上がっているごとに、ぼうぎょが上がって受けるダメージが3%減る。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_15_NAMES = ["カナタ・ホシジマ", "カナタホシジマ", "かなたほしじま", "カナタ", "かなた", "カナタ・ホシジマ（彼方のアストラ）", "彼方のアストラのカナタ・ホシジマ", "Kanata Hoshijima"];
export function b137_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙探検家志望の船長", classId: "hero", elementId: "flame", subElementId: "brave", hp: 286, atk: 45, spd: 47, form: "humanoid", species: "astkanata", skin: "#ffe3d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#1a4a8a", accent: "#ffffff", s1: ["カナタの十種競技", 290, "brave"], d1: "十種競技の身体能力で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["アストラ号の船長", 168, "flame"], d2: "船長の号令の嵐で敵全体を近距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["鼻の傷跡", "状態異常の間、与えるダメージが1.5倍になる。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_16_NAMES = ["アリエス・スプリング", "アリエススプリング", "ありえすすぷりんぐ", "アリエス", "ありえす", "アリエス・スプリング（彼方のアストラ）", "彼方のアストラのアリエス・スプリング", "Aries Spring"];
export function b137_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "映像記憶の書記係", classId: "priest", elementId: "lovely", subElementId: "light", hp: 264, atk: 40, spd: 43, form: "humanoid", species: "astaries", skin: "#ffe3d0", hair: "#f28ab8", primary: "#f8c8dc", secondary: "#ffffff", accent: "#37a8d9", s1: ["アリエスの日誌", 126, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["アリエスの映像記憶", 166, "lovely"], d2: "一度見たら忘れない記憶の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["オッドアイ", "味方のHPを回復すると、自分もその半分回復する。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_17_NAMES = ["ザック・ウォーカー", "ザックウォーカー", "ざっくうぉーかー", "ザック", "ざっく", "ザック・ウォーカー（彼方のアストラ）", "彼方のアストラのザック・ウォーカー", "Zack Walker"];
export function b137_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "IQ200の操縦士", classId: "mage", elementId: "metal", subElementId: "psycho", hp: 272, atk: 44, spd: 42, form: "humanoid", species: "astzack", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#2e7d32", secondary: "#1a3a6e", accent: "#37a8d9", s1: ["ザックの操縦", 288, "metal"], d1: "宇宙船の操縦技術で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。封印状態の相手への威力が1.5倍になる。", s2: ["ザックの計算嵐", 168, "psycho"], d2: "IQ200の計算の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["科学者志望", "自分の攻撃は状態異常耐性・無効化を無視する。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_18_NAMES = ["キトリー・ラファエリ", "キトリーラファエリ", "きとりーらふぁえり", "キトリー", "きとりー", "キトリー・ラファエリ（彼方のアストラ）", "彼方のアストラのキトリー・ラファエリ", "Quitterie Raffaeli"];
export function b137_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "船医のツンデレ娘", classId: "priest", elementId: "water", subElementId: "lovely", hp: 268, atk: 41, spd: 45, form: "humanoid", species: "astquitterie", skin: "#c98a5a", hair: "#e8b84a", primary: "#f28ab8", secondary: "#23232e", accent: "#ffffff", s1: ["キトリーの診察", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["キトリーの叱咤嵐", 166, "water"], d2: "医務室からの叱咤の嵐で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["医務室の主", "毎ターン終了時、HPが70回復する。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B137_19_NAMES = ["フニシア・ラファエリ", "フニシアラファエリ", "ふにしあらふぁえり", "フニシア", "ふにしあ", "フニシア・ラファエリ（彼方のアストラ）", "彼方のアストラのフニシア・ラファエリ", "Funicia Raffaeli"];
export function b137_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星飾りの妹", classId: "ranger", elementId: "wind", subElementId: "lovely", hp: 256, atk: 38, spd: 46, form: "humanoid", species: "astfunicia", skin: "#c98a5a", hair: "#e8b84a", primary: "#e8862a", secondary: "#ffffff", accent: "#f28ab8", s1: ["フニシアの星飾り", 284, "wind"], d1: "星形の髪飾りのきらめきで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["フニシアの応援嵐", 164, "lovely"], d2: "明るい応援の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["義妹の絆", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH137_CARDS: [string[], (name: string) => GeneratedCard][] = [[B137_0_NAMES, b137_0Card], [B137_1_NAMES, b137_1Card], [B137_2_NAMES, b137_2Card], [B137_3_NAMES, b137_3Card], [B137_4_NAMES, b137_4Card], [B137_5_NAMES, b137_5Card], [B137_6_NAMES, b137_6Card], [B137_7_NAMES, b137_7Card], [B137_8_NAMES, b137_8Card], [B137_9_NAMES, b137_9Card], [B137_10_NAMES, b137_10Card], [B137_11_NAMES, b137_11Card], [B137_12_NAMES, b137_12Card], [B137_13_NAMES, b137_13Card], [B137_14_NAMES, b137_14Card], [B137_15_NAMES, b137_15Card], [B137_16_NAMES, b137_16Card], [B137_17_NAMES, b137_17Card], [B137_18_NAMES, b137_18Card], [B137_19_NAMES, b137_19Card]];
export function batch137Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH137_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
