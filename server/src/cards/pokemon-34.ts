// @ts-nocheck
// ポケモン・固定カード（続き）
// カードデータ（作品別ファイル。旧 generate.ts L62845-L64044）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。

export function rillaboomCard(name) {
  return {
    name,
    epithet: "轟音の森ゴリラ",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 175,
    atk: 32,
    intel: 29,
    def: 26,
    spd: 24,
    skill1Name: "ドラムアタック",
    skill1Power: 260,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "ウッドハンマー",
    skill2Power: 250,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "rillaboom",
      form: "beast",
      skin: "#a5d6a7",
      hairStyle: 0,
      hair: "#2e7d32",
      primary: "#2e7d32",
      secondary: "#4e342e",
      accent: "#a1887f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
// ゴリランダー（キョダイマックス） (fixed SSR, player
// spec 2026-12-17): ドラムポケモン, リーフ・バトル,
// HP1340 (pinned in remapHpForBalance), こうげき43,
// すばやさ36. Ability グラスメイカー: round end,
// heals whole ally side 3% max HP (battle.tsx).
// キョダイコランダ 260 遠単 リーフ, 拘束30%;
// ダイソウゲン 140 遠全 リーフ CT2, すばやさ-1 30%.
// Also reached by item ダイキノコ on ゴリランダー
// (form in game.ts rillaboomGigantamaxForm, remaining
// HP carries over). Art
// embedded-art/rillaboom-gigantamax-art.webp.
export function rillaboomGigantamaxCard(name) {
  const base = rillaboomCard(name);
  return {
    ...base,
    name: "ゴリランダー（キョダイマックス）",
    epithet: "ドラムポケモン",
    elementId: "leaf",
    subElementId: "brave",
    hp: 1340,
    atk: 43,
    spd: 36,
    skill1Name: "キョダイコランダ",
    skill1Power: 260,
    skill1Desc: "ドラムの音波と根を遠距離から相手1体へ放つ。命中した相手に30%の確率で拘束状態にする。",
    skill1Element: "leaf",
    skill2Name: "ダイソウゲン",
    skill2Power: 140,
    skill2Desc: "草原の力を遠距離から敵全体へ放つ。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "leaf",
    abilityName: "グラスメイカー",
    abilityDesc: "ターン終了時、味方全体が最大HPの3%回復する。",
    appearance: { ...base.appearance, species: "rillaboom-gigantamax" },
  };
}

export function scorbunnyCard(name) {
  return {
    name,
    epithet: "火花蹴りの兎",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 105,
    atk: 17,
    intel: 14,
    def: 13,
    spd: 24,
    skill1Name: "ひのこ",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "でんこうせっか",
    skill2Power: 130,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "scorbunny",
      form: "beast",
      skin: "#eceff1",
      hairStyle: 0,
      hair: "#f5f5f5",
      primary: "#f5f5f5",
      secondary: "#e0e0e0",
      accent: "#ff7043",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" }
  };
}
export function rabootCard(name) {
  return {
    name,
    epithet: "反抗期の蹴撃兎",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 130,
    atk: 22,
    intel: 19,
    def: 16,
    spd: 28,
    skill1Name: "かえんボール",
    skill1Power: 170,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "とびげり",
    skill2Power: 160,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "raboot",
      form: "beast",
      skin: "#b0bec5",
      hairStyle: 0,
      hair: "#546e7a",
      primary: "#546e7a",
      secondary: "#37474f",
      accent: "#ff7043",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" }
  };
}
export function cinderaceCard(name) {
  return {
    name,
    epithet: "炎蹴のストライカー",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 165,
    atk: 30,
    intel: 27,
    def: 22,
    spd: 34,
    skill1Name: "かえんボール",
    skill1Power: 260,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "とびひざげり",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "cinderace",
      form: "beast",
      skin: "#eceff1",
      hairStyle: 0,
      hair: "#f5f5f5",
      primary: "#f5f5f5",
      secondary: "#e0e0e0",
      accent: "#e53935",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" }
  };
}
// エースバーン（キョダイマックス） (fixed SSR, player
// spec 2026-12-17): ストライカーポケモン,
// ファイア・バトル, HP1310 (pinned in
// remapHpForBalance), こうげき44, すばやさ48. Ability
// リベロ: on attack own element becomes the skill's
// element, same-type skills +15% (battle.tsx
// yorPowerLifts). キョダイカキュウ 270 遠単 ファイア,
// やけど30%; ダイバーン 140 遠全 ファイア CT2,
// こうげき-1 30%. Also reached by item ダイキノコ on
// エースバーン (form in game.ts
// cinderaceGigantamaxForm, remaining HP carries
// over). Art embedded-art/cinderace-gigantamax-art.webp.
export function cinderaceGigantamaxCard(name) {
  const base = cinderaceCard(name);
  return {
    ...base,
    name: "エースバーン（キョダイマックス）",
    epithet: "ストライカーポケモン",
    elementId: "flame",
    subElementId: "brave",
    hp: 1310,
    atk: 44,
    spd: 48,
    skill1Name: "キョダイカキュウ",
    skill1Power: 270,
    skill1Desc: "巨大な炎のボールを遠距離から相手1体へ蹴り込む。命中した相手に30%の確率でやけど状態にする。",
    skill1Element: "flame",
    skill2Name: "ダイバーン",
    skill2Power: 140,
    skill2Desc: "炎の波を遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "flame",
    abilityName: "リベロ",
    abilityDesc: "攻撃する時、自身の属性がそのわざの属性に変わる。同じ属性のわざの与ダメが15%アップする。",
    appearance: { ...base.appearance, species: "cinderace-gigantamax" },
  };
}

export function sobbleCard(name) {
  return {
    name,
    epithet: "涙目の水トカゲ",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 100,
    atk: 14,
    intel: 11,
    def: 14,
    spd: 24,
    skill1Name: "みずでっぽう",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "うずしお",
    skill2Power: 140,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "sobble",
      form: "beast",
      skin: "#90caf9",
      hairStyle: 0,
      hair: "#64b5f6",
      primary: "#64b5f6",
      secondary: "#bbdefb",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0a2f5e", bgBottom: "#030f1f", pattern: "waves", effect: "bubbles", effectColor: "#5ab8f4" }
  };
}
export function drizzileCard(name) {
  return {
    name,
    epithet: "水鉄砲の策士",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 125,
    atk: 20,
    intel: 17,
    def: 16,
    spd: 26,
    skill1Name: "みずでっぽう",
    skill1Power: 150,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "ねらいうち",
    skill2Power: 190,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "drizzile",
      form: "beast",
      skin: "#90caf9",
      hairStyle: 0,
      hair: "#5e35b1",
      primary: "#5e35b1",
      secondary: "#7e57c2",
      accent: "#311b92",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0a2f5e", bgBottom: "#030f1f", pattern: "waves", effect: "bubbles", effectColor: "#5ab8f4" }
  };
}
export function inteleonCard(name) {
  return {
    name,
    epithet: "狙撃のスパイ",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 160,
    atk: 28,
    intel: 25,
    def: 20,
    spd: 34,
    skill1Name: "ねらいうち",
    skill1Power: 260,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "ハイドロポンプ",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "inteleon",
      form: "beast",
      skin: "#90caf9",
      hairStyle: 0,
      hair: "#1e88e5",
      primary: "#1e88e5",
      secondary: "#37474f",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0a2f5e", bgBottom: "#030f1f", pattern: "waves", effect: "bubbles", effectColor: "#5ab8f4" }
  };
}
// インテレオン（キョダイマックス） (fixed SSR, player
// spec 2026-12-17): シークレットエージェントポケモン,
// ウォータ・フェイカー, HP1290 (pinned in
// remapHpForBalance), こうげき44, すばやさ50. Ability
// スナイパー: 30% critical (battle.tsx calcDamage).
// キョダイソゲキ 250 遠単 ウォータ, 能力上昇解除30%;
// ダイストリーム 120 遠全 ウォータ CT2, すばやさ-1
// 30%. Also reached by item ダイキノコ on
// インテレオン (form in game.ts
// inteleonGigantamaxForm, remaining HP carries over).
// Art embedded-art/inteleon-gigantamax-art.webp.
export function inteleonGigantamaxCard(name) {
  const base = inteleonCard(name);
  return {
    ...base,
    name: "インテレオン（キョダイマックス）",
    epithet: "シークレットエージェントポケモン",
    elementId: "water",
    subElementId: "faker",
    hp: 1290,
    atk: 44,
    spd: 50,
    skill1Name: "キョダイソゲキ",
    skill1Power: 250,
    skill1Desc: "水の弾丸を遠距離から相手1体へ撃ち抜く。命中した相手の能力上昇を30%の確率で解除する。",
    skill1Element: "water",
    skill2Name: "ダイストリーム",
    skill2Power: 120,
    skill2Desc: "水流を遠距離から敵全体へ放つ。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "water",
    abilityName: "スナイパー",
    abilityDesc: "クリティカル率が20%になる（基本5%込み）。",
    appearance: { ...base.appearance, species: "inteleon-gigantamax" },
  };
}

export function skwovetCard(name) {
  return {
    name,
    epithet: "頬袋の欲張り鼠",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 110,
    atk: 19,
    intel: 16,
    def: 16,
    spd: 12,
    skill1Name: "かみつく",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "たいあたり",
    skill2Power: 110,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "skwovet",
      form: "beast",
      skin: "#d7ccc8",
      hairStyle: 0,
      hair: "#a1887f",
      primary: "#a1887f",
      secondary: "#8d6e63",
      accent: "#6d4c41",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#2b3040", bgBottom: "#0c0f16", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" }
  };
}
export function greedentCard(name) {
  return {
    name,
    epithet: "木の実倉庫の主",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 150,
    atk: 27,
    intel: 24,
    def: 22,
    spd: 14,
    skill1Name: "かみくだく",
    skill1Power: 210,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "のしかかり",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "greedent",
      form: "beast",
      skin: "#ffcc80",
      hairStyle: 0,
      hair: "#a1887f",
      primary: "#a1887f",
      secondary: "#8d6e63",
      accent: "#e53935",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#2b3040", bgBottom: "#0c0f16", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" }
  };
}
export function rookideeCard(name) {
  return {
    name,
    epithet: "小さな青烏",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 100,
    atk: 15,
    intel: 12,
    def: 16,
    spd: 22,
    skill1Name: "ついばむ",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "ドリルくちばし",
    skill2Power: 160,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "rookidee",
      form: "bird",
      skin: "#90caf9",
      hairStyle: 0,
      hair: "#1e88e5",
      primary: "#1e88e5",
      secondary: "#37474f",
      accent: "#e53935",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export function corvisquireCard(name) {
  return {
    name,
    epithet: "蒼翼の若烏",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 125,
    atk: 20,
    intel: 17,
    def: 18,
    spd: 26,
    skill1Name: "エアスラッシュ",
    skill1Power: 180,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "ドリルくちばし",
    skill2Power: 180,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "corvisquire",
      form: "bird",
      skin: "#90caf9",
      hairStyle: 0,
      hair: "#1565c0",
      primary: "#1565c0",
      secondary: "#263238",
      accent: "#78909c",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export function corviknightCard(name) {
  return {
    name,
    epithet: "鋼鎧の大烏",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 170,
    atk: 26,
    intel: 23,
    def: 30,
    spd: 24,
    skill1Name: "ドリルくちばし",
    skill1Power: 230,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "アイアンヘッド",
    skill2Power: 230,
    skill2Desc: null,
    skill2Element: "metal",
    abilityName: null,
    abilityDesc: null,
    subElementId: "metal",
    appearance: {
      species: "corviknight",
      form: "bird",
      skin: "#90a4ae",
      hairStyle: 0,
      hair: "#37474f",
      primary: "#37474f",
      secondary: "#263238",
      accent: "#b71c1c",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
// アーマーガア（キョダイマックス） (fixed SSR, player
// spec 2026-12-17): カラスポケモン, メタル・ウィンド,
// HP1350 (pinned in remapHpForBalance), こうげき41,
// すばやさ36. Ability ミラーアーマー: 能力低下を相手に
// 跳ね返す (battle.tsx changeStage + rider reflection).
// キョダイフウゲキ 260 遠単 ウィンド, 能力上昇解除;
// ダイジェット 140 遠全 ウィンド CT2, すばやさ-1 30%. Also reached by item ダイキノコ on
// アーマーガア (form in game.ts corviknightGigantamaxForm,
// remaining HP carries over).
// Art embedded-art/corviknight-gigantamax-art.webp.
export function corviknightGigantamaxCard(name) {
  const base = corviknightCard(name);
  return {
    ...base,
    name: "アーマーガア（キョダイマックス）",
    epithet: "カラスポケモン",
    elementId: "metal",
    subElementId: "wind",
    hp: 1350,
    atk: 41,
    spd: 36,
    skill1Name: "キョダイフウゲキ",
    skill1Power: 260,
    skill1Desc: "巨大な翼から遠距離で相手1体へ暴風を放つ。命中した相手の能力上昇を解除する。",
    skill1Element: "wind",
    skill2Name: "ダイジェット",
    skill2Power: 140,
    skill2Desc: "旋風を遠距離から敵全体へ放つ。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "wind",
    abilityName: "ミラーアーマー",
    abilityDesc: "能力低下効果を相手に跳ね返す。",
    appearance: { ...base.appearance, species: "corviknight-gigantamax" },
  };
}

export function blipbugCard(name) {
  return {
    name,
    epithet: "レーダーの幼虫",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 95,
    atk: 13,
    intel: 10,
    def: 14,
    spd: 16,
    skill1Name: "むしくい",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "ねんりき",
    skill2Power: 120,
    skill2Desc: null,
    skill2Element: "light",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "blipbug",
      form: "beast",
      skin: "#90caf9",
      hairStyle: 0,
      hair: "#64b5f6",
      primary: "#64b5f6",
      secondary: "#bbdefb",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export function dottlerCard(name) {
  return {
    name,
    epithet: "殻ドームの念虫",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 115,
    atk: 14,
    intel: 11,
    def: 24,
    spd: 10,
    skill1Name: "ねんりき",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "light",
    skill2Name: "むしのていこう",
    skill2Power: 110,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "light",
    appearance: {
      species: "dottler",
      form: "golem",
      skin: "#fff59d",
      hairStyle: 0,
      hair: "#f9a825",
      primary: "#f9a825",
      secondary: "#f57f17",
      accent: "#64b5f6",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export function orbeetleCard(name) {
  return {
    name,
    epithet: "宇宙眼の天道虫",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 150,
    atk: 20,
    intel: 17,
    def: 26,
    spd: 28,
    skill1Name: "サイコキネシス",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "light",
    skill2Name: "むしのさざめき",
    skill2Power: 230,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "light",
    appearance: {
      species: "orbeetle",
      form: "beast",
      skin: "#ef9a9a",
      hairStyle: 0,
      hair: "#c62828",
      primary: "#c62828",
      secondary: "#37474f",
      accent: "#64b5f6",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
// イオルブ（キョダイマックス） (fixed SR, player spec
// 2026-12-17): ななつぼしポケモン, サイコ・リーフ,
// HP1270 (pinned in remapHpForBalance), こうげき37,
// すばやさ38. Ability テレパシー: 味方攻撃を受けない、
// サイコぼうぎょが上がって受けるダメージ30%減 (battle.tsx). キョダイテンドウ
// 250 遠単 サイコ, 幻30%; ダイサイコ 130 遠全 サイコ
// CT2, こうげき-1 30%. Also reached by item ダイキノコ
// on イオルブ (form in game.ts orbeetleGigantamaxForm,
// remaining HP carries over).
// Art embedded-art/orbeetle-gigantamax-art.webp.
export function orbeetleGigantamaxCard(name) {
  const base = orbeetleCard(name);
  return {
    ...base,
    name: "イオルブ（キョダイマックス）",
    epithet: "ななつぼしポケモン",
    elementId: "psycho",
    subElementId: "leaf",
    hp: 1270,
    atk: 37,
    spd: 38,
    skill1Name: "キョダイテンドウ",
    skill1Power: 250,
    skill1Desc: "巨大な円盤から遠距離で相手1体へ念力を放つ。命中した相手に30%の確率で幻状態にする。",
    skill1Element: "psycho",
    skill2Name: "ダイサイコ",
    skill2Power: 130,
    skill2Desc: "サイコエネルギーを遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "psycho",
    abilityName: "テレパシー",
    abilityDesc: "味方の攻撃を受けない。サイコの攻撃を受けた時、ぼうぎょが上がって受けるダメージを30%減らす。",
    appearance: { ...base.appearance, species: "orbeetle-gigantamax" },
  };
}

export function nickitCard(name) {
  return {
    name,
    epithet: "泥棒狐の子",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 105,
    atk: 16,
    intel: 13,
    def: 14,
    spd: 26,
    skill1Name: "かみつく",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "でんこうせっか",
    skill2Power: 130,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "nickit",
      form: "beast",
      skin: "#ffcc80",
      hairStyle: 0,
      hair: "#e65100",
      primary: "#e65100",
      secondary: "#bf360c",
      accent: "#37474f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#27124d", bgBottom: "#090514", pattern: "stars", effect: "motes", effectColor: "#9a5cf0" }
  };
}
export function thievulCard(name) {
  return {
    name,
    epithet: "紳士な泥棒狐",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 145,
    atk: 22,
    intel: 19,
    def: 18,
    spd: 30,
    skill1Name: "つじぎり",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "かみくだく",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "thievul",
      form: "beast",
      skin: "#ffab91",
      hairStyle: 0,
      hair: "#bf360c",
      primary: "#bf360c",
      secondary: "#4e342e",
      accent: "#eceff1",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#27124d", bgBottom: "#090514", pattern: "stars", effect: "motes", effectColor: "#9a5cf0" }
  };
}
export function gossifleurCard(name) {
  return {
    name,
    epithet: "歌う綿花",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 100,
    atk: 13,
    intel: 10,
    def: 16,
    spd: 14,
    skill1Name: "はっぱカッター",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "うたう",
    skill2Power: 90,
    skill2Desc: null,
    skill2Element: "lovely",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "gossifleur",
      form: "plant",
      skin: "#fff59d",
      hairStyle: 0,
      hair: "#f9a825",
      primary: "#f9a825",
      secondary: "#fffde7",
      accent: "#e53935",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export function eldegossCard(name) {
  return {
    name,
    epithet: "綿帽子の歌姫",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 130,
    atk: 16,
    intel: 13,
    def: 22,
    spd: 20,
    skill1Name: "リーフストーム",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "マジカルリーフ",
    skill2Power: 160,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "eldegoss",
      form: "plant",
      skin: "#fff9c4",
      hairStyle: 0,
      hair: "#f1f8e9",
      primary: "#f1f8e9",
      secondary: "#dcedc8",
      accent: "#f9a825",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export function woolooCard(name) {
  return {
    name,
    epithet: "丸毛の羊",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 110,
    atk: 15,
    intel: 12,
    def: 20,
    spd: 16,
    skill1Name: "たいあたり",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "とっしん",
    skill2Power: 160,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "wooloo",
      form: "beast",
      skin: "#eceff1",
      hairStyle: 0,
      hair: "#f5f5f5",
      primary: "#f5f5f5",
      secondary: "#e0e0e0",
      accent: "#5d4037",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#2b3040", bgBottom: "#0c0f16", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" }
  };
}
export function dubwoolCard(name) {
  return {
    name,
    epithet: "弾む毛玉の羊",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 150,
    atk: 24,
    intel: 21,
    def: 28,
    spd: 22,
    skill1Name: "とっしん",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "のしかかり",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "dubwool",
      form: "beast",
      skin: "#eceff1",
      hairStyle: 0,
      hair: "#e0e0e0",
      primary: "#e0e0e0",
      secondary: "#bdbdbd",
      accent: "#5d4037",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#2b3040", bgBottom: "#0c0f16", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" }
  };
}
export function chewtleCard(name) {
  return {
    name,
    epithet: "噛みつき小亀",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 105,
    atk: 18,
    intel: 15,
    def: 16,
    spd: 20,
    skill1Name: "かみつく",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "みずでっぽう",
    skill2Power: 110,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "chewtle",
      form: "beast",
      skin: "#80deea",
      hairStyle: 0,
      hair: "#4db6ac",
      primary: "#4db6ac",
      secondary: "#a5d6a7",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0a2f5e", bgBottom: "#030f1f", pattern: "waves", effect: "bubbles", effectColor: "#5ab8f4" }
  };
}
export function drednawCard(name) {
  return {
    name,
    epithet: "岩顎の大亀",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 155,
    atk: 30,
    intel: 27,
    def: 26,
    spd: 22,
    skill1Name: "かみくだく",
    skill1Power: 230,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "ロックブラスト",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: "earth",
    appearance: {
      species: "drednaw",
      form: "beast",
      skin: "#80cbc4",
      hairStyle: 0,
      hair: "#00897b",
      primary: "#00897b",
      secondary: "#78909c",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0a2f5e", bgBottom: "#030f1f", pattern: "waves", effect: "bubbles", effectColor: "#5ab8f4" }
  };
}
// カジリガメ（キョダイマックス） (fixed SR, player spec 2026-12-17): かみつきポケモン, ウォータ・グラウンド, HP1340 (pinned), こうげき40, すばやさ28. がんじょう (battle.tsx). Also ダイキノコ on カジリガメ (game.ts drednawGigantamaxForm). Art embedded-art/drednaw-gigantamax-art.webp.
export function drednawGigantamaxCard(name) {
  const base = drednawCard(name);
  return {
    ...base,
    name: "カジリガメ（キョダイマックス）",
    epithet: "かみつきポケモン",
    elementId: "water",
    subElementId: "earth",
    hp: 1340,
    atk: 40,
    spd: 28,
    skill1Name: "キョダイガンジン",
    skill1Power: 260,
    skill1Desc: "山のような甲羅で近距離から相手1体を押し潰す。命中した相手に25%の確率ですくみ状態にする。",
    skill1Element: "earth",
    skill2Name: "ダイロック",
    skill2Power: 130,
    skill2Desc: "岩を遠距離から敵全体へ降らせる。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "earth",
    abilityName: "がんじょう",
    abilityDesc: "HPが満タンの時に倒される攻撃を受けた場合、1試合に1回、HP1で耐える。",
    appearance: { ...base.appearance, species: "drednaw-gigantamax" },
  };
}

export function yamperCard(name) {
  return {
    name,
    epithet: "元気な電気犬",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 105,
    atk: 16,
    intel: 13,
    def: 14,
    spd: 12,
    skill1Name: "スパーク",
    skill1Power: 140,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "かみつく",
    skill2Power: 120,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "yamper",
      form: "beast",
      skin: "#fff59d",
      hairStyle: 0,
      hair: "#a5d6a7",
      primary: "#a5d6a7",
      secondary: "#fffde7",
      accent: "#fb8c00",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#33300e", bgBottom: "#100e04", pattern: "rays", effect: "bolts", effectColor: "#f4c92f" }
  };
}
export function boltundCard(name) {
  return {
    name,
    epithet: "電光の猟犬",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 145,
    atk: 24,
    intel: 21,
    def: 18,
    spd: 34,
    skill1Name: "かみなり",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "かみくだく",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "boltund",
      form: "beast",
      skin: "#fff59d",
      hairStyle: 0,
      hair: "#f9a825",
      primary: "#f9a825",
      secondary: "#a5d6a7",
      accent: "#37474f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#33300e", bgBottom: "#100e04", pattern: "rays", effect: "bolts", effectColor: "#f4c92f" }
  };
}
export function rolycolyCard(name) {
  return {
    name,
    epithet: "石炭の小車輪",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 100,
    atk: 14,
    intel: 11,
    def: 18,
    spd: 14,
    skill1Name: "いわおとし",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "たいあたり",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "rolycoly",
      form: "golem",
      skin: "#90a4ae",
      hairStyle: 0,
      hair: "#37474f",
      primary: "#37474f",
      secondary: "#263238",
      accent: "#ff7043",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3410", bgBottom: "#170f04", pattern: "rings", effect: "motes", effectColor: "#e8c85a" }
  };
}
export function carkolCard(name) {
  return {
    name,
    epithet: "炭トロッコ",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 135,
    atk: 20,
    intel: 17,
    def: 26,
    spd: 12,
    skill1Name: "がんせきほう",
    skill1Power: 180,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "かえんぐるま",
    skill2Power: 190,
    skill2Desc: null,
    skill2Element: "flame",
    abilityName: null,
    abilityDesc: null,
    subElementId: "flame",
    appearance: {
      species: "carkol",
      form: "golem",
      skin: "#90a4ae",
      hairStyle: 0,
      hair: "#37474f",
      primary: "#37474f",
      secondary: "#263238",
      accent: "#ff7043",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3410", bgBottom: "#170f04", pattern: "rings", effect: "motes", effectColor: "#e8c85a" }
  };
}
export function coalossalCard(name) {
  return {
    name,
    epithet: "石炭山の巨人",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 175,
    atk: 26,
    intel: 23,
    def: 32,
    spd: 10,
    skill1Name: "ストーンエッジ",
    skill1Power: 250,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "かえんぐるま",
    skill2Power: 230,
    skill2Desc: null,
    skill2Element: "flame",
    abilityName: null,
    abilityDesc: null,
    subElementId: "flame",
    appearance: {
      species: "coalossal",
      form: "golem",
      skin: "#78909c",
      hairStyle: 0,
      hair: "#455a64",
      primary: "#455a64",
      secondary: "#263238",
      accent: "#ff5722",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3410", bgBottom: "#170f04", pattern: "rings", effect: "motes", effectColor: "#e8c85a" }
  };
}
// セキタンザン（キョダイマックス） (fixed SR, player spec 2026-12-17): せきたんポケモン, グラウンド・ファイア, HP1370 (pinned), こうげき39, すばやさ24. じょうききかん (battle.tsx). Also ダイキノコ on セキタンザン (game.ts coalossalGigantamaxForm). Art embedded-art/coalossal-gigantamax-art.webp.
export function coalossalGigantamaxCard(name) {
  const base = coalossalCard(name);
  return {
    ...base,
    name: "セキタンザン（キョダイマックス）",
    epithet: "せきたんポケモン",
    elementId: "earth",
    subElementId: "flame",
    hp: 1370,
    atk: 39,
    spd: 24,
    skill1Name: "キョダイフンセキ",
    skill1Power: 250,
    skill1Desc: "巨大な石炭の山から遠距離で相手1体へ噴石を飛ばす。命中した相手に30%の確率でやけど状態にする。",
    skill1Element: "flame",
    skill2Name: "ダイバーン",
    skill2Power: 130,
    skill2Desc: "巨大な炎の渦を遠距離から敵全体へ巻き起こす。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "flame",
    abilityName: "じょうききかん",
    abilityDesc: "ウォータ・ファイアの攻撃を受けた時、すばやさが1段階上昇する。",
    appearance: { ...base.appearance, species: "coalossal-gigantamax" },
  };
}

export function applinCard(name) {
  return {
    name,
    epithet: "林檎に棲む竜",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 95,
    atk: 14,
    intel: 11,
    def: 18,
    spd: 14,
    skill1Name: "おどろかす",
    skill1Power: 90,
    skill1Desc: null,
    skill1Element: "horror",
    skill2Name: "タネばくだん",
    skill2Power: 120,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dragon",
    appearance: {
      species: "applin",
      form: "dragon",
      skin: "#ef9a9a",
      hairStyle: 0,
      hair: "#e53935",
      primary: "#e53935",
      secondary: "#a5d6a7",
      accent: "#66bb6a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export function flappleCard(name) {
  return {
    name,
    epithet: "蜜林檎の翼竜",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 135,
    atk: 28,
    intel: 25,
    def: 20,
    spd: 24,
    skill1Name: "りゅうのいぶき",
    skill1Power: 170,
    skill1Desc: null,
    skill1Element: "dragon",
    skill2Name: "タネばくだん",
    skill2Power: 180,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dragon",
    appearance: {
      species: "flapple",
      form: "dragon",
      skin: "#a5d6a7",
      hairStyle: 0,
      hair: "#66bb6a",
      primary: "#66bb6a",
      secondary: "#e53935",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
// アップリュー（キョダイマックス） (fixed SR, player spec 2026-12-17): りんごばねポケモン, リーフ・ドラゴン, HP1260 (pinned), こうげき39, すばやさ42. じゅくせい (battle.tsx genericHealSigned). Also ダイキノコ on アップリュー (game.ts flappleGigantamaxForm). Art embedded-art/flapple-gigantamax-art.webp.
export function flappleGigantamaxCard(name) {
  const base = flappleCard(name);
  return {
    ...base,
    name: "アップリュー（キョダイマックス）",
    epithet: "りんごばねポケモン",
    elementId: "leaf",
    subElementId: "dragon",
    hp: 1260,
    atk: 39,
    spd: 42,
    skill1Name: "キョダイサンゲキ",
    skill1Power: 250,
    skill1Desc: "巨大なリンゴから遠距離で相手1体へ酸を浴びせる。命中した相手のこうげきを30%の確率で1段階低下させる。",
    skill1Element: "leaf",
    skill2Name: "ダイドラグーン",
    skill2Power: 130,
    skill2Desc: "ドラゴンのエネルギーを遠距離から敵全体へ放つ。命中した相手に30%の確率で恐怖状態にする。使った後は2ターン使えない。",
    skill2Element: "dragon",
    abilityName: "じゅくせい",
    abilityDesc: "受ける回復量が1.5倍になる。",
    appearance: { ...base.appearance, species: "flapple-gigantamax" },
  };
}

