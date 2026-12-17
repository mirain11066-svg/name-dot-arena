// @ts-nocheck
// バッチ140: ベルセルク残り3枚+けいおん！16枚+忍たま乱太郎先頭1枚。新ギミック「放課後ティータイムの絆」(けいおん同士+7%/体、battle.tsx kon140Mult)「忍術学園の絆」(nintama140Mult) +「蝕を生き延びた絆」拡張。ソーニャは約束のネバーランドのソーニャと同名のため作品付き名・作品選択候補。
// カードデータ（作品別ファイル。旧 generate.ts L22925-L23012）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ140: ベルセルク残り3枚+けいおん！16枚+忍たま乱太郎先頭1枚。新ギミック「放課後ティータイムの絆」(けいおん同士+7%/体、battle.tsx kon140Mult)「忍術学園の絆」(nintama140Mult) +「蝕を生き延びた絆」拡張。ソーニャは約束のネバーランドのソーニャと同名のため作品付き名・作品選択候補。
export const B140_0_NAMES = ["ソーニャ（ベルセルク）", "ベルセルクのソーニャ", "そーにゃ（ベルセルク）", "Sonya (Berserk)"];
export function b140_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鷹の巫女", classId: "priest", elementId: "light", subElementId: "psycho", hp: 252, atk: 41, spd: 36, form: "humanoid", species: "bsrsonya", skin: "#ffe3d0", hair: "#f6d97a", primary: "#ffffff", secondary: "#c8a86a", accent: "#7cc7ff", s1: ["鷹の啓示", 282, "psycho"], d1: "グリフィスの居場所を告げる啓示の光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["新生鷹の団の祈り", 164, "light"], d2: "巫女の祈りの光で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["未来視", "25%の確率で攻撃を回避する。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_1_NAMES = ["ダイバ", "だいば", "ダイバ（ベルセルク）", "ベルセルクのダイバ", "Daiba"];
export function b140_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クシャーンの大魔導", classId: "mage", elementId: "dark", subElementId: "creepy", hp: 276, atk: 45, spd: 32, form: "humanoid", species: "bsrdaiba", skin: "#8a5a42", hair: "#ffffff", primary: "#23232e", secondary: "#5a3a2a", accent: "#5cc94a", s1: ["魔霧の呪詛", 292, "dark"], d1: "クシャーンの魔霧で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。呪い状態の相手への威力が1.5倍になる。", s2: ["象魔の召喚", 168, "creepy"], d2: "魔に憑かれた戦象の群れで敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["ガニシュカの側近", "状態異常の間、与えるダメージが1.5倍になる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_2_NAMES = ["ターパサ", "たーぱさ", "ターパサ（ベルセルク）", "ベルセルクのターパサ", "Tapasa"];
export function b140_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バーキラカの巨漢", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 294, atk: 46, spd: 30, form: "humanoid", species: "bsrtapasa", skin: "#6a4230", hair: "#1a1a22", primary: "#ffffff", secondary: "#c8a86a", accent: "#f5821f", s1: ["バーキラカの剛拳", 294, "battle"], d1: "巨漢の剛拳で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["大地を割る踏みつけ", 170, "earth"], d2: "大地を割る踏みつけで敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["不死身の肉体", "受けるダメージが常に20%減る。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_3_NAMES = ["平沢唯", "ひらさわゆい", "ヒラサワユイ", "平沢唯（けいおん！）", "けいおんの唯", "Yui Hirasawa"];
export function b140_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ギターとおやつの天才", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 258, atk: 42, spd: 38, form: "humanoid", species: "konyui", skin: "#ffe3d0", hair: "#6a4230", primary: "#232a4a", secondary: "#7cc7ff", accent: "#d92b3a", s1: ["ギー太の熱演", 288, "flame"], d1: "愛機ギー太の熱演で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ふわふわ時間", 166, "lovely"], d2: "ふわふわした歌声で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["絶対音感", "毎ターン終了時、HPが70回復する。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_4_NAMES = ["秋山澪", "あきやまみお", "アキヤマミオ", "秋山澪（けいおん！）", "けいおんの澪", "Mio Akiyama"];
export function b140_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "恥ずかしがり屋のベーシスト", classId: "hero", elementId: "water", subElementId: "lovely", hp: 262, atk: 43, spd: 36, form: "humanoid", species: "konmio", skin: "#ffe3d0", hair: "#1a1a22", primary: "#232a4a", secondary: "#7cc7ff", accent: "#2f9df4", s1: ["エリザベスの低音", 290, "water"], d1: "愛機エリザベスの重い低音で敵1体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["Don't say lazy", 168, "lovely"], d2: "力強い歌声で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["怖い話は苦手", "25%の確率で攻撃を回避する。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_5_NAMES = ["田井中律", "たいなかりつ", "タイナカリツ", "田井中律（けいおん！）", "けいおんの律", "Ritsu Tainaka"];
export function b140_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "軽音部の部長ドラマー", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 260, atk: 43, spd: 42, form: "humanoid", species: "konritsu", skin: "#ffe3d0", hair: "#a86a3a", primary: "#232a4a", secondary: "#7cc7ff", accent: "#f4c92f", s1: ["ドラムソロ連打", 286, "thunder"], d1: "ドラムの連打で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["部長の号令", 164, "battle"], d2: "部長の号令とドラムで敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["デコ出し部長", "状態異常の間、与えるダメージが1.5倍になる。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_6_NAMES = ["琴吹紬", "ことぶきつむぎ", "コトブキツムギ", "琴吹紬（けいおん！）", "けいおんの紬", "ムギ", "Tsumugi Kotobuki"];
export function b140_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お嬢様キーボーディスト", classId: "priest", elementId: "light", subElementId: "lovely", hp: 256, atk: 41, spd: 34, form: "humanoid", species: "kontsumugi", skin: "#ffe3d0", hair: "#f6d97a", primary: "#232a4a", secondary: "#7cc7ff", accent: "#ff8fc7", s1: ["キーボードの調べ", 284, "light"], d1: "キーボードの美しい調べで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ティータイムの紅茶", 162, "lovely"], d2: "高級紅茶とケーキの香りで敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["太眉お嬢様", "毎ターン終了時、HPが70回復する。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_7_NAMES = ["中野梓", "なかのあずさ", "ナカノアズサ", "中野梓（けいおん！）", "けいおんの梓", "あずにゃん", "Azusa Nakano"];
export function b140_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真面目な後輩ギタリスト", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 254, atk: 42, spd: 44, form: "humanoid", species: "konazusa", skin: "#ffe3d0", hair: "#1a1a22", primary: "#232a4a", secondary: "#d92b3a", accent: "#d92b3a", s1: ["むったんの速弾き", 288, "wind"], d1: "愛機むったんの速弾きで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["天使にふれたよ", 166, "lovely"], d2: "後輩への想いを込めた歌で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["あずにゃん", "25%の確率で攻撃を回避する。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_8_NAMES = ["平沢憂", "ひらさわうい", "ヒラサワウイ", "平沢憂（けいおん！）", "けいおんの憂", "Ui Hirasawa"];
export function b140_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "しっかり者の妹", classId: "priest", elementId: "lovely", subElementId: "light", hp: 250, atk: 40, spd: 36, form: "humanoid", species: "konui", skin: "#ffe3d0", hair: "#6a4230", primary: "#232a4a", secondary: "#d92b3a", accent: "#ff8fc7", s1: ["お姉ちゃんの代役", 280, "lovely"], d1: "姉の代役を完璧にこなす演奏で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["手作りお弁当", 160, "light"], d2: "手作りお弁当の温かさで敵全体を近距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["妹のフォロー", "受けるダメージが常に20%減る。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_9_NAMES = ["真鍋和", "まなべのどか", "マナベノドカ", "真鍋和（けいおん！）", "けいおんの和", "Nodoka Manabe"];
export function b140_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生徒会長の幼馴染", classId: "mage", elementId: "psycho", subElementId: "normal", hp: 252, atk: 41, spd: 35, form: "humanoid", species: "konnodoka", skin: "#ffe3d0", hair: "#4a3226", primary: "#232a4a", secondary: "#7cc7ff", accent: "#d92b3a", s1: ["生徒会の裁定", 282, "psycho"], d1: "生徒会長の裁定で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["書類の山", 162, "normal"], d2: "積み上がった書類の山で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["幼馴染の理解者", "自分の攻撃は状態異常耐性・無効化を無視する。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_10_NAMES = ["山中さわ子", "やまなかさわこ", "ヤマナカサワコ", "山中さわ子（けいおん！）", "さわちゃん", "Sawako Yamanaka"];
export function b140_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コスプレ好きの顧問", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 266, atk: 44, spd: 38, form: "humanoid", species: "konsawako", skin: "#ffe3d0", hair: "#a86a3a", primary: "#5cc9a8", secondary: "#2e7d32", accent: "#d92b3a", s1: ["デスデビルのギター", 292, "dark"], d1: "伝説のバンドのギター演奏で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["コスプレ衣装攻め", 168, "lovely"], d2: "次々と着せ替えるコスプレ衣装で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", ab: ["元デスデビル", "状態異常の間、与えるダメージが1.5倍になる。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_11_NAMES = ["鈴木純", "すずきじゅん", "スズキジュン", "鈴木純（けいおん！）", "けいおんの純", "Jun Suzuki"];
export function b140_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジャズ研のベーシスト", classId: "hero", elementId: "wind", subElementId: "battle", hp: 254, atk: 42, spd: 40, form: "humanoid", species: "konjun", skin: "#ffe3d0", hair: "#4a3226", primary: "#232a4a", secondary: "#d92b3a", accent: "#5ad2c8", s1: ["ジャズベースのうねり", 286, "wind"], d1: "ジャズ研仕込みのベースで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ジャズ研のセッション", 164, "battle"], d2: "即興セッションの音圧で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["クールな後輩", "25%の確率で攻撃を回避する。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_12_NAMES = ["曽我部恵", "そがべめぐみ", "ソガベメグミ", "曽我部恵（けいおん！）", "けいおんの恵", "Megumi Sokabe"];
export function b140_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "合唱部の歌姫", classId: "priest", elementId: "light", subElementId: "wind", hp: 248, atk: 40, spd: 34, form: "humanoid", species: "konmegumi", skin: "#ffe3d0", hair: "#2e2a3a", primary: "#232a4a", secondary: "#7cc7ff", accent: "#f6df8e", s1: ["合唱部のソロ", 280, "light"], d1: "合唱部のソロ歌唱で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["混声合唱", 160, "wind"], d2: "混声合唱のハーモニーで敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["歌声の癒し", "毎ターン終了時、HPが70回復する。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_13_NAMES = ["河口紀美", "かわぐちきみ", "カワグチキミ", "河口紀美（けいおん！）", "紀美", "Kimi Kawaguchi"];
export function b140_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クラスのムードメーカー", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 246, atk: 40, spd: 39, form: "humanoid", species: "konkimi", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#232a4a", secondary: "#7cc7ff", accent: "#f4532a", s1: ["クラスの声援", 278, "flame"], d1: "クラス全員の声援で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["文化祭の盛り上げ", 158, "lovely"], d2: "文化祭の盛り上げで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ムードメーカー", "状態異常の間、与えるダメージが1.5倍になる。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_14_NAMES = ["平沢家の母", "ひらさわけのはは", "平沢家の母（けいおん！）", "唯と憂の母", "平沢母"];
export function b140_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旅行好きのお母さん", classId: "priest", elementId: "lovely", subElementId: "earth", hp: 258, atk: 41, spd: 33, form: "humanoid", species: "konmother", skin: "#ffe3d0", hair: "#6a4230", primary: "#ff8fc7", secondary: "#f6e3c0", accent: "#d92b3a", s1: ["お土産の山", 282, "lovely"], d1: "旅行のお土産の山で敵1体を近距離から打つ。20%の確率で相手をねむけ状態にする。", s2: ["母の手料理", 162, "earth"], d2: "母の手料理の温かさで敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["平沢家の母", "受けるダメージが常に20%減る。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_15_NAMES = ["平沢家の父", "ひらさわけのちち", "平沢家の父（けいおん！）", "唯と憂の父", "平沢父"];
export function b140_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "穏やかなお父さん", classId: "fighter", elementId: "normal", subElementId: "earth", hp: 264, atk: 42, spd: 32, form: "humanoid", species: "konfather", skin: "#ffe3d0", hair: "#4a3226", primary: "#c8b898", secondary: "#5a7a4a", accent: "#8a6a4a", s1: ["父の見守り", 284, "normal"], d1: "穏やかな父の圧で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["旅行の思い出話", 164, "earth"], d2: "旅行の思い出話で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["平沢家の父", "毎ターン終了時、HPが70回復する。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_16_NAMES = ["田井中聡", "たいなかさとし", "タイナカサトシ", "田井中聡（けいおん！）", "律の弟", "Satoshi Tainaka"];
export function b140_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "律の弟", classId: "hero", elementId: "thunder", subElementId: "normal", hp: 244, atk: 40, spd: 41, form: "humanoid", species: "konsatoshi", skin: "#ffe3d0", hair: "#a86a3a", primary: "#7a8aa8", secondary: "#c8ccd8", accent: "#f4c92f", s1: ["ゲームのコンボ", 278, "thunder"], d1: "ゲームで鍛えたコンボで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["姉へのツッコミ", 158, "normal"], d2: "姉への鋭いツッコミで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["弟の機転", "25%の確率で攻撃を回避する。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_17_NAMES = ["斎藤菫", "さいとうすみれ", "サイトウスミレ", "斎藤菫（けいおん！）", "けいおんの菫", "Sumire Saito"];
export function b140_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お嬢様の後輩ドラマー", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 248, atk: 41, spd: 37, form: "humanoid", species: "konsumire", skin: "#ffe3d0", hair: "#a86a3a", primary: "#232a4a", secondary: "#d92b3a", accent: "#ff8fc7", s1: ["お嬢様ドラム", 282, "lovely"], d1: "お嬢様らしい上品なドラムで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["メイドの仕込み", 162, "wind"], d2: "メイド仕込みの所作で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["紬の親戚", "毎ターン終了時、HPが70回復する。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_18_NAMES = ["奥田直", "おくだなお", "オクダナオ", "奥田直（けいおん！）", "けいおんの直", "Nao Okuda"];
export function b140_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "物静かな後輩キーボーディスト", classId: "mage", elementId: "psycho", subElementId: "light", hp: 246, atk: 41, spd: 35, form: "humanoid", species: "konnao", skin: "#ffe3d0", hair: "#2e2a4a", primary: "#232a4a", secondary: "#d92b3a", accent: "#e583c8", s1: ["静かなキーボード", 282, "psycho"], d1: "物静かなキーボードの調べで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["楽譜の分析", 162, "light"], d2: "楽譜を分析し尽くした演奏で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["冷静な観察眼", "自分の攻撃は状態異常耐性・無効化を無視する。放課後ティータイムの絆：自分以外のけいおん！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B140_19_NAMES = ["猪名寺乱太郎", "いなでららんたろう", "イナデラランタロウ", "猪名寺乱太郎（忍たま乱太郎）", "乱太郎", "Rantaro Inadera"];
export function b140_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍術学園一年は組", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 250, atk: 41, spd: 46, form: "humanoid", species: "nintamarantaro", skin: "#ffe3d0", hair: "#a84a2a", primary: "#5ad2c8", secondary: "#2f9df4", accent: "#f5821f", s1: ["忍術・木剣の術", 284, "battle"], d1: "忍術学園で習った木剣の術で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["一年は組の騒動", 164, "wind"], d2: "一年は組の大騒動で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["運の良さ", "25%の確率で攻撃を回避する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH140_CARDS: [string[], (name: string) => GeneratedCard][] = [[B140_0_NAMES, b140_0Card], [B140_1_NAMES, b140_1Card], [B140_2_NAMES, b140_2Card], [B140_3_NAMES, b140_3Card], [B140_4_NAMES, b140_4Card], [B140_5_NAMES, b140_5Card], [B140_6_NAMES, b140_6Card], [B140_7_NAMES, b140_7Card], [B140_8_NAMES, b140_8Card], [B140_9_NAMES, b140_9Card], [B140_10_NAMES, b140_10Card], [B140_11_NAMES, b140_11Card], [B140_12_NAMES, b140_12Card], [B140_13_NAMES, b140_13Card], [B140_14_NAMES, b140_14Card], [B140_15_NAMES, b140_15Card], [B140_16_NAMES, b140_16Card], [B140_17_NAMES, b140_17Card], [B140_18_NAMES, b140_18Card], [B140_19_NAMES, b140_19Card]];
export function batch140Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH140_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
