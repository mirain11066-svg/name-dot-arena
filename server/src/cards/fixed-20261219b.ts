// @ts-nocheck
// nda-all-20261219b: player specs 2026-12-19 (オーガポン4種
// exact / フランキー+将軍 / 初号機LR / アロエ) + photo adds
// (ダストダス/ミルホッグ/パズドラ ヴァルキリー provisional).
import type { GeneratedCard } from "../card-core";
function base(o): GeneratedCard {
  return { classId: "monster", intel: 36, def: 36,
    appearance: { form: "humanoid", skin: "#f0c8a0", hairStyle: 0, hair: "#2a2a2a",
      primary: "#43a047", secondary: "#26a6a0", accent: "#f6cf2e",
      headgear: "none", weapon: "none", back: "none", eye: "#20242e", ...o.appearance },
    scene: { bgTop: "#123f2a", bgBottom: "#071a10", pattern: "rays", effect: "sparkles", effectColor: "#7be495" },
    ...o, appearance: { form: "humanoid", skin: "#f0c8a0", hairStyle: 0, hair: "#2a2a2a",
      primary: "#43a047", secondary: "#26a6a0", accent: "#f6cf2e",
      headgear: "none", weapon: "none", back: "none", eye: "#20242e", ...o.appearance } };
}
// オーガポン exact spec
export function ogerponExactCard(name: string): GeneratedCard {
  const form = name.includes("いど") ? "ido" : name.includes("かまど") ? "kamado"
    : name.includes("いしずえ") ? "ishizue" : "midori";
  const s = {
    midori: { name: "オーガポン（みどりのめん）", species: "ogerpon", sub: null, hp: 960, atk: 44, spd: 46,
      abilityName: "まけんき", abilityDesc: "能力が低下した時、こうげきが2段階上昇する。",
      s1Power: 270, s1Element: "leaf", s1Desc: "蔦のこんぼうで敵1体を近距離から殴る。30%の確率でクリティカルとなる。",
      s2Name: "パワーウィップ", s2Power: 130, s2Element: "leaf",
      s2Desc: "蔦を振り回し近距離の相手全員をなぎ払う。30%の確率で相手のすばやさが1段階低下する。使用後は2ターン休む。" },
    ido: { name: "オーガポン（いどのめん）", species: "ogerponwellspring", sub: "water", hp: 960, atk: 44, spd: 46,
      abilityName: "ちょすい", abilityDesc: "ウォータの攻撃を受けてもダメージを受けず、HPを10%回復する。",
      s1Power: 270, s1Element: "water", s1Desc: "水の力を宿した蔦のこんぼうで敵1体を近距離から殴る。30%の確率でクリティカルとなる。",
      s2Name: "ウッドホーン", s2Power: 240, s2Element: "leaf",
      s2Desc: "角で敵1体を近距離から突き刺し養分を吸う。与えたダメージの20%分HPを回復する。" },
    kamado: { name: "オーガポン（かまどのめん）", species: "ogerponhearthflame", sub: "flame", hp: 960, atk: 48, spd: 46,
      abilityName: "かたやぶり", abilityDesc: "相手のアビリティによるダメージ軽減や無効を無視して攻撃する。",
      s1Power: 280, s1Element: "flame", s1Desc: "炎の力を宿した蔦のこんぼうで敵1体を近距離から殴る。30%の確率でクリティカルとなる。",
      s2Name: "じゃれつく", s2Power: 240, s2Element: "lovely",
      s2Desc: "敵1体に近距離でじゃれついて攻撃する。30%の確率で相手のこうげきが1段階低下する。" },
    ishizue: { name: "オーガポン（いしずえのめん）", species: "ogerponcornerstone", sub: "earth", hp: 1020, atk: 44, spd: 42,
      abilityName: "がんじょう", abilityDesc: "HPが満タンの時、倒れるダメージを受けてもHP1で耐える。1試合に1回。",
      s1Power: 270, s1Element: "earth", s1Desc: "岩の力を宿した蔦のこんぼうで敵1体を近距離から殴る。30%の確率でクリティカルとなる。",
      s2Name: "でんこうせっか", s2Power: 220, s2Element: "normal",
      s2Desc: "目にも止まらぬ速さで敵1体へ近距離から突進する。30%の確率ですくみを付与する。" },
  }[form];
  return base({ name: s.name, epithet: "かめんポケモン", elementId: "leaf", subElementId: s.sub,
    rarity: "ultra", hp: s.hp, atk: s.atk, spd: s.spd,
    skill1Name: "ツタこんぼう", skill1Power: s.s1Power, skill1Desc: s.s1Desc, skill1Element: s.s1Element,
    skill2Name: s.s2Name, skill2Power: s.s2Power, skill2Desc: s.s2Desc, skill2Element: s.s2Element,
    abilityName: s.abilityName, abilityDesc: s.abilityDesc,
    appearance: { species: s.species, skin: "#f0a03a" } });
}
export const FRANKY_NAMES = ["フランキー", "ふらんきー", "フランキー（ONE PIECE）", "ONE PIECEのフランキー", "Franky"];
export function frankyCard(): GeneratedCard {
  return base({ name: "フランキー", epithet: "鉄人（サイボーグ）", elementId: "metal", subElementId: "brave",
    rarity: "ultra", hp: 980, atk: 42, spd: 32,
    skill1Name: "ストロング右（ストロングライト）", skill1Power: 260, skill1Element: "metal",
    skill1Desc: "巨大な右腕で敵1体を近距離から殴り飛ばす。30%の確率ですくみを付与する。",
    skill2Name: "ラディカルビーム", skill2Power: 280, skill2Element: "thunder",
    skill2Desc: "両手からレーザーを敵1体へ遠距離から放つ。30%の確率でやけどを付与する。使用後は1ターン休む。",
    abilityName: "合体（ドッキング）", abilityDesc: "自身のHPが50%以下になった時、フランキー将軍に合体する。",
    appearance: { species: "franky", primary: "#2a7ac4", secondary: "#e2546a" } });
}
export const FRANKY_SHOGUN_NAMES = ["フランキー将軍", "フランキー将軍（フランキーしょうぐん）", "ふらんきーしょうぐん", "Franky Shogun"];
export function frankyShogunCard(): GeneratedCard {
  return base({ name: "フランキー将軍（フランキーしょうぐん）", epithet: "男の夢", elementId: "metal", subElementId: "brave",
    rarity: "legend", hp: 1100, atk: 48, spd: 28,
    skill1Name: "将軍おもみ（ジェネラルおもみ）", skill1Power: 280, skill1Element: "metal",
    skill1Desc: "巨大ロボの重さで敵1体を近距離から押し潰す。30%の確率で拘束を付与する。",
    skill2Name: "フラン剣（フランケン）", skill2Power: 150, skill2Element: "metal",
    skill2Desc: "背中の巨大な刀を振り回し、近距離の相手全員を切り裂く。30%の確率で相手のこうげきが1段階低下する。使用後は2ターン休む。",
    abilityName: "ワポメタル", abilityDesc: "自身の被ダメが20%ダウンする。",
    appearance: { species: "franky-shogun", form: "beast", primary: "#c43a2a", secondary: "#f6a92e" } });
}
export const EVA01_NAMES = ["エヴァンゲリオン初号機", "エヴァンゲリオン初号機（しょごうき）", "エヴァ初号機", "初号機", "しょごうき", "EVA初号機", "Evangelion Unit-01"];
export function eva01Card(): GeneratedCard {
  return base({ name: "エヴァンゲリオン初号機（しょごうき）", epithet: "暴走する獣", elementId: "metal", subElementId: "creepy",
    rarity: "splr", hp: 2900, atk: 50, spd: 42,
    skill1Name: "プログレッシブナイフ", skill1Power: 300, skill1Element: "metal",
    skill1Desc: "振動する刃で敵1体のコアを近距離から貫く。30%の確率でクリティカルとなる。",
    skill2Name: "捕食（ほしょく）", skill2Power: 150, skill2Element: "creepy",
    skill2Desc: "近距離の相手全員を食らい、S²機関を取り込む。30%の確率で恐怖を付与し、与えたダメージの10%分HPを回復する。使用後は2ターン休む。",
    abilityName: "暴走（ぼうそう）", abilityDesc: "自身のHPが50%以下になった時、与ダメが30%アップし、被ダメが20%ダウンする。",
    appearance: { species: "eva01", form: "beast", primary: "#5a2a8a", secondary: "#7be495", eye: "#f6d92e" } });
}
export const GARBODOR_NAMES = ["ダストダス", "だすとだす", "Garbodor"];
export function garbodorCard(): GeneratedCard {
  return base({ name: "ダストダス", epithet: "ゴミすてポケモン", elementId: "creepy", subElementId: null,
    rarity: "sr", hp: 940, atk: 42, spd: 28,
    skill1Name: "ダストシュート", skill1Power: 260, skill1Element: "creepy",
    skill1Desc: "ゴミの塊を敵1体へ遠距離から撃ち出す。30%の確率で毒を付与する。",
    skill2Name: "ヘドロウェーブ", skill2Power: 140, skill2Element: "creepy",
    skill2Desc: "ヘドロの波を遠距離の相手全員へ浴びせる。30%の確率で毒を付与する。使用後は2ターン休む。",
    abilityName: "くだけるよろい", abilityDesc: "近距離の攻撃を受けた時、ぼうぎょが1段階下がり、すばやさが2段階上がる。",
    appearance: { species: "garbodor", form: "beast", primary: "#5a7a3a", secondary: "#8a6a4a" } });
}
export const WATCHOG_NAMES = ["ミルホッグ", "みるほっぐ", "Watchog"];
export function watchogCard(): GeneratedCard {
  return base({ name: "ミルホッグ", epithet: "けいかいポケモン", elementId: "normal", subElementId: null,
    rarity: "sr", hp: 900, atk: 38, spd: 42,
    skill1Name: "かたきうち", skill1Power: 240, skill1Element: "normal",
    skill1Desc: "敵1体へ近距離からかたきうちする。味方が倒れている場合、与ダメが20%アップする。",
    skill2Name: "さいみんじゅつ", skill2Power: 0, skill2Element: "psycho",
    skill2Desc: "敵1体へ遠距離からさいみんじゅつをかけ、ねむけを付与する。",
    abilityName: "するどいめ", abilityDesc: "相手の効果で命中が下がらず、すばやさも低下しない。",
    appearance: { species: "watchog", form: "beast", primary: "#8a4a2a", secondary: "#f6cf2e" } });
}
export const PADVALKYRIE_NAMES = ["ヴァルキリー（パズル＆ドラゴンズ）", "パズドラのヴァルキリー", "ヴァルキリー（パズドラ）", "ぱずどらのゔぁるきりー"];
export function padValkyrieCard(): GeneratedCard {
  return base({ name: "ヴァルキリー（パズル＆ドラゴンズ）", epithet: "戦乙女", elementId: "light", subElementId: "brave",
    rarity: "ultra", hp: 980, atk: 44, spd: 44,
    skill1Name: "ヴァルキリーブレード", skill1Power: 270, skill1Element: "light",
    skill1Desc: "聖なる剣で敵1体を近距離から斬る。30%の確率でクリティカルとなる。",
    skill2Name: "セイクリッドレイ", skill2Power: 140, skill2Element: "light",
    skill2Desc: "聖なる光を遠距離の相手全員へ降らせる。30%の確率で幻を付与する。使用後は2ターン休む。",
    abilityName: "戦乙女の加護", abilityDesc: "味方全体の与ダメが10%アップする。",
    appearance: { species: "padvalkyrie", primary: "#f6e8ff", secondary: "#f6cf2e", hair: "#f6d92e" } });
}
export const ALOE_NAMES = ["アロエ", "アロエ（ポケットモンスター）", "ポケットモンスターのアロエ", "あろえ", "Lenora"];
export function aloeCard(): GeneratedCard {
  return base({ name: "アロエ", epithet: "ナチュラル ボーン ママ", elementId: "normal", subElementId: null,
    rarity: "sr", hp: 900, atk: 35, spd: 34,
    skill1Name: "かたきうち", skill1Power: 240, skill1Element: "normal",
    skill1Desc: "ハーデリアを繰り出し、敵1体へ近距離からかたきうちで攻撃する。味方が倒れている場合、与ダメが20%アップする。",
    skill2Name: "さいみんじゅつ", skill2Power: 0, skill2Element: "psycho",
    skill2Desc: "ミルホッグを繰り出し、敵1体へ遠距離からさいみんじゅつで眠らせる。ねむけを付与する。",
    abilityName: "博物館館長（はくぶつかんかんちょう）", abilityDesc: "味方全体の被ダメが10%ダウンする。",
    appearance: { species: "aloe-pokemon", primary: "#26a6a0", secondary: "#f6e8d8", hair: "#26a6a0", skin: "#7a4a32" } });
}
export function fixed20261219bCard(name: string): GeneratedCard | null {
  if (["オーガポン", "おーがぽん", "オーガポン（みどりのめん）", "みどりのめんのオーガポン",
       "オーガポン（いどのめん）", "いどのめんのオーガポン", "オーガポン（かまどのめん）",
       "かまどのめんのオーガポン", "オーガポン（いしずえのめん）", "いしずえのめんのオーガポン",
       "Ogerpon"].includes(name)) return ogerponExactCard(name);
  if (FRANKY_SHOGUN_NAMES.includes(name)) return frankyShogunCard();
  if (FRANKY_NAMES.includes(name)) return frankyCard();
  if (EVA01_NAMES.includes(name)) return eva01Card();
  if (GARBODOR_NAMES.includes(name)) return garbodorCard();
  if (WATCHOG_NAMES.includes(name)) return watchogCard();
  if (PADVALKYRIE_NAMES.includes(name)) return padValkyrieCard();
  if (ALOE_NAMES.includes(name)) return aloeCard();
  return null;
}
