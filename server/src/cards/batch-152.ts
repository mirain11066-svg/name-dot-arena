// @ts-nocheck
// バッチ152: 俺だけレベルアップな件先頭20枚(リュー・ジガン=劉志剛は同一人物のため統合しタンクまで繰り上げ)。新ギミック「影の軍団の絆」(俺レベ同士+7%/体、battle.tsx sl152Mult)。ベル・雫・アダム・トーマス・カナ・隼人は作品選択候補。四葉元造の絵pending生成・登録済み。
// カードデータ（作品別ファイル。旧 generate.ts L23974-L24056）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ152: 俺だけレベルアップな件先頭20枚(リュー・ジガン=劉志剛は同一人物のため統合しタンクまで繰り上げ)。新ギミック「影の軍団の絆」(俺レベ同士+7%/体、battle.tsx sl152Mult)。ベル・雫・アダム・トーマス・カナ・隼人は作品選択候補。四葉元造の絵pending生成・登録済み。
export const B152_0_NAMES = ["水篠旬", "みずしのしゅん", "ミズシノシュン", "旬", "しゅん", "ソン・ジヌ", "そん・じぬ", "ソンジヌ", "Sung Jinwoo", "Shun Mizushino"];
export function b152_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人類最弱兵器から影の君主へ", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 282, atk: 48, spd: 48, form: "humanoid", species: "slshun", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#5a2a7a", accent: "#b07cff", s1: ["影の君主の短剣", 298, "dark"], d1: "影をまとう短剣で敵1体を近距離から斬る。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["影の軍団・起きよ", 168, "battle"], d2: "影の軍団を呼び出して敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["レベルアップ", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_1_NAMES = ["向坂雫", "こうさかしずく", "コウサカシズク", "雫", "しずく", "シズク", "Cha Hae-In", "Shizuku Kousaka"];
export function b152_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "舞姫と呼ばれるS級剣士", classId: "fighter", elementId: "light", subElementId: "battle", hp: 268, atk: 47, spd: 49, form: "humanoid", species: "slshizuku", skin: "#ffe3d0", hair: "#f2d06b", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["舞姫の剣舞", 296, "light"], d1: "舞うような剣技で敵1体を近距離から斬る。20%の確率で相手を毒状態にする。", s2: ["雫の閃光剣", 166, "battle"], d2: "閃光の剣圧で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["匂いを嗅ぎ分ける鼻", "攻撃を回避されると、こうげきが3段階上がる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_2_NAMES = ["諸菱賢太", "もろびしけんた", "モロビシケンタ", "賢太", "けんた", "Yoo Jinho", "Kenta Morobishi"];
export function b152_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旬を慕う御曹司ハンター", classId: "fighter", elementId: "earth", subElementId: "metal", hp: 264, atk: 44, spd: 40, form: "humanoid", species: "slkenta", skin: "#ffe3d0", hair: "#a8763e", primary: "#2a4d9b", secondary: "#c0c8d8", accent: "#f4c92f", s1: ["賢太の盾撃", 290, "earth"], d1: "大きな盾で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["我進ギルドの号令", 0, "metal"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["兄貴への忠誠", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_3_NAMES = ["最上真", "もがみまこと", "モガミマコト", "真", "まこと", "マコト", "Choi Jong-In", "Makoto Mogami"];
export function b152_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "日本最強の炎系魔法ハンター", classId: "mage", elementId: "flame", subElementId: "psycho", hp: 270, atk: 47, spd: 44, form: "humanoid", species: "slmakoto", skin: "#ffe3d0", hair: "#d92b3a", primary: "#1a1a22", secondary: "#d92b3a", accent: "#f4c92f", s1: ["最上の炎槍", 296, "flame"], d1: "炎の槍で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["ハンタースの炎嵐", 166, "psycho"], d2: "炎の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["最強の炎使い", "HPが半分以下の間、与えるダメージが12%上がる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_4_NAMES = ["白川大虎", "しらかわたいが", "シラカワタイガ", "大虎", "たいが", "タイガ", "Baek Yoonho", "Taiga Shirakawa"];
export function b152_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白虎ギルドの獣化ハンター", classId: "fighter", elementId: "battle", subElementId: "wind", hp: 278, atk: 47, spd: 45, form: "humanoid", species: "sltaiga", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#1a1a22", accent: "#7cc7ff", s1: ["白虎の爪撃", 296, "battle"], d1: "獣化した爪で敵1体を近距離から斬る。20%の確率で相手を毒状態にする。", s2: ["大虎の咆哮", 164, "wind"], d2: "虎の咆哮で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["獣化", "状態異常の間、与えるダメージが1.5倍になる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_5_NAMES = ["後藤清臣", "ごとうきよおみ", "ゴトウキヨオミ", "清臣", "きよおみ", "Go Gunhee", "Kiyoomi Goto"];
export function b152_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハンター協会会長", classId: "mage", elementId: "light", subElementId: "brave", hp: 266, atk: 45, spd: 38, form: "humanoid", species: "slgoto", skin: "#ffe3d0", hair: "#c0c8d8", primary: "#1a1a22", secondary: "#ffffff", accent: "#f4c92f", s1: ["会長の裁き", 292, "light"], d1: "協会会長の威厳で敵1体を遠距離から打つ。この攻撃は相手の属性相性を無視する。", s2: ["協会の号令", 0, "brave"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["日本の守護者", "場にいる間、味方全体のこうげきが1.15倍になる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_6_NAMES = ["犬飼晃", "いぬかいあきら", "イヌカイアキラ", "晃", "あきら", "Woo Jinchul", "Akira Inukai"];
export function b152_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "監視課の切れ者", classId: "fighter", elementId: "psycho", subElementId: "metal", hp: 262, atk: 45, spd: 46, form: "humanoid", species: "slinukai", skin: "#ffe3d0", hair: "#a8763e", primary: "#1a1a22", secondary: "#ffffff", accent: "#7cc7ff", s1: ["監視課の制圧術", 292, "psycho"], d1: "制圧の体術で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["犬飼の監視網", 164, "metal"], d2: "監視網の圧で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["協会の番犬", "相手の攻撃力・威力アップ効果を無効化する。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_7_NAMES = ["観月絵里", "みづきえり", "ミヅキエリ", "絵里", "えり", "エリ", "Lee Joohee", "Eri Mizuki"];
export function b152_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優しい回復ハンター", classId: "mage", elementId: "light", subElementId: "lovely", hp: 252, atk: 43, spd: 42, form: "humanoid", species: "sleri", skin: "#ffe3d0", hair: "#e07830", primary: "#ffffff", secondary: "#2e7d32", accent: "#ff8fc7", s1: ["絵里の癒やしの光", 150, "light"], d1: "味方1人のHPを回復する。", s2: ["観月の光弾", 288, "lovely"], d2: "光の弾で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["優しい心", "味方のHPを回復すると、自分もその半分回復する。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_8_NAMES = ["道門泰星", "どうもんたいせい", "ドウモンタイセイ", "泰星", "たいせい", "Kang Taeshik", "Taisei Domon"];
export function b152_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "笑う殺人ハンター", classId: "assassin", elementId: "dark", subElementId: "horror", hp: 268, atk: 46, spd: 47, form: "humanoid", species: "sldomon", skin: "#ffe3d0", hair: "#1a2a4a", primary: "#1a1a22", secondary: "#ffffff", accent: "#7cc7ff", s1: ["道門の短剣", 294, "dark"], d1: "短剣で敵1体を近距離から斬る。20%の確率で相手を毒状態にする。", s2: ["泰星の狂笑", 164, "horror"], d2: "狂った笑い声で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["殺意のハンター", "恐怖状態の間、全能力が3段階上がる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_9_NAMES = ["馬渕勲", "馬淵勲", "まぶちいさお", "マブチイサオ", "勲", "いさお", "Song Chi-Yul", "Isao Mabuchi"];
export function b152_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "片腕の老剣士", classId: "fighter", elementId: "earth", subElementId: "brave", hp: 260, atk: 44, spd: 39, form: "humanoid", species: "slmabuchi", skin: "#ffe3d0", hair: "#c0c8d8", primary: "#6a4230", secondary: "#2e7d32", accent: "#f4c92f", s1: ["馬淵の剣術", 290, "earth"], d1: "老練の剣術で敵1体を近距離から斬る。20%の確率で相手をすくみ状態にする。", s2: ["勲の激励", 0, "brave"], d2: "味方全体のHPを110回復する。", ab: ["二重ダンジョンの生存者", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_10_NAMES = ["右京隼人", "うきょうはやと", "ウキョウハヤト", "隼人", "はやと", "Hwang Dongsuk", "Hayato Ukyo"];
export function b152_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "強欲なC級ハンター", classId: "fighter", elementId: "metal", subElementId: "dark", hp: 258, atk: 44, spd: 41, form: "humanoid", species: "slhayato", skin: "#ffe3d0", hair: "#1a1a22", primary: "#6a4230", secondary: "#1a1a22", accent: "#f4c92f", s1: ["隼人の大剣", 292, "metal"], d1: "大剣で敵1体を近距離から斬る。20%の確率で相手を毒状態にする。", s2: ["右京兄弟の圧", 162, "dark"], d2: "威圧で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["強欲な狩人", "敵カードがHPを回復するたびに、こうげきが1段階上がる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_11_NAMES = ["右京将人", "うきょうまさと", "ウキョウマサト", "将人", "まさと", "Hwang Dongsoo", "Masato Ukyo"];
export function b152_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "復讐に燃えるS級ハンター", classId: "fighter", elementId: "battle", subElementId: "thunder", hp: 276, atk: 47, spd: 46, form: "humanoid", species: "slmasato", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#7cc7ff", accent: "#d92b3a", s1: ["将人の拳撃", 296, "battle"], d1: "魔力をまとう拳で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["右京の怒号", 166, "thunder"], d2: "怒号の衝撃波で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["兄への復讐心", "HPが半分以下の間、与えるダメージが12%上がる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_12_NAMES = ["アダム・ホワイト", "あだむ・ほわいと", "アダムホワイト", "あだむほわいと", "アダム", "あだむ", "Adam White"];
export function b152_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハンター局のスカウトマン", classId: "mage", elementId: "psycho", subElementId: "light", hp: 254, atk: 43, spd: 43, form: "humanoid", species: "sladam", skin: "#ffe3d0", hair: "#f2d06b", primary: "#1a1a22", secondary: "#ffffff", accent: "#7cc7ff", s1: ["アダムの交渉術", 288, "psycho"], d1: "交渉の圧で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ハンター局の支援", 0, "light"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["スカウトの眼", "解析の勘でクリティカル率が30%になる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_13_NAMES = ["トーマス・アンドレ", "とーます・あんどれ", "トーマスアンドレ", "とーますあんどれ", "トーマス", "とーます", "Thomas Andre"];
export function b152_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "国家権力級ハンター", classId: "fighter", elementId: "earth", subElementId: "flame", hp: 282, atk: 48, spd: 42, form: "humanoid", species: "slthomas", skin: "#ffe3d0", hair: "#f2d06b", primary: "#6a4230", secondary: "#f4c92f", accent: "#d92b3a", s1: ["トーマスの剛拳", 298, "earth"], d1: "巨躯の剛拳で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["スカベンジャーの威圧", 168, "flame"], d2: "威圧の熱波で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["国家権力級の力", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_14_NAMES = ["劉志剛", "リュー・ジガン", "りゅー・じがん", "リュージガン", "りゅーじがん", "ジガン", "じがん", "Liu Zhigang"];
export function b152_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "中国の国家権力級ハンター", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 278, atk: 47, spd: 47, form: "humanoid", species: "slliuzhigang", skin: "#ffe3d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#f4c92f", accent: "#ffffff", s1: ["劉志剛の龍拳", 296, "flame"], d1: "龍の炎をまとう拳で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ジガンの龍嵐", 166, "battle"], d2: "龍の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["七つ星ハンター", "攻撃を回避されると、こうげきが3段階上がる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_15_NAMES = ["クリストファー・リード", "くりすとふぁー・りーど", "クリストファーリード", "くりすとふぁーりーど", "クリストファー", "くりすとふぁー", "Christopher Reed"];
export function b152_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "国家権力級ハンター", classId: "mage", elementId: "thunder", subElementId: "light", hp: 274, atk: 47, spd: 44, form: "humanoid", species: "slchristopher", skin: "#ffe3d0", hair: "#6a4230", primary: "#1a1a22", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["リードの雷撃", 296, "thunder"], d1: "雷撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["クリストファーの雷嵐", 166, "light"], d2: "雷の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["国家権力級の魔力", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_16_NAMES = ["ミズア・カナ", "みずあ・かな", "ミズアカナ", "みずあかな", "カナ", "かな", "Mizua Kana"];
export function b152_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "限界を超えさせるアップグレイダー", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 252, atk: 43, spd: 41, form: "humanoid", species: "slmizua", skin: "#ffe3d0", hair: "#6a4230", primary: "#5a2a7a", secondary: "#ff8fc7", accent: "#b07cff", s1: ["ミズアの霊視", 288, "psycho"], d1: "霊視の力で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["アップグレード", 0, "lovely"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["限界突破の力", "状態異常をかけるたびに、HPを60回復する。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_17_NAMES = ["ベル（俺だけレベルアップな件）", "ベル", "べる", "Beru"];
export function b152_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の軍団の蟻の王", classId: "monster", elementId: "dark", subElementId: "horror", hp: 280, atk: 48, spd: 49, form: "humanoid", species: "slberu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#5a2a7a", accent: "#b07cff", s1: ["ベルの毒爪", 298, "dark"], d1: "毒の爪で敵1体を近距離から斬る。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["蟻の王の咆哮", 168, "horror"], d2: "蟻の王の咆哮で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["影の蟻王", "毎ターン終了時、HPが60回復する。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。攻撃後に追加で1ダメージを与える。"] });
}
export const B152_18_NAMES = ["イグリット", "いぐりっと", "Igris"];
export function b152_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "血色の騎士", classId: "fighter", elementId: "flame", subElementId: "dark", hp: 276, atk: 47, spd: 45, form: "humanoid", species: "sligris", skin: "#ffe3d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#1a1a22", accent: "#b07cff", s1: ["イグリットの大剣", 296, "flame"], d1: "血色の大剣で敵1体を近距離から斬る。20%の確率で相手を毒状態にする。", s2: ["影騎士の突撃", 166, "dark"], d2: "影の突撃で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", ab: ["忠誠の騎士", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_19_NAMES = ["タンク（俺だけレベルアップな件）", "タンク", "たんく", "Tank"];
export function b152_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の軍団の巨大熊", classId: "monster", elementId: "earth", subElementId: "dark", hp: 282, atk: 46, spd: 36, form: "humanoid", species: "sltank", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#5a2a7a", accent: "#b07cff", s1: ["タンクの熊爪", 294, "earth"], d1: "巨大な熊の爪で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["影熊の咆哮", 164, "dark"], d2: "影熊の咆哮で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["影の巨熊", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B152_CARDS: [string[], (name: string) => GeneratedCard][] = [[B152_0_NAMES, b152_0Card], [B152_1_NAMES, b152_1Card], [B152_2_NAMES, b152_2Card], [B152_3_NAMES, b152_3Card], [B152_4_NAMES, b152_4Card], [B152_5_NAMES, b152_5Card], [B152_6_NAMES, b152_6Card], [B152_7_NAMES, b152_7Card], [B152_8_NAMES, b152_8Card], [B152_9_NAMES, b152_9Card], [B152_10_NAMES, b152_10Card], [B152_11_NAMES, b152_11Card], [B152_12_NAMES, b152_12Card], [B152_13_NAMES, b152_13Card], [B152_14_NAMES, b152_14Card], [B152_15_NAMES, b152_15Card], [B152_16_NAMES, b152_16Card], [B152_17_NAMES, b152_17Card], [B152_18_NAMES, b152_18Card], [B152_19_NAMES, b152_19Card]];
export function batch152Card(name: string): GeneratedCard | null { for (const [names, make] of B152_CARDS) { if (names.includes(name)) return make(name); } return null; }
