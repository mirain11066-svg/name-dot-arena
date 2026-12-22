// @ts-nocheck
// 固定カード（鬼武者・ポケモンほか）（続き）
// カードデータ（作品別ファイル。旧 generate.ts L67323-L68512）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。

export var DACHSBUN_NAMES = ["バウッツェル", "Dachsbun"];
export function dachsbunCard(name) {
  return {
    name,
    epithet: "焼きたて長胴犬",
    classId: "monster",
    elementId: "lovely",
    rarity: "ultra",
    hp: 140,
    atk: 22,
    intel: 20,
    def: 24,
    spd: 22,
    skill1Name: "じゃれつく",
    skill1Power: 190,
    skill1Desc: null,
    skill1Element: "lovely",
    skill2Name: "かみくだく",
    skill2Power: 170,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "dachsbun",
      form: "beast",
      skin: "#ffcc80",
      hairStyle: 0,
      hair: "#efebe9",
      primary: "#ffcc80",
      secondary: "#efebe9",
      accent: "#fb8c00",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#66264a", bgBottom: "#200a18", pattern: "rings", effect: "petals", effectColor: "#ffb3d9" }
  };
}
export var SMOLIV_NAMES = ["ミニーブ", "Smoliv"];
export function smolivCard(name) {
  return {
    name,
    epithet: "小さな実のオリーブ",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 100,
    atk: 14,
    intel: 15,
    def: 16,
    spd: 14,
    skill1Name: "たいあたり",
    skill1Power: 90,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "はっぱカッター",
    skill2Power: 120,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: "normal",
    appearance: {
      species: "smoliv",
      form: "plant",
      skin: "#aed581",
      hairStyle: 0,
      hair: "#33691e",
      primary: "#aed581",
      secondary: "#33691e",
      accent: "#c5e1a5",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export var DOLLIV_NAMES = ["オリーニョ", "Dolliv"];
export function dollivCard(name) {
  return {
    name,
    epithet: "若実のオリーブ",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 126,
    atk: 19,
    intel: 21,
    def: 20,
    spd: 18,
    skill1Name: "エナジーボール",
    skill1Power: 175,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "くさぶえ",
    skill2Power: 0,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: "normal",
    appearance: {
      species: "dolliv",
      form: "plant",
      skin: "#9ccc65",
      hairStyle: 0,
      hair: "#558b2f",
      primary: "#9ccc65",
      secondary: "#558b2f",
      accent: "#dcedc8",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#123f2a", bgBottom: "#071a10", pattern: "rays", effect: "leaves", effectColor: "#7be495" }
  };
}
export var ARBOLIVA_NAMES = ["オリーヴァ", "Arboliva"];
export function arbolivaCard(name) {
  return {
    name,
    epithet: "実りの大樹",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 155,
    atk: 24,
    intel: 29,
    def: 27,
    spd: 21,
    skill1Name: "エナジーボール",
    skill1Power: 210,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "オイルほう",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "normal",
    appearance: {
      species: "arboliva",
      form: "plant",
      skin: "#8bc34a",
      hairStyle: 0,
      hair: "#f1f8e9",
      primary: "#8bc34a",
      secondary: "#f1f8e9",
      accent: "#7cb342",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export var SQUAWKABILLY_NAMES = ["イキリンコ", "Squawkabilly"];
export function squawkabillyCard(name) {
  return {
    name,
    epithet: "威勢のいいオウム",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 142,
    atk: 26,
    intel: 20,
    def: 20,
    spd: 28,
    skill1Name: "エアカッター",
    skill1Power: 180,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "つばめがえし",
    skill2Power: 175,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "squawkabilly",
      form: "bird",
      skin: "#66bb6a",
      hairStyle: 0,
      hair: "#ffffff",
      primary: "#66bb6a",
      secondary: "#ffffff",
      accent: "#fdd835",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3a3f52", bgBottom: "#12141f", pattern: "rings", effect: "sparkles", effectColor: "#dfe6f5" }
  };
}
export var NACLI_NAMES = ["コジオ", "Nacli"];
export function nacliCard(name) {
  return {
    name,
    epithet: "岩塩の塊",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 108,
    atk: 16,
    intel: 13,
    def: 22,
    spd: 13,
    skill1Name: "いわおとし",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "たいあたり",
    skill2Power: 95,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "nacli",
      form: "golem",
      skin: "#bcaaa4",
      hairStyle: 0,
      hair: "#ffffff",
      primary: "#bcaaa4",
      secondary: "#ffffff",
      accent: "#8d6e63",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3d2a10", bgBottom: "#140d04", pattern: "rings", effect: "motes", effectColor: "#d9a05a" }
  };
}
export var NACLSTACK_NAMES = ["ジオヅム", "Naclstack"];
export function naclstackCard(name) {
  return {
    name,
    epithet: "積み塩の岩塊",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 134,
    atk: 22,
    intel: 18,
    def: 28,
    spd: 16,
    skill1Name: "がんせきふうじ",
    skill1Power: 170,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "しおづけ",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "naclstack",
      form: "golem",
      skin: "#a1887f",
      hairStyle: 0,
      hair: "#f5f5f5",
      primary: "#a1887f",
      secondary: "#f5f5f5",
      accent: "#6d4c41",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#453114", bgBottom: "#170f05", pattern: "rays", effect: "embers", effectColor: "#e0aa5e" }
  };
}
export var GARGANACL_NAMES = ["キョジオーン", "Garganacl"];
export function garganaclCard(name) {
  return {
    name,
    epithet: "巨大塩の巨像",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 165,
    atk: 28,
    intel: 23,
    def: 33,
    spd: 20,
    skill1Name: "しおづけ",
    skill1Power: 210,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "ストーンエッジ",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "garganacl",
      form: "golem",
      skin: "#8d6e63",
      hairStyle: 0,
      hair: "#eeeeee",
      primary: "#8d6e63",
      secondary: "#eeeeee",
      accent: "#5d4037",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3d2a10", bgBottom: "#140d04", pattern: "rings", effect: "motes", effectColor: "#d9a05a" }
  };
}
export var CHARCADET_NAMES = ["カルボウ", "Charcadet"];
export function charcadetCard(name) {
  return {
    name,
    epithet: "炭火の小騎士",
    classId: "monster",
    elementId: "fire",
    rarity: "ultra",
    hp: 104,
    atk: 17,
    intel: 15,
    def: 16,
    spd: 19,
    skill1Name: "ひのこ",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "fire",
    skill2Name: "たいあたり",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "charcadet",
      form: "humanoid",
      skin: "#ef5350",
      hairStyle: 0,
      hair: "#37474f",
      primary: "#ef5350",
      secondary: "#37474f",
      accent: "#ffca28",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#571f06", bgBottom: "#1c0802", pattern: "vortex", effect: "embers", effectColor: "#ffb74d" }
  };
}
export var ARMAROUGE_NAMES = ["グレンアルマ", "Armarouge"];
export function armarougeCard(name) {
  return {
    name,
    epithet: "紅蓮の砲騎士",
    classId: "monster",
    elementId: "fire",
    rarity: "ultra",
    hp: 152,
    atk: 25,
    intel: 30,
    def: 26,
    spd: 26,
    skill1Name: "アーマーキャノン",
    skill1Power: 250,
    skill1Desc: null,
    skill1Element: "fire",
    skill2Name: "サイコキネシス",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "light",
    abilityName: null,
    abilityDesc: null,
    subElementId: "light",
    appearance: {
      species: "armarouge",
      form: "robot",
      skin: "#e53935",
      hairStyle: 0,
      hair: "#ffd54f",
      primary: "#e53935",
      secondary: "#ffd54f",
      accent: "#ff7043",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a1408", bgBottom: "#170503", pattern: "rays", effect: "embers", effectColor: "#ff9a3c" }
  };
}
export var CERULEDGE_NAMES = ["ソウブレイズ", "Ceruledge"];
export function ceruledgeCard(name) {
  return {
    name,
    epithet: "蒼炎の剣騎士",
    classId: "monster",
    elementId: "fire",
    rarity: "ultra",
    hp: 152,
    atk: 29,
    intel: 24,
    def: 24,
    spd: 30,
    skill1Name: "むねんのつるぎ",
    skill1Power: 245,
    skill1Desc: null,
    skill1Element: "fire",
    skill2Name: "シャドークロー",
    skill2Power: 195,
    skill2Desc: null,
    skill2Element: "horror",
    abilityName: null,
    abilityDesc: null,
    subElementId: "horror",
    appearance: {
      species: "ceruledge",
      form: "robot",
      skin: "#5e35b1",
      hairStyle: 0,
      hair: "#4fc3f7",
      primary: "#5e35b1",
      secondary: "#4fc3f7",
      accent: "#7e57c2",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#571f06", bgBottom: "#1c0802", pattern: "vortex", effect: "embers", effectColor: "#ffb74d" }
  };
}
export var TADBULB_NAMES = ["ズピカ", "Tadbulb"];
export function tadbulbCard(name) {
  return {
    name,
    epithet: "電球オタマ",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 106,
    atk: 14,
    intel: 18,
    def: 15,
    spd: 16,
    skill1Name: "でんきショック",
    skill1Power: 125,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "みずでっぽう",
    skill2Power: 110,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "tadbulb",
      form: "slime",
      skin: "#ffee58",
      hairStyle: 0,
      hair: "#fffde7",
      primary: "#ffee58",
      secondary: "#fffde7",
      accent: "#fdd835",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3d3205", bgBottom: "#141002", pattern: "rays", effect: "bolts", effectColor: "#ffe14d" }
  };
}
export var BELLIBOLT_NAMES = ["ハラバリー", "Bellibolt"];
export function belliboltCard(name) {
  return {
    name,
    epithet: "発電腹のカエル",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 148,
    atk: 20,
    intel: 26,
    def: 26,
    spd: 18,
    skill1Name: "パラボラチャージ",
    skill1Power: 210,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "ほうでん",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "thunder",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "bellibolt",
      form: "slime",
      skin: "#aed581",
      hairStyle: 0,
      hair: "#fff9c4",
      primary: "#aed581",
      secondary: "#fff9c4",
      accent: "#9ccc65",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3a06", bgBottom: "#191204", pattern: "grid", effect: "bolts", effectColor: "#fdd835" }
  };
}
export var WATTREL_NAMES = ["カイデン", "Wattrel"];
export function wattrelCard(name) {
  return {
    name,
    epithet: "風乗りの海鳥",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 104,
    atk: 16,
    intel: 17,
    def: 14,
    spd: 24,
    skill1Name: "スパーク",
    skill1Power: 140,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "つばさでうつ",
    skill2Power: 115,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "wattrel",
      form: "bird",
      skin: "#ffee58",
      hairStyle: 0,
      hair: "#37474f",
      primary: "#ffee58",
      secondary: "#37474f",
      accent: "#fdd835",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3d3205", bgBottom: "#141002", pattern: "rays", effect: "bolts", effectColor: "#ffe14d" }
  };
}
export var KILOWATTREL_NAMES = ["タイカイデン", "Kilowattrel"];
export function kilowattrelCard(name) {
  return {
    name,
    epithet: "大海の電鳥",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 146,
    atk: 24,
    intel: 26,
    def: 20,
    spd: 31,
    skill1Name: "ほうでん",
    skill1Power: 205,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "ぼうふう",
    skill2Power: 225,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "kilowattrel",
      form: "bird",
      skin: "#fdd835",
      hairStyle: 0,
      hair: "#263238",
      primary: "#fdd835",
      secondary: "#263238",
      accent: "#ffeb3b",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3a06", bgBottom: "#191204", pattern: "grid", effect: "bolts", effectColor: "#fdd835" }
  };
}
export var MASCHIFF_NAMES = ["オラチフ", "Maschiff"];
export function maschiffCard(name) {
  return {
    name,
    epithet: "威嚇の子犬",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 106,
    atk: 18,
    intel: 13,
    def: 15,
    spd: 18,
    skill1Name: "かみつく",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "たいあたり",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "maschiff",
      form: "beast",
      skin: "#8d6e63",
      hairStyle: 0,
      hair: "#ffcc80",
      primary: "#8d6e63",
      secondary: "#ffcc80",
      accent: "#5d4037",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#27124d", bgBottom: "#090514", pattern: "vortex", effect: "motes", effectColor: "#9a5cf0" }
  };
}
export var MABOSSTIFF_NAMES = ["マフィティフ", "Mabosstiff"];
export function mabosstiffCard(name) {
  return {
    name,
    epithet: "番犬の貫禄",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 150,
    atk: 27,
    intel: 20,
    def: 24,
    spd: 24,
    skill1Name: "かみくだく",
    skill1Power: 215,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "あくのはどう",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "mabosstiff",
      form: "beast",
      skin: "#6d4c41",
      hairStyle: 0,
      hair: "#bcaaa4",
      primary: "#6d4c41",
      secondary: "#bcaaa4",
      accent: "#4e342e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#1c0f38", bgBottom: "#07040f", pattern: "stars", effect: "embers", effectColor: "#b18cff" }
  };
}
export var SHROODLE_NAMES = ["シルシュルー", "Shroodle"];
export function shroodleCard(name) {
  return {
    name,
    epithet: "毒舌の小獣",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 104,
    atk: 18,
    intel: 16,
    def: 14,
    spd: 24,
    skill1Name: "どくばり",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "きりさく",
    skill2Power: 145,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: "normal",
    appearance: {
      species: "shroodle",
      form: "beast",
      skin: "#a1887f",
      hairStyle: 0,
      hair: "#ce93d8",
      primary: "#a1887f",
      secondary: "#ce93d8",
      accent: "#8e24aa",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#27124d", bgBottom: "#090514", pattern: "vortex", effect: "motes", effectColor: "#9a5cf0" }
  };
}
export var GRAFAIAI_NAMES = ["タギングル", "Grafaiai"];
export function grafaiaiCard(name) {
  return {
    name,
    epithet: "落書き毒猿",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 138,
    atk: 25,
    intel: 23,
    def: 20,
    spd: 29,
    skill1Name: "どくづき",
    skill1Power: 190,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "アクロバット",
    skill2Power: 180,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "normal",
    appearance: {
      species: "grafaiai",
      form: "beast",
      skin: "#8e24aa",
      hairStyle: 0,
      hair: "#a5d6a7",
      primary: "#8e24aa",
      secondary: "#a5d6a7",
      accent: "#ab47bc",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#1c0f38", bgBottom: "#07040f", pattern: "stars", effect: "embers", effectColor: "#b18cff" }
  };
}
export var BRAMBLIN_NAMES = ["アノクサ", "Bramblin"];
export function bramblinCard(name) {
  return {
    name,
    epithet: "転がる枯れ草",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 102,
    atk: 17,
    intel: 15,
    def: 14,
    spd: 22,
    skill1Name: "たいあたり",
    skill1Power: 95,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "たねばくだん",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: "horror",
    appearance: {
      species: "bramblin",
      form: "plant",
      skin: "#a1887f",
      hairStyle: 0,
      hair: "#d7ccc8",
      primary: "#a1887f",
      secondary: "#d7ccc8",
      accent: "#795548",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export var BRAMBLEGHAST_NAMES = ["アノホラグサ", "Brambleghast"];
export function brambleghastCard(name) {
  return {
    name,
    epithet: "荒野の亡草",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 140,
    atk: 26,
    intel: 22,
    def: 21,
    spd: 27,
    skill1Name: "パワーウィップ",
    skill1Power: 215,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "シャドーボール",
    skill2Power: 195,
    skill2Desc: null,
    skill2Element: "horror",
    abilityName: null,
    abilityDesc: null,
    subElementId: "horror",
    appearance: {
      species: "brambleghast",
      form: "plant",
      skin: "#795548",
      hairStyle: 0,
      hair: "#bcaaa4",
      primary: "#795548",
      secondary: "#bcaaa4",
      accent: "#5d4037",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#123f2a", bgBottom: "#071a10", pattern: "rays", effect: "leaves", effectColor: "#7be495" }
  };
}
export var TOEDSCOOL_NAMES = ["ノノクラゲ", "Toedscool"];
export function toedscoolCard(name) {
  return {
    name,
    epithet: "地を這う茸クラゲ",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 104,
    atk: 15,
    intel: 17,
    def: 16,
    spd: 24,
    skill1Name: "マッドショット",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "きゅうけつ",
    skill2Power: 140,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "toedscool",
      form: "plant",
      skin: "#f48fb1",
      hairStyle: 0,
      hair: "#fff59d",
      primary: "#f48fb1",
      secondary: "#fff59d",
      accent: "#ec407a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3d2a10", bgBottom: "#140d04", pattern: "rings", effect: "motes", effectColor: "#d9a05a" }
  };
}
export var TOEDSCRUEL_NAMES = ["リククラゲ", "Toedscruel"];
export function toedscruelCard(name) {
  return {
    name,
    epithet: "陸の茸クラゲ",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 146,
    atk: 22,
    intel: 26,
    def: 23,
    spd: 28,
    skill1Name: "だいちのちから",
    skill1Power: 215,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "エナジーボール",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "toedscruel",
      form: "plant",
      skin: "#f06292",
      hairStyle: 0,
      hair: "#fff176",
      primary: "#f06292",
      secondary: "#fff176",
      accent: "#e91e63",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#453114", bgBottom: "#170f05", pattern: "rays", effect: "embers", effectColor: "#e0aa5e" }
  };
}
export var KLAWF_NAMES = ["ガケガニ", "Klawf"];
export function klawfCard(name) {
  return {
    name,
    epithet: "崖登りの蟹",
    classId: "monster",
    elementId: "earth",
    rarity: "ultra",
    hp: 146,
    atk: 27,
    intel: 20,
    def: 26,
    spd: 22,
    skill1Name: "クラブハンマー",
    skill1Power: 210,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "がんせきふうじ",
    skill2Power: 175,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "klawf",
      form: "beast",
      skin: "#ff7043",
      hairStyle: 0,
      hair: "#d84315",
      primary: "#ff7043",
      secondary: "#d84315",
      accent: "#ffab91",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3d2a10", bgBottom: "#140d04", pattern: "rings", effect: "motes", effectColor: "#d9a05a" }
  };
}
export var CAPSAKID_NAMES = ["カプサイジ", "Capsakid"];
export function capsakidCard(name) {
  return {
    name,
    epithet: "辛味の若芽",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 106,
    atk: 19,
    intel: 16,
    def: 15,
    spd: 20,
    skill1Name: "はっぱカッター",
    skill1Power: 130,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "かみつく",
    skill2Power: 125,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "capsakid",
      form: "plant",
      skin: "#9ccc65",
      hairStyle: 0,
      hair: "#ff7043",
      primary: "#9ccc65",
      secondary: "#ff7043",
      accent: "#7cb342",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#123f2a", bgBottom: "#071a10", pattern: "rays", effect: "leaves", effectColor: "#7be495" }
  };
}
export var SCOVILLAIN_NAMES = ["スコヴィラン", "Scovillain"];
export function scovillainCard(name) {
  return {
    name,
    epithet: "激辛二頭の実",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 142,
    atk: 26,
    intel: 25,
    def: 21,
    spd: 25,
    skill1Name: "かえんボール",
    skill1Power: 205,
    skill1Desc: null,
    skill1Element: "fire",
    skill2Name: "エナジーボール",
    skill2Power: 195,
    skill2Desc: null,
    skill2Element: "leaf",
    abilityName: null,
    abilityDesc: null,
    subElementId: "fire",
    appearance: {
      species: "scovillain",
      form: "plant",
      skin: "#e53935",
      hairStyle: 0,
      hair: "#66bb6a",
      primary: "#e53935",
      secondary: "#66bb6a",
      accent: "#c62828",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export var RELLOR_NAMES = ["シガロコ", "Rellor"];
export function rellorCard(name) {
  return {
    name,
    epithet: "泥玉転がし虫",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 102,
    atk: 16,
    intel: 15,
    def: 16,
    spd: 18,
    skill1Name: "どろかけ",
    skill1Power: 100,
    skill1Desc: null,
    skill1Element: "earth",
    skill2Name: "むしくい",
    skill2Power: 125,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "rellor",
      form: "beast",
      skin: "#8d6e63",
      hairStyle: 0,
      hair: "#a1887f",
      primary: "#8d6e63",
      secondary: "#a1887f",
      accent: "#6d4c41",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#123f2a", bgBottom: "#071a10", pattern: "rays", effect: "leaves", effectColor: "#7be495" }
  };
}
export var RABSCA_NAMES = ["ベラカス", "Rabsca"];
export function rabscaCard(name) {
  return {
    name,
    epithet: "転生の玉虫",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 146,
    atk: 22,
    intel: 27,
    def: 24,
    spd: 24,
    skill1Name: "むしのさざめき",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "サイコキネシス",
    skill2Power: 205,
    skill2Desc: null,
    skill2Element: "light",
    abilityName: null,
    abilityDesc: null,
    subElementId: "light",
    appearance: {
      species: "rabsca",
      form: "beast",
      skin: "#7e57c2",
      hairStyle: 0,
      hair: "#ffd54f",
      primary: "#7e57c2",
      secondary: "#ffd54f",
      accent: "#5e35b1",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export var FLITTLE_NAMES = ["ヒラヒナ", "Flittle"];
export function flittleCard(name) {
  return {
    name,
    epithet: "ふわり小鳥",
    classId: "monster",
    elementId: "light",
    rarity: "ultra",
    hp: 100,
    atk: 14,
    intel: 18,
    def: 13,
    spd: 24,
    skill1Name: "サイコカッター",
    skill1Power: 140,
    skill1Desc: null,
    skill1Element: "light",
    skill2Name: "つばさでうつ",
    skill2Power: 105,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "flittle",
      form: "bird",
      skin: "#fff59d",
      hairStyle: 0,
      hair: "#f48fb1",
      primary: "#fff59d",
      secondary: "#f48fb1",
      accent: "#ffee58",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#54450a", bgBottom: "#1a1404", pattern: "stars", effect: "sparkles", effectColor: "#fff3b0" }
  };
}
export var ESPATHRA_NAMES = ["クエスパトラ", "Espathra"];
