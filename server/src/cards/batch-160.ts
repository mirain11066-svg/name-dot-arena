// @ts-nocheck
// バッチ160: 氷菓残り3枚(善名嘉代・山西みどり・羽場智博。糸魚川養子・陸山宗芳・沢木口美崎は追加済みのため無視)+東方Project17枚(ルーミア〜水橋パルスィ。既存の東方キャラは無視して繰り上げ。大妖精はゼルダ版が既存のため作品付き名で別カード化し裸名は作品選択候補)。新ギミック「幻想郷の絆」(+7%/体、既存東方全員に拡張)、「古典部の絆」を氷菓3枚に拡張。羽場智博は絵未生成pending(井浦基子・谷惟之・河内亞也子も継続pending)。
// カードデータ（作品別ファイル。旧 generate.ts L24638-L24720）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ160: 氷菓残り3枚(善名嘉代・山西みどり・羽場智博。糸魚川養子・陸山宗芳・沢木口美崎は追加済みのため無視)+東方Project17枚(ルーミア〜水橋パルスィ。既存の東方キャラは無視して繰り上げ。大妖精はゼルダ版が既存のため作品付き名で別カード化し裸名は作品選択候補)。新ギミック「幻想郷の絆」(+7%/体、既存東方全員に拡張)、「古典部の絆」を氷菓3枚に拡張。羽場智博は絵未生成pending(井浦基子・谷惟之・河内亞也子も継続pending)。
export const B160_0_NAMES = ["善名嘉代", "ぜんなかよ", "ゼンナカヨ", "嘉代（氷菓）", "嘉代", "Kayo Zenna"];
export function b160_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "静かな妹", classId: "mage", elementId: "water", subElementId: "lovely", hp: 252, atk: 42, spd: 40, form: "humanoid", species: "hkzennakayo", skin: "#ffe3d0", hair: "#5a3a2a", primary: "#bfe3f2", secondary: "#ffffff", accent: "#2a4d9b", s1: ["旅館のおもてなし回復", 150, "light"], d1: "味方1人のHPを回復する。", s2: ["静かな湯気嵐", 164, "water"], d2: "温泉の湯気の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["姉思いの静けさ", "状態異常が治るとHPが最大HPの1/4回復する。古典部の絆：自分以外の氷菓の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_1_NAMES = ["山西みどり", "やまにしみどり", "ヤマニシミドリ", "みどり（氷菓）", "Midori Yamanishi"];
export function b160_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "2年F組の映画スタッフ", classId: "mage", elementId: "metal", subElementId: "earth", hp: 258, atk: 44, spd: 43, form: "humanoid", species: "hkyamanishi", skin: "#ffe3d0", hair: "#6b4a2f", primary: "#2a4d9b", secondary: "#ffffff", accent: "#ff8fc7", s1: ["映画製作の号令", 272, "metal"], d1: "製作スタッフへの号令の圧で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["小道具の嵐", 162, "earth"], d2: "映画の小道具の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["2年F組の段取り", "攻撃を回避されると、こうげきが3段階アップする。古典部の絆：自分以外の氷菓の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_2_NAMES = ["羽場智博", "はばともひろ", "ハバトモヒロ", "智博（氷菓）", "智博", "ともひろ", "Tomohiro Haba"];
export function b160_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "自信家の小道具係", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 262, atk: 45, spd: 44, form: "humanoid", species: "hkhabatomohiro", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#d43a2a", s1: ["小道具のこだわり", 286, "metal"], d1: "こだわり抜いた小道具の圧で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["映画の熱気嵐", 166, "flame"], d2: "自主映画の熱気の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["自信家の演出", "敵カードが全て健在の間、与ダメが30%アップする。古典部の絆：自分以外の氷菓の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_3_NAMES = ["ルーミア", "るーみあ", "ルミア", "Rumia"];
export function b160_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宵闇の妖怪", classId: "mage", elementId: "dark", subElementId: "creepy", hp: 268, atk: 46, spd: 45, form: "humanoid", species: "thrumia", skin: "#ffe3d0", hair: "#f2d06b", primary: "#23232e", secondary: "#ffffff", accent: "#d43a2a", s1: ["闇符「ディマーケイション」", 278, "dark"], d1: "闇の弾幕で敵1体を遠距離から打つ。30%の確率で相手を幻状態にする。", s2: ["夜符「ナイトバード」", 168, "dark"], d2: "夜の闇の弾幕で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["そうなのかー", "状態異常になると、目の前の相手も同じ状態異常になる。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_4_NAMES = ["大妖精（東方Project）", "だいようせい", "ダイヨウセイ", "東方の大妖精", "大ちゃん", "Daiyousei"];
export function b160_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霧の湖の妖精", classId: "mage", elementId: "lovely", subElementId: "light", hp: 250, atk: 42, spd: 47, form: "humanoid", species: "thdaiyousei", skin: "#ffe3d0", hair: "#3a9e4f", primary: "#7cc7ff", secondary: "#ffffff", accent: "#ffffff", s1: ["妖精の粉回復", 150, "light"], d1: "味方1人のHPを回復する。", s2: ["霧の湖の光嵐", 160, "light"], d2: "霧の湖の光の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["霧の湖の妖精", "毎ターン終了時、HPが40回復する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_5_NAMES = ["レティ・ホワイトロック", "れてぃほわいとろっく", "レティホワイトロック", "レティ", "れてぃ", "Letty Whiterock"];
export function b160_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冬の忘れ物", classId: "mage", elementId: "ice", subElementId: "water", hp: 266, atk: 45, spd: 39, form: "humanoid", species: "thletty", skin: "#ffe3d0", hair: "#c9b8e8", primary: "#bfe3f2", secondary: "#ffffff", accent: "#ffffff", s1: ["寒符「リンガリングコールド」", 282, "ice"], d1: "残り続ける寒気の弾幕で敵1体を遠距離から打つ。30%の確率で相手を凍結状態にする。", s2: ["冬符「フラワーウィザラウェイ」", 166, "ice"], d2: "冬の寒気の嵐で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。クールタイム1。", ab: ["寒気を操る雪女", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_6_NAMES = ["プリズムリバー三姉妹", "ぷりずむりばーさんしまい", "プリズムリバー", "Prismriver Sisters"];
export function b160_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "騒霊の三姉妹", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 264, atk: 45, spd: 46, form: "humanoid", species: "thprismriver", skin: "#ffe3d0", hair: "#f2d06b", primary: "#5a4a7a", secondary: "#ffffff", accent: "#ff8fc7", s1: ["騒符「ファントムディニング」", 274, "psycho"], d1: "三姉妹の合奏の弾幕で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["合葬「プリズムコンチェルト」", 170, "wind"], d2: "ヴァイオリン・トランペット・キーボードの合奏の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", ab: ["騒霊の演奏会", "すべてのカードの攻撃は必ず命中する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_7_NAMES = ["因幡てゐ", "いなばてゐ", "イナバテヰ", "てゐ", "Tewi Inaba"];
export function b160_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地上の兎", classId: "fighter", elementId: "earth", subElementId: "lovely", hp: 254, atk: 43, spd: 49, form: "humanoid", species: "thtewi", skin: "#ffe3d0", hair: "#23232e", primary: "#ffb8d8", secondary: "#ffffff", accent: "#ffffff", s1: ["幸運の人参", 268, "earth"], d1: "幸運を呼ぶ人参で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["悪戯の罠嵐", 164, "dark"], d2: "竹林に仕掛けた罠の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["人間を幸運にする程度の能力", "攻撃を回避されると、こうげきが3段階アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_8_NAMES = ["メディスン・メランコリー", "めでぃすんめらんこりー", "メディスンメランコリー", "メディスン", "めでぃすん", "Medicine Melancholy"];
export function b160_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さなスイートポイズン", classId: "mage", elementId: "creepy", subElementId: "dark", hp: 256, atk: 45, spd: 42, form: "humanoid", species: "thmedicine", skin: "#ffe3d0", hair: "#f2d06b", primary: "#d43a2a", secondary: "#ffffff", accent: "#ffffff", s1: ["毒符「ポイズンブレス」", 280, "creepy"], d1: "毒の息の弾幕で敵1体を遠距離から打つ。30%の確率で相手を毒状態にする。", s2: ["霧符「ガシングガーデン」", 166, "creepy"], d2: "鈴蘭の毒霧の嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", ab: ["毒を操る人形妖怪", "自分の攻撃は状態異常耐性・無効化を無視する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_9_NAMES = ["風見幽香", "かざみゆうか", "カザミユウカ", "幽香", "ゆうか", "Yuuka Kazami"];
export function b160_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四季のフラワーマスター", classId: "mage", elementId: "earth", subElementId: "light", hp: 274, atk: 47, spd: 41, form: "humanoid", species: "thyuuka", skin: "#ffe3d0", hair: "#3a7a4a", primary: "#d43a2a", secondary: "#ffffff", accent: "#ffffff", s1: ["花符「幻想郷の開花」", 292, "earth"], d1: "満開の花の弾幕で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["太陽の畑の向日葵嵐", 168, "light"], d2: "太陽の畑の向日葵の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["花を操る程度の能力", "敵カードが全て健在の間、与ダメが30%アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_10_NAMES = ["小野塚小町", "おのづかこまち", "オノヅカコマチ", "Komachi Onozuka"];
export function b160_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三途の水先案内人", classId: "fighter", elementId: "dark", subElementId: "water", hp: 268, atk: 46, spd: 43, form: "humanoid", species: "thkomachi", skin: "#ffe3d0", hair: "#d43a2a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#ffffff", s1: ["死神の大鎌", 288, "dark"], d1: "死神の大鎌で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["三途の川の渡し嵐", 166, "water"], d2: "三途の川の流れの嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["距離を操る程度の能力", "場がリバースになっていると、与ダメが30%アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_11_NAMES = ["四季映姫・ヤマザナドゥ", "しきえいきやまざなどぅ", "四季映姫ヤマザナドゥ", "四季映姫", "映姫", "えいき", "Eiki Shiki"];
export function b160_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "楽園の最高裁判長", classId: "mage", elementId: "light", subElementId: "dark", hp: 270, atk: 46, spd: 40, form: "humanoid", species: "theiki", skin: "#ffe3d0", hair: "#3a7a4a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#23232e", s1: ["審判「浄玻璃の鏡」", 290, "light"], d1: "浄玻璃の鏡の裁きの弾幕で敵1体を遠距離から打つ。30%の確率で相手を封印状態にする。クールタイム1。", s2: ["説教の悔悟棒嵐", 166, "dark"], d2: "閻魔の説教の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["白黒はっきりつける程度の能力", "相手の攻撃力・威力アップ効果を無効化する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_12_NAMES = ["秋静葉", "あきしずは", "アキシズハ", "静葉", "しずは", "Shizuha Aki"];
export function b160_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "寂しさと終焉の象徴", classId: "mage", elementId: "flame", subElementId: "earth", hp: 252, atk: 43, spd: 42, form: "humanoid", species: "thshizuha", skin: "#ffe3d0", hair: "#a83a2a", primary: "#d43a2a", secondary: "#ffffff", accent: "#23232e", s1: ["紅葉の舞", 270, "flame"], d1: "紅葉の舞の弾幕で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["落葉の嵐", 162, "earth"], d2: "落葉の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["紅葉を司る程度の能力", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_13_NAMES = ["秋穣子", "あきみのりこ", "アキミノリコ", "穣子", "みのりこ", "Minoriko Aki"];
export function b160_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "豊かさと稔りの象徴", classId: "mage", elementId: "earth", subElementId: "lovely", hp: 258, atk: 43, spd: 41, form: "humanoid", species: "thminoriko", skin: "#ffe3d0", hair: "#f2d06b", primary: "#f4c92f", secondary: "#ffffff", accent: "#23232e", s1: ["豊穣の実り回復", 160, "lovely"], d1: "味方全体のHPを回復する。", s2: ["稲穂の嵐", 164, "earth"], d2: "実った稲穂の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", ab: ["豊穣を司る程度の能力", "毎ターン終了時、HPが50回復する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_14_NAMES = ["鍵山雛", "かぎやまひな", "カギヤマヒナ", "Hina Kagiyama"];
export function b160_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "秘神流し雛", classId: "mage", elementId: "dark", subElementId: "water", hp: 260, atk: 44, spd: 44, form: "humanoid", species: "thhina", skin: "#ffe3d0", hair: "#3a9e4f", primary: "#d43a2a", secondary: "#ffffff", accent: "#23232e", s1: ["厄符「バッドフォーチュン」", 276, "dark"], d1: "集めた厄の弾幕で敵1体を遠距離から打つ。30%の確率で相手を呪い状態にする。", s2: ["流し雛の回転嵐", 166, "water"], d2: "回転しながら厄を集める嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["厄をため込む程度の能力", "状態異常になると、目の前の相手も同じ状態異常になる。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_15_NAMES = ["河城にとり", "かわしろにとり", "カワシロニトリ", "にとり", "Nitori Kawashiro"];
export function b160_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水を操る河童エンジニア", classId: "fighter", elementId: "water", subElementId: "metal", hp: 256, atk: 44, spd: 46, form: "humanoid", species: "thnitori", skin: "#ffe3d0", hair: "#2a6bd4", primary: "#2a6bd4", secondary: "#ffffff", accent: "#3a9e4f", s1: ["水符「河童のポロロッカ」", 274, "water"], d1: "河童の水流の弾幕で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["光学迷彩の道具嵐", 164, "metal"], d2: "河童の発明品の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["水を操る程度の能力", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_16_NAMES = ["犬走椛", "いぬばしりもみじ", "イヌバシリモミジ", "椛", "もみじ", "Momiji Inubashiri"];
export function b160_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "下っ端哨戒天狗", classId: "fighter", elementId: "wind", subElementId: "battle", hp: 264, atk: 46, spd: 47, form: "humanoid", species: "thmomiji", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#ffffff", accent: "#d43a2a", s1: ["哨戒天狗の剣", 284, "battle"], d1: "哨戒天狗の剣で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["山の紅葉嵐", 166, "wind"], d2: "妖怪の山の紅葉の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["千里先まで見通す程度の能力", "すべてのカードの攻撃は必ず命中する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_17_NAMES = ["キスメ", "きすめ", "Kisume"];
export function b160_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桶の中の釣瓶落とし", classId: "mage", elementId: "dark", subElementId: "flame", hp: 250, atk: 43, spd: 45, form: "humanoid", species: "thkisume", skin: "#ffe3d0", hair: "#2a9e8f", primary: "#ffffff", secondary: "#ffffff", accent: "#f4c92f", s1: ["鬼火落とし", 272, "flame"], d1: "桶から落とす鬼火で敵1体を遠距離から打つ。30%の確率で相手をやけど状態にする。", s2: ["地底の暗闇嵐", 162, "dark"], d2: "地底の暗闇の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["鬼火を落とす程度の能力", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_18_NAMES = ["黒谷ヤマメ", "くろだにやまめ", "クロダニヤマメ", "ヤマメ", "やまめ", "Yamame Kurodani"];
export function b160_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗い洞窟の明るい綱", classId: "fighter", elementId: "creepy", subElementId: "earth", hp: 262, atk: 45, spd: 44, form: "humanoid", species: "thyamame", skin: "#ffe3d0", hair: "#f2d06b", primary: "#8a5a3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["蜘蛛「石窟の蜘蛛」", 280, "creepy"], d1: "土蜘蛛の糸で敵1体を近距離から打つ。30%の確率で相手を毒状態にする。", s2: ["瘴気の蜘蛛の巣嵐", 166, "dark"], d2: "瘴気を含んだ蜘蛛の巣の嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", ab: ["病気を操る程度の能力", "自分の攻撃は状態異常耐性・無効化を無視する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_19_NAMES = ["水橋パルスィ", "みずはしぱるすぃ", "ミズハシパルスィ", "パルスィ", "ぱるすぃ", "Parsee Mizuhashi"];
export function b160_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地殻の下の嫉妬心", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 258, atk: 45, spd: 42, form: "humanoid", species: "thparsee", skin: "#ffe3d0", hair: "#f2d06b", primary: "#5a4a7a", secondary: "#ffffff", accent: "#ff8fc7", s1: ["嫉妬「グリーンアイドモンスター」", 284, "dark"], d1: "嫉妬の弾幕で敵1体を遠距離から打つ。30%の確率で相手を呪い状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["橋姫の嫉妬嵐", 166, "psycho"], d2: "橋姫の嫉妬の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["嫉妬心を操る程度の能力", "弱点をつかれると、こうげきが最大までアップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B160_CARDS: [string[], (name: string) => GeneratedCard][] = [[B160_0_NAMES, b160_0Card], [B160_1_NAMES, b160_1Card], [B160_2_NAMES, b160_2Card], [B160_3_NAMES, b160_3Card], [B160_4_NAMES, b160_4Card], [B160_5_NAMES, b160_5Card], [B160_6_NAMES, b160_6Card], [B160_7_NAMES, b160_7Card], [B160_8_NAMES, b160_8Card], [B160_9_NAMES, b160_9Card], [B160_10_NAMES, b160_10Card], [B160_11_NAMES, b160_11Card], [B160_12_NAMES, b160_12Card], [B160_13_NAMES, b160_13Card], [B160_14_NAMES, b160_14Card], [B160_15_NAMES, b160_15Card], [B160_16_NAMES, b160_16Card], [B160_17_NAMES, b160_17Card], [B160_18_NAMES, b160_18Card], [B160_19_NAMES, b160_19Card]];
export function batch160Card(name: string): GeneratedCard | null { for (const [names, make] of B160_CARDS) { if (names.includes(name)) return make(name); } return null; }
