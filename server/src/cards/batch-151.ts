// @ts-nocheck
// バッチ151: 魔法科高校の劣等生残り20枚。「第一高校の連携」拡張(魔法科同士+7%/体)。アンジェリーナ・烈・さやか・かすみ・いずみ・きょうこ・あやこ・まや・やくも・みなみは作品選択候補。四葉元造は絵未生成pending。
// カードデータ（作品別ファイル。旧 generate.ts L23893-L23973）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ151: 魔法科高校の劣等生残り20枚。「第一高校の連携」拡張(魔法科同士+7%/体)。アンジェリーナ・烈・さやか・かすみ・いずみ・きょうこ・あやこ・まや・やくも・みなみは作品選択候補。四葉元造は絵未生成pending。
export const B151_0_NAMES = ["市原鈴音", "いちはらすずね", "イチハラスズネ", "鈴音", "すずね", "Suzune Ichihara"];
export function b151_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生徒会の頭脳", classId: "mage", elementId: "psycho", subElementId: "light", hp: 262, atk: 45, spd: 42, form: "humanoid", species: "mksuzune", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e5a4a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["鈴音の魔法解析", 290, "psycho"], d1: "魔法の解析で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["生徒会の調整", 0, "light"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["解析の眼", "状態異常をかけるたびに、HPを60回復する。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_1_NAMES = ["中条あずさ", "なかじょうあずさ", "ナカジョウアズサ", "あずさ", "アズサ", "Azusa Nakajo"];
export function b151_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "CADオタクの生徒会長", classId: "mage", elementId: "metal", subElementId: "lovely", hp: 250, atk: 43, spd: 44, form: "humanoid", species: "mkazusa", skin: "#ffe3d0", hair: "#a8763e", primary: "#2e5a4a", secondary: "#ffffff", accent: "#ff8fc7", s1: ["あずさのCAD調整", 288, "metal"], d1: "調整したCADの魔法で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["あずさの応援", 0, "lovely"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["CADへの愛", "敵カードがHPを回復するたびに、こうげきが1段階上がる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_2_NAMES = ["壬生紗耶香", "みぶさやか", "ミブサヤカ", "紗耶香", "さやか", "Sayaka Mibu"];
export function b151_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣道部のエース", classId: "fighter", elementId: "battle", subElementId: "wind", hp: 266, atk: 46, spd: 45, form: "humanoid", species: "mksayaka", skin: "#ffe3d0", hair: "#1a2a4a", primary: "#ffffff", secondary: "#2a2a32", accent: "#7cc7ff", s1: ["壬生流剣術", 294, "battle"], d1: "剣術で敵1体を近距離から斬る。20%の確率で相手を毒状態にする。", s2: ["紗耶香の袈裟斬り", 164, "wind"], d2: "袈裟斬りの風圧で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["剣道部の意地", "攻撃を回避されると、こうげきが3段階上がる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_3_NAMES = ["桐原武明", "きりはらたけあき", "キリハラタケアキ", "武明", "たけあき", "Takeaki Kirihara"];
export function b151_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣術部のエース", classId: "fighter", elementId: "wind", subElementId: "metal", hp: 264, atk: 46, spd: 47, form: "humanoid", species: "mkkirihara", skin: "#ffe3d0", hair: "#a8763e", primary: "#ffffff", secondary: "#2e5a4a", accent: "#7cc7ff", s1: ["高周波ブレード", 294, "wind"], d1: "高周波で振動する刀で敵1体を近距離から斬る。20%の確率で相手を麻痺状態にする。", s2: ["桐原の連斬", 164, "metal"], d2: "連斬で敵全体を近距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。", ab: ["負けず嫌いの剣士", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_4_NAMES = ["十文字克人", "じゅうもんじかつと", "ジュウモンジカツト", "克人", "かつと", "Katsuto Jumonji"];
export function b151_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉄壁の十文字", classId: "fighter", elementId: "earth", subElementId: "metal", hp: 280, atk: 47, spd: 38, form: "humanoid", species: "mkkatsuto", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#2e5a4a", accent: "#37c8d9", s1: ["ファランクス突撃", 294, "earth"], d1: "多層障壁をまとって敵1体に近距離から突撃する。20%の確率で相手を麻痺状態にする。", s2: ["十文字の鉄壁", 0, "metal"], d2: "味方全体のHPを110回復する。", ab: ["鉄壁の守り", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_5_NAMES = ["七草香澄", "さえぐさかすみ", "サエグサカスミ", "香澄", "かすみ", "Kasumi Saegusa"];
export function b151_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "七草家の双子の姉", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 254, atk: 44, spd: 46, form: "humanoid", species: "mkkasumi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e5a4a", secondary: "#ffffff", accent: "#ff8fc7", s1: ["香澄のいたずら魔法", 290, "wind"], d1: "いたずらな風魔法で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["双子の連携・香澄", 164, "lovely"], d2: "双子の連携魔法で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["双子の姉", "状態異常の間、与えるダメージが1.5倍になる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_6_NAMES = ["七草泉美", "さえぐさいずみ", "サエグサイズミ", "泉美", "いずみ", "Izumi Saegusa"];
export function b151_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "七草家の双子の妹", classId: "mage", elementId: "water", subElementId: "light", hp: 254, atk: 44, spd: 44, form: "humanoid", species: "mkizumi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e5a4a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["泉美の水魔法", 290, "water"], d1: "水魔法で敵1体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["泉美の癒やし", 150, "light"], d2: "味方1人のHPを回復する。", ab: ["双子の妹", "味方のHPを回復すると、自分もその半分回復する。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_7_NAMES = ["一条将輝", "いちじょうまさき", "イチジョウマサキ", "将輝", "まさき", "Masaki Ichijo"];
export function b151_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クリムゾン・プリンス", classId: "mage", elementId: "flame", subElementId: "brave", hp: 272, atk: 47, spd: 44, form: "humanoid", species: "mkmasaki", skin: "#ffe3d0", hair: "#d92b3a", primary: "#1a1a22", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ルプチャー", 296, "flame"], d1: "爆裂魔法で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["紅の王子の一斉射撃", 166, "brave"], d2: "爆裂の連射で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["クリムゾン・プリンス", "HPが半分以下の間、与えるダメージが12%上がる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_8_NAMES = ["吉祥寺真紅郎", "きちじょうじしんくろう", "キチジョウジシンクロウ", "真紅郎", "しんくろう", "カーディナル・ジョージ", "かーでぃなる・じょーじ", "カーディナルジョージ", "Shinkuro Kichijoji"];
export function b151_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カーディナル・ジョージ", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 260, atk: 45, spd: 43, form: "humanoid", species: "mkshinkuro", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a2a3a", secondary: "#1a1a22", accent: "#7cc7ff", s1: ["インビジブル・バレット", 292, "psycho"], d1: "見えない弾丸で敵1体を遠距離から打つ。この攻撃は相手の属性相性を無視する。", s2: ["ジョージの計算射撃", 164, "metal"], d2: "計算し尽くした射撃で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["計算の天才", "解析の勘でクリティカル率が30%になる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_9_NAMES = ["九重八雲", "ここのえやくも", "ココノエヤクモ", "八雲", "やくも", "Yakumo Kokonoe"];
export function b151_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍術の師匠", classId: "fighter", elementId: "battle", subElementId: "dark", hp: 274, atk: 47, spd: 48, form: "humanoid", species: "mkyakumo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a32", secondary: "#1a1a22", accent: "#7cc7ff", s1: ["八雲の忍術", 294, "battle"], d1: "忍術の体術で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["忍びの幻術", 164, "dark"], d2: "幻術で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["忍術の師", "毎ターン終了時、HPが60回復する。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_10_NAMES = ["風間玄信", "かざまげんしん", "カザマゲンシン", "玄信", "げんしん", "Harunobu Kazama"];
export function b151_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "独立魔装大隊の大隊長", classId: "fighter", elementId: "metal", subElementId: "brave", hp: 270, atk: 46, spd: 40, form: "humanoid", species: "mkkazama", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e4a2e", secondary: "#1a1a22", accent: "#f4c92f", s1: ["風間の指揮射撃", 292, "metal"], d1: "指揮下の射撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["独立魔装大隊の号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["大隊長の統率", "場にいる間、味方全体のこうげきが1.15倍になる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_11_NAMES = ["藤林響子", "ふじばやしきょうこ", "フジバヤシキョウコ", "響子", "きょうこ", "Kyoko Fujibayashi"];
export function b151_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "電子の魔女", classId: "mage", elementId: "thunder", subElementId: "psycho", hp: 262, atk: 45, spd: 44, form: "humanoid", species: "mkkyoko", skin: "#ffe3d0", hair: "#6a4230", primary: "#1a1a22", secondary: "#ffd7ec", accent: "#37c8d9", s1: ["電子の魔女の雷撃", 292, "thunder"], d1: "電子魔法の雷撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["響子の情報網", 164, "psycho"], d2: "情報網の圧で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["電子の魔女", "相手の攻撃力・威力アップ効果を無効化する。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_12_NAMES = ["黒羽亜夜子", "くろばあやこ", "クロバアヤコ", "亜夜子", "あやこ", "Ayako Kuroba"];
export function b151_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒羽の双子の姉", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 258, atk: 45, spd: 45, form: "humanoid", species: "mkayako", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#ffffff", accent: "#ff8fc7", s1: ["亜夜子の影魔法", 292, "dark"], d1: "影魔法で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["黒羽の舞踏", 164, "lovely"], d2: "優雅な舞踏の魔法で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["黒羽の双子・姉", "敵カードがHPを回復するたびに、こうげきが1段階上がる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_13_NAMES = ["黒羽文弥", "くろばふみや", "クロバフミヤ", "文弥", "ふみや", "Fumiya Kuroba"];
export function b151_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒羽の双子の弟", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 256, atk: 44, spd: 46, form: "humanoid", species: "mkfumiya", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#2e5a4a", accent: "#d92b3a", s1: ["文弥の影縫い", 290, "dark"], d1: "影を縫う魔法で敵1体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["黒羽の幻影", 0, "psycho"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["黒羽の双子・弟", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_14_NAMES = ["四葉真夜", "よつばまや", "ヨツバマヤ", "真夜", "まや", "Maya Yotsuba"];
export function b151_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜の女王", classId: "mage", elementId: "dark", subElementId: "horror", hp: 276, atk: 47, spd: 42, form: "humanoid", species: "mkmaya", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#5a2a7a", accent: "#ff8fc7", s1: ["夜の女王の闇", 296, "dark"], d1: "深い闇の魔法で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["四葉の威圧", 166, "horror"], d2: "四葉家の威圧で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["夜の女王", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_15_NAMES = ["四葉元造", "よつばげんぞう", "ヨツバゲンゾウ", "元造", "げんぞう", "Genzou Yotsuba"];
export function b151_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四葉家の前当主", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 268, atk: 46, spd: 36, form: "humanoid", species: "mkgenzo", skin: "#ffe3d0", hair: "#ffffff", primary: "#1a1a22", secondary: "#2a2a32", accent: "#f4c92f", s1: ["四葉の研究成果", 292, "psycho"], d1: "魔法研究の成果で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["元造の策謀", 164, "dark"], d2: "策謀の圧で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["四葉の前当主", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_16_NAMES = ["九島烈", "くどうれつ", "クドウレツ", "烈", "れつ", "Retsu Kudou"];
export function b151_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十師族の長老", classId: "mage", elementId: "psycho", subElementId: "light", hp: 272, atk: 46, spd: 38, form: "humanoid", species: "mkretsu", skin: "#ffe3d0", hair: "#ffffff", primary: "#1a1a22", secondary: "#ffffff", accent: "#f4c92f", s1: ["九島の魔法", 294, "psycho"], d1: "九島家の魔法で敵1体を遠距離から打つ。この攻撃は相手の属性相性を無視する。", s2: ["烈の采配", 0, "light"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["十師族の長老", "場にいる間、味方全体のこうげきが1.15倍になる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_17_NAMES = ["九島光宣", "くどうみのる", "クドウミノル", "光宣", "みのる", "Minoru Kudou"];
export function b151_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "九の魔法の申し子", classId: "mage", elementId: "light", subElementId: "psycho", hp: 264, atk: 46, spd: 43, form: "humanoid", species: "mkkousen", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#ffffff", accent: "#7cc7ff", s1: ["光宣の天才魔法", 294, "light"], d1: "天才の魔法で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["九島の全魔法", 166, "psycho"], d2: "会得した全ての魔法で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["魔法の申し子", "状態異常の間、与えるダメージが1.5倍になる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_18_NAMES = ["桜井水波", "さくらいみなみ", "サクライミナミ", "水波", "みなみ", "Minami Sakurai"];
export function b151_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "深雪の守護者", classId: "fighter", elementId: "water", subElementId: "brave", hp: 262, atk: 45, spd: 45, form: "humanoid", species: "mkminami", skin: "#ffe3d0", hair: "#a8763e", primary: "#1a1a22", secondary: "#ffffff", accent: "#7cc7ff", s1: ["水波の護衛術", 292, "water"], d1: "護衛の術で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["桜井の結界", 150, "brave"], d2: "味方1人のHPを回復する。", ab: ["守護者の誓い", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B151_19_NAMES = ["アンジェリーナ・クドウ・シールズ", "あんじぇりーな・くどう・しーるず", "アンジェリーナクドウシールズ", "あんじぇりーなくどうしーるず", "アンジェリーナ", "あんじぇりーな", "リーナ", "りーな", "アンジー・シリウス", "あんじー・しりうす", "アンジーシリウス", "Angelina Kudou Shields"];
export function b151_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スターズの総隊長", classId: "mage", elementId: "light", subElementId: "wind", hp: 270, atk: 47, spd: 46, form: "humanoid", species: "mkangelina", skin: "#ffe3d0", hair: "#f2d06b", primary: "#2e5a4a", secondary: "#ffffff", accent: "#ff8fc7", s1: ["ヘビィ・メタル・バースト", 296, "light"], d1: "戦略級魔法で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["アンジー・シリウスの星光", 166, "wind"], d2: "星の光の魔法で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["スターズ総隊長", "攻撃を回避されると、こうげきが3段階上がる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
