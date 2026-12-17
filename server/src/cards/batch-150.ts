// @ts-nocheck
// バッチ150: その他コロコロ残り3枚+殺戮の天使7枚+魔法科高校の劣等生先頭10枚。「コロコロギャグ魂」拡張+新ギミック「フロアの主の裁き」(殺戮の天使同士+7%/体、battle.tsx at150Mult)+「第一高校の連携」(魔法科同士+7%/体、mk150Mult)。ザック・パスカル・グレイ・達也等は作品選択候補。
// カードデータ（作品別ファイル。旧 generate.ts L23805-L23892）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ150: その他コロコロ残り3枚+殺戮の天使7枚+魔法科高校の劣等生先頭10枚。「コロコロギャグ魂」拡張+新ギミック「フロアの主の裁き」(殺戮の天使同士+7%/体、battle.tsx at150Mult)+「第一高校の連携」(魔法科同士+7%/体、mk150Mult)。ザック・パスカル・グレイ・達也等は作品選択候補。
export const B150_0_NAMES = ["マジメくん", "まじめくん", "マジメクン", "まじめ", "Majime-kun"];
export function b150_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マジでまじめな小学生", classId: "fighter", elementId: "earth", subElementId: "brave", hp: 258, atk: 44, spd: 40, form: "humanoid", species: "ccmajime", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e7d32", secondary: "#ffffff", accent: "#f4c92f", s1: ["まじめ定規アタック", 290, "earth"], d1: "定規で正確に敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["まじめな号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["まじめ一徹", "攻撃を回避されると、こうげきが3段階上がる。コロコロギャグ魂：自分以外のその他コロコロの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_1_NAMES = ["ゾンビーくん", "ぞんびーくん", "ゾンビークン", "ゾンビー", "Zombie-kun"];
export function b150_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾゾゾなゾンビ少年", classId: "fighter", elementId: "horror", subElementId: "dark", hp: 266, atk: 45, spd: 38, form: "humanoid", species: "cczombie", skin: "#ffe3d0", hair: "#1a1a22", primary: "#7cc7ff", secondary: "#2e7d32", accent: "#d92b3a", s1: ["ゾンビーくんアタック", 292, "horror"], d1: "もろい体で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["ゾゾゾシャワー", 164, "dark"], d2: "ゾゾゾの圧で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["死なない体", "状態異常の間、与えるダメージが1.5倍になる。コロコロギャグ魂：自分以外のその他コロコロの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_2_NAMES = ["パスカル先生", "ぱすかるせんせい", "パスカルセンセイ", "パスカル", "Pascal Sensei"];
export function b150_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "100%パスカル先生", classId: "mage", elementId: "faker", subElementId: "psycho", hp: 262, atk: 45, spd: 42, form: "humanoid", species: "ccpascal", skin: "#ffe3d0", hair: "#ffffff", primary: "#2a3a5a", secondary: "#ffffff", accent: "#d92b3a", s1: ["パスカル先生の抜き打ちテスト", 292, "faker"], d1: "ムチャクチャなテストで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["パスカル先生の授業", 164, "psycho"], d2: "ハチャメチャ授業で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["アホすぎ先生", "敵カードがHPを回復するたびに、こうげきが1段階上がる。コロコロギャグ魂：自分以外のその他コロコロの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_3_NAMES = ["レイチェル・ガードナー", "れいちぇる・がーどなー", "レイチェルガードナー", "れいちぇるがーどなー", "レイチェル", "れいちぇる", "Rachel Gardner"];
export function b150_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無表情な少女レイ", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 252, atk: 44, spd: 44, form: "humanoid", species: "atrachel", skin: "#ffe3d0", hair: "#e8c85a", primary: "#ffffff", secondary: "#1a1a22", accent: "#7cc7ff", s1: ["レイの冷たい視線", 290, "psycho"], d1: "冷たい視線で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["レイの推理", 0, "dark"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["死んだような瞳", "状態異常をかけるたびに、HPを60回復する。フロアの主の裁き：自分以外の殺戮の天使の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_4_NAMES = ["ザック（殺戮の天使）", "アイザック・フォスター", "あいざっく・ふぉすたー", "アイザックフォスター", "ザック", "ざっく", "Isaac Foster"];
export function b150_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "包帯の殺人鬼ザック", classId: "assassin", elementId: "dark", subElementId: "horror", hp: 276, atk: 47, spd: 47, form: "humanoid", species: "atzack", skin: "#ffe3d0", hair: "#1a1a22", primary: "#6a4230", secondary: "#d92b3a", accent: "#ffffff", s1: ["ザックの大鎌", 296, "dark"], d1: "大鎌で敵1体を近距離から斬る。20%の確率で相手を毒状態にする。クールタイム1。", s2: ["ザックの狂笑", 166, "horror"], d2: "狂った笑い声で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["幸せそうな顔を斬る", "恐怖状態の間、全能力が3段階上がる。フロアの主の裁き：自分以外の殺戮の天使の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_5_NAMES = ["ダニー・ディケンズ", "だにー・でぃけんず", "ダニーディケンズ", "ダニー", "だにー", "Daniel Dickens"];
export function b150_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "目に執着する医師", classId: "mage", elementId: "psycho", subElementId: "horror", hp: 260, atk: 45, spd: 40, form: "humanoid", species: "atdanny", skin: "#ffe3d0", hair: "#e8c85a", primary: "#ffffff", secondary: "#2a3a5a", accent: "#7cc7ff", s1: ["ダニーの注射", 292, "psycho"], d1: "注射で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["ダニーの眼球コレクション", 164, "horror"], d2: "眼球への執着で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["美しい目への執着", "状態異常をかけるたびに、HPを60回復する。フロアの主の裁き：自分以外の殺戮の天使の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_6_NAMES = ["エドワード・メイソン", "えどわーど・めいそん", "エドワードメイソン", "エディ", "えでぃ", "Edward Mason"];
export function b150_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "墓守の少年エディ", classId: "fighter", elementId: "earth", subElementId: "horror", hp: 254, atk: 44, spd: 42, form: "humanoid", species: "ateddie", skin: "#ffe3d0", hair: "#6a4230", primary: "#2a3a5a", secondary: "#ffffff", accent: "#d92b3a", s1: ["エディのスコップ", 290, "earth"], d1: "スコップで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["エディのお墓", 164, "horror"], d2: "用意したお墓の圧で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["君のお墓を作ったよ", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。フロアの主の裁き：自分以外の殺戮の天使の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_7_NAMES = ["キャシー・ウォード", "きゃしー・うぉーど", "キャシーウォード", "キャシー", "きゃしー", "Catherine Ward"];
export function b150_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サディストな女看守", classId: "fighter", elementId: "battle", subElementId: "horror", hp: 264, atk: 46, spd: 44, form: "humanoid", species: "atcathy", skin: "#ffe3d0", hair: "#e8c85a", primary: "#1a1a22", secondary: "#d92b3a", accent: "#ff8fc7", s1: ["キャシーの鞭", 294, "battle"], d1: "鞭で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["キャシーの刑務所", 164, "horror"], d2: "刑務所の圧で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["罪人を裁く楽しみ", "状態異常の間、与えるダメージが1.5倍になる。フロアの主の裁き：自分以外の殺戮の天使の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_8_NAMES = ["エイブラハム・グレイ", "えいぶらはむ・ぐれい", "エイブラハムグレイ", "グレイ神父", "グレイ", "ぐれい", "Abraham Gray"];
export function b150_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謎の神父グレイ", classId: "mage", elementId: "light", subElementId: "dark", hp: 272, atk: 46, spd: 36, form: "humanoid", species: "atgray", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#5a2a7a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["グレイの裁き", 294, "light"], d1: "裁きの光で敵1体を遠距離から打つ。50%の確率で相手の能力アップを自分のものにする。クールタイム1。", s2: ["グレイの試練", 164, "dark"], d2: "試練の闇で敵全体を遠距離から打つ。20%の確率で相手を呪い状態にする。", ab: ["神の名の下の試練", "相手の攻撃力・威力アップ効果を無効化する。フロアの主の裁き：自分以外の殺戮の天使の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_9_NAMES = ["ジェイコブ・グッドマン", "じぇいこぶ・ぐっどまん", "ジェイコブグッドマン", "ジェイコブ", "じぇいこぶ", "Jacob Goodman"];
export function b150_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "事件を追う警察官", classId: "fighter", elementId: "metal", subElementId: "brave", hp: 268, atk: 45, spd: 40, form: "humanoid", species: "atjacob", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#2a3a5a", secondary: "#1a1a22", accent: "#f4c92f", s1: ["ジェイコブの逮捕術", 292, "metal"], d1: "逮捕術で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ジェイコブの捜査網", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["正義の捜査", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。フロアの主の裁き：自分以外の殺戮の天使の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_10_NAMES = ["司波達也", "しばたつや", "シバタツヤ", "達也", "たつや", "Tatsuya Shiba"];
export function b150_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "劣等生と呼ばれる魔法師", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 278, atk: 47, spd: 46, form: "humanoid", species: "mktatsuya", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#2e5a4a", accent: "#7cc7ff", s1: ["マテリアル・バースト", 296, "psycho"], d1: "分解の魔法で敵1体を遠距離から打つ。この攻撃は相手の属性相性を無視する。クールタイム1。", s2: ["術式解体", 164, "metal"], d2: "術式解体で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["精霊の眼", "相手の攻撃力・威力アップ効果を無効化する。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_11_NAMES = ["司波深雪", "しばみゆき", "シバミユキ", "深雪", "みゆき", "Miyuki Shiba"];
export function b150_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "完璧な優等生の妹", classId: "mage", elementId: "ice", subElementId: "light", hp: 268, atk: 46, spd: 44, form: "humanoid", species: "mkmiyuki", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e5a4a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["コキュートス", 294, "ice"], d1: "広域冷却魔法で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。クールタイム1。", s2: ["深雪の吹雪", 166, "light"], d2: "吹雪で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["兄様への想い", "毎ターン終了時、HPが60回復する。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_12_NAMES = ["千葉エリカ", "ちばえりか", "チバエリカ", "エリカ", "えりか", "Erika Chiba"];
export function b150_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "千葉流剣術の使い手", classId: "fighter", elementId: "battle", subElementId: "wind", hp: 262, atk: 46, spd: 48, form: "humanoid", species: "mkerika", skin: "#ffe3d0", hair: "#d92b3a", primary: "#2e5a4a", secondary: "#ffffff", accent: "#f4c92f", s1: ["千葉流・山津波", 292, "battle"], d1: "剣術と魔法で敵1体を近距離から斬る。20%の確率で相手を毒状態にする。", s2: ["エリカの警棒乱舞", 164, "wind"], d2: "警棒の乱舞で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["チャーミングなトラブルメーカー", "攻撃を回避されると、こうげきが3段階上がる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_13_NAMES = ["西城レオンハルト", "さいじょうれおんはると", "サイジョウレオンハルト", "レオンハルト", "レオ", "れお", "Leonhart Saijou"];
export function b150_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "硬化魔法のパンツァー", classId: "fighter", elementId: "earth", subElementId: "metal", hp: 274, atk: 46, spd: 40, form: "humanoid", species: "mkleo", skin: "#ffe3d0", hair: "#6a4230", primary: "#ffffff", secondary: "#2e5a4a", accent: "#2e7d32", s1: ["パンツァー拳", 294, "earth"], d1: "硬化した拳で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["レオの突進", 164, "metal"], d2: "突進で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["前衛の要", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_14_NAMES = ["柴田美月", "しばたみづき", "シバタミヅキ", "美月", "みづき", "Mizuki Shibata"];
export function b150_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霊子放射光が見える少女", classId: "mage", elementId: "light", subElementId: "psycho", hp: 254, atk: 44, spd: 40, form: "humanoid", species: "mkmizuki", skin: "#ffe3d0", hair: "#6a4230", primary: "#2e5a4a", secondary: "#ffffff", accent: "#f4c92f", s1: ["美月の霊子視認", 288, "light"], d1: "霊子の光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["美月の手当て", 150, "psycho"], d2: "味方1人のHPを回復する。", ab: ["霊子放射光過敏症", "味方のHPを回復すると、自分もその半分回復する。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_15_NAMES = ["吉田幹比古", "よしだみきひこ", "ヨシダミキヒコ", "幹比古", "みきひこ", "Mikihiko Yoshida"];
export function b150_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "古式魔法の名家の次男", classId: "mage", elementId: "wind", subElementId: "earth", hp: 260, atk: 45, spd: 42, form: "humanoid", species: "mkmikihiko", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#2e5a4a", accent: "#7cc7ff", s1: ["精霊魔法・風", 292, "wind"], d1: "精霊の風で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["幹比古の結界", 164, "earth"], d2: "結界で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["古式魔法の誇り", "状態異常をかけるたびに、HPを60回復する。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_16_NAMES = ["光井ほのか", "みついほのか", "ミツイホノカ", "ほのか", "ホノカ", "Honoka Mitsui"];
export function b150_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "光波振動系魔法の少女", classId: "mage", elementId: "light", subElementId: "lovely", hp: 256, atk: 44, spd: 44, form: "humanoid", species: "mkhonoka", skin: "#ffe3d0", hair: "#a8763e", primary: "#2e5a4a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ほのかの光波", 290, "light"], d1: "光波で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ほのかの閃光", 164, "lovely"], d2: "閃光で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["一途な想い", "敵カードがHPを回復するたびに、こうげきが1段階上がる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_17_NAMES = ["北山雫", "きたやましずく", "キタヤマシズク", "雫", "しずく", "Shizuku Kitayama"];
export function b150_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無口な振動魔法の令嬢", classId: "mage", elementId: "psycho", subElementId: "water", hp: 258, atk: 45, spd: 42, form: "humanoid", species: "mkshizuku", skin: "#ffe3d0", hair: "#8a8a9a", primary: "#2e5a4a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["フォノンメーザー", 292, "psycho"], d1: "音波の魔法で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["雫の振動波", 164, "water"], d2: "振動波で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["静かな高出力", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_18_NAMES = ["七草真由美", "さえぐさまゆみ", "サエグサマユミ", "真由美", "まゆみ", "Mayumi Saegusa"];
export function b150_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生徒会長の小悪魔", classId: "mage", elementId: "psycho", subElementId: "light", hp: 266, atk: 46, spd: 45, form: "humanoid", species: "mkmayumi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e5a4a", secondary: "#ffffff", accent: "#d92b3a", s1: ["マルチ・スコープ", 294, "psycho"], d1: "遠隔精密射撃で敵1体を遠距離から打つ。この攻撃は相手の属性相性を無視する。", s2: ["真由美の号令", 0, "light"], d2: "味方全体のすばやさを1段階アップさせる。", ab: ["十師族・七草家の長女", "攻撃で相手の能力を1段階下げるたび、自分のこうげきが1段階上がる。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B150_19_NAMES = ["渡辺摩利", "わたなべまり", "ワタナベマリ", "摩利", "まり", "Mari Watanabe"];
export function b150_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風紀委員長の武闘派", classId: "fighter", elementId: "battle", subElementId: "wind", hp: 264, atk: 46, spd: 46, form: "humanoid", species: "mkmari", skin: "#ffe3d0", hair: "#8a8a9a", primary: "#ffffff", secondary: "#2e5a4a", accent: "#d92b3a", s1: ["摩利の対人戦闘術", 292, "battle"], d1: "対人戦闘術で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["摩利の風紀指導", 164, "wind"], d2: "風紀指導の圧で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["学内最強の武闘派", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。第一高校の連携：自分以外の魔法科高校の劣等生の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH150_CARDS: [string[], (name: string) => GeneratedCard][] = [[B150_0_NAMES, b150_0Card], [B150_1_NAMES, b150_1Card], [B150_2_NAMES, b150_2Card], [B150_3_NAMES, b150_3Card], [B150_4_NAMES, b150_4Card], [B150_5_NAMES, b150_5Card], [B150_6_NAMES, b150_6Card], [B150_7_NAMES, b150_7Card], [B150_8_NAMES, b150_8Card], [B150_9_NAMES, b150_9Card], [B150_10_NAMES, b150_10Card], [B150_11_NAMES, b150_11Card], [B150_12_NAMES, b150_12Card], [B150_13_NAMES, b150_13Card], [B150_14_NAMES, b150_14Card], [B150_15_NAMES, b150_15Card], [B150_16_NAMES, b150_16Card], [B150_17_NAMES, b150_17Card], [B150_18_NAMES, b150_18Card], [B150_19_NAMES, b150_19Card]];
export function batch150Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH150_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
