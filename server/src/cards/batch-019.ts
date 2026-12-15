// @ts-nocheck
// 自動作品タスク バッチ19 (2026-12-11): ニーア
// カードデータ（作品別ファイル。旧 generate.ts L11906-L12015）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 自動作品タスク バッチ19 (2026-12-11): ニーア
// リィンカーネーション残り + 刃牙先頭。フリアエは
// ドラッグオンドラグーン、ハルアはレプリカントで
// 追加済みのため重複扱いで繰り上げ（範馬ジャック・
// 範馬勇一郎）。同名衝突（ノエル・フィオ・リオン・
// マリー）は作品名つき正規名で登録し collisions.ts
// の候補にも追加。Fixed SP cards with generated
// full-card dot art; HP pinned exact in FINAL_HP_PIN.
// Battle riders live in battle.tsx ogomOnHit +
// STATUS_ON_HIT; ranged / all-target marks and
// cooldowns live in game.ts.
export const NRBLACKGIRL_NAMES = ["黒い少女", "くろいしょうじょ", "クロイショウジョ", "黒い少女（ニーアリィンカーネーション）"];
export function nrBlackGirlCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "檻の黒い少女", classId: "mage", elementId: "dark", subElementId: "creepy", hp: 550, atk: 38, spd: 36, form: "humanoid", species: "nrblackgirl", skin: "#ffe8dc", hair: "#1a1a24", primary: "#23232e", secondary: "#3a3f52", accent: "#d92b3a", s1: ["黒い少女の剣", 255, "dark"], d1: "黒い剣で敵1体を近距離から斬る。30%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["闇の檻", 170, "dark"], d2: "闇の檻で敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["黒の檻", "攻撃を受けたとき、25%の確率で攻撃した相手を幻状態にする。"] });
}
export const NRDOLL_NAMES = ["機械人形", "きかいにんぎょう", "キカイニンギョウ", "機械人形の少女", "きかいにんぎょうのしょうじょ"];
export function nrDollCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "機械人形の少女", classId: "assassin", elementId: "metal", subElementId: "creepy", hp: 520, atk: 36, spd: 38, form: "robot", species: "nrdoll", skin: "#ffe8dc", hair: "#c8ccd8", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["機械人形の刀", 245, "metal"], d1: "刀で敵1体を近距離から斬る。25%の確率で相手を麻痺状態にする。", s2: ["人形の糸", 165, "psycho"], d2: "人形の糸で敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["機械の心", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const NRDIMOS_NAMES = ["ディミス", "でぃみす", "ディミス（ニーアリィンカーネーション）", "Dimos"];
export function nrDimosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "包帯の銃手", classId: "assassin", elementId: "battle", subElementId: "dark", hp: 535, atk: 38, spd: 37, form: "humanoid", species: "nrdimos", skin: "#ffe8dc", hair: "#3a3f52", primary: "#5a4a3a", secondary: "#23232e", accent: "#2e7d32", s1: ["ディミスの銃撃", 250, "metal"], d1: "銃撃で敵1体を遠距離から撃つ。25%の確率で相手をすくみ状態にする。", s2: ["包帯の煙幕", 160, "dark"], d2: "煙幕で敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["亡霊の銃手", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const NRAKEHA_NAMES = ["アケハ", "あけは", "アケハ（ニーアリィンカーネーション）", "Akeha"];
export function nrAkehaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "静かな怒り、咲き誇る花", classId: "assassin", elementId: "battle", subElementId: "dark", hp: 555, atk: 40, spd: 44, form: "humanoid", species: "nrakeha", skin: "#ffe8dc", hair: "#8a8a95", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["アケハの居合", 265, "battle"], d1: "居合で敵1体を近距離から斬り裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["咲き誇る花", 175, "lovely"], d2: "花の舞で敵全体に近距離から斬り込む。25%の確率で相手を興奮状態にする。", ab: ["暗殺者の当主", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const NRARGO_NAMES = ["アルゴー", "あるごー", "アルゴー（ニーアリィンカーネーション）", "Argo"];
export function nrArgoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冒険者", classId: "hero", elementId: "battle", subElementId: "earth", hp: 575, atk: 40, spd: 28, form: "humanoid", species: "nrargo", skin: "#f2c79b", hair: "#5a3a22", primary: "#7a5a3a", secondary: "#3a3f52", accent: "#f28c28", s1: ["アルゴーの大斧", 270, "battle"], d1: "大斧で敵1体を近距離から叩き割る。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["大地割り", 170, "earth"], d2: "大地割りで敵全体を近距離から震わせる。20%の確率で相手を麻痺状態にする。", ab: ["冒険者の意地", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const NRLARS_NAMES = ["ラルス", "らるす", "ラルス（ニーアリィンカーネーション）", "Lars"];
export function nrLarsCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王子", classId: "hero", elementId: "brave", subElementId: "battle", hp: 515, atk: 36, spd: 38, form: "humanoid", species: "nrlars", skin: "#ffe8dc", hair: "#e8e8e8", primary: "#23232e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ラルスの剣", 240, "battle"], d1: "剣で敵1体を近距離から斬る。25%の確率で相手のすばやさが1段階低下する。", s2: ["王子の号令", 0, "brave"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["王子の覚悟", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const NRGRIFF_NAMES = ["グリフ", "ぐりふ", "グリフ（ニーアリィンカーネーション）", "Griff"];
export function nrGriffCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "機械の隊長", classId: "knight", elementId: "metal", subElementId: "brave", hp: 540, atk: 37, spd: 34, form: "humanoid", species: "nrgriff", skin: "#ffe8dc", hair: "#f6e3c0", primary: "#23232e", secondary: "#3a3f52", accent: "#f4c92f", s1: ["グリフの剣", 245, "metal"], d1: "剣で敵1体を近距離から斬る。25%の確率で相手を封印状態にする。", s2: ["隊長の号令", 0, "metal"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["隊長の統率", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const NRNOELLE_NAMES = ["ノエル（ニーアリィンカーネーション）", "のえる（にーありぃんかーねーしょん）", "ニーアリィンカーネーションのノエル"];
export function nrNoelleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒花の少女", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 510, atk: 35, spd: 39, form: "humanoid", species: "nrnoelle", skin: "#ffe8dc", hair: "#f2f2f2", primary: "#23232e", secondary: "#3a3f52", accent: "#d92b3a", s1: ["ノエルの槍", 240, "dark"], d1: "槍で敵1体を近距離から貫く。25%の確率で相手を恐怖状態にする。", s2: ["黒い花", 165, "dark"], d2: "黒い花の香りで敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["黒花の少女", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const NRFIO_NAMES = ["フィオ（ニーアリィンカーネーション）", "ふぃお（にーありぃんかーねーしょん）", "ニーアリィンカーネーションのフィオ"];
export function nrFioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "光の少女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 500, atk: 33, spd: 36, form: "humanoid", species: "nrfio", skin: "#ffe8dc", hair: "#f6e3c0", primary: "#ffffff", secondary: "#23232e", accent: "#f49ac1", s1: ["フィオの光", 230, "light"], d1: "光で敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["フィオの祈り", 155, "light"], d2: "祈りで味方全体のHPを回復する。", ab: ["光の少女", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const NRLEVANIA_NAMES = ["レヴァニア", "れゔぁにあ", "レヴァニア（ニーアリィンカーネーション）", "Levania"];
export function nrLevaniaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒い怪物", classId: "monster", elementId: "horror", subElementId: "dark", hp: 585, atk: 40, spd: 33, form: "beast", species: "nrlevania", skin: "#23232e", hair: "#23232e", primary: "#1a1a24", secondary: "#3a3f52", accent: "#7cc7ff", s1: ["レヴァニアの爪", 275, "horror"], d1: "爪で敵1体を近距離から引き裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["黒い咆哮", 180, "dark"], d2: "咆哮で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["黒い怪物", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const NRSARYU_NAMES = ["サリュ", "さりゅ", "サリュ（ニーアリィンカーネーション）", "Saryu"];
export function nrSaryuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔女", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 505, atk: 35, spd: 37, form: "humanoid", species: "nrsaryu", skin: "#ffe8dc", hair: "#b8c8d8", primary: "#ffffff", secondary: "#c8c8e8", accent: "#7cc7ff", s1: ["サリュの魔法", 240, "psycho"], d1: "魔法で敵1体を遠距離から惑わせる。30%の確率で相手を混乱状態にする。", s2: ["風の魔法陣", 165, "wind"], d2: "風の魔法陣で敵全体を遠距離から吹き飛ばす。25%の確率で相手のすばやさが1段階低下する。", ab: ["魔女の直感", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const NRYUDIL_NAMES = ["ユディル", "ゆでぃる", "ユディル（ニーアリィンカーネーション）", "Yudil"];
export function nrYudilCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "篡奪者", classId: "hero", elementId: "dark", subElementId: "psycho", hp: 545, atk: 39, spd: 36, form: "humanoid", species: "nryudil", skin: "#ffe8dc", hair: "#23232e", primary: "#23232e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ユディルの曲刀", 255, "dark"], d1: "曲刀で敵1体を近距離から斬る。25%の確率で相手を呪い状態にする。", s2: ["王位篡奪", 170, "psycho"], d2: "篡奪の言葉で敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["篡奪者の野心", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const NRRION_NAMES = ["リオン（ニーアリィンカーネーション）", "りおん（にーありぃんかーねーしょん）", "ニーアリィンカーネーションのリオン"];
export function nrRionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "放浪者", classId: "hero", elementId: "wind", subElementId: "brave", hp: 520, atk: 36, spd: 40, form: "humanoid", species: "nrrion", skin: "#ffe8dc", hair: "#f2f2f2", primary: "#23232e", secondary: "#3a3f52", accent: "#7ac74f", s1: ["リオンの杖", 240, "wind"], d1: "杖で敵1体を遠距離から打つ。25%の確率で相手のすばやさが1段階低下する。", s2: ["放浪の風", 160, "wind"], d2: "放浪の風で敵全体を遠距離からときめかせる。20%の確率で相手を興奮状態にする。", ab: ["放浪者の風", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const NR063Y_NAMES = ["063y", "063Y", "ぜろろくさんわい", "ゼロロクサンワイ", "063y（ニーアリィンカーネーション）"];
export function nr063yCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "囚人", classId: "monster", elementId: "metal", subElementId: "battle", hp: 560, atk: 39, spd: 30, form: "robot", species: "nr063y", skin: "#8a5a3a", hair: "#8a5a3a", primary: "#ffffff", secondary: "#c8ccd8", accent: "#f4c92f", s1: ["063yの大剣", 265, "metal"], d1: "大剣で敵1体を近距離から叩き割る。25%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["囚人の咆哮", 170, "battle"], d2: "咆哮で敵全体を近距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["不屈の囚人", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const NR10H_NAMES = ["10H", "10h", "てんえいち", "テンエイチ", "ヨルハ十号H型", "よるはじゅうごうえいちがた", "10H（ニーアリィンカーネーション）"];
export function nr10HCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヨルハ十号H型", classId: "priest", elementId: "light", subElementId: "metal", hp: 515, atk: 34, spd: 38, form: "humanoid", species: "nr10h", skin: "#ffe8dc", hair: "#f2f2f2", primary: "#23232e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["10Hの剣", 235, "metal"], d1: "剣で敵1体を近距離から斬る。20%の確率で相手をすくみ状態にする。", s2: ["ヒーラーの祈り", 160, "light"], d2: "祈りで味方全体のHPを回復する。", ab: ["月の守護者", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const NRMARIE_NAMES = ["マリー（ニーアリィンカーネーション）", "まりー（にーありぃんかーねーしょん）", "ニーアリィンカーネーションのマリー"];
export function nrMarieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歌姫", classId: "priest", elementId: "lovely", subElementId: "light", hp: 495, atk: 32, spd: 37, form: "humanoid", species: "nrmarie", skin: "#ffe8dc", hair: "#f6e3c0", primary: "#23232e", secondary: "#f4c92f", accent: "#7ac74f", s1: ["マリーの歌声", 225, "lovely"], d1: "歌声で敵1体を遠距離からときめかせる。30%の確率で相手を興奮状態にする。", s2: ["誓いの歌", 155, "lovely"], d2: "誓いの歌で味方全体のHPを回復する。", ab: ["歌姫の誓い", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const BKBAKI_NAMES = ["範馬刃牙", "はんまばき", "ハンマバキ", "刃牙", "ばき", "バキ", "Baki Hanma"];
export function bkBakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地上最強を目指す少年", classId: "hero", elementId: "battle", subElementId: "brave", hp: 565, atk: 40, spd: 45, form: "humanoid", species: "bkbaki", skin: "#f2c79b", hair: "#7a2a1a", primary: "#d92b3a", secondary: "#ffffff", accent: "#23232e", s1: ["刃牙の正拳", 260, "battle"], d1: "正拳で敵1体を近距離から殴り飛ばす。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["鬼の血", 175, "dark"], d2: "鬼の血の圧で敵全体を近距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["範馬の血", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const BKYUJIRO_NAMES = ["範馬勇次郎", "はんまゆうじろう", "ハンマユウジロウ", "勇次郎", "ゆうじろう", "Yujiro Hanma"];
export function bkYujiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地上最強の生物", classId: "monster", elementId: "battle", subElementId: "horror", hp: 590, atk: 40, spd: 38, form: "humanoid", species: "bkyujiro", skin: "#f2c79b", hair: "#8a1a1a", primary: "#23232e", secondary: "#3a3f52", accent: "#d92b3a", s1: ["勇次郎の拳", 280, "battle"], d1: "拳で敵1体を近距離から殴り潰す。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["鬼の背中", 185, "horror"], d2: "鬼の背中の圧で敵全体を近距離から震え上がらせる。30%の確率で相手を恐怖状態にする。", ab: ["地上最強", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const BKJACK_NAMES = ["範馬ジャック", "はんまじゃっく", "ハンマジャック", "ジャック・ハンマ", "Jack Hanma"];
export function bkJackCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "噛道", classId: "hero", elementId: "battle", subElementId: "dark", hp: 560, atk: 39, spd: 34, form: "humanoid", species: "bkjack", skin: "#ffe8dc", hair: "#f6c945", primary: "#23232e", secondary: "#3a3f52", accent: "#f4c92f", s1: ["ジャックの噛みつき", 255, "battle"], d1: "噛みつきで敵1体を近距離から食いちぎる。25%の確率で相手を毒状態にする。", s2: ["マキシマム", 170, "battle"], d2: "マキシマムの連撃で敵全体に近距離から殴り込む。25%の確率で相手をすくみ状態にする。", ab: ["骨延長", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const BKYUICHIRO_NAMES = ["範馬勇一郎", "はんまゆういちろう", "ハンマユウイチロウ", "勇一郎", "ゆういちろう", "Yuichiro Hanma"];
export function bkYuichiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "範馬の始祖", classId: "hero", elementId: "battle", subElementId: "earth", hp: 580, atk: 40, spd: 32, form: "humanoid", species: "bkyuichiro", skin: "#f2c79b", hair: "#23232e", primary: "#2e4a2e", secondary: "#3a3f52", accent: "#f28c28", s1: ["勇一郎の拳", 270, "battle"], d1: "拳で敵1体を近距離から殴り飛ばす。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["範馬の威圧", 175, "horror"], d2: "威圧で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["範馬の始祖", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const BATCH19_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [NRBLACKGIRL_NAMES, nrBlackGirlCard], [NRDOLL_NAMES, nrDollCard],
  [NRDIMOS_NAMES, nrDimosCard], [NRAKEHA_NAMES, nrAkehaCard],
  [NRARGO_NAMES, nrArgoCard], [NRLARS_NAMES, nrLarsCard],
  [NRGRIFF_NAMES, nrGriffCard], [NRNOELLE_NAMES, nrNoelleCard],
  [NRFIO_NAMES, nrFioCard], [NRLEVANIA_NAMES, nrLevaniaCard],
  [NRSARYU_NAMES, nrSaryuCard], [NRYUDIL_NAMES, nrYudilCard],
  [NRRION_NAMES, nrRionCard], [NR063Y_NAMES, nr063yCard],
  [NR10H_NAMES, nr10HCard], [NRMARIE_NAMES, nrMarieCard],
  [BKBAKI_NAMES, bkBakiCard], [BKYUJIRO_NAMES, bkYujiroCard],
  [BKJACK_NAMES, bkJackCard], [BKYUICHIRO_NAMES, bkYuichiroCard],
];
export function batch19Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH19_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
