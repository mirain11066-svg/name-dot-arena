// @ts-nocheck
// バッチ39: ブロスタ残り12枚＋にゃんこ大戦争8枚
// カードデータ（作品別ファイル。旧 generate.ts L14014-L14121）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ39: ブロスタ残り12枚＋にゃんこ大戦争8枚 ----
// ブロスタ（サンディ〜ファング）12枚とにゃんこ大戦争
// （バトルネコ〜ネコヴァルキリー）8枚で新規20枚。ネコ・
// タンクネコ・巨神ネコは追加済みのため無視し、
// ネコムート・ネコヴァルキリーを繰り上げ。サンディ・
// サージ・ジェシー・ボウ・エドガー・ファングは他作品の
// 同名カードがあるため作品名つき正規名＋collisions.ts
// 候補選択に登録（裸名・ふりがなで候補表示）。生成
// ドット絵（背景あり・顔可視）20枚を sprite.tsx
// FULL_CARD_ART に所有。
export const BSSANDY_NAMES = ["サンディ（ブロスタ）", "サンディ（ブロールスターズ）"];
export function bssandyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眠たがりの砂使い", classId: "mage", elementId: "earth", subElementId: "dark", hp: 252, atk: 33, spd: 28, form: "humanoid", species: "bssandy", skin: "#c98a5a", hair: "#5e2a8a", primary: "#7a3aa0", secondary: "#f2a0c0", accent: "#f4c92f", s1: ["眠気の砂まき", 168, "earth"], d1: "眠気を誘う砂を敵全体に遠距離からまく。20%の確率で相手を幻状態にする。", s2: ["砂嵐のまどろみ", 0, "dark"], d2: "砂嵐のまどろみで味方全体のこうげきを1段階アップさせる。", ab: ["サンディの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const BSSURGE_NAMES = ["サージ（ブロスタ）", "サージ（ブロールスターズ）"];
export function bssurgeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エナジーヒーロー", classId: "hero", elementId: "thunder", subElementId: "metal", hp: 262, atk: 36, spd: 32, form: "golem", species: "bssurge", skin: "#f4c92f", hair: "#d92b3a", primary: "#d92b3a", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["エナジーショット", 196, "thunder"], d1: "エナジードリンクの力で敵1体を遠距離から撃つ。25%の確率で相手を麻痺状態にする。", s2: ["アップグレード・ダッシュ", 228, "metal"], d2: "段階アップグレードして敵1体に近距離から突進する。", ab: ["サージの執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const BSJESSIE_NAMES = ["ジェシー（ブロスタ）", "ジェシー（ブロールスターズ）"];
export function bsjessieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スクラップの発明家", classId: "hero", elementId: "metal", subElementId: "thunder", hp: 248, atk: 34, spd: 34, form: "humanoid", species: "bsjessie", skin: "#ffe0d0", hair: "#d94f2a", primary: "#f4c92f", secondary: "#8a4a2a", accent: "#7cc7ff", s1: ["スクラッピーの援護射撃", 182, "metal"], d1: "タレットのスクラッピーが敵1体を遠距離から援護射撃する。25%の確率で相手を混乱状態にする。", s2: ["ジェシーの修理キット", 164, "metal"], d2: "修理キットで味方1体のHPを回復する。", ab: ["ジェシーの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const BSDYNAMIKE_NAMES = ["ダイナマイク", "だいなまいく", "ダイナマイク（ブロスタ）"];
export function bsdynamikeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆発の鉱夫", classId: "hero", elementId: "flame", subElementId: "earth", hp: 256, atk: 37, spd: 27, form: "humanoid", species: "bsdynamike", skin: "#f2c79b", hair: "#ffffff", primary: "#d92b3a", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["ダイナマイト二連投", 188, "flame"], d1: "ダイナマイトを2本投げて敵1体を遠距離から爆破する。25%の確率で相手を火傷状態にする。", s2: ["大爆発バレル", 150, "earth"], d2: "火薬樽の大爆発で敵全体を遠距離から吹き飛ばす。20%の確率で相手を火傷状態にする。", ab: ["ダイナマイクの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const BSTARA_NAMES = ["タラ", "たら", "タラ（ブロスタ）"];
export function bstaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "運命の占い師", classId: "mage", elementId: "dark", subElementId: "faker", hp: 254, atk: 35, spd: 33, form: "humanoid", species: "bstara", skin: "#8a5a3a", hair: "#d94f70", primary: "#5e2a8a", secondary: "#d8b25a", accent: "#3ecf5a", s1: ["タロットカード三連", 192, "dark"], d1: "タロットカードを3枚投げて敵1体を遠距離から斬る。25%の確率で相手を幻状態にする。", s2: ["ブラックホールの重力", 158, "faker"], d2: "ブラックホールの重力で敵全体を遠距離から引き寄せる。20%の確率で相手を混乱状態にする。", ab: ["タラの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。"] });
}
export const BSMORTIS_NAMES = ["モーティス", "もーてぃす", "モーティス（ブロスタ）"];
export function bsmortisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "墓守の葬儀屋", classId: "monster", elementId: "horror", subElementId: "dark", hp: 258, atk: 36, spd: 38, form: "humanoid", species: "bsmortis", skin: "#e8e0f0", hair: "#7a3aa0", primary: "#23232e", secondary: "#f2a0c0", accent: "#f4c92f", s1: ["シャベルダッシュ", 214, "horror"], d1: "シャベルを構えて敵1体に近距離から突進する。25%の確率で相手を恐怖状態にする。", s2: ["吸血コウモリの群れ", 144, "dark"], d2: "コウモリの群れを放ち敵全体を遠距離から襲わせる。20%の確率で相手を呪い状態にする。", ab: ["モーティスの吸収", "与えたダメージの25%分、自分のHPを回復する。"] });
}
export const BSPOCO_NAMES = ["ポコ", "ぽこ", "ポコ（ブロスタ）"];
export function bspocoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "癒しのマリアッチ", classId: "priest", elementId: "lovely", subElementId: "light", hp: 260, atk: 32, spd: 30, form: "humanoid", species: "bspoco", skin: "#f4c92f", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#d92b3a", accent: "#f2a0c0", s1: ["ポコのセレナーデ", 170, "lovely"], d1: "ギターのセレナーデで味方1体のHPを回復する。", s2: ["アンコールの音波", 152, "light"], d2: "アンコールの音波で敵全体を遠距離から揺らす。20%の確率で相手を興奮状態にする。", ab: ["ポコの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const BSELPRIMO_NAMES = ["エル・プリモ", "える・ぷりも", "エルプリモ", "えるぷりも", "エル・プリモ（ブロスタ）"];
export function bselprimoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強のルチャドール", classId: "hero", elementId: "battle", subElementId: "earth", hp: 276, atk: 39, spd: 31, form: "humanoid", species: "bselprimo", skin: "#c98a5a", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#d92b3a", accent: "#f4c92f", s1: ["フライングエルボー", 242, "battle"], d1: "飛びかかるエルボーで敵1体を近距離から叩き潰す。25%の確率で相手を麻痺状態にする。", s2: ["リングの咆哮", 0, "earth"], d2: "リングの咆哮で味方全体のこうげきを1段階アップさせる。", ab: ["エル・プリモの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const BSNITA_NAMES = ["ニタ", "にた", "ニタ（ブロスタ）"];
export function bsnitaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熊を呼ぶ少女", classId: "hero", elementId: "earth", subElementId: "battle", hp: 254, atk: 35, spd: 34, form: "humanoid", species: "bsnita", skin: "#c98a5a", hair: "#d92b3a", primary: "#3ecf5a", secondary: "#8a4a2a", accent: "#7cc7ff", s1: ["熊の衝撃波", 176, "earth"], d1: "熊の衝撃波で敵全体を遠距離から揺らす。20%の確率で相手を混乱状態にする。", s2: ["ブルースの爪撃", 222, "battle"], d2: "相棒の熊ブルースが敵1体を近距離から爪で斬る。", ab: ["ニタの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const BSBO_NAMES = ["ボウ（ブロスタ）", "ボウ（ブロールスターズ）"];
export function bsboCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鷲の射手", classId: "ranger", elementId: "wind", subElementId: "earth", hp: 256, atk: 36, spd: 32, form: "humanoid", species: "bsbo", skin: "#c98a5a", hair: "#2a4d9b", primary: "#d92b3a", secondary: "#f4c92f", accent: "#3ecf5a", s1: ["三連アローの扇射", 198, "wind"], d1: "爆発する矢を3本放ち敵1体を遠距離から射抜く。25%の確率で相手を混乱状態にする。", s2: ["ボウの地雷原", 0, "earth"], d2: "地雷原の仕掛けで敵の動きを読み、味方全体のこうげきを1段階アップさせる。", ab: ["ボウの急所", "クリティカル率が30%になる。"] });
}
export const BSEDGAR_NAMES = ["エドガー（ブロスタ）", "エドガー（ブロールスターズ）"];
export function bsedgarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スカーフの反抗児", classId: "hero", elementId: "dark", subElementId: "faker", hp: 250, atk: 37, spd: 42, form: "humanoid", species: "bsedgar", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#7a3aa0", accent: "#ffffff", s1: ["スカーフの連撃", 208, "dark"], d1: "スカーフを操って敵1体を近距離から連撃する。", s2: ["エドガーの跳躍奇襲", 234, "faker"], d2: "大きく跳躍して敵1体の背後を近距離から奇襲する。25%の確率で相手を恐怖状態にする。", ab: ["エドガーの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const BSFANG_NAMES = ["ファング（ブロスタ）", "ファング（ブロールスターズ）"];
export function bsfangCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "功夫の映画少年", classId: "hero", elementId: "battle", subElementId: "wind", hp: 258, atk: 38, spd: 40, form: "humanoid", species: "bsfang", skin: "#f2c79b", hair: "#5e2a8a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7cc7ff", s1: ["飛び蹴りシューズ", 216, "wind"], d1: "蹴り飛ばしたシューズで敵1体を遠距離から撃つ。25%の確率で相手を混乱状態にする。", s2: ["功夫の回し蹴り", 172, "battle"], d2: "功夫の回し蹴りで敵全体を近距離から薙ぎ払う。20%の確率で相手を興奮状態にする。", ab: ["ファングの先手", "常に先手で攻撃する。"] });
}
export const NCBATTLE_NAMES = ["バトルネコ", "ばとるねこ", "バトルネコ（にゃんこ大戦争）"];
export function ncbattleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "斧を担ぐ戦士", classId: "monster", elementId: "battle", subElementId: "metal", hp: 262, atk: 38, spd: 29, form: "cat", species: "ncbattle", skin: "#ffffff", hair: "#ffffff", primary: "#ffffff", secondary: "#b8bcc8", accent: "#8a4a2a", s1: ["バトル斧の大振り", 238, "battle"], d1: "大きな斧を大振りして敵1体を近距離から斬りつける。", s2: ["斧の回転薙ぎ", 158, "metal"], d2: "斧を回転させて敵全体を近距離から薙ぎ払う。20%の確率で相手を混乱状態にする。", ab: ["バトルネコの執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const NCKIMO_NAMES = ["キモネコ", "きもねこ", "キモネコ（にゃんこ大戦争）"];
export function nckimoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "長脚の見下ろし", classId: "monster", elementId: "creepy", subElementId: "normal", hp: 246, atk: 33, spd: 26, form: "cat", species: "nckimo", skin: "#ffffff", hair: "#ffffff", primary: "#ffffff", secondary: "#e8e2d0", accent: "#f2a0c0", s1: ["長脚の踏みつけ", 196, "creepy"], d1: "長い脚で遠くから敵1体を踏みつける。25%の確率で相手を恐怖状態にする。", s2: ["キモネコの見下ろし", 0, "normal"], d2: "高い所からの見下ろしで味方全体のこうげきを1段階アップさせる。", ab: ["キモネコの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const NCUSHI_NAMES = ["ウシネコ", "うしねこ", "ウシネコ（にゃんこ大戦争）"];
export function ncushiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "疾走する牛猫", classId: "monster", elementId: "earth", subElementId: "normal", hp: 268, atk: 36, spd: 36, form: "cat", species: "ncushi", skin: "#ffffff", hair: "#23232e", primary: "#ffffff", secondary: "#23232e", accent: "#f2a0c0", s1: ["ウシネコ突進", 224, "earth"], d1: "角を構えて敵1体に近距離から突進する。25%の確率で相手を麻痺状態にする。", s2: ["牛群のなだれ", 154, "normal"], d2: "牛群のなだれのように敵全体を近距離から押し流す。20%の確率で相手を混乱状態にする。", ab: ["ウシネコの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const NCTORI_NAMES = ["ネコノトリ", "ねこのとり", "ネコノトリ（にゃんこ大戦争）"];
export function nctoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空を舞う猫鳥", classId: "monster", elementId: "wind", subElementId: "light", hp: 248, atk: 34, spd: 41, form: "bird", species: "nctori", skin: "#ffffff", hair: "#ffffff", primary: "#ffffff", secondary: "#bfeaff", accent: "#f4c92f", s1: ["羽ばたき旋風", 164, "wind"], d1: "羽ばたきの旋風で敵全体を遠距離から巻き上げる。20%の確率で相手を混乱状態にする。", s2: ["ネコノトリ急降下", 220, "light"], d2: "空から急降下して敵1体を近距離からつつく。", ab: ["ネコノトリの先手", "常に先手で攻撃する。"] });
}
export const NCFISH_NAMES = ["ネコフィッシュ", "ねこふぃっしゅ", "ネコフィッシュ（にゃんこ大戦争）"];
export function ncfishCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "跳ねる魚猫", classId: "monster", elementId: "water", subElementId: "normal", hp: 252, atk: 35, spd: 33, form: "fish", species: "ncfish", skin: "#ffffff", hair: "#2f9df4", primary: "#2f9df4", secondary: "#ffffff", accent: "#f2a0c0", s1: ["水しぶきジャンプ", 186, "water"], d1: "水しぶきを上げて跳ね、敵1体を近距離から体当たりする。", s2: ["潮のうねり", 148, "water"], d2: "潮のうねりで敵全体を遠距離から押し流す。20%の確率で相手を麻痺状態にする。", ab: ["ネコフィッシュの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const NCTOKAGE_NAMES = ["ネコトカゲ", "ねことかげ", "ネコトカゲ（にゃんこ大戦争）"];
export function nctokageCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎を吐く蜥蜴猫", classId: "monster", elementId: "flame", subElementId: "earth", hp: 264, atk: 37, spd: 28, form: "beast", species: "nctokage", skin: "#ffffff", hair: "#3ecf5a", primary: "#3ecf5a", secondary: "#ffffff", accent: "#f47a2a", s1: ["トカゲの火炎ブレス", 178, "flame"], d1: "火炎ブレスで敵全体を遠距離から焼く。20%の確率で相手を火傷状態にする。", s2: ["トカゲの噛みつき", 226, "earth"], d2: "大きな顎で敵1体を近距離から噛みつく。25%の確率で相手を毒状態にする。", ab: ["ネコトカゲの悪戯", "攻撃が命中したとき、25%の確率で相手を火傷状態にする。"] });
}
export const NCMUTO_NAMES = ["ネコムート", "ねこむーと", "ネコムート（にゃんこ大戦争）"];
export function ncmutoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜翼の豪猫", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 278, atk: 39, spd: 30, form: "dragon", species: "ncmuto", skin: "#ffffff", hair: "#b8bcc8", primary: "#e8e8f0", secondary: "#5e2a8a", accent: "#f47a2a", s1: ["ムートの豪腕", 248, "dragon"], d1: "豪腕の一撃で敵1体を近距離から叩き潰す。25%の確率で相手を恐怖状態にする。", s2: ["竜翼の衝撃波", 162, "dark"], d2: "竜翼の衝撃波で敵全体を遠距離から吹き飛ばす。20%の確率で相手を恐怖状態にする。", ab: ["ネコムートの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const NCVALKYRIE_NAMES = ["ネコヴァルキリー", "ねこゔぁるきりー", "ネコヴァルキリー（にゃんこ大戦争）"];
export function ncvalkyrieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "戦乙女の猫騎士", classId: "knight", elementId: "light", subElementId: "brave", hp: 266, atk: 38, spd: 36, form: "humanoid", species: "ncvalkyrie", skin: "#ffffff", hair: "#f2a0c0", primary: "#26355e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ヴァルキリーの槍撃", 232, "light"], d1: "聖なる槍で敵1体を近距離から貫く。", s2: ["戦乙女の祝福", 172, "light"], d2: "戦乙女の祝福で味方全体のHPを回復する。", ab: ["ヴァルキリーの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const BATCH39_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [BSSANDY_NAMES, bssandyCard], [BSSURGE_NAMES, bssurgeCard],
  [BSJESSIE_NAMES, bsjessieCard], [BSDYNAMIKE_NAMES, bsdynamikeCard],
  [BSTARA_NAMES, bstaraCard], [BSMORTIS_NAMES, bsmortisCard],
  [BSPOCO_NAMES, bspocoCard], [BSELPRIMO_NAMES, bselprimoCard],
  [BSNITA_NAMES, bsnitaCard], [BSBO_NAMES, bsboCard],
  [BSEDGAR_NAMES, bsedgarCard], [BSFANG_NAMES, bsfangCard],
  [NCBATTLE_NAMES, ncbattleCard], [NCKIMO_NAMES, nckimoCard],
  [NCUSHI_NAMES, ncushiCard], [NCTORI_NAMES, nctoriCard],
  [NCFISH_NAMES, ncfishCard], [NCTOKAGE_NAMES, nctokageCard],
  [NCMUTO_NAMES, ncmutoCard], [NCVALKYRIE_NAMES, ncvalkyrieCard],
];
export function batch39Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH39_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
