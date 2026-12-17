// @ts-nocheck
// バッチ70: パックマン残り3（ギャラガ、キングゴースト、タイムマン）＋逆転裁判17。
// カードデータ（作品別ファイル。旧 generate.ts L16984-L17073）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ70: パックマン残り3（ギャラガ、キングゴースト、タイムマン）＋逆転裁判17。
export const PMGALAGA_NAMES = ["ギャラガ", "ぎゃらが", "ギャラガ（パックマンシリーズ）", "パックマンシリーズのギャラガ", "Galaga"];
export function pmgalagaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "編隊の宇宙昆虫", classId: "monster", elementId: "psycho", subElementId: "thunder", hp: 256, atk: 39, spd: 44, form: "bird", species: "pmgalaga", skin: "#d92b3a", hair: "#57b7e8", primary: "#d92b3a", secondary: "#26355e", accent: "#f4c92f", s1: ["ギャラガのトラクタービーム", 246, "psycho"], d1: "トラクタービームで敵1体を遠距離から捕らえる。20%の確率で相手を封印状態にする。", s2: ["ギャラガの編隊射撃", 188, "thunder"], d2: "編隊射撃で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ギャラガの急所", "編隊の勘でクリティカル率が30%になる。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMKINGGHOST_NAMES = ["キングゴースト", "きんぐごーすと", "キングゴースト（パックマンシリーズ）", "パックマンシリーズのキングゴースト", "King Ghost"];
export function pmkingghostCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゴーストの王", classId: "monster", elementId: "horror", subElementId: "dark", hp: 280, atk: 40, spd: 33, form: "ghost", species: "pmkingghost", skin: "#8a4fd9", hair: "#8a4fd9", primary: "#8a4fd9", secondary: "#f4c92f", accent: "#d92b3a", s1: ["キングゴーストの王冠プレス", 252, "horror"], d1: "王冠のプレスで敵1体を近距離から押し潰す。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["キングゴーストの亡霊嵐", 190, "dark"], d2: "亡霊の嵐で敵全体を遠距離から包む。20%の確率で相手を呪い状態にする。", ab: ["キングゴーストの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const PMTIMEMAN_NAMES = ["タイムマン", "たいむまん", "タイムマン（パックマンシリーズ）", "パックマンシリーズのタイムマン", "Tim", "Time Man"];
export function pmtimemanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "時のゴースト", classId: "monster", elementId: "psycho", subElementId: "wind", hp: 252, atk: 37, spd: 45, form: "ghost", species: "pmtimeman", skin: "#e8862a", hair: "#e8862a", primary: "#e8862a", secondary: "#ffffff", accent: "#57b7e8", s1: ["タイムマンの時計針突進", 244, "psycho"], d1: "時計針の突進で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["タイムマンの時間嵐", 186, "wind"], d2: "時間の嵐で敵全体を遠距離から包む。20%の確率で相手を封印状態にする。", ab: ["タイムマンの先手", "常に先手で攻撃する。パックの共鳴：自分以外のパックマンシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AANARUHODO_NAMES = ["成歩堂龍一", "なるほどうりゅういち", "ナルホドウリュウイチ", "なるほどう りゅういち", "成歩堂", "なるほどう", "成歩堂龍一（逆転裁判）", "逆転裁判の成歩堂龍一", "Phoenix Wright"];
export function aanaruhodoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "逆転の弁護士", classId: "hero", elementId: "brave", subElementId: "light", hp: 266, atk: 39, spd: 37, form: "humanoid", species: "aanaruhodo", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["成歩堂の異議あり！", 250, "brave"], d1: "「異議あり！」の声で敵1体を遠距離から圧倒する。20%の確率で相手を恐怖状態にする。", s2: ["成歩堂の逆転号令", 0, "light"], d2: "逆転の号令で味方全体のこうげきを1段階アップさせる。", ab: ["成歩堂の絆", "味方全員が立っている間、こうげきが1.2倍になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAMITSURUGI_NAMES = ["御剣怜侍", "みつるぎれいじ", "ミツルギレイジ", "みつるぎ れいじ", "御剣怜侍（逆転裁判）", "逆転裁判の御剣怜侍", "Miles Edgeworth"];
export function aamitsurugiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才検事", classId: "hero", elementId: "dark", subElementId: "brave", hp: 262, atk: 39, spd: 38, form: "humanoid", species: "aamitsurugi", skin: "#ffe0d0", hair: "#9aa5b8", primary: "#7a2a3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["御剣の追及", 248, "dark"], d1: "鋭い追及で敵1体を遠距離から追い詰める。20%の確率で相手を封印状態にする。", s2: ["御剣の検事嵐", 188, "brave"], d2: "検事の論証の嵐で敵全体を遠距離から圧倒する。20%の確率で相手を恐怖状態にする。", ab: ["御剣の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAMAYA_NAMES = ["綾里真宵", "あやさとまよい", "アヤサトマヨイ", "あやさと まよい", "真宵", "まよい", "綾里真宵（逆転裁判）", "逆転裁判の綾里真宵", "Maya Fey"];
export function aamayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霊媒師の少女", classId: "priest", elementId: "psycho", subElementId: "lovely", hp: 250, atk: 37, spd: 40, form: "humanoid", species: "aamaya", skin: "#ffe0d0", hair: "#23232e", primary: "#5a2a7a", secondary: "#f4a8c8", accent: "#f4c92f", s1: ["真宵の霊媒", 244, "psycho"], d1: "霊媒の力で敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["真宵の手当て", 176, "psycho"], d2: "手当てで味方1体のHPを回復する。", ab: ["真宵の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAMIA_NAMES = ["綾里千尋", "あやさとちひろ", "アヤサトチヒロ", "あやさと ちひろ", "綾里千尋（逆転裁判）", "逆転裁判の綾里千尋", "Mia Fey"];
export function aamiaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説の弁護士", classId: "priest", elementId: "light", subElementId: "psycho", hp: 258, atk: 38, spd: 36, form: "humanoid", species: "aamia", skin: "#ffe0d0", hair: "#5a4028", primary: "#23232e", secondary: "#f4c92f", accent: "#f4a8c8", s1: ["千尋の霊媒助言", 246, "light"], d1: "霊媒の助言で敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["千尋の微笑み", 158, "light"], d2: "微笑みで味方全体のHPを回復する。", ab: ["千尋の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAPEAL_NAMES = ["綾里春美", "あやさとはるみ", "アヤサトハルミ", "あやさと はるみ", "春美", "はるみ", "綾里春美（逆転裁判）", "逆転裁判の綾里春美", "Pearl Fey"];
export function aapearlCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才霊媒師", classId: "priest", elementId: "lovely", subElementId: "psycho", hp: 244, atk: 35, spd: 42, form: "humanoid", species: "aapearl", skin: "#ffe0d0", hair: "#5a4028", primary: "#f4a8c8", secondary: "#5a2a7a", accent: "#f4c92f", s1: ["春美の霊力", 240, "lovely"], d1: "霊力で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["春美の勾玉嵐", 184, "psycho"], d2: "勾玉の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["春美の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAGUMSHOE_NAMES = ["糸鋸圭介", "いとのこぎりけいすけ", "イトノコギリケイスケ", "いとのこぎり けいすけ", "糸鋸", "いとのこぎり", "糸鋸刑事", "糸鋸圭介（逆転裁判）", "逆転裁判の糸鋸圭介", "Dick Gumshoe"];
export function aagumshoeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熱血刑事", classId: "hero", elementId: "battle", subElementId: "earth", hp: 274, atk: 40, spd: 34, form: "humanoid", species: "aagumshoe", skin: "#ffe0d0", hair: "#23232e", primary: "#2e7d32", secondary: "#8a5a3a", accent: "#f4c92f", s1: ["糸鋸の体当たり", 248, "battle"], d1: "体当たりで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["糸鋸の捜査嵐", 186, "earth"], d2: "捜査の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["糸鋸の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAKARUMAGOU_NAMES = ["狩魔豪", "かるまごう", "カルマゴウ", "かるま ごう", "狩魔豪（逆転裁判）", "逆転裁判の狩魔豪", "Manfred von Karma"];
export function aakarumagouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "完璧な検事", classId: "mage", elementId: "dark", subElementId: "flame", hp: 268, atk: 40, spd: 35, form: "humanoid", species: "aakarumagou", skin: "#ffe0d0", hair: "#9aa5b8", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["狩魔豪の完璧な追及", 252, "dark"], d1: "完璧な追及で敵1体を遠距離から追い詰める。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["狩魔豪のスタンガン嵐", 188, "flame"], d2: "スタンガンの嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["狩魔豪の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAKARUMAMEI_NAMES = ["狩魔冥", "かるまめい", "カルマメイ", "かるま めい", "狩魔冥（逆転裁判）", "逆転裁判の狩魔冥", "Franziska von Karma"];
export function aakarumameiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鞭の検事", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 254, atk: 39, spd: 44, form: "humanoid", species: "aakarumamei", skin: "#ffe0d0", hair: "#57b7e8", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["冥の鞭", 246, "dark"], d1: "鞭で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["冥の鞭嵐", 188, "wind"], d2: "鞭の嵐で敵全体を遠距離から薙ぎ払う。20%の確率で相手を混乱状態にする。", ab: ["冥の急所", "鞭の勘でクリティカル率が30%になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAYAHARI_NAMES = ["矢張政志", "やはりまさし", "ヤハリマサシ", "やはり まさし", "矢張", "やはり", "矢張政志（逆転裁判）", "逆転裁判の矢張政志", "Larry Butz"];
export function aayahariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トラブルの男", classId: "hero", elementId: "faker", subElementId: "wind", hp: 248, atk: 36, spd: 41, form: "humanoid", species: "aayahari", skin: "#ffe0d0", hair: "#e8862a", primary: "#e8862a", secondary: "#57b7e8", accent: "#f4c92f", s1: ["矢張のスケッチ", 240, "faker"], d1: "スケッチで敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["矢張の手当て", 176, "faker"], d2: "手当てで味方1体のHPを回復する。", ab: ["矢張の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAGODO_NAMES = ["ゴドー", "ごどー", "ゴドー検事", "ごどーけんじ", "神乃木荘龍", "かみのぎそうりゅう", "ゴドー（逆転裁判）", "逆転裁判のゴドー", "Godot"];
export function aagodoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コーヒーの検事", classId: "mage", elementId: "dark", subElementId: "earth", hp: 264, atk: 40, spd: 36, form: "humanoid", species: "aagodo", skin: "#c98a5a", hair: "#ffffff", primary: "#2e7d32", secondary: "#23232e", accent: "#d92b3a", s1: ["ゴドーのコーヒー投げ", 248, "dark"], d1: "熱いコーヒーを投げて敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ゴドーの苦い嵐", 188, "earth"], d2: "苦いコーヒーの嵐で敵全体を遠距離から包む。20%の確率で相手を呪い状態にする。", ab: ["ゴドーの執念", "ダメージを受けるたび、こうげきが1段階アップする。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAODOROKI_NAMES = ["王泥喜法介", "おどろきほうすけ", "オドロキホウスケ", "おどろき ほうすけ", "王泥喜", "おどろき", "王泥喜法介（逆転裁判）", "逆転裁判の王泥喜法介", "Apollo Justice"];
export function aaodorokiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大丈夫な弁護士", classId: "hero", elementId: "flame", subElementId: "brave", hp: 260, atk: 39, spd: 39, form: "humanoid", species: "aaodoroki", skin: "#ffe0d0", hair: "#5a4028", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["王泥喜の異議あり！", 248, "flame"], d1: "「異議あり！」の声で敵1体を遠距離から圧倒する。20%の確率で相手を恐怖状態にする。", s2: ["王泥喜の声量嵐", 188, "brave"], d2: "声量の嵐で敵全体を遠距離から圧倒する。20%の確率で相手を興奮状態にする。", ab: ["王泥喜の絆", "味方全員が立っている間、こうげきが1.2倍になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAKOKONE_NAMES = ["希月心音", "きづきここね", "キヅキココネ", "きづき ここね", "心音", "ここね", "希月心音（逆転裁判）", "逆転裁判の希月心音", "Athena Cykes"];
export function aakokoneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心を聞く弁護士", classId: "hero", elementId: "lovely", subElementId: "psycho", hp: 252, atk: 38, spd: 42, form: "humanoid", species: "aakokone", skin: "#ffe0d0", hair: "#e8862a", primary: "#f4c92f", secondary: "#ffffff", accent: "#57b7e8", s1: ["心音の感情分析", 244, "lovely"], d1: "感情分析で敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["心音の手当て", 176, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["心音の先手", "常に先手で攻撃する。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAGARYU_NAMES = ["牙琉響也", "がりゅうきょうや", "ガリュウキョウヤ", "がりゅう きょうや", "響也", "きょうや", "牙琉響也（逆転裁判）", "逆転裁判の牙琉響也", "Klavier Gavin"];
export function aagaryuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロックな検事", classId: "hero", elementId: "thunder", subElementId: "lovely", hp: 258, atk: 39, spd: 41, form: "humanoid", species: "aagaryu", skin: "#ffe0d0", hair: "#e8c85a", primary: "#5a2a7a", secondary: "#23232e", accent: "#f4c92f", s1: ["響也のエアギター", 246, "thunder"], d1: "エアギターの音で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["響也のロック嵐", 188, "lovely"], d2: "ロックの嵐で敵全体を遠距離から包む。20%の確率で相手を興奮状態にする。", ab: ["響也の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAYUUGAMI_NAMES = ["夕神迅", "ゆうがみじん", "ユウガミジン", "ゆうがみ じん", "夕神", "ゆうがみ", "夕神迅（逆転裁判）", "逆転裁判の夕神迅", "Simon Blackquill"];
export function aayuugamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歪みの検事", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 262, atk: 40, spd: 40, form: "humanoid", species: "aayuugami", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#57b7e8", s1: ["夕神の居合", 250, "dark"], d1: "居合で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。", s2: ["夕神の鷹嵐", 188, "wind"], d2: "鷹の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["夕神の急所", "居合の勘でクリティカル率が30%になる。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AABAN_NAMES = ["番轟三", "ばんごうぞう", "バンゴウゾウ", "ばん ごうぞう", "番刑事", "ばんけいじ", "番轟三（逆転裁判）", "逆転裁判の番轟三", "Bobby Fulbright"];
export function aabanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義の刑事", classId: "hero", elementId: "brave", subElementId: "light", hp: 270, atk: 39, spd: 36, form: "humanoid", species: "aaban", skin: "#ffe0d0", hair: "#5a4028", primary: "#ffffff", secondary: "#26355e", accent: "#d92b3a", s1: ["番の正義パンチ", 248, "brave"], d1: "正義のパンチで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["番の正義号令", 0, "light"], d2: "正義の号令で味方全体のこうげきを1段階アップさせる。", ab: ["番の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAMINUKI_NAMES = ["成歩堂みぬき", "なるほどうみぬき", "ナルホドウミヌキ", "なるほどう みぬき", "みぬき", "成歩堂みぬき（逆転裁判）", "逆転裁判の成歩堂みぬき", "Trucy Wright"];
export function aaminukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マジシャンの少女", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 246, atk: 37, spd: 43, form: "humanoid", species: "aaminuki", skin: "#ffe0d0", hair: "#5a4028", primary: "#57b7e8", secondary: "#d92b3a", accent: "#f4c92f", s1: ["みぬきのマジック", 242, "lovely"], d1: "マジックで敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["みぬきの帽子嵐", 186, "faker"], d2: "帽子の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["みぬきの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AAAKANE_NAMES = ["宝月茜", "ほうづきあかね", "ホウヅキアカネ", "ほうづき あかね", "宝月", "ほうづき", "宝月茜（逆転裁判）", "逆転裁判の宝月茜", "Ema Skye"];
export function aaakaneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "科学捜査の刑事", classId: "hero", elementId: "water", subElementId: "metal", hp: 254, atk: 38, spd: 40, form: "humanoid", species: "aaakane", skin: "#ffe0d0", hair: "#5a4028", primary: "#ffffff", secondary: "#2e7d32", accent: "#f4a8c8", s1: ["茜の科学捜査", 244, "water"], d1: "科学捜査の薬品で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["茜のルミノール嵐", 186, "metal"], d2: "ルミノールの嵐で敵全体を遠距離から包む。20%の確率で相手を毒状態にする。", ab: ["茜の吸収", "与えたダメージの25%分、自分のHPを回復する。法廷の共鳴：自分以外の逆転裁判の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH70_CARDS: [string[], (name: string) => GeneratedCard][] = [[PMGALAGA_NAMES, pmgalagaCard], [PMKINGGHOST_NAMES, pmkingghostCard], [PMTIMEMAN_NAMES, pmtimemanCard], [AANARUHODO_NAMES, aanaruhodoCard], [AAMITSURUGI_NAMES, aamitsurugiCard], [AAMAYA_NAMES, aamayaCard], [AAMIA_NAMES, aamiaCard], [AAPEAL_NAMES, aapearlCard], [AAGUMSHOE_NAMES, aagumshoeCard], [AAKARUMAGOU_NAMES, aakarumagouCard], [AAKARUMAMEI_NAMES, aakarumameiCard], [AAYAHARI_NAMES, aayahariCard], [AAGODO_NAMES, aagodoCard], [AAODOROKI_NAMES, aaodorokiCard], [AAKOKONE_NAMES, aakokoneCard], [AAGARYU_NAMES, aagaryuCard], [AAYUUGAMI_NAMES, aayuugamiCard], [AABAN_NAMES, aabanCard], [AAMINUKI_NAMES, aaminukiCard], [AAAKANE_NAMES, aaakaneCard]];
export function batch70Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH70_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
