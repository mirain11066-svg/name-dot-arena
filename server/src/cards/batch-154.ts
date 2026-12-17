// @ts-nocheck
// バッチ154: 五等分の花嫁14枚+桃源暗鬼6枚（中野勇也は上杉勇也との重複として除外し繰り上げ）。新ギミック「五等分の絆」「鬼の血の絆」(同作品+7%/体、battle.tsx gtb154Mult/tga154Mult)。新汎用アビリティ12種・新わざ2種を割り当て。
// カードデータ（作品別ファイル。旧 generate.ts L24140-L24222）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ154: 五等分の花嫁14枚+桃源暗鬼6枚（中野勇也は上杉勇也との重複として除外し繰り上げ）。新ギミック「五等分の絆」「鬼の血の絆」(同作品+7%/体、battle.tsx gtb154Mult/tga154Mult)。新汎用アビリティ12種・新わざ2種を割り当て。
export const B154_0_NAMES = ["上杉風太郎", "うえすぎふうたろう", "風太郎", "ふうたろう", "フウタロウ", "Futaro Uesugi"];
export function b154_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "学年トップの家庭教師", classId: "mage", elementId: "psycho", subElementId: "brave", hp: 262, atk: 44, spd: 42, form: "humanoid", species: "gtbfutaro", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#ffffff", accent: "#f4c92f", s1: ["風太郎の集中講義", 288, "psycho"], d1: "集中講義の圧で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["五つ子の指導", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["家庭教師の采配", "敵カードが全て健在の間、与ダメが30%アップする。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_1_NAMES = ["中野一花", "なかのいちか", "一花", "いちか", "イチカ", "Ichika Nakano"];
export function b154_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "長女の女優志望", classId: "fighter", elementId: "lovely", subElementId: "light", hp: 260, atk: 44, spd: 45, form: "humanoid", species: "gtbichika", skin: "#ffe3d0", hair: "#f2a0c0", primary: "#f4c92f", secondary: "#ffffff", accent: "#ff8fc7", s1: ["一花の演技指導", 290, "lovely"], d1: "演技の圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["長女の包容力", 162, "light"], d2: "包容力の光で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["女優の本気", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_2_NAMES = ["中野二乃", "なかのにの", "二乃", "にの", "ニノ", "Nino Nakano"];
export function b154_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蝶リボンの料理上手", classId: "fighter", elementId: "lovely", subElementId: "flame", hp: 264, atk: 45, spd: 43, form: "humanoid", species: "gtbnino", skin: "#ffe3d0", hair: "#d92b6a", primary: "#5a2a7a", secondary: "#ffffff", accent: "#b07cff", s1: ["二乃の手料理アタック", 292, "flame"], d1: "熱々の手料理で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["二乃の毒舌", 164, "lovely"], d2: "毒舌の圧で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ツンデレの反撃", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_3_NAMES = ["中野三玖", "なかのみく", "三玖", "みく", "ミク", "Miku Nakano"];
export function b154_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "戦国武将好きの三女", classId: "mage", elementId: "water", subElementId: "psycho", hp: 258, atk: 44, spd: 41, form: "humanoid", species: "gtbmiku", skin: "#ffe3d0", hair: "#6a4230", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7cc7ff", s1: ["三玖の抹茶ソーダ", 288, "water"], d1: "抹茶ソーダの泡で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["戦国武将クイズ", 160, "psycho"], d2: "武将クイズの圧で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["歴女の溜め", "3ターン目まで、わざの威力が半減する。3ターン目からわざの威力が1.5倍になる。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_4_NAMES = ["中野四葉", "なかのよつば", "四葉（五等分の花嫁）", "よつば", "ヨツバ", "Yotsuba Nakano"];
export function b154_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ウサ耳リボンの元気娘", classId: "fighter", elementId: "wind", subElementId: "leaf", hp: 266, atk: 44, spd: 49, form: "humanoid", species: "gtbyotsuba", skin: "#ffe3d0", hair: "#e8862a", primary: "#2e7d32", secondary: "#ffffff", accent: "#3ecf5a", s1: ["四葉の全力ダッシュ", 290, "wind"], d1: "全力ダッシュの体当たりで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["四葉の応援", 0, "leaf"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["元気いっぱい", "攻撃後に追加で1ダメージを与える。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_5_NAMES = ["中野五月", "なかのいつき", "五月", "いつき", "イツキ", "Itsuki Nakano"];
export function b154_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星ピン真面目な食いしん坊", classId: "mage", elementId: "flame", subElementId: "lovely", hp: 268, atk: 45, spd: 40, form: "humanoid", species: "gtbitsuki", skin: "#ffe3d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["五月の肉まんアタック", 292, "flame"], d1: "熱い肉まんで敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["五月の真面目な説教", 164, "lovely"], d2: "真面目な説教で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["食いしん坊の意地", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_6_NAMES = ["上杉らいは", "うえすぎらいは", "らいは", "ライハ", "Raiha Uesugi"];
export function b154_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "しっかり者の妹", classId: "mage", elementId: "light", subElementId: "lovely", hp: 250, atk: 42, spd: 44, form: "humanoid", species: "gtbraiha", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ff8fc7", secondary: "#ffffff", accent: "#f4c92f", s1: ["らいはの家計簿回復", 150, "light"], d1: "味方1人のHPを回復する。", s2: ["らいはの節約術", 284, "lovely"], d2: "節約の知恵で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["妹の正確さ", "すべてのカードの攻撃は必ず命中する。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_7_NAMES = ["中野マルオ", "なかのまるお", "マルオ（五等分の花嫁）", "まるお", "マルオ", "Maruo Nakano"];
export function b154_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "厳格な大病院院長", classId: "mage", elementId: "metal", subElementId: "psycho", hp: 272, atk: 45, spd: 38, form: "humanoid", species: "gtbmaruo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#1a1a22", accent: "#7cc7ff", s1: ["マルオの診断", 290, "metal"], d1: "冷徹な診断で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["院長の号令", 0, "psycho"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["医師の冷静さ", "このカードは場の効果による影響を一切受けない。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_8_NAMES = ["武田祐輔", "たけだゆうすけ", "武田", "たけだ", "祐輔", "ゆうすけ", "Yusuke Takeda"];
export function b154_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "学年2位の爽やか秀才", classId: "fighter", elementId: "light", subElementId: "brave", hp: 260, atk: 44, spd: 46, form: "humanoid", species: "gtbtakeda", skin: "#ffe3d0", hair: "#a8763e", primary: "#1a1a22", secondary: "#ffffff", accent: "#f4c92f", s1: ["武田の爽やかスマイル", 288, "light"], d1: "爽やかな笑顔の圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["理事長の息子の圧", 162, "brave"], d2: "権力の圧で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["2位の意地", "弱点をつかれると、こうげきが最大までアップする。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_9_NAMES = ["江場", "えば", "エバ", "江場（五等分の花嫁）", "えば（ごとうぶんのはなよめ）", "Eba"];
export function b154_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陸上部元部長", classId: "fighter", elementId: "earth", subElementId: "wind", hp: 264, atk: 45, spd: 50, form: "humanoid", species: "gtbeba", skin: "#ffe3d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["江場のスカウトダッシュ", 292, "wind"], d1: "陸上部の速さで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["江場のビデオ分析", 160, "earth"], d2: "ビデオ分析の圧で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["最後の陸上部員", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_10_NAMES = ["中野零奈", "なかのれな", "零奈", "れな", "レナ", "Rena Nakano"];
export function b154_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "五つ子の母・教師", classId: "mage", elementId: "light", subElementId: "lovely", hp: 256, atk: 43, spd: 39, form: "humanoid", species: "gtbrena", skin: "#ffe3d0", hair: "#f2a0c0", primary: "#2a4d9b", secondary: "#ffffff", accent: "#ff8fc7", s1: ["零奈のパンケーキ回復", 160, "light"], d1: "味方全体のHPを回復する。", s2: ["零奈の天界の祈り", 0, "lovely"], d2: "場を3ターンの間『天界』にする。天界では回復効果が1.5倍になる。使用後は2ターン休む。", ab: ["母の祈り", "場がリバースになっていると、与ダメが30%アップする。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_11_NAMES = ["前田（五等分の花嫁）", "まえだ（ごとうぶんのはなよめ）", "五等分の花嫁の前田", "Maeda (Quintuplets)"];
export function b154_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風太郎のクラスメイト", classId: "fighter", elementId: "earth", subElementId: "brave", hp: 258, atk: 43, spd: 42, form: "humanoid", species: "gtbmaeda", skin: "#ffe3d0", hair: "#6a4230", primary: "#1a1a22", secondary: "#ffffff", accent: "#f4c92f", s1: ["前田のキャンプファイヤー", 288, "flame"], d1: "焚き火の熱で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["前田の眠そうな目", 160, "earth"], d2: "眠そうな目の圧で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["林間学校の夜", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_12_NAMES = ["前田の彼女", "まえだのかのじょ", "マエダノカノジョ", "Maeda's Girlfriend"];
export function b154_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キャンプファイヤーの彼女", classId: "mage", elementId: "lovely", subElementId: "light", hp: 252, atk: 42, spd: 43, form: "humanoid", species: "gtbmaedagf", skin: "#ffe3d0", hair: "#6a4230", primary: "#1a1a22", secondary: "#ffffff", accent: "#ff8fc7", s1: ["彼女の告白", 286, "lovely"], d1: "告白の圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["彼女の微笑み回復", 140, "light"], d2: "味方1人のHPを回復する。", ab: ["恋する乙女", "攻撃後に追加で1ダメージを与える。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_13_NAMES = ["上杉勇也", "うえすぎいさなり", "勇也", "いさなり", "イサナリ", "Isanari Uesugi"];
export function b154_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ワイルドな父", classId: "fighter", elementId: "brave", subElementId: "wind", hp: 270, atk: 46, spd: 45, form: "humanoid", species: "gtbisanari", skin: "#ffe3d0", hair: "#f2d06b", primary: "#6a7a3a", secondary: "#1a1a22", accent: "#f4c92f", s1: ["勇也のワイルドパンチ", 294, "brave"], d1: "ワイルドな拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["勇也の牛乳配達", 164, "wind"], d2: "牛乳瓶の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["父の背中", "敵カードが全て健在の間、与ダメが30%アップする。五等分の絆：自分以外の五等分の花嫁の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_14_NAMES = ["一ノ瀬四季", "いちのせしき", "四季（桃源暗鬼）", "しき", "シキ", "Shiki Ichinose"];
export function b154_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎鬼の血を引く少年", classId: "fighter", elementId: "flame", subElementId: "dark", hp: 272, atk: 47, spd: 46, form: "humanoid", species: "tgashiki", skin: "#ffe3d0", hair: "#1a2a4a", primary: "#1a1a22", secondary: "#d92b3a", accent: "#f4532a", s1: ["銃葬神器", 296, "flame"], d1: "血の銃器で敵1体を遠距離から撃つ。20%の確率で相手をやけど状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["炎鬼の咆哮", 168, "dark"], d2: "炎鬼の咆哮で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["炎鬼の血", "弱点をつかれると、こうげきが最大までアップする。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_15_NAMES = ["無陀野無人", "むだのないと", "無陀野", "むだの", "無人", "ないと", "Naito Mudano"];
export function b154_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "血の傘の教官", classId: "fighter", elementId: "water", subElementId: "dark", hp: 278, atk: 47, spd: 48, form: "humanoid", species: "tganaito", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["繚乱時雨", 296, "water"], d1: "血の雨で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["無陀野の傘撃", 290, "dark"], d2: "血の傘で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", ab: ["合理主義の教官", "すべてのカードの攻撃は必ず命中する。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_16_NAMES = ["皇后崎迅", "こうがさきじん", "皇后崎", "こうがさき", "迅（桃源暗鬼）", "じん", "Jin Kougasaki"];
export function b154_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "七つの断罪の少年", classId: "fighter", elementId: "metal", subElementId: "dark", hp: 268, atk: 46, spd: 47, form: "humanoid", species: "tgajin", skin: "#ffe3d0", hair: "#d8c9a0", primary: "#1a1a22", secondary: "#d92b3a", accent: "#c8ccd8", s1: ["七つの断罪", 294, "metal"], d1: "血の丸鋸で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["断罪のチェンソー嵐", 166, "dark"], d2: "チェンソーの嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["マスクの下の意地", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_17_NAMES = ["屏風ヶ浦帆稀", "びょうぶがうらほまれ", "屏風ヶ浦", "びょうぶがうら", "帆稀", "ほまれ", "Homare Byobugaura"];
export function b154_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "血の巨人を呼ぶ少女", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 254, atk: 44, spd: 40, form: "humanoid", species: "tgahomare", skin: "#ffe3d0", hair: "#f2a0c0", primary: "#1a1a22", secondary: "#d92b3a", accent: "#ff8fc7", s1: ["血の巨人の拳", 292, "dark"], d1: "血の巨人の拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["帆稀の怯え回復", 140, "lovely"], d2: "味方1人のHPを回復する。", ab: ["姉の巨人", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_18_NAMES = ["矢颪碇", "やおろしいかり", "矢颪", "やおろし", "碇", "いかり", "Ikari Yaoroshi"];
export function b154_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怒鬼の少年", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 270, atk: 47, spd: 45, form: "humanoid", species: "tgaikari", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#d92b3a", accent: "#f4532a", s1: ["怒鬼怒氣ヒステリー", 296, "flame"], d1: "怒りの血の翼で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["碇の怒号", 166, "battle"], d2: "怒号の圧で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["怒りの蓄積", "3ターン目まで、わざの威力が半減する。3ターン目からわざの威力が1.5倍になる。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_19_NAMES = ["遊摺部従児", "ゆするべじゅうじ", "遊摺部", "ゆするべ", "従児", "じゅうじ", "Juuji Yusurube"];
export function b154_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "索敵の優等生", classId: "mage", elementId: "leaf", subElementId: "psycho", hp: 260, atk: 44, spd: 44, form: "humanoid", species: "tgajuuji", skin: "#ffe3d0", hair: "#2e7d32", primary: "#1a1a22", secondary: "#2e7d32", accent: "#3ecf5a", s1: ["汝、何処へ", 288, "psycho"], d1: "血の索敵で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["従児の血のセンサー", 162, "leaf"], d2: "血のセンサーの波で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["優等生の観察眼", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B154_CARDS: [string[], (name: string) => GeneratedCard][] = [[B154_0_NAMES, b154_0Card], [B154_1_NAMES, b154_1Card], [B154_2_NAMES, b154_2Card], [B154_3_NAMES, b154_3Card], [B154_4_NAMES, b154_4Card], [B154_5_NAMES, b154_5Card], [B154_6_NAMES, b154_6Card], [B154_7_NAMES, b154_7Card], [B154_8_NAMES, b154_8Card], [B154_9_NAMES, b154_9Card], [B154_10_NAMES, b154_10Card], [B154_11_NAMES, b154_11Card], [B154_12_NAMES, b154_12Card], [B154_13_NAMES, b154_13Card], [B154_14_NAMES, b154_14Card], [B154_15_NAMES, b154_15Card], [B154_16_NAMES, b154_16Card], [B154_17_NAMES, b154_17Card], [B154_18_NAMES, b154_18Card], [B154_19_NAMES, b154_19Card]];
export function batch154Card(name: string): GeneratedCard | null { for (const [names, make] of B154_CARDS) { if (names.includes(name)) return make(name); } return null; }
