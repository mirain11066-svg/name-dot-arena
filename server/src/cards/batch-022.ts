// @ts-nocheck
// バッチ22: 七つの大罪続き残り + FF14繰り上げ
// カードデータ（作品別ファイル。旧 generate.ts L12224-L12327）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ22: 七つの大罪続き残り + FF14繰り上げ ----
// ハウザー（同名）・エレイン・キューザック・チャンドラー・
// 光の戦士・アルフィノ・アリゼー・サンクレッド・ヤ・シュトラ・
// エスティニアン・クルルは追加済みのため重複扱いで繰り上げ、
// 七つの大罪13枚＋FF14（ウリエンジェ〜メルウィブ）7枚で20枚。
// 重複組はふりがな召喚だけ補完する（下の登録参照）。
export const NTSGRIAMORE_NAMES = ["グリアモール", "ぐりあもーる", "Griamore"];
export function ntsGriamoreCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "結界の聖騎士", classId: "knight", elementId: "earth", subElementId: "brave", hp: 560, atk: 37, spd: 30, form: "humanoid", species: "ntsgriamore", skin: "#f2c79b", hair: "#2a2018", primary: "#d92b3a", secondary: "#5d4037", accent: "#7cc7ff", s1: ["結界の拳", 210, "battle"], d1: "結界をまとった拳で敵1体を近距離から打つ。25%の確率で相手を恐怖状態にする。こうげきが上がっている相手への威力が1.5倍になる。", s2: ["ウォールの圧殺", 160, "earth"], d2: "巨大な結界壁で敵全体を遠距離から圧し潰す。20%の確率で相手を混乱状態にする。", ab: ["鉄壁の結界", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const NTSHENDRICKSON_NAMES = ["ヘンドリクセン", "へんどりくせん", "Hendrickson"];
export function ntsHendricksonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "酸の元聖騎士長", classId: "mage", elementId: "dark", subElementId: "flame", hp: 545, atk: 38, spd: 34, form: "humanoid", species: "ntshendrickson", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#23232e", secondary: "#ffffff", accent: "#7ac74f", s1: ["アシッドダウン", 240, "dark"], d1: "酸の魔力で敵1体を遠距離から溶かす。30%の確率で相手を毒状態にする。", s2: ["煉獄の炎", 165, "flame"], d2: "煉獄の炎で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["酸の腐食", "攻撃が命中したとき、25%の確率で相手を毒状態にする。"] });
}
export const NTSDREYFUS_NAMES = ["ドレファス", "どれふぁす", "Dreyfus"];
export function ntsDreyfusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "貫通の元聖騎士長", classId: "knight", elementId: "battle", subElementId: "brave", hp: 555, atk: 39, spd: 32, form: "humanoid", species: "ntsdreyfus", skin: "#f2c79b", hair: "#3a2410", primary: "#d92b3a", secondary: "#f4c92f", accent: "#c0c8d4", s1: ["ブレイク", 260, "battle"], d1: "貫通の剣撃で敵1体を近距離から斬る。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["スターの衝撃波", 170, "brave"], d2: "衝撃波で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["貫通の剣", "クリティカル率が30%に上がる。"] });
}
export const NTSHELBRAM_NAMES = ["ヘルブラム", "へるぶらむ", "Helbram"];
export function ntsHelbramCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖精の裏切り者", classId: "mage", elementId: "wind", subElementId: "faker", hp: 500, atk: 36, spd: 44, form: "humanoid", species: "ntshelbram", skin: "#ffe0d0", hair: "#a8d8a8", primary: "#2e7d32", secondary: "#f4c92f", accent: "#e8862a", s1: ["リンクの魔弾", 230, "wind"], d1: "借りた魔力の弾で敵1体を遠距離から撃つ。25%の確率で相手を幻状態にする。", s2: ["妖精の悪戯", 150, "faker"], d2: "悪戯な魔力で敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["魔力リンク", "常に先手で攻撃する。"] });
}
export const NTSZARATRAS_NAMES = ["ザラトラス", "ざらとらす", "Zaratras"];
export function ntsZaratrasCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説の聖騎士長", classId: "knight", elementId: "thunder", subElementId: "brave", hp: 565, atk: 39, spd: 35, form: "humanoid", species: "ntszaratras", skin: "#ffe0d0", hair: "#f2d06b", primary: "#c0c8d4", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["雷霆の聖剣", 255, "thunder"], d1: "雷をまとう聖剣で敵1体を近距離から斬る。25%の確率で相手を麻痺状態にする。", s2: ["裁きの落雷", 175, "thunder"], d2: "落雷で敵全体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", ab: ["聖騎士長の威圧", "自分が場にいる間、敵全体の与えるダメージが10%減る。"] });
}
export const NTSGERHEADE_NAMES = ["ゲラード", "げらーど", "Gerheade"];
export function ntsGerheadeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖精族の長老", classId: "priest", elementId: "wind", subElementId: "light", hp: 490, atk: 33, spd: 36, form: "humanoid", species: "ntsgerheade", skin: "#ffe0d0", hair: "#f2d06b", primary: "#2e7d32", secondary: "#f4c92f", accent: "#f06292", s1: ["森の守護魔法", 220, "wind"], d1: "森の魔力で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["妖精族の癒し", 155, "light"], d2: "妖精の癒しで味方全体のHPを回復する。", ab: ["長老の癒し", "毎ターン、味方全体のHPが最大HPの1/20回復する。"] });
}
export const NTSMATRONA_NAMES = ["マトローナ", "まとろーな", "Matrona"];
export function ntsMatronaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巨人族の戦士", classId: "hero", elementId: "earth", subElementId: "battle", hp: 585, atk: 40, spd: 28, form: "humanoid", species: "ntsmatrona", skin: "#f2c79b", hair: "#6d4c41", primary: "#5d4037", secondary: "#d9c8a9", accent: "#e8862a", s1: ["大地の舞踏", 250, "earth"], d1: "大地を踏む舞踏で敵1体を近距離から打つ。30%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["岩盤砕き", 175, "earth"], d2: "岩盤を砕き、敵全体に近距離から岩を浴びせる。20%の確率で相手を混乱状態にする。", ab: ["巨人の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const NTSSARIEL_NAMES = ["サリエル", "さりえる", "Sariel"];
export function ntsSarielCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜巻の四大天使", classId: "mage", elementId: "wind", subElementId: "light", hp: 530, atk: 38, spd: 42, form: "humanoid", species: "ntssariel", skin: "#ffe0d0", hair: "#a8c8e8", primary: "#f6e3c0", secondary: "#26355e", accent: "#e8862a", s1: ["竜巻の刃", 245, "wind"], d1: "竜巻の刃で敵1体を遠距離から斬る。25%の確率で相手を混乱状態にする。", s2: ["天使の旋風", 170, "wind"], d2: "旋風で敵全体を遠距離から吹き飛ばす。20%の確率で相手を幻状態にする。", ab: ["四大天使の加護", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const NTSTARMIEL_NAMES = ["タルミエル", "たるみえる", "Tarmiel"];
export function ntsTarmielCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大海の四大天使", classId: "hero", elementId: "water", subElementId: "light", hp: 575, atk: 39, spd: 30, form: "humanoid", species: "ntstarmiel", skin: "#f2c79b", hair: "#f2d06b", primary: "#ffffff", secondary: "#2f7fa8", accent: "#f4c92f", s1: ["大海の怒り", 255, "water"], d1: "大海の水圧で敵1体を遠距離から押し潰す。20%の確率で相手を凍結状態にする。", s2: ["津波の裁き", 180, "water"], d2: "津波で敵全体を遠距離から呑み込む。20%の確率で相手を混乱状態にする。", ab: ["三つの命", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const NTSLUDOCIEL_NAMES = ["リュドシエル", "りゅどしえる", "Ludociel"];
export function ntsLudocielCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "閃光の四大天使", classId: "mage", elementId: "light", subElementId: "thunder", hp: 560, atk: 39, spd: 40, form: "humanoid", species: "ntsludociel", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#2a7a8a", accent: "#f4c92f", s1: ["閃光の裁き", 250, "light"], d1: "閃光で敵1体を遠距離から撃つ。25%の確率で相手を麻痺状態にする。", s2: ["神の閃光", 175, "light"], d2: "眩い閃光で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["閃光の先手", "常に先手で攻撃する。"] });
}
export const NTSMAEL_NAMES = ["マエル", "まえる", "Mael"];
export function ntsMaelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太陽の四大天使", classId: "hero", elementId: "flame", subElementId: "light", hp: 590, atk: 40, spd: 34, form: "humanoid", species: "ntsmael", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#f4c92f", secondary: "#ffffff", accent: "#e8862a", s1: ["太陽の恩寵", 270, "flame"], d1: "小さな太陽の炎で敵1体を遠距離から焼く。30%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["昼の太陽", 185, "flame"], d2: "太陽の熱で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["太陽の威圧", "自分が場にいる間、敵全体の与えるダメージが10%減る。"] });
}
export const NTSCATH_NAMES = ["キャス・パリーグ", "きゃすぱりーぐ", "キャス", "きゃす", "Cath Palug"];
export function ntsCathCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "混沌の仔猫", classId: "monster", elementId: "dark", subElementId: "creepy", hp: 520, atk: 38, spd: 46, form: "beast", species: "ntscath", skin: "#d9c8a9", hair: "#5d4037", primary: "#d9c8a9", secondary: "#23232e", accent: "#9a5cf0", s1: ["混沌の爪", 240, "dark"], d1: "混沌をまとう爪で敵1体を近距離から斬る。25%の確率で相手を呪い状態にする。", s2: ["仔猫の咆哮", 160, "creepy"], d2: "不気味な咆哮で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["混沌の吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。"] });
}
export const NTSWILD_NAMES = ["ワイルド", "わいるど", "ワイルド（七つの大罪）", "Wild"];
export function ntsWildCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "煉獄の放浪戦士", classId: "monster", elementId: "earth", subElementId: "battle", hp: 580, atk: 39, spd: 26, form: "beast", species: "ntswild", skin: "#c98a5a", hair: "#5d4037", primary: "#c98a5a", secondary: "#ffffff", accent: "#d92b3a", s1: ["煉獄の突進", 260, "battle"], d1: "巨大な牙で敵1体に近距離から突進する。30%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["兄貴の咆哮", 165, "earth"], d2: "大咆哮で敵全体を遠距離から吹き飛ばす。20%の確率で相手を混乱状態にする。", ab: ["弟探しの執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const FF14URIANGER_NAMES = ["ウリエンジェ", "うりえんじぇ", "Urianger"];
export function ff14UriangerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暁の賢人", classId: "mage", elementId: "psycho", subElementId: "light", hp: 515, atk: 37, spd: 33, form: "humanoid", species: "ff14urianger", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["星天のカード", 235, "psycho"], d1: "星天のカードで敵1体を遠距離から撃つ。25%の確率で相手を幻状態にする。", s2: ["占星の癒し", 170, "light"], d2: "占星術で味方1体のHPを回復する。", ab: ["星詠みの幻惑", "攻撃が命中したとき、25%の確率で相手を幻状態にする。"] });
}
export const FF14GRAHA_NAMES = ["グ・ラハ・ティア", "ぐらーはてぃあ", "グラハ", "ぐらー", "G'raha Tia"];
export function ff14GrahaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水晶公", classId: "hero", elementId: "light", subElementId: "brave", hp: 535, atk: 37, spd: 36, form: "humanoid", species: "ff14graha", skin: "#ffe0d0", hair: "#a83a2a", primary: "#d92b3a", secondary: "#3a3f52", accent: "#7cc7ff", s1: ["水晶の杖撃", 240, "light"], d1: "水晶の杖で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["クリスタルの光", 165, "light"], d2: "クリスタルの光で敵全体を遠距離から照らす。20%の確率で相手を幻状態にする。", ab: ["暁の絆", "味方全員が健在な間、自分の与えるダメージが1.2倍になる。"] });
}
export const FF14TATARU_NAMES = ["タタル", "たたる", "Tataru"];
export function ff14TataruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暁の事務員", classId: "priest", elementId: "lovely", subElementId: "normal", hp: 485, atk: 32, spd: 38, form: "humanoid", species: "ff14tataru", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#f06292", secondary: "#5d4037", accent: "#f4c92f", s1: ["つるはしの一撃", 215, "normal"], d1: "つるはしで敵1体を近距離から叩く。25%の確率で相手を混乱状態にする。", s2: ["暁の回復手配", 160, "lovely"], d2: "手配した物資で味方全体のHPを回復する。", ab: ["事務員の癒し", "毎ターン、味方全体のHPが最大HPの1/20回復する。"] });
}
export const FF14HILDIBRAND_NAMES = ["ヒルディブランド", "ひるでぃぶらんど", "Hildibrand"];
export function ff14HildibrandCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紳士探偵", classId: "hero", elementId: "faker", subElementId: "brave", hp: 525, atk: 36, spd: 39, form: "humanoid", species: "ff14hildibrand", skin: "#f2c79b", hair: "#6d4c41", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["紳士の拳", 235, "faker"], d1: "紳士の拳で敵1体を近距離から打つ。30%の確率で相手を混乱状態にする。", s2: ["決めポーズの輝き", 155, "brave"], d2: "決めポーズの輝きで敵全体を遠距離から惑わせる。25%の確率で相手を幻状態にする。", ab: ["紳士の急所", "クリティカル率が30%に上がる。"] });
}
export const FF14NANAMO_NAMES = ["ナナモ・ウル・ナモ", "ななもうるなも", "ナナモ", "ななも", "Nanamo Ul Namo"];
export function ff14NanamoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ウルダハの女王", classId: "priest", elementId: "lovely", subElementId: "light", hp: 490, atk: 33, spd: 30, form: "humanoid", species: "ff14nanamo", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffd7ec", secondary: "#ffffff", accent: "#f4c92f", s1: ["ウルダハの勅令", 220, "light"], d1: "女王の勅令で敵1体を遠距離から打つ。25%の確率で相手を封印状態にする。", s2: ["女王の癒し", 180, "lovely"], d2: "女王の癒しで味方1体のHPを回復する。", ab: ["女王の加護", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const FF14RAUBAHN_NAMES = ["ラウバーン", "らうばーん", "Raubahn"];
export function ff14RaubahnCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ウルダハの猛牛", classId: "knight", elementId: "battle", subElementId: "earth", hp: 570, atk: 40, spd: 29, form: "humanoid", species: "ff14raubahn", skin: "#8a5a3a", hair: "#3a3f52", primary: "#ffffff", secondary: "#f4c92f", accent: "#23232e", s1: ["猛牛の拳", 265, "battle"], d1: "猛牛の拳で敵1体を近距離から打つ。30%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["大地の雄叫び", 170, "earth"], d2: "雄叫びで敵全体を遠距離から震え上がらせる。20%の確率で相手を恐怖状態にする。", ab: ["猛牛の執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const FF14MERLWYB_NAMES = ["メルウィブ", "めるうぃぶ", "Merlwyb"];
export function ff14MerlwybCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リムサの提督", classId: "hero", elementId: "water", subElementId: "metal", hp: 545, atk: 38, spd: 35, form: "humanoid", species: "ff14merlwyb", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#23232e", secondary: "#c0c8d4", accent: "#2f7fa8", s1: ["提督の双銃", 245, "metal"], d1: "双銃で敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["海賊の砲撃", 175, "water"], d2: "艦砲射撃で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["提督の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const BATCH22_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [NTSGRIAMORE_NAMES, ntsGriamoreCard], [NTSHENDRICKSON_NAMES, ntsHendricksonCard],
  [NTSDREYFUS_NAMES, ntsDreyfusCard], [NTSHELBRAM_NAMES, ntsHelbramCard],
  [NTSZARATRAS_NAMES, ntsZaratrasCard], [NTSGERHEADE_NAMES, ntsGerheadeCard],
  [NTSMATRONA_NAMES, ntsMatronaCard], [NTSSARIEL_NAMES, ntsSarielCard],
  [NTSTARMIEL_NAMES, ntsTarmielCard], [NTSLUDOCIEL_NAMES, ntsLudocielCard],
  [NTSMAEL_NAMES, ntsMaelCard], [NTSCATH_NAMES, ntsCathCard],
  [NTSWILD_NAMES, ntsWildCard], [FF14URIANGER_NAMES, ff14UriangerCard],
  [FF14GRAHA_NAMES, ff14GrahaCard], [FF14TATARU_NAMES, ff14TataruCard],
  [FF14HILDIBRAND_NAMES, ff14HildibrandCard], [FF14NANAMO_NAMES, ff14NanamoCard],
  [FF14RAUBAHN_NAMES, ff14RaubahnCard], [FF14MERLWYB_NAMES, ff14MerlwybCard],
];
export function batch22Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH22_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
