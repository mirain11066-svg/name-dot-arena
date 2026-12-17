// @ts-nocheck
// バッチ26: 今日から俺は!!残り10 + Slay the Spire先頭10
// カードデータ（作品別ファイル。旧 generate.ts L12636-L12736）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ26: 今日から俺は!!残り10 + Slay the Spire先頭10 ----
// スミスはゼルダのスミスと同名のため作品名つき正規名＋
// collisions.ts候補選択に登録（裸名・ふりがなで候補表示）。
export const KOKSAGAWA_NAMES = ["佐川直也", "さがわなおや", "サガワナオヤ", "佐川"];
export function kokSagawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三橋と伊藤の舎弟", classId: "hero", elementId: "battle", subElementId: "faker", hp: 240, atk: 33, spd: 38, form: "humanoid", species: "koksagawa", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#23232e", accent: "#f4c92f", s1: ["舎弟の突撃", 245, "battle"], d1: "舎弟の突撃で敵1体を近距離から打つ。25%の確率で相手を混乱状態にする。", s2: ["舎弟の声援", 0, "faker"], d2: "舎弟の声援で味方全体のこうげきを1段階アップさせる。", ab: ["舎弟の絆", "味方全員が健在な間、自分の与えるダメージが1.2倍になる。"] });
}
export const KOKTOMOMI_NAMES = ["川崎朋美", "かわさきともみ", "カワサキトモミ"];
export function kokTomomiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "成蘭の蹴り姫", classId: "hero", elementId: "battle", subElementId: "wind", hp: 245, atk: 35, spd: 44, form: "humanoid", species: "koktomomi", skin: "#ffe0d0", hair: "#23232e", primary: "#5d6d7e", secondary: "#ffffff", accent: "#d92b3a", s1: ["朋美の飛び蹴り", 250, "wind"], d1: "飛び蹴りで敵1体を近距離から打つ。25%の確率で相手を混乱状態にする。", s2: ["朋美の威圧", 160, "battle"], d2: "スケバンの威圧で敵全体を遠距離から怯えさせる。20%の確率で相手を恐怖状態にする。", ab: ["朋美の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const KOKAKEMI_NAMES = ["川崎明美", "かわさきあけみ", "カワサキアケミ"];
export function kokAkemiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "京子を慕うスケバン", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 250, atk: 34, spd: 39, form: "humanoid", species: "kokakemi", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#f4c92f", accent: "#f49ac1", s1: ["明美のツッコミ", 235, "battle"], d1: "鋭いツッコミで敵1体を近距離から打つ。25%の確率で相手を恐怖状態にする。", s2: ["明美の声援", 165, "lovely"], d2: "明美の声援で味方全体のHPを回復する。", ab: ["明美の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const KOKRYOKO_NAMES = ["森川涼子", "もりかわりょうこ", "モリカワリョウコ", "涼子（今日から俺は）"];
export function kokRyokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣道有段の女番長", classId: "swordsman", elementId: "battle", subElementId: "brave", hp: 275, atk: 38, spd: 40, form: "humanoid", species: "kokryoko", skin: "#ffe0d0", hair: "#6d4c41", primary: "#a9744f", secondary: "#26355e", accent: "#d92b3a", s1: ["涼子の竹刀", 265, "battle"], d1: "竹刀の一撃で敵1体を近距離から打つ。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["涼子の面打ち", 175, "brave"], d2: "面打ちの連撃で敵全体を近距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["いとこを守る心", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const KOKSATORU_NAMES = ["森川悟", "もりかわさとる", "モリカワサトル"];
export function kokSatoruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "開久の普通の生徒", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 230, atk: 30, spd: 34, form: "humanoid", species: "koksatoru", skin: "#ffe8e0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["悟の必死の拳", 220, "normal"], d1: "必死の拳で敵1体を近距離から殴る。25%の確率で相手を混乱状態にする。", s2: ["悟の必死の声援", 0, "lovely"], d2: "必死の声援で味方全体のこうげきを1段階アップさせる。", ab: ["悟の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const KOKYANAGI_NAMES = ["柳鋭次", "やなぎえいじ", "ヤナギエイジ"];
export function kokYanagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "北根壊の卑劣な頭", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 290, atk: 39, spd: 41, form: "humanoid", species: "kokyanagi", skin: "#f2c79b", hair: "#23232e", primary: "#2a4d9b", secondary: "#23232e", accent: "#d92b3a", s1: ["柳の卑劣な一撃", 265, "dark"], d1: "卑劣な一撃で敵1体を近距離から打つ。25%の確率で相手を呪い状態にする。使用後は1ターン休む。", s2: ["柳の笑顔の威圧", 180, "faker"], d2: "笑顔の威圧で敵全体を遠距離から怯えさせる。25%の確率で相手を恐怖状態にする。", ab: ["北根壊の威圧", "自分が場にいる間、敵全体の与えるダメージが10%減る。"] });
}
export const KOKOTAKE_NAMES = ["大嶽重弘", "おおたけしげひろ", "オオタケシゲヒロ"];
export function kokOtakeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鋼のボディの巨漢", classId: "knight", elementId: "battle", subElementId: "earth", hp: 310, atk: 40, spd: 28, form: "humanoid", species: "kokotake", skin: "#f2c79b", hair: "#23232e", primary: "#1a6d5a", secondary: "#23232e", accent: "#f4c92f", s1: ["大嶽の鉄拳", 270, "battle"], d1: "巨漢の鉄拳で敵1体を近距離から殴り倒す。25%の確率で相手を混乱状態にする。使用後は1ターン休む。", s2: ["大嶽の地響き", 175, "earth"], d2: "地響きの踏みつけで敵全体を近距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["鋼の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const KOKKOYAMA_NAMES = ["小山太郎", "こやまたろう", "コヤマタロウ"];
export function kokKoyamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅羽の巨漢", classId: "knight", elementId: "battle", subElementId: "normal", hp: 305, atk: 38, spd: 26, form: "humanoid", species: "kokkoyama", skin: "#f2c79b", hair: "#f2d06b", primary: "#23232e", secondary: "#23232e", accent: "#d92b3a", s1: ["小山の圧殺", 260, "battle"], d1: "巨体の圧殺で敵1体を近距離から押し潰す。25%の確率で相手を麻痺状態にする。", s2: ["小山の雄叫び", 170, "normal"], d2: "雄叫びで敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["小山の怒り", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const KOKTANAKA_NAMES = ["田中良", "たなかりょう", "タナカリョウ"];
export function kokTanakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤坂道場の門下生", classId: "hero", elementId: "brave", subElementId: "battle", hp: 245, atk: 34, spd: 36, form: "humanoid", species: "koktanaka", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#26355e", accent: "#7ac74f", s1: ["田中の合気投げ", 240, "battle"], d1: "合気道の投げで敵1体を近距離から投げ飛ばす。25%の確率で相手を麻痺状態にする。", s2: ["田中の正義の声援", 0, "brave"], d2: "正義の声援で味方全体のこうげきを1段階アップさせる。", ab: ["田中の絆", "味方全員が健在な間、自分の与えるダメージが1.2倍になる。"] });
}
export const KOKMUKUNOKI_NAMES = ["椋木先生", "むくのきせんせい", "ムクノキセンセイ", "椋木"];
export function kokMukunokiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "調子のいい担任", classId: "mage", elementId: "faker", subElementId: "lovely", hp: 240, atk: 32, spd: 35, form: "humanoid", species: "kokmukunoki", skin: "#f2c79b", hair: "#23232e", primary: "#5d6d7e", secondary: "#ffffff", accent: "#f4c92f", s1: ["椋木の熱血指導", 230, "faker"], d1: "熱血指導の説教で敵1体を遠距離から圧倒する。25%の確率で相手を混乱状態にする。", s2: ["椋木の号令", 0, "lovely"], d2: "担任の号令で味方全体のこうげきを1段階アップさせる。", ab: ["椋木の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const STSIRONCLAD_NAMES = ["アイアンクラッド", "あいあんくらっど", "Ironclad"];
export function stsIroncladCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "燃える血の戦士", classId: "knight", elementId: "flame", subElementId: "metal", hp: 300, atk: 40, spd: 30, form: "humanoid", species: "stsironclad", skin: "#8a5a3a", hair: "#23232e", primary: "#6d4c41", secondary: "#d92b3a", accent: "#e07b2a", s1: ["鉄血のストライク", 255, "metal"], d1: "大剣のストライクで敵1体を近距離から斬る。25%の確率で相手をやけど状態にする。", s2: ["旋風刃", 175, "flame"], d2: "旋風の刃で敵全体を近距離から薙ぐ。20%の確率で相手をやけど状態にする。", ab: ["燃える血", "攻撃で与えたダメージの25%だけ自分のHPが回復する。"] });
}
export const STSSILENT_NAMES = ["サイレント", "さいれんと", "Silent"];
export function stsSilentCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霧の狩人", classId: "assassin", elementId: "creepy", subElementId: "wind", hp: 250, atk: 37, spd: 47, form: "humanoid", species: "stssilent", skin: "#ffe0d0", hair: "#1a6d5a", primary: "#1a6d5a", secondary: "#23232e", accent: "#7ac74f", s1: ["ニュートラライズ", 250, "creepy"], d1: "毒の短剣で敵1体を近距離から斬る。25%の確率で相手を毒状態にする。", s2: ["霧の毒", 165, "creepy"], d2: "毒の霧で敵全体を遠距離から包む。20%の確率で相手を毒状態にする。", ab: ["サイレントの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const STSDEFECT_NAMES = ["ディフェクト", "でぃふぇくと", "Defect"];
export function stsDefectCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "壊れた自動人形", classId: "mage", elementId: "thunder", subElementId: "metal", hp: 270, atk: 36, spd: 34, form: "humanoid", species: "stsdefect", skin: "#a9744f", hair: "#f4c92f", primary: "#26355e", secondary: "#a9744f", accent: "#7cc7ff", s1: ["雷のザップ", 240, "thunder"], d1: "雷のオーブで敵1体を遠距離から打つ。25%の確率で相手を麻痺状態にする。", s2: ["オーブバラージ", 170, "thunder"], d2: "オーブの連射で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["オーブの加護", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const STSWATCHER_NAMES = ["ウォッチャー", "うぉっちゃー", "Watcher"];
export function stsWatcherCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "憤怒と平静の僧", classId: "swordsman", elementId: "light", subElementId: "dark", hp: 275, atk: 39, spd: 42, form: "humanoid", species: "stswatcher", skin: "#7cc7ff", hair: "#26355e", primary: "#5e2a8a", secondary: "#f4c92f", accent: "#e07b2a", s1: ["憤怒の連打", 265, "light"], d1: "憤怒の杖の連打で敵1体を近距離から打つ。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["平静の瞑想", 165, "light"], d2: "平静の瞑想で味方全体のHPを回復する。", ab: ["ウォッチャーの急所", "クリティカル率が30%に上がる。"] });
}
export const STSNEOW_NAMES = ["ネオー", "ねおー", "Neow"];
export function stsNeowCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蘇生の母", classId: "priest", elementId: "water", subElementId: "light", hp: 320, atk: 35, spd: 24, form: "beast", species: "stsneow", skin: "#7cc7ff", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#7ac74f", accent: "#f4c92f", s1: ["ネオーの祝福", 180, "light"], d1: "蘇生の祝福で味方全体のHPを回復する。", s2: ["ネオーの波動", 250, "water"], d2: "古代の波動で敵1体を遠距離から打つ。25%の確率で相手を幻状態にする。", ab: ["ネオーの癒し", "毎ターン、味方全体のHPが最大HPの1/20回復する。"] });
}
export const STSMERCHANT_NAMES = ["商人（Slay the Spire）", "しょうにん（Slay the Spire）", "尖塔の商人", "Merchant"];
export function stsMerchantCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "尖塔の商人", classId: "mage", elementId: "faker", subElementId: "metal", hp: 255, atk: 33, spd: 36, form: "humanoid", species: "stsmerchant", skin: "#e07b2a", hair: "#23232e", primary: "#23232e", secondary: "#e07b2a", accent: "#f4c92f", s1: ["商人の品揃え", 170, "metal"], d1: "商品の雨で敵全体を遠距離から打つ。25%の確率で相手を混乱状態にする。", s2: ["高額な一品", 245, "faker"], d2: "高額な一品で敵1体を遠距離から打つ。25%の確率で相手を混乱状態にする。", ab: ["尖塔商人の身捌き", "25%の確率で攻撃を回避する。戦闘開始時、相手は2ターンの間アイテムを使えない。"] });
}
export const STSSMITH_NAMES = ["スミス（Slay the Spire）", "すみす（Slay the Spire）", "尖塔のスミス", "Smith"];
export function stsSmithCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "焚き火の鍛冶", classId: "knight", elementId: "metal", subElementId: "flame", hp: 265, atk: 36, spd: 28, form: "humanoid", species: "stssmith", skin: "#f2c79b", hair: "#6d4c41", primary: "#6d4c41", secondary: "#23232e", accent: "#e07b2a", s1: ["鍛冶の一撃", 250, "metal"], d1: "鍛冶ハンマーで敵1体を近距離から打つ。25%の確率で相手をやけど状態にする。", s2: ["強化の火花", 0, "flame"], d2: "武器を鍛え直し、味方全体のこうげきを1段階アップさせる。", ab: ["鍛冶の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const STSCULTIST_NAMES = ["狂信者", "きょうしんじゃ", "キョウシンジャ", "Cultist"];
export function stsCultistCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "尖塔の狂信者", classId: "mage", elementId: "dark", subElementId: "horror", hp: 240, atk: 35, spd: 38, form: "humanoid", species: "stscultist", skin: "#7cc7ff", hair: "#7cc7ff", primary: "#23232e", secondary: "#5e2a8a", accent: "#d92b3a", s1: ["儀式の短剣", 240, "dark"], d1: "儀式の短剣で敵1体を近距離から斬る。25%の確率で相手を呪い状態にする。", s2: ["狂信の詠唱", 0, "horror"], d2: "狂信の詠唱で味方全体のこうげきを1段階アップさせる。", ab: ["狂信の呪い", "攻撃が命中したとき、25%の確率で相手を呪い状態にする。"] });
}
export const STSREAPER_NAMES = ["リーパー", "りーぱー", "Reaper"];
export function stsReaperCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魂を刈る者", classId: "assassin", elementId: "horror", subElementId: "dark", hp: 285, atk: 39, spd: 37, form: "humanoid", species: "stsreaper", skin: "#e8ecf2", hair: "#23232e", primary: "#23232e", secondary: "#1a6d5a", accent: "#7ac74f", s1: ["魂刈りの鎌", 265, "horror"], d1: "大鎌で敵1体を近距離から刈る。25%の確率で相手を呪い状態にする。使用後は1ターン休む。", s2: ["魂の霧", 175, "dark"], d2: "魂の霧で敵全体を遠距離から包む。20%の確率で相手を恐怖状態にする。", ab: ["刈り取った魂", "攻撃で与えたダメージの25%だけ自分のHPが回復する。"] });
}
export const STSSENTRY_NAMES = ["セントリー", "せんとりー", "Sentry"];
export function stsSentryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真鍮の番人", classId: "knight", elementId: "metal", subElementId: "earth", hp: 300, atk: 37, spd: 26, form: "humanoid", species: "stssentry", skin: "#f4c92f", hair: "#a9744f", primary: "#a9744f", secondary: "#26355e", accent: "#7cc7ff", s1: ["セントリーの重撃", 255, "metal"], d1: "真鍮の腕の重撃で敵1体を近距離から打つ。25%の確率で相手を麻痺状態にする。", s2: ["セントリーの砲撃", 170, "flame"], d2: "エネルギー砲で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["セントリーの装甲", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const BATCH26_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [KOKSAGAWA_NAMES, kokSagawaCard], [KOKTOMOMI_NAMES, kokTomomiCard],
  [KOKAKEMI_NAMES, kokAkemiCard], [KOKRYOKO_NAMES, kokRyokoCard],
  [KOKSATORU_NAMES, kokSatoruCard], [KOKYANAGI_NAMES, kokYanagiCard],
  [KOKOTAKE_NAMES, kokOtakeCard], [KOKKOYAMA_NAMES, kokKoyamaCard],
  [KOKTANAKA_NAMES, kokTanakaCard], [KOKMUKUNOKI_NAMES, kokMukunokiCard],
  [STSIRONCLAD_NAMES, stsIroncladCard], [STSSILENT_NAMES, stsSilentCard],
  [STSDEFECT_NAMES, stsDefectCard], [STSWATCHER_NAMES, stsWatcherCard],
  [STSNEOW_NAMES, stsNeowCard], [STSMERCHANT_NAMES, stsMerchantCard],
  [STSSMITH_NAMES, stsSmithCard], [STSCULTIST_NAMES, stsCultistCard],
  [STSREAPER_NAMES, stsReaperCard], [STSSENTRY_NAMES, stsSentryCard],
];
export function batch26Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH26_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
