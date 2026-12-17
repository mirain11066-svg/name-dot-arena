// @ts-nocheck
// バッチ142: 忍たま乱太郎残り8枚+おじゃる丸先頭12枚。「忍術学園の絆」拡張+新ギミック「月光町の絆」(おじゃる丸同士+7%/体、battle.tsx oj142Mult)。マイク・アカネ・カズマ・マコトは同名のため作品付き名・作品選択候補。斉藤タカ丸・電ボのみ絵未生成。
// カードデータ（作品別ファイル。旧 generate.ts L23101-L23188）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ142: 忍たま乱太郎残り8枚+おじゃる丸先頭12枚。「忍術学園の絆」拡張+新ギミック「月光町の絆」(おじゃる丸同士+7%/体、battle.tsx oj142Mult)。マイク・アカネ・カズマ・マコトは同名のため作品付き名・作品選択候補。斉藤タカ丸・電ボのみ絵未生成。
export const B142_0_NAMES = ["鉢屋三郎", "はちやさぶろう", "ハチヤサブロウ", "鉢屋三郎（忍たま乱太郎）", "三郎", "Saburo Hachiya"];
export function b142_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "変装の名人", classId: "assassin", elementId: "faker", subElementId: "wind", hp: 264, atk: 43, spd: 45, form: "humanoid", species: "nintamasaburo", skin: "#ffe3d0", hair: "#a86a3a", primary: "#2a3a6a", secondary: "#5a6a9a", accent: "#ffffff", s1: ["変装・雷蔵の顔", 290, "faker"], d1: "雷蔵の顔に変装して敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["素顔なき忍び", 164, "wind"], d2: "素顔を見せぬ忍びの業で敵全体を遠距離から撃つ。20%の確率で相手を混乱状態にする。", ab: ["素顔を見た者はいない", "25%の確率で攻撃を回避する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_1_NAMES = ["竹谷八左ヱ門", "たけやはちざえもん", "タケヤハチザエモン", "竹谷八左ヱ門（忍たま乱太郎）", "八左ヱ門", "Hachizaemon Takeya"];
export function b142_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生物委員長代理", classId: "fighter", elementId: "earth", subElementId: "wind", hp: 272, atk: 44, spd: 40, form: "humanoid", species: "nintamahachizaemon", skin: "#ffe3d0", hair: "#6a4230", primary: "#2a3a6a", secondary: "#5cc94a", accent: "#f4c92f", s1: ["生物委員長の虫かご", 292, "earth"], d1: "虫かごの生き物たちと共に敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["生き物への愛情", 166, "wind"], d2: "生き物たちへの愛情の波で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["情に厚い兄貴分", "場にいる間、味方全体のこうげきが1.15倍になる。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_2_NAMES = ["綾部喜八郎", "あやべきはちろう", "アヤベキハチロウ", "綾部喜八郎（忍たま乱太郎）", "喜八郎", "Kihachiro Ayabe"];
export function b142_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "穴掘り小僧", classId: "assassin", elementId: "earth", subElementId: "dark", hp: 258, atk: 42, spd: 39, form: "humanoid", species: "nintamakihachiro", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a3a8a", secondary: "#8a6ab8", accent: "#c8ccd8", s1: ["天才トラップ・落とし穴", 288, "earth"], d1: "天才罠職人の落とし穴で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["踏鋤の踏子ちゃん", 162, "dark"], d2: "愛用の踏鋤を振るって敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["無表情の天才罠職人", "自分の攻撃は状態異常耐性・無効化を無視する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_3_NAMES = ["田村三木ヱ門", "たむらみきえもん", "タムラミキエモン", "田村三木ヱ門（忍たま乱太郎）", "三木ヱ門", "Mikiemon Tamura"];
export function b142_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "火器のエキスパート", classId: "mage", elementId: "flame", subElementId: "metal", hp: 262, atk: 44, spd: 36, form: "humanoid", species: "nintamamikiemon", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a3a8a", secondary: "#e8862a", accent: "#f4c92f", s1: ["愛筒ユリコ", 294, "flame"], d1: "溺愛する大筒ユリコで敵1体を遠距離から撃つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["石火矢の斉射", 166, "metal"], d2: "石火矢の斉射で敵全体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", ab: ["火器に女性の名前を付ける", "クリティカル率が30%になる。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_4_NAMES = ["浜守一郎", "はましゅいちろう", "ハマシュイチロウ", "浜守一郎（忍たま乱太郎）", "守一郎", "Shuichiro Hama"];
export function b142_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "笑いのツボが浅い熱血漢", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 276, atk: 45, spd: 38, form: "humanoid", species: "nintamashuichiro", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a3a8a", secondary: "#8a6ab8", accent: "#ffffff", s1: ["熱血の用具攻撃", 292, "battle"], d1: "用具委員の熱血攻撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["止まらない大笑い", 164, "earth"], d2: "笑いが止まらない大笑いの波で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["真面目な途中編入生", "状態異常の間、与えるダメージが1.5倍になる。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_5_NAMES = ["斉藤タカ丸", "さいとうたかまる", "サイトウタカマル", "斉藤タカ丸（忍たま乱太郎）", "タカ丸", "Takamaru Saito"];
export function b142_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "髪結い屋の編入生", classId: "assassin", elementId: "wind", subElementId: "lovely", hp: 260, atk: 43, spd: 44, form: "humanoid", species: "nintamatakamaru", skin: "#ffe3d0", hair: "#a86a3a", primary: "#5a3a8a", secondary: "#ff8fc7", accent: "#ffffff", s1: ["髪結いの鋏", 288, "wind"], d1: "髪結いの鋏さばきで敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["優雅な髪結い", 162, "lovely"], d2: "優雅な髪結いの舞で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["刃物扱いの達人", "25%の確率で攻撃を回避する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_6_NAMES = ["雑渡昆奈門", "ざっとこんなもん", "ザットコンナモン", "雑渡昆奈門（忍たま乱太郎）", "昆奈門", "Konnnamon Zatto"];
export function b142_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "タソガレドキ忍軍組頭", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 286, atk: 46, spd: 43, form: "humanoid", species: "nintamazatto", skin: "#ffe3d0", hair: "#ffffff", primary: "#1a1a22", secondary: "#4a4a5a", accent: "#d92b3a", s1: ["包帯の凄腕忍者", 296, "dark"], d1: "全身包帯の凄腕忍者が敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["黄昏の忍軍", 168, "battle"], d2: "タソガレドキ忍軍の連携で敵全体を近距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["義理堅い組頭", "受けるダメージが常に20%減る。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_7_NAMES = ["諸泉尊奈門", "もろいずみそんなもん", "モロイズミソンナモン", "諸泉尊奈門（忍たま乱太郎）", "尊奈門", "Sonnnamon Moroizumi"];
export function b142_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "組頭を崇拝する若手忍者", classId: "assassin", elementId: "battle", subElementId: "dark", hp: 266, atk: 44, spd: 46, form: "humanoid", species: "nintamamorozumi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#3a4a6a", accent: "#c8ccd8", s1: ["土井半助への挑戦", 290, "battle"], d1: "ライバル土井半助への挑戦の苦無で敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["タソガレドキの若手", 164, "dark"], d2: "タソガレドキ若手の意地で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["プライドの高い若手", "クリティカル率が30%になる。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_8_NAMES = ["おじゃる丸", "おじゃるまる", "オジャルマル", "坂ノ上おじゃる丸", "さかのうえおじゃるまる", "Ojarumaru"];
export function b142_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "平安の貴族少年", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 256, atk: 42, spd: 35, form: "humanoid", species: "ojarumaru", skin: "#ffe3d0", hair: "#6a4230", primary: "#7a4a9a", secondary: "#ffffff", accent: "#f4c92f", s1: ["エンマ大王のシャク", 288, "psycho"], d1: "エンマ大王のシャクを振るって敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["まったりプリン", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["でおじゃる", "毎ターン終了時、HPが70回復する。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_9_NAMES = ["田村カズマ", "たむらかずま", "タムラカズマ", "田村カズマ（おじゃる丸）", "カズマ", "Kazuma Tamura"];
export function b142_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王冠のような髪型の少年", classId: "fighter", elementId: "wind", subElementId: "earth", hp: 252, atk: 41, spd: 47, form: "humanoid", species: "ojkazuma", skin: "#ffe3d0", hair: "#6a4230", primary: "#2f9df4", secondary: "#ffffff", accent: "#5cc94a", s1: ["サッカーボールキック", 286, "wind"], d1: "得意のサッカーキックで敵1体を遠距離から撃つ。20%の確率で相手をすくみ状態にする。", s2: ["小石コレクション", 162, "earth"], d2: "集めた丸い小石を投げて敵全体を遠距離から撃つ。20%の確率で相手を混乱状態にする。", ab: ["石の声が聞こえる", "25%の確率で攻撃を回避する。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_10_NAMES = ["電ボ", "でんぼ", "デンボ", "電ボ三十郎", "でんぼさんじゅうろう", "Denbo"];
export function b142_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "電書ボタル", classId: "priest", elementId: "light", subElementId: "wind", hp: 244, atk: 40, spd: 48, form: "beast", species: "ojdenbo", skin: "#ffe3d0", hair: "#f4c92f", primary: "#5cc94a", secondary: "#f6d97a", accent: "#ffffff", s1: ["電書ボタルの光", 284, "light"], d1: "電書ボタルの光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["必殺2段にぎり", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["おじゃる丸の秘書", "味方のHPを回復すると、自分もその半分回復する。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_11_NAMES = ["アオベエ", "あおべえ", "アオベエ", "アオベエ（おじゃる丸）", "Aobee"];
export function b142_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "子鬼トリオのリーダー格", classId: "fighter", elementId: "water", subElementId: "battle", hp: 258, atk: 43, spd: 42, form: "humanoid", species: "ojaobee", skin: "#ffe3d0", hair: "#2f9df4", primary: "#2f6ab8", secondary: "#e8a12a", accent: "#ffffff", s1: ["青鬼のナイフ", 288, "water"], d1: "青鬼の大きなナイフで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["でゴンス", 162, "battle"], d2: "でゴンスの掛け声と共に敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["優しい青鬼", "場にいる間、味方全体のこうげきが1.15倍になる。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_12_NAMES = ["キスケ", "きすけ", "キスケ", "キスケ（おじゃる丸）", "Kisuke"];
export function b142_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ひよこのような子鬼", classId: "priest", elementId: "light", subElementId: "lovely", hp: 246, atk: 41, spd: 40, form: "humanoid", species: "ojokisuke", skin: "#ffe3d0", hair: "#f4c92f", primary: "#f6d97a", secondary: "#ffffff", accent: "#e8862a", s1: ["大きなスプーン", 284, "light"], d1: "大きなスプーンで敵1体を近距離から打つ。20%の確率で相手をねむけ状態にする。", s2: ["泣き虫キスケ", 160, "lovely"], d2: "泣き虫の涙の波で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["泣き虫の子鬼", "毎ターン終了時、HPが70回復する。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_13_NAMES = ["アカネ（おじゃる丸）", "あかね", "アカネ", "アカネ", "Akane Ojarumaru"];
export function b142_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "子鬼トリオの紅一点", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 254, atk: 43, spd: 44, form: "humanoid", species: "ojakane", skin: "#ffe3d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#2f6ab8", accent: "#f4c92f", s1: ["赤鬼のフォーク", 288, "flame"], d1: "赤鬼の大きなフォークで敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["スケバン子鬼", 162, "battle"], d2: "スケバンのような啖呵で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["しっかり者の赤鬼", "状態異常の間、与えるダメージが1.5倍になる。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_14_NAMES = ["子鬼トリオ", "こおにとりお", "コオニトリオ", "子鬼トリオ（おじゃる丸）", "Kooni Trio"];
export function b142_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エンマ大王の一の子分", classId: "fighter", elementId: "dark", subElementId: "battle", hp: 270, atk: 45, spd: 41, form: "humanoid", species: "ojkooni", skin: "#ffe3d0", hair: "#2f9df4", primary: "#d92b3a", secondary: "#f4c92f", accent: "#ffffff", s1: ["聞いて驚け見て笑え", 292, "dark"], d1: "名乗り口上と合体ポーズで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["シャクを取り返せ", 166, "battle"], d2: "シャク奪還の大作戦で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["三人組の連携", "場にいる間、敵全体の与えるダメージが0.9倍になる。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_15_NAMES = ["坂田金太郎", "さかたきんたろう", "サカタキンタロウ", "坂田金太郎（おじゃる丸）", "金ちゃん", "Kintaro Sakata"];
export function b142_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "豪邸の息子", classId: "fighter", elementId: "earth", subElementId: "lovely", hp: 262, atk: 42, spd: 33, form: "humanoid", species: "ojkintaro", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ペロペロキャンディー", 286, "earth"], d1: "大きなペロペロキャンディーで敵1体を近距離から打つ。20%の確率で相手をねむけ状態にする。", s2: ["金持ちの優しさ", 162, "lovely"], d2: "優しい金ちゃんの笑顔で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["優しい心の金ちゃん", "受けるダメージが常に20%減る。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_16_NAMES = ["田村愛", "たむらあい", "タムラアイ", "田村愛（おじゃる丸）", "愛ちゃん", "Ai Tamura"];
export function b142_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "プリン作りの上手な母", classId: "priest", elementId: "lovely", subElementId: "flame", hp: 258, atk: 42, spd: 36, form: "humanoid", species: "ojai", skin: "#ffe3d0", hair: "#6a4230", primary: "#ff8fc7", secondary: "#ffffff", accent: "#e8862a", s1: ["手作りプリン", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["スイカの皮剥き", 286, "lovely"], d2: "スイカの皮をリンゴのように剥く包丁さばきで敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", ab: ["おっちょこちょいな母", "味方のHPを回復すると、自分もその半分回復する。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_17_NAMES = ["田村マコト", "たむらまこと", "タムラマコト", "田村マコト（おじゃる丸）", "マコト", "Makoto Tamura"];
export function b142_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "おっとりサラリーマン父", classId: "fighter", elementId: "earth", subElementId: "normal", hp: 268, atk: 43, spd: 30, form: "humanoid", species: "ojmakoto", skin: "#ffe3d0", hair: "#1a1a22", primary: "#4a4a5a", secondary: "#ffffff", accent: "#2f9df4", s1: ["マコト焼き", 288, "earth"], d1: "得意のマコト焼きを投げて敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ビールでまったり", 162, "normal"], d2: "ビールでまったりした波で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["家族思いの愛妻家", "受けるダメージが常に20%減る。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_18_NAMES = ["マイク（おじゃる丸）", "まいく", "マイク", "マイク", "茶畑一服", "ちゃばたけいっぷく", "コーヒー仮面"];
export function b142_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジャズ喫茶一服の店主", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 264, atk: 44, spd: 34, form: "humanoid", species: "ojmike", skin: "#ffe3d0", hair: "#ffffff", primary: "#f4c92f", secondary: "#1a1a22", accent: "#6a4230", s1: ["コーヒー仮面", 290, "dark"], d1: "コーヒー仮面に扮して敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["こだわりのコーヒー", 164, "psycho"], d2: "こだわり抜いたコーヒーの香りで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", ab: ["正体は町の7割が知っている", "自分の攻撃は状態異常耐性・無効化を無視する。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B142_19_NAMES = ["オコリン坊", "おこりんぼう", "オコリンボウ", "オコリン坊（おじゃる丸）", "オコ坊", "Okorinbou"];
export function b142_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "満願神社の狛犬", classId: "fighter", elementId: "earth", subElementId: "flame", hp: 260, atk: 44, spd: 39, form: "beast", species: "ojokorin", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#2f6ab8", accent: "#d92b3a", s1: ["狛犬の怒り", 290, "earth"], d1: "短気な狛犬の怒りで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["賽銭箱を背負って", 164, "flame"], d2: "背中の賽銭箱を振り回して敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["神社修繕費を稼ぐ", "状態異常の間、与えるダメージが1.5倍になる。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH142_CARDS: [string[], (name: string) => GeneratedCard][] = [[B142_0_NAMES, b142_0Card], [B142_1_NAMES, b142_1Card], [B142_2_NAMES, b142_2Card], [B142_3_NAMES, b142_3Card], [B142_4_NAMES, b142_4Card], [B142_5_NAMES, b142_5Card], [B142_6_NAMES, b142_6Card], [B142_7_NAMES, b142_7Card], [B142_8_NAMES, b142_8Card], [B142_9_NAMES, b142_9Card], [B142_10_NAMES, b142_10Card], [B142_11_NAMES, b142_11Card], [B142_12_NAMES, b142_12Card], [B142_13_NAMES, b142_13Card], [B142_14_NAMES, b142_14Card], [B142_15_NAMES, b142_15Card], [B142_16_NAMES, b142_16Card], [B142_17_NAMES, b142_17Card], [B142_18_NAMES, b142_18Card], [B142_19_NAMES, b142_19Card]];
export function batch142Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH142_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
