// @ts-nocheck
// バッチ23: FF14残り + FF15 + 原神繰り上げ
// カードデータ（作品別ファイル。旧 generate.ts L12328-L12432）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ23: FF14残り + FF15 + 原神繰り上げ ----
// ゼノス・エメトセルク・ノクティス・グラディオラス・イグニス・
// プロンプト・ルナフレーナ・アーデン・コル（同名）・シド（同名）・
// イリス（同名）・エイラ（同名）・パイモン・リサ（同名）・ジン（同名）
// は追加済みのため重複扱いで繰り上げ、FF14残り4枚＋FF15残り10枚＋
// 原神先頭6枚で20枚。重複組はふりがな召喚だけ補完する（下の登録参照）。
export const FF14KANNE_NAMES = ["カヌ・エ・センナ", "かにゅえせんな", "カヌエセンナ", "カヌ・エ", "Kan-E-Senna"];
export function ff14KanneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "グリダニアの幻術皇", classId: "priest", elementId: "leaf", subElementId: "light", hp: 510, atk: 34, spd: 32, form: "humanoid", species: "ff14kanne", skin: "#ffe0d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#7ac74f", accent: "#f4c92f", s1: ["グリダニアの精霊魔法", 230, "leaf"], d1: "精霊の魔法で敵1体を遠距離から撃つ。25%の確率で相手を封印状態にする。", s2: ["森の癒し", 165, "light"], d2: "森の精霊の力で味方全体のHPを回復する。", ab: ["精霊の加護", "毎ターン、味方全体のHPが最大HPの1/20回復する。"] });
}
export const FF14AYMERIC_NAMES = ["アイメリク", "あいめりく", "Aymeric"];
export function ff14AymericCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イシュガルドの盟主", classId: "knight", elementId: "brave", subElementId: "ice", hp: 555, atk: 39, spd: 36, form: "humanoid", species: "ff14aymeric", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["蒼天の剣", 255, "brave"], d1: "蒼天の剣で敵1体を近距離から斬る。25%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["雪原の号令", 0, "ice"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["蒼天の騎士", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const FF14ELIDIBUS_NAMES = ["エリディブス", "えりでぃぶす", "Elidibus"];
export function ff14ElidibusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アシエンの調停者", classId: "mage", elementId: "dark", subElementId: "horror", hp: 545, atk: 38, spd: 34, form: "humanoid", species: "ff14elidibus", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["闇の調停", 250, "dark"], d1: "闇の魔力で敵1体を遠距離から砕く。30%の確率で相手を幻状態にする。", s2: ["終末の波動", 175, "horror"], d2: "終末の波動で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["調停者の仮面", "HPが半分以下になったとき、1回だけこうげきとすばやさが1段階アップする。"] });
}
export const FF14HYDAELYN_NAMES = ["ハイデリン", "はいでりん", "Hydaelyn", "ヴェーネス", "べーねす", "Venat"];
export function ff14HydaelynCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星の意志", classId: "priest", elementId: "light", subElementId: "water", hp: 580, atk: 37, spd: 33, form: "humanoid", species: "ff14hydaelyn", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#7cc7ff", accent: "#f4c92f", s1: ["母なるクリスタルの光", 260, "light"], d1: "母なるクリスタルの光で敵1体を遠距離から照らす。25%の確率で相手を封印状態にする。使用後は1ターン休む。", s2: ["ヴェーネスの癒し", 170, "light"], d2: "星の光で味方全体のHPを回復する。", ab: ["星の加護", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const FF15RAVUS_NAMES = ["レイヴス", "れいぶす", "Ravus"];
export function ff15RavusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テネブラエの王子", classId: "knight", elementId: "battle", subElementId: "dark", hp: 550, atk: 39, spd: 37, form: "humanoid", species: "ff15ravus", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#23232e", accent: "#9b59d0", s1: ["王子のレイピア", 250, "battle"], d1: "レイピアで敵1体を近距離から突く。25%の確率で相手をすくみ状態にする。", s2: ["魔導義手の衝撃", 170, "dark"], d2: "魔導義手の衝撃波で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["王子の執念", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階下がる。"] });
}
export const FF15REGIS_NAMES = ["レギス", "れぎす", "Regis"];
export function ff15RegisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ルシスの国王", classId: "hero", elementId: "brave", subElementId: "light", hp: 560, atk: 38, spd: 28, form: "humanoid", species: "ff15regis", skin: "#f2c79b", hair: "#c0c8d4", primary: "#23232e", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["ルシス王の剣", 245, "brave"], d1: "王の剣で敵1体を近距離から斬る。25%の確率で相手を恐怖状態にする。", s2: ["王都の光", 175, "light"], d2: "クリスタルの光で敵全体を遠距離から照らす。20%の確率で相手を幻状態にする。", ab: ["国王の威厳", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const FF15CINDY_NAMES = ["シドニー", "しどにー", "シドニー・オールム", "Cindy"];
export function ff15CindyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才整備士", classId: "hero", elementId: "metal", subElementId: "lovely", hp: 500, atk: 35, spd: 40, form: "humanoid", species: "ff15cindy", skin: "#ffe0d0", hair: "#f2d06b", primary: "#f4c92f", secondary: "#d92b3a", accent: "#2a4d9b", s1: ["レンチ投げ", 225, "metal"], d1: "レンチを投げて敵1体を遠距離から打つ。25%の確率で相手を混乱状態にする。", s2: ["レガリア整備", 160, "lovely"], d2: "手早い整備で味方1体のHPを回復する。", ab: ["整備士の手際", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const FF15ARANEA_NAMES = ["アラネア", "あらねあ", "Aranea"];
export function ff15AraneaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空賊の竜騎士", classId: "knight", elementId: "wind", subElementId: "battle", hp: 545, atk: 40, spd: 44, form: "humanoid", species: "ff15aranea", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#23232e", secondary: "#a83a2a", accent: "#c0c8d4", s1: ["ハイウィンドの槍", 260, "battle"], d1: "槍で敵1体を近距離から突く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["竜騎士の急降下", 175, "wind"], d2: "空から急降下し、敵全体を遠距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["空の女王", "クリティカル率が30%に上がる。"] });
}
export const FF15TALCOTT_NAMES = ["タルコット", "たるこっと", "Talcott"];
export function ff15TalcottCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説好きの少年", classId: "hero", elementId: "lovely", subElementId: "brave", hp: 480, atk: 31, spd: 38, form: "humanoid", species: "ff15talcott", skin: "#ffe0d0", hair: "#6d4c41", primary: "#d92b3a", secondary: "#23232e", accent: "#2a4d9b", s1: ["伝説の剣ごっこ", 215, "brave"], d1: "おもちゃの剣で敵1体を近距離から叩く。25%の確率で相手を混乱状態にする。", s2: ["タルコットの応援", 150, "lovely"], d2: "元気な応援で味方全体のHPを回復する。", ab: ["純真な応援", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const FF15UMBRA_NAMES = ["アンブラ", "あんぶら", "Umbra"];
export function ff15UmbraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神使の犬", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 505, atk: 34, spd: 46, form: "beast", species: "ff15umbra", skin: "#c0c8d4", hair: "#5d6d7e", primary: "#ffffff", secondary: "#7ac74f", accent: "#f4c92f", s1: ["神使の牙", 235, "lovely"], d1: "牙で敵1体を近距離から噛む。25%の確率で相手をすくみ状態にする。", s2: ["遠吠えの導き", 165, "wind"], d2: "遠吠えで敵全体を遠距離から震わせる。25%の確率で相手のすばやさが1段階下がる。", ab: ["ノートの絆", "味方全員が健在な間、自分の与えるダメージが1.2倍になる。"] });
}
export const FF15JARED_NAMES = ["ジャレッド", "じゃれっど", "Jared"];
export function ff15JaredCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハスター家の執事", classId: "priest", elementId: "lovely", subElementId: "normal", hp: 490, atk: 30, spd: 29, form: "humanoid", species: "ff15jared", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#5d6d7e", secondary: "#ffffff", accent: "#f4c92f", s1: ["執事の紅茶", 220, "lovely"], d1: "熱い紅茶で敵1体を遠距離から驚かせる。30%の確率で相手を幻状態にする。", s2: ["特製スープ", 175, "normal"], d2: "特製スープで味方1体のHPを回復する。", ab: ["献身の執事", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const FF15IEDOLAS_NAMES = ["イドラ", "いどら", "イドラ・アルダーキャプト", "Iedolas"];
export function ff15IedolasCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ニフルハイム皇帝", classId: "mage", elementId: "dark", subElementId: "metal", hp: 540, atk: 37, spd: 27, form: "humanoid", species: "ff15iedolas", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ニフルハイムの号令", 240, "dark"], d1: "皇帝の号令で敵1体を遠距離から圧する。25%の確率で相手を恐怖状態にする。", s2: ["魔導兵の砲撃", 175, "metal"], d2: "魔導兵の砲撃で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["皇帝の威圧", "自分が場にいる間、敵全体の与えるダメージが10%減る。"] });
}
export const FF15NYX_NAMES = ["ニックス", "にっくす", "ニックス・ウルリック", "Nyx"];
export function ff15NyxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王の剣の英雄", classId: "knight", elementId: "battle", subElementId: "wind", hp: 535, atk: 39, spd: 45, form: "humanoid", species: "ff15nyx", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#c0c8d4", accent: "#7cc7ff", s1: ["ククリの連撃", 245, "battle"], d1: "双ククリで敵1体を近距離から斬る。25%の確率で相手をすくみ状態にする。", s2: ["シフトの奇襲", 170, "wind"], d2: "シフトで背後に回り、敵1体を遠距離から奇襲する。25%の確率で相手を幻状態にする。", ab: ["王の剣の誇り", "常に先手で攻撃する。"] });
}
export const FF15LIBERTUS_NAMES = ["リベルト", "りべると", "Libertus"];
export function ff15LibertusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王の剣の猛者", classId: "knight", elementId: "earth", subElementId: "battle", hp: 565, atk: 40, spd: 30, form: "humanoid", species: "ff15libertus", skin: "#f2c79b", hair: "#6d4c41", primary: "#23232e", secondary: "#c0c8d4", accent: "#d92b3a", s1: ["重斧の一撃", 260, "earth"], d1: "重斧で敵1体を近距離から叩き割る。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["リベルトの咆哮", 0, "battle"], d2: "咆哮で味方全体のこうげきを1段階アップさせる。", ab: ["不屈の猛者", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const GSAETHER_NAMES = ["旅人（空）", "たびびとそら", "旅人空", "空（原神）", "Aether"];
export function gsAetherCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "異世界の旅人", classId: "hero", elementId: "wind", subElementId: "brave", hp: 540, atk: 38, spd: 42, form: "humanoid", species: "gsaether", skin: "#ffe0d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#23232e", accent: "#7ac74f", s1: ["風の剣撃", 250, "wind"], d1: "風をまとう剣で敵1体を近距離から斬る。25%の確率で相手のすばやさが1段階下がる。", s2: ["風渦の竜巻", 175, "wind"], d2: "竜巻で敵全体を遠距離から吹き飛ばす。20%の確率で相手を混乱状態にする。", ab: ["星の旅人", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const GSLUMINE_NAMES = ["旅人（蛍）", "たびびとほたる", "旅人蛍", "蛍（原神）", "Lumine"];
export function gsLumineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "異世界の旅人", classId: "hero", elementId: "light", subElementId: "wind", hp: 535, atk: 37, spd: 43, form: "humanoid", species: "gslumine", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["星屑の剣", 245, "light"], d1: "星屑の剣で敵1体を近距離から斬る。25%の確率で相手を幻状態にする。", s2: ["星降る祈り", 165, "light"], d2: "星の祈りで味方全体のHPを回復する。", ab: ["兄妹の絆", "味方全員が健在な間、自分の与えるダメージが1.2倍になる。"] });
}
export const GSAMBER_NAMES = ["アンバー", "あんばー", "原神のアンバー", "Amber"];
export function gsAmberCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "西風騎士団の偵察騎士", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 510, atk: 36, spd: 44, form: "humanoid", species: "gsamber", skin: "#ffe0d0", hair: "#6d4c41", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["炎の矢", 240, "flame"], d1: "炎の矢で敵1体を遠距離から射る。25%の確率で相手をやけど状態にする。", s2: ["ウサギ伯爵", 170, "flame"], d2: "爆発するウサギ伯爵で敵全体を遠距離から吹き飛ばす。20%の確率で相手を混乱状態にする。", ab: ["偵察騎士の足", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const GSKAEYA_NAMES = ["ガイア", "がいあ", "原神のガイア", "Kaeya"];
export function gsKaeyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "西風騎士団の騎兵隊長", classId: "knight", elementId: "ice", subElementId: "dark", hp: 530, atk: 38, spd: 40, form: "humanoid", species: "gskaeya", skin: "#c68a5a", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7cc7ff", s1: ["霜の剣", 250, "ice"], d1: "霜の剣で敵1体を近距離から斬る。25%の確率で相手を麻痺状態にする。", s2: ["氷結の波動", 175, "ice"], d2: "氷の波動で敵全体を遠距離から凍らせる。20%の確率で相手のすばやさが1段階下がる。", ab: ["騎兵隊長の策", "攻撃が命中したとき、20%の確率で相手のこうげきが1段階下がる。"] });
}
export const GSDILUC_NAMES = ["ディルック", "でぃるっく", "Diluc"];
export function gsDilucCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗夜の英雄", classId: "knight", elementId: "flame", subElementId: "dark", hp: 560, atk: 41, spd: 36, form: "humanoid", species: "gsdiluc", skin: "#ffe0d0", hair: "#d92b3a", primary: "#23232e", secondary: "#ffffff", accent: "#e07b2a", s1: ["ディルックの炎剣", 265, "flame"], d1: "炎の大剣で敵1体を近距離から叩き斬る。30%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["黎明の不死鳥", 180, "flame"], d2: "不死鳥の炎で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["暗夜の裁き", "攻撃で与えたダメージの25%だけ自分のHPが回復する。"] });
}
export const GSVENTI_NAMES = ["ウェンティ", "うぇんてぃ", "Venti"];
export function gsVentiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風の吟遊詩人", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 515, atk: 35, spd: 45, form: "humanoid", species: "gsventi", skin: "#ffe0d0", hair: "#1a6d5a", primary: "#7ac74f", secondary: "#ffffff", accent: "#f4c92f", s1: ["風の矢", 235, "wind"], d1: "風の矢で敵1体を遠距離から射る。25%の確率で相手のすばやさが1段階下がる。", s2: ["風神の詩", 160, "lovely"], d2: "風神の詩で味方全体のHPを回復する。", ab: ["自由の風", "攻撃を受けたとき、25%の確率で攻撃した相手を混乱状態にする。"] });
}
export const BATCH23_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [FF14KANNE_NAMES, ff14KanneCard], [FF14AYMERIC_NAMES, ff14AymericCard],
  [FF14ELIDIBUS_NAMES, ff14ElidibusCard], [FF14HYDAELYN_NAMES, ff14HydaelynCard],
  [FF15RAVUS_NAMES, ff15RavusCard], [FF15REGIS_NAMES, ff15RegisCard],
  [FF15CINDY_NAMES, ff15CindyCard], [FF15ARANEA_NAMES, ff15AraneaCard],
  [FF15TALCOTT_NAMES, ff15TalcottCard], [FF15UMBRA_NAMES, ff15UmbraCard],
  [FF15JARED_NAMES, ff15JaredCard], [FF15IEDOLAS_NAMES, ff15IedolasCard],
  [FF15NYX_NAMES, ff15NyxCard], [FF15LIBERTUS_NAMES, ff15LibertusCard],
  [GSAETHER_NAMES, gsAetherCard], [GSLUMINE_NAMES, gsLumineCard],
  [GSAMBER_NAMES, gsAmberCard], [GSKAEYA_NAMES, gsKaeyaCard],
  [GSDILUC_NAMES, gsDilucCard], [GSVENTI_NAMES, gsVentiCard],
];
export function batch23Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH23_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
