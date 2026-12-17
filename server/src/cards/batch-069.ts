// @ts-nocheck
// バッチ69: ツイステ残り4（教師・サム）＋パックマンシリーズ16。
// カードデータ（作品別ファイル。旧 generate.ts L16896-L16983）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ69: ツイステ残り4（教師・サム）＋パックマンシリーズ16。
export const TWCREWEL_NAMES = ["デイヴィス・クルーウェル", "デイヴィスクルーウェル", "でいゔぃす・くるーうぇる", "でいゔぃすくるーうぇる", "デイヴィス・クルーウェル（ツイステッドワンダーランド）", "ツイステッドワンダーランドのデイヴィス・クルーウェル", "ツイステのデイヴィス・クルーウェル", "ツイステのデイヴィスクルーウェル", "クルーウェル先生", "Divus Crewel"];
export function twcrewelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "子犬を躾ける錬金術師", classId: "mage", elementId: "dark", subElementId: "faker", hp: 260, atk: 39, spd: 37, form: "humanoid", species: "twcrewel", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["クルーウェルの躾け鞭", 248, "dark"], d1: "躾けの鞭で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["クルーウェルの薬品嵐", 188, "faker"], d2: "錬金薬品の嵐で敵全体を遠距離から包む。20%の確率で相手を毒状態にする。", ab: ["クルーウェルの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWTREIN_NAMES = ["モーゼズ・トレイン", "モーゼズトレイン", "もーぜず・とれいん", "もーぜずとれいん", "モーゼズ・トレイン（ツイステッドワンダーランド）", "ツイステッドワンダーランドのモーゼズ・トレイン", "ツイステのモーゼズ・トレイン", "ツイステのモーゼズトレイン", "トレイン先生", "Mozus Trein"];
export function twtreinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "厳格なる魔法史教授", classId: "mage", elementId: "earth", subElementId: "psycho", hp: 264, atk: 38, spd: 34, form: "humanoid", species: "twtrein", skin: "#ffe0d0", hair: "#9aa5b8", primary: "#5a2a3a", secondary: "#23232e", accent: "#57b7e8", s1: ["トレインの魔法史講義", 246, "earth"], d1: "厳格な講義で敵1体を遠距離から圧倒する。20%の確率で相手を封印状態にする。", s2: ["トレインの号令", 0, "psycho"], d2: "教授の号令で味方全体のこうげきを1段階アップさせる。", ab: ["トレインの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWVARGAS_NAMES = ["アシュトン・バルガス", "アシュトンバルガス", "あしゅとん・ばるがす", "あしゅとんばるがす", "アシュトン・バルガス（ツイステッドワンダーランド）", "ツイステッドワンダーランドのアシュトン・バルガス", "ツイステのアシュトン・バルガス", "ツイステのアシュトンバルガス", "バルガス先生", "Ashton Vargas"];
export function twvargasCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "筋肉こそ魔法", classId: "hero", elementId: "battle", subElementId: "earth", hp: 278, atk: 40, spd: 36, form: "humanoid", species: "twvargas", skin: "#ffe0d0", hair: "#5a4028", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["バルガスの筋肉拳", 250, "battle"], d1: "鍛え抜いた筋肉の拳で敵1体を近距離から打つ。", s2: ["バルガスの飛行術嵐", 188, "earth"], d2: "箒の飛行術の嵐で敵全体を遠距離から薙ぎ払う。", ab: ["バルガスの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWSAM_NAMES = ["サム（ツイステッドワンダーランド）", "サム（ツイステ）", "ツイステッドワンダーランドのサム", "ツイステのサム", "さむ（ついすて）", "Mr.サム", "ミスターサム", "Sam (Twisted Wonderland)"];
export function twsamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミステリーショップの店長", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 254, atk: 38, spd: 42, form: "humanoid", species: "twsam", skin: "#8a5a3a", hair: "#5a2a7a", primary: "#7a2a3a", secondary: "#5a2a7a", accent: "#f4c92f", s1: ["サムの影魔法", 246, "faker"], d1: "影の魔法で敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["サムの掘り出し物嵐", 186, "dark"], d2: "掘り出し物の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["サムの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。ツイステの共鳴：自分以外のツイステッドワンダーランドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMPACMAN_NAMES = ["パックマン", "ぱっくまん", "パックマン（パックマンシリーズ）", "パックマンシリーズのパックマン", "Pac-Man", "Pacman"];
export function pmpacmanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ドットイーターの英雄", classId: "hero", elementId: "light", subElementId: "battle", hp: 266, atk: 39, spd: 40, form: "beast", species: "pmpacman", skin: "#f4c92f", hair: "#f4c92f", primary: "#f4c92f", secondary: "#e8862a", accent: "#d92b3a", s1: ["パックマンのパワーエサ", 252, "light"], d1: "パワーエサを食べて敵1体に近距離から噛みつく。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["パックマンのドット嵐", 188, "battle"], d2: "ドットの嵐で敵全体を遠距離から打つ。", ab: ["パックマンの吸収", "与えたダメージの25%分、自分のHPを回復する。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMMSPAC_NAMES = ["ミズ・パックマン", "ミズパックマン", "みず・ぱっくまん", "みずぱっくまん", "ミズ・パックマン（パックマンシリーズ）", "パックマンシリーズのミズ・パックマン", "Ms. Pac-Man", "Ms Pac-Man"];
export function pmmspacCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リボンの迷路女王", classId: "hero", elementId: "lovely", subElementId: "light", hp: 258, atk: 38, spd: 41, form: "beast", species: "pmmspac", skin: "#f4c92f", hair: "#f4c92f", primary: "#f4c92f", secondary: "#d92b3a", accent: "#d92b3a", s1: ["ミズ・パックマンのリボン弾", 246, "lovely"], d1: "リボンの弾で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ミズ・パックマンの手当て", 176, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["ミズ・パックマンの先手", "常に先手で攻撃する。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMPACJR_NAMES = ["パックマンJr.", "パックマンJr", "パックマンジュニア", "ぱっくまんじゅにあ", "パックマンJr.（パックマンシリーズ）", "パックマンシリーズのパックマンJr.", "Jr. Pac-Man", "Pac-Man Jr."];
export function pmpacjrCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "プロペラ帽子の少年", classId: "hero", elementId: "wind", subElementId: "light", hp: 250, atk: 37, spd: 44, form: "beast", species: "pmpacjr", skin: "#f4c92f", hair: "#f4c92f", primary: "#f4c92f", secondary: "#57b7e8", accent: "#d92b3a", s1: ["パックマンJr.のプロペラ突進", 244, "wind"], d1: "プロペラ帽子で敵1体に近距離から突進する。20%の確率で相手を混乱状態にする。", s2: ["パックマンJr.のドット嵐", 186, "light"], d2: "ドットの嵐で敵全体を遠距離から打つ。", ab: ["パックマンJr.の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMBABYPAC_NAMES = ["ベイビー・パックマン", "ベイビーパックマン", "べいびー・ぱっくまん", "べいびーぱっくまん", "ベイビー・パックマン（パックマンシリーズ）", "パックマンシリーズのベイビー・パックマン", "Baby Pac-Man"];
export function pmbabypacCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "おしゃぶりの赤ちゃん", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 244, atk: 34, spd: 38, form: "beast", species: "pmbabypac", skin: "#f4c92f", hair: "#f4c92f", primary: "#f4c92f", secondary: "#f4a8c8", accent: "#f4a8c8", s1: ["ベイビー・パックマンの泣き声", 238, "lovely"], d1: "大泣きの声で敵1体を遠距離から圧倒する。20%の確率で相手を混乱状態にする。", s2: ["ベイビー・パックマンの微笑み", 158, "lovely"], d2: "微笑みで味方全体のHPを回復する。", ab: ["ベイビー・パックマンの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMBLINKY_NAMES = ["ブリンキー", "ぶりんきー", "ゴースト（ブリンキー）", "赤いゴースト", "あかいゴースト", "ブリンキー（パックマン）", "パックマンのブリンキー", "Blinky"];
export function pmblinkyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "追跡の赤ゴースト", classId: "monster", elementId: "flame", subElementId: "horror", hp: 262, atk: 40, spd: 42, form: "ghost", species: "pmblinky", skin: "#d92b3a", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#57b7e8", s1: ["ブリンキーの追跡タックル", 250, "flame"], d1: "執拗な追跡タックルで敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ブリンキーの赤い嵐", 188, "horror"], d2: "赤い嵐で敵全体を遠距離から包む。20%の確率で相手を恐怖状態にする。", ab: ["ブリンキーの執念", "ダメージを受けるたび、こうげきが1段階アップする。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMPINKY_NAMES = ["ピンキー（パックマン）", "パックマンのピンキー", "ぴんきー（ぱっくまん）", "桃色ゴースト", "ももいろゴースト", "Pinky (Pac-Man)"];
export function pmpinkyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "待ち伏せの桃ゴースト", classId: "monster", elementId: "lovely", subElementId: "horror", hp: 254, atk: 38, spd: 43, form: "ghost", species: "pmpinky", skin: "#f4a8c8", hair: "#f4a8c8", primary: "#f4a8c8", secondary: "#ffffff", accent: "#57b7e8", s1: ["ピンキーの待ち伏せ", 246, "lovely"], d1: "待ち伏せで敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ピンキーの桃色嵐", 186, "horror"], d2: "桃色の嵐で敵全体を遠距離から包む。20%の確率で相手を興奮状態にする。", ab: ["ピンキーの急所", "待ち伏せの勘でクリティカル率が30%になる。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMINKY_NAMES = ["インキー", "いんきー", "水色ゴースト", "みずいろゴースト", "インキー（パックマン）", "パックマンのインキー", "Inky"];
export function pminkyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "挟み撃ちの水色ゴースト", classId: "monster", elementId: "water", subElementId: "horror", hp: 256, atk: 38, spd: 41, form: "ghost", species: "pminky", skin: "#57b7e8", hair: "#57b7e8", primary: "#57b7e8", secondary: "#ffffff", accent: "#26355e", s1: ["インキーの挟み撃ち", 246, "water"], d1: "挟み撃ちで敵1体を近距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["インキーの水色嵐", 186, "horror"], d2: "水色の嵐で敵全体を遠距離から包む。", ab: ["インキーの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMCLYDE_NAMES = ["クライド", "くらいど", "橙色ゴースト", "だいだいいろゴースト", "クライド（パックマン）", "パックマンのクライド", "Clyde"];
export function pmclydeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "気まぐれの橙ゴースト", classId: "monster", elementId: "earth", subElementId: "horror", hp: 260, atk: 37, spd: 36, form: "ghost", species: "pmclyde", skin: "#e8862a", hair: "#e8862a", primary: "#e8862a", secondary: "#ffffff", accent: "#57b7e8", s1: ["クライドの気まぐれ突進", 244, "earth"], d1: "気まぐれな突進で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["クライドの手当て", 176, "earth"], d2: "手当てで味方1体のHPを回復する。", ab: ["クライドの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMSUE_NAMES = ["スー", "すー", "紫ゴースト", "むらさきゴースト", "スー（パックマン）", "パックマンのスー", "Sue"];
export function pmsueCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紫の迷路ゴースト", classId: "monster", elementId: "dark", subElementId: "horror", hp: 258, atk: 39, spd: 40, form: "ghost", species: "pmsue", skin: "#9a5cf0", hair: "#9a5cf0", primary: "#9a5cf0", secondary: "#ffffff", accent: "#57b7e8", s1: ["スーの紫魔法", 248, "dark"], d1: "紫の魔法で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。", s2: ["スーの紫嵐", 188, "horror"], d2: "紫の嵐で敵全体を遠距離から包む。20%の確率で相手を恐怖状態にする。", ab: ["スーの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMFUNKY_NAMES = ["ファンキー（パックマン）", "パックマンのファンキー", "ふぁんきー（ぱっくまん）", "緑ゴースト", "みどりゴースト", "Funky (Pac-Man)"];
export function pmfunkyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "跳躍の緑ゴースト", classId: "monster", elementId: "leaf", subElementId: "horror", hp: 252, atk: 37, spd: 45, form: "ghost", species: "pmfunky", skin: "#2a9d5a", hair: "#2a9d5a", primary: "#2a9d5a", secondary: "#ffffff", accent: "#57b7e8", s1: ["ファンキーのジャンププレス", 246, "leaf"], d1: "壁を跳び越えるジャンププレスで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ファンキーの緑嵐", 186, "horror"], d2: "緑の嵐で敵全体を遠距離から包む。", ab: ["ファンキーの先手", "常に先手で攻撃する。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMSPUNKY_NAMES = ["スパーキー（パックマン）", "パックマンのスパーキー", "すぱーきー（ぱっくまん）", "スパンキー", "すぱんきー", "灰色ゴースト", "はいいろゴースト", "Spunky"];
export function pmspunkyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "跳躍の灰ゴースト", classId: "monster", elementId: "metal", subElementId: "horror", hp: 256, atk: 38, spd: 44, form: "ghost", species: "pmspunky", skin: "#9aa5b8", hair: "#9aa5b8", primary: "#9aa5b8", secondary: "#ffffff", accent: "#57b7e8", s1: ["スパーキーのジャンププレス", 246, "metal"], d1: "壁を跳び越えるジャンププレスで敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["スパーキーの灰色嵐", 186, "horror"], d2: "灰色の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["スパーキーの急所", "跳躍の勘でクリティカル率が30%になる。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMBRPAC_NAMES = ["バトルロイヤルパックマン", "ばとるろいやるぱっくまん", "バトルロイヤルパックマン（パックマンシリーズ）", "パックマンシリーズのバトルロイヤルパックマン", "パックマン99", "Battle Royale Pac-Man"];
export function pmbrpacCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "99人の頂点", classId: "hero", elementId: "light", subElementId: "flame", hp: 274, atk: 40, spd: 39, form: "beast", species: "pmbrpac", skin: "#f4c92f", hair: "#f4c92f", primary: "#f4c92f", secondary: "#e8862a", accent: "#f4c92f", s1: ["バトルロイヤルパックマンの王冠バイト", 252, "light"], d1: "王冠を戴いて敵1体に近距離から噛みつく。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["バトルロイヤルパックマンの号令", 0, "flame"], d2: "王者の号令で味方全体のこうげきを1段階アップさせる。", ab: ["バトルロイヤルパックマンの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMPACDEVIL_NAMES = ["パックデビル", "ぱっくでびる", "パックデビル（パックマンシリーズ）", "パックマンシリーズのパックデビル", "Pac-Devil"];
export function pmpacdevilCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪魔の羽のパック", classId: "monster", elementId: "dark", subElementId: "flame", hp: 260, atk: 39, spd: 42, form: "beast", species: "pmpacdevil", skin: "#f4c92f", hair: "#d92b3a", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["パックデビルの三叉槍", 248, "dark"], d1: "悪魔の三叉槍で敵1体を近距離から打つ。20%の確率で相手を呪い状態にする。", s2: ["パックデビルの地獄炎嵐", 188, "flame"], d2: "地獄炎の嵐で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["パックデビルの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMPACMOM_NAMES = ["パックマム", "ぱっくまむ", "パックマム（パックマンシリーズ）", "パックマンシリーズのパックマム", "Pac-Mom"];
export function pmpacmomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "帽子の優しい母", classId: "priest", elementId: "lovely", subElementId: "leaf", hp: 262, atk: 36, spd: 35, form: "beast", species: "pmpacmom", skin: "#f4c92f", hair: "#f4c92f", primary: "#f4c92f", secondary: "#f4a8c8", accent: "#f4a8c8", s1: ["パックマムの買い物かご", 242, "lovely"], d1: "買い物かごで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["パックマムの手料理", 158, "lovely"], d2: "手料理で味方全体のHPを回復する。", ab: ["パックマムの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMTOCMAN_NAMES = ["トックマン", "とっくまん", "トックマン（パックマンシリーズ）", "パックマンシリーズのトックマン", "Toc-Man"];
export function pmtocmanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鋼鉄の偽パックマン", classId: "monster", elementId: "metal", subElementId: "dark", hp: 280, atk: 40, spd: 33, form: "robot", species: "pmtocman", skin: "#c9a227", hair: "#c9a227", primary: "#c9a227", secondary: "#5a5a72", accent: "#d92b3a", s1: ["トックマンの鋼鉄顎", 252, "metal"], d1: "鋼鉄の顎で敵1体を近距離から噛み砕く。使用後は1ターン休む。", s2: ["トックマンのミサイル嵐", 190, "dark"], d2: "ミサイルの嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["トックマンの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMGALAXIAN_NAMES = ["ギャラクシアン", "ぎゃらくしあん", "ギャラクシアン（パックマンシリーズ）", "パックマンシリーズのギャラクシアン", "Galaxian"];
export function pmgalaxianCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旗艦の宇宙昆虫", classId: "monster", elementId: "psycho", subElementId: "thunder", hp: 258, atk: 39, spd: 43, form: "bird", species: "pmgalaxian", skin: "#57b7e8", hair: "#d92b3a", primary: "#57b7e8", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ギャラクシアンの急降下", 248, "psycho"], d1: "編隊から急降下して敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ギャラクシアンの編隊嵐", 188, "thunder"], d2: "編隊の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ギャラクシアンの絆", "味方全員が立っている間、こうげきが1.2倍になる。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH69_CARDS: [string[], (name: string) => GeneratedCard][] = [[TWCREWEL_NAMES, twcrewelCard], [TWTREIN_NAMES, twtreinCard], [TWVARGAS_NAMES, twvargasCard], [TWSAM_NAMES, twsamCard], [PMPACMAN_NAMES, pmpacmanCard], [PMMSPAC_NAMES, pmmspacCard], [PMPACJR_NAMES, pmpacjrCard], [PMBABYPAC_NAMES, pmbabypacCard], [PMBLINKY_NAMES, pmblinkyCard], [PMPINKY_NAMES, pmpinkyCard], [PMINKY_NAMES, pminkyCard], [PMCLYDE_NAMES, pmclydeCard], [PMSUE_NAMES, pmsueCard], [PMFUNKY_NAMES, pmfunkyCard], [PMSPUNKY_NAMES, pmspunkyCard], [PMBRPAC_NAMES, pmbrpacCard], [PMPACDEVIL_NAMES, pmpacdevilCard], [PMPACMOM_NAMES, pmpacmomCard], [PMTOCMAN_NAMES, pmtocmanCard], [PMGALAXIAN_NAMES, pmgalaxianCard]];
export function batch69Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH69_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
