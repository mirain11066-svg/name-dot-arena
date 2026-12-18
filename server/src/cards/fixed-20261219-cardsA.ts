// @ts-nocheck
// nda-cardsA-20261219: 未公開分A 8枚 (player specs 2026-12-19)
// カストロ / 水篠旬(仮UR) / リムル＝テンペスト(仮) /
// マチ＝コマチネ(仮) / ウェーニバル(仮) /
// ダイケンキ（ヒスイのすがた） / レオリオ＝パラディナイト /
// エドワード・ニューゲート。旧定義より先に解決する。
// 括弧内は読みで、カード面では上にルビ表示される。
import type { GeneratedCard } from "../card-core";
function base(o): GeneratedCard {
  const appearance = { form: "humanoid", skin: "#ffe0d0", hairStyle: 0, hair: "#2a2a2a",
    primary: "#43a047", secondary: "#26a6a0", accent: "#f6cf2e",
    headgear: "none", weapon: "none", back: "none", eye: "#20242e", ...o.appearance };
  return { classId: "monster", intel: 36, def: 36,
    scene: { bgTop: "#123f2a", bgBottom: "#071a10", pattern: "rays", effect: "sparkles", effectColor: "#7be495" },
    ...o, appearance };
}
// カストロ SR フロアマスターに一番近い男 ブレイブ (指定仕様)
export const CASTRO2026_NAMES = ["カストロ", "かすとろ", "カストロ（HUNTER×HUNTER）", "HUNTER×HUNTERのカストロ", "Kastro"];
export function castro2026Card(): GeneratedCard {
  return base({ name: "カストロ", epithet: "フロアマスターに一番近い男", elementId: "brave", subElementId: null,
    rarity: "sr", hp: 880, atk: 35, spd: 42,
    skill1Name: "虎咬拳（ここうけん）", skill1Power: 240, skill1Element: "brave",
    skill1Desc: "念を込めた拳で敵1体を近距離から殴る。30%の確率でクリティカルとなる。",
    skill2Name: "虎咬真拳（ここうしんけん）", skill2Power: 120, skill2Element: "brave",
    skill2Desc: "分身と同時に敵1体へ近距離から2回殴る。命中ごとに15%の確率で恐怖を付与する。",
    abilityName: "分身（ダブル）", abilityDesc: "攻撃が命中した時、30%の確率で威力80の追撃を行う。",
    appearance: { species: "kastrohxh", primary: "#ffffff", secondary: "#f6cf2e", hair: "#e8e2d0" },
    scene: { bgTop: "#2a1a08", bgBottom: "#120a02", pattern: "rays", effect: "sparkles", effectColor: "#f6cf2e" } });
}
// 水篠旬 仮UR 影の君主系 (仮仕様: バランス調整前提)
export const JINWOO2026_NAMES = ["水篠旬", "みずしのしゅん", "ミズシノシュン", "ソン・ジヌ", "そん・じぬ", "ソンジヌ", "そんじぬ", "Sung Jinwoo", "Shun Mizushino"];
export function jinwoo2026Card(): GeneratedCard {
  return base({ name: "水篠旬", epithet: "影の君主", elementId: "dark", subElementId: "brave",
    rarity: "legend", hp: 1080, atk: 47, spd: 46,
    skill1Name: "影の短剣（かげのたんけん）", skill1Power: 260, skill1Element: "dark",
    skill1Desc: "影をまとう短剣で敵1体を近距離から斬る。30%の確率で毒を付与する。",
    skill2Name: "起きよ（おきよ）", skill2Power: 140, skill2Element: "dark",
    skill2Desc: "影の軍団を呼び起こし、遠距離の相手全員を打つ。30%の確率で恐怖を付与する。使用後は2ターン休む。",
    abilityName: "影の君主（かげのくんしゅ）", abilityDesc: "攻撃が命中した時、30%の確率で威力80の追撃を行う。",
    appearance: { species: "slshun", primary: "#1a1a22", secondary: "#5a2a7a", hair: "#1a1a22", accent: "#b07cff" },
    scene: { bgTop: "#1a1033", bgBottom: "#05030f", pattern: "stars", effect: "motes", effectColor: "#9a5cf0" } });
}
// リムル＝テンペスト (仮仕様: バランス調整前提)
export const RIMURU2026_NAMES = ["リムル＝テンペスト", "リムル・テンペスト", "リムル", "りむる", "りむる＝てんぺすと", "Rimuru Tempest", "Rimuru"];
export function rimuru2026Card(): GeneratedCard {
  return base({ name: "リムル＝テンペスト", epithet: "魔王にして王", elementId: "faker", subElementId: "water",
    rarity: "legend", hp: 1040, atk: 45, spd: 44,
    skill1Name: "捕食者（ほしょくしゃ）", skill1Power: 260, skill1Element: "faker",
    skill1Desc: "敵1体を近距離から捕食する。30%の確率ですくみを付与する。",
    skill2Name: "黒稲妻（くろいなずま）", skill2Power: 150, skill2Element: "thunder",
    skill2Desc: "黒い稲妻を遠距離の相手全員へ放つ。30%の確率で麻痺を付与する。使用後は2ターン休む。",
    abilityName: "大賢者（だいけんじゃ）", abilityDesc: "毎ターン終了時、HPを最大HPの5%回復する。",
    appearance: { species: "rimuru", primary: "#2a4d9b", secondary: "#7cc7ff", hair: "#7cc7ff", accent: "#b07cff" },
    scene: { bgTop: "#1a1033", bgBottom: "#050a1e", pattern: "stars", effect: "sparkles", effectColor: "#7cc7ff" } });
}
// マチ＝コマチネ (仮仕様: バランス調整前提)
export const MACHI2026_NAMES = ["マチ＝コマチネ", "マチ・コマチネ", "マチ", "まち", "まち＝こまちね", "Machi Komacine", "Machi"];
export function machi2026Card(): GeneratedCard {
  return base({ name: "マチ＝コマチネ", epithet: "幻影旅団No.3", elementId: "faker", subElementId: "brave",
    rarity: "sr", hp: 900, atk: 36, spd: 44,
    skill1Name: "念糸縫合（ねんしほうごう）", skill1Power: 240, skill1Element: "brave",
    skill1Desc: "念糸で敵1体を近距離から絡め取って斬る。30%の確率ですくみを付与する。",
    skill2Name: "糸の罠（いとのわな）", skill2Power: 130, skill2Element: "faker",
    skill2Desc: "念糸の罠を遠距離の相手全員へ張る。30%の確率で拘束を付与する。使用後は2ターン休む。",
    abilityName: "念糸（ねんし）", abilityDesc: "攻撃が命中した時、30%の確率で相手のすばやさが1段階低下する。",
    appearance: { species: "machi", primary: "#ffffff", secondary: "#5e2a8a", hair: "#f2a0b5", accent: "#c05cf0" },
    scene: { bgTop: "#2a1040", bgBottom: "#0d0518", pattern: "stars", effect: "sparkles", effectColor: "#c05cf0" } });
}
// ウェーニバル (仮仕様: バランス調整前提)
export const QUAQUAVAL2026_NAMES = ["ウェーニバル", "うぇーにばる", "Quaquaval"];
export function quaquaval2026Card(): GeneratedCard {
  return base({ name: "ウェーニバル", epithet: "ダンサーポケモン", elementId: "water", subElementId: "brave",
    rarity: "sr", hp: 940, atk: 40, spd: 42,
    skill1Name: "アクアステップ", skill1Power: 250, skill1Element: "water",
    skill1Desc: "水をまとって踊りながら敵1体を近距離から蹴る。30%の確率で相手のすばやさが1段階低下する。",
    skill2Name: "ウェーブタックル", skill2Power: 140, skill2Element: "water",
    skill2Desc: "大波をまとって遠距離の相手全員へ突っ込む。30%の確率ですくみを付与する。使用後は2ターン休む。",
    abilityName: "じしんかじょう", abilityDesc: "攻撃が命中した時、30%の確率で自分のすばやさが1段階上がる。",
    appearance: { species: "quaquaval", form: "bird", primary: "#039be5", secondary: "#ff7043", hair: "#ff7043", accent: "#ffd54f" },
    scene: { bgTop: "#0a2e4a", bgBottom: "#04101c", pattern: "waves", effect: "bubbles", effectColor: "#6fd3ff" } });
}
// ダイケンキ（ヒスイのすがた） SR かんろくポケモン (指定仕様)
export const HSAMUROTT2026_NAMES = ["ダイケンキ（ヒスイのすがた）", "ヒスイダイケンキ", "だいけんき（ひすいのすがた）", "ひすいだいけんき", "Hisuian Samurott"];
export function hsamurott2026Card(): GeneratedCard {
  return base({ name: "ダイケンキ（ヒスイのすがた）", epithet: "かんろくポケモン", elementId: "water", subElementId: "dark",
    rarity: "sr", hp: 920, atk: 38, spd: 36,
    skill1Name: "シェルブレード", skill1Power: 250, skill1Element: "water",
    skill1Desc: "貝殻の刃で敵1体を近距離から斬る。30%の確率で相手のこうげきが1段階低下する。",
    skill2Name: "アンコール", skill2Power: 0, skill2Element: "normal",
    skill2Desc: "遠距離の相手1体にアンコールを送り、封印状態にする。使用後は4ターン休む。",
    abilityName: "げきりゅう", abilityDesc: "自分のHPが30%以下の間、ウォータの与ダメが30%アップする。",
    appearance: { species: "hsamurott", form: "beast", primary: "#2e3440", secondary: "#8a2a2a", hair: "#8a2a2a", accent: "#e8e0cc" },
    scene: { bgTop: "#0a2e4d", bgBottom: "#040f1c", pattern: "waves", effect: "bubbles", effectColor: "#6ab8ff" } });
}
// レオリオ＝パラディナイト SR 十二支ん亥 (指定仕様)
export const LEORIO2026_NAMES = ["レオリオ＝パラディナイト", "レオリオ・パラディナイト", "レオリオ", "れおりお", "れおりお＝ぱらでぃないと", "Leorio Paradinight", "Leorio"];
export function leorio2026Card(): GeneratedCard {
  return base({ name: "レオリオ＝パラディナイト", epithet: "十二支ん亥", elementId: "brave", subElementId: null,
    rarity: "sr", hp: 920, atk: 34, spd: 36,
    skill1Name: "遠隔パンチ（えんかくパンチ）", skill1Power: 240, skill1Element: "brave",
    skill1Desc: "ワープする拳で敵1体を遠距離から殴る。30%の確率ですくみを付与する。",
    skill2Name: "超音波エコー（ちょうおんぱエコー）", skill2Power: 200, skill2Element: "light",
    skill2Desc: "超音波で味方全体のHPを200回復する。使用後は2ターン休む。",
    abilityName: "医師（いし）", abilityDesc: "ターン終了時、味方全体のHPが最大HPの5%回復する。",
    appearance: { species: "leorio", primary: "#23232e", secondary: "#ffffff", hair: "#1a1a22", accent: "#7be495" },
    scene: { bgTop: "#123f2a", bgBottom: "#071a10", pattern: "rays", effect: "sparkles", effectColor: "#7be495" } });
}
// エドワード・ニューゲート UR 白ひげ (指定仕様)
export const WHITEBEARD2026_NAMES = ["エドワード・ニューゲート", "えどわーど・にゅーげーと", "白ひげ", "しろひげ", "Whitebeard", "Edward Newgate"];
export function whitebeard2026Card(): GeneratedCard {
  return base({ name: "エドワード・ニューゲート", epithet: "白ひげ", elementId: "earth", subElementId: "brave",
    rarity: "legend", hp: 1100, atk: 50, spd: 30,
    skill1Name: "むら雲切（むらくもぎり）", skill1Power: 280, skill1Element: "metal",
    skill1Desc: "大薙刀で敵1体を近距離から斬る。30%の確率ですくみを付与する。使用後は1ターン休む。",
    skill2Name: "海震（かいしん）", skill2Power: 150, skill2Element: "earth",
    skill2Desc: "大気を震わせて遠距離の相手全員を打つ。30%の確率で相手のすばやさが1段階低下する。使用後は2ターン休む。",
    abilityName: "グラグラの実", abilityDesc: "グラウンドの与ダメが20%アップし、受けるダメージが10%減る。",
    appearance: { species: "whitebeard", form: "beast", primary: "#a8122a", secondary: "#ffffff", hair: "#1a1a22", accent: "#f6cf2e" },
    scene: { bgTop: "#2a1a08", bgBottom: "#120a02", pattern: "rays", effect: "embers", effectColor: "#f6cf2e" } });
}
export function fixed20261219CardsACard(name: string): GeneratedCard | null {
  if (CASTRO2026_NAMES.includes(name)) return castro2026Card();
  if (JINWOO2026_NAMES.includes(name)) return jinwoo2026Card();
  if (RIMURU2026_NAMES.includes(name)) return rimuru2026Card();
  if (MACHI2026_NAMES.includes(name)) return machi2026Card();
  if (QUAQUAVAL2026_NAMES.includes(name)) return quaquaval2026Card();
  if (HSAMUROTT2026_NAMES.includes(name)) return hsamurott2026Card();
  if (LEORIO2026_NAMES.includes(name)) return leorio2026Card();
  if (WHITEBEARD2026_NAMES.includes(name)) return whitebeard2026Card();
  return null;
}
