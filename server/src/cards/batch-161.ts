// @ts-nocheck
// バッチ161: pending絵4枚(羽場智博・井浦基子・谷惟之・河内亞也子)生成・登録+東方Project続き20枚(星熊勇儀〜堀川雷鼓。古明地さとり・古明地こいし・火焔猫燐・霊烏路空・封獣ぬえ・二ッ岩マミゾウは追加済みのため無視して繰り上げ)。「幻想郷の絆」を新規20枚に拡張。白蓮はNARUTO版、みこはさくらみこ等と衝突するため作品選択候補に追加し既存上書きなし。
// カードデータ（作品別ファイル。旧 generate.ts L24721-L24803）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ161: pending絵4枚(羽場智博・井浦基子・谷惟之・河内亞也子)生成・登録+東方Project続き20枚(星熊勇儀〜堀川雷鼓。古明地さとり・古明地こいし・火焔猫燐・霊烏路空・封獣ぬえ・二ッ岩マミゾウは追加済みのため無視して繰り上げ)。「幻想郷の絆」を新規20枚に拡張。白蓮はNARUTO版、みこはさくらみこ等と衝突するため作品選択候補に追加し既存上書きなし。
export const B161_0_NAMES = ["星熊勇儀", "ほしぐまゆうぎ", "ホシグマユウギ", "勇儀（東方Project）", "勇儀", "Yuugi Hoshiguma"];
export function b161_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "語られる怪力乱神", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 276, atk: 48, spd: 40, form: "humanoid", species: "thyuugi", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#ffffff", accent: "#d43a2a", s1: ["鬼符「怪力乱神」", 296, "battle"], d1: "怪力乱神の拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["旧都の酒宴嵐", 168, "earth"], d2: "旧都の酒宴の嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["怪力乱神を持つ程度の能力", "敵カードが全て健在の間、与ダメが30%アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_1_NAMES = ["ナズーリン", "なずーりん", "ナズーリン（東方Project）", "なずりん", "Nazrin"];
export function b161_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ダウザーの小さな大将", classId: "mage", elementId: "earth", subElementId: "metal", hp: 252, atk: 43, spd: 48, form: "humanoid", species: "thnazrin", skin: "#ffe3d0", hair: "#9aa5b8", primary: "#3a3a4e", secondary: "#ffffff", accent: "#d43a2a", s1: ["探符「レアメタルディテクター」", 272, "metal"], d1: "ダウジングの反応で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["財宝の嵐", 164, "earth"], d2: "集めた財宝の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["探し物を探し当てる程度の能力", "攻撃を回避されると、こうげきが3段階アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_2_NAMES = ["多々良小傘", "たたらこがさ", "タタラコガサ", "小傘（東方Project）", "小傘", "Kogasa Tatara"];
export function b161_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "愉快な忘れ傘", classId: "mage", elementId: "water", subElementId: "wind", hp: 254, atk: 43, spd: 46, form: "humanoid", species: "thkogasa", skin: "#ffe3d0", hair: "#3ec6d8", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7a4fd0", s1: ["傘符「一本足ピッチャー」", 274, "water"], d1: "唐傘お化けの傘で敵1体を近距離から打つ。30%の確率で相手を恐怖状態にする。", s2: ["雨符「置き傘の雨嵐」", 166, "wind"], d2: "忘れ傘の雨の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["人間を驚かす程度の能力", "状態異常になると、目の前の相手も同じ状態異常になる。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_3_NAMES = ["雲居一輪", "くもいいちりん", "クモイイチリン", "一輪（東方Project）", "一輪", "Ichirin Kumoi"];
export function b161_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "守り守られし大輪", classId: "mage", elementId: "wind", subElementId: "light", hp: 260, atk: 44, spd: 42, form: "humanoid", species: "thichirin", skin: "#ffe3d0", hair: "#7cc7ff", primary: "#2a4d9b", secondary: "#ffffff", accent: "#ff8fc7", s1: ["拳符「雲山の拳」", 282, "wind"], d1: "入道・雲山の巨大な雲の拳で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["大輪の回復", 160, "light"], d2: "味方全体のHPを回復する。", ab: ["入道を使う程度の能力", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_4_NAMES = ["村紗水蜜", "むらさみなみつ", "ムラサミナミツ", "水蜜（東方Project）", "水蜜", "Minamitsu Murasa"];
export function b161_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水難事故の念縛霊", classId: "fighter", elementId: "water", subElementId: "dark", hp: 264, atk: 46, spd: 44, form: "humanoid", species: "thmurasa", skin: "#ffe3d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#ffffff", s1: ["錨符「幽霊船の錨」", 288, "water"], d1: "聖輦船の錨で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["水難の嵐", 166, "dark"], d2: "水難事故の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["水難事故を引き起こす程度の能力", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_5_NAMES = ["寅丸星", "とらまるしょう", "トラマルショウ", "星（東方Project）", "星", "Shou Toramaru"];
export function b161_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "毘沙門天の弟子", classId: "fighter", elementId: "light", subElementId: "earth", hp: 268, atk: 46, spd: 43, form: "humanoid", species: "thshou", skin: "#ffe3d0", hair: "#f2d06b", primary: "#a83a2a", secondary: "#ffffff", accent: "#f4c92f", s1: ["宝符「毘沙門天の宝塔」", 290, "light"], d1: "宝塔の光で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["寅の咆哮嵐", 166, "earth"], d2: "虎の咆哮の嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["財宝が集まる程度の能力", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_6_NAMES = ["聖白蓮", "ひじりびゃくれん", "ヒジリビャクレン", "白蓮（東方Project）", "Byakuren Hijiri"];
export function b161_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "封印された大魔法使い", classId: "mage", elementId: "light", subElementId: "dark", hp: 274, atk: 47, spd: 41, form: "humanoid", species: "thbyakuren", skin: "#ffe3d0", hair: "#8a5a7a", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["超人「聖白蓮」", 294, "light"], d1: "大魔法使いの魔法で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["大魔法使いの祈り", 0, "light"], d2: "場を3ターンの間『天界』にする。天界では回復効果が1.5倍になる。使用後は2ターン休む。", ab: ["魔法を使う程度の能力", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_7_NAMES = ["姫海棠はたて", "ひめかいどうはたて", "ヒメカイドウハタテ", "はたて（東方Project）", "はたて", "Hatate Himekaidou"];
export function b161_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "今どきの念写記者", classId: "mage", elementId: "wind", subElementId: "psycho", hp: 254, atk: 43, spd: 49, form: "humanoid", species: "thhatate", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#ffffff", secondary: "#ffffff", accent: "#7a4fd0", s1: ["念写「花果子念報」", 276, "psycho"], d1: "念写した写真の圧で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["鴉天狗の羽嵐", 164, "wind"], d2: "鴉天狗の羽の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["念写をする程度の能力", "すべてのカードの攻撃は必ず命中する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_8_NAMES = ["秦こころ", "はたのこころ", "ハタノココロ", "こころ（東方Project）", "こころ", "Kokoro Hata"];
export function b161_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "表情豊かなポーカーフェイス", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 262, atk: 45, spd: 42, form: "humanoid", species: "thkokoro", skin: "#ffe3d0", hair: "#ff8fc7", primary: "#7cc7ff", secondary: "#ffffff", accent: "#d43a2a", s1: ["怒面「怒れる忌狼の面」", 286, "psycho"], d1: "怒りの面の感情で敵1体を遠距離から打つ。30%の確率で相手を激怒状態にする。", s2: ["六十六の面嵐", 168, "lovely"], d2: "六十六の面の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["感情を操る程度の能力", "恐怖状態の間、全ての能力が3段階アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_9_NAMES = ["霍青娥", "かくせいが", "カクセイガ", "青娥（東方Project）", "青娥", "Seiga Kaku"];
export function b161_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "壁抜けの邪仙", classId: "mage", elementId: "dark", subElementId: "faker", hp: 266, atk: 45, spd: 44, form: "humanoid", species: "thseiga", skin: "#ffe3d0", hair: "#2a6bd4", primary: "#7fd8b8", secondary: "#ffffff", accent: "#ffffff", s1: ["道符「壁抜けの簪」", 288, "dark"], d1: "壁を切り抜く簪で敵1体を近距離から打つ。20%の確率で相手を呪い状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["邪仙の霧嵐", 166, "faker"], d2: "邪仙の霧の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["壁をすり抜けられる程度の能力", "このカードは場の効果による影響を一切受けない。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_10_NAMES = ["宮古芳香", "みやこよしか", "ミヤコヨシカ", "芳香（東方Project）", "芳香", "Yoshika Miyako"];
export function b161_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忠実な死体", classId: "fighter", elementId: "dark", subElementId: "creepy", hp: 270, atk: 46, spd: 38, form: "humanoid", species: "thyoshika", skin: "#ffe3d0", hair: "#5a4a7a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["毒爪「キョンシーの怪力」", 290, "creepy"], d1: "痛みを感じない怪力で敵1体を近距離から打つ。30%の確率で相手を毒状態にする。", s2: ["死体の突進嵐", 164, "dark"], d2: "硬い体の突進の嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["何でも喰う程度の能力", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_11_NAMES = ["物部布都", "もののべのふと", "モノノベノフト", "布都（東方Project）", "布都", "Futo Mononobe"];
export function b161_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "古代日本の尸解仙", classId: "mage", elementId: "wind", subElementId: "flame", hp: 258, atk: 44, spd: 45, form: "humanoid", species: "thfuto", skin: "#ffe3d0", hair: "#c9c9d8", primary: "#ffffff", secondary: "#ffffff", accent: "#3a7a4a", s1: ["風水「物部布都の皿」", 280, "wind"], d1: "風水を操る皿の圧で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["炎の風水嵐", 166, "flame"], d2: "風水の炎の嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", ab: ["風水を操る程度の能力", "3ターン目まで、わざの威力が半減する。3ターン目からわざの威力が1.5倍になる。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_12_NAMES = ["豊聡耳神子", "とよさとみみのみこ", "トヨサトミミノミコ", "神子（東方Project）", "Miko Toyosatomimi"];
export function b161_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "道教を司る全ての聖人", classId: "mage", elementId: "light", subElementId: "brave", hp: 272, atk: 47, spd: 42, form: "humanoid", species: "thmiko", skin: "#ffe3d0", hair: "#d8b25a", primary: "#7a3ab0", secondary: "#ffffff", accent: "#d43a2a", s1: ["聖徳「十人の声」", 294, "light"], d1: "十人の欲望を聞く聖人の圧で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["聖人の光嵐", 168, "brave"], d2: "聖人の光の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["十人の話を同時に聞く程度の能力", "相手の攻撃力・威力アップ効果を無効化する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_13_NAMES = ["わかさぎ姫", "わかさぎひめ", "ワカサギヒメ", "わかさぎ姫（東方Project）", "Wakasagihime"];
export function b161_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "淡水に棲む人魚", classId: "mage", elementId: "water", subElementId: "lovely", hp: 252, atk: 42, spd: 40, form: "humanoid", species: "thwakasagihime", skin: "#ffe3d0", hair: "#2a4d9b", primary: "#3a9e8f", secondary: "#ffffff", accent: "#ffffff", s1: ["水符「霧の湖の歌声」", 270, "water"], d1: "人魚の歌声で敵1体を遠距離から打つ。30%の確率で相手を興奮状態にする。", s2: ["人魚の回復", 160, "lovely"], d2: "味方全体のHPを回復する。", ab: ["水中だと力が増す程度の能力", "毎ターン終了時、HPが50回復する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_14_NAMES = ["赤蛮奇", "せきばんき", "セキバンキ", "赤蛮奇（東方Project）", "Sekibanki"];
export function b161_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ろくろ首の怪奇", classId: "mage", elementId: "dark", subElementId: "horror", hp: 258, atk: 44, spd: 46, form: "humanoid", species: "thsekibanki", skin: "#ffe3d0", hair: "#d43a2a", primary: "#23232e", secondary: "#ffffff", accent: "#d43a2a", s1: ["飛頭「マルチプリケイティブヘッド」", 282, "horror"], d1: "分離した頭の群れで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["ろくろ首の嵐", 166, "dark"], d2: "飛ぶ頭の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["頭を飛ばせる程度の能力", "攻撃後に追加で1ダメージを与える。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_15_NAMES = ["今泉影狼", "いまいずみかげろう", "イマイズミカゲロウ", "影狼（東方Project）", "影狼", "Kagerou Imaizumi"];
export function b161_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竹林のルーガルー", classId: "fighter", elementId: "dark", subElementId: "battle", hp: 264, atk: 46, spd: 47, form: "humanoid", species: "thkagerou", skin: "#ffe3d0", hair: "#5a3a2a", primary: "#a83a2a", secondary: "#ffffff", accent: "#f4c92f", s1: ["狼符「スター・リング・パウンス」", 288, "battle"], d1: "狼の爪で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["満月の咆哮嵐", 166, "dark"], d2: "満月の咆哮の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["満月の夜に狼に変身する程度の能力", "弱点をつかれると、こうげきが最大までアップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_16_NAMES = ["九十九弁々", "つくもべんべん", "ツクモベンベン", "弁々（東方Project）", "弁々", "Benben Tsukumo"];
export function b161_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "古びた琵琶の付喪神", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 260, atk: 44, spd: 43, form: "humanoid", species: "thbenben", skin: "#ffe3d0", hair: "#3a2a4e", primary: "#23232e", secondary: "#ffffff", accent: "#d43a2a", s1: ["弦楽「琵琶の音色」", 282, "psycho"], d1: "光の弦の琵琶の音色で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["付喪神の演奏嵐", 166, "dark"], d2: "付喪神の演奏の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["自ら音を発して演奏できる程度の能力", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_17_NAMES = ["九十九八橋", "つくもやつはし", "ツクモヤツハシ", "八橋（東方Project）", "八橋", "Yatsuhashi Tsukumo"];
export function b161_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "古びた琴の付喪神", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 256, atk: 44, spd: 45, form: "humanoid", species: "thyatsuhashi", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#ff8fc7", secondary: "#ffffff", accent: "#d43a2a", s1: ["弦楽「琴の音色」", 278, "lovely"], d1: "七弦の琴の音色で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["琴の演奏嵐", 164, "psycho"], d2: "琴の演奏の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["自ら音を発して演奏できる程度の能力", "状態異常が治るとHPが最大HPの1/4回復する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_18_NAMES = ["少名針妙丸", "すくなしんみょうまる", "スクナシンミョウマル", "針妙丸（東方Project）", "針妙丸", "Shinmyoumaru Sukuna"];
export function b161_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "輝く針のリリパット", classId: "fighter", elementId: "brave", subElementId: "metal", hp: 250, atk: 43, spd: 48, form: "humanoid", species: "thshinmyoumaru", skin: "#ffe3d0", hair: "#7a4fd0", primary: "#d43a2a", secondary: "#ffffff", accent: "#ffffff", s1: ["小槌「打ち出の小槌」", 276, "brave"], d1: "打ち出の小槌の魔力で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["輝針城の逆転", 0, "metal"], d2: "場を3ターンの間『リバース』にする。リバースではすばやさの低い順に行動する。使用後は2ターン休む。", ab: ["打ち出の小槌を扱う程度の能力", "場がリバースになっていると、与ダメが30%アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_19_NAMES = ["堀川雷鼓", "ほりかわらいこ", "ホリカワライコ", "雷鼓（東方Project）", "雷鼓", "Raiko Horikawa"];
export function b161_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夢幻のパーカッショニスト", classId: "mage", elementId: "thunder", subElementId: "battle", hp: 266, atk: 46, spd: 46, form: "humanoid", species: "thraiko", skin: "#ffe3d0", hair: "#d43a2a", primary: "#ffffff", secondary: "#ffffff", accent: "#d43a2a", s1: ["太鼓「雷鼓のビート」", 290, "thunder"], d1: "和太鼓とドラムのビートで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["パーカッション嵐", 168, "battle"], d2: "パーカッションの嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["何でもリズムに乗らせる程度の能力", "攻撃後に追加で1ダメージを与える。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B161_CARDS: [string[], (name: string) => GeneratedCard][] = [[B161_0_NAMES, b161_0Card], [B161_1_NAMES, b161_1Card], [B161_2_NAMES, b161_2Card], [B161_3_NAMES, b161_3Card], [B161_4_NAMES, b161_4Card], [B161_5_NAMES, b161_5Card], [B161_6_NAMES, b161_6Card], [B161_7_NAMES, b161_7Card], [B161_8_NAMES, b161_8Card], [B161_9_NAMES, b161_9Card], [B161_10_NAMES, b161_10Card], [B161_11_NAMES, b161_11Card], [B161_12_NAMES, b161_12Card], [B161_13_NAMES, b161_13Card], [B161_14_NAMES, b161_14Card], [B161_15_NAMES, b161_15Card], [B161_16_NAMES, b161_16Card], [B161_17_NAMES, b161_17Card], [B161_18_NAMES, b161_18Card], [B161_19_NAMES, b161_19Card]];
export function batch161Card(name: string): GeneratedCard | null { for (const [names, make] of B161_CARDS) { if (names.includes(name)) return make(name); } return null; }
