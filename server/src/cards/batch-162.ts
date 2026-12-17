// @ts-nocheck
// バッチ162: 東方Project続き20枚(清蘭〜玉造魅須丸。ドレミー・スイート・純狐・ヘカーティア・摩多羅隠岐奈・埴安神袿姫は追加済みのため無視して繰り上げ)。「幻想郷の絆」を新規20枚に拡張。ミケは三家田涼佳と衝突するため作品選択候補に追加し既存上書きなし。
// カードデータ（作品別ファイル。旧 generate.ts L24804-L24886）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ162: 東方Project続き20枚(清蘭〜玉造魅須丸。ドレミー・スイート・純狐・ヘカーティア・摩多羅隠岐奈・埴安神袿姫は追加済みのため無視して繰り上げ)。「幻想郷の絆」を新規20枚に拡張。ミケは三家田涼佳と衝突するため作品選択候補に追加し既存上書きなし。
export const B162_0_NAMES = ["清蘭", "せいらん", "セイラン", "清蘭（東方Project）", "Seiran"];
export function b162_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地上に降りた月の兎", classId: "fighter", elementId: "brave", subElementId: "earth", hp: 256, atk: 44, spd: 47, form: "humanoid", species: "thseiran", skin: "#ffe3d0", hair: "#f2d06b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d43a2a", s1: ["弾符「鷹は撃ち落とされた」", 278, "brave"], d1: "月の兎の弾丸で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["月の兎の杵嵐", 166, "earth"], d2: "月の兎の杵の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["弾丸を操る程度の能力", "攻撃を回避されると、こうげきが3段階アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_1_NAMES = ["鈴瑚", "りんご", "リンゴ", "鈴瑚（東方Project）", "Ringo"];
export function b162_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "団子を売る月の兎", classId: "mage", elementId: "lovely", subElementId: "earth", hp: 252, atk: 42, spd: 44, form: "humanoid", species: "thringo", skin: "#ffe3d0", hair: "#8a5ac8", primary: "#f4882a", secondary: "#ffffff", accent: "#ffffff", s1: ["団子「ダンゴインフルエンス」", 276, "lovely"], d1: "元気になる団子で敵1体を遠距離から打つ。30%の確率で相手を興奮状態にする。", s2: ["団子の回復", 150, "lovely"], d2: "味方1人のHPを回復する。", ab: ["団子を食べると元気になる程度の能力", "毎ターン終了時、HPが50回復する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_2_NAMES = ["稀神サグメ", "きしんさぐめ", "キシンサグメ", "サグメ（東方Project）", "サグメ", "Sagume Kishin"];
export function b162_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月の都の逆転の女神", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 270, atk: 46, spd: 41, form: "humanoid", species: "thsagume", skin: "#ffe3d0", hair: "#ffffff", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d43a2a", s1: ["逆符「天下転覆」", 292, "psycho"], d1: "言霊で運命を逆転させ、敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["言霊の嵐", 168, "dark"], d2: "逆転の言霊の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["口に出すと逆転する程度の能力", "相手の攻撃力・威力アップ効果を無効化する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_3_NAMES = ["クラウンピース", "くらうんぴーす", "クラウンピース（東方Project）", "Clownpiece"];
export function b162_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄の妖精", classId: "mage", elementId: "horror", subElementId: "flame", hp: 264, atk: 46, spd: 45, form: "humanoid", species: "thclownpiece", skin: "#ffe3d0", hair: "#f2d06b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d43a2a", s1: ["狂気「地獄の狂気」", 290, "horror"], d1: "地獄の狂気の松明で敵1体を遠距離から打つ。30%の確率で相手を恐怖状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["星条旗の嵐", 168, "flame"], d2: "星条旗の衣装の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["狂気を操る程度の能力", "恐怖状態の間、全ての能力が3段階アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_4_NAMES = ["エタニティラルバ", "えたにてぃらるば", "エタニティラルバ（東方Project）", "エタニティ・ラルバ", "Eternity Larva"];
export function b162_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蝶の妖精", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 250, atk: 42, spd: 48, form: "humanoid", species: "theternity", skin: "#ffe3d0", hair: "#f2d06b", primary: "#f4882a", secondary: "#ffffff", accent: "#3a9e4f", s1: ["蝶符「バタフライフェアリー」", 272, "wind"], d1: "蝶の羽ばたきで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["蝶の嵐", 164, "wind"], d2: "蝶の大群の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["蝶と戯れる程度の能力", "状態異常が治るとHPが最大HPの1/4回復する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_5_NAMES = ["坂田ネムノ", "さかたねむの", "サカタネムノ", "ネムノ（東方Project）", "ネムノ", "Nemuno Sakata"];
export function b162_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山に棲む山姥", classId: "fighter", elementId: "battle", subElementId: "dark", hp: 266, atk: 46, spd: 43, form: "humanoid", species: "thnemuno", skin: "#ffe3d0", hair: "#d8b25a", primary: "#d43a2a", secondary: "#ffffff", accent: "#23232e", s1: ["山姥の包丁", 288, "battle"], d1: "山姥の大きな包丁で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["山の霧嵐", 166, "dark"], d2: "山の霧の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["山に棲む程度の能力", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_6_NAMES = ["高麗野あうん", "こまのあうん", "コマノアウン", "あうん（東方Project）", "あうん", "Aunn Komano"];
export function b162_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神社を守る狛犬", classId: "fighter", elementId: "earth", subElementId: "light", hp: 262, atk: 44, spd: 42, form: "humanoid", species: "thaun", skin: "#ffe3d0", hair: "#3a9e4f", primary: "#d43a2a", secondary: "#ffffff", accent: "#3a9e4f", s1: ["狛犬「阿吽の呼吸」", 282, "earth"], d1: "狛犬の阿吽の呼吸で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["神社の守り回復", 160, "light"], d2: "味方全体のHPを回復する。", ab: ["神社を守る程度の能力", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_7_NAMES = ["矢田寺成美", "やたでらなるみ", "ヤタデラナルミ", "成美（東方Project）", "成美", "Narumi Yatadera"];
export function b162_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法を使う地蔵", classId: "mage", elementId: "earth", subElementId: "psycho", hp: 258, atk: 43, spd: 40, form: "humanoid", species: "thnarumi", skin: "#ffe3d0", hair: "#9aa5b8", primary: "#7a7a8a", secondary: "#ffffff", accent: "#d43a2a", s1: ["地蔵「石の加護」", 280, "earth"], d1: "地蔵の石の加護で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["魔法の地蔵嵐", 166, "psycho"], d2: "魔法で動く地蔵の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["魔法を使う程度の能力", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_8_NAMES = ["爾子田里乃", "にしださとみ", "ニシダサトミ", "里乃（東方Project）", "里乃", "Satono Nishida"];
export function b162_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "静かなバックダンサー", classId: "mage", elementId: "lovely", subElementId: "wind", hp: 256, atk: 44, spd: 47, form: "humanoid", species: "thsatono", skin: "#ffe3d0", hair: "#ff8fc7", primary: "#ff8fc7", secondary: "#ffffff", accent: "#23232e", s1: ["舞踏「バックダンサー」", 284, "lovely"], d1: "背後で踊る舞踏で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["扇子の嵐", 166, "wind"], d2: "舞扇子の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["背後で踊る程度の能力", "攻撃後に追加で1ダメージを与える。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_9_NAMES = ["丁礼田舞", "ていれいだまい", "テイレイダマイ", "舞（東方Project）", "Mai Teireida"];
export function b162_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狂乱のバックダンサー", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 256, atk: 44, spd: 47, form: "humanoid", species: "thmai", skin: "#ffe3d0", hair: "#3a9e4f", primary: "#3a9e4f", secondary: "#ffffff", accent: "#23232e", s1: ["舞踏「クレイジーバックダンサー」", 286, "psycho"], d1: "狂乱の舞踏で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["舞の嵐", 168, "lovely"], d2: "狂乱の舞の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", ab: ["背後で踊る程度の能力", "状態異常になると、目の前の相手も同じ状態異常になる。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_10_NAMES = ["戎瓔花", "えびすえいか", "エビスエイカ", "瓔花（東方Project）", "瓔花", "Eika Ebisu"];
export function b162_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "賽の河原の石積み", classId: "mage", elementId: "earth", subElementId: "water", hp: 252, atk: 43, spd: 44, form: "humanoid", species: "theika", skin: "#ffe3d0", hair: "#f2e3b8", primary: "#7cc7ff", secondary: "#ffffff", accent: "#d43a2a", s1: ["石符「石の赤子」", 274, "earth"], d1: "積み上げた石で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["賽の河原の嵐", 164, "earth"], d2: "賽の河原の石の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["石を積む程度の能力", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_11_NAMES = ["牛崎潤美", "うしざきうるみ", "ウシザキウルミ", "潤美（東方Project）", "潤美", "Urumi Ushizaki"];
export function b162_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三途の川の牛鬼", classId: "fighter", elementId: "battle", subElementId: "water", hp: 268, atk: 46, spd: 40, form: "humanoid", species: "thurumi", skin: "#ffe3d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#ffffff", s1: ["牛鬼「石の赤子投げ」", 290, "battle"], d1: "重い石の赤子を投げて敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["三途の川の嵐", 166, "water"], d2: "三途の川の流れの嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["石の赤子を運ぶ程度の能力", "敵カードが全て健在の間、与ダメが30%アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_12_NAMES = ["庭渡久侘歌", "にわたりくたか", "ニワタリクタカ", "久侘歌（東方Project）", "久侘歌", "Kutaka Niwatari"];
export function b162_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "庭を守る鶏の神", classId: "mage", elementId: "wind", subElementId: "light", hp: 258, atk: 44, spd: 46, form: "humanoid", species: "thkutaka", skin: "#ffe3d0", hair: "#f2d06b", primary: "#d43a2a", secondary: "#ffffff", accent: "#f4c92f", s1: ["鶏符「庭の守り神」", 278, "wind"], d1: "鶏の神の羽ばたきで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["ひよこの回復", 150, "light"], d2: "味方1人のHPを回復する。", ab: ["鶏を操る程度の能力", "すべてのカードの攻撃は必ず命中する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_13_NAMES = ["吉弔八千慧", "きっちょうやちえ", "キッチョウヤチエ", "八千慧（東方Project）", "八千慧", "Yachie Kicchou"];
export function b162_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼傑組の組長", classId: "mage", elementId: "water", subElementId: "earth", hp: 272, atk: 47, spd: 41, form: "humanoid", species: "thyachie", skin: "#ffe3d0", hair: "#3a9e4f", primary: "#3a7a4a", secondary: "#ffffff", accent: "#f4c92f", s1: ["亀符「鬼傑組の組長」", 292, "water"], d1: "鬼傑組の組長の圧で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["竜宮の嵐", 168, "water"], d2: "竜宮の水流の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["弱みにつけ込む程度の能力", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_14_NAMES = ["杖刀偶磨弓", "じょうとうぐうまゆみ", "ジョウトウグウマユミ", "磨弓（東方Project）", "磨弓", "Mayumi Joutouguu"];
export function b162_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "埴輪の弓兵長", classId: "fighter", elementId: "metal", subElementId: "earth", hp: 264, atk: 45, spd: 43, form: "humanoid", species: "thmayumi", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#a86a4a", secondary: "#ffffff", accent: "#ffffff", s1: ["埴輪「弓兵の矢」", 284, "metal"], d1: "埴輪の弓兵の矢で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["埴輪軍団の嵐", 166, "earth"], d2: "埴輪軍団の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["埴輪を率いる程度の能力", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_15_NAMES = ["驪駒早鬼", "くろこまさき", "クロコマサキ", "早鬼（東方Project）", "早鬼", "Saki Kurokoma"];
export function b162_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勁牙組の組長", classId: "fighter", elementId: "battle", subElementId: "wind", hp: 274, atk: 48, spd: 44, form: "humanoid", species: "thsaki", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["天馬「勁牙組の組長」", 296, "battle"], d1: "勁牙組の組長の拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["黒翼の嵐", 168, "wind"], d2: "黒い翼の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["勁牙組を率いる程度の能力", "弱点をつかれると、こうげきが最大までアップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_16_NAMES = ["豪徳寺ミケ", "ごうとくじみけ", "ゴウトクジミケ", "ミケ（東方Project）", "Mike Goutokuji"];
export function b162_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "招き猫の商売人", classId: "mage", elementId: "lovely", subElementId: "metal", hp: 254, atk: 43, spd: 48, form: "humanoid", species: "thmike", skin: "#ffe3d0", hair: "#ffffff", primary: "#d43a2a", secondary: "#ffffff", accent: "#f4c92f", s1: ["招き猫「千客万来」", 276, "lovely"], d1: "招き猫の手招きで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["小判の嵐", 164, "metal"], d2: "小判の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["客を招く程度の能力", "3ターン目まで、わざの威力が半減する。3ターン目からわざの威力が1.5倍になる。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_17_NAMES = ["山城たかね", "やましろたかね", "ヤマシロタカネ", "たかね（東方Project）", "たかね", "Takane Yamashiro"];
export function b162_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山童の案内人", classId: "fighter", elementId: "earth", subElementId: "wind", hp: 260, atk: 44, spd: 45, form: "humanoid", species: "thtakane", skin: "#ffe3d0", hair: "#3a9e4f", primary: "#3a7a4a", secondary: "#ffffff", accent: "#8a5a3a", s1: ["山童「山の案内人」", 280, "earth"], d1: "山童の案内で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["山の恵み回復", 160, "wind"], d2: "味方全体のHPを回復する。", ab: ["山を案内する程度の能力", "毎ターン終了時、HPが40回復する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_18_NAMES = ["駒草山如", "こまくささんにょ", "コマクササンニョ", "山如（東方Project）", "山如", "Sannyo Komakusa"];
export function b162_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "賭場の女将", classId: "mage", elementId: "faker", subElementId: "dark", hp: 262, atk: 45, spd: 42, form: "humanoid", species: "thsannyo", skin: "#ffe3d0", hair: "#a8d8a8", primary: "#3a7a4a", secondary: "#ffffff", accent: "#d43a2a", s1: ["山童「賭場の女将」", 282, "faker"], d1: "賭場の女将の圧で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["煙管の煙嵐", 166, "dark"], d2: "煙管の煙の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["賭場を仕切る程度の能力", "このカードは場の効果による影響を一切受けない。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_19_NAMES = ["玉造魅須丸", "たまつくりみすまる", "タマツクリミスマル", "魅須丸（東方Project）", "魅須丸", "Misumaru Tamatsukuri"];
export function b162_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勾玉を作る神", classId: "mage", elementId: "light", subElementId: "brave", hp: 268, atk: 46, spd: 42, form: "humanoid", species: "thmisumaru", skin: "#ffe3d0", hair: "#f2e3b8", primary: "#f4882a", secondary: "#ffffff", accent: "#2a4d9b", s1: ["勾玉「陰陽玉の輝き」", 294, "light"], d1: "陰陽玉の輝きで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["虹色の嵐", 168, "light"], d2: "虹色の勾玉の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["勾玉を作る程度の能力", "自分の攻撃は状態異常耐性・無効化を無視する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B162_CARDS: [string[], (name: string) => GeneratedCard][] = [[B162_0_NAMES, b162_0Card], [B162_1_NAMES, b162_1Card], [B162_2_NAMES, b162_2Card], [B162_3_NAMES, b162_3Card], [B162_4_NAMES, b162_4Card], [B162_5_NAMES, b162_5Card], [B162_6_NAMES, b162_6Card], [B162_7_NAMES, b162_7Card], [B162_8_NAMES, b162_8Card], [B162_9_NAMES, b162_9Card], [B162_10_NAMES, b162_10Card], [B162_11_NAMES, b162_11Card], [B162_12_NAMES, b162_12Card], [B162_13_NAMES, b162_13Card], [B162_14_NAMES, b162_14Card], [B162_15_NAMES, b162_15Card], [B162_16_NAMES, b162_16Card], [B162_17_NAMES, b162_17Card], [B162_18_NAMES, b162_18Card], [B162_19_NAMES, b162_19Card]];
export function batch162Card(name: string): GeneratedCard | null { for (const [names, make] of B162_CARDS) { if (names.includes(name)) return make(name); } return null; }
