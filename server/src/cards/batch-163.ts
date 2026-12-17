// @ts-nocheck
// バッチ163: 東方Project続き20枚(飯綱丸龍〜稗田阿求。姫虫百々世は追加済みのため無視して繰り上げ、キュー表記の東方は日白残無で終了し未追加の東方キャラで20枚に繰り上げ)。「幻想郷の絆」を新規20枚に拡張。リリー・サニー・ルナ・紫苑は作品選択候補に追加し既存上書きなし。
// カードデータ（作品別ファイル。旧 generate.ts L24887-L24969）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ163: 東方Project続き20枚(飯綱丸龍〜稗田阿求。姫虫百々世は追加済みのため無視して繰り上げ、キュー表記の東方は日白残無で終了し未追加の東方キャラで20枚に繰り上げ)。「幻想郷の絆」を新規20枚に拡張。リリー・サニー・ルナ・紫苑は作品選択候補に追加し既存上書きなし。
export const B163_0_NAMES = ["飯綱丸龍", "いいづなまるめぐむ", "イイヅナマルメグム", "龍（東方Project）", "龍", "MegumuIizunamaru"];
export function b163_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鴉天狗の大将", classId: "fighter", elementId: "wind", subElementId: "brave", hp: 268, atk: 46, spd: 44, form: "humanoid", species: "thmegumu", skin: "#ffe3d0", hair: "#7ab8ff", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d43a2a", s1: ["星符「星空の大天狗」", 290, "wind"], d1: "星空の力で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["鴉天狗の羽嵐", 166, "wind"], d2: "鴉天狗の羽の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["星空を操る程度の能力", "敵カードが全て健在の間、与ダメが30%アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_1_NAMES = ["天弓千亦", "てんきゅうちまた", "テンキュウチマタ", "千亦（東方Project）", "千亦", "ChimataTenkyuu"];
export function b163_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無主物の神", classId: "mage", elementId: "faker", subElementId: "light", hp: 264, atk: 45, spd: 46, form: "humanoid", species: "thchimata", skin: "#ffe3d0", hair: "#8a7ae8", primary: "#f4882a", secondary: "#ffffff", accent: "#3a9e4f", s1: ["虹符「虹色の市場」", 288, "faker"], d1: "虹色の市場の力で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["所有権剥奪の嵐", 166, "light"], d2: "所有権を失わせる嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["所有権を失わせる程度の能力", "相手の攻撃力・威力アップ効果を無効化する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_2_NAMES = ["菅牧典", "くだまきつかさ", "クダマキツカサ", "典（東方Project）", "典", "TsukasaKudamaki"];
export function b163_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大天狗の腹心", classId: "mage", elementId: "faker", subElementId: "dark", hp: 254, atk: 43, spd: 48, form: "humanoid", species: "thtsukasa", skin: "#ffe3d0", hair: "#f2c06b", primary: "#ffffff", secondary: "#3a9e4f", accent: "#3a9e4f", s1: ["管狐「魂の弱み」", 276, "faker"], d1: "魂の弱い所に入り込み、敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["試験管の嵐", 164, "dark"], d2: "試験管の液体の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["魂の弱い所に入り込む程度の能力", "自分の攻撃は状態異常耐性・無効化を無視する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_3_NAMES = ["孫美天", "そんびてん", "ソンビテン", "美天（東方Project）", "美天", "SonBiten"];
export function b163_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "猿神", classId: "fighter", elementId: "battle", subElementId: "wind", hp: 262, atk: 46, spd: 47, form: "humanoid", species: "thbiten", skin: "#ffe3d0", hair: "#c98a5a", primary: "#3a9e4f", secondary: "#ffffff", accent: "#f4c92f", s1: ["猿神「如意棒」", 286, "battle"], d1: "如意棒で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["桃の回復", 150, "wind"], d2: "味方1人のHPを回復する。", ab: ["猿神の身軽さ", "攻撃を回避されると、こうげきが3段階アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_4_NAMES = ["三頭慧ノ子", "みつがしらえのこ", "ミツガシラエノコ", "慧ノ子（東方Project）", "慧ノ子", "EnokoMitsugashira"];
export function b163_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "呪われた山犬", classId: "fighter", elementId: "dark", subElementId: "battle", hp: 260, atk: 45, spd: 45, form: "humanoid", species: "thenoko", skin: "#ffe3d0", hair: "#ffffff", primary: "#8a5ac8", secondary: "#ff8fc7", accent: "#3a9e4f", s1: ["山犬「呪いの牙」", 284, "dark"], d1: "呪われた山犬の牙で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["トラバサミの嵐", 166, "battle"], d2: "トラバサミの嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["呪われた山犬", "状態異常になると、目の前の相手も同じ状態異常になる。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_5_NAMES = ["天火人ちやり", "てんかじんちやり", "テンカジンチヤリ", "ちやり（東方Project）", "ちやり", "ChiyariTenkajin"];
export function b163_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "火と血の妖怪", classId: "mage", elementId: "flame", subElementId: "dark", hp: 258, atk: 44, spd: 40, form: "humanoid", species: "thchiyari", skin: "#ffe3d0", hair: "#8a5ac8", primary: "#3a9e4f", secondary: "#3a7a4a", accent: "#ff8fc7", s1: ["血符「血の池地獄」", 282, "flame"], d1: "血の池地獄の炎で敵1体を遠距離から打つ。30%の確率で相手を恐怖状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["炎の嵐", 166, "flame"], d2: "炎の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", ab: ["血を吸う程度の能力", "毎ターン終了時、HPが40回復する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_6_NAMES = ["豫母都日狭美", "よもつひさみ", "ヨモツヒサミ", "日狭美（東方Project）", "日狭美", "HisamiYomotsu"];
export function b163_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄の美貌ストーカー", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 266, atk: 45, spd: 42, form: "humanoid", species: "thhisami", skin: "#ffe3d0", hair: "#23232e", primary: "#5a3a8a", secondary: "#8a5ac8", accent: "#3a9e4f", s1: ["黄泉「黄泉醜女の誘い」", 288, "dark"], d1: "黄泉醜女の誘いで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["葡萄の嵐", 166, "lovely"], d2: "葡萄と蔓の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["地獄へ誘う程度の能力", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_7_NAMES = ["日白残無", "にっぱくざんむ", "ニッパクザンム", "ひしろざんむ", "ヒシロザンム", "残無（東方Project）", "残無", "ZanmuNippaku"];
export function b163_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄を支配する鬼", classId: "fighter", elementId: "battle", subElementId: "dark", hp: 276, atk: 48, spd: 43, form: "humanoid", species: "thzanmu", skin: "#ffe3d0", hair: "#4a3a6a", primary: "#3a9e4f", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["鬼符「無銘薄緑」", 296, "battle"], d1: "無銘の刀で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["地獄の嵐", 168, "dark"], d2: "地獄の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["虚無を操る程度の能力", "弱点をつかれると、こうげきが最大までアップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_8_NAMES = ["依神女苑", "よりがみじょおん", "ヨリガミジョオン", "女苑（東方Project）", "女苑", "JoonYorigami"];
export function b163_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "散財の疫病神", classId: "mage", elementId: "faker", subElementId: "metal", hp: 262, atk: 44, spd: 44, form: "humanoid", species: "thjoon", skin: "#ffe3d0", hair: "#f4882a", primary: "#8a5ac8", secondary: "#ffffff", accent: "#f4c92f", s1: ["疫病「散財の疫病神」", 284, "faker"], d1: "散財の疫病で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["金貨の嵐", 166, "metal"], d2: "金貨の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["財を散らす程度の能力", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_9_NAMES = ["依神紫苑", "よりがみしおん", "ヨリガミシオン", "紫苑（東方Project）", "ShionYorigami"];
export function b163_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "貧乏神", classId: "mage", elementId: "dark", subElementId: "faker", hp: 250, atk: 42, spd: 38, form: "humanoid", species: "thshion", skin: "#ffe3d0", hair: "#7ab8ff", primary: "#9aa5b8", secondary: "#2a4d9b", accent: "#ffffff", s1: ["貧乏「不幸の貧乏神」", 272, "dark"], d1: "不幸を招いて敵1体を近距離から打つ。30%の確率で相手を恐怖状態にする。", s2: ["不幸の嵐", 164, "faker"], d2: "不幸の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["不幸を招く程度の能力", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_10_NAMES = ["饕餮尤魔", "とうてつゆうま", "トウテツユウマ", "尤魔（東方Project）", "尤魔", "YuumaToutetsu"];
export function b163_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剛欲同盟の盟主", classId: "fighter", elementId: "battle", subElementId: "dark", hp: 274, atk: 48, spd: 41, form: "humanoid", species: "thyuuma", skin: "#ffe3d0", hair: "#ffffff", primary: "#7cc7ff", secondary: "#d43a2a", accent: "#8a5a3a", s1: ["饕餮「全てを喰らう」", 294, "battle"], d1: "巨大なスポークで敵1体を近距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。状態異常の相手への威力が1.5倍になる。", s2: ["石油の嵐", 168, "dark"], d2: "石油の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["何でも吸収する程度の能力", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_11_NAMES = ["リリーホワイト", "りりーほわいと", "リリーホワイト（東方Project）", "LilyWhite"];
export function b163_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "春を告げる妖精", classId: "mage", elementId: "light", subElementId: "wind", hp: 252, atk: 42, spd: 48, form: "humanoid", species: "thlilywhite", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#d43a2a", accent: "#ff8fc7", s1: ["春符「春ですよー！」", 274, "light"], d1: "春の光で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["春の回復", 160, "light"], d2: "味方全体のHPを回復する。", ab: ["春を告げる程度の能力", "状態異常が治るとHPが最大HPの1/4回復する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_12_NAMES = ["サニーミルク", "さにーみるく", "サニーミルク（東方Project）", "SunnyMilk"];
export function b163_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "光の三妖精・日", classId: "mage", elementId: "light", subElementId: "flame", hp: 254, atk: 43, spd: 47, form: "humanoid", species: "thsunny", skin: "#ffe3d0", hair: "#f2e3b8", primary: "#d43a2a", secondary: "#ffffff", accent: "#f4c92f", s1: ["日符「太陽の光」", 276, "light"], d1: "太陽の光で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["日光の嵐", 164, "flame"], d2: "日光の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["光を操る程度の能力", "すべてのカードの攻撃は必ず命中する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_13_NAMES = ["ルナチャイルド", "るなちゃいるど", "ルナチャイルド（東方Project）", "LunaChild"];
export function b163_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "光の三妖精・月", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 252, atk: 42, spd: 44, form: "humanoid", species: "thluna", skin: "#ffe3d0", hair: "#f2e3b8", primary: "#23232e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["月符「月の静寂」", 274, "psycho"], d1: "月の静寂で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["静寂の嵐", 164, "dark"], d2: "静寂の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["音を消す程度の能力", "このカードは場の効果による影響を一切受けない。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_14_NAMES = ["スターサファイア", "すたーさふぁいあ", "スターサファイア（東方Project）", "StarSapphire"];
export function b163_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "光の三妖精・星", classId: "mage", elementId: "psycho", subElementId: "light", hp: 254, atk: 43, spd: 46, form: "humanoid", species: "thstar", skin: "#ffe3d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["星符「星の瞬き」", 276, "psycho"], d1: "星の瞬きで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["星屑の嵐", 164, "light"], d2: "星屑の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["動くものを察知する程度の能力", "攻撃を回避されると、こうげきが3段階アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_15_NAMES = ["ルナサ・プリズムリバー", "るなさぷりずむりばー", "ルナサプリズムリバー", "ルナサ（東方Project）", "ルナサ", "LunasaPrismriver"];
export function b163_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "プリズムリバー三姉妹・長女", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 260, atk: 44, spd: 42, form: "humanoid", species: "thlunasa", skin: "#ffe3d0", hair: "#f2d06b", primary: "#23232e", secondary: "#ffffff", accent: "#8a5a3a", s1: ["弦楽「憂鬱なバイオリン」", 282, "psycho"], d1: "憂鬱なバイオリンの音色で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["演奏の嵐", 166, "dark"], d2: "演奏の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["憂鬱な音を奏でる程度の能力", "恐怖状態の間、全ての能力が3段階アップする。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_16_NAMES = ["メルラン・プリズムリバー", "めるらんぷりずむりばー", "メルランプリズムリバー", "メルラン（東方Project）", "メルラン", "MerlinPrismriver"];
export function b163_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "プリズムリバー三姉妹・次女", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 258, atk: 44, spd: 45, form: "humanoid", species: "thmerlin", skin: "#ffe3d0", hair: "#e8a12a", primary: "#d43a2a", secondary: "#ffffff", accent: "#f4c92f", s1: ["管楽「陽気なトランペット」", 280, "lovely"], d1: "陽気なトランペットの音色で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["ファンファーレの回復", 150, "lovely"], d2: "味方1人のHPを回復する。", ab: ["陽気な音を奏でる程度の能力", "毎ターン終了時、HPが50回復する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_17_NAMES = ["リリカ・プリズムリバー", "りりかぷりずむりばー", "リリカプリズムリバー", "リリカ（東方Project）", "リリカ", "LyricaPrismriver"];
export function b163_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "プリズムリバー三姉妹・三女", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 256, atk: 43, spd: 46, form: "humanoid", species: "thlyrica", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#d43a2a", secondary: "#23232e", accent: "#ffffff", s1: ["鍵盤「幻奏のキーボード」", 278, "psycho"], d1: "幻奏のキーボードで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["幻奏の嵐", 166, "lovely"], d2: "幻奏の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", ab: ["幻の音を奏でる程度の能力", "状態異常が治るとHPが最大HPの1/4回復する。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_18_NAMES = ["森近霖之助", "もりちかりんのすけ", "モリチカリンノスケ", "霖之助（東方Project）", "霖之助", "RinnosukeMorichika"];
export function b163_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "香霖堂の店主", classId: "fighter", elementId: "metal", subElementId: "psycho", hp: 258, atk: 43, spd: 40, form: "humanoid", species: "thrinnosuke", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#2a4d9b", secondary: "#23232e", accent: "#f4c92f", s1: ["道具「香霖堂の逸品」", 278, "metal"], d1: "香霖堂の逸品で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["古道具の嵐", 164, "psycho"], d2: "古道具の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["道具の名前と用途が分かる程度の能力", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_19_NAMES = ["稗田阿求", "ひえだのあきゅう", "ヒエダノアキュウ", "阿求（東方Project）", "阿求", "HiedanoAkyuu", "AkyuuHieda"];
export function b163_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幻想郷の記録者", classId: "mage", elementId: "psycho", subElementId: "light", hp: 250, atk: 42, spd: 39, form: "humanoid", species: "thakyuu", skin: "#ffe3d0", hair: "#8a5ac8", primary: "#8a5ac8", secondary: "#f4c92f", accent: "#ff8fc7", s1: ["記録「幻想郷縁起」", 272, "psycho"], d1: "幻想郷縁起の記録で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["記録の回復", 160, "light"], d2: "味方全体のHPを回復する。", ab: ["忘れない程度の能力", "3ターン目まで、わざの威力が半減する。3ターン目からわざの威力が1.5倍になる。幻想郷の絆：自分以外の東方Projectの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B163_CARDS: [string[], (name: string) => GeneratedCard][] = [[B163_0_NAMES, b163_0Card], [B163_1_NAMES, b163_1Card], [B163_2_NAMES, b163_2Card], [B163_3_NAMES, b163_3Card], [B163_4_NAMES, b163_4Card], [B163_5_NAMES, b163_5Card], [B163_6_NAMES, b163_6Card], [B163_7_NAMES, b163_7Card], [B163_8_NAMES, b163_8Card], [B163_9_NAMES, b163_9Card], [B163_10_NAMES, b163_10Card], [B163_11_NAMES, b163_11Card], [B163_12_NAMES, b163_12Card], [B163_13_NAMES, b163_13Card], [B163_14_NAMES, b163_14Card], [B163_15_NAMES, b163_15Card], [B163_16_NAMES, b163_16Card], [B163_17_NAMES, b163_17Card], [B163_18_NAMES, b163_18Card], [B163_19_NAMES, b163_19Card]];
export function batch163Card(name: string): GeneratedCard | null { for (const [names, make] of B163_CARDS) { if (names.includes(name)) return make(name); } return null; }
