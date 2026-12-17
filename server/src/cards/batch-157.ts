// @ts-nocheck
// バッチ157: ようこそ実力至上主義の教室へ残り14枚+干物妹！うまるちゃん先頭6枚(ぼんば=本場猛として登録)。新ギミック「干物妹の日常」(うまる同士+7%/体、battle.tsx hmr157Mult)、「実力至上主義の絆」をよう実全26枚に拡張。
// カードデータ（作品別ファイル。旧 generate.ts L24389-L24471）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ157: ようこそ実力至上主義の教室へ残り14枚+干物妹！うまるちゃん先頭6枚(ぼんば=本場猛として登録)。新ギミック「干物妹の日常」(うまる同士+7%/体、battle.tsx hmr157Mult)、「実力至上主義の絆」をよう実全26枚に拡張。
export const B157_0_NAMES = ["龍園翔", "りゅうえんかける", "龍園", "りゅうえん", "翔（ようこそ実力至上主義の教室へ）", "かける", "Kakeru Ryuen"];
export function b157_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Cクラスの暴君", classId: "fighter", elementId: "dark", subElementId: "battle", hp: 272, atk: 47, spd: 44, form: "humanoid", species: "yjskakeru", skin: "#ffe3d0", hair: "#8a2a5e", primary: "#a51f2d", secondary: "#ffffff", accent: "#b07cff", s1: ["恐怖による支配", 294, "dark"], d1: "恐怖の圧で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["Cクラスの暴力", 168, "battle"], d2: "暴力の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["恐怖による支配", "敵カードが全て健在の間、与ダメが30%アップする。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_1_NAMES = ["伊吹澪", "いぶきみお", "伊吹", "いぶき", "澪（ようこそ実力至上主義の教室へ）", "みお", "Mio Ibuki"];
export function b157_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Cクラスの武闘派", classId: "fighter", elementId: "water", subElementId: "battle", hp: 264, atk: 46, spd: 48, form: "humanoid", species: "yjsmio", skin: "#ffe3d0", hair: "#2a4d9b", primary: "#a51f2d", secondary: "#ffffff", accent: "#7cc7ff", s1: ["伊吹の蹴り", 292, "battle"], d1: "鋭い蹴りで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["水面の連撃", 166, "water"], d2: "水面のような連撃で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["龍園への反発", "弱点をつかれると、こうげきが最大までアップする。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_2_NAMES = ["椎名ひより", "しいなひより", "ひより（ようこそ実力至上主義の教室へ）", "ひより", "Hiyori Shiina"];
export function b157_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "本の虫", classId: "mage", elementId: "light", subElementId: "psycho", hp: 252, atk: 42, spd: 40, form: "humanoid", species: "yjshiyori", skin: "#ffe3d0", hair: "#e8e4f2", primary: "#a51f2d", secondary: "#ffffff", accent: "#b07cff", s1: ["読書の世界", 286, "psycho"], d1: "本の世界へ引き込んで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["ひよりの手当て回復", 150, "light"], d2: "味方1人のHPを回復する。", ab: ["静かな観察眼", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_3_NAMES = ["神崎隆二", "かんざきりゅうじ", "隆二", "りゅうじ", "Ryuji Kanzaki"];
export function b157_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Bクラスの参謀", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 262, atk: 45, spd: 43, form: "humanoid", species: "yjsryuji", skin: "#ffe3d0", hair: "#5a3a7a", primary: "#a51f2d", secondary: "#ffffff", accent: "#b07cff", s1: ["神崎の策", 290, "psycho"], d1: "冷静な策で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["Bクラスの連携嵐", 164, "metal"], d2: "連携の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["一之瀬を支える", "すべてのカードの攻撃は必ず命中する。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_4_NAMES = ["堀北学", "ほりきたまなぶ", "学（ようこそ実力至上主義の教室へ）", "まなぶ", "Manabu Horikita"];
export function b157_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生徒会長", classId: "fighter", elementId: "metal", subElementId: "psycho", hp: 274, atk: 47, spd: 45, form: "humanoid", species: "yjsmanabu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#a51f2d", secondary: "#ffffff", accent: "#c8ccd8", s1: ["生徒会長の威圧", 296, "psycho"], d1: "威圧の視線で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["学の武道", 290, "metal"], d2: "武道の技で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", ab: ["歴代最強の生徒会長", "このカードは場の効果による影響を一切受けない。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_5_NAMES = ["南雲雅", "なぐもみやび", "雅（ようこそ実力至上主義の教室へ）", "みやび", "Miyabi Nagumo"];
export function b157_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "次期生徒会長", classId: "mage", elementId: "light", subElementId: "faker", hp: 266, atk: 46, spd: 47, form: "humanoid", species: "yjsmiyabi", skin: "#ffe3d0", hair: "#f2d06b", primary: "#a51f2d", secondary: "#ffffff", accent: "#f4c92f", s1: ["南雲の実力主義", 294, "light"], d1: "実力主義の圧で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["個人の実力嵐", 168, "faker"], d2: "個人の実力を競う嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["完全実力主義", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_6_NAMES = ["橘茜", "たちばなあかね", "茜（ようこそ実力至上主義の教室へ）", "あかね", "Akane Tachibana"];
export function b157_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生徒会書記", classId: "mage", elementId: "metal", subElementId: "light", hp: 254, atk: 43, spd: 44, form: "humanoid", species: "yjsakane", skin: "#ffe3d0", hair: "#2a3a5e", primary: "#a51f2d", secondary: "#ffffff", accent: "#7cc7ff", s1: ["書記の記録", 286, "metal"], d1: "記録の圧で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["茜の応援回復", 160, "light"], d2: "味方全体のHPを回復する。", ab: ["堀北会長への忠誠", "攻撃後に追加で1ダメージを与える。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_7_NAMES = ["茶柱佐枝", "ちゃばしらさえ", "茶柱", "ちゃばしら", "佐枝", "さえ", "Sae Chabashira"];
export function b157_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Dクラス担任", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 268, atk: 46, spd: 42, form: "humanoid", species: "yjssae", skin: "#ffe3d0", hair: "#6a4230", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["茶柱の指導", 292, "dark"], d1: "冷徹な指導で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["退学の宣告", 294, "psycho"], d2: "退学の宣告で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["Aクラスへの執念", "場がリバースになっていると、与ダメが30%アップする。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_8_NAMES = ["星之宮知恵", "ほしのみやちえ", "星之宮", "ほしのみや", "知恵（ようこそ実力至上主義の教室へ）", "ちえ", "Chie Hoshinomiya"];
export function b157_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Bクラス担任", classId: "mage", elementId: "lovely", subElementId: "light", hp: 258, atk: 44, spd: 43, form: "humanoid", species: "yjschie", skin: "#ffe3d0", hair: "#d9a06b", primary: "#ffb7d5", secondary: "#ffffff", accent: "#ff8fc7", s1: ["知恵のからかい", 288, "lovely"], d1: "からかいの笑顔で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["星之宮の保健室回復", 160, "light"], d2: "味方全体のHPを回復する。", ab: ["茶柱の親友", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_9_NAMES = ["七瀬翼", "ななせつばさ", "翼（ようこそ実力至上主義の教室へ）", "つばさ", "Tsubasa Nanase"];
export function b157_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "1年Dクラスの後輩", classId: "fighter", elementId: "wind", subElementId: "lovely", hp: 256, atk: 44, spd: 48, form: "humanoid", species: "yjstsubasa", skin: "#ffe3d0", hair: "#f2d06b", primary: "#a51f2d", secondary: "#ffffff", accent: "#7cc7ff", s1: ["七瀬の格闘術", 290, "battle"], d1: "格闘術で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["翼の疾風", 164, "wind"], d2: "疾風の動きで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["松雄への復讐心", "3ターン目まで、わざの威力が半減する。3ターン目からわざの威力が1.5倍になる。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_10_NAMES = ["宝泉和臣", "ほうせんかずおみ", "宝泉", "ほうせん", "和臣", "かずおみ", "Kazuomi Hosen"];
export function b157_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "1年Dクラスの暴君", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 282, atk: 48, spd: 41, form: "humanoid", species: "yjskazuomi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#a51f2d", secondary: "#ffffff", accent: "#e8862a", s1: ["宝泉の拳", 298, "battle"], d1: "豪快な拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["暴力の支配嵐", 170, "earth"], d2: "暴力の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["圧倒的な体格", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_11_NAMES = ["天沢一夏", "あまさわいちか", "天沢", "あまさわ", "一夏", "いちか", "Ichika Amasawa"];
export function b157_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ホワイトルームの刺客", classId: "fighter", elementId: "flame", subElementId: "dark", hp: 260, atk: 46, spd: 50, form: "humanoid", species: "yjsichika", skin: "#ffe3d0", hair: "#d92b3a", primary: "#a51f2d", secondary: "#ffffff", accent: "#ff8fc7", s1: ["一夏のからかい", 292, "flame"], d1: "からかいの圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["ホワイトルームの格闘", 294, "dark"], d2: "ホワイトルーム仕込みの格闘で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["綾小路への興味", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_12_NAMES = ["八神拓也", "やがみたくや", "拓也（ようこそ実力至上主義の教室へ）", "たくや", "Takuya Yagami"];
export function b157_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ホワイトルームの優等生", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 262, atk: 45, spd: 46, form: "humanoid", species: "yjstakuya", skin: "#ffe3d0", hair: "#a9805a", primary: "#a51f2d", secondary: "#ffffff", accent: "#b07cff", s1: ["八神の策謀", 292, "psycho"], d1: "策謀で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["優等生の微笑み嵐", 166, "faker"], d2: "微笑みの嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["綾小路を超える", "弱点をつかれると、こうげきが最大までアップする。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_13_NAMES = ["月城常成", "つきしろときなり", "月城", "つきしろ", "常成", "ときなり", "つきしろつねなり", "Tokinari Tsukishiro"];
export function b157_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "理事長代理", classId: "mage", elementId: "dark", subElementId: "metal", hp: 270, atk: 46, spd: 40, form: "humanoid", species: "yjstokinari", skin: "#ffe3d0", hair: "#6a4230", primary: "#23232e", secondary: "#ffffff", accent: "#c8ccd8", s1: ["理事長代理の権力", 294, "dark"], d1: "権力の圧で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["退学工作", 168, "metal"], d2: "退学工作の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["ホワイトルームの手先", "このカードは場の効果による影響を一切受けない。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_14_NAMES = ["土間うまる", "どまうまる", "うまる", "土間埋", "どまうまる（干物妹！うまるちゃん）", "Umaru Doma"];
export function b157_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "干物妹", classId: "mage", elementId: "lovely", subElementId: "flame", hp: 258, atk: 45, spd: 47, form: "humanoid", species: "hmrumaru", skin: "#ffe3d0", hair: "#e8a12a", primary: "#e8862a", secondary: "#ffffff", accent: "#ff8fc7", s1: ["うまるのわがまま", 290, "lovely"], d1: "わがままの圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["コーラとポテチ嵐", 166, "flame"], d2: "コーラとポテチの嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["外では完璧、家では干物", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。干物妹の日常：自分以外の干物妹！うまるちゃんの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_15_NAMES = ["土間タイヘイ", "どまたいへい", "タイヘイ", "土間大平", "たいへい", "Taihei Doma"];
export function b157_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "うまるの兄", classId: "mage", elementId: "light", subElementId: "earth", hp: 266, atk: 44, spd: 42, form: "humanoid", species: "hmrtaihei", skin: "#ffe3d0", hair: "#6a4230", primary: "#ffffff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["タイヘイの説教", 286, "light"], d1: "説教の言葉で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["兄の手料理回復", 160, "earth"], d2: "味方全体のHPを回復する。", ab: ["妹思いの兄", "攻撃後に追加で1ダメージを与える。干物妹の日常：自分以外の干物妹！うまるちゃんの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_16_NAMES = ["海老名菜々", "えびななな", "海老名", "えびな", "菜々", "なな", "Nana Ebina"];
export function b157_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "恥ずかしがり屋", classId: "mage", elementId: "lovely", subElementId: "water", hp: 250, atk: 42, spd: 41, form: "humanoid", species: "hmrnana", skin: "#ffe3d0", hair: "#a51f2d", primary: "#2a4d9b", secondary: "#ffffff", accent: "#ff8fc7", s1: ["菜々の赤面", 284, "lovely"], d1: "赤面の圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["海老名の手当て回復", 150, "water"], d2: "味方1人のHPを回復する。", ab: ["田舎から上京", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。干物妹の日常：自分以外の干物妹！うまるちゃんの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_17_NAMES = ["本場切絵", "もとばきりえ", "切絵", "きりえ", "Kirie Motoba"];
export function b157_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "師匠を慕う少女", classId: "fighter", elementId: "dark", subElementId: "metal", hp: 260, atk: 46, spd: 46, form: "humanoid", species: "hmrkirie", skin: "#ffe3d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#b07cff", s1: ["切絵の木刀", 292, "metal"], d1: "木刀で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["にらみの圧", 164, "dark"], d2: "にらみの圧で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["極度の人見知り", "敵カードが全て健在の間、与ダメが30%アップする。干物妹の日常：自分以外の干物妹！うまるちゃんの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_18_NAMES = ["橘・シルフィンフォード", "たちばなしるふぃんふぉーど", "橘シルフィンフォード", "たちばなしるふぃんふぉーど（干物妹！うまるちゃん）", "シルフィンフォード", "しるふぃんふぉーど", "シルフィン", "しるふぃん", "Sylphinford Tachibana"];
export function b157_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元気な帰国子女", classId: "fighter", elementId: "wind", subElementId: "lovely", hp: 256, atk: 44, spd: 49, form: "humanoid", species: "hmrsylphin", skin: "#ffe3d0", hair: "#7cc7ff", primary: "#2a4d9b", secondary: "#ffffff", accent: "#ff8fc7", s1: ["シルフィンの元気", 288, "wind"], d1: "元気いっぱいの圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["星の瞳嵐", 166, "lovely"], d2: "星の瞳の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["うまると互角の天才", "すべてのカードの攻撃は必ず命中する。干物妹の日常：自分以外の干物妹！うまるちゃんの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_19_NAMES = ["本場猛", "もとばたけし", "ぼんば", "ボンバ", "本場", "もとば", "猛（干物妹！うまるちゃん）", "たけし", "Takeshi Motoba"];
export function b157_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アフロの兄", classId: "fighter", elementId: "flame", subElementId: "earth", hp: 272, atk: 46, spd: 40, form: "humanoid", species: "hmrbomba", skin: "#ffe3d0", hair: "#1a1a22", primary: "#3ecf5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ぼんばのアフロ", 290, "flame"], d1: "アフロの圧で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["豪快な笑い嵐", 168, "earth"], d2: "豪快な笑いの嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", ab: ["デリカシーのなさ", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。干物妹の日常：自分以外の干物妹！うまるちゃんの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B157_CARDS: [string[], (name: string) => GeneratedCard][] = [[B157_0_NAMES, b157_0Card], [B157_1_NAMES, b157_1Card], [B157_2_NAMES, b157_2Card], [B157_3_NAMES, b157_3Card], [B157_4_NAMES, b157_4Card], [B157_5_NAMES, b157_5Card], [B157_6_NAMES, b157_6Card], [B157_7_NAMES, b157_7Card], [B157_8_NAMES, b157_8Card], [B157_9_NAMES, b157_9Card], [B157_10_NAMES, b157_10Card], [B157_11_NAMES, b157_11Card], [B157_12_NAMES, b157_12Card], [B157_13_NAMES, b157_13Card], [B157_14_NAMES, b157_14Card], [B157_15_NAMES, b157_15Card], [B157_16_NAMES, b157_16Card], [B157_17_NAMES, b157_17Card], [B157_18_NAMES, b157_18Card], [B157_19_NAMES, b157_19Card]];
export function batch157Card(name: string): GeneratedCard | null { for (const [names, make] of B157_CARDS) { if (names.includes(name)) return make(name); } return null; }
