// @ts-nocheck
// バッチ138: 彼方のアストラ残り10枚+ベルセルク先頭10枚。ガッツ・パックは他作品と同名のため作品付き名で登録し裸名は作品選択候補へ。イシドロのみ絵未生成、他19枚絵あり。アストラ号の絆を拡張、新ギミック「蝕を生き延びた絆」追加。
// カードデータ（作品別ファイル。旧 generate.ts L22749-L22836）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ138: 彼方のアストラ残り10枚+ベルセルク先頭10枚。ガッツ・パックは他作品と同名のため作品付き名で登録し裸名は作品選択候補へ。イシドロのみ絵未生成、他19枚絵あり。アストラ号の絆を拡張、新ギミック「蝕を生き延びた絆」追加。
export const B138_0_NAMES = ["ルカ・エスポジト", "ルカエスポジト", "るかえすぽじと", "ルカ・エスポジト（彼方のアストラ）", "彼方のアストラのルカ・エスポジト", "Luca Esposito"];
export function b138_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "器用な芸術家志望", classId: "mage", elementId: "leaf", subElementId: "water", hp: 262, atk: 40, spd: 45, form: "humanoid", species: "astluca", skin: "#ffe3d0", hair: "#8a5ac8", primary: "#2e7d32", secondary: "#1a4a8a", accent: "#f4c92f", s1: ["接着銃と硬化ゼリー", 286, "water"], d1: "接着銃と瞬間硬化ゼリーで敵1体を遠距離から固める。20%の確率で相手を封印状態にする。", s2: ["物作りの嵐", 164, "leaf"], d2: "手作り道具の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["器用な手先", "状態異常が治るとHPが最大HPの1/4回復する。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_1_NAMES = ["シャルス・ラクロワ", "シャルスラクロワ", "しゃるすらくろわ", "シャルス", "しゃるす", "シャルス・ラクロワ（彼方のアストラ）", "彼方のアストラのシャルス・ラクロワ", "Charce Lacroix"];
export function b138_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生物博士の貴公子", classId: "knight", elementId: "leaf", subElementId: "light", hp: 278, atk: 43, spd: 42, form: "humanoid", species: "astcharce", skin: "#ffe3d0", hair: "#e8b84a", primary: "#1a3a6e", secondary: "#ffffff", accent: "#2e7d32", s1: ["生物博士の観察", 288, "leaf"], d1: "豊富な生物知識で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["手料理のふるまい", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["王の器", "場にいる間、味方全体のこうげきが1.15倍になる。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_2_NAMES = ["ユンファ・ルー", "ユンファルー", "ゆんふぁるー", "ユンファ", "ゆんふぁ", "ユンファ・ルー（彼方のアストラ）", "彼方のアストラのユンファ・ルー", "Yun-hua Lu"];
export function b138_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "引っ込み思案な歌姫", classId: "priest", elementId: "psycho", subElementId: "lovely", hp: 270, atk: 41, spd: 38, form: "humanoid", species: "astyunhua", skin: "#ffe3d0", hair: "#1a1a22", primary: "#8a5ac8", secondary: "#ffffff", accent: "#f28ab8", s1: ["ユンファの歌声", 168, "psycho"], d1: "澄んだ歌声で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["歌姫の子守唄", 126, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["歌姫の癒し", "味方のHPを回復すると、自分もその半分回復する。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_3_NAMES = ["ウルガー・ツヴァイク", "ウルガーツヴァイク", "うるがーつゔぁいく", "ウルガー", "うるがー", "ウルガー・ツヴァイク（彼方のアストラ）", "彼方のアストラのウルガー・ツヴァイク", "Ulgar Zweig"];
export function b138_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "兄の仇を追う一匹狼", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 272, atk: 45, spd: 47, form: "humanoid", species: "astulgar", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#3a3a4a", accent: "#e8a12a", s1: ["ウルガーの銃撃", 288, "metal"], d1: "隠し持った銃で敵1体を遠距離から撃つ。20%の確率で相手を恐怖状態にする。恐怖状態の相手への威力が1.5倍になる。", s2: ["兄の仇", 292, "dark"], d2: "兄の仇への怒りで敵1体を近距離から打つ。クールタイム1。", ab: ["一匹狼", "攻撃を回避されると、こうげきが3段階上がる。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_4_NAMES = ["ポリーナ・リヴィンスカヤ", "ポリーナリヴィンスカヤ", "ぽりーなりゔぃんすかや", "ポリーナ", "ぽりーな", "ポリーナ・リヴィンスカヤ（彼方のアストラ）", "彼方のアストラのポリーナ・リヴィンスカヤ", "Polina Livinskaya"];
export function b138_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "12年眠り続けた乗組員", classId: "priest", elementId: "ice", subElementId: "light", hp: 266, atk: 40, spd: 36, form: "humanoid", species: "astpolina", skin: "#ffe3d0", hair: "#e8b84a", primary: "#ffffff", secondary: "#37a8d9", accent: "#8a5ac8", s1: ["アーク6号の記録", 286, "ice"], d1: "残された記録の冷気で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["長い眠りの安らぎ", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["人工冬眠", "毎ターン終了時、HPが70回復する。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_5_NAMES = ["ヴィクシア・ヴァーミ", "ヴィクシアヴァーミ", "ゔぃくしあゔぁーみ", "ヴィクシア", "ゔぃくしあ", "ヴィクシア・ヴァーミ（彼方のアストラ）", "彼方のアストラのヴィクシア・ヴァーミ", "Vixia Vermi"];
export function b138_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴィクシア王政地区の貴婦人", classId: "mage", elementId: "light", subElementId: "lovely", hp: 264, atk: 42, spd: 39, form: "humanoid", species: "astvixia", skin: "#ffe3d0", hair: "#e8b84a", primary: "#1a3a6e", secondary: "#ffffff", accent: "#f4c92f", s1: ["王政地区の威光", 166, "light"], d1: "王政地区の威光で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["貴婦人の裁き", 290, "lovely"], d2: "貴婦人の裁きで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["ヴィクシアの誇り", "受けるダメージが常に20%減る。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_6_NAMES = ["ゲルト・ツヴァイク", "ゲルトツヴァイク", "げるとつゔぁいく", "ゲルト", "げると", "ゲルト・ツヴァイク（彼方のアストラ）", "彼方のアストラのゲルト・ツヴァイク", "Gert Zweig"];
export function b138_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "軍人上がりの副首相", classId: "knight", elementId: "earth", subElementId: "dark", hp: 284, atk: 44, spd: 34, form: "humanoid", species: "astgert", skin: "#f2c79b", hair: "#3a3a4a", primary: "#23232e", secondary: "#8a2432", accent: "#f4c92f", s1: ["ゲルトの軍令", 168, "earth"], d1: "軍令の号令で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["副首相の圧力", 288, "dark"], d2: "副首相の圧力で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["軍人の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_7_NAMES = ["レイ・ホシジマ", "レイホシジマ", "れいほしじま", "レイ・ホシジマ（彼方のアストラ）", "彼方のアストラのレイ・ホシジマ", "Rei Hoshijima"];
export function b138_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十種競技の父", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 290, atk: 45, spd: 44, form: "humanoid", species: "astray", skin: "#f2c79b", hair: "#1a1a22", primary: "#d92b3a", secondary: "#1a4a8a", accent: "#ffffff", s1: ["父の十種競技", 292, "battle"], d1: "十種競技の身体能力で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["レイの特訓", 166, "flame"], d2: "厳しい特訓の嵐で敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["鼻の傷跡の父", "状態異常の間、与えるダメージが1.5倍になる。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_8_NAMES = ["マルコ・エスポジト", "マルコエスポジト", "まるこえすぽじと", "マルコ・エスポジト（彼方のアストラ）", "彼方のアストラのマルコ・エスポジト", "Marco Esposito"];
export function b138_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不正献金疑惑の上院議員", classId: "mage", elementId: "faker", subElementId: "dark", hp: 280, atk: 43, spd: 35, form: "humanoid", species: "astmarco", skin: "#f2c79b", hair: "#23232e", primary: "#23235e", secondary: "#ffffff", accent: "#d92b3a", s1: ["不正献金の圧力", 288, "faker"], d1: "政治家の圧力で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。封印状態の相手への威力が1.5倍になる。", s2: ["上院議員の演説", 166, "dark"], d2: "演説の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["政治家の手腕", "戦闘開始時、相手は2ターンの間アイテムを使えない。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_9_NAMES = ["セイラ・ヴィクシア", "セイラヴィクシア", "せいらゔぃくしあ", "セイラ・ヴィクシア（彼方のアストラ）", "彼方のアストラのセイラ・ヴィクシア", "Seira Vixia"];
export function b138_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴィクシアの王女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 258, atk: 39, spd: 41, form: "humanoid", species: "astseira", skin: "#ffe3d0", hair: "#f28ab8", primary: "#f8c8dc", secondary: "#ffffff", accent: "#f4c92f", s1: ["セイラの微笑み", 284, "lovely"], d1: "王女の微笑みで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["王女の祈り", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["オッドアイの王女", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。アストラ号の絆：自分以外の彼方のアストラの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_10_NAMES = ["ガッツ（ベルセルク）", "ベルセルクのガッツ", "黒い剣士", "くろいけんし", "Guts (Berserk)"];
export function b138_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒い剣士", classId: "swordsman", elementId: "dark", subElementId: "battle", hp: 292, atk: 46, spd: 40, form: "humanoid", species: "bsrguts", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#3a3a4a", accent: "#8a2432", s1: ["ドラゴンころし", 292, "battle"], d1: "巨大な大剣ドラゴンころしで敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。恐怖状態の相手への威力が1.5倍になる。", s2: ["狂戦士の甲冑", 168, "dark"], d2: "狂戦士の甲冑の暴走で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["生贄の烙印", "状態異常の間、与えるダメージが1.5倍になる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_11_NAMES = ["グリフィス", "ぐりふぃす", "グリフィス（ベルセルク）", "ベルセルクのグリフィス", "白鷹", "Griffith"];
export function b138_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鷹の団の団長", classId: "knight", elementId: "light", subElementId: "brave", hp: 280, atk: 44, spd: 46, form: "humanoid", species: "bsrgriffith", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#ffffff", secondary: "#c8ccd8", accent: "#37a8d9", s1: ["鷹の剣技", 290, "brave"], d1: "優雅なサーベルの剣技で敵1体を近距離から斬る。20%の確率で相手を幻状態にする。", s2: ["鷹の団の号令", 166, "light"], d2: "鷹の団への号令で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["白鷹のカリスマ", "場にいる間、味方全体のこうげきが1.15倍になる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_12_NAMES = ["キャスカ", "きゃすか", "キャスカ（ベルセルク）", "ベルセルクのキャスカ", "Casca"];
export function b138_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鷹の団の女性剣士", classId: "swordsman", elementId: "earth", subElementId: "brave", hp: 282, atk: 44, spd: 43, form: "humanoid", species: "bsrcasca", skin: "#a86a42", hair: "#1a1a22", primary: "#8a2432", secondary: "#c8ccd8", accent: "#d92b3a", s1: ["キャスカのロングソード", 290, "brave"], d1: "ロングソードの腕前で敵1体を近距離から斬る。20%の確率で相手を麻痺状態にする。", s2: ["千人長の指揮", 166, "earth"], d2: "千人長としての指揮で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["鷹の団No.3", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_13_NAMES = ["パック（ベルセルク）", "ベルセルクのパック", "くりパック", "Puck (Berserk)"];
export function b138_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "羽精の妖精", classId: "priest", elementId: "wind", subElementId: "lovely", hp: 252, atk: 38, spd: 48, form: "humanoid", species: "bsrpuck", skin: "#ffe3d0", hair: "#37a8a8", primary: "#7fe8c8", secondary: "#ffffff", accent: "#f4c92f", s1: ["パックスパーク", 164, "wind"], d1: "全身を光らせて敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["妖精の鱗粉", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["羽精の鱗粉", "味方のHPを回復すると、自分もその半分回復する。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_14_NAMES = ["ファルネーゼ", "ふぁるねーぜ", "ファルネーゼ・ド・ヴァンディミオン", "ふぁるねーぜどゔぁんでぃみおん", "ファルネーゼ（ベルセルク）", "ベルセルクのファルネーゼ", "Farnese"];
export function b138_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴァンディミオン家の令嬢", classId: "knight", elementId: "light", subElementId: "metal", hp: 268, atk: 42, spd: 39, form: "humanoid", species: "bsrfarnese", skin: "#ffe3d0", hair: "#e8b84a", primary: "#ffffff", secondary: "#f4c92f", accent: "#37a8d9", s1: ["聖鉄鎖騎士団の突撃", 168, "metal"], d1: "騎士団の突撃で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["銀の短剣", 286, "light"], d2: "銀の短剣で敵1体を近距離から斬る。20%の確率で相手を封印状態にする。", ab: ["令嬢の覚悟", "受けるダメージが常に20%減る。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_15_NAMES = ["セルピコ", "せるぴこ", "セルピコ（ベルセルク）", "ベルセルクのセルピコ", "ピコリン", "Serpico"];
export function b138_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風神の戦士", classId: "swordsman", elementId: "wind", subElementId: "brave", hp: 274, atk: 43, spd: 48, form: "humanoid", species: "bsrserpico", skin: "#ffe3d0", hair: "#e8d8a8", primary: "#2e7d32", secondary: "#ffffff", accent: "#7fe8c8", s1: ["シルフの羽衣剣", 288, "wind"], d1: "風の精霊を宿したレイピアで敵1体を近距離から斬る。20%の確率で相手を麻痺状態にする。", s2: ["羽衣の旋風", 166, "wind"], d2: "シルフの羽衣の旋風で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["風神の戦士", "すばやさに関係なく先に行動する。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_16_NAMES = ["イシドロ", "いしどろ", "イシドロ（ベルセルク）", "ベルセルクのイシドロ", "コソドロ", "Isidro"];
export function b138_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コソドロの少年", classId: "assassin", elementId: "flame", subElementId: "faker", hp: 258, atk: 40, spd: 47, form: "humanoid", species: "bsrisidro", skin: "#f2c79b", hair: "#6e3a1a", primary: "#8a5a3a", secondary: "#c8b898", accent: "#e8862a", s1: ["サラマンダーの粉", 286, "flame"], d1: "火の精霊の粉で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["コソドロの短剣", 164, "faker"], d2: "素早い短剣の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["盗賊の勘", "勘でクリティカル率が30%になる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_17_NAMES = ["シールケ", "しーるけ", "シールケ（ベルセルク）", "ベルセルクのシールケ", "Schierke"];
export function b138_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狂神の戦士を導く魔女", classId: "mage", elementId: "leaf", subElementId: "psycho", hp: 262, atk: 44, spd: 40, form: "humanoid", species: "bsrshierke", skin: "#ffe3d0", hair: "#2e7d32", primary: "#2e5a3a", secondary: "#7fe8c8", accent: "#8a5ac8", s1: ["四大精霊の加護", 290, "leaf"], d1: "四大精霊の力で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["魔女の結界", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["魔女の弟子", "自分の攻撃は状態異常耐性・無効化を無視する。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_18_NAMES = ["イバレラ", "いばれら", "イバレラ（ベルセルク）", "ベルセルクのイバレラ", "Ivalera"];
export function b138_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖精郷の女王気取り", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 250, atk: 38, spd: 46, form: "humanoid", species: "bsrivarella", skin: "#ffe3d0", hair: "#f28ab8", primary: "#f8c8dc", secondary: "#7fe8c8", accent: "#f4c92f", s1: ["イバレラの鱗粉", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["妖精の意地悪", 284, "lovely"], d2: "高飛車な意地悪で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["女王気取りの鱗粉", "毎ターン終了時、HPが70回復する。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B138_19_NAMES = ["髑髏の騎士", "どくろのきし", "ドクロの騎士", "髑髏の騎士（ベルセルク）", "ベルセルクの髑髏の騎士", "Skull Knight"];
export function b138_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "因果を駆る騎士", classId: "knight", elementId: "horror", subElementId: "dark", hp: 288, atk: 45, spd: 42, form: "humanoid", species: "bsrskull", skin: "#c8ccd8", hair: "#23232e", primary: "#23232e", secondary: "#3a3a4a", accent: "#8a2432", s1: ["髑髏の騎士の剣", 292, "horror"], d1: "髑髏の兜の騎士の剣で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。恐怖状態の相手への威力が1.5倍になる。", s2: ["喚水の剣", 168, "dark"], d2: "ベヘリットを喰らった喚水の剣で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["因果の騎士", "自分以外の味方の能力が1段階上がっているごとに、ぼうぎょが上がって受けるダメージが3%減る。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH138_CARDS: [string[], (name: string) => GeneratedCard][] = [[B138_0_NAMES, b138_0Card], [B138_1_NAMES, b138_1Card], [B138_2_NAMES, b138_2Card], [B138_3_NAMES, b138_3Card], [B138_4_NAMES, b138_4Card], [B138_5_NAMES, b138_5Card], [B138_6_NAMES, b138_6Card], [B138_7_NAMES, b138_7Card], [B138_8_NAMES, b138_8Card], [B138_9_NAMES, b138_9Card], [B138_10_NAMES, b138_10Card], [B138_11_NAMES, b138_11Card], [B138_12_NAMES, b138_12Card], [B138_13_NAMES, b138_13Card], [B138_14_NAMES, b138_14Card], [B138_15_NAMES, b138_15Card], [B138_16_NAMES, b138_16Card], [B138_17_NAMES, b138_17Card], [B138_18_NAMES, b138_18Card], [B138_19_NAMES, b138_19Card]];
export function batch138Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH138_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
