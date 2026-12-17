// @ts-nocheck
// バッチ165: はたらく細胞残り15枚+DEATH NOTE5枚(制御性T細胞〜レム)。「体内防衛の絆」をはたらく細胞全20枚に拡張、新ギミック「死神の眼の絆」(DEATH NOTE同士で与ダメ+7%/体)。レム・Lは同名衝突のため作品付き名・作品選択候補に追加し既存上書きなし。
// カードデータ（作品別ファイル。旧 generate.ts L25053-L25135）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ165: はたらく細胞残り15枚+DEATH NOTE5枚(制御性T細胞〜レム)。「体内防衛の絆」をはたらく細胞全20枚に拡張、新ギミック「死神の眼の絆」(DEATH NOTE同士で与ダメ+7%/体)。レム・Lは同名衝突のため作品付き名・作品選択候補に追加し既存上書きなし。
export const B165_0_NAMES = ["制御性T細胞", "せいぎょせいてぃーさいぼう", "セイギョセイティーサイボウ", "制御性T", "RegulatoryTCell"];
export function b165_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "免疫のブレーキ役", classId: "mage", elementId: "dark", subElementId: "light", hp: 252, atk: 43, spd: 41, form: "humanoid", species: "hctreg", skin: "#ffe3d0", hair: "#f2d38a", primary: "#1f3a2a", secondary: "#111118", accent: "#f4c92f", s1: ["制御性Tの抑制", 258, "dark"], d1: "免疫の暴走を抑える力で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["免疫調節の号令", 158, "light"], d2: "調節の号令で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["暴走を止める者", "相手の攻撃力・威力アップ効果を無効化する。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_1_NAMES = ["マクロファージ", "まくろふぁーじ", "マクロファージ", "Macrophage"];
export function b165_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優しい掃除屋", classId: "fighter", elementId: "light", subElementId: "lovely", hp: 258, atk: 44, spd: 40, form: "humanoid", species: "hcmacro", skin: "#ffe3d0", hair: "#c89a6a", primary: "#ffffff", secondary: "#ffd7ec", accent: "#d43a2a", s1: ["マクロファージの包丁", 272, "light"], d1: "大きな包丁で敵1体を近距離から打つ。状態異常の相手への威力が1.5倍になる。", s2: ["貪食の嵐", 162, "lovely"], d2: "異物を食べる勢いで敵全体を近距離から打つ。20%の確率で相手を毒状態にする。", ab: ["異物を食べ尽くす", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_2_NAMES = ["樹状細胞", "じゅじょうさいぼう", "ジュジョウサイボウ", "DendriticCell"];
export function b165_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "抗原提示の伝令", classId: "mage", elementId: "wind", subElementId: "light", hp: 246, atk: 42, spd: 44, form: "humanoid", species: "hcdend", skin: "#ffe3d0", hair: "#6b4a2a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#f2c94c", s1: ["樹状細胞の電話連絡", 252, "wind"], d1: "電話で情報を伝える勢いで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["抗原提示の写真", 156, "light"], d2: "抗原の写真を見せて敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["情報を伝える者", "攻撃で相手の能力を1段階ダウンさせるたび、自分のこうげきが1段階アップする。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_3_NAMES = ["NK細胞", "えぬけーさいぼう", "エヌケーサイボウ", "NK", "NaturalKillerCell"];
export function b165_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生まれながらの殺し屋", classId: "fighter", elementId: "dark", subElementId: "battle", hp: 264, atk: 46, spd: 46, form: "humanoid", species: "hcnk", skin: "#ffe3d0", hair: "#111118", primary: "#111118", secondary: "#2a2a3a", accent: "#d43a2a", s1: ["NK細胞の斬撃", 286, "dark"], d1: "鋭い斬撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["NKの索敵", 164, "battle"], d2: "索敵の動きで敵全体を遠距離から打つ。状態異常の相手への威力が1.5倍になる。", ab: ["異常を見逃さない", "自分の攻撃は状態異常耐性・無効化を無視する。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_4_NAMES = ["B細胞", "びーさいぼう", "ビーサイボウ", "BCell"];
export function b165_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "抗体の射手", classId: "fighter", elementId: "thunder", subElementId: "light", hp: 250, atk: 44, spd: 42, form: "humanoid", species: "hcbcell", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#2a4d9b", accent: "#7cc7ff", s1: ["抗体ミサイル", 266, "thunder"], d1: "Y字の抗体を敵1体へ遠距離から撃つ。20%の確率で相手を麻痺状態にする。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["抗体の一斉射撃", 160, "light"], d2: "抗体を一斉に撃ち敵全体を遠距離から打つ。クールタイム1。", ab: ["抗原を狙い撃つ", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_5_NAMES = ["メモリーT細胞", "めもりーてぃーさいぼう", "メモリーティーサイボウ", "メモリーT", "MemoryTCell"];
export function b165_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "記憶する免疫", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 248, atk: 42, spd: 43, form: "humanoid", species: "hcmemory", skin: "#ffe3d0", hair: "#f2c94c", primary: "#1f2430", secondary: "#ffffff", accent: "#7cc7ff", s1: ["メモリーTの記録", 254, "psycho"], d1: "過去の戦いの記録で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["記憶の呼び覚まし", 154, "wind"], d2: "記憶を呼び覚まし敵全体を遠距離から打つ。味方のHPを回復すると、自分もその半分回復する。", ab: ["過去を覚えている", "味方のHPを回復すると、自分もその半分回復する。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_6_NAMES = ["好酸球", "こうさんきゅう", "コウサンキュウ", "Eosinophil"];
export function b165_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "寄生虫の天敵", classId: "fighter", elementId: "lovely", subElementId: "water", hp: 244, atk: 43, spd: 45, form: "humanoid", species: "hceosino", skin: "#ffe3d0", hair: "#ff8fc7", primary: "#ffd7ec", secondary: "#ffffff", accent: "#d43a2a", s1: ["好酸球のフォーク", 260, "lovely"], d1: "大きなフォークで敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["好酸球の奮闘", 152, "water"], d2: "奮闘の勢いで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["役に立ちたい", "攻撃を回避されると、こうげきが3段階アップする。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_7_NAMES = ["好塩基球", "こうえんききゅう", "コウエンキキュウ", "Basophil"];
export function b165_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謎多き白血球", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 252, atk: 44, spd: 39, form: "humanoid", species: "hcbaso", skin: "#ffe3d0", hair: "#8a5ac8", primary: "#2a1a3a", secondary: "#5a2a7a", accent: "#b39ddb", s1: ["好塩基球の謎の言葉", 262, "dark"], d1: "謎めいた言葉で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["ヒスタミンの霧", 158, "psycho"], d2: "ヒスタミンの霧で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["意味深な存在", "状態異常になると、目の前の相手も同じ状態異常になる。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_8_NAMES = ["マスト細胞", "ますとさいぼう", "マストサイボウ", "肥満細胞", "MastCell"];
export function b165_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヒスタミンの管理人", classId: "mage", elementId: "flame", subElementId: "light", hp: 246, atk: 42, spd: 40, form: "humanoid", species: "hcmast", skin: "#ffe3d0", hair: "#2a2a3a", primary: "#ffffff", secondary: "#d43a2a", accent: "#ff8fc7", s1: ["ヒスタミン放出", 256, "flame"], d1: "ヒスタミンを放出し敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["アレルギーの嵐", 160, "light"], d2: "アレルギー反応の嵐で敵全体を遠距離から打つ。クールタイム1。", ab: ["量を管理する者", "自分以外の味方の能力が1段階アップしているごとに、ぼうぎょが上がって受けるダメージが3%減る。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_9_NAMES = ["単球", "たんきゅう", "タンキュウ", "Monocyte"];
export function b165_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マクロファージの前身", classId: "fighter", elementId: "water", subElementId: "light", hp: 256, atk: 43, spd: 38, form: "humanoid", species: "hcmono", skin: "#ffe3d0", hair: "#e8d8b0", primary: "#ffffff", secondary: "#a8d8f0", accent: "#d43a2a", s1: ["単球の突進", 264, "water"], d1: "防護服のまま敵1体へ近距離から突っ込む。20%の確率で相手を封印状態にする。", s2: ["単球の救援", 150, "light"], d2: "救援の光で味方全体のHPを150回復する。クールタイム1。", ab: ["組織へ向かう者", "毎ターン終了時、HPが60回復する。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_10_NAMES = ["骨髄球", "こつずいきゅう", "コツズイキュウ", "Myelocyte"];
export function b165_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白血球の訓練生", classId: "fighter", elementId: "light", subElementId: "battle", hp: 240, atk: 41, spd: 42, form: "humanoid", species: "hcmyelo", skin: "#ffe3d0", hair: "#f2f2f2", primary: "#ffffff", secondary: "#e8e8e8", accent: "#d43a2a", s1: ["骨髄球の短剣", 248, "light"], d1: "訓練用の短剣で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["骨髄の特訓", 148, "battle"], d2: "特訓の成果で敵全体を近距離から打つ。攻撃を回避されると、こうげきが3段階アップする。", ab: ["一人前を目指す", "3ターン目まで、わざの威力が半減する。3ターン目からわざの威力が1.5倍になる。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_11_NAMES = ["赤芽球", "せきがきゅう", "セキガキュウ", "Erythroblast"];
export function b165_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤血球の卵", classId: "mage", elementId: "flame", subElementId: "lovely", hp: 238, atk: 40, spd: 44, form: "humanoid", species: "hceryb", skin: "#ffe3d0", hair: "#d43a2a", primary: "#d43a2a", secondary: "#ffffff", accent: "#f2c94c", s1: ["赤芽球の応援", 170, "flame"], d1: "応援の力で味方1体のHPを170回復する。", s2: ["赤芽球の配達練習", 146, "lovely"], d2: "配達練習の勢いで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["核を捨てる日まで", "状態異常が治るとHPが最大HPの1/4回復する。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_12_NAMES = ["ナイーブT細胞", "ないーぶてぃーさいぼう", "ナイーブティーサイボウ", "ナイーブT", "NaiveTCell"];
export function b165_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未熟なT細胞", classId: "fighter", elementId: "wind", subElementId: "brave", hp: 242, atk: 42, spd: 43, form: "humanoid", species: "hcnaive", skin: "#ffe3d0", hair: "#c89a6a", primary: "#1f2430", secondary: "#ffffff", accent: "#3a9e4f", s1: ["ナイーブTの剣", 254, "wind"], d1: "勇気を振り絞り敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ナイーブTの覚醒", 158, "brave"], d2: "覚醒の勢いで敵全体を近距離から打つ。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", ab: ["経験を積む者", "恐怖状態の間、全能力が3段階アップする。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_13_NAMES = ["がん細胞", "がんさいぼう", "ガンサイボウ", "CancerCell"];
export function b165_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暴走する細胞", classId: "monster", elementId: "dark", subElementId: "horror", hp: 268, atk: 46, spd: 41, form: "humanoid", species: "hccancer", skin: "#ffe3d0", hair: "#1a1226", primary: "#1a1226", secondary: "#3a2a4a", accent: "#8a2a5a", s1: ["がん細胞の触手", 290, "dark"], d1: "触手で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["無限増殖", 168, "horror"], d2: "増殖する細胞で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["死なない細胞", "状態異常の間、与ダメが1.5倍になる。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_14_NAMES = ["乳酸菌", "にゅうさんきん", "ニュウサンキン", "LacticAcidBacteria"];
export function b165_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "腸の味方", classId: "mage", elementId: "light", subElementId: "lovely", hp: 236, atk: 40, spd: 46, form: "humanoid", species: "hclacto", skin: "#ffe3d0", hair: "#fff2b0", primary: "#ffffff", secondary: "#fff2b0", accent: "#ff8fc7", s1: ["乳酸菌の応援", 180, "light"], d1: "応援の力で味方1体のHPを180回復する。", s2: ["乳酸菌の大合唱", 144, "lovely"], d2: "大合唱で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["腸内環境を整える", "味方のHPを回復すると、自分もその半分回復する。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_15_NAMES = ["夜神月", "やがみらいと", "ヤガミライト", "ライト", "キラ", "LightYagami"];
export function b165_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "新世界の神", classId: "mage", elementId: "dark", subElementId: "faker", hp: 254, atk: 45, spd: 43, form: "humanoid", species: "dnlight", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#1f2430", secondary: "#111118", accent: "#d43a2a", s1: ["デスノートに名前を書く", 288, "dark"], d1: "ノートに名前を書き敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["キラの裁き", 164, "faker"], d2: "裁きの圧で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["計画通り", "敵カードが全て健在の間、与ダメが30%アップする。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_16_NAMES = ["L（DEATH NOTE）", "L", "える", "エル", "竜崎", "Lawliet"];
export function b165_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "世界一の名探偵", classId: "mage", elementId: "psycho", subElementId: "light", hp: 250, atk: 44, spd: 45, form: "humanoid", species: "dnl", skin: "#ffe3d0", hair: "#111118", primary: "#ffffff", secondary: "#2a4d9b", accent: "#7cc7ff", s1: ["Lの推理", 272, "psycho"], d1: "鋭い推理で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["監視カメラの網", 160, "light"], d2: "監視の網で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["甘いもの好きの探偵", "戦闘開始時、相手は2ターンの間アイテムを使えない。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_17_NAMES = ["弥海砂", "あまねみさ", "アマネミサ", "ミサミサ", "MisaAmane"];
export function b165_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第二のキラ", classId: "mage", elementId: "lovely", subElementId: "dark", hp: 242, atk: 43, spd: 44, form: "humanoid", species: "dnmisa", skin: "#ffe3d0", hair: "#f2d38a", primary: "#111118", secondary: "#2a2a3a", accent: "#ff8fc7", s1: ["ミサのデスノート", 264, "lovely"], d1: "ノートに名前を書き敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["死神の眼", 156, "dark"], d2: "死神の眼で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["ライトへの愛", "状態異常の間、与ダメが1.5倍になる。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_18_NAMES = ["リューク", "りゅーく", "リューク", "Ryuk"];
export function b165_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "りんご好きの死神", classId: "monster", elementId: "horror", subElementId: "dark", hp: 270, atk: 47, spd: 42, form: "humanoid", species: "dnryuk", skin: "#ffe3d0", hair: "#111118", primary: "#111118", secondary: "#2a2a3a", accent: "#d43a2a", s1: ["リュークの翼撃", 292, "horror"], d1: "黒い翼で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["死神の笑い声", 168, "dark"], d2: "不気味な笑い声で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["人間は面白い", "変身後・合体後・メガシンカした相手へのダメージが2倍になる。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_19_NAMES = ["レム（DEATH NOTE）", "レム", "れむ", "RemShinigami"];
export function b165_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ミサを守る死神", classId: "monster", elementId: "light", subElementId: "horror", hp: 262, atk: 45, spd: 40, form: "humanoid", species: "dnrem", skin: "#ffe3d0", hair: "#f2f2f2", primary: "#f2f2f2", secondary: "#c8c8c8", accent: "#b39ddb", s1: ["レムのデスノート", 282, "light"], d1: "ノートに名前を書き敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["白い翼の守護", 158, "horror"], d2: "白い翼で味方全体のHPを158回復する。クールタイム1。", ab: ["愛する者を守る死神", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。死神の眼の絆：自分以外のDEATH NOTEの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B165_CARDS: [string[], (name: string) => GeneratedCard][] = [[B165_0_NAMES, b165_0Card], [B165_1_NAMES, b165_1Card], [B165_2_NAMES, b165_2Card], [B165_3_NAMES, b165_3Card], [B165_4_NAMES, b165_4Card], [B165_5_NAMES, b165_5Card], [B165_6_NAMES, b165_6Card], [B165_7_NAMES, b165_7Card], [B165_8_NAMES, b165_8Card], [B165_9_NAMES, b165_9Card], [B165_10_NAMES, b165_10Card], [B165_11_NAMES, b165_11Card], [B165_12_NAMES, b165_12Card], [B165_13_NAMES, b165_13Card], [B165_14_NAMES, b165_14Card], [B165_15_NAMES, b165_15Card], [B165_16_NAMES, b165_16Card], [B165_17_NAMES, b165_17Card], [B165_18_NAMES, b165_18Card], [B165_19_NAMES, b165_19Card]];
export function batch165Card(name: string): GeneratedCard | null { for (const [names, make] of B165_CARDS) { if (names.includes(name)) return make(name); } return null; }
