// @ts-nocheck
// バッチ167: ゴジラシリーズ続き20枚(メカゴジラ〜ゴジラエヴォルヴ)。「怪獣王の咆哮」をゴジラシリーズ全25枚に拡張。キングコング・シン・ゴジラ・ゴジラウルティマは絵未生成pending。
// カードデータ（作品別ファイル。旧 generate.ts L25219-L25301）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ167: ゴジラシリーズ続き20枚(メカゴジラ〜ゴジラエヴォルヴ)。「怪獣王の咆哮」をゴジラシリーズ全25枚に拡張。キングコング・シン・ゴジラ・ゴジラウルティマは絵未生成pending。
export const B167_0_NAMES = ["メカゴジラ", "めかごじら", "メカゴジラ", "Mechagodzilla"];
export function b167_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鋼鉄の怪獣兵器", classId: "monster", elementId: "metal", subElementId: "dragon", hp: 268, atk: 47, spd: 40, form: "dragon", species: "gzmechagojira", skin: "#c8ccd4", hair: "#8a8f9a", primary: "#c8ccd4", secondary: "#5a5f6a", accent: "#f4c92f", s1: ["アイ・ビーム", 282, "metal"], d1: "目から光線を放ち敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["フィンガーミサイル", 162, "metal"], d2: "指先ミサイルの斉射で敵全体を遠距離から打つ。", ab: ["スペースチタニウムの装甲", "相手の攻撃力・威力アップ効果を無効化する。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_1_NAMES = ["ビオランテ", "びおらんて", "ビオランテ", "Biollante"];
export function b167_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "薔薇の怪獣", classId: "monster", elementId: "wind", subElementId: "water", hp: 270, atk: 46, spd: 34, form: "beast", species: "gzbiollante", skin: "#3a6a2a", hair: "#2a4a1a", primary: "#3a6a2a", secondary: "#1a3a12", accent: "#d43a5a", s1: ["蔓の触手", 276, "wind"], d1: "牙の生えた蔓で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["酸の樹液", 166, "water"], d2: "腐食性の樹液を敵全体に遠距離から浴びせる。20%の確率で相手をやけど状態にする。クールタイム1。", ab: ["再生する薔薇", "毎ターン終了時、HPが60回復する。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_2_NAMES = ["スペースゴジラ", "すぺーすごじら", "スペースゴジラ", "SpaceGodzilla"];
export function b167_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙怪獣", classId: "monster", elementId: "psycho", subElementId: "dragon", hp: 266, atk: 47, spd: 41, form: "dragon", species: "gzspacegojira", skin: "#2a3a5a", hair: "#1a2438", primary: "#2a3a5a", secondary: "#101828", accent: "#7cc7ff", s1: ["コロナビーム", 288, "psycho"], d1: "口からコロナビームを放ち敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["クリスタルの結界", 158, "dragon"], d2: "結晶の力を解き放ち敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["宇宙結晶の力", "敵カードが全て健在の間、与ダメが30%アップする。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_3_NAMES = ["デストロイア", "ですとろいあ", "デストロイア", "Destoroyah"];
export function b167_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破壊神", classId: "monster", elementId: "dark", subElementId: "horror", hp: 272, atk: 48, spd: 39, form: "dragon", species: "gzdestoroyah", skin: "#a81f1f", hair: "#6a1010", primary: "#a81f1f", secondary: "#4a0a0a", accent: "#f4c92f", s1: ["オキシジェン・デストロイヤー", 294, "dark"], d1: "酸素を破壊する光線で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["レーザーホーン", 264, "horror"], d2: "頭部の角から光の刃を伸ばし敵1体を近距離から斬る。状態異常の相手への威力が1.5倍になる。", ab: ["ミクロオキシジェン", "自分の攻撃は状態異常耐性・無効化を無視する。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_4_NAMES = ["ヘドラ", "へどら", "ヘドラ", "Hedorah"];
export function b167_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "公害怪獣", classId: "monster", elementId: "dark", subElementId: "water", hp: 258, atk: 44, spd: 36, form: "beast", species: "gzhedorah", skin: "#3a3a3a", hair: "#1a1a1a", primary: "#3a3a3a", secondary: "#101010", accent: "#d43a2a", s1: ["硫酸ミスト", 160, "dark"], d1: "硫酸の霧で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["ヘドロの塊", 268, "water"], d2: "ヘドロの塊を敵1体に近距離からぶつける。20%の確率で相手を幻状態にする。", ab: ["汚染を糧にする体", "状態異常が治るとHPが最大HPの1/4回復する。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_5_NAMES = ["ガイガン", "がいがん", "ガイガン", "Gigan"];
export function b167_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サイボーグ怪獣", classId: "monster", elementId: "metal", subElementId: "dark", hp: 262, atk: 46, spd: 46, form: "dragon", species: "gzgigan", skin: "#3a6a4a", hair: "#2a4a34", primary: "#3a6a4a", secondary: "#1a2a1f", accent: "#d43a2a", s1: ["腹部の回転ノコギリ", 280, "metal"], d1: "腹部の回転ノコギリで敵1体を近距離から切り裂く。20%の確率で相手を恐怖状態にする。", s2: ["鉤爪の乱舞", 158, "dark"], d2: "鉤爪を振り回し敵全体を近距離から打つ。", ab: ["宇宙ハンター", "攻撃を回避されると、こうげきが3段階アップする。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_6_NAMES = ["メガロ", "めがろ", "メガロ", "Megalon"];
export function b167_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地底怪獣", classId: "monster", elementId: "earth", subElementId: "thunder", hp: 260, atk: 45, spd: 38, form: "beast", species: "gzmegalon", skin: "#b86a28", hair: "#7a4416", primary: "#b86a28", secondary: "#4a2a0e", accent: "#f4c92f", s1: ["ドリルハンド", 278, "earth"], d1: "ドリルの両手で敵1体を近距離から貫く。20%の確率で相手を封印状態にする。", s2: ["雷撃の角", 156, "thunder"], d2: "頭部の角から雷を放ち敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", ab: ["シートピアの守護神", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_7_NAMES = ["ジェットジャガー", "じぇっとじゃがー", "ジェットジャガー", "ジェットジャガ", "JetJaguar"];
export function b167_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義のロボット", classId: "fighter", elementId: "metal", subElementId: "brave", hp: 252, atk: 44, spd: 47, form: "humanoid", species: "gzjetjaguar", skin: "#d8dce4", hair: "#8a8f9a", primary: "#d8dce4", secondary: "#2a4d9b", accent: "#d43a2a", s1: ["ジェットパンチ", 270, "metal"], d1: "ロケットパンチで敵1体を近距離から打つ。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["正義の応援", 150, "brave"], d2: "応援の光で味方全体のHPを150回復する。クールタイム1。", ab: ["巨大化する正義", "味方のHPを回復すると、自分もその半分回復する。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_8_NAMES = ["キングシーサー", "きんぐしーさー", "キングシーサー", "キングシーザー", "KingCaesar"];
export function b167_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "沖縄の守護神", classId: "monster", elementId: "earth", subElementId: "light", hp: 264, atk: 45, spd: 42, form: "beast", species: "gzkingseesar", skin: "#c89858", hair: "#8a6234", primary: "#c89858", secondary: "#5a3f1f", accent: "#f4c92f", s1: ["守護神の突進", 274, "earth"], d1: "守護神の突進で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["プリズムの眼", 154, "light"], d2: "光を反射する眼で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["シーサーの加護", "自分以外の味方の能力が1段階アップしているごとに、ぼうぎょが上がって受けるダメージが3%減る。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_9_NAMES = ["バラゴン", "ばらごん", "バラゴン", "Baragon"];
export function b167_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地底怪獣", classId: "monster", elementId: "earth", subElementId: "flame", hp: 254, atk: 44, spd: 44, form: "beast", species: "gzbaragon", skin: "#8a5a3a", hair: "#5a3a22", primary: "#8a5a3a", secondary: "#3a2412", accent: "#f28c28", s1: ["地中からの奇襲", 272, "earth"], d1: "地中から飛び出し敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["火炎放射", 152, "flame"], d2: "口から炎を吐き敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["地底の住人", "攻撃で相手の能力を1段階ダウンさせるたび、自分のこうげきが1段階アップする。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_10_NAMES = ["ガイラ", "がいら", "ガイラ", "Gaira"];
export function b167_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海のフランケンシュタイン", classId: "monster", elementId: "water", subElementId: "horror", hp: 262, atk: 46, spd: 40, form: "humanoid", species: "gzgaira", skin: "#2f7a3a", hair: "#1a4a22", primary: "#2f7a3a", secondary: "#12331a", accent: "#a8e063", s1: ["海の怪力", 282, "water"], d1: "怪力の腕で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["荒波の咆哮", 158, "horror"], d2: "荒波のような咆哮で敵全体を遠距離から打つ。", ab: ["不死の細胞", "状態異常の間、与ダメが1.5倍になる。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_11_NAMES = ["サンダ", "さんだ", "サンダ", "Sanda"];
export function b167_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山のフランケンシュタイン", classId: "monster", elementId: "earth", subElementId: "battle", hp: 264, atk: 46, spd: 38, form: "humanoid", species: "gzsanda", skin: "#7a5230", hair: "#4a3018", primary: "#7a5230", secondary: "#2f1d0e", accent: "#f2c94c", s1: ["山の怪力", 280, "earth"], d1: "怪力の腕で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["岩盤砕き", 160, "battle"], d2: "岩盤を砕く一撃で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["優しき巨人", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_12_NAMES = ["ムートー", "むーとー", "ムートー", "MUTO"];
export function b167_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "寄生怪獣", classId: "monster", elementId: "dark", subElementId: "thunder", hp: 258, atk: 45, spd: 45, form: "bird", species: "gzmuto", skin: "#2a2a30", hair: "#141418", primary: "#2a2a30", secondary: "#0c0c10", accent: "#d43a2a", s1: ["EMPパルス", 154, "thunder"], d1: "電磁パルスで敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["鉤爪の急降下", 278, "dark"], d2: "空から急降下し敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["電磁波の攪乱", "戦闘開始時、相手は2ターンの間アイテムを使えない。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_13_NAMES = ["キングコング", "きんぐこんぐ", "キングコング", "KingKong"];
export function b167_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "髑髏島の王", classId: "monster", elementId: "battle", subElementId: "earth", hp: 270, atk: 48, spd: 42, form: "beast", species: "gzkong", skin: "#3a2f28", hair: "#1f1812", primary: "#3a2f28", secondary: "#171008", accent: "#f4c92f", s1: ["髑髏島の王の拳", 290, "battle"], d1: "巨大な拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ドラミング", 164, "earth"], d2: "胸を叩くドラミングの衝撃で敵全体を近距離から打つ。", ab: ["王の威厳", "恐怖状態の間、全能力が3段階アップする。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_14_NAMES = ["シン・ゴジラ", "しんごじら", "シンゴジラ", "シン・ゴジラ", "ShinGodzilla"];
export function b167_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神の化身", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 272, atk: 48, spd: 36, form: "dragon", species: "gzshingojira", skin: "#2a2226", hair: "#171114", primary: "#2a2226", secondary: "#0d090b", accent: "#b04adf", s1: ["放射線流", 296, "dragon"], d1: "口から放射線流を放ち敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["背びれの光線", 168, "dark"], d2: "背びれから光線を放ち敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["進化し続ける神", "変身後・合体後・メガシンカした相手へのダメージが2倍になる。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_15_NAMES = ["ゴジラウルティマ", "ごじらうるてぃま", "ゴジラウルティマ", "ゴジラ・ウルティマ", "GodzillaUltima"];
export function b167_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破局の獣", classId: "monster", elementId: "dragon", subElementId: "horror", hp: 270, atk: 48, spd: 40, form: "dragon", species: "gzultima", skin: "#4a5a44", hair: "#2e3a2a", primary: "#4a5a44", secondary: "#1c241a", accent: "#d43a2a", s1: ["破局の熱線", 294, "dragon"], d1: "口から熱線を放ち敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["紅塵の嵐", 166, "horror"], d2: "紅塵の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["特異点の獣", "相手の攻撃力・威力アップ効果を無効化する。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_16_NAMES = ["ゴジラアース", "ごじらあーす", "ゴジラアース", "ゴジラ・アース", "GodzillaEarth"];
export function b167_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地球の王", classId: "monster", elementId: "earth", subElementId: "dragon", hp: 272, atk: 47, spd: 34, form: "dragon", species: "gzearth", skin: "#3f5a34", hair: "#26381e", primary: "#3f5a34", secondary: "#16220f", accent: "#7cc7ff", s1: ["荷電粒子砲", 292, "dragon"], d1: "口から荷電粒子砲を放ち敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["プラズマカッター", 164, "earth"], d2: "尾の衝撃波で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["二万年の王", "毎ターン終了時、HPが60回復する。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_17_NAMES = ["ゴジラ・フィリウス", "ごじらふぃりうす", "ゴジラフィリウス", "ゴジラ・フィリウス", "GodzillaFilius"];
export function b167_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地球の王の息子", classId: "monster", elementId: "earth", subElementId: "wind", hp: 256, atk: 45, spd: 41, form: "dragon", species: "gzfilius", skin: "#4a6a3c", hair: "#2c4224", primary: "#4a6a3c", secondary: "#1a2a14", accent: "#a8e063", s1: ["荷電粒子砲", 278, "earth"], d1: "口から荷電粒子砲を放ち敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["若き王の咆哮", 156, "wind"], d2: "若き王の咆哮で敵全体を遠距離から打つ。", ab: ["王の血統", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_18_NAMES = ["ゴジラテレストリス", "ごじらてれすとりす", "ゴジラテレストリス", "ゴジラ・テレストリス", "GodzillaTerrestris"];
export function b167_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陸生の獣", classId: "monster", elementId: "dragon", subElementId: "battle", hp: 258, atk: 45, spd: 44, form: "dragon", species: "gzterrestris", skin: "#3a7a4a", hair: "#22502e", primary: "#3a7a4a", secondary: "#14301c", accent: "#f2d06b", s1: ["光輪の熱線", 280, "dragon"], d1: "口元に光のリングを形成して熱線を放ち敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["触手の再生", 154, "battle"], d2: "体組織を触手のように伸ばし敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["未来予知の再生", "状態異常になると、目の前の相手も同じ状態異常になる。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_19_NAMES = ["ゴジラエヴォルヴ", "ごじらえぼるぶ", "ゴジラエボルブ", "ゴジラエヴォルヴ", "ゴジラ・エヴォルヴ", "GodzillaEvolved"];
export function b167_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "進化した王", classId: "monster", elementId: "dragon", subElementId: "flame", hp: 268, atk: 48, spd: 46, form: "dragon", species: "gzevolved", skin: "#3a4250", hair: "#222833", primary: "#3a4250", secondary: "#141a24", accent: "#ff3aa8", s1: ["マゼンタの熱線", 292, "dragon"], d1: "ピンクに輝く熱線で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["進化した肉体", 266, "flame"], d2: "進化した肉体の突進で敵1体を近距離から打つ。状態異常の相手への威力が1.5倍になる。", ab: ["太陽風の進化", "攻撃を回避されると、こうげきが3段階アップする。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B167_CARDS: [string[], (name: string) => GeneratedCard][] = [[B167_0_NAMES, b167_0Card], [B167_1_NAMES, b167_1Card], [B167_2_NAMES, b167_2Card], [B167_3_NAMES, b167_3Card], [B167_4_NAMES, b167_4Card], [B167_5_NAMES, b167_5Card], [B167_6_NAMES, b167_6Card], [B167_7_NAMES, b167_7Card], [B167_8_NAMES, b167_8Card], [B167_9_NAMES, b167_9Card], [B167_10_NAMES, b167_10Card], [B167_11_NAMES, b167_11Card], [B167_12_NAMES, b167_12Card], [B167_13_NAMES, b167_13Card], [B167_14_NAMES, b167_14Card], [B167_15_NAMES, b167_15Card], [B167_16_NAMES, b167_16Card], [B167_17_NAMES, b167_17Card], [B167_18_NAMES, b167_18Card], [B167_19_NAMES, b167_19Card]];
export function batch167Card(name: string): GeneratedCard | null { for (const [names, make] of B167_CARDS) { if (names.includes(name)) return make(name); } return null; }
