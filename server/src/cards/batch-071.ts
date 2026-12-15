// @ts-nocheck
// バッチ71: 逆転裁判残り12＋すばらしきこのせかい先頭8。
// カードデータ（作品別ファイル。旧 generate.ts L17074-L17165）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ71: 逆転裁判残り12＋すばらしきこのせかい先頭8。
// バランは或真敷バラン、ドビンボーはベンジャミン・ドビンボー
// として登録（裸名は collisions.ts で候補選択）。
export const AAJUDGE_NAMES = ["裁判長", "さいばんちょう", "サイバンチョウ", "サイバンチョ", "裁判長（逆転裁判）", "逆転裁判の裁判長", "Judge"];
export function aajudgeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "法廷の裁き手", classId: "mage", elementId: "brave", subElementId: "light", hp: 272, atk: 38, spd: 30, form: "humanoid", species: "aajudge", skin: "#ffe0d0", hair: "#ffffff", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["裁判長の木槌", 248, "brave"], d1: "木槌の一打で敵1体を遠距離から圧倒する。20%の確率で相手を恐怖状態にする。", s2: ["裁判長の判決号令", 0, "light"], d2: "判決の号令で味方全体のこうげきを1段階アップさせる。", ab: ["裁判長の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AABARAN_NAMES = ["或真敷バラン", "あるまじきばらん", "アルマジキバラン", "或真敷バラン（逆転裁判）", "逆転裁判の或真敷バラン", "Valant Gramarye"];
export function aabaranCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "有真敷一座の魔術師", classId: "mage", elementId: "faker", subElementId: "dark", hp: 252, atk: 38, spd: 42, form: "humanoid", species: "aabaran", skin: "#ffe0d0", hair: "#e8c85a", primary: "#5a2a7a", secondary: "#f4c92f", accent: "#d92b3a", s1: ["バランのマジック", 244, "faker"], d1: "舞台マジックで敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["バランの帽子嵐", 186, "dark"], d2: "帽子とカードの嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["バランの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AARAYFA_NAMES = ["レイファ・パドマ・クライン", "レイファパドマクライン", "れいふぁ・ぱどま・くらいん", "れいふぁぱどまくらいん", "レイファ", "れいふぁ", "レイファ・パドマ・クライン（逆転裁判）", "逆転裁判のレイファ・パドマ・クライン", "Rayfa Padma Khura'in"];
export function aarayfaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クライン王国の巫女", classId: "priest", elementId: "psycho", subElementId: "lovely", hp: 248, atk: 37, spd: 43, form: "humanoid", species: "aarayfa", skin: "#ffe0d0", hair: "#23232e", primary: "#f4a8c8", secondary: "#5a2a7a", accent: "#2a9d5a", s1: ["レイファの霊媒ビジョン", 242, "psycho"], d1: "霊媒ビジョンで敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["レイファの手当て", 176, "psycho"], d2: "手当てで味方1体のHPを回復する。", ab: ["レイファの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AANAYUTA_NAMES = ["ナユタ・サードマディ", "ナユタサードマディ", "なゆた・さーどまでぃ", "なゆたさーどまでぃ", "ナユタ", "なゆた", "ナユタ・サードマディ（逆転裁判）", "逆転裁判のナユタ・サードマディ", "Nahyuta Sahdmadhi"];
export function aanayutaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "僧侶検事", classId: "priest", elementId: "light", subElementId: "psycho", hp: 262, atk: 39, spd: 38, form: "humanoid", species: "aanayuta", skin: "#ffe0d0", hair: "#c9b8e8", primary: "#ffffff", secondary: "#f4c92f", accent: "#5a2a7a", s1: ["ナユタのカルマ", 250, "light"], d1: "カルマの裁きで敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を封印状態にする。", s2: ["ナユタの祈り嵐", 188, "psycho"], d2: "祈りの嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["ナユタの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAASOGI_NAMES = ["亜双義一真", "あそうぎかずま", "アソウギカズマ", "あそうぎ かずま", "亜双義", "あそうぎ", "亜双義一真（大逆転裁判）", "大逆転裁判の亜双義一真", "亜双義一真（逆転裁判）", "Kazuma Asogi"];
export function aaasogiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狩魔を帯びし留学生", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 260, atk: 40, spd: 42, form: "humanoid", species: "aaasogi", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#26355e", accent: "#d92b3a", s1: ["亜双義の狩魔斬り", 250, "battle"], d1: "刀・狩魔の一閃で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。", s2: ["亜双義の剣風嵐", 188, "wind"], d2: "剣風の嵐で敵全体を遠距離から薙ぎ払う。20%の確率で相手を混乱状態にする。", ab: ["亜双義の急所", "剣の勘でクリティカル率が30%になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AASUSATO_NAMES = ["御琴羽寿沙都", "みことばすさと", "ミコトバスサト", "みことば すさと", "寿沙都", "すさと", "御琴羽寿沙都（大逆転裁判）", "大逆転裁判の御琴羽寿沙都", "Susato Mikotoba"];
export function aasusatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "法務助士の少女", classId: "hero", elementId: "lovely", subElementId: "brave", hp: 250, atk: 37, spd: 40, form: "humanoid", species: "aasusato", skin: "#ffe0d0", hair: "#5a4028", primary: "#f4a8c8", secondary: "#5a2a7a", accent: "#ffffff", s1: ["寿沙都の巴投げ", 244, "lovely"], d1: "巴投げで敵1体を近距離から投げ飛ばす。20%の確率で相手を麻痺状態にする。", s2: ["寿沙都の手当て", 176, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["寿沙都の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAHOLMES_NAMES = ["シャーロック・ホームズ（大逆転裁判）", "シャーロックホームズ（大逆転裁判）", "しゃーろっく・ほーむず（だいぎゃくてんさいばん）", "しゃーろっくほーむず（だいぎゃくてんさいばん）", "大逆転裁判のシャーロック・ホームズ", "大逆転裁判のシャーロックホームズ", "シャーロック・ホームズ（逆転裁判）", "Herlock Sholmes"];
export function aaholmesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "名探偵ホームズ", classId: "mage", elementId: "faker", subElementId: "psycho", hp: 258, atk: 38, spd: 44, form: "humanoid", species: "aaholmes", skin: "#ffe0d0", hair: "#e8c85a", primary: "#c9a86a", secondary: "#8a5a3a", accent: "#2a9d5a", s1: ["ホームズの推理劇場", 246, "faker"], d1: "推理劇場で敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["ホームズの実験嵐", 188, "psycho"], d2: "実験道具の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["ホームズの先手", "常に先手で攻撃する。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAIRIS_NAMES = ["アイリス・ワトソン", "アイリスワトソン", "あいりす・わとそん", "あいりすわとそん", "アイリス・ワトソン（大逆転裁判）", "大逆転裁判のアイリス・ワトソン", "Iris Wilson"];
export function aairisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才少女作家", classId: "priest", elementId: "lovely", subElementId: "water", hp: 244, atk: 35, spd: 42, form: "humanoid", species: "aairis", skin: "#ffe0d0", hair: "#f4a8c8", primary: "#2a9d5a", secondary: "#ffffff", accent: "#f4a8c8", s1: ["アイリスの紅茶", 240, "lovely"], d1: "特製紅茶で敵1体を遠距離から圧倒する。20%の確率で相手を興奮状態にする。", s2: ["アイリスの微笑み", 158, "lovely"], d2: "微笑みで味方全体のHPを回復する。", ab: ["アイリスの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAVANZIEKS_NAMES = ["バロック・バンジークス", "バロックバンジークス", "ばろっく・ばんじーくす", "ばろっくばんじーくす", "バンジークス", "ばんじーくす", "バロック・バンジークス（大逆転裁判）", "大逆転裁判のバロック・バンジークス", "Barok van Zieks"];
export function aavanzieksCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死神検事", classId: "swordsman", elementId: "dark", subElementId: "brave", hp: 268, atk: 40, spd: 36, form: "humanoid", species: "aavanzieks", skin: "#ffe0d0", hair: "#c9c9d4", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["バンジークスの聖杯投げ", 252, "dark"], d1: "聖杯を投げて敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["バンジークスの剣嵐", 190, "brave"], d2: "剣の嵐で敵全体を遠距離から薙ぎ払う。20%の確率で相手を恐怖状態にする。", ab: ["バンジークスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAGINA_NAMES = ["ジーナ・レストレード", "ジーナレストレード", "じーな・れすとれーど", "じーなれすとれーど", "ジーナ・レストレード（大逆転裁判）", "大逆転裁判のジーナ・レストレード", "Gina Lestrade"];
export function aaginaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロンドンの刑事", classId: "hero", elementId: "wind", subElementId: "battle", hp: 248, atk: 37, spd: 43, form: "humanoid", species: "aagina", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#2a9d5a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ジーナのスリ技", 242, "wind"], d1: "スリの技で敵1体を近距離から翻弄する。20%の確率で相手を混乱状態にする。", s2: ["ジーナの手当て", 176, "wind"], d2: "手当てで味方1体のHPを回復する。", ab: ["ジーナの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AADOBINBO_NAMES = ["ベンジャミン・ドビンボー", "ベンジャミンドビンボー", "べんじゃみん・どびんぼー", "べんじゃみんどびんぼー", "ドビンボー", "どびんぼー", "ドビンボー博士", "どびんぼーはかせ", "ベンジャミン・ドビンボー（大逆転裁判）", "大逆転裁判のドビンボー", "Benjamin Dobinbough"];
export function aadobinboCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "超電気式の科学者", classId: "mage", elementId: "thunder", subElementId: "metal", hp: 256, atk: 38, spd: 35, form: "humanoid", species: "aadobinbo", skin: "#ffe0d0", hair: "#e8c85a", primary: "#8a5a3a", secondary: "#57b7e8", accent: "#f4c92f", s1: ["ドビンボーの瞬間移動装置", 248, "thunder"], d1: "瞬間移動装置の電撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ドビンボーの電撃嵐", 188, "metal"], d2: "電撃の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ドビンボーの吸収", "与えたダメージの25%分、自分のHPを回復する。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAGALACTICA_NAMES = ["マキシミリアン・ギャラクティカ", "マキシミリアンギャラクティカ", "まきしみりあん・ぎゃらくてぃか", "まきしみりあんぎゃらくてぃか", "ギャラクティカ", "ぎゃらくてぃか", "マキシミリアン・ギャラクティカ（逆転裁判）", "逆転裁判のマキシミリアン・ギャラクティカ", "Maximillion Galactica"];
export function aagalacticaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙の魔術師", classId: "mage", elementId: "faker", subElementId: "light", hp: 254, atk: 38, spd: 41, form: "humanoid", species: "aagalactica", skin: "#ffe0d0", hair: "#e8c85a", primary: "#5a2a7a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ギャラクティカのマジック", 246, "faker"], d1: "宇宙のマジックで敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["ギャラクティカの星屑嵐", 188, "light"], d2: "星屑の嵐で敵全体を遠距離から包む。20%の確率で相手を興奮状態にする。", ab: ["ギャラクティカの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWENEKU_NAMES = ["ネク", "ねく", "桜庭音操", "さくらばねく", "ネク（すばらしきこのせかい）", "すばらしきこのせかいのネク", "すばせかのネク", "Neku Sakuraba", "Neku"];
export function twenekuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヘッドホンの少年", classId: "hero", elementId: "psycho", subElementId: "thunder", hp: 262, atk: 39, spd: 42, form: "humanoid", species: "tweneku", skin: "#ffe0d0", hair: "#e8862a", primary: "#26355e", secondary: "#5a2a7a", accent: "#f4c92f", s1: ["ネクのサイキック", 250, "psycho"], d1: "サイキックで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ネクのバッジ嵐", 188, "thunder"], d2: "バッジの嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ネクの絆", "味方全員が立っている間、こうげきが1.2倍になる。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWESHIKI_NAMES = ["シキ", "しき", "美咲四季", "みさきしき", "シキ（すばらしきこのせかい）", "すばらしきこのせかいのシキ", "すばせかのシキ", "Shiki Misaki"];
export function tweshikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミスターニャンの相棒", classId: "priest", elementId: "lovely", subElementId: "leaf", hp: 250, atk: 37, spd: 40, form: "humanoid", species: "tweshiki", skin: "#ffe0d0", hair: "#8a3a2a", primary: "#d92b3a", secondary: "#2a9d5a", accent: "#8a5a3a", s1: ["シキのミスターニャン", 244, "lovely"], d1: "ミスターニャンの一撃で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["シキの手当て", 176, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["シキの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWEBEAT_NAMES = ["ビイト", "びいと", "尾藤大輔", "びとうだいすけ", "ビイト（すばらしきこのせかい）", "すばらしきこのせかいのビイト", "すばせかのビイト", "Beat", "Daisukenojo Bito"];
export function twebeatCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スケボーの熱血漢", classId: "hero", elementId: "battle", subElementId: "flame", hp: 266, atk: 40, spd: 40, form: "humanoid", species: "twebeat", skin: "#ffe0d0", hair: "#e8c85a", primary: "#ffffff", secondary: "#f4c92f", accent: "#23232e", s1: ["ビイトのスケボー突進", 250, "battle"], d1: "スケボー突進で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ビイトの号令", 0, "flame"], d2: "熱血の号令で味方全体のこうげきを1段階アップさせる。", ab: ["ビイトの執念", "ダメージを受けるたび、こうげきが1段階アップする。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWEYOSHUA_NAMES = ["ヨシュア（すばらしきこのせかい）", "よしゅあ（すばらしきこのせかい）", "ヨシュア（すばせか）", "すばらしきこのせかいのヨシュア", "すばせかのヨシュア", "桐生義弥", "きりゅうよしや", "Yoshiya Kiryu", "Joshua (TWEWY)"];
export function tweyoshuaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謎の少年", classId: "mage", elementId: "light", subElementId: "psycho", hp: 258, atk: 39, spd: 43, form: "humanoid", species: "tweyoshua", skin: "#ffe0d0", hair: "#d8c9a8", primary: "#c9c9d4", secondary: "#5a5a72", accent: "#9a5cf0", s1: ["ヨシュアの光弾", 248, "light"], d1: "光弾で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["ヨシュアの天使嵐", 188, "psycho"], d2: "天使の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["ヨシュアの先手", "常に先手で攻撃する。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWERHYME_NAMES = ["ライム（すばらしきこのせかい）", "らいむ（すばらしきこのせかい）", "ライム（すばせか）", "すばらしきこのせかいのライム", "すばせかのライム", "尾藤ライム", "びとうらいむ", "Rhyme", "Raimu Bito"];
export function twerhymeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夢を追う少女", classId: "priest", elementId: "wind", subElementId: "lovely", hp: 244, atk: 35, spd: 44, form: "humanoid", species: "twerhyme", skin: "#ffe0d0", hair: "#e8c85a", primary: "#e8862a", secondary: "#23232e", accent: "#f4c92f", s1: ["ライムの夢想", 240, "wind"], d1: "夢想の力で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ライムの微笑み", 158, "wind"], d2: "微笑みで味方全体のHPを回復する。", ab: ["ライムの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWEHANEKOMA_NAMES = ["ハネコマ", "はねこま", "羽狛大介", "はねこまだいすけ", "ハネコマ（すばらしきこのせかい）", "すばらしきこのせかいのハネコマ", "すばせかのハネコマ", "Sanae Hanekoma", "Hanekoma"];
export function twehanekomaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ワイルドキャットの店主", classId: "hero", elementId: "earth", subElementId: "dark", hp: 264, atk: 38, spd: 36, form: "humanoid", species: "twehanekoma", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#8a5a3a", accent: "#57b7e8", s1: ["ハネコマのコーヒー", 246, "earth"], d1: "特製コーヒーで敵1体を遠距離から圧倒する。20%の確率で相手をやけど状態にする。", s2: ["ハネコマのグラフィティ嵐", 188, "dark"], d2: "グラフィティの嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["ハネコマの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWEMINAMIMOTO_NAMES = ["ミナミモト", "みなみもと", "南師猩", "みなみもとしょう", "ミナミモト（すばらしきこのせかい）", "すばらしきこのせかいのミナミモト", "すばせかのミナミモト", "Sho Minamimoto", "Minamimoto"];
export function tweminamimotoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "数学の死神", classId: "mage", elementId: "dark", subElementId: "metal", hp: 270, atk: 40, spd: 38, form: "humanoid", species: "tweminamimoto", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#9a5cf0", s1: ["ミナミモトのタブー", 252, "dark"], d1: "タブーの力で敵1体を近距離から打つ。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["ミナミモトの数式嵐", 190, "metal"], d2: "数式の嵐で敵全体を遠距離から包む。20%の確率で相手を封印状態にする。", ab: ["ミナミモトの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWEKARIYA_NAMES = ["カリヤ", "かりや", "狩谷拘輝", "かりやこうき", "カリヤ（すばらしきこのせかい）", "すばらしきこのせかいのカリヤ", "すばせかのカリヤ", "Koki Kariya", "Kariya"];
export function twekariyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "棒付きキャンディの死神", classId: "assassin", elementId: "faker", subElementId: "wind", hp: 254, atk: 38, spd: 42, form: "humanoid", species: "twekariya", skin: "#ffe0d0", hair: "#e8862a", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["カリヤのキャンディ", 244, "faker"], d1: "キャンディの技で敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["カリヤの影嵐", 186, "wind"], d2: "影の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["カリヤの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH71_CARDS: [string[], (name: string) => GeneratedCard][] = [[AAJUDGE_NAMES, aajudgeCard], [AABARAN_NAMES, aabaranCard], [AARAYFA_NAMES, aarayfaCard], [AANAYUTA_NAMES, aanayutaCard], [AAASOGI_NAMES, aaasogiCard], [AASUSATO_NAMES, aasusatoCard], [AAHOLMES_NAMES, aaholmesCard], [AAIRIS_NAMES, aairisCard], [AAVANZIEKS_NAMES, aavanzieksCard], [AAGINA_NAMES, aaginaCard], [AADOBINBO_NAMES, aadobinboCard], [AAGALACTICA_NAMES, aagalacticaCard], [TWENEKU_NAMES, twenekuCard], [TWESHIKI_NAMES, tweshikiCard], [TWEBEAT_NAMES, twebeatCard], [TWEYOSHUA_NAMES, tweyoshuaCard], [TWERHYME_NAMES, twerhymeCard], [TWEHANEKOMA_NAMES, twehanekomaCard], [TWEMINAMIMOTO_NAMES, tweminamimotoCard], [TWEKARIYA_NAMES, twekariyaCard]];
export function batch71Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH71_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
