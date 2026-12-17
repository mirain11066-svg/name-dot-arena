// @ts-nocheck
// ドラゴンクエスト（追加）
// カードデータ（作品別ファイル。旧 generate.ts L27991-L28409）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ドラゴンクエスト（追加） -----------------------------------------------
// 92 more fixed SP cards; with the 8 above the series totals 100.
export const HARGON_NAMES = ["ハーゴン", "Hargon"];
export function hargonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大神官", classId: "mage", elementId: "dark", subElementId: "flame", hp: 175, atk: 34, spd: 24, form: "humanoid", species: "hargon", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["イオナズン", 260, "light"], s2: ["メラゾーマ", 250, "flame"] });
}
export const SIDOH_NAMES = ["シドー", "Sidoh"];
export function sidohCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハーゴンが呼んだ破壊神", classId: "monster", elementId: "horror", subElementId: "dragon", hp: 330, atk: 50, spd: 30, form: "beast", species: "sidoh", skin: "#ffe0d0", hair: "#3a2a6e", primary: "#3a2a6e", secondary: "#ffffff", accent: "#3a2a6e", s1: ["痛恨の一撃", 220, "battle"], s2: ["はげしいほのお", 130, "flame"], d1: "痛恨の一撃で敵1体を打つ。30%の確率で威力が1.5倍になる。", d2: "はげしいほのおで敵全体を遠距離から焼く。", ab: ["破壊神の降臨", "戦闘開始時にスクルトを使い、3ターンの間ぼうぎょが上がって受けるダメージを20%減らす。HPが最大HPの1/4以下になったとき、ベホマで1回だけ最大HPの1/2回復する。"] });
}
export const DEATHMORE_NAMES = ["デスタムーア", "Deathmore"];
export function deathmoreCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夢魔", classId: "monster", elementId: "dark", subElementId: "faker", hp: 190, atk: 36, spd: 26, form: "humanoid", species: "deathmore", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["夢の世界", 260, "faker"], s2: ["メラゾーマ", 250, "flame"] });
}
export const MUDO_NAMES = ["ムドー", "Mudo"];
export function mudoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夢の支配者", classId: "monster", elementId: "dark", subElementId: "faker", hp: 180, atk: 33, spd: 25, form: "humanoid", species: "mudo", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["あやしいひとみ", 240, "faker"], s2: ["バギクロス", 250, "wind"] });
}
export const DHOULMAGUS_NAMES = ["ドルマゲス", "Dhoulmagus"];
export function dhoulmagusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "道化師", classId: "mage", elementId: "dark", subElementId: "faker", hp: 175, atk: 33, spd: 30, form: "humanoid", species: "dhoulmagus", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["道化の舞", 250, "faker"], s2: ["ドルマドン", 270, "dark"] });
}
export const RHAPTHORNE_NAMES = ["ラプソーン", "Rhapthorne"];
export function rhapthorneCard(name: string): GeneratedCard {
  return { ...extraFixedCard(name, { epithet: "暗黒の魔人", classId: "monster", elementId: "dark", subElementId: "faker", hp: 780, atk: 45, spd: 30, form: "beast", species: "rhapthorne", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["メラゾーマ", 260, "flame"], s2: ["イオナズン", 130, "dark"], d1: "巨大な火球で敵1体を遠距離から焼く。クールタイム2。", d2: "暗黒の爆発で敵全体を遠距離から攻撃する。", ab: ["精神侵食", "わざを使うたび、20%の確率で相手を混乱状態にする。第3の技「痛恨の一撃」も持つ。"] }), rarity: "splr" };
}
export const ORGODEMIR_NAMES = ["オルゴ・デミーラ", "Orgodemir"];
export function orgodemirCard(name: string): GeneratedCard {
  return { ...extraFixedCard(name, { epithet: "万物の王", classId: "monster", elementId: "dark", subElementId: "dragon", hp: 330, atk: 40, spd: 25, form: "humanoid", species: "orgodemir", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["しゃくねつ", 120, "flame"], s2: ["シッポを振り回す", 220, "battle"], d1: "しゃくねつの炎で敵全体を遠距離から焼く。", d2: "長いシッポを振り回して敵1体を打つ。", ab: ["魔王の降臨", "混乱・封印・幻・麻痺を受けない。HPが0になると第2形態に変身して復活する。"] }), rarity: "splr" };
}
export const MILDRATH_NAMES = ["ミルドラース", "Mildrath"];
export function mildrathCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大魔王", classId: "monster", elementId: "dark", subElementId: "flame", hp: 195, atk: 37, spd: 23, form: "humanoid", species: "mildrath", skin: "#ffe0d0", hair: "#3a2a6e", primary: "#3a2a6e", secondary: "#ffffff", accent: "#3a2a6e", s1: ["メラガイアー", 280, "flame"], s2: ["灼熱の炎", 260, "flame"] });
}
export const DARKDRIUM_NAMES = ["ダークドレアム", "Darkdrium"];
export function darkdriumCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大魔王を超える悪魔", classId: "monster", elementId: "dark", subElementId: "battle", hp: 350, atk: 50, spd: 45, form: "humanoid", species: "darkdrium", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["目にも留まらぬ早業", 150, "battle"], s2: ["はげしいほのお", 120, "flame"], d1: "目にも留まらぬ早業で敵1体を2回連続で攻撃する。クールタイム2。", d2: "はげしいほのおで敵全体を遠距離から焼く。", ab: ["魔王を超える者", "状態異常を受けない。ターン終了時に20%の確率でバイキルトを使い、こうげき段階が1上がる。"] });
}
export const GRACOS_NAMES = ["グラコス", "Gracos"];
export function gracosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海の魔王", classId: "monster", elementId: "water", subElementId: "dark", hp: 185, atk: 34, spd: 22, form: "beast", species: "gracos", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["津波", 260, "water"], s2: ["マヒャデドス", 250, "ice"] });
}
export const JAMI_NAMES = ["ジャミ", "Jami"];
export function jamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔族の将", classId: "monster", elementId: "dark", subElementId: "flame", hp: 175, atk: 32, spd: 27, form: "humanoid", species: "jami", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["メラゾーマ", 250, "flame"], s2: ["魔族の剣", 240, "battle"] });
}
export const GONZ_NAMES = ["ゴンズ", "Gonz"];
export function gonzCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "獣の将", classId: "monster", elementId: "battle", subElementId: "earth", hp: 185, atk: 34, spd: 24, form: "beast", species: "gonz", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["地割れ", 250, "earth"], s2: ["猛撃", 240, "battle"] });
}
export const GEMA_NAMES = ["ゲマ", "Gema"];
export function gemaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔族の参謀", classId: "monster", elementId: "dark", subElementId: "flame", hp: 170, atk: 31, spd: 26, form: "humanoid", species: "gema", skin: "#ffe0d0", hair: "#3a2a6e", primary: "#3a2a6e", secondary: "#ffffff", accent: "#3a2a6e", s1: ["メラゾーマ", 260, "flame"], s2: ["あんこくの魔炎", 250, "dark"] });
}
export const IBUL_NAMES = ["イブール", "Ibul"];
export function ibulCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大神官", classId: "mage", elementId: "dark", subElementId: "light", hp: 172, atk: 32, spd: 24, form: "humanoid", species: "ibul", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["邪教の祈り", 250, "dark"], s2: ["ベギラゴン", 240, "flame"] });
}
export const MARCELLO_NAMES = ["マルチェロ", "Marcello"];
export function marcelloCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神殿騎士団長", classId: "swordsman", elementId: "dark", subElementId: "light", hp: 175, atk: 33, spd: 28, form: "humanoid", species: "marcello", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["聖騎士の剣", 250, "battle"], s2: ["ザラキーマ", 260, "dark"] });
}
export const LEOPOLD_NAMES = ["レオパルド", "Leopold"];
export function leopoldCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔犬", classId: "monster", elementId: "dark", subElementId: "battle", hp: 160, atk: 31, spd: 30, form: "beast", species: "leopold", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["魔犬の牙", 250, "dark"], s2: ["闇のブレス", 240, "dark"] });
}
export const ERGIOS_NAMES = ["エルギオス", "Ergios"];
export function ergiosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "堕天使", classId: "monster", elementId: "dark", subElementId: "light", hp: 185, atk: 35, spd: 27, form: "humanoid", species: "ergios", skin: "#ffe0d0", hair: "#2a2018", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["堕天の翼", 260, "dark"], s2: ["ギラグレイド", 270, "flame"] });
}
export const GREIG_NAMES = ["グレイグ", "Greig"];
export function greigCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "デルカダール最強の騎士", classId: "swordsman", elementId: "battle", subElementId: "light", hp: 185, atk: 35, spd: 24, form: "humanoid", species: "dqgreig", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3a4a8a", secondary: "#ffffff", accent: "#3a4a8a", s1: ["仁王斬り", 260, "battle"], s2: ["パラディンガード", 230, "light"] });
}
export const CAMUS_NAMES = ["カミュ", "Camus"];
export function camusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勇者の相棒", classId: "hero", elementId: "faker", subElementId: "battle", hp: 325, atk: 34, spd: 44, form: "humanoid", species: "camus", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["ヒュプノスハント", 150, "battle"], s2: ["スリープダガー", 160, "faker"], d1: "敵1体を狩る。相手がねむけか混乱状態のとき、威力が2倍になる。", d2: "眠りの短剣で敵1体を刺す。50%の確率でねむけ状態にする。", ab: ["ぬすむ", "わざを当てるたび、20%の確率で相手のバフ（能力の段階アップ）を1つ奪って、自分にかける。"] });
}
// ベロニカ (fixed SP, player spec 2026-12-10 —
// supersedes the older 賢者の末裔 def): epithet
// 導かれし魔法使い, サイコ/ファイア, HP 320, こうげき
// 30, すばやさ 30. Ability やまびこの心得: her ranged
// skills echo — 15% of the time the same skill fires
// again (battle.tsx's veronicaEchoLift). メラガイアー
// (ファイア, ranged, single, 220) burns at 10% for
// her alone (the shared spell carries no burn for its
// other casters; see the override in battle.tsx).
// イオグランデ (ウィンド, ranged, all foes, 120) has
// no rider. Her full-card dot art (聖地ラムダ) is
// FULL_CARD_ART's veronica.
export const VERONICA_NAMES = ["ベロニカ", "べろにか", "Veronica"];
export function veronicaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "導かれし魔法使い", classId: "mage", elementId: "psycho", subElementId: "flame", hp: 320, atk: 30, spd: 30, form: "humanoid", species: "veronica", skin: "#ffe0d0", hair: "#f2c53d", primary: "#c22a2a", secondary: "#ffffff", accent: "#7a4fd0", s1: ["メラガイアー", 220, "flame"], d1: "極大の火球を敵1体に遠距離から放つ。10%の確率で相手をやけど状態にする。", s2: ["イオグランデ", 120, "wind"], d2: "大爆発で敵全体を遠距離から攻撃する。", ab: ["やまびこの心得", "自分の遠距離わざを使ったとき、15%の確率でもう一度同じわざを使う。"] });
}
export const SERENA_NAMES = ["セーニャ", "Serena"];
export function serenaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勇者の守り人", classId: "mage", elementId: "light", subElementId: "wind", hp: 150, atk: 26, spd: 25, form: "humanoid", species: "serena", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["ベホマズン", 60, "light"], s2: ["バギムーチョ", 240, "wind"] });
}
export const SILVIA_NAMES = ["シルビア", "Silvia"];
export function silviaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夢追い人", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 168, atk: 29, spd: 30, form: "humanoid", species: "silvia", skin: "#ffe0d0", hair: "#2a2018", primary: "#f06292", secondary: "#ffffff", accent: "#f06292", s1: ["ハッスルダンス", 230, "lovely"], s2: ["ジャグリング", 240, "wind"] });
}
// マルティナ (fixed SP, player spec 2026-12-10 —
// supersedes the older 戦う姫君 def): epithet
// 訳ありの武闘家, バトル/ラブリー, HP 340, こうげき 38,
// すばやさ 40. Ability お色気: a foe her skill confuses
// loses a stage of こうげき (hooked into battle.tsx's
// on-hit status application). 雷光一閃突き (バトル,
// melee, single, 200) flashes 1.5x harder 30% of the
// time (martinaRaikoLift); ピンクタイフーン (ラブリー,
// ranged, all foes, 110) confuses at 25%
// (STATUS_ON_HIT). Her full-card dot art is
// FULL_CARD_ART's martina.
export const MARTINA_NAMES = ["マルティナ", "まるてぃな", "Martina"];
export function martinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "訳ありの武闘家", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 340, atk: 38, spd: 40, form: "humanoid", species: "martina", skin: "#ffe0d0", hair: "#2a1e2e", primary: "#5f8f3e", secondary: "#23232e", accent: "#d92b3a", s1: ["雷光一閃突き", 200, "battle"], d1: "雷光をまとった槍で敵1体を近距離から突く。30%の確率で威力が1.5倍になる。", s2: ["ピンクタイフーン", 110, "lovely"], d2: "ピンクの旋風で敵全体を遠距離から巻き込む。25%の確率で相手を混乱状態にする。", ab: ["お色気", "相手のカードが自分のわざで混乱になったとき、そのカードのこうげきが1段階低下する。"] });
}
export const RAB_NAMES = ["ロウ", "Rab"];
export function rabCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "賢者", classId: "mage", elementId: "light", subElementId: "earth", hp: 160, atk: 30, spd: 22, form: "humanoid", species: "rab", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["ドルマドン", 260, "dark"], s2: ["ベホマズン", 60, "light"] });
}
export const JASPER_NAMES = ["ホメロス", "Jasper"];
export function jasperCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "帝国の将軍", classId: "swordsman", elementId: "dark", subElementId: "battle", hp: 175, atk: 33, spd: 29, form: "humanoid", species: "jasper", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["闇の剣", 260, "dark"], s2: ["魔神の絶技", 270, "battle"] });
}
export const BIANCA_NAMES = ["ビアンカ", "Bianca"];
export function biancaCard(name: string): GeneratedCard {
  // ビアンカ (fixed SP, player spec 2026-12-10):
  // 二つ名 幼なじみの花嫁, ファイア/ホーリー,
  // HP 330 (pinned in remapHpForBalance), こうげき
  // 35, すばやさ 42. 幼なじみの絆 lifts her
  // すばやさ a stage while Flora stands beside her
  // and her こうげき a stage when Flora falls
  // (battle.tsx grants / applyFloraBiancaFaintEffects).
  // メラゾーマ can burn at 20% (STATUS_ON_HIT);
  // バイキルト lifts one ally's こうげき two stages
  // (battle.tsx useBaikilt, on the single-heal
  // picker).
  return extraFixedCard(name, { epithet: "幼なじみの花嫁", classId: "hero", elementId: "flame", subElementId: "light", hp: 330, atk: 35, spd: 42, form: "humanoid", species: "bianca", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2a8a7a", secondary: "#ffffff", accent: "#e8862a", s1: ["メラゾーマ", 250, "flame"], d1: "巨大な火球を放ち、敵1体を遠距離から焼き尽くす。20%の確率で相手を火傷状態にする。", s2: ["バイキルト", 0, "light"], d2: "味方1体のこうげきを2段階アップさせる。", ab: ["幼なじみの絆", "味方にフローラがいる場合、自身のすばやさが1段階アップする。さらに、味方のフローラが倒されたとき、自身のこうげきが1段階アップする。"] });
}
export const FLORA_NAMES = ["フローラ", "Flora"];
export function floraCard(name: string): GeneratedCard {
  // フローラ (fixed SP, player spec 2026-12-10):
  // 二つ名 清楚可憐なお嬢様, ホーリー/ラブリー,
  // HP 310 (pinned in remapHpForBalance), こうげき
  // 25, すばやさ 38. ルドマン家の令嬢 lifts her
  // whole side's こうげき a stage at battle start,
  // and when she falls her allies mend 1/8 of their
  // max HP (battle.tsx grants /
  // applyFloraBiancaFaintEffects). イオナズン
  // blasts the whole foe side from afar; ベホイミ
  // mends one ally.
  return extraFixedCard(name, { epithet: "清楚可憐なお嬢様", classId: "mage", elementId: "light", subElementId: "lovely", hp: 310, atk: 25, spd: 38, form: "humanoid", species: "flora", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f4c92f", s1: ["イオナズン", 140, "light"], d1: "巨大な爆発を起こし、敵全体を遠距離から攻撃する。", s2: ["ベホイミ", 220, "lovely"], d2: "味方1体のHPを回復する。", ab: ["ルドマン家の令嬢", "登場時、味方全体のこうげきが1段階アップする。自身が倒されたとき、味方全体のHPを最大HPの1/8回復する。"] });
}
export const DEBORAH_NAMES = ["デボラ", "Deborah"];
export function deborahCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破天荒な妻", classId: "hero", elementId: "battle", subElementId: "flame", hp: 158, atk: 30, spd: 28, form: "humanoid", species: "deborah", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["デボラアタック", 250, "battle"], s2: ["メラミ", 230, "flame"] });
}
export const YANGUS_NAMES = ["ヤンガス", "Yangus"];
export function yangusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山賊", classId: "hero", elementId: "battle", subElementId: "earth", hp: 175, atk: 33, spd: 22, form: "humanoid", species: "yangus", skin: "#ffe0d0", hair: "#2a2018", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["かぶとわり", 250, "battle"], s2: ["大金槌", 260, "earth"] });
}
export const JESSICA_DQ_NAMES = ["ゼシカ"];
export function jessicaDqCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法使い", classId: "mage", elementId: "flame", subElementId: "ice", hp: 158, atk: 30, spd: 27, form: "humanoid", species: "jessicadq", skin: "#ffe0d0", hair: "#c03a2a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["メラガイアー", 270, "flame"], s2: ["マヒャド", 250, "ice"] });
}
export const ANGELO_DQ_NAMES = ["ククール", "Angelo"];
export function angeloDqCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神殿騎士", classId: "swordsman", elementId: "light", subElementId: "battle", hp: 172, atk: 29, spd: 29, form: "humanoid", species: "angelo", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["ザキ", 250, "dark"], s2: ["キングダムソード", 240, "battle"] });
}
export const TORNEKO_NAMES = ["トルネコ", "Torneko"];
export function tornekoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "武器商人", classId: "hero", elementId: "normal", subElementId: "metal", hp: 170, atk: 24, spd: 20, form: "humanoid", species: "torneko", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["商人の直感", 220, "normal"], s2: ["砂煙", 200, "earth"] });
}
export const MINEA_NAMES = ["ミネア", "Minea"];
export function mineaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "占い師", classId: "mage", elementId: "faker", subElementId: "light", hp: 155, atk: 26, spd: 25, form: "humanoid", species: "minea", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["銀のタロット", 250, "faker"], s2: ["タロット占い", 240, "faker"] });
}
export const MAYA_NAMES = ["マーニャ", "Maya"];
export function mayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "踊り子", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 158, atk: 28, spd: 30, form: "humanoid", species: "maya", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["メラゾーマ", 260, "flame"], s2: ["ふしぎな踊り", 230, "lovely"] });
}
export const RAGNAR_NAMES = ["ライアン", "Ragnar"];
export function ragnarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王宮戦士", classId: "swordsman", elementId: "battle", subElementId: "earth", hp: 180, atk: 32, spd: 23, form: "humanoid", species: "ragnar", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3a4a8a", secondary: "#ffffff", accent: "#3a4a8a", s1: ["王宮の剣", 250, "battle"], s2: ["渾身斬り", 260, "battle"] });
}
export const HOIMIN_NAMES = ["ホイミン", "Hoimin"];
export function hoiminCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ホイミスライム", classId: "monster", elementId: "light", subElementId: "water", hp: 120, atk: 20, spd: 26, form: "slime", species: "healslime", skin: "#ffe0d0", hair: "#7ed07e", primary: "#7ed07e", secondary: "#ffffff", accent: "#7ed07e", s1: ["ホイミ", 60, "light"], s2: ["ベホイミ", 60, "light"] });
}
export const PRINCESSA_NAMES = ["ムーンブルクの王女", "Princess of Moonbrooke"];
export function princessaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王女", classId: "mage", elementId: "light", subElementId: "wind", hp: 148, atk: 25, spd: 26, form: "humanoid", species: "princessa", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["バギ", 230, "wind"], s2: ["ベホイミ", 60, "light"] });
}
export const PRINCEK_NAMES = ["サマルトリアの王子", "Prince of Cannock"];
export function princekCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王子", classId: "hero", elementId: "battle", subElementId: "light", hp: 160, atk: 27, spd: 27, form: "humanoid", species: "princek", skin: "#ffe0d0", hair: "#4a2c14", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["ギラ", 240, "flame"], s2: ["剣撃", 230, "battle"] });
}
export const PRINCEL_NAMES = ["ローレシアの王子", "Prince of Midenhall"];
export function princelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王子", classId: "hero", elementId: "battle", subElementId: "flame", hp: 168, atk: 29, spd: 26, form: "humanoid", species: "princel", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["王子の剣", 250, "battle"], s2: ["メラ", 230, "flame"] });
}
export const KANDATA_NAMES = ["カンダタ", "Kandata"];
export function kandataCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大盗賊", classId: "hero", elementId: "battle", subElementId: "earth", hp: 178, atk: 32, spd: 24, form: "humanoid", species: "kandata", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["盗賊の斧", 250, "battle"], s2: ["痛恨の一撃", 260, "battle"] });
}
export const OROCHI_NAMES = ["やまたのおろち"];
export function orochiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大蛇", classId: "monster", elementId: "flame", subElementId: "dark", hp: 185, atk: 33, spd: 22, form: "serpent", species: "orochi", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["炎のブレス", 260, "flame"], s2: ["かみつき", 240, "battle"] });
}
export const BATTLEREX_NAMES = ["バトルレックス", "Battlerex"];
export function battlerexCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "恐竜", classId: "monster", elementId: "earth", subElementId: "battle", hp: 180, atk: 33, spd: 26, form: "beast", species: "battlerex", skin: "#ffe0d0", hair: "#8a9a5b", primary: "#8a9a5b", secondary: "#ffffff", accent: "#8a9a5b", s1: ["地震", 110, "earth"], s2: ["噛み砕き", 260, "battle"] });
}
export const KILLERMACHINE_NAMES = ["キラーマシン", "Killing Machine"];
export function killermachineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "殺戮マシン", classId: "monster", elementId: "metal", subElementId: "thunder", hp: 170, atk: 33, spd: 28, form: "robot", species: "killermachine", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["矢継ぎ早", 250, "metal"], s2: ["レーザー", 260, "thunder"] });
}
export const DQGOLEM_NAMES = ["ゴーレム"];
export function dqgolemCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "岩の巨人", classId: "monster", elementId: "earth", subElementId: "battle", hp: 190, atk: 34, spd: 14, form: "golem", species: "dqgolem", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["岩石落とし", 250, "earth"], s2: ["渾身パンチ", 260, "battle"] });
}
export const DQDRAGON_NAMES = ["ドラゴン", "Dragon"];
export function dqdragonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜", classId: "monster", elementId: "dragon", subElementId: "flame", hp: 185, atk: 34, spd: 24, form: "dragon", species: "dqdragon", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["炎の息", 260, "flame"], s2: ["翼撃", 240, "wind"] });
}
export const CHIMERA_NAMES = ["キメラ", "Chimera"];
export function chimeraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "合成獣", classId: "monster", elementId: "wind", subElementId: "flame", hp: 160, atk: 28, spd: 30, form: "beast", species: "chimera", skin: "#ffe0d0", hair: "#7ed07e", primary: "#7ed07e", secondary: "#ffffff", accent: "#7ed07e", s1: ["つばさ撃", 240, "wind"], s2: ["ホイミ", 60, "light"] });
}
export const METALHUNTER_NAMES = ["メタルハンター", "Metal Hunter"];
export function metalhunterCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鋼の狩人", classId: "monster", elementId: "metal", subElementId: "thunder", hp: 172, atk: 31, spd: 26, form: "robot", species: "metalhunter", skin: "#ffe0d0", hair: "#3a4a8a", primary: "#3a4a8a", secondary: "#ffffff", accent: "#3a4a8a", s1: ["メタル斬り", 250, "metal"], s2: ["電撃", 240, "thunder"] });
}
export const KILLERARMOR_NAMES = ["キラーアーマー", "Killer Armour"];
export function killerarmorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔の鎧", classId: "monster", elementId: "metal", subElementId: "dark", hp: 175, atk: 32, spd: 20, form: "humanoid", species: "killerarmor", skin: "#ffe0d0", hair: "#3a3f4a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["鎧の突撃", 250, "battle"], s2: ["闇の剣", 240, "dark"] });
}
export const WANDERINGARMOR_NAMES = ["さまようよろい", "Wandering Armour"];
export function wanderingarmorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "彷徨う鎧", classId: "monster", elementId: "metal", subElementId: "dark", hp: 172, atk: 30, spd: 22, form: "humanoid", species: "wanderingarmor", skin: "#ffe0d0", hair: "#5d4037", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["彷徨う斬撃", 240, "battle"], s2: ["ザキ", 230, "dark"] });
}
export const DEMONKNIGHT_NAMES = ["あくまのきし", "Demon Knight"];
export function demonknightCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪魔の騎士", classId: "monster", elementId: "dark", subElementId: "battle", hp: 175, atk: 32, spd: 24, form: "humanoid", species: "demonknight", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["魔剣", 250, "dark"], s2: ["痛恨の一撃", 260, "battle"] });
}
export const GRIMNOBLE_NAMES = ["死神貴族", "Grim Noble"];
export function grimnobleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死神貴族", classId: "monster", elementId: "dark", subElementId: "horror", hp: 172, atk: 31, spd: 27, form: "humanoid", species: "grimnoble", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["死の舞", 250, "horror"], s2: ["ザラキ", 260, "dark"] });
}
export const BELIAL_NAMES = ["ベリアル", "Belial"];
export function belialCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大悪魔", classId: "monster", elementId: "dark", subElementId: "flame", hp: 185, atk: 35, spd: 24, form: "beast", species: "belial", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["メラゾーマ", 260, "flame"], s2: ["ベギラゴン", 250, "flame"] });
}
export const ARCHDEMON_NAMES = ["アークデーモン", "Archdemon"];
export function archdemonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪魔", classId: "monster", elementId: "dark", subElementId: "flame", hp: 180, atk: 34, spd: 25, form: "humanoid", species: "archdemon", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["イオナズン", 260, "light"], s2: ["メラミ", 240, "flame"] });
}
export const GIGANTES_NAMES = ["ギガンテス", "Gigantes"];
export function gigantesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一つ目巨人", classId: "monster", elementId: "earth", subElementId: "battle", hp: 195, atk: 36, spd: 18, form: "golem", species: "gigantes", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["棍棒", 260, "battle"], s2: ["地割れ", 250, "earth"] });
}
export const TROLL_NAMES = ["トロール", "Troll"];
export function trollCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巨獣", classId: "monster", elementId: "earth", subElementId: "battle", hp: 185, atk: 33, spd: 20, form: "beast", species: "troll", skin: "#ffe0d0", hair: "#7a8a4a", primary: "#7a8a4a", secondary: "#ffffff", accent: "#7a8a4a", s1: ["痛恨の一撃", 260, "battle"], s2: ["再生", 230, "earth"] });
}
export const ORC_NAMES = ["オーク", "Orc"];
export function orcCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "獣人", classId: "monster", elementId: "battle", subElementId: "earth", hp: 170, atk: 29, spd: 24, form: "beast", species: "orc", skin: "#ffe0d0", hair: "#8a9a5b", primary: "#8a9a5b", secondary: "#ffffff", accent: "#8a9a5b", s1: ["槍突き", 240, "battle"], s2: ["雄叫び", 230, "battle"] });
}
export const KILLERPANTHER_NAMES = ["キラーパンサー", "Killer Panther"];
export function killerpantherCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "豹", classId: "monster", elementId: "wind", subElementId: "battle", hp: 165, atk: 32, spd: 36, form: "beast", species: "killerpanther", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["疾風爪", 260, "wind"], s2: ["かみつき", 240, "battle"] });
}
export const BABYPANTHER_NAMES = ["ベビーパンサー", "Baby Panther"];
export function babypantherCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "子豹", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 130, atk: 24, spd: 34, form: "beast", species: "babypanther", skin: "#ffe0d0", hair: "#b39ddb", primary: "#b39ddb", secondary: "#ffffff", accent: "#b39ddb", s1: ["爪撃", 220, "battle"], s2: ["甘え声", 200, "lovely"] });
}
export const DRACKY_NAMES = ["ドラキー", "Dracky"];
export function drackyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "コウモリ", classId: "monster", elementId: "dark", subElementId: "wind", hp: 120, atk: 20, spd: 30, form: "bird", species: "dracky", skin: "#ffe0d0", hair: "#3a2a6e", primary: "#3a2a6e", secondary: "#ffffff", accent: "#3a2a6e", s1: ["ドルマ", 230, "dark"], s2: ["吸血", 220, "dark"] });
}
export const DQMAGE_NAMES = ["まほうつかい", "Mage"];
export function dqmageCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法使い", classId: "mage", elementId: "flame", subElementId: "ice", hp: 145, atk: 26, spd: 24, form: "humanoid", species: "dqmage", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["メラミ", 240, "flame"], s2: ["ヒャダルコ", 230, "ice"] });
}
export const MIMIC_NAMES = ["ミミック", "Mimic"];
export function mimicCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宝箱の魔物", classId: "monster", elementId: "horror", subElementId: "dark", hp: 155, atk: 28, spd: 20, form: "golem", species: "mimic", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["ザキ", 250, "dark"], s2: ["噛みつき", 240, "battle"] });
}
export const CANNIBOX_NAMES = ["ひとくいばこ", "Cannibox"];
export function canniboxCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人食い箱", classId: "monster", elementId: "horror", subElementId: "dark", hp: 160, atk: 29, spd: 20, form: "golem", species: "cannibox", skin: "#ffe0d0", hair: "#5d4037", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["痛恨の一撃", 260, "battle"], s2: ["呑み込み", 250, "dark"] });
}
export const BIGSCORPION_NAMES = ["大さそり", "Giant Scorpion"];
export function bigscorpionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大さそり", classId: "monster", elementId: "earth", subElementId: "dark", hp: 160, atk: 29, spd: 26, form: "beast", species: "bigscorpion", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["毒針", 250, "dark"], s2: ["ハサミ", 240, "battle"] });
}
export const HELLBATTLER_NAMES = ["ヘルバトラー", "Hell Battler"];
export function hellbattlerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄の戦士", classId: "monster", elementId: "dark", subElementId: "battle", hp: 185, atk: 35, spd: 25, form: "beast", species: "hellbattler", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["帝王の剣", 270, "battle"], s2: ["イオナズン", 250, "light"] });
}
export const BLACKDRAGON_NAMES = ["ブラックドラゴン", "Black Dragon"];
export function blackdragonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒竜", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 190, atk: 36, spd: 25, form: "dragon", species: "blackdragon", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["黒のブレス", 270, "dark"], s2: ["爪撃", 250, "battle"] });
}
export const GREATDRAGON_NAMES = ["グレイトドラゴン", "Great Dragon"];
export function greatdragonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大竜", classId: "monster", elementId: "dragon", subElementId: "flame", hp: 192, atk: 36, spd: 24, form: "dragon", species: "greatdragon", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["灼熱の炎", 270, "flame"], s2: ["テールスイング", 250, "battle"] });
}
export const SKYDRAGON_NAMES = ["スカイドラゴン", "Sky Dragon"];
export function skydragonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天竜", classId: "monster", elementId: "dragon", subElementId: "wind", hp: 185, atk: 34, spd: 30, form: "dragon", species: "skydragon", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["竜巻", 250, "wind"], s2: ["翼の嵐", 260, "wind"] });
}
export const ARCHMAGE_NAMES = ["だいまどう", "Archmage"];
export function archmageCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大魔導", classId: "mage", elementId: "dark", subElementId: "ice", hp: 165, atk: 33, spd: 24, form: "humanoid", species: "archmage", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["マヒャデドス", 270, "ice"], s2: ["メラガイアー", 260, "flame"] });
}
export const EVILPRIEST_NAMES = ["エビルプリースト", "Evil Priest"];
export function evilpriestCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "邪教の司祭", classId: "mage", elementId: "dark", subElementId: "light", hp: 168, atk: 31, spd: 23, form: "humanoid", species: "evilpriest", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["ザラキーマ", 270, "dark"], s2: ["ベギラゴン", 250, "flame"] });
}
export const SATANGENERAL_NAMES = ["サタンジェネラル", "Satan General"];
export function satangeneralCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔軍の将軍", classId: "monster", elementId: "dark", subElementId: "battle", hp: 185, atk: 35, spd: 25, form: "humanoid", species: "satangeneral", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["魔軍の剣", 270, "battle"], s2: ["イオナズン", 250, "light"] });
}
export const GYUMEI_NAMES = ["ギュメイ将軍", "Gyumei"];
export function gyumeiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "獣将軍", classId: "monster", elementId: "battle", subElementId: "dark", hp: 180, atk: 34, spd: 27, form: "beast", species: "gyumei", skin: "#ffe0d0", hair: "#e8c85a", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["獣の咆哮", 260, "battle"], s2: ["闇の爪", 250, "dark"] });
}
export const ROTO_NAMES = ["ロト", "Roto"];
export function rotoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説の勇者", classId: "hero", elementId: "brave", subElementId: "light", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "roto", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["ロトの剣", 280, "battle"], s2: ["ギガデイン", 270, "thunder"] });
}
export const SOLO_NAMES = ["ソロ", "Solo"];
export function soloCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天空の勇者", classId: "hero", elementId: "brave", subElementId: "battle", hp: 170, atk: 32, spd: 29, form: "humanoid", species: "solo", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["天空の剣", 270, "battle"], s2: ["ギガソード", 260, "battle"] });
}
export const PAPAS_NAMES = ["パパス", "Papas"];
export function papasCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旅の戦士", classId: "swordsman", elementId: "battle", subElementId: "earth", hp: 178, atk: 33, spd: 25, form: "humanoid", species: "papas", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["パパスの剣", 260, "battle"], s2: ["渾身斬り", 250, "battle"] });
}
export const SANCHO_NAMES = ["サンチョ", "Sancho"];
export function sanchoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忠実な従者", classId: "hero", elementId: "normal", subElementId: "earth", hp: 165, atk: 25, spd: 22, form: "humanoid", species: "sancho", skin: "#ffe0d0", hair: "#2a2018", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["サンチョの一撃", 230, "battle"], s2: ["商いの知恵", 200, "normal"] });
}
export const REX_NAMES = ["レックス", "Rex"];
export function rexCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王者の息子", classId: "hero", elementId: "brave", subElementId: "battle", hp: 160, atk: 29, spd: 29, form: "humanoid", species: "rex", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["王者の剣", 260, "battle"], s2: ["ギガスラッシュ", 110, "battle"] });
}
export const TABITHA_NAMES = ["タバサ", "Tabitha"];
export function tabithaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王者の娘", classId: "mage", elementId: "lovely", subElementId: "wind", hp: 150, atk: 27, spd: 28, form: "humanoid", species: "tabitha", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["バギクロス", 250, "wind"], s2: ["メラミ", 240, "flame"] });
}
export const DAI_NAMES = ["ダイ", "Dai"];
export function daiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜の騎士", classId: "hero", elementId: "brave", subElementId: "dragon", hp: 160, atk: 31, spd: 32, form: "humanoid", species: "dai", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["アバンストラッシュ", 270, "battle"], s2: ["ドラゴニックオーラ", 260, "dragon"] });
}
export const POPP_NAMES = ["ポップ", "Popp"];
export function poppCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大魔道士", classId: "mage", elementId: "flame", subElementId: "ice", hp: 155, atk: 30, spd: 28, form: "humanoid", species: "popp", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["メドローア", 280, "flame"], s2: ["ベタン", 250, "earth"] });
}
export const HYUNCKEL_NAMES = ["ヒュンケル", "Hyunckel"];
export function hyunckelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔剣戦士", classId: "swordsman", elementId: "dark", subElementId: "battle", hp: 175, atk: 33, spd: 28, form: "humanoid", species: "hyunckel", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ブラッディースクライド", 270, "battle"], s2: ["アバン流刀殺法", 260, "battle"] });
}
export const MAAM_NAMES = ["マァム", "Maam"];
export function maamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "僧侶戦士", classId: "hero", elementId: "light", subElementId: "battle", hp: 158, atk: 28, spd: 29, form: "humanoid", species: "maam", skin: "#ffe0d0", hair: "#c03a2a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["魔弾銃", 250, "battle"], s2: ["ヒャダルコ", 230, "ice"] });
}
export const CROCODINE_NAMES = ["クロコダイン", "Crocodine"];
export function crocodineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "獣王", classId: "monster", elementId: "battle", subElementId: "earth", hp: 185, atk: 34, spd: 24, form: "beast", species: "crocodine", skin: "#ffe0d0", hair: "#8a9a5b", primary: "#8a9a5b", secondary: "#ffffff", accent: "#8a9a5b", s1: ["真空の斧", 260, "battle"], s2: ["獣王会心撃", 270, "battle"] });
}
export const BARAN_NAMES = ["バラン", "Baran"];
export function baranCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜騎将", classId: "hero", elementId: "dragon", subElementId: "battle", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "baran", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["ギガブレイク", 280, "dragon"], s2: ["竜の紋章", 260, "dragon"] });
}
export const HADLAR_NAMES = ["ハドラー", "Hadlar"];
export function hadlarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔軍司令", classId: "monster", elementId: "dark", subElementId: "flame", hp: 178, atk: 34, spd: 26, form: "humanoid", species: "hadlar", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["イオナズン", 270, "light"], s2: ["メラゾーマ", 260, "flame"] });
}
export const AVAN_NAMES = ["アバン", "Avan"];
export function avanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勇者の家庭教師", classId: "hero", elementId: "brave", subElementId: "light", hp: 172, atk: 32, spd: 30, form: "humanoid", species: "avan", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["アバンストラッシュ", 280, "battle"], s2: ["破邪の秘法", 250, "light"] });
}
export const GOME_NAMES = ["ゴメちゃん", "Gome"];
export function gomeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スライムモンスター", classId: "monster", elementId: "lovely", subElementId: "light", hp: 110, atk: 18, spd: 30, form: "slime", species: "gome", skin: "#ffe0d0", hair: "#f4c92f", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["ゴメちゃんパンチ", 220, "lovely"], s2: ["キラキラ", 200, "light"] });
}
export const MISTBURN_NAMES = ["ミストバーン", "Mistburn"];
export function mistburnCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗黒騎士", classId: "monster", elementId: "dark", subElementId: "horror", hp: 178, atk: 33, spd: 27, form: "humanoid", species: "mistburn", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["暗黒の鎧", 260, "dark"], s2: ["死の舞踏", 250, "horror"] });
}
export const KILLBURN_NAMES = ["キルバーン", "Killburn"];
export function killburnCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死神", classId: "monster", elementId: "horror", subElementId: "dark", hp: 172, atk: 32, spd: 31, form: "humanoid", species: "killburn", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["死神の鎌", 270, "horror"], s2: ["罠", 240, "dark"] });
}
export const VEARN_NAMES = ["バーン（ダイの大冒険）", "大魔王バーン", "Vearn"];
export function vearnCard(name: string): GeneratedCard {
  // 大魔王バーン is SPLR (the user's SPLR pick for this
  // series, 2026-12-06): rarity is raised here and
  // remapHpForBalance moves his HP into the 650-900 band.
  const card = extraFixedCard(name, { epithet: "大魔王", classId: "monster", elementId: "dark", subElementId: "flame", hp: 185, atk: 36, spd: 26, form: "humanoid", species: "vearn", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["天地魔闘の構え", 290, "battle"], s2: ["フェニックスウィング", 270, "flame"] });
  return { ...card, rarity: "splr" };
}
export const ZABOERA_NAMES = ["ザボエラ", "Zaboera"];
export function zaboeraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "超魔生物", classId: "monster", elementId: "dark", subElementId: "faker", hp: 175, atk: 32, spd: 25, form: "beast", species: "zaboera", skin: "#ffe0d0", hair: "#8a9a5b", primary: "#8a9a5b", secondary: "#ffffff", accent: "#8a9a5b", s1: ["超魔ゾンビ", 260, "dark"], s2: ["妖毒", 250, "dark"] });
}
export const FLAZZARD_NAMES = ["フレイザード", "Flazzard"];
export function flazzardCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷炎将軍", classId: "monster", elementId: "flame", subElementId: "ice", hp: 178, atk: 33, spd: 29, form: "humanoid", species: "flazzard", skin: "#ffe0d0", hair: "#e8542a", primary: "#e8542a", secondary: "#ffffff", accent: "#e8542a", s1: ["弾岩爆花掌", 270, "flame"], s2: ["氷結", 250, "ice"] });
}
// ルイーダ (fixed SR, player spec 2026-12-17): 酒場の女主人,
// ラブリー・ノーン, HP880 (pinned), こうげき32, すばやさ38.
// 仲間集め: round end heals the lowest-HP ally 5% of its max HP
// (battle.tsx round-end). 酒場の料理: single heal exactly 250 +
// clears one status (game.ts isHealSkill, battle.tsx useSuture).
// 酒場の応援: power- whole-side support, atk+spd +1 stage, CT2
// (game.ts CT/scope, battle.tsx useLuidaSupport).
// Art embedded-art/luida-art.webp.
export const LUIDA_NAMES = ["ルイーダ", "るいーだ", "Luida", "ルイーダの酒場"];
export function luidaCard(name: string): GeneratedCard {
  return extraFixedCard("ルイーダ", { epithet: "酒場の女主人", classId: "priest", elementId: "lovely", subElementId: "normal", hp: 880, atk: 32, spd: 38, form: "humanoid", species: "luida", skin: "#ffe0d0", hair: "#4a7fd9", primary: "#c62b3a", secondary: "#ffffff", accent: "#d4a017", s1: ["酒場の料理", 250, "lovely"], d1: "温かい料理で味方1体をもてなす単体回復。回復量は威力と同じで、状態異常も1つ解除する。", s2: ["酒場の応援", 0, "normal"], d2: "冒険者たちを送り出すように応援する。味方全体のこうげきとすばやさを1段階上昇させる。使った後は2ターン使えない。", ab: ["仲間集め", "ターン終了時、HPが最も低い味方のHPを最大HPの5%回復する。"] });
}
// フウラ (fixed SR, player spec 2026-12-17): 風の精霊,
// ウィンド・ラブリー, HP860 (pinned), こうげき34, すばやさ46.
// 風の精霊: 30% evasion (battle rkEvadeChance).
// バギクロス: far whole-side 140, 30% spd-1 rider
// (battle rider next to ルギア's). ピオリム: power- whole-side
// support, ally spd +2 stages, CT2 (game.ts CT/scope,
// battle useFuuraSupport). Art embedded-art/fuura-art.webp.
export const FUURA_NAMES = ["フウラ", "ふうら", "Fuura", "フウラ（ドラゴンクエストX）"];
export function fuuraCard(name: string): GeneratedCard {
  return extraFixedCard("フウラ", { epithet: "風の精霊", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 860, atk: 34, spd: 46, form: "humanoid", species: "fuura", skin: "#e8dcff", hair: "#7ac74f", primary: "#7a6fd0", secondary: "#ffffff", accent: "#ff5f9e", s1: ["バギクロス", 140, "wind"], d1: "真空の刃を放って敵全体を切り裂く遠距離攻撃。命中した相手のすばやさを30%の確率で1段階低下させる。", s2: ["ピオリム", 0, "wind"], d2: "風の力で味方全体を後押しする。味方全体のすばやさを2段階上昇させる。使った後は2ターン使えない。", ab: ["風の精霊", "攻撃を受けた時、30%の確率で回避する。"] });
}
// ポポロ (fixed R, player spec 2026-12-17): トルネコの息子,
// ノーン・ラブリー, HP850 (pinned), こうげき33, すばやさ40.
// 父への憧れ: when an ally fells a foe, own こうげき +1 stage
// (battle.tsx genericAfterAttack). 木の剣: 220 近単, 30% すくみ
// (battle.tsx zetsuOnHit rider, game.ts range). お守りの力:
// single heal exactly 150 + clears one status, CT1 (game.ts
// isHealSkill/CT, battle.tsx useSuture).
// Art embedded-art/poporo-art.webp.
export const POPORO_NAMES = ["ポポロ", "ぽぽろ", "Poporo"];
export function poporoCard(name: string): GeneratedCard {
  return extraFixedCard("ポポロ", { epithet: "トルネコの息子", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 850, atk: 33, spd: 40, form: "humanoid", species: "poporo", skin: "#ffe0d0", hair: "#1a6fd9", primary: "#c62b3a", secondary: "#ffffff", accent: "#2e9be6", s1: ["木の剣", 220, "normal"], d1: "木の剣で思い切り斬りつける。命中した相手に30%の確率ですくみを付与する。", s2: ["お守りの力", 150, "light"], d2: "大切なお守りの力で味方1体を癒やす単体回復。回復量は威力と同じで、状態異常も1つ解除する。使った後は1ターン使えない。", ab: ["父への憧れ", "味方が相手を倒した時、自身のこうげきを1段階上昇する。"] });
}
export const LEONA_NAMES = ["レオナ", "Leona"];
export function leonaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パプニカ王女", classId: "mage", elementId: "light", subElementId: "lovely", hp: 155, atk: 27, spd: 27, form: "humanoid", species: "leona", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["ベホマ", 60, "light"], s2: ["メラミ", 240, "flame"] });
}
