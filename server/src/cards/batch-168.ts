// @ts-nocheck
// バッチ168: すずめの戸締まり残り7枚(岡部稔〜ミキ、鈴芽・草太・環・芹澤・千果・ダイジン・サダイジンは追加済みのため無視)+終末のワルキューレ13枚(ブリュンヒルデ〜釈迦)。新ギミック「戸締まりの絆」「神器錬成の絆」(同作品同士+7%/体)。アダム（終末のワルキューレ）のみ絵未生成pending。pending絵キングコング・シン・ゴジラ生成登録、ゴジラウルティマは生成できずpending継続。
// カードデータ（作品別ファイル。旧 generate.ts L25302-L25384）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ168: すずめの戸締まり残り7枚(岡部稔〜ミキ、鈴芽・草太・環・芹澤・千果・ダイジン・サダイジンは追加済みのため無視)+終末のワルキューレ13枚(ブリュンヒルデ〜釈迦)。新ギミック「戸締まりの絆」「神器錬成の絆」(同作品同士+7%/体)。アダム（終末のワルキューレ）のみ絵未生成pending。pending絵キングコング・シン・ゴジラ生成登録、ゴジラウルティマは生成できずpending継続。
export const B168_0_NAMES = ["岡部稔", "おかべみのる", "オカベミノル", "岡部", "MinoruOkabe"];
export function b168_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "漁協の頼れる男", classId: "hero", elementId: "water", subElementId: "normal", hp: 252, atk: 42, spd: 38, form: "humanoid", species: "skokabe", skin: "#ffe3d0", hair: "#2a2a3a", primary: "#2a4d6b", secondary: "#1a2f45", accent: "#f2c94c", s1: ["漁協の連絡網", 150, "water"], d1: "連絡網の声で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["港の見回り", 258, "battle"], d2: "港を見回る足取りで敵1体を近距離から打つ。", ab: ["港を守る男", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。戸締まりの絆：自分以外のすずめの戸締まりの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_1_NAMES = ["宗像羊朗", "むなかたひつろう", "ムナカタヒツロウ", "羊朗", "HitsurouMunakata"];
export function b168_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "閉じ師の長老", classId: "mage", elementId: "dark", subElementId: "holy", hp: 248, atk: 44, spd: 34, form: "humanoid", species: "skhitsuro", skin: "#f2d8c8", hair: "#e8e8e8", primary: "#5a5a6a", secondary: "#3a3a45", accent: "#ffd76b", s1: ["要石の封印", 282, "dark"], d1: "要石の力で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["閉じ師の祈り", 150, "holy"], d2: "祈りの光で味方全体のHPを150回復する。", ab: ["閉じ師の長老", "戦闘開始時、相手は2ターンの間アイテムを使えない。戸締まりの絆：自分以外のすずめの戸締まりの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_2_NAMES = ["岩戸椿芽", "いわとつばめ", "イワトツバメ", "椿芽", "TsubameIwato"];
export function b168_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鈴芽の母", classId: "priest", elementId: "lovely", subElementId: "leaf", hp: 246, atk: 41, spd: 40, form: "humanoid", species: "sktsubame", skin: "#ffe3d0", hair: "#4a3226", primary: "#e8d8c0", secondary: "#a87a5a", accent: "#ff9ecf", s1: ["母の手当て", 190, "lovely"], d1: "優しい手当てで味方1体のHPを190回復する。", s2: ["黄色い椅子の思い出", 262, "leaf"], d2: "思い出の椅子の力で敵1体を近距離から打つ。", ab: ["母の温もり", "味方のHPを回復すると、自分もその半分回復する。戸締まりの絆：自分以外のすずめの戸締まりの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_3_NAMES = ["二ノ宮ルミ", "にのみやるみ", "ニノミヤルミ", "ルミ", "RumiNinomiya"];
export function b168_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スナックのママ", classId: "hero", elementId: "lovely", subElementId: "fire", hp: 250, atk: 43, spd: 42, form: "humanoid", species: "skrumi", skin: "#ffe3d0", hair: "#b07a4a", primary: "#e86a8a", secondary: "#8a3a55", accent: "#ffd76b", s1: ["スナックのカラオケ", 156, "lovely"], d1: "カラオケの歌声で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ママの励まし", 140, "lovely"], d2: "ママの励ましで味方全体のHPを140回復する。クールタイム1。", ab: ["神戸のママ", "自分以外の味方の能力が1段階アップしているごとに、ぼうぎょが上がって受けるダメージが3%減る。戸締まりの絆：自分以外のすずめの戸締まりの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_4_NAMES = ["宮崎あや", "みやざきあや", "ミヤザキアヤ", "あや", "AyaMiyazaki"];
export function b168_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鈴芽の同級生", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 240, atk: 40, spd: 46, form: "humanoid", species: "skaya", skin: "#ffe3d0", hair: "#2a2a3a", primary: "#a8d8f0", secondary: "#2a4d8a", accent: "#ff9ecf", s1: ["放課後のダッシュ", 264, "wind"], d1: "放課後の勢いで敵1体を近距離から打つ。", s2: ["友達の声援", 148, "wind"], d2: "声援の風で敵全体を遠距離から打つ。", ab: ["明るい同級生", "攻撃を回避されると、こうげきが3段階アップする。戸締まりの絆：自分以外のすずめの戸締まりの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_5_NAMES = ["由里", "ゆり", "ユリ", "YuriSuzume"];
export function b168_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鈴芽の同級生", classId: "hero", elementId: "water", subElementId: "psycho", hp: 242, atk: 41, spd: 44, form: "humanoid", species: "skyuri", skin: "#ffe3d0", hair: "#1a1a22", primary: "#a8d8f0", secondary: "#2a4d8a", accent: "#7cc7ff", s1: ["スマホの連絡", 258, "psycho"], d1: "スマホの連絡で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["夕日の教室", 152, "water"], d2: "夕日の光で敵全体を遠距離から打つ。", ab: ["落ち着いた同級生", "状態異常が治るとHPが最大HPの1/4回復する。戸締まりの絆：自分以外のすずめの戸締まりの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_6_NAMES = ["ミキ（すずめの戸締まり）", "ミキ", "みき", "MikiSuzume"];
export function b168_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鈴芽の同級生", classId: "hero", elementId: "fire", subElementId: "wind", hp: 244, atk: 42, spd: 48, form: "humanoid", species: "skmiki", skin: "#ffe3d0", hair: "#3a2a22", primary: "#a8d8f0", secondary: "#2a4d8a", accent: "#f28c28", s1: ["元気な挨拶", 266, "fire"], d1: "元気な挨拶の勢いで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["坂道スプリント", 154, "wind"], d2: "坂道を駆け下り敵全体を近距離から打つ。", ab: ["元気いっぱい", "状態異常の間、与ダメが1.5倍になる。戸締まりの絆：自分以外のすずめの戸締まりの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_7_NAMES = ["ブリュンヒルデ（終末のワルキューレ）", "ブリュンヒルデ", "ぶりゅんひるで", "BrunhildeValkyrie"];
export function b168_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ワルキューレ13姉妹の長女", classId: "knight", elementId: "holy", subElementId: "battle", hp: 262, atk: 46, spd: 44, form: "humanoid", species: "wkbrunhilde", skin: "#ffe9ec", hair: "#1f2a4a", primary: "#f2f2f8", secondary: "#2a3a6b", accent: "#f4c92f", s1: ["ヴァルキリーの剣", 284, "battle"], d1: "神器の剣で敵1体を近距離から斬る。", s2: ["人類存亡の祈り", 150, "holy"], d2: "祈りの光で味方全体のHPを150回復する。クールタイム1。", ab: ["長女の覚悟", "敵カードが全て健在の間、与ダメが30%アップする。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_8_NAMES = ["ゲル（終末のワルキューレ）", "ゲル", "げる", "GollValkyrie"];
export function b168_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ワルキューレ13姉妹の末っ子", classId: "priest", elementId: "lovely", subElementId: "holy", hp: 242, atk: 40, spd: 46, form: "humanoid", species: "wkgell", skin: "#ffe9ec", hair: "#c89858", primary: "#f2f2f8", secondary: "#3a6bc8", accent: "#ffd7ec", s1: ["末っ子の応援", 140, "lovely"], d1: "応援の光で味方全体のHPを140回復する。", s2: ["小さな勇気", 256, "holy"], d2: "勇気の光で敵1体を遠距離から打つ。", ab: ["末っ子の心配", "味方のHPを回復すると、自分もその半分回復する。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_9_NAMES = ["呂布奉先", "りょふほうせん", "リョフホウセン", "呂布", "LuBu"];
export function b168_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三国最強の武将", classId: "fighter", elementId: "battle", subElementId: "dark", hp: 270, atk: 48, spd: 42, form: "humanoid", species: "wkryofu", skin: "#f2c8a0", hair: "#1a1a22", primary: "#2a3a6b", secondary: "#141c33", accent: "#d43a2a", s1: ["天喰", 294, "battle"], d1: "方天画戟の渾身の一撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["方天画戟の薙ぎ払い", 164, "dark"], d2: "方天画戟を薙ぎ払い敵全体を近距離から打つ。", ab: ["飛将", "恐怖状態の間、全能力が3段階アップする。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_10_NAMES = ["トール（終末のワルキューレ）", "トール", "とーる", "ThorValkyrie"];
export function b168_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "北欧最強の雷神", classId: "fighter", elementId: "thunder", subElementId: "battle", hp: 268, atk: 48, spd: 40, form: "humanoid", species: "wkthor", skin: "#ffe3d0", hair: "#d43a1f", primary: "#f2f2f2", secondary: "#8a5a3a", accent: "#ffd76b", s1: ["ゲイルロード", 296, "thunder"], d1: "ミョルニルを投げ敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["ミョルニルの衝撃", 166, "battle"], d2: "巨大な鎚の衝撃で敵全体を近距離から打つ。", ab: ["雷神の加護", "変身後・合体後・メガシンカした相手へのダメージが2倍になる。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_11_NAMES = ["アダム（終末のワルキューレ）", "アダム", "あだむ", "AdamValkyrie"];
export function b168_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人類の父", classId: "fighter", elementId: "brave", subElementId: "light", hp: 260, atk: 47, spd: 48, form: "humanoid", species: "wkadam", skin: "#ffe3d0", hair: "#f2d38a", primary: "#e8d8b0", secondary: "#a87a4a", accent: "#7cc7ff", s1: ["神虚視", 288, "brave"], d1: "相手の技を写し敵1体を近距離から打つ。状態異常の相手への威力が1.5倍になる。", s2: ["父の鉄拳", 262, "light"], d2: "鉄拳で敵1体を近距離から打つ。この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。", ab: ["人類の父", "相手の攻撃力・威力アップ効果を無効化する。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_12_NAMES = ["ゼウス（終末のワルキューレ）", "ゼウス", "ぜうす", "ZeusValkyrie"];
export function b168_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "全宇宙の父", classId: "mage", elementId: "thunder", subElementId: "holy", hp: 272, atk: 48, spd: 38, form: "humanoid", species: "wkzeus", skin: "#f2d8c8", hair: "#e8e8e8", primary: "#f2f2f2", secondary: "#c8c8d4", accent: "#ffd76b", s1: ["神の右拳", 292, "thunder"], d1: "雷を纏う拳で敵1体を近距離から打つ。クールタイム1。", s2: ["宇宙の雷", 168, "holy"], d2: "宇宙の雷で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["全宇宙の父", "毎ターン終了時、HPが60回復する。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_13_NAMES = ["佐々木小次郎（終末のワルキューレ）", "佐々木小次郎", "ささきこじろう", "小次郎", "こじろう", "KojiroValkyrie"];
export function b168_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "史上最強の敗者", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 258, atk: 46, spd: 44, form: "humanoid", species: "wkkojiro", skin: "#f2d8c8", hair: "#c8c8c8", primary: "#2a4a34", secondary: "#16281c", accent: "#a8e063", s1: ["燕返し", 286, "battle"], d1: "燕返しの太刀で敵1体を近距離から斬る。", s2: ["千手無双", 158, "wind"], d2: "無数の太刀筋で敵全体を近距離から斬る。", ab: ["敗者の美学", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_14_NAMES = ["ポセイドン（終末のワルキューレ）", "ポセイドン", "ぽせいどん", "PoseidonValkyrie"];
export function b168_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海の暴君", classId: "fighter", elementId: "water", subElementId: "dark", hp: 266, atk: 47, spd: 43, form: "humanoid", species: "wkposeidon", skin: "#ffe3d0", hair: "#f2d38a", primary: "#f2f2f2", secondary: "#2a6b9b", accent: "#f4c92f", s1: ["海神の三叉槍", 290, "water"], d1: "三叉槍で敵1体を近距離から貫く。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["大海嘯", 162, "water"], d2: "大津波で敵全体を遠距離から打つ。", ab: ["海の暴君", "自分の攻撃は状態異常耐性・無効化を無視する。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_15_NAMES = ["ジャック・ザ・リッパー（終末のワルキューレ）", "ジャック・ザ・リッパー", "ジャックザリッパー", "じゃっくざりっぱー", "JackValkyrie"];
export function b168_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霧の殺人鬼", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 254, atk: 45, spd: 47, form: "humanoid", species: "wkjack", skin: "#f2e8e0", hair: "#e8e8f0", primary: "#2a2a3a", secondary: "#14141c", accent: "#d43a2a", s1: ["神器の手袋", 272, "faker"], d1: "神器の手袋で触れたものを武器にし敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["ロンドンの霧", 154, "dark"], d2: "霧に紛れて敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["感情の色", "状態異常になると、目の前の相手も同じ状態異常になる。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_16_NAMES = ["ヘラクレス（終末のワルキューレ）", "ヘラクレス", "へらくれす", "HeraclesValkyrie"];
export function b168_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義の神", classId: "fighter", elementId: "brave", subElementId: "fire", hp: 264, atk: 47, spd: 41, form: "humanoid", species: "wkhercules", skin: "#f2c8a0", hair: "#e86a2a", primary: "#3a3a45", secondary: "#1f1f28", accent: "#f4c92f", s1: ["十二の難行", 288, "brave"], d1: "難行を乗り越えた一撃で敵1体を近距離から打つ。", s2: ["正義の咆哮", 156, "fire"], d2: "正義の咆哮で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["正義の心", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_17_NAMES = ["雷電為右衛門", "らいでんためえもん", "ライデンタメエモン", "雷電", "RaidenTameemon"];
export function b168_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無類力士", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 270, atk: 48, spd: 36, form: "humanoid", species: "wkraiden", skin: "#f2c8a0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#4a1414", accent: "#f2c94c", s1: ["百閉", 292, "battle"], d1: "百の関節を閉じる掌打で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["巨体の圧", 164, "earth"], d2: "巨体の圧力で敵全体を近距離から打つ。", ab: ["無類の筋肉", "攻撃で相手の能力を1段階ダウンさせるたび、自分のこうげきが1段階アップする。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_18_NAMES = ["シヴァ（終末のワルキューレ）", "シヴァ", "しば", "ShivaValkyrie"];
export function b168_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破壊の神", classId: "fighter", elementId: "fire", subElementId: "dark", hp: 262, atk: 47, spd: 45, form: "humanoid", species: "wkshiva", skin: "#9a7ac8", hair: "#1a1a22", primary: "#f4c92f", secondary: "#8a6a10", accent: "#ff6a3a", s1: ["タンダヴァ", 160, "fire"], d1: "破壊の舞踏の炎で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["破壊の舞踏", 284, "dark"], d2: "四本の腕の舞踏で敵1体を近距離から打つ。状態異常の相手への威力が1.5倍になる。", ab: ["破壊と再生", "状態異常の間、与ダメが1.5倍になる。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_19_NAMES = ["釈迦（終末のワルキューレ）", "釈迦", "しゃか", "BuddhaValkyrie"];
export function b168_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悟りの境地", classId: "hero", elementId: "holy", subElementId: "psycho", hp: 260, atk: 46, spd: 46, form: "humanoid", species: "wkshaka", skin: "#ffe3d0", hair: "#f2d38a", primary: "#f2e8d8", secondary: "#c8a86b", accent: "#ff9ecf", s1: ["六道棍", 282, "holy"], d1: "六道棍で敵1体を近距離から打つ。", s2: ["蓮の悟り", 150, "psycho"], d2: "蓮の光で味方全体のHPを150回復する。", ab: ["悟りの境地", "状態異常が治るとHPが最大HPの1/4回復する。神器錬成の絆：自分以外の終末のワルキューレの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B168_CARDS: [string[], (name: string) => GeneratedCard][] = [[B168_0_NAMES, b168_0Card], [B168_1_NAMES, b168_1Card], [B168_2_NAMES, b168_2Card], [B168_3_NAMES, b168_3Card], [B168_4_NAMES, b168_4Card], [B168_5_NAMES, b168_5Card], [B168_6_NAMES, b168_6Card], [B168_7_NAMES, b168_7Card], [B168_8_NAMES, b168_8Card], [B168_9_NAMES, b168_9Card], [B168_10_NAMES, b168_10Card], [B168_11_NAMES, b168_11Card], [B168_12_NAMES, b168_12Card], [B168_13_NAMES, b168_13Card], [B168_14_NAMES, b168_14Card], [B168_15_NAMES, b168_15Card], [B168_16_NAMES, b168_16Card], [B168_17_NAMES, b168_17Card], [B168_18_NAMES, b168_18Card], [B168_19_NAMES, b168_19Card]];
export function batch168Card(name: string): GeneratedCard | null { for (const [names, make] of B168_CARDS) { if (names.includes(name)) return make(name); } return null; }
