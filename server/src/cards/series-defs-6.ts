// @ts-nocheck
// 作品別DEFSテーブル（続き）
// カードデータ（作品別ファイル。旧 generate.ts L80403-L81536）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import { ALIAS_CANONICAL } from "./alias-register";
import { FF_PALETTES } from "./series-defs";
import { SV2_DEFS } from "./series-defs-5";

export function generateSv2BatchCard(name) {
  const def = SV2_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SV2_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SV3_DEFS = [
  { name: "アイテール", aliases: ["アイテール", "Aether", "アイテール（シャドウバース）"], epithet: "天の守護神", classId: "priest", elementId: "light", subElementId: "brave", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "sv3aether", s1: ["天の守護の光", 250, "light"], d1: "天の守護の光で敵1体を近距離から照らす。命中すると敵のこうげき段階が1下がる。", s2: ["守護神の裁き", 110, "light"], d2: "守護神の裁きで敵全体を遠距離から裁く。命中すると敵のすばやさ段階が1下がる。", ab: ["天の守護神の加護", "自分の技が命中したとき、自分のこうげき段階が1上がる。"] },
  { name: "ダリア（シャドウバース）", aliases: ["ダリア（シャドウバース）", "シャドウバースのダリア", "Daria", "Daria (Shadowverse)"], epithet: "次元の魔女", classId: "mage", elementId: "dark", subElementId: "faker", hp: 180, atk: 37, spd: 31, form: "humanoid", species: "sv3daria", s1: ["次元の魔女の杖", 250, "dark"], d1: "次元の魔女の杖で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["ドロシーの次元渦", 105, "dark"], d2: "ドロシーの次元渦で敵全体を遠距離から飲み込む。命中すると敵のこうげき段階が1下がる。", ab: ["次元の魔女の英知", "敵が状態異常のとき、自分の技の威力が1.5倍になる。"] },
  { name: "フィルレイン（シャドウバース）", aliases: ["フィルレイン（シャドウバース）", "シャドウバースのフィルレイン", "Filene (Shadowverse)"], epithet: "銀氷の竜少女", classId: "mage", elementId: "dragon", subElementId: "ice", hp: 185, atk: 38, spd: 30, form: "humanoid", species: "sv3filene", s1: ["銀氷の竜爪", 250, "dragon"], d1: "銀氷の竜爪で敵1体を近距離から引っかく。命中すると敵のこうげき段階が1下がる。", s2: ["氷結の竜息", 100, "dragon"], d2: "氷結の竜息で敵全体を遠距離から凍らせる。命中すると中確率で敵を凍結状態にする。", ab: ["銀氷の竜姫", "自分の技が命中したとき、30%の確率で敵を凍結状態にする。"] },
  { name: "小鳥遊ツバサ", aliases: ["小鳥遊ツバサ", "Tsubasa Takanashi", "ツバサ（シャドウバース）"], epithet: "セブンスフレイムの翼", classId: "ranger", elementId: "wind", subElementId: "lovely", hp: 175, atk: 33, spd: 32, form: "humanoid", species: "sv3tsubasa", s1: ["ダイヤモンドマスターの翼", 240, "wind"], d1: "ダイヤモンドマスターの翼で敵1体を遠距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["セブンスフレイムの加護", 150, "wind"], d2: "セブンスフレイムの加護で味方1人のHPを150回復する。", ab: ["サードフェザーの絆", "健在な間、味方全体の技の威力が1.15倍になる。"] },
  { name: "伊久美セイラ", aliases: ["伊久美セイラ", "セイラ", "Seira Ikumi", "Seira", "セイラ（シャドウバース）"], epithet: "タンザナイトの使い手", classId: "priest", elementId: "thunder", subElementId: "light", hp: 170, atk: 31, spd: 30, form: "humanoid", species: "sv3seira", s1: ["タンザナイトの裁き", 250, "thunder"], d1: "タンザナイトの裁きで敵1体を遠距離から裁く。命中すると敵のすばやさ段階が1下がる。", s2: ["コンビクターの審判", 105, "thunder"], d2: "コンビクターの審判で敵全体を遠距離から裁く。命中すると敵のこうげき段階が1下がる。", ab: ["タンザナイトの加護", "毎ラウンド開始時、味方全体のHPを10回復する。"] },
  { name: "蜜田川イツキ", aliases: ["蜜田川イツキ", "Itsuki Mitsutagawa", "イツキ（シャドウバース）"], epithet: "セブンスフレイムの部長", classId: "ranger", elementId: "earth", subElementId: "wind", hp: 175, atk: 34, spd: 29, form: "humanoid", species: "sv3itsuki", s1: ["コスモスファング", 250, "earth"], d1: "コスモスファングで敵1体を近距離から噛みつく。命中すると敵のすばやさ段階が1下がる。", s2: ["ブロッサムウルフの咆哮", 110, "earth"], d2: "ブロッサムウルフの咆哮で敵全体を近距離から圧倒する。命中すると敵のこうげき段階が1下がる。", ab: ["セブンスフレイムの開幕", "戦闘開始時のみ、敵全体のこうげき段階が1下がる。"] },
  { name: "ヴィンセント（シャドウバース）", aliases: ["ヴィンセント（シャドウバース）", "シャドウバースのヴィンセント", "Vincent (Shadowverse)", "ピースキーパー・ヴィンセント"], epithet: "法の番人", classId: "priest", elementId: "battle", subElementId: "light", hp: 185, atk: 38, spd: 28, form: "humanoid", species: "sv3vincent", s1: ["法の番人の剣", 260, "battle"], d1: "法の番人の剣で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["秩序のタイタンの裁き", 110, "battle"], d2: "秩序のタイタンの裁きで敵全体を遠距離から裁く。命中すると敵のすばやさ段階が1下がる。", ab: ["法の番人の執念", "自分のHPが1/2以下のとき、自分の技の威力が1.5倍になる。"] },
  { name: "フローゼス", aliases: ["フローゼス", "Fleauesse", "フローゼス（シャドウバース）"], epithet: "謎めいた占い師", classId: "mage", elementId: "metal", subElementId: "faker", hp: 170, atk: 30, spd: 31, form: "humanoid", species: "sv3fleauesse", s1: ["占い師の水晶", 250, "metal"], d1: "占い師の水晶で敵1体を遠距離から占う。命中すると敵のこうげき段階が1下がる。", s2: ["ポータルの扉", 105, "metal"], d2: "ポータルの扉で敵全体を遠距離から飲み込む。命中すると敵のすばやさ段階が1下がる。", ab: ["占い師の結界", "近距離技を受けるとき、30%の確率でダメージを無効化する。"] },
  { name: "ツキカゲ", aliases: ["ツキカゲ", "Tsukikage", "ツキカゲ（シャドウバース）"], epithet: "刀に宿る幽霊剣士", classId: "assassin", elementId: "horror", subElementId: "dark", hp: 180, atk: 37, spd: 32, form: "humanoid", species: "sv3tsukikage", s1: ["幽霊剣士の斬撃", 260, "horror"], d1: "幽霊剣士の斬撃で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["月影の太刀", 105, "horror"], d2: "月影の太刀で敵全体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", ab: ["月影の残心", "敵を倒したとき、自分のこうげき段階が1上がる。"] },
  { name: "コーネリウス", aliases: ["コーネリウス", "Cornelius", "コーネリウス（シャドウバース）"], epithet: "屍の王", classId: "mage", elementId: "dark", subElementId: "horror", hp: 185, atk: 38, spd: 29, form: "humanoid", species: "sv3cornelius", s1: ["屍の王の杖", 250, "dark"], d1: "屍の王の杖で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["学園長の策謀", 100, "dark"], d2: "学園長の策謀で敵全体を遠距離から惑わす。命中すると中確率で敵を恐怖状態にする。", ab: ["屍の王の威厳", "敵のこうげき段階が下がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "アリシア（シャドウバース）", aliases: ["アリシア（シャドウバース）", "シャドウバースのアリシア", "Alicia (Shadowverse)"], epithet: "レインクレスト学院の新入生", classId: "mage", elementId: "lovely", subElementId: "light", hp: 170, atk: 30, spd: 31, form: "humanoid", species: "sv3alicia", s1: ["レインクレストの魔法", 240, "lovely"], d1: "レインクレストの魔法で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["新入生のきらめき", 105, "lovely"], d2: "新入生のきらめきで敵全体を遠距離から照らす。命中すると敵のこうげき段階が1下がる。", ab: ["レインクレストの絆", "敵を倒したとき、その敵の最大HPの10%分だけ自分のHPを回復する。"] },
  { name: "リリウム", aliases: ["リリウム", "Lilium", "リリウム（シャドウバース）"], epithet: "創造魔法の生徒会長", classId: "mage", elementId: "dragon", subElementId: "lovely", hp: 175, atk: 34, spd: 30, form: "humanoid", species: "sv3lilium", s1: ["創造魔法の竜", 250, "dragon"], d1: "創造魔法の竜で敵1体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", s2: ["竜を生む魔法", 105, "dragon"], d2: "竜を生む魔法で敵全体を遠距離から惑わす。命中すると中確率で敵を幻状態にする。", ab: ["創造の竜使い", "敵が幻状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "マウラ・アベラルド", aliases: ["マウラ・アベラルド", "マウラ", "Mauro Abelard", "Maura Aberald", "マウラ（シャドウバース）"], epithet: "呪いの神を宿す者", classId: "priest", elementId: "light", subElementId: "lovely", hp: 170, atk: 31, spd: 30, form: "humanoid", species: "sv3maura", s1: ["呪いの神の光", 240, "light"], d1: "呪いの神の光で敵1体を遠距離から照らす。命中すると敵のすばやさ段階が1下がる。", s2: ["災いの樹の祈り", 150, "light"], d2: "災いの樹の祈りで味方1人のHPを150回復する。", ab: ["呪いの神の加護", "毎ラウンド開始時、自分のHPを15回復する。"] },
  { name: "牙倉セイヤ", aliases: ["牙倉セイヤ", "セイヤ", "Seiya Kibakura", "セイヤ（シャドウバース）"], epithet: "土の秘術の使い手", classId: "mage", elementId: "faker", subElementId: "earth", hp: 175, atk: 33, spd: 29, form: "humanoid", species: "sv3seiya", s1: ["プレデターゴーレムの拳", 250, "faker"], d1: "プレデターゴーレムの拳で敵1体を近距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["土の秘術の結界", 105, "faker"], d2: "土の秘術の結界で敵全体を遠距離から包む。命中すると敵のすばやさ段階が1下がる。", ab: ["ゴーレム使いの加護", "自分の技が命中したとき、味方全体のHPを10回復する。"] },
  { name: "風祭レン", aliases: ["風祭レン", "Ren Kazamatsuri", "Ren", "レン（シャドウバース）"], epithet: "ヒーロー好きの溌剌少女", classId: "knight", elementId: "battle", subElementId: "brave", hp: 180, atk: 36, spd: 31, form: "humanoid", species: "sv3ren", s1: ["ヒーローの正義の拳", 250, "battle"], d1: "ヒーローの正義の拳で敵1体を近距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["特撮ヒーローの突撃", 105, "battle"], d2: "特撮ヒーローの突撃で敵全体を近距離から突く。命中すると敵のこうげき段階が1下がる。", ab: ["ヒーローのテンション", "自分の技が命中したとき、30%の確率で敵を興奮状態にする。"] },
  { name: "アンドレア・ロンド", aliases: ["アンドレア・ロンド", "アンドレア", "Andrea Londo", "Andrea", "アンドレア（シャドウバース）"], epithet: "セブンシャドウズの国語教師", classId: "assassin", elementId: "horror", subElementId: "faker", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "sv3andrea", s1: ["シャドウズの暗躍", 250, "horror"], d1: "シャドウズの暗躍で敵1体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", s2: ["国語教師の教鞭", 105, "horror"], d2: "国語教師の教鞭で敵全体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", ab: ["セブンシャドウズの影", "敵の全体技を受けるとき、そのダメージを50%減らす。"] }
];
export function generateSv3BatchCard(name) {
  const def = SV3_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SV3_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SV4_DEFS = [
  { name: "波瀬浦ハルマ", aliases: ["波瀬浦ハルマ", "Haruma Hazeura", "ハルマ", "ハルマ（シャドウバース）"], epithet: "ファーストリーパーの部長", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "sv4haruma", s1: ["デスサイズハウンドの牙", 250, "dark"], d1: "デスサイズハウンドの牙で敵1体を近距離から噛みつく。命中すると敵のすばやさ段階が1下がる。", s2: ["死の鎌の旋風", 105, "dark"], d2: "死の鎌の旋風で敵全体を近距離から薙ぎ払う。命中すると敵のこうげき段階が1下がる。", ab: ["ファーストリーパーの処刑", "敵のHPが1/3以下のとき、自分の技の威力が1.5倍になる。"] },
  { name: "白銀ミカド", aliases: ["白銀ミカド", "Mikado Shirogane", "ミカド", "ミカド（シャドウバース）"], epithet: "シャドバカレッジの理事長", classId: "priest", elementId: "light", subElementId: "brave", hp: 185, atk: 38, spd: 31, form: "humanoid", species: "sv4mikado", s1: ["ガルエルの聖光", 250, "light"], d1: "ガルエルの聖光で敵1体を遠距離から照らす。命中すると敵のこうげき段階が1下がる。", s2: ["混沌の天使の翼", 110, "light"], d2: "混沌の天使の翼で敵全体を遠距離から包む。命中すると敵のすばやさ段階が1下がる。", ab: ["理事長の威光", "自分の技が命中したとき、自分のすばやさ段階が1上がる。"] },
  { name: "邪星リョウガ", aliases: ["邪星リョウガ", "Jasei Ryuga", "リョウガ", "リョウガ（シャドウバース）"], epithet: "セカンドブラッドの部長", classId: "assassin", elementId: "dark", subElementId: "horror", hp: 180, atk: 38, spd: 32, form: "humanoid", species: "sv4ryuga", s1: ["デモニアの爪", 260, "dark"], d1: "デモニアの爪で敵1体を近距離から引っかく。命中すると敵のすばやさ段階が1下がる。", s2: ["狂騒のデスボイス", 100, "dark"], d2: "狂騒のデスボイスで敵全体を遠距離から惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["狂騒のヴァンパイア", "自分が状態異常のとき、自分の技の威力が1.5倍になる。"] },
  { name: "乙坂シオン", aliases: ["乙坂シオン", "Shion Otosaka", "ジェントルマン", "Gentleman", "シオン（シャドウバース）"], epithet: "ジェントルマンの正体", classId: "mage", elementId: "faker", subElementId: "psycho", hp: 170, atk: 31, spd: 32, form: "humanoid", species: "sv4shion", s1: ["ミスティックキングの采配", 250, "faker"], d1: "ミスティックキングの采配で敵1体を遠距離から導く。命中すると敵のすばやさ段階が1下がる。", s2: ["ジェントルマンの教え", 105, "faker"], d2: "ジェントルマンの教えで敵全体を遠距離から諭す。命中すると敵のこうげき段階が1下がる。", ab: ["ジェントルマンの矜持", "敵のこうげき段階が上がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "マルグリット・ヴァロワ", aliases: ["マルグリット・ヴァロワ", "マルグリット・ヴァロア", "Marguerite Valois", "マルグリット", "マルグリット（シャドウバース）"], epithet: "ジェネシスカンパニーの社長", classId: "mage", elementId: "light", subElementId: "faker", hp: 175, atk: 33, spd: 30, form: "humanoid", species: "sv4marguerite", s1: ["スペルブーストの閃光", 250, "light"], d1: "スペルブーストの閃光で敵1体を遠距離から撃つ。命中すると敵のこうげき段階が1下がる。", s2: ["ジェネシスの号令", 110, "light"], d2: "ジェネシスの号令で敵全体を遠距離から統べる。命中すると敵のすばやさ段階が1下がる。", ab: ["秘書の采配", "自分の技が命中したとき、30%の確率で敵を麻痺状態にする。"] },
  { name: "牙倉タクマ", aliases: ["牙倉タクマ", "Takuma Kibakura", "タクマ", "タクマ（シャドウバース）"], epithet: "ロイヤルの荒くれ者", classId: "knight", elementId: "battle", subElementId: "brave", hp: 180, atk: 36, spd: 29, form: "humanoid", species: "sv4takuma", s1: ["ヴァンガードキャプテンの剣", 250, "battle"], d1: "ヴァンガードキャプテンの剣で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["栄光の突撃", 105, "battle"], d2: "栄光の突撃で敵全体を近距離から突く。命中すると敵のすばやさ段階が1下がる。", ab: ["荒くれ者の根性", "自分の技が命中したとき、30%の確率で敵を混乱状態にする。"] },
  { name: "ヒナ・シンクレア", aliases: ["ヒナ・シンクレア", "Hina Sinclair", "ヒナ（シャドウバース）"], epithet: "悪の美学を愛する少女", classId: "ranger", elementId: "lovely", subElementId: "horror", hp: 170, atk: 32, spd: 33, form: "humanoid", species: "sv4hina", s1: ["クイーンインセクトの針", 250, "lovely"], d1: "クイーンインセクトの針で敵1体を遠距離から刺す。命中すると敵のすばやさ段階が1下がる。", s2: ["ヴィランの美学", 100, "lovely"], d2: "ヴィランの美学で敵全体を遠距離から惑わす。命中すると中確率で敵を毒状態にする。", ab: ["悪の美学の体現", "自分の技が命中したとき、30%の確率で敵を毒状態にする。"] },
  { name: "ガルミュー", aliases: ["ガルミュー", "Galmieux", "ガルミュー（シャドウバース）", "烈絶の顕現・ガルミュー"], epithet: "烈絶の顕現", classId: "mage", elementId: "dragon", subElementId: "flame", hp: 185, atk: 38, spd: 30, form: "humanoid", species: "sv4galmieux", s1: ["烈絶の滅牙", 260, "dragon"], d1: "烈絶の滅牙で敵1体を近距離から噛み砕く。命中すると敵のすばやさ段階が1下がる。", s2: ["灼熱の烈火", 105, "dragon"], d2: "灼熱の烈火で敵全体を遠距離から焼く。命中すると敵のこうげき段階が1下がる。", ab: ["烈火の顕現", "敵のHPが満タンのとき、自分の技の威力が1.5倍になる。"] },
  { name: "シンシロ", aliases: ["シンシロ", "Sinciro", "シンシロ（シャドウバース）", "シンセライズ"], epithet: "篡奪の継承者", classId: "knight", elementId: "metal", subElementId: "battle", hp: 180, atk: 37, spd: 31, form: "humanoid", species: "sv4sinciro", s1: ["篡奪の宝剣", 250, "metal"], d1: "篡奪の宝剣で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["黄金の略奪", 110, "metal"], d2: "黄金の略奪で敵全体を近距離から奪う。命中すると敵のすばやさ段階が1下がる。", ab: ["篡奪の継承", "遠距離技を受けるとき、そのダメージを30%減らす。"] },
  { name: "ニオ（シャドウバース）", aliases: ["ニオ（シャドウバース）", "シャドウバースのニオ", "Nio", "Nio (Shadowverse)"], epithet: "双神の末弟「永遠」", classId: "assassin", elementId: "dark", subElementId: "creepy", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "sv4nio", s1: ["永遠の双蛇", 250, "dark"], d1: "永遠の双蛇で敵1体を近距離から絡みつく。命中すると敵のすばやさ段階が1下がる。", s2: ["双神の影", 105, "dark"], d2: "双神の影で敵全体を近距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["双神の永遠", "1戦闘1回、致死ダメージを受けてもHP1で耐える。"] },
  { name: "ヴァイディ", aliases: ["ヴァイディ", "Valdain", "ヴァイディ（シャドウバース）", "呪われし影・ヴァイディ"], epithet: "呪われし影", classId: "mage", elementId: "dragon", subElementId: "earth", hp: 185, atk: 38, spd: 29, form: "humanoid", species: "sv4valdain", s1: ["呪われし影の爪", 260, "dragon"], d1: "呪われし影の爪で敵1体を近距離から引っかく。命中すると敵のこうげき段階が1下がる。", s2: ["過激派の咆哮", 100, "dragon"], d2: "過激派の咆哮で敵全体を遠距離から威圧する。命中すると中確率で敵を恐怖状態にする。", ab: ["過激派の刃", "敵のすばやさ段階が下がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "エンネア", aliases: ["エンネア", "Aenea", "エンネア（シャドウバース）", "紫紺の抵抗者・エンネア"], epithet: "紫紺の抵抗者", classId: "mage", elementId: "dark", subElementId: "metal", hp: 175, atk: 34, spd: 30, form: "humanoid", species: "sv4aenea", s1: ["紫紺の抵抗", 250, "dark"], d1: "紫紺の抵抗で敵1体を遠距離から撃つ。命中すると敵のすばやさ段階が1下がる。", s2: ["機械仕掛けの反乱", 110, "dark"], d2: "機械仕掛けの反乱で敵全体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["紫紺の抵抗者の意地", "毎ラウンド開始時、ランダムな敵1体に20ダメージを与える。"] },
  { name: "美鬼シノブ", aliases: ["美鬼シノブ", "Shinobu Miki", "シノブ", "シノブ（シャドウバース）"], epithet: "シックスマジックの部長", classId: "mage", elementId: "faker", subElementId: "earth", hp: 170, atk: 31, spd: 31, form: "humanoid", species: "sv4shinobu", s1: ["星見の魔術師の杖", 240, "faker"], d1: "星見の魔術師の杖で敵1体を遠距離から占う。命中すると敵のこうげき段階が1下がる。", s2: ["クリスタルウィッチの結界", 105, "faker"], d2: "クリスタルウィッチの結界で敵全体を遠距離から包む。命中すると敵のすばやさ段階が1下がる。", ab: ["シックスマジックの采配", "戦闘開始時のみ、味方全体のすばやさ段階が1上がる。"] },
  { name: "雷同タツミ", aliases: ["雷同タツミ", "Tatsumi Raido", "タツミ", "タツミ（シャドウバース）"], epithet: "フィフスソードの部長", classId: "knight", elementId: "battle", subElementId: "fire", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "sv4tatsumi", s1: ["鍛え抜いた拳", 250, "battle"], d1: "鍛え抜いた拳で敵1体を近距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["体力勝負の突撃", 110, "battle"], d2: "体力勝負の突撃で敵全体を近距離から突く。命中すると敵のこうげき段階が1下がる。", ab: ["シャドバは体力", "味方が倒れたとき、自分のこうげき段階が1上がる。"] },
  { name: "カンディマ", aliases: ["カンディマ", "Kandima", "カンディマ（シャドウバース）", "崇高の憎悪・カンディマ"], epithet: "崇高の憎悪", classId: "priest", elementId: "light", subElementId: "dark", hp: 175, atk: 33, spd: 29, form: "humanoid", species: "sv4kandima", s1: ["崇高の憎悪の光", 240, "light"], d1: "崇高の憎悪の光で敵1体を遠距離から照らす。命中すると敵のこうげき段階が1下がる。", s2: ["憎悪のアミュレット", 150, "light"], d2: "憎悪のアミュレットで味方1人のHPを150回復する。", ab: ["崇高なる憎悪", "毎ラウンド開始時、最もHPの低い味方1人のHPを30回復する。"] },
  { name: "イマリ", aliases: ["イマリ", "Imari", "イマリ（シャドウバース）", "尽小花・イマリ"], epithet: "尽小花", classId: "assassin", elementId: "metal", subElementId: "lovely", hp: 170, atk: 32, spd: 33, form: "humanoid", species: "sv4imari", s1: ["尽小花の刃", 250, "metal"], d1: "尽小花の刃で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["小鬼の群れ", 105, "metal"], d2: "小鬼の群れで敵全体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["尽小花の献身", "敵を倒したとき、自分のすばやさ段階が1上がる。"] }
];
export function generateSv4BatchCard(name) {
  const def = SV4_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SV4_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SV5_DEFS = [
  { name: "真壁カグヤ", aliases: ["真壁カグヤ", "Kaguya Makabe", "カグヤ（シャドウバース）"], epithet: "スバルの弟", classId: "priest", elementId: "light", subElementId: "brave", hp: 180, atk: 36, spd: 31, form: "humanoid", species: "sv5kaguya", s1: ["守りの月光剣", 250, "light"], d1: "守りの月光剣で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["セブンシャドウズの加護", 105, "light"], d2: "セブンシャドウズの加護で敵全体を遠距離から照らす。命中すると敵のすばやさ段階が1下がる。", ab: ["スバルの弟の意地", "自分のHPが満タンのとき、自分の技の威力が1.5倍になる。"] },
  { name: "ウォーデン・クラフト", aliases: ["ウォーデン・クラフト", "Warden Craft", "ヴォーデン・クラフト", "ウォーデン（シャドウバース）", "ウォーデン・クラフト（シャドウバース）"], epithet: "ダークネスウィッチの使い手", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 175, atk: 35, spd: 32, form: "humanoid", species: "sv5warden", s1: ["ダークネスウィッチの杖", 250, "dark"], d1: "ダークネスウィッチの杖で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["分析と計算の罠", 100, "dark"], d2: "分析と計算の罠で敵全体を遠距離から惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["セブンシャドウズの分析", "敵のすばやさ段階が上がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "ベリアル（シャドウバース）", aliases: ["ベリアル（シャドウバース）", "シャドウバースのベリアル", "Belial (Shadowverse)", "狡知の堕天司・ベリアル"], epithet: "狡知の堕天司", classId: "mage", elementId: "dark", subElementId: "horror", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "sv5belial", s1: ["狡知の堕天の爪", 260, "dark"], d1: "狡知の堕天の爪で敵1体を近距離から引っかく。命中すると敵のすばやさ段階が1下がる。", s2: ["堕天司の囁き", 105, "dark"], d2: "堕天司の囁きで敵全体を近距離から惑わす。命中すると敵のこうげき段階が1下がる。", ab: ["狡知の天秤", "自分のこうげき段階が上がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "ドレイツェン", aliases: ["ドレイツェン", "ドレイツェン（シャドウバース）", "Dreizehn Ardelyte"], epithet: "機械の心を持つ少女", classId: "mage", elementId: "metal", subElementId: "battle", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "sv5dreizehn", s1: ["双拳銃の連撃", 250, "metal"], d1: "双拳銃の連撃で敵1体を遠距離から撃つ。命中すると敵のこうげき段階が1下がる。", s2: ["機械の心の共鳴", 105, "metal"], d2: "機械の心の共鳴で敵全体を遠距離から包む。命中すると敵のすばやさ段階が1下がる。", ab: ["機械の体と人間の心", "味方が倒れているとき、自分の技の威力が1.5倍になる。"] },
  { name: "母嶋フワリ", aliases: ["母嶋フワリ", "Fuwari Hajima", "フワリ", "フワリ（シャドウバース）", "フワリママ"], epithet: "母性に溢れる部長", classId: "ranger", elementId: "wind", subElementId: "lovely", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "sv5fuwari", s1: ["ベネディクションの風", 250, "wind"], d1: "ベネディクションの風で敵1体を遠距離から包む。命中すると敵のすばやさ段階が1下がる。", s2: ["母性の包み込み", 100, "wind"], d2: "母性の包み込みで敵全体を遠距離から包む。命中すると敵のこうげき段階が1下がる。", ab: ["フワリママの愛情", "自分の技が命中したとき、自分のHPを15回復する。"] },
  { name: "シイム", aliases: ["シイム", "Shymm", "シイム（シャドウバース）"], epithet: "アポカリプス・パクトの使い手", classId: "mage", elementId: "dark", subElementId: "faker", hp: 175, atk: 34, spd: 31, form: "humanoid", species: "sv5shymm", s1: ["アポカリプスの契約", 250, "dark"], d1: "アポカリプスの契約で敵1体を遠距離から結ぶ。命中すると敵のこうげき段階が1下がる。", s2: ["交換チケットの呪い", 105, "dark"], d2: "交換チケットの呪いで敵全体を遠距離から蝕む。命中すると敵のすばやさ段階が1下がる。", ab: ["アポカリプスの使者", "自分の技が命中したとき、30%の確率で敵をやけど状態にする。"] },
  { name: "ギルダリア", aliases: ["ギルダリア", "Gildaria", "ギルダリア（シャドウバース）", "静寂のアナテマ・ギルダリア"], epithet: "静寂のアナテマ", classId: "knight", elementId: "thunder", subElementId: "battle", hp: 180, atk: 36, spd: 29, form: "humanoid", species: "sv5gildaria", s1: ["静寂の音波", 250, "thunder"], d1: "静寂の音波で敵1体を遠距離から貫く。命中すると敵のすばやさ段階が1下がる。", s2: ["アナテマの鎮魂歌", 105, "thunder"], d2: "アナテマの鎮魂歌で敵全体を遠距離から鎮める。命中すると敵のこうげき段階が1下がる。", ab: ["殲滅の音波", "自分のすばやさ段階が上がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "徒姫", aliases: ["徒姫", "Adahime", "徒姫（シャドウバース）", "傍死のアナテマ・徒姫"], epithet: "傍死のアナテマ", classId: "assassin", elementId: "dark", subElementId: "creepy", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "sv5adahime", s1: ["死の歌の調べ", 250, "dark"], d1: "死の歌の調べで敵1体を近距離から惑わす。命中すると敵のこうげき段階が1下がる。", s2: ["傍死の鎮魂歌", 105, "dark"], d2: "傍死の鎮魂歌で敵全体を近距離から鎮める。命中すると敵のすばやさ段階が1下がる。", ab: ["死の歌の余韻", "味方が倒れたとき、自分のすばやさ段階が1上がる。"] },
  { name: "ヴァンピィ（シャドウバース）", aliases: ["ヴァンピィ（シャドウバース）", "シャドウバースのヴァンピィ", "Vampy (Shadowverse)", "吸血姫・ヴァンピィ"], epithet: "吸血姫", classId: "assassin", elementId: "lovely", subElementId: "horror", hp: 170, atk: 33, spd: 33, form: "humanoid", species: "sv5vampy", s1: ["吸血姫の爪", 250, "lovely"], d1: "吸血姫の爪で敵1体を近距離から引っかく。命中すると敵のすばやさ段階が1下がる。", s2: ["紅き血の女王の宴", 105, "lovely"], d2: "紅き血の女王の宴で敵全体を近距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["吸血鬼の晩餐", "自分の技が命中したとき、与えたダメージの20%分だけ自分のHPを回復する。"] },
  { name: "セレス（シャドウバース）", aliases: ["セレス（シャドウバース）", "シャドウバースのセレス", "Ceres (Shadowverse)", "青薔薇の令嬢・セレス"], epithet: "青薔薇の令嬢", classId: "priest", elementId: "lovely", subElementId: "dark", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "sv5ceres", s1: ["青薔薇の棘", 250, "lovely"], d1: "青薔薇の棘で敵1体を遠距離から刺す。命中すると敵のすばやさ段階が1下がる。", s2: ["永遠の花嫁の嘆き", 100, "lovely"], d2: "永遠の花嫁の嘆きで敵全体を遠距離から惑わす。命中すると中確率で敵をやけど状態にする。", ab: ["常闇の花嫁", "自分の技が命中したとき、30%の確率で敵を恐怖状態にする。"] },
  { name: "ジャンヌダルク（シャドウバース）", aliases: ["ジャンヌダルク（シャドウバース）", "シャドウバースのジャンヌダルク", "Jeanne d'Arc (Shadowverse)", "ジャンヌ", "純白の聖女・ジャンヌ"], epithet: "純白の聖女", classId: "knight", elementId: "light", subElementId: "brave", hp: 175, atk: 35, spd: 31, form: "humanoid", species: "sv5jeanne", s1: ["聖弓の使徒の剣", 250, "light"], d1: "聖弓の使徒の剣で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["純白の聖女の祈り", 150, "light"], d2: "純白の聖女の祈りで味方1人のHPを150回復する。", ab: ["聖なる旗の加護", "近距離技を受けるとき、そのダメージを30%減らす。"] },
  { name: "ファフニール", aliases: ["ファフニール", "Fafnir", "ファフニール（シャドウバース）", "屍竜・ファフニール"], epithet: "天から降る竜", classId: "mage", elementId: "dragon", subElementId: "flame", hp: 185, atk: 38, spd: 28, form: "humanoid", species: "sv5fafnir", s1: ["天降る竜の爪", 260, "dragon"], d1: "天降る竜の爪で敵1体を近距離から引っかく。命中すると敵のすばやさ段階が1下がる。", s2: ["巨大な竜の咆哮", 105, "dragon"], d2: "巨大な竜の咆哮で敵全体を遠距離から威圧する。命中すると敵のこうげき段階が1下がる。", ab: ["邪智の竜", "自分のHPが1/2以下のとき、ぼうぎょが上がって受けるダメージを30%減らす。"] },
  { name: "オリヴィエ（シャドウバース）", aliases: ["オリヴィエ（シャドウバース）", "シャドウバースのオリヴィエ", "Olivia (Shadowverse)", "勇壮の堕天使・オリヴィエ"], epithet: "勇壮の堕天使", classId: "knight", elementId: "dark", subElementId: "battle", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "sv5olivier", s1: ["黒翼の堕天の剣", 250, "dark"], d1: "黒翼の堕天の剣で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["勇壮の堕天使の翼", 105, "dark"], d2: "勇壮の堕天使の翼で敵全体を近距離から薙ぎ払う。命中すると敵のすばやさ段階が1下がる。", ab: ["気高き黒翼", "毎ラウンド開始時、敵全体のすばやさ段階が1下がる。"] },
  { name: "ウンケイ", aliases: ["ウンケイ", "Unkei", "ウンケイ（シャドウバース）", "麗金花・ウンケイ"], epithet: "麗金花", classId: "knight", elementId: "metal", subElementId: "lovely", hp: 175, atk: 34, spd: 31, form: "humanoid", species: "sv5unkei", s1: ["麗金花の金貨", 250, "metal"], d1: "麗金花の金貨で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["金貨の舞", 105, "metal"], d2: "金貨の舞で敵全体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["金貨を操る麗しの花", "戦闘開始時のみ、味方全体のこうげき段階が1上がる。"] },
  { name: "マガチヨ", aliases: ["マガチヨ", "Magachiyo", "マガチヨ（シャドウバース）", "煙管の咎人・マガチヨ"], epithet: "煙管の咎人", classId: "ranger", elementId: "wind", subElementId: "fire", hp: 170, atk: 32, spd: 32, form: "humanoid", species: "sv5magachiyo", s1: ["煙管の煙", 240, "wind"], d1: "煙管の煙で敵1体を遠距離から包む。命中すると敵のこうげき段階が1下がる。", s2: ["咎人の紫煙", 100, "wind"], d2: "咎人の紫煙で敵全体を遠距離から惑わす。命中すると中確率で敵を恐怖状態にする。", ab: ["紫煙の咎人", "毎ラウンド開始時、敵全体に10ダメージを与える。"] },
  { name: "アイシャ（シャドウバース）", aliases: ["アイシャ（シャドウバース）", "シャドウバースのアイシャ", "Aisha", "Aisha (Shadowverse)", "冥守の長・アイシャ"], epithet: "冥守の長", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 180, atk: 37, spd: 29, form: "humanoid", species: "sv5aisha", s1: ["冥守の拳", 250, "dark"], d1: "冥守の拳で敵1体を近距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["10点パンチ", 105, "dark"], d2: "10点パンチで敵全体を近距離から打つ。命中すると敵のこうげき段階が1下がる。", ab: ["冥守の頂点", "敵を倒したとき、味方全体のHPを20回復する。"] }
];
export function generateSv5BatchCard(name) {
  const def = SV5_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SV5_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SV6_DEFS = [
  { name: "エウィヤー", aliases: ["エウィヤー", "風の理・イーウィヤ", "イーウィヤ（シャドウバース）", "Ewiyar (Shadowverse)"], epithet: "風の理", classId: "ranger", elementId: "wind", subElementId: "brave", hp: 175, atk: 35, spd: 32, form: "humanoid", species: "sv6ewiyar", s1: ["風の理の刃", 250, "wind"], d1: "風の理の刃で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["六竜の疾風", 105, "wind"], d2: "六竜の疾風で敵全体を遠距離から薙ぎ払う。命中すると敵のこうげき段階が1下がる。", ab: ["風の理の加護", "自分のすばやさ段階が下がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "バルバロス", aliases: ["バルバロス", "Barbaros", "バルバロス（シャドウバース）", "逆行の咎人・バルバロス", "出航の咎人・バルバロス"], epithet: "逆行の咎人", classId: "knight", elementId: "battle", subElementId: "thunder", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "sv6barbaros", s1: ["逆行の海賊刀", 250, "battle"], d1: "逆行の海賊刀で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["出航の咆哮", 105, "battle"], d2: "出航の咆哮で敵全体を近距離から威圧する。命中すると敵のすばやさ段階が1下がる。", ab: ["咎人の逆行", "自分のHPが1/3以下のとき、自分の技の威力が1.5倍になる。"] },
  { name: "ゾーイ（シャドウバース）", aliases: ["ゾーイ（シャドウバース）", "シャドウバースのゾーイ", "Zoe (Shadowverse)"], epithet: "クロニクルの聖女", classId: "priest", elementId: "light", subElementId: "brave", hp: 175, atk: 34, spd: 31, form: "humanoid", species: "sv6zoe", s1: ["聖教会の光剣", 250, "light"], d1: "聖教会の光剣で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["聖教会の加護", 105, "light"], d2: "聖教会の加護で敵全体を遠距離から照らす。命中すると敵のこうげき段階が1下がる。", ab: ["聖教会の導き", "攻撃対象の敵が混乱状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "リュミオール", aliases: ["リュミオール", "Lumiore", "リュミオール（シャドウバース）", "金色の威信・リュミオール", "Lumiore (Shadowverse)"], epithet: "金色の威信", classId: "mage", elementId: "dragon", subElementId: "flame", hp: 185, atk: 38, spd: 29, form: "humanoid", species: "sv6lumiore", s1: ["金色の威信の爪", 260, "dragon"], d1: "金色の威信の爪で敵1体を近距離から引っかく。命中すると敵のすばやさ段階が1下がる。", s2: ["金色の竜息", 105, "dragon"], d2: "金色の竜息で敵全体を遠距離から焼く。命中すると敵のこうげき段階が1下がる。", ab: ["金色の威光", "自分のこうげき段階が下がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "ノインハウエル", aliases: ["ノインハウエル", "Noeinhowell", "ノインハウエル（シャドウバース）", "迷歌探偵・ノインハウエル", "Noeinhowell (Shadowverse)"], epithet: "迷歌探偵", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 170, atk: 33, spd: 32, form: "humanoid", species: "sv6noinhowell", s1: ["迷歌の探偵杖", 250, "dark"], d1: "迷歌の探偵杖で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["迷歌の謎解き", 100, "dark"], d2: "迷歌の謎解きで敵全体を遠距離から惑わす。命中すると中確率で敵を恐怖状態にする。", ab: ["迷歌探偵の推理", "攻撃対象の敵が恐怖状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "ラピッドハット", aliases: ["ラピッドハット", "Rapidhat", "ラピッドハット（シャドウバース）", "地害の三悪・ラピッドハット", "Rapidhat (Shadowverse)"], epithet: "地害の三悪", classId: "priest", elementId: "earth", subElementId: "lovely", hp: 175, atk: 34, spd: 31, form: "humanoid", species: "sv6rapidhat", s1: ["地害の兎耳拳", 250, "earth"], d1: "地害の兎耳拳で敵1体を近距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["地害の三悪の罠", 105, "earth"], d2: "地害の三悪の罠で敵全体を近距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["三悪の疾走", "自分の技が命中したとき、味方全体のすばやさ段階が1上がる。"] },
  { name: "セフィー", aliases: ["セフィー", "Sephie", "セフィー（シャドウバース）", "Sephie, Maven Convict", "Sephie (Shadowverse)"], epithet: "アズヴォルトの囚人", classId: "mage", elementId: "horror", subElementId: "dark", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "sv6sephie", s1: ["実験体の拘束具", 250, "horror"], d1: "実験体の拘束具で敵1体を近距離から締めつける。命中すると敵のこうげき段階が1下がる。", s2: ["アズヴォルトの囚歌", 105, "horror"], d2: "アズヴォルトの囚歌で敵全体を遠距離から惑わす。命中すると敵のすばやさ段階が1下がる。", ab: ["実験体の反逆", "自分の技が命中したとき、敵のこうげき段階が1下がる。"] },
  { name: "ヴェルハリア", aliases: ["ヴェルハリア", "Velharia", "ヴェルハリア（シャドウバース）", "真理の継承者・ヴェルハリア", "Velharia, Heir to Truth", "Velharia (Shadowverse)"], epithet: "真理の継承者", classId: "mage", elementId: "faker", subElementId: "light", hp: 175, atk: 35, spd: 32, form: "humanoid", species: "sv6velharia", s1: ["真理の継承の杖", 250, "faker"], d1: "真理の継承の杖で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["真理の継承の証明", 105, "faker"], d2: "真理の継承の証明で敵全体を遠距離から照らす。命中すると敵のこうげき段階が1下がる。", ab: ["真理の継承", "自分の技が命中したとき、敵のすばやさ段階が1下がる。"] },
  { name: "ミラリア", aliases: ["ミラリア", "Milaria", "ミラリア（シャドウバース）", "Milaria (Shadowverse)"], epithet: "エスペランサの教皇", classId: "priest", elementId: "light", subElementId: "lovely", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "sv6milaria", s1: ["教皇の聖杖", 250, "light"], d1: "教皇の聖杖で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["エスペランサの祈り", 150, "light"], d2: "エスペランサの祈りで味方1人のHPを150回復する。", ab: ["教皇の慈愛", "自分の技が命中したとき、味方全体のHPを15回復する。"] },
  { name: "ユーディー", aliases: ["ユーディー", "Eudie", "ユーディー（シャドウバース）", "Eudie, Maiden Reborn", "Eudie (Shadowverse)"], epithet: "ポータルの案内人", classId: "mage", elementId: "metal", subElementId: "faker", hp: 175, atk: 34, spd: 31, form: "humanoid", species: "sv6eudie", s1: ["ポータルの刃", 250, "metal"], d1: "ポータルの刃で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["再生の門", 105, "metal"], d2: "再生の門で敵全体を遠距離から飲み込む。命中すると敵のすばやさ段階が1下がる。", ab: ["ポータルの守り手", "自分が状態異常のとき、ぼうぎょが上がって受けるダメージを30%減らす。"] },
  { name: "モルディカイ", aliases: ["モルディカイ", "Mordecai", "モルディカイ（シャドウバース）", "デュエリスト・モルディカイ", "永遠の決闘者・モルディカイ", "Mordecai (Shadowverse)"], epithet: "永遠の決闘者", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 185, atk: 38, spd: 28, form: "humanoid", species: "sv6mordecai", s1: ["決闘者の大剣", 260, "dark"], d1: "決闘者の大剣で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["永劫の決闘", 105, "dark"], d2: "永劫の決闘で敵全体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", ab: ["決闘者の誇り", "遠距離技を受けるとき、そのダメージを50%減らす。"] },
  { name: "アスタロト（シャドウバース）", aliases: ["アスタロト（シャドウバース）", "シャドウバースのアスタロト", "Astaroth (Shadowverse)", "アスタロトの宣告"], epithet: "黙示録の魔神", classId: "mage", elementId: "dark", subElementId: "horror", hp: 170, atk: 33, spd: 33, form: "humanoid", species: "sv6astaroth", s1: ["宣告の黒翼", 250, "dark"], d1: "宣告の黒翼で敵1体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", s2: ["闇の王子の黙示", 100, "dark"], d2: "闇の王子の黙示で敵全体を遠距離から蝕む。命中すると中確率で敵をやけど状態にする。", ab: ["終末の宣告", "毎ラウンド開始時、敵全体のこうげき段階が1下がる。"] },
  { name: "ヘクター（シャドウバース）", aliases: ["ヘクター（シャドウバース）", "シャドウバースのヘクター", "Hector (Shadowverse)", "魔将軍・ヘクター"], epithet: "魔将軍", classId: "knight", elementId: "dark", subElementId: "creepy", hp: 180, atk: 37, spd: 29, form: "humanoid", species: "sv6hector", s1: ["魔将軍の剣", 250, "dark"], d1: "魔将軍の剣で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["魔将軍の行進", 105, "dark"], d2: "魔将軍の行進で敵全体を近距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["魔将軍の号令", "毎ラウンド開始時、味方全体のこうげき段階が1上がる。"] },
  { name: "エイラ（シャドウバース）", aliases: ["エイラ（シャドウバース）", "Elana", "シャドウバースのエイラ", "Elana (Shadowverse)", "エイラの祈祷", "清純なる祈り・エイラ"], epithet: "聖獣の巫女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 175, atk: 35, spd: 31, form: "humanoid", species: "sv6elana", s1: ["聖獣の祈りの杖", 250, "lovely"], d1: "聖獣の祈りの杖で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["聖獣の祝福", 100, "lovely"], d2: "聖獣の祝福で敵全体を遠距離から照らす。命中すると中確率で敵を混乱状態にする。", ab: ["聖獣の祈り", "毎ラウンド開始時、ランダムな味方1人のHPを30回復する。"] },
  { name: "不思議の探求者・アリス", aliases: ["不思議の探求者・アリス", "Alice, Wonderland Explorer", "Alice (Shadowverse)", "シャドウバースのアリス", "不思議の探求者・アリス（シャドウバース）", "不思議な青空・アリス", "ダークアリス"], epithet: "ワンダーランドの探求者", classId: "ranger", elementId: "wind", subElementId: "lovely", hp: 170, atk: 32, spd: 32, form: "humanoid", species: "sv6alice", s1: ["不思議の国の剣", 250, "wind"], d1: "不思議の国の剣で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["ワンダーランドの夢", 105, "wind"], d2: "ワンダーランドの夢で敵全体を遠距離から惑わす。命中すると敵のこうげき段階が1下がる。", ab: ["ワンダーランドの探求", "敵を倒したとき、味方全体のすばやさ段階が1上がる。"] },
  { name: "カゲミツ", aliases: ["カゲミツ", "Kagemitsu", "カゲミツ（シャドウバース）", "無敗の剣聖・カゲミツ", "常在戦場・カゲミツ", "Kagemitsu (Shadowverse)"], epithet: "無敗の剣聖", classId: "knight", elementId: "battle", subElementId: "brave", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "sv6kagemitsu", s1: ["無敗の剣聖の太刀", 260, "battle"], d1: "無敗の剣聖の太刀で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["常在戦場の突撃", 105, "battle"], d2: "常在戦場の突撃で敵全体を近距離から突く。命中すると敵のすばやさ段階が1下がる。", ab: ["常在戦場", "敵を倒したとき、自分のHPを30回復する。"] }
];
export function generateSv6BatchCard(name) {
  const def = SV6_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SV6_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SV7_DEFS = [
  { name: "ギンセツ", aliases: ["ギンセツ", "Ginsetsu", "ギンセツ（シャドウバース）", "大妖狐・ギンセツ", "Ginsetsu, Great Fox", "Ginsetsu (Shadowverse)", "双輪夜行・ギンセツ＆ユヅキ"], epithet: "大妖狐", classId: "assassin", elementId: "dark", subElementId: "horror", hp: 175, atk: 35, spd: 32, form: "humanoid", species: "sv7ginsetsu", s1: ["大妖狐の爪", 250, "dark"], d1: "大妖狐の爪で敵1体を近距離から引っかく。命中すると敵のすばやさ段階が1下がる。", s2: ["九尾の妖火", 105, "dark"], d2: "九尾の妖火で敵全体を遠距離から焼く。命中すると敵のこうげき段階が1下がる。", ab: ["大妖狐の加護", "攻撃対象の敵が毒状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "ユヅキ", aliases: ["ユヅキ", "Yuzuki", "ユヅキ（シャドウバース）", "仁義の悪魔・ユヅキ", "Yuzuki, Bloodlord", "Yuzuki (Shadowverse)"], epithet: "仁義の悪魔", classId: "knight", elementId: "battle", subElementId: "dark", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "sv7yuzuki", s1: ["仁義の悪魔の刃", 250, "battle"], d1: "仁義の悪魔の刃で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["血盟の咆哮", 105, "battle"], d2: "血盟の咆哮で敵全体を近距離から威圧する。命中すると敵のすばやさ段階が1下がる。", ab: ["仁義の悪魔の血", "遠距離技のとき、自分の技の威力が1.5倍になる。"] },
  { name: "クオン", aliases: ["クオン", "クオン（シャドウバース）", "陰陽の開祖・クオン", "五行掌握・クオン", "Kuon, Wuxing Master", "Kuon, Fivefold Master", "Kuon (Shadowverse)"], epithet: "陰陽の開祖", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 170, atk: 33, spd: 32, form: "humanoid", species: "sv7kuon", s1: ["陰陽の式神杖", 250, "psycho"], d1: "陰陽の式神杖で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["五行の結界", 100, "psycho"], d2: "五行の結界で敵全体を遠距離から惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["陰陽の五行", "攻撃対象の敵のHPが2/3以上のとき、自分の技の威力が1.5倍になる。"] },
  { name: "ローラ（シャドウバース）", aliases: ["ローラ（シャドウバース）", "シャドウバースのローラ", "Rola", "煉獄の竜騎・ローラ", "Rola, Inferno Dragoon", "Rola (Shadowverse)"], epithet: "煉獄の竜騎", classId: "knight", elementId: "dragon", subElementId: "flame", hp: 185, atk: 38, spd: 29, form: "humanoid", species: "sv7rola", s1: ["煉獄の竜騎槍", 260, "dragon"], d1: "煉獄の竜騎槍で敵1体を近距離から突く。命中すると敵のすばやさ段階が1下がる。", s2: ["ノヴァの竜息", 105, "dragon"], d2: "ノヴァの竜息で敵全体を遠距離から焼く。命中すると敵のこうげき段階が1下がる。", ab: ["竜騎の煉獄", "攻撃対象の敵が麻痺状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "サンタテレサ", aliases: ["サンタテレサ", "Santa Teresa", "サンタテレサ（シャドウバース）", "Santa Teresa (Shadowverse)"], epithet: "聖夜の魔女", classId: "mage", elementId: "light", subElementId: "psycho", hp: 170, atk: 32, spd: 33, form: "humanoid", species: "sv7santateresa", s1: ["聖夜の魔杖", 250, "light"], d1: "聖夜の魔杖で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["聖夜の祝福", 105, "light"], d2: "聖夜の祝福で敵全体を遠距離から照らす。命中すると敵のこうげき段階が1下がる。", ab: ["聖夜の導き", "ラウンド1のとき、自分の技の威力が1.5倍になる。"] },
  { name: "オムニス", aliases: ["オムニス", "Omnis", "オムニス（シャドウバース）", "始祖の大狼・オムニス", "Omnis, Prime Okami", "Omnis (Shadowverse)"], epithet: "始祖の大狼", classId: "ranger", elementId: "earth", subElementId: "brave", hp: 185, atk: 38, spd: 28, form: "humanoid", species: "sv7omnis", s1: ["始祖の大狼の牙", 260, "earth"], d1: "始祖の大狼の牙で敵1体を近距離から噛みつく。命中すると敵のこうげき段階が1下がる。", s2: ["大狼の遠吠え", 105, "earth"], d2: "大狼の遠吠えで敵全体を近距離から威圧する。命中すると敵のすばやさ段階が1下がる。", ab: ["大狼の群れの絆", "自分の技が命中したとき、味方全体のこうげき段階が1上がる。"] },
  { name: "ラティカ", aliases: ["ラティカ", "Ladica", "ラティカ（シャドウバース）", "回帰する抱擁・ラティカ", "万緑の回帰・ラティカ", "Ladica, Nature's Claws", "Ladica (Shadowverse)"], epithet: "回帰する抱擁", classId: "ranger", elementId: "wind", subElementId: "earth", hp: 175, atk: 34, spd: 31, form: "humanoid", species: "sv7ladica", s1: ["回帰の抱擁の爪", 250, "wind"], d1: "回帰の抱擁の爪で敵1体を近距離から引っかく。命中すると敵のすばやさ段階が1下がる。", s2: ["万緑の旋風", 105, "wind"], d2: "万緑の旋風で敵全体を遠距離から薙ぎ払う。命中すると敵のこうげき段階が1下がる。", ab: ["白虎の抱擁", "自分の技が命中したとき、ランダムな味方1人のHPを20回復する。"] },
  { name: "マーウィン", aliases: ["マーウィン", "Marwynn", "マーウィン（シャドウバース）", "安息の絶傑・マーウィン", "絶望の顕現・マーウィン", "Marwynn, Omen of Repose", "Marwynn, Despair Manifest", "Marwynn (Shadowverse)"], epithet: "安息の絶傑", classId: "priest", elementId: "psycho", subElementId: "dark", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "sv7marwynn", s1: ["安息の絶傑の杖", 250, "psycho"], d1: "安息の絶傑の杖で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["安息の試練", 105, "psycho"], d2: "安息の試練で敵全体を遠距離から惑わす。命中すると敵のすばやさ段階が1下がる。", ab: ["眠りの試練", "自分の技が命中したとき、自分のHPを25回復する。"] },
  { name: "ラピス", aliases: ["ラピス", "Lapis", "ラピス（シャドウバース）", "輝く熾天使・ラピス", "大いなる熾天使・ラピス", "Lapis, Shining Seraph", "Lapis, Glorious Seraph", "Lapis (Shadowverse)"], epithet: "輝く熾天使", classId: "priest", elementId: "light", subElementId: "brave", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "sv7lapis", s1: ["輝く熾天使の剣", 250, "light"], d1: "輝く熾天使の剣で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["熾天使の祈り", 150, "light"], d2: "熾天使の祈りで味方1人のHPを150回復する。", ab: ["熾天使の慈愛", "自分の技が命中したとき、味方全体のHPを25回復する。"] },
  { name: "ヴァーナレク", aliases: ["ヴァーナレク", "Valnareik", "ヴァーナレク（シャドウバース）", "姦淫の絶傑・ヴァーナレク", "欲望の絶傑・ヴァーナレク", "Valnareik, Omen of Lust", "Valnareik (Shadowverse)"], epithet: "姦淫の絶傑", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 175, atk: 35, spd: 31, form: "humanoid", species: "sv7valnareik", s1: ["姦淫の絶傑の爪", 250, "dark"], d1: "姦淫の絶傑の爪で敵1体を近距離から引っかく。命中すると敵のこうげき段階が1下がる。", s2: ["愛絶の誘惑", 100, "dark"], d2: "愛絶の誘惑で敵全体を近距離から惑わす。命中すると中確率で敵を幻状態にする。", ab: ["姦淫の誘惑", "敵の全体技を受けるとき、そのダメージを30%減らす。"] },
  { name: "ルルナイ", aliases: ["ルルナイ", "Rulenye", "ルルナイ（シャドウバース）", "沈黙の絶傑・ルルナイ", "Rulenye, Omen of Silence", "Rulenye (Shadowverse)", "絶叫と愛絶の顕現・ルルナイ＆ヴァーナレク"], epithet: "沈黙の絶傑", classId: "assassin", elementId: "horror", subElementId: "dark", hp: 180, atk: 36, spd: 29, form: "humanoid", species: "sv7rulenye", s1: ["沈黙の絶傑の鎌", 250, "horror"], d1: "沈黙の絶傑の鎌で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["沈黙の平等", 105, "horror"], d2: "沈黙の平等で敵全体を近距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["沈黙の審判", "自分のHPが1/3以下のとき、ぼうぎょが上がって受けるダメージを50%減らす。"] },
  { name: "アラガヴィ", aliases: ["アラガヴィ", "Aragavy", "アラガヴィ（シャドウバース）", "エンドレスハンター・アラガヴィ", "Aragavy, Eternal Hunter", "Aragavy (Shadowverse)"], epithet: "エンドレスハンター", classId: "ranger", elementId: "battle", subElementId: "horror", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "sv7aragavy", s1: ["エンドレスハンターの銃剣", 250, "battle"], d1: "エンドレスハンターの銃剣で敵1体を近距離から突く。命中すると敵のこうげき段階が1下がる。", s2: ["狩人の追撃", 105, "battle"], d2: "狩人の追撃で敵全体を遠距離から襲う。命中すると敵のすばやさ段階が1下がる。", ab: ["終わりなき狩り", "毎ラウンド開始時、ランダムな敵1体に30ダメージを与える。"] },
  { name: "オーレリア", aliases: ["オーレリア", "Aurelia", "オーレリア（シャドウバース）", "ロイヤルセイバー・オーレリア", "Aurelia, Regal Saber", "Aurelia (Shadowverse)"], epithet: "ロイヤルセイバー", classId: "knight", elementId: "brave", subElementId: "light", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "sv7aurelia", s1: ["ロイヤルセイバーの剣", 260, "brave"], d1: "ロイヤルセイバーの剣で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["白銀の号令", 105, "brave"], d2: "白銀の号令で敵全体を近距離から威圧する。命中すると敵のこうげき段階が1下がる。", ab: ["白銀の守護", "毎ラウンド開始時、自分のこうげき段階が1上がる。"] },
  { name: "ダークジャンヌ", aliases: ["ダークジャンヌ", "Dark Jeanne", "ダークジャンヌ（シャドウバース）", "Dark Jeanne (Shadowverse)"], epithet: "堕天の騎士", classId: "priest", elementId: "dark", subElementId: "battle", hp: 175, atk: 35, spd: 31, form: "humanoid", species: "sv7darkjeanne", s1: ["堕天の騎士の剣", 250, "dark"], d1: "堕天の騎士の剣で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["堕天の黒炎", 100, "dark"], d2: "堕天の黒炎で敵全体を遠距離から焼く。命中すると中確率で敵をやけど状態にする。", ab: ["堕天の黒翼", "毎ラウンド開始時、味方全体のすばやさ段階が1上がる。"] },
  { name: "ムーンアルミラージ", aliases: ["ムーンアルミラージ", "Moon Al-mi'raj", "ムーンアルミラージ（シャドウバース）", "Moon Al-mi'raj (Shadowverse)"], epithet: "月の獣", classId: "priest", elementId: "ice", subElementId: "light", hp: 170, atk: 33, spd: 32, form: "humanoid", species: "sv7moonalmirage", s1: ["月の獣の牙", 250, "ice"], d1: "月の獣の牙で敵1体を近距離から噛みつく。命中すると敵のすばやさ段階が1下がる。", s2: ["月光の咆哮", 105, "ice"], d2: "月光の咆哮で敵全体を遠距離から威圧する。命中すると敵のこうげき段階が1下がる。", ab: ["満月の獣性", "敵を倒したとき、味方全体のこうげき段階が1上がる。"] },
  { name: "リザ", aliases: ["リザ", "Liza", "リザ（シャドウバース）", "自然統べし女王・リザ", "Liza, Queen of the Forest", "Liza, Greenwood Queen", "Liza (Shadowverse)"], epithet: "自然統べし女王", classId: "ranger", elementId: "wind", subElementId: "lovely", hp: 180, atk: 36, spd: 31, form: "humanoid", species: "sv7liza", s1: ["自然統べし女王の杖", 250, "wind"], d1: "自然統べし女王の杖で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["森の女王の加護", 105, "wind"], d2: "森の女王の加護で敵全体を遠距離から照らす。命中すると敵のすばやさ段階が1下がる。", ab: ["緑の女王の加護", "敵を倒したとき、ランダムな味方1人のHPを30回復する。"] }
];
export function generateSv7BatchCard(name) {
  const def = SV7_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SV7_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SV8_DEFS = [
  { name: "ミルティオ", aliases: ["ミルティオ", "Milteo", "ミルティオ（シャドウバース）", "《恋人》・ミルティオ", "VI. Milteo, The Lovers", "Milteo (Shadowverse)", "充つ《恋人と節制》・ミルティオ＆ルーゼン", "Milteo & Luzen"], epithet: "恋人の導き手", classId: "mage", elementId: "dark", subElementId: "horror", hp: 175, atk: 35, spd: 32, form: "humanoid", species: "sv8milteo", s1: ["恋人の爪", 250, "dark"], d1: "恋人の爪で敵1体を近距離から引っかく。命中すると敵のすばやさ段階が1下がる。", s2: ["恋人の誘惑", 100, "dark"], d2: "恋人の誘惑で敵全体を近距離から惑わす。命中すると中確率で敵を幻状態にする。", ab: ["恋人の癒し", "自分の技が命中したとき、最もHPの低い味方1人のHPを30回復する。"] },
  { name: "ギルネリーゼ", aliases: ["ギルネリーゼ", "Gilnelise", "ギルネリーゼ（シャドウバース）", "飢餓の絶傑・ギルネリーゼ", "Gilnelise, Omen of Craving", "Gilnelise, Voracity Manifest", "干絶の顕現・ギルネリーゼ", "Gilnelise (Shadowverse)"], epithet: "飢餓の絶傑", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "sv8gilnelise", s1: ["飢餓の爪", 250, "dark"], d1: "飢餓の爪で敵1体を近距離から引っかく。命中すると敵のこうげき段階が1下がる。", s2: ["飢餓の波動", 105, "dark"], d2: "飢餓の波動で敵全体を遠距離から襲う。命中すると敵のすばやさ段階が1下がる。", ab: ["飢餓の呪い", "攻撃対象の敵が呪い状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "ジルニトラ", aliases: ["ジルニトラ", "Zirnitra", "ジルニトラ（シャドウバース）", "竜の炎・ジルニトラ", "Zirnitra (Shadowverse)"], epithet: "竜の炎", classId: "knight", elementId: "dragon", subElementId: "flame", hp: 185, atk: 38, spd: 29, form: "humanoid", species: "sv8zirnitra", s1: ["竜の炎の爪", 260, "dragon"], d1: "竜の炎の爪で敵1体を近距離から引っかく。命中すると敵のすばやさ段階が1下がる。", s2: ["竜炎の咆哮", 105, "dragon"], d2: "竜炎の咆哮で敵全体を遠距離から威圧する。命中すると敵のこうげき段階が1下がる。", ab: ["竜炎の裁き", "毎ラウンド開始時、最もHPの低い敵1体に40ダメージを与える。"] },
  { name: "マゼルベイン", aliases: ["マゼルベイン", "Mjerrabaine", "マゼルベイン（シャドウバース）", "唯我の絶傑・マゼルベイン", "Mjerrabaine, Omen of One", "Mjerrabaine, Great Manifest", "Mjerrabaine (Shadowverse)"], epithet: "唯我の絶傑", classId: "assassin", elementId: "psycho", subElementId: "dark", hp: 175, atk: 35, spd: 31, form: "humanoid", species: "sv8mjerrabaine", s1: ["唯我の杖", 250, "psycho"], d1: "唯我の杖で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["唯我の波動", 105, "psycho"], d2: "唯我の波動で敵全体を遠距離から襲う。命中すると敵のすばやさ段階が1下がる。", ab: ["唯我の境地", "敵が1体だけ残っているとき、自分の技の威力が1.5倍になる。"] },
  { name: "エズディア", aliases: ["エズディア", "Izudia", "エズディア（シャドウバース）", "不殺の絶傑・エズディア", "Izudia, Omen of Unkilling", "Izudia, Annihilation Manifest", "Izudia (Shadowverse)"], epithet: "不殺の絶傑", classId: "ranger", elementId: "wind", subElementId: "psycho", hp: 170, atk: 33, spd: 32, form: "humanoid", species: "sv8izudia", s1: ["不殺の矢", 250, "wind"], d1: "不殺の矢で敵1体を遠距離から射る。命中すると敵のすばやさ段階が1下がる。", s2: ["不殺の旋風", 105, "wind"], d2: "不殺の旋風で敵全体を遠距離から薙ぎ払う。命中すると敵のこうげき段階が1下がる。", ab: ["不殺の守り", "近距離技を受けるとき、そのダメージを50%減らす。"] },
  { name: "オクトリス", aliases: ["オクトリス", "Octrice", "オクトリス（シャドウバース）", "簒奪の絶傑・オクトリス", "Octrice, Omen of Usurpation", "Octrice, Hollowness Manifest", "Octrice (Shadowverse)"], epithet: "簒奪の絶傑", classId: "knight", elementId: "battle", subElementId: "horror", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "sv8octrice", s1: ["簒奪の剣", 250, "battle"], d1: "簒奪の剣で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["簒奪の行進", 105, "battle"], d2: "簒奪の行進で敵全体を近距離から威圧する。命中すると敵のすばやさ段階が1下がる。", ab: ["簒奪の封印", "自分の技が命中したとき、30%の確率で敵を封印状態にする。"] },
  { name: "ライオ", aliases: ["ライオ", "Raio", "ライオ（シャドウバース）", "真実の絶傑・ライオ", "Raio, Omen of Truth", "Raio, Elimination Manifest", "Raio (Shadowverse)"], epithet: "真実の絶傑", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 170, atk: 33, spd: 33, form: "humanoid", species: "sv8raio", s1: ["真実の杖", 250, "psycho"], d1: "真実の杖で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["真実の幻影", 100, "psycho"], d2: "真実の幻影で敵全体を遠距離から惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["真実の顕現", "ラウンド3以降のとき、自分の技の威力が1.5倍になる。"] },
  { name: "セリア", aliases: ["セリア", "Celia", "セリア（シャドウバース）", "絶望の使者・セリア", "Celia, Dark Officer", "空の指揮官・セリア", "Celia, Sky Commander", "Celia, Hope's Strategist", "Celia, Despair's Messenger", "Celia (Shadowverse)"], epithet: "絶望の使者", classId: "knight", elementId: "brave", subElementId: "light", hp: 180, atk: 36, spd: 29, form: "humanoid", species: "sv8celia", s1: ["絶望の剣", 250, "brave"], d1: "絶望の剣で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["空の号令", 105, "brave"], d2: "空の号令で敵全体を近距離から威圧する。命中すると敵のこうげき段階が1下がる。", ab: ["指揮官の采配", "自分の技が命中したとき、ランダムな味方1人のこうげき段階が1上がる。"] },
  { name: "サハクィエル", aliases: ["サハクィエル", "Sahaquiel", "サハクィエル（シャドウバース）", "Sahaquiel (Shadowverse)"], epithet: "大天使", classId: "priest", elementId: "light", subElementId: "brave", hp: 175, atk: 34, spd: 31, form: "humanoid", species: "sv8sahaquiel", s1: ["大天使の剣", 250, "light"], d1: "大天使の剣で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["大天使の光", 105, "light"], d2: "大天使の光で敵全体を遠距離から照らす。命中すると敵のすばやさ段階が1下がる。", ab: ["大天使の加護", "毎ラウンド開始時、自分のHPを20回復する。"] },
  { name: "ルシフェル", aliases: ["ルシフェル", "ルシフェル（シャドウバース）", "Lucifer (Shadowverse)"], epithet: "暁の天使", classId: "priest", elementId: "light", subElementId: "dark", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "sv8lucifer", s1: ["暁の剣", 250, "light"], d1: "暁の剣で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["暁の光", 105, "light"], d2: "暁の光で敵全体を遠距離から照らす。命中すると敵のこうげき段階が1下がる。", ab: ["暁光の恵み", "敵を倒したとき、自分のHPを40回復する。"] },
  { name: "エンシェントエルフ", aliases: ["エンシェントエルフ", "Ancient Elf", "エンシェントエルフ（シャドウバース）", "Ancient Elf (Shadowverse)"], epithet: "古のエルフ", classId: "ranger", elementId: "wind", subElementId: "earth", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "sv8ancientelf", s1: ["古の矢", 250, "wind"], d1: "古の矢で敵1体を遠距離から射る。命中すると敵のこうげき段階が1下がる。", s2: ["古の旋風", 105, "wind"], d2: "古の旋風で敵全体を遠距離から薙ぎ払う。命中すると敵のすばやさ段階が1下がる。", ab: ["古の冷気", "攻撃対象の敵が凍結状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "カシオペア", aliases: ["カシオペア", "Cassiopeia", "カシオペア（シャドウバース）", "Cassiopeia (Shadowverse)"], epithet: "エルフの女王", classId: "ranger", elementId: "lovely", subElementId: "wind", hp: 180, atk: 36, spd: 31, form: "humanoid", species: "sv8cassiopeia", s1: ["女王の杖", 250, "lovely"], d1: "女王の杖で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["女王の加護", 150, "lovely"], d2: "女王の加護で味方1人のHPを150回復する。", ab: ["女王の慈愛", "敵を倒したとき、最もHPの低い味方1人のHPを40回復する。"] },
  { name: "ロココ", aliases: ["ロココ", "Lococo", "ロココ（シャドウバース）", "リトルパペッター・ロココ", "Lococo, Little Puppeteer", "Lococo (Shadowverse)"], epithet: "リトルパペッター", classId: "trainer", elementId: "faker", subElementId: "creepy", hp: 170, atk: 32, spd: 33, form: "humanoid", species: "sv8lococo", s1: ["人形の糸", 250, "faker"], d1: "人形の糸で敵1体を近距離から絡め取る。命中すると敵のこうげき段階が1下がる。", s2: ["人形の舞踏", 105, "faker"], d2: "人形の舞踏で敵全体を近距離から襲う。命中すると敵のすばやさ段階が1下がる。", ab: ["人形の渇き", "自分の技が命中したとき、与えたダメージの30%分だけ自分のHPを回復する。"] },
  { name: "ベルフェゴール", aliases: ["ベルフェゴール", "Belphegor", "ベルフェゴール（シャドウバース）", "ベルフェ", "Belphegor (Shadowverse)"], epithet: "怠惰の悪魔", classId: "assassin", elementId: "dark", subElementId: "flame", hp: 185, atk: 38, spd: 28, form: "humanoid", species: "sv8belphegor", s1: ["悪魔の牙", 250, "dark"], d1: "悪魔の牙で敵1体を近距離から噛みつく。命中すると敵のすばやさ段階が1下がる。", s2: ["悪魔の炎", 100, "dark"], d2: "悪魔の炎で敵全体を遠距離から焼く。命中すると中確率で敵をやけど状態にする。", ab: ["怠惰の底力", "自分のHPが2/3以下のとき、自分の技の威力が1.5倍になる。"] },
  { name: "アレクシエル", aliases: ["アレクシエル", "Alexiel", "アレクシエル（シャドウバース）", "Godsworn Alexiel", "Godsworn Alexiel (Evolved)", "Alexiel (Shadowverse)"], epithet: "鏡の刃の天使", classId: "priest", elementId: "light", subElementId: "battle", hp: 175, atk: 35, spd: 30, form: "humanoid", species: "sv8alexiel", s1: ["神託の剣", 250, "light"], d1: "神託の剣で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["神託の光", 105, "light"], d2: "神託の光で敵全体を遠距離から照らす。命中すると敵のすばやさ段階が1下がる。", ab: ["神託の守護", "自分のHPが2/3以下のとき、ぼうぎょが上がって受けるダメージを30%減らす。"] },
  { name: "グリムニル", aliases: ["グリムニル", "Grimnir", "グリムニル（シャドウバース）", "Grimnir, War Cyclone", "風の軍神・グリームニル", "Grimnir, Warring Tempest", "颶風の天業・グリームニル", "Grimnir, Heavenly Gale", "グリームニル", "Grimnir (Shadowverse)"], epithet: "風の軍神", classId: "knight", elementId: "wind", subElementId: "battle", hp: 185, atk: 37, spd: 29, form: "humanoid", species: "sv8grimnir", s1: ["軍神の剣", 260, "wind"], d1: "軍神の剣で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["疾風の突撃", 105, "wind"], d2: "疾風の突撃で敵全体を近距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["疾風の軍神", "毎ラウンド開始時、敵全体に15ダメージを与える。"] }
];
export function generateSv8BatchCard(name) {
  const def = SV8_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SV8_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SV9_DEFS = [
  { name: "ユリウス（シャドウバース）", aliases: ["ユリウス（シャドウバース）", "Yurius", "レヴィオンデューク・ユリウス", "Yurius, Levin Duke", "レヴィオンの超越者・ユリウス", "Yurius, Levin Authority", "Yurius (Shadowverse)"], epithet: "レヴィオンの公爵", classId: "knight", elementId: "dark", subElementId: "battle", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "sv9yurius", s1: ["レヴィオンの剣", 250, "dark"], d1: "レヴィオンの剣で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["公爵の号令", 105, "dark"], d2: "公爵の号令で敵全体を近距離から威圧する。命中すると敵のこうげき段階が1下がる。", ab: ["公爵の威光", "敵のこうげき段階が下がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "イシュミール（シャドウバース）", aliases: ["イシュミール（シャドウバース）", "Ishmir", "凍てつく定め・イシュミール", "Ishmir (Shadowverse)"], epithet: "凍てつく定め", classId: "mage", elementId: "ice", subElementId: "dragon", hp: 175, atk: 34, spd: 31, form: "humanoid", species: "sv9ishmir", s1: ["凍てつく爪", 250, "ice"], d1: "凍てつく爪で敵1体を近距離から引っかく。命中すると敵のこうげき段階が1下がる。", s2: ["凍結の嵐", 100, "ice"], d2: "凍結の嵐で敵全体を遠距離から包む。命中すると中確率で敵を凍結状態にする。", ab: ["凍てつく裁き", "毎ラウンド開始時、最もHPの低い敵1体を凍結状態にする。"] },
  { name: "ガブリエル（シャドウバース）", aliases: ["ガブリエル（シャドウバース）", "神託の大天使・ガブリエル", "Gabriel (Shadowverse)"], epithet: "天界の使者", classId: "priest", elementId: "light", subElementId: "brave", hp: 180, atk: 35, spd: 30, form: "humanoid", species: "sv9gabriel", s1: ["天使の剣", 250, "light"], d1: "天使の剣で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["天使の祈り", 150, "light"], d2: "天使の祈りで味方1人のHPを150回復する。", ab: ["天使の祝福", "味方が倒れたとき、味方全体のHPを30回復する。"] },
  { name: "フラウロス", aliases: ["フラウロス", "Flauros", "フラウロス（シャドウバース）", "Flauros (Shadowverse)"], epithet: "自傷の悪魔", classId: "assassin", elementId: "dark", subElementId: "flame", hp: 185, atk: 38, spd: 29, form: "humanoid", species: "sv9flauros", s1: ["フラウロスの牙", 250, "dark"], d1: "フラウロスの牙で敵1体を近距離から噛みつく。命中すると敵のこうげき段階が1下がる。", s2: ["自傷の波動", 105, "dark"], d2: "自傷の波動で敵全体を近距離から襲う。命中すると敵のすばやさ段階が1下がる。", ab: ["自傷の報復", "自分が敵の技でダメージを受けたとき、次の自分の技の威力が1.3倍になる。"] },
  { name: "バフォメット", aliases: ["バフォメット", "Baphomet", "バフォメット（シャドウバース）", "Baphomet (Shadowverse)"], epithet: "深淵の案内人", classId: "mage", elementId: "dark", subElementId: "horror", hp: 175, atk: 36, spd: 32, form: "humanoid", species: "sv9baphomet", s1: ["深淵の杖", 250, "dark"], d1: "深淵の杖で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["深淵の呼び声", 100, "dark"], d2: "深淵の呼び声で敵全体を遠距離から惑わす。命中すると中確率で敵を恐怖状態にする。", ab: ["深淵の導き", "敵を倒したとき、自分のこうげき段階が1上がる。"] },
  { name: "ガブリエル（グラブル）", aliases: ["ガブリエル（グラブル）", "水の天司・ガブリエル", "Gabriel (Granblue Fantasy)"], epithet: "水の天司", classId: "priest", elementId: "water", subElementId: "light", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "sv9gabrielgb", s1: ["タイダル・ワード", 250, "water"], d1: "潮の言葉で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["ジャッジメント・スフィア", 105, "water"], d2: "審判の球で敵全体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", ab: ["浄化の奔流", "自分の技が命中したとき、敵のこうげき段階が上がっている場合、1段階下げる。"] },
  { name: "アニラ", aliases: ["アニラ", "Anila", "グラブルのアニラ", "南南西の守護神・アニラ", "Anila (Granblue Fantasy)"], epithet: "南南西の守護神", classId: "knight", elementId: "flame", subElementId: "light", hp: 180, atk: 36, spd: 31, form: "humanoid", species: "sv9anila", s1: ["金牙神然", 250, "flame"], d1: "金牙の神通力で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["森羅万象", 105, "flame"], d2: "森羅万象の力で敵全体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", ab: ["竜吟虎嘯", "毎ラウンド開始時、自分のこうげき段階が1上がる。"] },
  { name: "ティナ（グラブル）", aliases: ["ティナ（グラブル）", "Teena", "グラブルのティナ", "ゴブリンキラー・ティナ", "Teena (Granblue Fantasy)"], epithet: "ゴブリンキラー", classId: "mage", elementId: "flame", subElementId: "light", hp: 175, atk: 34, spd: 30, form: "humanoid", species: "sv9tina", s1: ["無二の烈火", 250, "flame"], d1: "無二の烈火で敵1体を遠距離から焼く。命中すると敵のこうげき段階が1下がる。", s2: ["浄化の清輝", 150, "flame"], d2: "浄化の清輝で味方1人のHPを150回復する。", ab: ["虹花の日輪", "毎ラウンド開始時、最もHPの低い味方1人のHPを20回復する。"] },
  { name: "カレン（グラブル）", aliases: ["カレン（グラブル）", "グラブルのカレン", "Karen (Granblue Fantasy)"], epithet: "灼熱の剣士", classId: "knight", elementId: "flame", subElementId: "battle", hp: 180, atk: 37, spd: 29, form: "humanoid", species: "sv9karen", s1: ["灼熱の剣", 250, "flame"], d1: "灼熱の剣で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["灼熱の舞", 100, "flame"], d2: "灼熱の舞で敵全体を近距離から焼く。命中すると中確率で敵をやけど状態にする。", ab: ["灼熱の追撃", "攻撃対象の敵がやけど状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "マリー（グラブル）", aliases: ["マリー（グラブル）", "Marie", "グラブルのマリー", "Marie (Granblue Fantasy)"], epithet: "紅の銃士", classId: "ranger", elementId: "flame", subElementId: "metal", hp: 170, atk: 33, spd: 32, form: "humanoid", species: "sv9marie", s1: ["紅の銃弾", 250, "flame"], d1: "紅の銃弾で敵1体を遠距離から撃つ。命中すると敵のこうげき段階が1下がる。", s2: ["遅延の弾丸", 105, "flame"], d2: "遅延の弾丸で敵全体を遠距離から撃つ。命中すると敵のすばやさ段階が1下がる。", ab: ["時止めの銃弾", "戦闘開始時、敵全体のすばやさ段階を1下げる。"] },
  { name: "ノア（グラブル）", aliases: ["ノア（グラブル）", "グラブルのノア"], epithet: "艇造りの星晶獣", classId: "mage", elementId: "light", subElementId: "wind", hp: 185, atk: 35, spd: 31, form: "humanoid", species: "sv9noah", s1: ["安寧の渡鳥", 240, "light"], d1: "安寧の渡鳥で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["虹の彼方に", 110, "light"], d2: "虹の彼方へ誘う光で敵全体を遠距離から照らす。命中すると敵のすばやさ段階が1下がる。", ab: ["祝福の門出", "自分の技が命中したとき、敵のこうげき段階が1下がる。"] },
  { name: "スツルム", aliases: ["スツルム", "Sturm", "グラブルのスツルム", "Sturm (Granblue Fantasy)"], epithet: "契約の傭兵", classId: "knight", elementId: "flame", subElementId: "battle", hp: 185, atk: 39, spd: 28, form: "humanoid", species: "sv9sturm", s1: ["レックレスレイド", 250, "flame"], d1: "無謀な急襲で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["ブレイドロアー", 110, "flame"], d2: "刃の咆哮で敵全体を近距離から薙ぎ払う。命中すると敵のすばやさ段階が1下がる。", ab: ["力圧の刃", "自分の技が命中したとき、自分のこうげき段階が1上がる。"] },
  { name: "エジェリー", aliases: ["エジェリー", "グラブルのエジェリー"], epithet: "鋼鉄の歌姫", classId: "priest", elementId: "water", subElementId: "lovely", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "sv9ejelly", s1: ["マーレ・ファンタジア", 240, "water"], d1: "海の幻想曲で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["アクア・セレナータ", 150, "water"], d2: "水の小夜曲で味方1人のHPを150回復する。", ab: ["聖譚曲", "毎ラウンド開始時、味方全体のHPを10回復する。"] },
  { name: "ガイーヌ", aliases: ["ガイーヌ", "Gaine", "グラブルのガイーヌ", "Gaine (Granblue Fantasy)"], epithet: "恥じらいの舞姫", classId: "knight", elementId: "earth", subElementId: "battle", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "sv9gaine", s1: ["ソード・カルーセル", 250, "earth"], d1: "回転する剣の舞で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["トライバルソード", 105, "earth"], d2: "部族の剣舞で敵全体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", ab: ["舞姫の加護", "自分のすばやさ段階が上がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "ミムルメモル", aliases: ["ミムルメモル", "グラブルのミムルメモル"], epithet: "自走キリカブ", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 170, atk: 33, spd: 33, form: "humanoid", species: "sv9mimlemel", s1: ["大旋風", 250, "wind"], d1: "大旋風で敵1体を遠距離から吹き飛ばす。命中すると敵のこうげき段階が1下がる。", s2: ["ハミングゲイル", 105, "wind"], d2: "鼻歌の疾風で敵全体を遠距離から襲う。命中すると敵のすばやさ段階が1下がる。", ab: ["レヴェリーホーン", "自分の技が命中したとき、30%の確率で敵を呪い状態にする。"] },
  { name: "アルシャ", aliases: ["アルシャ", "Arsha", "グラブルのアルシャ", "Arsha (Granblue Fantasy)"], epithet: "清めの杖使い", classId: "mage", elementId: "light", subElementId: "brave", hp: 175, atk: 34, spd: 31, form: "humanoid", species: "sv9arsha", s1: ["エカルテ", 250, "light"], d1: "清めの一撃で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["聖光の矢", 105, "light"], d2: "聖光の矢で敵全体を遠距離から射る。命中すると敵のこうげき段階が1下がる。", ab: ["清めの調べ", "自分の技が命中したとき、ランダムな味方1人のすばやさ段階が1上がる。"] }
];
export function generateSv9BatchCard(name) {
  const def = SV9_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SV9_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SV10_DEFS = [
  { name: "ロジーヌ", aliases: ["ロジーヌ", "Rosine", "グラブルのロジーヌ", "Rosine (Granblue Fantasy)"], epithet: "おせんべえの老婦人", classId: "priest", elementId: "flame", subElementId: "lovely", hp: 175, atk: 34, spd: 30, form: "humanoid", species: "sv10rosine", s1: ["ブリュレ・ド・ビスケット", 250, "flame"], d1: "焦がしたビスケットの香りで敵1体を遠距離から撃つ。命中すると敵のすばやさ段階が1下がる。", s2: ["おたべ", 150, "flame"], d2: "焼きたてのおせんべえで味方1人のHPを150回復する。", ab: ["おたべの温もり", "毎ラウンド開始時、最もHPの低い敵1体をやけど状態にする。"] },
  { name: "カルバ", aliases: ["カルバ", "Karva", "グラブルのカルバ", "Karva (Granblue Fantasy)"], epithet: "財宝の狩人", classId: "ranger", elementId: "flame", subElementId: "battle", hp: 180, atk: 36, spd: 31, form: "humanoid", species: "sv10karva", s1: ["レイダース・パーフェクション", 250, "flame"], d1: "完璧な強奪の一撃で敵1体を遠距離から撃つ。命中すると敵のこうげき段階が1下がる。", s2: ["スリル・センセーション", 105, "flame"], d2: "スリルに満ちた一撃で敵全体を遠距離から撃つ。命中すると敵のすばやさ段階が1下がる。", ab: ["トレジャーハント", "敵のすばやさ段階が上がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "ヘイゼン", aliases: ["ヘイゼン", "Hazen", "グラブルのヘイゼン", "Hazen (Granblue Fantasy)"], epithet: "徳風を司る大いなる父", classId: "priest", elementId: "wind", subElementId: "brave", hp: 185, atk: 35, spd: 29, form: "humanoid", species: "sv10hazen", s1: ["鉄拳制裁", 250, "wind"], d1: "徳風の拳で敵1体を近距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["福音の風", 150, "wind"], d2: "福音の風で味方1人のHPを150回復する。", ab: ["徳風の教え", "毎ラウンド開始時、味方全体のこうげき段階が1上がる。"] },
  { name: "エシオ", aliases: ["エシオ", "グラブルのエシオ", "Eso (Granblue Fantasy)"], epithet: "勇敢な戦士", classId: "knight", elementId: "wind", subElementId: "battle", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "sv10eso", s1: ["ミスティックハリケーン", 250, "wind"], d1: "神秘の旋風で敵1体を遠距離から吹き飛ばす。命中すると敵のすばやさ段階が1下がる。", s2: ["ストロングアームII", 105, "wind"], d2: "強靭な腕の一撃で敵全体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", ab: ["アトラクト", "敵の遠距離技を受けるとき、そのダメージを40%減らす。"] },
  { name: "タイアー", aliases: ["タイアー", "Tyre", "グラブルのタイアー", "Tyre (Granblue Fantasy)"], epithet: "ヴィーラを敬愛する騎士見習い", classId: "knight", elementId: "wind", subElementId: "light", hp: 175, atk: 35, spd: 31, form: "humanoid", species: "sv10tyre", s1: ["シェーンリッター", 250, "wind"], d1: "美しき騎士の一撃で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["リーリエ・ライツ", 100, "wind"], d2: "百合の光で敵全体を遠距離から照らす。命中すると中確率で敵を幻状態にする。", ab: ["ヴィンディッヒ", "味方にヴィーラがいるとき、自分の技の威力が1.3倍になる。"] },
  { name: "ヴェリトール", aliases: ["ヴェリトール", "Veritore", "グラブルのヴェリトール", "Veritore (Granblue Fantasy)"], epithet: "涙の剣士", classId: "knight", elementId: "light", subElementId: "battle", hp: 170, atk: 33, spd: 32, form: "humanoid", species: "sv10veritore", s1: ["ライザーバレット", 250, "light"], d1: "昇る一撃で敵1体を遠距離から撃つ。命中すると敵のこうげき段階が1下がる。", s2: ["ティアーズ・フリック", 100, "light"], d2: "涙の一閃で敵全体を遠距離から打つ。命中すると中確率で敵を恐怖状態にする。", ab: ["エンチャント・フルーレ", "自分の技が命中したとき、30%の確率で敵を麻痺状態にする。"] },
  { name: "ダエッタ", aliases: ["ダエッタ", "Daetta", "グラブルのダエッタ", "Daetta (Granblue Fantasy)"], epithet: "歌うドラフ", classId: "assassin", elementId: "light", subElementId: "horror", hp: 180, atk: 38, spd: 29, form: "humanoid", species: "sv10daetta", s1: ["ジャイアント・バイト", 250, "light"], d1: "巨大な牙で敵1体を近距離から噛みつく。命中すると敵のすばやさ段階が1下がる。", s2: ["アニマルパワー", 105, "light"], d2: "獣の力で敵全体を近距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["獣の加護", "敵が2体以上残っているとき、自分の技の威力が1.5倍になる。"] },
  { name: "J・J", aliases: ["J・J", "J.J", "グラブルのJ・J", "J.J (Granblue Fantasy)", "Ｊ・Ｊ"], epithet: "リリシスト", classId: "mage", elementId: "light", subElementId: "lovely", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "sv10jj", s1: ["無双旋風脚", 250, "light"], d1: "無双の旋風脚で敵1体を近距離から蹴る。命中すると敵のこうげき段階が1下がる。", s2: ["旋風の調べ", 105, "light"], d2: "旋風の調べで敵全体を近距離から襲う。命中すると敵のすばやさ段階が1下がる。", ab: ["無双の旋律", "毎ラウンド開始時、ランダムな敵1体に25ダメージを与える。"] },
  { name: "マイム", aliases: ["マイム", "Maim", "グラブルのマイム", "Maim (Granblue Fantasy)"], epithet: "レヴィオン騎士団副団長", classId: "knight", elementId: "water", subElementId: "battle", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "sv10maim", s1: ["華想水刃", 250, "water"], d1: "水の刃で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["スプラッシュアサルト", 105, "water"], d2: "水しぶきの突撃で敵全体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["ブルーコート", "自分のHPが1/2以下のとき、ぼうぎょが上がって受けるダメージを40%減らす。"] },
  { name: "オーウェン", aliases: ["オーウェン", "Owen", "グラブルのオーウェン", "Owen (Granblue Fantasy)"], epithet: "魔導剣士", classId: "knight", elementId: "water", subElementId: "metal", hp: 175, atk: 35, spd: 31, form: "humanoid", species: "sv10owen", s1: ["ミラージュブレイド", 250, "water"], d1: "幻の魔導剣で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["オールスマッシュ", 105, "water"], d2: "全てを砕く一撃で敵全体を近距離から打つ。命中すると敵のすばやさ段階が1下がる。", ab: ["魔導剣", "自分の技が命中したとき、敵のすばやさ段階が上がっている場合、1段階下げる。"] },
  { name: "カイラナ", aliases: ["カイラナ", "Cailana", "グラブルのカイラナ", "Cailana (Granblue Fantasy)"], epithet: "波乗りのエルーン", classId: "assassin", elementId: "water", subElementId: "wind", hp: 170, atk: 33, spd: 33, form: "humanoid", species: "sv10cailana", s1: ["クレッセント・チューブ・ライド", 250, "water"], d1: "三日月の波に乗って敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["ウィンドスウェル", 100, "water"], d2: "風のうねりで敵全体を遠距離から翻弄する。命中すると中確率で敵を混乱状態にする。", ab: ["フローター", "自分のすばやさ段階が下がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "ウラムヌラン", aliases: ["ウラムヌラン", "Ulamnuran", "グラブルのウラムヌラン", "Ulamnuran (Granblue Fantasy)"], epithet: "槍のハーヴィン", classId: "knight", elementId: "water", subElementId: "thunder", hp: 185, atk: 37, spd: 28, form: "humanoid", species: "sv10ulamnuran", s1: ["槍の閃き", 250, "water"], d1: "閃く槍で敵1体を近距離から突く。命中すると敵のこうげき段階が1下がる。", s2: ["潮流の槍", 105, "water"], d2: "潮流の槍で敵全体を遠距離から突く。命中すると敵のすばやさ段階が1下がる。", ab: ["槍の極み", "敵を倒したとき、自分のすばやさ段階が1上がる。"] },
  { name: "クラウディア", aliases: ["クラウディア", "グラブルのクラウディア", "Claudia (Granblue Fantasy)"], epithet: "鉄拳の侍女", classId: "assassin", elementId: "earth", subElementId: "battle", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "sv10claudia", s1: ["フルメタル・インパクト", 250, "earth"], d1: "鋼鉄の拳で敵1体を近距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["グランツファウスト", 105, "earth"], d2: "壮大な拳で敵全体を近距離から打つ。命中すると敵のこうげき段階が1下がる。", ab: ["ボディブロー", "自分の技が命中したとき、敵のすばやさ段階が1下がる。"] },
  { name: "アルメイダ", aliases: ["アルメイダ", "Almeida", "グラブルのアルメイダ", "Almeida (Granblue Fantasy)"], epithet: "鋼鉄の戦槌", classId: "knight", elementId: "earth", subElementId: "metal", hp: 185, atk: 38, spd: 29, form: "humanoid", species: "sv10almeida", s1: ["ストリーク・サン", 250, "earth"], d1: "一条の太陽で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["アーマーマイニング", 105, "earth"], d2: "鎧を掘り起こす一撃で敵全体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", ab: ["グリースバフ", "戦闘開始時、自分のこうげき段階が2上がる。"] },
  { name: "ヴァンツァ", aliases: ["ヴァンツァ", "Vanzza", "グラブルのヴァンツァ", "Vanzza (Granblue Fantasy)"], epithet: "涙脆き決意の隻角", classId: "assassin", elementId: "earth", subElementId: "brave", hp: 180, atk: 37, spd: 31, form: "humanoid", species: "sv10vanzza", s1: ["壊地穿衝", 250, "earth"], d1: "大地を穿つ一撃で敵1体を近距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["岩砕旋風", 105, "earth"], d2: "岩を砕く旋風で敵全体を近距離から襲う。命中すると敵のすばやさ段階が1下がる。", ab: ["闘志集中", "敵の全体技を受けるとき、そのダメージを40%減らす。"] },
  { name: "コワフュール", aliases: ["コワフュール", "La Coiffe", "グラブルのコワフュール", "La Coiffe (Granblue Fantasy)"], epithet: "オーガニックスタイラー", classId: "priest", elementId: "earth", subElementId: "lovely", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "sv10lacoiffe", s1: ["ラブネイチャー･シザーズ", 250, "earth"], d1: "自然を愛する鋏で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["オーガニックヒール", 150, "earth"], d2: "有機の癒しで味方1人のHPを150回復する。", ab: ["フルール・ブリーズ", "味方が倒れたとき、最もHPの低い味方1人のHPを50回復する。"] }
];
export function generateSv10BatchCard(name) {
  const def = SV10_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SV10_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SV11_DEFS = [
  { name: "カルテイラ", aliases: ["カルテイラ", "Karteira", "Karteria", "グラブルのカルテイラ", "Karteira (Granblue Fantasy)"], epithet: "風を読む商人", classId: "trainer", elementId: "wind", subElementId: "lovely", hp: 175, atk: 34, spd: 30, form: "humanoid", species: "sv11karteira", s1: ["いてまえフルスイング", 250, "wind"], d1: "算盤を振り回して敵1体を近距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["一挙両得", 105, "wind"], d2: "商いの才で敵全体を遠距離から惑わせる。命中すると敵のすばやさ段階が1下がる。", ab: ["ネゴつっこみ", "毎ラウンド開始時、最もHPの高い敵1体のこうげき段階が1下がる。"] },
  { name: "ミラオル", aliases: ["ミラオル", "Milleore", "グラブルのミラオル", "Milleore (Granblue Fantasy)"], epithet: "冷静な傭兵", classId: "ranger", elementId: "water", subElementId: "battle", hp: 180, atk: 36, spd: 31, form: "humanoid", species: "sv11milleore", s1: ["スプレッドショット", 250, "water"], d1: "素早く矢を放ち敵1体を遠距離から撃つ。命中すると敵のすばやさ段階が1下がる。", s2: ["シャープレイ", 100, "water"], d2: "鋭い一矢で敵全体を遠距離から照らす。命中すると中確率で敵を幻状態にする。", ab: ["双弓の連携", "味方にザーリリャオーがいるとき、自分の技の威力が1.3倍になる。"] },
  { name: "ザーリリャオー", aliases: ["ザーリリャオー", "Sahli Lao", "グラブルのザーリリャオー", "Sahli Lao (Granblue Fantasy)"], epithet: "阿吽の双弓", classId: "ranger", elementId: "water", subElementId: "wind", hp: 175, atk: 35, spd: 32, form: "humanoid", species: "sv11sahlilao", s1: ["ヴェロスブルー", 250, "water"], d1: "青い矢で敵1体を遠距離から撃つ。命中すると敵のこうげき段階が1下がる。", s2: ["双弓の乱れ撃ち", 105, "water"], d2: "双弓の乱れ撃ちで敵全体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["ディクスタリティ", "自分の技が命中したとき、自分のすばやさ段階が1上がる。"] },
  { name: "ガラドア", aliases: ["ガラドア", "Galadar", "グラブルのガラドア", "Galadar (Granblue Fantasy)"], epithet: "鋼鉄の匠", classId: "knight", elementId: "earth", subElementId: "metal", hp: 185, atk: 37, spd: 28, form: "humanoid", species: "sv11galadar", s1: ["グランドノッカー", 250, "earth"], d1: "鋼鉄の槌で敵1体を近距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["スヴェルII", 105, "earth"], d2: "職人の槌で敵全体を近距離から打つ。命中すると敵のすばやさ段階が1下がる。", ab: ["フォーサイト", "自分の技が命中したとき、30%の確率で敵を凍結状態にする。"] },
  { name: "レッドラック", aliases: ["レッドラック", "Redluck", "ダイザ", "Daiza", "グラブルのレッドラック", "Redluck (Granblue Fantasy)"], epithet: "剛腕の大喰王", classId: "priest", elementId: "earth", subElementId: "battle", hp: 185, atk: 38, spd: 29, form: "humanoid", species: "sv11redluck", s1: ["大食我人生", 250, "earth"], d1: "剛腕の一撃で敵1体を近距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["落花流水", 150, "earth"], d2: "大食いの僧侶の食事で味方1人のHPを150回復する。", ab: ["浪漫・雪月花", "自分のこうげき段階が上がっているとき、自分の技の威力が1.5倍になる。"] },
  { name: "ヴィーザル", aliases: ["ヴィーザル", "Vidal", "Vizal", "パズドラのヴィーザル", "Vidal (Puzzle & Dragons)"], epithet: "風翼の武人", classId: "knight", elementId: "earth", subElementId: "fire", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "sv11vidal", s1: ["ストロングムーブ", 250, "earth"], d1: "槍を構えて敵1体を遠距離から突く。命中すると敵のこうげき段階が1下がる。", s2: ["ヴィージの風翼", 105, "earth"], d2: "風翼の疾風で敵全体を遠距離から薙ぐ。命中すると敵のすばやさ段階が1下がる。", ab: ["風翼の疾走", "毎ラウンド開始時、味方全体のすばやさ段階が1上がる。"] },
  { name: "ドラクリスト", aliases: ["ドラクリスト", "Drachrist", "宝剣龍・ドラクリスト", "パズドラのドラクリスト", "Drachrist (Puzzle & Dragons)"], epithet: "宝剣の龍", classId: "monster", elementId: "fire", subElementId: "earth", hp: 185, atk: 38, spd: 29, form: "dragon", species: "sv11drachrist", s1: ["秘天・流星剣", 250, "fire"], d1: "流星の剣で敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["宝剣乱舞", 110, "fire"], d2: "百の剣で敵全体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", ab: ["無限の剣", "自分の全体技の威力が1.3倍になる。"] },
  { name: "ウェルドール", aliases: ["ウェルドール", "Weldor", "Weldol", "絶海龍・ウェルドール", "パズドラのウェルドール", "Weldor (Puzzle & Dragons)"], epithet: "絶海の大鯨", classId: "monster", elementId: "water", subElementId: "dragon", hp: 180, atk: 35, spd: 30, form: "dragon", species: "sv11weldor", s1: ["大鯨の波飛法", 250, "water"], d1: "大鯨の波で敵1体を遠距離から押し流す。命中すると敵のすばやさ段階が1下がる。", s2: ["メガロヴォルテクス", 110, "water"], d2: "渦巻きの奔流で敵全体を遠距離から巻き込む。命中すると敵のこうげき段階が1下がる。", ab: ["渦巻きの守り", "自分のHPが1/2以下のとき、ぼうぎょが上がって受けるダメージを30%減らす。"] },
  { name: "ラグウェル", aliases: ["ラグウェル", "Raguel", "緑冥龍・ラグウェル", "パズドラのラグウェル", "Raguel (Puzzle & Dragons)"], epithet: "緑冥の龍", classId: "monster", elementId: "earth", subElementId: "dragon", hp: 175, atk: 36, spd: 31, form: "dragon", species: "sv11raguel", s1: ["冥界の狂風", 250, "earth"], d1: "冥界の狂風で敵1体を遠距離から吹き飛ばす。命中すると敵のこうげき段階が1下がる。", s2: ["ヘルジェネレート", 110, "earth"], d2: "冥界の力で敵全体を遠距離から包む。命中すると敵のすばやさ段階が1下がる。", ab: ["緑冥龍の再生", "毎ラウンド開始時、味方全体のHPを15回復する。"] },
  { name: "エルドラド（パズドラ）", aliases: ["エルドラド（パズドラ）", "緋天龍・エルドラド", "El Dorado (Puzzle & Dragons)", "Dark Red Skydragon, El Dorado", "パズドラのエルドラド"], epithet: "緋天の龍", classId: "monster", elementId: "fire", subElementId: "dragon", hp: 185, atk: 37, spd: 28, form: "dragon", species: "sv11eldorado", s1: ["ヘルファイヤブレス", 250, "fire"], d1: "灼熱のブレスで敵1体を遠距離から焼く。命中すると敵のすばやさ段階が1下がる。", s2: ["しゃくねつのソウル", 105, "fire"], d2: "緋天の魂で敵全体を遠距離から焼く。命中すると敵のこうげき段階が1下がる。", ab: ["緋天の魂", "敵を倒したとき、自分のHPを50回復する。"] },
  { name: "マクブー", aliases: ["マクブー", "McBoo", "マクドナルドのマクブー", "McBoo (McDonald's)"], epithet: "白いシーツのゴースト", classId: "monster", elementId: "horror", subElementId: "lovely", hp: 170, atk: 33, spd: 33, form: "ghost", species: "sv11mcboo", s1: ["シーツアタック", 240, "horror"], d1: "シーツに包まれて敵1体に近距離から体当たりする。命中すると敵のこうげき段階が1下がる。", s2: ["ハロウィンのいたずら", 100, "horror"], d2: "ハロウィンのいたずらで敵全体を遠距離から驚かす。命中すると中確率で敵を混乱状態にする。", ab: ["シーツのいたずら", "毎ラウンド開始時、ランダムな敵1体を混乱状態にする。"] },
  { name: "マミー（マクドナルド）", aliases: ["マミー（マクドナルド）", "Mummie", "マクドナルドのマミー", "Mummie (McDonald's)"], epithet: "蓄光のミイラ", classId: "monster", elementId: "horror", subElementId: "creepy", hp: 175, atk: 34, spd: 30, form: "ghost", species: "sv11mummie", s1: ["包帯の締めつけ", 240, "horror"], d1: "包帯で敵1体を近距離から締めつける。命中すると敵のすばやさ段階が1下がる。", s2: ["ミイラの包帯", 150, "horror"], d2: "ミイラの包帯で味方1人のHPを150回復する。", ab: ["石棺の守り", "自分のHPが1/3以下のとき、ぼうぎょが上がって受けるダメージを40%減らす。"] },
  { name: "ウィッチー", aliases: ["ウィッチー", "Witchie", "マクドナルドのウィッチー", "Witchie (McDonald's)"], epithet: "紫帽子の魔女", classId: "mage", elementId: "faker", subElementId: "lovely", hp: 170, atk: 33, spd: 32, form: "humanoid", species: "sv11witchie", s1: ["紫帽子の呪文", 240, "faker"], d1: "紫帽子の魔女の呪文で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["紫の魔法", 100, "faker"], d2: "紫の魔法で敵全体を遠距離から惑わせる。命中すると中確率で敵を恐怖状態にする。", ab: ["魔女のいたずら", "敵が混乱状態のとき、自分の技の威力が1.5倍になる。"] },
  { name: "マックナッグラ", aliases: ["マックナッグラ", "McNuggula", "Count McNuggula", "McNuggetula", "マクドナルドのマックナッグラ", "ドラキュラ（マクドナルド）"], epithet: "牙の伯爵", classId: "assassin", elementId: "dark", subElementId: "horror", hp: 180, atk: 36, spd: 31, form: "humanoid", species: "sv11mcnuggula", s1: ["伯爵の牙", 250, "dark"], d1: "伯爵の牙で敵1体に近距離から噛みつく。命中すると敵のこうげき段階が1下がる。", s2: ["吸血コウモリ", 105, "dark"], d2: "吸血コウモリの群れで敵全体を遠距離から襲う。命中すると敵のすばやさ段階が1下がる。", ab: ["ドラキュラの眼差し", "自分の技が命中したとき、30%の確率で敵を恐怖状態にする。"] },
  { name: "モンスター（マクドナルド）", aliases: ["モンスター（マクドナルド）", "Monster", "フランケンシュタイン", "マクドナルドのモンスター", "Monster (McDonald's)"], epithet: "フランケンの怪物", classId: "monster", elementId: "battle", subElementId: "creepy", hp: 185, atk: 37, spd: 28, form: "humanoid", species: "sv11monster", s1: ["フランケンの一撃", 250, "battle"], d1: "フランケンの怪力で敵1体を近距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["縫い目の乱打", 105, "battle"], d2: "縫い目だらけの拳で敵全体を近距離から打つ。命中すると敵のこうげき段階が1下がる。", ab: ["フランケンの縫い目", "敵の遠距離技を受けるとき、そのダメージを30%減らす。"] },
  { name: "パンプキン（マクドナルド）", aliases: ["パンプキン（マクドナルド）", "Pumpkin", "マクドナルドのパンプキン", "Pumpkin (McDonald's)"], epithet: "笑うカボチャ", classId: "monster", elementId: "flame", subElementId: "lovely", hp: 175, atk: 35, spd: 30, form: "humanoid", species: "sv11pumpkin", s1: ["パンプキンパンチ", 240, "flame"], d1: "カボチャの拳で敵1体を近距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["ジャックの炎", 105, "flame"], d2: "ジャックの炎で敵全体を遠距離から焼く。命中すると中確率で敵をやけど状態にする。", ab: ["ジャックの笑み", "味方が倒れたとき、最もHPの低い味方1人のHPを40回復する。"] }
];
export function generateSv11BatchCard(name) {
  const def = SV11_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SV11_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SV12_DEFS = [
  { name: "エゼクレイン", aliases: ["エゼクレイン", "Ezecrain", "グラブルのエゼクレイン", "Ezecrain (Granblue Fantasy)"], epithet: "物怖じしない", classId: "mage", elementId: "flame", subElementId: "psycho", hp: 180, atk: 36, spd: 31, form: "humanoid", species: "sv12ezecrain", s1: ["チェイン・グラッジ", 250, "flame"], d1: "紫水晶の鎖で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["フレイムスコーピオン", 105, "flame"], d2: "紫水晶の導きで敵全体を遠距離から惑わせる。命中すると敵のすばやさ段階が1下がる。", ab: ["紫水晶", "攻撃対象の敵が状態異常のとき、自分の技の威力が1.5倍になる。"] },
  { name: "サーヤ", aliases: ["サーヤ", "Sarya", "グラブルのサーヤ", "Sarya (Granblue Fantasy)"], epithet: "探偵助手", classId: "ranger", elementId: "flame", subElementId: "battle", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "sv12sarya", s1: ["キーン・グレイセル", 250, "flame"], d1: "鋭い推理の一撃で敵1体を遠距離から撃つ。命中すると敵のすばやさ段階が1下がる。", s2: ["状況整理", 105, "flame"], d2: "状況を整理して敵全体を遠距離から見抜く。命中すると敵のこうげき段階が1下がる。", ab: ["証拠発見", "味方にバロワがいるとき、自分の技の威力が1.3倍になる。"] },
  { name: "バロワ", aliases: ["バロワ", "Barawa", "グラブルのバロワ", "Barawa (Granblue Fantasy)"], epithet: "元軍人の探偵", classId: "knight", elementId: "flame", subElementId: "faker", hp: 180, atk: 37, spd: 30, form: "humanoid", species: "sv12barawa", s1: ["バロワの推理", 250, "flame"], d1: "名探偵の推理で敵1体を近距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["ジュエルリゾートの罠", 105, "flame"], d2: "ジュエルリゾートの罠で敵全体を遠距離から追い詰める。命中すると敵のすばやさ段階が1下がる。", ab: ["名探偵の勘", "自分の全体技の威力が1.5倍になる。"] },
  { name: "ドロシー（グラブル）", aliases: ["ドロシー（グラブル）", "グラブルのドロシー", "Dorothy (Granblue Fantasy)"], epithet: "ドロシーのご主人様☆", classId: "priest", elementId: "flame", subElementId: "lovely", hp: 175, atk: 35, spd: 31, form: "humanoid", species: "sv12dorothy", s1: ["グリム・フレイム", 250, "flame"], d1: "燃える炎で敵1体を遠距離から焼く。命中すると敵のこうげき段階が1下がる。", s2: ["ご奉仕！", 100, "flame"], d2: "ご奉仕の炎で敵全体を遠距離から焼く。命中すると中確率で敵をやけど状態にする。", ab: ["お掃除！", "自分のHPが2/3以下のとき、ぼうぎょが上がって受けるダメージを40%減らす。"] },
  { name: "ライアン（グラブル）", aliases: ["ライアン（グラブル）", "グラブルのライアン", "Ryan", "Ryan (Granblue Fantasy)"], epithet: "鋭い勘", classId: "assassin", elementId: "flame", subElementId: "battle", hp: 180, atk: 36, spd: 29, form: "humanoid", species: "sv12ryan", s1: ["ブルザ・アックス", 250, "flame"], d1: "巨大な斧で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["ヒートブリッツII", 105, "flame"], d2: "灼熱の突撃で敵全体を近距離から薙ぐ。命中すると敵のこうげき段階が1下がる。", ab: ["妹からの手紙", "敵を倒したとき、味方全体のHPを20回復する。"] },
  { name: "キハール", aliases: ["キハール", "Kihar", "グラブルのキハール", "Kihar (Granblue Fantasy)"], epithet: "若人よ大志を抱け", classId: "ranger", elementId: "wind", subElementId: "brave", hp: 185, atk: 35, spd: 30, form: "humanoid", species: "sv12kihar", s1: ["ズィンゲン・ヴィント", 250, "wind"], d1: "風の歌声で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["ヴィントシュトース", 105, "wind"], d2: "風の奔流で敵全体を遠距離から薙ぐ。命中すると敵のすばやさ段階が1下がる。", ab: ["プフール", "毎ラウンド開始時、最もHPの低い味方1人のHPを20回復する。"] },
  { name: "クルーニ", aliases: ["クルーニ", "Kluey", "グラブルのクルーニ", "Kluey (Granblue Fantasy)"], epithet: "真なるルーンダイスを求める者", classId: "mage", elementId: "wind", subElementId: "faker", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "sv12kluey", s1: ["ドゥーム･ダイス", 250, "wind"], d1: "運命のダイスで敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["エンハンスダイスII", 105, "wind"], d2: "ダイスの加護で敵全体を遠距離から惑わせる。命中すると敵のこうげき段階が1下がる。", ab: ["クリティカルダイス", "自分の技が命中したとき、30%の確率で敵を毒状態にする。"] },
  { name: "エルタ", aliases: ["エルタ", "Elta", "グラブルのエルタ", "Elta (Granblue Fantasy)"], epithet: "漂泊の吟遊詩人", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 180, atk: 35, spd: 31, form: "humanoid", species: "sv12elta", s1: ["ミスティックオブアリア", 250, "wind"], d1: "神秘の旋律で敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["ワンダラーソング", 100, "wind"], d2: "放浪の歌で敵全体を遠距離から惑わせる。命中すると中確率で敵を幻状態にする。", ab: ["グランドフィナーレ", "自分の技が命中したとき、味方全体のHPを10回復する。"] },
  { name: "アステール（グラブル）", aliases: ["アステール（グラブル）", "グラブルのアステール", "Astell", "Astell (Granblue Fantasy)"], epithet: "未来を照らす嚆矢", classId: "ranger", elementId: "wind", subElementId: "lovely", hp: 170, atk: 33, spd: 33, form: "humanoid", species: "sv12astell", s1: ["森の狩人の矢", 250, "wind"], d1: "森の狩人の矢で敵1体を遠距離から射る。命中すると敵のこうげき段階が1下がる。", s2: ["守り人の加護", 105, "wind"], d2: "守り人の矢で敵全体を遠距離から射る。命中すると敵のすばやさ段階が1下がる。", ab: ["完全回避の守り人", "毎ラウンド開始時、ランダムな敵1体のこうげき段階が1下がる。"] },
  { name: "シグ（グラブル）", aliases: ["シグ（グラブル）", "グラブルのシグ", "Sig (Granblue Fantasy)"], epithet: "ドゥルガ漁団頭領", classId: "knight", elementId: "water", subElementId: "battle", hp: 175, atk: 36, spd: 30, form: "humanoid", species: "sv12sig", s1: ["ハープーン・ブレット", 250, "water"], d1: "銛の一撃で敵1体を遠距離から突く。命中すると敵のこうげき段階が1下がる。", s2: ["デュアルスタンス", 105, "water"], d2: "二刀の構えで敵全体を遠距離から襲う。命中すると敵のすばやさ段階が1下がる。", ab: ["シーカトラス", "自分の技が命中したとき、自分のHPを20回復する。"] },
  { name: "レオナ（グラブル）", aliases: ["レオナ（グラブル）", "グラブルのレオナ", "Leona (Granblue Fantasy)"], epithet: "悲愴の獅子", classId: "knight", elementId: "earth", subElementId: "brave", hp: 185, atk: 37, spd: 29, form: "humanoid", species: "sv12leona", s1: ["獅子烈爪斬", 250, "earth"], d1: "獅子の爪で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["偃月乱舞", 105, "earth"], d2: "偃月の乱舞で敵全体を近距離から薙ぐ。命中すると敵のこうげき段階が1下がる。", ab: ["才女の手直し", "敵の近距離技を受けるとき、そのダメージを40%減らす。"] },
  { name: "マライア（グラブル）", aliases: ["マライア（グラブル）", "グラブルのマライア", "Mariah (Granblue Fantasy)"], epithet: "贖罪の放浪者", classId: "assassin", elementId: "earth", subElementId: "battle", hp: 180, atk: 36, spd: 31, form: "humanoid", species: "sv12mariah", s1: ["オブスタクルブレイカー", 250, "earth"], d1: "障害を砕く一撃で敵1体を近距離から突く。命中すると敵のこうげき段階が1下がる。", s2: ["ペネトレイター", 105, "earth"], d2: "貫く槍で敵全体を遠距離から突く。命中すると敵のすばやさ段階が1下がる。", ab: ["デストラクション", "敵の全体技を受けるとき、そのダメージを50%減らす。"] },
  { name: "フィラソピラ", aliases: ["フィラソピラ", "グラブルのフィラソピラ", "Philosophia (Granblue Fantasy)"], epithet: "愚問愚答の哲学者", classId: "mage", elementId: "light", subElementId: "psycho", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "sv12philosophia", s1: ["アウフヘーベン", 250, "light"], d1: "哲学者の問いで敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["パンタ･レイ", 100, "light"], d2: "万物流転の力で敵全体を遠距離から包む。命中すると中確率で敵を恐怖状態にする。", ab: ["さてさて、お一つ問うね", "毎ラウンド開始時、ランダムな敵1体を恐怖状態にする。"] },
  { name: "ヨハン（グラブル）", aliases: ["ヨハン（グラブル）", "グラブルのヨハン", "Johan", "Johan (Granblue Fantasy)"], epithet: "民俗学者", classId: "priest", elementId: "light", subElementId: "lovely", hp: 170, atk: 33, spd: 33, form: "humanoid", species: "sv12johan", s1: ["サルヴァ・ヴィラーマ", 250, "light"], d1: "星の定律で敵1体を遠距離から照らす。命中すると敵のすばやさ段階が1下がる。", s2: ["プラクリティII", 150, "light"], d2: "民俗学者の祈りで味方1人のHPを150回復する。", ab: ["リシャバ", "戦闘開始時、味方全体のHPを30回復する。"] },
  { name: "ザザ", aliases: ["ザザ", "Zaza", "グラブルのザザ", "Zaza (Granblue Fantasy)"], epithet: "怪望の光戦士", classId: "knight", elementId: "dark", subElementId: "battle", hp: 185, atk: 38, spd: 28, form: "humanoid", species: "sv12zaza", s1: ["ヘレ・クリンゲ", 250, "dark"], d1: "光戦士の斧で敵1体を近距離から斬る。命中すると敵のすばやさ段階が1下がる。", s2: ["ロックフォーゲル", 105, "dark"], d2: "鳥の翼の一撃で敵全体を近距離から薙ぐ。命中すると敵のこうげき段階が1下がる。", ab: ["アイアンパンツァー", "自分のHPが1/2以下のとき、自分の技の威力が1.5倍になる。"] },
  { name: "ルドミリア", aliases: ["ルドミリア", "グラブルのルドミリア", "Ludmilla (Granblue Fantasy)"], epithet: "ブレる照準", classId: "ranger", elementId: "dark", subElementId: "lovely", hp: 180, atk: 35, spd: 30, form: "humanoid", species: "sv12ludmilla", s1: ["アクシデント・シュート", 250, "dark"], d1: "不運の銃弾で敵1体を遠距離から撃つ。命中すると敵のこうげき段階が1下がる。", s2: ["ラウドプレッシャー", 100, "dark"], d2: "轟く圧力で敵全体を遠距離から怯ませる。命中すると中確率で敵を混乱状態にする。", ab: ["笑う門には福来たる", "味方が倒れたとき、自分のこうげき段階が1上がる。"] }
];
export function generateSv12BatchCard(name) {
  const def = SV12_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SV12_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SCP_DEFS = [
  { name: "SCP-173", aliases: ["SCP-173 彫刻", "彫刻", "The Sculpture", "SCP173"], epithet: "彫刻", classId: "monster", elementId: "horror", subElementId: "dark", hp: 180, atk: 36, spd: 32, form: "golem", species: "scp173", s1: ["首折り", 260, "horror"], d1: "見ていない一瞬に首を折る。敵1体を襲う。", s2: ["視線の死角", 105, "horror"], d2: "誰も見ていない隙に敵全体へ迫る。中確率で恐怖状態にする。", ab: ["見られていない間の先手", "常に先手を取って行動する。"] },
  { name: "SCP-096", aliases: ["SCP-096 羞恥心", "羞恥心", "Shy Guy", "SCP096"], epithet: "羞恥心", classId: "monster", elementId: "horror", subElementId: "dark", hp: 185, atk: 37, spd: 30, form: "humanoid", species: "scp096", s1: ["顔を見た者の末路", 270, "horror"], d1: "顔を見た者をどこまでも追い詰める。", s2: ["慟哭の疾走", 105, "horror"], d2: "慟哭と共に敵全体へ突進する。中確率で恐怖状態にする。", ab: ["顔を見た者の激怒", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "SCP-682", aliases: ["SCP-682 不死身の爬虫類", "不死身の爬虫類", "Hard-to-Destroy Reptile", "SCP682"], epithet: "不死身の爬虫類", classId: "monster", elementId: "horror", subElementId: "dragon", hp: 300, atk: 40, spd: 30, form: "beast", species: "scp682", s1: ["不死身の顎", 285, "horror"], d1: "何でも喰らう顎で敵1体に噛みつく。与えたダメージの半分を吸収する。", s2: ["適応進化の咆哮", 110, "horror"], d2: "あらゆる攻撃に適応する咆哮で敵全体を打つ。中確率で毒状態にする。", ab: ["不死身の爬虫類の再起", "倒れても、1度だけHP1で復活する。"] },
  { name: "SCP-049", aliases: ["SCP-049 ペスト医師", "ペスト医師", "Plague Doctor", "SCP049"], epithet: "ペスト医師", classId: "mage", elementId: "horror", subElementId: "dark", hp: 175, atk: 33, spd: 28, form: "humanoid", species: "scp049", s1: ["ペスト医師の触れ", 250, "horror"], d1: "触れた者を死に至らしめる。中確率で毒状態にする。", s2: ["死者蘇生の手術", 0, "dark"], d2: "倒れた味方1人をゾンビとして蘇生する。クールタイム3ターン。", ab: ["ペスト医師の死の触れ", "攻撃が命中すると、中確率で毒状態にする。"] },
  { name: "SCP-999", aliases: ["SCP-999 チクレット", "チクレット", "Tickle Monster", "SCP999"], epithet: "チクレット", classId: "monster", elementId: "lovely", subElementId: "light", hp: 170, atk: 30, spd: 30, form: "slime", species: "scp999", s1: ["くすぐりの波", 240, "lovely"], d1: "至福のくすぐりで敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["至福の抱擁", 110, "lovely"], d2: "至福の抱擁で味方全員のHPを回復する。", ab: ["至福の癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "SCP-106", aliases: ["SCP-106 老人", "老人", "Old Man", "SCP106"], epithet: "老人", classId: "monster", elementId: "horror", subElementId: "dark", hp: 180, atk: 35, spd: 26, form: "humanoid", species: "scp106", s1: ["ポケットディメンション送り", 260, "horror"], d1: "腐食の指で敵1体を異次元へ引きずり込む。", s2: ["腐食の指", 100, "horror"], d2: "腐食の指で敵全体を遠距離から蝕む。中確率で毒状態にする。", ab: ["ポケットディメンションの身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "SCP-079", aliases: ["SCP-079 旧AI", "旧AI", "Old AI", "SCP079"], epithet: "旧AI", classId: "mage", elementId: "metal", subElementId: "faker", hp: 165, atk: 32, spd: 28, form: "robot", species: "scp079", s1: ["旧AIのハッキング", 250, "metal"], d1: "施設のシステムを乗っ取り、敵1体を遠距離から襲う。中確率で麻痺状態にする。", s2: ["施設の掌握", 105, "metal"], d2: "施設全体を掌握し、敵全体を遠距離から襲う。中確率で混乱状態にする。", ab: ["施設の支配者の威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "SCP-035", aliases: ["SCP-035 憑依仮面", "憑依仮面", "Possessive Mask", "SCP035"], epithet: "憑依仮面", classId: "mage", elementId: "horror", subElementId: "faker", hp: 170, atk: 33, spd: 30, form: "ghost", species: "scp035", s1: ["憑依仮面の囁き", 250, "horror"], d1: "仮面の囁きで敵1体を遠距離から操る。中確率で混乱状態にする。", s2: ["仮面の支配", 105, "horror"], d2: "仮面の支配で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["憑依仮面の影武者", "一度だけ、受ける攻撃のダメージを無効化する。"] },
  { name: "SCP-343", aliases: ["SCP-343 神", "SCP343"], epithet: "神", classId: "priest", elementId: "light", subElementId: "horror", hp: 290, atk: 38, spd: 30, form: "humanoid", species: "scp343", s1: ["神の一言", 280, "light"], d1: "神の一言で敵1体を遠距離から裁く。", s2: ["神の御手の癒し", 150, "light"], d2: "神の御手で味方1人のHPを回復する。", ab: ["神の祝福", "健在な間、味方全体のこうげきが1.15倍になる。"] },
  { name: "SCP-914", aliases: ["SCP-914 時計仕掛け", "時計仕掛け", "Clockworks", "SCP914"], epithet: "時計仕掛け", classId: "mage", elementId: "metal", subElementId: "normal", hp: 175, atk: 32, spd: 26, form: "robot", species: "scp914", s1: ["時計仕掛けの精密化", 250, "metal"], d1: "精密化された歯車で敵1体を斬る。", s2: ["精密化の歯車", 105, "metal"], d2: "回る歯車で敵全体を遠距離から削る。", ab: ["時計仕掛けの巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "SCP-131", aliases: ["SCP-131 目の玉", "目の玉", "Eye Pods", "SCP131"], epithet: "目の玉", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 150, atk: 28, spd: 32, form: "beast", species: "scp131", s1: ["目の玉の凝視", 220, "lovely"], d1: "大きな目玉で敵1体を遠距離から見つめる。中確率で麻痺状態にする。", s2: ["アイポッドの群れ", 100, "lovely"], d2: "目の玉の群れで敵全体を遠距離から囲む。", ab: ["目の玉の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "SCP-1048", aliases: ["SCP-1048 くまのぬいぐるみ", "くまのぬいぐるみ", "Builder Bear", "SCP1048"], epithet: "くまのぬいぐるみ", classId: "monster", elementId: "lovely", subElementId: "horror", hp: 165, atk: 31, spd: 28, form: "beast", species: "scp1048", s1: ["くまの抱擁", 240, "lovely"], d1: "可愛いくまの抱擁で敵1体を締め上げる。", s2: ["耳の造形", 105, "horror"], d2: "耳から生み出す造形物で敵全体を遠距離から襲う。中確率で恐怖状態にする。", ab: ["ビルダーベアの再生", "ターン終了時に、最大HPの10%を回復する。"] },
  { name: "SCP-008", aliases: ["SCP-008 ゾンビ・ペスト", "ゾンビ・ペスト", "Zombie Plague", "SCP008"], epithet: "ゾンビ・ペスト", classId: "monster", elementId: "horror", subElementId: "dark", hp: 170, atk: 33, spd: 26, form: "humanoid", species: "scp008", s1: ["ゾンビ・ペストの咬傷", 250, "horror"], d1: "ゾンビの咬傷で敵1体に噛みつき、与えたダメージの半分を吸収する。中確率で毒状態にする。", s2: ["感染の拡散", 105, "horror"], d2: "感染を広げ、敵全体を遠距離から蝕む。中確率で毒状態にする。", ab: ["ゾンビ・ペストの感染", "攻撃が命中すると、中確率で毒状態にする。"] },
  { name: "SCP-012", aliases: ["SCP-012 悪い音楽", "悪い音楽", "Bad Composition", "SCP012"], epithet: "悪い音楽", classId: "mage", elementId: "horror", subElementId: "faker", hp: 160, atk: 30, spd: 28, form: "ghost", species: "scp012", s1: ["悪い音楽の誘い", 240, "horror"], d1: "悪い音楽で敵1体を遠距離から誘い込む。中確率で混乱状態にする。", s2: ["血の楽譜", 100, "horror"], d2: "血で書かれた楽譜で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["悪い音楽の幻惑", "攻撃が命中すると、中確率で幻状態にする。"] },
  { name: "SCP-055", aliases: ["SCP-055", "わからないもの", "[unknown]", "SCP055"], epithet: "わからないもの", classId: "mage", elementId: "faker", subElementId: "dark", hp: 165, atk: 31, spd: 30, form: "ghost", species: "scp055", s1: ["わからないものの攻撃", 250, "faker"], d1: "何だかわからない何かで敵1体を攻撃する。", s2: ["反ミームの忘却", 100, "faker"], d2: "反ミームの力で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["わからないものの身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "SCP-087", aliases: ["SCP-087 吹き抜け階段", "吹き抜け階段", "Stairwell", "SCP087"], epithet: "吹き抜け階段", classId: "mage", elementId: "horror", subElementId: "dark", hp: 170, atk: 32, spd: 26, form: "ghost", species: "scp087", s1: ["吹き抜け階段の落下", 250, "horror"], d1: "果てしない階段から敵1体を遠距離へ突き落とす。中確率で恐怖状態にする。", s2: ["闇の顔", 105, "horror"], d2: "闇に浮かぶ顔で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["吹き抜け階段の威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "SCP-093", aliases: ["SCP-093 紅海のオブジェクト", "紅海のオブジェクト", "Red Sea Object", "SCP093"], epithet: "紅海のオブジェクト", classId: "mage", elementId: "faker", subElementId: "water", hp: 165, atk: 31, spd: 30, form: "golem", species: "scp093", s1: ["紅海の鏡", 250, "faker"], d1: "紅海の鏡で敵1体を遠距離から映し出す。", s2: ["異次元の扉", 105, "faker"], d2: "鏡の向こうの凍えた世界で敵全体を遠距離から打つ。中確率で凍結状態にする。", ab: ["鏡の向こうの精神", "状態異常を受けない。"] },
  { name: "SCP-294", aliases: ["SCP-294 コーヒーマシーン", "コーヒーマシーン", "Coffee Machine", "SCP294"], epithet: "コーヒーマシーン", classId: "mage", elementId: "flame", subElementId: "metal", hp: 160, atk: 29, spd: 26, form: "robot", species: "scp294", s1: ["コーヒーの一杯", 240, "flame"], d1: "熱いコーヒーを敵1体へ遠距離からぶちまける。", s2: ["癒しの一杯", 150, "light"], d2: "癒しの一杯で味方1人のHPを回復する。", ab: ["コーヒーの香りの癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "SCP-3008", aliases: ["SCP-3008 無限のIKEA", "無限のIKEA", "Infinite IKEA", "SCP3008"], epithet: "無限のIKEA", classId: "mage", elementId: "faker", subElementId: "earth", hp: 185, atk: 34, spd: 24, form: "golem", species: "scp3008", s1: ["無限のIKEAの迷路", 250, "faker"], d1: "無限の店内で敵1体を遠距離から迷わせる。中確率で混乱状態にする。", s2: ["店員の襲撃", 105, "faker"], d2: "無表情の店員たちが敵全体を遠距離から襲う。中確率で恐怖状態にする。", ab: ["無限の店舗の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "SCP-4999", aliases: ["SCP-4999 傍観者", "傍観者", "Someone to Watch Over Us", "SCP4999"], epithet: "傍観者", classId: "priest", elementId: "light", subElementId: "dark", hp: 280, atk: 36, spd: 28, form: "humanoid", species: "scp4999", s1: ["傍観者の煙草", 260, "light"], d1: "傍観者の煙草の煙で敵1体を遠距離から包む。", s2: ["最期の見守り", 150, "light"], d2: "最期を見守る手で味方1人のHPを回復する。", ab: ["傍観者の再生", "ターン終了時に、最大HPの10%を回復する。"] },
  { name: "SCP-5000", aliases: ["SCP-5000", "絶対排除ハーネス", "Absolute Exclusion Harness", "SCP5000"], epithet: "絶対排除ハーネス", classId: "knight", elementId: "metal", subElementId: "faker", hp: 175, atk: 33, spd: 30, form: "humanoid", species: "scp5000", s1: ["絶対排除ハーネス", 250, "metal"], d1: "誰にも認識されないスーツで敵1体を斬る。", s2: ["認識されない一撃", 105, "metal"], d2: "認識されない一撃で敵全体を遠距離から襲う。中確率で幻状態にする。", ab: ["認識されない影武者", "一度だけ、受ける攻撃のダメージを無効化する。"] },
  { name: "SCP-001", aliases: ["SCP-001", "提案群", "Gate Guardian", "SCP001"], epithet: "提案群", classId: "priest", elementId: "light", subElementId: "dark", hp: 310, atk: 40, spd: 30, form: "humanoid", species: "scp001", s1: ["門番の炎の剣", 285, "light"], d1: "門番の炎の剣で敵1体を焼く。中確率でやけど状態にする。", s2: ["提案群の真実", 110, "dark"], d2: "数多の提案の真実で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["門番の威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "SCP-2317", aliases: ["SCP-2317", "扉の向こうの王", "A Door to Another World", "Scarlet King", "SCP2317"], epithet: "扉の向こうの王", classId: "monster", elementId: "dark", subElementId: "horror", hp: 300, atk: 39, spd: 26, form: "golem", species: "scp2317", s1: ["緋色の王の顎", 280, "dark"], d1: "扉の向こうの王の顎で敵1体を喰らう。", s2: ["七つの封印", 110, "dark"], d2: "七つの封印の力で敵全体を遠距離から縛る。中確率で恐怖状態にする。", ab: ["七つの封印の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] },
  { name: "SCP-076", aliases: ["SCP-076 アベル", "アベル", "Able", "エイブル", "SCP076"], epithet: "アベル", classId: "knight", elementId: "battle", subElementId: "dark", hp: 290, atk: 40, spd: 34, form: "humanoid", species: "scp076", s1: ["アベルの双剣", 285, "battle"], d1: "アベルの双剣で敵1体を斬り刻む。", s2: ["殺戮の嵐", 110, "battle"], d2: "殺戮の嵐で敵全体を遠距離から斬る。", ab: ["アベルの急所", "クリティカル率が30%に上がる。"] },
  { name: "SCP-073", aliases: ["SCP-073 カイン", "Cain", "SCP073"], epithet: "カイン", classId: "knight", elementId: "light", subElementId: "dark", hp: 180, atk: 34, spd: 28, form: "humanoid", species: "scp073", s1: ["カインの贖罪", 240, "light"], d1: "贖罪の力で敵1体を打つ。", s2: ["大地を枯らす足跡", 105, "earth"], d2: "大地を枯らす足跡で敵全体を遠距離から蝕む。中確率で毒状態にする。", ab: ["カインの贖罪の反撃", "近距離攻撃を受けると、攻撃者の最大HPの1/8で反撃する。"] },
  { name: "SCP-953", aliases: ["SCP-953 九尾の狐", "九尾の狐（SCP）", "Kumiho", "SCP953"], epithet: "九尾の狐", classId: "monster", elementId: "flame", subElementId: "faker", hp: 175, atk: 34, spd: 32, form: "beast", species: "scp953", s1: ["九尾の狐の炎", 260, "flame"], d1: "九尾の狐火で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["肝臓喰らいの誘惑", 105, "flame"], d2: "肝臓喰らいの誘惑で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["九尾の急所", "クリティカル率が30%に上がる。"] },
  { name: "SCP-811", aliases: ["SCP-811 沼地の女", "沼地の女", "Swamp Woman", "SCP811"], epithet: "沼地の女", classId: "mage", elementId: "water", subElementId: "horror", hp: 170, atk: 32, spd: 28, form: "humanoid", species: "scp811", s1: ["沼地の女の誘い", 240, "water"], d1: "沼地の女の誘いで敵1体を遠距離から引き込む。中確率で混乱状態にする。", s2: ["沼の抱擁", 100, "water"], d2: "沼の抱擁で敵全体を遠距離から沈める。中確率で毒状態にする。", ab: ["沼地の女の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "SCP-1504", aliases: ["SCP-1504 ジョー・シュモー", "ジョー・シュモー", "Joe Schmo", "SCP1504"], epithet: "ジョー・シュモー", classId: "assassin", elementId: "faker", subElementId: "normal", hp: 170, atk: 30, spd: 32, form: "humanoid", species: "scp1504", s1: ["ジョーの平手打ち", 240, "faker"], d1: "誰も気づかない平手打ちで敵1体を打つ。", s2: ["誰も気づかない悪戯", 105, "faker"], d2: "誰も気づかない悪戯で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["ジョーの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] },
  { name: "ブライト博士", aliases: ["ブライト博士", "ブライト", "Jack Bright", "Dr. Bright"], epithet: "不死身の博士", classId: "mage", elementId: "horror", subElementId: "light", hp: 175, atk: 32, spd: 28, form: "humanoid", species: "scpbright", s1: ["ブライトのアミュレット", 250, "horror"], d1: "魂を移すアミュレットで敵1体を斬る。", s2: ["不死身博士の奇策", 105, "horror"], d2: "不死身博士の奇策で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["ブライトの再起", "倒れても、1度だけHP1で復活する。"] },
  { name: "クレフ博士", aliases: ["クレフ博士", "クレフ", "Alto Clef", "Dr. Clef"], epithet: "現実改変の博士", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 180, atk: 34, spd: 30, form: "humanoid", species: "scpclef", s1: ["クレフの銃口", 260, "faker"], d1: "クレフの銃口で敵1体を遠距離から撃ち抜く。", s2: ["現実改変の訓練", 105, "faker"], d2: "現実改変の訓練で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["現実改変の吸収", "攻撃で与えたダメージの25%を吸収する。"] },
  { name: "コンドラキ博士", aliases: ["コンドラキ博士", "コンドラキ", "Benjamin Kondraki", "Dr. Kondraki"], epithet: "蝶の博士", classId: "mage", elementId: "faker", subElementId: "wind", hp: 175, atk: 33, spd: 30, form: "humanoid", species: "scpkondraki", s1: ["コンドラキの蝶", 260, "faker"], d1: "蝶の群れで敵1体を襲う。", s2: ["蝶の舞う奇襲", 105, "faker"], d2: "蝶の舞う奇襲で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["蝶の博士の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "ギアーズ博士", aliases: ["ギアーズ博士", "ギアーズ", "Dr. Gears"], epithet: "冷徹な博士", classId: "mage", elementId: "metal", subElementId: "normal", hp: 170, atk: 31, spd: 26, form: "humanoid", species: "scpgears", s1: ["ギアーズの冷徹な分析", 250, "metal"], d1: "冷徹な分析で敵1体を遠距離から見抜く。中確率で麻痺状態にする。", s2: ["機械仕掛けの罠", 105, "metal"], d2: "機械仕掛けの罠で敵全体を遠距離から襲う。", ab: ["ギアーズの守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "ジェラルド博士", aliases: ["ジェラルド博士", "Dr. Gerald", "ジェラルド（SCP）"], epithet: "史上最悪の運転手", classId: "knight", elementId: "faker", subElementId: "battle", hp: 175, atk: 32, spd: 28, form: "humanoid", species: "scpgerald", s1: ["ジェラルドの運転", 260, "battle"], d1: "ジェラルドの運転で敵1体を轢き倒す。", s2: ["主人公の不運", 105, "faker"], d2: "主人公の不運で敵全体を遠距離から巻き込む。中確率で混乱状態にする。", ab: ["主人公の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] },
  { name: "ロビンソン博士", aliases: ["ロビンソン博士", "ロビンソン", "James Kyle Robinson", "Dr. Robinson"], epithet: "文書保管庫の管理者", classId: "trainer", elementId: "normal", subElementId: "metal", hp: 160, atk: 29, spd: 26, form: "humanoid", species: "scprobinson", s1: ["文書保管庫の知識", 240, "normal"], d1: "文書保管庫の知識で敵1体を遠距離から追い詰める。", s2: ["1981年のテープ", 105, "horror"], d2: "1981年のテープで敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["記録の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "SCP-105", aliases: ["SCP-105", "アイリス・トンプソン", "Iris Thompson", "SCP-105 アイリス"], epithet: "写真の中の少女", classId: "mage", elementId: "light", subElementId: "faker", hp: 160, atk: 30, spd: 30, form: "humanoid", species: "scp105", s1: ["写真越しの手", 250, "light"], d1: "写真越しの手で敵1体を遠距離から掴む。", s2: ["ポラロイドの窓", 105, "light"], d2: "ポラロイドの窓で敵全体を遠距離から覗く。", ab: ["写真の中への身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "O5評議会", aliases: ["O5評議会", "O5 Council", "Overseer Council", "O5-1", "O5-2", "O5-3", "O5-4", "O5-5", "O5-6", "O5-7", "O5-8", "O5-9", "O5-10", "O5-11", "O5-12", "O5-13"], epithet: "財団の最高意思決定機関", classId: "trainer", elementId: "dark", subElementId: "normal", hp: 180, atk: 32, spd: 26, form: "humanoid", species: "scpo5", s1: ["評議会の指令", 260, "dark"], d1: "評議会の指令で敵1体を遠距離から断罪する。", s2: ["レッド・ライト・ハンド", 105, "dark"], d2: "レッド・ライト・ハンドで敵全体を遠距離から襲う。", ab: ["評議会の結束", "味方全員が健在な間、こうげきが1.2倍になる。"] },
  { name: "マーシャル・カーター＆ダーク", aliases: ["マーシャル・カーター＆ダーク", "マーシャル・カーター・アンド・ダーク", "Marshall, Carter and Dark", "MC&D", "MC&D Ltd."], epithet: "異常の競売人", classId: "trainer", elementId: "metal", subElementId: "dark", hp: 170, atk: 31, spd: 28, form: "humanoid", species: "scpmcd", s1: ["最高額の落札", 250, "metal"], d1: "最高額の落札で敵1体を遠距離から買い叩く。", s2: ["異常のオークション", 105, "metal"], d2: "異常のオークションで敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["最高額の加護", "健在な間、味方全体のこうげきが1.15倍になる。"] },
  { name: "混沌の反乱", aliases: ["混沌の反乱", "Chaos Insurgency", "カオス・インサージェンシー"], epithet: "財団の反逆者", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 180, atk: 35, spd: 30, form: "humanoid", species: "scpchaos", s1: ["反乱の強襲", 260, "dark"], d1: "反乱の強襲で敵1体を斬る。", s2: ["デルタ司令部の策謀", 105, "dark"], d2: "デルタ司令部の策謀で敵全体を遠距離から襲う。中確率で麻痺状態にする。", ab: ["反乱の決意", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "壊れた神の教会", aliases: ["壊れた神の教会", "Church of the Broken God", "メカネ", "Mekhane"], epithet: "メカネの信徒", classId: "priest", elementId: "metal", subElementId: "horror", hp: 175, atk: 32, spd: 26, form: "humanoid", species: "scpchurch", s1: ["メカネの破片", 250, "metal"], d1: "メカネの破片で敵1体を斬る。", s2: ["壊れた神の祈り", 150, "light"], d2: "壊れた神の祈りで味方1人のHPを回復する。", ab: ["メカネの再構築", "ターン終了時に、最大HPの10%を回復する。"] },
  { name: "蛇の手", aliases: ["蛇の手", "Serpent's Hand", "サーペンツ・ハンド"], epithet: "図書館の解放者", classId: "mage", elementId: "wind", subElementId: "faker", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "scpserpent", s1: ["蛇の手の解放", 250, "wind"], d1: "蛇の手の解放で敵1体を遠距離から解き放つ。中確率で幻状態にする。", s2: ["放浪者の図書館の加護", 150, "light"], d2: "放浪者の図書館の加護で味方1人のHPを回復する。", ab: ["蛇の守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] }
];
export var SCP_SPLR_NAMES = new Set(["SCP-682", "SCP-343", "SCP-4999", "SCP-001", "SCP-2317", "SCP-076"]);
export function generateSCPBatchCard(name) {
  const def = SCP_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return SCP_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of SCP_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SCP2_DEFS = [
  { name: "SCP-1000", aliases: ["SCP-1000 ビッグフット", "ビッグフット", "Bigfoot", "サスカッチ", "SCP1000"], epithet: "ビッグフット", classId: "monster", elementId: "horror", subElementId: "earth", hp: 180, atk: 36, spd: 28, form: "beast", species: "scp2bigfoot", s1: ["死を呼ぶ視線", 250, "horror"], d1: "死を呼ぶ視線で敵1体を近距離から睨む。命中すると敵のこうげき段階が1下がる。", s2: ["夜闇の子らの咆哮", 105, "horror"], d2: "夜闇の子らの咆哮で敵全体を遠距離から怯えさせる。命中すると敵のすばやさ段階が1下がる。", ab: ["見た者の死", "攻撃を受けたとき、受けたダメージの30%を攻撃者に跳ね返す。"] },
  { name: "SCP-1733", aliases: ["SCP-1733 開幕戦", "開幕戦", "Season Opener", "SCP1733"], epithet: "開幕戦", classId: "mage", elementId: "faker", subElementId: "wind", hp: 170, atk: 31, spd: 30, form: "robot", species: "scp2season", s1: ["繰り返す開幕戦", 240, "faker"], d1: "繰り返す開幕戦で敵1体を遠距離から惑わす。命中すると敵のすばやさ段階が1下がる。", s2: ["観客の暴動", 105, "faker"], d2: "観客の暴動で敵全体を遠距離から巻き込む。命中すると敵のこうげき段階が1下がる。", ab: ["再生する試合", "毎ラウンド開始時、自分のHPを15回復し、自分のすばやさ段階が1上がる。"] },
  { name: "SCP-2000", aliases: ["SCP-2000 機械仕掛けの神", "機械仕掛けの神", "SCP2000"], epithet: "機械仕掛けの神", classId: "mage", elementId: "metal", subElementId: "light", hp: 185, atk: 34, spd: 26, form: "golem", species: "scp2deus", s1: ["ラザロの光", 250, "metal"], d1: "ラザロの光で敵1体を近距離から焼く。命中すると敵のこうげき段階が1下がる。", s2: ["文明再建の号令", 110, "metal"], d2: "文明再建の号令で敵全体を遠距離から圧倒する。命中すると敵のすばやさ段階が1下がる。", ab: ["ラザロ計画", "味方が倒れたとき、1戦闘1回だけ、その味方を最大HPの半分で復活させる。"] },
  { name: "SCP-231", aliases: ["SCP-231 緋色の王の花嫁", "緋色の王の花嫁", "Special Personnel Requirements", "SCP231"], epithet: "緋色の王の花嫁", classId: "mage", elementId: "horror", subElementId: "dark", hp: 175, atk: 33, spd: 27, form: "humanoid", species: "scp2bride", s1: ["七つの封印の花嫁", 250, "horror"], d1: "七つの封印の花嫁の力で敵1体を近距離から縛る。命中すると敵のすばやさ段階が1下がる。", s2: ["110-モントークの苦痛", 105, "horror"], d2: "110-モントークの苦痛で敵全体を遠距離から蝕む。命中すると敵のこうげき段階が1下がる。", ab: ["110-モントーク", "毎ラウンド開始時、敵全体のこうげき段階が1下がる。代わりに自分のHPが10減る。"] },
  { name: "SCP-239", aliases: ["SCP-239 小さい魔女", "小さい魔女", "The Witch Child", "Witch Child", "シグーロス", "Sigurr\xF3s Stef\xE1nsd\xF3ttir", "SCP239"], epithet: "小さい魔女", classId: "mage", elementId: "faker", subElementId: "lovely", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "scp2witch", s1: ["魔女のつぶやき", 250, "faker"], d1: "魔女のつぶやきで敵1体を遠距離から変える。命中すると敵のこうげき段階が1下がる。", s2: ["星の目の願い", 105, "faker"], d2: "星の目の願いで敵全体を遠距離から惑わす。命中すると敵のすばやさ段階が1下がる。", ab: ["願いの魔女", "自分の技が命中したとき、30%の確率で敵のこうげき段階とすばやさ段階を両方1下げる。"] },
  { name: "SCP-2521", aliases: ["SCP-2521 ●●|●●●●●|●●|●", "●●|●●●●●|●●|●", "SCP2521"], epithet: "●●|●●●●●|●●|●", classId: "monster", elementId: "dark", subElementId: "faker", hp: 180, atk: 35, spd: 30, form: "ghost", species: "scp2nameless", s1: ["奪われた言葉", 250, "dark"], d1: "奪われた言葉で敵1体を遠距離から襲う。命中すると敵のすばやさ段階が1下がる。", s2: ["絵文字の罠", 105, "dark"], d2: "絵文字の罠で敵全体を遠距離から絡め取る。命中すると敵のこうげき段階が1下がる。", ab: ["名前を奪う者", "自分への攻撃が命中したとき、攻撃者のすばやさ段階が1下がる。"] },
  { name: "SCP-3000", aliases: ["SCP-3000 アナンタシェーシャ", "アナンタシェーシャ", "Anantashesha", "The Eel", "SCP3000"], epithet: "アナンタシェーシャ", classId: "monster", elementId: "water", subElementId: "dragon", hp: 185, atk: 35, spd: 26, form: "beast", species: "scp2eel", s1: ["深海の顎", 260, "water"], d1: "深海の顎で敵1体を近距離から喰らう。命中すると敵のこうげき段階が1下がる。", s2: ["Y-909の霧", 105, "water"], d2: "Y-909の霧で敵全体を遠距離から包む。命中すると敵のすばやさ段階が1下がる。", ab: ["記憶を食らう霧", "自分の技が命中したとき、敵のこうげき段階を0に戻す。"] },
  { name: "SCP-3999", aliases: ["SCP-3999 我は我なり", "我は我なり", "I Am At The Center of Everything That Happens To Me", "Talloran", "SCP3999"], epithet: "我は我なり", classId: "mage", elementId: "faker", subElementId: "dark", hp: 190, atk: 38, spd: 30, form: "ghost", species: "scp2nines", s1: ["中心の物語", 260, "faker"], d1: "中心の物語で敵1体を近距離から書き換える。命中すると敵のすばやさ段階が1下がる。", s2: ["十一日の帝国", 110, "faker"], d2: "十一日の帝国で敵全体を遠距離から飲み込む。命中すると敵のこうげき段階が1下がる。", ab: ["タロランの苦悩", "敵を倒したとき、その敵の最大HPの15%分だけ自分のHPを回復し、自分のこうげき段階が1上がる。"] },
  { name: "SCP-4000", aliases: ["SCP-4000 タブー", "Taboo", "SCP4000"], epithet: "タブー", classId: "mage", elementId: "faker", subElementId: "earth", hp: 175, atk: 33, spd: 28, form: "golem", species: "scp2taboo", s1: ["名無しの森の道", 250, "faker"], d1: "名無しの森の道で敵1体を遠距離から迷わせる。命中すると敵のこうげき段階が1下がる。", s2: ["繰り返すなかれ", 100, "faker"], d2: "繰り返すなかれと敵全体を遠距離から戒める。命中すると敵のすばやさ段階が1下がる。", ab: ["名を呼ぶな", "敵が同じ技を2回続けて使うと、その敵のこうげき段階が2下がる。"] },
  { name: "管理者", aliases: ["管理者", "The Administrator", "Friedrick Williams"], epithet: "財団の影の支配者", classId: "trainer", elementId: "dark", subElementId: "light", hp: 180, atk: 34, spd: 28, form: "humanoid", species: "scp2admin", s1: ["管理者の指令", 260, "dark"], d1: "管理者の指令で敵1体を遠距離から断罪する。命中すると敵のすばやさ段階が1下がる。", s2: ["O5への介入", 105, "dark"], d2: "O5への介入で敵全体を遠距離から縛る。命中すると敵のこうげき段階が1下がる。", ab: ["管理者の決断", "戦闘開始時のみ、味方全体のこうげき段階が1上がる。"] },
  { name: "カイン・パトス・クロウ教授", aliases: ["カイン・パトス・クロウ教授", "Kain Pathos Crow", "Professor Kain Pathos Crow", "クロウ教授", "Crow"], epithet: "犬の教授", classId: "trainer", elementId: "lovely", subElementId: "normal", hp: 170, atk: 30, spd: 29, form: "beast", species: "scp2crow", s1: ["図書館の番犬", 240, "lovely"], d1: "図書館の番犬の牙で敵1体を近距離から噛む。命中すると敵のこうげき段階が1下がる。", s2: ["犬教授の説得", 105, "lovely"], d2: "犬教授の説得で敵全体を遠距離から言いくるめる。中確率で混乱状態にする。", ab: ["犬の図書館", "毎ラウンド開始時、味方全体のすばやさ段階が1上がる。"] },
  { name: "ソフィア・ライト博士", aliases: ["ソフィア・ライト博士", "ソフィア・ライト", "Sophia Light", "Dr. Sophia Light"], epithet: "最後の希望の指揮官", classId: "mage", elementId: "water", subElementId: "light", hp: 175, atk: 33, spd: 30, form: "humanoid", species: "scp2light", s1: ["ライトの手術刀", 250, "water"], d1: "ライトの手術刀で敵1体を遠距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["最後の希望の治療", 150, "water"], d2: "最後の希望の治療で味方1人のHPを150回復する。", ab: ["アルファ-9の指揮", "味方に状態異常の者がいるとき、自分の技の威力が1.5倍になる。"] },
  { name: "グローバル・オカルト連合", aliases: ["グローバル・オカルト連合", "世界オカルト連合", "Global Occult Coalition", "GOC", "UNGOC"], epithet: "超常の警察", classId: "trainer", elementId: "metal", subElementId: "thunder", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "scp2goc", s1: ["108評議会の裁き", 250, "metal"], d1: "108評議会の裁きで敵1体を遠距離から断罪する。命中すると敵のすばやさ段階が1下がる。", s2: ["パラ脅威の殲滅", 105, "metal"], d2: "パラ脅威の殲滅で敵全体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["108評議会の包囲", "攻撃対象の敵が状態異常のとき、味方全体の技の威力が1.15倍になる。"] },
  { name: "第五教会", aliases: ["第五教会", "The Fifth Church", "Fifth Church", "Fifthism", "Fifthist", "フィフティズム"], epithet: "星を仰ぐ教会", classId: "priest", elementId: "dark", subElementId: "lovely", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "scp2fifth", s1: ["星の信号", 240, "dark"], d1: "星の信号で敵1体を遠距離から惑わす。命中すると敵のこうげき段階が1下がる。", s2: ["五の福音", 100, "dark"], d2: "五の福音で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["五の教え", "自分の技が命中したとき、味方全体のHPを5回復する。"] },
  { name: "サルキック教団", aliases: ["サルキック教団", "サーキック・カルト", "Sarkic Cults", "Sarkicism", "ナルカ", "N\xE4lk\xE4"], epithet: "肉のカルト", classId: "priest", elementId: "horror", subElementId: "earth", hp: 180, atk: 34, spd: 27, form: "humanoid", species: "scp2sarkic", s1: ["肉の抱擁", 250, "horror"], d1: "肉の抱擁で敵1体を近距離から締め上げる。命中すると敵のすばやさ段階が1下がる。", s2: ["血肉の増生", 150, "horror"], d2: "血肉の増生で味方1人のHPを150回復する。", ab: ["ナルカの神格化", "敵を倒したとき、その敵の最大HPの10%分だけ味方全体のHPを回復する。"] },
  { name: "SCP-001（門番）", aliases: ["SCP-001（門番）", "SCP-001 門番", "The Gate Guardian", "SCP001門番"], epithet: "エデンの門番", classId: "priest", elementId: "light", subElementId: "flame", hp: 190, atk: 38, spd: 28, form: "humanoid", species: "scp2gate", s1: ["エデンの炎の剣", 285, "light"], d1: "エデンの炎の剣で敵1体を近距離から焼く。命中すると敵のこうげき段階が1下がる。", s2: ["炎の剣の審判", 110, "light"], d2: "炎の剣の審判で敵全体を遠距離から焼く。中確率でやけど状態にする。", ab: ["エデンの門", "近距離技を受けるとき、30%の確率でダメージを無効化し、攻撃者のこうげき段階が1下がる。"] }
];
export function generateScp2BatchCard(name) {
  const def = SCP2_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SCP2_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SCP3_DEFS = [
  { name: "SCP-1762", aliases: ["SCP-1762", "SCP1762", "Where The Dragons Went", "HERE BE DRAGONS", "折り紙の龍", "SCP-1762 龍の行方"], epithet: "龍の行方", classId: "monster", elementId: "dragon", subElementId: "wind", hp: 175, atk: 32, spd: 29, form: "beast", species: "scp3dragons", s1: ["折り紙の龍の群れ", 240, "dragon"], d1: "折り紙の龍の群れで敵1体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", s2: ["ジャバウォックの出来事", 100, "dragon"], d2: "ジャバウォックの出来事で敵全体を遠距離から惑わす。命中すると中確率で敵を幻状態にする。", ab: ["龍たちの帰還", "自分の技が命中したとき、30%の確率で敵を幻状態にする。"] },
  { name: "SCP-2845", aliases: ["SCP-2845", "SCP2845", "THE DEER", "The Deer", "土星の鹿", "Deer from Saturn", "SCP-2845 鹿"], epithet: "土星の鹿", classId: "monster", elementId: "ice", subElementId: "water", hp: 185, atk: 36, spd: 27, form: "beast", species: "scp3deer", s1: ["物質の変成", 250, "ice"], d1: "物質の変成で敵1体を遠距離から変える。命中すると敵のすばやさ段階が1下がる。", s2: ["カッシーニの儀式", 110, "ice"], d2: "カッシーニの儀式で敵全体を遠距離から襲う。命中すると中確率で敵をやけど状態にする。", ab: ["土星の変成", "攻撃対象の敵が状態異常のとき、自分の技の威力が1.5倍になる。"] },
  { name: "SCP-001（工場）", aliases: ["SCP-001（工場）", "SCP-001 工場", "The Factory", "工場", "SCP001工場", "SCP-001（ファクトリー）", "ファクトリー", "Factory"], epithet: "異常を生む工場", classId: "mage", elementId: "metal", subElementId: "dark", hp: 180, atk: 34, spd: 26, form: "golem", species: "scp3factory", s1: ["工場の製品", 250, "metal"], d1: "工場の製品で敵1体を近距離から襲う。命中すると敵のこうげき段階が1下がる。", s2: ["フェアリーの反乱", 100, "metal"], d2: "フェアリーの反乱で敵全体を遠距離から襲う。命中すると中確率で敵を麻痺状態にする。", ab: ["異常の生産", "敵を倒したとき、味方全体のHPを10回復する。"] },
  { name: "SCP-001（夜明け）", aliases: ["SCP-001（夜明け）", "SCP-001 夜明け", "When Day Breaks", "夜明け", "SCP001夜明け", "SCP-001-A", "Daybreak"], epithet: "夜明けの太陽", classId: "mage", elementId: "fire", subElementId: "light", hp: 185, atk: 37, spd: 28, form: "ghost", species: "scp3daybreak", s1: ["溶ける光", 260, "fire"], d1: "溶ける光で敵1体を遠距離から焼く。命中すると中確率で敵をやけど状態にする。", s2: ["夜明けの融合", 110, "fire"], d2: "夜明けの融合で敵全体を遠距離から溶かす。命中すると敵のすばやさ段階が1下がる。", ab: ["溶ける夜明け", "戦闘開始時、敵全体をやけど状態にする。"] },
  { name: "アレクシルヴァ大学", aliases: ["アレクシルヴァ大学", "Alexylva University", "アレクシルヴァ", "Alexylva", "GoI-59", "アレクシルヴァ・ユニバーシティ"], epithet: "異世界の大学", classId: "trainer", elementId: "psycho", subElementId: "light", hp: 175, atk: 33, spd: 30, form: "humanoid", species: "scp3alexylva", s1: ["自然哲学の転送", 240, "psycho"], d1: "自然哲学の転送で敵1体を遠距離から惑わす。命中すると中確率で敵を幻状態にする。", s2: ["ワームホールの配送", 100, "psycho"], d2: "ワームホールの配送で敵全体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", ab: ["異世界の学問", "敵を倒したとき、自分のすばやさ段階が1上がる。"] }
];
export function generateScp3BatchCard(name) {
  const def = SCP3_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of SCP3_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var SCP4_DEFS = [
  { name: "SCP-001（緋色の王）", aliases: ["SCP-001（緋色の王）", "SCP-001 緋色の王", "The Scarlet King", "緋色の王", "SCP001緋色の王", "Tufto's Proposal", "緋の王", "SCP-001 緋色の王提案"], epithet: "近代の赤き神", classId: "monster", elementId: "horror", subElementId: "fire", hp: 300, atk: 40, spd: 26, form: "golem", species: "scp4scarlet", s1: ["吠え声の法", 285, "horror"], d1: "吠え声の法で敵1体を近距離から圧倒する。命中すると敵のこうげき段階が1下がる。", s2: ["血塗れの文書", 110, "horror"], d2: "血塗れの文書で敵全体を遠距離から蝕む。命中すると中確率で敵を混乱状態にする。", ab: ["吠える法則", "毎ラウンド開始時、敵全体のすばやさ段階が1下がる。"] },
  { name: "SCP-001（螺旋の道）", aliases: ["SCP-001（螺旋の道）", "SCP-001 螺旋の道", "The Spiral Path", "Spiral Path", "螺旋の道", "SCP001螺旋の道", "Dr. Mann's Proposal", "Embla", "螺旋の小道"], epithet: "異常の始まり", classId: "mage", elementId: "psycho", subElementId: "earth", hp: 175, atk: 32, spd: 28, form: "golem", species: "scp4spiral", s1: ["逆走の坂", 240, "psycho"], d1: "逆走の坂で敵1体を近距離から惑わす。命中すると敵のすばやさ段階が1下がる。", s2: ["始まりの小道", 100, "psycho"], d2: "始まりの小道で敵全体を遠距離から導く。命中すると中確率で敵を幻状態にする。", ab: ["螺旋の銘板", "自分の技が命中したとき、25%の確率で敵のこうげき段階を0に戻す。"] },
  { name: "SCP-001（紙束）", aliases: ["SCP-001（紙束）", "SCP-001 紙束", "Sheaf of Papers", "The Sheaf of Papers", "紙束", "SCP001紙束", "Jonathan Ball's Proposal", "機密報告書"], epithet: "異常を生む紙束", classId: "mage", elementId: "faker", subElementId: "dark", hp: 180, atk: 34, spd: 27, form: "golem", species: "scp4sheaf", s1: ["新たな報告書", 250, "faker"], d1: "新たな報告書で敵1体を遠距離から暴く。命中すると敵のこうげき段階が1下がる。", s2: ["機密の紙束", 105, "faker"], d2: "機密の紙束で敵全体を遠距離から縛る。命中すると中確率で敵を麻痺状態にする。", ab: ["開かれる文書", "敵を倒したとき、自分のこうげき段階が1上がる。"] },
  { name: "SCP-001（プロトタイプ）", aliases: ["SCP-001（プロトタイプ）", "SCP-001 プロトタイプ", "The Prototype", "プロトタイプ", "SCP001プロトタイプ", "Dr. Gears' Proposal", "#86243AR-001", "86243AR-001"], epithet: "最初の異常", classId: "monster", elementId: "horror", subElementId: "dark", hp: 180, atk: 35, spd: 29, form: "humanoid", species: "scp4proto", s1: ["マイクロシンギュラリティ", 250, "horror"], d1: "マイクロシンギュラリティで敵1体を遠距離から飲み込む。命中すると中確率で敵をやけど状態にする。", s2: ["口の目", 100, "horror"], d2: "口の目で敵全体を遠距離から睨む。命中すると敵のすばやさ段階が1下がる。", ab: ["口の中の目", "自分の技が命中したとき、30%の確率で敵のすばやさ段階を0に戻す。"] },
  { name: "SCP-001（錠前）", aliases: ["SCP-001（錠前）", "SCP-001 錠前", "The Lock", "錠前", "SCP001錠前", "qntm's Proposal", "オニキスの宝石", "アパクト"], epithet: "開かれざる鍵穴", classId: "mage", elementId: "metal", subElementId: "dark", hp: 170, atk: 30, spd: 26, form: "golem", species: "scp4lock", s1: ["アパクトの封印", 240, "metal"], d1: "アパクトの封印で敵1体を近距離から縛る。命中すると敵のすばやさ段階が1下がる。", s2: ["宇宙背景の模様", 105, "metal"], d2: "宇宙背景の模様で敵全体を遠距離から惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["無限の錠", "近距離技を受けるとき、25%の確率でダメージを無効化する。"] },
  { name: "SCP-001（スワン）", aliases: ["SCP-001（スワン）", "SCP-001 スワン", "The Database", "スワン提案", "Swann's Proposal", "S. Andrew Swann's Proposal", "SCP001スワン", "スワン"], epithet: "物語を書く神々", classId: "mage", elementId: "psycho", subElementId: "light", hp: 185, atk: 34, spd: 30, form: "humanoid", species: "scp4swann", s1: ["作者の筆", 250, "psycho"], d1: "作者の筆で敵1体を遠距離から書き換える。命中すると中確率で敵を毒状態にする。", s2: ["叙事の改変", 100, "psycho"], d2: "叙事の改変で敵全体を遠距離から書き直す。命中すると敵のこうげき段階が1下がる。", ab: ["物語の改稿", "毎ラウンド開始時、自分のHPを20回復する。"] },
  { name: "アンダーソン・ロボティクス", aliases: ["アンダーソン・ロボティクス", "Anderson Robotics", "GoI-1115", "ヴィンセント・アンダーソン", "Vincent Anderson", "アンダーソンロボティクス"], epithet: "異常ロボットの商人", classId: "trainer", elementId: "metal", subElementId: "thunder", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "scp4anderson", s1: ["アンドロイドの群れ", 250, "metal"], d1: "アンドロイドの群れで敵1体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", s2: ["セイカーの出撃", 110, "metal"], d2: "セイカーの出撃で敵全体を遠距離から制圧する。命中すると敵のすばやさ段階が1下がる。", ab: ["パラテック販売", "戦闘開始時、味方全体のすばやさ段階が1上がる。"] },
  { name: "アンブローズ・レストラン", aliases: ["アンブローズ・レストラン", "Ambrose Restaurants", "アンブローズ", "GoI-116", "Chaz Ambrose", "チャズ・アンブローズ", "Ambrose Restaurant", "アンブローズレストラン"], epithet: "異常食の名店", classId: "trainer", elementId: "lovely", subElementId: "fire", hp: 175, atk: 31, spd: 29, form: "humanoid", species: "scp4ambrose", s1: ["液体の太陽光", 240, "lovely"], d1: "液体の太陽光で敵1体を遠距離から焼く。命中すると中確率で敵をやけど状態にする。", s2: ["逃げるレストラン", 100, "lovely"], d2: "逃げるレストランで敵全体を遠距離から惑わす。命中すると中確率で敵を幻状態にする。", ab: ["異常食のフルコース", "毎ラウンド開始時、味方全体のHPを10回復する。"] },
  { name: "シカゴ・スピリット", aliases: ["シカゴ・スピリット", "The Chicago Spirit", "Chicago Spirit", "GoI-001", "The Spirit", "スピリット", "リチャード・チャペル", "Richard Chappell", "シカゴスピリット"], epithet: "異常犯罪の帝王", classId: "trainer", elementId: "dark", subElementId: "battle", hp: 180, atk: 36, spd: 30, form: "humanoid", species: "scp4chicago", s1: ["スピークイージーの影", 250, "dark"], d1: "スピークイージーの影で敵1体を近距離から襲う。命中すると中確率で敵を毒状態にする。", s2: ["異常品の取引", 105, "dark"], d2: "異常品の取引で敵全体を遠距離から絡める。命中すると敵のすばやさ段階が1下がる。", ab: ["密造酒の密売", "敵を倒したとき、味方全体のHPを15回復する。"] },
  { name: "誰もいない者", aliases: ["誰もいない者", "Nobody", "Mister Nobody", "ミスター・ノーバディ", "ノーバディ", "GoI-006", "誰もいないもの"], epithet: "重要でない者", classId: "trainer", elementId: "faker", subElementId: "dark", hp: 175, atk: 32, spd: 31, form: "humanoid", species: "scp4nobody", s1: ["誰でもない手紙", 240, "faker"], d1: "誰でもない手紙で敵1体を遠距離から惑わす。命中すると中確率で敵を混乱状態にする。", s2: ["灰色のスーツ", 100, "faker"], d2: "灰色のスーツで敵全体を遠距離から包む。命中すると敵のこうげき段階が1下がる。", ab: ["意味のない存在", "自分の技が命中したとき、20%の確率で敵をねむけ状態にする。"] },
  { name: "ドレイヴン・コンドラキ", aliases: ["ドレイヴン・コンドラキ", "Draven Kondraki", "ドクター・コンドラキ", "Eventyr", "ドレイヴン・パコアトル・ロドリゲス・コンドラキ", "Draven Pacoatl Rodr\xEDguez Kondraki", "Draven Pacoatl Rodriguez Kondraki"], epithet: "蝶の王", classId: "trainer", elementId: "wind", subElementId: "lovely", hp: 175, atk: 33, spd: 32, form: "humanoid", species: "scp4kondraki", s1: ["SCP-515-ARCの閃光", 250, "wind"], d1: "SCP-515-ARCの閃光で敵1体を遠距離から写し取る。命中すると中確率で敵を幻状態にする。", s2: ["サーベルの一閃", 105, "wind"], d2: "サーベルの一閃で敵全体を遠距離から斬る。命中すると中確率で敵をやけど状態にする。", ab: ["SCP-408の蝶群", "自分の技が命中したとき、20%の確率で敵を幻状態にする。"] },
  { name: "エージェント・ストレルニコフ", aliases: ["エージェント・ストレルニコフ", "Agent Strelnikov", "ストレルニコフ", "Strelnikov", "ドミトリ・ストレルニコフ", "Dmitri Strelnikov", "Dmitri Arkadeyevich Strelnikov", "ワックス", "Waxx"], epithet: "サイト19の警備主任", classId: "trainer", elementId: "battle", subElementId: "metal", hp: 185, atk: 37, spd: 27, form: "humanoid", species: "scp4strelnikov", s1: ["鋼の歯の咆哮", 250, "battle"], d1: "鋼の歯の咆哮で敵1体を近距離から威圧する。命中すると中確率で敵を麻痺状態にする。", s2: ["演劇の幕開け", 100, "battle"], d2: "演劇の幕開けで敵全体を遠距離から惑わす。命中すると中確率で敵を混乱状態にする。", ab: ["警備主任の守り", "味方にHPが半分以下の者がいるとき、自分のぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "O5-1（創設者）", aliases: ["O5-1（創設者）", "O5-1 創設者", "The Founder", "創設者", "Aaron Siegel", "アーロン・シーゲル", "ジェームズ・アーロン・シーゲル", "James Aaron Siegel"], epithet: "財団の父", classId: "trainer", elementId: "psycho", subElementId: "light", hp: 180, atk: 34, spd: 28, form: "humanoid", species: "scp4o501", s1: ["螺旋の数式", 250, "psycho"], d1: "螺旋の数式で敵1体を遠距離から縛る。命中すると敵のすばやさ段階が1下がる。", s2: ["反ミームの帳", 105, "psycho"], d2: "反ミームの帳で敵全体を遠距離から覆う。命中すると中確率で敵を麻痺状態にする。", ab: ["創設者の威光", "毎ラウンド開始時、味方全体のこうげき段階が1上がる。"] },
  { name: "O5-5（ブラックバード）", aliases: ["O5-5（ブラックバード）", "O5-5 ブラックバード", "Blackbird", "ブラックバード", "Mortimer Joseph Denning Von Kronecker", "モーティマー・フォン・クロネッカー", "フォン・クロネッカー"], epithet: "影の黒鳥", classId: "trainer", elementId: "dark", subElementId: "wind", hp: 175, atk: 33, spd: 30, form: "humanoid", species: "scp4o505", s1: ["黒鳥の群れ", 240, "dark"], d1: "黒鳥の群れで敵1体を遠距離から襲う。命中すると中確率で敵を幻状態にする。", s2: ["クロネッカーの計略", 100, "dark"], d2: "クロネッカーの計略で敵全体を遠距離から眠らせる。命中すると中確率で敵をねむけ状態にする。", ab: ["黒鳥の囁き", "自分の技が命中したとき、30%の確率で敵を混乱状態にする。"] },
  { name: "O5-11（嘘つき）", aliases: ["O5-11（嘘つき）", "O5-11 嘘つき", "The Liar", "嘘つき", "Samantha Katrine Biel", "サマンサ・ビール", "サマンサ・カトリーヌ・ビール"], epithet: "ヴェールの守り手", classId: "trainer", elementId: "faker", subElementId: "psycho", hp: 175, atk: 32, spd: 33, form: "humanoid", species: "scp4o511", s1: ["偽情報の嵐", 250, "faker"], d1: "偽情報の嵐で敵1体を遠距離から惑わす。命中すると中確率で敵を混乱状態にする。", s2: ["仮面の裏側", 100, "faker"], d2: "仮面の裏側で敵全体を遠距離から欺く。命中すると敵のすばやさ段階が1下がる。", ab: ["変身の仮面", "攻撃を受けたとき、受けたダメージの25%分だけ自分のHPを回復する。"] },
  { name: "O5-13（死の器）", aliases: ["O5-13（死の器）", "O5-13 死の器", "The Other Overseer", "もう一人の監督者", "Felix Alexander Carter", "フェリックス・カーター", "Death"], epithet: "死との契約者", classId: "trainer", elementId: "dark", subElementId: "horror", hp: 180, atk: 34, spd: 27, form: "humanoid", species: "scp4o513", s1: ["死の契約", 250, "dark"], d1: "死の契約で敵1体を近距離から縛る。命中すると中確率で敵をやけど状態にする。", s2: ["契約の砂時計", 105, "dark"], d2: "契約の砂時計で敵全体を遠距離から刻む。命中すると敵のこうげき段階が1下がる。", ab: ["死との契約", "自分が倒れたとき、味方全体のHPを50回復する。"] }
];
export var SCP4_SPLR_NAMES = new Set(["SCP-001（緋色の王）"]);
export function generateScp4BatchCard(name) {
  const def = SCP4_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return SCP4_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of SCP4_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var HOK_DEFS = [
  { name: "ケンシロウ", aliases: ["ケンシロウ", "Kenshiro", "世紀末救世主"], epithet: "世紀末救世主", classId: "knight", elementId: "battle", subElementId: "brave", hp: 300, atk: 40, spd: 36, form: "humanoid", species: "hokkenshiro", s1: ["北斗百裂拳", 285, "battle"], d1: "百裂の拳で敵1体を打ち抜く。", s2: ["北斗剛掌波", 110, "battle"], d2: "闘気の波で敵全体を遠距離から打つ。", ab: ["無想転生の再起", "倒れても、1度だけHP1で復活する。"] },
  { name: "ラオウ", aliases: ["ラオウ", "Raoh", "拳王"], epithet: "拳王", classId: "knight", elementId: "battle", subElementId: "dark", hp: 310, atk: 40, spd: 30, form: "humanoid", species: "hokraoh", s1: ["天将奔烈", 285, "battle"], d1: "天を衝く拳で敵1体を屠る。", s2: ["無想陰殺", 110, "dark"], d2: "無想の陰気で敵全体を遠距離から襲う。中確率で恐怖状態にする。", ab: ["拳王の覇気", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "トキ（北斗の拳）", aliases: ["トキ（北斗の拳）", "北斗の拳のトキ"], epithet: "北斗史上最も華麗な拳", classId: "priest", elementId: "light", subElementId: "battle", hp: 180, atk: 33, spd: 30, form: "humanoid", species: "hoktoki", s1: ["北斗有情破顔拳", 250, "light"], d1: "有情の拳で敵1体を打つ。", s2: ["北斗の医術", 150, "light"], d2: "北斗神拳の医術で味方1人のHPを回復する。", ab: ["柔の拳の再生", "ターン終了時に、最大HPの10%を回復する。"] },
  { name: "ジャギ", aliases: ["ジャギ", "Jagi"], epithet: "仮面の三男", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 175, atk: 35, spd: 28, form: "humanoid", species: "hokjagi", s1: ["北斗羅漢撃", 260, "dark"], d1: "羅漢の撃で敵1体を打つ。", s2: ["ジャギの銃撃", 105, "metal"], d2: "ショットガンで敵全体を遠距離から撃ち抜く。", ab: ["逆恨みの昂り", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "リュウケン", aliases: ["リュウケン", "Ryuken"], epithet: "先代伝承者", classId: "knight", elementId: "battle", subElementId: "light", hp: 185, atk: 35, spd: 24, form: "humanoid", species: "hokryuken", s1: ["北斗神拳の奥義", 260, "battle"], d1: "先代伝承者の奥義で敵1体を打つ。", s2: ["先代伝承者の威圧", 105, "battle"], d2: "先代の威圧で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["先代の威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "コウリュウ", aliases: ["コウリュウ", "Koryu"], epithet: "隠遁の拳士", classId: "knight", elementId: "battle", subElementId: "earth", hp: 170, atk: 31, spd: 22, form: "humanoid", species: "hokkoryu", s1: ["隠遁の拳", 240, "battle"], d1: "隠遁の拳で敵1体を打つ。", s2: ["封印された拳の解放", 105, "battle"], d2: "封印された拳を解放し、敵全体を遠距離から打つ。", ab: ["隠遁の影武者", "一度だけ、受ける攻撃のダメージを無効化する。"] },
  { name: "シュケン", aliases: ["シュケン", "Shuken"], epithet: "北斗神拳の創始者", classId: "priest", elementId: "light", subElementId: "brave", hp: 180, atk: 34, spd: 26, form: "humanoid", species: "hokshuken", s1: ["北斗神拳の完成形", 270, "light"], d1: "創始者の完成した拳で敵1体を打つ。", s2: ["創始者の教え", 150, "light"], d2: "創始者の教えで味方1人のHPを回復する。", ab: ["創始者の加護", "健在な間、味方全体のこうげきが1.15倍になる。"] },
  { name: "リュウオウ", aliases: ["リュウオウ", "Ryuo"], epithet: "北斗宗家の男", classId: "knight", elementId: "battle", subElementId: "light", hp: 175, atk: 32, spd: 24, form: "humanoid", species: "hokryuo", s1: ["北斗宗家の型", 250, "battle"], d1: "北斗宗家の型で敵1体を打つ。", s2: ["主家を支える誓い", 105, "battle"], d2: "主家を支える誓いで敵全体を遠距離から打つ。", ab: ["宗家の絆", "味方全員が健在な間、こうげきが1.2倍になる。"] },
  { name: "シュメ", aliases: ["シュメ", "Shume"], epithet: "宗家の女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 160, atk: 26, spd: 24, form: "humanoid", species: "hokshume", s1: ["母の願い", 200, "light"], d1: "母の願いで敵1体を遠距離から打つ。", s2: ["我が子への祈り", 150, "light"], d2: "我が子への祈りで味方1人のHPを回復する。", ab: ["宗家の母の癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "オウカ（北斗の拳）", aliases: ["オウカ（北斗の拳）", "北斗の拳のオウカ"], epithet: "命を賭した姉", classId: "priest", elementId: "lovely", subElementId: "light", hp: 160, atk: 27, spd: 24, form: "humanoid", species: "hokoka", s1: ["姉の決意", 200, "light"], d1: "姉の決意で敵1体を遠距離から打つ。", s2: ["命を賭した懇願", 150, "light"], d2: "命を賭した懇願で味方1人のHPを回復する。", ab: ["姉の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] },
  { name: "ジュウケイ", aliases: ["ジュウケイ", "Jukei"], epithet: "北斗琉拳の大老", classId: "mage", elementId: "dark", subElementId: "battle", hp: 180, atk: 34, spd: 24, form: "humanoid", species: "hokjukei", s1: ["北斗琉拳・師の型", 260, "dark"], d1: "北斗琉拳の師の型で敵1体を打つ。", s2: ["北斗琉拳の医術", 150, "dark"], d2: "北斗琉拳の医術で味方1人のHPを回復する。", ab: ["大老の精神", "状態異常を受けない。"] },
  { name: "シン（北斗の拳）", aliases: ["シン（北斗の拳）", "北斗の拳のシン"], epithet: "殉星の男", classId: "knight", elementId: "battle", subElementId: "dark", hp: 185, atk: 36, spd: 30, form: "humanoid", species: "hokshin", s1: ["南斗獄屠拳", 260, "battle"], d1: "獄屠の拳で敵1体を斬る。", s2: ["南斗孤鷲拳・飛燕流舞", 105, "battle"], d2: "飛燕の舞で敵全体を遠距離から斬る。", ab: ["殉星の急所", "クリティカル率が30%に上がる。"] },
  { name: "レイ（北斗の拳）", aliases: ["レイ（北斗の拳）", "北斗の拳のレイ"], epithet: "義星の男", classId: "assassin", elementId: "battle", subElementId: "wind", hp: 180, atk: 36, spd: 38, form: "humanoid", species: "hokrei", s1: ["南斗水鳥拳", 260, "battle"], d1: "水鳥の拳で敵1体を斬る。", s2: ["南斗水鳥拳・飛翔白麗", 105, "battle"], d2: "白麗の翔びで敵全体を遠距離から斬る。", ab: ["義星の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "ユダ", aliases: ["ユダ", "Juda"], epithet: "妖星の男", classId: "assassin", elementId: "battle", subElementId: "lovely", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "hokyuda", s1: ["南斗紅鶴拳", 260, "battle"], d1: "紅鶴の拳で敵1体を斬る。", s2: ["血粧嘴", 105, "battle"], d2: "血粧の嘴で敵全体を遠距離から斬る。中確率で混乱状態にする。", ab: ["美への執念の昂り", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "シュウ（北斗の拳）", aliases: ["シュウ（北斗の拳）", "北斗の拳のシュウ"], epithet: "盲目の闘将", classId: "knight", elementId: "battle", subElementId: "light", hp: 185, atk: 34, spd: 26, form: "humanoid", species: "hokshu", s1: ["南斗白鷺拳", 260, "battle"], d1: "白鷺の拳で敵1体を斬る。", s2: ["南斗白鷺拳・烈脚空舞", 105, "battle"], d2: "烈脚の空舞で敵全体を遠距離から斬る。", ab: ["仁星の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "サウザー", aliases: ["サウザー", "Souther", "聖帝"], epithet: "聖帝", classId: "knight", elementId: "battle", subElementId: "light", hp: 190, atk: 38, spd: 30, form: "humanoid", species: "hoksauser", s1: ["南斗鳳凰拳", 280, "battle"], d1: "鳳凰の拳で敵1体を斬る。", s2: ["天翔十字鳳", 110, "battle"], d2: "十字の鳳で敵全体を遠距離から斬る。", ab: ["聖帝の心臓", "秘孔の位置が左右逆のため、状態異常を受けない。"] },
  { name: "ユリア（北斗の拳）", aliases: ["ユリア（北斗の拳）", "北斗の拳のユリア"], epithet: "慈母星", classId: "priest", elementId: "light", subElementId: "lovely", hp: 165, atk: 26, spd: 26, form: "humanoid", species: "hokyuria", s1: ["慈母の祈り", 150, "light"], d1: "慈母の祈りで味方1人のHPを回復する。", s2: ["南斗最後の将の加護", 110, "light"], d2: "南斗最後の将の加護で味方全員のHPを回復する。", ab: ["慈母の癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "ヒューイ（北斗の拳）", aliases: ["ヒューイ（北斗の拳）", "北斗の拳のヒューイ"], epithet: "風の男", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 170, atk: 32, spd: 36, form: "humanoid", species: "hokhuey", s1: ["五車風裂拳", 250, "wind"], d1: "風裂の拳で敵1体を斬る。", s2: ["風の旅団の突撃", 105, "wind"], d2: "風の旅団の突撃で敵全体を遠距離から斬る。", ab: ["風の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "シュレン", aliases: ["シュレン", "Shuren"], epithet: "炎の男", classId: "knight", elementId: "flame", subElementId: "battle", hp: 175, atk: 34, spd: 28, form: "humanoid", species: "hokshuren", s1: ["五車炎情拳", 250, "flame"], d1: "炎情の拳で敵1体を焼く。中確率でやけど状態にする。", s2: ["朱の軍団の炎", 105, "flame"], d2: "朱の軍団の炎で敵全体を遠距離から焼く。中確率でやけど状態にする。", ab: ["炎の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "フドウ", aliases: ["フドウ"], epithet: "山の男", classId: "knight", elementId: "earth", subElementId: "battle", hp: 195, atk: 34, spd: 20, form: "humanoid", species: "hokfudo", s1: ["鬼の拳の剛撃", 270, "earth"], d1: "鬼の拳の剛撃で敵1体を打つ。", s2: ["若草色の軍団の突撃", 105, "earth"], d2: "若草色の軍団の突撃で敵全体を遠距離から打つ。", ab: ["山の守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "ジュウザ", aliases: ["ジュウザ", "Juza"], epithet: "雲の男", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 180, atk: 36, spd: 36, form: "humanoid", species: "hokjuza", s1: ["我流の拳", 270, "battle"], d1: "型なき我流の拳で敵1体を打つ。", s2: ["雲の如き乱撃", 105, "wind"], d2: "雲の如き乱撃で敵全体を遠距離から打つ。", ab: ["雲の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "リハク（北斗の拳）", aliases: ["リハク（北斗の拳）", "北斗の拳のリハク"], epithet: "海の男", classId: "mage", elementId: "water", subElementId: "battle", hp: 170, atk: 30, spd: 26, form: "humanoid", species: "hokrihaku", s1: ["海の兵団の策謀", 240, "water"], d1: "海の兵団の策謀で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["天才軍師の号令", 105, "water"], d2: "天才軍師の号令で敵全体を遠距離から圧倒する。", ab: ["海の守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "アミバ", aliases: ["アミバ", "Amiba"], epithet: "自称「天才」", classId: "mage", elementId: "dark", subElementId: "faker", hp: 170, atk: 32, spd: 26, form: "humanoid", species: "hokamiba", s1: ["ニセ北斗神拳", 250, "dark"], d1: "ニセ北斗神拳で敵1体を打つ。中確率で毒状態にする。", s2: ["経絡秘孔の実験", 105, "dark"], d2: "経絡秘孔の実験で敵全体を遠距離から蝕む。中確率で毒状態にする。", ab: ["アミバの毒手", "攻撃が命中すると、中確率で毒状態にする。"] },
  { name: "リュウガ", aliases: ["リュウガ", "Ryuga"], epithet: "天狼星の男", classId: "knight", elementId: "battle", subElementId: "dark", hp: 180, atk: 35, spd: 30, form: "humanoid", species: "hokryuga", s1: ["泰山天狼拳", 260, "battle"], d1: "天狼の拳で敵1体を打つ。", s2: ["天狼の遠吠え", 105, "battle"], d2: "天狼の遠吠えで敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["天狼星の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "ファルコ", aliases: ["ファルコ", "Falco", "金色のファルコ"], epithet: "金色のファルコ", classId: "knight", elementId: "light", subElementId: "battle", hp: 185, atk: 36, spd: 28, form: "humanoid", species: "hokfalco", s1: ["元斗皇拳", 270, "light"], d1: "元斗皇拳で敵1体を打つ。", s2: ["金色の衝撃波", 110, "light"], d2: "金色の衝撃波で敵全体を遠距離から打つ。", ab: ["金色の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "ソリア", aliases: ["ソリア", "Soria"], epithet: "紫の光の将軍", classId: "knight", elementId: "dark", subElementId: "thunder", hp: 175, atk: 34, spd: 28, form: "humanoid", species: "hoksoria", s1: ["元斗皇拳・紫光", 250, "dark"], d1: "紫光の元斗皇拳で敵1体を打つ。", s2: ["紫の光の連撃", 105, "thunder"], d2: "紫の光の連撃で敵全体を遠距離から打つ。", ab: ["紫光の急所", "クリティカル率が30%に上がる。"] },
  { name: "カイオウ", aliases: ["カイオウ", "Kaioh", "羅将皇魔帝"], epithet: "羅将皇魔帝", classId: "knight", elementId: "dark", subElementId: "horror", hp: 290, atk: 40, spd: 30, form: "humanoid", species: "hokkaioh", s1: ["北斗琉拳", 285, "dark"], d1: "北斗琉拳で敵1体を打つ。", s2: ["魔闘気の奔流", 110, "dark"], d2: "魔闘気の奔流で敵全体を遠距離から襲う。中確率で恐怖状態にする。", ab: ["羅将皇魔帝の再起", "倒れても、1度だけHP1で復活する。"] },
  { name: "ヒョウ", aliases: ["ヒョウ", "Hyo"], epithet: "羅将瞑王", classId: "knight", elementId: "dark", subElementId: "battle", hp: 185, atk: 37, spd: 30, form: "humanoid", species: "hokhyo", s1: ["北斗琉拳・破孔", 270, "dark"], d1: "破孔の拳で敵1体を打つ。", s2: ["暗琉天破", 105, "dark"], d2: "暗琉の天破で敵全体を遠距離から打つ。", ab: ["瞑王の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "シャチ", aliases: ["シャチ", "Shachi"], epithet: "修羅を喰らう羅刹", classId: "assassin", elementId: "battle", subElementId: "water", hp: 180, atk: 36, spd: 34, form: "humanoid", species: "hokshachi", s1: ["羅刹の爪", 260, "battle"], d1: "羅刹の爪で敵1体を引き裂く。", s2: ["修羅を喰らう羅刹", 105, "battle"], d2: "修羅を喰らう羅刹の勢いで敵全体を遠距離から斬る。", ab: ["羅刹の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "ハン", aliases: ["ハン", "Han"], epithet: "羅将捨明王", classId: "knight", elementId: "dark", subElementId: "battle", hp: 185, atk: 36, spd: 30, form: "humanoid", species: "hokhan", s1: ["北斗琉拳・白羅滅精", 260, "dark"], d1: "白羅滅精の拳で敵1体を打つ。", s2: ["捨明王の乱撃", 105, "dark"], d2: "捨明王の乱撃で敵全体を遠距離から打つ。", ab: ["捨明王の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "ダガール", aliases: ["ダガール", "Dagar"], epithet: "ユダの副官", classId: "knight", elementId: "battle", subElementId: "dark", hp: 175, atk: 33, spd: 28, form: "humanoid", species: "hokdagal", s1: ["南斗紅鶴拳の爪", 240, "battle"], d1: "紅鶴拳の爪で敵1体を斬る。", s2: ["ユダ軍の奇襲", 100, "battle"], d2: "ユダ軍の奇襲で敵全体を遠距離から襲う。", ab: ["副官の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "コマク", aliases: ["コマク", "Komaku"], epithet: "ユダの腹心", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 160, atk: 30, spd: 32, form: "humanoid", species: "hokkomaku", s1: ["鉱支猫牙拳", 230, "dark"], d1: "猫牙の拳で敵1体を遠距離から打つ。", s2: ["小男の奇策", 100, "dark"], d2: "小男の奇策で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["小男の身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "ハブ", aliases: ["ハブ", "Habu"], epithet: "アミバの部下", classId: "assassin", elementId: "battle", subElementId: "earth", hp: 170, atk: 32, spd: 28, form: "humanoid", species: "hokhabu", s1: ["野猿牙殺拳", 240, "battle"], d1: "野猿の牙で敵1体を打つ。", s2: ["木人形狩りの罠", 100, "earth"], d2: "木人形狩りの罠で敵全体を遠距離から襲う。", ab: ["野猿の反撃", "近距離攻撃を受けると、攻撃者の最大HPの1/8で反撃する。"] },
  { name: "シバ", aliases: ["シバ", "Shiba"], epithet: "仁星の息子", classId: "trainer", elementId: "brave", subElementId: "flame", hp: 150, atk: 28, spd: 30, form: "humanoid", species: "hokshiba", s1: ["少年奴隷の潜入", 220, "flame"], d1: "少年奴隷に扮し、敵1体を遠距離から襲う。", s2: ["自爆のダイナマイト", 105, "flame"], d2: "自爆のダイナマイトで敵全体を遠距離から巻き込む。", ab: ["仁星の子の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] },
  { name: "オウガイ", aliases: ["オウガイ", "Ogai"], epithet: "南斗鳳凰拳の先代", classId: "knight", elementId: "battle", subElementId: "light", hp: 175, atk: 32, spd: 24, form: "humanoid", species: "hokogai", s1: ["南斗鳳凰拳・師の型", 240, "battle"], d1: "師の型の鳳凰拳で敵1体を斬る。", s2: ["師父の教え", 150, "light"], d2: "師父の教えで味方1人のHPを回復する。", ab: ["師父の守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "リン（北斗の拳）", aliases: ["リン（北斗の拳）", "北斗の拳のリン"], epithet: "天帝の妹", classId: "priest", elementId: "light", subElementId: "lovely", hp: 160, atk: 26, spd: 28, form: "humanoid", species: "hokrin", s1: ["天帝の光", 230, "light"], d1: "天帝の光で敵1体を遠距離から打つ。", s2: ["北斗の軍の祈り", 150, "light"], d2: "北斗の軍の祈りで味方1人のHPを回復する。", ab: ["北斗の軍の絆", "味方全員が健在な間、こうげきが1.2倍になる。"] },
  { name: "バット", aliases: ["バット", "Bat"], epithet: "北斗の軍のリーダー", classId: "assassin", elementId: "brave", subElementId: "wind", hp: 165, atk: 30, spd: 36, form: "humanoid", species: "hokbat", s1: ["こそ泥の手際", 230, "brave"], d1: "こそ泥の手際で敵1体を打つ。", s2: ["北斗の軍のリーダーの号令", 105, "brave"], d2: "リーダーの号令で敵全体を遠距離から圧倒する。", ab: ["こそ泥の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "マミヤ", aliases: ["マミヤ", "Mamiya"], epithet: "村を守る女戦士", classId: "ranger", elementId: "battle", subElementId: "lovely", hp: 170, atk: 31, spd: 30, form: "humanoid", species: "hokmamiya", s1: ["ヨーヨーの連撃", 240, "battle"], d1: "ヨーヨーの連撃で敵1体を遠距離から打つ。", s2: ["村の絆の手当て", 150, "lovely"], d2: "村の絆の手当てで味方1人のHPを回復する。", ab: ["村を守る者の加護", "健在な間、味方全体のこうげきが1.15倍になる。"] },
  { name: "アイリ", aliases: ["アイリ", "Airi"], epithet: "レイの妹", classId: "priest", elementId: "lovely", subElementId: "light", hp: 155, atk: 25, spd: 26, form: "humanoid", species: "hokairi", s1: ["レイの妹の祈り", 200, "light"], d1: "レイの妹の祈りで敵1体を遠距離から打つ。", s2: ["花嫁の祈り", 110, "light"], d2: "花嫁の祈りで味方全員のHPを回復する。", ab: ["花嫁の癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "ルイ（北斗の拳）", aliases: ["ルイ（北斗の拳）", "北斗の拳のルイ"], epithet: "天帝", classId: "priest", elementId: "light", subElementId: "brave", hp: 160, atk: 28, spd: 26, form: "humanoid", species: "hoklui", s1: ["天帝の威光", 240, "light"], d1: "天帝の威光で敵1体を遠距離から打つ。", s2: ["天帝の祈り", 150, "light"], d2: "天帝の祈りで味方1人のHPを回復する。", ab: ["天帝の加護", "健在な間、味方全体のこうげきが1.15倍になる。"] },
  { name: "ジャコウ", aliases: ["ジャコウ", "Jakoh"], epithet: "天帝軍総督", classId: "mage", elementId: "dark", subElementId: "faker", hp: 165, atk: 30, spd: 26, form: "humanoid", species: "hokjako", s1: ["総督の鞭", 240, "dark"], d1: "総督の鞭で敵1体を打つ。", s2: ["帝都の圧政", 105, "dark"], d2: "帝都の圧政で敵全体を遠距離から圧倒する。中確率で恐怖状態にする。", ab: ["総督の威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "アイン", aliases: ["アイン", "Ain"], epithet: "賞金稼ぎ", classId: "ranger", elementId: "metal", subElementId: "battle", hp: 175, atk: 34, spd: 28, form: "humanoid", species: "hokain", s1: ["賞金稼ぎの銃", 250, "metal"], d1: "賞金稼ぎの銃で敵1体を遠距離から撃ち抜く。", s2: ["アインの追跡", 105, "metal"], d2: "アインの追跡で敵全体を遠距離から追い詰める。", ab: ["賞金稼ぎの急所", "クリティカル率が30%に上がる。"] },
  { name: "アスカ（北斗の拳）", aliases: ["アスカ（北斗の拳）", "北斗の拳のアスカ"], epithet: "アインの娘", classId: "trainer", elementId: "lovely", subElementId: "normal", hp: 140, atk: 22, spd: 28, form: "humanoid", species: "hokasuka", s1: ["幼い祈り", 200, "lovely"], d1: "幼い祈りで敵1体を遠距離から打つ。", s2: ["父の形見の歌", 105, "lovely"], d2: "父の形見の歌で敵全体を遠距離から惑わす。", ab: ["父娘の絆", "味方全員が健在な間、こうげきが1.2倍になる。"] },
  { name: "レイア（北斗の拳）", aliases: ["レイア（北斗の拳）", "北斗の拳のレイア"], epithet: "愛を説く娘", classId: "priest", elementId: "lovely", subElementId: "light", hp: 155, atk: 25, spd: 26, form: "humanoid", species: "hokleia", s1: ["愛を説く声", 200, "lovely"], d1: "愛を説く声で敵1体を遠距離から打つ。", s2: ["愛の祈り", 110, "lovely"], d2: "愛の祈りで味方全員のHPを回復する。", ab: ["愛を説く者の癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "タオ（北斗の拳）", aliases: ["タオ（北斗の拳）", "北斗の拳のタオ"], epithet: "レイアの弟", classId: "assassin", elementId: "battle", subElementId: "wind", hp: 165, atk: 31, spd: 32, form: "humanoid", species: "hoktao", s1: ["修羅の脱走", 230, "battle"], d1: "修羅の脱走で敵1体を斬る。", s2: ["親友への想い", 100, "battle"], d2: "親友への想いで敵全体を遠距離から打つ。", ab: ["脱走者の身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "サヤカ", aliases: ["サヤカ"], epithet: "ヒョウの許婚", classId: "priest", elementId: "lovely", subElementId: "dark", hp: 150, atk: 24, spd: 24, form: "humanoid", species: "hoksayaka", s1: ["許婚の祈り", 200, "lovely"], d1: "許婚の祈りで敵1体を遠距離から打つ。", s2: ["カイオウへの嘆願", 105, "dark"], d2: "カイオウへの嘆願で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["許婚の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] },
  { name: "赤鯱", aliases: ["赤鯱", "Akashachi"], epithet: "死の海の海賊", classId: "knight", elementId: "water", subElementId: "battle", hp: 180, atk: 33, spd: 24, form: "humanoid", species: "hokakashachi", s1: ["海賊の鉤爪", 250, "water"], d1: "海賊の鉤爪で敵1体を斬る。", s2: ["死の海の荒波", 105, "water"], d2: "死の海の荒波で敵全体を遠距離から襲う。", ab: ["海賊の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "リュウ（北斗の拳）", aliases: ["リュウ（北斗の拳）", "北斗の拳のリュウ"], epithet: "ラオウの息子", classId: "trainer", elementId: "brave", subElementId: "battle", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "hokryu", s1: ["闘志の芽生え", 240, "brave"], d1: "闘志の芽生えで敵1体を打つ。", s2: ["ラオウの息子の咆哮", 105, "brave"], d2: "ラオウの息子の咆哮で敵全体を遠距離から圧倒する。", ab: ["ラオウの血の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "黒夜叉", aliases: ["黒夜叉", "Kuroyasha"], epithet: "北斗の従者", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 175, atk: 33, spd: 26, form: "humanoid", species: "hokkuroyasha", s1: ["羅聖殿の守護", 250, "dark"], d1: "羅聖殿の守護で敵1体を斬る。", s2: ["ジュウケイの影", 105, "dark"], d2: "ジュウケイの影で敵全体を遠距離から襲う。", ab: ["影の昂り", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "ジード", aliases: ["ジード", "Zeed"], epithet: "暴徒集団Zの首領", classId: "monster", elementId: "dark", subElementId: "metal", hp: 170, atk: 32, spd: 26, form: "humanoid", species: "hokzeed", s1: ["Zの襲撃", 220, "dark"], d1: "Zの襲撃で敵1体を襲う。", s2: ["暴徒集団Zの突撃", 100, "dark"], d2: "暴徒集団Zの突撃で敵全体を遠距離から襲う。", ab: ["野盗の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "ジャッカル（北斗の拳）", aliases: ["ジャッカル（北斗の拳）", "北斗の拳のジャッカル"], epithet: "ハイエナの首領", classId: "assassin", elementId: "flame", subElementId: "dark", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "hokjackal", s1: ["ダイナマイトの脅し", 240, "flame"], d1: "ダイナマイトの脅しで敵1体を遠距離から怯えさせる。", s2: ["南斗爆殺拳", 105, "flame"], d2: "南斗爆殺拳で敵全体を遠距離から爆破する。中確率でやけど状態にする。", ab: ["ハイエナの身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "フォックス", aliases: ["フォックス", "Fox"], epithet: "ジャッカルの右腕", classId: "assassin", elementId: "earth", subElementId: "battle", hp: 170, atk: 32, spd: 28, form: "humanoid", species: "hokfox", s1: ["跳刀地背拳", 240, "earth"], d1: "跳刀地背拳で敵1体を打つ。", s2: ["大地の背中", 100, "earth"], d2: "大地の背中で敵全体を遠距離から打つ。", ab: ["虚拳の反撃", "近距離攻撃を受けると、攻撃者の最大HPの1/8で反撃する。"] },
  { name: "デビルリバース", aliases: ["デビルリバース", "Devil Rebirth"], epithet: "悪魔の化身", classId: "monster", elementId: "battle", subElementId: "horror", hp: 195, atk: 36, spd: 18, form: "humanoid", species: "hokdevil", s1: ["羅漢仁王拳", 270, "battle"], d1: "羅漢仁王拳で敵1体を打つ。", s2: ["風殺金剛拳", 110, "battle"], d2: "風殺金剛拳で敵全体を遠距離から打つ。", ab: ["悪魔の化身の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "大佐", aliases: ["大佐", "カーネル", "Colonel", "ゴッドランドの大佐"], epithet: "ゴッドランドの総帥", classId: "knight", elementId: "battle", subElementId: "metal", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "hokcolonel", s1: ["南斗無音拳", 260, "battle"], d1: "南斗無音拳で敵1体を斬る。", s2: ["ブーメランの刃", 105, "metal"], d2: "ブーメランの刃で敵全体を遠距離から斬る。", ab: ["神に選ばれし者の先手", "常に先手を取って行動する。"] },
  { name: "マッド軍曹", aliases: ["マッド軍曹", "マッドサージ", "Mad Sergeant"], epithet: "ゴッドランドの下士官", classId: "assassin", elementId: "metal", subElementId: "dark", hp: 170, atk: 32, spd: 28, form: "humanoid", species: "hokmad", s1: ["ニードルナイフの連突", 240, "metal"], d1: "ニードルナイフの連突で敵1体を刺す。中確率で毒状態にする。", s2: ["ゲリラの奇襲", 100, "dark"], d2: "ゲリラの奇襲で敵全体を遠距離から襲う。中確率で毒状態にする。", ab: ["毒ナイフの使い手", "攻撃が命中すると、中確率で毒状態にする。"] },
  { name: "ウイグル", aliases: ["ウイグル", "Uighur", "ウイグル獄長"], epithet: "拳王軍の獄長", classId: "knight", elementId: "dark", subElementId: "metal", hp: 185, atk: 35, spd: 24, form: "humanoid", species: "hokwiggle", s1: ["獄長の鞭", 260, "dark"], d1: "獄長の鞭で敵1体を打つ。", s2: ["監獄の拷問", 105, "dark"], d2: "監獄の拷問で敵全体を遠距離から怯えさせる。", ab: ["獄長の威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "牙大王", aliases: ["牙大王", "Kiba Daioh"], epithet: "牙一族の頭目", classId: "monster", elementId: "battle", subElementId: "earth", hp: 185, atk: 35, spd: 22, form: "humanoid", species: "hokkiba", s1: ["牙一族の頭突き", 260, "battle"], d1: "牙一族の頭突きで敵1体を打つ。", s2: ["子供兵の突撃", 105, "battle"], d2: "子供兵の突撃で敵全体を遠距離から襲う。", ab: ["牙の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "スペード", aliases: ["スペード", "Spade"], epithet: "KINGの幹部", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 165, atk: 31, spd: 28, form: "humanoid", species: "hokspade", s1: ["スペードの凶刃", 230, "dark"], d1: "スペードの凶刃で敵1体を斬る。", s2: ["KINGの威圧", 100, "dark"], d2: "KINGの威圧で敵全体を遠距離から怯えさせる。", ab: ["幹部の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] },
  { name: "ダイヤ", aliases: ["ダイヤ", "Dia"], epithet: "KINGの幹部", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 165, atk: 31, spd: 28, form: "humanoid", species: "hokdia", s1: ["ダイヤの凶刃", 230, "dark"], d1: "ダイヤの凶刃で敵1体を斬る。", s2: ["KINGの略奪", 100, "dark"], d2: "KINGの略奪で敵全体を遠距離から襲う。", ab: ["幹部の身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "クラブ（北斗の拳）", aliases: ["クラブ（北斗の拳）", "北斗の拳のクラブ"], epithet: "KINGの幹部", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 165, atk: 31, spd: 28, form: "humanoid", species: "hokclub", s1: ["クラブの凶刃", 230, "dark"], d1: "クラブの凶刃で敵1体を斬る。", s2: ["KINGの拷問", 100, "dark"], d2: "KINGの拷問で敵全体を遠距離から蝕む。", ab: ["幹部の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "ハート", aliases: ["ハート", "Heart"], epithet: "KINGの幹部", classId: "monster", elementId: "battle", subElementId: "lovely", hp: 190, atk: 33, spd: 20, form: "humanoid", species: "hokheart", s1: ["ハートの体当たり", 250, "battle"], d1: "ハートの体当たりで敵1体を打つ。", s2: ["泣き虫の号泣", 100, "battle"], d2: "泣き虫の号泣で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["巨漢の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "砂蜘蛛修羅", aliases: ["砂蜘蛛修羅", "砂蜘蛛", "Sunagumo Shura"], epithet: "名も無き修羅", classId: "assassin", elementId: "earth", subElementId: "dark", hp: 175, atk: 34, spd: 30, form: "humanoid", species: "hoksunagumo", s1: ["砂蜘蛛の罠", 250, "earth"], d1: "砂蜘蛛の罠で敵1体を絡め取る。", s2: ["名も無き修羅の襲撃", 105, "earth"], d2: "名も無き修羅の襲撃で敵全体を遠距離から襲う。", ab: ["砂蜘蛛の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "カイゼル", aliases: ["カイゼル", "Kaiser"], epithet: "修羅の国の郡将", classId: "knight", elementId: "battle", subElementId: "wind", hp: 180, atk: 34, spd: 26, form: "humanoid", species: "hokkaizer", s1: ["孟古流妖禽掌", 250, "battle"], d1: "妖禽掌で敵1体を打つ。", s2: ["郡将の号令", 105, "battle"], d2: "郡将の号令で敵全体を遠距離から圧倒する。", ab: ["郡将の威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "ボルゲ", aliases: ["ボルゲ", "Borge"], epithet: "両眼を裂かれた男", classId: "knight", elementId: "dark", subElementId: "battle", hp: 180, atk: 35, spd: 26, form: "humanoid", species: "hokborge", s1: ["盲目の復讐", 260, "dark"], d1: "盲目の復讐で敵1体を斬る。", s2: ["両眼を裂かれた者の怒り", 105, "dark"], d2: "両眼を裂かれた者の怒りで敵全体を遠距離から襲う。", ab: ["復讐の昂り", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "ミスミ", aliases: ["ミスミ", "Misumi"], epithet: "種もみの老人", classId: "trainer", elementId: "earth", subElementId: "lovely", hp: 150, atk: 24, spd: 20, form: "humanoid", species: "hokmisumi", s1: ["種もみの祈り", 200, "earth"], d1: "種もみの祈りで敵1体を遠距離から打つ。", s2: ["明日への種蒔き", 150, "earth"], d2: "明日への種蒔きで味方1人のHPを回復する。", ab: ["種もみの癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "トヨ", aliases: ["トヨ", "Toyo"], epithet: "孤児たちの母", classId: "trainer", elementId: "lovely", subElementId: "flame", hp: 150, atk: 24, spd: 20, form: "humanoid", species: "hoktoyo", s1: ["老女の銃撃", 220, "flame"], d1: "老女の銃撃で敵1体を遠距離から撃つ。", s2: ["孤児たちへの愛", 150, "lovely"], d2: "孤児たちへの愛で味方1人のHPを回復する。", ab: ["母の再生", "ターン終了時に、最大HPの10%を回復する。"] }
];
export var HOK_SPLR_NAMES = new Set(["ケンシロウ", "ラオウ", "カイオウ"]);
export function generateHokBatchCard(name) {
  const def = HOK_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return HOK_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of HOK_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var KNM_DEFS = [
  { name: "キン肉マン", aliases: ["キン肉マン", "キン肉スグル", "スグル", "Kinnikuman", "Kinniku Suguru", "ザ・シャネルマン"], epithet: "キン肉星第58代大王", classId: "knight", elementId: "battle", subElementId: "brave", hp: 300, atk: 40, spd: 32, form: "humanoid", species: "knmkinnikuman", s1: ["キン肉バスター", 285, "battle"], d1: "キン肉バスターで敵1体を打ち倒す。", s2: ["48の殺人技の乱舞", 110, "battle"], d2: "48の殺人技の乱舞で敵全体を遠距離から打つ。", ab: ["火事場のクソ力", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "テリーマン", aliases: ["テリーマン", "Terryman", "ザ・テリーマン"], epithet: "アメリカの正義超人", classId: "knight", elementId: "battle", subElementId: "wind", hp: 185, atk: 36, spd: 30, form: "humanoid", species: "knmterryman", s1: ["スピニング・トゥ・ホールド", 250, "battle"], d1: "スピニング・トゥ・ホールドで敵1体を締め上げる。", s2: ["カーフ・ブランディング", 105, "battle"], d2: "カーフ・ブランディングで敵全体を遠距離から打つ。", ab: ["親友の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "ロビンマスク", aliases: ["ロビンマスク", "Robin Mask", "バラクーダ"], epithet: "英国の騎士超人", classId: "knight", elementId: "battle", subElementId: "metal", hp: 185, atk: 36, spd: 28, form: "humanoid", species: "knmrobin", s1: ["タワーブリッジ", 270, "battle"], d1: "タワーブリッジで敵1体を打ち倒す。", s2: ["ロビン・スペシャル", 105, "battle"], d2: "ロビン・スペシャルで敵全体を遠距離から打つ。", ab: ["騎士の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "ウォーズマン", aliases: ["ウォーズマン", "Warsman"], epithet: "ソ連のサイボーグ超人", classId: "knight", elementId: "metal", subElementId: "battle", hp: 180, atk: 35, spd: 30, form: "robot", species: "knmwarsman", s1: ["パロ・スペシャル", 260, "metal"], d1: "パロ・スペシャルで敵1体を打ち倒す。", s2: ["ベアークローの乱撃", 105, "metal"], d2: "ベアークローの乱撃で敵全体を遠距離から斬る。", ab: ["機械の精神", "状態異常を受けない。"] },
  { name: "ブロッケンJr.", aliases: ["ブロッケンJr.", "ブロッケンジュニア", "Brocken Jr."], epithet: "ドイツの若き超人", classId: "knight", elementId: "battle", subElementId: "flame", hp: 180, atk: 35, spd: 30, form: "humanoid", species: "knmbrockenjr", s1: ["ベルリンの赤い雨", 260, "battle"], d1: "ベルリンの赤い雨で敵1体を斬る。", s2: ["ブロッケン・バスター", 105, "battle"], d2: "ブロッケン・バスターで敵全体を遠距離から打つ。", ab: ["復讐を捨てた者の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "ラーメンマン", aliases: ["ラーメンマン", "モンゴルマン", "Ramenman", "Mongolman"], epithet: "中国拳法の達人", classId: "knight", elementId: "battle", subElementId: "brave", hp: 185, atk: 37, spd: 30, form: "humanoid", species: "knmramenman", s1: ["九龍城落地", 270, "battle"], d1: "九龍城落地で敵1体を打ち倒す。", s2: ["キャメルクラッチ", 105, "battle"], d2: "キャメルクラッチで敵全体を遠距離から締め上げる。", ab: ["中国拳法の昂り", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "ウルフマン", aliases: ["ウルフマン", "リキシマン", "Wolfman"], epithet: "横綱超人", classId: "knight", elementId: "battle", subElementId: "earth", hp: 185, atk: 36, spd: 26, form: "humanoid", species: "knmwolfman", s1: ["相撲の張り手", 260, "battle"], d1: "相撲の張り手で敵1体を打つ。", s2: ["横綱の突進", 105, "battle"], d2: "横綱の突進で敵全体を遠距離から打つ。", ab: ["横綱の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "ジェロニモ", aliases: ["ジェロニモ", "Geronimo"], epithet: "チェロキー族の戦士", classId: "knight", elementId: "battle", subElementId: "wind", hp: 175, atk: 34, spd: 30, form: "humanoid", species: "knmgeronimo", s1: ["アパッチのおたけび", 250, "battle"], d1: "アパッチのおたけびで敵1体を遠距離から怯えさせる。中確率で混乱状態にする。", s2: ["ウ・ラ・ラの突撃", 105, "battle"], d2: "ウ・ラ・ラの突撃で敵全体を遠距離から襲う。", ab: ["戦士の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "バッファローマン", aliases: ["バッファローマン", "Buffaloman"], epithet: "一千万パワーの悪魔超人", classId: "monster", elementId: "battle", subElementId: "dark", hp: 190, atk: 38, spd: 26, form: "humanoid", species: "knmbuffaloman", s1: ["ハリケーン・ミキサー", 270, "battle"], d1: "ハリケーン・ミキサーで敵1体を打ち倒す。", s2: ["犠牲の蘇生", 0, "dark"], d2: "仲間の命を救うため自らの命を捧げ、倒れた味方1人を蘇生する。クールタイム3ターン。", ab: ["一千万パワーの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] },
  { name: "プリンス・カメハメ", aliases: ["プリンス・カメハメ", "カメハメ", "Prince Kamehame", "キン肉マングレート", "グレート"], epithet: "ハワイの元王者", classId: "knight", elementId: "battle", subElementId: "water", hp: 180, atk: 34, spd: 26, form: "humanoid", species: "knmkamehame", s1: ["48の殺人技", 260, "battle"], d1: "48の殺人技で敵1体を打ち倒す。", s2: ["師匠の教え", 105, "battle"], d2: "師匠の教えで敵全体を遠距離から打つ。", ab: ["師匠の加護", "健在な間、味方全体のこうげきが1.15倍になる。"] },
  { name: "ペンタゴン", aliases: ["ペンタゴン", "Pentagon"], epithet: "鳥の正義超人", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 170, atk: 32, spd: 36, form: "humanoid", species: "knmpentagon", s1: ["ペンタゴン・クロー", 250, "wind"], d1: "ペンタゴン・クローで敵1体を引き裂く。", s2: ["五つの角の乱舞", 105, "wind"], d2: "五つの角の乱舞で敵全体を遠距離から斬る。", ab: ["鳥人の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "カナディアンマン", aliases: ["カナディアンマン", "Canadianman"], epithet: "カナダの正義超人", classId: "knight", elementId: "battle", subElementId: "wind", hp: 175, atk: 33, spd: 28, form: "humanoid", species: "knmcanadianman", s1: ["カナディアン・バックブリーカー", 240, "battle"], d1: "カナディアン・バックブリーカーで敵1体を打ち倒す。", s2: ["メープルリーフの突進", 100, "battle"], d2: "メープルリーフの突進で敵全体を遠距離から打つ。", ab: ["カナダの意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "スペシャルマン", aliases: ["スペシャルマン", "Specialman"], epithet: "カナダの相棒", classId: "knight", elementId: "battle", subElementId: "wind", hp: 170, atk: 31, spd: 28, form: "humanoid", species: "knmspecialman", s1: ["スペシャル・ドライバー", 240, "battle"], d1: "スペシャル・ドライバーで敵1体を打ち倒す。", s2: ["カナダコンビの連携", 100, "battle"], d2: "カナダコンビの連携で敵全体を遠距離から打つ。", ab: ["カナダコンビの絆", "味方全員が健在な間、こうげきが1.2倍になる。"] },
  { name: "スカイマン", aliases: ["スカイマン", "Skyman"], epithet: "空の超人", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 170, atk: 31, spd: 34, form: "humanoid", species: "knmskyman", s1: ["スカイ・ドライバー", 240, "wind"], d1: "スカイ・ドライバーで敵1体を遠距離から打ち倒す。", s2: ["空からの急降下", 105, "wind"], d2: "空からの急降下で敵全体を遠距離から襲う。", ab: ["空の身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "キューブマン", aliases: ["キューブマン", "Cubeman"], epithet: "立方体の超人", classId: "monster", elementId: "metal", subElementId: "earth", hp: 180, atk: 32, spd: 24, form: "golem", species: "knmcubeman", s1: ["キューブ・プレス", 240, "metal"], d1: "キューブ・プレスで敵1体を押し潰す。", s2: ["立方体の圧殺", 100, "metal"], d2: "立方体の圧殺で敵全体を遠距離から潰す。", ab: ["立方体の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "ベンキマン", aliases: ["ベンキマン", "Benkiman"], epithet: "便器超人", classId: "monster", elementId: "water", subElementId: "metal", hp: 170, atk: 30, spd: 26, form: "humanoid", species: "knmbenkiman", s1: ["ベンキ・スプラッシュ", 240, "water"], d1: "ベンキ・スプラッシュで敵1体を遠距離から流す。", s2: ["便器の渦", 100, "water"], d2: "便器の渦で敵全体を遠距離から巻き込む。", ab: ["便器の身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "カレクック", aliases: ["カレクック", "カレークック", "Curry Cook"], epithet: "カレーの超人", classId: "mage", elementId: "flame", subElementId: "battle", hp: 170, atk: 31, spd: 26, form: "humanoid", species: "knmcurrycook", s1: ["カレー・ルーの熱波", 240, "flame"], d1: "カレー・ルーの熱波で敵1体を遠距離から焼く。中確率でやけど状態にする。", s2: ["スパイスの爆発", 105, "flame"], d2: "スパイスの爆発で敵全体を遠距離から焼く。中確率でやけど状態にする。", ab: ["カレーの香りの灼熱", "攻撃が命中すると、中確率でやけど状態にする。"] },
  { name: "ティーパックマン", aliases: ["ティーパックマン", "Teapackman"], epithet: "紅茶の超人", classId: "priest", elementId: "lovely", subElementId: "water", hp: 165, atk: 29, spd: 28, form: "humanoid", species: "knmteapackman", s1: ["ティーパック・ドライバー", 240, "water"], d1: "ティーパック・ドライバーで敵1体を打ち倒す。", s2: ["ティータイムの癒し", 150, "light"], d2: "ティータイムの癒しで味方1人のHPを回復する。", ab: ["紅茶の香りの癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "クリスタルマン", aliases: ["クリスタルマン", "Crystalman"], epithet: "水晶の超人", classId: "mage", elementId: "light", subElementId: "ice", hp: 170, atk: 32, spd: 28, form: "golem", species: "knmcrystalman", s1: ["クリスタル・カッター", 250, "light"], d1: "クリスタル・カッターで敵1体を斬る。", s2: ["水晶の輝き", 105, "light"], d2: "水晶の輝きで敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["水晶の急所", "クリティカル率が30%に上がる。"] },
  { name: "スフィンクスマン", aliases: ["スフィンクスマン", "Sphinxman"], epithet: "謎かけの超人", classId: "mage", elementId: "earth", subElementId: "faker", hp: 170, atk: 31, spd: 26, form: "humanoid", species: "knmsphinxman", s1: ["スフィンクスの謎かけ", 240, "earth"], d1: "スフィンクスの謎かけで敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["謎のピラミッド", 105, "earth"], d2: "謎のピラミッドで敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["謎かけの幻惑", "攻撃が命中すると、中確率で混乱状態にする。"] },
  { name: "ウルドマン", aliases: ["ウルドマン", "Uldman"], epithet: "第18代超人オリンピック王者", classId: "knight", elementId: "battle", subElementId: "light", hp: 175, atk: 33, spd: 26, form: "humanoid", species: "knmuldman", s1: ["18代王者の拳", 250, "battle"], d1: "18代王者の拳で敵1体を打つ。", s2: ["王者の威厳", 105, "battle"], d2: "王者の威厳で敵全体を遠距離から圧倒する。", ab: ["前王者の威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "ジェシー・マイビア", aliases: ["ジェシー・マイビア", "Jesse Maivia"], epithet: "ハワイの王者", classId: "knight", elementId: "battle", subElementId: "water", hp: 180, atk: 34, spd: 28, form: "humanoid", species: "knmjesse", s1: ["マイビア・ドライバー", 250, "battle"], d1: "マイビア・ドライバーで敵1体を打ち倒す。", s2: ["ハワイ王者の連撃", 105, "battle"], d2: "ハワイ王者の連撃で敵全体を遠距離から打つ。", ab: ["王者の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "ブロッケンマン", aliases: ["ブロッケンマン", "Brockenman"], epithet: "ブロッケンJr.の父", classId: "knight", elementId: "battle", subElementId: "flame", hp: 175, atk: 33, spd: 26, form: "humanoid", species: "knmbrockenman", s1: ["ブロッケン・ハンマー", 250, "battle"], d1: "ブロッケン・ハンマーで敵1体を打ち倒す。", s2: ["ナチスの鉄拳", 105, "battle"], d2: "ナチスの鉄拳で敵全体を遠距離から打つ。", ab: ["父の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] },
  { name: "キン肉真弓", aliases: ["キン肉真弓", "真弓", "Mayumi Kinniku"], epithet: "キン肉星第57代大王", classId: "trainer", elementId: "brave", subElementId: "light", hp: 170, atk: 30, spd: 24, form: "humanoid", species: "knmmayumi", s1: ["大王の説教", 220, "brave"], d1: "大王の説教で敵1体を遠距離から諭す。", s2: ["王の威厳", 105, "brave"], d2: "王の威厳で敵全体を遠距離から圧倒する。", ab: ["大王の加護", "健在な間、味方全体のこうげきが1.15倍になる。"] },
  { name: "キン肉小百合", aliases: ["キン肉小百合", "小百合", "Sayuri Kinniku"], epithet: "キン肉星の王妃", classId: "priest", elementId: "lovely", subElementId: "light", hp: 155, atk: 25, spd: 24, form: "humanoid", species: "knmsayuri", s1: ["母の愛の平手", 200, "lovely"], d1: "母の愛の平手で敵1体を打つ。", s2: ["王妃の手当て", 150, "light"], d2: "王妃の手当てで味方1人のHPを回復する。", ab: ["王妃の癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "キン肉タツノリ", aliases: ["キン肉タツノリ", "タツノリ", "Tatsunori Kinniku"], epithet: "キン肉星第56代大王", classId: "trainer", elementId: "brave", subElementId: "light", hp: 175, atk: 31, spd: 22, form: "humanoid", species: "knmtatsunori", s1: ["56代大王の拳", 250, "brave"], d1: "56代大王の拳で敵1体を打つ。", s2: ["王家の教え", 105, "brave"], d2: "王家の教えで敵全体を遠距離から打つ。", ab: ["王家の絆", "味方全員が健在な間、こうげきが1.2倍になる。"] },
  { name: "ビビンバ", aliases: ["ビビンバ", "Bibinba"], epithet: "キン肉星の王妃", classId: "priest", elementId: "lovely", subElementId: "brave", hp: 160, atk: 27, spd: 26, form: "humanoid", species: "knmbibinba", s1: ["王妃の投げ", 220, "lovely"], d1: "王妃の投げで敵1体を遠距離から打つ。", s2: ["新王妃の手当て", 150, "light"], d2: "新王妃の手当てで味方1人のHPを回復する。", ab: ["新王妃の癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "アレキサンドリア・ミート", aliases: ["アレキサンドリア・ミート", "ミート", "Alexandria Meat", "ミートくん"], epithet: "キン肉マンの執事", classId: "trainer", elementId: "normal", subElementId: "light", hp: 150, atk: 24, spd: 28, form: "humanoid", species: "knmmeat", s1: ["執事の采配", 200, "normal"], d1: "執事の采配で敵1体を遠距離から追い詰める。", s2: ["執事の手当て", 150, "light"], d2: "執事の手当てで味方1人のHPを回復する。", ab: ["執事の癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "ハラボテ・マッスル", aliases: ["ハラボテ・マッスル", "ハラボテ", "Harabote Muscle"], epithet: "超人委員会委員長", classId: "trainer", elementId: "normal", subElementId: "metal", hp: 165, atk: 28, spd: 22, form: "humanoid", species: "knmharabote", s1: ["委員長の采配", 220, "normal"], d1: "委員長の采配で敵1体を遠距離から追い詰める。", s2: ["超人委員会の号令", 105, "normal"], d2: "超人委員会の号令で敵全体を遠距離から圧倒する。", ab: ["委員長の威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "中野和雄", aliases: ["中野和雄", "中野", "Kazuo Nakano"], epithet: "実況アナウンサー", classId: "trainer", elementId: "normal", subElementId: "thunder", hp: 150, atk: 24, spd: 28, form: "humanoid", species: "knmnakano", s1: ["実況のマイク", 200, "thunder"], d1: "実況のマイクで敵1体を遠距離から打つ。", s2: ["場外アナウンス", 105, "thunder"], d2: "場外アナウンスで敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["実況席の身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "二階堂マリ", aliases: ["二階堂マリ", "マリ", "Mari Nikaido"], epithet: "教師", classId: "priest", elementId: "lovely", subElementId: "normal", hp: 155, atk: 25, spd: 26, form: "humanoid", species: "knmmari", s1: ["教師のチョーク", 200, "normal"], d1: "教師のチョークで敵1体を遠距離から打つ。", s2: ["先生の手当て", 110, "light"], d2: "先生の手当てで味方全員のHPを回復する。", ab: ["先生の癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "ナツコ・ショウノ", aliases: ["ナツコ・ショウノ", "ナツコ", "Natsuko Shono"], epithet: "テリーマンの妻", classId: "trainer", elementId: "lovely", subElementId: "wind", hp: 155, atk: 25, spd: 28, form: "humanoid", species: "knmnatsuko", s1: ["記者の閃光", 200, "wind"], d1: "記者の閃光で敵1体を遠距離から打つ。", s2: ["妻の手当て", 150, "light"], d2: "妻の手当てで味方1人のHPを回復する。", ab: ["夫婦の絆", "味方全員が健在な間、こうげきが1.2倍になる。"] },
  { name: "ブラックホール", aliases: ["ブラックホール", "Black Hole"], epithet: "異次元の悪魔超人", classId: "monster", elementId: "dark", subElementId: "faker", hp: 180, atk: 34, spd: 28, form: "humanoid", species: "knmblackhole", s1: ["異次元吸引", 240, "dark"], d1: "異次元へ吸引し、敵1体を遠距離から引き込む。与えたダメージの半分を吸収する。", s2: ["四次元空間の渦", 105, "dark"], d2: "四次元空間の渦で敵全体を遠距離から巻き込む。中確率で幻状態にする。", ab: ["異次元の吸収", "攻撃で与えたダメージの25%を吸収する。"] },
  { name: "スプリングマン", aliases: ["スプリングマン", "Springman"], epithet: "バネの悪魔超人", classId: "monster", elementId: "metal", subElementId: "battle", hp: 175, atk: 33, spd: 32, form: "humanoid", species: "knmspringman", s1: ["スプリング・ドライバー", 250, "metal"], d1: "スプリング・ドライバーで敵1体を打ち倒す。", s2: ["バネの跳躍", 105, "metal"], d2: "バネの跳躍で敵全体を遠距離から襲う。", ab: ["バネの疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "アトランティス", aliases: ["アトランティス", "Atlantis"], epithet: "半魚人の悪魔超人", classId: "monster", elementId: "water", subElementId: "dark", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "knmatlantis", s1: ["アトランティス・ドライバー", 260, "water"], d1: "アトランティス・ドライバーで敵1体を打ち倒す。", s2: ["悪魔霊術・血しばり", 105, "dark"], d2: "悪魔霊術・血しばりで敵全体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["半魚人の吸収", "攻撃で与えたダメージの25%を吸収する。"] },
  { name: "ミスターカーメン", aliases: ["ミスターカーメン", "Mister Kamen", "ミスター・カーメン"], epithet: "ミイラの悪魔超人", classId: "monster", elementId: "horror", subElementId: "dark", hp: 175, atk: 32, spd: 26, form: "humanoid", species: "knmmrkamen", s1: ["ミイラ・パッケージ", 240, "horror"], d1: "ミイラ・パッケージで敵1体を包み込む。", s2: ["カーメンの包帯", 105, "horror"], d2: "カーメンの包帯で敵全体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["ミイラの影武者", "一度だけ、受ける攻撃のダメージを無効化する。"] },
  { name: "ザ・魔雲天", aliases: ["ザ・魔雲天", "魔雲天", "The Mountain"], epithet: "雲の悪魔超人", classId: "monster", elementId: "wind", subElementId: "dark", hp: 180, atk: 33, spd: 26, form: "humanoid", species: "knmmount", s1: ["魔雲天の雲斬り", 250, "wind"], d1: "魔雲天の雲斬りで敵1体を斬る。", s2: ["雲の隠れ身", 105, "wind"], d2: "雲の隠れ身で敵全体を遠距離から襲う。", ab: ["魔雲の身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "ステカセキング", aliases: ["ステカセキング", "Stereo-Cassette King"], epithet: "カセットの悪魔超人", classId: "monster", elementId: "metal", subElementId: "dark", hp: 175, atk: 32, spd: 28, form: "robot", species: "knmstecas", s1: ["ステカセ・ドライバー", 240, "metal"], d1: "ステカセ・ドライバーで敵1体を打ち倒す。", s2: ["カセットの録音", 105, "metal"], d2: "カセットの録音で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["録音の反撃", "近距離攻撃を受けると、攻撃者の最大HPの1/8で反撃する。"] },
  { name: "アシュラマン", aliases: ["アシュラマン", "Ashuraman"], epithet: "魔界のプリンス", classId: "monster", elementId: "dark", subElementId: "battle", hp: 185, atk: 37, spd: 30, form: "humanoid", species: "knmashuraman", s1: ["阿修羅バスター", 270, "dark"], d1: "阿修羅バスターで敵1体を打ち倒す。", s2: ["竜巻地獄", 110, "dark"], d2: "竜巻地獄で敵全体を遠距離から巻き込む。", ab: ["魔界の王子の昂り", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "サンシャイン", aliases: ["サンシャイン", "Sunshine"], epithet: "砂の悪魔超人", classId: "monster", elementId: "earth", subElementId: "dark", hp: 185, atk: 36, spd: 26, form: "golem", species: "knmsunshine", s1: ["地獄のピラミッド", 260, "earth"], d1: "地獄のピラミッドで敵1体を打ち倒す。", s2: ["砂地獄", 105, "earth"], d2: "砂地獄で敵全体を遠距離から沈める。", ab: ["砂の王の昂り", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "ジャンクマン", aliases: ["ジャンクマン", "Junkman"], epithet: "屑鉄の悪魔超人", classId: "monster", elementId: "metal", subElementId: "dark", hp: 180, atk: 34, spd: 24, form: "robot", species: "knmjunkman", s1: ["ジャンク・クラッシュ", 250, "metal"], d1: "ジャンク・クラッシュで敵1体を打ち倒す。", s2: ["屑鉄の雨", 105, "metal"], d2: "屑鉄の雨で敵全体を遠距離から襲う。", ab: ["屑鉄の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "ザ・ニンジャ", aliases: ["ザ・ニンジャ", "The Ninja"], epithet: "忍者の悪魔超人", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 175, atk: 35, spd: 36, form: "humanoid", species: "knmninja", s1: ["忍法・分身の術", 250, "dark"], d1: "忍法・分身の術で敵1体を斬る。", s2: ["忍者の手裏剣乱舞", 105, "dark"], d2: "忍者の手裏剣乱舞で敵全体を遠距離から斬る。", ab: ["忍者の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "プラネットマン", aliases: ["プラネットマン", "Planetman"], epithet: "惑星の悪魔超人", classId: "mage", elementId: "dark", subElementId: "wind", hp: 180, atk: 34, spd: 28, form: "humanoid", species: "knmplanetman", s1: ["プラネット・リング", 260, "dark"], d1: "プラネット・リングで敵1体を打ち倒す。", s2: ["宇宙地獄", 110, "dark"], d2: "宇宙地獄で敵全体を遠距離から襲う。", ab: ["惑星の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "スニゲーター", aliases: ["スニゲーター", "Sneagator"], epithet: "ワニの悪魔超人", classId: "monster", elementId: "water", subElementId: "dark", hp: 180, atk: 34, spd: 28, form: "beast", species: "knmsneagator", s1: ["スニゲーター・バイト", 250, "water"], d1: "スニゲーター・バイトで敵1体に噛みつく。与えたダメージの半分を吸収する。", s2: ["ワニの顎の乱舞", 105, "water"], d2: "ワニの顎の乱舞で敵全体を遠距離から噛みつく。", ab: ["ワニの吸収", "攻撃で与えたダメージの25%を吸収する。"] },
  { name: "悪魔将軍", aliases: ["悪魔将軍", "ゴールドマン", "完璧・壱式", "Gold Man", "Akuma Shogun"], epithet: "悪魔超人の長", classId: "knight", elementId: "dark", subElementId: "metal", hp: 310, atk: 40, spd: 30, form: "humanoid", species: "knmakumashogun", s1: ["地獄の断頭台", 285, "dark"], d1: "地獄の断頭台で敵1体を打ち倒す。", s2: ["地獄の九所封じ", 110, "dark"], d2: "地獄の九所封じで敵全体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["悪魔将軍の再起", "倒れても、1度だけHP1で復活する。"] },
  { name: "サタン（キン肉マン）", aliases: ["サタン（キン肉マン）", "大魔王サタン", "Satan (Kinnikuman)"], epithet: "大魔王", classId: "monster", elementId: "dark", subElementId: "horror", hp: 190, atk: 37, spd: 28, form: "humanoid", species: "knmsatan", s1: ["サタンの暗黒", 260, "dark"], d1: "サタンの暗黒で敵1体を打ち倒す。", s2: ["大魔王の威圧", 105, "dark"], d2: "大魔王の威圧で敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["大魔王の威光", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "キン肉マンスーパー・フェニックス", aliases: ["キン肉マンスーパー・フェニックス", "スーパー・フェニックス", "Super Phoenix", "フェニックスマン"], epithet: "知性の王子", classId: "knight", elementId: "dark", subElementId: "brave", hp: 190, atk: 38, spd: 30, form: "humanoid", species: "knmphoenix", s1: ["マッスル・リベンジャー", 270, "dark"], d1: "マッスル・リベンジャーで敵1体を打ち倒す。", s2: ["知性の神の策略", 105, "dark"], d2: "知性の神の策略で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["知性の急所", "クリティカル率が30%に上がる。"] },
  { name: "キン肉マンゼブラ", aliases: ["キン肉マンゼブラ", "ゼブラ", "パワフルマン", "Kinnikuman Zebra", "Zebra"], epithet: "技巧の王子", classId: "knight", elementId: "battle", subElementId: "faker", hp: 185, atk: 37, spd: 30, form: "humanoid", species: "knmzebra", s1: ["マッスル・インフェルノ", 270, "battle"], d1: "マッスル・インフェルノで敵1体を打ち倒す。", s2: ["技巧の神の罠", 105, "faker"], d2: "技巧の神の罠で敵全体を遠距離から襲う。", ab: ["技巧の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "キン肉マンソルジャー", aliases: ["キン肉マンソルジャー", "キン肉アタル", "アタル", "Kinnikuman Soldier", "Soldier"], epithet: "残虐の王子", classId: "knight", elementId: "battle", subElementId: "dark", hp: 190, atk: 38, spd: 30, form: "humanoid", species: "knmsoldier", s1: ["アタル版マッスル・スパーク", 270, "battle"], d1: "アタル版マッスル・スパークで敵1体を打ち倒す。", s2: ["業火のクソ力", 110, "flame"], d2: "業火のクソ力で敵全体を遠距離から焼く。", ab: ["残虐の王子の昂り", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "キン肉マンビッグボディ", aliases: ["キン肉マンビッグボディ", "ビッグボディ", "ストロングマン", "Kinnikuman Big Body", "Big Body"], epithet: "強力の王子", classId: "knight", elementId: "battle", subElementId: "earth", hp: 195, atk: 37, spd: 24, form: "humanoid", species: "knmbigbody", s1: ["マッスル・クエイク", 270, "battle"], d1: "マッスル・クエイクで敵1体を打ち倒す。", s2: ["強力の神の拳", 105, "battle"], d2: "強力の神の拳で敵全体を遠距離から打つ。", ab: ["開拓者の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "キン肉マンマリポーサ", aliases: ["キン肉マンマリポーサ", "マリポーサ（キン肉マン）", "盗っ人ジョージ", "Mariposa (Kinnikuman)"], epithet: "飛翔の王子", classId: "assassin", elementId: "wind", subElementId: "lovely", hp: 180, atk: 35, spd: 34, form: "humanoid", species: "knmmariposa", s1: ["マリポーサ・フライト", 260, "wind"], d1: "マリポーサ・フライトで敵1体を打ち倒す。", s2: ["飛翔の神の舞", 105, "wind"], d2: "飛翔の神の舞で敵全体を遠距離から襲う。", ab: ["盗っ人の身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "マンモスマン", aliases: ["マンモスマン", "Mammothman"], epithet: "巨象の超人", classId: "monster", elementId: "battle", subElementId: "earth", hp: 190, atk: 38, spd: 22, form: "beast", species: "knmmammothman", s1: ["ノーズ・フェンシング", 270, "battle"], d1: "ノーズ・フェンシングで敵1体を打ち倒す。", s2: ["マンモスの突進", 110, "battle"], d2: "マンモスの突進で敵全体を遠距離から打つ。", ab: ["巨象の昂り", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "サタンクロス", aliases: ["サタンクロス", "サムソン・ティーチャー", "Satan Cross"], epithet: "十字架の超人", classId: "knight", elementId: "dark", subElementId: "battle", hp: 185, atk: 36, spd: 28, form: "humanoid", species: "knmsatancross", s1: ["サタンクロスの十字架", 260, "dark"], d1: "サタンクロスの十字架で敵1体を打ち倒す。", s2: ["師匠の十字架", 105, "dark"], d2: "師匠の十字架で敵全体を遠距離から打つ。", ab: ["十字架の反撃", "近距離攻撃を受けると、攻撃者の最大HPの1/8で反撃する。"] },
  { name: "プリズマン", aliases: ["プリズマン", "Prisman"], epithet: "監獄の超人", classId: "knight", elementId: "metal", subElementId: "dark", hp: 180, atk: 34, spd: 26, form: "humanoid", species: "knmprisman", s1: ["プリズマンの鉄格子", 250, "metal"], d1: "プリズマンの鉄格子で敵1体を打ち倒す。", s2: ["監獄の檻", 105, "metal"], d2: "監獄の檻で敵全体を遠距離から縛る。中確率で麻痺状態にする。", ab: ["監獄の守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "ジ・オメガマン", aliases: ["ジ・オメガマン", "ディクシア", "The Omega Man", "オメガマン"], epithet: "Ωの超人", classId: "knight", elementId: "dark", subElementId: "battle", hp: 190, atk: 38, spd: 30, form: "humanoid", species: "knmomegaman", s1: ["Ωカタストロフ・ドロップ", 270, "dark"], d1: "Ωカタストロフ・ドロップで敵1体を打ち倒す。", s2: ["オメガハンドの握撃", 110, "dark"], d2: "オメガハンドの握撃で敵全体を遠距離から潰す。", ab: ["オメガの急所", "クリティカル率が30%に上がる。"] },
  { name: "パルテノン", aliases: ["パルテノン", "Parthenon"], epithet: "神殿の超人", classId: "monster", elementId: "earth", subElementId: "light", hp: 185, atk: 35, spd: 24, form: "golem", species: "knmpartheon", s1: ["パルテノンの神殿", 250, "earth"], d1: "パルテノンの神殿で敵1体を押し潰す。", s2: ["石柱の崩落", 105, "earth"], d2: "石柱の崩落で敵全体を遠距離から襲う。", ab: ["神殿の守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "ザ・マンリキ", aliases: ["ザ・マンリキ", "The Manriki"], epithet: "万力の超人", classId: "monster", elementId: "metal", subElementId: "dark", hp: 180, atk: 34, spd: 26, form: "humanoid", species: "knmmanriki", s1: ["マンリキ・チョーク", 250, "metal"], d1: "マンリキ・チョークで敵1体を締め上げる。", s2: ["万力の締め付け", 105, "metal"], d2: "万力の締め付けで敵全体を遠距離から締め上げる。", ab: ["万力の吸収", "攻撃で与えたダメージの25%を吸収する。"] },
  { name: "モーターマン", aliases: ["モーターマン", "Motorman"], epithet: "エンジンの超人", classId: "monster", elementId: "metal", subElementId: "battle", hp: 175, atk: 33, spd: 32, form: "robot", species: "knmmotorman", s1: ["モーター・ドライバー", 250, "metal"], d1: "モーター・ドライバーで敵1体を打ち倒す。", s2: ["エンジンの爆走", 105, "metal"], d2: "エンジンの爆走で敵全体を遠距離から襲う。", ab: ["エンジンの疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "バイクマン", aliases: ["バイクマン", "Bikeman"], epithet: "二輪の超人", classId: "monster", elementId: "metal", subElementId: "battle", hp: 175, atk: 33, spd: 32, form: "robot", species: "knmbikeman", s1: ["バイク・クラッシュ", 250, "metal"], d1: "バイク・クラッシュで敵1体を打ち倒す。", s2: ["二輪の突撃", 105, "metal"], d2: "二輪の突撃で敵全体を遠距離から襲う。", ab: ["二輪の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "ザ・ホークマン", aliases: ["ザ・ホークマン", "The Hawkman"], epithet: "鷹の超人", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 170, atk: 33, spd: 34, form: "humanoid", species: "knmhawkman", s1: ["ホーク・ダイブ", 250, "wind"], d1: "ホーク・ダイブで敵1体を打ち倒す。", s2: ["鷹の急降下", 105, "wind"], d2: "鷹の急降下で敵全体を遠距離から襲う。", ab: ["鷹の先手", "常に先手を取って行動する。"] },
  { name: "ミスターVTR", aliases: ["ミスターVTR", "Mr. VTR"], epithet: "ビデオの超人", classId: "monster", elementId: "metal", subElementId: "dark", hp: 170, atk: 31, spd: 30, form: "robot", species: "knmmrvtr", s1: ["VTRの再生", 240, "metal"], d1: "VTRの再生で敵1体を遠距離から惑わす。", s2: ["ビデオの早送り", 105, "metal"], d2: "ビデオの早送りで敵全体を遠距離から襲う。", ab: ["ビデオの身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "ミキサー大帝", aliases: ["ミキサー大帝", "Mixer Taitei"], epithet: "攪拌の超人", classId: "monster", elementId: "metal", subElementId: "wind", hp: 175, atk: 32, spd: 26, form: "robot", species: "knmmixer", s1: ["ミキサー・ドライバー", 250, "metal"], d1: "ミキサー・ドライバーで敵1体を打ち倒す。", s2: ["攪拌の渦", 105, "metal"], d2: "攪拌の渦で敵全体を遠距離から巻き込む。中確率で混乱状態にする。", ab: ["攪拌の幻惑", "攻撃が命中すると、中確率で混乱状態にする。"] },
  { name: "キング・ザ・100トン", aliases: ["キング・ザ・100トン", "100トン", "King the 100 Ton"], epithet: "100トンの超人", classId: "monster", elementId: "metal", subElementId: "earth", hp: 195, atk: 37, spd: 18, form: "golem", species: "knmking100", s1: ["100トン・プレス", 270, "metal"], d1: "100トン・プレスで敵1体を押し潰す。", s2: ["100トンの重圧", 110, "metal"], d2: "100トンの重圧で敵全体を遠距離から潰す。", ab: ["100トンの守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "ペンチマン", aliases: ["ペンチマン", "Penchiman"], epithet: "ペンチの超人", classId: "monster", elementId: "metal", subElementId: "dark", hp: 170, atk: 31, spd: 28, form: "humanoid", species: "knmpinchman", s1: ["ペンチ・クラッシュ", 240, "metal"], d1: "ペンチ・クラッシュで敵1体を挟み潰す。", s2: ["鼻の挟み撃ち", 100, "metal"], d2: "鼻の挟み撃ちで敵全体を遠距離から襲う。", ab: ["鼻の急所", "クリティカル率が30%に上がる。"] },
  { name: "レオパルドン", aliases: ["レオパルドン", "Leopardon"], epithet: "豹の超人", classId: "monster", elementId: "wind", subElementId: "battle", hp: 175, atk: 34, spd: 32, form: "beast", species: "knmleopaldon", s1: ["レオパルド・クロー", 250, "wind"], d1: "レオパルド・クローで敵1体を引き裂く。", s2: ["豹の跳躍", 105, "wind"], d2: "豹の跳躍で敵全体を遠距離から襲う。", ab: ["豹の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "ゴーレムマン", aliases: ["ゴーレムマン", "Golemman"], epithet: "石の超人", classId: "monster", elementId: "earth", subElementId: "battle", hp: 190, atk: 35, spd: 20, form: "golem", species: "knmgolemman", s1: ["ゴーレム・パンチ", 260, "earth"], d1: "ゴーレム・パンチで敵1体を打ち倒す。", s2: ["石の体当たり", 105, "earth"], d2: "石の体当たりで敵全体を遠距離から打つ。", ab: ["石の守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "キャノン・ボーラー", aliases: ["キャノン・ボーラー", "Cannonballer"], epithet: "砲弾の超人", classId: "monster", elementId: "metal", subElementId: "flame", hp: 180, atk: 34, spd: 26, form: "robot", species: "knmcannon", s1: ["キャノン・ボールの直撃", 250, "metal"], d1: "キャノン・ボールの直撃で敵1体を遠距離から打つ。", s2: ["砲弾の乱射", 105, "metal"], d2: "砲弾の乱射で敵全体を遠距離から撃つ。", ab: ["砲弾の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "ネプチューンマン", aliases: ["ネプチューンマン", "喧嘩マン", "Neptuneman"], epithet: "喧嘩男", classId: "knight", elementId: "water", subElementId: "battle", hp: 185, atk: 37, spd: 30, form: "humanoid", species: "knmneptuneman", s1: ["喧嘩スペシャル", 270, "water"], d1: "喧嘩スペシャルで敵1体を打ち倒す。", s2: ["マスク狩り", 110, "water"], d2: "マスク狩りで敵全体を遠距離から襲う。", ab: ["喧嘩男の昂り", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "ネプチューン・キング", aliases: ["ネプチューン・キング", "ビッグ・ザ・武道", "Neptune King", "Big the Budo"], epithet: "完璧超人首領", classId: "knight", elementId: "water", subElementId: "dark", hp: 185, atk: 36, spd: 28, form: "humanoid", species: "knmneptunek", s1: ["ビッグ・ザ・武道の剣", 260, "water"], d1: "ビッグ・ザ・武道の剣で敵1体を斬る。", s2: ["完璧超人の教え", 105, "water"], d2: "完璧超人の教えで敵全体を遠距離から圧倒する。", ab: ["完璧超人首領の威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "スクリューキッド", aliases: ["スクリューキッド", "Screw Kid"], epithet: "ネジの完璧超人", classId: "monster", elementId: "metal", subElementId: "battle", hp: 175, atk: 33, spd: 28, form: "robot", species: "knmscrewkid", s1: ["スクリュー・ドライバー", 250, "metal"], d1: "スクリュー・ドライバーで敵1体を打ち倒す。", s2: ["ネジの乱舞", 105, "metal"], d2: "ネジの乱舞で敵全体を遠距離から斬る。", ab: ["ネジの執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "ケンダマン", aliases: ["ケンダマン", "Kendaman"], epithet: "剣玉の完璧超人", classId: "monster", elementId: "metal", subElementId: "battle", hp: 175, atk: 33, spd: 28, form: "humanoid", species: "knmkendaman", s1: ["ケンダマ・ドライバー", 250, "metal"], d1: "ケンダマ・ドライバーで敵1体を打ち倒す。", s2: ["剣玉の連撃", 105, "metal"], d2: "剣玉の連撃で敵全体を遠距離から打つ。", ab: ["剣玉の反撃", "近距離攻撃を受けると、攻撃者の最大HPの1/8で反撃する。"] },
  { name: "ザ・マン", aliases: ["ザ・マン", "ストロング・ザ・武道", "超人閻魔", "The Man", "Strong the Budo"], epithet: "完璧・零式", classId: "knight", elementId: "light", subElementId: "battle", hp: 195, atk: 39, spd: 32, form: "humanoid", species: "knmtheman", s1: ["千兵殲滅落とし", 280, "light"], d1: "千兵殲滅落としで敵1体を打ち倒す。", s2: ["超人閻魔の裁き", 110, "light"], d2: "超人閻魔の裁きで敵全体を遠距離から裁く。", ab: ["慈悲の神の加護", "健在な間、味方全体のこうげきが1.15倍になる。"] },
  { name: "サイコマン", aliases: ["サイコマン", "グリムリパー", "完璧・拾式", "Psychoman", "Grim Reaper"], epithet: "完璧・拾式", classId: "mage", elementId: "faker", subElementId: "dark", hp: 190, atk: 38, spd: 32, form: "humanoid", species: "knmpsychoman", s1: ["ファントム・キャノン", 280, "faker"], d1: "ファントム・キャノンで敵1体を打ち倒す。", s2: ["完幻の世界", 110, "faker"], d2: "完幻の世界で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["幻の精神", "状態異常を受けない。"] },
  { name: "ネメシス（キン肉マン）", aliases: ["ネメシス（キン肉マン）", "ネメシス", "キン肉サダハル", "Nemesis"], epithet: "完璧・無量大数軍", classId: "knight", elementId: "battle", subElementId: "dark", hp: 290, atk: 40, spd: 32, form: "humanoid", species: "knmnemesis", s1: ["ネメシスドライバー", 285, "battle"], d1: "ネメシスドライバーで敵1体を打ち倒す。", s2: ["完肉バトルシップシンク", 110, "battle"], d2: "完肉バトルシップシンクで敵全体を遠距離から襲う。", ab: ["完肉の誇り", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "ポーラマン", aliases: ["ポーラマン", "Polaman"], epithet: "北極熊の完璧超人", classId: "monster", elementId: "ice", subElementId: "battle", hp: 185, atk: 35, spd: 26, form: "beast", species: "knmpolarman", s1: ["ポーラ・ベアー・ドライバー", 250, "ice"], d1: "ポーラ・ベアー・ドライバーで敵1体を打ち倒す。", s2: ["北極の吹雪", 105, "ice"], d2: "北極の吹雪で敵全体を遠距離から襲う。中確率で凍結状態にする。", ab: ["北極熊の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "ジャック・チー", aliases: ["ジャック・チー", "Jak Chi"], epithet: "毒蛇の完璧超人", classId: "monster", elementId: "dark", subElementId: "earth", hp: 175, atk: 34, spd: 28, form: "humanoid", species: "knmjackchi", s1: ["ジャック・チーの毒牙", 250, "dark"], d1: "ジャック・チーの毒牙で敵1体を噛みつく。中確率で毒状態にする。", s2: ["毒蛇の群れ", 105, "dark"], d2: "毒蛇の群れで敵全体を遠距離から襲う。中確率で毒状態にする。", ab: ["毒蛇の毒", "攻撃が命中すると、中確率で毒状態にする。"] },
  { name: "マーベラス", aliases: ["マーベラス", "Marvellous"], epithet: "完昇の完璧超人", classId: "knight", elementId: "light", subElementId: "battle", hp: 175, atk: 34, spd: 30, form: "humanoid", species: "knmmarvellous", s1: ["マーベラス・ドライバー", 250, "light"], d1: "マーベラス・ドライバーで敵1体を打ち倒す。", s2: ["完昇の光", 105, "light"], d2: "完昇の光で敵全体を遠距離から打つ。", ab: ["完昇の先手", "常に先手を取って行動する。"] },
  { name: "ピークア・ブー", aliases: ["ピークア・ブー", "Peekaboo"], epithet: "成長する完璧超人", classId: "monster", elementId: "lovely", subElementId: "battle", hp: 170, atk: 31, spd: 28, form: "humanoid", species: "knmpeekaboo", s1: ["ピークア・ブーの急成長", 250, "lovely"], d1: "ピークア・ブーの急成長で敵1体を打つ。", s2: ["成長の爆発", 105, "lovely"], d2: "成長の爆発で敵全体を遠距離から打つ。", ab: ["急成長の再生", "ターン終了時に、最大HPの10%を回復する。"] },
  { name: "ターボメン", aliases: ["ターボメン", "Turbomen"], epithet: "鉄鋲の完璧超人", classId: "monster", elementId: "metal", subElementId: "battle", hp: 180, atk: 35, spd: 28, form: "robot", species: "knmturboman", s1: ["リボルバーフィン", 260, "metal"], d1: "リボルバーフィンで敵1体を斬る。", s2: ["鉄鋲の乱射", 105, "metal"], d2: "鉄鋲の乱射で敵全体を遠距離から襲う。", ab: ["鉄鋲の急所", "クリティカル率が30%に上がる。"] },
  { name: "クラッシュマン", aliases: ["クラッシュマン", "Crashman"], epithet: "完掌の完璧超人", classId: "knight", elementId: "battle", subElementId: "earth", hp: 180, atk: 35, spd: 26, form: "humanoid", species: "knmcrashman", s1: ["クラッシュ・パーム", 260, "battle"], d1: "クラッシュ・パームで敵1体を打ち倒す。", s2: ["完掌の衝撃波", 105, "battle"], d2: "完掌の衝撃波で敵全体を遠距離から打つ。", ab: ["完掌の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "マーリンマン", aliases: ["マーリンマン", "Marlinman"], epithet: "水中の完璧超人", classId: "monster", elementId: "water", subElementId: "battle", hp: 175, atk: 34, spd: 28, form: "beast", species: "knmmarlinman", s1: ["舵木通し", 250, "water"], d1: "舵木通しで敵1体を打ち倒す。", s2: ["水中の渦", 105, "water"], d2: "水中の渦で敵全体を遠距離から巻き込む。", ab: ["水中戦士の守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "ダルメシマン", aliases: ["ダルメシマン", "Dalmatian"], epithet: "猟犬の完璧超人", classId: "monster", elementId: "normal", subElementId: "battle", hp: 175, atk: 33, spd: 28, form: "beast", species: "knmdalmatiman", s1: ["ダルメシアンの噛みつき", 250, "normal"], d1: "ダルメシアンの噛みつきで敵1体に噛みつく。", s2: ["斑点の幻惑", 105, "normal"], d2: "斑点の幻惑で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["猟犬の守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "マックス・ラジアル", aliases: ["マックス・ラジアル", "Max Radial"], epithet: "完裂の完璧超人", classId: "monster", elementId: "metal", subElementId: "battle", hp: 180, atk: 35, spd: 28, form: "robot", species: "knmmaxradial", s1: ["完裂地獄", 260, "metal"], d1: "完裂地獄で敵1体を打ち倒す。", s2: ["タイヤの切り裂き", 105, "metal"], d2: "タイヤの切り裂きで敵全体を遠距離から斬る。", ab: ["完裂の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "シルバーマン", aliases: ["シルバーマン", "Silverman"], epithet: "完璧超人始祖", classId: "knight", elementId: "light", subElementId: "metal", hp: 195, atk: 39, spd: 30, form: "humanoid", species: "knmsilverman", s1: ["アロガント・スパーク", 280, "light"], d1: "アロガント・スパークで敵1体を打ち倒す。", s2: ["銀のダンベル", 110, "light"], d2: "銀のダンベルで敵全体を遠距離から打つ。", ab: ["開祖の加護", "健在な間、味方全体のこうげきが1.15倍になる。"] },
  { name: "ミラージュマン", aliases: ["ミラージュマン", "Mirageman"], epithet: "蜃気楼の始祖", classId: "mage", elementId: "light", subElementId: "faker", hp: 180, atk: 35, spd: 30, form: "humanoid", species: "knmmirageman", s1: ["ミラージュ・ドライバー", 260, "light"], d1: "ミラージュ・ドライバーで敵1体を打ち倒す。", s2: ["蜃気楼の幻", 105, "light"], d2: "蜃気楼の幻で敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["蜃気楼の影武者", "一度だけ、受ける攻撃のダメージを無効化する。"] },
  { name: "アビスマン", aliases: ["アビスマン", "Abyssman"], epithet: "深淵の始祖", classId: "mage", elementId: "flame", subElementId: "dark", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "knmabyssman", s1: ["アビス・ドライバー", 260, "flame"], d1: "アビス・ドライバーで敵1体を打ち倒す。", s2: ["深淵の炎", 105, "flame"], d2: "深淵の炎で敵全体を遠距離から焼く。中確率でやけど状態にする。", ab: ["深淵の灼熱", "攻撃が命中すると、中確率でやけど状態にする。"] },
  { name: "ペインマン", aliases: ["ペインマン", "Painman"], epithet: "痛みの始祖", classId: "knight", elementId: "wind", subElementId: "dark", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "knmpainman", s1: ["ペイン・ドライバー", 260, "wind"], d1: "ペイン・ドライバーで敵1体を打ち倒す。", s2: ["風の痛み", 105, "wind"], d2: "風の痛みで敵全体を遠距離から襲う。", ab: ["痛みの執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "ジャスティスマン", aliases: ["ジャスティスマン", "Justiceman"], epithet: "正義の始祖", classId: "knight", elementId: "light", subElementId: "battle", hp: 190, atk: 38, spd: 28, form: "humanoid", species: "knmjusticeman", s1: ["ジャッジメント・ペナルティ", 280, "light"], d1: "ジャッジメント・ペナルティで敵1体を打ち倒す。", s2: ["正義の裁き", 110, "light"], d2: "正義の裁きで敵全体を遠距離から裁く。", ab: ["正義の威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "ガンマン", aliases: ["ガンマン", "Gunman"], epithet: "大地の始祖", classId: "knight", elementId: "earth", subElementId: "battle", hp: 180, atk: 35, spd: 26, form: "humanoid", species: "knmganman", s1: ["エルクホルン・シザース", 260, "earth"], d1: "エルクホルン・シザースで敵1体を打ち倒す。", s2: ["大地の角", 105, "earth"], d2: "大地の角で敵全体を遠距離から打つ。", ab: ["土の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "シングマン", aliases: ["シングマン", "Singman"], epithet: "星の始祖", classId: "assassin", elementId: "light", subElementId: "wind", hp: 175, atk: 34, spd: 32, form: "humanoid", species: "knmthingman", s1: ["シングマン・ドライバー", 260, "light"], d1: "シングマン・ドライバーで敵1体を打ち倒す。", s2: ["星の輝き", 105, "light"], d2: "星の輝きで敵全体を遠距離から打つ。", ab: ["星の身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "カラスマン", aliases: ["カラスマン", "Karasuman"], epithet: "闇烏の始祖", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 180, atk: 35, spd: 32, form: "humanoid", species: "knmcrowman", s1: ["カラス・ドライバー", 260, "dark"], d1: "カラス・ドライバーで敵1体を打ち倒す。", s2: ["闇烏の羽ばたき", 105, "dark"], d2: "闇烏の羽ばたきで敵全体を遠距離から襲う。中確率で恐怖状態にする。", ab: ["闇烏の影武者", "一度だけ、受ける攻撃のダメージを無効化する。"] },
  { name: "オメガマン・アリステラ", aliases: ["オメガマン・アリステラ", "アリステラ", "Omega Man Aristera", "Ωの者"], epithet: "Ωの民の右腕", classId: "knight", elementId: "dark", subElementId: "battle", hp: 185, atk: 37, spd: 30, form: "humanoid", species: "knmaristera", s1: ["Ωハルマゲドン・アベンジャー", 280, "dark"], d1: "Ωハルマゲドン・アベンジャーで敵1体を打ち倒す。", s2: ["アリステラの鉄腕", 110, "dark"], d2: "アリステラの鉄腕で敵全体を遠距離から潰す。", ab: ["左の者の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "ヘイルマン", aliases: ["ヘイルマン", "Hailman"], epithet: "氷上の惨殺者", classId: "monster", elementId: "ice", subElementId: "dark", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "knmhailman", s1: ["ヘイル・ドライバー", 260, "ice"], d1: "ヘイル・ドライバーで敵1体を打ち倒す。", s2: ["氷上の惨殺", 105, "ice"], d2: "氷上の惨殺で敵全体を遠距離から襲う。中確率で凍結状態にする。", ab: ["氷上の急所", "クリティカル率が30%に上がる。"] },
  { name: "パイレートマン", aliases: ["パイレートマン", "Pirateman"], epithet: "海賊の超人", classId: "knight", elementId: "water", subElementId: "dark", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "knmpirateman", s1: ["パイレーツ・ドライバー", 260, "water"], d1: "パイレーツ・ドライバーで敵1体を打ち倒す。", s2: ["海賊の略奪", 105, "water"], d2: "海賊の略奪で敵全体を遠距離から襲う。", ab: ["海賊の吸収", "攻撃で与えたダメージの25%を吸収する。"] },
  { name: "ギヤマスター", aliases: ["ギヤマスター", "Gear Master"], epithet: "歯車の超人", classId: "monster", elementId: "metal", subElementId: "battle", hp: 180, atk: 34, spd: 26, form: "robot", species: "knmgearmaster", s1: ["ギヤ・クラッシュ", 260, "metal"], d1: "ギヤ・クラッシュで敵1体を打ち倒す。", s2: ["歯車の噛み合い", 105, "metal"], d2: "歯車の噛み合いと共に、敵全体を遠距離から圧し潰す。", ab: ["歯車の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "マリキータマン", aliases: ["マリキータマン", "Mariquita Man"], epithet: "天道虫の超人", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 175, atk: 33, spd: 28, form: "humanoid", species: "knmmariquitaman", s1: ["マリキータ・ドライバー", 260, "lovely"], d1: "マリキータ・ドライバーで敵1体を打ち倒す。", s2: ["天道虫の羽根", 105, "lovely"], d2: "天道虫の羽根で敵全体を遠距離から襲う。", ab: ["天道虫の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] },
  { name: "ルナイト", aliases: ["ルナイト", "Lunite"], epithet: "鉄狼の超人", classId: "monster", elementId: "metal", subElementId: "dark", hp: 175, atk: 34, spd: 32, form: "beast", species: "knmlunaight", s1: ["ルナイト・ドライバー", 260, "metal"], d1: "ルナイト・ドライバーで敵1体を打ち倒す。", s2: ["鉄狼の牙", 105, "metal"], d2: "鉄狼の牙で敵全体を遠距離から噛みつく。", ab: ["鉄狼の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "ザ・コンステレーション", aliases: ["ザ・コンステレーション", "The Constellation"], epithet: "星座の超人", classId: "mage", elementId: "light", subElementId: "dark", hp: 175, atk: 33, spd: 28, form: "humanoid", species: "knmconstellation", s1: ["コンステレーション・ドライバー", 250, "light"], d1: "コンステレーション・ドライバーで敵1体を打ち倒す。", s2: ["星座の輝き", 105, "light"], d2: "星座の輝きで敵全体を遠距離から打つ。", ab: ["星座の急所", "クリティカル率が30%に上がる。"] },
  { name: "ゲッパーランド", aliases: ["ゲッパーランド", "Gepparland"], epithet: "月面の超人", classId: "monster", elementId: "earth", subElementId: "dark", hp: 175, atk: 33, spd: 26, form: "humanoid", species: "knmgeppaland", s1: ["ゲッパー・ドライバー", 250, "earth"], d1: "ゲッパー・ドライバーで敵1体を打ち倒す。", s2: ["月面のクレーター", 105, "earth"], d2: "月面のクレーターで敵全体を遠距離から打つ。", ab: ["月面の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "メルトダウン", aliases: ["メルトダウン", "Meltdown"], epithet: "溶融の超人", classId: "monster", elementId: "flame", subElementId: "dark", hp: 180, atk: 34, spd: 26, form: "golem", species: "knmmeltdown", s1: ["メルトダウン・ドライバー", 250, "flame"], d1: "メルトダウン・ドライバーで敵1体を打ち倒す。", s2: ["溶融の熱波", 105, "flame"], d2: "溶融の熱波で敵全体を遠距離から焼く。中確率でやけど状態にする。", ab: ["溶融の灼熱", "攻撃が命中すると、中確率でやけど状態にする。"] },
  { name: "ザ・タトゥーマン", aliases: ["ザ・タトゥーマン", "The Tattoo Man"], epithet: "刺青の超人", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 175, atk: 33, spd: 28, form: "humanoid", species: "knmtattooman", s1: ["タトゥー・ドライバー", 250, "dark"], d1: "タトゥー・ドライバーで敵1体を打ち倒す。", s2: ["刺青の呪い", 105, "dark"], d2: "刺青の呪いで敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["刺青の幻惑", "攻撃が命中すると、中確率で混乱状態にする。"] },
  { name: "ボルトマン", aliases: ["ボルトマン", "Voltman"], epithet: "電圧の超人", classId: "monster", elementId: "thunder", subElementId: "dark", hp: 180, atk: 34, spd: 28, form: "robot", species: "knmvoltman", s1: ["ボルト・ドライバー", 250, "thunder"], d1: "ボルト・ドライバーで敵1体を打ち倒す。", s2: ["電圧の放電", 105, "thunder"], d2: "電圧の放電で敵全体を遠距離から襲う。中確率で麻痺状態にする。", ab: ["電圧の急所", "クリティカル率が30%に上がる。"] },
  { name: "スカル・ボーズ", aliases: ["スカル・ボーズ", "Skull Boze"], epithet: "残虐超人の針ネズミ", classId: "monster", elementId: "dark", subElementId: "metal", hp: 175, atk: 33, spd: 26, form: "humanoid", species: "knmskullbow", s1: ["針ネズミ殺法", 250, "dark"], d1: "針ネズミ殺法で敵1体を打ち倒す。中確率で毒状態にする。", s2: ["フライング・ニードロップ", 105, "dark"], d2: "フライング・ニードロップで敵全体を遠距離から襲う。中確率で毒状態にする。", ab: ["針の毒", "攻撃が命中すると、中確率で毒状態にする。"] },
  { name: "デビル・マジシャン", aliases: ["デビル・マジシャン", "Devil Magician"], epithet: "手品師の残虐超人", classId: "mage", elementId: "faker", subElementId: "dark", hp: 170, atk: 31, spd: 30, form: "humanoid", species: "knmdevilmagician", s1: ["トランプの凶器", 240, "faker"], d1: "トランプの凶器で敵1体を遠距離から斬る。", s2: ["死のイリュージョン", 105, "faker"], d2: "死のイリュージョンで敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["手品師の身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "ダイナマイトパイパー", aliases: ["ダイナマイトパイパー", "Dynamite Piper"], epithet: "爆発の残虐超人", classId: "monster", elementId: "flame", subElementId: "dark", hp: 175, atk: 33, spd: 26, form: "humanoid", species: "knmdynamite", s1: ["ダイナマイト・パイプ", 250, "flame"], d1: "ダイナマイト・パイプで敵1体を打ち倒す。", s2: ["爆発の煙幕", 105, "flame"], d2: "爆発の煙幕で敵全体を遠距離から巻き込む。", ab: ["爆発の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "ビューティー・ローデス", aliases: ["ビューティー・ローデス", "Beauty Rhodes"], epithet: "美しき重量ファイター", classId: "knight", elementId: "battle", subElementId: "lovely", hp: 180, atk: 34, spd: 24, form: "humanoid", species: "knmrodes", s1: ["エルボー・ドロップ", 250, "battle"], d1: "エルボー・ドロップで敵1体を打ち倒す。", s2: ["美しきエルボーの連打", 105, "battle"], d2: "美しきエルボーの連打で敵全体を遠距離から打つ。", ab: ["重量ファイターの巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "キン骨マン", aliases: ["キン骨マン", "キンコツマン", "Kinkotsuman"], epithet: "骨のダメ超人", classId: "monster", elementId: "earth", subElementId: "dark", hp: 165, atk: 30, spd: 26, form: "humanoid", species: "knmkinkotsu", s1: ["キン骨・ドライバー", 240, "earth"], d1: "キン骨・ドライバーで敵1体を打ち倒す。", s2: ["骨の投げつけ", 105, "earth"], d2: "骨の投げつけで敵全体を遠距離から襲う。", ab: ["骨の反撃", "近距離攻撃を受けると、攻撃者の最大HPの1/8で反撃する。"] },
  { name: "イワオ", aliases: ["イワオ", "Iwao"], epithet: "キン骨マンの子分", classId: "monster", elementId: "earth", subElementId: "dark", hp: 150, atk: 25, spd: 24, form: "humanoid", species: "knmiwao", s1: ["子分の体当たり", 220, "earth"], d1: "子分の体当たりで敵1体を打つ。", s2: ["キン骨マンへの忠誠", 100, "earth"], d2: "キン骨マンへの忠誠で敵全体を遠距離から襲う。", ab: ["子分の絆", "味方全員が健在な間、こうげきが1.2倍になる。"] },
  { name: "アブドーラ", aliases: ["アブドーラ", "Abdullah"], epithet: "怪獣", classId: "monster", elementId: "earth", subElementId: "battle", hp: 170, atk: 32, spd: 24, form: "beast", species: "knmabdullah", s1: ["怪獣の爪", 240, "earth"], d1: "怪獣の爪で敵1体を切り裂く。", s2: ["怪獣の雄叫び", 105, "earth"], d2: "怪獣の雄叫びで敵全体を遠距離から怯えさせる。", ab: ["怪獣の執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "ナチグロン", aliases: ["ナチグロン", "Nachigron"], epithet: "小さな怪獣", classId: "monster", elementId: "earth", subElementId: "battle", hp: 155, atk: 26, spd: 28, form: "beast", species: "knmnachiguron", s1: ["ナチグロンの噛みつき", 230, "earth"], d1: "ナチグロンの噛みつきで敵1体に噛みつく。", s2: ["小さな怪獣の突進", 100, "earth"], d2: "小さな怪獣の突進で敵全体を遠距離から襲う。", ab: ["小さな怪獣の身捌き", "攻撃を25%の確率で回避する。"] }
];
export var KNM_SPLR_NAMES = new Set(["キン肉マン", "悪魔将軍", "ネメシス"]);
export function generateKnmBatchCard(name) {
  const def = KNM_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return KNM_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of KNM_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var MCD_DEFS = [
  { name: "ロナルド・マクドナルド", aliases: ["ロナルド・マクドナルド", "ドナルド・マクドナルド", "Ronald McDonald", "Ronald", "ロナルド", "ランランルー"], epithet: "マクドナルドランドの顔", classId: "knight", elementId: "brave", subElementId: "light", hp: 300, atk: 40, spd: 32, form: "humanoid", species: "mdnronald", s1: ["ランランルーのマジック", 285, "brave"], d1: "ランランルーのかけ声と共にマジックで敵1体を打つ。", s2: ["マジックバッグの蘇生", 0, "light"], d2: "マジックバッグから飛び出す手品で倒れた味方1人を蘇生する。クールタイム3ターン。", ab: ["マクドナルドランドの顔", "健在な間、味方全体のこうげきが1.15倍になる。"] },
  { name: "グリマス", aliases: ["グリマス", "Grimace", "イーブル・グリマス", "Evil Grimace"], epithet: "紫の味覚芽", classId: "monster", elementId: "lovely", subElementId: "dark", hp: 290, atk: 39, spd: 26, form: "beast", species: "mdngrimace", s1: ["グリマスシェイクの一撃", 285, "lovely"], d1: "大好きなシェイクを振り回して敵1体を打つ。", s2: ["シェイクの波", 110, "lovely"], d2: "シェイクの波で敵全体を遠距離から打つ。中確率で混乱状態にする。", ab: ["味覚芽の再起", "倒れても、1度だけHP1で復活する。"] },
  { name: "ハンバーグラー", aliases: ["ハンバーグラー", "Hamburglar", "ハミルトン・B・アーグラー", "Hamilton B. Urglar"], epithet: "ハンバーガー怪盗", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 280, atk: 40, spd: 34, form: "humanoid", species: "mdnhamburglar", s1: ["ロブル・ロブルの強奪", 285, "dark"], d1: "ロブルロブルと言いながら敵1体のハンバーガーを奪い取る。与えたダメージの半分を吸収する。", s2: ["ハンバーガー強奪作戦", 110, "dark"], d2: "敵全体のハンバーガーを遠距離から奪い去る。", ab: ["怪盗の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "バーディ", aliases: ["バーディ", "バーディ・ザ・アーリー・バード", "Birdie the Early Bird", "Birdie"], epithet: "早起きの鳥", classId: "ranger", elementId: "lovely", subElementId: "wind", hp: 175, atk: 32, spd: 36, form: "beast", species: "mdnbirdie", s1: ["早起きのついばみ", 240, "lovely"], d1: "早起きの鳥のついばみで敵1体を遠距離からつつく。", s2: ["朝食の応援", 110, "lovely"], d2: "朝食の応援で味方全員のHPを回復する。", ab: ["早起きの癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "メイヤー・マクチーズ", aliases: ["メイヤー・マクチーズ", "メイヤーチーズマック", "Mayor McCheese"], epithet: "マクドナルドランドの市長", classId: "trainer", elementId: "brave", subElementId: "metal", hp: 180, atk: 32, spd: 24, form: "humanoid", species: "mdnmayor", s1: ["市長の説教", 240, "brave"], d1: "市長の説教で敵1体を諭す。", s2: ["市長の号令", 105, "brave"], d2: "市長の号令で敵全体を遠距離から圧倒する。", ab: ["市長の威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "オフィサー・ビッグマック", aliases: ["オフィサー・ビッグマック", "ビッグマックポリス", "Officer Big Mac"], epithet: "マクドナルドランドの巡査", classId: "knight", elementId: "metal", subElementId: "battle", hp: 185, atk: 34, spd: 26, form: "humanoid", species: "mdnbigmac", s1: ["ビッグマックの逮捕", 250, "metal"], d1: "ビッグマックの逮捕で敵1体を取り押さえる。", s2: ["巡回パトロール", 105, "metal"], d2: "巡回パトロールで敵全体を遠距離から追い詰める。", ab: ["巡査の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "プロフェッサー", aliases: ["プロフェッサー", "The Professor", "Professor", "マッド・プロフェッサー"], epithet: "マクドナルドランドの発明家", classId: "mage", elementId: "metal", subElementId: "faker", hp: 170, atk: 31, spd: 26, form: "humanoid", species: "mdnprofessor", s1: ["発明品の暴走", 250, "metal"], d1: "発明品の暴走で敵1体を遠距離から襲う。中確率で混乱状態にする。", s2: ["ディップ・オ・マチック", 105, "metal"], d2: "ソースに沈める発明品で敵全体を遠距離から襲う。", ab: ["発明家の再生", "ターン終了時に、最大HPの10%を回復する。"] },
  { name: "フライキッズ", aliases: ["フライキッズ", "フライガイズ", "Fry Kids", "Fry Guys", "ゴブリンズ", "Gobblins", "フライガールズ", "フライフレンズ"], epithet: "ポテトを狙うポンポン", classId: "monster", elementId: "flame", subElementId: "normal", hp: 170, atk: 32, spd: 32, form: "beast", species: "mdnfrykids", s1: ["ポテト強奪", 240, "flame"], d1: "熱々のポテトを奪い取る勢いで敵1体を襲う。中確率でやけど状態にする。", s2: ["ポンポンの群れ", 105, "flame"], d2: "ポンポンの群れで敵全体を遠距離から囲む。中確率で幻状態にする。", ab: ["ポテト泥棒の身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "キャプテン・クルック", aliases: ["キャプテン・クルック", "Captain Crook", "ザ・キャプテン", "The Captain"], epithet: "フィレオフィッシュの海賊", classId: "knight", elementId: "water", subElementId: "dark", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "mdncaptain", s1: ["フィレオフィッシュ強奪", 260, "water"], d1: "フィレオフィッシュを奪う一撃で敵1体を斬る。", s2: ["S.S.フィレオフィッシュ号の砲撃", 105, "water"], d2: "S.S.フィレオフィッシュ号の砲撃で敵全体を遠距離から打つ。", ab: ["海賊の急所", "クリティカル率が30%に上がる。"] },
  { name: "ハッピー", aliases: ["ハッピー", "Happy", "ハッピーミールボックス"], epithet: "ハッピーミールの笑顔", classId: "monster", elementId: "lovely", subElementId: "light", hp: 170, atk: 30, spd: 30, form: "golem", species: "mdnhappy", s1: ["ハッピーのスマイル", 240, "lovely"], d1: "ハッピーのスマイルで敵1体を打つ。中確率で混乱状態にする。", s2: ["ハッピーシティの応援", 150, "lovely"], d2: "ハッピーシティの応援で味方1人のHPを回復する。", ab: ["ハッピーの癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "マック・トゥナイト", aliases: ["マック・トゥナイト", "Mac Tonight", "Moon Man", "ムーンマン"], epithet: "月夜のピアニスト", classId: "mage", elementId: "dark", subElementId: "thunder", hp: 175, atk: 33, spd: 30, form: "humanoid", species: "mdnmactonight", s1: ["マック・ザ・ナイフ", 260, "dark"], d1: "月夜のピアノと共に敵1体を遠距離から斬る。", s2: ["月夜のジャズ", 105, "dark"], d2: "月夜のジャズで敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["月夜の先手", "常に先手を取って行動する。"] },
  { name: "スピーディー", aliases: ["スピーディー", "スピーディ", "Speedee"], epithet: "初代マスコット", classId: "trainer", elementId: "flame", subElementId: "normal", hp: 160, atk: 30, spd: 38, form: "humanoid", species: "mdnspeedee", s1: ["スピーディー・デリバリー", 240, "flame"], d1: "初代マスコットの素早い配達で敵1体を遠距離から打つ。", s2: ["ハンバーガーヘッドの突進", 105, "flame"], d2: "ハンバーガーの頭で敵全体を遠距離から突き進む。", ab: ["初代マスコットの疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "マックナゲット・バディーズ", aliases: ["マックナゲット・バディーズ", "McNugget Buddies", "マックナゲットバディーズ"], epithet: "チキンマックナゲットの仲間たち", classId: "monster", elementId: "flame", subElementId: "lovely", hp: 175, atk: 33, spd: 30, form: "beast", species: "mdnnuggets", s1: ["ナゲットの行進", 250, "flame"], d1: "ナゲットたちの行進で敵1体を押し潰す。", s2: ["コスチュームパレード", 105, "flame"], d2: "様々なコスチュームのパレードで敵全体を遠距離から惑わす。中確率で幻状態にする。", ab: ["バディーズの絆", "味方全員が健在な間、こうげきが1.2倍になる。"] },
  { name: "コズマック", aliases: ["コズマック", "CosMc"], epithet: "コズモクランドの宇宙人", classId: "mage", elementId: "dark", subElementId: "wind", hp: 175, atk: 33, spd: 32, form: "humanoid", species: "mdncosmc", s1: ["コズモクランドの交易", 250, "dark"], d1: "宇宙との交易で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["6本腕の収集", 105, "dark"], d2: "6本の腕で敵全体を遠距離から集める。中確率で麻痺状態にする。", ab: ["宇宙人の身捌き", "攻撃を25%の確率で回避する。"] },
  { name: "アンクル・オグリマシー", aliases: ["アンクル・オグリマシー", "Uncle O'Grimacey", "グリマスのおじさん"], epithet: "グリマスのおじさん", classId: "monster", elementId: "earth", subElementId: "lovely", hp: 180, atk: 33, spd: 24, form: "beast", species: "mdnuncle", s1: ["シャムロックシェイクの一撃", 250, "lovely"], d1: "シャムロックシェイクで敵1体を打つ。", s2: ["聖パトリックの祝福", 150, "lovely"], d2: "聖パトリックの祝福で味方1人のHPを回復する。", ab: ["おじさんの守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "バーニス", aliases: ["バーニス", "Bernice", "バーニー"], epithet: "何でも食べる生き物", classId: "monster", elementId: "horror", subElementId: "faker", hp: 170, atk: 32, spd: 26, form: "beast", species: "mdnbernice", s1: ["何でも食べる口", 250, "horror"], d1: "何でも食べる口で敵1体を喰らい、与えたダメージの半分を吸収する。中確率で毒状態にする。", s2: ["台本の丸呑み", 105, "horror"], d2: "台本まで丸呑みにする勢いで敵全体を遠距離から襲う。中確率で毒状態にする。", ab: ["怪物の吸収", "攻撃で与えたダメージの25%を吸収する。"] },
  { name: "サンデー", aliases: ["サンデー", "Sundae"], epithet: "ロナルドの愛犬", classId: "monster", elementId: "lovely", subElementId: "normal", hp: 150, atk: 28, spd: 34, form: "beast", species: "mdnsundae", s1: ["悲観的な犬の噛みつき", 220, "lovely"], d1: "悲観的な犬の噛みつきで敵1体を襲う。", s2: ["わんわんの遠吠え", 100, "lovely"], d2: "わんわんの遠吠えで敵全体を遠距離から怯えさせる。中確率で恐怖状態にする。", ab: ["犬の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "アイアム・ハングリー", aliases: ["アイアム・ハングリー", "Iam Hungry", "I Am Hungry", "アイアムハングリー"], epithet: "おやつ副社長", classId: "monster", elementId: "creepy", subElementId: "flame", hp: 175, atk: 34, spd: 30, form: "beast", species: "mdnhungry", s1: ["おやつ副社長の大食い", 260, "creepy"], d1: "おやつ副社長の大食いで敵1体を喰らう。", s2: ["緑のモジャモジャの突撃", 105, "creepy"], d2: "緑のモジャモジャの突撃で敵全体を遠距離から襲う。中確率で恐怖状態にする。", ab: ["大食いの執念", "攻撃を受けるたび、執念でこうげき段階が1上がる（最大+3）。"] },
  { name: "マイク・ザ・マイクロフォン", aliases: ["マイク・ザ・マイクロフォン", "Mike the Microphone"], epithet: "歌うマイク", classId: "mage", elementId: "metal", subElementId: "normal", hp: 160, atk: 29, spd: 28, form: "humanoid", species: "mdnmike", s1: ["マイクの歌声", 230, "metal"], d1: "マイクの歌声で敵1体を遠距離から惑わす。中確率で混乱状態にする。", s2: ["シリー・シングアロング", 105, "metal"], d2: "シリー・シングアロングで敵全体を遠距離から歌わせる。", ab: ["歌うマイクの加護", "健在な間、味方全体のこうげきが1.15倍になる。"] },
  { name: "ミリーおばさん", aliases: ["ミリーおばさん", "Aunt Millie", "ミリー"], epithet: "グリマスのおばさん", classId: "priest", elementId: "lovely", subElementId: "light", hp: 160, atk: 26, spd: 24, form: "humanoid", species: "mdnmillie", s1: ["おばさんの愛情", 200, "lovely"], d1: "おばさんの愛情で敵1体を遠距離から包む。", s2: ["おばさんの手料理", 150, "lovely"], d2: "おばさんの手料理で味方1人のHPを回復する。", ab: ["おばさんの癒し", "ターン終了時に、味方全員が最大HPの5%を回復する。"] },
  { name: "ティリーおばさん", aliases: ["ティリーおばさん", "Aunt Tillie", "ティリー"], epithet: "グリマスのおばさん", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 160, atk: 26, spd: 24, form: "humanoid", species: "mdntillie", s1: ["おばさんの小言", 200, "lovely"], d1: "おばさんの小言で敵1体を遠距離から諭す。", s2: ["おばさんの看病", 110, "lovely"], d2: "おばさんの看病で味方全員のHPを回復する。", ab: ["おばさんの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] },
  { name: "ハンバーガー・パッチ", aliases: ["ハンバーガー・パッチ", "Hamburger Patch", "ハンバーガーパッチ"], epithet: "ハンバーガーの畑", classId: "monster", elementId: "earth", subElementId: "lovely", hp: 185, atk: 33, spd: 20, form: "golem", species: "mdnpatch", s1: ["ハンバーガーの実り", 250, "earth"], d1: "畑で実ったハンバーガーで敵1体を打つ。", s2: ["目玉ハンバーガーの群れ", 105, "earth"], d2: "目玉のついたハンバーガーの群れで敵全体を遠距離から襲う。中確率で幻状態にする。", ab: ["畑の巨躯", "受けるダメージを常に20%軽減する。"] },
  { name: "ハッピーセットハンバーガー", aliases: ["ハッピーセットハンバーガー", "Happy Meal Hamburger", "ハッピーセットのハンバーガー"], epithet: "ハッピーセットの仲間", classId: "monster", elementId: "flame", subElementId: "lovely", hp: 165, atk: 31, spd: 28, form: "beast", species: "mdnburger", s1: ["ハンバーガーのスマイル", 240, "flame"], d1: "ハンバーガーのスマイルで敵1体を打つ。", s2: ["ハッピーセットの行進", 100, "flame"], d2: "ハッピーセットの行進で敵全体を遠距離から襲う。", ab: ["ハンバーガーの意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "ハッピーセットフライ", aliases: ["ハッピーセットフライ", "Happy Meal Fries", "ハッピーセットのフライ"], epithet: "ハッピーセットの仲間", classId: "monster", elementId: "flame", subElementId: "wind", hp: 165, atk: 31, spd: 32, form: "beast", species: "mdnfries", s1: ["フライのつまみ食い", 240, "flame"], d1: "熱々のフライのつまみ食いで敵1体を遠距離から襲う。中確率でやけど状態にする。", s2: ["ポテトの山", 100, "flame"], d2: "ポテトの山で敵全体を遠距離から埋める。", ab: ["フライの疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "ハッピーセットドリンク", aliases: ["ハッピーセットドリンク", "Happy Meal Drink", "ハッピーセットのドリンク"], epithet: "ハッピーセットの仲間", classId: "monster", elementId: "water", subElementId: "ice", hp: 165, atk: 31, spd: 28, form: "beast", species: "mdndrink", s1: ["ドリンクのしぶき", 240, "water"], d1: "ドリンクのしぶきで敵1体を遠距離から濡らす。", s2: ["ストローの吸引", 100, "water"], d2: "ストローの吸引で敵全体を遠距離から吸い込む。", ab: ["冷たいドリンクの再生", "ターン終了時に、最大HPの10%を回復する。"] },
  { name: "カーウィン・フロスト", aliases: ["カーウィン・フロスト", "Kerwin Frost", "カーウィン"], epithet: "フロストウェイの市長", classId: "trainer", elementId: "lovely", subElementId: "dark", hp: 175, atk: 33, spd: 30, form: "humanoid", species: "mdnkerwin", s1: ["フロストウェイの芸術", 250, "lovely"], d1: "フロストウェイの芸術で敵1体を打つ。", s2: ["アートコレクションの展示", 105, "lovely"], d2: "アートコレクションの展示で敵全体を遠距離から魅せる。中確率で幻状態にする。", ab: ["フロストウェイ市長の加護", "健在な間、味方全体のこうげきが1.15倍になる。"] },
  { name: "ドン・バーニス", aliases: ["ドン・バーニス", "Don Bernice"], epithet: "フロストウェイのワイズスタイリスト", classId: "trainer", elementId: "lovely", subElementId: "faker", hp: 170, atk: 31, spd: 28, form: "humanoid", species: "mdndonbernice", s1: ["ワイズスタイリストの仕立て", 240, "lovely"], d1: "ワイズスタイリストの仕立てで敵1体を着飾る。", s2: ["ファッションの助言", 105, "lovely"], d2: "ファッションの助言で敵全体を遠距離から諭す。", ab: ["スタイリストの守り", "HPが半分以下になると、ぼうぎょが上がって受けるダメージが25%減る。"] },
  { name: "アップタウン・モー", aliases: ["アップタウン・モー", "Uptown Moe", "モー"], epithet: "フロストウェイのご近所ヒーロー", classId: "knight", elementId: "battle", subElementId: "wind", hp: 180, atk: 34, spd: 28, form: "humanoid", species: "mdnmoe", s1: ["ご近所ヒーローのパンチ", 250, "battle"], d1: "ご近所ヒーローのパンチで敵1体を打つ。", s2: ["激励スピーチ", 105, "battle"], d2: "激励スピーチで敵全体を遠距離から圧倒する。", ab: ["ご近所ヒーローの威圧", "威圧で敵全体の与えるダメージが10%下がる。"] },
  { name: "ワッフツ", aliases: ["ワッフツ", "Waffutu"], epithet: "ポジティブのプリンセス", classId: "priest", elementId: "lovely", subElementId: "light", hp: 165, atk: 29, spd: 30, form: "humanoid", species: "mdnwaffutu", s1: ["魔法の杖の一振り", 240, "lovely"], d1: "魔法の杖の一振りで敵1体を遠距離から打つ。", s2: ["ポジティブの魔法", 150, "lovely"], d2: "ポジティブの魔法で味方1人のHPを回復する。", ab: ["好奇心の再生", "ターン終了時に、最大HPの10%を回復する。"] },
  { name: "ブリック", aliases: ["ブリック", "BRRRICK"], epithet: "フロストウェイのクールガイ", classId: "ranger", elementId: "ice", subElementId: "thunder", hp: 175, atk: 33, spd: 32, form: "humanoid", species: "mdnbrick", s1: ["テクノなダジャレ", 250, "ice"], d1: "テクノなダジャレで敵1体を遠距離から凍らせる。中確率で凍結状態にする。", s2: ["クールな冒険", 105, "ice"], d2: "クールな冒険で敵全体を遠距離から襲う。中確率で凍結状態にする。", ab: ["クールガイの急所", "クリティカル率が30%に上がる。"] },
  { name: "ダーラ", aliases: ["ダーラ", "Darla"], epithet: "フロストウェイのドリーマー", classId: "ranger", elementId: "lovely", subElementId: "thunder", hp: 170, atk: 31, spd: 32, form: "humanoid", species: "mdndarla", s1: ["フロステットズの歌声", 250, "lovely"], d1: "フロステットズの歌声で敵1体を遠距離から魅了する。中確率で麻痺状態にする。", s2: ["夢追い人のステージ", 105, "lovely"], d2: "夢追い人のステージで敵全体を遠距離から魅了する。", ab: ["夢追い人の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。"] },
  { name: "ミック", aliases: ["ミック", "Mick"], epithet: "M.C.キッズの冒険者", classId: "trainer", elementId: "brave", subElementId: "wind", hp: 170, atk: 32, spd: 34, form: "humanoid", species: "mdnmick", s1: ["ゴールデンアーチの力", 250, "brave"], d1: "ゴールデンアーチの力で敵1体を打つ。", s2: ["M.C.キッズの冒険", 105, "brave"], d2: "M.C.キッズの冒険で敵全体を遠距離から駆け抜ける。", ab: ["冒険少年の意地", "HPが半分以下になると、こうげきが1.3倍になる。"] },
  { name: "マック", aliases: ["マック", "Mack"], epithet: "グローバル・グラディエーター", classId: "trainer", elementId: "brave", subElementId: "fire", hp: 170, atk: 32, spd: 34, form: "humanoid", species: "mdnmack", s1: ["グーシューター", 250, "water"], d1: "グーシューターのオレンジ色のグーで敵1体を遠距離から撃つ。", s2: ["環境を守る突撃", 105, "water"], d2: "環境を守る突撃で敵全体を遠距離から駆け抜ける。", ab: ["冒険少年の疾走", "HPが半分以下になると、すばやさが1.5倍になる。"] },
  { name: "いまだけダブチ食べ美", aliases: ["いまだけダブチ食べ美", "Imadakedabuchitabemi", "食べ美", "Tabemi", "いまだけ月見食べ美"], epithet: "いまだけダブチの宣伝隊長", classId: "trainer", elementId: "lovely", subElementId: "flame", hp: 170, atk: 31, spd: 32, form: "humanoid", species: "mdntabemi", s1: ["ダブチの宣伝ダンス", 250, "flame"], d1: "ダブチの宣伝ダンスで敵1体を打つ。", s2: ["ツインテールの旋風", 105, "flame"], d2: "ツインテールの旋風で敵全体を遠距離から巻き込む。", ab: ["宣伝隊長の昂り", "HPが1/3以下になると、こうげきが1.5倍になる。"] },
  { name: "サムライたまご食べ美", aliases: ["サムライたまご食べ美", "Samuraitamagotabemi", "サムライたまごたべみ", "サムライ食べ美"], epithet: "宣伝大将", classId: "swordsman", elementId: "battle", subElementId: "lovely", hp: 320, atk: 35, spd: 37, form: "humanoid", species: "mdnsamuraitabemi", s1: ["侍一閃", 200, "battle"], d1: "侍の一閃で敵1体を近距離から斬る。20%の確率で相手をすくみ状態にする。", s2: ["おいしく食べてね！", 100, "lovely"], d2: "おいしいサムライたまごで味方全体のHPを回復し、味方の状態異常を解除する。", ab: ["食べ美の宣伝大将", "登場時、味方全体のすばやさが1段階アップする。"] },
  { name: "アイ・マッケダ・ブチ・タエスケ", aliases: ["アイ・マッケダ・ブチ・タエスケ", "I Makkeda Buchi Taesuke", "タエスケ"], epithet: "食べ美の解説ハムスター", classId: "monster", elementId: "normal", subElementId: "lovely", hp: 150, atk: 27, spd: 30, form: "beast", species: "mdntaesuke", s1: ["スケッチブックの説明", 230, "normal"], d1: "スケッチブックの説明で敵1体を遠距離から諭す。中確率で混乱状態にする。", s2: ["ハムスターの丸呑み", 100, "normal"], d2: "ハムスターの丸呑みで敵全体を遠距離から襲う。", ab: ["ハムスターの身捌き", "攻撃を25%の確率で回避する。"] }
];
export var MCD_SPLR_NAMES = new Set(["ロナルド・マクドナルド", "グリマス", "ハンバーグラー"]);
export function generateMcdBatchCard(name) {
  const def = MCD_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  const card = extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
  return MCD_SPLR_NAMES.has(name) ? { ...card, rarity: "splr" } : card;
}
for (const def of MCD_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
export var MCD2_DEFS = [
  { name: "コーニー・マックナゲット", aliases: ["コーニー・マックナゲット", "Corny McNugget", "コーニー", "Corny"], epithet: "理髪店のバディ", classId: "trainer", elementId: "normal", subElementId: "lovely", hp: 175, atk: 33, spd: 30, form: "beast", species: "mdn2corny", s1: ["コーニーの理髪ハサミ", 250, "normal"], d1: "理髪店のハサミで敵1体を近距離から斬る。命中すると敵のこうげき段階が1下がる。", s2: ["麦わら帽子の旋風", 105, "normal"], d2: "麦わら帽子を投げ、敵全体を遠距離から襲う。命中すると敵のすばやさ段階が1下がる。", ab: ["開店の意気込み", "戦闘開始時、自分のこうげき段階が1上がる。"] },
  { name: "ファーストクラス・マックナゲット", aliases: ["ファーストクラス・マックナゲット", "First Class McNugget", "ファーストクラス", "First Class"], epithet: "郵便配達のバディ", classId: "ranger", elementId: "wind", subElementId: "normal", hp: 170, atk: 31, spd: 36, form: "beast", species: "mdn2firstclass", s1: ["速達の配達", 240, "wind"], d1: "速達の配達で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["郵便物の山", 105, "wind"], d2: "郵便物の山で敵全体を遠距離から埋める。命中すると敵のこうげき段階が1下がる。", ab: ["配達中の身軽さ", "遠距離技を30%の確率で回避する。"] },
  { name: "ドラマー・マックナゲット", aliases: ["ドラマー・マックナゲット", "Drummer McNugget", "ドラマー", "Drummer"], epithet: "太鼓のリズム", classId: "mage", elementId: "thunder", subElementId: "battle", hp: 175, atk: 33, spd: 32, form: "beast", species: "mdn2drummer", s1: ["ドラムの連打", 250, "thunder"], d1: "ドラムの連打で敵1体を近距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["リズムの行進", 105, "thunder"], d2: "リズムの行進で敵全体を遠距離から惑わす。中確率で混乱状態にする。", ab: ["ドラムのビート", "毎ラウンド開始時、自分のこうげき段階が1上がる（最大+3）。"] },
  { name: "サージ・マックナゲット", aliases: ["サージ・マックナゲット", "Sarge McNugget", "サージ", "Sarge"], epithet: "軍隊のバディ", classId: "knight", elementId: "battle", subElementId: "earth", hp: 185, atk: 36, spd: 24, form: "beast", species: "mdn2sarge", s1: ["軍隊の行進", 250, "battle"], d1: "軍隊の行進で敵1体を近距離から押し潰す。命中すると敵のすばやさ段階が1下がる。", s2: ["号令の一斉射撃", 105, "battle"], d2: "号令の一斉射撃で敵全体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", ab: ["軍人の反撃", "敵の近距離技を受けたとき、その敵のすばやさ段階が1下がる。"] },
  { name: "スパーキー・マックナゲット", aliases: ["スパーキー・マックナゲット", "Sparky McNugget", "スパーキー", "Sparky"], epithet: "消防士のバディ", classId: "knight", elementId: "flame", subElementId: "fire", hp: 180, atk: 35, spd: 28, form: "beast", species: "mdn2sparky", s1: ["消防士の斧の一撃", 250, "flame"], d1: "消防士の斧の一撃で敵1体を近距離から斬る。中確率でやけど状態にする。", s2: ["赤いヘルメットの突撃", 105, "flame"], d2: "赤いヘルメットの突撃で敵全体を遠距離から襲う。命中すると敵のすばやさ段階が1下がる。", ab: ["消防士の誇り", "自分のHPが満タンのとき、技の威力が1.3倍になる。"] },
  { name: "ロッカー・マックナゲット", aliases: ["ロッカー・マックナゲット", "Rocker McNugget", "ロッカー", "Rocker"], epithet: "ギターのバディ", classId: "assassin", elementId: "thunder", subElementId: "dark", hp: 175, atk: 34, spd: 34, form: "beast", species: "mdn2rocker", s1: ["ギターのシャウト", 250, "thunder"], d1: "ギターのシャウトで敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["ロックの嵐", 105, "thunder"], d2: "ロックの嵐で敵全体を遠距離から惑わす。中確率で麻痺状態にする。", ab: ["ロックの熱狂", "自分の技が命中したとき、与えたダメージの15%を味方全体に分配して回復する。"] },
  { name: "ボレー・マックナゲット", aliases: ["ボレー・マックナゲット", "Volley McNugget", "ボレー", "Volley"], epithet: "テニスのバディ", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 170, atk: 32, spd: 36, form: "beast", species: "mdn2volley", s1: ["テニスのスマッシュ", 240, "wind"], d1: "テニスのスマッシュで敵1体を近距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["ラケットの旋風", 105, "wind"], d2: "ラケットの旋風で敵全体を遠距離から巻き込む。命中すると敵のこうげき段階が1下がる。", ab: ["スポーツマンの意地", "敵の全体技を受けたとき、その敵のこうげき段階が1下がる。"] },
  { name: "ブーメラン・マックナゲット", aliases: ["ブーメラン・マックナゲット", "Boomerang McNugget"], epithet: "オーストラリアのバディ", classId: "ranger", elementId: "wind", subElementId: "earth", hp: 175, atk: 33, spd: 32, form: "beast", species: "mdn2boomerang", s1: ["ブーメランの投げ返し", 250, "wind"], d1: "ブーメランを投げ返し、敵1体を遠距離から打つ。命中すると敵のこうげき段階が1下がる。", s2: ["オーストラリアの風", 105, "wind"], d2: "オーストラリアの風で敵全体を遠距離から襲う。中確率で幻状態にする。", ab: ["ブーメランの執念", "敵を倒したとき、自分のHPを最大HPの20%回復する。"] },
  { name: "カウポーク・マックナゲット", aliases: ["カウポーク・マックナゲット", "Cowpoke McNugget", "カウポーク", "Cowpoke"], epithet: "荒野のバディ", classId: "knight", elementId: "earth", subElementId: "battle", hp: 180, atk: 35, spd: 26, form: "beast", species: "mdn2cowpoke", s1: ["カウボーイの投げ縄", 250, "earth"], d1: "カウボーイの投げ縄で敵1体を近距離から捕らえる。命中すると敵のすばやさ段階が1下がる。", s2: ["荒野の決闘", 105, "earth"], d2: "荒野の決闘で敵全体を遠距離から襲う。中確率で恐怖状態にする。", ab: ["荒野の根性", "自分が状態異常のとき、こうげきが1.3倍になる。"] },
  { name: "スノーケル・マックナゲット", aliases: ["スノーケル・マックナゲット", "Snorkel McNugget", "スノーケル", "Snorkel"], epithet: "海のバディ", classId: "ranger", elementId: "water", subElementId: "ice", hp: 170, atk: 32, spd: 34, form: "beast", species: "mdn2snorkel", s1: ["シュノーケルの潜水攻撃", 240, "water"], d1: "シュノーケルで潜り、敵1体を遠距離から襲う。命中すると敵のこうげき段階が1下がる。", s2: ["海の泡の波", 100, "water"], d2: "海の泡の波で敵全体を遠距離から包む。中確率で凍結状態にする。", ab: ["海の浄化", "毎ラウンド開始時、自分の状態異常を解除する。"] },
  { name: "カクタス・バディ", aliases: ["カクタス・バディ", "Cactus Buddy", "カクタス", "Cactus Buddy!"], epithet: "大人のハッピーミールの星", classId: "monster", elementId: "earth", subElementId: "lovely", hp: 180, atk: 33, spd: 28, form: "humanoid", species: "mdn2cactus", s1: ["カクタスのトゲ", 250, "earth"], d1: "カクタスのトゲで敵1体を近距離から刺す。中確率で毒状態にする。", s2: ["4つの目の睨み", 105, "earth"], d2: "4つの目で敵全体を遠距離から睨む。中確率で混乱状態にする。", ab: ["大人のハッピーミール", "戦闘開始時、味方全体に1回だけぼうぎょが大きく上がって受けるダメージを半減バリアを張る。"] },
  { name: "ティカ", aliases: ["ティカ", "Tika"], epithet: "マクドナルドランドの人間の友達", classId: "trainer", elementId: "lovely", subElementId: "light", hp: 165, atk: 29, spd: 32, form: "humanoid", species: "mdn2tika", s1: ["テディベアの応援", 230, "lovely"], d1: "テディベアの応援で敵1体を遠距離から打つ。命中すると敵のすばやさ段階が1下がる。", s2: ["紫のメガネの閃き", 150, "lovely"], d2: "紫のメガネの閃きで味方1人のHPを150回復する。", ab: ["人間の仲間の絆", "味方が倒れたとき、自分のこうげき段階が2上がる。"] }
];
export function generateMcd2BatchCard(name) {
  const def = MCD2_DEFS.find((d) => d.name === name);
  if (!def)
    return null;
  const pal = FF_PALETTES[def.elementId] ?? FF_PALETTES.normal;
  if (!pal)
    return null;
  return extraFixedCard(name, {
    epithet: def.epithet,
    classId: def.classId,
    elementId: def.elementId,
    subElementId: def.subElementId,
    hp: def.hp,
    atk: def.atk,
    spd: def.spd,
    form: def.form,
    species: def.species,
    skin: "#f2c79b",
    hair: pal.primary,
    primary: pal.primary,
    secondary: pal.secondary,
    accent: pal.accent,
    s1: def.s1,
    s2: def.s2,
    d1: def.d1,
    d2: def.d2,
    ab: def.ab
  });
}
for (const def of MCD2_DEFS) {
  for (const alias of def.aliases)
    ALIAS_CANONICAL[alias] = def.name;
}
