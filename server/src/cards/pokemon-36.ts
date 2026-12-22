// @ts-nocheck
// ポケモン・固定カード（続き）
// カードデータ（作品別ファイル。旧 generate.ts L65245-L66085）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。

export function stonjournerCard(name) {
  return {
    name,
    epithet: "立石の巨人",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 165,
    atk: 30,
    intel: 27,
    def: 34,
    spd: 24,
    skill1Name: "ストーンエッジ",
    skill1Power: 250,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "のしかかり",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "stonjourner",
      form: "golem",
      skin: "#b0bec5",
      hairStyle: 0,
      hair: "#78909c",
      primary: "#78909c",
      secondary: "#90a4ae",
      accent: "#6d4c41",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3410", bgBottom: "#170f04", pattern: "rings", effect: "motes", effectColor: "#e8c85a" }
  };
}
export function eiscueCard(name) {
  return {
    name,
    epithet: "氷頭のペンギン",
    classId: "monster",
    elementId: "ice",
    rarity: "ultra",
    hp: 155,
    atk: 24,
    intel: 21,
    def: 28,
    spd: 18,
    skill1Name: "れいとうパンチ",
    skill1Power: 210,
    skill1Desc: null,
    skill1Element: "ice",
    skill2Name: "なみのり",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "eiscue",
      form: "bird",
      skin: "#b3e5fc",
      hairStyle: 0,
      hair: "#81d4fa",
      primary: "#81d4fa",
      secondary: "#37474f",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#16405e", bgBottom: "#04101c", pattern: "stars", effect: "snow", effectColor: "#bfeaff" }
  };
}
export function indeedeeCard(name) {
  return {
    name,
    epithet: "給仕の心読み",
    classId: "monster",
    elementId: "light",
    rarity: "ultra",
    hp: 145,
    atk: 22,
    intel: 19,
    def: 20,
    spd: 30,
    skill1Name: "サイコキネシス",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "light",
    skill2Name: "ハイパーボイス",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: "normal",
    appearance: {
      species: "indeedee",
      form: "beast",
      skin: "#ce93d8",
      hairStyle: 0,
      hair: "#9575cd",
      primary: "#9575cd",
      secondary: "#eceff1",
      accent: "#5e35b1",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4d3d10", bgBottom: "#171106", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8" }
  };
}
export function morpekoCard(name) {
  return {
    name,
    epithet: "腹ペコの二面鼠",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 125,
    atk: 26,
    intel: 23,
    def: 18,
    spd: 32,
    skill1Name: "オーラぐるま",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "かみくだく",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dark",
    appearance: {
      species: "morpeko",
      form: "beast",
      skin: "#fff59d",
      hairStyle: 0,
      hair: "#f9a825",
      primary: "#f9a825",
      secondary: "#6a1b9a",
      accent: "#37474f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#33300e", bgBottom: "#100e04", pattern: "rays", effect: "bolts", effectColor: "#f4c92f" }
  };
}
export function cufantCard(name) {
  return {
    name,
    epithet: "銅の子象",
    classId: "monster",
    elementId: "metal",
    rarity: "ultra",
    hp: 150,
    atk: 26,
    intel: 23,
    def: 22,
    spd: 14,
    skill1Name: "アイアンヘッド",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "metal",
    skill2Name: "たいあたり",
    skill2Power: 120,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "cufant",
      form: "beast",
      skin: "#ffab91",
      hairStyle: 0,
      hair: "#e64a19",
      primary: "#e64a19",
      secondary: "#4db6ac",
      accent: "#37474f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3a4256", bgBottom: "#10141f", pattern: "grid", effect: "sparkles", effectColor: "#c7d0e0" }
  };
}
export function copperajahCard(name) {
  return {
    name,
    epithet: "大銅の巨象",
    classId: "monster",
    elementId: "metal",
    rarity: "ultra",
    hp: 190,
    atk: 34,
    intel: 31,
    def: 24,
    spd: 12,
    skill1Name: "アイアンヘッド",
    skill1Power: 250,
    skill1Desc: null,
    skill1Element: "metal",
    skill2Name: "ばかぢから",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "copperajah",
      form: "beast",
      skin: "#80cbc4",
      hairStyle: 0,
      hair: "#00897b",
      primary: "#00897b",
      secondary: "#ff7043",
      accent: "#37474f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3a4256", bgBottom: "#10141f", pattern: "grid", effect: "sparkles", effectColor: "#c7d0e0" }
  };
}
// ダイオウドウ（キョダイマックス） (fixed SR, player spec 2026-12-17):
// どうぞうポケモン, メタル・グラウンド, HP1380 (pinned),
// こうげき42, すばやさ20. ちからずく (battle.tsx).
// Also ダイキノコ on ダイオウドウ (game.ts copperajahGigantamaxForm).
// Art embedded-art/copperajah-gigantamax-art.webp.
export function copperajahGigantamaxCard(name) {
  const base = copperajahCard(name);
  return {
    ...base,
    name: "ダイオウドウ（キョダイマックス）",
    epithet: "どうぞうポケモン",
    elementId: "metal",
    subElementId: "earth",
    hp: 1380,
    atk: 42,
    spd: 20,
    skill1Name: "キョダイコウジン",
    skill1Power: 260,
    skill1Desc: "巨大な鼻で近距離から相手1体を叩きつける。命中した相手の能力上昇を解除する。",
    skill1Element: "metal",
    skill2Name: "ダイスチール",
    skill2Power: 140,
    skill2Desc: "鋼の体で近距離から敵全体を薙ぎ払う。命中した相手に30%の確率ですくみ状態にする。使った後は2ターン使えない。",
    skill2Element: "metal",
    abilityName: "ちからずく",
    abilityDesc: "追加効果はないが、与えるダメージが20%アップする。",
    appearance: { ...base.appearance, species: "copperajah-gigantamax" },
  };
}

export function duraludonCard(name) {
  return {
    name,
    epithet: "合金の摩天竜",
    classId: "monster",
    elementId: "metal",
    rarity: "ultra",
    hp: 150,
    atk: 28,
    intel: 25,
    def: 26,
    spd: 28,
    skill1Name: "ラスターカノン",
    skill1Power: 210,
    skill1Desc: null,
    skill1Element: "metal",
    skill2Name: "ドラゴンクロー",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "dragon",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dragon",
    appearance: {
      species: "duraludon",
      form: "dragon",
      skin: "#cfd8dc",
      hairStyle: 0,
      hair: "#90a4ae",
      primary: "#90a4ae",
      secondary: "#78909c",
      accent: "#e53935",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3a4256", bgBottom: "#10141f", pattern: "grid", effect: "sparkles", effectColor: "#c7d0e0" }
  };
}
export function archaludonCard(name) {
  return {
    name,
    epithet: "鋼橋の巨竜",
    classId: "monster",
    elementId: "metal",
    rarity: "ultra",
    hp: 170,
    atk: 30,
    intel: 27,
    def: 28,
    spd: 26,
    skill1Name: "エレクトロビーム",
    skill1Power: 250,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "ラスターカノン",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "metal",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dragon",
    appearance: {
      species: "archaludon",
      form: "dragon",
      skin: "#cfd8dc",
      hairStyle: 0,
      hair: "#78909c",
      primary: "#78909c",
      secondary: "#546e7a",
      accent: "#e53935",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3a4256", bgBottom: "#10141f", pattern: "grid", effect: "sparkles", effectColor: "#c7d0e0" }
  };
}
export function dreepyCard(name) {
  return {
    name,
    epithet: "幽霊子竜",
    classId: "monster",
    elementId: "dragon",
    rarity: "ultra",
    hp: 100,
    atk: 17,
    intel: 14,
    def: 12,
    spd: 30,
    skill1Name: "おどろかす",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "horror",
    skill2Name: "ドラゴンダーツ",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "dragon",
    abilityName: null,
    abilityDesc: null,
    subElementId: "horror",
    appearance: {
      species: "dreepy",
      form: "dragon",
      skin: "#a5d6a7",
      hairStyle: 0,
      hair: "#66bb6a",
      primary: "#66bb6a",
      secondary: "#37474f",
      accent: "#e53935",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#2c1a5e", bgBottom: "#0d0618", pattern: "rays", effect: "embers", effectColor: "#9a7bff" }
  };
}
export function drakloakCard(name) {
  return {
    name,
    epithet: "子連れの幽竜",
    classId: "monster",
    elementId: "dragon",
    rarity: "ultra",
    hp: 130,
    atk: 22,
    intel: 19,
    def: 16,
    spd: 34,
    skill1Name: "ドラゴンダーツ",
    skill1Power: 190,
    skill1Desc: null,
    skill1Element: "dragon",
    skill2Name: "シャドークロー",
    skill2Power: 190,
    skill2Desc: null,
    skill2Element: "horror",
    abilityName: null,
    abilityDesc: null,
    subElementId: "horror",
    appearance: {
      species: "drakloak",
      form: "dragon",
      skin: "#a5d6a7",
      hairStyle: 0,
      hair: "#43a047",
      primary: "#43a047",
      secondary: "#263238",
      accent: "#e53935",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#2c1a5e", bgBottom: "#0d0618", pattern: "rays", effect: "embers", effectColor: "#9a7bff" }
  };
}
// ドラパルト (Dragapult, fixed, player photo/spec 2026-12-19):
// SSR, ステルスポケモン, ホラー/ドラゴン, HP900 pinned,
// こうげき36, すばやさ48, ability クリアボディ.
// ドラゴンアロー (遠・単・ドラゴン, 120x2) 15%恐怖,
// ゴーストダイブ (近・単・ホラー, 240) 30%呪い.
// nda-dragapult-fixed-v1
export function dragapultCard(name) {
  return {
    name: "ドラパルト",
    epithet: "ステルスポケモン",
    classId: "monster",
    elementId: "horror",
    rarity: "ultra",
    hp: 900,
    atk: 36,
    intel: 36,
    def: 34,
    spd: 48,
    skill1Name: "ドラゴンアロー",
    skill1Power: 120,
    skill1Desc: "ドラメシヤを2匹、敵1体へ遠距離から射出する。ヒットした相手に15%の確率で恐怖を付与する。",
    skill1Element: "dragon",
    skill2Name: "ゴーストダイブ",
    skill2Power: 240,
    skill2Desc: "姿を消してから敵1体へ近距離で奇襲する。30%の確率で相手を呪い状態にする。",
    skill2Element: "horror",
    abilityName: "クリアボディ",
    abilityDesc: "相手の効果で自身の能力が低下しない。",
    subElementId: "dragon",
    appearance: {
      species: "dragapult",
      form: "dragon",
      skin: "#7fd8d2",
      hairStyle: 0,
      hair: "#2b3a42",
      primary: "#7fd8d2",
      secondary: "#2b3a42",
      accent: "#e2546a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#f6d92e"
    },
    scene: { bgTop: "#141a3d", bgBottom: "#05070f", pattern: "rays", effect: "sparkles", effectColor: "#7fd8d2" }
  };
}
export function zacianCard(name) {
  return {
    name,
    epithet: "剣を咥える英雄狼",
    classId: "monster",
    elementId: "lovely",
    rarity: "ultra",
    hp: 175,
    atk: 34,
    intel: 31,
    def: 26,
    spd: 34,
    skill1Name: "きょじゅうざん",
    skill1Power: 280,
    skill1Desc: null,
    skill1Element: "metal",
    skill2Name: "じゃれつく",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "lovely",
    abilityName: null,
    abilityDesc: null,
    subElementId: "metal",
    appearance: {
      species: "zacian",
      form: "beast",
      skin: "#80deea",
      hairStyle: 0,
      hair: "#26c6da",
      primary: "#26c6da",
      secondary: "#f48fb1",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#5e2340", bgBottom: "#1c0814", pattern: "stars", effect: "petals", effectColor: "#ff9ec7" }
  };
}
export function zamazentaCard(name) {
  return {
    name,
    epithet: "盾を纏う英雄狼",
    classId: "monster",
    elementId: "brave",
    rarity: "ultra",
    hp: 175,
    atk: 32,
    intel: 29,
    def: 34,
    spd: 32,
    skill1Name: "きょじゅうだん",
    skill1Power: 280,
    skill1Desc: null,
    skill1Element: "metal",
    skill2Name: "アイアンヘッド",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "metal",
    abilityName: null,
    abilityDesc: null,
    subElementId: "metal",
    appearance: {
      species: "zamazenta",
      form: "beast",
      skin: "#ef9a9a",
      hairStyle: 0,
      hair: "#c62828",
      primary: "#c62828",
      secondary: "#5e35b1",
      accent: "#f4c542",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3016", bgBottom: "#170d04", pattern: "rays", effect: "embers", effectColor: "#d98a3a" }
  };
}
export function eternatusCard(name) {
  // ムゲンダイナ (fixed LR, player spec 2026-12-17):
  // ブラックナイト, ドラゴン・ダークネス, HP 2700
  // (pinned), こうげき49, すばやさ40. Ability
  // ムゲンダイマックス: item ダイキノコ transforms him
  // once into ムゲンダイマックス形態 (battle.tsx; form
  // in game.ts eternatusGigantamaxForm). Art
  // embedded-art/eternatus-art.webp.
  return {
    name: "ムゲンダイナ",
    epithet: "ブラックナイト",
    classId: "monster",
    elementId: "dragon",
    rarity: "lr",
    hp: 2700,
    atk: 49,
    intel: 40,
    def: 40,
    spd: 40,
    skill1Name: "ダイマックスほう",
    skill1Power: 290,
    skill1Desc: "ダイマックスのエネルギーを遠距離から相手1体へ放つ。命中した相手の能力上昇を解除する。使った後は1ターン使えない。",
    skill1Element: "dragon",
    skill2Name: "ムゲンビーム",
    skill2Power: 150,
    skill2Desc: "無限のエネルギーのビームを遠距離から敵全体へ放つ。30%の確率で相手を恐怖状態にする。使った後は3ターン使えない。",
    skill2Element: "dark",
    abilityName: "ムゲンダイマックス",
    abilityDesc: "アイテム「ダイキノコ」を使用した時、1試合に1回だけムゲンダイマックス形態に変身する。残りHPを引き継ぎ、戻ることはできない。",
    subElementId: "dark",
    appearance: {
      species: "eternatus",
      form: "dragon",
      skin: "#2a1a4a",
      hairStyle: 0,
      hair: "#1a0a2e",
      primary: "#2a1a4a",
      secondary: "#e53935",
      accent: "#e53935",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#ff5252"
    },
    scene: { bgTop: "#1a0a2e", bgBottom: "#090514", pattern: "stars", effect: "motes", effectColor: "#e53935" }
  };
}
export function kubfuCard(name) {
  return {
    name,
    epithet: "拳法修行の子熊",
    classId: "monster",
    elementId: "brave",
    rarity: "ultra",
    hp: 140,
    atk: 26,
    intel: 23,
    def: 20,
    spd: 26,
    skill1Name: "インファイト",
    skill1Power: 220,
    skill1Desc: null,
    skill1Element: "brave",
    skill2Name: "アームハンマー",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "kubfu",
      form: "beast",
      skin: "#b0bec5",
      hairStyle: 0,
      hair: "#78909c",
      primary: "#78909c",
      secondary: "#eceff1",
      accent: "#37474f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3016", bgBottom: "#170d04", pattern: "rays", effect: "embers", effectColor: "#d98a3a" }
  };
}
export function urshifuCard(name) {
  return {
    name,
    epithet: "一撃の拳聖熊",
    classId: "monster",
    elementId: "brave",
    rarity: "ultra",
    hp: 170,
    atk: 34,
    intel: 31,
    def: 26,
    spd: 30,
    skill1Name: "あんこくきょうだ",
    skill1Power: 270,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "インファイト",
    skill2Power: 250,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dark",
    appearance: {
      species: "urshifu",
      form: "beast",
      skin: "#90a4ae",
      hairStyle: 0,
      hair: "#37474f",
      primary: "#37474f",
      secondary: "#263238",
      accent: "#eceff1",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3016", bgBottom: "#170d04", pattern: "rays", effect: "embers", effectColor: "#d98a3a" }
  };
}


// ウーラオス基底2形態 (player spec 2026-12-17: 召喚時に
// いちげき／れんげきから選べる). Art
// embedded-art/urshifu-single-art.webp /
// urshifu-rapid-art.webp. ダイキノコで各キョダイマックスへ。
export function urshifuSingleCard(name) {
  const base = urshifuCard(name);
  return {
    ...base,
    name: "ウーラオス（いちげきのかた）",
    epithet: "けんぽうポケモン",
    elementId: "dark",
    subElementId: "brave",
    hp: 1050,
    atk: 43,
    spd: 38,
    skill1Name: "あんこくきょうだ",
    skill1Power: 270,
    skill1Desc: "悪のオーラを纏った拳を近距離から相手1体へ叩き込む。命中した相手の能力上昇を解除する。",
    skill1Element: "dark",
    skill2Name: "インファイト",
    skill2Power: 240,
    skill2Desc: "近距離から相手1体へ全力で殴りかかる。使った後は自分のこうげきが1段階下がる。",
    skill2Element: "brave",
    abilityName: "ふかしのこぶし",
    abilityDesc: "相手のぼうぎょを無視して攻撃する。",
    appearance: { ...base.appearance, species: "urshifu-single" },
  };
}
export function urshifuRapidCard(name) {
  const base = urshifuCard(name);
  return {
    ...base,
    name: "ウーラオス（れんげきのかた）",
    epithet: "けんぽうポケモン",
    elementId: "water",
    subElementId: "brave",
    hp: 1020,
    atk: 42,
    spd: 44,
    skill1Name: "すいりゅうれんだ",
    skill1Power: 80,
    skill1Desc: "水流を纏った拳を近距離から相手1体へ3回叩き込む。命中した相手に10%の確率ですくみ状態にする。",
    skill1Element: "water",
    skill2Name: "インファイト",
    skill2Power: 240,
    skill2Desc: "近距離から相手1体へ全力で殴りかかる。使った後は自分のこうげきが1段階下がる。",
    skill2Element: "brave",
    abilityName: "ふかしのこぶし",
    abilityDesc: "相手のぼうぎょを無視して攻撃する。",
    appearance: { ...base.appearance, species: "urshifu-rapid" },
  };
}

// ウーラオス（れんげきのかた・キョダイマックス） (fixed SSR,
// player spec 2026-12-17): けんぽうポケモン, ウォータ・バトル,
// HP1330 (pinned), こうげき45, すばやさ46. ふかしのこぶし
// (battle.tsx). Also ダイキノコ on ウーラオス（れんげき）
// (game.ts urshifuRapidGigantamaxForm).
// Art embedded-art/urshifu-rapid-gigantamax-art.webp.
export function urshifuRapidGigantamaxCard(name) {
  const base = urshifuCard(name);
  return {
    ...base,
    name: "ウーラオス（れんげきのかた・キョダイマックス）",
    epithet: "けんぽうポケモン",
    elementId: "water",
    subElementId: "brave",
    hp: 1330,
    atk: 45,
    spd: 46,
    skill1Name: "キョダイレンゲキ",
    skill1Power: 90,
    skill1Desc: "水流の拳で近距離から相手1体を3回打つ。命中した相手に10%の確率ですくみ状態にする。",
    skill1Element: "water",
    skill2Name: "ダイストリーム",
    skill2Power: 140,
    skill2Desc: "巨大な水流で遠距離から敵全体を押し流す。命中した相手のすばやさを30%の確率で1段階低下させる。使った後は2ターン使えない。",
    skill2Element: "water",
    abilityName: "ふかしのこぶし",
    abilityDesc: "相手のぼうぎょを無視して攻撃する。",
    appearance: { ...base.appearance, species: "urshifu-rapid-gigantamax" },
  };
}
// ウーラオス（いちげきのかた・キョダイマックス） (fixed SSR,
// player spec 2026-12-17): けんぽうポケモン, ダークネス・バトル,
// HP1340 (pinned), こうげき46, すばやさ40. ふかしのこぶし
// (battle.tsx). Also ダイキノコ on ウーラオス（いちげき）
// (game.ts urshifuSingleGigantamaxForm).
// Art embedded-art/urshifu-single-gigantamax-art.webp.
export function urshifuSingleGigantamaxCard(name) {
  const base = urshifuCard(name);
  return {
    ...base,
    name: "ウーラオス（いちげきのかた・キョダイマックス）",
    epithet: "けんぽうポケモン",
    elementId: "dark",
    subElementId: "brave",
    hp: 1340,
    atk: 46,
    spd: 40,
    skill1Name: "キョダイイチゲキ",
    skill1Power: 280,
    skill1Desc: "闇の拳で近距離から相手1体を打つ。命中した相手の能力上昇を解除する。使った後は1ターン使えない。",
    skill1Element: "dark",
    skill2Name: "ダイアーク",
    skill2Power: 140,
    skill2Desc: "悪のエネルギーを遠距離から敵全体へ放つ。命中した相手に30%の確率で恐怖状態にする。使った後は2ターン使えない。",
    skill2Element: "dark",
    abilityName: "ふかしのこぶし",
    abilityDesc: "相手のぼうぎょを無視して攻撃する。",
    appearance: { ...base.appearance, species: "urshifu-single-gigantamax" },
  };
}

export function zarudeCard(name) {
  return {
    name,
    epithet: "縄張りの森猿",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 175,
    atk: 32,
    intel: 29,
    def: 24,
    spd: 32,
    skill1Name: "パワーウィップ",
    skill1Power: 250,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "かみくだく",
    skill2Power: 230,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: "leaf",
    appearance: {
      species: "zarude",
      form: "beast",
      skin: "#a5d6a7",
      hairStyle: 0,
      hair: "#2e7d32",
      primary: "#2e7d32",
      secondary: "#263238",
      accent: "#37474f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#27124d", bgBottom: "#090514", pattern: "stars", effect: "motes", effectColor: "#9a5cf0" }
  };
}
export function gmeowthCard(name) {
  return {
    name,
    epithet: "野性味の小判猫",
    classId: "monster",
    elementId: "metal",
    rarity: "ultra",
    hp: 105,
    atk: 17,
    intel: 14,
    def: 16,
    spd: 20,
    skill1Name: "メタルクロー",
    skill1Power: 150,
    skill1Desc: null,
    skill1Element: "metal",
    skill2Name: "かみつく",
    skill2Power: 120,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "gmeowth",
      form: "cat",
      skin: "#d7ccc8",
      hairStyle: 0,
      hair: "#a1887f",
      primary: "#a1887f",
      secondary: "#8d6e63",
      accent: "#37474f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3a4256", bgBottom: "#10141f", pattern: "grid", effect: "sparkles", effectColor: "#c7d0e0" }
  };
}
export function gsandslashCard(name) {
  return {
    name,
    epithet: "鋼棘の鎧鼠",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 150,
    atk: 28,
    intel: 25,
    def: 30,
    spd: 18,
    skill1Name: "アイアンヘッド",
    skill1Power: 230,
    skill1Desc: null,
    skill1Element: "metal",
    skill2Name: "じしん",
    skill2Power: 130,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: "metal",
    appearance: {
      species: "gsandslash",
      form: "beast",
      skin: "#ffe082",
      hairStyle: 0,
      hair: "#c49000",
      primary: "#c49000",
      secondary: "#78909c",
      accent: "#546e7a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3410", bgBottom: "#170f04", pattern: "rings", effect: "motes", effectColor: "#e8c85a" }
  };
}
export function gninetalesCard(name) {
  return {
    name,
    epithet: "蒼炎の九尾狐",
    classId: "monster",
    elementId: "flame",
    rarity: "ultra",
    hp: 150,
    atk: 24,
    intel: 21,
    def: 24,
    spd: 32,
    skill1Name: "かえんほうしゃ",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "flame",
    skill2Name: "マジカルシャイン",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "lovely",
    abilityName: null,
    abilityDesc: null,
    subElementId: "lovely",
    appearance: {
      species: "gninetales",
      form: "beast",
      skin: "#b3e5fc",
      hairStyle: 0,
      hair: "#81d4fa",
      primary: "#81d4fa",
      secondary: "#e1f5fe",
      accent: "#7e57c2",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" }
  };
}
export var ULTRANECROZMA_NAMES = ["ウルトラネクロズマ", "Ultra Necrozma"];
export function ultranecrozmaCard(name) {
  return {
    name,
    epithet: "稜鏡の極光龍",
    classId: "monster",
    elementId: "light",
    rarity: "lr",
    hp: 415,
    atk: 38,
    intel: 36,
    def: 34,
    spd: 30,
    skill1Name: "てんこがすめつぼうのひかり",
    skill1Power: 110,
    skill1Desc: "空を焦がす閃光で敵全体を焼く。使った次のターンは使えない（クールタイム1ターン）",
    skill1Element: "light",
    skill2Name: "りゅうのはどう",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "dragon",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dragon",
    appearance: {
      species: "ultranecrozma",
      form: "dragon",
      skin: "#fff8e1",
      hairStyle: 0,
      hair: "#ffe9a8",
      primary: "#ffe9a8",
      secondary: "#fff3d0",
      accent: "#f4a92f",
      headgear: "none",
      weapon: "none",
      back: "wings",
      eye: "#20242e"
    },
    scene: { bgTop: "#4d3d10", bgBottom: "#171106", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8" }
  };
}
