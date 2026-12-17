// @ts-nocheck
// バッチ134: ノーゲーム・ノーライフ残り4枚+サイバーパンク エッジランナーズ16枚。
// カードデータ（作品別ファイル。旧 generate.ts L22397-L22484）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ134: ノーゲーム・ノーライフ残り4枚+サイバーパンク エッジランナーズ16枚。
export const B134_0_NAMES = ["アインツィヒ", "あいんつぃひ", "アインツィヒ（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのアインツィヒ", "Einzig"];
export function b134_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "機凱種の全連結指揮体", classId: "mage", elementId: "metal", subElementId: "psycho", hp: 290, atk: 43, spd: 42, form: "humanoid", species: "ngnleinzig", skin: "#ffe3d0", hair: "#d92b3a", primary: "#23232e", secondary: "#37a8d9", accent: "#f4c92f", s1: ["全連結演算砲", 292, "metal"], d1: "演算した砲撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["機凱種の斉射", 170, "psycho"], d2: "機凱種の斉射で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["全連結の看破", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_1_NAMES = ["ニルヴァレン家の関係者", "にるゔぁれんけのかんけいしゃ", "ニルヴァレン家", "にるゔぁれんけ", "ニルヴァレン家の関係者（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのニルヴァレン家の関係者"];
export function b134_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "森精種の名家", classId: "mage", elementId: "wind", subElementId: "light", hp: 264, atk: 39, spd: 40, form: "humanoid", species: "ngnlnirvalenkin", skin: "#ffe3d0", hair: "#f4e3a1", primary: "#ffffff", secondary: "#2e7d32", accent: "#f4c92f", s1: ["ニルヴァレンの森魔法", 286, "wind"], d1: "森の魔法で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["エルヴン・ガルドの回復", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["名家の慈愛", "味方のHPを回復すると、自分もその半分回復する。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_2_NAMES = ["アヴァント・ヘルミナ", "アヴァントヘルミナ", "あゔぁんと・へるみな", "あゔぁんとへるみな", "アヴァント・ヘルミナ（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのアヴァント・ヘルミナ", "Avant Hermina"];
export function b134_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天翼種の都の翼", classId: "mage", elementId: "light", subElementId: "wind", hp: 282, atk: 42, spd: 47, form: "humanoid", species: "ngnlavant", skin: "#ffe3d0", hair: "#f8c8e0", primary: "#ffffff", secondary: "#8a5ac8", accent: "#f4c92f", s1: ["天翼の審判", 290, "light"], d1: "天翼の光で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["アヴァント・ヘイムの嵐", 168, "wind"], d2: "天空の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["天翼の耐性無視", "自分の攻撃は状態異常耐性・無効化を無視する。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_3_NAMES = ["プラム", "ぷらむ", "プラム・ストーカー", "プラムストーカー", "ぷらむ・すとーかー", "プラム（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのプラム", "Plum Stoker"];
export function b134_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "吸血種の全権代理者", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 256, atk: 38, spd: 44, form: "humanoid", species: "ngnlplum", skin: "#ffe3d0", hair: "#3a2a5e", primary: "#23232e", secondary: "#8a5ac8", accent: "#d92b3a", s1: ["プラムの吸血", 282, "dark"], d1: "吸血で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。毒状態の相手への威力が1.5倍になる。", s2: ["夜闇の蝙蝠嵐", 164, "lovely"], d2: "蝙蝠の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["吸血種の逆境", "状態異常の間、与えるダメージが1.5倍になる。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_4_NAMES = ["デイビッド・マルティネス", "デイビッドマルティネス", "でいびっど・まるてぃねす", "でいびっどまるてぃねす", "デイビッド", "でいびっど", "デイビッド・マルティネス（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのデイビッド・マルティネス", "David Martinez"];
export function b134_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サンデヴィスタンの少年", classId: "fighter", elementId: "battle", subElementId: "metal", hp: 284, atk: 44, spd: 50, form: "humanoid", species: "cpeddavid", skin: "#ffe3d0", hair: "#1a1a22", primary: "#f4c92f", secondary: "#23232e", accent: "#37a8d9", s1: ["サンデヴィスタン", 294, "battle"], d1: "超高速で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["投射ランチャー", 170, "metal"], d2: "投射弾で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["クローム耐性", "攻撃を回避されると、こうげきが3段階上がる。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_5_NAMES = ["ルーシー（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのルーシー", "ルーシー・クシナダ", "ルーシークシナダ", "るーしー・くしなだ", "Lucy Kushinada", "Lucy (Cyberpunk Edgerunners)"];
export function b134_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月に憧れるネットランナー", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 262, atk: 41, spd: 46, form: "humanoid", species: "cpedlucy", skin: "#ffe3d0", hair: "#e8e8f8", primary: "#ffffff", secondary: "#23232e", accent: "#f28ab8", s1: ["モノワイヤー", 288, "psycho"], d1: "モノワイヤーで敵1体を近距離から斬る。20%の確率で相手を混乱状態にする。", s2: ["ディープダイブ", 168, "dark"], d2: "深層ネットの波で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["月の夢", "状態異常が治るとHPが最大HPの1/4回復する。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_6_NAMES = ["レベッカ（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのレベッカ", "Rebecca (Cyberpunk Edgerunners)"];
export function b134_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さな火力魔", classId: "ranger", elementId: "flame", subElementId: "metal", hp: 266, atk: 43, spd: 44, form: "humanoid", species: "cpedrebecca", skin: "#ffe3d0", hair: "#7fe8c8", primary: "#23232e", secondary: "#f28ab8", accent: "#d92b3a", s1: ["ガッツ・ショットガン", 292, "flame"], d1: "巨大ショットガンで敵1体を近距離から撃つ。20%の確率で相手をやけど状態にする。", s2: ["レベッカの乱射", 96, "metal"], d2: "ランダムな相手へ3回攻撃する。", ab: ["トリガーハッピー", "状態異常の間、与えるダメージが1.5倍になる。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_7_NAMES = ["メイン", "めいん", "メイン（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのメイン", "Maine"];
export function b134_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エッジランナーのリーダー", classId: "fighter", elementId: "metal", subElementId: "battle", hp: 298, atk: 45, spd: 36, form: "humanoid", species: "cpedmaine", skin: "#ffe3d0", hair: "#f4c92f", primary: "#3a3a2a", secondary: "#23232e", accent: "#d92b3a", s1: ["メインのゴリラアーム", 294, "metal"], d1: "ゴリラアームで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["メインの重火器嵐", 172, "battle"], d2: "重火器の嵐で敵全体を遠距離から打つ。30%で相手を激怒状態にする。", ab: ["リーダーの盾", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_8_NAMES = ["ドリオ", "どりお", "ドリオ（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのドリオ", "Dorio"];
export function b134_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "メインの右腕", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 292, atk: 44, spd: 40, form: "humanoid", species: "cpeddorio", skin: "#ffe3d0", hair: "#f4d97a", primary: "#23232e", secondary: "#ffffff", accent: "#37a8d9", s1: ["ドリオのリボルバー", 290, "battle"], d1: "リボルバーで敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["ドリオのゴリラアーム嵐", 168, "earth"], d2: "ゴリラアームの嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["右腕の看破", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_9_NAMES = ["ピラル", "ぴらる", "ピラル（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのピラル", "Pilar"];
export function b134_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "長い指のテッキー", classId: "fighter", elementId: "metal", subElementId: "faker", hp: 260, atk: 38, spd: 43, form: "humanoid", species: "cpedpilar", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#f4c92f", accent: "#37a8d9", s1: ["ピラルの長い指", 284, "metal"], d1: "長い機械指で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ピラルの悪ふざけ嵐", 164, "faker"], d2: "悪ふざけの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ムードメーカー", "攻撃で相手の能力を1段階下げるたび、自分のこうげきが1段階上がる。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_10_NAMES = ["キーウィ", "きーうぃ", "キーウィ（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのキーウィ", "Kiwi"];
export function b134_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉄仮面のネットランナー", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 258, atk: 40, spd: 42, form: "humanoid", species: "cpedkiwi", skin: "#ffe3d0", hair: "#d8e8a1", primary: "#6e1a2a", secondary: "#23232e", accent: "#d92b3a", s1: ["シナプス過熱", 288, "dark"], d1: "クイックハックで敵1体を遠距離から焼く。20%の確率で相手をやけど状態にする。やけど状態の相手への威力が1.5倍になる。", s2: ["キーウィのハック嵐", 168, "psycho"], d2: "ハックの嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["誰も信じるな", "自分の攻撃は状態異常耐性・無効化を無視する。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_11_NAMES = ["ファラデー", "ふぁらでー", "ファラデー（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのファラデー", "Faraday"];
export function b134_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四つ目のフィクサー", classId: "mage", elementId: "faker", subElementId: "dark", hp: 270, atk: 39, spd: 38, form: "humanoid", species: "cpedfaraday", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#6e1a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["ファラデーの策謀", 286, "faker"], d1: "策謀で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。", s2: ["ファラデーの取引嵐", 166, "dark"], d2: "取引の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["フィクサーの封じ", "戦闘開始時、相手は2ターンの間アイテムを使えない。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_12_NAMES = ["グロリア・マルティネス", "グロリアマルティネス", "ぐろりあ・まるてぃねす", "ぐろりあまるてぃねす", "グロリア", "ぐろりあ", "グロリア・マルティネス（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのグロリア・マルティネス", "Gloria Martinez"];
export function b134_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "息子を想う救急隊員", classId: "priest", elementId: "light", subElementId: "lovely", hp: 262, atk: 36, spd: 36, form: "humanoid", species: "cpedgloria", skin: "#ffe3d0", hair: "#d92b3a", primary: "#f4c92f", secondary: "#ffffff", accent: "#37a8d9", s1: ["グロリアの救急回復", 126, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["母の叱咤嵐", 162, "lovely"], d2: "叱咤の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["母の慈愛", "味方のHPを回復すると、自分もその半分回復する。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_13_NAMES = ["リパードク", "りぱーどく", "リパードク（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのリパードク", "Ripperdoc", "Doc"];
export function b134_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "義体専門医", classId: "priest", elementId: "metal", subElementId: "dark", hp: 268, atk: 37, spd: 34, form: "humanoid", species: "cpedripperdoc", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#37a8d9", s1: ["リパードクの手術", 284, "metal"], d1: "手術器具で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["闇医者の応急回復", 122, "dark"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["義体の調整", "毎ターン終了時、HPが70回復する。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_14_NAMES = ["サーシャ・ヤコブス", "サーシャヤコブス", "さーしゃ・やこぶす", "さーしゃやこぶす", "サーシャ", "さーしゃ", "サーシャ・ヤコブス（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのサーシャ・ヤコブス", "Sasha Yakovleva"];
export function b134_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "猫のネットランナー", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 256, atk: 40, spd: 45, form: "humanoid", species: "cpedsasha", skin: "#ffe3d0", hair: "#1a1a22", primary: "#f8c8e0", secondary: "#23232e", accent: "#37a8d9", s1: ["サーシャのハック", 288, "psycho"], d1: "ハックで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。幻状態の相手への威力が1.5倍になる。", s2: ["サーシャの侵入嵐", 166, "lovely"], d2: "侵入の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["猫の勘", "勘でクリティカル率が30%になる。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_15_NAMES = ["タナカ（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのタナカ", "Tanaka (Cyberpunk Edgerunners)"];
export function b134_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アラサカの重役", classId: "knight", elementId: "dark", subElementId: "metal", hp: 272, atk: 38, spd: 33, form: "humanoid", species: "cpedtanaka", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["タナカの権力", 284, "dark"], d1: "権力で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["アラサカの圧力嵐", 164, "metal"], d2: "圧力の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["重役の鏡", "状態異常になると、目の前の相手も同じ状態異常になる。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_16_NAMES = ["マテオ（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのマテオ", "Mateo (Cyberpunk Edgerunners)"];
export function b134_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナイトシティの少年", classId: "fighter", elementId: "wind", subElementId: "faker", hp: 254, atk: 36, spd: 44, form: "humanoid", species: "cpedmateo", skin: "#ffe3d0", hair: "#2a2018", primary: "#37a8d9", secondary: "#23232e", accent: "#f4c92f", s1: ["マテオの疾走拳", 282, "wind"], d1: "疾走の拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["マテオのシャード嵐", 162, "faker"], d2: "シャードの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ストリートの絆", "自分以外の味方の能力が1段階上がっているごとに、ぼうぎょが上がって受けるダメージが3%減る。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_17_NAMES = ["ジミー・クロサキ", "ジミークロサキ", "じみー・くろさき", "じみーくろさき", "ジミー", "じみー", "ジミー・クロサキ（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのジミー・クロサキ", "Jimmy Kurosaki"];
export function b134_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブレインダンス編集者", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 258, atk: 37, spd: 39, form: "humanoid", species: "cpedjimmy", skin: "#ffe3d0", hair: "#1a1a22", primary: "#8a5ac8", secondary: "#23232e", accent: "#f4c92f", s1: ["ジミーのBD体験", 286, "psycho"], d1: "BD体験で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ジミーの編集嵐", 164, "faker"], d2: "編集の嵐で敵全体を遠距離から打つ。30%で相手を激怒状態にする。", ab: ["BDの恐怖", "恐怖状態の間、全能力が3段階上がる。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_18_NAMES = ["アダム・スマッシャー", "アダムスマッシャー", "あだむ・すまっしゃー", "あだむすまっしゃー", "アダム・スマッシャー（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのアダム・スマッシャー", "Adam Smasher"];
export function b134_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "全身義体の怪物", classId: "fighter", elementId: "metal", subElementId: "dark", hp: 300, atk: 46, spd: 41, form: "humanoid", species: "cpedadam", skin: "#ffe3d0", hair: "#3a3a4a", primary: "#23232e", secondary: "#6e1a2a", accent: "#d92b3a", s1: ["スマッシャーの砲撃", 296, "metal"], d1: "肩の砲で敵1体を遠距離から撃つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["スマッシャーの蹂躙嵐", 174, "dark"], d2: "蹂躙の嵐で敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["変身狩りの怪物", "変身後・合体後・メガシンカした相手へのダメージが2倍になる（オルギア・覚醒には効かない）。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B134_19_NAMES = ["マルティネス先生", "まるてぃねすせんせい", "マルティネス先生（サイバーパンク エッジランナーズ）", "サイバーパンク エッジランナーズのマルティネス先生"];
export function b134_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アラサカ・アカデミーの教師", classId: "mage", elementId: "light", subElementId: "psycho", hp: 260, atk: 37, spd: 35, form: "humanoid", species: "cpedteacher", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["先生の説教", 284, "light"], d1: "説教で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["先生の課題嵐", 164, "psycho"], d2: "課題の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["教師の看破", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。エッジランナーの絆：自分以外のサイバーパンク エッジランナーズの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH134_CARDS: [string[], (name: string) => GeneratedCard][] = [[B134_0_NAMES, b134_0Card], [B134_1_NAMES, b134_1Card], [B134_2_NAMES, b134_2Card], [B134_3_NAMES, b134_3Card], [B134_4_NAMES, b134_4Card], [B134_5_NAMES, b134_5Card], [B134_6_NAMES, b134_6Card], [B134_7_NAMES, b134_7Card], [B134_8_NAMES, b134_8Card], [B134_9_NAMES, b134_9Card], [B134_10_NAMES, b134_10Card], [B134_11_NAMES, b134_11Card], [B134_12_NAMES, b134_12Card], [B134_13_NAMES, b134_13Card], [B134_14_NAMES, b134_14Card], [B134_15_NAMES, b134_15Card], [B134_16_NAMES, b134_16Card], [B134_17_NAMES, b134_17Card], [B134_18_NAMES, b134_18Card], [B134_19_NAMES, b134_19Card]];
export function batch134Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH134_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
