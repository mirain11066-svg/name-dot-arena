// @ts-nocheck
// バッチ147: かいけつゾロリ続き20枚（ノシシ〜エルゼ姫）。「いたずらの王者の旅」拡張。ビート・ロジャー・シンデレラ・アーサー・閻魔大王・魔法使いは同名のため作品付き名・作品選択候補。絵は生成サービス障害（upstream_unavailable）でバッチ146の20枚・本バッチ20枚とも未生成（pending）。
// カードデータ（作品別ファイル。旧 generate.ts L23541-L23628）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ147: かいけつゾロリ続き20枚（ノシシ〜エルゼ姫）。「いたずらの王者の旅」拡張。ビート・ロジャー・シンデレラ・アーサー・閻魔大王・魔法使いは同名のため作品付き名・作品選択候補。絵は生成サービス障害（upstream_unavailable）でバッチ146の20枚・本バッチ20枚とも未生成（pending）。
export const B147_0_NAMES = ["ノシシ", "のしし", "ノシシ（かいけつゾロリ）", "Noshishi"];
export function b147_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾロリの弟子のイノシシ弟", classId: "fighter", elementId: "earth", subElementId: "lovely", hp: 252, atk: 43, spd: 42, form: "beast", species: "zrnosisi", skin: "#ffe3d0", hair: "#8a6a4a", primary: "#2e7d32", secondary: "#7cc7ff", accent: "#f4c92f", s1: ["ノシシの突進", 288, "earth"], d1: "イノシシの突進で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["メロンパン分け合い", 0, "lovely"], d2: "味方全体のHPを120回復する。", ab: ["兄貴と一緒", "状態異常をかけるたびに、HPを50回復する。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_1_NAMES = ["ゾロリーヌ", "ぞろりーぬ", "ゾロリーヌ（かいけつゾロリ）", "Zororine"];
export function b147_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾロリの優しいお母さん", classId: "mage", elementId: "lovely", subElementId: "light", hp: 260, atk: 44, spd: 40, form: "beast", species: "zrzororine", skin: "#ffe3d0", hair: "#f5821f", primary: "#ff8fc7", secondary: "#ffffff", accent: "#d92b3a", s1: ["母の手料理", 150, "lovely"], d1: "味方1人のHPを回復する。", s2: ["ゾロリーヌの祈り", 164, "light"], d2: "母の祈りの光で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["見守る母", "味方のHPを回復すると、自分もその半分回復する。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_2_NAMES = ["ブルル", "ぶるる", "ブルル（かいけつゾロリ）", "Bururu"];
export function b147_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "力自慢の雄牛", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 276, atk: 47, spd: 32, form: "beast", species: "zrbururu", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#8a1f2a", secondary: "#2a2a32", accent: "#f4c92f", s1: ["ブルルの角突き", 294, "battle"], d1: "雄牛の角で敵1体を近距離から打つ。HPが半分以上のとき威力294、半分以下になると威力230になる。20%の確率で相手を麻痺状態にする。", s2: ["大地の踏み鳴らし", 166, "earth"], d2: "大地を踏み鳴らして敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["雄牛の意地", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_3_NAMES = ["コブル", "こぶる", "コブル（かいけつゾロリ）", "Koburu"];
export function b147_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブルルの息子の子牛", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 248, atk: 43, spd: 44, form: "beast", species: "zrkoburu", skin: "#ffe3d0", hair: "#8a6a4a", primary: "#2f9df4", secondary: "#ffffff", accent: "#f4c92f", s1: ["コブルの頭突き", 286, "earth"], d1: "子牛の頭突きで敵1体を近距離から打つ。状態異常にかかっているときのみ使用できる。状態異常の効果を無視する。威力286。20%の確率で相手を興奮状態にする。", s2: ["子牛の駆け回り", 162, "battle"], d2: "元気に駆け回って敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["父に負けない", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_4_NAMES = ["タイガー", "たいがー", "タイガー（かいけつゾロリ）", "Tiger Zorori"];
export function b147_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "虎の悪党", classId: "assassin", elementId: "battle", subElementId: "dark", hp: 270, atk: 46, spd: 45, form: "beast", species: "zrtiger", skin: "#ffe3d0", hair: "#f5821f", primary: "#1a1a22", secondary: "#f5821f", accent: "#d92b3a", s1: ["タイガーの爪", 292, "battle"], d1: "鋭い爪で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。", s2: ["虎の咆哮", 164, "dark"], d2: "虎の咆哮で敵全体を遠距離から打つ。この攻撃は相手の属性相性を無視する。20%の確率で相手を恐怖状態にする。", ab: ["悪党の執念", "HPが0になると、敵全体に150のダメージを与える。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_5_NAMES = ["ミャン王女", "みゃんおうじょ", "ミャン", "ミャン王女（かいけつゾロリ）", "Princess Myan"];
export function b147_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "猫の国の王女", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 254, atk: 44, spd: 43, form: "beast", species: "zrmyan", skin: "#ffe3d0", hair: "#ffffff", primary: "#ff8fc7", secondary: "#5a3a8a", accent: "#f4c92f", s1: ["ミャン王女の歌", 290, "lovely"], d1: "王女の歌声で敵1体を遠距離から打つ。40%の確率で相手の能力アップを自分のものにする。20%の確率で相手を興奮状態にする。", s2: ["猫の国の舞踏会", 162, "psycho"], d2: "舞踏会のきらめきで敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["王女の気品", "敵カードがHPを回復するたびに、こうげきが1段階上がる。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_6_NAMES = ["ネリー", "ねりー", "ネリー（かいけつゾロリ）", "Nelly Zorori"];
export function b147_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心優しい少女", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 250, atk: 43, spd: 46, form: "humanoid", species: "zrnelly", skin: "#ffe3d0", hair: "#8a6a3a", primary: "#7cc7ff", secondary: "#ffffff", accent: "#ff8fc7", s1: ["ネリーの風車", 288, "wind"], d1: "風車の風で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["優しい風", 0, "lovely"], d2: "味方全体のHPを110回復する。", ab: ["優しい心", "毎ターン終了時、HPが60回復する。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_7_NAMES = ["ようかい学校の先生", "ようかいがっこうのせんせい", "妖怪学校の先生", "ようかい先生"];
export function b147_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖怪学校の先生", classId: "mage", elementId: "horror", subElementId: "dark", hp: 266, atk: 45, spd: 38, form: "humanoid", species: "zryoukaisensei", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a5a", secondary: "#5a3a8a", accent: "#7cc7ff", s1: ["妖怪学校の授業", 292, "horror"], d1: "妖怪の授業の圧力で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ようかい体操", 164, "dark"], d2: "妖怪体操の波で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["先生の威厳", "状態異常をかけるたびに、HPを60回復する。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_8_NAMES = ["ビート（かいけつゾロリ）", "びーと", "ビートゾロリ", "Beat Zorori"];
export function b147_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冒険好きの少年", classId: "fighter", elementId: "brave", subElementId: "wind", hp: 256, atk: 44, spd: 47, form: "humanoid", species: "zrbeat", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#d92b3a", secondary: "#2f9df4", accent: "#f4c92f", s1: ["ビートの冒険キック", 290, "brave"], d1: "冒険のキックで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ビートのリズム", 162, "wind"], d2: "リズムの風で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["冒険心", "攻撃を回避されると、こうげきが3段階上がる。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_9_NAMES = ["アルゼル", "あるぜる", "アルゼル（かいけつゾロリ）", "Arzel"];
export function b147_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "誇り高い王子", classId: "swordsman", elementId: "light", subElementId: "brave", hp: 268, atk: 46, spd: 41, form: "humanoid", species: "zrarzel", skin: "#ffe3d0", hair: "#f2d06b", primary: "#2a3a5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["アルゼルの剣", 294, "light"], d1: "王子の剣で敵1体を近距離から斬る。HPが半分以上のとき威力294、半分以下になると威力235になる。", s2: ["王宮の号令", 164, "brave"], d2: "号令の気迫で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["王子の誇り", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_10_NAMES = ["ガオン", "がおん", "ガオン（かいけつゾロリ）", "Gaon"];
export function b147_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ライオンの王", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 278, atk: 47, spd: 36, form: "beast", species: "zrgaon", skin: "#ffe3d0", hair: "#e8a12a", primary: "#8a1f2a", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ガオンの牙", 296, "flame"], d1: "ライオンの牙で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["百獣の咆哮", 166, "battle"], d2: "百獣の王の咆哮で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["百獣の王", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_11_NAMES = ["妖怪大王", "ようかいだいおう", "妖怪大王（かいけつゾロリ）", "Youkai Daioh"];
export function b147_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖怪たちの大王", classId: "fighter", elementId: "horror", subElementId: "dark", hp: 282, atk: 47, spd: 34, form: "humanoid", species: "zryoukaidaioh", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a1f2a", secondary: "#1a1a22", accent: "#f4c92f", s1: ["妖怪大王の拳", 296, "horror"], d1: "大王の拳で敵1体を近距離から打つ。この攻撃は相手の属性相性を無視する。20%の確率で相手を恐怖状態にする。", s2: ["妖怪大集合", 166, "dark"], d2: "妖怪たちの群れで敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["大王の威圧", "HPが0になると、敵全体に170のダメージを与える。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_12_NAMES = ["閻魔大王（かいけつゾロリ）", "えんまだいおう（かいけつゾロリ）", "ゾロリの閻魔大王", "Enma Zorori"];
export function b147_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄の裁判官", classId: "mage", elementId: "dark", subElementId: "horror", hp: 280, atk: 46, spd: 35, form: "humanoid", species: "zrenma", skin: "#ffe3d0", hair: "#1a1a22", primary: "#8a1f2a", secondary: "#1a1a22", accent: "#f4c92f", s1: ["閻魔の裁き", 294, "dark"], d1: "閻魔の裁きで敵1体を遠距離から打つ。50%の確率で相手の能力アップを自分のものにする。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["地獄の釜", 166, "horror"], d2: "地獄の釜の熱気で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["裁きの天秤", "敵カードがHPを回復するたびに、こうげきが1段階上がる。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_13_NAMES = ["魔法使い（かいけつゾロリ）", "まほうつかい（かいけつゾロリ）", "ゾロリの魔法使い", "Wizard Zorori"];
export function b147_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾロリを弟子にした魔法使い", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 262, atk: 45, spd: 40, form: "humanoid", species: "zrwizard", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#5a3a8a", secondary: "#1a1a22", accent: "#f4c92f", s1: ["魔法使いの呪文", 292, "psycho"], d1: "呪文の光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["変身魔法", 164, "dark"], d2: "変身魔法の波で敵全体を遠距離から打つ。この攻撃は相手の属性相性を無視する。20%の確率で相手を混乱状態にする。", ab: ["魔法の師匠", "状態異常の間、与えるダメージが1.5倍になる。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_14_NAMES = ["プッペ", "ぷっぺ", "プッペ（かいけつゾロリ）", "Puppe"];
export function b147_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さな子犬", classId: "fighter", elementId: "lovely", subElementId: "wind", hp: 246, atk: 42, spd: 48, form: "beast", species: "zrpuppe", skin: "#ffe3d0", hair: "#ffffff", primary: "#ff8fc7", secondary: "#7cc7ff", accent: "#f4c92f", s1: ["プッペの突進", 286, "lovely"], d1: "子犬の突進で敵1体を近距離から打つ。状態異常にかかっているときのみ使用できる。状態異常の効果を無視する。威力286。20%の確率で相手を興奮状態にする。", s2: ["プッペの遠吠え", 160, "wind"], d2: "遠吠えの風で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["愛され子犬", "毎ターン終了時、HPが70回復する。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_15_NAMES = ["ロジャー（かいけつゾロリ）", "ろじゃー", "ロジャーゾロリ", "Roger Zorori"];
export function b147_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海賊船長", classId: "fighter", elementId: "water", subElementId: "battle", hp: 272, atk: 46, spd: 39, form: "humanoid", species: "zrroger", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a5a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ロジャーのサーベル", 294, "water"], d1: "海賊のサーベルで敵1体を近距離から斬る。20%の確率で相手を麻痺状態にする。", s2: ["大砲一斉射撃", 166, "battle"], d2: "大砲の一斉射撃で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["海賊の意地", "このターンに敵カードが自分を倒すと、そのカードを道連れにする。LR・SPLRには効かない。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_16_NAMES = ["ルクト", "るくと", "ルクト（かいけつゾロリ）", "Rukuto"];
export function b147_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勇敢な少年", classId: "swordsman", elementId: "brave", subElementId: "wind", hp: 254, atk: 44, spd: 45, form: "humanoid", species: "zrrukuto", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#2e7d32", secondary: "#ffffff", accent: "#f4c92f", s1: ["ルクトの木剣", 290, "brave"], d1: "木剣で敵1体を近距離から打つ。40%の確率で相手の能力アップを自分のものにする。", s2: ["ルクトの疾風", 162, "wind"], d2: "疾風で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["勇気ある心", "攻撃を回避されると、こうげきが3段階上がる。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_17_NAMES = ["シンデレラ（かいけつゾロリ）", "しんでれら（かいけつゾロリ）", "ゾロリのシンデレラ", "Cinderella Zorori"];
export function b147_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガラスの靴の少女", classId: "mage", elementId: "lovely", subElementId: "light", hp: 252, atk: 43, spd: 42, form: "humanoid", species: "zrcinderella", skin: "#ffe3d0", hair: "#f2d06b", primary: "#7cc7ff", secondary: "#ffffff", accent: "#ff8fc7", s1: ["ガラスの靴", 288, "lovely"], d1: "ガラスの靴のきらめきで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["魔法の舞踏会", 0, "light"], d2: "味方全体のHPを120回復する。", ab: ["幸運の少女", "味方のHPを回復すると、自分もその半分回復する。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_18_NAMES = ["アーサー（かいけつゾロリ）", "あーさー（かいけつゾロリ）", "ゾロリのアーサー", "Arthur Zorori"];
export function b147_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "若き騎士", classId: "swordsman", elementId: "brave", subElementId: "light", hp: 266, atk: 46, spd: 40, form: "humanoid", species: "zrarthur", skin: "#ffe3d0", hair: "#f2d06b", primary: "#9aa5b8", secondary: "#2a3a5a", accent: "#f4c92f", s1: ["アーサーの聖剣", 294, "brave"], d1: "聖剣で敵1体を近距離から斬る。HPが半分以上のとき威力294、半分以下になると威力235になる。20%の確率で相手を興奮状態にする。", s2: ["騎士の号令", 164, "light"], d2: "号令の光で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["騎士道", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B147_19_NAMES = ["エルゼ姫", "えるぜひめ", "エルゼ", "エルゼ姫（かいけつゾロリ）", "Princess Elze"];
export function b147_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷の国の姫", classId: "mage", elementId: "ice", subElementId: "lovely", hp: 258, atk: 45, spd: 43, form: "humanoid", species: "zrelze", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#7cc7ff", secondary: "#ffffff", accent: "#ff8fc7", s1: ["エルゼ姫の氷魔法", 292, "ice"], d1: "氷魔法で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。クールタイム1。", s2: ["雪の舞踏会", 164, "lovely"], d2: "雪の舞踏会で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["氷の姫君", "状態異常をかけるたびに、HPを60回復する。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH147_CARDS: [string[], (name: string) => GeneratedCard][] = [[B147_0_NAMES, b147_0Card], [B147_1_NAMES, b147_1Card], [B147_2_NAMES, b147_2Card], [B147_3_NAMES, b147_3Card], [B147_4_NAMES, b147_4Card], [B147_5_NAMES, b147_5Card], [B147_6_NAMES, b147_6Card], [B147_7_NAMES, b147_7Card], [B147_8_NAMES, b147_8Card], [B147_9_NAMES, b147_9Card], [B147_10_NAMES, b147_10Card], [B147_11_NAMES, b147_11Card], [B147_12_NAMES, b147_12Card], [B147_13_NAMES, b147_13Card], [B147_14_NAMES, b147_14Card], [B147_15_NAMES, b147_15Card], [B147_16_NAMES, b147_16Card], [B147_17_NAMES, b147_17Card], [B147_18_NAMES, b147_18Card], [B147_19_NAMES, b147_19Card]];
export function batch147Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH147_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
