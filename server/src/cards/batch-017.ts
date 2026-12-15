// @ts-nocheck
// 自動作品タスク バッチ17 (2026-12-11): ドラッグオン
// カードデータ（作品別ファイル。旧 generate.ts L11688-L11795）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 自動作品タスク バッチ17 (2026-12-11): ドラッグオン
// ドラグーン残り（スリー・フォウ）+ ニーアオートマタ先頭18枚。
// アダム・イヴ・リリィは既存カードと同名のため作品名つき正規名で
// 登録し、collisions.ts の候補にも追加。イヴの絵は生成できず
// 未生成（species naeve は FULL_CARD_ART なし）。Fixed SP cards
// with generated full-card dot art; HP pinned exact in
// FINAL_HP_PIN. Battle riders live in battle.tsx ogomOnHit +
// STATUS_ON_HIT; ranged / all-target marks and cooldowns live
// in game.ts.
export const DODTHREE_NAMES = ["スリー", "すりー", "スリー（ドラッグオンドラグーン）", "歌姫スリー", "Three (Drakengard)"];
export function dodThreeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人形を愛する歌姫", classId: "mage", elementId: "dark", subElementId: "creepy", hp: 520, atk: 37, spd: 34, form: "humanoid", species: "dodthree", skin: "#ffe0d0", hair: "#8a4fd9", primary: "#5e2a8a", secondary: "#23232e", accent: "#f49ac1", s1: ["スリーの大鋏", 250, "battle"], d1: "巨大な鋏で敵1体を近距離から切り裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["人形の歌", 165, "dark"], d2: "人形への歌で敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["人形への愛着", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const DODFOUR_NAMES = ["フォウ", "ふぉう", "フォウ（ドラッグオンドラグーン）", "歌姫フォウ", "Four (Drakengard)"];
export function dodFourCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妹思いの歌姫", classId: "hero", elementId: "earth", subElementId: "brave", hp: 535, atk: 38, spd: 36, form: "humanoid", species: "dodfour", skin: "#ffe0d0", hair: "#8a5a34", primary: "#2e7d32", secondary: "#ffffff", accent: "#f4c92f", s1: ["フォウの槍", 245, "battle"], d1: "槍で敵1体を近距離から貫く。25%の確率で相手のすばやさが1段階低下する。", s2: ["山の歌", 160, "earth"], d2: "山への歌で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["姉妹への執着", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const NA2B_NAMES = ["2B", "つーびー", "ツービー", "ヨルハ二号B型", "2B（ニーアオートマタ）"];
export function na2BCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヨルハ二号B型", classId: "hero", elementId: "battle", subElementId: "dark", hp: 560, atk: 40, spd: 42, form: "humanoid", species: "na2b", skin: "#ffe8dc", hair: "#f2f2f2", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["白の契約", 260, "battle"], d1: "白の契約で敵1体を近距離から斬り裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["ポッドの射撃", 170, "metal"], d2: "ポッドの射撃で敵全体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", ab: ["人類に栄光あれ", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const NA9S_NAMES = ["9S", "ないんえす", "ナインエス", "ヨルハ九号S型", "9S（ニーアオートマタ）"];
export function na9SCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヨルハ九号S型", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 510, atk: 35, spd: 40, form: "humanoid", species: "na9s", skin: "#ffe8dc", hair: "#f2f2f2", primary: "#23232e", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["9Sのハッキング", 240, "psycho"], d1: "ハッキングで敵1体を遠距離から惑わせる。30%の確率で相手を混乱状態にする。", s2: ["ポッドの支援射撃", 155, "metal"], d2: "ポッドの支援射撃で敵全体を遠距離から撃つ。25%の確率で相手を麻痺状態にする。", ab: ["9Sの好奇心", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const NAA2_NAMES = ["A2", "えーつー", "エーツー", "ヨルハA型二号", "A2（ニーアオートマタ）"];
export function naA2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヨルハA型二号", classId: "assassin", elementId: "battle", subElementId: "dark", hp: 555, atk: 40, spd: 44, form: "humanoid", species: "naa2", skin: "#ffe8dc", hair: "#f2f2f2", primary: "#23232e", secondary: "#c8ccd8", accent: "#d92b3a", s1: ["四〇式戦術刀", 265, "battle"], d1: "四〇式戦術刀で敵1体を近距離から斬り裂く。25%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["怒りの斬撃", 175, "dark"], d2: "怒りの斬撃で敵全体に近距離から斬り込む。25%の確率で相手を恐怖状態にする。", ab: ["復讐の炎", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const NAWHITE_NAMES = ["司令官ホワイト", "しれいかんほわいと", "ホワイト司令官", "司令官ホワイト（ニーアオートマタ）", "Commander White", "ヨルハ部隊司令官", "よるはぶたいしれいかん"];
export function naWhiteCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヨルハ部隊司令官", classId: "knight", elementId: "light", subElementId: "metal", hp: 545, atk: 38, spd: 33, form: "humanoid", species: "nawhite", skin: "#ffe8dc", hair: "#f6e3c0", primary: "#ffffff", secondary: "#f4c92f", accent: "#23232e", s1: ["司令官の剣", 250, "light"], d1: "司令官の剣で敵1体を近距離から斬る。25%の確率で相手を封印状態にする。", s2: ["人類会議の号令", 0, "light"], d2: "人類会議の号令で味方全体のこうげきを1段階アップさせる。", ab: ["バンカーの統率", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const NA6O_NAMES = ["オペレーター6O", "おぺれーたーろくおー", "オペレーターろくおー", "6O", "ろくおー"];
export function na6OCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "2Bのオペレーター", classId: "priest", elementId: "lovely", subElementId: "psycho", hp: 485, atk: 31, spd: 35, form: "humanoid", species: "na6o", skin: "#ffe8dc", hair: "#f6e3c0", primary: "#23232e", secondary: "#f4c92f", accent: "#f49ac1", s1: ["通信支援", 225, "psycho"], d1: "通信支援で敵1体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", s2: ["6Oの応援", 155, "lovely"], d2: "6Oの応援で味方全体のHPを回復する。", ab: ["明るい通信", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const NA21O_NAMES = ["オペレーター21O", "おぺれーたーにじゅういちおー", "オペレーターにじゅういちおー", "21O", "にじゅういちおー"];
export function na21OCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "9Sのオペレーター", classId: "priest", elementId: "psycho", subElementId: "metal", hp: 490, atk: 32, spd: 34, form: "humanoid", species: "na21o", skin: "#ffe8dc", hair: "#f6e3c0", primary: "#23232e", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["戦術通信", 230, "psycho"], d1: "戦術通信で敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["21Oの冷静な支援", 0, "psycho"], d2: "冷静な支援で味方全体のこうげきを1段階アップさせる。", ab: ["冷静な分析", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const NAADAM_NAMES = ["アダム（ニーアオートマタ）", "あだむ（にーあおーとまた）", "ニーアオートマタのアダム", "機械生命体アダム"];
export function naAdamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "機械生命体の特異点", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 565, atk: 40, spd: 36, form: "humanoid", species: "naadam", skin: "#ffe8dc", hair: "#f2f2f2", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["アダムの重力操作", 260, "dark"], d1: "重力操作で敵1体を遠距離から押し潰す。30%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["進化の渦", 175, "psycho"], d2: "進化の渦で敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["人類への興味", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const NAEVE_NAMES = ["イヴ（ニーアオートマタ）", "いゔ（にーあおーとまた）", "ニーアオートマタのイヴ", "機械生命体イヴ"];
export function naEveCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アダムの弟", classId: "hero", elementId: "dark", subElementId: "battle", hp: 550, atk: 39, spd: 38, form: "humanoid", species: "naeve", skin: "#ffe8dc", hair: "#f2f2f2", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["イヴの拳", 255, "battle"], d1: "拳で敵1体を近距離から殴り飛ばす。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["暴走の衝撃波", 170, "dark"], d2: "暴走の衝撃波で敵全体を近距離から吹き飛ばす。25%の確率で相手を恐怖状態にする。", ab: ["兄への想い", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const NAPASCAL_NAMES = ["パスカル", "ぱすかる", "パスカル（ニーアオートマタ）", "Pascal"];
export function naPascalCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "平和主義の機械生命体", classId: "priest", elementId: "leaf", subElementId: "metal", hp: 500, atk: 32, spd: 30, form: "robot", species: "napascal", skin: "#b08a4a", hair: "#b08a4a", primary: "#8a5a34", secondary: "#2e7d32", accent: "#f4c92f", s1: ["パスカルの説得", 220, "leaf"], d1: "平和への説得で敵1体を遠距離から惑わせる。30%の確率で相手を混乱状態にする。", s2: ["村の平和", 160, "leaf"], d2: "村の平和で味方全体のHPを回復する。", ab: ["平和主義", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const NADEVOLA_NAMES = ["デボル", "でぼる", "デボル（ニーアオートマタ）", "Devola", "デボル（ニーアレプリカント）", "でぼる（にーあれぷりかんと）"];
export function naDevolaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "双子のレジスタンス", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 525, atk: 36, spd: 37, form: "humanoid", species: "nadevola", skin: "#ffe8dc", hair: "#c0392b", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["デボルの剣", 245, "battle"], d1: "剣で敵1体を近距離から斬る。25%の確率で相手をやけど状態にする。", s2: ["酒場の歌", 160, "flame"], d2: "酒場の歌で敵全体を遠距離からときめかせる。25%の確率で相手を興奮状態にする。", ab: ["双子の絆", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const NAPOPOLA_NAMES = ["ポポル", "ぽぽる", "ポポル（ニーアオートマタ）", "Popola", "ポポル（ニーアレプリカント）", "ぽぽる（にーあれぷりかんと）"];
export function naPopolaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優しき双子", classId: "priest", elementId: "light", subElementId: "lovely", hp: 515, atk: 34, spd: 35, form: "humanoid", species: "napopola", skin: "#ffe8dc", hair: "#c0392b", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["ポポルの杖", 235, "light"], d1: "杖の光で敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["ポポルの子守歌", 155, "light"], d2: "子守歌で味方全体のHPを回復する。", ab: ["双子の祈り", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const NAEMIL_NAMES = ["エミール", "えみーる", "エミール（ニーアオートマタ）", "Emil", "エミール（ニーアレプリカント）", "えみーる（にーあれぷりかんと）"];
export function naEmilCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月の涙の商人", classId: "mage", elementId: "horror", subElementId: "psycho", hp: 540, atk: 38, spd: 39, form: "ghost", species: "naemil", skin: "#f2f2f2", hair: "#f2f2f2", primary: "#3a3f52", secondary: "#23232e", accent: "#7ac74f", s1: ["エミールの魔法弾", 250, "psycho"], d1: "魔法弾で敵1体を遠距離から撃つ。30%の確率で相手を幻状態にする。使用後は1ターン休む。", s2: ["エミールの行商", 160, "horror"], d2: "行商の声で敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["陽気な商人", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const NAANEMONE_NAMES = ["アネモネ", "あねもね", "アネモネ（ニーアオートマタ）", "Anemone"];
export function naAnemoneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レジスタンスのリーダー", classId: "hero", elementId: "battle", subElementId: "wind", hp: 530, atk: 37, spd: 36, form: "humanoid", species: "naanemone", skin: "#ffe8dc", hair: "#23232e", primary: "#7a8a4a", secondary: "#f2e8d0", accent: "#f4c92f", s1: ["アネモネのライフル", 245, "metal"], d1: "ライフルで敵1体を遠距離から撃つ。25%の確率で相手のすばやさが1段階低下する。", s2: ["アネモネの号令", 0, "battle"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["百年の戦い", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const NALILY_NAMES = ["リリィ（ニーアオートマタ）", "りりぃ（にーあおーとまた）", "ニーアオートマタのリリィ", "レジスタンスのリリィ"];
export function naLilyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レジスタンスの少女", classId: "hero", elementId: "wind", subElementId: "brave", hp: 495, atk: 33, spd: 38, form: "humanoid", species: "nalily", skin: "#ffe8dc", hair: "#23232e", primary: "#c8a86a", secondary: "#ffffff", accent: "#7ac74f", s1: ["リリィのライフル", 235, "metal"], d1: "ライフルで敵1体を遠距離から撃つ。20%の確率で相手をすくみ状態にする。", s2: ["リリィの突撃", 160, "wind"], d2: "突撃で敵全体に近距離から斬り込む。20%の確率で相手を恐怖状態にする。", ab: ["仲間への想い", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const NAJACKASS_NAMES = ["ジャッカス", "じゃっかす", "ジャッカス（ニーアオートマタ）", "Jackass"];
export function naJackassCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆発物好きのレジスタンス", classId: "assassin", elementId: "flame", subElementId: "faker", hp: 505, atk: 35, spd: 41, form: "humanoid", species: "najackass", skin: "#ffe8dc", hair: "#23232e", primary: "#d92b3a", secondary: "#2e7d32", accent: "#f28c28", s1: ["ジャッカスの爆弾", 250, "flame"], d1: "爆弾で敵1体を遠距離から吹き飛ばす。30%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["爆発実験", 175, "flame"], d2: "爆発実験で敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["爆発への情熱", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const NAREDGIRL_NAMES = ["赤い少女", "あかいしょうじょ", "赤い少女（ニーアオートマタ）", "Red Girl"];
export function naRedGirlCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "塔の管理者", classId: "mage", elementId: "horror", subElementId: "dark", hp: 560, atk: 39, spd: 40, form: "humanoid", species: "naredgirl", skin: "#ffe8dc", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#8a1a1a", s1: ["赤い少女の干渉", 255, "horror"], d1: "ネットワークの干渉で敵1体を遠距離から幻惑する。30%の確率で相手を幻状態にする。使用後は1ターン休む。", s2: ["ネットワークの声", 170, "dark"], d2: "ネットワークの声で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["機械生命体ネットワーク", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}
export const NAFORESTKING_NAMES = ["森の王", "もりのおう", "森の王（ニーアオートマタ）", "イマヌエル", "Forest King"];
export function naForestKingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "森の国の王", classId: "monster", elementId: "leaf", subElementId: "metal", hp: 520, atk: 34, spd: 24, form: "robot", species: "naforestking", skin: "#c8ccd8", hair: "#c8ccd8", primary: "#7ac74f", secondary: "#2e7d32", accent: "#f4c92f", s1: ["森の王の号令", 230, "leaf"], d1: "王の号令で敵1体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", s2: ["森の王の恵み", 155, "leaf"], d2: "森の恵みで味方全体のHPを回復する。", ab: ["王の威厳", "攻撃を受けたとき、20%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const NABEAUVOIR_NAMES = ["ボーヴォワール", "ぼーゔぉわーる", "ボーヴォワール（ニーアオートマタ）", "シモーヌ（ニーアオートマタ）", "Beauvoir"];
export function naBeauvoirCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歌姫の機械生命体", classId: "monster", elementId: "metal", subElementId: "horror", hp: 575, atk: 40, spd: 27, form: "robot", species: "nabeauvoir", skin: "#c8ccd8", hair: "#c8ccd8", primary: "#c8ccd8", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ボーヴォワールの腕", 265, "metal"], d1: "巨大な腕で敵1体を近距離から押し潰す。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["歌姫の絶唱", 180, "horror"], d2: "絶唱で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["美への執着", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const BATCH17_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [DODTHREE_NAMES, dodThreeCard], [DODFOUR_NAMES, dodFourCard],
  [NA2B_NAMES, na2BCard], [NA9S_NAMES, na9SCard],
  [NAA2_NAMES, naA2Card], [NAWHITE_NAMES, naWhiteCard],
  [NA6O_NAMES, na6OCard], [NA21O_NAMES, na21OCard],
  [NAADAM_NAMES, naAdamCard], [NAEVE_NAMES, naEveCard],
  [NAPASCAL_NAMES, naPascalCard], [NADEVOLA_NAMES, naDevolaCard],
  [NAPOPOLA_NAMES, naPopolaCard], [NAEMIL_NAMES, naEmilCard],
  [NAANEMONE_NAMES, naAnemoneCard], [NALILY_NAMES, naLilyCard],
  [NAJACKASS_NAMES, naJackassCard], [NAREDGIRL_NAMES, naRedGirlCard],
  [NAFORESTKING_NAMES, naForestKingCard], [NABEAUVOIR_NAMES, naBeauvoirCard],
];
export function batch17Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH17_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
