// @ts-nocheck
// バッチ76: SPY×FAMILY残り10＋逃げ上手の若君10。ロイド・アーニャ・ヨル・ボンド・ユーリ・フィオナ・フランキー・ヘンリー・ベッキー・ダミアン・ドノバン・メリンダ・シルヴィア等は追加済みのため飛ばし、SPY残りと逃げ若を繰り上げて20枚。ユーイン・アッジは正式名ユーイン・エッジバーグの別名として召喚可。
// カードデータ（作品別ファイル。旧 generate.ts L17497-L18696）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ76: SPY×FAMILY残り10＋逃げ上手の若君10。ロイド・アーニャ・ヨル・ボンド・ユーリ・フィオナ・フランキー・ヘンリー・ベッキー・ダミアン・ドノバン・メリンダ・シルヴィア等は追加済みのため飛ばし、SPY残りと逃げ若を繰り上げて20枚。ユーイン・アッジは正式名ユーイン・エッジバーグの別名として召喚可。
export const SFEMILE_NAMES = ["エミール・エルマン", "えみーる・えるまん", "エミールエルマン", "えみーるえるまん", "エミール・エルマン（スパイファミリー）", "SPY×FAMILYのエミール・エルマン", "スパイファミリーのエミール・エルマン", "Emile Elman"];
export function sfemileCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ダミアンの取り巻き", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 248, atk: 36, spd: 38, form: "humanoid", species: "sfemile", skin: "#ffe0d0", hair: "#b07a4f", primary: "#23232e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["エミールの取り巻き突進", 244, "lovely"], d1: "取り巻きの勢いで敵1体に近距離から突進する。20%の確率で相手を興奮状態にする。", s2: ["エミールのお菓子分け", 158, "lovely"], d2: "お菓子を分け合い、味方全体のHPを回復する。", ab: ["エミールの絆", "味方全員が立っている間、こうげきが1.2倍になる。家族の共鳴：自分以外のSPY×FAMILYの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SFEWEN_NAMES = ["ユーイン・エッジバーグ", "ゆーいん・えっじばーぐ", "ユーインエッジバーグ", "ゆーいんえっじばーぐ", "ユーイン・アッジ", "ゆーいん・あっじ", "ユーインアッジ", "ユーイン", "ゆーいん", "ユーイン・エッジバーグ（スパイファミリー）", "SPY×FAMILYのユーイン・エッジバーグ", "Ewen Egeburg"];
export function sfewenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙飛行士を目指す取り巻き", classId: "hero", elementId: "wind", subElementId: "faker", hp: 246, atk: 36, spd: 42, form: "humanoid", species: "sfewen", skin: "#ffe0d0", hair: "#e8d28a", primary: "#23232e", secondary: "#f4c92f", accent: "#57b7e8", s1: ["ユーインのロケット突進", 246, "wind"], d1: "ロケットのような勢いで敵1体に近距離から突進する。20%の確率で相手を麻痺状態にする。", s2: ["ユーインの号令", 0, "wind"], d2: "取り巻きの号令で味方全体のこうげきを1段階アップさせる。", ab: ["ユーインの先手", "常に先手で攻撃する。家族の共鳴：自分以外のSPY×FAMILYの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SFGEORGE_NAMES = ["ジョージ・グルーマン", "じょーじ・ぐるーまん", "ジョージグルーマン", "じょーじぐるーまん", "ジョージ・グルーマン（スパイファミリー）", "SPY×FAMILYのジョージ・グルーマン", "George Glooman"];
export function sfgeorgeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "グルーマン製薬の御曹司", classId: "mage", elementId: "horror", subElementId: "faker", hp: 250, atk: 37, spd: 36, form: "humanoid", species: "sfgeorge", skin: "#ffe0d0", hair: "#3a2415", primary: "#23232e", secondary: "#f4c92f", accent: "#2a9d5a", s1: ["ジョージの絶望演技", 246, "horror"], d1: "絶望の演技で敵1体を遠距離から怯えさせる。20%の確率で相手を恐怖状態にする。", s2: ["ジョージの悲劇嵐", 188, "horror"], d2: "悲劇の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["ジョージの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。家族の共鳴：自分以外のSPY×FAMILYの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SFMARTHA_NAMES = ["マーサ・マリオット", "まーさ・まりおっと", "マーサマリオット", "まーさまりおっと", "マーサ", "まーさ", "マーサ・マリオット（スパイファミリー）", "SPY×FAMILYのマーサ・マリオット", "Martha Marriott"];
export function sfmarthaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブラックベル家の執事", classId: "knight", elementId: "battle", subElementId: "light", hp: 266, atk: 39, spd: 34, form: "humanoid", species: "sfmartha", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["マーサの執事拳", 250, "battle"], d1: "元軍人の執事の拳で敵1体を近距離から打つ。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["マーサの紅茶", 158, "light"], d2: "淹れたての紅茶で味方全体のHPを回復する。", ab: ["マーサの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。家族の共鳴：自分以外のSPY×FAMILYの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SFDEMETRIUS_NAMES = ["デミトリアス・デズモンド", "でみとりあす・でずもんど", "デミトリアスデズモンド", "でみとりあすでずもんど", "デミトリアス", "でみとりあす", "デミトリアス・デズモンド（スパイファミリー）", "SPY×FAMILYのデミトリアス・デズモンド", "Demetrius Desmond"];
export function sfdemetriusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "皇帝の学徒", classId: "hero", elementId: "dark", subElementId: "faker", hp: 262, atk: 39, spd: 38, form: "humanoid", species: "sfdemetrius", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#f4c92f", accent: "#9a5cf0", s1: ["デミトリアスの眼光", 248, "dark"], d1: "皇帝の学徒の眼光で敵1体を遠距離から睨む。20%の確率で相手を恐怖状態にする。", s2: ["デミトリアスの号令", 0, "faker"], d2: "長男の号令で味方全体のこうげきを1段階アップさせる。", ab: ["デミトリアスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。家族の共鳴：自分以外のSPY×FAMILYの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SFMATTHEW_NAMES = ["マシュー・マクマホン", "ましゅー・まくまほん", "マシューマクマホン", "ましゅーまくまほん", "マシュー", "ましゅー", "マシュー・マクマホン（スパイファミリー）", "SPY×FAMILYのマシュー・マクマホン", "Matthew McMahon"];
export function sfmatthewCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガーデンの部長", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 268, atk: 40, spd: 40, form: "humanoid", species: "sfmatthew", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["マシューの剪定鋏", 252, "dark"], d1: "剪定鋏の一閃で敵1体を近距離から斬る。使用後は1ターン休む。20%の確率で相手を呪い状態にする。", s2: ["マシューの薔薇嵐", 188, "battle"], d2: "薔薇の棘の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["マシューの急所", "勘でクリティカル率が30%になる。家族の共鳴：自分以外のSPY×FAMILYの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SFBILLY_NAMES = ["ビリー・スクワイア", "びりー・すくわいあ", "ビリースクワイア", "びりーすくわいあ", "ビリー・スクワイア（スパイファミリー）", "SPY×FAMILYのビリー・スクワイア", "Billy Squire"];
export function sfbillyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤いサーカスのリーダー", classId: "hero", elementId: "flame", subElementId: "dark", hp: 264, atk: 39, spd: 37, form: "humanoid", species: "sfbilly", skin: "#ffe0d0", hair: "#c9a86a", primary: "#7a2a2a", secondary: "#23232e", accent: "#d92b3a", s1: ["ビリーの演説", 248, "flame"], d1: "熱い演説で敵1体を遠距離から煽る。20%の確率で相手を興奮状態にする。", s2: ["ビリーのサーカス嵐", 188, "dark"], d2: "赤いサーカスの嵐で敵全体を遠距離から包む。20%の確率で相手を恐怖状態にする。", ab: ["ビリーの執念", "ダメージを受けるたび、こうげきが1段階アップする。家族の共鳴：自分以外のSPY×FAMILYの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SFKEITH_NAMES = ["キース・ケプラー", "きーす・けぷらー", "キースケプラー", "きーすけぷらー", "キース・ケプラー（スパイファミリー）", "SPY×FAMILYのキース・ケプラー", "Keith Kepler"];
export function sfkeithCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "学生グループのリーダー", classId: "mage", elementId: "thunder", subElementId: "faker", hp: 254, atk: 38, spd: 41, form: "humanoid", species: "sfkeith", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#5a5a72", accent: "#f4c92f", s1: ["キースの遠隔装置", 248, "thunder"], d1: "遠隔装置の電撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["キースの号令", 0, "faker"], d2: "リーダーの号令で味方全体のこうげきを1段階アップさせる。", ab: ["キースの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。家族の共鳴：自分以外のSPY×FAMILYの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SFJEEVES_NAMES = ["デズモンド家の執事", "でずもんどけのしつじ", "デズモンド家執事", "ジェブス", "じぇぶす", "デズモンド家の執事（スパイファミリー）", "SPY×FAMILYのデズモンド家の執事", "Jeeves"];
export function sfjeevesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "デズモンド家に仕える執事", classId: "priest", elementId: "light", subElementId: "faker", hp: 256, atk: 37, spd: 35, form: "humanoid", species: "sfjeeves", skin: "#ffe0d0", hair: "#3a3a4a", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["ジェブスの銀盆", 244, "light"], d1: "銀盆の一打で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ジェブスの手当て", 176, "light"], d2: "丁寧な手当てで味方1体のHPを回復する。", ab: ["ジェブスの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。家族の共鳴：自分以外のSPY×FAMILYの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SFSHARON_NAMES = ["シャロン（スパイファミリー）", "しゃろん（すぱいふぁみりー）", "SPY×FAMILYのシャロン", "スパイファミリーのシャロン", "Sharon (Spy Family)"];
export function sfsharonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヨルの同僚", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 248, atk: 36, spd: 39, form: "humanoid", species: "sfsharon", skin: "#ffe0d0", hair: "#23232e", primary: "#2a9d8f", secondary: "#ffffff", accent: "#f4a8c8", s1: ["シャロンの噂話", 244, "normal"], d1: "市役所の噂話で敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["シャロンの手当て", 176, "lovely"], d2: "同僚への手当てで味方1体のHPを回復する。", ab: ["シャロンの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。家族の共鳴：自分以外のSPY×FAMILYの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWTOKIYUKI_NAMES = ["北条時行", "ほうじょうときゆき", "ホウジョウトキユキ", "時行", "ときゆき", "北条時行（逃げ上手の若君）", "逃げ上手の若君の北条時行", "Hojo Tokiyuki"];
export function nwtokiyukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天下一逃げ上手な若君", classId: "hero", elementId: "wind", subElementId: "brave", hp: 252, atk: 37, spd: 48, form: "humanoid", species: "nwtokiyuki", skin: "#ffe0d0", hair: "#23232e", primary: "#7ac74f", secondary: "#ffffff", accent: "#d92b3a", s1: ["時行の逃げ足", 246, "wind"], d1: "天下一の逃げ足で敵1体を近距離から翻弄する。20%の確率で相手を混乱状態にする。", s2: ["時行の号令", 0, "brave"], d2: "若君の号令で味方全体のこうげきを1段階アップさせる。", ab: ["時行の先手", "常に先手で攻撃する。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWYORISHIGE_NAMES = ["諏訪頼重", "すわよりしげ", "スワヨリシゲ", "頼重", "よりしげ", "諏訪頼重（逃げ上手の若君）", "逃げ上手の若君の諏訪頼重", "Suwa Yorishige"];
export function nwyorishigeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "現人神の神官", classId: "priest", elementId: "psycho", subElementId: "light", hp: 264, atk: 39, spd: 40, form: "humanoid", species: "nwyorishige", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#ffffff", secondary: "#5a2a7a", accent: "#f4c92f", s1: ["頼重の未来視", 250, "psycho"], d1: "未来視の神力で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を幻状態にする。", s2: ["頼重の神託嵐", 188, "light"], d2: "神託の嵐で敵全体を遠距離から包む。20%の確率で相手を興奮状態にする。", ab: ["頼重の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWSHIZUKU_NAMES = ["雫（逃げ上手の若君）", "しずく（にげじょうずのわかぎみ）", "逃げ上手の若君の雫", "Shizuku (The Elusive Samurai)"];
export function nwshizukuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "逃若党の執事巫女", classId: "priest", elementId: "light", subElementId: "water", hp: 250, atk: 37, spd: 42, form: "humanoid", species: "nwshizuku", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["雫の神楽鈴", 246, "light"], d1: "神楽鈴の音で敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["雫の微笑み", 158, "water"], d2: "巫女の微笑みで味方全体のHPを回復する。", ab: ["雫の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWKOJIRO_NAMES = ["弧次郎", "こじろう", "コジロウ", "弧次郎（逃げ上手の若君）", "逃げ上手の若君の弧次郎", "Kojiro (The Elusive Samurai)"];
export function nwkojiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣の天才少年", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 254, atk: 39, spd: 44, form: "humanoid", species: "nwkojiro", skin: "#ffe0d0", hair: "#b07a4f", primary: "#2a6fd9", secondary: "#ffffff", accent: "#f4c92f", s1: ["弧次郎の剣閃", 250, "battle"], d1: "天才の剣閃で敵1体を近距離から斬る。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["弧次郎の剣風嵐", 188, "wind"], d2: "剣風の嵐で敵全体を遠距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["弧次郎の急所", "勘でクリティカル率が30%になる。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWAYAKO_NAMES = ["亜也子", "あやこ", "アヤコ", "亜也子（逃げ上手の若君）", "逃げ上手の若君の亜也子", "Ayako"];
export function nwayakoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怪力の女武者", classId: "knight", elementId: "battle", subElementId: "earth", hp: 270, atk: 40, spd: 38, form: "humanoid", species: "nwayako", skin: "#ffe0d0", hair: "#23232e", primary: "#f4a8c8", secondary: "#ffffff", accent: "#d92b3a", s1: ["亜也子の薙刀", 252, "battle"], d1: "怪力の薙刀で敵1体を近距離から薙ぐ。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["亜也子の猪突嵐", 188, "earth"], d2: "猪突の嵐で敵全体を近距離から薙ぎ倒す。20%の確率で相手を混乱状態にする。", ab: ["亜也子の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWGENBA_NAMES = ["風間玄蕃", "かざまげんば", "カザマゲンバ", "玄蕃", "げんば", "風間玄蕃（逃げ上手の若君）", "逃げ上手の若君の風間玄蕃", "Kazama Genba"];
export function nwgenbaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盗賊の少年", classId: "assassin", elementId: "faker", subElementId: "wind", hp: 248, atk: 37, spd: 47, form: "humanoid", species: "nwgenba", skin: "#ffe0d0", hair: "#23232e", primary: "#2a7a4a", secondary: "#23232e", accent: "#f4c92f", s1: ["玄蕃の盗み技", 246, "faker"], d1: "盗賊の身のこなしで敵1体を近距離から翻弄する。20%の確率で相手を混乱状態にする。", s2: ["玄蕃の煙幕嵐", 188, "wind"], d2: "煙幕の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["玄蕃の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。攻撃を回避されると、こうげきが3段階上がる。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWFUBUKI_NAMES = ["吹雪（逃げ上手の若君）", "ふぶき（にげじょうずのわかぎみ）", "逃げ上手の若君の吹雪", "Fubuki (The Elusive Samurai)"];
export function nwfubukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "逃若党の軍師", classId: "mage", elementId: "ice", subElementId: "psycho", hp: 256, atk: 38, spd: 40, form: "humanoid", species: "nwfubuki", skin: "#ffe0d0", hair: "#e8eef5", primary: "#57b7e8", secondary: "#ffffff", accent: "#9a5cf0", s1: ["吹雪の策謀", 248, "ice"], d1: "軍師の策謀で敵1体を遠距離から凍らせる。20%の確率で相手を凍結状態にする。", s2: ["吹雪の号令", 0, "psycho"], d2: "軍師の号令で味方全体のこうげきを1段階アップさせる。", ab: ["吹雪の軍師の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWTOKITSUGU_NAMES = ["諏訪時継", "すわときつぐ", "スワトキツグ", "時継", "ときつぐ", "諏訪時継（逃げ上手の若君）", "逃げ上手の若君の諏訪時継", "Suwa Tokitsugu"];
export function nwtokitsuguCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盲目の剣の達人", classId: "swordsman", elementId: "dark", subElementId: "wind", hp: 260, atk: 39, spd: 42, form: "humanoid", species: "nwtokitsugu", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#57b7e8", s1: ["時継の居合", 250, "dark"], d1: "盲目の居合で敵1体を近距離から斬る。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["時継の剣風嵐", 188, "wind"], d2: "剣風の嵐で敵全体を遠距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["時継の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWTAKATOKI_NAMES = ["北条高時", "ほうじょうたかとき", "ホウジョウタカトキ", "高時", "たかとき", "北条高時（逃げ上手の若君）", "逃げ上手の若君の北条高時", "Hojo Takatoki"];
export function nwtakatokiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鎌倉幕府最後の執権", classId: "hero", elementId: "earth", subElementId: "dark", hp: 266, atk: 38, spd: 33, form: "humanoid", species: "nwtakatoki", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#f4c92f", accent: "#9a5cf0", s1: ["高時の執権の威", 248, "earth"], d1: "執権の威で敵1体を遠距離から圧する。20%の確率で相手を恐怖状態にする。", s2: ["高時の号令", 0, "dark"], d2: "執権の号令で味方全体のこうげきを1段階アップさせる。", ab: ["高時の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWTAKAUJI_NAMES = ["足利尊氏", "あしかがたかうじ", "アシカガタカウジ", "足利高氏", "尊氏", "たかうじ", "高氏", "足利尊氏（逃げ上手の若君）", "逃げ上手の若君の足利尊氏", "Ashikaga Takauji"];
export function nwtakaujiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神力を持つ大英雄", classId: "knight", elementId: "light", subElementId: "brave", hp: 274, atk: 40, spd: 41, form: "humanoid", species: "nwtakauji", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#5a2a7a", accent: "#f4c92f", s1: ["尊氏の神力剣", 252, "light"], d1: "神力を宿した剣で敵1体を近距離から斬る。使用後は1ターン休む。20%の確率で相手を興奮状態にする。", s2: ["尊氏のカリスマ嵐", 188, "brave"], d2: "カリスマの嵐で敵全体を遠距離から包む。20%の確率で相手を興奮状態にする。", ab: ["尊氏の絆", "味方全員が立っている間、こうげきが1.2倍になる。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWTADAYOSHI_NAMES = ["足利直義", "あしかがただよし", "アシカガタダヨシ", "直義", "ただよし", "足利直義（逃げ上手の若君）", "逃げ上手の若君の足利直義", "Ashikaga Tadayoshi"];
export function nwtadayoshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幕府を支える副将軍", classId: "hero", elementId: "dark", subElementId: "psycho", hp: 268, atk: 39, spd: 36, form: "humanoid", species: "nwtadayoshi", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#5a2a7a", accent: "#f4c92f", s1: ["直義の政略剣", 254, "dark"], d1: "政略を宿した剣で敵1体を近距離から斬る。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["直義の布告嵐", 182, "psycho"], d2: "副将軍の布告の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["直義の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWSADAMUNE_NAMES = ["小笠原貞宗", "おがさわらさだむね", "オガサワラサダムネ", "貞宗", "さだむね", "小笠原貞宗（逃げ上手の若君）", "逃げ上手の若君の小笠原貞宗", "Ogasawara Sadamune"];
export function nwsadamuneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "弓の名手", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 258, atk: 40, spd: 44, form: "humanoid", species: "nwsadamune", skin: "#ffe0d0", hair: "#23232e", primary: "#d95f2a", secondary: "#23232e", accent: "#f4c92f", s1: ["貞宗の必中弓", 258, "wind"], d1: "名手の弓で敵1体を遠距離から射抜く。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["貞宗の矢嵐", 176, "battle"], d2: "矢の嵐で敵全体を遠距離から射る。20%の確率で相手を混乱状態にする。", ab: ["貞宗の急所", "勘でクリティカル率が30%になる。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWICHIKAWA_NAMES = ["市河助房", "いちかわすけふさ", "イチカワスケフサ", "助房", "すけふさ", "市河助房（逃げ上手の若君）", "逃げ上手の若君の市河助房", "Ichikawa Sukefusa"];
export function nwichikawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "信濃の忠臣", classId: "knight", elementId: "earth", subElementId: "battle", hp: 272, atk: 38, spd: 34, form: "humanoid", species: "nwichikawa", skin: "#ffe0d0", hair: "#3a3a4a", primary: "#5a6b3a", secondary: "#23232e", accent: "#c0c8d4", s1: ["助房の守護剣", 248, "earth"], d1: "忠臣の剣で敵1体を近距離から斬る。20%の確率で相手を麻痺状態にする。", s2: ["助房の陣中手当", 150, "battle"], d2: "陣中の手当てで味方全体のHPを回復する。", ab: ["助房の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWYUKIYASU_NAMES = ["海野幸康", "うんのゆきやす", "ウンノユキヤス", "幸康", "ゆきやす", "海野幸康（逃げ上手の若君）", "逃げ上手の若君の海野幸康", "Unno Yukiyasu"];
export function nwyukiyasuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "滋野一族の猛将", classId: "knight", elementId: "battle", subElementId: "earth", hp: 276, atk: 40, spd: 32, form: "humanoid", species: "nwyukiyasu", skin: "#ffe0d0", hair: "#3a3a4a", primary: "#7a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["幸康の薙刀嵐", 190, "battle"], d1: "猛将の薙刀で敵全体を近距離から薙ぎ倒す。20%の確率で相手を混乱状態にする。", s2: ["幸康の一騎打ち", 252, "earth"], d2: "一騎打ちの渾身で敵1体を近距離から打つ。使用後は1ターン休む。", ab: ["幸康の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWTADATSUNE_NAMES = ["桃井直常", "ももいただつね", "モモイタダツネ", "直常", "ただつね", "桃井直常（逃げ上手の若君）", "逃げ上手の若君の桃井直常", "Momoi Tadatsune"];
export function nwtadatsuneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "京を脅かす猛将", classId: "swordsman", elementId: "brave", subElementId: "battle", hp: 266, atk: 40, spd: 38, form: "humanoid", species: "nwtadatsune", skin: "#ffe0d0", hair: "#23232e", primary: "#2a6b6b", secondary: "#ffffff", accent: "#d92b3a", s1: ["直常の猛剣", 256, "brave"], d1: "猛将の剣で敵1体を近距離から斬る。使用後は1ターン休む。20%の確率で相手を興奮状態にする。", s2: ["直常の飛礫", 210, "battle"], d2: "戦場の飛礫で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["直常の執念", "ダメージを受けるたび、こうげきが1段階アップする。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const NWNORIMITSU_NAMES = ["今川範満", "いまがわのりみつ", "イマガワノリミツ", "範満", "のりみつ", "今川範満（逃げ上手の若君）", "逃げ上手の若君の今川範満", "Imagawa Norimitsu"];
export function nwnorimitsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "今川家の若武者", classId: "hero", elementId: "light", subElementId: "faker", hp: 254, atk: 37, spd: 42, form: "humanoid", species: "nwnorimitsu", skin: "#ffe0d0", hair: "#23232e", primary: "#5a2a7a", secondary: "#ffffff", accent: "#f4c92f", s1: ["範満の双撃", 242, "light"], d1: "剣と斧の双撃で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["範満の号令", 0, "faker"], d2: "若武者の号令で味方全体のこうげきを1段階アップさせる。", ab: ["範満の絆", "味方全員が立っている間、こうげきが1.2倍になる。乱世の共鳴：自分以外の逃げ上手の若君の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCKOU_NAMES = ["夜守コウ", "やもりこう", "ヤモリコウ", "夜守コウ（よふかしのうた）", "よふかしのうたの夜守コウ", "Ko Yamori"];
export function yckouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眠れない夜の少年", classId: "hero", elementId: "normal", subElementId: "dark", hp: 244, atk: 35, spd: 40, form: "humanoid", species: "yckou", skin: "#ffe0d0", hair: "#26355e", primary: "#23232e", secondary: "#57b7e8", accent: "#f4c92f", s1: ["コウの夜更かし突進", 228, "normal"], d1: "眠れない夜の勢いで敵1体に近距離から突進する。20%の確率で相手を幻状態にする。", s2: ["コウの夜食分け", 145, "dark"], d2: "夜食を分け合い、味方全体のHPを回復する。", ab: ["コウの先手", "常に先手で攻撃する。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCNAZUNA_NAMES = ["七草ナズナ", "ななくさなずな", "ナナクサナズナ", "ナズナ", "なずな", "七草ナズナ（よふかしのうた）", "よふかしのうたの七草ナズナ", "Nazuna Nanakusa"];
export function ycnazunaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜の吸血鬼", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 256, atk: 39, spd: 46, form: "humanoid", species: "ycnazuna", skin: "#ffe0d0", hair: "#c9b8e8", primary: "#23232e", secondary: "#f4a8c8", accent: "#d92b3a", s1: ["ナズナの吸血牙", 252, "dark"], d1: "吸血鬼の牙で敵1体を近距離から噛む。使用後は1ターン休む。20%の確率で相手を興奮状態にする。", s2: ["ナズナの夜空嵐", 184, "lovely"], d2: "夜空を舞う嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["ナズナの吸収", "与えたダメージの25%だけ自分のHPが回復する。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCAKIRA_NAMES = ["朝井アキラ", "あさいあきら", "アサイアキラ", "アキラ", "あきら", "朝井アキラ（よふかしのうた）", "よふかしのうたの朝井アキラ", "Akira Asai"];
export function ycakiraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真面目な幼馴染", classId: "hero", elementId: "lovely", subElementId: "light", hp: 242, atk: 34, spd: 39, form: "humanoid", species: "ycakira", skin: "#ffe0d0", hair: "#5a3a2a", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["アキラの説教ビーム", 224, "lovely"], d1: "幼馴染の説教で敵1体を遠距離から圧する。20%の確率で相手を興奮状態にする。", s2: ["アキラの手当て", 180, "light"], d2: "真面目な手当てで味方1体のHPを回復する。", ab: ["アキラの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCSERI_NAMES = ["橘セリ", "たちばなせり", "タチバナセリ", "桔梗セリ", "ききょうせり", "キキョウセリ", "橘セリ（よふかしのうた）", "桔梗セリ（よふかしのうた）", "よふかしのうたの桔梗セリ", "Seri Kikyo"];
export function ycseriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "金髪の吸血鬼", classId: "mage", elementId: "lovely", subElementId: "dark", hp: 248, atk: 37, spd: 43, form: "humanoid", species: "ycseri", skin: "#ffe0d0", hair: "#f4d06b", primary: "#23232e", secondary: "#f4a8c8", accent: "#9a5cf0", s1: ["セリの誘惑牙", 238, "lovely"], d1: "誘惑の牙で敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["セリの夜会嵐", 178, "dark"], d2: "夜会の嵐で敵全体を近距離から包む。20%の確率で相手を興奮状態にする。", ab: ["セリの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCMAHIRU_NAMES = ["夕真昼", "せきまひる", "セキマヒル", "ゆうまひる", "真昼", "まひる", "夕真昼（よふかしのうた）", "よふかしのうたの夕真昼", "Mahiru Seki"];
export function ycmahiruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夕暮れの少年", classId: "hero", elementId: "light", subElementId: "normal", hp: 246, atk: 35, spd: 37, form: "humanoid", species: "ycmahiru", skin: "#ffe0d0", hair: "#b07a4f", primary: "#5a5a72", secondary: "#ffffff", accent: "#d92b3a", s1: ["真昼の花束打撃", 232, "light"], d1: "花束の一打で敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["真昼の号令", 0, "normal"], d2: "優しい号令で味方全体のこうげきを1段階アップさせる。", ab: ["真昼の絆", "味方全員が立っている間、こうげきが1.2倍になる。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCANKO_NAMES = ["鶯餡子", "うぐいすあんこ", "ウグイスアンコ", "餡子", "あんこ", "鶯餡子（よふかしのうた）", "よふかしのうたの鶯餡子", "Anko Uguisu"];
export function ycankoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "吸血鬼を追う探偵", classId: "assassin", elementId: "horror", subElementId: "dark", hp: 260, atk: 39, spd: 41, form: "humanoid", species: "ycanko", skin: "#ffe0d0", hair: "#23232e", primary: "#8a6b4a", secondary: "#23232e", accent: "#d92b3a", s1: ["餡子の追跡銃", 254, "horror"], d1: "探偵の追跡で敵1体を遠距離から撃つ。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["餡子の呪縛嵐", 180, "dark"], d2: "呪縛の嵐で敵全体を遠距離から包む。20%の確率で相手を呪い状態にする。", ab: ["餡子の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCNIKO_NAMES = ["平田ニコ", "ひらたにこ", "ヒラタニコ", "ニコ", "にこ", "平田ニコ（よふかしのうた）", "よふかしのうたの平田ニコ", "Niko Hirata"];
export function ycnikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "吸血鬼のまとめ役", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 262, atk: 38, spd: 36, form: "humanoid", species: "ycniko", skin: "#ffe0d0", hair: "#a84a3a", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ニコの統率眼光", 246, "dark"], d1: "まとめ役の眼光で敵1体を遠距離から睨む。20%の確率で相手を恐怖状態にする。", s2: ["ニコの夜会手当", 155, "lovely"], d2: "夜会の手当てで味方全体のHPを回復する。", ab: ["ニコの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCKABURA_NAMES = ["本田カブラ", "ほんだかぶら", "ホンダカブラ", "カブラ", "かぶら", "本田カブラ（よふかしのうた）", "よふかしのうたの本田カブラ", "Kabura Honda"];
export function yckaburaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "穏やかな吸血鬼", classId: "priest", elementId: "water", subElementId: "lovely", hp: 250, atk: 36, spd: 35, form: "humanoid", species: "yckabura", skin: "#ffe0d0", hair: "#3a2a5e", primary: "#b8a8d8", secondary: "#ffffff", accent: "#57b7e8", s1: ["カブラの微笑牙", 230, "water"], d1: "穏やかな牙で敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["カブラの温かい手当", 185, "lovely"], d2: "温かい手当てで味方1体のHPを回復する。", ab: ["カブラの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCKYOKO_NAMES = ["目代キョウコ", "めじろきょうこ", "メジロキョウコ", "キョウコ", "きょうこ", "目代キョウコ（よふかしのうた）", "よふかしのうたの目代キョウコ", "Kyoko Mejiro"];
export function yckyokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "メイド喫茶の吸血鬼", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 244, atk: 36, spd: 44, form: "humanoid", species: "yckyoko", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#23232e", secondary: "#ffffff", accent: "#f4a8c8", s1: ["キョウコのお給仕打撃", 240, "lovely"], d1: "お給仕の勢いで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["キョウコの萌え嵐", 176, "faker"], d2: "萌えの嵐で敵全体を近距離から包む。20%の確率で相手を混乱状態にする。", ab: ["キョウコの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCMIDORI_NAMES = ["小繁縷ミドリ", "こはこべみどり", "コハコベミドリ", "ミドリ", "みどり", "小繁縷ミドリ（よふかしのうた）", "よふかしのうたの小繁縷ミドリ", "Midori Kohakobe"];
export function ycmidoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小柄な吸血鬼", classId: "hero", elementId: "leaf", subElementId: "lovely", hp: 243, atk: 35, spd: 42, form: "humanoid", species: "ycmidori", skin: "#ffe0d0", hair: "#3a2415", primary: "#2a7a4a", secondary: "#ffffff", accent: "#f4a8c8", s1: ["ミドリの若葉牙", 232, "leaf"], d1: "若葉の牙で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ミドリの微笑み", 148, "lovely"], d2: "小柄な微笑みで味方全体のHPを回復する。", ab: ["ミドリの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCHATSUKA_NAMES = ["明星ハツカ", "みょうじょうはつか", "ミョウジョウハツカ", "蘿蔔ハツカ", "すずしろはつか", "スズシロハツカ", "ハツカ", "はつか", "明星ハツカ（よふかしのうた）", "蘿蔔ハツカ（よふかしのうた）", "よふかしのうたの蘿蔔ハツカ", "Hatsuka Suzushiro"];
export function ychatsukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美貌の吸血鬼", classId: "mage", elementId: "ice", subElementId: "dark", hp: 258, atk: 38, spd: 40, form: "humanoid", species: "ychatsuka", skin: "#ffe0d0", hair: "#e8eef5", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ハツカの月下牙", 250, "ice"], d1: "月下の牙で敵1体を遠距離から凍らせる。使用後は1ターン休む。20%の確率で相手を凍結状態にする。", s2: ["ハツカの薔薇嵐", 182, "dark"], d2: "薔薇の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["ハツカの吸収", "与えたダメージの25%だけ自分のHPが回復する。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCSUSUKI_NAMES = ["菊池ススキ", "きくちすすき", "キクチススキ", "ススキ", "すすき", "菊池ススキ（よふかしのうた）", "よふかしのうたの菊池ススキ", "Susuki Kikuchi"];
export function ycsusukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "看護師の吸血鬼", classId: "priest", elementId: "light", subElementId: "water", hp: 252, atk: 36, spd: 38, form: "humanoid", species: "ycsusuki", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#57b7e8", accent: "#d92b3a", s1: ["ススキの注射牙", 234, "light"], d1: "看護師の牙で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ススキの夜勤手当", 160, "water"], d2: "夜勤の手当てで味方全体のHPを回復する。", ab: ["ススキの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCKIYOSUMI_NAMES = ["白河清澄", "しらかわきよすみ", "シラカワキヨスミ", "清澄", "きよすみ", "白河清澄（よふかしのうた）", "よふかしのうたの白河清澄", "Kiyosumi Shirakawa"];
export function yckiyosumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜に救われた会社員", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 248, atk: 35, spd: 34, form: "humanoid", species: "yckiyosumi", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#26355e", accent: "#f4a8c8", s1: ["清澄の缶ビール打撃", 230, "normal"], d1: "仕事帰りの勢いで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["清澄の手当て", 175, "lovely"], d2: "疲れた同僚への手当てで味方1体のHPを回復する。", ab: ["清澄の執念", "ダメージを受けるたび、こうげきが1段階アップする。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YCHARU_NAMES = ["七草ハル", "ななくさはる", "ナナクサハル", "ハル", "はる", "七草ハル（よふかしのうた）", "よふかしのうたの七草ハル", "Haru Nanakusa"];
export function ycharuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナズナの母", classId: "priest", elementId: "light", subElementId: "lovely", hp: 254, atk: 36, spd: 36, form: "humanoid", species: "ycharu", skin: "#ffe0d0", hair: "#23232e", primary: "#57b7e8", secondary: "#ffffff", accent: "#f4a8c8", s1: ["ハルの母の眼差し", 236, "light"], d1: "母の眼差しで敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["ハルの家庭の味", 158, "lovely"], d2: "家庭の味で味方全体のHPを回復する。", ab: ["ハルの絆", "味方全員が立っている間、こうげきが1.2倍になる。夜更かしの共鳴：自分以外のよふかしのうたの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGOKABE_NAMES = ["岡部倫太郎", "おかべりんたろう", "オカベリンタロウ", "岡部", "おかべ", "オカリン", "鳳凰院凶真", "ほうおういんきょうま", "Rintaro Okabe", "岡部倫太郎（シュタインズ・ゲート）", "STEINS;GATEの岡部倫太郎", "シュタインズゲートの岡部倫太郎"];
export function sgokabeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狂気のマッドサイエンティスト", classId: "hero", elementId: "psycho", subElementId: "dark", hp: 258, atk: 38, spd: 40, form: "humanoid", species: "sgokabe", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["鳳凰院凶真の哄笑", 246, "psycho"], d1: "狂気の哄笑で敵1体を遠距離から圧する。20%の確率で相手を幻状態にする。", s2: ["Dメール", 182, "thunder"], d2: "過去へのメールで敵全体を遠距離から揺さぶる。20%の確率で相手を麻痺状態にする。", ab: ["リーディングシュタイナー", "ダメージを受けるたび、こうげきが1段階アップする。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGKURISU_NAMES = ["牧瀬紅莉栖", "まきせくりす", "マキセクリス", "紅莉栖", "くりす", "クリス", "Kurisu Makise", "牧瀬紅莉栖（シュタインズ・ゲート）", "STEINS;GATEの牧瀬紅莉栖", "シュタインズゲートの牧瀬紅莉栖"];
export function sgkurisuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才少女", classId: "mage", elementId: "thunder", subElementId: "psycho", hp: 250, atk: 39, spd: 42, form: "humanoid", species: "sgkurisu", skin: "#ffe0d0", hair: "#a03a2a", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["紅莉栖の理論武装", 248, "thunder"], d1: "天才の理論で敵1体を遠距離から論破する。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["アマデウスの記憶", 180, "psycho"], d2: "記憶の波で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["天才の閃き", "勘でクリティカル率が30%になる。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGMAYURI_NAMES = ["椎名まゆり", "しいなまゆり", "シイナマユリ", "まゆり", "マユリ", "Mayuri Shiina", "椎名まゆり（シュタインズ・ゲート）", "STEINS;GATEの椎名まゆり", "シュタインズゲートの椎名まゆり"];
export function sgmayuriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ラボメンの癒し", classId: "priest", elementId: "lovely", subElementId: "light", hp: 246, atk: 34, spd: 38, form: "humanoid", species: "sgmayuri", skin: "#ffe0d0", hair: "#3a2a2a", primary: "#57b7e8", secondary: "#ffffff", accent: "#f4a8c8", s1: ["まゆりの手作りコスプレ", 224, "lovely"], d1: "手作り衣装の可愛さで敵1体を遠距離から惑わす。20%の確率で相手を興奮状態にする。", s2: ["トゥットゥルーの祈り", 152, "light"], d2: "優しい祈りで味方全体のHPを回復する。", ab: ["まゆりの笑顔", "ターン終了時、味方全体のHPが最大HPの5%回復する。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGITARU_NAMES = ["橋田至", "はしだいたる", "ハシダイタル", "ダル", "だる", "Itaru Hashida", "橋田至（シュタインズ・ゲート）", "STEINS;GATEの橋田至", "シュタインズゲートの橋田至"];
export function sgitaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スーパーハッカー", classId: "mage", elementId: "thunder", subElementId: "faker", hp: 262, atk: 37, spd: 35, form: "humanoid", species: "sgitaru", skin: "#ffe0d0", hair: "#5a3a2a", primary: "#a8c83a", secondary: "#23232e", accent: "#57b7e8", s1: ["ダルのハッキング", 244, "thunder"], d1: "超絶ハッキングで敵1体を遠距離から落とす。20%の確率で相手を麻痺状態にする。", s2: ["ネットの海の嵐", 178, "faker"], d2: "情報の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["スーパーハカ", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGSUZUHA_NAMES = ["阿万音鈴羽", "あまねすずは", "アマネスズハ", "鈴羽", "すずは", "Suzuha Amane", "阿万音鈴羽（シュタインズ・ゲート）", "STEINS;GATEの阿万音鈴羽", "シュタインズゲートの阿万音鈴羽"];
export function sgsuzuhaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未来からの戦士", classId: "assassin", elementId: "battle", subElementId: "wind", hp: 256, atk: 40, spd: 47, form: "humanoid", species: "sgsuzuha", skin: "#ffe0d0", hair: "#b07a4f", primary: "#2a6db0", secondary: "#ffffff", accent: "#d92b3a", s1: ["鈴羽の自転車突進", 254, "battle"], d1: "未来戦士の突進で敵1体を近距離から打つ。使用後は1ターン休む。20%の確率で相手をすくみ状態にする。", s2: ["鈴羽の回し蹴り嵐", 184, "wind"], d2: "鍛えた蹴りの嵐で敵全体を近距離から包む。20%の確率で相手を恐怖状態にする。", ab: ["鈴羽の先手", "常に先手で攻撃する。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGRUKA_NAMES = ["漆原るか", "うるしばらるか", "ウルシバラルカ", "るか", "ルカ", "Ruka Urushibara", "漆原るか（シュタインズ・ゲート）", "STEINS;GATEの漆原るか", "シュタインズゲートの漆原るか"];
export function sgrukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巫女の少年", classId: "priest", elementId: "light", subElementId: "lovely", hp: 244, atk: 35, spd: 40, form: "humanoid", species: "sgruka", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4a8c8", s1: ["るかの神楽舞", 230, "light"], d1: "神楽の舞で敵1体を遠距離から清める。20%の確率で相手を幻状態にする。", s2: ["るかの手当て", 180, "lovely"], d2: "巫女の手当てで味方1体のHPを回復する。", ab: ["るかの絆", "味方全員が立っている間、こうげきが1.2倍になる。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGFARIS_NAMES = ["フェイリス・ニャンニャン", "ふぇいりす・にゃんにゃん", "フェイリスニャンニャン", "ふぇいりすにゃんにゃん", "フェイリス", "ふぇいりす", "秋葉留未穂", "あきはるみほ", "Faris Nyannyan", "フェイリス・ニャンニャン（シュタインズ・ゲート）", "STEINS;GATEのフェイリス・ニャンニャン", "シュタインズゲートのフェイリス・ニャンニャン"];
export function sgfarisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "メイド喫茶の女王", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 248, atk: 36, spd: 44, form: "humanoid", species: "sgfaris", skin: "#ffe0d0", hair: "#f4a8c8", primary: "#23232e", secondary: "#ffffff", accent: "#f06292", s1: ["フェイリスの萌えビーム", 238, "lovely"], d1: "萌えの力で敵1体を遠距離から射抜く。20%の確率で相手を興奮状態にする。", s2: ["フェイリスの猫耳嵐", 176, "faker"], d2: "猫耳の嵐で敵全体を近距離から包む。20%の確率で相手を混乱状態にする。", ab: ["フェイリスの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGMOEKA_NAMES = ["桐生萌郁", "きりゅうもえか", "キリュウモエカ", "萌郁", "もえか", "Moeka Kiryu", "桐生萌郁（シュタインズ・ゲート）", "STEINS;GATEの桐生萌郁", "シュタインズゲートの桐生萌郁"];
export function sgmoekaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "寡黙なラウンダー", classId: "assassin", elementId: "dark", subElementId: "horror", hp: 252, atk: 39, spd: 41, form: "humanoid", species: "sgmoeka", skin: "#ffe0d0", hair: "#c9a86a", primary: "#ffffff", secondary: "#23232e", accent: "#9a5cf0", s1: ["萌郁の無言の銃撃", 252, "dark"], d1: "無言の銃撃で敵1体を遠距離から撃つ。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["萌郁のメール嵐", 180, "horror"], d2: "執拗なメールの嵐で敵全体を遠距離から包む。20%の確率で相手を呪い状態にする。", ab: ["萌郁の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGYUUGO_NAMES = ["天王寺裕吾", "てんのうじゆうご", "テンノウジユウゴ", "裕吾", "ゆうご", "ミスターブラウン", "Yuugo Tennouji", "天王寺裕吾（シュタインズ・ゲート）", "STEINS;GATEの天王寺裕吾", "シュタインズゲートの天王寺裕吾"];
export function sgyuugoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブラウン管工房の主", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 270, atk: 40, spd: 33, form: "humanoid", species: "sgyuugo", skin: "#ffe0d0", hair: "#23232e", primary: "#2a7a4a", secondary: "#ffffff", accent: "#e8862a", s1: ["裕吾のブラウン管投げ", 250, "earth"], d1: "重いブラウン管で敵1体を近距離から打つ。使用後は1ターン休む。20%の確率で相手をすくみ状態にする。", s2: ["裕吾の怒号", 182, "battle"], d2: "大家の怒号で敵全体を近距離から圧する。20%の確率で相手を恐怖状態にする。", ab: ["裕吾の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGNAE_NAMES = ["天王寺綯", "てんのうじなえ", "テンノウジナエ", "綯", "なえ", "Nae Tennouji", "天王寺綯（シュタインズ・ゲート）", "STEINS;GATEの天王寺綯", "シュタインズゲートの天王寺綯"];
export function sgnaeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "工房の娘", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 240, atk: 34, spd: 39, form: "humanoid", species: "sgnae", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4a8c8", s1: ["綯の元気な挨拶", 222, "lovely"], d1: "元気な挨拶で敵1体を近距離から圧する。20%の確率で相手を興奮状態にする。", s2: ["綯の手当て", 176, "normal"], d2: "小さな手当てで味方1体のHPを回復する。", ab: ["綯の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGTITOR_NAMES = ["ジョン・タイター", "じょん・たいたー", "ジョンタイター", "じょんたいたー", "タイター", "たいたー", "John Titor", "ジョン・タイター（シュタインズ・ゲート）", "STEINS;GATEのジョン・タイター", "シュタインズゲートのジョン・タイター"];
export function sgtitorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未来からの投稿者", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 254, atk: 38, spd: 43, form: "humanoid", species: "sgtitor", skin: "#ffe0d0", hair: "#3a3a4a", primary: "#23232e", secondary: "#5a5a72", accent: "#e8862a", s1: ["タイターの警告", 246, "psycho"], d1: "未来の警告で敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["タイターの世界線嵐", 184, "dark"], d2: "世界線の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["タイターの先手", "常に先手で攻撃する。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGNAKABACHI_NAMES = ["中鉢博士", "なかばちはかせ", "ナカバチハカセ", "中鉢", "なかばち", "ドクター中鉢", "Dr. Nakabachi", "中鉢博士（シュタインズ・ゲート）", "STEINS;GATEの中鉢博士", "シュタインズゲートの中鉢博士"];
export function sgnakabachiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "野心の教授", classId: "mage", elementId: "faker", subElementId: "dark", hp: 248, atk: 37, spd: 34, form: "humanoid", species: "sgnakabachi", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["中鉢の論文強奪", 240, "faker"], d1: "論文を奪う執念で敵1体を遠距離から圧する。20%の確率で相手を混乱状態にする。", s2: ["中鉢の号令", 0, "dark"], d2: "教授の号令で味方全体のこうげきを1段階アップさせる。", ab: ["中鉢の執念", "ダメージを受けるたび、こうげきが1段階アップする。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGMAHO_NAMES = ["比屋定真帆", "ひやじょうまほ", "ヒヤジョウマホ", "真帆", "まほ", "Maho Hiyajo", "比屋定真帆（シュタインズ・ゲート）", "STEINS;GATEの比屋定真帆", "シュタインズゲートの比屋定真帆"];
export function sgmahoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才の先輩", classId: "mage", elementId: "psycho", subElementId: "thunder", hp: 246, atk: 38, spd: 40, form: "humanoid", species: "sgmaho", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#57b7e8", accent: "#9a5cf0", s1: ["真帆の脳科学", 244, "psycho"], d1: "脳科学の知見で敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["真帆の解析嵐", 180, "thunder"], d2: "解析の嵐で敵全体を遠距離から包む。20%の確率で相手を麻痺状態にする。", ab: ["真帆の閃き", "勘でクリティカル率が30%になる。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGYUKI_NAMES = ["阿万音由季", "あまねゆき", "アマネユキ", "由季", "ゆき", "Yuki Amane", "阿万音由季（シュタインズ・ゲート）", "STEINS;GATEの阿万音由季", "シュタインズゲートの阿万音由季"];
export function sgyukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コスプレイヤーの母", classId: "hero", elementId: "lovely", subElementId: "light", hp: 244, atk: 35, spd: 41, form: "humanoid", species: "sgyuki", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#2a5a4a", secondary: "#ffffff", accent: "#e8862a", s1: ["由季の衣装チェンジ", 230, "lovely"], d1: "衣装の華やかさで敵1体を遠距離から惑わす。20%の確率で相手を興奮状態にする。", s2: ["由季の家庭の味", 158, "light"], d2: "家庭の味で味方全体のHPを回復する。", ab: ["由季の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGKAGARI_NAMES = ["椎名かがり", "しいなかがり", "シイナカガリ", "かがり", "カガリ", "Kagari Shiina", "椎名かがり（シュタインズ・ゲート）", "STEINS;GATEの椎名かがり", "シュタインズゲートの椎名かがり"];
export function sgkagariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未来から来た娘", classId: "hero", elementId: "light", subElementId: "lovely", hp: 250, atk: 37, spd: 42, form: "humanoid", species: "sgkagari", skin: "#ffe0d0", hair: "#a85a3a", primary: "#ffffff", secondary: "#8a6b4a", accent: "#f4c92f", s1: ["かがりのオルゴール", 238, "light"], d1: "オルゴールの音色で敵1体を遠距離から包む。20%の確率で相手をねむけ状態にする。", s2: ["かがりの歌声嵐", 178, "lovely"], d2: "歌声の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["かがりの吸収", "与えたダメージの25%だけ自分のHPが回復する。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SGLESKINEN_NAMES = ["レスキネン教授", "れすきねんきょうじゅ", "レスキネンキョウジュ", "レスキネン", "れすきねん", "Alexis Leskinen", "レスキネン教授（シュタインズ・ゲート）", "STEINS;GATEのレスキネン教授", "シュタインズゲートのレスキネン教授"];
export function sgleskinenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陽気な教授", classId: "priest", elementId: "light", subElementId: "faker", hp: 256, atk: 36, spd: 35, form: "humanoid", species: "sgleskinen", skin: "#ffe0d0", hair: "#e8eef5", primary: "#23232e", secondary: "#ffffff", accent: "#57b7e8", s1: ["レスキネンの講義", 236, "light"], d1: "陽気な講義で敵1体を遠距離から圧する。20%の確率で相手を混乱状態にする。", s2: ["レスキネンの手当て", 182, "faker"], d2: "教授の手当てで味方1体のHPを回復する。", ab: ["レスキネンの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。世界線の共鳴：自分以外のSTEINS;GATEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDINORI_NAMES = ["結束いのり", "ゆいつかいのり", "ユイツカイノリ", "いのり", "イノリ", "Inori Yuitsuka", "結束いのり（メダリスト）", "メダリストの結束いのり"];
export function mdinoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷上の少女", classId: "hero", elementId: "ice", subElementId: "light", hp: 248, atk: 38, spd: 46, form: "humanoid", species: "mdinori", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#ffffff", secondary: "#a8d8f0", accent: "#f4c92f", s1: ["いのりのトリプルアクセル", 250, "ice"], d1: "渾身のジャンプで敵1体を近距離から打つ。使用後は1ターン休む。20%の確率で相手を凍結状態にする。", s2: ["いのりのステップ嵐", 184, "light"], d2: "華麗なステップで敵全体を近距離から包む。20%の確率で相手を幻状態にする。", ab: ["いのりの執念", "ダメージを受けるたび、こうげきが1段階アップする。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDTSUKASA_NAMES = ["明浦路司", "あけうらじつかさ", "アケウラジツカサ", "明浦路", "あけうらじ", "Tsukasa Akeuraji", "明浦路司（メダリスト）", "メダリストの明浦路司"];
export function mdtsukasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夢を託すコーチ", classId: "hero", elementId: "ice", subElementId: "brave", hp: 256, atk: 37, spd: 40, form: "humanoid", species: "mdtsukasa", skin: "#ffe0d0", hair: "#e8c85a", primary: "#2a6db0", secondary: "#ffffff", accent: "#57b7e8", s1: ["司の指導ジャンプ", 240, "ice"], d1: "現役仕込みの跳躍で敵1体を近距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["司の号令", 0, "brave"], d2: "コーチの号令で味方全体のこうげきを1段階アップさせる。", ab: ["司の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDHIKARU_NAMES = ["狼嵜光", "かみさきひかる", "カミサキヒカル", "狼嵜", "かみさき", "Hikaru Kamizaki", "狼嵜光（メダリスト）", "メダリストの狼嵜光"];
export function mdhikaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才スケーター", classId: "assassin", elementId: "ice", subElementId: "dark", hp: 252, atk: 40, spd: 48, form: "humanoid", species: "mdhikaru", skin: "#ffe0d0", hair: "#3a2a5e", primary: "#23232e", secondary: "#9a5cf0", accent: "#c8e83a", s1: ["光の四回転ジャンプ", 256, "ice"], d1: "天才の四回転で敵1体を近距離から打つ。使用後は1ターン休む。20%の確率で相手を凍結状態にする。", s2: ["光のスピン嵐", 186, "dark"], d2: "高速スピンの嵐で敵全体を近距離から包む。20%の確率で相手を幻状態にする。", ab: ["光の先手", "常に先手で攻撃する。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDJUN_NAMES = ["夜鷹純", "よだかじゅん", "ヨダカジュン", "夜鷹", "よだか", "Jun Yodaka", "夜鷹純（メダリスト）", "メダリストの夜鷹純"];
export function mdjunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "孤高の王者", classId: "fighter", elementId: "ice", subElementId: "battle", hp: 260, atk: 40, spd: 44, form: "humanoid", species: "mdjun", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#5a5a72", accent: "#c8e83a", s1: ["純の王者ジャンプ", 254, "battle"], d1: "王者の跳躍で敵1体を近距離から打つ。使用後は1ターン休む。20%の確率で相手をすくみ状態にする。", s2: ["純の氷刃嵐", 184, "ice"], d2: "氷刃の嵐で敵全体を近距離から包む。20%の確率で相手を凍結状態にする。", ab: ["純の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDRYOKA_NAMES = ["三家田涼佳", "三毛田涼佳", "みけたりょうか", "ミケタリョウカ", "ミケ", "みけ", "Ryoka Miketa", "三家田涼佳（メダリスト）", "メダリストの三家田涼佳"];
export function mdryokaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "負けん気のミケ", classId: "hero", elementId: "lovely", subElementId: "ice", hp: 242, atk: 36, spd: 47, form: "humanoid", species: "mdryoka", skin: "#ffe0d0", hair: "#a86a42", primary: "#f28bb4", secondary: "#3a3a5e", accent: "#ffffff", s1: ["ミケの負けん気ジャンプ", 238, "lovely"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ミケの三河弁嵐", 176, "ice"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["涼佳の執念", "ダメージを受けるたび、こうげきが1段階アップする。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDEMA_NAMES = ["大和絵馬", "やまとえま", "ヤマトエマ", "絵馬", "えま", "Ema Yamato", "大和絵馬（メダリスト）", "メダリストの大和絵馬"];
export function mdemaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "静かに燃える努力家", classId: "hero", elementId: "ice", subElementId: "light", hp: 246, atk: 35, spd: 42, form: "humanoid", species: "mdema", skin: "#ffe0d0", hair: "#6d4c41", primary: "#7a4a9e", secondary: "#f4c92f", accent: "#ffffff", s1: ["絵馬の静かなルッツ", 232, "ice"], d1: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["絵馬の癒し", 150, "light"], d2: "味方全体のHPを回復する。", ab: ["絵馬の絆", "味方が全員立っている間、攻撃力が1.2倍になる。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDNACHIMARIO_NAMES = ["那智鞠緒", "なちまりお", "ナチマリオ", "ナッチン", "なっちん", "Mario Nachi", "那智鞠緒（メダリスト）", "メダリストの那智鞠緒"];
export function mdnachimarioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "明るいヘッドコーチ", classId: "trainer", elementId: "brave", subElementId: "lovely", hp: 254, atk: 36, spd: 41, form: "humanoid", species: "mdnachimario", skin: "#ffe0d0", hair: "#e8c85a", primary: "#7a4a9e", secondary: "#ffffff", accent: "#f28bb4", s1: ["ナッチンの号令", 0, "brave"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["ナッチンの元気玉", 190, "lovely"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["鞠緒の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDSUZU_NAMES = ["鹿本すず", "かもとすず", "カモトスズ", "すず", "スズ", "Suzu Kamoto", "鹿本すず（メダリスト）", "メダリストの鹿本すず"];
export function mdsuzuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "かわいいの化身", classId: "hero", elementId: "lovely", subElementId: "ice", hp: 244, atk: 38, spd: 45, form: "humanoid", species: "mdsuzu", skin: "#ffe0d0", hair: "#a85a3a", primary: "#b8e0c8", secondary: "#e8862a", accent: "#f4c92f", s1: ["すずのトリプルフリップ", 252, "ice"], d1: "敵1体を近距離から打つ。20%の確率で相手を凍結状態にする。使用後は1ターン休む。", s2: ["すずのかわいい嵐", 172, "lovely"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["すずの急所", "勘でクリティカル率が30%になる。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDRINNA_NAMES = ["申川りんな", "さるかわりんな", "サルカワリンナ", "りんな", "リンナ", "Rinna Sarukawa", "申川りんな（メダリスト）", "メダリストの申川りんな"];
export function mdrinnaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一番滑走の勝負師", classId: "assassin", elementId: "dark", subElementId: "ice", hp: 248, atk: 39, spd: 44, form: "humanoid", species: "mdrinna", skin: "#ffe0d0", hair: "#e8c85a", primary: "#23232e", secondary: "#f28bb4", accent: "#ffffff", s1: ["りんなの賭けのルッツ", 258, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["りんなの氷刃", 188, "ice"], d2: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["りんなの根性", "致命傷を受けても1度だけHP1で耐える。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDIRUKA_NAMES = ["岡崎いるか", "おかざきいるか", "オカザキイルカ", "いるか", "イルカ", "Iruka Okazaki", "岡崎いるか（メダリスト）", "メダリストの岡崎いるか"];
export function mdirukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パンクなジュニアエース", classId: "fighter", elementId: "dark", subElementId: "thunder", hp: 252, atk: 40, spd: 43, form: "humanoid", species: "mdiruka", skin: "#ffe0d0", hair: "#4a2a6e", primary: "#23232e", secondary: "#57b7e8", accent: "#c8e83a", s1: ["いるかのヘドバンスピン", 246, "dark"], d1: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["いるかのダイヤ閃光", 196, "thunder"], d2: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["いるかの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDMIKA_NAMES = ["結束実叶", "ゆいつかみか", "ユイツカミカ", "実叶", "みか", "ミカ", "Mika Yuitsuka", "結束実叶（メダリスト）", "メダリストの結束実叶"];
export function mdmikaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "のんちゃんの姉", classId: "priest", elementId: "light", subElementId: "ice", hp: 250, atk: 36, spd: 40, form: "humanoid", species: "mdmika", skin: "#ffe0d0", hair: "#5d4037", primary: "#c8b8e8", secondary: "#ffffff", accent: "#a8d8f0", s1: ["実叶の癒し", 170, "light"], d1: "味方1体のHPを回復する。", s2: ["実叶の思い出ステップ", 182, "ice"], d2: "敵全体を近距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["実叶の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDTAKAMINE_NAMES = ["明浦路高峰", "あけうらじたかみね", "アケウラジダカミネ", "高峰", "たかみね", "明浦路高峰（メダリスト）", "メダリストの明浦路高峰"];
export function mdtakamineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷静な指導者", classId: "trainer", elementId: "ice", subElementId: "brave", hp: 258, atk: 37, spd: 38, form: "humanoid", species: "mdtakamine", skin: "#ffe0d0", hair: "#23232e", primary: "#2a3a5e", secondary: "#ffffff", accent: "#57b7e8", s1: ["高峰の指導", 0, "brave"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["高峰の氷結指導", 204, "ice"], d2: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["高峰の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDMINORU_NAMES = ["狼嵜実", "かみさきみのる", "カミサキミノル", "狼嵜実（メダリスト）", "メダリストの狼嵜実"];
export function mdminoruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅蓮の跳躍者", classId: "fighter", elementId: "battle", subElementId: "dark", hp: 256, atk: 40, spd: 42, form: "humanoid", species: "mdminoru", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["実の紅蓮ジャンプ", 254, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["実の影嵐", 180, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["実の吸収", "与えたダメージの25%だけ自分のHPが回復する。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDSAKURA_NAMES = ["夜鷹さくら", "よだかさくら", "ヨダカサクラ", "さくら", "サクラ", "夜鷹さくら（メダリスト）", "メダリストの夜鷹さくら"];
export function mdsakuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桜舞うスケーター", classId: "hero", elementId: "lovely", subElementId: "light", hp: 246, atk: 37, spd: 46, form: "humanoid", species: "mdsakura", skin: "#ffe0d0", hair: "#23232e", primary: "#f8c8d8", secondary: "#ffffff", accent: "#e86a9e", s1: ["さくらの花吹雪スピン", 198, "lovely"], d1: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["さくらの桜刃", 228, "light"], d2: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["さくらの先手", "常に先手で攻撃する。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDYUUNA_NAMES = ["八木夕凪", "やぎゆうな", "ヤギユウナ", "夕凪", "ゆうな", "ユウナ", "Yuuna Yagi", "八木夕凪（メダリスト）", "メダリストの八木夕凪"];
export function mdyuunaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大人びた実力者", classId: "hero", elementId: "wind", subElementId: "ice", hp: 250, atk: 38, spd: 44, form: "humanoid", species: "mdyuuna", skin: "#ffe0d0", hair: "#e8c85a", primary: "#ffffff", secondary: "#2a8a8a", accent: "#5d4037", s1: ["夕凪のトリプルループ", 248, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。使用後は1ターン休む。", s2: ["夕凪の夕風嵐", 178, "ice"], d2: "敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["夕凪の絆", "味方が全員立っている間、攻撃力が1.2倍になる。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDUOBUCHI_NAMES = ["魚淵翔", "うおぶちしょう", "ウオブチショウ", "魚淵", "うおぶち", "翔", "しょう", "魚淵翔（メダリスト）", "メダリストの魚淵翔"];
export function mduobuchiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "さすらいのハーネス師", classId: "trainer", elementId: "wind", subElementId: "brave", hp: 254, atk: 36, spd: 41, form: "humanoid", species: "mduobuchi", skin: "#ffe0d0", hair: "#a8d8f0", primary: "#23232e", secondary: "#ffffff", accent: "#57b7e8", s1: ["翔のハーネス指導", 0, "brave"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["翔の跳躍嵐", 186, "wind"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["翔の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDRIO_NAMES = ["瀬古間りお", "せこまりお", "セコマリオ", "りお", "リオ", "瀬古間りお（メダリスト）", "メダリストの瀬古間りお"];
export function mdrioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リンクの受付スマイル", classId: "priest", elementId: "water", subElementId: "lovely", hp: 244, atk: 35, spd: 43, form: "humanoid", species: "mdrio", skin: "#ffe0d0", hair: "#2a8a8a", primary: "#57b7e8", secondary: "#ffffff", accent: "#f28bb4", s1: ["りおの癒し", 160, "water"], d1: "味方全体のHPを回復する。", s2: ["りおの水しぶき", 190, "water"], d2: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["りおの癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MDMINAMI_NAMES = ["家根みなみ", "やねみなみ", "ヤネミナミ", "みなみ", "ミナミ", "家根みなみ（メダリスト）", "メダリストの家根みなみ"];
export function mdminamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "南風のスケーター", classId: "hero", elementId: "leaf", subElementId: "ice", hp: 246, atk: 37, spd: 45, form: "humanoid", species: "mdminami", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#b8e8c8", secondary: "#ffffff", accent: "#57b7e8", s1: ["みなみの若葉ステップ", 224, "leaf"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["みなみの南風嵐", 184, "ice"], d2: "敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["みなみの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。氷上の共鳴：自分以外のメダリストの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQHINATA_NAMES = ["日向翔陽", "ひなたしょうよう", "ヒナタショウヨウ", "翔陽", "しょうよう", "日向", "ひなた", "Shoyo Hinata", "日向翔陽（ハイキュー!!）", "ハイキュー!!の日向翔陽", "ハイキューの日向翔陽"];
export function hqhinataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の囮", classId: "hero", elementId: "battle", subElementId: "wind", hp: 248, atk: 38, spd: 50, form: "humanoid", species: "hqhinata", skin: "#ffe0d0", hair: "#e8862a", primary: "#23232e", secondary: "#e8862a", accent: "#ffffff", s1: ["日向の変人速攻", 252, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。使用後は1ターン休む。", s2: ["日向の囮ジャンプ", 176, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["日向の先手", "常に先手で攻撃する。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQKAGEYAMA_NAMES = ["影山飛雄", "かげやまとびお", "カゲヤマトビオ", "飛雄", "とびお", "影山", "かげやま", "Tobio Kageyama", "影山飛雄（ハイキュー!!）", "ハイキュー!!の影山飛雄", "ハイキューの影山飛雄"];
export function hqkageyamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コート上の王様", classId: "mage", elementId: "psycho", subElementId: "battle", hp: 252, atk: 39, spd: 44, form: "humanoid", species: "hqkageyama", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#e8862a", accent: "#57b7e8", s1: ["影山の王様トス", 0, "psycho"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["影山のジャンプサーブ", 214, "battle"], d2: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["影山の急所", "勘でクリティカル率が30%になる。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQTSUKISHIMA_NAMES = ["月島蛍", "つきしまけい", "ツキシマケイ", "蛍", "けい", "月島", "つきしま", "Kei Tsukishima", "月島蛍（ハイキュー!!）", "ハイキュー!!の月島蛍", "ハイキューの月島蛍"];
export function hqtsukishimaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷静なリードブロック", classId: "knight", elementId: "earth", subElementId: "battle", hp: 258, atk: 37, spd: 36, form: "humanoid", species: "hqtsukishima", skin: "#ffe0d0", hair: "#e8c85a", primary: "#23232e", secondary: "#e8862a", accent: "#ffffff", s1: ["月島のリードブロック", 232, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["月島の冷静な嵐", 172, "battle"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["月島の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQYAMAGUCHI_NAMES = ["山口忠", "やまぐちただし", "ヤマグチタダシ", "忠", "ただし", "山口", "やまぐち", "Tadashi Yamaguchi", "山口忠（ハイキュー!!）", "ハイキュー!!の山口忠", "ハイキューの山口忠"];
export function hqyamaguchiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピンチサーバー", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 244, atk: 35, spd: 42, form: "humanoid", species: "hqyamaguchi", skin: "#ffe0d0", hair: "#2a5a3a", primary: "#23232e", secondary: "#e8862a", accent: "#ffffff", s1: ["山口のジャンプフローター", 206, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["山口のピンチサーブ嵐", 168, "battle"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["山口の根性", "致命傷を受けても1度だけHP1で耐える。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQNISHINOYA_NAMES = ["西谷夕", "にしのやゆう", "ニシノヤユウ", "夕", "ゆう", "西谷", "にしのや", "ノヤっさん", "Yu Nishinoya", "西谷夕（ハイキュー!!）", "ハイキュー!!の西谷夕", "ハイキューの西谷夕"];
export function hqnishinoyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "烏野の守護神", classId: "knight", elementId: "brave", subElementId: "earth", hp: 250, atk: 36, spd: 48, form: "humanoid", species: "hqnishinoya", skin: "#ffe0d0", hair: "#5d4037", primary: "#e8862a", secondary: "#23232e", accent: "#ffffff", s1: ["西谷のローリングサンダー", 228, "brave"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["西谷の癒し", 165, "earth"], d2: "味方1体のHPを回復する。", ab: ["西谷の執念", "ダメージを受けるたび、こうげきが1段階アップする。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQTANAKA_NAMES = ["田中龍之介", "たなかりゅうのすけ", "タナカリュウノスケ", "龍之介", "りゅうのすけ", "田中", "たなか", "Ryunosuke Tanaka", "田中龍之介（ハイキュー!!）", "ハイキュー!!の田中龍之介", "ハイキューの田中龍之介"];
export function hqtanakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "メンタル最強の翼", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 256, atk: 40, spd: 40, form: "humanoid", species: "hqtanaka", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#e8862a", accent: "#d92b3a", s1: ["田中のスーパーインナー", 256, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["田中の気合嵐", 182, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["田中の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQAZUMANE_NAMES = ["東峰旭", "あずまねあさひ", "アズマネアサヒ", "旭", "あさひ", "東峰", "あずまね", "Asahi Azumane", "東峰旭（ハイキュー!!）", "ハイキュー!!の東峰旭", "ハイキューの東峰旭"];
export function hqazumaneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガラスのハートのエース", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 262, atk: 40, spd: 34, form: "humanoid", species: "hqazumane", skin: "#ffe0d0", hair: "#5d4037", primary: "#23232e", secondary: "#e8862a", accent: "#ffffff", s1: ["東峰のエーススパイク", 262, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。使用後は1ターン休む。", s2: ["東峰のバックアタック嵐", 168, "flame"], d2: "敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["東峰の執念", "ダメージを受けるたび、こうげきが1段階アップする。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQSAWAMURA_NAMES = ["澤村大地", "さわむらだいち", "サワムラダイチ", "大地", "だいち", "澤村", "さわむら", "Daichi Sawamura", "澤村大地（ハイキュー!!）", "ハイキュー!!の澤村大地", "ハイキューの澤村大地"];
export function hqsawamuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "烏野の主将", classId: "knight", elementId: "brave", subElementId: "earth", hp: 266, atk: 37, spd: 36, form: "humanoid", species: "hqsawamura", skin: "#ffe0d0", hair: "#3a2a22", primary: "#23232e", secondary: "#e8862a", accent: "#ffffff", s1: ["澤村のレシーブ嵐", 186, "earth"], d1: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["澤村の主将の声", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["澤村の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQSUGAWARA_NAMES = ["菅原孝支", "すがわらこうし", "スガワラコウシ", "孝支", "こうし", "菅原", "すがわら", "スガさん", "Koshi Sugawara", "菅原孝支（ハイキュー!!）", "ハイキュー!!の菅原孝支", "ハイキューの菅原孝支"];
export function hqsugawaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爽やかセッター", classId: "priest", elementId: "psycho", subElementId: "water", hp: 248, atk: 35, spd: 40, form: "humanoid", species: "hqsugawara", skin: "#ffe0d0", hair: "#c8ccd4", primary: "#23232e", secondary: "#e8862a", accent: "#57b7e8", s1: ["菅原の癒し", 150, "water"], d1: "味方全体のHPを回復する。", s2: ["菅原のツーアタック", 202, "psycho"], d2: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["菅原の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQENNOSHITA_NAMES = ["縁下力", "えんのしたりから", "エンノシタチカラ", "力", "ちから", "縁下", "えんのした", "Chikara Ennoshita", "縁下力（ハイキュー!!）", "ハイキュー!!の縁下力", "ハイキューの縁下力"];
export function hqennoshitaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "次期主将", classId: "knight", elementId: "earth", subElementId: "battle", hp: 254, atk: 36, spd: 38, form: "humanoid", species: "hqennoshita", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#e8862a", accent: "#ffffff", s1: ["縁下のブロック", 218, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["縁下の堅実嵐", 164, "battle"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["縁下の絆", "味方が全員立っている間、攻撃力が1.2倍になる。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQKINOSHITA_NAMES = ["木下久志", "きのしたひさし", "キノシタヒサシ", "久志", "ひさし", "木下", "きのした", "Hisashi Kinoshita", "木下久志（ハイキュー!!）", "ハイキュー!!の木下久志", "ハイキューの木下久志"];
export function hqkinoshitaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピンチサーバー", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 242, atk: 34, spd: 42, form: "humanoid", species: "hqkinoshita", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#23232e", secondary: "#e8862a", accent: "#ffffff", s1: ["木下のジャンプフローター", 208, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["木下の気合嵐", 172, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["木下の悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQNARITA_NAMES = ["成田一仁", "なりたかずひと", "ナリタカズヒト", "一仁", "かずひと", "成田", "なりた", "Kazuhito Narita", "成田一仁（ハイキュー!!）", "ハイキュー!!の成田一仁", "ハイキューの成田一仁"];
export function hqnaritaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眠そうなブロッカー", classId: "knight", elementId: "earth", subElementId: "ice", hp: 256, atk: 35, spd: 33, form: "humanoid", species: "hqnarita", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#e8862a", accent: "#b8e8f0", s1: ["成田のブロック", 224, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["成田の冷静嵐", 160, "ice"], d2: "敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["成田の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQSHIMIZU_NAMES = ["清水潔子", "しみずきよこ", "シミズキヨコ", "潔子", "きよこ", "清水", "しみず", "Kiyoko Shimizu", "清水潔子（ハイキュー!!）", "ハイキュー!!の清水潔子", "ハイキューの清水潔子"];
export function hqshimizuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "烏野のマネージャー", classId: "priest", elementId: "lovely", subElementId: "water", hp: 240, atk: 33, spd: 39, form: "humanoid", species: "hqshimizu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#f28bb4", s1: ["潔子の癒し", 170, "water"], d1: "味方1体のHPを回復する。", s2: ["潔子の微笑み嵐", 158, "lovely"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["清水の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQYACHI_NAMES = ["谷地仁花", "やちひとか", "ヤチヒトカ", "仁花", "ひとか", "谷地", "やち", "Hitoka Yachi", "谷地仁花（ハイキュー!!）", "ハイキュー!!の谷地仁花", "ハイキューの谷地仁花"];
export function hqyachiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "村人B", classId: "priest", elementId: "lovely", subElementId: "leaf", hp: 238, atk: 32, spd: 41, form: "humanoid", species: "hqyachi", skin: "#ffe0d0", hair: "#e8c85a", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["谷地の応援ポスター", 0, "leaf"], d1: "味方全体のすばやさを1段階アップさせる。", s2: ["谷地の勇気", 196, "lovely"], d2: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["谷地の根性", "致命傷を受けても1度だけHP1で耐える。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQUKAI_NAMES = ["烏養繋心", "うかいけいしん", "ウカイケイシン", "繋心", "けいしん", "烏養", "うかい", "Keishin Ukai", "烏養繋心（ハイキュー!!）", "ハイキュー!!の烏養繋心", "ハイキューの烏養繋心"];
export function hqukaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "烏野のコーチ", classId: "trainer", elementId: "flame", subElementId: "battle", hp: 258, atk: 38, spd: 37, form: "humanoid", species: "hqukai", skin: "#ffe0d0", hair: "#e8c85a", primary: "#23232e", secondary: "#e8862a", accent: "#d92b3a", s1: ["烏養の指示", 0, "flame"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["烏養の檄", 230, "battle"], d2: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["烏養の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQTAKEDA_NAMES = ["武田一鉄", "たけだいってつ", "タケダイッテツ", "一鉄", "いってつ", "武田", "たけだ", "武田先生", "Ittetsu Takeda", "武田一鉄（ハイキュー!!）", "ハイキュー!!の武田一鉄", "ハイキューの武田一鉄"];
export function hqtakedaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熱血顧問", classId: "priest", elementId: "psycho", subElementId: "leaf", hp: 244, atk: 33, spd: 35, form: "humanoid", species: "hqtakeda", skin: "#ffe0d0", hair: "#23232e", primary: "#3a4a5a", secondary: "#ffffff", accent: "#57b7e8", s1: ["武田の励まし", 140, "leaf"], d1: "味方全体のHPを回復する。", s2: ["武田の土下座", 198, "psycho"], d2: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["武田の絆", "味方が全員立っている間、攻撃力が1.2倍になる。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQOIKAWA_NAMES = ["及川徹", "おいかわとおる", "オイカワトオル", "徹", "とおる", "及川", "おいかわ", "大王様", "Toru Oikawa", "及川徹（ハイキュー!!）", "ハイキュー!!の及川徹", "ハイキューの及川徹"];
export function hqoikawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大王様", classId: "mage", elementId: "psycho", subElementId: "water", hp: 260, atk: 39, spd: 43, form: "humanoid", species: "hqoikawa", skin: "#ffe0d0", hair: "#6a4a32", primary: "#ffffff", secondary: "#2a9a9a", accent: "#57b7e8", s1: ["及川のジャンプサーブ", 248, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["及川の王様トス", 0, "water"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["及川の急所", "勘でクリティカル率が30%になる。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQIWAIZUMI_NAMES = ["岩泉一", "いわいずみはじめ", "イワイズミハジメ", "一", "はじめ", "岩泉", "いわいずみ", "岩ちゃん", "Hajime Iwaizumi", "岩泉一（ハイキュー!!）", "ハイキュー!!の岩泉一", "ハイキューの岩泉一"];
export function hqiwaizumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青葉城西のエース", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 264, atk: 40, spd: 38, form: "humanoid", species: "hqiwaizumi", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#2a9a9a", accent: "#d92b3a", s1: ["岩泉のエーススパイク", 258, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。使用後は1ターン休む。", s2: ["岩泉の豪快嵐", 184, "earth"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["岩泉の執念", "ダメージを受けるたび、こうげきが1段階アップする。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQKUNIMI_NAMES = ["国見英", "くにみあきら", "クニミアキラ", "英", "あきら", "国見", "くにみ", "Akira Kunimi", "国見英（ハイキュー!!）", "ハイキュー!!の国見英", "ハイキューの国見英"];
export function hqkunimiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "省エネの天才", classId: "ranger", elementId: "wind", subElementId: "psycho", hp: 246, atk: 35, spd: 40, form: "humanoid", species: "hqkunimi", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#2a9a9a", accent: "#b8e8f0", s1: ["国見のフェイント", 212, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["国見の省エネ嵐", 166, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["国見の悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQKINDAICHI_NAMES = ["金田一勇太郎", "きんだいちゆうたろう", "キンダイチユウタロウ", "勇太郎", "ゆうたろう", "金田一", "きんだいち", "Yutaro Kindaichi", "金田一勇太郎（ハイキュー!!）", "ハイキュー!!の金田一勇太郎", "ハイキューの金田一勇太郎"];
export function hqkindaichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カブ頭のブロッカー", classId: "knight", elementId: "earth", subElementId: "battle", hp: 262, atk: 37, spd: 34, form: "humanoid", species: "hqkindaichi", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#2a9a9a", accent: "#f4c92f", s1: ["金田一のブロック", 236, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["金田一の速攻嵐", 162, "battle"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["金田一の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQUSHIJIMA_NAMES = ["牛島若利", "うしじまわかとし", "ウシジマワカトシ", "若利", "わかとし", "牛島", "うしじま", "Wakatoshi Ushijima", "牛島若利（ハイキュー!!）", "ハイキュー!!の牛島若利", "ハイキューの牛島若利"];
export function hqushijimaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "絶対王者", classId: "hero", elementId: "battle", subElementId: "flame", hp: 268, atk: 40, spd: 36, form: "humanoid", species: "hqushijima", skin: "#ffe0d0", hair: "#5a5a3a", primary: "#ffffff", secondary: "#7a2a3a", accent: "#d92b3a", s1: ["牛島の左腕大砲", 268, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["牛島のジャンプサーブ", 238, "flame"], d2: "敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["牛島の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQTENDO_NAMES = ["天童覚", "てんどうさとり", "テンドウサトリ", "覚", "さとり", "天童", "てんどう", "Satori Tendo", "天童覚（ハイキュー!!）", "ハイキュー!!の天童覚", "ハイキューの天童覚"];
export function hqtendoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゲス・モンスター", classId: "assassin", elementId: "psycho", subElementId: "dark", hp: 252, atk: 36, spd: 44, form: "humanoid", species: "hqtendo", skin: "#ffe0d0", hair: "#d92b3a", primary: "#ffffff", secondary: "#7a2a3a", accent: "#f06292", s1: ["天童のゲスブロック", 222, "psycho"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["天童のミラクル嵐", 170, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["天童の急所", "勘でクリティカル率が30%になる。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQGOSHIKI_NAMES = ["五色工", "ごしきつとむ", "ゴシキツトム", "工", "つとむ", "五色", "ごしき", "Tsutomu Goshiki", "五色工（ハイキュー!!）", "ハイキュー!!の五色工", "ハイキューの五色工"];
export function hqgoshikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "次期エース", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 250, atk: 38, spd: 39, form: "humanoid", species: "hqgoshiki", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#7a2a3a", accent: "#e8862a", s1: ["五色のストレート", 240, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["五色の気合嵐", 166, "battle"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["五色の執念", "ダメージを受けるたび、こうげきが1段階アップする。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQSHIRABU_NAMES = ["白布賢二郎", "しらぶけんじろう", "シラブケンジロウ", "賢二郎", "けんじろう", "白布", "しらぶ", "Kenjiro Shirabu", "白布賢二郎（ハイキュー!!）", "ハイキュー!!の白布賢二郎", "ハイキューの白布賢二郎"];
export function hqshirabuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "堅実なセッター", classId: "mage", elementId: "water", subElementId: "psycho", hp: 246, atk: 34, spd: 41, form: "humanoid", species: "hqshirabu", skin: "#ffe0d0", hair: "#b8a88a", primary: "#ffffff", secondary: "#7a2a3a", accent: "#57b7e8", s1: ["白布の堅実トス", 0, "water"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["白布のツーアタック", 200, "psycho"], d2: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["白布の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQOHIRA_NAMES = ["大平獅音", "おおひられおん", "オオヒラレオン", "獅音", "れおん", "大平", "おおひら", "Reon Ohira", "大平獅音（ハイキュー!!）", "ハイキュー!!の大平獅音", "ハイキューの大平獅音"];
export function hqohiraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白鳥沢の副主将", classId: "knight", elementId: "brave", subElementId: "earth", hp: 260, atk: 37, spd: 35, form: "humanoid", species: "hqohira", skin: "#ffe0d0", hair: "#3a2a22", primary: "#ffffff", secondary: "#7a2a3a", accent: "#f4c92f", s1: ["大平のレシーブ嵐", 190, "earth"], d1: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["大平の癒し", 160, "brave"], d2: "味方1体のHPを回復する。", ab: ["大平の絆", "味方が全員立っている間、攻撃力が1.2倍になる。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HQYAMAGATA_NAMES = ["山形隼人", "やまがたはやと", "ヤマガタハヤト", "隼人", "はやと", "山形", "やまがた", "Hayato Yamagata", "山形隼人（ハイキュー!!）", "ハイキュー!!の山形隼人", "ハイキューの山形隼人"];
export function hqyamagataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白鳥沢のリベロ", classId: "ranger", elementId: "earth", subElementId: "wind", hp: 248, atk: 34, spd: 46, form: "humanoid", species: "hqyamagata", skin: "#ffe0d0", hair: "#23232e", primary: "#7a2a3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["山形のスーパーレシーブ", 214, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["山形の癒し", 145, "wind"], d2: "味方全体のHPを回復する。", ab: ["山形の根性", "致命傷を受けても1度だけHP1で耐える。烏野の共鳴：自分以外のハイキュー!!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBKUROKO_NAMES = ["黒子テツヤ", "くろこてつや", "クロコテツヤ", "テツヤ", "てつや", "Tetsuya Kuroko", "黒子テツヤ（黒子のバスケ）", "黒子のバスケの黒子テツヤ"];
export function kbkurokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幻の6人目", classId: "assassin", elementId: "psycho", subElementId: "wind", hp: 244, atk: 34, spd: 46, form: "humanoid", species: "kbkuroko", skin: "#ffe0d0", hair: "#a8d8f0", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["バニシングドライブ", 216, "psycho"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["イグナイトパス改", 0, "wind"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["ミスディレクション", "攻撃が当たったとき、25%の確率で相手を幻状態にする。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBKAGAMI_NAMES = ["火神大我", "かがみたいが", "カガミタイガ", "火神", "かがみ", "大我", "たいが", "Taiga Kagami", "火神大我（黒子のバスケ）", "黒子のバスケの火神大我"];
export function kbkagamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "誠凛の光", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 264, atk: 40, spd: 42, form: "humanoid", species: "kbkagami", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["メテオジャム", 262, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["ゾーン突入", 0, "battle"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["火神の執念", "ダメージを受けるたび、こうげきが1段階アップする。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBRIKO_NAMES = ["相田リコ", "あいだりこ", "アイダリコ", "相田", "あいだ", "Riko Aida", "相田リコ（黒子のバスケ）", "黒子のバスケの相田リコ"];
export function kbrikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "誠凛の監督", classId: "trainer", elementId: "psycho", subElementId: "lovely", hp: 240, atk: 33, spd: 38, form: "humanoid", species: "kbriko", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#ffffff", secondary: "#23232e", accent: "#f28bb4", s1: ["スキャンの眼", 0, "psycho"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["リコの檄", 198, "lovely"], d2: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["リコの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBHYUGA_NAMES = ["日向順平", "ひゅうがじゅんぺい", "ヒュウガジュンペイ", "順平", "じゅんぺい", "Junpei Hyuga", "日向順平（黒子のバスケ）", "黒子のバスケの日向順平"];
export function kbhyugaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クラッチシューター", classId: "hero", elementId: "flame", subElementId: "brave", hp: 254, atk: 38, spd: 36, form: "humanoid", species: "kbhyuga", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["クラッチタイム", 248, "flame"], d1: "敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["バリアジャンパー", 186, "brave"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["日向の急所", "勘でクリティカル率が30%になる。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBIZUKI_NAMES = ["伊月俊", "いづきしゅん", "イヅキシュン", "伊月", "いづき", "俊", "しゅん", "Shun Izuki", "伊月俊（黒子のバスケ）", "黒子のバスケの伊月俊"];
export function kbizukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イーグルアイ", classId: "mage", elementId: "wind", subElementId: "psycho", hp: 250, atk: 35, spd: 43, form: "humanoid", species: "kbizuki", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#23232e", accent: "#57b7e8", s1: ["イーグルスピアー", 220, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["鷲の司令塔", 0, "psycho"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["伊月の先手", "常に先手で攻撃する。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBKOGANEI_NAMES = ["小金井慎二", "こがねいしんじ", "コガネイシンジ", "小金井", "こがねい", "慎二", "しんじ", "コガ", "Shinji Koganei", "小金井慎二（黒子のバスケ）", "黒子のバスケの小金井慎二"];
export function kbkoganeiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Mr.器用貧乏", classId: "hero", elementId: "leaf", subElementId: "battle", hp: 246, atk: 34, spd: 40, form: "humanoid", species: "kbkoganei", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#ffffff", secondary: "#23232e", accent: "#7ac74f", s1: ["オールレンジシュート", 214, "leaf"], d1: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ニャンコ嵐", 168, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["小金井の悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBMITOBE_NAMES = ["水戸部凛之助", "みとべりんのすけ", "ミトベリンノスケ", "水戸部", "みとべ", "凛之助", "りんのすけ", "Rinnosuke Mitobe", "水戸部凛之助（黒子のバスケ）", "黒子のバスケの水戸部凛之助"];
export function kbmitobeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "寡黙な仕事人", classId: "knight", elementId: "earth", subElementId: "brave", hp: 262, atk: 37, spd: 30, form: "humanoid", species: "kbmitobe", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#23232e", accent: "#b08968", s1: ["フックシュート", 236, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["いぶし銀の壁", 172, "brave"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["水戸部の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBTSUCHIDA_NAMES = ["土田聡史", "つちださとし", "ツチダサトシ", "土田", "つちだ", "聡史", "さとし", "ツッチー", "Satoshi Tsuchida", "土田聡史（黒子のバスケ）", "黒子のバスケの土田聡史"];
export function kbtsuchidaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "誠凛の常識人", classId: "knight", elementId: "earth", subElementId: "leaf", hp: 252, atk: 34, spd: 33, form: "humanoid", species: "kbtsuchida", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#23232e", accent: "#7ac74f", s1: ["リバウンドスマッシュ", 224, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["常識人の嵐", 160, "leaf"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["土田の根性", "致命傷を受けても1度だけHP1で耐える。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBFURIHATA_NAMES = ["降旗光樹", "ふりはたこうき", "フリハタコウキ", "降旗", "ふりはた", "光樹", "こうき", "フリ", "Koki Furihata", "降旗光樹（黒子のバスケ）", "黒子のバスケの降旗光樹"];
export function kbfurihataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "慎重な司令塔", classId: "mage", elementId: "water", subElementId: "psycho", hp: 240, atk: 32, spd: 39, form: "humanoid", species: "kbfurihata", skin: "#ffe0d0", hair: "#a8763e", primary: "#ffffff", secondary: "#23232e", accent: "#57b7e8", s1: ["ロースコアメイク", 0, "water"], d1: "味方全体のすばやさを1段階アップさせる。", s2: ["降旗の勇気", 196, "psycho"], d2: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["降旗の絆", "味方が全員立っている間、攻撃力が1.2倍になる。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBKAWAHARA_NAMES = ["河原浩一", "かわはらこういち", "カワハラコウイチ", "河原", "かわはら", "浩一", "こういち", "Koichi Kawahara", "河原浩一（黒子のバスケ）", "黒子のバスケの河原浩一"];
export function kbkawaharaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "坊主頭の努力家", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 248, atk: 33, spd: 37, form: "humanoid", species: "kbkawahara", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["河原のディフェンス", 212, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["長話アタック", 164, "earth"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["河原の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBFUKUDA_NAMES = ["福田寛", "ふくだひろし", "フクダヒロシ", "福田", "ふくだ", "寛", "ひろし", "Hiroshi Fukuda", "福田寛（黒子のバスケ）", "黒子のバスケの福田寛"];
export function kbfukudaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人助けセンター", classId: "knight", elementId: "earth", subElementId: "water", hp: 258, atk: 35, spd: 31, form: "humanoid", species: "kbfukuda", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#23232e", accent: "#57b7e8", s1: ["福田のプットバック", 230, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["福田の癒し", 160, "water"], d2: "味方1体のHPを回復する。", ab: ["福田の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBKISE_NAMES = ["黄瀬涼太", "きせりょうた", "キセリョウタ", "黄瀬", "きせ", "涼太", "りょうた", "Ryota Kise", "黄瀬涼太（黒子のバスケ）", "黒子のバスケの黄瀬涼太"];
export function kbkiseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コピーの天才", classId: "hero", elementId: "light", subElementId: "wind", hp: 260, atk: 39, spd: 47, form: "humanoid", species: "kbkise", skin: "#ffe0d0", hair: "#e8c85a", primary: "#2a5aa8", secondary: "#ffffff", accent: "#f4c92f", s1: ["パーフェクトコピー", 256, "light"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。使用後は1ターン休む。", s2: ["コピーシュート嵐", 182, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["黄瀬の急所", "勘でクリティカル率が30%になる。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBMIDORIMA_NAMES = ["緑間真太郎", "みどりましんたろう", "ミドリマシンタロウ", "緑間", "みどりま", "真太郎", "しんたろう", "Shintaro Midorima", "緑間真太郎（黒子のバスケ）", "黒子のバスケの緑間真太郎"];
export function kbmidorimaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人事を尽くす男", classId: "mage", elementId: "leaf", subElementId: "light", hp: 258, atk: 38, spd: 35, form: "humanoid", species: "kbmidorima", skin: "#ffe0d0", hair: "#2a8a4a", primary: "#e8862a", secondary: "#ffffff", accent: "#2a8a4a", s1: ["全コートスリー", 252, "leaf"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["ラッキーアイテム", 0, "light"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["緑間の先手", "常に先手で攻撃する。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBAOMINE_NAMES = ["青峰大輝", "あおみねだいき", "アオミネダイキ", "青峰", "あおみね", "大輝", "だいき", "Daiki Aomine", "青峰大輝（黒子のバスケ）", "黒子のバスケの青峰大輝"];
export function kbaomineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "自由なエース", classId: "assassin", elementId: "dark", subElementId: "thunder", hp: 266, atk: 40, spd: 49, form: "humanoid", species: "kbaomine", skin: "#ffe0d0", hair: "#1a2a5e", primary: "#23232e", secondary: "#d92b3a", accent: "#57b7e8", s1: ["フォームレスショット", 260, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["ゾーンの嵐", 184, "thunder"], d2: "敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["青峰の吸収", "与えたダメージの25%だけ自分のHPが回復する。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBMURASAKIBARA_NAMES = ["紫原敦", "むらさきばらあつし", "ムラサキバラアツシ", "紫原", "むらさきばら", "敦", "あつし", "Atsushi Murasakibara", "紫原敦（黒子のバスケ）", "黒子のバスケの紫原敦"];
export function kbmurasakibaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破壊の鉄槌", classId: "knight", elementId: "dark", subElementId: "earth", hp: 272, atk: 40, spd: 28, form: "humanoid", species: "kbmurasakibara", skin: "#ffe0d0", hair: "#8a5aa8", primary: "#ffffff", secondary: "#8a5aa8", accent: "#5a3a7a", s1: ["トールハンマー", 266, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["破壊の壁", 188, "earth"], d2: "敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["紫原の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBAKASHI_NAMES = ["赤司征十郎", "あかしせいじゅうろう", "アカシセイジュウロウ", "赤司", "あかし", "征十郎", "せいじゅうろう", "Seijuro Akashi", "赤司征十郎（黒子のバスケ）", "黒子のバスケの赤司征十郎"];
export function kbakashiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "皇帝", classId: "hero", elementId: "psycho", subElementId: "flame", hp: 262, atk: 39, spd: 45, form: "humanoid", species: "kbakashi", skin: "#ffe0d0", hair: "#d92b3a", primary: "#ffffff", secondary: "#a8d8f0", accent: "#f4c92f", s1: ["アンクルブレイク", 250, "psycho"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["皇帝の眼", 0, "flame"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["赤司の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBMOMOI_NAMES = ["桃井さつき", "ももいさつき", "モモイサツキ", "桃井", "ももい", "さつき", "サツキ", "Satsuki Momoi", "桃井さつき（黒子のバスケ）", "黒子のバスケの桃井さつき"];
export function kbmomoiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "データの女王", classId: "priest", elementId: "lovely", subElementId: "psycho", hp: 238, atk: 32, spd: 40, form: "humanoid", species: "kbmomoi", skin: "#ffe0d0", hair: "#f28bb4", primary: "#23232e", secondary: "#d92b3a", accent: "#f28bb4", s1: ["桃井のデータ分析", 0, "psycho"], d1: "味方全体のすばやさを1段階アップさせる。", s2: ["さつきの癒し", 150, "lovely"], d2: "味方全体のHPを回復する。", ab: ["桃井の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBKASAMATSU_NAMES = ["笠松幸男", "かさまつゆきお", "カサマツユキオ", "笠松", "かさまつ", "幸男", "ゆきお", "Yukio Kasamatsu", "笠松幸男（黒子のバスケ）", "黒子のバスケの笠松幸男"];
export function kbkasamatsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海常の主将", classId: "fighter", elementId: "thunder", subElementId: "battle", hp: 256, atk: 37, spd: 48, form: "humanoid", species: "kbkasamatsu", skin: "#ffe0d0", hair: "#23232e", primary: "#2a5aa8", secondary: "#ffffff", accent: "#f4c92f", s1: ["フェイダウェイジャンパー", 234, "thunder"], d1: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["笠松の檄嵐", 176, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["笠松の執念", "ダメージを受けるたび、こうげきが1段階アップする。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBMORIYAMA_NAMES = ["森山由孝", "もりやまよしたか", "モリヤマヨシタカ", "森山", "もりやま", "由孝", "よしたか", "Yoshitaka Moriyama", "森山由孝（黒子のバスケ）", "黒子のバスケの森山由孝"];
export function kbmoriyamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無回転シューター", classId: "ranger", elementId: "wind", subElementId: "lovely", hp: 250, atk: 36, spd: 41, form: "humanoid", species: "kbmoriyama", skin: "#ffe0d0", hair: "#23232e", primary: "#2a5aa8", secondary: "#ffffff", accent: "#f28bb4", s1: ["無回転シュート", 228, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["森山のナンパ嵐", 166, "lovely"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["森山の悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBHAYAKAWA_NAMES = ["早川充洋", "はやかわみつひろ", "ハヤカワミツヒロ", "充洋", "みつひろ", "Mitsuhiro Hayakawa", "早川充洋（黒子のバスケ）", "黒子のバスケの早川充洋"];
export function kbhayakawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リバウンド番長", classId: "fighter", elementId: "flame", subElementId: "earth", hp: 258, atk: 36, spd: 42, form: "humanoid", species: "kbhayakawa", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#2a5aa8", secondary: "#ffffff", accent: "#e8862a", s1: ["オフェンスリバウンド", 232, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["早川の熱血嵐", 174, "earth"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["早川の根性", "致命傷を受けても1度だけHP1で耐える。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBTAKAO_NAMES = ["高尾和成", "たかおかずなり", "タカオカズナリ", "高尾", "たかお", "和成", "かずなり", "鷹の目", "Kazunari Takao", "高尾和成（黒子のバスケ）", "黒子のバスケの高尾和成"];
export function kbtakaoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鷹の目を持つ秀徳の司令塔", classId: "mage", elementId: "wind", subElementId: "psycho", hp: 248, atk: 34, spd: 45, form: "humanoid", species: "kbtakao", skin: "#ffe0d0", hair: "#23232e", primary: "#e8862a", secondary: "#23232e", accent: "#57b7e8", s1: ["高尾の鷹の目パス", 0, "wind"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["高尾のスカイレイアップ", 212, "wind"], d2: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["高尾の急所", "クリティカル率が30%に上がる。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBIMAYOSHI_NAMES = ["今吉翔一", "いまよししょういち", "イマヨシショウイチ", "今吉", "いまよし", "翔一", "しょういち", "Shoichi Imayoshi", "今吉翔一（黒子のバスケ）", "黒子のバスケの今吉翔一"];
export function kbimayoshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "腹黒い桐皇の主将", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 252, atk: 36, spd: 38, form: "humanoid", species: "kbimayoshi", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#7a4fd0", s1: ["今吉のブザービーター", 228, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["今吉の心理戦嵐", 172, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["今吉の悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBSAKURAI_NAMES = ["桜井良", "さくらいりょう", "サクライリョウ", "桜井", "さくらい", "謝りキノコ", "Ryo Sakurai", "桜井良（黒子のバスケ）", "黒子のバスケの桜井良"];
export function kbsakuraiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謝りキノコの特攻隊長", classId: "ranger", elementId: "leaf", subElementId: "wind", hp: 242, atk: 35, spd: 42, form: "humanoid", species: "kbsakurai", skin: "#ffe0d0", hair: "#6d4c41", primary: "#23232e", secondary: "#ffffff", accent: "#7ac74f", s1: ["桜井のクイックリリース", 220, "leaf"], d1: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["桜井の謝罪嵐", 164, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["桜井の根性", "致命傷を受けても1度だけHP1で耐える。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBWAKAMATSU_NAMES = ["若松孝輔", "わかまつこうすけ", "ワカマツコウスケ", "若松", "わかまつ", "孝輔", "こうすけ", "Kosuke Wakamatsu", "若松孝輔（黒子のバスケ）", "黒子のバスケの若松孝輔"];
export function kbwakamatsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熱血センター", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 262, atk: 39, spd: 36, form: "humanoid", species: "kbwakamatsu", skin: "#ffe0d0", hair: "#e8c85a", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["若松のどっせーいダンク", 252, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。使用後は1ターン休む。", s2: ["若松の熱血嵐", 176, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["若松の執念", "ダメージを受けるたび、こうげきが1段階アップする。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBSUSA_NAMES = ["諏佐佳典", "すさよしのり", "スサヨシノリ", "諏佐", "すさ", "佳典", "よしのり", "Yoshinori Susa", "諏佐佳典（黒子のバスケ）", "黒子のバスケの諏佐佳典"];
export function kbsusaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桐皇の副主将", classId: "knight", elementId: "earth", subElementId: "brave", hp: 256, atk: 36, spd: 34, form: "humanoid", species: "kbsusa", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#b08968", s1: ["諏佐の堅実シュート", 224, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["諏佐の癒し", 165, "brave"], d2: "味方1体のHPを回復する。", ab: ["諏佐の絆", "味方が全員立っている間、攻撃力が1.2倍になる。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBHIMURO_NAMES = ["氷室辰也", "ひむろたつや", "ヒムロタツヤ", "氷室", "ひむろ", "辰也", "たつや", "陽炎のシュート", "Tatsuya Himuro", "氷室辰也（黒子のバスケ）", "黒子のバスケの氷室辰也"];
export function kbhimuroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陽炎のシューター", classId: "hero", elementId: "ice", subElementId: "brave", hp: 254, atk: 38, spd: 40, form: "humanoid", species: "kbhimuro", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#7a4fd0", accent: "#7fd4e8", s1: ["陽炎のシュート", 236, "ice"], d1: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["氷室のフェイク嵐", 170, "brave"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["氷室の急所", "クリティカル率が30%に上がる。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBOKAMURA_NAMES = ["岡村建一", "おかむらけんいち", "オカムラケンイチ", "岡村", "おかむら", "建一", "けんいち", "Kenichi Okamura", "岡村建一（黒子のバスケ）", "黒子のバスケの岡村建一"];
export function kbokamuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陽泉の主将", classId: "knight", elementId: "earth", subElementId: "battle", hp: 268, atk: 38, spd: 28, form: "humanoid", species: "kbokamura", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#7a4fd0", accent: "#b08968", s1: ["岡村のパワーダンク", 256, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["岡村の威圧嵐", 168, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["岡村の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBRYUWEI_NAMES = ["劉偉", "りゅううぇい", "リュウウェイ", "りゅうえい", "劉偉アル", "Wei Liu", "Ryu Wei", "劉偉（黒子のバスケ）", "黒子のバスケの劉偉"];
export function kbryuweiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "中国からの留学生", classId: "knight", elementId: "water", subElementId: "earth", hp: 264, atk: 37, spd: 30, form: "humanoid", species: "kbryuwei", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#7a4fd0", accent: "#57b7e8", s1: ["劉偉のフックシュート", 238, "water"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["劉偉のアル嵐", 166, "earth"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["劉偉の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBFUKUI_NAMES = ["福井健介", "ふくいけんすけ", "フクイケンスケ", "健介", "けんすけ", "Kensuke Fukui", "福井健介（黒子のバスケ）", "黒子のバスケの福井健介"];
export function kbfukuiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陽泉の副主将", classId: "mage", elementId: "water", subElementId: "psycho", hp: 244, atk: 34, spd: 41, form: "humanoid", species: "kbfukui", skin: "#ffe0d0", hair: "#5d4037", primary: "#ffffff", secondary: "#7a4fd0", accent: "#57b7e8", s1: ["福井のゲームメイク", 0, "water"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["福井の正確パス嵐", 162, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["福井の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBMIBUCHI_NAMES = ["実渕玲央", "みぶちれお", "ミブチレオ", "実渕", "みぶち", "玲央", "れお", "夜叉", "Reo Mibuchi", "実渕玲央（黒子のバスケ）", "黒子のバスケの実渕玲央"];
export function kbmibuchiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜叉", classId: "hero", elementId: "dark", subElementId: "lovely", hp: 252, atk: 38, spd: 39, form: "humanoid", species: "kbmibuchi", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#57b7e8", accent: "#e83e8c", s1: ["実渕の虚空", 240, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["実渕の天の嵐", 176, "lovely"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["実渕の悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBHAYAMA_NAMES = ["葉山小太郎", "はやまこたろう", "ハヤマコタロウ", "小太郎", "こたろう", "雷獣", "Kotaro Hayama", "葉山小太郎（黒子のバスケ）", "黒子のバスケの葉山小太郎"];
export function kbhayamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雷獣", classId: "fighter", elementId: "thunder", subElementId: "wind", hp: 250, atk: 37, spd: 48, form: "humanoid", species: "kbhayama", skin: "#ffe0d0", hair: "#a8763e", primary: "#ffffff", secondary: "#57b7e8", accent: "#f4c92f", s1: ["雷轟のドリブル", 232, "thunder"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["葉山の雷獣嵐", 178, "wind"], d2: "敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["葉山の先手", "常に先手で攻撃する。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBNEBUYA_NAMES = ["根武谷永吉", "ねぶやえいきち", "ネブヤエイキチ", "根武谷", "ねぶや", "永吉", "えいきち", "Eikichi Nebuya", "根武谷永吉（黒子のバスケ）", "黒子のバスケの根武谷永吉"];
export function kbnebuyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剛力", classId: "knight", elementId: "earth", subElementId: "metal", hp: 270, atk: 40, spd: 26, form: "humanoid", species: "kbnebuya", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#57b7e8", accent: "#b08968", s1: ["根武谷のパワープレイ", 264, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["根武谷の筋肉嵐", 172, "metal"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["根武谷の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBMAYUZUMI_NAMES = ["黛千尋", "まゆずみちひろ", "マユズミチヒロ", "黛", "まゆずみ", "Chihiro Mayuzumi", "黛千尋（黒子のバスケ）", "黒子のバスケの黛千尋"];
export function kbmayuzumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "新型の幻の6人目", classId: "assassin", elementId: "psycho", subElementId: "dark", hp: 246, atk: 35, spd: 44, form: "humanoid", species: "kbmayuzumi", skin: "#ffe0d0", hair: "#9aa5b8", primary: "#ffffff", secondary: "#57b7e8", accent: "#7a4fd0", s1: ["黛の視線誘導パス", 0, "psycho"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["黛の幻影シュート", 208, "dark"], d2: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["黛の悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBNIJIMURA_NAMES = ["虹村修造", "にじむらしゅうぞう", "ニジムラシュウゾウ", "虹村", "にじむら", "修造", "しゅうぞう", "Shuzo Nijimura", "虹村修造（黒子のバスケ）", "黒子のバスケの虹村修造"];
export function kbnijimuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "帝光の前主将", classId: "hero", elementId: "brave", subElementId: "battle", hp: 260, atk: 39, spd: 42, form: "humanoid", species: "kbnijimura", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#57b7e8", accent: "#d92b3a", s1: ["虹村のパワーダンク", 254, "brave"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。使用後は1ターン休む。", s2: ["虹村の号令", 0, "battle"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["虹村の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBHANAMIYA_NAMES = ["花宮真", "はなみやまこと", "ハナミヤマコト", "花宮", "はなみや", "悪童", "Makoto Hanamiya", "花宮真（黒子のバスケ）", "黒子のバスケの花宮真"];
export function kbhanamiyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪童", classId: "mage", elementId: "dark", subElementId: "creepy", hp: 248, atk: 36, spd: 40, form: "humanoid", species: "kbhanamiya", skin: "#ffe0d0", hair: "#23232e", primary: "#2e7d32", secondary: "#ffffff", accent: "#9a5cf0", s1: ["花宮の蜘蛛の巣", 224, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["花宮のラフプレー嵐", 174, "creepy"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["花宮の悪戯", "攻撃が当たったとき、25%の確率で相手を恐怖状態にする。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KBKIYOSHI_NAMES = ["木吉鉄平", "きよしてっぺい", "キヨシテッペイ", "木吉", "きよし", "鉄心", "Teppei Kiyoshi", "木吉鉄平（黒子のバスケ）", "黒子のバスケの木吉鉄平"];
export function kbkiyoshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉄心", classId: "knight", elementId: "earth", subElementId: "brave", hp: 266, atk: 38, spd: 32, form: "humanoid", species: "kbkiyoshi", skin: "#ffe0d0", hair: "#5d4037", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["バイスクロー", 248, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["木吉の癒し", 170, "brave"], d2: "味方全体のHPを回復する。", ab: ["木吉の根性", "致命傷を受けても1度だけHP1で耐える。キセキの共鳴：自分以外の黒子のバスケの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDSAKURAGI_NAMES = ["桜木花道", "さくらぎはなみち", "サクラギハナミチ", "桜木", "さくらぎ", "花道", "はなみち", "天才桜木", "Hanamichi Sakuragi", "桜木花道（SLAM DUNK）", "SLAM DUNKの桜木花道", "スラムダンクの桜木花道", "桜木花道（スラムダンク）"];
export function sdsakuragiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才リバウンド王", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 264, atk: 39, spd: 44, form: "humanoid", species: "sdsakuragi", skin: "#ffe0d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#23232e", s1: ["桜木のリバウンドダンク", 258, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。使用後は1ターン休む。", s2: ["桜木の天才嵐", 180, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["桜木の執念", "ダメージを受けるたび、こうげきが1段階アップする。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDRUKAWA_NAMES = ["流川楓", "るかわかえで", "ルカワカエデ", "流川", "るかわ", "Kaede Rukawa", "流川楓（SLAM DUNK）", "SLAM DUNKの流川楓", "スラムダンクの流川楓", "流川楓（スラムダンク）"];
export function sdrukawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "湘北のエース", classId: "hero", elementId: "wind", subElementId: "dark", hp: 258, atk: 40, spd: 46, form: "humanoid", species: "sdrukawa", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#23232e", s1: ["流川のワンハンドダンク", 262, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["流川のドライブ嵐", 182, "dark"], d2: "敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["流川の急所", "クリティカル率が30%に上がる。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDAKAGI_NAMES = ["赤木剛憲", "あかぎたけのり", "アカギタケノリ", "赤木", "あかぎ", "剛憲", "たけのり", "ゴリ", "Takenori Akagi", "赤木剛憲（SLAM DUNK）", "SLAM DUNKの赤木剛憲", "スラムダンクの赤木剛憲", "赤木剛憲（スラムダンク）"];
export function sdakagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゴリラ主将", classId: "knight", elementId: "earth", subElementId: "brave", hp: 272, atk: 40, spd: 28, form: "humanoid", species: "sdakagi", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#23232e", s1: ["ゴリラダンク", 268, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["赤木の号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["赤木の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDMITSUI_NAMES = ["三井寿", "みついひさし", "ミツイヒサシ", "三井", "みつい", "ミッチー", "Hisashi Mitsui", "三井寿（SLAM DUNK）", "SLAM DUNKの三井寿", "スラムダンクの三井寿", "三井寿（スラムダンク）"];
export function sdmitsuiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎の男", classId: "hero", elementId: "flame", subElementId: "light", hp: 250, atk: 38, spd: 38, form: "humanoid", species: "sdmitsui", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["三井の3ポイントシュート", 242, "flame"], d1: "敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["三井の炎の嵐", 178, "light"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["三井の根性", "致命傷を受けても1度だけHP1で耐える。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDMIYAGI_NAMES = ["宮城リョータ", "みやぎりょーた", "ミヤギリョータ", "宮城", "みやぎ", "リョータ", "りょーた", "Ryota Miyagi", "宮城リョータ（SLAM DUNK）", "SLAM DUNKの宮城リョータ", "スラムダンクの宮城リョータ", "宮城リョータ（スラムダンク）"];
export function sdmiyagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "電光石火のポイントガード", classId: "assassin", elementId: "wind", subElementId: "thunder", hp: 248, atk: 36, spd: 49, form: "humanoid", species: "sdmiyagi", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#23232e", s1: ["宮城の電光ドライブ", 232, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["宮城の速攻嵐", 168, "thunder"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["宮城の先手", "常に先手で攻撃する。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDKOGURE_NAMES = ["木暮公延", "こぐれきみのぶ", "コグレキミノブ", "木暮", "こぐれ", "公延", "きみのぶ", "小暮公延", "メガネ君", "Kiminobu Kogure", "木暮公延（SLAM DUNK）", "SLAM DUNKの木暮公延", "スラムダンクの木暮公延", "木暮公延（スラムダンク）"];
export function sdkogureCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "湘北の副主将", classId: "mage", elementId: "light", subElementId: "brave", hp: 242, atk: 33, spd: 34, form: "humanoid", species: "sdkogure", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#57b7e8", s1: ["木暮の正確シュート", 214, "light"], d1: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["木暮の癒し", 150, "brave"], d2: "味方全体のHPを回復する。", ab: ["木暮の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDHARUKO_NAMES = ["赤木晴子", "あかぎはるこ", "アカギハルコ", "晴子", "はるこ", "Haruko Akagi", "赤木晴子（SLAM DUNK）", "SLAM DUNKの赤木晴子", "スラムダンクの赤木晴子", "赤木晴子（スラムダンク）"];
export function sdharukoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バスケ好きの少女", classId: "mage", elementId: "lovely", subElementId: "light", hp: 236, atk: 30, spd: 36, form: "humanoid", species: "sdharuko", skin: "#ffe0d0", hair: "#6d4c41", primary: "#ffffff", secondary: "#26355e", accent: "#f06292", s1: ["晴子の声援シュート", 196, "lovely"], d1: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["晴子の癒し", 165, "light"], d2: "味方1体のHPを回復する。", ab: ["晴子の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDAYAKO_NAMES = ["井上彩子", "いのうえあやこ", "イノウエアヤコ", "彩子", "あやこ", "アヤコ", "Ayako Inoue", "井上彩子（SLAM DUNK）", "SLAM DUNKの井上彩子", "スラムダンクの井上彩子", "井上彩子（スラムダンク）"];
export function sdayakoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "湘北のマネージャー", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 244, atk: 34, spd: 38, form: "humanoid", species: "sdayako", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["彩子のハリセン", 222, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["彩子の号令", 0, "flame"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["彩子の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDANZAI_NAMES = ["安西光義", "あんざいみつよし", "アンザイミツヨシ", "安西", "あんざい", "光義", "みつよし", "安西先生", "あんざいせんせい", "Mitsuyoshi Anzai", "安西光義（SLAM DUNK）", "SLAM DUNKの安西光義", "スラムダンクの安西光義", "安西光義（スラムダンク）"];
export function sdanzaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白髪の名将", classId: "knight", elementId: "brave", subElementId: "light", hp: 258, atk: 32, spd: 24, form: "humanoid", species: "sdanzai", skin: "#ffe0d0", hair: "#ffffff", primary: "#8d6e63", secondary: "#ffffff", accent: "#d92b3a", s1: ["安西の号令", 0, "brave"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["安西の癒し", 170, "light"], d2: "味方全体のHPを回復する。", ab: ["安西の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDUOZUMI_NAMES = ["魚住純", "うおずみじゅん", "ウオズミジュン", "魚住", "うおずみ", "Jun Uozumi", "魚住純（SLAM DUNK）", "SLAM DUNKの魚住純", "スラムダンクの魚住純", "魚住純（スラムダンク）"];
export function sduozumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陵南の巨塔", classId: "knight", elementId: "earth", subElementId: "battle", hp: 274, atk: 40, spd: 26, form: "humanoid", species: "sduozumi", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["魚住のパワーダンク", 266, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["魚住の威圧嵐", 176, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["魚住の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDSENDOH_NAMES = ["仙道彰", "せんどうあきら", "センドウアキラ", "仙道", "せんどう", "Akira Sendoh", "仙道彰（SLAM DUNK）", "SLAM DUNKの仙道彰", "スラムダンクの仙道彰", "仙道彰（スラムダンク）"];
export function sdsendohCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陵南の天才エース", classId: "hero", elementId: "water", subElementId: "wind", hp: 262, atk: 39, spd: 44, form: "humanoid", species: "sdsendoh", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#57b7e8", s1: ["仙道の華麗ドライブ", 254, "water"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["仙道の爽風嵐", 180, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["仙道の急所", "クリティカル率が30%に上がる。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDFUJIMA_NAMES = ["藤真健司", "ふじまけんじ", "フジマケンジ", "藤真", "ふじま", "健司", "けんじ", "Kenji Fujima", "藤真健司（SLAM DUNK）", "SLAM DUNKの藤真健司", "スラムダンクの藤真健司", "藤真健司（スラムダンク）"];
export function sdfujimaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "翔陽の司令塔", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 252, atk: 37, spd: 42, form: "humanoid", species: "sdfujima", skin: "#ffe0d0", hair: "#6d4c41", primary: "#2e7d32", secondary: "#ffffff", accent: "#f4c92f", s1: ["藤真のゲームメイク", 0, "psycho"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["藤真の冷静シュート", 226, "wind"], d2: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["藤真の悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDHANAGATA_NAMES = ["花形透", "はながたとおる", "ハナガタトオル", "花形", "はながた", "透", "とおる", "Toru Hanagata", "花形透（SLAM DUNK）", "SLAM DUNKの花形透", "スラムダンクの花形透", "花形透（スラムダンク）"];
export function sdhanagataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "翔陽の大黒柱", classId: "knight", elementId: "earth", subElementId: "psycho", hp: 266, atk: 38, spd: 30, form: "humanoid", species: "sdhanagata", skin: "#ffe0d0", hair: "#23232e", primary: "#2e7d32", secondary: "#ffffff", accent: "#57b7e8", s1: ["花形のフェイダウェイ", 240, "earth"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["花形のゴール下嵐", 174, "psycho"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["花形の根性", "致命傷を受けても1度だけHP1で耐える。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDMAKI_NAMES = ["牧紳一", "まきしんいち", "マキシンイチ", "牧", "まき", "紳一", "しんいち", "Shinichi Maki", "牧紳一（SLAM DUNK）", "SLAM DUNKの牧紳一", "スラムダンクの牧紳一", "牧紳一（スラムダンク）"];
export function sdmakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海南の帝王", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 268, atk: 40, spd: 40, form: "humanoid", species: "sdmaki", skin: "#c68642", hair: "#23232e", primary: "#6a3d9a", secondary: "#ffffff", accent: "#f4c92f", s1: ["牧の電光突破", 260, "thunder"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["牧の号令", 0, "battle"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["牧の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDKIYOTA_NAMES = ["清田信長", "きよたのぶなが", "キヨタノブナガ", "清田", "きよた", "信長", "のぶなが", "Nobunaga Kiyota", "清田信長（SLAM DUNK）", "SLAM DUNKの清田信長", "スラムダンクの清田信長", "清田信長（スラムダンク）"];
export function sdkiyotaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海南の野生児", classId: "assassin", elementId: "wind", subElementId: "flame", hp: 246, atk: 36, spd: 47, form: "humanoid", species: "sdkiyota", skin: "#ffe0d0", hair: "#23232e", primary: "#6a3d9a", secondary: "#ffffff", accent: "#e8862a", s1: ["清田の猿ダンク", 238, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["清田の熱血嵐", 166, "flame"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["清田の執念", "ダメージを受けるたび、こうげきが1段階アップする。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDJIN_NAMES = ["神宗一郎", "じんそういちろう", "ジンソウイチロウ", "宗一郎", "そういちろう", "Soichiro Jin", "神宗一郎（SLAM DUNK）", "SLAM DUNKの神宗一郎", "スラムダンクの神宗一郎", "神宗一郎（スラムダンク）"];
export function sdjinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海南のシューター", classId: "hero", elementId: "light", subElementId: "flame", hp: 250, atk: 37, spd: 36, form: "humanoid", species: "sdjin", skin: "#ffe0d0", hair: "#23232e", primary: "#6a3d9a", secondary: "#ffffff", accent: "#f4c92f", s1: ["神の3ポイントシュート", 244, "light"], d1: "敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["神の正確パス嵐", 172, "flame"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["神の急所", "クリティカル率が30%に上がる。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDSAWAKITA_NAMES = ["沢北栄治", "さわきたえいじ", "サワキタエイジ", "沢北", "さわきた", "栄治", "Eiji Sawakita", "沢北栄治（SLAM DUNK）", "SLAM DUNKの沢北栄治", "スラムダンクの沢北栄治", "沢北栄治（スラムダンク）"];
export function sdsawakitaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山王のエース", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 264, atk: 40, spd: 45, form: "humanoid", species: "sdsawakita", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["沢北のレイアップ", 262, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["沢北の疾風嵐", 182, "wind"], d2: "敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["沢北の先手", "常に先手で攻撃する。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SDKAWATA_NAMES = ["河田雅史", "かわたまさし", "カワタマサシ", "河田", "かわた", "雅史", "まさし", "Masashi Kawata", "河田雅史（SLAM DUNK）", "SLAM DUNKの河田雅史", "スラムダンクの河田雅史", "河田雅史（スラムダンク）"];
export function sdkawataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山王の鉄壁", classId: "knight", elementId: "metal", subElementId: "earth", hp: 276, atk: 40, spd: 27, form: "humanoid", species: "sdkawata", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#23232e", accent: "#57b7e8", s1: ["河田のパワーダンク", 268, "metal"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["河田の鉄壁嵐", 178, "earth"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["河田の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。湘北の共鳴：自分以外のSLAM DUNKの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPRYOMA_NAMES = ["越前リョーマ", "えちぜんりょーま", "エチゼンリョーマ", "越前", "えちぜん", "リョーマ", "りょーま", "Ryoma Echizen", "越前リョーマ（テニスの王子様）", "テニスの王子様の越前リョーマ", "テニプリの越前リョーマ", "越前リョーマ（テニプリ）"];
export function tpryomaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青学の王子様", classId: "hero", elementId: "wind", subElementId: "thunder", hp: 252, atk: 38, spd: 46, form: "humanoid", species: "tpryoma", skin: "#ffe0d0", hair: "#1e4634", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d92b3a", s1: ["ツイストサーブ", 246, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["リョーマのドライブ嵐", 178, "thunder"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["リョーマの急所", "クリティカル率が30%に上がる。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPTEZUKA_NAMES = ["手塚国光", "てづかくにみつ", "テヅカクニミツ", "手塚", "てづか", "国光", "くにみつ", "Kunimitsu Tezuka", "手塚国光（テニスの王子様）", "テニスの王子様の手塚国光", "テニプリの手塚国光", "手塚国光（テニプリ）"];
export function tptezukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青学の部長", classId: "knight", elementId: "ice", subElementId: "brave", hp: 260, atk: 39, spd: 40, form: "humanoid", species: "tptezuka", skin: "#ffe0d0", hair: "#6d4c41", primary: "#2a4d9b", secondary: "#ffffff", accent: "#57b7e8", s1: ["零式ドロップショット", 252, "ice"], d1: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。クールタイム1。", s2: ["手塚の号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["手塚の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPFUJI_NAMES = ["不二周助", "ふじしゅうすけ", "フジシュウスケ", "不二", "ふじ", "周助", "しゅうすけ", "Shusuke Fuji", "不二周助（テニスの王子様）", "テニスの王子様の不二周助", "テニプリの不二周助", "不二周助（テニプリ）"];
export function tpfujiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青学の天才", classId: "mage", elementId: "wind", subElementId: "psycho", hp: 254, atk: 38, spd: 42, form: "humanoid", species: "tpfuji", skin: "#ffe0d0", hair: "#8d6e63", primary: "#2a4d9b", secondary: "#ffffff", accent: "#57b7e8", s1: ["不二の燕返し", 248, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["不二の白鯨嵐", 180, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["不二の悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPKIKUMARU_NAMES = ["菊丸英二", "きくまるえいじ", "キクマルエイジ", "菊丸", "きくまる", "英二", "Eiji Kikumaru", "菊丸英二（テニスの王子様）", "テニスの王子様の菊丸英二", "テニプリの菊丸英二", "菊丸英二（テニプリ）"];
export function tpkikumaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青学のアクロバット", classId: "assassin", elementId: "flame", subElementId: "wind", hp: 244, atk: 35, spd: 48, form: "humanoid", species: "tpkikumaru", skin: "#ffe0d0", hair: "#d92b3a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#e8862a", s1: ["菊丸のアクロバットボレー", 234, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["菊丸の分身嵐", 170, "wind"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["菊丸の先手", "常に先手で攻撃する。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPOISHI_NAMES = ["大石秀一郎", "おおいししゅういちろう", "オオイシシュウイチロウ", "大石", "おおいし", "秀一郎", "しゅういちろう", "Shuichiro Oishi", "大石秀一郎（テニスの王子様）", "テニスの王子様の大石秀一郎", "テニプリの大石秀一郎", "大石秀一郎（テニプリ）"];
export function tpoishiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青学の副部長", classId: "knight", elementId: "earth", subElementId: "brave", hp: 256, atk: 36, spd: 38, form: "humanoid", species: "tpoishi", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["大石のムーンボレー", 228, "earth"], d1: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["大石の癒し", 160, "brave"], d2: "味方全体のHPを回復する。", ab: ["大石の絆", "味方が全員立っている間、攻撃力が1.2倍になる。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPINUI_NAMES = ["乾貞治", "いぬいさだはる", "イヌイサダハル", "乾", "いぬい", "貞治", "さだはる", "Sadaharu Inui", "乾貞治（テニスの王子様）", "テニスの王子様の乾貞治", "テニプリの乾貞治", "乾貞治（テニプリ）"];
export function tpinuiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "データテニスの申し子", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 250, atk: 37, spd: 39, form: "humanoid", species: "tpinui", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#57b7e8", s1: ["乾のデータサーブ", 236, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["乾の解析嵐", 174, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["乾の吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPKAWAMURA_NAMES = ["河村隆", "かわむらたかし", "カワムラタカシ", "河村", "かわむら", "隆", "たかし", "Takashi Kawamura", "河村隆（テニスの王子様）", "テニスの王子様の河村隆", "テニプリの河村隆", "河村隆（テニプリ）"];
export function tpkawamuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バーニングな寿司屋の息子", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 262, atk: 40, spd: 30, form: "humanoid", species: "tpkawamura", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#e8862a", s1: ["バーニング波動球", 258, "flame"], d1: "敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["河村の燃える嵐", 176, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["河村の根性", "致命傷を受けても1度だけHP1で耐える。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPMOMOSHIRO_NAMES = ["桃城武", "ももしろたけし", "モモシロタケシ", "桃城", "ももしろ", "桃ちゃん", "ももちゃん", "Takeshi Momoshiro", "桃城武（テニスの王子様）", "テニスの王子様の桃城武", "テニプリの桃城武", "桃城武（テニプリ）"];
export function tpmomoshiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青学のパワープレイヤー", classId: "fighter", elementId: "earth", subElementId: "flame", hp: 256, atk: 38, spd: 36, form: "humanoid", species: "tpmomoshiro", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#57b7e8", s1: ["ダンクスマッシュ", 244, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["桃城のジャックナイフ嵐", 172, "flame"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["桃城の執念", "ダメージを受けるたび、こうげきが1段階アップする。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPKAIDO_NAMES = ["海堂薫", "かいどうかおる", "カイドウカオル", "海堂", "かいどう", "薫", "かおる", "マムシ", "Kaoru Kaido", "海堂薫（テニスの王子様）", "テニスの王子様の海堂薫", "テニプリの海堂薫", "海堂薫（テニプリ）"];
export function tpkaidoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青学のマムシ", classId: "assassin", elementId: "poison", subElementId: "wind", hp: 250, atk: 37, spd: 41, form: "humanoid", species: "tpkaido", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2e7d32", s1: ["スネイク", 240, "poison"], d1: "敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["海堂のブーメランスネイク嵐", 170, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["海堂の吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPATOBE_NAMES = ["跡部景吾", "あとべきご", "アトベケイゴ", "跡部", "あとべ", "景吾", "けいご", "Keigo Atobe", "跡部景吾（テニスの王子様）", "テニスの王子様の跡部景吾", "テニプリの跡部景吾", "跡部景吾（テニプリ）"];
export function tpatobeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷帝の帝王", classId: "hero", elementId: "ice", subElementId: "brave", hp: 264, atk: 40, spd: 42, form: "humanoid", species: "tpatobe", skin: "#ffe0d0", hair: "#8d6e63", primary: "#e8e8f0", secondary: "#26355e", accent: "#57b7e8", s1: ["破滅への輪舞曲", 262, "ice"], d1: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。クールタイム1。", s2: ["跡部の号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["跡部の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPOSHITARI_NAMES = ["忍足侑士", "おしたりゆうし", "オシタリユウシ", "忍足", "おしたり", "侑士", "ゆうし", "Yuushi Oshitari", "忍足侑士（テニスの王子様）", "テニスの王子様の忍足侑士", "テニプリの忍足侑士", "忍足侑士（テニプリ）"];
export function tposhitariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷帝の天才", classId: "mage", elementId: "psycho", subElementId: "water", hp: 252, atk: 38, spd: 39, form: "humanoid", species: "tposhitari", skin: "#ffe0d0", hair: "#3a4a8c", primary: "#e8e8f0", secondary: "#26355e", accent: "#57b7e8", s1: ["巨熊落とし", 242, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["忍足の冷静な嵐", 174, "water"], d2: "敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["忍足の悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPMUKAHI_NAMES = ["向日岳人", "むかひがくと", "ムカヒガクト", "向日", "むかひ", "岳人", "がくと", "Gakuto Mukahi", "向日岳人（テニスの王子様）", "テニスの王子様の向日岳人", "テニプリの向日岳人", "向日岳人（テニプリ）"];
export function tpmukahiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷帝のアクロバット", classId: "assassin", elementId: "wind", subElementId: "flame", hp: 242, atk: 35, spd: 49, form: "humanoid", species: "tpmukahi", skin: "#ffe0d0", hair: "#d92b3a", primary: "#e8e8f0", secondary: "#26355e", accent: "#e8862a", s1: ["向日のムーンサルトボレー", 236, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["向日の跳躍嵐", 168, "flame"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["向日の先手", "常に先手で攻撃する。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPSHISHIDO_NAMES = ["宍戸亮", "ししどりょう", "シシドリョウ", "宍戸", "ししど", "亮", "りょう", "Ryo Shishido", "宍戸亮（テニスの王子様）", "テニスの王子様の宍戸亮", "テニプリの宍戸亮", "宍戸亮（テニプリ）"];
export function tpshishidoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷帝の激ダサ魂", classId: "fighter", elementId: "thunder", subElementId: "battle", hp: 248, atk: 37, spd: 44, form: "humanoid", species: "tpshishido", skin: "#ffe0d0", hair: "#6d4c41", primary: "#e8e8f0", secondary: "#26355e", accent: "#f4c92f", s1: ["宍戸のライジングカウンター", 240, "thunder"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["宍戸の執念嵐", 170, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["宍戸の執念", "ダメージを受けるたび、こうげきが1段階アップする。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPAKUTAGAWA_NAMES = ["芥川慈郎", "あくたがわじろう", "アクタガワジロウ", "芥川", "あくたがわ", "慈郎", "じろう", "Jirou Akutagawa", "芥川慈郎（テニスの王子様）", "テニスの王子様の芥川慈郎", "テニプリの芥川慈郎", "芥川慈郎（テニプリ）"];
export function tpakutagawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷帝の眠れる天才", classId: "mage", elementId: "lovely", subElementId: "wind", hp: 240, atk: 34, spd: 40, form: "humanoid", species: "tpakutagawa", skin: "#ffe0d0", hair: "#e8a13a", primary: "#e8e8f0", secondary: "#26355e", accent: "#f06292", s1: ["芥川のマジックボレー", 228, "lovely"], d1: "敵1体を近距離から打つ。20%の確率で相手をねむけ状態にする。", s2: ["芥川の癒し", 155, "wind"], d2: "味方全体のHPを回復する。", ab: ["芥川の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPKABAJI_NAMES = ["樺地崇弘", "かばじむねひろ", "カバジムネヒロ", "樺地", "かばじ", "崇弘", "むねひろ", "Munehiro Kabaji", "樺地崇弘（テニスの王子様）", "テニスの王子様の樺地崇弘", "テニプリの樺地崇弘", "樺地崇弘（テニプリ）"];
export function tpkabajiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷帝の巨漢", classId: "knight", elementId: "earth", subElementId: "metal", hp: 276, atk: 40, spd: 25, form: "humanoid", species: "tpkabaji", skin: "#ffe0d0", hair: "#6d4c41", primary: "#e8e8f0", secondary: "#26355e", accent: "#57b7e8", s1: ["樺地のパワーショット", 266, "earth"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["樺地の威圧嵐", 176, "metal"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["樺地の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPHIYOSHI_NAMES = ["日吉若", "ひよしわかし", "ヒヨシワカシ", "日吉", "ひよし", "若", "わかし", "Wakashi Hiyoshi", "日吉若（テニスの王子様）", "テニスの王子様の日吉若", "テニプリの日吉若", "日吉若（テニプリ）"];
export function tphiyoshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "下剋上の男", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 246, atk: 36, spd: 43, form: "humanoid", species: "tphiyoshi", skin: "#ffe0d0", hair: "#6d4c41", primary: "#e8e8f0", secondary: "#26355e", accent: "#d92b3a", s1: ["演武テニス・下剋上", 238, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["日吉の演武嵐", 168, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["日吉の急所", "クリティカル率が30%に上がる。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPYUKIMURA_NAMES = ["幸村精市", "ゆきむらせいいち", "ユキムラセイイチ", "幸村", "ゆきむら", "精市", "せいいち", "Seiichi Yukimura", "幸村精市（テニスの王子様）", "テニスの王子様の幸村精市", "テニプリの幸村精市", "幸村精市（テニプリ）"];
export function tpyukimuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "立海の神の子", classId: "hero", elementId: "light", subElementId: "psycho", hp: 266, atk: 40, spd: 43, form: "humanoid", species: "tpyukimura", skin: "#ffe0d0", hair: "#3a4a8c", primary: "#f4c92f", secondary: "#23232e", accent: "#57b7e8", s1: ["幸村の五感剥奪", 260, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["幸村の号令", 0, "light"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["幸村の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPSANADA_NAMES = ["真田弦一郎", "さなだげんいちろう", "サナダゲンイチロウ", "真田", "さなだ", "弦一郎", "げんいちろう", "Genichirou Sanada", "真田弦一郎（テニスの王子様）", "テニスの王子様の真田弦一郎", "テニプリの真田弦一郎", "真田弦一郎（テニプリ）"];
export function tpsanadaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "立海の皇帝", classId: "knight", elementId: "thunder", subElementId: "flame", hp: 268, atk: 40, spd: 41, form: "humanoid", species: "tpsanada", skin: "#ffe0d0", hair: "#23232e", primary: "#f4c92f", secondary: "#23232e", accent: "#d92b3a", s1: ["風林火山・雷", 262, "thunder"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["真田の火の嵐", 180, "flame"], d2: "敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["真田の根性", "致命傷を受けても1度だけHP1で耐える。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPYANAGI_NAMES = ["柳蓮二", "やなぎれんじ", "ヤナギレンジ", "蓮二", "れんじ", "Renji Yanagi", "柳蓮二（テニスの王子様）", "テニスの王子様の柳蓮二", "テニプリの柳蓮二", "柳蓮二（テニプリ）"];
export function tpyanagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "立海のデータマン", classId: "mage", elementId: "water", subElementId: "psycho", hp: 252, atk: 37, spd: 38, form: "humanoid", species: "tpyanagi", skin: "#ffe0d0", hair: "#6d4c41", primary: "#f4c92f", secondary: "#23232e", accent: "#57b7e8", s1: ["空蝉", 240, "water"], d1: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["柳のデータ嵐", 172, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["柳の吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPMARUI_NAMES = ["丸井ブン太", "まるいぶんた", "マルイブンタ", "丸井", "まるい", "ブン太", "ぶんた", "Bunta Marui", "丸井ブン太（テニスの王子様）", "テニスの王子様の丸井ブン太", "テニプリの丸井ブン太", "丸井ブン太（テニプリ）"];
export function tpmaruiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "立海の天才的ボレーヤー", classId: "assassin", elementId: "lovely", subElementId: "wind", hp: 244, atk: 35, spd: 45, form: "humanoid", species: "tpmarui", skin: "#ffe0d0", hair: "#d92b3a", primary: "#f4c92f", secondary: "#23232e", accent: "#f06292", s1: ["綱渡り", 234, "lovely"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["丸井の鉄柱当て嵐", 166, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["丸井の先手", "常に先手で攻撃する。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPJACKAL_NAMES = ["ジャッカル桑原", "ジャッカル・桑原", "じゃっかるくわはら", "ジャッカルクワハラ", "ジャッカル", "じゃっかる", "桑原", "くわはら", "Jackal Kuwahara", "ジャッカル桑原（テニスの王子様）", "テニスの王子様のジャッカル桑原", "テニプリのジャッカル桑原", "ジャッカル桑原（テニプリ）"];
export function tpjackalCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "立海の鉄壁ディフェンダー", classId: "knight", elementId: "metal", subElementId: "earth", hp: 260, atk: 36, spd: 34, form: "humanoid", species: "tpjackal", skin: "#ffe0d0", hair: "#23232e", primary: "#f4c92f", secondary: "#23232e", accent: "#57b7e8", s1: ["ジャッカルのファイアーサーブ", 238, "metal"], d1: "敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ジャッカルの鉄壁嵐", 170, "earth"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ジャッカルの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPNIOU_NAMES = ["仁王雅治", "におうまさはる", "ニオウマサハル", "仁王", "におう", "雅治", "まさはる", "Masaharu Niou", "仁王雅治（テニスの王子様）", "テニスの王子様の仁王雅治", "テニプリの仁王雅治", "仁王雅治（テニプリ）"];
export function tpniouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "立海の詐欺師", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 248, atk: 37, spd: 42, form: "humanoid", species: "tpniou", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#f4c92f", secondary: "#23232e", accent: "#7cc7ff", s1: ["仁王のイリュージョン", 242, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["仁王の詐術嵐", 172, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["仁王の悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPYAGYU_NAMES = ["柳生比呂士", "やぎゅうひろし", "ヤギュウヒロシ", "柳生", "やぎゅう", "比呂士", "ひろし", "Hiroshi Yagyu", "柳生比呂士（テニスの王子様）", "テニスの王子様の柳生比呂士", "テニプリの柳生比呂士", "柳生比呂士（テニプリ）"];
export function tpyagyuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "立海の紳士", classId: "hero", elementId: "light", subElementId: "metal", hp: 254, atk: 38, spd: 37, form: "humanoid", species: "tpyagyu", skin: "#ffe0d0", hair: "#5a3a8c", primary: "#f4c92f", secondary: "#23232e", accent: "#57b7e8", s1: ["レーザービーム", 248, "light"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["柳生の紳士の嵐", 174, "metal"], d2: "敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["柳生の急所", "クリティカル率が30%に上がる。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPKIRIHARA_NAMES = ["切原赤也", "きりはらあかや", "キリハラアカヤ", "切原", "きりはら", "赤也", "あかや", "Akaya Kirihara", "切原赤也（テニスの王子様）", "テニスの王子様の切原赤也", "テニプリの切原赤也", "切原赤也（テニプリ）"];
export function tpkiriharaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "立海の赤い悪魔", classId: "fighter", elementId: "dark", subElementId: "flame", hp: 250, atk: 39, spd: 44, form: "humanoid", species: "tpkirihara", skin: "#ffe0d0", hair: "#23232e", primary: "#f4c92f", secondary: "#23232e", accent: "#d92b3a", s1: ["ナックルサーブ", 252, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["切原の悪魔嵐", 176, "flame"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["切原の執念", "ダメージを受けるたび、こうげきが1段階アップする。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TPSHIRAISHI_NAMES = ["白石蔵ノ介", "しらいしくらのすけ", "シライシクラノスケ", "白石", "しらいし", "蔵ノ介", "くらのすけ", "Kuranosuke Shiraishi", "白石蔵ノ介（テニスの王子様）", "テニスの王子様の白石蔵ノ介", "テニプリの白石蔵ノ介", "白石蔵ノ介（テニプリ）"];
export function tpshiraishiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四天宝寺の聖書", classId: "hero", elementId: "light", subElementId: "poison", hp: 260, atk: 39, spd: 40, form: "humanoid", species: "tpshiraishi", skin: "#ffe0d0", hair: "#c8b8a8", primary: "#2e7d32", secondary: "#ffffff", accent: "#f4c92f", s1: ["白石の円卓ショット", 254, "light"], d1: "敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["白石の癒し", 160, "poison"], d2: "味方全体のHPを回復する。", ab: ["白石の絆", "味方が全員立っている間、攻撃力が1.2倍になる。青学の共鳴：自分以外のテニスの王子様の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJIPPO_NAMES = ["幕之内一歩", "まくのうちいっぽ", "マクノウチイッポ", "幕之内", "まくのうち", "一歩", "いっぽ", "Ippo Makunouchi", "幕之内一歩（はじめの一歩）", "はじめの一歩の幕之内一歩", "幕之内一歩（はじめの一歩）"];
export function hjippoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鴨川ジムのデンプシーロール", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 258, atk: 39, spd: 43, form: "humanoid", species: "hjippo", skin: "#ffe0d0", hair: "#23232e", primary: "#2e7d32", secondary: "#ffffff", accent: "#d92b3a", s1: ["デンプシーロール", 256, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["一歩のガゼルパンチ嵐", 174, "flame"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["一歩の根性", "致命傷を受けても1度だけHP1で耐える。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJMIYATA_NAMES = ["宮田一郎", "みやたいちろう", "ミヤタイチロウ", "Ichiro Miyata", "宮田一郎（はじめの一歩）", "はじめの一歩の宮田一郎"];
export function hjmiyataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "朱雀のカウンター", classId: "assassin", elementId: "wind", subElementId: "thunder", hp: 250, atk: 38, spd: 47, form: "humanoid", species: "hjmiyata", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#2a4d9b", accent: "#d92b3a", s1: ["ジョルトカウンター", 254, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["朱雀", 182, "thunder"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["宮田の急所", "クリティカル率が30%に上がる。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJTAKAMURA_NAMES = ["鷹村守", "たかむらまもる", "タカムラマモル", "鷹村", "たかむら", "Mamoru Takamura", "鷹村守（はじめの一歩）", "はじめの一歩の鷹村守"];
export function hjtakamuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熊殺しの世界王者", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 285, atk: 40, spd: 38, form: "humanoid", species: "hjtakamura", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["鷹村の豪腕", 272, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["熊殺しの咆哮", 186, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["鷹村の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJKIMURA_NAMES = ["木村達也", "きむらたつや", "キムラタツヤ", "Tatsuya Kimura", "木村達也（はじめの一歩）", "はじめの一歩の木村達也"];
export function hjkimuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ドラゴンフィッシュ", classId: "fighter", elementId: "water", subElementId: "wind", hp: 246, atk: 36, spd: 40, form: "humanoid", species: "hjkimura", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#57b7e8", s1: ["ドラゴンフィッシュブロー", 242, "water"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["木村の連打嵐", 168, "wind"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["木村の執念", "ダメージを受けるたび、こうげきが1段階アップする。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJAOKI_NAMES = ["青木勝", "あおきまさる", "アオキマサル", "Masaru Aoki", "青木勝（はじめの一歩）", "はじめの一歩の青木勝"];
export function hjaokiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カエルパンチの男", classId: "fighter", elementId: "earth", subElementId: "lovely", hp: 244, atk: 35, spd: 42, form: "humanoid", species: "hjaoki", skin: "#ffe0d0", hair: "#23232e", primary: "#2e7d32", secondary: "#ffffff", accent: "#f4c92f", s1: ["カエルパンチ", 238, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["よそ見パンチ", 0, "lovely"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["青木の悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJITAGAKI_NAMES = ["板垣学", "いたがきまなぶ", "イタガキマナブ", "板垣", "いたがき", "Manabu Itagaki", "板垣学（はじめの一歩）", "はじめの一歩の板垣学"];
export function hjitagakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クロノスの申し子", classId: "assassin", elementId: "thunder", subElementId: "wind", hp: 248, atk: 37, spd: 50, form: "humanoid", species: "hjitagaki", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#2a4d9b", accent: "#57b7e8", s1: ["板垣の神速カウンター", 244, "thunder"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["クロノスの残像嵐", 172, "wind"], d2: "敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["板垣の先手", "常に先手で攻撃する。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJKAMOGAWA_NAMES = ["鴨川源二", "かもがわげんじ", "カモガワゲンジ", "鴨川", "かもがわ", "Genji Kamogawa", "鴨川源二（はじめの一歩）", "はじめの一歩の鴨川源二"];
export function hjkamogawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉄拳の会長", classId: "knight", elementId: "metal", subElementId: "brave", hp: 262, atk: 38, spd: 28, form: "humanoid", species: "hjkamogawa", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["鉄拳指導", 240, "metal"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["鴨川の号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["鴨川の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJYAGI_NAMES = ["八木晴彦", "やぎはるひこ", "ヤギハルヒコ", "Haruhiko Yagi", "八木晴彦（はじめの一歩）", "はじめの一歩の八木晴彦"];
export function hjyagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の王", classId: "mage", elementId: "dark", subElementId: "water", hp: 236, atk: 33, spd: 34, form: "humanoid", species: "hjyagi", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["闇の王のツモ", 232, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["八木の釣り竿嵐", 166, "water"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["八木の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJFUJII_NAMES = ["藤井稔", "ふじいみのる", "フジイミノル", "Minoru Fujii", "藤井稔（はじめの一歩）", "はじめの一歩の藤井稔"];
export function hjfujiiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月刊ボクシングファンの記者", classId: "mage", elementId: "psycho", subElementId: "light", hp: 234, atk: 32, spd: 36, form: "humanoid", species: "hjfujii", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#57b7e8", s1: ["藤井の取材メモ", 228, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["フラッシュ撮影嵐", 164, "light"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["藤井の絆", "味方が全員立っている間、攻撃力が1.2倍になる。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJMASHIBA_NAMES = ["間柴了", "ましばりょう", "マシバリョウ", "Ryo Mashiba", "間柴了（はじめの一歩）", "はじめの一歩の間柴了"];
export function hjmashibaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死神のフリッカー", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 256, atk: 39, spd: 44, form: "humanoid", species: "hjmashiba", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#5a3a8c", accent: "#d92b3a", s1: ["フリッカージャブ", 248, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["死神のチョッピングライト", 178, "metal"], d2: "敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["間柴の悪戯", "攻撃が当たったとき、25%の確率で相手を恐怖状態にする。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJSENDO_NAMES = ["千堂武士", "せんどうたけし", "センドウタケシ", "千堂", "せんどう", "Takeshi Sendo", "千堂武士（はじめの一歩）", "はじめの一歩の千堂武士"];
export function hjsendoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "浪速の虎", classId: "fighter", elementId: "flame", subElementId: "earth", hp: 264, atk: 40, spd: 39, form: "humanoid", species: "hjsendo", skin: "#ffe0d0", hair: "#23232e", primary: "#e8862a", secondary: "#23232e", accent: "#d92b3a", s1: ["スマッシュ", 266, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["虎の咆哮嵐", 180, "earth"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["千堂の根性", "致命傷を受けても1度だけHP1で耐える。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJDATE_NAMES = ["伊達英二", "だてえいじ", "ダテエイジ", "Eiji Date", "伊達英二（はじめの一歩）", "はじめの一歩の伊達英二"];
export function hjdateCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心臓破りのベテラン", classId: "hero", elementId: "light", subElementId: "battle", hp: 258, atk: 38, spd: 37, form: "humanoid", species: "hjdate", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ハートブレイクショット", 252, "light"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["伊達の冷静な連打", 170, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を封印状態にする。", ab: ["伊達の吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJVOLG_NAMES = ["ヴォルグ・ザンギエフ", "ヴォルグザンギエフ", "ぼるぐざんぎえふ", "ボルグザンギエフ", "ヴォルグ", "ぼるぐ", "Alexander Volg Zangief", "Volg Zangief", "ヴォルグ・ザンギエフ（はじめの一歩）", "はじめの一歩のヴォルグ・ザンギエフ", "はじめの一歩のヴォルグザンギエフ"];
export function hjvolgCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白い牙", classId: "assassin", elementId: "ice", subElementId: "wind", hp: 254, atk: 38, spd: 45, form: "humanoid", species: "hjvolg", skin: "#ffe0d0", hair: "#e8c85a", primary: "#ffffff", secondary: "#d92b3a", accent: "#57b7e8", s1: ["ホワイトファング", 250, "ice"], d1: "敵1体を近距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["ヴォルグの連撃嵐", 174, "wind"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ヴォルグの先手", "常に先手で攻撃する。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJRICARDO_NAMES = ["リカルド・マルティネス", "リカルドマルティネス", "りかるどまるてぃねす", "リカルド・マルチネス", "リカルドマルチネス", "りかるどまるちねす", "リカルド", "Ricardo Martinez", "リカルド・マルティネス（はじめの一歩）", "はじめの一歩のリカルド・マルティネス", "はじめの一歩のリカルドマルティネス"];
export function hjricardoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無敗の絶対王者", classId: "hero", elementId: "light", subElementId: "metal", hp: 280, atk: 40, spd: 42, form: "humanoid", species: "hjricardo", skin: "#ffe0d0", hair: "#23232e", primary: "#2e7d32", secondary: "#ffffff", accent: "#d92b3a", s1: ["リカルドの完璧な右", 270, "light"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["王者のジャブ嵐", 184, "metal"], d2: "敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["リカルドの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJKUMI_NAMES = ["間柴久美", "ましばくみ", "マシバクミ", "Kumi Mashiba", "間柴久美（はじめの一歩）", "はじめの一歩の間柴久美"];
export function hjkumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リングサイドの応援団", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 232, atk: 30, spd: 38, form: "humanoid", species: "hjkumi", skin: "#ffe0d0", hair: "#23232e", primary: "#f06292", secondary: "#ffffff", accent: "#f4c92f", s1: ["久美の手当て", 176, "lovely"], d1: "味方1体のHPを回復する。", s2: ["久美の声援嵐", 158, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["久美の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJHIROKO_NAMES = ["幕之内寛子", "まくのうちひろこ", "マクノウチヒロコ", "Hiroko Makunouchi", "幕之内寛子（はじめの一歩）", "はじめの一歩の幕之内寛子"];
export function hjhirokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "釣船屋の母", classId: "hero", elementId: "water", subElementId: "lovely", hp: 238, atk: 31, spd: 30, form: "humanoid", species: "hjhiroko", skin: "#ffe0d0", hair: "#23232e", primary: "#57b7e8", secondary: "#ffffff", accent: "#f06292", s1: ["寛子の漁師飯", 188, "water"], d1: "味方1体のHPを回復する。", s2: ["母の声援", 0, "lovely"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["寛子の絆", "味方が全員立っている間、攻撃力が1.2倍になる。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJYAMADA_NAMES = ["山田直道", "やまだなおみち", "ヤマダナオミチ", "ハンマー・ナオ", "ハンマーナオ", "はんまーなお", "Naomichi Yamada", "山田直道（はじめの一歩）", "はじめの一歩の山田直道"];
export function hjyamadaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハンマー・ナオ", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 242, atk: 35, spd: 41, form: "humanoid", species: "hjyamada", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ハンマーパンチ", 240, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["直道の突進嵐", 166, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["直道の根性", "致命傷を受けても1度だけHP1で耐える。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const HJSAWAMURA_NAMES = ["沢村竜平", "さわむらりゅうへい", "サワムラリュウヘイ", "沢村", "さわむら", "Ryuhei Sawamura", "沢村竜平（はじめの一歩）", "はじめの一歩の沢村竜平"];
export function hjsawamuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔弾の射手", classId: "assassin", elementId: "dark", subElementId: "thunder", hp: 252, atk: 39, spd: 46, form: "humanoid", species: "hjsawamura", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#26355e", accent: "#57b7e8", s1: ["魔弾", 258, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["沢村の狙撃嵐", 176, "thunder"], d2: "敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["沢村の急所", "クリティカル率が30%に上がる。鴨川の共鳴：自分以外のはじめの一歩の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSMARUO_NAMES = ["丸尾栄一郎", "まるおえいいちろう", "マルオエイイチロウ", "エーちゃん", "えーちゃん", "Eiichiro Maruo", "丸尾栄一郎（ベイビーステップ）", "ベイビーステップの丸尾栄一郎"];
export function bsmaruoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ノートの申し子", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 240, atk: 34, spd: 39, form: "humanoid", species: "bsmaruo", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#2a4d9b", accent: "#57b7e8", s1: ["丸尾のデータショット", 236, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["丸尾の分析嵐", 168, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["丸尾の吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSTAKAZAKI_NAMES = ["鷹崎奈津", "たかさきなつ", "タカサキナツ", "鷹崎", "たかさき", "Natsu Takasaki", "鷹崎奈津（ベイビーステップ）", "ベイビーステップの鷹崎奈津"];
export function bstakazakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元気いっぱいのテニス少女", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 238, atk: 34, spd: 44, form: "humanoid", species: "bstakazaki", skin: "#ffe0d0", hair: "#8d6e63", primary: "#f06292", secondary: "#ffffff", accent: "#f4c92f", s1: ["奈津のスマッシュ", 234, "lovely"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["奈津の応援", 158, "flame"], d2: "味方全体のHPを回復する。", ab: ["奈津の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSEGAWA_NAMES = ["江川逞", "えがわたくま", "エガワタクマ", "江川", "えがわ", "Takuma Egawa", "江川逞（ベイビーステップ）", "ベイビーステップの江川逞"];
export function bsegawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破天荒のプロ", classId: "fighter", elementId: "thunder", subElementId: "flame", hp: 260, atk: 40, spd: 43, form: "humanoid", species: "bsegawa", skin: "#ffe0d0", hair: "#8d6e63", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["江川のビッグサーブ", 262, "thunder"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["江川の豪打嵐", 182, "flame"], d2: "敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["江川の執念", "ダメージを受けるたび、こうげきが1段階アップする。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSFUKAZAWA_NAMES = ["深沢諭吉", "深澤諭吉", "ふかざわゆきち", "フカザワユキチ", "諭吉", "ゆきち", "Yukichi Fukazawa", "深沢諭吉（ベイビーステップ）", "ベイビーステップの深沢諭吉", "ベイビーステップの深澤諭吉"];
export function bsfukazawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "情報通のアニキ分", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 236, atk: 32, spd: 40, form: "humanoid", species: "bsfukazawa", skin: "#ffe0d0", hair: "#5a3a22", primary: "#f5821f", secondary: "#57b7e8", accent: "#f4c92f", s1: ["諭吉のデータメモ", 228, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["諭吉の情報嵐", 164, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["諭吉の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSTAJIMA_NAMES = ["田島勇樹", "たじまゆうき", "タジマユウキ", "勇樹", "ゆうき", "Yuuki Tajima", "田島勇樹（ベイビーステップ）", "ベイビーステップの田島勇樹"];
export function bstajimaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才児のやんちゃ坊主", classId: "hero", elementId: "thunder", subElementId: "wind", hp: 228, atk: 30, spd: 48, form: "humanoid", species: "bstajima", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["勇樹の天才ショット", 232, "thunder"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["勇樹のやんちゃ嵐", 160, "wind"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["勇樹の先手", "常に先手で行動する。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSNABAE_NAMES = ["難波江優", "なばえゆう", "ナバエユウ", "難波江", "なばえ", "Yu Nabae", "難波江優（ベイビーステップ）", "ベイビーステップの難波江優"];
export function bsnabaeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オールAの優等生", classId: "mage", elementId: "psycho", subElementId: "light", hp: 252, atk: 37, spd: 41, form: "humanoid", species: "bsnabae", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#26355e", accent: "#57b7e8", s1: ["難波江のAショット", 248, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["難波江の解析嵐", 172, "light"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["難波江の急所", "クリティカル率が30%に上がる。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSARAYA_NAMES = ["荒谷寛", "あらやひろし", "アラヤヒロシ", "荒谷", "あらや", "Hiroshi Araya", "荒谷寛（ベイビーステップ）", "ベイビーステップの荒谷寛"];
export function bsarayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "超攻撃的ベースライナー", classId: "fighter", elementId: "flame", subElementId: "earth", hp: 268, atk: 40, spd: 42, form: "humanoid", species: "bsaraya", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["荒谷のフルショット", 262, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["荒谷の咆哮嵐", 178, "earth"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["荒谷の執念", "ダメージを受けるたび、こうげきが1段階アップする。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSIWASA_NAMES = ["岩佐博水", "いわさひろみ", "イワサヒロミ", "岩佐", "いわさ", "Hiromi Iwasa", "岩佐博水（ベイビーステップ）", "ベイビーステップの岩佐博水"];
export function bsiwasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "軌道を描く芸術家", classId: "mage", elementId: "water", subElementId: "psycho", hp: 242, atk: 34, spd: 36, form: "humanoid", species: "bsiwasa", skin: "#ffe0d0", hair: "#3a2e22", primary: "#ffffff", secondary: "#2e7d32", accent: "#57b7e8", s1: ["岩佐のドロップ", 236, "water"], d1: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["岩佐の軌道アート嵐", 166, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["岩佐の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSMONMA_NAMES = ["門馬歩夢", "門馬尚", "もんまあゆむ", "モンマアユム", "門馬", "もんま", "Ayumu Monma", "門馬歩夢（ベイビーステップ）", "ベイビーステップの門馬歩夢", "ベイビーステップの門馬尚"];
export function bsmonmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "日本テニス界の大黒柱", classId: "knight", elementId: "metal", subElementId: "brave", hp: 272, atk: 39, spd: 34, form: "humanoid", species: "bsmonma", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#f5821f", s1: ["門馬の大黒柱ショット", 256, "metal"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["門馬の号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["門馬の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSMIYAGAWA_NAMES = ["宮川卓也", "みやがわたくや", "ミヤガワタクヤ", "宮川", "みやがわ", "Takuya Miyagawa", "宮川卓也（ベイビーステップ）", "ベイビーステップの宮川卓也"];
export function bsmiyagawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "七色のストローク", classId: "hero", elementId: "wind", subElementId: "water", hp: 246, atk: 35, spd: 43, form: "humanoid", species: "bsmiyagawa", skin: "#ffe0d0", hair: "#8d6e63", primary: "#57b7e8", secondary: "#ffffff", accent: "#f06292", s1: ["宮川の七色球", 240, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["宮川の昆布茶", 176, "water"], d2: "味方1体のHPを回復する。", ab: ["宮川の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSSHIMIZU_NAMES = ["清水亜希", "しみずあき", "シミズアキ", "亜希", "あき", "Aki Shimizu", "清水亜希（ベイビーステップ）", "ベイビーステップの清水亜希"];
export function bsshimizuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "機械のような精密さ", classId: "assassin", elementId: "ice", subElementId: "water", hp: 250, atk: 38, spd: 45, form: "humanoid", species: "bsshimizu", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#b39ddb", accent: "#57b7e8", s1: ["清水の精密ショット", 250, "ice"], d1: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。クールタイム1。", s2: ["清水の精密嵐", 170, "water"], d2: "敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["清水の急所", "クリティカル率が30%に上がる。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSOKADA_NAMES = ["岡田隆行", "おかだたかゆき", "オカダタカユキ", "岡田", "おかだ", "Takayuki Okada", "岡田隆行（ベイビーステップ）", "ベイビーステップの岡田隆行"];
export function bsokadaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ライジングの速攻型", classId: "assassin", elementId: "dark", subElementId: "thunder", hp: 240, atk: 36, spd: 47, form: "humanoid", species: "bsokada", skin: "#ffe0d0", hair: "#23232e", primary: "#3a4256", secondary: "#f4c92f", accent: "#9a5cf0", s1: ["岡田のライジング", 244, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["岡田の速攻嵐", 168, "thunder"], d2: "敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["岡田の先手", "常に先手で行動する。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BSAOI_NAMES = ["青井コーチ", "青井竜平", "あおいりゅうへい", "アオイリュウヘイ", "あおいこーち", "アオイコーチ", "青井", "あおい", "Ryuhei Aoi", "青井コーチ（ベイビーステップ）", "ベイビーステップの青井コーチ", "ベイビーステップの青井竜平"];
export function bsaoiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無気力な元プロ", classId: "knight", elementId: "earth", subElementId: "brave", hp: 258, atk: 36, spd: 30, form: "humanoid", species: "bsaoi", skin: "#ffe0d0", hair: "#3a2e22", primary: "#5a6b4a", secondary: "#23232e", accent: "#f5821f", s1: ["青井の特殊メニュー", 238, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["青井の号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["青井の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ベイビーステップの共鳴：自分以外のベイビーステップの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KDMARIN_NAMES = ["喜多川海夢", "きたがわまりん", "キタガワマリン", "海夢", "まりん", "マリン", "Marin Kitagawa", "喜多川海夢（着せ恋）", "着せ恋の喜多川海夢", "その着せ替え人形は恋をするの喜多川海夢"];
export function kdmarinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "好きに真っ直ぐなギャル", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 248, atk: 36, spd: 44, form: "humanoid", species: "kdmarin", skin: "#ffe0d0", hair: "#f4c95d", primary: "#ffffff", secondary: "#26355e", accent: "#ff5f9e", s1: ["海夢のギャルスマイル", 242, "lovely"], d1: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["海夢の好きパワー嵐", 172, "flame"], d2: "敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["海夢の悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。着せ恋の共鳴：自分以外のその着せ替え人形は恋をするの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KDWAKANA_NAMES = ["五条新菜", "ごじょうわかな", "ゴジョウワカナ", "新菜", "わかな", "Wakana Gojo", "五条新菜（着せ恋）", "着せ恋の五条新菜", "その着せ替え人形は恋をするの五条新菜"];
export function kdwakanaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雛人形の頭師を目指す少年", classId: "mage", elementId: "light", subElementId: "metal", hp: 244, atk: 33, spd: 35, form: "humanoid", species: "kdwakana", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["新菜の採寸メジャー", 230, "metal"], d1: "敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["新菜の手作り衣装", 164, "light"], d2: "味方全体のHPを回復する。", ab: ["新菜の絆", "味方が全員立っている間、攻撃力が1.2倍になる。着せ恋の共鳴：自分以外のその着せ替え人形は恋をするの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KDSAJUNA_NAMES = ["乾紗寿叶", "いぬいさじゅな", "イヌイサジュナ", "紗寿叶", "さじゅな", "ジュジュ", "じゅじゅ", "Sajuna Inui", "乾紗寿叶（着せ恋）", "着せ恋の乾紗寿叶", "その着せ替え人形は恋をするの乾紗寿叶"];
export function kdsajunaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人気コスプレイヤー・ジュジュ", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 236, atk: 37, spd: 46, form: "humanoid", species: "kdsajuna", skin: "#ffe0d0", hair: "#f7a8c4", primary: "#23232e", secondary: "#d92b3a", accent: "#ff5f9e", s1: ["紗寿叶の黒百合", 246, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["紗寿叶のゴスロリ嵐", 168, "lovely"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["紗寿叶の急所", "クリティカル率が30%に上がる。着せ恋の共鳴：自分以外のその着せ替え人形は恋をするの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KDSHINJU_NAMES = ["乾心寿", "いぬいしんじゅ", "イヌイシンジュ", "心寿", "しんじゅ", "Shinju Inui", "乾心寿（着せ恋）", "着せ恋の乾心寿", "その着せ替え人形は恋をするの乾心寿"];
export function kdshinjuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "専属カメラマンの妹", classId: "priest", elementId: "water", subElementId: "lovely", hp: 242, atk: 31, spd: 38, form: "humanoid", species: "kdshinju", skin: "#ffe0d0", hair: "#f7a8c4", primary: "#e8dcc0", secondary: "#57b7e8", accent: "#ff5f9e", s1: ["心寿のフラッシュ", 226, "light"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["心寿の手当て", 178, "lovely"], d2: "味方1体のHPを回復する。", ab: ["心寿の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。着せ恋の共鳴：自分以外のその着せ替え人形は恋をするの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KDNOWA_NAMES = ["菅谷乃羽", "すがやのわ", "スガヤノワ", "乃羽", "のわ", "Nowa Sugaya", "菅谷乃羽（着せ恋）", "着せ恋の菅谷乃羽", "その着せ替え人形は恋をするの菅谷乃羽"];
export function kdnowaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カラオケ好きの友達", classId: "hero", elementId: "thunder", subElementId: "lovely", hp: 238, atk: 32, spd: 42, form: "humanoid", species: "kdnowa", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["乃羽のカラオケ", 232, "thunder"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["乃羽のノリノリ嵐", 162, "lovely"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["乃羽の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。着せ恋の共鳴：自分以外のその着せ替え人形は恋をするの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KDKAORU_NAMES = ["五条薫", "ごじょうかおる", "ゴジョウカオル", "薫じいちゃん", "かおるじいちゃん", "Kaoru Gojo", "五条薫（着せ恋）", "着せ恋の五条薫", "その着せ替え人形は恋をするの五条薫"];
export function kdkaoruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雛人形の頭師", classId: "knight", elementId: "earth", subElementId: "light", hp: 254, atk: 34, spd: 26, form: "humanoid", species: "kdkaoru", skin: "#ffe0d0", hair: "#b8b8b8", primary: "#3a4256", secondary: "#e8dcc0", accent: "#f4c92f", s1: ["薫の頭師の技", 240, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["薫の号令", 0, "light"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["薫の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。着せ恋の共鳴：自分以外のその着せ替え人形は恋をするの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KDSOICHIRO_NAMES = ["喜多川宗一郎", "きたがわそういちろう", "キタガワソウイチロウ", "宗一郎", "そういちろう", "Soichiro Kitagawa", "喜多川宗一郎（着せ恋）", "着せ恋の喜多川宗一郎", "その着せ替え人形は恋をするの喜多川宗一郎"];
export function kdsoichiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海夢の父", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 250, atk: 33, spd: 32, form: "humanoid", species: "kdsoichiro", skin: "#ffe0d0", hair: "#3a2e22", primary: "#57b7e8", secondary: "#ffffff", accent: "#f5821f", s1: ["宗一郎の手料理", 184, "flame"], d1: "味方1体のHPを回復する。", s2: ["宗一郎の父の背中", 0, "lovely"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["宗一郎の絆", "味方が全員立っている間、攻撃力が1.2倍になる。着せ恋の共鳴：自分以外のその着せ替え人形は恋をするの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KDSUZUKA_NAMES = ["伊藤涼香", "いとうすずか", "イトウスズカ", "涼香", "すずか", "Suzuka Ito", "伊藤涼香（着せ恋）", "着せ恋の伊藤涼香", "その着せ替え人形は恋をするの伊藤涼香"];
export function kdsuzukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コスプレ撮影の達人", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 240, atk: 32, spd: 40, form: "humanoid", species: "kdsuzuka", skin: "#ffe0d0", hair: "#cbb27a", primary: "#a8b89a", secondary: "#ffffff", accent: "#e583c8", s1: ["涼香のシャッター", 234, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["涼香の撮影嵐", 164, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["涼香の吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。着せ恋の共鳴：自分以外のその着せ替え人形は恋をするの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KDSHIZUKU_NAMES = ["黒江雫", "くろえしずく", "クロエシズク", "黒江", "くろえ", "Shizuku Kuroe", "黒江雫（着せ恋）", "着せ恋の黒江雫", "その着せ替え人形は恋をするの黒江雫"];
export function kdshizukuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヌル女2のヒロイン", classId: "mage", elementId: "dark", subElementId: "creepy", hp: 246, atk: 38, spd: 39, form: "humanoid", species: "kdshizuku", skin: "#ffe0d0", hair: "#4a2e6e", primary: "#23232e", secondary: "#ffffff", accent: "#9a5cf0", s1: ["雫のゴスロリメイド", 250, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["雫の紅茶嵐", 170, "creepy"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["雫の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。着せ恋の共鳴：自分以外のその着せ替え人形は恋をするの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KDLIZ_NAMES = ["リズ（着せ恋）", "リズきゅん", "りずきゅん", "リズキュン", "着せ恋のリズ", "その着せ替え人形は恋をするのリズ", "サバこまのリズ", "Liz"];
export function kdlizCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サバこまのサキュバス娘", classId: "assassin", elementId: "lovely", subElementId: "horror", hp: 238, atk: 36, spd: 45, form: "humanoid", species: "kdliz", skin: "#ffe0d0", hair: "#e87a8a", primary: "#ff5f9e", secondary: "#23232e", accent: "#f4c92f", s1: ["リズきゅんハート", 244, "lovely"], d1: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["リズの小悪魔嵐", 166, "horror"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["リズの吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。着せ恋の共鳴：自分以外のその着せ替え人形は恋をするの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
// バッチ87: 魔法少女育成計画20枚。追加済み・重複なしのため対象20枚をそのまま追加（ルーラの配下・ピーキーエンジェルズ・魔法少女殺しのマジカルド・カラミティメアリの重複表記はミナエル／ユナエル／マジカロイド44／カラミティ・メアリとして繰り上げ）。たまは銀魂のたまと衝突するためcollisions.ts候補選択に登録。ふりがな・フリガナ・中黒なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視）。
export const MGSNOWWHITE_NAMES = ["スノーホワイト", "すのーほわいと", "姫河小雪", "ひめかわこゆき", "ヒメカワコユキ", "Snow White", "スノーホワイト（魔法少女育成計画）", "魔法少女育成計画のスノーホワイト"];
export function mgsnowwhiteCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心の声を聞く魔法少女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 242, atk: 31, spd: 36, form: "humanoid", species: "mgsnowwhite", skin: "#ffe0d0", hair: "#f7a8c4", primary: "#ffffff", secondary: "#ffd7ec", accent: "#ff5f9e", s1: ["スノーホワイトの祈り", 190, "light"], d1: "味方全体のHPを回復する。", s2: ["雪の花びら", 168, "lovely"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["スノーホワイトの癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGRIPPLE_NAMES = ["リップル", "りっぷる", "漣加奈", "さざなみかな", "サザナミカナ", "Ripple", "リップル（魔法少女育成計画）", "魔法少女育成計画のリップル"];
export function mgrippleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "孤高の忍者魔法少女", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 248, atk: 38, spd: 48, form: "humanoid", species: "mgripple", skin: "#ffe0d0", hair: "#23232e", primary: "#4a2e6e", secondary: "#23232e", accent: "#d92b3a", s1: ["リップルの手裏剣", 252, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["忍術・影縫い", 170, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["リップルの急所", "クリティカル率が30%に上がる。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGLAPUCELLE_NAMES = ["ラ・ピュセル", "らぴゅせる", "ラピュセル", "岸辺颯太", "きしべそうた", "キシベソウタ", "La Pucelle", "ラ・ピュセル（魔法少女育成計画）", "魔法少女育成計画のラ・ピュセル"];
export function mglapucelleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜の騎士魔法少女", classId: "knight", elementId: "brave", subElementId: "light", hp: 268, atk: 40, spd: 34, form: "humanoid", species: "mglapucelle", skin: "#ffe0d0", hair: "#f4c95d", primary: "#ffffff", secondary: "#f4c92f", accent: "#57b7e8", s1: ["竜騎士の大剣", 262, "brave"], d1: "敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["騎士の薙ぎ払い", 176, "light"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ラ・ピュセルの根性", "致命傷を受けても1度だけHP1で耐える。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGTOPSPEED_NAMES = ["トップスピード", "とっぷすぴーど", "室田つばめ", "むろたつばめ", "ムロタツバメ", "Top Speed", "トップスピード（魔法少女育成計画）", "魔法少女育成計画のトップスピード"];
export function mgtopspeedCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "音速の魔女", classId: "hero", elementId: "wind", subElementId: "flame", hp: 240, atk: 34, spd: 50, form: "humanoid", species: "mgtopspeed", skin: "#ffe0d0", hair: "#f7a8c4", primary: "#23232e", secondary: "#f5821f", accent: "#f4c92f", s1: ["箒の急降下", 238, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["トップスピードの号令", 0, "flame"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["トップスピードの先手", "常に先手で行動する。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGRULER_NAMES = ["ルーラ", "るーら", "目王早苗", "めおうさなえ", "メオウサナエ", "Ruler", "ルーラ（魔法少女育成計画）", "魔法少女育成計画のルーラ"];
export function mgrulerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "高貴なる女王", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 254, atk: 37, spd: 32, form: "humanoid", species: "mgruler", skin: "#ffe0d0", hair: "#f4c95d", primary: "#6a3fa0", secondary: "#f4c92f", accent: "#ff5f9e", s1: ["女王の命令", 248, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ルーラの号令", 0, "lovely"], d2: "敵全体のすばやさを1段階低下させる。", ab: ["ルーラの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGSWIMSWIM_NAMES = ["スイムスイム", "すいむすいむ", "坂凪綾名", "さかなぎあやな", "サカナギアヤナ", "Swim Swim", "スイムスイム（魔法少女育成計画）", "魔法少女育成計画のスイムスイム"];
export function mgswimswimCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水を泳ぐ魔法少女", classId: "assassin", elementId: "water", subElementId: "dark", hp: 246, atk: 38, spd: 42, form: "humanoid", species: "mgswimswim", skin: "#ffe0d0", hair: "#ff8fbf", primary: "#ffffff", secondary: "#23232e", accent: "#9a5cf0", s1: ["スイムスイムの奇襲", 250, "water"], d1: "敵1体を近距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["水面の波紋", 172, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["スイムスイムの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGMINAEL_NAMES = ["ミナエル", "みなえる", "天里美奈", "あまさとみな", "アマサトミナ", "Minael", "ミナエル（魔法少女育成計画）", "魔法少女育成計画のミナエル", "ピーキーエンジェルズのミナエル"];
export function mgminaelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピーキーエンジェルズの姉", classId: "hero", elementId: "light", subElementId: "wind", hp: 236, atk: 33, spd: 46, form: "humanoid", species: "mgminael", skin: "#ffe0d0", hair: "#cbb27a", primary: "#ffffff", secondary: "#f4c92f", accent: "#57b7e8", s1: ["天使の弓", 232, "light"], d1: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ミナエルの羽ばたき", 160, "wind"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ミナエルの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGYUNAEL_NAMES = ["ユナエル", "ゆなえる", "天里由奈", "あまさとゆな", "アマサトユナ", "Yunael", "ユナエル（魔法少女育成計画）", "魔法少女育成計画のユナエル", "ピーキーエンジェルズのユナエル"];
export function mgyunaelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピーキーエンジェルズの妹", classId: "hero", elementId: "light", subElementId: "thunder", hp: 236, atk: 34, spd: 45, form: "humanoid", species: "mgyunael", skin: "#ffe0d0", hair: "#cbb27a", primary: "#ffffff", secondary: "#f4c92f", accent: "#ff5f9e", s1: ["天使のラッパ", 236, "light"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ユナエルの羽根嵐", 164, "thunder"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ユナエルの吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGTAMA_NAMES = ["たま（魔法少女育成計画）", "たま", "タマ", "犬吠埼珠", "いぬぼうざきたま", "イヌボウザキタマ", "Tama", "魔法少女育成計画のたま"];
export function mgtamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "犬の魔法少女", classId: "fighter", elementId: "earth", subElementId: "lovely", hp: 252, atk: 35, spd: 30, form: "humanoid", species: "mgtama", skin: "#ffe0d0", hair: "#8d6e63", primary: "#a9744f", secondary: "#fff3e0", accent: "#f06292", s1: ["たまの穴掘り", 244, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["たまの地響き", 172, "lovely"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["たまの絆", "味方が全員立っている間、攻撃力が1.2倍になる。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGNEMURIN_NAMES = ["ねむりん", "ネムリン", "三条合歓", "さんじょうねむ", "サンジョウネム", "Nemurin", "ねむりん（魔法少女育成計画）", "魔法少女育成計画のねむりん"];
export function mgnemurinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夢の中の魔法少女", classId: "priest", elementId: "psycho", subElementId: "dark", hp: 238, atk: 30, spd: 28, form: "humanoid", species: "mgnemurin", skin: "#ffe0d0", hair: "#b39ddb", primary: "#7e6bb8", secondary: "#ffffff", accent: "#ffd7ec", s1: ["ねむりんの夢", 168, "psycho"], d1: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["夢の子守唄", 178, "dark"], d2: "味方1体のHPを回復する。", ab: ["ねむりんの絆", "味方が全員立っている間、攻撃力が1.2倍になる。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGSISTERNANA_NAMES = ["シスターナナ", "しすたーなな", "羽二重奈々", "はぶたえなな", "ハブタエナナ", "Sister Nana", "シスターナナ（魔法少女育成計画）", "魔法少女育成計画のシスターナナ"];
export function mgsisternanaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法を強化する修道女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 244, atk: 30, spd: 33, form: "humanoid", species: "mgsisternana", skin: "#ffe0d0", hair: "#cbb27a", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["シスターナナの祝福", 196, "light"], d1: "味方1体のHPを回復する。", s2: ["聖なる光", 226, "lovely"], d2: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["シスターナナの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGWEISS_NAMES = ["ヴェス・ウィンタープリズン", "うぇすうぃんたーぷりずん", "ヴェスウィンタープリズン", "亜柊雫", "あしゅうしずく", "アシュウシズク", "Weiss Winterprison", "ヴェス・ウィンタープリズン（魔法少女育成計画）", "魔法少女育成計画のヴェス・ウィンタープリズン"];
export function mgweissCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "壁を作る魔法少女", classId: "knight", elementId: "ice", subElementId: "metal", hp: 262, atk: 39, spd: 36, form: "humanoid", species: "mgweiss", skin: "#ffe0d0", hair: "#3a2e22", primary: "#3a4256", secondary: "#57b7e8", accent: "#f4c92f", s1: ["冬の壁", 256, "ice"], d1: "敵1体を近距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["ヴェスの氷嵐", 178, "metal"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ヴェスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGCRANBERRY_NAMES = ["クラムベリー", "くらむべりー", "森の音楽家クラムベリー", "もりのおんがくかくらむべりー", "Cranberry", "クラムベリー（魔法少女育成計画）", "魔法少女育成計画のクラムベリー"];
export function mgcranberryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "森の音楽家", classId: "mage", elementId: "wind", subElementId: "dark", hp: 258, atk: 40, spd: 44, form: "humanoid", species: "mgcranberry", skin: "#ffe0d0", hair: "#cfe8a8", primary: "#2e7d32", secondary: "#f4c92f", accent: "#9a5cf0", s1: ["森の音色", 260, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["クラムベリーの演奏", 180, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["クラムベリーの急所", "クリティカル率が30%に上がる。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGHARDGOREALICE_NAMES = ["ハードゴア・アリス", "はーどごあありす", "ハードゴアアリス", "Hardgore Alice", "ハードゴア・アリス（魔法少女育成計画）", "魔法少女育成計画のハードゴア・アリス"];
export function mghardgorealiceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不死の魔法少女", classId: "mage", elementId: "dark", subElementId: "horror", hp: 266, atk: 36, spd: 29, form: "humanoid", species: "mghardgorealice", skin: "#ffe0d0", hair: "#23232e", primary: "#3a2e22", secondary: "#ffffff", accent: "#9a5cf0", s1: ["アリスの闇", 248, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["アリスの再生", 184, "horror"], d2: "味方1体のHPを回復する。", ab: ["アリスの根性", "致命傷を受けても1度だけHP1で耐える。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGCALAMITYMARY_NAMES = ["カラミティ・メアリ", "からみてぃめあり", "カラミティメアリ", "山本直子", "やまもとなおこ", "ヤマモトナオコ", "Calamity Mary", "カラミティ・メアリ（魔法少女育成計画）", "魔法少女育成計画のカラミティ・メアリ"];
export function mgcalamitymaryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法少女殺しのガンマン", classId: "assassin", elementId: "flame", subElementId: "earth", hp: 250, atk: 40, spd: 43, form: "humanoid", species: "mgcalamitymary", skin: "#ffe0d0", hair: "#f4c95d", primary: "#8d5a2b", secondary: "#ffffff", accent: "#f4c92f", s1: ["メアリの早撃ち", 258, "flame"], d1: "敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["メアリの乱射", 176, "earth"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["メアリの執念", "ダメージを受けるたび、こうげきが1段階アップする。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGMAGICALOID44_NAMES = ["マジカロイド44", "まじかろいど44", "まじかろいどよんじゅうよん", "マジカロイド", "まじかろいど", "Magicaloid 44", "マジカロイド44（魔法少女育成計画）", "魔法少女育成計画のマジカロイド44"];
export function mgmagicaloid44Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未来のロボット魔法少女", classId: "mage", elementId: "metal", subElementId: "thunder", hp: 242, atk: 35, spd: 47, form: "humanoid", species: "mgmagicaloid44", skin: "#ffe0d0", hair: "#ffffff", primary: "#26355e", secondary: "#ffffff", accent: "#ff5f9e", s1: ["マジカロイドのビーム", 240, "metal"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ロケット突進", 166, "thunder"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["マジカロイドの先手", "常に先手で行動する。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGFAV_NAMES = ["ファヴ", "ふぁぶ", "Fav", "ファヴ（魔法少女育成計画）", "魔法少女育成計画のファヴ"];
export function mgfavCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法少女育成計画の案内役", classId: "mage", elementId: "faker", subElementId: "dark", hp: 230, atk: 32, spd: 40, form: "humanoid", species: "mgfav", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#ff5f9e", s1: ["ファヴのいたずら", 172, "faker"], d1: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ファヴの宣告", 0, "dark"], d2: "敵1体のこうげきを1段階低下させる。", ab: ["ファヴの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGPFLE_NAMES = ["プフレ", "ぷふれ", "Pfle", "プフレ（魔法少女育成計画）", "魔法少女育成計画のプフレ"];
export function mgpfleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "策士の魔法少女", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 240, atk: 36, spd: 41, form: "humanoid", species: "mgpfle", skin: "#ffe0d0", hair: "#f7a8c4", primary: "#ffffff", secondary: "#8a93a6", accent: "#d92b3a", s1: ["プフレの策", 244, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["プフレの号令", 0, "wind"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["プフレの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGSHADOWGALE_NAMES = ["シャドウゲール", "しゃどうげーる", "Shadow Gale", "シャドウゲール（魔法少女育成計画）", "魔法少女育成計画のシャドウゲール"];
export function mgshadowgaleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影を操る魔法少女", classId: "assassin", elementId: "dark", subElementId: "creepy", hp: 238, atk: 37, spd: 46, form: "humanoid", species: "mgshadowgale", skin: "#ffe0d0", hair: "#f7c8d8", primary: "#4a2e6e", secondary: "#ffffff", accent: "#23232e", s1: ["シャドウゲールの影", 246, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["影の嵐", 168, "creepy"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["シャドウゲールの急所", "クリティカル率が30%に上がる。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MGPETCHKA_NAMES = ["ペチカ", "ぺちか", "Petchka", "ペチカ（魔法少女育成計画）", "魔法少女育成計画のペチカ"];
export function mgpetchkaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "料理の魔法少女", classId: "priest", elementId: "flame", subElementId: "lovely", hp: 246, atk: 32, spd: 38, form: "humanoid", species: "mgpetchka", skin: "#ffe0d0", hair: "#f4d98a", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ペチカの手料理", 186, "flame"], d1: "味方全体のHPを回復する。", s2: ["フライパンアタック", 232, "lovely"], d2: "敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["ペチカの癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。魔法少女育成計画の共鳴：自分以外の魔法少女育成計画の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
// バッチ88: 魔法少女サイト14＋ブルーロック先頭6。追加済みなしのため対象20枚をそのまま追加。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視、織部夏海のみ絵未生成）。
export const MSITEAYA_NAMES = ["朝霧彩", "あさぎりあや", "アサギリアヤ", "Aya Asagiri", "朝霧彩（魔法少女サイト）", "魔法少女サイトの朝霧彩"];
export function msiteayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不幸な魔法少女", classId: "hero", elementId: "horror", subElementId: "lovely", hp: 248, atk: 36, spd: 38, form: "humanoid", species: "msiteaya", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ハートの転送弾", 252, "horror"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["彩の号令", 0, "lovely"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["彩の絆", "味方が全員立っている間、攻撃力が1.2倍になる。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITETSUYUNO_NAMES = ["奴村露乃", "やつむらつゆの", "ヤツムラツユノ", "Tsuyuno Yatsumura", "奴村露乃（魔法少女サイト）", "魔法少女サイトの奴村露乃"];
export function msitetsuyunoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "時間を止める魔法少女", classId: "assassin", elementId: "dark", subElementId: "psycho", hp: 244, atk: 38, spd: 46, form: "humanoid", species: "msitetsuyuno", skin: "#ffe0d0", hair: "#f4c95d", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["時間停止スマホ", 246, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["露乃の月嵐", 170, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["露乃の先手", "常に先手で行動する。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITESARINA_NAMES = ["雫芽さりな", "しずくめさりな", "シズクメサリナ", "Sarina Shizukume", "雫芽さりな（魔法少女サイト）", "魔法少女サイトの雫芽さりな"];
export function msitesarinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "切断ヨーヨーの魔法少女", classId: "fighter", elementId: "flame", subElementId: "dark", hp: 252, atk: 39, spd: 42, form: "humanoid", species: "msitesarina", skin: "#ffe0d0", hair: "#c0392b", primary: "#23232e", secondary: "#ffffff", accent: "#f5821f", s1: ["切断ヨーヨー", 254, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["さりなの炎嵐", 172, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["さりなの執念", "ダメージを受けるたび、こうげきが1段階アップする。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITEASAHI_NAMES = ["滝口あさひ", "たきぐちあさひ", "タキグチアサヒ", "Asahi Takiguchi", "滝口あさひ（魔法少女サイト）", "魔法少女サイトの滝口あさひ"];
export function msiteasahiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "超速の魔法少女", classId: "hero", elementId: "wind", subElementId: "battle", hp: 250, atk: 38, spd: 50, form: "humanoid", species: "msiteasahi", skin: "#ffe0d0", hair: "#f5821f", primary: "#ffffff", secondary: "#26355e", accent: "#ff5f9e", s1: ["超速ネックレス", 248, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["あさひの疾風嵐", 168, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["あさひの先手", "常に先手で行動する。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITENIJIMI_NAMES = ["穴沢虹海", "あなざわにじみ", "アナザワニジミ", "にじみん", "ニジミン", "Nijimi Anazawa", "穴沢虹海（魔法少女サイト）", "魔法少女サイトの穴沢虹海"];
export function msitenijimiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "国民的アイドル魔法少女", classId: "hero", elementId: "lovely", subElementId: "psycho", hp: 240, atk: 34, spd: 44, form: "humanoid", species: "msitenijimi", skin: "#ffe0d0", hair: "#57b7e8", primary: "#57b7e8", secondary: "#f4c92f", accent: "#ff5f9e", s1: ["にじみんの魅惑", 238, "lovely"], d1: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["虹海のアイドル嵐", 166, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["虹海の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITEANDO_NAMES = ["安堂瑠衣", "あんどうるい", "アンドウルイ", "Rui Ando", "安堂瑠衣（魔法少女サイト）", "魔法少女サイトの安堂瑠衣"];
export function msiteandoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷の魔法少女", classId: "mage", elementId: "ice", subElementId: "light", hp: 242, atk: 35, spd: 36, form: "humanoid", species: "msiteando", skin: "#ffe0d0", hair: "#a8d8f0", primary: "#23232e", secondary: "#ffffff", accent: "#57b7e8", s1: ["瑠衣の氷弾", 240, "ice"], d1: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["瑠衣の癒し", 182, "light"], d2: "味方1体のHPを回復する。", ab: ["瑠衣の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITEMIHARU_NAMES = ["両角美晴", "もろかどみはる", "モロカドミハル", "りょうかくみはる", "Miharu Morokado", "両角美晴（魔法少女サイト）", "魔法少女サイトの両角美晴"];
export function msitemiharuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "花の魔法少女", classId: "priest", elementId: "leaf", subElementId: "lovely", hp: 246, atk: 32, spd: 34, form: "humanoid", species: "msitemiharu", skin: "#ffe0d0", hair: "#8d6e63", primary: "#23232e", secondary: "#ffffff", accent: "#f06292", s1: ["美晴の花嵐", 164, "leaf"], d1: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["美晴の回復歌", 188, "lovely"], d2: "味方全体のHPを回復する。", ab: ["美晴の絆", "味方が全員立っている間、攻撃力が1.2倍になる。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITESHIZUKA_NAMES = ["潮井静香", "しおいしずか", "シオイシズカ", "Shizuka Shioi", "潮井静香（魔法少女サイト）", "魔法少女サイトの潮井静香", "潮井梨ナ", "しおいりな"];
export function msiteshizukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法少女狩り", classId: "assassin", elementId: "water", subElementId: "dark", hp: 244, atk: 37, spd: 45, form: "humanoid", species: "msiteshizuka", skin: "#ffe0d0", hair: "#8a93a6", primary: "#23232e", secondary: "#ffffff", accent: "#57b7e8", s1: ["静香の潮弾", 244, "water"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["静香の深海嵐", 170, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["静香の急所", "クリティカル率が30%に上がる。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITENANA_NAMES = ["環なな", "たまきなな", "タマキナナ", "Nana Tamaki", "環なな（魔法少女サイト）", "魔法少女サイトの環なな"];
export function msitenanaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "環の魔法少女", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 238, atk: 36, spd: 40, form: "humanoid", species: "msitenana", skin: "#ffe0d0", hair: "#6a3fa0", primary: "#23232e", secondary: "#ffffff", accent: "#9a5cf0", s1: ["ななの環弾", 242, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["ななの号令", 0, "dark"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ななの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITEORIBE_NAMES = ["織部夏海", "おりべなつみ", "オリベナツミ", "Natsumi Oribe", "織部夏海（魔法少女サイト）", "魔法少女サイトの織部夏海"];
export function msiteoribeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夏の魔法少女", classId: "hero", elementId: "water", subElementId: "wind", hp: 248, atk: 36, spd: 43, form: "humanoid", species: "msiteoribe", skin: "#ffe0d0", hair: "#2e9e8a", primary: "#23232e", secondary: "#ffffff", accent: "#57b7e8", s1: ["夏海の波蹴り", 246, "water"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["夏海の潮風嵐", 168, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["夏海の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITEKANAME_NAMES = ["要友", "かなめとも", "カナメモモ", "カナメトモ", "Tomo Kaname", "要友（魔法少女サイト）", "魔法少女サイトの要友"];
export function msitekanameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不幸を背負う者", classId: "knight", elementId: "dark", subElementId: "battle", hp: 256, atk: 39, spd: 33, form: "humanoid", species: "msitekaname", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#3a4256", accent: "#d92b3a", s1: ["要友の重撃", 256, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["要友の威圧嵐", 174, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["要友の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITEKIYOHARU_NAMES = ["荒井きよはる", "あらいきよはる", "アライキヨハル", "Kiyoharu Arai", "荒井きよはる（魔法少女サイト）", "魔法少女サイトの荒井きよはる", "水蓮寺清春", "すいれんじきよはる"];
export function msitekiyoharuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神経リンクの魔法少女", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 242, atk: 35, spd: 41, form: "humanoid", species: "msitekiyoharu", skin: "#ffe0d0", hair: "#f4c95d", primary: "#23232e", secondary: "#ffffff", accent: "#f06292", s1: ["清春の神経リンク", 244, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["きよはるの癒し", 180, "lovely"], d2: "味方1体のHPを回復する。", ab: ["きよはるの吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITEKOSAME_NAMES = ["雨谷小雨", "あまがいこさめ", "アマガイコサメ", "Kosame Amagai", "雨谷小雨（魔法少女サイト）", "魔法少女サイトの雨谷小雨"];
export function msitekosameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "血の回復魔法少女", classId: "priest", elementId: "water", subElementId: "light", hp: 240, atk: 31, spd: 32, form: "humanoid", species: "msitekosame", skin: "#ffe0d0", hair: "#cbb8d8", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["小雨の回復カッター", 186, "water"], d1: "味方全体のHPを回復する。", s2: ["小雨の雨嵐", 162, "light"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["小雨の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSITEMANAGER_NAMES = ["サイト管理人", "さいとかんりんん", "サイトカンリニン", "さいとかんりにん", "サイト管理人漆", "サイト管理人なな", "魔法少女サイトのサイト管理人", "Site Administrator"];
export function msitemanagerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不幸を与える管理人", classId: "mage", elementId: "horror", subElementId: "dark", hp: 268, atk: 40, spd: 36, form: "humanoid", species: "msitemanager", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#3a2e22", accent: "#d92b3a", s1: ["管理人の宣告弾", 260, "horror"], d1: "敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["管理人の不幸嵐", 178, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["管理人の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。魔法少女サイトの共鳴：自分以外の魔法少女サイトの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLISAGI_NAMES = ["潔世一", "いさぎよいち", "イサギヨイチ", "Yoichi Isagi", "潔世一（ブルーロック）", "ブルーロックの潔世一"];
export function blisagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空間認識のストライカー", classId: "hero", elementId: "battle", subElementId: "psycho", hp: 248, atk: 37, spd: 42, form: "humanoid", species: "blisagi", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#57b7e8", accent: "#ffffff", s1: ["ダイレクトシュート", 250, "battle"], d1: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["潔の号令", 0, "psycho"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["潔の絆", "味方が全員立っている間、攻撃力が1.2倍になる。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLBACHIRA_NAMES = ["蜂楽廻", "ばちらめぐる", "バチラメグル", "Meguru Bachira", "蜂楽廻（ブルーロック）", "ブルーロックの蜂楽廻"];
export function blbachiraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ドリブルの怪物", classId: "assassin", elementId: "wind", subElementId: "lovely", hp: 244, atk: 36, spd: 48, form: "humanoid", species: "blbachira", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#f4c92f", accent: "#ffffff", s1: ["蜂楽のドリブル", 246, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["蜂楽の蜂嵐", 168, "lovely"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["蜂楽の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLKUNIGAMI_NAMES = ["國神錬介", "くにがみれんすけ", "クニガミレンスケ", "Rensuke Kunigami", "國神錬介（ブルーロック）", "ブルーロックの國神錬介", "国神錬介", "くにがみれんすけ（ブルーロック）"];
export function blkunigamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "左足の英雄", classId: "knight", elementId: "flame", subElementId: "battle", hp: 262, atk: 40, spd: 34, form: "humanoid", species: "blkunigami", skin: "#ffe0d0", hair: "#f5821f", primary: "#26355e", secondary: "#f5821f", accent: "#ffffff", s1: ["國神の左足ミドル", 258, "flame"], d1: "敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["國神の英雄嵐", 172, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["國神の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLCHIGIRI_NAMES = ["千切豹馬", "ちぎりひょうま", "チギリヒョウマ", "Hyoma Chigiri", "千切豹馬（ブルーロック）", "ブルーロックの千切豹馬"];
export function blchigiriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤い豹", classId: "assassin", elementId: "wind", subElementId: "thunder", hp: 242, atk: 36, spd: 50, form: "humanoid", species: "blchigiri", skin: "#ffe0d0", hair: "#c0392b", primary: "#26355e", secondary: "#d92b3a", accent: "#ffffff", s1: ["千切の高速ドリブル", 244, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["千切の豹嵐", 166, "thunder"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["千切の先手", "常に先手で行動する。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLGAGAMARU_NAMES = ["我牙丸吟", "ががまるぎん", "ガガマルギン", "Gin Gagamaru", "我牙丸吟（ブルーロック）", "ブルーロックの我牙丸吟"];
export function blgagamaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "肉弾戦の守護者", classId: "knight", elementId: "earth", subElementId: "battle", hp: 266, atk: 39, spd: 30, form: "humanoid", species: "blgagamaru", skin: "#ffe0d0", hair: "#3a2e22", primary: "#26355e", secondary: "#5a6b4a", accent: "#ffffff", s1: ["我牙丸の肉弾タックル", 254, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["我牙丸の守護嵐", 170, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["我牙丸の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLRAICHI_NAMES = ["雷市陣吾", "らいちじんご", "ライチジンゴ", "Jingo Raichi", "雷市陣吾（ブルーロック）", "ブルーロックの雷市陣吾"];
export function blraichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セクシーフットボール", classId: "fighter", elementId: "thunder", subElementId: "flame", hp: 252, atk: 38, spd: 40, form: "humanoid", species: "blraichi", skin: "#ffe0d0", hair: "#f4c95d", primary: "#26355e", secondary: "#f4c92f", accent: "#ffffff", s1: ["セクシーフットボール", 248, "thunder"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["雷市の雷嵐", 170, "flame"], d2: "敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["雷市の執念", "ダメージを受けるたび、こうげきが1段階アップする。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
// バッチ89: ブルーロック残り20。追加済みなしのため対象20枚をそのまま追加。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視、全20枚）。
export const BLKUON_NAMES = ["久遠渉", "くおんわたる", "クオンワタル", "Wataru Kuon", "久遠渉（ブルーロック）", "ブルーロックの久遠渉"];
export function blkuonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "糸目の策士", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 246, atk: 35, spd: 38, form: "humanoid", species: "blkuon", skin: "#ffe0d0", hair: "#8d6e63", primary: "#26355e", secondary: "#57b7e8", accent: "#f4c92f", s1: ["久遠のジャンプヘッド", 244, "psycho"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["久遠の裏切り嵐", 168, "faker"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["久遠の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLNARUHAYA_NAMES = ["成早朝日", "なるはやあさひ", "ナルハヤアサヒ", "Asahi Naruhaya", "成早朝日（ブルーロック）", "ブルーロックの成早朝日"];
export function blnaruhayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さな朝日のストライカー", classId: "assassin", elementId: "light", subElementId: "wind", hp: 240, atk: 35, spd: 47, form: "humanoid", species: "blnaruhaya", skin: "#ffe0d0", hair: "#f4c95d", primary: "#26355e", secondary: "#f4c92f", accent: "#ffffff", s1: ["成早の裏抜け", 242, "light"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["成早の朝日嵐", 164, "wind"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["成早の先手", "常に先手で行動する。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLIMAMURA_NAMES = ["今村遊大", "いまむらゆうだい", "イマムラユウダイ", "Yudai Imamura", "今村遊大（ブルーロック）", "ブルーロックの今村遊大"];
export function blimamuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "堅実なチームZの男", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 252, atk: 36, spd: 36, form: "humanoid", species: "blimamura", skin: "#ffe0d0", hair: "#6d4c2f", primary: "#26355e", secondary: "#57b7e8", accent: "#ffffff", s1: ["今村の堅実タックル", 244, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["今村の癒し", 182, "battle"], d2: "味方1体のHPを回復する。", ab: ["今村の絆", "味方が全員立っている間、攻撃力が1.2倍になる。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLIEMON_NAMES = ["伊右衛門送人", "いえもんおくひと", "イエモンオクヒト", "Okuhito Iemon", "伊右衛門送人（ブルーロック）", "ブルーロックの伊右衛門送人"];
export function bliemonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チームZの守護神", classId: "knight", elementId: "water", subElementId: "metal", hp: 262, atk: 34, spd: 30, form: "humanoid", species: "bliemon", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#57b7e8", accent: "#ffffff", s1: ["伊右衛門のセービング", 240, "water"], d1: "敵1体を近距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["伊右衛門の守護嵐", 170, "metal"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["伊右衛門の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLEGO_NAMES = ["絵心甚八", "えごじんぱち", "エゴジンパチ", "Jinpachi Ego", "絵心甚八（ブルーロック）", "ブルーロックの絵心甚八"];
export function blegoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エゴイズムの伝道者", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 256, atk: 38, spd: 34, form: "humanoid", species: "blego", skin: "#ffe0d0", hair: "#111116", primary: "#26355e", secondary: "#23232e", accent: "#57b7e8", s1: ["絵心のエゴ宣言", 0, "dark"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["絵心の選別嵐", 176, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["絵心の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLRIN_NAMES = ["糸師凛", "いとしりん", "イトシリン", "Rin Itoshi", "糸師凛（ブルーロック）", "ブルーロックの糸師凛"];
export function blrinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破壊の天才ストライカー", classId: "hero", elementId: "ice", subElementId: "dark", hp: 260, atk: 40, spd: 44, form: "humanoid", species: "blrin", skin: "#ffe0d0", hair: "#16323a", primary: "#26355e", secondary: "#2e9e8a", accent: "#ffffff", s1: ["凛のカーブシュート", 258, "ice"], d1: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。クールタイム1。", s2: ["凛の破壊嵐", 174, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["凛の急所", "クリティカル率が30%に上がる。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLSAE_NAMES = ["糸師冴", "いとしさえ", "イトシサエ", "Sae Itoshi", "糸師冴（ブルーロック）", "ブルーロックの糸師冴"];
export function blsaeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "日本の至宝", classId: "hero", elementId: "wind", subElementId: "light", hp: 258, atk: 39, spd: 46, form: "humanoid", species: "blsae", skin: "#ffe0d0", hair: "#c95a6b", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["冴のピンポイントパス", 246, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["冴の至宝嵐", 172, "light"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["冴の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLNAGI_NAMES = ["凪誠士郎", "なぎせいしろう", "ナギセイシロウ", "Seishiro Nagi", "凪誠士郎（ブルーロック）", "ブルーロックの凪誠士郎"];
export function blnagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才のトラップ", classId: "hero", elementId: "light", subElementId: "wind", hp: 254, atk: 39, spd: 40, form: "humanoid", species: "blnagi", skin: "#ffe0d0", hair: "#f2f2f2", primary: "#26355e", secondary: "#57b7e8", accent: "#ffffff", s1: ["凪の五連リフティング", 256, "light"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["凪の天才嵐", 170, "wind"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["凪の吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLREO_NAMES = ["御影玲王", "みかげれお", "ミカゲレオ", "Reo Mikage", "御影玲王（ブルーロック）", "ブルーロックの御影玲王"];
export function blreoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "万能の御曹司", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 252, atk: 37, spd: 42, form: "humanoid", species: "blreo", skin: "#ffe0d0", hair: "#7a4fa3", primary: "#26355e", secondary: "#9a5cf0", accent: "#ffffff", s1: ["玲王のカメレオン", 248, "psycho"], d1: "敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["玲王の号令", 0, "lovely"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["玲王の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLZANTETSU_NAMES = ["剣城斬鉄", "つるぎざんてつ", "ツルギザンテツ", "Zantetsu Tsurugi", "剣城斬鉄（ブルーロック）", "ブルーロックの剣城斬鉄"];
export function blzantetsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "加速の愚直な剣", classId: "assassin", elementId: "thunder", subElementId: "battle", hp: 256, atk: 38, spd: 50, form: "humanoid", species: "blzantetsu", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#f4c92f", accent: "#ffffff", s1: ["斬鉄の加速突破", 250, "thunder"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["斬鉄の疾風嵐", 168, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["斬鉄の先手", "常に先手で行動する。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLBAROU_NAMES = ["馬狼照英", "ばろうしょうえい", "バロウショウエイ", "Shouei Barou", "馬狼照英（ブルーロック）", "ブルーロックの馬狼照英"];
export function blbarouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "傲慢な王様ストライカー", classId: "fighter", elementId: "flame", subElementId: "dark", hp: 266, atk: 40, spd: 38, form: "humanoid", species: "blbarou", skin: "#ffe0d0", hair: "#16161c", primary: "#26355e", secondary: "#d92b3a", accent: "#ffffff", s1: ["馬狼のチョップドリブル", 260, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["馬狼の王様嵐", 176, "dark"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["馬狼の執念", "ダメージを受けるたび、こうげきが1段階アップする。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLARYU_NAMES = ["蟻生十兵衛", "ありゅうじゅうべえ", "アリュウジュウベエ", "Jyubei Aryu", "蟻生十兵衛（ブルーロック）", "ブルーロックの蟻生十兵衛"];
export function blaryuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オシャな長身ディフェンダー", classId: "knight", elementId: "light", subElementId: "lovely", hp: 258, atk: 36, spd: 39, form: "humanoid", species: "blaryu", skin: "#ffe0d0", hair: "#1c1c22", primary: "#26355e", secondary: "#f06292", accent: "#ffffff", s1: ["蟻生のオシャヘッド", 246, "light"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["蟻生の煌めき嵐", 170, "lovely"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["蟻生の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLTOKIMITSU_NAMES = ["時光青志", "ときみつあおし", "トキミツアオシ", "Aoshi Tokimitsu", "時光青志（ブルーロック）", "ブルーロックの時光青志"];
export function bltokimitsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "筋肉の臆病者", classId: "knight", elementId: "earth", subElementId: "battle", hp: 270, atk: 39, spd: 32, form: "humanoid", species: "bltokimitsu", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#5a6b4a", accent: "#ffffff", s1: ["時光の筋肉キープ", 252, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["時光の回復歌", 186, "battle"], d2: "味方全体のHPを回復する。", ab: ["時光の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLYUKIMIYA_NAMES = ["雪宮剣優", "ゆきみやけんゆう", "ユキミヤケンユウ", "Kenyu Yukimiya", "雪宮剣優（ブルーロック）", "ブルーロックの雪宮剣優"];
export function blyukimiyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "モデルのジャイロシューター", classId: "hero", elementId: "wind", subElementId: "light", hp: 250, atk: 38, spd: 44, form: "humanoid", species: "blyukimiya", skin: "#ffe0d0", hair: "#7a4a2b", primary: "#26355e", secondary: "#f5821f", accent: "#ffffff", s1: ["雪宮のジャイロシュート", 254, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["雪宮の閃光嵐", 170, "light"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["雪宮の急所", "クリティカル率が30%に上がる。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLOTOYA_NAMES = ["乙夜影汰", "おとやえいた", "オトヤエイタ", "Eita Otoya", "乙夜影汰（ブルーロック）", "ブルーロックの乙夜影汰"];
export function blotoyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍者の裏抜け", classId: "assassin", elementId: "leaf", subElementId: "dark", hp: 244, atk: 37, spd: 48, form: "humanoid", species: "blotoya", skin: "#ffe0d0", hair: "#d8dde2", primary: "#26355e", secondary: "#2e9e8a", accent: "#ffffff", s1: ["乙夜の忍者裏抜け", 246, "leaf"], d1: "敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["乙夜の影嵐", 166, "dark"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["乙夜の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLKARASU_NAMES = ["烏旅人", "からすたびと", "カラスタビト", "Tabito Karasu", "烏旅人（ブルーロック）", "ブルーロックの烏旅人"];
export function blkarasuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "凡庸の支配者", classId: "mage", elementId: "dark", subElementId: "wind", hp: 254, atk: 38, spd: 41, form: "humanoid", species: "blkarasu", skin: "#ffe0d0", hair: "#1c1c22", primary: "#26355e", secondary: "#3a4256", accent: "#57b7e8", s1: ["烏の凡庸支配", 248, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["烏の号令", 0, "wind"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["烏の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLHIORI_NAMES = ["氷織羊", "ひおりよう", "ヒオリヨウ", "Yo Hiori", "氷織羊（ブルーロック）", "ブルーロックの氷織羊"];
export function blhioriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷の超精密パス", classId: "mage", elementId: "ice", subElementId: "water", hp: 246, atk: 36, spd: 40, form: "humanoid", species: "blhiori", skin: "#ffe0d0", hair: "#a8d8f0", primary: "#26355e", secondary: "#57b7e8", accent: "#ffffff", s1: ["氷織の超精密パス", 244, "ice"], d1: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["氷織の癒し", 184, "water"], d2: "味方1体のHPを回復する。", ab: ["氷織の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLNANASE_NAMES = ["七星虹郎", "ななせにじろう", "ナナセニジロウ", "Nijiro Nanase", "七星虹郎（ブルーロック）", "ブルーロックの七星虹郎"];
export function blnanaseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "両利きの虹", classId: "fighter", elementId: "light", subElementId: "battle", hp: 248, atk: 36, spd: 43, form: "humanoid", species: "blnanase", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#f4c92f", accent: "#ffffff", s1: ["七星の両利きドリブル", 244, "light"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["七星の虹嵐", 168, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["七星の根性", "致命傷を受けても1度だけHP1で耐える。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLKURONA_NAMES = ["黒名蘭世", "くろならんぜ", "クロナランゼ", "Ranze Kurona", "黒名蘭世（ブルーロック）", "ブルーロックの黒名蘭世"];
export function blkuronaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サメ歯のワンツー", classId: "assassin", elementId: "water", subElementId: "lovely", hp: 242, atk: 36, spd: 47, form: "humanoid", species: "blkurona", skin: "#ffe0d0", hair: "#f28bb4", primary: "#26355e", secondary: "#ff5f9e", accent: "#ffffff", s1: ["黒名のワンツー", 244, "water"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["黒名のサメ嵐", 166, "lovely"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["黒名の吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BLKIYORA_NAMES = ["清羅刃", "きよらじん", "キヨラジン", "Jin Kiyora", "清羅刃（ブルーロック）", "ブルーロックの清羅刃"];
export function blkiyoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "癖髪の曲芸師", classId: "assassin", elementId: "wind", subElementId: "thunder", hp: 240, atk: 37, spd: 49, form: "humanoid", species: "blkiyora", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#57b7e8", accent: "#ffffff", s1: ["清羅の曲芸キック", 246, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["清羅の刃嵐", 164, "thunder"], d2: "敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["清羅の先手", "常に先手で行動する。ブルーロックの共鳴：自分以外のブルーロックの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH89_CARDS: [string[], (name: string) => GeneratedCard][] = [[BLKUON_NAMES, blkuonCard], [BLNARUHAYA_NAMES, blnaruhayaCard], [BLIMAMURA_NAMES, blimamuraCard], [BLIEMON_NAMES, bliemonCard], [BLEGO_NAMES, blegoCard], [BLRIN_NAMES, blrinCard], [BLSAE_NAMES, blsaeCard], [BLNAGI_NAMES, blnagiCard], [BLREO_NAMES, blreoCard], [BLZANTETSU_NAMES, blzantetsuCard], [BLBAROU_NAMES, blbarouCard], [BLARYU_NAMES, blaryuCard], [BLTOKIMITSU_NAMES, bltokimitsuCard], [BLYUKIMIYA_NAMES, blyukimiyaCard], [BLOTOYA_NAMES, blotoyaCard], [BLKARASU_NAMES, blkarasuCard], [BLHIORI_NAMES, blhioriCard], [BLNANASE_NAMES, blnanaseCard], [BLKURONA_NAMES, blkuronaCard], [BLKIYORA_NAMES, blkiyoraCard]];
export function batch89Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH89_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ90: マッシュル-MASHLE-20。追加済みなしのため対象20枚をそのまま追加（ドゥームは原作表記ドゥウム、レヴィはレヴィ・ローズクォーツを正規名とし依頼表記でも召喚可）。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視、全20枚）。
export const MSHMASH_NAMES = ["マッシュ・バーンデッド", "まっしゅ・ばーんでっど", "マッシュバーンデッド", "まっしゅばーんでっど", "Mash Burnedead", "マッシュ・バーンデッド（マッシュル）", "マッシュルのマッシュ・バーンデッド", "マッシュ"];
export function mshmashCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "筋肉魔法の魔法不全者", classId: "fighter", elementId: "battle", subElementId: "light", hp: 272, atk: 40, spd: 42, form: "humanoid", species: "mshmash", skin: "#ffe0d0", hair: "#1a1a22", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["バリスタナックル", 258, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["ハリケーンラッシュ", 172, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["マッシュの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHFINN_NAMES = ["フィン・エイムズ", "ふぃん・えいむず", "フィンエイムズ", "ふぃんえいむず", "Finn Ames", "フィン・エイムズ（マッシュル）", "マッシュルのフィン・エイムズ", "フィン"];
export function mshfinnCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "位置交換の心優しき弟", classId: "mage", elementId: "psycho", subElementId: "light", hp: 242, atk: 32, spd: 40, form: "humanoid", species: "mshfinn", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#f4c92f", accent: "#57b7e8", s1: ["フィンの位置交換", 0, "psycho"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["バタフライサニタテムズ", 186, "light"], d2: "味方全体のHPを回復する。", ab: ["フィンの癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHLANCE_NAMES = ["ランス・クラウン", "らんす・くらうん", "ランスクラウン", "らんすくらうん", "Lance Crown", "ランス・クラウン（マッシュル）", "マッシュルのランス・クラウン"];
export function mshlanceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "重力魔法のシスコン天才", classId: "mage", elementId: "earth", subElementId: "dark", hp: 258, atk: 39, spd: 36, form: "humanoid", species: "mshlance", skin: "#ffe0d0", hair: "#a8d8f0", primary: "#26355e", secondary: "#ffffff", accent: "#57b7e8", s1: ["グラビオル", 256, "earth"], d1: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["グラビオル・セクショナル", 170, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ランスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHDOT_NAMES = ["ドット・バレット", "どっと・ばれっと", "ドットバレット", "どっとばれっと", "Dot Barrett", "ドット・バレット（マッシュル）", "マッシュルのドット・バレット", "ドット"];
export function mshdotCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆発魔法の自称主人公", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 254, atk: 38, spd: 38, form: "humanoid", species: "mshdot", skin: "#ffe0d0", hair: "#d92b3a", primary: "#26355e", secondary: "#f5821f", accent: "#f4c92f", s1: ["エクスプロム", 252, "flame"], d1: "敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ドットの爆発嵐", 168, "battle"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ドットの執念", "ダメージを受けるたび、こうげきが1段階アップする。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHLEMON_NAMES = ["レモン・アーヴィン", "れもん・あーゔぃん", "レモンアーヴィン", "れもんあーびん", "Lemon Irvine", "レモン・アーヴィン（マッシュル）", "マッシュルのレモン・アーヴィン", "レモン"];
export function mshlemonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "拘束魔法のヒロイン", classId: "priest", elementId: "lovely", subElementId: "psycho", hp: 240, atk: 31, spd: 34, form: "humanoid", species: "mshlemon", skin: "#ffe0d0", hair: "#f4c95d", primary: "#26355e", secondary: "#ffffff", accent: "#f5821f", s1: ["レビオス・カフス", 238, "lovely"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["レモンの癒し", 184, "lovely"], d2: "味方1体のHPを回復する。", ab: ["レモンの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHRAYNE_NAMES = ["レイン・エイムズ", "れいん・えいむず", "レインエイムズ", "れいんえいむず", "Rayne Ames", "レイン・エイムズ（マッシュル）", "マッシュルのレイン・エイムズ"];
export function mshrayneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣魔法の神覚者", classId: "knight", elementId: "metal", subElementId: "wind", hp: 264, atk: 40, spd: 44, form: "humanoid", species: "mshrayne", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#f4c95d", accent: "#57b7e8", s1: ["パルチザン", 260, "metal"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["レインの剣嵐", 172, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["レインの急所", "クリティカル率が30%に上がる。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHKALDO_NAMES = ["カルド・ゲヘナ", "かるど・げへな", "カルドゲヘナ", "かるどげへな", "Kaldo Gehenna", "カルド・ゲヘナ（マッシュル）", "マッシュルのカルド・ゲヘナ", "カルド"];
export function mshkaldoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎剣の神覚者", classId: "knight", elementId: "flame", subElementId: "battle", hp: 262, atk: 39, spd: 40, form: "humanoid", species: "mshkaldo", skin: "#ffe0d0", hair: "#f2f2f2", primary: "#26355e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["カルドの炎剣", 256, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["カルドの号令", 0, "battle"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["カルドの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHABEL_NAMES = ["アベル・ウォーカー", "あべる・うぉーかー", "アベルウォーカー", "あべるうおーかー", "Abel Walker", "アベル・ウォーカー（マッシュル）", "マッシュルのアベル・ウォーカー"];
export function mshabelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人形魔法の七魔牙筆頭", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 256, atk: 37, spd: 35, form: "humanoid", species: "mshabel", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#ffffff", secondary: "#23232e", accent: "#9a5cf0", s1: ["マリオネス", 248, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["アベルの人形嵐", 166, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["アベルの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHABYSS_NAMES = ["アビス・レイザー", "あびす・れいざー", "アビスレイザー", "あびすれいざー", "Abyss Razor", "アビス・レイザー（マッシュル）", "マッシュルのアビス・レイザー"];
export function mshabyssCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "邪眼の七魔牙", classId: "assassin", elementId: "dark", subElementId: "water", hp: 252, atk: 38, spd: 42, form: "humanoid", species: "mshabyss", skin: "#ffe0d0", hair: "#a8d8f0", primary: "#ffffff", secondary: "#3a2e5a", accent: "#d92b3a", s1: ["アビスの邪眼", 246, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["アビスの深淵嵐", 168, "water"], d2: "敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["アビスの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHMARGARETTE_NAMES = ["マーガレット・マカロン", "まーがれっと・まかろん", "マーガレットマカロン", "まーがれっとまかろん", "Margarette Macaron", "マーガレット・マカロン（マッシュル）", "マッシュルのマーガレット・マカロン"];
export function mshmargaretteCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "音魔法のオルカ寮筆頭", classId: "mage", elementId: "wind", subElementId: "light", hp: 258, atk: 38, spd: 39, form: "humanoid", species: "mshmargarette", skin: "#ffe0d0", hair: "#e8d8a8", primary: "#5a6b4a", secondary: "#ffffff", accent: "#9a5cf0", s1: ["サウンズ", 250, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["マーガレットの音嵐", 170, "light"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["マーガレットの絆", "味方が全員立っている間、攻撃力が1.2倍になる。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHWAHLBERG_NAMES = ["ウォールバーグ・バイガン", "うぉーるばーぐ・ばいがん", "ウォールバーグバイガン", "うおーるばーぐばいがん", "Wahlberg Baigan", "ウォールバーグ・バイガン（マッシュル）", "マッシュルのウォールバーグ・バイガン", "ウォールバーグ"];
export function mshwahlbergCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イーストン魔法学校校長", classId: "mage", elementId: "light", subElementId: "earth", hp: 268, atk: 38, spd: 30, form: "humanoid", species: "mshwahlberg", skin: "#ffe0d0", hair: "#f2f2f2", primary: "#e8e8e8", secondary: "#26355e", accent: "#f4c92f", s1: ["ウォールバーグの号令", 0, "light"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["校長の結界嵐", 174, "earth"], d2: "敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["ウォールバーグの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHINNOCENT_NAMES = ["イノセント・ゼロ", "いのせんと・ぜろ", "イノセントゼロ", "いのせんとぜろ", "Innocent Zero", "イノセント・ゼロ（マッシュル）", "マッシュルのイノセント・ゼロ"];
export function mshinnocentCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "時間魔法の無邪気な淵源", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 276, atk: 40, spd: 38, form: "humanoid", species: "mshinnocent", skin: "#ffe0d0", hair: "#f2f2f2", primary: "#16161c", secondary: "#3a2e5a", accent: "#d92b3a", s1: ["タイムズ", 262, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["イノセントの時間嵐", 176, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["イノセントの吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHCELL_NAMES = ["セル・ウォー", "せる・うぉー", "セルウォー", "せるうおー", "Cell War", "セル・ウォー（マッシュル）", "マッシュルのセル・ウォー"];
export function mshcellCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炭素魔法の死人", classId: "fighter", elementId: "earth", subElementId: "dark", hp: 266, atk: 39, spd: 33, form: "humanoid", species: "mshcell", skin: "#ffe0d0", hair: "#f4c92f", primary: "#23232e", secondary: "#3a4256", accent: "#d92b3a", s1: ["カーボ", 254, "earth"], d1: "敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["セルの炭素嵐", 170, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["セルの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHDOOM_NAMES = ["ドゥウム", "どぅうむ", "ドゥウム（マッシュル）", "マッシュルのドゥウム", "ドゥーム（マッシュル）", "マッシュルのドゥーム", "Doom (Mashle)"];
export function mshdoomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鏡魔法の悪魔の五つ子長男", classId: "assassin", elementId: "psycho", subElementId: "dark", hp: 270, atk: 40, spd: 46, form: "humanoid", species: "mshdoom", skin: "#ffe0d0", hair: "#e8d8a8", primary: "#ffffff", secondary: "#23232e", accent: "#57b7e8", s1: ["ミラージュ", 258, "psycho"], d1: "敵1体を近距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["ドゥウムの鏡嵐", 172, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ドゥウムの執念", "ダメージを受けるたび、こうげきが1段階アップする。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHEPIDEM_NAMES = ["エピデム", "えぴでむ", "エピデム（マッシュル）", "マッシュルのエピデム", "Epidem"];
export function mshepidemCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オリハルコン魔法の三男", classId: "mage", elementId: "metal", subElementId: "earth", hp: 264, atk: 38, spd: 34, form: "humanoid", species: "mshepidem", skin: "#ffe0d0", hair: "#23232e", primary: "#3a4256", secondary: "#ffffff", accent: "#f4c92f", s1: ["オリハルコス", 252, "metal"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ボックスマシンガン", 170, "metal"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["エピデムの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHDELISASTER_NAMES = ["デリザスタ", "でりざすた", "デリザスタ（マッシュル）", "マッシュルのデリザスタ", "Delisaster"];
export function mshdelisasterCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉾魔法の四男", classId: "knight", elementId: "battle", subElementId: "metal", hp: 268, atk: 40, spd: 41, form: "humanoid", species: "mshdelisaster", skin: "#ffe0d0", hair: "#f2f2f2", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["アスカロン", 260, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["デリザスタの鉾嵐", 172, "metal"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["デリザスタの吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHFAMIN_NAMES = ["ファーミン", "ふぁーみん", "ファーミン（マッシュル）", "マッシュルのファーミン", "Famin"];
export function mshfaminCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "透明魔法の次男", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 248, atk: 37, spd: 50, form: "humanoid", species: "mshfamin", skin: "#ffe0d0", hair: "#e8d8f0", primary: "#9a5cf0", secondary: "#ffffff", accent: "#f06292", s1: ["トランス", 246, "faker"], d1: "敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ファーミンの透明嵐", 166, "dark"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ファーミンの先手", "常に先手で行動する。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
