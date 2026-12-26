// @ts-nocheck
// バッチ158: 干物妹！うまるちゃん残り(アレックス=橘・アレックス、叶課長=金剛叶として統合し3枚)+宇崎ちゃんは遊びたい！10枚(桜井の母=桜井春子として統合)+エロマンガ先生7枚(獅童国光は獅堂国光として登録)。新ギミック「遊びたい！の絆」「ラノベ作家の絆」(各+7%/体)、「干物妹の日常」をうまる全9枚に拡張。
// カードデータ（作品別ファイル。旧 generate.ts L24472-L24554）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ158: 干物妹！うまるちゃん残り(アレックス=橘・アレックス、叶課長=金剛叶として統合し3枚)+宇崎ちゃんは遊びたい！10枚(桜井の母=桜井春子として統合)+エロマンガ先生7枚(獅童国光は獅堂国光として登録)。新ギミック「遊びたい！の絆」「ラノベ作家の絆」(各+7%/体)、「干物妹の日常」をうまる全9枚に拡張。
export const B158_0_NAMES = ["橘・アレックス", "たちばなあれっくす", "タチバナアレックス", "橘アレックス", "アレックス（干物妹！うまるちゃん）", "アレックス", "Alex Tachibana"];
export function b158_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オタクな後輩", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 260, atk: 44, spd: 46, form: "humanoid", species: "hmralex", skin: "#ffe3d0", hair: "#f2d06b", primary: "#3a4a6b", secondary: "#ffffff", accent: "#7cc7ff", s1: ["シャフ度の構え", 288, "wind"], d1: "シャフ度の構えで敵1体を近距離から打つ。20%の確率で相手を幻状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["フィギュア愛嵐", 166, "lovely"], d2: "フィギュア愛の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["特別採用枠", "すべてのカードの攻撃は必ず命中する。干物妹の日常：自分以外の干物妹！うまるちゃんの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_1_NAMES = ["金剛ヒカリ", "こんごうひかり", "コウゴウヒカリ", "ヒカリ（干物妹！うまるちゃん）", "Hikari Kongou"]; // nda-hikari-v2 裸名ヒカリはゼノブレイド2/ポケットモンスターと候補選択のため外す
export function b158_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特進クラスの才媛", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 254, atk: 45, spd: 47, form: "humanoid", species: "hmrhikari", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a3e", secondary: "#ffffff", accent: "#b07cff", s1: ["ヒカリのプライド", 290, "psycho"], d1: "プライドの圧で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["特進クラスの圧", 164, "metal"], d2: "特進クラスの圧で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["姉への対抗心", "敵カードが全て健在の間、与ダメが30%アップする。干物妹の日常：自分以外の干物妹！うまるちゃんの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_2_NAMES = ["金剛叶", "こんごうかなう", "コウゴウカナウ", "叶課長", "かなうかちょう", "カナウカチョウ", "叶（干物妹！うまるちゃん）", "かなう", "Kanau Kongou"];
export function b158_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "課長", classId: "mage", elementId: "light", subElementId: "faker", hp: 268, atk: 46, spd: 43, form: "humanoid", species: "hmrkanau", skin: "#ffe3d0", hair: "#c89a6b", primary: "#5a5a6e", secondary: "#ffffff", accent: "#f4c92f", s1: ["ぬるぅの圧", 292, "light"], d1: "ぬるぅの圧で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["課長の号令回復", 160, "light"], d2: "味方全体のHPを回復する。", ab: ["社長令嬢", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。干物妹の日常：自分以外の干物妹！うまるちゃんの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_3_NAMES = ["宇崎花", "うざきはな", "ウザキハナ", "花（宇崎ちゃんは遊びたい！）", "はな", "Hana Uzaki"];
export function b158_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "遊びたい後輩", classId: "fighter", elementId: "lovely", subElementId: "wind", hp: 258, atk: 45, spd: 49, form: "humanoid", species: "uzkhana", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#d43a2a", secondary: "#ffffff", accent: "#ff8fc7", s1: ["せんぱい遊びましょう", 290, "lovely"], d1: "からかいの圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["宇崎ちゃんのからかい嵐", 168, "wind"], d2: "からかいの嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["すごい圧", "攻撃後に追加で1ダメージを与える。遊びたい！の絆：自分以外の宇崎ちゃんは遊びたい！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_4_NAMES = ["桜井真一", "さくらいしんいち", "サクライシンイチ", "真一（宇崎ちゃんは遊びたい！）", "しんいち", "Shinichi Sakurai"];
export function b158_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ぼっちの先輩", classId: "fighter", elementId: "brave", subElementId: "earth", hp: 272, atk: 47, spd: 40, form: "humanoid", species: "uzkshinichi", skin: "#ffe3d0", hair: "#23232e", primary: "#6b4a2f", secondary: "#ffffff", accent: "#7cc7ff", s1: ["桜井の筋肉", 294, "brave"], d1: "鍛えた筋肉で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["カフェの落ち着き回復", 150, "earth"], d2: "味方1人のHPを回復する。", ab: ["一人の時間", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。遊びたい！の絆：自分以外の宇崎ちゃんは遊びたい！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_5_NAMES = ["亜細亜実", "あさいあみ", "アサイアミ", "亜実", "あみ", "Ami Asai"];
export function b158_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "見守る先輩", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 256, atk: 43, spd: 45, form: "humanoid", species: "uzkami", skin: "#ffe3d0", hair: "#4a2f28", primary: "#ffffff", secondary: "#ffffff", accent: "#ff8fc7", s1: ["亜実の観察眼", 286, "psycho"], d1: "観察眼の圧で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["筋肉観察嵐", 164, "lovely"], d2: "筋肉観察の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["見守り上手", "すべてのカードの攻撃は必ず命中する。遊びたい！の絆：自分以外の宇崎ちゃんは遊びたい！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_6_NAMES = ["榊逸仁", "さかきいつひと", "サカキイツヒト", "逸仁", "いつひと", "Itsuhito Sakaki"];
export function b158_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イケメンの友人", classId: "fighter", elementId: "light", subElementId: "wind", hp: 264, atk: 45, spd: 48, form: "humanoid", species: "uzksakaki", skin: "#ffe3d0", hair: "#e8c85a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["榊の爽やかさ", 288, "light"], d1: "爽やかさの圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["旅行土産嵐", 166, "wind"], d2: "旅行土産の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["お節介な助言", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。遊びたい！の絆：自分以外の宇崎ちゃんは遊びたい！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_7_NAMES = ["宇崎月", "うざきつき", "ウザキツキ", "月（宇崎ちゃんは遊びたい！）", "つき", "Tsuki Uzaki"];
export function b158_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "若く見える母", classId: "mage", elementId: "lovely", subElementId: "light", hp: 262, atk: 44, spd: 41, form: "humanoid", species: "uzktsuki", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#7fae6b", secondary: "#ffffff", accent: "#ff8fc7", s1: ["月の母性", 288, "lovely"], d1: "母性の圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["宇崎家の食卓回復", 160, "light"], d2: "味方全体のHPを回復する。", ab: ["娘を思う母", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。遊びたい！の絆：自分以外の宇崎ちゃんは遊びたい！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_8_NAMES = ["宇崎柳", "うざきやなぎ", "ウザキヤナギ", "柳（宇崎ちゃんは遊びたい！）", "やなぎ", "Yanagi Uzaki"];
export function b158_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "好奇心旺盛な妹", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 250, atk: 42, spd: 46, form: "humanoid", species: "uzkyanagi", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#3a3a5e", secondary: "#ffffff", accent: "#b07cff", s1: ["柳の妄想", 286, "psycho"], d1: "妄想の圧で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["姉の彼氏探し嵐", 164, "dark"], d2: "彼氏探しの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["妄想力", "敵カードが全て健在の間、与ダメが30%アップする。遊びたい！の絆：自分以外の宇崎ちゃんは遊びたい！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_9_NAMES = ["宇崎桐", "うざききり", "ウザキキリ", "桐（宇崎ちゃんは遊びたい！）", "きり", "Kiri Uzaki"];
export function b158_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷静な弟", classId: "fighter", elementId: "metal", subElementId: "water", hp: 260, atk: 45, spd: 44, form: "humanoid", species: "uzkkiri", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#23232e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["桐のツッコミ", 290, "metal"], d1: "鋭いツッコミで敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["宇崎家の日常嵐", 166, "water"], d2: "日常の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["家族思いの弟", "攻撃後に追加で1ダメージを与える。遊びたい！の絆：自分以外の宇崎ちゃんは遊びたい！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_10_NAMES = ["桜井志郎", "さくらいしろう", "サクライシロウ", "志郎（宇崎ちゃんは遊びたい！）", "しろう", "Shirou Sakurai"];
export function b158_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "柔道家の父", classId: "fighter", elementId: "brave", subElementId: "metal", hp: 276, atk: 48, spd: 38, form: "humanoid", species: "uzkshirou", skin: "#ffe3d0", hair: "#23232e", primary: "#ffffff", secondary: "#ffffff", accent: "#d43a2a", s1: ["志郎の一本背負い", 296, "brave"], d1: "一本背負いで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["桜井家の威厳", 290, "metal"], d2: "威厳の圧で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", ab: ["息子に負けない父", "弱点をつかれると、こうげきが最大までアップする。遊びたい！の絆：自分以外の宇崎ちゃんは遊びたい！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_11_NAMES = ["桜井春子", "さくらいはるこ", "サクライハルコ", "桜井の母", "さくらいの母", "春子（宇崎ちゃんは遊びたい！）", "はるこ", "Haruko Sakurai"];
export function b158_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桜井家最強の母", classId: "fighter", elementId: "brave", subElementId: "light", hp: 270, atk: 47, spd: 42, form: "humanoid", species: "uzkharuko", skin: "#ffe3d0", hair: "#2a2a2e", primary: "#8a5a7a", secondary: "#ffffff", accent: "#ffd7ec", s1: ["春子の一本背負い", 294, "brave"], d1: "一本背負いで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["母の見守り回復", 160, "light"], d2: "味方全体のHPを回復する。", ab: ["家族の要", "このカードは場の効果による影響を一切受けない。遊びたい！の絆：自分以外の宇崎ちゃんは遊びたい！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_12_NAMES = ["宇崎藤生", "うざきふじお", "ウザキフジオ", "藤生（宇崎ちゃんは遊びたい！）", "ふじお", "藤先生", "Fujio Uzaki"];
export function b158_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジムトレーナーの父", classId: "fighter", elementId: "brave", subElementId: "flame", hp: 274, atk: 48, spd: 39, form: "humanoid", species: "uzkfujio", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#d43a2a", secondary: "#ffffff", accent: "#f4c92f", s1: ["藤先生の指導", 295, "brave"], d1: "熱い指導で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["筋トレ嵐", 168, "flame"], d2: "筋トレの嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["娘を守る父", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。遊びたい！の絆：自分以外の宇崎ちゃんは遊びたい！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_13_NAMES = ["和泉紗霧", "いずみさぎり", "イズミサギリ", "紗霧（エロマンガ先生）", "さぎり", "エロマンガ先生", "Sagiri Izumi"];
export function b158_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "引きこもり絵師", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 252, atk: 45, spd: 47, form: "humanoid", species: "emgsagiri", skin: "#ffe3d0", hair: "#e8e4f2", primary: "#ff8fc7", secondary: "#ffffff", accent: "#7cc7ff", s1: ["エロマンガ先生の絵", 292, "lovely"], d1: "絵の圧で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["紗霧のイラスト嵐", 166, "psycho"], d2: "イラストの嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["部屋から出ない絵師", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。ラノベ作家の絆：自分以外のエロマンガ先生の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_14_NAMES = ["和泉正宗", "いずみまさむね", "イズミマサムネ", "正宗（エロマンガ先生）", "まさむね", "Masamune Izumi"];
export function b158_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ラノベ作家", classId: "mage", elementId: "light", subElementId: "brave", hp: 260, atk: 44, spd: 43, form: "humanoid", species: "emgmasamune", skin: "#ffe3d0", hair: "#23232e", primary: "#3a6ad4", secondary: "#ffffff", accent: "#f4c92f", s1: ["正宗の原稿", 288, "light"], d1: "原稿の圧で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["世界を救う物語嵐", 166, "brave"], d2: "物語の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", ab: ["妹を守る兄", "攻撃後に追加で1ダメージを与える。ラノベ作家の絆：自分以外のエロマンガ先生の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_15_NAMES = ["山田エルフ", "やまだえるふ", "ヤマダエルフ", "エルフ（エロマンガ先生）", "えるふ", "Elf Yamada"];
export function b158_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "隣のお嬢様作家", classId: "mage", elementId: "wind", subElementId: "light", hp: 254, atk: 45, spd: 48, form: "humanoid", species: "emgelf", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#ffffff", accent: "#ff8fc7", s1: ["エルフの小説", 290, "wind"], d1: "小説の圧で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["世界制覇の野望嵐", 168, "light"], d2: "野望の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["花嫁修業完璧", "すべてのカードの攻撃は必ず命中する。ラノベ作家の絆：自分以外のエロマンガ先生の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_16_NAMES = ["千寿ムラマサ", "せんじゅむらまさ", "センジュムラマサ", "ムラマサ（エロマンガ先生）", "むらまさ", "Muramasa Senju"];
export function b158_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幻想妖刀伝の作者", classId: "fighter", elementId: "metal", subElementId: "dark", hp: 258, atk: 46, spd: 44, form: "humanoid", species: "emgmuramasa", skin: "#ffe3d0", hair: "#1a1a22", primary: "#7a2a3e", secondary: "#ffffff", accent: "#c8ccd8", s1: ["幻想妖刀伝", 294, "metal"], d1: "妖刀の圧で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["手書き原稿嵐", 166, "dark"], d2: "手書き原稿の嵐で敵全体を近距離から打つ。20%の確率で相手を封印状態にする。", ab: ["超アナログ作家", "敵カードが全て健在の間、与ダメが30%アップする。ラノベ作家の絆：自分以外のエロマンガ先生の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_17_NAMES = ["高砂智恵", "たかさごともえ", "タカサゴトモエ", "智恵（エロマンガ先生）", "ともえ", "Tomoe Takasago"];
export function b158_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "たかさご書店の看板娘", classId: "mage", elementId: "earth", subElementId: "lovely", hp: 256, atk: 43, spd: 42, form: "humanoid", species: "emgtomoe", skin: "#ffe3d0", hair: "#23232e", primary: "#7fae6b", secondary: "#ffffff", accent: "#ffd7ec", s1: ["智恵のおすすめ", 286, "earth"], d1: "おすすめの圧で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["書店の癒し回復", 150, "lovely"], d2: "味方1人のHPを回復する。", ab: ["ラノベ愛", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。ラノベ作家の絆：自分以外のエロマンガ先生の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_18_NAMES = ["神野めぐみ", "じんのめぐみ", "ジンノメグミ", "めぐみん", "Megumi Jinno"];
export function b158_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "学級委員長", classId: "fighter", elementId: "wind", subElementId: "lovely", hp: 250, atk: 42, spd: 49, form: "humanoid", species: "emgmegumi", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#ff8fc7", s1: ["めぐみんの人脈", 288, "wind"], d1: "人脈の圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["クラス全員友達嵐", 166, "lovely"], d2: "友達の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["人望の厚さ", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。ラノベ作家の絆：自分以外のエロマンガ先生の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_19_NAMES = ["獅堂国光", "しどうくにみつ", "シドウクニミツ", "獅童国光", "国光（エロマンガ先生）", "くにみつ", "Kunimitsu Shidou"];
export function b158_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爽やかイケメン作家", classId: "mage", elementId: "light", subElementId: "earth", hp: 262, atk: 44, spd: 45, form: "humanoid", species: "emgkunimitsu", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#ffffff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["国光の小説", 290, "light"], d1: "小説の圧で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["お菓子作り回復", 160, "earth"], d2: "味方全体のHPを回復する。", ab: ["酒に弱い作家", "弱点をつかれると、こうげきが最大までアップする。ラノベ作家の絆：自分以外のエロマンガ先生の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B158_CARDS: [string[], (name: string) => GeneratedCard][] = [[B158_0_NAMES, b158_0Card], [B158_1_NAMES, b158_1Card], [B158_2_NAMES, b158_2Card], [B158_3_NAMES, b158_3Card], [B158_4_NAMES, b158_4Card], [B158_5_NAMES, b158_5Card], [B158_6_NAMES, b158_6Card], [B158_7_NAMES, b158_7Card], [B158_8_NAMES, b158_8Card], [B158_9_NAMES, b158_9Card], [B158_10_NAMES, b158_10Card], [B158_11_NAMES, b158_11Card], [B158_12_NAMES, b158_12Card], [B158_13_NAMES, b158_13Card], [B158_14_NAMES, b158_14Card], [B158_15_NAMES, b158_15Card], [B158_16_NAMES, b158_16Card], [B158_17_NAMES, b158_17Card], [B158_18_NAMES, b158_18Card], [B158_19_NAMES, b158_19Card]];
export function batch158Card(name: string): GeneratedCard | null { for (const [names, make] of B158_CARDS) { if (names.includes(name)) return make(name); } return null; }
