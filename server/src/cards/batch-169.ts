// @ts-nocheck
// バッチ169: 終末のワルキューレ残り14枚(零福〜ミシェル・ノストラダムス)+黄泉のツガイ先頭6枚(ユル〜左右様)。新ギミック「ツガイの絆」(黄泉のツガイ同士+7%/体)、「神器錬成の絆」拡張。pending絵ゴジラウルティマ・アダム（終末のワルキューレ）生成登録。ニコラ・テスラ・ロキ（終末のワルキューレ）のみ絵未生成pending。
// カードデータ（作品別ファイル。旧 generate.ts L25385-L25467）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ169: 終末のワルキューレ残り14枚(零福〜ミシェル・ノストラダムス)+黄泉のツガイ先頭6枚(ユル〜左右様)。新ギミック「ツガイの絆」(黄泉のツガイ同士+7%/体)、「神器錬成の絆」拡張。pending絵ゴジラウルティマ・アダム（終末のワルキューレ）生成登録。ニコラ・テスラ・ロキ（終末のワルキューレ）のみ絵未生成pending。
export const B169_0_NAMES = ["零福", "れいふく", "レイフク", "Zerofuku"];
export function b169_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不幸を背負う神", classId: "fighter", elementId: "dark", subElementId: "horror", hp: 262, atk: 47, spd: 44, form: "humanoid", species: "wkzerofuku", skin: "#ffe3d0", hair: "#7a3ac8", primary: "#2a1a3a", secondary: "#14101f", accent: "#d43a2a", s1: ["不幸の金棒", 290, "dark"], d1: "不幸を纏う金棒で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["零の福音", 160, "horror"], d2: "零の福音で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["七福神の合体", "状態異常の間、与ダメが1.5倍になる。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_1_NAMES = ["始皇帝", "しこうてい", "シコウテイ", "QinShiHuang"];
export function b169_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "中華統一の皇帝", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 268, atk: 47, spd: 42, form: "humanoid", species: "wkshikoutei", skin: "#ffe3d0", hair: "#1a1a22", primary: "#c8a83a", secondary: "#8a2a2a", accent: "#f4c92f", s1: ["天下一統の拳", 292, "battle"], d1: "皇帝の拳で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["兵馬俑の進軍", 162, "earth"], d2: "兵馬俑の軍勢で敵全体を遠距離から打つ。", ab: ["皇帝の威光", "敵カードが全て健在の間、与ダメが30%アップする。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_2_NAMES = ["ハデス（終末のワルキューレ）", "ハデス", "はです", "HadesValkyrie"];
export function b169_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冥界の王", classId: "knight", elementId: "dark", subElementId: "holy", hp: 266, atk: 47, spd: 41, form: "humanoid", species: "wkhades", skin: "#ffe3d0", hair: "#c8b8e0", primary: "#f2f2f8", secondary: "#3a2a5a", accent: "#f4c92f", s1: ["冥界の二叉槍", 290, "dark"], d1: "二叉槍で敵1体を近距離から貫く。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["冥府の門", 164, "dark"], d2: "冥府の門を開き敵全体を遠距離から打つ。", ab: ["冥界王の威厳", "毎ターン終了時、HPが60回復する。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_3_NAMES = ["ニコラ・テスラ", "ニコラテスラ", "にこらてすら", "NikolaTeslaValkyrie"];
export function b169_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人類の夢を背負う科学者", classId: "mage", elementId: "thunder", subElementId: "metal", hp: 256, atk: 46, spd: 45, form: "humanoid", species: "wktesla", skin: "#ffe3d0", hair: "#a85a3a", primary: "#c86a2a", secondary: "#2a3a6b", accent: "#7cc7ff", s1: ["テスラコイル放電", 286, "thunder"], d1: "電撃を放ち敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["交流電流の嵐", 158, "metal"], d2: "交流電流の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["未来への夢", "攻撃を回避されると、こうげきが3段階アップする。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_4_NAMES = ["ベルゼブブ（終末のワルキューレ）", "ベルゼブブ", "べるぜぶぶ", "BeelzebubValkyrie"];
export function b169_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蠅の王", classId: "mage", elementId: "dark", subElementId: "creepy", hp: 258, atk: 46, spd: 43, form: "humanoid", species: "wkbeelzebub", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a4a", secondary: "#14141f", accent: "#9a5cf0", s1: ["髑髏の杖", 284, "dark"], d1: "髑髏の杖で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["蠅の群れ", 156, "creepy"], d2: "蠅の群れで敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["呪われた神", "状態異常になると、目の前の相手も同じ状態異常になる。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_5_NAMES = ["レオニダス王", "れおにだすおう", "レオニダス", "れおにだす", "LeonidasValkyrie"];
export function b169_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スパルタの王", classId: "knight", elementId: "battle", subElementId: "earth", hp: 270, atk: 48, spd: 36, form: "humanoid", species: "wkleonidas", skin: "#ffe3d0", hair: "#e8e8e8", primary: "#2a2a2a", secondary: "#8a2a2a", accent: "#c8a83a", s1: ["スパルタの槍", 292, "battle"], d1: "スパルタの槍で敵1体を近距離から貫く。クールタイム1。", s2: ["盾の壁", 150, "earth"], d2: "盾の壁で味方全体のHPを150回復する。", ab: ["スパルタの誇り", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_6_NAMES = ["アポロン（終末のワルキューレ）", "アポロン", "あぽろん", "ApolloValkyrie"];
export function b169_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太陽の神", classId: "fighter", elementId: "light", subElementId: "fire", hp: 260, atk: 46, spd: 46, form: "humanoid", species: "wkapollo", skin: "#ffe3d0", hair: "#f28cb8", primary: "#2a4d8a", secondary: "#a8d8a8", accent: "#f4c92f", s1: ["太陽の拳", 286, "light"], d1: "太陽の拳で敵1体を近距離から打つ。", s2: ["竪琴の調べ", 140, "lovely"], d2: "竪琴の調べで味方全体のHPを140回復する。クールタイム1。", ab: ["太陽神の美学", "状態異常が治るとHPが最大HPの1/4回復する。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_7_NAMES = ["沖田総司（終末のワルキューレ）", "沖田総司", "おきたそうじ", "OkitaValkyrie"];
export function b169_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "新選組一番隊隊長", classId: "swordsman", elementId: "wind", subElementId: "battle", hp: 254, atk: 46, spd: 48, form: "humanoid", species: "wkokita", skin: "#ffe3d0", hair: "#1a1a22", primary: "#7cc7e8", secondary: "#4a2a6b", accent: "#f2f2f2", s1: ["三段突き", 288, "wind"], d1: "三段突きで敵1体を近距離から斬る。", s2: ["桜花の太刀", 154, "battle"], d2: "桜花の太刀で敵全体を近距離から斬る。", ab: ["天才剣士", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_8_NAMES = ["スサノヲノミコト（終末のワルキューレ）", "スサノヲノミコト", "すさのをのみこと", "スサノオ", "すさのお", "SusanooValkyrie"];
export function b169_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荒ぶる嵐の神", classId: "swordsman", elementId: "wind", subElementId: "dark", hp: 264, atk: 47, spd: 44, form: "humanoid", species: "wksusanoo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a4a", secondary: "#e8e0d0", accent: "#d43a2a", s1: ["天羽々斬", 290, "wind"], d1: "天羽々斬で敵1体を近距離から斬る。クールタイム1。", s2: ["嵐の神威", 162, "dark"], d2: "嵐の神威で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["荒ぶる神", "恐怖状態の間、全能力が3段階アップする。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_9_NAMES = ["ロキ（終末のワルキューレ）", "ロキ", "ろき", "LokiValkyrie"];
export function b169_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪戯の神", classId: "mage", elementId: "faker", subElementId: "dark", hp: 256, atk: 45, spd: 47, form: "humanoid", species: "wkloki", skin: "#ffe3d0", hair: "#3a8a5a", primary: "#2a2a3a", secondary: "#5a3a8a", accent: "#a8e063", s1: ["悪戯の鎖", 272, "faker"], d1: "悪戯の鎖で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["幻影の群れ", 154, "dark"], d2: "幻影の群れで敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["悪戯の神", "自分の攻撃は状態異常耐性・無効化を無視する。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_10_NAMES = ["オーディン（終末のワルキューレ）", "オーディン", "おーでぃん", "OdinValkyrie"];
export function b169_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "北欧の最高神", classId: "mage", elementId: "dark", subElementId: "thunder", hp: 268, atk: 47, spd: 38, form: "humanoid", species: "wkodin", skin: "#ffe3d0", hair: "#1a1a22", primary: "#14141c", secondary: "#2a2a3a", accent: "#f4c92f", s1: ["グングニル", 292, "dark"], d1: "神槍グングニルで敵1体を遠距離から貫く。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["鴉の群れ", 160, "thunder"], d2: "鴉の群れで敵全体を遠距離から打つ。", ab: ["全能の神王", "相手の攻撃力・威力アップ効果を無効化する。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_11_NAMES = ["アヌビス（終末のワルキューレ）", "アヌビス", "あぬびす", "AnubisValkyrie"];
export function b169_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死者の守護神", classId: "fighter", elementId: "dark", subElementId: "horror", hp: 260, atk: 46, spd: 45, form: "humanoid", species: "wkanubis", skin: "#ffe3d0", hair: "#1a2a4a", primary: "#f2e8d8", secondary: "#14141c", accent: "#f4c92f", s1: ["冥界の審判", 286, "dark"], d1: "冥界の審判で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["死者の行進", 158, "horror"], d2: "死者の行進で敵全体を遠距離から打つ。", ab: ["死者の守護者", "味方のHPを回復すると、自分もその半分回復する。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_12_NAMES = ["坂田金時（終末のワルキューレ）", "坂田金時", "さかたきんとき", "KintokiValkyrie"];
export function b169_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "金太郎", classId: "fighter", elementId: "battle", subElementId: "thunder", hp: 266, atk: 48, spd: 43, form: "humanoid", species: "wkkintoki", skin: "#ffe3d0", hair: "#f2d38a", primary: "#2a3a6b", secondary: "#4a2a6b", accent: "#d43a2a", s1: ["黄金の斧", 292, "battle"], d1: "黄金の斧で敵1体を近距離から打つ。クールタイム1。", s2: ["雷鳴の咆哮", 162, "thunder"], d2: "雷鳴の咆哮で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["怪力無双", "攻撃で相手の能力を1段階ダウンさせるたび、自分のこうげきが1段階アップする。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_13_NAMES = ["ミシェル・ノストラダムス", "ミシェルノストラダムス", "みしぇるのすとらだむす", "ノストラダムス", "のすとらだむす", "NostradamusValkyrie"];
export function b169_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "世紀の予言者", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 250, atk: 44, spd: 46, form: "humanoid", species: "wknostradamus", skin: "#ffe3d0", hair: "#c8a86b", primary: "#2a2a4a", secondary: "#f2e8d8", accent: "#7cc7ff", s1: ["予言の書", 278, "psycho"], d1: "予言の書の力で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["世紀末の予言", 152, "faker"], d2: "世紀末の予言で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["予言者", "戦闘開始時、相手は2ターンの間アイテムを使えない。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_14_NAMES = ["ユル", "ゆる", "YuruYomi"];
export function b169_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜を別つ双子の兄", classId: "ranger", elementId: "wind", subElementId: "dark", hp: 252, atk: 44, spd: 45, form: "humanoid", species: "ytyuru", skin: "#ffe3d0", hair: "#c8a83a", primary: "#d8b83a", secondary: "#f2e8d8", accent: "#d43a2a", s1: ["狩人の弓", 280, "wind"], d1: "狩人の弓で敵1体を遠距離から射る。", s2: ["夜の双子", 154, "dark"], d2: "夜の闇で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["夜を別つ双子", "敵カードが全て健在の間、与ダメが30%アップする。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_15_NAMES = ["アサ（黄泉のツガイ）", "アサ", "あさ", "AsaYomi"];
export function b169_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "昼を別つ双子の妹", classId: "fighter", elementId: "dark", subElementId: "light", hp: 252, atk: 45, spd: 46, form: "humanoid", species: "ytasa", skin: "#ffe3d0", hair: "#1a1a22", primary: "#14141c", secondary: "#2a2a3a", accent: "#f2f2f2", s1: ["昼の双子の蹴り", 282, "dark"], d1: "鋭い蹴りで敵1体を近距離から打つ。", s2: ["眼帯の奥の光", 150, "light"], d2: "眼帯の奥の光で味方全体のHPを150回復する。", ab: ["昼を別つ双子", "状態異常の間、与ダメが1.5倍になる。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_16_NAMES = ["デラ", "でら", "田寺リュウ", "たでらりゅう", "DeraYomi"];
export function b169_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "番小者の行商人", classId: "ranger", elementId: "metal", subElementId: "faker", hp: 258, atk: 45, spd: 42, form: "humanoid", species: "ytdera", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a6b4a", secondary: "#8a8a9a", accent: "#f2c94c", s1: ["ライフル射撃", 284, "metal"], d1: "ライフルで敵1体を遠距離から射る。", s2: ["行商人の駆け引き", 156, "faker"], d2: "駆け引きで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["番小者", "相手の攻撃力・威力アップ効果を無効化する。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_17_NAMES = ["ハナ（黄泉のツガイ）", "ハナ", "はな", "段野ハナ", "だんのはな", "HanaYomi"];
export function b169_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "墓掘りの番小者", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 254, atk: 46, spd: 44, form: "humanoid", species: "ythana", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a3a", secondary: "#f28cb8", accent: "#f28cb8", s1: ["メリケンサック", 286, "battle"], d1: "メリケンサックで敵1体を近距離から打つ。", s2: ["前虎後狼", 158, "earth"], d2: "虎と狼のツガイで敵全体を近距離から打つ。", ab: ["墓掘り", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_18_NAMES = ["ガブちゃん", "がぶちゃん", "GabuYomi"];
export function b169_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影森家のツガイ使い", classId: "mage", elementId: "creepy", subElementId: "dark", hp: 248, atk: 44, spd: 43, form: "humanoid", species: "ytgabu", skin: "#ffe3d0", hair: "#a87a4a", primary: "#2a2a3a", secondary: "#14141c", accent: "#9a5cf0", s1: ["ガブリエルの顎", 282, "creepy"], d1: "巨大な顎で敵1体を近距離から噛む。20%の確率で相手を恐怖状態にする。", s2: ["多眼の球", 154, "dark"], d2: "多眼の球で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["影森の使者", "状態異常になると、目の前の相手も同じ状態異常になる。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_19_NAMES = ["左右様", "さゆうさま", "SayuYomi"];
export function b169_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "東村の守護神", classId: "knight", elementId: "holy", subElementId: "earth", hp: 272, atk: 47, spd: 36, form: "humanoid", species: "ytsayu", skin: "#ffe3d0", hair: "#d43a2a", primary: "#8a2a2a", secondary: "#2a4d8a", accent: "#f4c92f", s1: ["左右の守護", 290, "holy"], d1: "左右の守護神の一撃で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["狛犬の咆哮", 164, "earth"], d2: "狛犬の咆哮で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["東村の守護神", "毎ターン終了時、HPが60回復する。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B169_CARDS: [string[], (name: string) => GeneratedCard][] = [[B169_0_NAMES, b169_0Card], [B169_1_NAMES, b169_1Card], [B169_2_NAMES, b169_2Card], [B169_3_NAMES, b169_3Card], [B169_4_NAMES, b169_4Card], [B169_5_NAMES, b169_5Card], [B169_6_NAMES, b169_6Card], [B169_7_NAMES, b169_7Card], [B169_8_NAMES, b169_8Card], [B169_9_NAMES, b169_9Card], [B169_10_NAMES, b169_10Card], [B169_11_NAMES, b169_11Card], [B169_12_NAMES, b169_12Card], [B169_13_NAMES, b169_13Card], [B169_14_NAMES, b169_14Card], [B169_15_NAMES, b169_15Card], [B169_16_NAMES, b169_16Card], [B169_17_NAMES, b169_17Card], [B169_18_NAMES, b169_18Card], [B169_19_NAMES, b169_19Card]];
export function batch169Card(name: string): GeneratedCard | null { for (const [names, make] of B169_CARDS) { if (names.includes(name)) return make(name); } return null; }
