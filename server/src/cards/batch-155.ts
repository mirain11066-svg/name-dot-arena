// @ts-nocheck
// バッチ155: 桃源暗鬼残り12枚+キルラキル8枚。新ギミック「生命戦維の絆」(キルラキル同士+7%/体、battle.tsx klk155Mult)、「鬼の血の絆」を桃源暗鬼全18枚に拡張。
// カードデータ（作品別ファイル。旧 generate.ts L24223-L24305）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ155: 桃源暗鬼残り12枚+キルラキル8枚。新ギミック「生命戦維の絆」(キルラキル同士+7%/体、battle.tsx klk155Mult)、「鬼の血の絆」を桃源暗鬼全18枚に拡張。
export const B155_0_NAMES = ["手術岾ロクロ", "きりやまろくろ", "手術岾", "きりやま", "ロクロ", "ろくろ", "Rokuro Kiriyama"];
export function b155_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マフラーの不安症", classId: "fighter", elementId: "wind", subElementId: "dark", hp: 262, atk: 45, spd: 47, form: "humanoid", species: "tgarokuro", skin: "#ffe3d0", hair: "#2a2a3a", primary: "#1a1a22", secondary: "#d92b3a", accent: "#f2a0c0", s1: ["死灰嵐舞", 292, "wind"], d1: "血の桜吹雪の刃で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。", s2: ["血の扇舞", 164, "dark"], d2: "血の扇の舞で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["不安症の勇気", "3ターン目まで、わざの威力が半減する。3ターン目からわざの威力が1.5倍になる。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_1_NAMES = ["漣水鶏", "さざなみくいな", "漣", "さざなみ", "水鶏", "くいな", "Kuina Sazanami"];
export function b155_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "頼れるギャル", classId: "fighter", elementId: "lovely", subElementId: "battle", hp: 258, atk: 45, spd: 46, form: "humanoid", species: "tgakuina", skin: "#ffe3d0", hair: "#f2d06b", primary: "#1a1a22", secondary: "#d92b3a", accent: "#ff8fc7", s1: ["純情で異常な愛情", 290, "lovely"], d1: "血のついた拳で敵1体を近距離から殴り続ける。20%の確率で相手を興奮状態にする。", s2: ["アイラブ拳", 166, "battle"], d2: "愛情の拳の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["虜の愛情", "敵カードが全て健在の間、与ダメが30%アップする。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_2_NAMES = ["花魁坂京夜", "おいらんざかきょうや", "花魁坂", "おいらんざか", "京夜（桃源暗鬼）", "きょうや", "Kyouya Oiranzaka"];
export function b155_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チャラい保健医", classId: "mage", elementId: "light", subElementId: "dark", hp: 266, atk: 44, spd: 43, form: "humanoid", species: "tgakyouya", skin: "#ffe3d0", hair: "#e8862a", primary: "#ffffff", secondary: "#1a1a22", accent: "#d92b3a", s1: ["超回復", 160, "light"], d1: "味方全体のHPを回復する。", s2: ["血の点滴", 288, "dark"], d2: "回復の血を敵1体に遠距離から浴びせる。20%の確率で相手を幻状態にする。", ab: ["チャラ先の超回復", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_3_NAMES = ["桃宮唾切", "ももみやつばきり", "桃宮", "ももみや", "唾切", "つばきり", "Tsubakiri Momomiya"];
export function b155_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼を実験する隊長", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 272, atk: 46, spd: 44, form: "humanoid", species: "tgatsubakiri", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#f2e8d8", accent: "#1a1a22", s1: ["死体操り細菌", 294, "dark"], d1: "細菌で操った死体で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["研究者の笑顔", 168, "psycho"], d2: "爽やかな笑顔の圧で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["実験対象", "弱点をつかれると、こうげきが最大までアップする。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_4_NAMES = ["桃草蓬", "ももくさよもぎ", "桃草", "ももくさ", "蓬（桃源暗鬼）", "よもぎ", "Yomogi Momokusa"];
export function b155_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "飴を舐める副隊長", classId: "mage", elementId: "psycho", subElementId: "earth", hp: 260, atk: 45, spd: 45, form: "humanoid", species: "tgayomogi", skin: "#ffe3d0", hair: "#e8dcc0", primary: "#ffffff", secondary: "#1a1a22", accent: "#ff8fc7", s1: ["密室細菌ルーム", 290, "psycho"], d1: "細菌の密室に敵1体を遠距離から閉じ込める。20%の確率で相手を封印状態にする。", s2: ["圧縮ルーム", 166, "earth"], d2: "密室を縮めて敵全体を遠距離から押しつぶす。20%の確率で相手を恐怖状態にする。", ab: ["棒付きキャンディー", "このカードは場の効果による影響を一切受けない。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_5_NAMES = ["桃寺神門", "ももでらみかど", "桃寺", "ももでら", "神門", "みかど", "Mikado Momodera"];
export function b155_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正しい心の副隊長", classId: "fighter", elementId: "metal", subElementId: "flame", hp: 264, atk: 46, spd: 47, form: "humanoid", species: "tgamikado", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#1a1a22", accent: "#c8ccd8", s1: ["八岐大蛇", 296, "metal"], d1: "背中の銃を操り敵1体を遠距離から撃つ。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["四丁拳銃斉射", 168, "flame"], d2: "4丁の拳銃で敵全体を遠距離から撃つ。20%の確率で相手をやけど状態にする。", ab: ["正しい心の鬼", "すべてのカードの攻撃は必ず命中する。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_6_NAMES = ["桃巌深夜", "ももいわしんや", "桃巌", "ももいわ", "深夜（桃源暗鬼）", "しんや", "Shinya Momoiwa"];
export function b155_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "刺青とピアスの隊長", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 270, atk: 46, spd: 42, form: "humanoid", species: "tgashinya", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#f2e8d8", accent: "#b07cff", s1: ["視界支配", 292, "psycho"], d1: "細菌で支配した視界から敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["出世の謀略", 0, "dark"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["血の涙の努力", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_7_NAMES = ["桃角桜介", "ももかどおうすけ", "桃角", "ももかど", "桜介", "おうすけ", "Ousuke Momokado"];
export function b155_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "殺し合いを楽しむ副隊長", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 268, atk: 47, spd: 46, form: "humanoid", species: "tgaousuke", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#1a1a22", accent: "#d92b3a", s1: ["コピー血蝕", 294, "battle"], d1: "受けた技を細菌で再現し敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["殺し合いの愉悦", 166, "flame"], d2: "愉悦の拳の嵐で敵全体を近距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["戦闘狂", "攻撃後に追加で1ダメージを与える。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_8_NAMES = ["桃華月詠", "ももかつくよみ", "桃華", "ももか", "月詠（桃源暗鬼）", "つくよみ", "Tsukuyomi Momoka"];
export function b155_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "占いに心酔する隊長", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 266, atk: 46, spd: 44, form: "humanoid", species: "tgatsukuyomi", skin: "#ffe3d0", hair: "#7a4fd0", primary: "#ffffff", secondary: "#f2e8d8", accent: "#b07cff", s1: ["神の望みを知る", 294, "dark"], d1: "タロットの力で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["タロット占い", 0, "psycho"], d2: "場を3ターンの間『天界』にする。天界では回復効果が1.5倍になる。使用後は2ターン休む。", ab: ["占い狂", "場がリバースになっていると、与ダメが30%アップする。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_9_NAMES = ["桃屋五月雨", "ももやさみだれ", "桃屋", "ももや", "五月雨", "さみだれ", "Samidare Momoya"];
export function b155_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "執念の総士隊長", classId: "fighter", elementId: "metal", subElementId: "dark", hp: 278, atk: 47, spd: 40, form: "humanoid", species: "tgasamidare", skin: "#ffe3d0", hair: "#e8e8e8", primary: "#ffffff", secondary: "#f2e8d8", accent: "#1a1a22", s1: ["細菌蜘蛛の巣", 296, "metal"], d1: "細菌の蜘蛛の巣で敵1体を遠距離から縛る。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["義手の刀", 290, "dark"], d2: "義手で握る刀で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。", ab: ["総士隊長の執念", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_10_NAMES = ["桃井戸颯", "ももいどはやて", "桃井戸", "ももいど", "颯（桃源暗鬼）", "はやて", "Hayate Momoito"];
export function b155_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無表情の研究統括", classId: "fighter", elementId: "wind", subElementId: "metal", hp: 276, atk: 47, spd: 48, form: "humanoid", species: "tgahayate", skin: "#ffe3d0", hair: "#c8a878", primary: "#ffffff", secondary: "#f2e8d8", accent: "#7cc7ff", s1: ["天結・冥冥一水", 296, "wind"], d1: "細菌の日本刀で敵1体を近距離から斬る。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["酸素斬り", 168, "metal"], d2: "酸素を切り裂く斬撃で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["研究統括", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_11_NAMES = ["桃太郎機関の隊員", "ももたろうきかんのたいいん", "桃太郎機関隊員", "ももたろうきかんたいいん", "隊員（桃源暗鬼）", "Momotaro Agency Member"];
export function b155_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白スーツの隊員", classId: "fighter", elementId: "brave", subElementId: "metal", hp: 254, atk: 43, spd: 42, form: "humanoid", species: "tgataiin", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#1a1a22", accent: "#f4c92f", s1: ["細菌ブレード", 286, "metal"], d1: "細菌の刃で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。", s2: ["機関の号令", 0, "brave"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["桃太郎機関の隊員", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。鬼の血の絆：自分以外の桃源暗鬼の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_12_NAMES = ["纏流子", "まといりゅうこ", "纏", "まとい", "流子", "りゅうこ", "Ryuko Matoi"];
export function b155_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "片太刀バサミの転校生", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 272, atk: 47, spd: 47, form: "humanoid", species: "klkryuko", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#d92b3a", accent: "#d92b3a", s1: ["片太刀バサミ", 296, "battle"], d1: "巨大な赤い鋏で敵1体を近距離から斬る。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["鮮血閃刃", 168, "flame"], d2: "鮮血との閃刃で敵全体を近距離から斬る。20%の確率で相手をやけど状態にする。", ab: ["人衣一体", "弱点をつかれると、こうげきが最大までアップする。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_13_NAMES = ["鬼龍院皐月", "きりゅういんさつき", "鬼龍院", "きりゅういん", "皐月（キルラキル）", "さつき", "Satsuki Kiryuin"];
export function b155_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "本能字学園生徒会長", classId: "fighter", elementId: "light", subElementId: "metal", hp: 274, atk: 47, spd: 45, form: "humanoid", species: "klksatsuki", skin: "#ffe3d0", hair: "#1a1a2e", primary: "#ffffff", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["縛斬", 296, "metal"], d1: "黒い刀身の日本刀で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。", s2: ["純潔神髄", 170, "light"], d2: "神衣・純潔の光で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", ab: ["生徒会長の威厳", "敵カードが全て健在の間、与ダメが30%アップする。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_14_NAMES = ["満艦飾マコ", "まんかんしょくまこ", "満艦飾", "まんかんしょく", "マコ", "まこ", "Mako Mankanshoku"];
export function b155_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハレルヤの親友", classId: "fighter", elementId: "lovely", subElementId: "brave", hp: 256, atk: 44, spd: 48, form: "humanoid", species: "klkmako", skin: "#ffe3d0", hair: "#6a4230", primary: "#ffffff", secondary: "#2a4d9b", accent: "#ff8fc7", s1: ["ハレルヤ", 288, "lovely"], d1: "スポットライトの熱弁で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["喧嘩部部長", 164, "brave"], d2: "喧嘩部の勢いで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["満艦飾家の元気", "攻撃後に追加で1ダメージを与える。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_15_NAMES = ["鮮血", "せんけつ", "鮮血（キルラキル）", "せんけつ（きるらきる）", "Senketsu"];
export function b155_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "意思を持つ神衣", classId: "mage", elementId: "dark", subElementId: "flame", hp: 264, atk: 45, spd: 44, form: "humanoid", species: "klksenketsu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#d92b3a", accent: "#f4532a", s1: ["鮮血疾風", 292, "dark"], d1: "疾風の袖で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["生命戦維吸収", 150, "flame"], d2: "味方1人のHPを回復する。", ab: ["神衣", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_16_NAMES = ["鬼龍院羅暁", "きりゅういんらぎょう", "羅暁", "らぎょう", "Ragyo Kiryuin"];
export function b155_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "虹色の髪のCEO", classId: "mage", elementId: "light", subElementId: "psycho", hp: 280, atk: 48, spd: 46, form: "humanoid", species: "klkragyo", skin: "#ffe3d0", hair: "#f2a0c0", primary: "#ffffff", secondary: "#f2e8d8", accent: "#b07cff", s1: ["天種繭星", 298, "psycho"], d1: "生命戦維の支配で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["虹色の支配", 170, "light"], d2: "虹色の光で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["REVOCSのCEO", "このカードは場の効果による影響を一切受けない。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_17_NAMES = ["針目縫", "はりめぬい", "針目", "はりめ", "縫（キルラキル）", "ぬい", "Nui Harime"];
export function b155_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大仕立師", classId: "fighter", elementId: "lovely", subElementId: "metal", hp: 268, atk: 46, spd: 49, form: "humanoid", species: "klknui", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffb7d5", secondary: "#ffffff", accent: "#b07cff", s1: ["紫太刀バサミ", 294, "metal"], d1: "紫の太刀バサミで敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["生命戦維縫製", 166, "lovely"], d2: "生命戦維の糸で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["大仕立師", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_18_NAMES = ["美木杉愛九郎", "みきすぎあいくろう", "美木杉", "みきすぎ", "愛九郎", "あいくろう", "Aikuro Mikisugi"];
export function b155_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヌーディスト・ビーチの首領", classId: "mage", elementId: "water", subElementId: "psycho", hp: 262, atk: 44, spd: 45, form: "humanoid", species: "klkaikuro", skin: "#ffe3d0", hair: "#2a6ad9", primary: "#ffffff", secondary: "#7cc7ff", accent: "#ff8fc7", s1: ["ヌーディスト・ビーチ", 288, "water"], d1: "光るポーズの圧で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["赤手甲", 0, "psycho"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ヌーディスト・ビーチの首領", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_19_NAMES = ["猿投山渦", "さなげやまうず", "猿投山", "さなげやま", "渦（キルラキル）", "うず", "Uzu Sanageyama"];
export function b155_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "運動部統括委員長", classId: "fighter", elementId: "wind", subElementId: "battle", hp: 266, atk: 46, spd: 50, form: "humanoid", species: "klkuzu", skin: "#ffe3d0", hair: "#2e7d32", primary: "#ffffff", secondary: "#2e7d32", accent: "#3ecf5a", s1: ["天眼通・剣の装", 292, "battle"], d1: "剣の装の竹刀で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["心眼通", 166, "wind"], d2: "心眼の斬撃で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["運動部統括委員長", "すべてのカードの攻撃は必ず命中する。生命戦維の絆：自分以外のキルラキルの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B155_CARDS: [string[], (name: string) => GeneratedCard][] = [[B155_0_NAMES, b155_0Card], [B155_1_NAMES, b155_1Card], [B155_2_NAMES, b155_2Card], [B155_3_NAMES, b155_3Card], [B155_4_NAMES, b155_4Card], [B155_5_NAMES, b155_5Card], [B155_6_NAMES, b155_6Card], [B155_7_NAMES, b155_7Card], [B155_8_NAMES, b155_8Card], [B155_9_NAMES, b155_9Card], [B155_10_NAMES, b155_10Card], [B155_11_NAMES, b155_11Card], [B155_12_NAMES, b155_12Card], [B155_13_NAMES, b155_13Card], [B155_14_NAMES, b155_14Card], [B155_15_NAMES, b155_15Card], [B155_16_NAMES, b155_16Card], [B155_17_NAMES, b155_17Card], [B155_18_NAMES, b155_18Card], [B155_19_NAMES, b155_19Card]];
export function batch155Card(name: string): GeneratedCard | null { for (const [names, make] of B155_CARDS) { if (names.includes(name)) return make(name); } return null; }
