// @ts-nocheck
// nda-all-20261219e: player specs 2026-12-19
// ダークライ / ミミッキュ+ばれたすがた / ゴン+ゴンさん /
// レイザー(HUNTER×HUNTER) / ウヴォーギン旧表記。
import type { GeneratedCard} from "../card-core";
import { uvoginCard} from "./fixed-20261219c";
function base(o): GeneratedCard {
const appearance = { form: "humanoid", skin: "#f0c8a0", hairStyle: 0, hair: "#2a2a2a",
primary: "#43a047", secondary: "#26a6a0", accent: "#f6cf2e",
headgear: "none", weapon: "none", back: "none", eye: "#20242e",...o.appearance};
return { classId: "monster", intel: 36, def: 36,
scene: { bgTop: "#123f2a", bgBottom: "#071a10", pattern: "rays", effect: "sparkles", effectColor: "#7be495"},
...o, appearance};
}
// ダークライあんこくポケモン ダークネス (仮仕様)
export const DARKRAI2026_NAMES = ["ダークライ", "だーくらい", "Darkrai", "ダークライ（ポケモン）", "ポケモンのダークライ"];
export function darkrai2026Card(): GeneratedCard {
return base({ name: "ダークライ", epithet: "あんこくポケモン", elementId: "dark", subElementId: null,
rarity: "ultra", hp: 920, atk: 42, spd: 46,
skill1Name: "ダークホール", skill1Power: 110, skill1Element: "dark",
skill1Desc: "闇の渦で遠距離の相手全員を包む。40%の確率でねむけを付与する。使用後は2ターン休む。",
skill2Name: "あくのはどう", skill2Power: 260, skill2Element: "dark",
skill2Desc: "悪の波動を敵1体へ遠距離から放つ。30%の確率ですくみを付与する。",
abilityName: "ナイトメア", abilityDesc: "ねむけ状態の相手は、ターン終了時に最大HPの1/8のダメージを受ける。",
appearance: { species: "darkrai", form: "beast", primary: "#23232e", secondary: "#c43a2a", hair: "#f6f0e0", eye: "#57d8e8"},
scene: { bgTop: "#1a1033", bgBottom: "#05030f", pattern: "stars", effect: "motes", effectColor: "#9a5cf0"}});
}
// ミミッキュ+ばれたすがた (仮仕様)
export const MIMIKYU2026_NAMES = ["ミミッキュ", "みみっきゅ", "Mimikyu", "ミミッキュ（ポケモン）"];
export function mimikyu2026Card(): GeneratedCard {
return base({ name: "ミミッキュ", epithet: "ばけのかわポケモン", elementId: "horror", subElementId: "lovely",
rarity: "sr", hp: 880, atk: 38, spd: 36,
skill1Name: "じゃれつく", skill1Power: 240, skill1Element: "lovely",
skill1Desc: "敵1体に近距離でじゃれついて攻撃する。30%の確率で相手のこうげきが1段階低下する。",
skill2Name: "かげうち", skill2Power: 220, skill2Element: "horror",
skill2Desc: "影を伸ばして敵1体を近距離から打つ。必ず先制できる。30%の確率ですくみを付与する。",
abilityName: "ばけのかわ", abilityDesc: "バトル中1回、最初に受ける攻撃のダメージを無効化し、ばれたすがたに変身する。",
appearance: { species: "mimikyu", form: "ghost", primary: "#e6d7a8", secondary: "#cbb87e", accent: "#4a3421"},
scene: { bgTop: "#3d2f4d", bgBottom: "#120a1e", pattern: "stars", effect: "motes", effectColor: "#d8c98a"}});
}
export const MIMIKYU_BUSTED_NAMES = ["ミミッキュ（ばれたすがた）", "ばれたすがたのミミッキュ", "みみっきゅ（ばれたすがた）", "Mimikyu Busted"];
export function mimikyuBustedCard(): GeneratedCard {
return base({ name: "ミミッキュ（ばれたすがた）", epithet: "ばけのかわポケモン", elementId: "horror", subElementId: "lovely",
rarity: "sr", hp: 880, atk: 42, spd: 38,
skill1Name: "じゃれつく", skill1Power: 260, skill1Element: "lovely",
skill1Desc: "敵1体に近距離でじゃれついて攻撃する。30%の確率で相手のこうげきが1段階低下する。",
skill2Name: "かげうち", skill2Power: 240, skill2Element: "horror",
skill2Desc: "影を伸ばして敵1体を近距離から打つ。必ず先制できる。30%の確率ですくみを付与する。",
abilityName: "ばれたすがた", abilityDesc: "自身の与ダメが10%アップする。",
appearance: { species: "mimikyu-busted", form: "ghost", primary: "#e6d7a8", secondary: "#cbb87e", accent: "#4a3421"},
scene: { bgTop: "#3d2f4d", bgBottom: "#120a1e", pattern: "stars", effect: "motes", effectColor: "#d8c98a"}});
}
// ゴン＝フリークス強化系の少年 ブレイブ
export const GON2026_NAMES = ["ゴン", "ゴン＝フリークス", "ゴンフリークス", "ゴン（HUNTER×HUNTER）", "HUNTER×HUNTERのゴン", "Gon Freecss", "ごん＝ふりーくす"];
export function gon2026Card(): GeneratedCard {
return base({ name: "ゴン＝フリークス", epithet: "強化系の少年", elementId: "brave", subElementId: null,
rarity: "sr", hp: 900, atk: 36, spd: 42,
skill1Name: "ジャジャン拳グー（じゃじゃんけんグー）", skill1Power: 250, skill1Element: "brave",
skill1Desc: "念を込めた拳で敵1体を近距離から殴る。30%の確率ですくみを付与する。",
skill2Name: "ジャジャン拳パー（じゃじゃんけんパー）", skill2Power: 230, skill2Element: "normal",
skill2Desc: "念の衝撃波を敵1体へ遠距離から放つ。30%の確率で相手のすばやさが1段階低下する。",
abilityName: "もうこれで終わってもいい", abilityDesc: "自身のHPが30%以下になった時、ゴンさんに変身する。",
appearance: { species: "gon", primary: "#3f9e4d", secondary: "#2c6e35", hair: "#1d4028", eye: "#4a2c14"},
scene: { bgTop: "#1d4028", bgBottom: "#08170d", pattern: "rays", effect: "leaves", effectColor: "#7ed491"}});
}
// ゴンさん強制的成長 ブレイブ・ダークネス (大人ゴンではない)
export const GONSAN_NAMES = ["ゴンさん", "ごんさん", "ゴンさん（HUNTER×HUNTER）", "HUNTER×HUNTERのゴンさん"];
export function gonsanCard(): GeneratedCard {
return base({ name: "ゴンさん", epithet: "強制的成長", elementId: "brave", subElementId: "dark",
rarity: "legend", hp: 1080, atk: 50, spd: 44,
skill1Name: "ジャジャン拳グー（じゃじゃんけんグー）", skill1Power: 300, skill1Element: "brave",
skill1Desc: "全てを込めた拳で敵1体を近距離から殴る。30%の確率でクリティカルとなる。使用後は1ターン休む。",
skill2Name: "ジャジャン拳チー（じゃじゃんけんチー）", skill2Power: 280, skill2Element: "brave",
skill2Desc: "念の刃で敵1体を近距離から切り裂く。30%の確率で恐怖を付与する。使用後は1ターン休む。",
abilityName: "強制的成長（きょうせいてきせいちょう）", abilityDesc: "自身の与ダメが30%アップする。ターン終了時、自身のHPが最大HPの10%減る。",
appearance: { species: "gon-san", form: "beast", primary: "#2c6e35", secondary: "#f6f0e0", hair: "#101408", eye: "#8a2a1a"},
scene: { bgTop: "#2b2118", bgBottom: "#0d0906", pattern: "rays", effect: "embers", effectColor: "#d98a3a"}});
}
// レイザー(HUNTER×HUNTER) 指定仕様 2026-12-19
export const RAZOR2026_NAMES = ["レイザー", "れいざー", "レイザー（HUNTER×HUNTER）", "HUNTER×HUNTERのレイザー", "Razor (Hunter x Hunter)"];
export function razor2026Card(): GeneratedCard {
return base({ name: "レイザー", epithet: "ゲームマスター", elementId: "brave", subElementId: null,
rarity: "ultra", hp: 1020, atk: 44, spd: 36,
skill1Name: "オーラ球（オーラきゅう）", skill1Power: 280, skill1Element: "normal",
skill1Desc: "オーラの球を敵1体へ遠距離から投げつける。30%の確率ですくみを付与する。使用後は1ターン休む。",
skill2Name: "ドッジボール", skill2Power: 140, skill2Element: "brave",
skill2Desc: "念を込めたボールを遠距離の相手全員へ投げる。30%の確率で相手のこうげきが1段階低下する。使用後は2ターン休む。",
abilityName: "14人の悪魔（じゅうよにんのあくま）", abilityDesc: "攻撃が命中した時、30%の確率で威力100の追撃を行う。",
appearance: { species: "razor2026", primary: "#f6f0e0", secondary: "#a8122a", hair: "#3a2a5a", skin: "#d9a06a"},
scene: { bgTop: "#2a1040", bgBottom: "#0d0518", pattern: "vortex", effect: "sparkles", effectColor: "#c05cf0"}});
}
// ウヴォーギン旧表記も同じカードへ
export const UVOGIN_OLD_NAMES = ["ウボォーギン", "ウボォー", "うぼぉーぎん", "うぼぉー"];
export function fixed20261219eCard(name: string): GeneratedCard | null {
if (DARKRAI2026_NAMES.includes(name)) return darkrai2026Card();
if (MIMIKYU_BUSTED_NAMES.includes(name)) return mimikyuBustedCard();
if (MIMIKYU2026_NAMES.includes(name)) return mimikyu2026Card();
if (GONSAN_NAMES.includes(name)) return gonsanCard();
if (GON2026_NAMES.includes(name)) return gon2026Card();
if (RAZOR2026_NAMES.includes(name)) return razor2026Card();
if (UVOGIN_OLD_NAMES.includes(name)) return uvoginCard();
return null;
}
