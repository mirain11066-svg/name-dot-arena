// @ts-nocheck
// バッチ135: サイバーパンク エッジランナーズ残り3枚+リコリス・リコイル17枚。ウォールナットはクルミと同一人物のため統合し阿部まで繰り上げ。蛇ノ目エリカのみ絵未生成。
// カードデータ（作品別ファイル。旧 generate.ts L22485-L22572）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ135: サイバーパンク エッジランナーズ残り3枚+リコリス・リコイル17枚。ウォールナットはクルミと同一人物のため統合し阿部まで繰り上げ。蛇ノ目エリカのみ絵未生成。
export const B135_0_NAMES = ["マイク（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのマイク", "マキシマム・マイク", "マキシマムマイク", "まきしまむ・まいく", "まきしまむまいく", "Maximum Mike"];
export function b135_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナイトシティの声", classId: "mage", elementId: "thunder", subElementId: "faker", hp: 262, atk: 38, spd: 42, form: "humanoid", species: "cpedmike", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#f28ab8", accent: "#37a8d9", s1: ["マイクの実況", 286, "thunder"], d1: "実況の声波で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["モーニング・ワイアー", 166, "faker"], d2: "放送の波で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["実況の興奮", "状態異常の間、与えるダメージが1.5倍になる。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_1_NAMES = ["マックス（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのマックス", "マキシム・クズネツォフ", "マキシムクズネツォフ", "まきしむ・くずねつぉふ", "まきしむくずねつぉふ", "マキシム", "まきしむ", "Maxim Kuznetsov"];
export function b135_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アラサカの運転手兼護衛", classId: "knight", elementId: "metal", subElementId: "battle", hp: 292, atk: 43, spd: 38, form: "humanoid", species: "cpedmaxim", skin: "#ffe3d0", hair: "#f4d97a", primary: "#23232e", secondary: "#37a8d9", accent: "#d92b3a", s1: ["マキシムの護衛射撃", 290, "metal"], d1: "護衛の射撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["マキシムの体当たり", 284, "battle"], d2: "巨体で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["護衛の盾", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_2_NAMES = ["トンプソン", "とんぷそん", "ライル・トンプソン", "ライルトンプソン", "らいるとんぷそん", "トンプソン（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのトンプソン", "Lyle Thompson"];
export function b135_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "戦場の記者", classId: "ranger", elementId: "dark", subElementId: "brave", hp: 268, atk: 39, spd: 44, form: "humanoid", species: "cpedthompson", skin: "#ffe3d0", hair: "#1a1a22", primary: "#3a3a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["トンプソンの取材", 286, "dark"], d1: "取材の追及で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。恐怖状態の相手への威力が1.5倍になる。", s2: ["スクープ嵐", 168, "brave"], d2: "スクープの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["記者の勘", "勘でクリティカル率が30%になる。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_3_NAMES = ["錦木千束", "にしきぎちさと", "ニシキギチサト", "千束", "ちさと", "錦木千束（リコリス・リコイル）", "リコリス・リコイルの錦木千束", "Chisato Nishikigi"];
export function b135_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歴代最強のリコリス", classId: "ranger", elementId: "flame", subElementId: "lovely", hp: 288, atk: 45, spd: 50, form: "humanoid", species: "lrchisato", skin: "#ffe3d0", hair: "#f4d97a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f28ab8", s1: ["千束の非殺傷射撃", 292, "flame"], d1: "ゴム弾で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["千束の回避ステップ", 0, "wind"], d2: "場を3ターンの間『リバース』にする。リバースではすばやさの低い順に行動する。使用後は2ターン休む。", ab: ["命を奪わない", "攻撃を回避されると、こうげきが3段階上がる。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_4_NAMES = ["井ノ上たきな", "いのうえたきな", "イノウエタキナ", "たきな", "井ノ上たきな（リコリス・リコイル）", "リコリス・リコイルの井ノ上たきな", "Takina Inoue"];
export function b135_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "効率主義のリコリス", classId: "ranger", elementId: "water", subElementId: "dark", hp: 282, atk: 44, spd: 46, form: "humanoid", species: "lrtakina", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23235e", secondary: "#ffffff", accent: "#8a5ac8", s1: ["たきなの精密射撃", 290, "water"], d1: "精密射撃で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。凍結状態の相手への威力が1.5倍になる。", s2: ["たきなの制圧射撃", 96, "metal"], d2: "ランダムな相手へ3回攻撃する。", ab: ["任務遂行", "自分の攻撃は状態異常耐性・無効化を無視する。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_5_NAMES = ["中原ミズキ", "なかはらみずき", "ナカハラミズキ", "中原ミズキ（リコリス・リコイル）", "リコリス・リコイルの中原ミズキ", "Mizuki Nakahara"];
export function b135_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元情報部の酒豪", classId: "mage", elementId: "water", subElementId: "faker", hp: 266, atk: 39, spd: 40, form: "humanoid", species: "lrmizuki", skin: "#ffe3d0", hair: "#6e3a1a", primary: "#37a8d9", secondary: "#23232e", accent: "#d92b3a", s1: ["ミズキの情報戦", 286, "water"], d1: "情報の波で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ミズキの酒嵐", 166, "faker"], d2: "酒の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["情報部の鏡", "状態異常になると、目の前の相手も同じ状態異常になる。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_6_NAMES = ["クルミ", "くるみ", "ウォールナット", "うぉーるなっと", "クルミ（リコリス・リコイル）", "リコリス・リコイルのクルミ", "ウォールナット（リコリス・リコイル）", "Kurumi", "Walnut"];
export function b135_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才ハッカー", classId: "mage", elementId: "psycho", subElementId: "thunder", hp: 258, atk: 41, spd: 45, form: "humanoid", species: "lrkurumi", skin: "#ffe3d0", hair: "#f4d97a", primary: "#ffffff", secondary: "#f4c92f", accent: "#37a8d9", s1: ["ウォールナットのハック", 288, "psycho"], d1: "ハックで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。封印状態の相手への威力が1.5倍になる。", s2: ["クルミの侵入嵐", 168, "thunder"], d2: "侵入の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ハッカーの威圧", "戦闘開始時、相手は2ターンの間アイテムを使えない。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_7_NAMES = ["ミカ（リコリス・リコイル）", "リコリス・リコイルのミカ", "Mika (Lycoris Recoil)"];
export function b135_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "喫茶リコリコの店長", classId: "priest", elementId: "light", subElementId: "earth", hp: 284, atk: 40, spd: 36, form: "humanoid", species: "lrmika", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#6e3a1a", accent: "#37a8d9", s1: ["ミカの珈琲回復", 126, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["ミカの指導嵐", 166, "earth"], d2: "指導の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["店長の慈愛", "味方のHPを回復すると、自分もその半分回復する。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_8_NAMES = ["春川フキ", "はるかわふき", "ハルカワフキ", "フキ", "ふき", "春川フキ（リコリス・リコイル）", "リコリス・リコイルの春川フキ", "Fuki Harukawa"];
export function b135_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一級リコリス", classId: "ranger", elementId: "flame", subElementId: "battle", hp: 280, atk: 43, spd: 44, form: "humanoid", species: "lrfuki", skin: "#ffe3d0", hair: "#3a2018", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["フキの指揮射撃", 288, "flame"], d1: "指揮下の射撃で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["フキの号令嵐", 168, "battle"], d2: "号令の嵐で敵全体を遠距離から打つ。30%で相手を激怒状態にする。", ab: ["一級の看破", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_9_NAMES = ["乙女サクラ", "おとめさくら", "オトメサクラ", "乙女サクラ（リコリス・リコイル）", "リコリス・リコイルの乙女サクラ", "Sakura Otome"];
export function b135_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "自信家の二級リコリス", classId: "ranger", elementId: "lovely", subElementId: "wind", hp: 266, atk: 41, spd: 47, form: "humanoid", species: "lrsakura", skin: "#ffe3d0", hair: "#f28ab8", primary: "#23235e", secondary: "#ffffff", accent: "#7fe8c8", s1: ["サクラの速射", 286, "lovely"], d1: "速射で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["サクラの近接制圧", 284, "wind"], d2: "近接で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["自信家の闘志", "状態異常の間、与えるダメージが1.5倍になる。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_10_NAMES = ["楠木", "くすのき", "楠木（リコリス・リコイル）", "リコリス・リコイルの楠木", "Kusunoki"];
export function b135_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "DA司令官", classId: "knight", elementId: "dark", subElementId: "light", hp: 286, atk: 42, spd: 38, form: "humanoid", species: "lrkusunoki", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#37a8d9", s1: ["楠木の命令", 288, "dark"], d1: "命令の圧で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["楠木の作戦嵐", 170, "light"], d2: "作戦の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["司令官の応援", "場にいる間、味方全体のこうげきが1.15倍になる。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_11_NAMES = ["真島（リコリス・リコイル）", "リコリス・リコイルの真島", "Majima (Lycoris Recoil)"];
export function b135_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真実を暴くテロリスト", classId: "assassin", elementId: "dark", subElementId: "flame", hp: 290, atk: 45, spd: 48, form: "humanoid", species: "lrmajima", skin: "#ffe3d0", hair: "#1a2a1a", primary: "#2e5e2e", secondary: "#23232e", accent: "#d92b3a", s1: ["真島の射撃", 292, "dark"], d1: "射撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["真島の爆破嵐", 172, "flame"], d2: "爆破の嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["真実の恐怖", "恐怖状態の間、全能力が3段階上がる。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_12_NAMES = ["ロボ太", "ろぼた", "ロボ太（リコリス・リコイル）", "リコリス・リコイルのロボ太", "Robota"];
export function b135_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "自称世界一のハッカー", classId: "mage", elementId: "metal", subElementId: "psycho", hp: 262, atk: 40, spd: 42, form: "humanoid", species: "lrrobota", skin: "#ffe3d0", hair: "#37a8d9", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ロボ太のハック", 286, "metal"], d1: "ハックで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ロボ太のドローン嵐", 168, "psycho"], d2: "ドローンの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["鉄仮面の盾", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_13_NAMES = ["姫蒲", "ひめがま", "姫蒲（リコリス・リコイル）", "リコリス・リコイルの姫蒲", "Himegama"];
export function b135_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アラン機関の使者", classId: "mage", elementId: "lovely", subElementId: "light", hp: 264, atk: 38, spd: 40, form: "humanoid", species: "lrhimegama", skin: "#ffe3d0", hair: "#f28ab8", primary: "#f8c8e0", secondary: "#ffffff", accent: "#8a5ac8", s1: ["姫蒲の支援回復", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["姫蒲の勧誘嵐", 166, "lovely"], d2: "勧誘の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["使者の快癒", "状態異常が治るとHPが最大HPの1/4回復する。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_14_NAMES = ["吉松シンジ", "よしまつしんじ", "ヨシマツシンジ", "吉松", "よしまつ", "吉松シンジ（リコリス・リコイル）", "リコリス・リコイルの吉松シンジ", "Shinji Yoshimatsu"];
export function b135_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アラン機関の紳士", classId: "mage", elementId: "dark", subElementId: "faker", hp: 278, atk: 42, spd: 39, form: "humanoid", species: "lryoshimatsu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["吉松の使命", 288, "dark"], d1: "使命の圧で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。呪い状態の相手への威力が1.5倍になる。", s2: ["吉松の計画嵐", 170, "faker"], d2: "計画の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["使命の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_15_NAMES = ["蛇ノ目エリカ", "じゃのめえりか", "ジャノメエリカ", "蛇ノ目エリカ（リコリス・リコイル）", "リコリス・リコイルの蛇ノ目エリカ", "Erika Janome"];
export function b135_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人質になったリコリス", classId: "ranger", elementId: "earth", subElementId: "wind", hp: 260, atk: 40, spd: 43, form: "humanoid", species: "lrerika", skin: "#ffe3d0", hair: "#6e3a1a", primary: "#23235e", secondary: "#ffffff", accent: "#7fe8c8", s1: ["エリカの射撃", 284, "earth"], d1: "射撃で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["エリカの援護嵐", 164, "wind"], d2: "援護の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["生還の守り", "自分以外の味方の能力が1段階上がっているごとに、ぼうぎょが上がって受けるダメージが3%減る。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_16_NAMES = ["篠原", "しのはら", "篠原沙保里", "しのはらさおり", "篠原（リコリス・リコイル）", "リコリス・リコイルの篠原", "Saori Shinohara"];
export function b135_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "護衛対象の女性", classId: "priest", elementId: "light", subElementId: "lovely", hp: 254, atk: 36, spd: 38, form: "humanoid", species: "lrshinohara", skin: "#ffe3d0", hair: "#6e3a1a", primary: "#e8d8b8", secondary: "#ffffff", accent: "#f28ab8", s1: ["沙保里の回復", 122, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["沙保里の悲鳴嵐", 162, "lovely"], d2: "悲鳴の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["護衛の恵み", "毎ターン終了時、HPが70回復する。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_17_NAMES = ["松下（リコリス・リコイル）", "リコリス・リコイルの松下", "Matsushita (Lycoris Recoil)"];
export function b135_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉄道会社の重役", classId: "knight", elementId: "earth", subElementId: "metal", hp: 270, atk: 38, spd: 34, form: "humanoid", species: "lrmatsushita", skin: "#ffe3d0", hair: "#b8b8c8", primary: "#23232e", secondary: "#ffffff", accent: "#37a8d9", s1: ["松下の権力", 284, "earth"], d1: "権力の圧で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["松下の列車嵐", 166, "metal"], d2: "列車の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["重役の巨躯", "受けるダメージが常に20%減る。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_18_NAMES = ["蛍（リコリス・リコイル）", "リコリス・リコイルの蛍", "Hotaru (Lycoris Recoil)"];
export function b135_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蛍火のリコリス", classId: "ranger", elementId: "thunder", subElementId: "leaf", hp: 264, atk: 41, spd: 46, form: "humanoid", species: "lrhotaru", skin: "#ffe3d0", hair: "#1a4a4a", primary: "#23235e", secondary: "#f4c92f", accent: "#7fe8c8", s1: ["蛍火の射撃", 286, "thunder"], d1: "蛍火の射撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["蛍火の嵐", 168, "leaf"], d2: "蛍火の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["蛍火の先手", "すばやさに関係なく先に行動する。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B135_19_NAMES = ["阿部", "あべ", "阿部（リコリス・リコイル）", "リコリス・リコイルの阿部", "Abe (Lycoris Recoil)"];
export function b135_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "常連の刑事", classId: "knight", elementId: "earth", subElementId: "brave", hp: 276, atk: 40, spd: 37, form: "humanoid", species: "lrabe", skin: "#ffe3d0", hair: "#1a1a22", primary: "#c8b898", secondary: "#23232e", accent: "#37a8d9", s1: ["阿部の捜査", 286, "earth"], d1: "捜査の追及で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["阿部の近接制圧", 284, "brave"], d2: "近接で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["刑事の看破", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。リコリスの連携：自分以外のリコリス・リコイルの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH135_CARDS: [string[], (name: string) => GeneratedCard][] = [[B135_0_NAMES, b135_0Card], [B135_1_NAMES, b135_1Card], [B135_2_NAMES, b135_2Card], [B135_3_NAMES, b135_3Card], [B135_4_NAMES, b135_4Card], [B135_5_NAMES, b135_5Card], [B135_6_NAMES, b135_6Card], [B135_7_NAMES, b135_7Card], [B135_8_NAMES, b135_8Card], [B135_9_NAMES, b135_9Card], [B135_10_NAMES, b135_10Card], [B135_11_NAMES, b135_11Card], [B135_12_NAMES, b135_12Card], [B135_13_NAMES, b135_13Card], [B135_14_NAMES, b135_14Card], [B135_15_NAMES, b135_15Card], [B135_16_NAMES, b135_16Card], [B135_17_NAMES, b135_17Card], [B135_18_NAMES, b135_18Card], [B135_19_NAMES, b135_19Card]];
export function batch135Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH135_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
