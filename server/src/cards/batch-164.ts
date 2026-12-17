// @ts-nocheck
// バッチ164: 亜人15枚+はたらく細胞5枚(永井圭〜ヘルパーT細胞)。新ギミック「亜人の絆」「体内防衛の絆」(同作品同士で与ダメ+7%/体)。ゲンはあさぎりゲンと同名のため作品付き名・作品選択候補に追加し既存上書きなし。
// カードデータ（作品別ファイル。旧 generate.ts L24970-L25052）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ164: 亜人15枚+はたらく細胞5枚(永井圭〜ヘルパーT細胞)。新ギミック「亜人の絆」「体内防衛の絆」(同作品同士で与ダメ+7%/体)。ゲンはあさぎりゲンと同名のため作品付き名・作品選択候補に追加し既存上書きなし。
export const B164_0_NAMES = ["永井圭", "ながいけい", "ナガイケイ", "圭（亜人）", "KeiNagai"];
export function b164_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "合理主義の亜人", classId: "hero", elementId: "dark", subElementId: "brave", hp: 262, atk: 45, spd: 42, form: "humanoid", species: "ajkei", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#2a2a3a", accent: "#111118", s1: ["黒い幽霊の襲撃", 288, "dark"], d1: "黒い幽霊（IBM）を操り敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["合理的な判断", 166, "brave"], d2: "冷静な判断で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["死なない亜人", "状態異常の間、与ダメが1.5倍になる。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_1_NAMES = ["海斗", "かいと", "カイト", "海斗（亜人）", "KaitoAjin"];
export function b164_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熱い幼なじみ", classId: "hero", elementId: "brave", subElementId: "wind", hp: 248, atk: 42, spd: 44, form: "humanoid", species: "ajkaito", skin: "#ffe3d0", hair: "#f2c94c", primary: "#2a2a3a", secondary: "#ffffff", accent: "#f2c94c", s1: ["海斗のバイク突撃", 252, "brave"], d1: "バイクで敵1体へ近距離から突っ込む。20%の確率で相手を興奮状態にする。", s2: ["幼なじみの救援", 150, "wind"], d2: "救援の勢いで敵全体を遠距離から打つ。味方のHPを回復すると、自分もその半分回復する。", ab: ["無条件の味方", "味方のHPを回復すると、自分もその半分回復する。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_2_NAMES = ["佐藤", "さとう", "サトウ", "佐藤（亜人）", "帽子", "SatoAjin"];
export function b164_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "帽子の男", classId: "fighter", elementId: "dark", subElementId: "faker", hp: 270, atk: 46, spd: 40, form: "humanoid", species: "ajsato", skin: "#ffe3d0", hair: "#c8c8c8", primary: "#3a3a3a", secondary: "#5a6a4a", accent: "#111118", s1: ["帽子の男の銃撃", 292, "dark"], d1: "銃撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。", s2: ["佐藤のゲーム", 168, "faker"], d2: "戦いをゲームのように楽しみ敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["戦いを楽しむ亜人", "敵カードが全て健在の間、与ダメが30%アップする。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_3_NAMES = ["田中功次", "たなかこうじ", "タナカコウジ", "田中（亜人）", "KojiTanaka"];
export function b164_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "実験台の亜人", classId: "fighter", elementId: "dark", subElementId: "battle", hp: 266, atk: 46, spd: 38, form: "humanoid", species: "ajtanaka", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a3a", secondary: "#111118", accent: "#8a2a2a", s1: ["田中のIBM爪", 278, "dark"], d1: "IBMの爪で敵1体を近距離から打つ。状態異常の相手への威力が1.5倍になる。", s2: ["実験台の怒り", 162, "battle"], d2: "長年の実験への怒りで敵全体を近距離から打つ。20%の確率で相手を激怒状態にする。", ab: ["蘇る実験体", "恐怖状態の間、全能力が3段階アップする。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_4_NAMES = ["戸崎優", "とさきゆう", "トサキユウ", "戸崎（亜人）", "YuTosaki"];
export function b164_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "亜人管理委員会の責任者", classId: "mage", elementId: "faker", subElementId: "dark", hp: 250, atk: 43, spd: 41, form: "humanoid", species: "ajtosaki", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1f2430", secondary: "#ffffff", accent: "#8a2a2a", s1: ["戸崎の号令", 246, "faker"], d1: "号令で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["亜人管理委員会の圧", 158, "dark"], d2: "委員会の圧力で敵全体を遠距離から打つ。クールタイム1。", ab: ["亜人を管理する男", "戦闘開始時、相手は2ターンの間アイテムを使えない。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_5_NAMES = ["下村泉", "しもむらいずみ", "シモムライズミ", "泉（亜人）", "IzumiShimomura"];
export function b164_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "秘書兼ボディーガード", classId: "fighter", elementId: "dark", subElementId: "brave", hp: 254, atk: 44, spd: 45, form: "humanoid", species: "ajshimomura", skin: "#ffe3d0", hair: "#111118", primary: "#1f2430", secondary: "#ffffff", accent: "#5a2a7a", s1: ["クロちゃんの爪", 270, "dark"], d1: "IBM「クロちゃん」の爪で敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["下村の護衛", 156, "brave"], d2: "護衛の動きで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["クロちゃんを操る亜人", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_6_NAMES = ["中野攻", "なかのこう", "ナカノコウ", "攻（亜人）", "KoNakano"];
export function b164_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熱血の亜人", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 256, atk: 45, spd: 43, form: "humanoid", species: "ajnakano", skin: "#ffe3d0", hair: "#6b4a2a", primary: "#3a4a2a", secondary: "#f2c94c", accent: "#d43a2a", s1: ["中野のIBM拳", 274, "battle"], d1: "IBMの拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["攻の特訓", 160, "flame"], d2: "特訓の成果で敵全体を近距離から打つ。攻撃を回避されると、こうげきが3段階アップする。", ab: ["諦めない亜人", "攻撃を回避されると、こうげきが3段階アップする。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_7_NAMES = ["奥山真澄", "おくやますみ", "オクヤママスミ", "奥山（亜人）", "MasumiOkuyama"];
export function b164_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "佐藤一派の頭脳", classId: "mage", elementId: "thunder", subElementId: "faker", hp: 242, atk: 42, spd: 39, form: "humanoid", species: "ajokuyama", skin: "#ffe3d0", hair: "#2a2a3a", primary: "#2a4d9b", secondary: "#111118", accent: "#7cc7ff", s1: ["奥山のハッキング", 258, "thunder"], d1: "ハッキングで敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ドローン爆弾", 164, "faker"], d2: "ドローンの爆弾で敵全体を遠距離から打つ。クールタイム1。", ab: ["機械工作の天才", "相手の攻撃力・威力アップ効果を無効化する。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_8_NAMES = ["平沢", "ひらさわ", "ヒラサワ", "平沢（亜人）", "HirasawaAjin"];
export function b164_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒服チームのリーダー", classId: "fighter", elementId: "battle", subElementId: "dark", hp: 258, atk: 44, spd: 40, form: "humanoid", species: "ajhirasawa", skin: "#ffe3d0", hair: "#2a2a2a", primary: "#111118", secondary: "#ffffff", accent: "#8a8a8a", s1: ["平沢の射撃", 264, "battle"], d1: "冷静な射撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["黒服チームの連携", 158, "dark"], d2: "黒服チームの連携で敵全体を遠距離から打つ。", ab: ["実戦経験豊富な黒服", "自分以外の味方の能力が1段階アップしているごとに、ぼうぎょが上がって受けるダメージが3%減る。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_9_NAMES = ["高橋", "たかはし", "タカハシ", "高橋（亜人）", "TakahashiAjin"];
export function b164_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "軽薄な実行部隊", classId: "fighter", elementId: "wind", subElementId: "dark", hp: 250, atk: 44, spd: 46, form: "humanoid", species: "ajtakahashi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#111118", accent: "#d43a2a", s1: ["高橋の突撃", 268, "wind"], d1: "無謀な突撃で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["高橋のIBM嵐", 160, "dark"], d2: "IBMの嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["不死身の突撃", "状態異常になると、目の前の相手も同じ状態異常になる。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_10_NAMES = ["ゲン（亜人）", "げん", "ゲン", "GenAjin"];
export function b164_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "高橋の相棒", classId: "fighter", elementId: "dark", subElementId: "wind", hp: 248, atk: 43, spd: 45, form: "humanoid", species: "ajgen", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a3a", secondary: "#111118", accent: "#3a9e4f", s1: ["ゲンの奇襲", 262, "dark"], d1: "奇襲で敵1体を近距離から打つ。状態異常の相手への威力が1.5倍になる。", s2: ["ゲンのIBM嵐", 158, "wind"], d2: "IBMの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["相棒との連携", "攻撃で相手の能力を1段階ダウンさせるたび、自分のこうげきが1段階アップする。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_11_NAMES = ["曽我部", "そがべ", "ソガベ", "曽我部（亜人）", "SogabeAjin"];
export function b164_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "亜人管理委員会の研究員", classId: "mage", elementId: "light", subElementId: "faker", hp: 240, atk: 41, spd: 38, form: "humanoid", species: "ajsogabe", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#ffffff", secondary: "#2a6a7a", accent: "#d43a2a", s1: ["曽我部の研究記録", 238, "light"], d1: "研究記録の圧で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["実験データの嵐", 152, "faker"], d2: "実験データの嵐で敵全体を遠距離から打つ。", ab: ["亜人を研究する者", "自分の攻撃は状態異常耐性・無効化を無視する。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_12_NAMES = ["オグラ・イクヤ", "おぐらいくや", "オグライクヤ", "オグラ", "IkuyaOgura"];
export function b164_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "亜人研究の第一人者", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 244, atk: 42, spd: 37, form: "humanoid", species: "ajogura", skin: "#ffe3d0", hair: "#8a8a8a", primary: "#ffffff", secondary: "#111118", accent: "#7cc7ff", s1: ["オグラのIBM理論", 256, "psycho"], d1: "IBM理論で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["黒い幽霊の解析", 160, "dark"], d2: "黒い幽霊の解析で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["IBMを解明する博士", "変身後・合体後・メガシンカした相手へのダメージが2倍になる。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_13_NAMES = ["永井慧理子", "ながいえりこ", "ナガイエリコ", "慧理子（亜人）", "ErikoNagai"];
export function b164_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "圭の妹", classId: "mage", elementId: "light", subElementId: "lovely", hp: 236, atk: 40, spd: 36, form: "humanoid", species: "ajeriko", skin: "#ffe3d0", hair: "#111118", primary: "#ffffff", secondary: "#ffd7ec", accent: "#7cc7ff", s1: ["慧理子の祈り", 180, "light"], d1: "祈りで味方1体のHPを180回復する。", s2: ["病室の窓辺回復", 120, "lovely"], d2: "病室の窓辺の光で味方全体のHPを120回復する。クールタイム1。", ab: ["兄を想う妹", "状態異常が治るとHPが最大HPの1/4回復する。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_14_NAMES = ["IBM（黒い幽霊）", "IBM", "黒い幽霊", "くろいゆうれい", "クロイユウレイ", "BlackGhost"];
export function b164_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "亜人の黒い幽霊", classId: "monster", elementId: "dark", subElementId: "horror", hp: 272, atk: 47, spd: 41, form: "humanoid", species: "ajibm", skin: "#ffe3d0", hair: "#111118", primary: "#111118", secondary: "#2a2a3a", accent: "#5a2a7a", s1: ["IBMの翼撃", 294, "dark"], d1: "黒い翼で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", s2: ["黒い幽霊の咆哮", 170, "horror"], d2: "咆哮で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["不可視の物質", "毎ターン終了時、HPが60回復する。亜人の絆：自分以外の亜人の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_15_NAMES = ["赤血球", "せっけっきゅう", "セッケッキュウ", "赤血球（はたらく細胞）", "AE3803", "RedBloodCell"];
export function b164_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "酸素を運ぶ配達員", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 246, atk: 41, spd: 47, form: "humanoid", species: "hcrbc", skin: "#ffe3d0", hair: "#d43a2a", primary: "#d43a2a", secondary: "#2a4d9b", accent: "#ffffff", s1: ["酸素配達", 244, "flame"], d1: "酸素の箱を届ける勢いで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["赤血球の配達嵐", 154, "lovely"], d2: "配達の嵐で敵全体を遠距離から打つ。", ab: ["迷子になっても配達", "攻撃を回避されると、こうげきが3段階アップする。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_16_NAMES = ["白血球（好中球）", "白血球", "はっけっきゅう", "ハッケッキュウ", "好中球", "こうちゅうきゅう", "U-1146", "WhiteBloodCell"];
export function b164_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "細菌を倒す防衛者", classId: "fighter", elementId: "light", subElementId: "battle", hp: 260, atk: 45, spd: 44, form: "humanoid", species: "hcwbc", skin: "#ffe3d0", hair: "#f2f2f2", primary: "#ffffff", secondary: "#e8e8e8", accent: "#d43a2a", s1: ["好中球の短剣", 276, "light"], d1: "短剣で敵1体を近距離から打つ。状態異常の相手への威力が1.5倍になる。", s2: ["白血球の遊走", 162, "battle"], d2: "遊走で敵全体を近距離から打つ。20%の確率で相手を毒状態にする。", ab: ["異物を排除する", "自分の攻撃は状態異常耐性・無効化を無視する。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_17_NAMES = ["血小板", "けっしょうばん", "ケッショウバン", "血小板（はたらく細胞）", "Platelet"];
export function b164_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "止血の小さな働き者", classId: "mage", elementId: "water", subElementId: "lovely", hp: 238, atk: 40, spd: 42, form: "humanoid", species: "hcplatelet", skin: "#ffe3d0", hair: "#c89a6a", primary: "#a8d8f0", secondary: "#ffffff", accent: "#d43a2a", s1: ["血小板の止血", 170, "water"], d1: "止血で味方1体のHPを170回復する。", s2: ["フィブリン網", 150, "lovely"], d2: "フィブリンの網で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["みんなで止血", "味方のHPを回復すると、自分もその半分回復する。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_18_NAMES = ["キラーT細胞", "きらーてぃーさいぼう", "キラーティーサイボウ", "キラーT", "KillerTCell"];
export function b164_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "感染細胞の処刑人", classId: "fighter", elementId: "battle", subElementId: "dark", hp: 264, atk: 46, spd: 43, form: "humanoid", species: "hckiller", skin: "#ffe3d0", hair: "#1a1a22", primary: "#111118", secondary: "#2a2a3a", accent: "#d43a2a", s1: ["キラーTの処刑", 284, "battle"], d1: "処刑の一撃で敵1体を近距離から打つ。20%の確率で相手を激怒状態にする。クールタイム1。", s2: ["キラーT部隊の斉射", 166, "dark"], d2: "部隊の斉射で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["感染細胞を殺す", "状態異常の間、与ダメが1.5倍になる。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_19_NAMES = ["ヘルパーT細胞", "へるぱーてぃーさいぼう", "ヘルパーティーサイボウ", "ヘルパーT", "HelperTCell"];
export function b164_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "免疫の司令塔", classId: "mage", elementId: "wind", subElementId: "light", hp: 248, atk: 42, spd: 40, form: "humanoid", species: "hchelper", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#3a6a3a", secondary: "#ffffff", accent: "#f2c94c", s1: ["ヘルパーTの指令", 250, "wind"], d1: "指令で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["免疫司令の号令", 130, "light"], d2: "号令で味方全体のHPを130回復する。クールタイム1。", ab: ["免疫を指揮する", "戦闘開始時、相手は2ターンの間アイテムを使えない。体内防衛の絆：自分以外のはたらく細胞の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B164_CARDS: [string[], (name: string) => GeneratedCard][] = [[B164_0_NAMES, b164_0Card], [B164_1_NAMES, b164_1Card], [B164_2_NAMES, b164_2Card], [B164_3_NAMES, b164_3Card], [B164_4_NAMES, b164_4Card], [B164_5_NAMES, b164_5Card], [B164_6_NAMES, b164_6Card], [B164_7_NAMES, b164_7Card], [B164_8_NAMES, b164_8Card], [B164_9_NAMES, b164_9Card], [B164_10_NAMES, b164_10Card], [B164_11_NAMES, b164_11Card], [B164_12_NAMES, b164_12Card], [B164_13_NAMES, b164_13Card], [B164_14_NAMES, b164_14Card], [B164_15_NAMES, b164_15Card], [B164_16_NAMES, b164_16Card], [B164_17_NAMES, b164_17Card], [B164_18_NAMES, b164_18Card], [B164_19_NAMES, b164_19Card]];
export function batch164Card(name: string): GeneratedCard | null { for (const [names, make] of B164_CARDS) { if (names.includes(name)) return make(name); } return null; }
