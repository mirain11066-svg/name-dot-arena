// @ts-nocheck
// ポケモン・固定カード（続き）
// カードデータ（作品別ファイル。旧 generate.ts L64045-L65244）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。

export function appletunCard(name) {
  return {
    name,
    epithet: "タルト林檎の竜",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 150,
    atk: 26,
    intel: 23,
    def: 24,
    spd: 12,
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
      species: "appletun",
      form: "dragon",
      skin: "#a5d6a7",
      hairStyle: 0,
      hair: "#7cb342",
      primary: "#7cb342",
      secondary: "#ef9a9a",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
// タルップル（キョダイマックス） (fixed SR, player spec 2026-12-17):
// りんごあめポケモン, リーフ・ドラゴン, HP1330 (pinned),
// こうげき37, すばやさ26. あまい蜜 (battle.tsx riders).
// Also ダイキノコ on タルップル (game.ts appletunGigantamaxForm).
// Art embedded-art/appletun-gigantamax-art.webp.
export function appletunGigantamaxCard(name) {
  const base = appletunCard(name);
  return {
    ...base,
    name: "タルップル（キョダイマックス）",
    epithet: "りんごあめポケモン",
    elementId: "leaf",
    subElementId: "dragon",
    hp: 1330,
    atk: 37,
    spd: 26,
    skill1Name: "キョダイカンロ",
    skill1Power: 250,
    skill1Desc: "巨大なリンゴから遠距離で相手1体へ甘い蜜を浴びせる。命中した時、自身のHPを最大HPの10%回復する。",
    skill1Element: "leaf",
    skill2Name: "ダイドラグーン",
    skill2Power: 130,
    skill2Desc: "ドラゴンのエネルギーを遠距離から敵全体へ放つ。命中した相手に30%の確率でねむけ状態にする。使った後は2ターン使えない。",
    skill2Element: "dragon",
    abilityName: "あまい蜜",
    abilityDesc: "攻撃を受けた時、30%の確率で相手のすばやさを1段階低下させる。",
    appearance: { ...base.appearance, species: "appletun-gigantamax" },
  };
}

export function silicobraCard(name) {
  return {
    name,
    epithet: "砂潜りの蛇",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 115,
    atk: 18,
    intel: 15,
    def: 22,
    spd: 18,
    skill1Name: "どろばくだん",
    skill1Power: 140,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "まきつく",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "silicobra",
      form: "serpent",
      skin: "#ffe082",
      hairStyle: 0,
      hair: "#d4a017",
      primary: "#d4a017",
      secondary: "#bcaaa4",
      accent: "#8d6e63",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3410", bgBottom: "#170f04", pattern: "rings", effect: "motes", effectColor: "#e8c85a" }
  };
}
export function sandacondaCard(name) {
  return {
    name,
    epithet: "砂袋の大蛇",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 150,
    atk: 28,
    intel: 25,
    def: 26,
    spd: 24,
    skill1Name: "じしん",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "かみくだく",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "sandaconda",
      form: "serpent",
      skin: "#ffe082",
      hairStyle: 0,
      hair: "#c49000",
      primary: "#c49000",
      secondary: "#a1887f",
      accent: "#5d4037",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3410", bgBottom: "#170f04", pattern: "rings", effect: "motes", effectColor: "#e8c85a" }
  };
}
// サダイジャ（キョダイマックス） (fixed SR, player spec 2026-12-17):
// すなへびポケモン, グラウンド, HP1320 (pinned),
// こうげき38, すばやさ28. すなはき (battle.tsx riders).
// Also ダイキノコ on サダイジャ (game.ts sandacondaGigantamaxForm).
// Art embedded-art/sandaconda-gigantamax-art.webp.
export function sandacondaGigantamaxCard(name) {
  const base = sandacondaCard(name);
  return {
    ...base,
    name: "サダイジャ（キョダイマックス）",
    epithet: "すなへびポケモン",
    elementId: "earth",
    subElementId: null,
    hp: 1320,
    atk: 38,
    spd: 28,
    skill1Name: "キョダイサジン",
    skill1Power: 250,
    skill1Desc: "巨大な砂の渦を遠距離から相手1体へ巻き起こす。命中した相手に30%の確率で拘束状態にする。",
    skill1Element: "earth",
    skill2Name: "ダイアース",
    skill2Power: 130,
    skill2Desc: "大地の力を遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "earth",
    abilityName: "すなはき",
    abilityDesc: "攻撃を受けた時、30%の確率で相手のすばやさを1段階低下させる。",
    appearance: { ...base.appearance, species: "sandaconda-gigantamax" },
  };
}

export function cramorantCard(name) {
  return {
    name,
    epithet: "丸呑みの鵜",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 145,
    atk: 22,
    intel: 19,
    def: 18,
    spd: 28,
    skill1Name: "エアスラッシュ",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "ダイビング",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: "water",
    appearance: {
      species: "cramorant",
      form: "bird",
      skin: "#80deea",
      hairStyle: 0,
      hair: "#26c6da",
      primary: "#26c6da",
      secondary: "#4dd0e1",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export function arrokudaCard(name) {
  return {
    name,
    epithet: "矢梭の小魚",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 105,
    atk: 18,
    intel: 15,
    def: 12,
    spd: 30,
    skill1Name: "アクアジェット",
    skill1Power: 140,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "かみつく",
    skill2Power: 120,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "arrokuda",
      form: "fish",
      skin: "#ffcc80",
      hairStyle: 0,
      hair: "#fb8c00",
      primary: "#fb8c00",
      secondary: "#a1887f",
      accent: "#e53935",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0a2f5e", bgBottom: "#030f1f", pattern: "waves", effect: "bubbles", effectColor: "#5ab8f4" }
  };
}
export function barraskewdaCard(name) {
  return {
    name,
    epithet: "槍梭の刺客",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 140,
    atk: 30,
    intel: 27,
    def: 16,
    spd: 36,
    skill1Name: "アクアブレイク",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "ドリルライナー",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "barraskewda",
      form: "fish",
      skin: "#bcaaa4",
      hairStyle: 0,
      hair: "#8d6e63",
      primary: "#8d6e63",
      secondary: "#6d4c41",
      accent: "#e53935",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0a2f5e", bgBottom: "#030f1f", pattern: "waves", effect: "bubbles", effectColor: "#5ab8f4" }
  };
}
export function toxelCard(name) {
  return {
    name,
    epithet: "毒袋の赤子",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 100,
    atk: 13,
    intel: 10,
    def: 14,
    spd: 22,
    skill1Name: "どくガス",
    skill1Power: 90,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "でんきショック",
    skill2Power: 110,
    skill2Desc: null,
    skill2Element: "thunder",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dark",
    appearance: {
      species: "toxel",
      form: "beast",
      skin: "#ce93d8",
      hairStyle: 0,
      hair: "#9575cd",
      primary: "#9575cd",
      secondary: "#7e57c2",
      accent: "#311b92",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#33300e", bgBottom: "#100e04", pattern: "rays", effect: "bolts", effectColor: "#f4c92f" }
  };
}
export function toxtricityCard(name) {
  return {
    name,
    epithet: "毒弦のロッカー",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 155,
    atk: 28,
    intel: 25,
    def: 20,
    spd: 26,
    skill1Name: "オーバードライブ",
    skill1Power: 250,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "どくづき",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dark",
    appearance: {
      species: "toxtricity",
      form: "beast",
      skin: "#fff59d",
      hairStyle: 0,
      hair: "#f9a825",
      primary: "#f9a825",
      secondary: "#7e57c2",
      accent: "#311b92",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#33300e", bgBottom: "#100e04", pattern: "rays", effect: "bolts", effectColor: "#f4c92f" }
  };
}
// ストリンダー（キョダイマックス） (fixed SR, player spec 2026-12-17):
// パンクポケモン, エレキ・クリーピー, HP1280 (pinned),
// こうげき40, すばやさ44. パンクロック (battle.tsx).
// Also ダイキノコ on ストリンダー (game.ts toxtricityGigantamaxForm).
// Art embedded-art/toxtricity-gigantamax-art.webp.
export function toxtricityGigantamaxCard(name) {
  const base = toxtricityCard(name);
  return {
    ...base,
    name: "ストリンダー（キョダイマックス）",
    epithet: "パンクポケモン",
    elementId: "thunder",
    subElementId: "creepy",
    hp: 1280,
    atk: 40,
    spd: 44,
    skill1Name: "キョダイカンデン",
    skill1Power: 250,
    skill1Desc: "巨大な体から遠距離で相手1体へ電撃を放つ。命中した相手に30%の確率で麻痺状態にする。",
    skill1Element: "thunder",
    skill2Name: "ダイサンダー",
    skill2Power: 130,
    skill2Desc: "巨大な雷を遠距離から敵全体へ落とす。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "thunder",
    abilityName: "パンクロック",
    abilityDesc: "音のわざの与ダメが20%アップする。音の攻撃を受けた時、ぼうぎょが上がって受けるダメージを30%減らす。",
    appearance: { ...base.appearance, species: "toxtricity-gigantamax" },
  };
}

export function sizzlipedeCard(name) {
  return {
    name,
    epithet: "灼熱の小蜈蚣",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 105,
    atk: 18,
    intel: 15,
    def: 18,
    spd: 20,
    skill1Name: "ほのおのうず",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "むしくい",
    skill2Power: 120,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "sizzlipede",
      form: "beast",
      skin: "#ef9a9a",
      hairStyle: 0,
      hair: "#c62828",
      primary: "#c62828",
      secondary: "#37474f",
      accent: "#fb8c00",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" }
  };
}
export function centiskorchCard(name) {
  return {
    name,
    epithet: "灼熱の大蜈蚣",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 160,
    atk: 30,
    intel: 27,
    def: 24,
    spd: 22,
    skill1Name: "かえんぐるま",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "とびかかる",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "centiskorch",
      form: "beast",
      skin: "#ef9a9a",
      hairStyle: 0,
      hair: "#b71c1c",
      primary: "#b71c1c",
      secondary: "#263238",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" }
  };
}
// マルヤクデ（キョダイマックス） (fixed SR, player spec 2026-12-17):
// はつねつポケモン, ファイア・リーフ, HP1310 (pinned),
// こうげき40, すばやさ36. もらいび (battle.tsx).
// Also ダイキノコ on マルヤクデ (game.ts centiskorchGigantamaxForm).
// Art embedded-art/centiskorch-gigantamax-art.webp.
export function centiskorchGigantamaxCard(name) {
  const base = centiskorchCard(name);
  return {
    ...base,
    name: "マルヤクデ（キョダイマックス）",
    epithet: "はつねつポケモン",
    elementId: "flame",
    subElementId: "leaf",
    hp: 1310,
    atk: 40,
    spd: 36,
    skill1Name: "キョダイヒャッカ",
    skill1Power: 250,
    skill1Desc: "巨大な体で近距離から相手1体を燃え上がらせる。命中した相手に30%の確率でやけど状態にする。",
    skill1Element: "flame",
    skill2Name: "ダイバーン",
    skill2Power: 130,
    skill2Desc: "巨大な炎の渦を遠距離から敵全体へ巻き起こす。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "flame",
    abilityName: "もらいび",
    abilityDesc: "ファイアの攻撃を受けると無効化し、こうげきが1段階上昇する。",
    appearance: { ...base.appearance, species: "centiskorch-gigantamax" },
  };
}

export function clobbopusCard(name) {
  return {
    name,
    epithet: "拳自慢の小蛸",
    classId: "monster",
    elementId: "brave",
    rarity: "ultra",
    hp: 115,
    atk: 22,
    intel: 19,
    def: 18,
    spd: 14,
    skill1Name: "たたみかける",
    skill1Power: 150,
    skill1Desc: null,
    skill1Element: "brave",
    skill2Name: "たこがため",
    skill2Power: 120,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "clobbopus",
      form: "octopus",
      skin: "#d7ccc8",
      hairStyle: 0,
      hair: "#bcaaa4",
      primary: "#bcaaa4",
      secondary: "#a1887f",
      accent: "#5d4037",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3016", bgBottom: "#170d04", pattern: "rays", effect: "embers", effectColor: "#d98a3a" }
  };
}
export function grapploctCard(name) {
  return {
    name,
    epithet: "柔術の蛸師",
    classId: "monster",
    elementId: "brave",
    rarity: "ultra",
    hp: 150,
    atk: 30,
    intel: 27,
    def: 26,
    spd: 18,
    skill1Name: "たこがため",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "brave",
    skill2Name: "アームハンマー",
    skill2Power: 230,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "grapploct",
      form: "octopus",
      skin: "#90a4ae",
      hairStyle: 0,
      hair: "#37474f",
      primary: "#37474f",
      secondary: "#263238",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3016", bgBottom: "#170d04", pattern: "rays", effect: "embers", effectColor: "#d98a3a" }
  };
}
export function sinisteaCard(name) {
  return {
    name,
    epithet: "紅茶の亡霊",
    classId: "monster",
    elementId: "horror",
    rarity: "ultra",
    hp: 100,
    atk: 14,
    intel: 11,
    def: 16,
    spd: 20,
    skill1Name: "おどろかす",
    skill1Power: 100,
    skill1Desc: null,
    skill1Element: "horror",
    skill2Name: "シャドーボール",
    skill2Power: 180,
    skill2Desc: null,
    skill2Element: "horror",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "sinistea",
      form: "ghost",
      skin: "#b39ddb",
      hairStyle: 0,
      hair: "#7e57c2",
      primary: "#7e57c2",
      secondary: "#4527a0",
      accent: "#80deea",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#2e2140", bgBottom: "#0d0716", pattern: "stars", effect: "motes", effectColor: "#b8a6e0" }
  };
}
export function polteageistCard(name) {
  return {
    name,
    epithet: "茶壺の亡霊主",
    classId: "monster",
    elementId: "horror",
    rarity: "ultra",
    hp: 140,
    atk: 22,
    intel: 19,
    def: 22,
    spd: 26,
    skill1Name: "シャドーボール",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "horror",
    skill2Name: "ギガドレイン",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "polteageist",
      form: "ghost",
      skin: "#b39ddb",
      hairStyle: 0,
      hair: "#5e35b1",
      primary: "#5e35b1",
      secondary: "#311b92",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#2e2140", bgBottom: "#0d0716", pattern: "stars", effect: "motes", effectColor: "#b8a6e0" }
  };
}
export function hatennaCard(name) {
  return {
    name,
    epithet: "感情を読む小魔女",
    classId: "monster",
    elementId: "light",
    rarity: "ultra",
    hp: 105,
    atk: 13,
    intel: 10,
    def: 16,
    spd: 16,
    skill1Name: "ねんりき",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "light",
    skill2Name: "ようせいのかぜ",
    skill2Power: 110,
    skill2Desc: null,
    skill2Element: "lovely",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "hatenna",
      form: "beast",
      skin: "#f8bbd0",
      hairStyle: 0,
      hair: "#f48fb1",
      primary: "#f48fb1",
      secondary: "#fce4ec",
      accent: "#90caf9",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4d3d10", bgBottom: "#171106", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8" }
  };
}
export function hattremCard(name) {
  return {
    name,
    epithet: "静寂を好む魔女",
    classId: "monster",
    elementId: "light",
    rarity: "ultra",
    hp: 130,
    atk: 18,
    intel: 15,
    def: 20,
    spd: 20,
    skill1Name: "サイケこうせん",
    skill1Power: 170,
    skill1Desc: null,
    skill1Element: "light",
    skill2Name: "マジカルシャイン",
    skill2Power: 180,
    skill2Desc: null,
    skill2Element: "lovely",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "hattrem",
      form: "beast",
      skin: "#f8bbd0",
      hairStyle: 0,
      hair: "#ec407a",
      primary: "#ec407a",
      secondary: "#fce4ec",
      accent: "#90caf9",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4d3d10", bgBottom: "#171106", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8" }
  };
}
// ブリムオン (Hatterene, fixed, player photo 2026-12-19):
// SR, ものしずかポケモン, サイコ・ラブリー, HP940,
// こうげき42, すばやさ24, ability マジックミラー
// (状態異常の追加効果を跳ね返す: game.ts既存配線).
// サイコキネシス (遠・単・サイコ, 260) 30%こうげき-1,
// マジカルシャイン (遠・全・ラブリー, 140) 30%幻 CT2.
// Art embedded-art/hatterene-art-v2.webp. nda-hatterene-photo-v1
export function hattereneCard(name) {
  return {
    name: "ブリムオン",
    epithet: "ものしずかポケモン",
    classId: "monster",
    elementId: "psycho",
    rarity: "sr",
    hp: 940,
    atk: 42,
    intel: 42,
    def: 36,
    spd: 24,
    skill1Name: "サイコキネシス",
    skill1Power: 260,
    skill1Desc: "サイコパワーを敵1体へ遠距離から放つ。命中した相手のこうげきを30%の確率で1段階低下させる。",
    skill1Element: "psycho",
    skill2Name: "マジカルシャイン",
    skill2Power: 140,
    skill2Desc: "まばゆい光を敵全体へ遠距離から放つ。命中した相手に30%の確率で幻状態にする。使用後は2ターン休む。",
    skill2Element: "lovely",
    abilityName: "マジックミラー",
    abilityDesc: "相手のわざの状態異常の追加効果を跳ね返す。",
    subElementId: "lovely",
    appearance: {
      species: "hatterene",
      form: "beast",
      skin: "#f8bbd0",
      hairStyle: 0,
      hair: "#7fb3d5",
      primary: "#7fb3d5",
      secondary: "#fce4ec",
      accent: "#f06292",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#1d3a2a", bgBottom: "#0a1a12", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8" }
  };
}
// ブリムオン（キョダイマックス） (fixed SR, player spec 2026-12-17):
// ものしずかポケモン, サイコ・ラブリー, HP1290 (pinned),
// こうげき41, すばやさ24. いやしのこころ (battle.tsx).
// Also ダイキノコ on ブリムオン (game.ts hattereneGigantamaxForm).
// Art embedded-art/hatterene-gigantamax-art.webp.
export function hattereneGigantamaxCard(name) {
  const base = hattereneCard(name);
  return {
    ...base,
    name: "ブリムオン（キョダイマックス）",
    epithet: "ものしずかポケモン",
    elementId: "psycho",
    subElementId: "lovely",
    hp: 1290,
    atk: 41,
    spd: 24,
    skill1Name: "キョダイテンバツ",
    skill1Power: 260,
    skill1Desc: "巨大な触手から遠距離で相手1体へ天罰を下す。命中した相手に30%の確率で幻状態にする。",
    skill1Element: "psycho",
    skill2Name: "ダイサイコ",
    skill2Power: 130,
    skill2Desc: "サイコエネルギーを遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "psycho",
    abilityName: "いやしのこころ",
    abilityDesc: "ターン終了時、味方全体の状態異常を30%の確率で解除する。",
    appearance: { ...base.appearance, species: "hatterene-gigantamax" },
  };
}

export function impidimpCard(name) {
  return {
    name,
    epithet: "悪戯な小悪魔",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 110,
    atk: 16,
    intel: 13,
    def: 14,
    spd: 26,
    skill1Name: "かみつく",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "じゃれつく",
    skill2Power: 170,
    skill2Desc: null,
    skill2Element: "lovely",
    abilityName: null,
    abilityDesc: null,
    subElementId: "lovely",
    appearance: {
      species: "impidimp",
      form: "beast",
      skin: "#f48fb1",
      hairStyle: 0,
      hair: "#c2185b",
      primary: "#c2185b",
      secondary: "#880e4f",
      accent: "#37474f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#27124d", bgBottom: "#090514", pattern: "stars", effect: "motes", effectColor: "#9a5cf0" }
  };
}
export function morgremCard(name) {
  return {
    name,
    epithet: "欺きの悪魔",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 135,
    atk: 22,
    intel: 19,
    def: 18,
    spd: 28,
    skill1Name: "つじぎり",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "じゃれつく",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "lovely",
    abilityName: null,
    abilityDesc: null,
    subElementId: "lovely",
    appearance: {
      species: "morgrem",
      form: "beast",
      skin: "#a5d6a7",
      hairStyle: 0,
      hair: "#43a047",
      primary: "#43a047",
      secondary: "#c2185b",
      accent: "#37474f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#27124d", bgBottom: "#090514", pattern: "stars", effect: "motes", effectColor: "#9a5cf0" }
  };
}
export function grimmsnarlCard(name) {
  return {
    name,
    epithet: "毛髪筋肉の悪魔",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 165,
    atk: 30,
    intel: 27,
    def: 22,
    spd: 22,
    skill1Name: "ソウルクラッシュ",
    skill1Power: 250,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "じゃれつく",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "lovely",
    abilityName: null,
    abilityDesc: null,
    subElementId: "lovely",
    appearance: {
      species: "grimmsnarl",
      form: "beast",
      skin: "#a5d6a7",
      hairStyle: 0,
      hair: "#2e7d32",
      primary: "#2e7d32",
      secondary: "#1b5e20",
      accent: "#37474f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#27124d", bgBottom: "#090514", pattern: "stars", effect: "motes", effectColor: "#9a5cf0" }
  };
}
// オーロンゲ（キョダイマックス） (fixed SR, player spec 2026-12-17):
// バルクポケモン, ダークネス・ラブリー, HP1300 (pinned),
// こうげき42, すばやさ30. いたずらごころ (battle.tsx).
// Also ダイキノコ on オーロンゲ (game.ts grimmsnarlGigantamaxForm).
// Art embedded-art/grimmsnarl-gigantamax-art.webp.
export function grimmsnarlGigantamaxCard(name) {
  const base = grimmsnarlCard(name);
  return {
    ...base,
    name: "オーロンゲ（キョダイマックス）",
    epithet: "バルクポケモン",
    elementId: "dark",
    subElementId: "lovely",
    hp: 1300,
    atk: 42,
    spd: 30,
    skill1Name: "キョダイスイマ",
    skill1Power: 260,
    skill1Desc: "巨大な体で近距離から相手1体を締め上げる。命中した相手に30%の確率でねむけ状態にする。",
    skill1Element: "dark",
    skill2Name: "ダイアーク",
    skill2Power: 130,
    skill2Desc: "闇のエネルギーを遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "dark",
    abilityName: "いたずらごころ",
    abilityDesc: "威力のないわざを使う時は必ず先制する。",
    appearance: { ...base.appearance, species: "grimmsnarl-gigantamax" },
  };
}

export function perrserkerCard(name) {
  return {
    name,
    epithet: "鋼兜の海賊猫",
    classId: "monster",
    elementId: "metal",
    rarity: "ultra",
    hp: 145,
    atk: 28,
    intel: 25,
    def: 24,
    spd: 18,
    skill1Name: "アイアンヘッド",
    skill1Power: 230,
    skill1Desc: null,
    skill1Element: "metal",
    skill2Name: "かみくだく",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "perrserker",
      form: "cat",
      skin: "#ffcc80",
      hairStyle: 0,
      hair: "#a1887f",
      primary: "#a1887f",
      secondary: "#6d4c41",
      accent: "#37474f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3a4256", bgBottom: "#10141f", pattern: "grid", effect: "sparkles", effectColor: "#c7d0e0" }
  };
}
export function cursolaCard(name) {
  return {
    name,
    epithet: "珊瑚の亡霊",
    classId: "monster",
    elementId: "horror",
    rarity: "ultra",
    hp: 145,
    atk: 24,
    intel: 21,
    def: 28,
    spd: 16,
    skill1Name: "シャドーボール",
    skill1Power: 230,
    skill1Desc: null,
    skill1Element: "horror",
    skill2Name: "パワージュエル",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "cursola",
      form: "ghost",
      skin: "#eceff1",
      hairStyle: 0,
      hair: "#f5f5f5",
      primary: "#f5f5f5",
      secondary: "#e0e0e0",
      accent: "#f48fb1",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#2e2140", bgBottom: "#0d0716", pattern: "stars", effect: "motes", effectColor: "#b8a6e0" }
  };
}
export function sirfetchdCard(name) {
  return {
    name,
    epithet: "葱剣の騎士鴨",
    classId: "monster",
    elementId: "brave",
    rarity: "ultra",
    hp: 135,
    atk: 30,
    intel: 27,
    def: 24,
    spd: 20,
    skill1Name: "スターアサルト",
    skill1Power: 260,
    skill1Desc: null,
    skill1Element: "brave",
    skill2Name: "ブレイブバード",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "sirfetchd",
      form: "bird",
      skin: "#eceff1",
      hairStyle: 0,
      hair: "#f5f5f5",
      primary: "#f5f5f5",
      secondary: "#e0e0e0",
      accent: "#66bb6a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3016", bgBottom: "#170d04", pattern: "rays", effect: "embers", effectColor: "#d98a3a" }
  };
}
export function mrrimeCard(name) {
  return {
    name,
    epithet: "氷杖の紳士",
    classId: "monster",
    elementId: "ice",
    rarity: "ultra",
    hp: 150,
    atk: 24,
    intel: 21,
    def: 22,
    spd: 28,
    skill1Name: "れいとうビーム",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "ice",
    skill2Name: "サイコキネシス",
    skill2Power: 230,
    skill2Desc: null,
    skill2Element: "light",
    abilityName: null,
    abilityDesc: null,
    subElementId: "light",
    appearance: {
      species: "mrrime",
      form: "humanoid",
      skin: "#90caf9",
      hairStyle: 0,
      hair: "#64b5f6",
      primary: "#64b5f6",
      secondary: "#37474f",
      accent: "#e53935",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#16405e", bgBottom: "#04101c", pattern: "stars", effect: "snow", effectColor: "#bfeaff" }
  };
}
export function milceryCard(name) {
  return {
    name,
    epithet: "生クリームの妖精",
    classId: "monster",
    elementId: "lovely",
    rarity: "ultra",
    hp: 100,
    atk: 12,
    intel: 10,
    def: 16,
    spd: 20,
    skill1Name: "ようせいのかぜ",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "lovely",
    skill2Name: "マジカルシャイン",
    skill2Power: 170,
    skill2Desc: null,
    skill2Element: "lovely",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "milcery",
      form: "slime",
      skin: "#fff8e1",
      hairStyle: 0,
      hair: "#ffecb3",
      primary: "#ffecb3",
      secondary: "#fffde7",
      accent: "#f48fb1",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#5e2340", bgBottom: "#1c0814", pattern: "stars", effect: "petals", effectColor: "#ff9ec7" }
  };
}
export function alcremieCard(name) {
  return {
    name,
    epithet: "デコレーションの妖精",
    classId: "monster",
    elementId: "lovely",
    rarity: "ultra",
    hp: 140,
    atk: 20,
    intel: 17,
    def: 24,
    spd: 18,
    skill1Name: "マジカルシャイン",
    skill1Power: 230,
    skill1Desc: null,
    skill1Element: "lovely",
    skill2Name: "じゃれつく",
    skill2Power: 180,
    skill2Desc: null,
    skill2Element: "lovely",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "alcremie",
      form: "slime",
      skin: "#fff8e1",
      hairStyle: 0,
      hair: "#ffe082",
      primary: "#ffe082",
      secondary: "#fffde7",
      accent: "#f06292",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#5e2340", bgBottom: "#1c0814", pattern: "stars", effect: "petals", effectColor: "#ff9ec7" }
  };
}
// マホイップ（キョダイマックス） (fixed SR, player spec 2026-12-17):
// クリームポケモン, ラブリー, HP1260 (pinned),
// こうげき36, すばやさ34. アロマベール (battle.tsx).
// Also ダイキノコ on マホイップ (game.ts alcremieGigantamaxForm).
// Art embedded-art/alcremie-gigantamax-art.webp.
export function alcremieGigantamaxCard(name) {
  const base = alcremieCard(name);
  return {
    ...base,
    name: "マホイップ（キョダイマックス）",
    epithet: "クリームポケモン",
    elementId: "lovely",
    subElementId: null,
    hp: 1260,
    atk: 36,
    spd: 34,
    skill1Name: "キョダイダンエン",
    skill1Power: 240,
    skill1Desc: "巨大なケーキの甘い香りで遠距離から相手1体を攻撃する。命中した相手に30%の確率で興奮状態にし、味方全体のHPを最大HPの5%回復する。",
    skill1Element: "lovely",
    skill2Name: "ダイフェアリー",
    skill2Power: 120,
    skill2Desc: "妖精の力を遠距離から敵全体へ放つ。命中した相手のこうげきを30%の確率で1段階低下させる。使った後は1ターン使えない。",
    skill2Element: "lovely",
    abilityName: "アロマベール",
    abilityDesc: "味方全体が受ける状態異常を30%の確率で無効化する。",
    appearance: { ...base.appearance, species: "alcremie-gigantamax" },
  };
}

export function falinksCard(name) {
  return {
    name,
    epithet: "隊列の六戦士",
    classId: "monster",
    elementId: "brave",
    rarity: "ultra",
    hp: 135,
    atk: 28,
    intel: 25,
    def: 24,
    spd: 26,
    skill1Name: "であいがしら",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "インファイト",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "falinks",
      form: "beast",
      skin: "#fff59d",
      hairStyle: 0,
      hair: "#f9a825",
      primary: "#f9a825",
      secondary: "#37474f",
      accent: "#263238",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3016", bgBottom: "#170d04", pattern: "rays", effect: "embers", effectColor: "#d98a3a" }
  };
}
export function pincurchinCard(name) {
  return {
    name,
    epithet: "針雲丹の電極",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 135,
    atk: 24,
    intel: 21,
    def: 26,
    spd: 10,
    skill1Name: "スパーク",
    skill1Power: 170,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "どくびし",
    skill2Power: 90,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "pincurchin",
      form: "beast",
      skin: "#90a4ae",
      hairStyle: 0,
      hair: "#37474f",
      primary: "#37474f",
      secondary: "#263238",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#33300e", bgBottom: "#100e04", pattern: "rays", effect: "bolts", effectColor: "#f4c92f" }
  };
}
export function snomCard(name) {
  return {
    name,
    epithet: "雪食みの幼虫",
    classId: "monster",
    elementId: "ice",
    rarity: "ultra",
    hp: 100,
    atk: 12,
    intel: 10,
    def: 20,
    spd: 14,
    skill1Name: "こおりのつぶて",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "ice",
    skill2Name: "むしのていこう",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "snom",
      form: "beast",
      skin: "#eceff1",
      hairStyle: 0,
      hair: "#f5f5f5",
      primary: "#f5f5f5",
      secondary: "#e0e0e0",
      accent: "#80deea",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#16405e", bgBottom: "#04101c", pattern: "stars", effect: "snow", effectColor: "#bfeaff" }
  };
}
export function frosmothCard(name) {
  return {
    name,
    epithet: "雪鱗の蛾",
    classId: "monster",
    elementId: "ice",
    rarity: "ultra",
    hp: 145,
    atk: 20,
    intel: 17,
    def: 20,
    spd: 22,
    skill1Name: "ふぶき",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "ice",
    skill2Name: "むしのさざめき",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "frosmoth",
      form: "bird",
      skin: "#e1f5fe",
      hairStyle: 0,
      hair: "#eceff1",
      primary: "#eceff1",
      secondary: "#b3e5fc",
      accent: "#4fc3f7",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#16405e", bgBottom: "#04101c", pattern: "stars", effect: "snow", effectColor: "#bfeaff" }
  };
}
