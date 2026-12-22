// @ts-nocheck
// ポケモン・固定カード
// カードデータ（作品別ファイル。旧 generate.ts L802-L1992）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import type { GeneratedCard } from "../card-core";

// The name ピカチュウ always summons a pixel-art Pikachu with fixed
// signature moves, whatever the hash would otherwise produce.
export function pikachuCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "電光の",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 118,
    atk: 20,
    intel: 32,
    def: 12,
    spd: 38,
    skill1Name: "10まんボルト",
    skill1Power: 180,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "でんこうせっか",
    skill2Power: 160,
    skill2Desc: null,
    skill2Element: "thunder",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "pikachu",
      form: "beast",
      skin: "#f6cf2e",
      hairStyle: 0,
      hair: "#f6cf2e",
      primary: "#f6cf2e",
      secondary: "#f6cf2e",
      accent: "#f4c92f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#3a3410", bgBottom: "#12100a", pattern: "rays", effect: "bolts", effectColor: "#f4c92f" },
  };
}

export const PIKACHU_GMAX_NAMES = ["ピカチュウ（キョダイマックス）", "ぴかちゅう（きょだいまっくす）", "Gigantamax Pikachu"];

// ピカチュウ（キョダイマックス） (fixed SR, player
// spec 2026-12-17): ねずみポケモン, エレキ・ラブリー,
// HP1250 (pinned), こうげき38, すばやさ48. Ability
// せいでんき: when hit, 30% paralyzes the attacker
// (battle.tsx). キョダイバンライ 250 遠単 エレキ,
// 麻痺30%; ダイサンダー 130 遠全 エレキ CT2,
// すばやさ-1 30%. Also reached by item ダイキノコ
// on ピカチュウ (form in game.ts
// pikachuGigantamaxForm, remaining HP carries
// over). Art embedded-art/pikachu-gigantamax-art.webp.
export function pikachuGigantamaxCard(name: string): GeneratedCard {
  const base = pikachuCard(name);
  return {
    ...base,
    name: "ピカチュウ（キョダイマックス）",
    epithet: "ねずみポケモン",
    elementId: "thunder",
    subElementId: "lovely",
    hp: 1250,
    atk: 38,
    spd: 48,
    skill1Name: "キョダイバンライ",
    skill1Power: 250,
    skill1Desc: "巨大な尻尾から雷を遠距離から相手1体へ落とす。命中した相手に30%の確率で麻痺状態にする。",
    skill1Element: "thunder",
    skill2Name: "ダイサンダー",
    skill2Power: 130,
    skill2Desc: "雷雲を呼び、遠距離から敵全体へ雷を降らせる。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "thunder",
    abilityName: "せいでんき",
    abilityDesc: "攻撃を受けた時、30%の確率で攻撃した相手を麻痺状態にする。",
    appearance: { ...base.appearance, species: "pikachu-gigantamax" },
  };
}

// サトシ (fixed, player photo 2026-12-19, background
// ミアレシティ, text removed): ポケモンマスター,
// ブレイブ/エレキ, SSR HP 980, こうげき 42, すばやさ 44.
// きずなの力: 命中30%味方全体HP5%回復 (battle.tsx).
// ピカチュウ、10まんボルト (遠・単・エレキ 260) 30%麻痺,
// ゲットだぜ！ (遠・全・ブレイブ 140) 30%興奮 CT2
// (range/scope/CT in client/src/game.ts).
export function satoshiCard(name: string): GeneratedCard {
  return {
    name: "サトシ",
    epithet: "ポケモンマスター",
    classId: "trainer",
    elementId: "brave",
    rarity: "ssr",
    hp: 980,
    atk: 42,
    intel: 36,
    def: 32,
    spd: 44,
    skill1Name: "ピカチュウ、10まんボルト",
    skill1Power: 260,
    skill1Desc: "相棒ピカチュウの10まんボルトを敵1体に遠距離から放つ。30%の確率で相手を麻痺状態にする。",
    skill1Element: "thunder",
    skill2Name: "ゲットだぜ！",
    skill2Power: 140,
    skill2Desc: "モンスターボールを敵全体に遠距離から投げつける。30%の確率で相手を興奮状態にする。使った後は2ターン使えない。",
    skill2Element: "brave",
    abilityName: "きずなの力",
    abilityDesc: "攻撃が命中した時、30%の確率で味方全員のHPを最大HPの5%回復する。",
    subElementId: "thunder",
    appearance: {
      species: "satoshi",
      form: "humanoid",
      skin: "#f2c79b",
      hairStyle: 0,
      hair: "#1a1a22",
      primary: "#2a4ad0",
      secondary: "#3a4a6a",
      accent: "#d92b3a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#7cc7ff", bgBottom: "#2a6eae", pattern: "stars", effect: "sparkles", effectColor: "#ffe066" },
  };
}

// The name フシギダネ always summons a pixel-art Bulbasaur: ウィンド
// element, with the fixed moves はっぱカッター and つるのムチ.
export function bulbasaurCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "図鑑ナンバー1",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 125,
    atk: 20,
    intel: 28,
    def: 16,
    spd: 18,
    skill1Name: "はっぱカッター",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "つるのムチ",
    skill2Power: 140,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "bulbasaur",
      form: "beast",
      skin: "#63b995",
      hairStyle: 0,
      hair: "#2f7d5a",
      primary: "#63b995",
      secondary: "#63b995",
      accent: "#2f7d5a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

export const IVYSAUR_NAMES = ["フシギソウ", "Ivysaur"];
export const VENUSAUR_NAMES = ["フシギバナ", "ふしぎばな", "Venusaur"];
export const VENUSAUR_GMAX_NAMES = ["フシギバナ（キョダイマックス）", "ふしぎばな（きょだいまっくす）", "Gigantamax Venusaur"];
export const CHARMANDER_NAMES = ["ヒトカゲ", "Charmander"];
export const CHARMELEON_NAMES = ["リザード", "Charmeleon"];
export const CHARIZARD_NAMES = ["リザードン", "りざーどん", "Charizard"];
export const CHARIZARD_GMAX_NAMES = ["リザードン（キョダイマックス）", "りざーどん（きょだいまっくす）", "Gigantamax Charizard"];

// フシギソウ: Bulbasaur's evolution — the bud on its back has
// grown heavy. ウィンド, stronger versions of the family moves
// plus the charged ソーラービーム.
export function ivysaurCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "つぼみを背負うもの",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 145,
    atk: 24,
    intel: 32,
    def: 20,
    spd: 16,
    skill1Name: "はっぱカッター",
    skill1Power: 150,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "ソーラービーム",
    skill2Power: 230,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "ivysaur",
      form: "beast",
      skin: "#5da892",
      hairStyle: 0,
      hair: "#2f7d5a",
      primary: "#5da892",
      secondary: "#5da892",
      accent: "#e88aa0",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// フシギバナ: the family's final form — a great flower blooms
// on its back. ウィンド, with はなびらのまい and a full-power
// ソーラービーム.
export function venusaurCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "花開く巨獣",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 170,
    atk: 28,
    intel: 36,
    def: 24,
    spd: 14,
    skill1Name: "はなびらのまい",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "ソーラービーム",
    skill2Power: 260,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "venusaur",
      form: "beast",
      skin: "#4f9a80",
      hairStyle: 0,
      hair: "#2f7d5a",
      primary: "#4f9a80",
      secondary: "#4f9a80",
      accent: "#e88aa0",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "petals", effectColor: "#ff9ec7" },
  };
}

// フシギバナ（キョダイマックス） (fixed SSR, player
// spec 2026-12-17): たねポケモン, リーフ・クリーピー,
// HP1360 (pinned), こうげき43, すばやさ30. Ability
// 光合成: round-end regen 4% of max HP, status
// ailments negated at 30% (battle.tsx).
// キョダイベンタツ 260 遠単 リーフ, 毒30%;
// ダイソウゲン 140 遠全 リーフ CT2, ねむけ30%.
// Also reached by item ダイキノコ on フシギバナ
// (form in game.ts venusaurGigantamaxForm,
// remaining HP carries over). Art
// embedded-art/venusaur-gigantamax-art.webp.
export function venusaurGigantamaxCard(name: string): GeneratedCard {
  const base = venusaurCard(name);
  return {
    ...base,
    name: "フシギバナ（キョダイマックス）",
    epithet: "たねポケモン",
    elementId: "leaf",
    subElementId: "creepy",
    hp: 1360,
    atk: 43,
    spd: 30,
    skill1Name: "キョダイベンタツ",
    skill1Power: 260,
    skill1Desc: "巨大な花から伸びる鞭のような蔦を遠距離から相手1体へ叩きつける。命中した相手に30%の確率で毒状態にする。",
    skill1Element: "leaf",
    skill2Name: "ダイソウゲン",
    skill2Power: 140,
    skill2Desc: "草原の力を解き放ち、遠距離から敵全体を草木で覆う。命中した相手に30%の確率でねむけ状態にする。使った後は2ターン使えない。",
    skill2Element: "leaf",
    abilityName: "光合成",
    abilityDesc: "ターン終了時、HPを最大HPの4%回復する。状態異常を30%の確率で無効化する。",
    appearance: { ...base.appearance, species: "venusaur-gigantamax" },
  };
}

// ヒトカゲ: the flame on its tail must never go out. ファイア,
// with ひのこ and かえんほうしゃ.
export function charmanderCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "尻尾に炎を灯すもの",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 120,
    atk: 22,
    intel: 26,
    def: 14,
    spd: 20,
    skill1Name: "ひのこ",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "かえんほうしゃ",
    skill2Power: 170,
    skill2Desc: null,
    skill2Element: "flame",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "charmander",
      form: "beast",
      skin: "#f6a44a",
      hairStyle: 0,
      hair: "#e2701d",
      primary: "#f08a2e",
      secondary: "#f7e0ac",
      accent: "#f6cf2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}

// リザード: Charmander's evolution — sharper, prouder, its tail
// flame burning hotter. ファイア, ほのおのパンチ and
// かえんほうしゃ.
export function charmeleonCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "燃える爪の戦士",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 145,
    atk: 27,
    intel: 30,
    def: 18,
    spd: 24,
    skill1Name: "ほのおのパンチ",
    skill1Power: 180,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "かえんほうしゃ",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "flame",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "charmeleon",
      form: "beast",
      skin: "#ef7a3a",
      hairStyle: 0,
      hair: "#c94f16",
      primary: "#e05a28",
      secondary: "#f7e0ac",
      accent: "#f6cf2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}

// リザードン: the family's final form — wings wide, its tail
// flame roaring. ファイア with a ドラゴン claw and the family's
// ultimate ブラストバーン.
export function charizardCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "空を焼く炎竜",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 175,
    atk: 32,
    intel: 34,
    def: 22,
    spd: 28,
    skill1Name: "ドラゴンクロー",
    skill1Power: 230,
    skill1Desc: null,
    skill1Element: "dragon",
    skill2Name: "ブラストバーン",
    skill2Power: 280,
    skill2Desc: null,
    skill2Element: "flame",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "charizard",
      form: "dragon",
      skin: "#f6a44a",
      hairStyle: 0,
      hair: "#e2701d",
      primary: "#f08a2e",
      secondary: "#f7e0ac",
      accent: "#3aa78f",
      headgear: "none",
      weapon: "none",
      back: "wings",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}

// リザードン（キョダイマックス） (fixed SSR, player
// spec 2026-12-17): かえんポケモン, ファイア・ドラゴン,
// HP1350 (pinned), こうげき44, すばやさ40. Ability
// もうか: damage dealt +20% at/below half HP
// (battle.tsx). キョダイゴクエン 270 遠単 ファイア,
// やけど30%; ダイバーン 140 遠全 ファイア CT2,
// こうげき1段階低下30%. Also reached by item
// ダイキノコ on リザードン (form in game.ts
// charizardGigantamaxForm, remaining HP carries
// over). Art embedded-art/charizard-gigantamax-art.webp.
export function charizardGigantamaxCard(name: string): GeneratedCard {
  const base = charizardCard(name);
  return {
    ...base,
    name: "リザードン（キョダイマックス）",
    epithet: "かえんポケモン",
    elementId: "flame",
    subElementId: "dragon",
    hp: 1350,
    atk: 44,
    spd: 40,
    skill1Name: "キョダイゴクエン",
    skill1Power: 270,
    skill1Desc: "翼の炎を巨大な火柱にして遠距離から相手1体へ叩きつける。命中した相手に30%の確率でやけど状態にする。",
    skill1Element: "flame",
    skill2Name: "ダイバーン",
    skill2Power: 140,
    skill2Desc: "燃え盛る炎の渦を遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "flame",
    abilityName: "もうか",
    abilityDesc: "HPが50%以下の時、自分の与えるダメージが20%上昇する。",
    appearance: { ...base.appearance, species: "charizard-gigantamax" },
  };
}

export const SQUIRTLE_NAMES = ["ゼニガメ", "Squirtle"];
export const WARTORTLE_NAMES = ["カメール", "Wartortle"];
export const BLASTOISE_NAMES = ["カメックス", "かめっくす", "Blastoise"];
export const BLASTOISE_GMAX_NAMES = ["カメックス（キョダイマックス）", "かめっくす（きょだいまっくす）", "Gigantamax Blastoise"];
export const CHIKORITA_NAMES = ["チコリータ", "Chikorita"];
export const BAYLEEF_NAMES = ["ベイリーフ", "Bayleef"];
export const MEGANIUM_NAMES = ["メガニウム", "Meganium"];
export const CYNDAQUIL_NAMES = ["ヒノアラシ", "Cyndaquil"];
export const QUILAVA_NAMES = ["マグマラシ", "Quilava"];
export const TYPHLOSION_NAMES = ["バクフーン", "Typhlosion"];
export const TOTODILE_NAMES = ["ワニノコ", "Totodile"];
export const CROCONAW_NAMES = ["アリゲイツ", "Croconaw"];
export const FERALIGATR_NAMES = ["オーダイル", "Feraligatr"];
export const SENTRET_NAMES = ["オタチ", "Sentret"];
export const FURRET_NAMES = ["オオタチ", "Furret"];
export const HOOTHOOT_NAMES = ["ホーホー", "Hoothoot"];
export const NOCTOWL_NAMES = ["ヨルノズク", "Noctowl"];
export const LEDYBA_NAMES = ["レディバ", "Ledyba"];
export const LEDIAN_NAMES = ["レディアン", "Ledian"];
export const SPINARAK_NAMES = ["イトマル", "Spinarak"];
export const ARIADOS_NAMES = ["アリアドス", "Ariados"];
export const CROBAT_NAMES = ["クロバット", "Crobat"];
export const CHINCHOU_NAMES = ["チョンチー", "Chinchou"];
export const LANTURN_NAMES = ["ランターン", "Lanturn"];
export const PICHU_NAMES = ["ピチュー", "Pichu"];
export const CLEFFA_NAMES = ["ピィ", "Cleffa"];
export const IGGLYBUFF_NAMES = ["ププリン", "Igglybuff"];
export const TOGEPI_NAMES = ["トゲピー", "Togepi"];
export const TOGETIC_NAMES = ["トゲチック", "Togetic"];
export const TOGEKISS_NAMES = ["トゲキッス", "Togekiss"];
export const NATU_NAMES = ["ネイティ", "Natu"];
export const XATU_NAMES = ["ネイティオ", "Xatu"];
export const MAREEP_NAMES = ["メリープ", "Mareep"];
export const FLAAFFY_NAMES = ["モココ", "Flaaffy"];
export const AMPHAROS_NAMES = ["デンリュウ", "Ampharos"];
export const BELLOSSOM_NAMES = ["キレイハナ", "Bellossom"];
export const MARILL_NAMES = ["マリル", "Marill"];
export const AZUMARILL_NAMES = ["マリルリ", "Azumarill"];
export const SUDOWOODO_NAMES = ["ウソッキー", "Sudowoodo"];
export const POLITOED_NAMES = ["ニョロトノ", "Politoed"];
export const HOPPIP_NAMES = ["ハネッコ", "Hoppip"];
export const SKIPLOOM_NAMES = ["ポポッコ", "Skiploom"];
export const JUMPLUFF_NAMES = ["ワタッコ", "Jumpluff"];
export const AIPOM_NAMES = ["エイパム", "Aipom"];
export const AMBIPOM_NAMES = ["エテボース", "Ambipom"];
export const SUNKERN_NAMES = ["ヒマナッツ", "Sunkern"];
export const SUNFLORA_NAMES = ["キマワリ", "Sunflora"];
export const YANMA_NAMES = ["ヤンヤンマ", "Yanma"];
export const YANMEGA_NAMES = ["メガヤンマ", "Yanmega"];
export const WOOPER_NAMES = ["ウパー", "Wooper"];
export const PWOOPER_NAMES = ["パルデアウパー", "ウパー（パルデア）", "Paldean Wooper"];
export const QUAGSIRE_NAMES = ["ヌオー", "Quagsire"];
export const ESPEON_NAMES = ["エーフィ", "Espeon"];
export const UMBREON_NAMES = ["ブラッキー", "Umbreon"];
export const MURKROW_NAMES = ["ヤミカラス", "Murkrow"];
export const HONCHKROW_NAMES = ["ドンカラス", "Honchkrow"];
export const SLOWKING_NAMES = ["ヤドキング", "Slowking"];
export const GSLOWKING_NAMES = ["ガラルヤドキング", "ヤドキング（ガラル）", "Galarian Slowking"];
export const MISDREAVUS_NAMES = ["ムウマ", "Misdreavus"];
export const MISMAGIUS_NAMES = ["ムウマージ", "Mismagius"];
export const UNOWN_NAMES = ["アンノーン", "Unown"];
export const WOBBUFFET_NAMES = ["ソーナンス", "Wobbuffet"];
export const GIRAFARIG_NAMES = ["キリンリキ", "Girafarig"];
export const FARIGIRAF_NAMES = ["リキキリン", "Farigiraf"];
export const PINECO_NAMES = ["クヌギダマ", "Pineco"];
export const FORRETRESS_NAMES = ["フォレトス", "Forretress"];
export const DUNSPARCE_NAMES = ["ノコッチ", "Dunsparce"];
export const DUDUNSPARCE_NAMES = ["ノココッチ", "Dudunsparce"];
export const GLIGAR_NAMES = ["グライガー", "Gligar"];
export const GLISCOR_NAMES = ["グライオン", "Gliscor"];
export const SNUBBULL_NAMES = ["ブルー", "Snubbull"];
export const GRANBULL_NAMES = ["グランブル", "Granbull"];
export const QWILFISH_NAMES = ["ハリーセン", "Qwilfish"];
export const HQWILFISH_NAMES = ["ヒスイハリーセン", "ハリーセン（ヒスイ）", "Hisuian Qwilfish"];
export const OVERQWIL_NAMES = ["ハリーマン", "Overqwil"];
export const SCIZOR_NAMES = ["ハッサム", "Scizor"];
export const SHUCKLE_NAMES = ["ツボツボ", "Shuckle"];
export const HERACROSS_NAMES = ["ヘラクロス", "Heracross"];
export const SNEASEL_NAMES = ["ニューラ", "Sneasel"];
export const HSNEASEL_NAMES = ["ヒスイニューラ", "ニューラ（ヒスイ）", "Hisuian Sneasel"];
export const WEAVILE_NAMES = ["マニューラ", "Weavile"];
export const TEDDIURSA_NAMES = ["ヒメグマ", "Teddiursa"];
export const URSARING_NAMES = ["リングマ", "Ursaring"];
export const URSALUNA_NAMES = ["ガチグマ", "Ursaluna"];
export const SLUGMA_NAMES = ["マグマッグ", "Slugma"];
export const MAGCARGO_NAMES = ["マグカルゴ", "Magcargo"];
export const SWINUB_NAMES = ["ウリムー", "Swinub"];
export const PILOSWINE_NAMES = ["イノムー", "Piloswine"];
export const MAMOSWINE_NAMES = ["マンムー", "Mamoswine"];
export const CORSOLA_NAMES = ["サニーゴ", "Corsola"];
export const GCORSOLA_NAMES = ["ガラルサニーゴ", "サニーゴ（ガラル）", "Galarian Corsola"];
export const REMORAID_NAMES = ["テッポウオ", "Remoraid"];
export const OCTILLERY_NAMES = ["オクタン", "Octillery"];
export const DELIBIRD_NAMES = ["デリバード", "Delibird"];
export const MANTINE_NAMES = ["マンタイン", "Mantine"];
export const SKARMORY_NAMES = ["エアームド", "Skarmory"];
export const HOUNDOUR_NAMES = ["デルビル", "Houndour"];
export const HOUNDOOM_NAMES = ["ヘルガー", "Houndoom"];
export const KINGDRA_NAMES = ["キングドラ", "Kingdra"];
export const PHANPY_NAMES = ["ゴマゾウ", "Phanpy"];
export const DONPHAN_NAMES = ["ドンファン", "Donphan"];
export const PORYGON2_NAMES = ["ポリゴン2", "Porygon2"];
export const PORYGONZ_NAMES = ["ポリゴンZ", "Porygon-Z"];
export const STANTLER_NAMES = ["オドシシ", "Stantler"];
export const WYRDEER_NAMES = ["アヤシシ", "Wyrdeer"];
export const SMEARGLE_NAMES = ["ドーブル", "Smeargle"];
export const TYROGUE_NAMES = ["バルキー", "Tyrogue"];
export const HITMONTOP_NAMES = ["カポエラー", "Hitmontop"];
export const SMOOCHUM_NAMES = ["ムチュール", "Smoochum"];
export const ELEKID_NAMES = ["エレキッド", "Elekid"];
export const MAGBY_NAMES = ["ブビィ", "Magby"];
export const MILTANK_NAMES = ["ミルタンク", "Miltank"];
export const BLISSEY_NAMES = ["ハピナス", "Blissey"];
export const RAIKOU_NAMES = ["ライコウ", "Raikou"];
export const ENTEI_NAMES = ["エンテイ", "Entei"];
export const SUICUNE_NAMES = ["スイクン", "Suicune"];
export const LARVITAR_NAMES = ["ヨーギラス", "Larvitar"];
export const PUPITAR_NAMES = ["サナギラス", "Pupitar"];
export const TYRANITAR_NAMES = ["バンギラス", "Tyranitar"];
export const LUGIA_NAMES = ["ルギア", "るぎあ", "Lugia"];
export const KANARI_NAMES = ["カナリィ", "かなりぃ", "カナリイ", "Canari"];
export const HOOH_NAMES = ["ホウオウ", "Ho-Oh"];
export const CELEBI_NAMES = ["セレビィ", "Celebi"];


// ゼニガメ (Squirtle): element water, みずでっぽう and アクアテール.
export function squirtleCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "水辺の小さな亀",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 120,
    atk: 20,
    intel: 24,
    def: 18,
    spd: 19,
    skill1Name: "みずでっぽう",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "アクアテール",
    skill2Power: 170,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "squirtle",
      form: "beast",
      skin: "#5aa7d6",
      hairStyle: 0,
      hair: "#4a90c4",
      primary: "#4a90c4",
      secondary: "#f7e8c8",
      accent: "#8a5a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3350", bgBottom: "#04101e", pattern: "waves", effect: "bubbles", effectColor: "#5ac8e8" },
  };
}

// カメール (Wartortle): element water, アクアテール and みずのはどう.
export function wartortleCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "青き甲羅の戦士",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 145,
    atk: 26,
    intel: 28,
    def: 22,
    spd: 22,
    skill1Name: "アクアテール",
    skill1Power: 190,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "みずのはどう",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "wartortle",
      form: "beast",
      skin: "#4a86c8",
      hairStyle: 0,
      hair: "#3a6cb0",
      primary: "#3a6cb0",
      secondary: "#f7e8c8",
      accent: "#6e4520",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3350", bgBottom: "#04101e", pattern: "waves", effect: "bubbles", effectColor: "#5ac8e8" },
  };
}

// カメックス (Blastoise): element water, ハイドロポンプ and ハイドロカノン.
export function blastoiseCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "大砲を背負う水の要塞",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 175,
    atk: 32,
    intel: 30,
    def: 28,
    spd: 24,
    skill1Name: "ハイドロポンプ",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "ハイドロカノン",
    skill2Power: 280,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "blastoise",
      form: "beast",
      skin: "#3f74b8",
      hairStyle: 0,
      hair: "#33548c",
      primary: "#33548c",
      secondary: "#f0e2c0",
      accent: "#7a5230",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3350", bgBottom: "#04101e", pattern: "waves", effect: "bubbles", effectColor: "#5ac8e8" },
  };
}

// カメックス（キョダイマックス） (fixed SSR, player
// spec 2026-12-17): こうらポケモン, ウォータ・メタル,
// HP1380 (pinned), こうげき42, すばやさ32. Ability
// ダイシェルアーマー: damage taken -15%, status
// ailments negated at 30% (battle.tsx).
// キョダイホウゲキ 260 遠単 ウォータ, すばやさ-1
// 30%; ダイストリーム 140 遠全 ウォータ CT2,
// 拘束30%. Also reached by item ダイキノコ on
// カメックス (form in game.ts
// blastoiseGigantamaxForm, remaining HP carries
// over). Art embedded-art/blastoise-gigantamax-art.webp.
export function blastoiseGigantamaxCard(name: string): GeneratedCard {
  const base = blastoiseCard(name);
  return {
    ...base,
    name: "カメックス（キョダイマックス）",
    epithet: "こうらポケモン",
    elementId: "water",
    subElementId: "metal",
    hp: 1380,
    atk: 42,
    spd: 32,
    skill1Name: "キョダイホウゲキ",
    skill1Power: 260,
    skill1Desc: "甲羅の大砲から高圧の水流を遠距離から相手1体へ叩きつける。命中した相手のすばやさを30%の確率で1段階低下させる。",
    skill1Element: "water",
    skill2Name: "ダイストリーム",
    skill2Power: 140,
    skill2Desc: "巨大な渦潮を遠距離から敵全体へ放つ。命中した相手に30%の確率で拘束状態にする。使った後は2ターン使えない。",
    skill2Element: "water",
    abilityName: "ダイシェルアーマー",
    abilityDesc: "受けるダメージが15%軽減される。状態異常を30%の確率で無効化する。",
    appearance: { ...base.appearance, species: "blastoise-gigantamax" },
  };
}

// チコリータ (Chikorita): element wind, はっぱカッター and つるのムチ.
export function chikoritaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "葉っぱの子",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 115,
    atk: 18,
    intel: 24,
    def: 16,
    spd: 16,
    skill1Name: "はっぱカッター",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "つるのムチ",
    skill2Power: 140,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "chikorita",
      form: "beast",
      skin: "#a8d68f",
      hairStyle: 0,
      hair: "#8fbf6f",
      primary: "#8fbf6f",
      secondary: "#f7ecc8",
      accent: "#4a8a3a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// ベイリーフ (Bayleef): element wind, はっぱカッター and ソーラービーム.
export function bayleefCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "香る葉の戦士",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 140,
    atk: 23,
    intel: 28,
    def: 20,
    spd: 19,
    skill1Name: "はっぱカッター",
    skill1Power: 150,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "ソーラービーム",
    skill2Power: 230,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "bayleef",
      form: "beast",
      skin: "#9ccb7a",
      hairStyle: 0,
      hair: "#7cab54",
      primary: "#7cab54",
      secondary: "#f7ecc8",
      accent: "#3f7a30",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// メガニウム (Meganium): element wind, はなびらのまい and ソーラービーム.
export function meganiumCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "花香る巨獣",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 170,
    atk: 27,
    intel: 34,
    def: 24,
    spd: 15,
    skill1Name: "はなびらのまい",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "ソーラービーム",
    skill2Power: 260,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "meganium",
      form: "beast",
      skin: "#93c46e",
      hairStyle: 0,
      hair: "#74a84e",
      primary: "#74a84e",
      secondary: "#f7ecc8",
      accent: "#e88aa0",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}

// ヒノアラシ (Cyndaquil): element flame, ひのこ and かえんほうしゃ.
export function cyndaquilCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "背中に火を灯すもの",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 115,
    atk: 20,
    intel: 24,
    def: 14,
    spd: 20,
    skill1Name: "ひのこ",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "かえんほうしゃ",
    skill2Power: 170,
    skill2Desc: null,
    skill2Element: "flame",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "cyndaquil",
      form: "beast",
      skin: "#7a9cc4",
      hairStyle: 0,
      hair: "#5a84b0",
      primary: "#5a84b0",
      secondary: "#f7e8c8",
      accent: "#f47a2a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}

// マグマラシ (Quilava): element flame, ほのおのパンチ and かえんほうしゃ.
export function quilavaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "燃える炎の戦士",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 140,
    atk: 25,
    intel: 28,
    def: 18,
    spd: 24,
    skill1Name: "ほのおのパンチ",
    skill1Power: 180,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "かえんほうしゃ",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "flame",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "quilava",
      form: "beast",
      skin: "#6a90bc",
      hairStyle: 0,
      hair: "#4a74a4",
      primary: "#4a74a4",
      secondary: "#f7e8c8",
      accent: "#f47a2a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}

// バクフーン (Typhlosion): element flame, かえんほうしゃ and ふんか.
export function typhlosionCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "噴火の如き炎獣",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 172,
    atk: 31,
    intel: 32,
    def: 22,
    spd: 28,
    skill1Name: "かえんほうしゃ",
    skill1Power: 230,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "ふんか",
    skill2Power: 270,
    skill2Desc: null,
    skill2Element: "flame",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "typhlosion",
      form: "beast",
      skin: "#5f86b4",
      hairStyle: 0,
      hair: "#42648f",
      primary: "#42648f",
      secondary: "#f7e8c8",
      accent: "#f4532a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}

// ワニノコ (Totodile): element water, みずでっぽう and アクアテール.
export function totodileCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "大きな顎の子",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 118,
    atk: 21,
    intel: 20,
    def: 16,
    spd: 18,
    skill1Name: "みずでっぽう",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "アクアテール",
    skill2Power: 160,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "totodile",
      form: "beast",
      skin: "#5aa7d6",
      hairStyle: 0,
      hair: "#4a90c4",
      primary: "#4a90c4",
      secondary: "#f7e8c8",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3350", bgBottom: "#04101e", pattern: "waves", effect: "bubbles", effectColor: "#5ac8e8" },
  };
}

// アリゲイツ (Croconaw): element water, アクアテール and こおりのキバ.
export function croconawCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "荒い顎の戦士",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 142,
    atk: 26,
    intel: 24,
    def: 20,
    spd: 21,
    skill1Name: "アクアテール",
    skill1Power: 190,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "こおりのキバ",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "ice",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "croconaw",
      form: "beast",
      skin: "#4a90c4",
      hairStyle: 0,
      hair: "#3a74a8",
      primary: "#3a74a8",
      secondary: "#f7e8c8",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3350", bgBottom: "#04101e", pattern: "waves", effect: "bubbles", effectColor: "#5ac8e8" },
  };
}

// オーダイル (Feraligatr): element water, ハイドロポンプ and たきのぼり.
export function feraligatrCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "大顎の暴君",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 175,
    atk: 33,
    intel: 26,
    def: 24,
    spd: 23,
    skill1Name: "ハイドロポンプ",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "たきのぼり",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "feraligatr",
      form: "beast",
      skin: "#3f7cb8",
      hairStyle: 0,
      hair: "#2f5f94",
      primary: "#2f5f94",
      secondary: "#f0e2c0",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3350", bgBottom: "#04101e", pattern: "waves", effect: "bubbles", effectColor: "#5ac8e8" },
  };
}

// オタチ (Sentret): element normal, たいあたり and スピードスター.
export function sentretCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "見張り番の子",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 100,
    atk: 15,
    intel: 14,
    def: 10,
    spd: 14,
    skill1Name: "たいあたり",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "スピードスター",
    skill2Power: 160,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "sentret",
      form: "beast",
      skin: "#b08954",
      hairStyle: 0,
      hair: "#9a7440",
      primary: "#9a7440",
      secondary: "#f7ecc8",
      accent: "#6e4a22",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#2a2c38", bgBottom: "#0c0d14", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" },
  };
}

// オオタチ (Furret): element normal, たいあたり and スピードスター.
export function furretCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "長い体の斥候",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 150,
    atk: 24,
    intel: 20,
    def: 16,
    spd: 32,
    skill1Name: "たいあたり",
    skill1Power: 170,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "スピードスター",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "furret",
      form: "beast",
      skin: "#c09a62",
      hairStyle: 0,
      hair: "#a87f46",
      primary: "#a87f46",
      secondary: "#f7ecc8",
      accent: "#6e4a22",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#2a2c38", bgBottom: "#0c0d14", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" },
  };
}

// ホーホー (Hoothoot): element normal with a wind sub element, つつく and ねんりき.
export function hoothootCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "時を告げる鳥",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 105,
    atk: 14,
    intel: 20,
    def: 12,
    spd: 17,
    skill1Name: "つつく",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "ねんりき",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "light",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "hoothoot",
      form: "bird",
      skin: "#a87f46",
      hairStyle: 0,
      hair: "#8f6834",
      primary: "#8f6834",
      secondary: "#f7ecc8",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#e23a2e",
    },
    scene: { bgTop: "#2a2c38", bgBottom: "#0c0d14", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" },
  };
}

// ヨルノズク (Noctowl): element normal with a wind sub element, エアスラッシュ and サイコキネシス.
export function noctowlCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "夜の賢者",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 160,
    atk: 22,
    intel: 30,
    def: 18,
    spd: 24,
    skill1Name: "エアスラッシュ",
    skill1Power: 210,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "サイコキネシス",
    skill2Power: 230,
    skill2Desc: null,
    skill2Element: "light",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "noctowl",
      form: "bird",
      skin: "#9a7440",
      hairStyle: 0,
      hair: "#7d5a2c",
      primary: "#7d5a2c",
      secondary: "#f7ecc8",
      accent: "#e8c33a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#e23a2e",
    },
    scene: { bgTop: "#2a2c38", bgBottom: "#0c0d14", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" },
  };
}

// レディバ (Ledyba): element wind, むしのていこう and ぎんいろのかぜ.
export function ledybaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "星模様のてんとう虫",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 95,
    atk: 13,
    intel: 16,
    def: 11,
    spd: 18,
    skill1Name: "むしのていこう",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "ぎんいろのかぜ",
    skill2Power: 140,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "ledyba",
      form: "beast",
      skin: "#e05a3a",
      hairStyle: 0,
      hair: "#c9452a",
      primary: "#c9452a",
      secondary: "#f7ecc8",
      accent: "#20242e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#14402a", bgBottom: "#061a10", pattern: "aurora", effect: "leaves", effectColor: "#63d68f" },
  };
}
