// @ts-nocheck
// バッチ153: 俺だけレベルアップな件残り5枚+青春ブタ野郎シリーズ15枚。新ギミック「思春期症候群の絆」(青ブタ同士+7%/体、battle.tsx bt153Mult)、「影の軍団の絆」を俺レベ全25枚に拡張。キバ・アンタレス・ともえ・りお・かえでは作品選択候補。
// カードデータ（作品別ファイル。旧 generate.ts L24057-L24139）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ153: 俺だけレベルアップな件残り5枚+青春ブタ野郎シリーズ15枚。新ギミック「思春期症候群の絆」(青ブタ同士+7%/体、battle.tsx bt153Mult)、「影の軍団の絆」を俺レベ全25枚に拡張。キバ・アンタレス・ともえ・りお・かえでは作品選択候補。
export const B153_0_NAMES = ["キバ（俺だけレベルアップな件）", "きば（おれだけれべるあっぷなけん）", "カルガルガン", "かるがるがん", "Tusk", "Kargalgan"];
export function b153_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の軍団の大呪術師", classId: "mage", elementId: "flame", subElementId: "dark", hp: 276, atk: 47, spd: 38, form: "humanoid", species: "slkiba", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#5a2a7a", accent: "#b07cff", s1: ["火竜の唄", 296, "flame"], d1: "魔法陣から火竜を顕現させ、熱線状の炎で敵1体を遠距離から焼く。20%の確率で相手をやけど状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["守護の唄", 0, "dark"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["貪欲の玉", "状態異常をかけるたびに、HPを60回復する。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_1_NAMES = ["鉄（俺だけレベルアップな件）", "てつ（おれだけれべるあっぷなけん）", "鉄", "てつ", "Iron"];
export function b153_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の軍団の鉄壁タンク", classId: "fighter", elementId: "metal", subElementId: "dark", hp: 284, atk: 45, spd: 36, form: "humanoid", species: "sltetsu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#5a2a7a", accent: "#b07cff", s1: ["鉄の盾撃", 292, "metal"], d1: "巨大な盾で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["鉄の咆哮", 164, "dark"], d2: "咆哮の衝撃で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["影の鉄壁", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。"] });
}
export const B153_2_NAMES = ["影の君主アスボーン", "かげのくんしゅあすぼーん", "アスボーン", "あすぼーん", "Ashborn"];
export function b153_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の影の君主", classId: "fighter", elementId: "dark", subElementId: "brave", hp: 286, atk: 48, spd: 46, form: "humanoid", species: "slasborn", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#5a2a7a", accent: "#b07cff", s1: ["影の君主の一閃", 298, "dark"], d1: "影をまとう剣で敵1体を近距離から斬る。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["死者の軍勢", 168, "brave"], d2: "影の軍勢を率いて敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["影の君主の威厳", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_3_NAMES = ["アンタレス（俺だけレベルアップな件）", "あんたれす（おれだけれべるあっぷなけん）", "破滅の君主", "はめつのくんしゅ", "Antares (Solo Leveling)"];
export function b153_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破滅の君主・竜の王", classId: "fighter", elementId: "flame", subElementId: "dark", hp: 286, atk: 48, spd: 44, form: "humanoid", species: "slantares", skin: "#ffe3d0", hair: "#5a1010", primary: "#1a1a22", secondary: "#d92b3a", accent: "#f4c92f", s1: ["竜の王の炎爪", 298, "flame"], d1: "竜の炎をまとう爪で敵1体を近距離から斬る。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["破滅の竜息", 168, "dark"], d2: "竜の息吹で敵全体を遠距離から焼く。20%の確率で相手を恐怖状態にする。", ab: ["破滅の君主", "HPが半分以下の間、与えるダメージが12%上がる。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。"] });
}
export const B153_4_NAMES = ["カミッシー", "かみっしー", "Kamish"];
export function b153_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の軍団の巨竜", classId: "monster", elementId: "dark", subElementId: "flame", hp: 284, atk: 47, spd: 40, form: "humanoid", species: "slkamish", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#5a2a7a", accent: "#b07cff", s1: ["カミッシーの影ブレス", 296, "dark"], d1: "影のブレスで敵1体を遠距離から焼く。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["巨竜の翼撃", 166, "flame"], d2: "巨大な翼の炎風で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["影の巨竜", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。影の軍団の絆：自分以外の俺だけレベルアップな件の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_5_NAMES = ["梓川咲太", "あずさがわさくた", "咲太", "さくた", "Sakuta Azusagawa"];
export function b153_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "思春期症候群に挑む少年", classId: "fighter", elementId: "brave", subElementId: "psycho", hp: 262, atk: 44, spd: 42, form: "humanoid", species: "btsakuta", skin: "#ffe3d0", hair: "#6a4230", primary: "#1a1a22", secondary: "#ffffff", accent: "#d92b3a", s1: ["咲太の全力パンチ", 290, "brave"], d1: "全力のパンチで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["ブタ野郎の本音", 162, "psycho"], d2: "本音の言葉で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["思春期症候群の観測者", "攻撃を回避されると、こうげきが3段階上がる。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。"] });
}
export const B153_6_NAMES = ["桜島麻衣", "さくらじままい", "麻衣", "まい", "Mai Sakurajima"];
export function b153_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バニーガール先輩", classId: "fighter", elementId: "lovely", subElementId: "psycho", hp: 268, atk: 45, spd: 44, form: "humanoid", species: "btmai", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#ffffff", accent: "#d92b3a", s1: ["麻衣さんの蹴り", 292, "lovely"], d1: "鋭い蹴りで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["存在感の消失", 164, "psycho"], d2: "存在を消す圧で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["国民的女優", "解析の勘でクリティカル率が30%になる。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_7_NAMES = ["古賀朋絵", "こがともえ", "朋絵", "Koga Tomoe"];
export function b153_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ループする後輩", classId: "fighter", elementId: "wind", subElementId: "lovely", hp: 254, atk: 42, spd: 46, form: "humanoid", species: "bttomoe", skin: "#ffe3d0", hair: "#a8763e", primary: "#1a1a22", secondary: "#ffffff", accent: "#ff8fc7", s1: ["朋絵の全力ダッシュ", 286, "wind"], d1: "全力ダッシュの体当たりで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["無限ループの夏休み", 160, "lovely"], d2: "繰り返す夏の圧で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["思春期症候群・ループ", "毎ターン終了時、HPが60回復する。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。場がリバースになっていると、与ダメが30%アップする。"] });
}
export const B153_8_NAMES = ["双葉理央", "ふたばりお", "理央", "Rio Futaba"];
export function b153_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "科学部の天才", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 260, atk: 44, spd: 40, form: "humanoid", species: "btrio", skin: "#ffe3d0", hair: "#3a2a22", primary: "#ffffff", secondary: "#1a1a22", accent: "#7cc7ff", s1: ["理央の実験薬", 290, "psycho"], d1: "実験薬の爆発で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["量子論の解析", 0, "metal"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["もう一人の自分", "状態異常の間、与えるダメージが1.5倍になる。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。このカードは場の効果による影響を一切受けない。"] });
}
export const B153_9_NAMES = ["牧之原翔子", "まきのはらしょうこ", "翔子", "しょうこ", "Shoko Makinohara"];
export function b153_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "初恋の少女", classId: "mage", elementId: "light", subElementId: "lovely", hp: 256, atk: 43, spd: 41, form: "humanoid", species: "btshoko", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#7cc7ff", accent: "#ff8fc7", s1: ["翔子さんの癒やし", 150, "light"], d1: "味方1人のHPを回復する。", s2: ["海辺の約束", 288, "lovely"], d2: "約束の光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["未来からの手紙", "味方のHPを回復すると、自分もその半分回復する。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_10_NAMES = ["豊浜のどか", "とよはまのどか", "のどか", "Nodoka Toyohama"];
export function b153_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スイートバレットの妹アイドル", classId: "fighter", elementId: "lovely", subElementId: "wind", hp: 258, atk: 44, spd: 47, form: "humanoid", species: "btnodoka", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ff8fc7", secondary: "#ffffff", accent: "#7cc7ff", s1: ["のどかのステージキック", 290, "lovely"], d1: "ステージの蹴りで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["アイドルの歌声", 164, "wind"], d2: "歌声の波で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["麻衣の妹", "敵カードがHPを回復するたびに、こうげきが1段階上がる。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_11_NAMES = ["梓川花楓", "あずさがわかえで", "花楓", "Kaede Azusagawa"];
export function b153_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パンダが大好きな妹", classId: "mage", elementId: "leaf", subElementId: "lovely", hp: 250, atk: 41, spd: 39, form: "humanoid", species: "btkaede", skin: "#ffe3d0", hair: "#6a4230", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d92b3a", s1: ["花楓のパンダ抱っこ", 150, "leaf"], d1: "味方1人のHPを回復する。", s2: ["花楓の勇気", 284, "lovely"], d2: "勇気の光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["思春期症候群の克服", "状態異常をかけるたびに、HPを60回復する。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_12_NAMES = ["広川卯月", "ひろかわうづき", "卯月", "うづき", "Uzuki Hirokawa"];
export function b153_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スイートバレットのリーダー", classId: "mage", elementId: "lovely", subElementId: "light", hp: 256, atk: 43, spd: 45, form: "humanoid", species: "btuzuki", skin: "#ffe3d0", hair: "#3a2a22", primary: "#ff8fc7", secondary: "#ffffff", accent: "#f4c92f", s1: ["卯月のスマイルビーム", 288, "lovely"], d1: "笑顔の光で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["スイートバレットの合唱", 162, "light"], d2: "合唱の光で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["アイドルのリーダー", "自分が場にいる間、味方全体のこうげきが1.15倍になる。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_13_NAMES = ["赤城郁実", "あかぎいくみ", "郁実", "いくみ", "Ikumi Akagi"];
export function b153_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義感の強い大学生", classId: "fighter", elementId: "brave", subElementId: "light", hp: 260, atk: 44, spd: 43, form: "humanoid", species: "btikumi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#e8dcc0", secondary: "#ffffff", accent: "#7cc7ff", s1: ["郁実の正義の拳", 290, "brave"], d1: "正義の拳で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["予知の警告", 0, "light"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["危険を察知する勘", "相手の攻撃力・威力アップ効果を無効化する。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。弱点をつかれると、こうげきが最大までアップする。"] });
}
export const B153_14_NAMES = ["姫路紗良", "ひめじさら", "紗良", "さら", "Sara Himeji"];
export function b153_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心が読める優等生", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 252, atk: 42, spd: 42, form: "humanoid", species: "btsara", skin: "#ffe3d0", hair: "#a8763e", primary: "#1a1a22", secondary: "#ffffff", accent: "#ff8fc7", s1: ["紗良の心読み", 286, "psycho"], d1: "心を読んで先回りし、敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["優等生の微笑み", 160, "lovely"], d2: "微笑みの圧で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["他人の考えがわかる力", "解析の勘でクリティカル率が30%になる。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。すべてのカードの攻撃は必ず命中する。"] });
}
export const B153_15_NAMES = ["美東美織", "みとうみおり", "美織", "みおり", "Miori Mitou"];
export function b153_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "おしゃれな大学生", classId: "fighter", elementId: "lovely", subElementId: "wind", hp: 256, atk: 43, spd: 44, form: "humanoid", species: "btmiori", skin: "#ffe3d0", hair: "#a8763e", primary: "#e8dcc0", secondary: "#2e7d32", accent: "#ff8fc7", s1: ["美織のトレンドアタック", 288, "lovely"], d1: "流行の小物で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["美織の自己プロデュース", 0, "wind"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["自分のためのおしゃれ", "恐怖状態の間、全能力が3段階上がる。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_16_NAMES = ["ランドセルガール", "らんどせるがーる", "Randoseru Girl"];
export function b153_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ランドセルを背負う少女", classId: "mage", elementId: "light", subElementId: "psycho", hp: 248, atk: 41, spd: 40, form: "humanoid", species: "btrandoseru", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["ランドセルのお守り", 150, "light"], d1: "味方1人のHPを回復する。", s2: ["未来への道しるべ", 284, "psycho"], d2: "道しるべの光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["時を超えた約束", "味方のHPを回復すると、自分もその半分回復する。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_17_NAMES = ["梓川父", "あずさがわちち", "咲太の父", "さくたのちち"];
export function b153_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "梓川家の父", classId: "fighter", elementId: "earth", subElementId: "brave", hp: 258, atk: 42, spd: 36, form: "humanoid", species: "btsakutachichi", skin: "#ffe3d0", hair: "#3a3a44", primary: "#2e7d32", secondary: "#e8dcc0", accent: "#f4c92f", s1: ["父の説教", 284, "earth"], d1: "説教の圧で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["家族の食卓", 0, "brave"], d2: "味方全体のHPを110回復する。", ab: ["家族を支える父", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_18_NAMES = ["梓川母", "あずさがわはは", "咲太の母", "さくたのはは"];
export function b153_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "梓川家の母", classId: "mage", elementId: "light", subElementId: "lovely", hp: 252, atk: 41, spd: 37, form: "humanoid", species: "btsakutahaha", skin: "#ffe3d0", hair: "#6a4230", primary: "#e8dcc0", secondary: "#ffffff", accent: "#ff8fc7", s1: ["母のぬくもり", 150, "light"], d1: "味方1人のHPを回復する。", s2: ["母の願い", 284, "lovely"], d2: "願いの光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["家族への愛情", "毎ターン終了時、HPが60回復する。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_19_NAMES = ["南条文香", "なんじょうふみか", "文香", "ふみか", "Fumika Nanjo"];
export function b153_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "麻衣のマネージャー", classId: "fighter", elementId: "metal", subElementId: "psycho", hp: 258, atk: 43, spd: 42, form: "humanoid", species: "btfumika", skin: "#ffe3d0", hair: "#3a2a22", primary: "#1a1a22", secondary: "#ffffff", accent: "#7cc7ff", s1: ["文香のスケジュール管理", 288, "metal"], d1: "管理の圧で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["事務所の号令", 0, "psycho"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["敏腕マネージャー", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。思春期症候群の絆：自分以外の青春ブタ野郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B153_CARDS: [string[], (name: string) => GeneratedCard][] = [[B153_0_NAMES, b153_0Card], [B153_1_NAMES, b153_1Card], [B153_2_NAMES, b153_2Card], [B153_3_NAMES, b153_3Card], [B153_4_NAMES, b153_4Card], [B153_5_NAMES, b153_5Card], [B153_6_NAMES, b153_6Card], [B153_7_NAMES, b153_7Card], [B153_8_NAMES, b153_8Card], [B153_9_NAMES, b153_9Card], [B153_10_NAMES, b153_10Card], [B153_11_NAMES, b153_11Card], [B153_12_NAMES, b153_12Card], [B153_13_NAMES, b153_13Card], [B153_14_NAMES, b153_14Card], [B153_15_NAMES, b153_15Card], [B153_16_NAMES, b153_16Card], [B153_17_NAMES, b153_17Card], [B153_18_NAMES, b153_18Card], [B153_19_NAMES, b153_19Card]];
export function batch153Card(name: string): GeneratedCard | null { for (const [names, make] of B153_CARDS) { if (names.includes(name)) return make(name); } return null; }
