// @ts-nocheck
// バッチ159: エロマンガ先生残り3枚+ご注文はうさぎですか？は全員追加済みのため無視し、ホリミヤ15枚+氷菓2枚(谷惟之・善名梨絵。河内亜也子=河内亞也子は追加済みのため別名追加し無視)で20枚。新ギミック「片桐高校の絆」「古典部の絆」(各+7%/体)、「ラノベ作家の絆」をエロマンガ全10枚に拡張。井浦基子・谷惟之は絵未生成pending。
// カードデータ（作品別ファイル。旧 generate.ts L24555-L24637）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ159: エロマンガ先生残り3枚+ご注文はうさぎですか？は全員追加済みのため無視し、ホリミヤ15枚+氷菓2枚(谷惟之・善名梨絵。河内亜也子=河内亞也子は追加済みのため別名追加し無視)で20枚。新ギミック「片桐高校の絆」「古典部の絆」(各+7%/体)、「ラノベ作家の絆」をエロマンガ全10枚に拡張。井浦基子・谷惟之は絵未生成pending。
export const B159_0_NAMES = ["神楽坂あやめ", "かぐらざかあやめ", "カグラザカアヤメ", "あやめ（エロマンガ先生）", "あやめ", "Ayame Kagurazaka"];
export function b159_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "辛辣な敏腕編集者", classId: "mage", elementId: "dark", subElementId: "metal", hp: 262, atk: 45, spd: 44, form: "humanoid", species: "emgayame", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#d43a2a", s1: ["あやめの辛辣批評", 292, "dark"], d1: "辛辣な批評の圧で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["締切の催促嵐", 166, "metal"], d2: "締切催促の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["どれもうんこだった", "敵カードが全て健在の間、与ダメが30%アップする。ラノベ作家の絆：自分以外のエロマンガ先生の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_1_NAMES = ["和泉京香", "いずみきょうか", "イズミキョウカ", "京香（エロマンガ先生）", "きょうか", "Kyouka Izumi"];
export function b159_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "家族想いの叔母", classId: "mage", elementId: "lovely", subElementId: "light", hp: 266, atk: 44, spd: 42, form: "humanoid", species: "emgkyouka", skin: "#ffe3d0", hair: "#2a2a3e", primary: "#5a4a7a", secondary: "#ffffff", accent: "#ff8fc7", s1: ["京香の説教", 290, "lovely"], d1: "叔母の説教の圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["和泉家の食卓回復", 160, "light"], d2: "味方全体のHPを回復する。", ab: ["保護者の威厳", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。ラノベ作家の絆：自分以外のエロマンガ先生の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_2_NAMES = ["山田クリス", "やまだくりす", "ヤマダクリス", "クリス（エロマンガ先生）", "くりす", "Chris Yamada"];
export function b159_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エルフの兄の編集者", classId: "fighter", elementId: "light", subElementId: "battle", hp: 270, atk: 47, spd: 43, form: "humanoid", species: "emgchris", skin: "#ffe3d0", hair: "#f2d06b", primary: "#23232e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["クリスのゲンコツ", 294, "battle"], d1: "容赦ないゲンコツで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["兄の説教嵐", 166, "light"], d2: "説教の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["妹を追い込む兄", "弱点をつかれると、こうげきが最大までアップする。ラノベ作家の絆：自分以外のエロマンガ先生の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_3_NAMES = ["堀京子", "ほりきょうこ", "ホリキョウコ", "京子（ホリミヤ）", "きょうこ", "Kyouko Hori"];
export function b159_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "家庭的な人気者", classId: "fighter", elementId: "flame", subElementId: "lovely", hp: 260, atk: 45, spd: 46, form: "humanoid", species: "hrmkyouko", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#d8c8a8", secondary: "#ffffff", accent: "#d43a2a", s1: ["京子の家事力", 290, "flame"], d1: "家事の手際の圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["堀家の食卓回復", 160, "lovely"], d2: "味方全体のHPを回復する。", ab: ["素顔の働き者", "攻撃後に追加で1ダメージを与える。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_4_NAMES = ["宮村伊澄", "みやむらいずみ", "ミヤムライズミ", "伊澄（ホリミヤ）", "いずみ", "Izumi Miyamura"];
export function b159_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピアスと刺青の素顔", classId: "fighter", elementId: "dark", subElementId: "lovely", hp: 258, atk: 44, spd: 45, form: "humanoid", species: "hrmizumi", skin: "#ffe3d0", hair: "#23232e", primary: "#3a3a4e", secondary: "#ffffff", accent: "#b07cff", s1: ["宮村の素顔", 290, "dark"], d1: "素顔を見せた圧で敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ケーキ屋の差し入れ回復", 150, "lovely"], d2: "味方1人のHPを回復する。", ab: ["穏やかな変身", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_5_NAMES = ["石川透", "いしかわとおる", "イシカワトオル", "透（ホリミヤ）", "とおる", "Tooru Ishikawa"];
export function b159_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爽やかな親友", classId: "fighter", elementId: "wind", subElementId: "battle", hp: 264, atk: 46, spd: 44, form: "humanoid", species: "hrmtooru", skin: "#ffe3d0", hair: "#5a4a7a", primary: "#d8c8a8", secondary: "#ffffff", accent: "#7cc7ff", s1: ["透の爽やかさ", 292, "wind"], d1: "爽やかさの圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["失敗作も食べる嵐", 166, "battle"], d2: "失敗作のお菓子も食べる包容力の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["常識人の包容力", "すべてのカードの攻撃は必ず命中する。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_6_NAMES = ["吉川由紀", "よしかわゆき", "ヨシカワユキ", "由紀（ホリミヤ）", "ゆき", "Yuki Yoshikawa"];
export function b159_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "笑顔の親友", classId: "mage", elementId: "lovely", subElementId: "wind", hp: 254, atk: 43, spd: 47, form: "humanoid", species: "hrmyuki", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#d8c8a8", secondary: "#ffffff", accent: "#ff8fc7", s1: ["由紀の笑顔", 288, "lovely"], d1: "笑顔の圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["手作りお菓子嵐", 164, "wind"], d2: "手作りお菓子の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["本音を隠す笑顔", "敵カードが全て健在の間、与ダメが30%アップする。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_7_NAMES = ["仙石翔", "せんごくかける", "センゴクカケル", "翔（ホリミヤ）", "かける", "Kakeru Sengoku"];
export function b159_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生徒会長", classId: "mage", elementId: "flame", subElementId: "metal", hp: 256, atk: 44, spd: 42, form: "humanoid", species: "hrmshou", skin: "#ffe3d0", hair: "#d43a2a", primary: "#d8c8a8", secondary: "#ffffff", accent: "#f4c92f", s1: ["仙石の号令", 290, "flame"], d1: "生徒会長の号令の圧で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["生徒会の書類嵐", 166, "metal"], d2: "書類の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["学年トップの頭脳", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_8_NAMES = ["綾崎レミ", "あやさきれみ", "アヤサキレミ", "レミ（ホリミヤ）", "れみ", "Remi Ayasaki"];
export function b159_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生徒会のマスコット", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 250, atk: 42, spd: 48, form: "humanoid", species: "hrmremi", skin: "#ffe3d0", hair: "#ff8fc7", primary: "#d8c8a8", secondary: "#ffffff", accent: "#ffd7ec", s1: ["レミのかわいさ", 288, "lovely"], d1: "かわいさの圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["あだ名付け嵐", 166, "psycho"], d2: "独特なあだ名付けの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["読書家の書記", "場がリバースになっていると、与ダメが30%アップする。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_9_NAMES = ["河野桜", "こうのさくら", "コウノサクラ", "桜（ホリミヤ）", "さくら", "Sakura Kouno"];
export function b159_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眼鏡の会計", classId: "mage", elementId: "earth", subElementId: "light", hp: 254, atk: 43, spd: 41, form: "humanoid", species: "hrmsakura", skin: "#ffe3d0", hair: "#3a7a4a", primary: "#d8c8a8", secondary: "#ffffff", accent: "#7ac74f", s1: ["桜のフォロー", 288, "earth"], d1: "的確なフォローの圧で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["生徒会の癒し回復", 150, "light"], d2: "味方1人のHPを回復する。", ab: ["親友を支える会計", "このカードは場の効果による影響を一切受けない。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_10_NAMES = ["井浦秀", "いうらしゅう", "イウラシュウ", "秀（ホリミヤ）", "しゅう", "Shuu Iura"];
export function b159_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人懐っこい友人", classId: "fighter", elementId: "wind", subElementId: "light", hp: 262, atk: 45, spd: 46, form: "humanoid", species: "hrmshuu", skin: "#ffe3d0", hair: "#23232e", primary: "#d8c8a8", secondary: "#ffffff", accent: "#7cc7ff", s1: ["秀の人懐っこさ", 290, "wind"], d1: "人懐っこさの圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["友達の輪嵐", 166, "light"], d2: "友達の輪の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["社交的な兄", "攻撃後に追加で1ダメージを与える。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_11_NAMES = ["柳明音", "やなぎあかね", "ヤナギアカネ", "明音（ホリミヤ）", "あかね", "Akane Yanagi"];
export function b159_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "際立つ美形", classId: "mage", elementId: "lovely", subElementId: "light", hp: 266, atk: 45, spd: 44, form: "humanoid", species: "hrmakane", skin: "#ffe3d0", hair: "#ffb8d8", primary: "#23232e", secondary: "#ffffff", accent: "#ffd7ec", s1: ["柳の美形", 292, "lovely"], d1: "美形の圧で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["爽やかな物腰嵐", 166, "light"], d2: "爽やかな物腰の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["朝の機嫌の悪さ", "弱点をつかれると、こうげきが最大までアップする。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_12_NAMES = ["進藤晃一", "しんどうこういち", "シンドウコウイチ", "晃一（ホリミヤ）", "こういち", "Kouichi Shindou"];
export function b159_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "中学時代の友人", classId: "fighter", elementId: "earth", subElementId: "wind", hp: 264, atk: 46, spd: 43, form: "humanoid", species: "hrmkouichi", skin: "#ffe3d0", hair: "#a85a3a", primary: "#3a4a6b", secondary: "#ffffff", accent: "#f4c92f", s1: ["進藤の相談役", 292, "earth"], d1: "相談に乗る包容力の圧で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["再会の笑い嵐", 166, "wind"], d2: "再会の笑いの嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["宮村の理解者", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_13_NAMES = ["沢田ほのか", "さわだほのか", "サワダホノカ", "ほのか（ホリミヤ）", "ほのか", "Honoka Sawada"];
export function b159_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "京子に憧れる後輩", classId: "fighter", elementId: "flame", subElementId: "wind", hp: 252, atk: 43, spd: 49, form: "humanoid", species: "hrmhonoka", skin: "#ffe3d0", hair: "#23232e", primary: "#d8c8a8", secondary: "#ffffff", accent: "#d43a2a", s1: ["ほのかの憧れ", 288, "flame"], d1: "憧れの圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["後輩の元気嵐", 164, "wind"], d2: "元気の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["憧れの眼差し", "敵カードが全て健在の間、与ダメが30%アップする。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_14_NAMES = ["堀百合子", "ほりゆりこ", "ホリユリコ", "百合子（ホリミヤ）", "ゆりこ", "Yuriko Hori"];
export function b159_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "堀家の母", classId: "mage", elementId: "lovely", subElementId: "earth", hp: 268, atk: 44, spd: 40, form: "humanoid", species: "hrmyuriko", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#7fae6b", secondary: "#ffffff", accent: "#ffd7ec", s1: ["百合子の母性", 290, "lovely"], d1: "母性の圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["堀家の食卓回復", 160, "earth"], d2: "味方全体のHPを回復する。", ab: ["働く母の要", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_15_NAMES = ["堀京介", "ほりきょうすけ", "ホリキョウスケ", "京介（ホリミヤ）", "きょうすけ", "Kyousuke Hori"];
export function b159_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "豪快な父", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 276, atk: 48, spd: 39, form: "humanoid", species: "hrmkyousuke", skin: "#ffe3d0", hair: "#23232e", primary: "#5a5a6e", secondary: "#ffffff", accent: "#d43a2a", s1: ["京介の豪快さ", 296, "battle"], d1: "豪快さの圧で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["親公認の号令嵐", 168, "flame"], d2: "親公認の号令の嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["宮村を気に入る父", "3ターン目まで、わざの威力が半減する。3ターン目からわざの威力が1.5倍になる。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_16_NAMES = ["井浦基子", "いうらもとこ", "イウラモトコ", "基子（ホリミヤ）", "もとこ", "Motoko Iura"];
export function b159_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "可能性の卵", classId: "mage", elementId: "psycho", subElementId: "water", hp: 250, atk: 42, spd: 45, form: "humanoid", species: "hrmmotoko", skin: "#ffe3d0", hair: "#23232e", primary: "#3a4a6b", secondary: "#ffffff", accent: "#7cc7ff", s1: ["基子の頭脳", 288, "psycho"], d1: "冷静な頭脳の圧で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["静かな読書嵐", 164, "water"], d2: "静かな読書の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["兄と瓜二つの妹", "すべてのカードの攻撃は必ず命中する。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_17_NAMES = ["宮村伊紀", "みやむらいき", "ミヤムライキ", "伊紀（ホリミヤ）", "いき", "Iki Miyamura"];
export function b159_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ケーキ屋の母", classId: "mage", elementId: "earth", subElementId: "lovely", hp: 266, atk: 44, spd: 41, form: "humanoid", species: "hrmiki", skin: "#ffe3d0", hair: "#23232e", primary: "#ffffff", secondary: "#ffffff", accent: "#ff8fc7", s1: ["伊紀のケーキ", 290, "earth"], d1: "ケーキの甘さの圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ケーキ屋の癒し回復", 160, "lovely"], d2: "味方全体のHPを回復する。", ab: ["息子を見守る母", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。片桐高校の絆：自分以外のホリミヤの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_18_NAMES = ["谷惟之", "たにこれゆき", "タニコレユキ", "惟之（氷菓）", "これゆき", "Koreyuki Tani"];
export function b159_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神山高校の生徒", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 260, atk: 45, spd: 42, form: "humanoid", species: "hktani", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["谷の自信", 290, "battle"], d1: "自信の圧で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["文化祭の熱気嵐", 166, "earth"], d2: "文化祭の熱気の嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", ab: ["文化祭の立役者", "敵カードによって能力をダウンさせられると、そのカードに100ダメージを与える。古典部の絆：自分以外の氷菓の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_19_NAMES = ["善名梨絵", "ぜんなりえ", "ゼンナリエ", "梨絵（氷菓）", "りえ", "Rie Zenna"];
export function b159_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "静かな生徒", classId: "mage", elementId: "water", subElementId: "psycho", hp: 252, atk: 43, spd: 44, form: "humanoid", species: "hkzenna", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a4d9b", secondary: "#ffffff", accent: "#b07cff", s1: ["梨絵の静けさ", 288, "water"], d1: "静けさの圧で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["夕方の校舎嵐", 164, "psycho"], d2: "夕方の校舎の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["姉妹の絆", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。古典部の絆：自分以外の氷菓の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B159_CARDS: [string[], (name: string) => GeneratedCard][] = [[B159_0_NAMES, b159_0Card], [B159_1_NAMES, b159_1Card], [B159_2_NAMES, b159_2Card], [B159_3_NAMES, b159_3Card], [B159_4_NAMES, b159_4Card], [B159_5_NAMES, b159_5Card], [B159_6_NAMES, b159_6Card], [B159_7_NAMES, b159_7Card], [B159_8_NAMES, b159_8Card], [B159_9_NAMES, b159_9Card], [B159_10_NAMES, b159_10Card], [B159_11_NAMES, b159_11Card], [B159_12_NAMES, b159_12Card], [B159_13_NAMES, b159_13Card], [B159_14_NAMES, b159_14Card], [B159_15_NAMES, b159_15Card], [B159_16_NAMES, b159_16Card], [B159_17_NAMES, b159_17Card], [B159_18_NAMES, b159_18Card], [B159_19_NAMES, b159_19Card]];
export function batch159Card(name: string): GeneratedCard | null { for (const [names, make] of B159_CARDS) { if (names.includes(name)) return make(name); } return null; }
