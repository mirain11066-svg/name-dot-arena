// @ts-nocheck
// バッチ166: DEATH NOTE残り15枚+ゴジラシリーズ5枚(ニア〜アンギラス)。「死神の眼の絆」をDEATH NOTE全20枚に拡張、新ギミック「怪獣王の咆哮」(ゴジラシリーズ同士で与ダメ+7%/体)。メロは既存の猫カードと同名のため作品付き名・作品選択候補に追加し既存上書きなし。
// カードデータ（作品別ファイル。旧 generate.ts L25136-L25218）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ166: DEATH NOTE残り15枚+ゴジラシリーズ5枚(ニア〜アンギラス)。「死神の眼の絆」をDEATH NOTE全20枚に拡張、新ギミック「怪獣王の咆哮」(ゴジラシリーズ同士で与ダメ+7%/体)。メロは既存の猫カードと同名のため作品付き名・作品選択候補に追加し既存上書きなし。
export const B166_0_NAMES = ["ニア", "にあ", "ニア", "Near"];
export function b166_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Lの後継者", classId: "mage", elementId: "psycho", subElementId: "light", hp: 248, atk: 44, spd: 40, form: "humanoid", species: "dnnear", skin: "#ffe3d0", hair: "#f2f2f2", primary: "#ffffff", secondary: "#d8d8e8", accent: "#7cc7ff", s1: ["人形劇の推理", 270, "psycho"], d1: "人形を使った推理で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["SPKの包囲網", 158, "light"], d2: "捜査チームの包囲網で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["白い天才", "相手の攻撃力・威力アップ効果を無効化する。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_1_NAMES = ["メロ（DEATH NOTE）", "メロ", "めろ", "Mello"];
export function b166_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チョコ好きの野心家", classId: "fighter", elementId: "dark", subElementId: "flame", hp: 246, atk: 45, spd: 46, form: "humanoid", species: "dnmello", skin: "#ffe3d0", hair: "#f2d38a", primary: "#111118", secondary: "#2a2a3a", accent: "#d43a2a", s1: ["チョコレートの執念", 274, "dark"], d1: "チョコをかじりながら敵1体を近距離から打つ。20%の確率で相手を激怒状態にする。", s2: ["マフィアの銃撃", 160, "flame"], d2: "マフィアの銃撃で敵全体を遠距離から打つ。クールタイム1。", ab: ["Lを超える者", "状態異常の間、与ダメが1.5倍になる。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_2_NAMES = ["夜神総一郎", "やがみそういちろう", "ヤガミソウイチロウ", "総一郎", "SoichiroYagami"];
export function b166_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義の警察庁長官", classId: "fighter", elementId: "brave", subElementId: "light", hp: 260, atk: 44, spd: 38, form: "humanoid", species: "dnsoichiro", skin: "#ffe3d0", hair: "#5a5a5a", primary: "#1f2430", secondary: "#2a2a3a", accent: "#f4c92f", s1: ["警察庁長官の号令", 262, "brave"], d1: "長官の号令で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["捜査本部の連携", 150, "light"], d2: "捜査本部の連携で味方全体のHPを150回復する。クールタイム1。", ab: ["正義の警察官", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_3_NAMES = ["松田桃太", "まつだとうた", "マツダトウタ", "松田", "ToutaMatsuda"];
export function b166_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熱血捜査員", classId: "fighter", elementId: "brave", subElementId: "flame", hp: 244, atk: 43, spd: 45, form: "humanoid", species: "dnmatsuda", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#2a3a5a", secondary: "#1f2430", accent: "#d43a2a", s1: ["松田の射撃", 258, "brave"], d1: "拳銃で敵1体を遠距離から撃つ。20%の確率で相手を興奮状態にする。", s2: ["捜査員の奮闘", 152, "flame"], d2: "奮闘の勢いで敵全体を近距離から打つ。", ab: ["バカだけど熱い", "攻撃を回避されると、こうげきが3段階アップする。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_4_NAMES = ["相沢周市", "あいざわしゅういち", "アイザワシュウイチ", "相沢", "ShuichiAizawa"];
export function b166_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "疑い深い捜査員", classId: "mage", elementId: "psycho", subElementId: "battle", hp: 250, atk: 43, spd: 40, form: "humanoid", species: "dnaizawa", skin: "#ffe3d0", hair: "#111118", primary: "#2a2a3a", secondary: "#1f2430", accent: "#7cc7ff", s1: ["相沢の洞察", 260, "psycho"], d1: "鋭い洞察で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["監視の目", 154, "battle"], d2: "監視の目で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["真実を見抜く者", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_5_NAMES = ["模木完造", "もぎかんぞう", "モギカンゾウ", "模木", "KanzoMogi"];
export function b166_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "粘り強い捜査員", classId: "mage", elementId: "light", subElementId: "brave", hp: 252, atk: 42, spd: 37, form: "humanoid", species: "dnmogi", skin: "#ffe3d0", hair: "#c8c8c8", primary: "#3a3a4a", secondary: "#2a2a3a", accent: "#f2c94c", s1: ["模木の粘り強い捜査", 254, "light"], d1: "粘り強い捜査で敵1体を遠距離から打つ。", s2: ["捜査資料の山", 148, "brave"], d2: "捜査資料の山で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["最後まで諦めない", "毎ターン終了時、HPが60回復する。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_6_NAMES = ["宇生田広数", "うきたひろかず", "ウキタヒロカズ", "宇生田", "HirokazuUkita"];
export function b166_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "若手捜査員", classId: "fighter", elementId: "wind", subElementId: "battle", hp: 242, atk: 42, spd: 44, form: "humanoid", species: "dnukita", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a5a", secondary: "#1f2430", accent: "#3a9e4f", s1: ["宇生田の尾行", 256, "wind"], d1: "尾行の動きで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["警察無線の連携", 150, "battle"], d2: "警察無線の連携で敵全体を遠距離から打つ。", ab: ["若手捜査員", "攻撃で相手の能力を1段階ダウンさせるたび、自分のこうげきが1段階アップする。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_7_NAMES = ["魅上照", "みかみてる", "ミカミテル", "魅上", "TeruMikami"];
export function b166_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キラの代行者", classId: "mage", elementId: "dark", subElementId: "faker", hp: 252, atk: 46, spd: 42, form: "humanoid", species: "dnmikami", skin: "#ffe3d0", hair: "#111118", primary: "#111118", secondary: "#2a2a3a", accent: "#d43a2a", s1: ["削除！削除！", 286, "dark"], d1: "ノートに名前を書き敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["キラの代行者", 162, "faker"], d2: "代行者の裁きで敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["神の代行者", "自分の攻撃は状態異常耐性・無効化を無視する。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_8_NAMES = ["高田清美", "たかだきよみ", "タカダキヨミ", "KiyomiTakada"];
export function b166_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キラの代弁者", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 244, atk: 43, spd: 43, form: "humanoid", species: "dntakada", skin: "#ffe3d0", hair: "#111118", primary: "#2a1a2a", secondary: "#111118", accent: "#ff8fc7", s1: ["キラの代弁者", 262, "lovely"], d1: "代弁者の言葉で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["報道の嵐", 156, "faker"], d2: "報道の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["選ばれた女神", "状態異常になると、目の前の相手も同じ状態異常になる。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_9_NAMES = ["ワタリ", "わたり", "ワタリ", "Watari"];
export function b166_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Lの右腕", classId: "mage", elementId: "light", subElementId: "metal", hp: 254, atk: 43, spd: 39, form: "humanoid", species: "dnwatari", skin: "#ffe3d0", hair: "#f2f2f2", primary: "#1f2430", secondary: "#2a2a3a", accent: "#f4c92f", s1: ["ワタリの発明品", 264, "light"], d1: "発明品で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["甘いものの差し入れ", 160, "metal"], d2: "甘いものの差し入れで味方全体のHPを160回復する。クールタイム1。", ab: ["Lの右腕", "戦闘開始時、相手は2ターンの間アイテムを使えない。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_10_NAMES = ["南空ナオミ", "みそらなおみ", "ミソラナオミ", "ナオミ", "NaomiMisora"];
export function b166_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "執念の元FBI", classId: "fighter", elementId: "battle", subElementId: "dark", hp: 248, atk: 44, spd: 45, form: "humanoid", species: "dnnaomi", skin: "#ffe3d0", hair: "#111118", primary: "#111118", secondary: "#2a2a3a", accent: "#7cc7ff", s1: ["元FBIの格闘術", 268, "battle"], d1: "格闘術で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。状態異常の相手への威力が1.5倍になる。", s2: ["執念の追跡", 154, "dark"], d2: "執念の追跡で敵全体を遠距離から打つ。", ab: ["婚約者の仇", "敵カードが全て健在の間、与ダメが30%アップする。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_11_NAMES = ["レイ・ペンバー", "れいぺんばー", "レイペンバー", "RayePenber"];
export function b166_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義感の強いFBI捜査官", classId: "fighter", elementId: "battle", subElementId: "light", hp: 246, atk: 43, spd: 42, form: "humanoid", species: "dnraye", skin: "#ffe3d0", hair: "#1a1a22", primary: "#4a3a2a", secondary: "#2a2a3a", accent: "#f2c94c", s1: ["FBIの尾行", 260, "battle"], d1: "尾行の動きで敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["捜査官の銃撃", 152, "light"], d2: "銃撃で敵全体を遠距離から打つ。", ab: ["正義感の強い捜査官", "自分以外の味方の能力が1段階アップしているごとに、ぼうぎょが上がって受けるダメージが3%減る。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_12_NAMES = ["シドウ", "しどう", "シドウ", "Sidoh"];
export function b166_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "気弱な死神", classId: "monster", elementId: "horror", subElementId: "dark", hp: 258, atk: 44, spd: 41, form: "humanoid", species: "dnsidoh", skin: "#e8d8c8", hair: "#8a7a5a", primary: "#6a5a3a", secondary: "#3a2a1a", accent: "#d43a2a", s1: ["シドウのデスノート", 272, "horror"], d1: "ノートに名前を書き敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["死神の翼撃", 158, "dark"], d2: "大きな翼で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["チョコに目がない死神", "状態異常が治るとHPが最大HPの1/4回復する。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_13_NAMES = ["ジェラス", "じぇらす", "ジェラス", "Gelus"];
export function b166_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "愛ゆえに死んだ死神", classId: "monster", elementId: "light", subElementId: "horror", hp: 240, atk: 42, spd: 40, form: "humanoid", species: "dnjelus", skin: "#e8d8c8", hair: "#c8b8a8", primary: "#8a7a6a", secondary: "#4a3a2a", accent: "#ffd7ec", s1: ["ジェラスのデスノート", 266, "light"], d1: "ノートに名前を書き敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["愛する者を守る翼", 180, "horror"], d2: "守りの翼で味方1体のHPを180回復する。", ab: ["愛する者を守る死神", "味方のHPを回復すると、自分もその半分回復する。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_14_NAMES = ["火口卿介", "ひぐちきょうすけ", "ヒグチキョウスケ", "火口", "KyosukeHiguchi"];
export function b166_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヨツバのキラ", classId: "mage", elementId: "faker", subElementId: "dark", hp: 246, atk: 44, spd: 40, form: "humanoid", species: "dnhiguchi", skin: "#ffe3d0", hair: "#2a2a3a", primary: "#1f2430", secondary: "#111118", accent: "#f4c92f", s1: ["ヨツバのキラ", 270, "faker"], d1: "ノートに名前を書き敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["私利私欲の謀略", 154, "dark"], d2: "謀略で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["欲深き経営者", "恐怖状態の間、全能力が3段階アップする。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_15_NAMES = ["ゴジラ", "ごじら", "ゴジラ", "Godzilla"];
export function b166_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怪獣王", classId: "monster", elementId: "dragon", subElementId: "flame", hp: 272, atk: 48, spd: 38, form: "dragon", species: "gzgojira", skin: "#3a4a3a", hair: "#2a3a2a", primary: "#3a4a3a", secondary: "#1a2a1a", accent: "#3ac8ff", s1: ["放射熱線", 292, "dragon"], d1: "放射熱線で敵1体を遠距離から焼く。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["怪獣王の咆哮", 168, "flame"], d2: "大咆哮で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["怪獣王", "変身後・合体後・メガシンカした相手へのダメージが2倍になる。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_16_NAMES = ["モスラ", "もすら", "モスラ", "Mothra"];
export function b166_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "守護神モスラ", classId: "monster", elementId: "wind", subElementId: "light", hp: 256, atk: 44, spd: 44, form: "bird", species: "gzmosura", skin: "#fff2d8", hair: "#f2c94c", primary: "#f28c28", secondary: "#8a4a1a", accent: "#3ac8ff", s1: ["鱗粉の嵐", 264, "wind"], d1: "鱗粉の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["モスラの守護", 140, "light"], d2: "守護の光で味方全体のHPを140回復する。", ab: ["守護神モスラ", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_17_NAMES = ["キングギドラ", "きんぐぎどら", "キングギドラ", "KingGhidorah"];
export function b166_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙の破壊神", classId: "monster", elementId: "thunder", subElementId: "dragon", hp: 270, atk: 47, spd: 42, form: "dragon", species: "gzghidora", skin: "#f4c92f", hair: "#d4a017", primary: "#f4c92f", secondary: "#b8860b", accent: "#fff2b0", s1: ["引力光線", 288, "thunder"], d1: "引力光線で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["三つ首の噛みつき", 262, "dragon"], d2: "三つの首で敵1体を近距離から噛む。20%の確率で相手を恐怖状態にする。", ab: ["宇宙の破壊神", "敵カードが全て健在の間、与ダメが30%アップする。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_18_NAMES = ["ラドン", "らどん", "ラドン", "Rodan"];
export function b166_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空の王者", classId: "monster", elementId: "wind", subElementId: "battle", hp: 250, atk: 44, spd: 48, form: "bird", species: "gzradon", skin: "#8a5a3a", hair: "#6b4a2a", primary: "#8a5a3a", secondary: "#5a3a1a", accent: "#d43a2a", s1: ["音速の翼撃", 270, "wind"], d1: "音速の翼で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["衝撃波の旋風", 158, "battle"], d2: "衝撃波の旋風で敵全体を遠距離から打つ。", ab: ["空の王者", "攻撃を回避されると、こうげきが3段階アップする。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_19_NAMES = ["アンギラス", "あんぎらす", "アンギラス", "Anguirus"];
export function b166_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゴジラの相棒", classId: "monster", elementId: "earth", subElementId: "battle", hp: 264, atk: 45, spd: 36, form: "beast", species: "gzangirasu", skin: "#6a6a5a", hair: "#4a4a3a", primary: "#6a6a5a", secondary: "#3a3a2a", accent: "#f2c94c", s1: ["甲羅の突進", 276, "earth"], d1: "棘の甲羅で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["棘の甲羅回転", 160, "battle"], d2: "甲羅を回転させ敵全体を近距離から打つ。", ab: ["ゴジラの相棒", "毎ターン終了時、HPが60回復する。怪獣王の咆哮：自分以外のゴジラシリーズの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B166_CARDS: [string[], (name: string) => GeneratedCard][] = [[B166_0_NAMES, b166_0Card], [B166_1_NAMES, b166_1Card], [B166_2_NAMES, b166_2Card], [B166_3_NAMES, b166_3Card], [B166_4_NAMES, b166_4Card], [B166_5_NAMES, b166_5Card], [B166_6_NAMES, b166_6Card], [B166_7_NAMES, b166_7Card], [B166_8_NAMES, b166_8Card], [B166_9_NAMES, b166_9Card], [B166_10_NAMES, b166_10Card], [B166_11_NAMES, b166_11Card], [B166_12_NAMES, b166_12Card], [B166_13_NAMES, b166_13Card], [B166_14_NAMES, b166_14Card], [B166_15_NAMES, b166_15Card], [B166_16_NAMES, b166_16Card], [B166_17_NAMES, b166_17Card], [B166_18_NAMES, b166_18Card], [B166_19_NAMES, b166_19Card]];
export function batch166Card(name: string): GeneratedCard | null { for (const [names, make] of B166_CARDS) { if (names.includes(name)) return make(name); } return null; }
