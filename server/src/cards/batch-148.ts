// @ts-nocheck
// バッチ148: かいけつゾロリ残り2枚+絶体絶命でんぢゃらすじーさん先頭18枚。「いたずらの王者の旅」拡張+新ギミック「でんぢゃらすじーさんの日常」(でんぢゃらす同士+7%/体、battle.tsx dj148Mult)。じーさん・孫・校長・神様は作品付き名・作品選択候補。絵は生成サービス障害（upstream_unavailable）でpending40枚・本バッチ20枚とも未生成（pending）。
// カードデータ（作品別ファイル。旧 generate.ts L23629-L23716）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ148: かいけつゾロリ残り2枚+絶体絶命でんぢゃらすじーさん先頭18枚。「いたずらの王者の旅」拡張+新ギミック「でんぢゃらすじーさんの日常」(でんぢゃらす同士+7%/体、battle.tsx dj148Mult)。じーさん・孫・校長・神様は作品付き名・作品選択候補。絵は生成サービス障害（upstream_unavailable）でpending40枚・本バッチ20枚とも未生成（pending）。
export const B148_0_NAMES = ["ダポン", "だぽん", "ダポン（かいけつゾロリ）", "Dapon"];
export function b148_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾロリのライバルのタヌキ", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 262, atk: 45, spd: 44, form: "beast", species: "zrdapon", skin: "#ffe3d0", hair: "#6a4230", primary: "#3a2a5a", secondary: "#1a1a22", accent: "#f4c92f", s1: ["ダポンの悪だくみ", 290, "faker"], d1: "悪だくみの仕掛けで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["タヌキの化かし合い", 162, "dark"], d2: "化かし合いの煙で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ライバル心", "攻撃を回避されると、こうげきが3段階上がる。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_1_NAMES = ["ゾロンド・ロン", "ぞろんどろん", "ゾロンドロン", "ゾロンド・ロン（かいけつゾロリ）", "Zorondo Ron"];
export function b148_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾロリのご先祖さま", classId: "fighter", elementId: "battle", subElementId: "faker", hp: 272, atk: 46, spd: 38, form: "beast", species: "zrzorondon", skin: "#ffe3d0", hair: "#f5821f", primary: "#8a1f2a", secondary: "#f4c92f", accent: "#1a1a22", s1: ["ご先祖の秘伝パンチ", 294, "battle"], d1: "ご先祖直伝の拳で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["いたずら王家の号令", 164, "faker"], d2: "号令の気迫で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["王家の血筋", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_2_NAMES = ["じーさん（でんぢゃらすじーさん）", "じーさん", "ジーサン", "でんぢゃらすじーさん", "絶体絶命でんぢゃらすじーさんのじーさん", "Jiisan"];
export function b148_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "危険すぎるじーさん", classId: "assassin", elementId: "faker", subElementId: "flame", hp: 268, atk: 46, spd: 45, form: "humanoid", species: "djjiisan", skin: "#ffe3d0", hair: "#ffffff", primary: "#2e7d32", secondary: "#f4c92f", accent: "#d92b3a", s1: ["でんぢゃらす発明", 292, "faker"], d1: "危険な発明品の爆発で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["じーさんのいたずら大爆発", 166, "flame"], d2: "いたずらの大爆発で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["不死身のじーさん", "HPが0になると、敵全体に150のダメージを与える。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_3_NAMES = ["孫（でんぢゃらすじーさん）", "孫", "まご", "マゴ", "でんぢゃらすじーさんの孫", "Mago"];
export function b148_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "じーさんに振り回される孫", classId: "fighter", elementId: "brave", subElementId: "wind", hp: 250, atk: 43, spd: 47, form: "humanoid", species: "djmago", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2f9df4", secondary: "#ffffff", accent: "#d92b3a", s1: ["孫のツッコミ", 288, "brave"], d1: "鋭いツッコミで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["逃げ足の疾走", 160, "wind"], d2: "じーさんから逃げる疾走で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["振り回され体質", "攻撃を回避されると、こうげきが3段階上がる。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_4_NAMES = ["校長（でんぢゃらすじーさん）", "こうちょう（でんぢゃらすじーさん）", "でんぢゃらすじーさんの校長", "校長先生（でんぢゃらすじーさん）", "Principal Dangerous"];
export function b148_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "じーさんに悩む校長先生", classId: "mage", elementId: "earth", subElementId: "brave", hp: 264, atk: 44, spd: 34, form: "humanoid", species: "djkoucho", skin: "#ffe3d0", hair: "#8a8a9a", primary: "#2a3a5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["校長の説教", 290, "earth"], d1: "長い説教の圧力で敵1体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", s2: ["朝礼の号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["学校の守り手", "毎ターン終了時、HPが60回復する。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_5_NAMES = ["ゲベ", "げべ", "ゲベ（でんぢゃらすじーさん）", "Gebe"];
export function b148_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "じーさんの相棒ゲベ", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 270, atk: 46, spd: 36, form: "humanoid", species: "djgebe", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#8a6a3a", secondary: "#2e7d32", accent: "#f4c92f", s1: ["ゲベの体当たり", 294, "earth"], d1: "大きな体当たりで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ゲベの雄叫び", 164, "battle"], d2: "雄叫びで敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["相棒の意地", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_6_NAMES = ["最強さん", "さいきょうさん", "サイキョウサン", "最強さん（でんぢゃらすじーさん）", "Saikyo-san"];
export function b148_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "自称最強の男", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 276, atk: 47, spd: 40, form: "humanoid", species: "djsaikyo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#1a1a22", accent: "#f4c92f", s1: ["最強パンチ", 296, "battle"], d1: "最強の拳で敵1体を近距離から打つ。HPが半分以上のとき威力296、半分以下になると威力235になる。", s2: ["最強の気迫", 166, "flame"], d2: "気迫の炎で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["最強の名乗り", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_7_NAMES = ["ちゃむらい", "チャムライ", "ちゃむらい（でんぢゃらすじーさん）", "Chamurai"];
export function b148_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さな侍ちゃむらい", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 254, atk: 44, spd: 48, form: "humanoid", species: "djchamurai", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a5a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["ちゃむらいの木刀", 290, "battle"], d1: "木刀の一閃で敵1体を近距離から斬る。20%の確率で相手を興奮状態にする。", s2: ["疾風の居合い", 162, "wind"], d2: "疾風の居合いで敵全体を近距離から斬る。20%の確率で相手を混乱状態にする。", ab: ["侍の心意気", "状態異常をかけるたびに、HPを60回復する。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_8_NAMES = ["ふとし", "フトシ", "ふとし（でんぢゃらすじーさん）", "Futoshi"];
export function b148_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太っちょのふとし", classId: "fighter", elementId: "earth", subElementId: "lovely", hp: 278, atk: 45, spd: 30, form: "humanoid", species: "djfutoshi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#f4c92f", secondary: "#2e7d32", accent: "#ff8fc7", s1: ["ふとしの押しつぶし", 294, "earth"], d1: "大きな体で敵1体を近距離から押しつぶす。20%の確率で相手を麻痺状態にする。", s2: ["おやつの分け合い", 0, "lovely"], d2: "味方全体のHPを120回復する。", ab: ["大食漢の蓄え", "毎ターン終了時、HPが70回復する。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_9_NAMES = ["りゅぬぁってゃ", "リュヌァッテャ", "りゅぬぁってゃ（でんぢゃらすじーさん）", "Ryunuattya"];
export function b148_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謎の言葉を話す少年", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 252, atk: 44, spd: 46, form: "humanoid", species: "djryunu", skin: "#ffe3d0", hair: "#5a3a8a", primary: "#7cc7ff", secondary: "#ffffff", accent: "#ff8fc7", s1: ["謎言語の呪文", 290, "psycho"], d1: "謎の言葉の波動で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["りゅぬぁってゃの歌", 162, "faker"], d2: "不思議な歌で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["通じない言葉", "状態異常の間、与えるダメージが1.5倍になる。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_10_NAMES = ["洋助", "ようすけ", "ヨウスケ", "洋助（でんぢゃらすじーさん）", "Yosuke Dangerous"];
export function b148_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クラスの洋助", classId: "fighter", elementId: "wind", subElementId: "brave", hp: 252, atk: 43, spd: 44, form: "humanoid", species: "djyosuke", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#2e7d32", secondary: "#ffffff", accent: "#f4c92f", s1: ["洋助のキック", 288, "wind"], d1: "元気なキックで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["洋助の応援", 0, "brave"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["クラスのムードメーカー", "味方のHPを回復すると、自分もその半分回復する。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_11_NAMES = ["ボンバー井上", "ぼんばーいのうえ", "ボンバーイノウエ", "ボンバー井上（でんぢゃらすじーさん）", "Bomber Inoue"];
export function b148_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆発大好きボンバー井上", classId: "mage", elementId: "flame", subElementId: "battle", hp: 266, atk: 46, spd: 39, form: "humanoid", species: "djbomber", skin: "#ffe3d0", hair: "#d92b3a", primary: "#1a1a22", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ボンバー爆弾", 294, "flame"], d1: "特製爆弾で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["一斉爆破", 166, "battle"], d2: "一斉爆破で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["爆発の美学", "HPが0になると、敵全体に170のダメージを与える。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_12_NAMES = ["キモイ", "きもい", "キモイ（でんぢゃらすじーさん）", "Kimoi"];
export function b148_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キモさ全開のキモイ", classId: "mage", elementId: "horror", subElementId: "dark", hp: 258, atk: 44, spd: 42, form: "humanoid", species: "djkimoi", skin: "#ffe3d0", hair: "#2e7d32", primary: "#5a3a8a", secondary: "#1a1a22", accent: "#7ed491", s1: ["キモイの迫り来る顔", 290, "horror"], d1: "迫り来る顔の圧力で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["キモさの波動", 164, "dark"], d2: "キモさの波動で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["直視できない", "敵カードがHPを回復するたびに、こうげきが1段階上がる。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_13_NAMES = ["火ダルマくん", "ひだるまくん", "ヒダルマクン", "火ダルマくん（でんぢゃらすじーさん）", "Hidaruma-kun"];
export function b148_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "燃え盛る火ダルマくん", classId: "mage", elementId: "flame", subElementId: "horror", hp: 260, atk: 45, spd: 41, form: "humanoid", species: "djhidaruma", skin: "#ffe3d0", hair: "#f5821f", primary: "#d92b3a", secondary: "#f4c92f", accent: "#1a1a22", s1: ["火ダルマアタック", 292, "flame"], d1: "燃え盛る体当たりで敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["炎の大車輪", 164, "horror"], d2: "炎の大車輪で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["燃え尽きない", "状態異常をかけるたびに、HPを60回復する。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_14_NAMES = ["神様（でんぢゃらすじーさん）", "かみさま（でんぢゃらすじーさん）", "でんぢゃらすじーさんの神様", "Kami Dangerous"];
export function b148_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "じーさんを見守る神様", classId: "mage", elementId: "light", subElementId: "lovely", hp: 274, atk: 46, spd: 36, form: "humanoid", species: "djkami", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["神様の天罰", 294, "light"], d1: "天罰の光で敵1体を遠距離から打つ。50%の確率で相手の能力アップを自分のものにする。クールタイム1。", s2: ["神様の恵み", 0, "lovely"], d2: "味方全体のHPを130回復する。", ab: ["天の見守り", "味方のHPを回復すると、自分もその半分回復する。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_15_NAMES = ["悪の組織のボス", "あくのそしきのぼす", "アクノソシキノボス", "悪の組織のボス（でんぢゃらすじーさん）", "Evil Boss Dangerous"];
export function b148_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪の組織を率いるボス", classId: "mage", elementId: "dark", subElementId: "horror", hp: 280, atk: 47, spd: 33, form: "humanoid", species: "djboss", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#5a1f2a", accent: "#d92b3a", s1: ["ボスの暗黒砲", 296, "dark"], d1: "暗黒の砲撃で敵1体を遠距離から打つ。この攻撃は相手の属性相性を無視する。20%の確率で相手を恐怖状態にする。", s2: ["悪の組織一斉攻撃", 166, "horror"], d2: "組織の一斉攻撃で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["悪のカリスマ", "このターンに敵カードが自分を倒すと、そのカードを道連れにする。LR・SPLRには効かない。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_16_NAMES = ["じーさんの父", "じーさんのちち", "ジーサンノチチ", "じーさんの父（でんぢゃらすじーさん）", "Jiisan Father"];
export function b148_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "じーさんの父", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 272, atk: 46, spd: 32, form: "humanoid", species: "djjiichichi", skin: "#ffe3d0", hair: "#ffffff", primary: "#6a5230", secondary: "#3a2a1a", accent: "#f4c92f", s1: ["父のげんこつ", 294, "earth"], d1: "父のげんこつで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["家訓の圧力", 164, "battle"], d2: "家訓の圧力で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["頑固一徹", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_17_NAMES = ["じーさんの母", "じーさんのまま", "ジーサンノハハ", "じーさんの母（でんぢゃらすじーさん）", "Jiisan Mother"];
export function b148_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "じーさんの母", classId: "mage", elementId: "lovely", subElementId: "earth", hp: 262, atk: 44, spd: 35, form: "humanoid", species: "djjiimama", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#ff8fc7", secondary: "#ffffff", accent: "#d92b3a", s1: ["母のお仕置き", 150, "lovely"], d1: "味方1人のHPを回復する。", s2: ["母の説教嵐", 164, "earth"], d2: "説教の嵐で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["母の愛情", "毎ターン終了時、HPが60回復する。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_18_NAMES = ["孫の父", "まごのちち", "マゴノチチ", "孫の父（でんぢゃらすじーさん）", "Mago Father"];
export function b148_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "孫の父", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 264, atk: 45, spd: 38, form: "humanoid", species: "djmagochichi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a5a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["父の仕事帰りパンチ", 292, "battle"], d1: "仕事帰りの拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["家族を守る号令", 0, "earth"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["一家の大黒柱", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B148_19_NAMES = ["孫の母", "まごのはは", "マゴノハハ", "孫の母（でんぢゃらすじーさん）", "Mago Mother"];
export function b148_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "孫の母", classId: "mage", elementId: "lovely", subElementId: "wind", hp: 256, atk: 43, spd: 40, form: "humanoid", species: "djmagomama", skin: "#ffe3d0", hair: "#6a4230", primary: "#7cc7ff", secondary: "#ffffff", accent: "#ff8fc7", s1: ["母の手料理", 160, "lovely"], d1: "味方1人のHPを回復する。", s2: ["洗濯物の風", 162, "wind"], d2: "洗濯物を干す風で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["家族の太陽", "味方のHPを回復すると、自分もその半分回復する。でんぢゃらすじーさんの日常：自分以外の絶体絶命でんぢゃらすじーさんの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH148_CARDS: [string[], (name: string) => GeneratedCard][] = [[B148_0_NAMES, b148_0Card], [B148_1_NAMES, b148_1Card], [B148_2_NAMES, b148_2Card], [B148_3_NAMES, b148_3Card], [B148_4_NAMES, b148_4Card], [B148_5_NAMES, b148_5Card], [B148_6_NAMES, b148_6Card], [B148_7_NAMES, b148_7Card], [B148_8_NAMES, b148_8Card], [B148_9_NAMES, b148_9Card], [B148_10_NAMES, b148_10Card], [B148_11_NAMES, b148_11Card], [B148_12_NAMES, b148_12Card], [B148_13_NAMES, b148_13Card], [B148_14_NAMES, b148_14Card], [B148_15_NAMES, b148_15Card], [B148_16_NAMES, b148_16Card], [B148_17_NAMES, b148_17Card], [B148_18_NAMES, b148_18Card], [B148_19_NAMES, b148_19Card]];
export function batch148Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH148_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
