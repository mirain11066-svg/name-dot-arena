// @ts-nocheck
// バッチ156: キルラキル残り9枚(満艦飾太郎・北条院聖斗は実在せず無視)+ようこそ実力至上主義の教室へ11枚(綾小路清隆は追加済み無視)。新ギミック「実力至上主義の絆」(よう実同士+7%/体、battle.tsx yjs156Mult)、「生命戦維の絆」をキルラキル全17枚に拡張。新わざ「与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる」汎用実装。
// カードデータ（作品別ファイル。旧 generate.ts L24306-L24388）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ156: キルラキル残り9枚(満艦飾太郎・北条院聖斗は実在せず無視)+ようこそ実力至上主義の教室へ11枚(綾小路清隆は追加済み無視)。新ギミック「実力至上主義の絆」(よう実同士+7%/体、battle.tsx yjs156Mult)、「生命戦維の絆」をキルラキル全17枚に拡張。新わざ「与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる」汎用実装。
export const B156_0_NAMES = ["犬牟田宝火", "いぬむたほうか", "犬牟田", "いぬむた", "宝火", "ほうか", "Hoka Inumuta"];
export function b156_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "情報戦略部委員長", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 262, atk: 45, spd: 46, form: "humanoid", species: "klkhouka", skin: "#ffe3d0", hair: "#7cc7ff", primary: "#ffffff", secondary: "#2a4d9b", accent: "#7cc7ff", s1: ["探知の装", 292, "psycho"], d1: "探知の装で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["情報解析嵐", 166, "metal"], d2: "解析データの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["最小の労力で最大の効果", "すべてのカードの攻撃は必ず命中する。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_1_NAMES = ["蟇郡苛", "がまごおりいら", "蟇郡", "がまごおり", "苛", "いら", "Ira Gamagoori"];
export function b156_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風紀部委員長", classId: "fighter", elementId: "battle", subElementId: "metal", hp: 278, atk: 47, spd: 40, form: "humanoid", species: "klkira", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#d92b3a", accent: "#c8ccd8", s1: ["縛の装", 296, "battle"], d1: "縛の装の鞭で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["風紀の怒号", 168, "metal"], d2: "風紀の怒号で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["絶対の忠誠", "敵カードが全て健在の間、与ダメが30%アップする。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_2_NAMES = ["蛇崩乃音", "じゃくずれののん", "蛇崩", "じゃくずれ", "乃音", "ののん", "Nonon Jakuzure"];
export function b156_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "文化部統括委員長", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 258, atk: 46, spd: 47, form: "humanoid", species: "klknonon", skin: "#ffe3d0", hair: "#ff8fc7", primary: "#ffffff", secondary: "#ff8fc7", accent: "#ff8fc7", s1: ["奏の装", 294, "wind"], d1: "奏の装の音波で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["奏の装・最終楽章", 170, "lovely"], d2: "最終楽章の音波で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", ab: ["皐月ちゃんの幼馴染", "弱点をつかれると、こうげきが最大までアップする。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_3_NAMES = ["満艦飾薔薇蔵", "まんかんしょくばらぞう", "薔薇蔵", "ばらぞう", "Barazo Mankanshoku"];
export function b156_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "裏医者", classId: "mage", elementId: "horror", subElementId: "metal", hp: 256, atk: 43, spd: 39, form: "humanoid", species: "klkbarazo", skin: "#ffe3d0", hair: "#6a4230", primary: "#ffffff", secondary: "#7cc7ff", accent: "#d92b3a", s1: ["ヤブ医者の手術", 286, "metal"], d1: "怪しい手術道具で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["謎肉コロッケ回復", 150, "lovely"], d2: "味方1人のHPを回復する。", ab: ["殺した数の方が多い", "攻撃後に追加で1ダメージを与える。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_4_NAMES = ["満艦飾好代", "まんかんしょくすくよ", "好代", "すくよ", "Sukuyo Mankanshoku"];
export function b156_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "満艦飾家の母", classId: "mage", elementId: "lovely", subElementId: "light", hp: 254, atk: 42, spd: 40, form: "humanoid", species: "klksukuyo", skin: "#ffe3d0", hair: "#6a4230", primary: "#ffb7d5", secondary: "#ffffff", accent: "#ff8fc7", s1: ["謎コロッケ", 284, "lovely"], d1: "謎コロッケを敵1体に近距離からぶつける。20%の確率で相手を興奮状態にする。", s2: ["母の食卓回復", 160, "light"], d2: "味方全体のHPを回復する。", ab: ["家族の食卓", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_5_NAMES = ["満艦飾又郎", "まんかんしょくまたろう", "又郎", "またろう", "Mataro Mankanshoku"];
export function b156_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スラムの悪ガキ", classId: "fighter", elementId: "faker", subElementId: "wind", hp: 250, atk: 42, spd: 49, form: "humanoid", species: "klkmataro", skin: "#ffe3d0", hair: "#a9805a", primary: "#1a1a22", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["財布スリ", 282, "faker"], d1: "財布をすり取って敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["スラムの悪ガキ嵐", 160, "wind"], d2: "悪ガキの勢いで敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["姐御への忠誠", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_6_NAMES = ["黄長瀬紬", "きながせつむぐ", "黄長瀬", "きながせ", "紬", "つむぐ", "Tsumugu Kinagase"];
export function b156_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヌーディスト・ビーチの狙撃手", classId: "fighter", elementId: "metal", subElementId: "dark", hp: 270, atk: 47, spd: 46, form: "humanoid", species: "klktsumugu", skin: "#ffe3d0", hair: "#d92b3a", primary: "#1a1a22", secondary: "#3a3a44", accent: "#d92b3a", s1: ["生命戦維を断つ針", 296, "metal"], d1: "生命戦維を断つ針で敵1体を遠距離から撃つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["針の雨", 168, "dark"], d2: "針の雨で敵全体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", ab: ["神衣への憎悪", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_7_NAMES = ["宝多金男", "たからだかねお", "宝多", "たからだ", "金男", "かねお", "Kaneo Takarada"];
export function b156_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宝多財閥の御曹司", classId: "mage", elementId: "faker", subElementId: "light", hp: 260, atk: 44, spd: 43, form: "humanoid", species: "klkkaneo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#f4c92f", secondary: "#1a1a22", accent: "#f4c92f", s1: ["金の力", 290, "faker"], d1: "札束の力で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["大阪マネー嵐", 166, "light"], d2: "金の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["金で解決", "場がリバースになっていると、与ダメが30%アップする。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_8_NAMES = ["伊織糸郎", "いおりしろう", "伊織", "いおり", "糸郎（キルラキル）", "しろう", "Shiro Iori"];
export function b156_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "縫製部部長", classId: "mage", elementId: "metal", subElementId: "psycho", hp: 264, atk: 45, spd: 44, form: "humanoid", species: "klkshiro", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#1a1a22", accent: "#e8862a", s1: ["極制服縫製", 288, "metal"], d1: "縫製の針で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["生命戦維の糸嵐", 164, "psycho"], d2: "生命戦維の糸で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["縫製部の誇り", "このカードは場の効果による影響を一切受けない。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_9_NAMES = ["堀北鈴音", "ほりきたすずね", "堀北", "ほりきた", "鈴音（ようこそ実力至上主義の教室へ）", "すずね", "Suzune Horikita"];
export function b156_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Aクラスを目指す秀才", classId: "fighter", elementId: "psycho", subElementId: "metal", hp: 262, atk: 46, spd: 45, form: "humanoid", species: "yjssuzune", skin: "#ffe3d0", hair: "#1a1a22", primary: "#a51f2d", secondary: "#ffffff", accent: "#2a4d9b", s1: ["氷の視線", 292, "psycho"], d1: "氷のような視線で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["コンパス突き", 286, "metal"], d2: "コンパスで敵1体を近距離から突く。20%の確率で相手を封印状態にする。", ab: ["兄への憧れ", "敵カードが全て健在の間、与ダメが30%アップする。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_10_NAMES = ["軽井沢恵", "かるいざわけい", "軽井沢", "かるいざわ", "恵（ようこそ実力至上主義の教室へ）", "けい", "Kei Karuizawa"];
export function b156_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Dクラスのギャル", classId: "fighter", elementId: "flame", subElementId: "lovely", hp: 256, atk: 44, spd: 47, form: "humanoid", species: "yjskei", skin: "#ffe3d0", hair: "#f2d06b", primary: "#a51f2d", secondary: "#ffffff", accent: "#ff8fc7", s1: ["ギャルの圧", 288, "flame"], d1: "ギャルの圧で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["女帝グループの圧", 164, "lovely"], d2: "女帝グループの圧で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["寄生の生存戦略", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_11_NAMES = ["櫛田桔梗", "くしだききょう", "櫛田", "くしだ", "桔梗（ようこそ実力至上主義の教室へ）", "ききょう", "Kikyo Kushida"];
export function b156_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "みんなの人気者", classId: "mage", elementId: "lovely", subElementId: "dark", hp: 258, atk: 45, spd: 46, form: "humanoid", species: "yjskikyo", skin: "#ffe3d0", hair: "#a9805a", primary: "#a51f2d", secondary: "#ffffff", accent: "#ff8fc7", s1: ["天使の微笑み", 290, "lovely"], d1: "天使の微笑みで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["裏の顔", 292, "dark"], d2: "裏の顔の毒舌で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", ab: ["承認欲求", "弱点をつかれると、こうげきが最大までアップする。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_12_NAMES = ["佐倉愛里", "さくらあいり", "佐倉", "さくら", "愛里", "あいり", "Airi Sakura"];
export function b156_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "グラビアアイドル雫", classId: "mage", elementId: "lovely", subElementId: "light", hp: 252, atk: 42, spd: 41, form: "humanoid", species: "yjsairi", skin: "#ffe3d0", hair: "#ff8fc7", primary: "#a51f2d", secondary: "#ffffff", accent: "#ff8fc7", s1: ["雫の撮影会", 284, "lovely"], d1: "撮影会のフラッシュで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["愛里の手当て回復", 150, "light"], d2: "味方1人のHPを回復する。", ab: ["引っ込み思案", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_13_NAMES = ["平田洋介", "ひらたようすけ", "平田", "ひらた", "洋介", "ようすけ", "Yosuke Hirata"];
export function b156_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Dクラスのまとめ役", classId: "mage", elementId: "light", subElementId: "brave", hp: 264, atk: 44, spd: 44, form: "humanoid", species: "yjsyosuke", skin: "#ffe3d0", hair: "#a9805a", primary: "#a51f2d", secondary: "#ffffff", accent: "#2a4d9b", s1: ["平田の調停", 286, "light"], d1: "調停の言葉で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["クラスの絆回復", 160, "brave"], d2: "味方全体のHPを回復する。", ab: ["みんなのまとめ役", "すべてのカードの攻撃は必ず命中する。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_14_NAMES = ["須藤健", "すどうけん", "須藤", "すどう", "健（ようこそ実力至上主義の教室へ）", "けん", "Ken Sudo"];
export function b156_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バスケ部の不良", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 274, atk: 48, spd: 47, form: "humanoid", species: "yjsken", skin: "#ffe3d0", hair: "#d92b3a", primary: "#a51f2d", secondary: "#ffffff", accent: "#e8862a", s1: ["ダンクシュート", 296, "battle"], d1: "豪快なダンクで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["バスケ部の咆哮", 166, "flame"], d2: "咆哮の熱で敵全体を近距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["身体能力トップクラス", "3ターン目まで、わざの威力が半減する。3ターン目からわざの威力が1.5倍になる。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_15_NAMES = ["池寛治", "いけかんじ", "池", "いけ", "寛治", "かんじ", "Kanji Ike"];
export function b156_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アウトドア派", classId: "fighter", elementId: "leaf", subElementId: "flame", hp: 254, atk: 43, spd: 45, form: "humanoid", species: "yjskanji", skin: "#ffe3d0", hair: "#6a4230", primary: "#a51f2d", secondary: "#ffffff", accent: "#3ecf5a", s1: ["キャンプファイヤー", 286, "flame"], d1: "焚き火の炎で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["無人島サバイバル", 162, "leaf"], d2: "サバイバルの知恵で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["明るいムードメーカー", "攻撃後に追加で1ダメージを与える。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_16_NAMES = ["山内春樹", "やまうちはるき", "山内", "やまうち", "春樹", "はるき", "Haruki Yamauchi"];
export function b156_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ホラ吹き", classId: "mage", elementId: "faker", subElementId: "psycho", hp: 250, atk: 42, spd: 42, form: "humanoid", species: "yjsharuki", skin: "#ffe3d0", hair: "#6a4230", primary: "#a51f2d", secondary: "#ffffff", accent: "#b07cff", s1: ["大げさな自慢話", 284, "faker"], d1: "大げさな自慢話で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["裏切りの密告", 288, "psycho"], d2: "密告の策で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["自分を大きく見せる", "場がリバースになっていると、与ダメが30%アップする。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_17_NAMES = ["坂柳有栖", "さかやなぎありす", "坂柳", "さかやなぎ", "有栖", "ありす", "Arisu Sakayanagi"];
export function b156_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Aクラスの天才", classId: "mage", elementId: "psycho", subElementId: "light", hp: 260, atk: 47, spd: 36, form: "humanoid", species: "yjsarisu", skin: "#ffe3d0", hair: "#d8c9f2", primary: "#a51f2d", secondary: "#ffffff", accent: "#b07cff", s1: ["チェスの駒回し", 296, "psycho"], d1: "チェスの策で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["天才の策謀", 168, "light"], d2: "策謀の光で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["理事長の娘", "このカードは場の効果による影響を一切受けない。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_18_NAMES = ["葛城康平", "かつらぎこうへい", "葛城", "かつらぎ", "康平", "こうへい", "Kohei Katsuragi"];
export function b156_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Aクラスの保守派", classId: "fighter", elementId: "earth", subElementId: "metal", hp: 276, atk: 46, spd: 39, form: "humanoid", species: "yjskohei", skin: "#ffe3d0", hair: "#f2c79b", primary: "#a51f2d", secondary: "#ffffff", accent: "#c8ccd8", s1: ["堅実な守り", 290, "earth"], d1: "堅実な守りの圧で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["葛城派の号令嵐", 164, "metal"], d2: "号令の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["保守の重鎮", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_19_NAMES = ["一之瀬帆波", "いちのせほなみ", "一之瀬", "いちのせ", "帆波", "ほなみ", "Honami Ichinose"];
export function b156_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Bクラスの聖女", classId: "mage", elementId: "light", subElementId: "lovely", hp: 266, atk: 45, spd: 44, form: "humanoid", species: "yjshonami", skin: "#ffe3d0", hair: "#ffb7d5", primary: "#a51f2d", secondary: "#ffffff", accent: "#7cc7ff", s1: ["帆波の微笑み回復", 160, "light"], d1: "味方全体のHPを回復する。", s2: ["みんなの味方", 288, "lovely"], d2: "みんなの味方の笑顔で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", ab: ["誰にでも手を差し伸べる", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B156_CARDS: [string[], (name: string) => GeneratedCard][] = [[B156_0_NAMES, b156_0Card], [B156_1_NAMES, b156_1Card], [B156_2_NAMES, b156_2Card], [B156_3_NAMES, b156_3Card], [B156_4_NAMES, b156_4Card], [B156_5_NAMES, b156_5Card], [B156_6_NAMES, b156_6Card], [B156_7_NAMES, b156_7Card], [B156_8_NAMES, b156_8Card], [B156_9_NAMES, b156_9Card], [B156_10_NAMES, b156_10Card], [B156_11_NAMES, b156_11Card], [B156_12_NAMES, b156_12Card], [B156_13_NAMES, b156_13Card], [B156_14_NAMES, b156_14Card], [B156_15_NAMES, b156_15Card], [B156_16_NAMES, b156_16Card], [B156_17_NAMES, b156_17Card], [B156_18_NAMES, b156_18Card], [B156_19_NAMES, b156_19Card]];
export function batch156Card(name: string): GeneratedCard | null { for (const [names, make] of B156_CARDS) { if (names.includes(name)) return make(name); } return null; }
