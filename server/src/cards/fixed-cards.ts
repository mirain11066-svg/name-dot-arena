// @ts-nocheck
// 固定カード（鬼武者・ポケモンほか）
// カードデータ（作品別ファイル。旧 generate.ts L66121-L67322）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。

export var MUSASHI_NAMES = [
  "宮本武蔵（鬼武者）",
  "宮本武蔵",
  "武蔵",
  "鬼武者武蔵",
  "Musashi",
  "Musashi Miyamoto"
];
export function musashiCard(name) {
  return {
    name,
    epithet: "一切皆苦",
    classId: "swordsman",
    elementId: "brave",
    rarity: "ultra",
    hp: 340,
    atk: 40,
    intel: 22,
    def: 14,
    spd: 35,
    skill1Name: "腕覚醒",
    skill1Power: 170,
    skill1Desc: "腕覚醒による張り手で敵1体を殴る近距離攻撃。30%で相手を「すくみ」状態にする。",
    skill1Element: "brave",
    skill2Name: "鬼の両手斬り",
    skill2Power: 200,
    skill2Desc: "両手の斬撃で敵1体を斬る近距離攻撃。相手が「すくみ」状態のとき威力が\xD71.5になる。使うと自分のすばやさが1段階下がる。この技で相手を倒したとき、鬼の篭手が魂を吸収して最大HPの1/5を回復する。",
    skill2Element: "brave",
    abilityName: "一閃",
    abilityDesc: "相手の近距離わざを受けるとき、30%の確率で受け流してダメージを受けず、その相手を「すくみ」状態にする。",
    subElementId: null,
    appearance: {
      species: "musashi",
      form: "humanoid",
      skin: "#f2c79b",
      hairStyle: 4,
      hair: "#1a1a22",
      primary: "#2e3a5c",
      secondary: "#57607a",
      accent: "#d4af37",
      headgear: "none",
      weapon: "sword",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#1c1a2e", bgBottom: "#07060e", pattern: "vortex", effect: "embers", effectColor: "#b18cff" }
  };
}
export var OKUNI_NAMES = [
  "出雲阿国",
  "出雲の阿国",
  "いずものおくに",
  "阿国",
  "おくに",
  "Okuni",
  "Izumo no Okuni"
];
export function okuniCard(name) {
  return {
    name,
    epithet: "かぶき踊りの創始者",
    classId: "hero",
    elementId: "faker",
    rarity: "ultra",
    hp: 320,
    atk: 30,
    intel: 24,
    def: 16,
    spd: 40,
    skill1Name: "かぶき踊り",
    skill1Power: 90,
    skill1Desc: "扇をひるがえす華やかな踊りで相手全体を遠距離から打つ。30%の確率で相手を混乱状態にする。",
    skill1Element: "lovely",
    skill2Name: "鬼の舞",
    skill2Power: 170,
    skill2Desc: "鬼のような激しい舞で敵1体を近距離から打つ。30%の確率で相手を幻状態にする。",
    skill2Element: "faker",
    abilityName: "かぶき者",
    abilityDesc: "場に出たとき、自分のすばやさが1段階上がる。",
    subElementId: "lovely",
    appearance: {
      species: "okuni",
      form: "humanoid",
      skin: "#f6cf9f",
      hairStyle: 2,
      hair: "#1a1a22",
      primary: "#e8762a",
      secondary: "#f2b33d",
      accent: "#7a4fd0",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#7a1f1f", bgBottom: "#2a0a12", pattern: "rays", effect: "sparkles", effectColor: "#ffb84d" }
  };
}
export var NEJIRE_NAMES = [
  "波動ねじれ",
  "はどうねじれ",
  "ねじれ",
  "ねじれちゃん",
  "Nejire Hado",
  "Nejire"
];
export function nejireCard(name) {
  return {
    name,
    epithet: "ビッグ3",
    classId: "hero",
    elementId: "psycho",
    rarity: "ultra",
    hp: 340,
    atk: 35,
    intel: 31,
    def: 18,
    spd: 39,
    skill1Name: "ねじれる波動（グリングウェイヴ）",
    skill1Power: 120,
    skill1Desc: "ねじれた衝撃波を放ち、相手全体を遠距離から打つ。",
    skill1Element: "psycho",
    skill2Name: "ねじれる波乗（グリングサーフ）",
    skill2Power: 200,
    skill2Desc: "足元に波動を放ち、その反動で飛び上がって敵1体を近距離から攻撃する。30%の確率で相手をすくみ状態にする。",
    skill2Element: "wind",
    abilityName: "波動エネルギー",
    abilityDesc: "自身の活力をエネルギーに変換する。攻撃を受けたとき、20%の確率で相手の攻撃を回避する。",
    subElementId: "wind",
    appearance: {
      species: "mhanejire",
      form: "humanoid",
      skin: "#ffe3d3",
      hairStyle: 2,
      hair: "#9aa5ff",
      primary: "#3fa796",
      secondary: "#232c5e",
      accent: "#ffd83d",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#3a6fd8"
    },
    scene: { bgTop: "#3d9be9", bgBottom: "#dff4ff", pattern: "rays", effect: "sparkles", effectColor: "#ffd83d" }
  };
}
export var JIRO_NAMES = [
  "耳郎響香",
  "じろうきょうか",
  "耳郎",
  "響香",
  "Kyoka Jiro",
  "Jiro"
];
export function jiroCard(name) {
  return {
    name,
    epithet: "音を操るヒーロー",
    classId: "hero",
    elementId: "thunder",
    rarity: "ultra",
    hp: 310,
    atk: 32,
    intel: 28,
    def: 18,
    spd: 38,
    skill1Name: "ハートビートファズ",
    skill1Power: 110,
    skill1Desc: "心音を増幅させた強烈な音波を放ち、相手全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。",
    skill1Element: "thunder",
    skill2Name: "ハートビートサラウンド",
    skill2Power: 190,
    skill2Desc: "イヤホンジャックから強力な音波を敵1体に遠距離から叩き込む。",
    skill2Element: "brave",
    abilityName: "イヤホンジャック",
    abilityDesc: "壁や地面にイヤホンジャックを接続できる。相手の攻撃を受けたとき、30%の確率で相手をすくみにする。",
    subElementId: "brave",
    appearance: {
      species: "mhajiro",
      form: "humanoid",
      skin: "#ffe3d3",
      hairStyle: 2,
      hair: "#3a2d5e",
      primary: "#1a1a22",
      secondary: "#d95f4b",
      accent: "#3a6fd8",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#2a1052", bgBottom: "#12081f", pattern: "rays", effect: "sparkles", effectColor: "#b07fe8" }
  };
}
export var TAKAMURA_NAMES = [
  "小野篁",
  "小野の篁",
  "おののたかむら",
  "篁",
  "たかむら",
  "Takamura",
  "Ono no Takamura"
];
export function takamuraCard(name) {
  return {
    name,
    epithet: "六道珍皇寺の護り手",
    classId: "swordsman",
    elementId: "horror",
    rarity: "ultra",
    hp: 340,
    atk: 35,
    intel: 22,
    def: 20,
    spd: 30,
    skill1Name: "斬り伏せる",
    skill1Power: 190,
    skill1Desc: "敵1体を近距離から斬り伏せる。相手が状態異常のとき威力が\xD71.5になる。",
    skill1Element: "brave",
    skill2Name: "冥府の一太刀",
    skill2Power: 170,
    skill2Desc: "冥府の気を帯びた一太刀で敵1体を近距離から斬る。30%の確率で相手をすくみ状態にする。",
    skill2Element: "horror",
    abilityName: "冥府の番人",
    abilityDesc: "場のカードが1枚たおれるたびに、自分のこうげきが1段階上がる。",
    subElementId: "brave",
    appearance: {
      species: "takamura",
      form: "humanoid",
      skin: "#e8b98a",
      hairStyle: 4,
      hair: "#8a8d94",
      primary: "#b8862e",
      secondary: "#5a6070",
      accent: "#c23a2a",
      headgear: "none",
      weapon: "sword",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#1a2340", bgBottom: "#05070f", pattern: "rays", effect: "sparkles", effectColor: "#57b7ff" }
  };
}
export var YOSHITSUNE_NAMES = [
  "源義経",
  "みなもとのよしつね",
  "義経",
  "よしつね",
  "Yoshitsune",
  "Minamoto no Yoshitsune"
];
export function yoshitsuneCard(name) {
  return {
    name,
    epithet: "かつての英雄",
    classId: "swordsman",
    elementId: "brave",
    rarity: "lr",
    hp: 600,
    atk: 41,
    intel: 26,
    def: 24,
    spd: 50,
    skill1Name: "連続斬り",
    skill1Power: 130,
    skill1Desc: "敵1体を近距離から2回斬る。",
    skill1Element: "brave",
    skill2Name: "つかみ攻撃",
    skill2Power: 170,
    skill2Desc: "敵1体を近距離からつかんで投げ打つ。30%の確率で相手をすくみ状態にする。",
    skill2Element: "horror",
    abilityName: "最凶の鬼武者",
    abilityDesc: "自分のわざは、相手のアビリティの効果を無視する。HPが1/2以下になったとき、源義経（究極体）に変身する（HP満タンで変身）。第3の技「神速斬り」も持つ。",
    subElementId: "horror",
    appearance: {
      species: "yoshitsune",
      form: "humanoid",
      skin: "#d9b48f",
      hairStyle: 0,
      hair: "#3a3a42",
      primary: "#e8e2d4",
      secondary: "#8a2a2a",
      accent: "#5a2a6a",
      headgear: "none",
      weapon: "sword",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a1450", bgBottom: "#0d0616", pattern: "vortex", effect: "embers", effectColor: "#c77dff" }
  };
}
export var GANRYU_NAMES = [
  "佐々木巌流（鬼武者）",
  "佐々木巌流",
  "巌流",
  "佐々木小次郎",
  "小次郎",
  "Ganryu",
  "Sasaki Ganryu",
  "Kojiro",
  "Sasaki Kojiro"
];
export function ganryuCard(name) {
  return {
    name,
    epithet: "堕ちた剣豪",
    classId: "swordsman",
    elementId: "brave",
    rarity: "ultra",
    hp: 320,
    atk: 37,
    intel: 24,
    def: 20,
    spd: 33,
    skill1Name: "燕返し",
    skill1Power: 110,
    skill1Desc: "燕を斬る剣技で敵1体を2回斬る近距離攻撃。場に宮本武蔵（鬼武者）がいるとき、威力が\xD71.2になる。",
    skill1Element: "brave",
    skill2Name: "祇王の舞",
    skill2Power: 110,
    skill2Desc: "祇王の舞で敵全体を斬る遠距離攻撃。30%で相手を「幻」状態にする。相手を倒したとき、その魂を吸収して最大HPの1/10を回復する。",
    skill2Element: "dark",
    abilityName: "魂喰らい",
    abilityDesc: "場のカードが1枚倒れるたびに、自分のこうげきが1段階上がり、最大HPの1/10を回復する。",
    subElementId: "dark",
    appearance: {
      species: "ganryu",
      form: "humanoid",
      skin: "#f0e0cc",
      hairStyle: 0,
      hair: "#14100e",
      primary: "#4a2c3a",
      secondary: "#2a1a24",
      accent: "#c9a227",
      headgear: "none",
      weapon: "sword",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#1c1a2e", bgBottom: "#07060e", pattern: "vortex", effect: "motes", effectColor: "#9a5cf0" }
  };
}
export var SPRIGATITO_NAMES = ["ニャオハ", "Sprigatito"];
export function sprigatitoCard(name) {
  return {
    name,
    epithet: "草原の子猫",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 105,
    atk: 17,
    intel: 14,
    def: 14,
    spd: 21,
    skill1Name: "はっぱカッター",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "ひっかく",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "sprigatito",
      form: "cat",
      skin: "#66bb6a",
      hairStyle: 0,
      hair: "#a5d6a7",
      primary: "#66bb6a",
      secondary: "#a5d6a7",
      accent: "#ef5350",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export var FLORAGATO_NAMES = ["ニャローテ", "Floragato"];
export function floragatoCard(name) {
  return {
    name,
    epithet: "花芽の若猫",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 130,
    atk: 22,
    intel: 19,
    def: 18,
    spd: 25,
    skill1Name: "はなびらのまい",
    skill1Power: 170,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "きりさく",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "floragato",
      form: "cat",
      skin: "#43a047",
      hairStyle: 0,
      hair: "#c5e1a5",
      primary: "#43a047",
      secondary: "#c5e1a5",
      accent: "#ab47bc",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#123f2a", bgBottom: "#071a10", pattern: "rays", effect: "leaves", effectColor: "#7be495" }
  };
}
export var MEOWSCARADA_NAMES = ["マスカーニャ", "Meowscarada"];
export function meowscaradaCard(name) {
  return {
    name,
    epithet: "幻惑の魔術猫",
    classId: "monster",
    elementId: "leaf",
    rarity: "ultra",
    hp: 158,
    atk: 29,
    intel: 26,
    def: 22,
    spd: 32,
    skill1Name: "トリックフラワー",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "leaf",
    skill2Name: "ふいうち",
    skill2Power: 190,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dark",
    appearance: {
      species: "meowscarada",
      form: "cat",
      skin: "#2e7d32",
      hairStyle: 0,
      hair: "#212121",
      primary: "#2e7d32",
      secondary: "#212121",
      accent: "#ec407a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export var FUECOCO_NAMES = ["ホゲータ", "Fuecoco"];
export function fuecocoCard(name) {
  return {
    name,
    epithet: "のんびり炎ワニ",
    classId: "monster",
    elementId: "fire",
    rarity: "ultra",
    hp: 108,
    atk: 17,
    intel: 15,
    def: 16,
    spd: 16,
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
      species: "fuecoco",
      form: "beast",
      skin: "#ef5350",
      hairStyle: 0,
      hair: "#fff59d",
      primary: "#ef5350",
      secondary: "#fff59d",
      accent: "#ff9800",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#571f06", bgBottom: "#1c0802", pattern: "vortex", effect: "embers", effectColor: "#ffb74d" }
  };
}
export var CROCALOR_NAMES = ["アチゲータ", "Crocalor"];
export function crocalorCard(name) {
  return {
    name,
    epithet: "頭に炎卵のワニ",
    classId: "monster",
    elementId: "fire",
    rarity: "ultra",
    hp: 133,
    atk: 22,
    intel: 20,
    def: 20,
    spd: 20,
    skill1Name: "かえんほうしゃ",
    skill1Power: 175,
    skill1Desc: null,
    skill1Element: "fire",
    skill2Name: "かみくだく",
    skill2Power: 160,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "crocalor",
      form: "beast",
      skin: "#e53935",
      hairStyle: 0,
      hair: "#ffe082",
      primary: "#e53935",
      secondary: "#ffe082",
      accent: "#fb8c00",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a1408", bgBottom: "#170503", pattern: "rays", effect: "embers", effectColor: "#ff9a3c" }
  };
}
export var SKELEDIRGE_NAMES = ["ラウドボーン", "Skeledirge"];
export function skeledirgeCard(name) {
  return {
    name,
    epithet: "魂を歌う炎ワニ",
    classId: "monster",
    elementId: "fire",
    rarity: "ultra",
    hp: 162,
    atk: 28,
    intel: 27,
    def: 26,
    spd: 24,
    skill1Name: "フレアソング",
    skill1Power: 235,
    skill1Desc: "炎の歌で攻撃する。低確率で自分のこうげきが1段階上がる。",
    skill1Element: "fire",
    skill2Name: "シャドーボール",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "horror",
    abilityName: null,
    abilityDesc: null,
    subElementId: "horror",
    appearance: {
      species: "skeledirge",
      form: "beast",
      skin: "#c62828",
      hairStyle: 0,
      hair: "#eceff1",
      primary: "#c62828",
      secondary: "#eceff1",
      accent: "#ffb300",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#571f06", bgBottom: "#1c0802", pattern: "vortex", effect: "embers", effectColor: "#ffb74d" }
  };
}
export var QUAXLY_NAMES = ["クワッス", "Quaxly"];
export function quaxlyCard(name) {
  return {
    name,
    epithet: "身だしなみアヒル",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 104,
    atk: 17,
    intel: 14,
    def: 14,
    spd: 20,
    skill1Name: "みずでっぽう",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "つばさでうつ",
    skill2Power: 110,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "quaxly",
      form: "bird",
      skin: "#4fc3f7",
      hairStyle: 0,
      hair: "#ffffff",
      primary: "#4fc3f7",
      secondary: "#ffffff",
      accent: "#1e88e5",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0a2e4a", bgBottom: "#04101c", pattern: "waves", effect: "bubbles", effectColor: "#6fd3ff" }
  };
}
export var QUAXWELL_NAMES = ["ウェルカモ", "Quaxwell"];
export function quaxwellCard(name) {
  return {
    name,
    epithet: "踊り修行のカモ",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 130,
    atk: 22,
    intel: 19,
    def: 18,
    spd: 24,
    skill1Name: "アクアカッター",
    skill1Power: 175,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "ダブルアタック",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "quaxwell",
      form: "bird",
      skin: "#29b6f6",
      hairStyle: 0,
      hair: "#263238",
      primary: "#29b6f6",
      secondary: "#263238",
      accent: "#7e57c2",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0b3a5c", bgBottom: "#051423", pattern: "rings", effect: "bubbles", effectColor: "#4fc3f7" }
  };
}
export var QUAQUAVAL_NAMES = ["ウェーニバル", "Quaquaval"];
export function quaquavalCard(name) {
  return {
    name,
    epithet: "情熱の舞踏鳥",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 160,
    atk: 30,
    intel: 25,
    def: 23,
    spd: 30,
    skill1Name: "アクアステップ",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "water",
    skill2Name: "ウェーブタックル",
    skill2Power: 210,
    skill2Desc: null,
    skill2Element: "water",
    abilityName: null,
    abilityDesc: null,
    subElementId: "brave",
    appearance: {
      species: "quaquaval",
      form: "bird",
      skin: "#039be5",
      hairStyle: 0,
      hair: "#ff7043",
      primary: "#039be5",
      secondary: "#ff7043",
      accent: "#ffd54f",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0a2e4a", bgBottom: "#04101c", pattern: "waves", effect: "bubbles", effectColor: "#6fd3ff" }
  };
}
export var LECHONK_NAMES = ["グルトン", "Lechonk"];
export function lechonkCard(name) {
  return {
    name,
    epithet: "匂い自慢の子豚",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 110,
    atk: 16,
    intel: 13,
    def: 17,
    spd: 15,
    skill1Name: "たいあたり",
    skill1Power: 105,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "どろかけ",
    skill2Power: 90,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "lechonk",
      form: "beast",
      skin: "#8d6e63",
      hairStyle: 0,
      hair: "#f8bbd0",
      primary: "#8d6e63",
      secondary: "#f8bbd0",
      accent: "#5d4037",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3a3f52", bgBottom: "#12141f", pattern: "rings", effect: "sparkles", effectColor: "#dfe6f5" }
  };
}
export var OINKOLOGNE_NAMES = ["パフュートン", "Oinkologne"];
export function oinkologneCard(name) {
  return {
    name,
    epithet: "香り立つ大豚",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 148,
    atk: 24,
    intel: 20,
    def: 25,
    spd: 20,
    skill1Name: "とっしん",
    skill1Power: 180,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "じしん",
    skill2Power: 130,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "oinkologne",
      form: "beast",
      skin: "#6d4c41",
      hairStyle: 0,
      hair: "#f48fb1",
      primary: "#6d4c41",
      secondary: "#f48fb1",
      accent: "#4e342e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#333a4d", bgBottom: "#10131c", pattern: "stars", effect: "motes", effectColor: "#c8ccd8" }
  };
}
export var TAROUNTULA_NAMES = ["タマンチュラ", "Tarountula"];
export function tarountulaCard(name) {
  return {
    name,
    epithet: "糸玉の子グモ",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 100,
    atk: 16,
    intel: 14,
    def: 15,
    spd: 17,
    skill1Name: "いとをはく",
    skill1Power: 80,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "むしくい",
    skill2Power: 130,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "tarountula",
      form: "beast",
      skin: "#9ccc65",
      hairStyle: 0,
      hair: "#5d4037",
      primary: "#9ccc65",
      secondary: "#5d4037",
      accent: "#c0ca33",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#123f2a", bgBottom: "#071a10", pattern: "rays", effect: "leaves", effectColor: "#7be495" }
  };
}
export var SPIDOPS_NAMES = ["ワナイダー", "Spidops"];
export function spidopsCard(name) {
  return {
    name,
    epithet: "待ち伏せの忍グモ",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 138,
    atk: 25,
    intel: 20,
    def: 24,
    spd: 19,
    skill1Name: "むしくい",
    skill1Power: 175,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "シャドークロー",
    skill2Power: 180,
    skill2Desc: null,
    skill2Element: "horror",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "spidops",
      form: "beast",
      skin: "#7cb342",
      hairStyle: 0,
      hair: "#37474f",
      primary: "#7cb342",
      secondary: "#37474f",
      accent: "#8bc34a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export var NYMBLE_NAMES = ["マメバッタ", "Nymble"];
export function nymbleCard(name) {
  return {
    name,
    epithet: "豆粒の跳躍虫",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 98,
    atk: 17,
    intel: 13,
    def: 13,
    spd: 20,
    skill1Name: "むしくい",
    skill1Power: 125,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "とびげり",
    skill2Power: 140,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "nymble",
      form: "beast",
      skin: "#a1887f",
      hairStyle: 0,
      hair: "#d7ccc8",
      primary: "#a1887f",
      secondary: "#d7ccc8",
      accent: "#6d4c41",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#123f2a", bgBottom: "#071a10", pattern: "rays", effect: "leaves", effectColor: "#7be495" }
  };
}
export var LOKIX_NAMES = ["エクスレッグ", "Lokix"];
export function lokixCard(name) {
  return {
    name,
    epithet: "漆黒の蹴撃虫",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 142,
    atk: 28,
    intel: 21,
    def: 22,
    spd: 27,
    skill1Name: "むしくい",
    skill1Power: 185,
    skill1Desc: null,
    skill1Element: "wind",
    skill2Name: "けたぐり",
    skill2Power: 190,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dark",
    appearance: {
      species: "lokix",
      form: "beast",
      skin: "#4e342e",
      hairStyle: 0,
      hair: "#90a4ae",
      primary: "#4e342e",
      secondary: "#90a4ae",
      accent: "#c62828",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" }
  };
}
export var PAWMI_NAMES = ["パモ", "Pawmi"];
export function pawmiCard(name) {
  return {
    name,
    epithet: "頬袋の電気ネズミ",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 102,
    atk: 16,
    intel: 15,
    def: 13,
    spd: 19,
    skill1Name: "でんきショック",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "ひっかく",
    skill2Power: 100,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "pawmi",
      form: "beast",
      skin: "#ffb74d",
      hairStyle: 0,
      hair: "#fff3e0",
      primary: "#ffb74d",
      secondary: "#fff3e0",
      accent: "#ff8f00",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3a06", bgBottom: "#191204", pattern: "grid", effect: "bolts", effectColor: "#fdd835" }
  };
}
export var PAWMO_NAMES = ["パモット", "Pawmo"];
export function pawmoCard(name) {
  return {
    name,
    epithet: "拳を鍛える電気鼠",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 128,
    atk: 23,
    intel: 20,
    def: 18,
    spd: 24,
    skill1Name: "スパーク",
    skill1Power: 170,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "きあいパンチ",
    skill2Power: 185,
    skill2Desc: null,
    skill2Element: "brave",
    abilityName: null,
    abilityDesc: null,
    subElementId: "brave",
    appearance: {
      species: "pawmo",
      form: "beast",
      skin: "#ffa726",
      hairStyle: 0,
      hair: "#ffe0b2",
      primary: "#ffa726",
      secondary: "#ffe0b2",
      accent: "#ef6c00",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3d3205", bgBottom: "#141002", pattern: "rays", effect: "bolts", effectColor: "#ffe14d" }
  };
}
export var PAWMOT_NAMES = ["パーモット", "Pawmot"];
export function pawmotCard(name) {
  return {
    name,
    epithet: "電光の拳士",
    classId: "monster",
    elementId: "thunder",
    rarity: "ultra",
    hp: 152,
    atk: 29,
    intel: 24,
    def: 22,
    spd: 29,
    skill1Name: "ダブルショック",
    skill1Power: 235,
    skill1Desc: null,
    skill1Element: "thunder",
    skill2Name: "でんこうせっか",
    skill2Power: 190,
    skill2Desc: null,
    skill2Element: "thunder",
    abilityName: null,
    abilityDesc: null,
    subElementId: "brave",
    appearance: {
      species: "pawmot",
      form: "beast",
      skin: "#ff9800",
      hairStyle: 0,
      hair: "#fff8e1",
      primary: "#ff9800",
      secondary: "#fff8e1",
      accent: "#f57c00",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#4a3a06", bgBottom: "#191204", pattern: "grid", effect: "bolts", effectColor: "#fdd835" }
  };
}
export var TANDEMAUS_NAMES = ["ワッカネズミ", "Tandemaus"];
export function tandemausCard(name) {
  return {
    name,
    epithet: "仲良し二匹ネズミ",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 100,
    atk: 15,
    intel: 13,
    def: 13,
    spd: 24,
    skill1Name: "テクスチャー",
    skill1Power: 90,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "ダブルアタック",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "tandemaus",
      form: "beast",
      skin: "#eceff1",
      hairStyle: 0,
      hair: "#ffffff",
      primary: "#eceff1",
      secondary: "#ffffff",
      accent: "#90a4ae",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#333a4d", bgBottom: "#10131c", pattern: "stars", effect: "motes", effectColor: "#c8ccd8" }
  };
}
export var MAUSHOLD_NAMES = ["イッカネズミ", "Maushold"];
export function mausholdCard(name) {
  return {
    name,
    epithet: "大家族ネズミ",
    classId: "monster",
    elementId: "normal",
    rarity: "ultra",
    hp: 140,
    atk: 23,
    intel: 19,
    def: 20,
    spd: 28,
    skill1Name: "ネズミざん",
    skill1Power: 230,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "ダブルアタック",
    skill2Power: 160,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "maushold",
      form: "beast",
      skin: "#cfd8dc",
      hairStyle: 0,
      hair: "#ffffff",
      primary: "#cfd8dc",
      secondary: "#ffffff",
      accent: "#78909c",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#3a3f52", bgBottom: "#12141f", pattern: "rings", effect: "sparkles", effectColor: "#dfe6f5" }
  };
}
export var FIDOUGH_NAMES = ["パピモッチ", "Fidough"];
export function fidoughCard(name) {
  return {
    name,
    epithet: "ふわふわパピー",
    classId: "monster",
    elementId: "lovely",
    rarity: "ultra",
    hp: 102,
    atk: 15,
    intel: 14,
    def: 15,
    spd: 18,
    skill1Name: "たいあたり",
    skill1Power: 100,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "まるくなる",
    skill2Power: 0,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "fidough",
      form: "beast",
      skin: "#ffe082",
      hairStyle: 0,
      hair: "#fff8e1",
      primary: "#ffe082",
      secondary: "#fff8e1",
      accent: "#ffb300",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e"
    },
    scene: { bgTop: "#5e2340", bgBottom: "#1c0814", pattern: "stars", effect: "petals", effectColor: "#ff9ec7" }
  };
}
