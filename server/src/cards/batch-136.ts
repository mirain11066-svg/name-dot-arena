// @ts-nocheck
// バッチ136: 僕だけがいない街13枚+宇宙兄弟7枚。ヒロミ=杉田広美、西園学=八代学は同一人物のため統合し金子シャロンまで繰り上げ。全20枚絵あり。
// カードデータ（作品別ファイル。旧 generate.ts L22573-L22660）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ136: 僕だけがいない街13枚+宇宙兄弟7枚。ヒロミ=杉田広美、西園学=八代学は同一人物のため統合し金子シャロンまで繰り上げ。全20枚絵あり。
export const B136_0_NAMES = ["藤沼悟", "ふじぬまさとる", "フジヌマサトル", "藤沼悟（僕だけがいない街）", "僕だけがいない街の藤沼悟", "Satoru Fujinuma"];
export function b136_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "再上映する漫画家", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 286, atk: 44, spd: 42, form: "humanoid", species: "bkmsatoru", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#23232e", accent: "#37a8d9", s1: ["悟の漫画ペン", 290, "dark"], d1: "漫画ペンの一閃で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。混乱状態の相手への威力が1.5倍になる。", s2: ["再上映", 0, "psycho"], d2: "場を3ターンの間『リバース』にする。リバースではすばやさの低い順に行動する。使用後は2ターン休む。", ab: ["再上映の執念", "攻撃を回避されると、こうげきが3段階上がる。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_1_NAMES = ["雛月加代", "ひなづきかよ", "ヒナヅキカヨ", "加代", "かよ", "雛月加代（僕だけがいない街）", "僕だけがいない街の雛月加代", "Kayo Hinazuki"];
export function b136_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雪の日の約束", classId: "priest", elementId: "water", subElementId: "lovely", hp: 258, atk: 38, spd: 40, form: "humanoid", species: "bkmkayo", skin: "#ffe3d0", hair: "#6e3a1a", primary: "#2a4d9b", secondary: "#d92b3a", accent: "#f28ab8", s1: ["加代の朝ごはん", 128, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["雪の日の約束", 164, "water"], d2: "雪の結晶で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。凍結状態の相手への威力が1.5倍になる。", ab: ["孤立しない", "状態異常が治るとHPが最大HPの1/4回復する。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_2_NAMES = ["片桐愛梨", "かたぎりあいり", "カタギリアイリ", "愛梨", "あいり", "片桐愛梨（僕だけがいない街）", "僕だけがいない街の片桐愛梨", "Airi Katagiri"];
export function b136_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "信じ抜くピザ配達員", classId: "ranger", elementId: "flame", subElementId: "lovely", hp: 272, atk: 42, spd: 46, form: "humanoid", species: "bkmairi", skin: "#ffe3d0", hair: "#e8b84a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["愛梨のピザ配達", 288, "flame"], d1: "熱々ピザの配達で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["愛梨の応援嵐", 166, "lovely"], d2: "明るい応援の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["信じ抜く心", "状態異常の間、与えるダメージが1.5倍になる。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_3_NAMES = ["八代学", "やしろがく", "ヤシロガク", "西園学", "さいおんがく", "サイオンガク", "西園", "さいおん", "八代学（僕だけがいない街）", "僕だけがいない街の八代学", "Gaku Yashiro"];
export function b136_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蜘蛛の糸の教師", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 292, atk: 45, spd: 44, form: "humanoid", species: "bkmyashiro", skin: "#ffe3d0", hair: "#3a2018", primary: "#23232e", secondary: "#ffffff", accent: "#8a5ac8", s1: ["八代の蜘蛛の糸", 292, "dark"], d1: "蜘蛛の糸で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。恐怖状態の相手への威力が1.5倍になる。クールタイム1。", s2: ["冥界の霧", 0, "dark"], d2: "場を3ターンの間『冥界』にする。冥界では回復がダメージになる。使用後は2ターン休む。", ab: ["底知れぬ狂気", "恐怖状態の間、全能力が3段階上がる。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_4_NAMES = ["澤田真", "さわだまこと", "サワダマコト", "澤田", "さわだ", "澤田真（僕だけがいない街）", "僕だけがいない街の澤田真", "Makoto Sawada"];
export function b136_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真相を追う記者", classId: "knight", elementId: "earth", subElementId: "brave", hp: 278, atk: 41, spd: 36, form: "humanoid", species: "bkmsawada", skin: "#ffe3d0", hair: "#8a8a96", primary: "#c8b898", secondary: "#23232e", accent: "#37a8d9", s1: ["澤田の取材", 288, "earth"], d1: "取材の追及で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["澤田の追跡嵐", 168, "brave"], d2: "追跡の嵐で敵全体を遠距離から打つ。30%で相手を激怒状態にする。", ab: ["記者の勘", "勘でクリティカル率が30%になる。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_5_NAMES = ["小林賢也", "こばやしけんや", "コバヤシケンヤ", "ケンヤ", "けんや", "小林賢也（僕だけがいない街）", "僕だけがいない街の小林賢也", "Kenya Kobayashi"];
export function b136_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "明晰なアジト仲間", classId: "mage", elementId: "psycho", subElementId: "light", hp: 264, atk: 40, spd: 43, form: "humanoid", species: "bkmkenya", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23235e", secondary: "#37a8d9", accent: "#f4c92f", s1: ["ケンヤの推理", 286, "psycho"], d1: "鋭い推理で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。封印状態の相手への威力が1.5倍になる。", s2: ["ケンヤの分析嵐", 166, "light"], d2: "分析の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["明晰な頭脳", "自分の攻撃は状態異常耐性・無効化を無視する。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_6_NAMES = ["杉田広美", "すぎたひろみ", "スギタヒロミ", "ヒロミ", "ひろみ", "杉田広美（僕だけがいない街）", "僕だけがいない街の杉田広美", "Hiromi Sugita"];
export function b136_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優しいアジト仲間", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 260, atk: 39, spd: 41, form: "humanoid", species: "bkmhiromi", skin: "#ffe3d0", hair: "#c89858", primary: "#f8e8c8", secondary: "#7fd8e8", accent: "#f28ab8", s1: ["ヒロミの優しさ", 124, "lovely"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["ヒロミの見守り嵐", 164, "wind"], d2: "見守りの嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["優しい見守り", "味方のHPを回復すると、自分もその半分回復する。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_7_NAMES = ["オサム", "おさむ", "修", "オサム（僕だけがいない街）", "僕だけがいない街のオサム", "Osamu"];
export function b136_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "模型飛行機のアジト仲間", classId: "ranger", elementId: "thunder", subElementId: "wind", hp: 256, atk: 38, spd: 45, form: "humanoid", species: "bkmosamu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e7d32", secondary: "#f4c92f", accent: "#37a8d9", s1: ["オサムの模型飛行機", 284, "thunder"], d1: "模型飛行機で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["オサムの疾風嵐", 96, "wind"], d2: "ランダムな相手へ3回攻撃する。", ab: ["アジトの絆", "自分以外の味方の能力が1段階上がっているごとに、ぼうぎょが上がって受けるダメージが3%減る。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_8_NAMES = ["カズ", "かず", "カズ（僕だけがいない街）", "僕だけがいない街のカズ", "Kazu"];
export function b136_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "男のロマン", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 288, atk: 43, spd: 35, form: "humanoid", species: "bkmkazu", skin: "#ffe3d0", hair: "#6e3a1a", primary: "#f4c92f", secondary: "#7fe8c8", accent: "#d92b3a", s1: ["カズの男気", 290, "earth"], d1: "男気の拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["カズの突進嵐", 170, "battle"], d2: "巨体の突進で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["男のロマン", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_9_NAMES = ["藤沼佐知子", "ふじぬまさちこ", "フジヌマサチコ", "佐知子", "さちこ", "藤沼佐知子（僕だけがいない街）", "僕だけがいない街の藤沼佐知子", "Sachiko Fujinuma"];
export function b136_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鋭い観察眼の母", classId: "priest", elementId: "light", subElementId: "psycho", hp: 282, atk: 42, spd: 40, form: "humanoid", species: "bkmsachiko", skin: "#ffe3d0", hair: "#1a1a22", primary: "#8a2432", secondary: "#f8e8c8", accent: "#f4c92f", s1: ["佐知子の観察眼", 288, "light"], d1: "観察眼の圧で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["佐知子の母の愛", 126, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["鋭い観察眼", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_10_NAMES = ["藤沼悟（幼少期）", "藤沼悟幼少期", "ふじぬまさとるようしょうき", "少年悟", "しょうねんさとる", "藤沼悟（僕だけがいない街・幼少期）", "僕だけがいない街の藤沼悟（幼少期）", "Young Satoru Fujinuma"];
export function b136_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未来を変える少年", classId: "hero", elementId: "water", subElementId: "brave", hp: 262, atk: 41, spd: 44, form: "humanoid", species: "bkmsatorukid", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a6dbb", secondary: "#23232e", accent: "#f4c92f", s1: ["少年悟の決意", 288, "water"], d1: "決意の拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["リフレク", 0, "psycho"], d2: "反射魔法を発動する。このターン中に自分を攻撃したカードに、1.5倍で同じダメージを反射する。使用後は2ターン休む。", ab: ["未来を変える意志", "状態異常になると、目の前の相手も同じ状態異常になる。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_11_NAMES = ["雛月明美", "ひなづきあけみ", "ヒナヅキアケミ", "雛月明美（僕だけがいない街）", "僕だけがいない街の雛月明美", "Akemi Hinazuki"];
export function b136_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷たい母", classId: "mage", elementId: "dark", subElementId: "horror", hp: 266, atk: 40, spd: 37, form: "humanoid", species: "bkmakemi", skin: "#ffe3d0", hair: "#5a2e1a", primary: "#3a2440", secondary: "#23232e", accent: "#d92b3a", s1: ["明美の冷たい言葉", 286, "dark"], d1: "冷たい言葉で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。呪い状態の相手への威力が1.5倍になる。", s2: ["明美の怒声嵐", 166, "horror"], d2: "怒声の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["冷たい支配", "場にいる間、敵全体の与えるダメージが0.9倍になる。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_12_NAMES = ["白鳥潤", "しらとりじゅん", "シラトリジュン", "ユウキさん", "ゆうきさん", "白鳥潤（僕だけがいない街）", "僕だけがいない街の白鳥潤", "Jun Shiratori"];
export function b136_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勇気を出して", classId: "priest", elementId: "light", subElementId: "wind", hp: 274, atk: 40, spd: 42, form: "humanoid", species: "bkmjun", skin: "#ffe3d0", hair: "#a87848", primary: "#1a7a7a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ユウキさんの勇気", 286, "light"], d1: "勇気の光で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["白鳥の配達嵐", 166, "wind"], d2: "配達の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["勇気を出して", "毎ターン終了時、HPが70回復する。再上映の絆：自分以外の僕だけがいない街の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_13_NAMES = ["南波六太", "なんばむった", "ナンバムッタ", "六太", "むった", "南波六太（宇宙兄弟）", "宇宙兄弟の南波六太", "Mutta Nanba"];
export function b136_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天然パーマの兄", classId: "hero", elementId: "wind", subElementId: "brave", hp: 284, atk: 43, spd: 41, form: "humanoid", species: "uchumutta", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a4a8a", secondary: "#ffffff", accent: "#f4c92f", s1: ["六太の頭突き", 290, "wind"], d1: "渾身の頭突きで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["六太の観察嵐", 168, "brave"], d2: "観察の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["天然パーマの底力", "状態異常の間、与えるダメージが1.5倍になる。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_14_NAMES = ["南波日々人", "なんばひびと", "ナンバヒビト", "日々人", "ひびと", "南波日々人（宇宙兄弟）", "宇宙兄弟の南波日々人", "Hibito Nanba"];
export function b136_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月への一番乗り", classId: "ranger", elementId: "light", subElementId: "wind", hp: 288, atk: 45, spd: 47, form: "humanoid", species: "uchuhibito", skin: "#ffe3d0", hair: "#c89858", primary: "#ffffff", secondary: "#d92b3a", accent: "#37a8d9", s1: ["日々人の月面歩行", 292, "light"], d1: "月面からの跳躍で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["ソニックペナルティ", 0, "thunder"], d2: "すばやさがいちばん高いカードに220のダメージを与える（敵味方問わない）。使用後は2ターン休む。", ab: ["月への一番乗り", "すばやさに関係なく先に行動する。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_15_NAMES = ["伊東せりか", "いとうせりか", "イトウセリカ", "せりか", "伊東せりか（宇宙兄弟）", "宇宙兄弟の伊東せりか", "Serika Ito"];
export function b136_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "新薬を追う女医", classId: "priest", elementId: "water", subElementId: "light", hp: 276, atk: 41, spd: 42, form: "humanoid", species: "uchuserika", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a4a8a", secondary: "#ffffff", accent: "#7fe8c8", s1: ["せりかの診察回復", 128, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["せりかの新薬嵐", 166, "water"], d2: "新薬の嵐で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["女医の慈愛", "味方のHPを回復すると、自分もその半分回復する。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_16_NAMES = ["真壁ケンジ", "まかべけんじ", "マカベケンジ", "真壁", "まかべ", "真壁ケンジ（宇宙兄弟）", "宇宙兄弟の真壁ケンジ", "Kenji Makabe"];
export function b136_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ねじれ者の親友", classId: "knight", elementId: "earth", subElementId: "lovely", hp: 280, atk: 42, spd: 40, form: "humanoid", species: "uchukenji", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a4a8a", secondary: "#e8862a", accent: "#f4c92f", s1: ["ケンジの年齢当て", 288, "earth"], d1: "年齢当ての圧で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。混乱状態の相手への威力が1.5倍になる。", s2: ["ケンジの応援嵐", 168, "lovely"], d2: "応援の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ねじれ者の応援", "場にいる間、味方全体のこうげきが1.15倍になる。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_17_NAMES = ["新田零次", "にったれいじ", "ニッタレイジ", "零次", "れいじ", "新田零次（宇宙兄弟）", "宇宙兄弟の新田零次", "Reiji Nitta"];
export function b136_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷静沈着な剣士", classId: "fighter", elementId: "metal", subElementId: "battle", hp: 290, atk: 45, spd: 43, form: "humanoid", species: "uchureiji", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a3a6e", secondary: "#23232e", accent: "#d92b3a", s1: ["零次の剣道五段", 292, "metal"], d1: "剣道五段の一撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["零次の集中嵐", 170, "battle"], d2: "集中の嵐で敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["冷静沈着", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_18_NAMES = ["北村絵名", "きたむらえな", "キタムラエナ", "絵名", "えな", "北村絵名（宇宙兄弟）", "宇宙兄弟の北村絵名", "Ena Kitamura"];
export function b136_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロボットアームの達人", classId: "ranger", elementId: "thunder", subElementId: "metal", hp: 270, atk: 41, spd: 45, form: "humanoid", species: "uchuena", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a4a8a", secondary: "#f28ab8", accent: "#f4c92f", s1: ["絵名のロボットアーム", 288, "thunder"], d1: "ロボットアームで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。麻痺状態の相手への威力が1.5倍になる。", s2: ["絵名の情報嵐", 166, "metal"], d2: "情報の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["情報通の察し", "戦闘開始時、相手は2ターンの間アイテムを使えない。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B136_19_NAMES = ["金子シャロン", "金子・シャロン", "かねこしゃろん", "カネコシャロン", "金子シャロン（宇宙兄弟）", "宇宙兄弟の金子シャロン", "Sharon Kaneko"];
export function b136_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天文台の第2の母", classId: "mage", elementId: "psycho", subElementId: "light", hp: 262, atk: 38, spd: 34, form: "humanoid", species: "uchusharon", skin: "#ffe3d0", hair: "#b8b8c8", primary: "#d9a02a", secondary: "#f8e8c8", accent: "#8a5ac8", s1: ["シャロンの天文講義", 286, "psycho"], d1: "天文講義の星明かりで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["シャロンの星空回復", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["第2の母親", "状態異常が治るとHPが最大HPの1/4回復する。宇宙への約束：自分以外の宇宙兄弟の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH136_CARDS: [string[], (name: string) => GeneratedCard][] = [[B136_0_NAMES, b136_0Card], [B136_1_NAMES, b136_1Card], [B136_2_NAMES, b136_2Card], [B136_3_NAMES, b136_3Card], [B136_4_NAMES, b136_4Card], [B136_5_NAMES, b136_5Card], [B136_6_NAMES, b136_6Card], [B136_7_NAMES, b136_7Card], [B136_8_NAMES, b136_8Card], [B136_9_NAMES, b136_9Card], [B136_10_NAMES, b136_10Card], [B136_11_NAMES, b136_11Card], [B136_12_NAMES, b136_12Card], [B136_13_NAMES, b136_13Card], [B136_14_NAMES, b136_14Card], [B136_15_NAMES, b136_15Card], [B136_16_NAMES, b136_16Card], [B136_17_NAMES, b136_17Card], [B136_18_NAMES, b136_18Card], [B136_19_NAMES, b136_19Card]];
export function batch136Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH136_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
