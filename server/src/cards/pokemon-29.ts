// @ts-nocheck
// ポケモン・固定カード（続き）
// カードデータ（作品別ファイル。旧 generate.ts L56632-L57832）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ガラルファイヤー (Galarian Moltres): element dark with a wind sub element, もえあがるいかり and ゴッドバード.
export function gmoltresCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "邪炎の伝説",
    classId: "monster",
    elementId: "dark",
    rarity: "ultra",
    hp: 175,
    atk: 26,
    intel: 30,
    def: 18,
    spd: 30,
    skill1Name: "もえあがるいかり",
    skill1Power: 260,
    skill1Desc: null,
    skill1Element: "dark",
    skill2Name: "ゴッドバード",
    skill2Power: 240,
    skill2Desc: null,
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "gmoltres",
      form: "bird",
      skin: "#2c2c38",
      hairStyle: 0,
      hair: "#e23a2e",
      primary: "#23232e",
      secondary: "#c22e24",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "wings",
      eye: "#e23a2e",
    },
    scene: { bgTop: "#2b0f0a", bgBottom: "#0d0403", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}

// ミニリュウ (Dratini): element dragon, まきつく and りゅうのいぶき.
export function dratiniCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "小さな竜",
    classId: "monster",
    elementId: "dragon",
    rarity: "ultra",
    hp: 105,
    atk: 18,
    intel: 16,
    def: 13,
    spd: 20,
    skill1Name: "まきつく",
    skill1Power: 110,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "りゅうのいぶき",
    skill2Power: 160,
    skill2Desc: null,
    skill2Element: "dragon",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "dratini",
      form: "serpent",
      skin: "#5a8ac4",
      hairStyle: 0,
      hair: "#f4f6fb",
      primary: "#4f7fb8",
      secondary: "#f4f6fb",
      accent: "#20242e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d3040", bgBottom: "#041018", pattern: "waves", effect: "bubbles", effectColor: "#5ac8d8" },
  };
}

// ハクリュー (Dragonair): element dragon, りゅうのいぶき and ハイパービーム.
export function dragonairCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "天候の竜",
    classId: "monster",
    elementId: "dragon",
    rarity: "ultra",
    hp: 135,
    atk: 22,
    intel: 24,
    def: 16,
    spd: 26,
    skill1Name: "りゅうのいぶき",
    skill1Power: 190,
    skill1Desc: null,
    skill1Element: "dragon",
    skill2Name: "ハイパービーム",
    skill2Power: 230,
    skill2Desc: null,
    skill2Element: "normal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "dragonair",
      form: "serpent",
      skin: "#5a8ac4",
      hairStyle: 0,
      hair: "#f4f6fb",
      primary: "#4f7fb8",
      secondary: "#f4f6fb",
      accent: "#3a6ac4",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0d2a4a", bgBottom: "#030c18", pattern: "waves", effect: "sparkles", effectColor: "#5ab8e8" },
  };
}

// カイリュー (Dragonite): element dragon with a wind sub element, りゅうせいぐん and げきりん.
export function dragoniteCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "海の化身",
    classId: "monster",
    elementId: "dragon",
    rarity: "ultra",
    hp: 165,
    atk: 34,
    intel: 26,
    def: 20,
    spd: 28,
    skill1Name: "りゅうせいぐん",
    skill1Power: 280,
    skill1Desc: null,
    skill1Element: "dragon",
    skill2Name: "げきりん",
    skill2Power: 250,
    skill2Desc: null,
    skill2Element: "dragon",
    abilityName: null,
    abilityDesc: null,
    subElementId: "wind",
    appearance: {
      species: "dragonite",
      form: "dragon",
      skin: "#e8a33a",
      hairStyle: 0,
      hair: "#d98f2b",
      primary: "#e09a33",
      secondary: "#f7e3c2",
      accent: "#3aa78f",
      headgear: "none",
      weapon: "none",
      back: "wings",
      eye: "#20242e",
    },
    scene: { bgTop: "#1d3a5e", bgBottom: "#060f1c", pattern: "aurora", effect: "motes", effectColor: "#8ac8f4" },
  };
}

// ミュウツー (Mewtwo): element light, サイコブレイク and サイコキネシス.
// Ability プレッシャー: whenever a foe uses a skill that
// carries a cooldown (CT), that skill's cooldown runs one
// extra turn (see pressureOnCooldown in battle.tsx).
export function mewtwoCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "最強の遺伝子",
    classId: "monster",
    elementId: "light",
    rarity: "ultra",
    hp: 200,
    atk: 30,
    intel: 38,
    def: 22,
    spd: 34,
    skill1Name: "サイコブレイク",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "light",
    skill2Name: "サイコキネシス",
    skill2Power: 260,
    skill2Desc: null,
    skill2Element: "light",
    abilityName: "プレッシャー",
    abilityDesc: "相手がクールタイム（CT）のある技を使うと、その技のクールタイムが追加で1ターン延びる。",
    subElementId: null,
    appearance: {
      species: "mewtwo",
      form: "humanoid",
      skin: "#d5cfe0",
      hairStyle: 0,
      hair: "#b8aed0",
      primary: "#c9c2d9",
      secondary: "#8a6ac4",
      accent: "#8a5cf0",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#8a5cf0",
    },
    scene: { bgTop: "#1c2438", bgBottom: "#060a12", pattern: "grid", effect: "sparkles", effectColor: "#7ab8e8" },
  };
}

// ミュウ (Mew): element light, サイコキネシス and げんしのちから.
export function mewCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "幻の始祖",
    classId: "monster",
    elementId: "light",
    rarity: "ultra",
    hp: 170,
    atk: 24,
    intel: 30,
    def: 20,
    spd: 32,
    skill1Name: "サイコキネシス",
    skill1Power: 250,
    skill1Desc: null,
    skill1Element: "light",
    skill2Name: "げんしのちから",
    skill2Power: 190,
    skill2Desc: null,
    skill2Element: "earth",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "mew",
      form: "cat",
      skin: "#f2b8d9",
      hairStyle: 0,
      hair: "#e89ac8",
      primary: "#eda9d2",
      secondary: "#d97fb8",
      accent: "#3a6ac4",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#3a6ac4",
    },
    scene: { bgTop: "#12351c", bgBottom: "#050f08", pattern: "aurora", effect: "leaves", effectColor: "#5ad28a" },
  };
}

// アーマードミュウツー (Armored Mewtwo): element light with a metal sub element, サイコブレイク and アイアンテール.
export function armoredmewtwoCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "鎧の遺伝子兵器",
    classId: "monster",
    elementId: "light",
    rarity: "ultra",
    hp: 200,
    atk: 34,
    intel: 36,
    def: 30,
    spd: 30,
    skill1Name: "サイコブレイク",
    skill1Power: 300,
    skill1Desc: null,
    skill1Element: "light",
    skill2Name: "アイアンテール",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "metal",
    abilityName: null,
    abilityDesc: null,
    subElementId: "metal",
    appearance: {
      species: "armoredmewtwo",
      form: "humanoid",
      skin: "#8a8f9e",
      hairStyle: 0,
      hair: "#6e7484",
      primary: "#7d828f",
      secondary: "#5d626e",
      accent: "#8a5cf0",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#8a5cf0",
    },
    scene: { bgTop: "#1c2438", bgBottom: "#060a12", pattern: "grid", effect: "sparkles", effectColor: "#7ab8e8" },
  };
}

// The name サイタマ always summons a pixel-art Saitama: ファイア
// element, one overwhelming move (ふつうのパンチ, power 1000) and no
// second move. After he uses ふつうのパンチ he remembers the
// supermarket sale and goes home, leaving the battle. A strong card
// to swap in as the finisher.
export function saitamaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "趣味の",
    classId: "hero",
    elementId: "flame",
    // nda-saitama-ur99-v1: UR・ステータス全部99（未來指定2026-12-20）
    rarity: "legend",
    hp: 150,
    atk: 99,
    intel: 99,
    def: 99,
    spd: 99,
    skill1Name: "ふつうのパンチ",
    skill1Power: 1000,
    skill1Desc: "使用後はスーパーの特売セールを思い出して帰宅し、戦線離脱する",
    skill1Element: "flame",
    skill2Name: "",
    skill2Power: 0,
    skill2Desc: null,
    skill2Element: "flame",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "saitama",
      form: "humanoid",
      skin: "#f2c79b",
      hairStyle: 0,
      hair: "#f2c79b",
      primary: "#f6cf2e",
      secondary: "#f6cf2e",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#571d10", bgBottom: "#1c0803", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}

// The name ドラえもん always summons a pixel-art Doraemon: new
// メタル element, 空気砲 (power 250) and どこでもドア (warps away
// and evades every attack it would receive from then on).
export function doraemonCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "21世紀の猫型ロボット",
    classId: "robot",
    elementId: "metal",
    rarity: "ultra",
    hp: 135,
    atk: 26,
    intel: 30,
    def: 18,
    spd: 24,
    skill1Name: "空気砲",
    skill1Power: 250,
    skill1Desc: null,
    skill1Element: "metal",
    skill2Name: "どこでもドア",
    skill2Power: 0,
    skill2Desc: "ワープしてこれから受ける攻撃を全て回避",
    skill2Element: "metal",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "doraemon",
      form: "robot",
      skin: "#ffffff",
      hairStyle: 0,
      hair: "#2a7ad0",
      primary: "#2a7ad0",
      secondary: "#ffffff",
      accent: "#e23a2e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#2a3d5e", bgBottom: "#0a1220", pattern: "grid", effect: "sparkles", effectColor: "#9adcff" },
  };
}

// The name カービィ always summons a pixel-art Kirby: new ラブリー
// element (pink), 吸い込み copies the enemy's second skill into his
// コピー能力 slot.
export function kirbyCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "歩くブラックホール",
    classId: "monster",
    elementId: "lovely",
    rarity: "ultra",
    hp: 115,
    atk: 20,
    intel: 24,
    def: 13,
    spd: 26,
    skill1Name: "吸い込み",
    skill1Power: 200,
    skill1Desc: "敵を吸い込んで技2をコピーする",
    skill1Element: "lovely",
    skill2Name: "コピー能力",
    skill2Power: 0,
    skill2Desc: null,
    skill2Element: "lovely",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "kirby",
      form: "slime",
      skin: "#ffb7d5",
      hairStyle: 0,
      hair: "#ff8fc7",
      primary: "#ff8fc7",
      secondary: "#ffb7d5",
      accent: "#e23a6e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#2a3a8a",
    },
    scene: { bgTop: "#5e2340", bgBottom: "#1c0814", pattern: "stars", effect: "petals", effectColor: "#ff9ec7" },
  };
}

// The name トルネロス always summons a pixel-art Tornadus: ウィンド
// element, そらをとぶ (power 240, charges in the sky for a turn and
// attacks on the next) and おいかぜ (doubles every ally's speed for
// two turns).
export function tornadusCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "イッシュ地方の風神",
    classId: "monster",
    elementId: "wind",
    rarity: "ultra",
    hp: 140,
    atk: 28,
    intel: 34,
    def: 16,
    spd: 40,
    skill1Name: "そらをとぶ",
    skill1Power: 240,
    skill1Desc: "空へ飛び上がり、次のターンに攻撃する",
    skill1Element: "wind",
    skill2Name: "おいかぜ",
    skill2Power: 0,
    skill2Desc: "味方全体のすばやさが2ターンの間2倍になる",
    skill2Element: "wind",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "tornadus",
      form: "beast",
      skin: "#3fae5a",
      hairStyle: 0,
      hair: "#f4f6ff",
      primary: "#2e8a4a",
      secondary: "#dceeff",
      accent: "#7a4fd0",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#1d5c50", bgBottom: "#081a24", pattern: "vortex", effect: "leaves", effectColor: "#5ad2c8" },
  };
}

// The name ミミッキュ always summons a pixel-art Mimikyu: dual
// ラブリー / ホラー element, じゃれつく (power 240) and かげうち
// (power 180, always strikes first), with the ability ばけのかわ —
// it nullifies damage exactly once per battle.
export function mimikyuCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "悲しきモンスター",
    classId: "monster",
    elementId: "lovely",
    rarity: "ultra",
    hp: 122,
    atk: 26,
    intel: 30,
    def: 16,
    spd: 34,
    skill1Name: "じゃれつく",
    skill1Power: 240,
    skill1Desc: null,
    skill1Element: "lovely",
    skill2Name: "かげうち",
    skill2Power: 180,
    skill2Desc: "必ず先制できる",
    skill2Element: "horror",
    abilityName: "ばけのかわ",
    abilityDesc: "一度だけダメージを無効化する",
    subElementId: "horror",
    appearance: {
      species: "mimikyu",
      form: "ghost",
      skin: "#f2e8c8",
      hairStyle: 0,
      hair: "#2a2a2a",
      primary: "#e6d7a8",
      secondary: "#cbb87e",
      accent: "#4a3421",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#3d2f4d", bgBottom: "#120a1e", pattern: "stars", effect: "motes", effectColor: "#d8c98a" },
  };
}

// The name 孫悟空 always summons a pixel-art Son Goku
// (player spec 2026-12-09, replacing the original build):
// バトル/ブレイブ, HP 360, こうげき 37, すばやさ 40.
// かめはめ波 （遠・単・バトル, 200, with its own charge-
// and-beam battle presentation) and 界王拳 （近・単・
// バトル, 170: on use his こうげき rises a stage and he
// takes 1/8 of his max HP as recoil). His ability 瞬間移動
// dodges the first move he would receive, once, and at HP
// 1/2 or below he transforms into 超サイヤ人孫悟空 (the
// in-battle-only form in game.ts: ssjGokuForm). The alias
// カカロット also summons him.
export function gokuCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "サイヤ人",
    classId: "hero",
    elementId: "brave",
    rarity: "ultra",
    hp: 360,
    atk: 37,
    intel: 20,
    def: 18,
    spd: 40,
    skill1Name: "かめはめ波",
    skill1Power: 200,
    skill1Desc: "気を溜めて放つ強力なエネルギー波",
    skill1Element: "brave",
    skill2Name: "界王拳",
    skill2Power: 170,
    skill2Desc: "使うと自分のこうげきが1段階上がり、最大HPの1/8のダメージを受ける",
    skill2Element: "brave",
    abilityName: "瞬間移動",
    abilityDesc: "最初に受けるわざを1回だけかわす。HPが1/2以下になったとき、超サイヤ人孫悟空に変身する",
    subElementId: "brave",
    appearance: {
      species: "goku",
      form: "humanoid",
      skin: "#f2c79b",
      hairStyle: 0,
      hair: "#14141c",
      primary: "#f07f1e",
      secondary: "#2a3a9d",
      accent: "#f4532a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4d2c07", bgBottom: "#170d02", pattern: "rays", effect: "sparkles", effectColor: "#f5821f" },
  };
}

// The name 勇者 always summons the Hero, drawn after the Dragon
// Quest XI Luminary. A numbered name (勇者3, ドラクエ8, …) summons
// that numbered game's protagonist instead: same hero art, wearing
// that hero's colors. ギガスラッシュ (power 90) hits every enemy
// with its own slash presentation; ベホマラー (power 60) heals the
// whole party — and healing skills show their power in light green.
export const YUSHA_PALETTES: Record<number, { hair: string; primary: string; secondary: string; accent: string }> = {
  1: { hair: "#4a3220", primary: "#3a6ad4", secondary: "#b8c4d8", accent: "#e23a2e" },
  2: { hair: "#6a4a2a", primary: "#2a4a9d", secondary: "#e8e8f0", accent: "#f4c92f" },
  3: { hair: "#2a2a2e", primary: "#2e8a5a", secondary: "#e8e2d0", accent: "#f6cf2e" },
  4: { hair: "#7a5230", primary: "#7a4fd0", secondary: "#e8e2d0", accent: "#3ecf5a" },
  5: { hair: "#2a2a2e", primary: "#6a4a9d", secondary: "#d8c9a0", accent: "#b8860b" },
  6: { hair: "#2a6ad4", primary: "#b03a2e", secondary: "#e8e2d0", accent: "#38bdf8" },
  7: { hair: "#8a6a42", primary: "#b8860b", secondary: "#7a9a4a", accent: "#e23a2e" },
  8: { hair: "#3a2a1a", primary: "#4a6a9d", secondary: "#8a6a42", accent: "#e23a2e" },
  9: { hair: "#c9a86a", primary: "#3a7ad0", secondary: "#e8e2d0", accent: "#f06292" },
  10: { hair: "#8a8a9a", primary: "#5a4a8a", secondary: "#2a3a6a", accent: "#38bdf8" },
  11: { hair: "#7a5230", primary: "#4a3a7a", secondary: "#e8e2d0", accent: "#2a8a8a" },
};

export function yushaCard(name: string, variant: number): GeneratedCard {
  const pal = YUSHA_PALETTES[variant] ?? {
    hair: "#7a5230",
    primary: "#4a3a7a",
    secondary: "#e8e2d0",
    accent: "#2a8a8a",
  };
  return {
    name,
    epithet: "選ばれしもの",
    classId: "hero",
    elementId: "brave",
    rarity: "ultra",
    hp: 132,
    atk: 28,
    intel: 27,
    def: 19,
    spd: 26,
    skill1Name: "ギガスラッシュ",
    skill1Power: 90,
    skill1Desc: "敵全体を斬りつける",
    skill1Element: "brave",
    skill2Name: "ベホマラー",
    skill2Power: 60,
    skill2Desc: "味方全員のHPを回復する",
    skill2Element: "light",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "yusha",
      form: "humanoid",
      skin: "#f2c79b",
      hairStyle: 0,
      hair: pal.hair,
      primary: pal.primary,
      secondary: pal.secondary,
      accent: pal.accent,
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4d2c07", bgBottom: "#170d02", pattern: "rays", effect: "sparkles", effectColor: "#f5821f" },
  };
}

// 勇者イレブン (ドラゴンクエストXI) (user spec, 2026-12-10):
// fixed SP, epithet 悪魔の子と呼ばれた勇者， ブレイブ/ホーリー,
// HP 360, こうげき 36, すばやさ 38. Distinct species
// "yusha11" (sharing the yusha art in sprite.tsx) so the
// numbered-hero yushaCard variants keep their own stats.
// Ability 勇者のチカラ: at HP 1/2 or below his こうげき
// rises a stage (battle.tsx's applyYusha11Power). 覇王斬
// (ブレイブ, melee, all foes, 140) is the legendary blade
// art from Master Pang's training; つるぎのまい (ブレイブ,
// melee, single, 60 x4 hits) runs through battle.tsx's
// yusha11PowerLift and displays as 60×4 via game.ts's
// skillPowerLabel. The plain name イレブン also summons
// him (player steer): it canonicalizes to 勇者イレブン，
// shadowing the Frieren-batch def formally named イレブン.
export const YUSHA11_NAMES = [
  "勇者イレブン",
  "イレブン",
  "勇者イレブン（ドラゴンクエストXI）",
  "ドラゴンクエストXIの勇者",
  "ドラクエXIの勇者",
  "イレブン（ドラクエ）",
  "イレブン（ドラゴンクエストXI）",
  "Luminary",
  "Eleven (Dragon Quest XI)",
];

export function yusha11Card(name: string): GeneratedCard {
  return extraFixedCard(name, {
    epithet: "悪魔の子と呼ばれた勇者",
    classId: "hero",
    elementId: "brave",
    subElementId: "light",
    hp: 360, atk: 36, spd: 38,
    form: "humanoid",
    species: "yusha11",
    skin: "#f2c79b", hair: "#a9805a", primary: "#4a3a7a", secondary: "#e8e2d0", accent: "#2a8a8a",
    s1: ["覇王斬", 140, "brave"],
    d1: "ニマ大師の修行を経て会得した伝説の剣技で、相手全体を斬り払う。",
    s2: ["つるぎのまい", 60, "brave"],
    d2: "華麗な剣さばきで敵1体を4回連続で斬る。",
    ab: ["勇者のチカラ", "HPが最大HPの1/2以下になると、こうげきが1段階アップする。"],
  });
}

// The name 綾小路清隆 always summons Ayanokoji Kiyotaka: ノーン,
// in his school uniform, with a dedicated pixel sprite. 完全制圧
// (power 200) darkens the screen for an instant while a red
// trajectory streaks across the target. 心理掌握 (power 70) has a
// medium chance to leave the target 混乱状態 for 2 turns — while
// confused, an attack skill has a 1-in-4 chance of hitting its own
// user. His ability 能ある鷹 releases his hidden true ability once
// his HP falls to half or below: こうげき and すばやさ x1.5 until
// the battle ends, with the sharp-eyed sprite.
export function ayanokojiCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "ホワイトルームの最高傑作",
    classId: "assassin",
    elementId: "normal",
    rarity: "ultra",
    hp: 128,
    atk: 30,
    intel: 31,
    def: 20,
    spd: 29,
    skill1Name: "完全制圧",
    skill1Power: 200,
    skill1Desc: "相手の隙を見抜き、無駄のない動きで急所を突く",
    skill1Element: "normal",
    skill2Name: "心理掌握",
    skill2Power: 70,
    skill2Desc: "相手の心理を読み、判断力を狂わせる。中確率で2ターン混乱状態にする",
    skill2Element: "normal",
    abilityName: "能ある鷹",
    abilityDesc: "HPが半分以下になると隠していた本来の実力を解放し、戦闘終了までこうげきとすばやさが1.5倍になる。実力至上主義の絆：自分以外のようこそ実力至上主義の教室への味方が場にいるほど、与ダメが1体につき7%アップする。",
    subElementId: null,
    appearance: {
      species: "ayanokoji",
      form: "humanoid",
      skin: "#f2c79b",
      hairStyle: 0,
      hair: "#6a4a33",
      primary: "#a68d64",
      secondary: "#e8e6df",
      accent: "#b03030",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#2b3444", bgBottom: "#0d1017", pattern: "rays", effect: "sparkles", effectColor: "#8d99b8" },
  };
}

// The name ルザミーネ always summons Lusamine. Fixed SP spec
// (player spec 2026-12-09): 二つ名 エーテル財団代表,
// ラブリー/フェイカー, HP 330 (pinned in
// remapHpForBalance), こうげき 35, すばやさ 30. Her
// illustration is the glossy dot art under species
// lusamine (Aether Foundation background). Ability
// 狂気の母: every time she knocks out a foe, her
// こうげき rises a stage (battle.tsx lusamineOnHit).
// ムーンフォース (Pixie's, 遠・単・ラブリー, 190) can
// drop the foe's こうげき a stage at 30%, and
// ハイドロポンプ (Milotic's, 遠・単・クリーピー, 190)
// can leave the foe ずぶ濡れ at 30% (both riders in
// battle.tsx lusamineOnHit; both skills already sit
// in game.ts RANGED_SKILL_NAMES as single-target).
export function lusamineCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "エーテル財団代表",
    classId: "mage",
    elementId: "lovely",
    rarity: "ultra",
    hp: 330,
    atk: 35,
    intel: 30,
    def: 18,
    spd: 30,
    skill1Name: "ムーンフォース",
    skill1Power: 190,
    skill1Desc: "ピクシーのムーンフォースで敵1体を遠距離から打つ。30%の確率で相手のこうげきが1段階下がる。",
    skill1Element: "lovely",
    skill2Name: "ハイドロポンプ",
    skill2Power: 190,
    skill2Desc: "ミロカロスのハイドロポンプで敵1体を遠距離から打つ。30%の確率で相手をずぶ濡れ状態にする。",
    skill2Element: "creepy",
    abilityName: "狂気の母",
    abilityDesc: "このカードで敵を倒すたびに、自分のこうげきが1段階上がる。",
    subElementId: "faker",
    appearance: {
      species: "lusamine",
      form: "humanoid",
      skin: "#f6d3ac",
      hairStyle: 0,
      hair: "#e8d189",
      primary: "#f0ead8",
      secondary: "#d9c9a8",
      accent: "#b8860b",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#2e8a5a",
    },
    scene: { bgTop: "#3a2a55", bgBottom: "#120a24", pattern: "rays", effect: "sparkles", effectColor: "#ff8fc7" },
  };
}

// The name スライム always summons a pixel-art Slime: ラブリー
// element, スラ・ストライク (power 200, with its own launch-and-
// burst battle presentation) and スラ・フラッシュ (ホーリー,
// power 70) which can leave the target in 幻状態 — its accuracy
// drops from 100 to 70 for 3 rounds.
export function slimeCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "国民的モンスター",
    classId: "monster",
    elementId: "lovely",
    rarity: "ultra",
    hp: 120,
    atk: 24,
    intel: 22,
    def: 15,
    spd: 22,
    skill1Name: "スラ・ストライク",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "lovely",
    skill2Name: "スラ・フラッシュ",
    skill2Power: 70,
    skill2Desc: "低確率で幻状態にする。幻状態の命中率は100から70となる",
    skill2Element: "light",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "slime",
      form: "slime",
      skin: "#bfe8ff",
      hairStyle: 0,
      hair: "#3aa7f5",
      primary: "#3aa7f5",
      secondary: "#7cc7ff",
      accent: "#f4532a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#5e2340", bgBottom: "#1c0814", pattern: "stars", effect: "petals", effectColor: "#ff9ec7" },
  };
}

// The name ノクティス always summons a pixel-art Noctis: new
// ブレイブ element (orange), シフトブレイク (power 95; 290 on the
// turn right after he uses シフト) and シフト (power 100 warp strike
// that also heals him and leaves him too far away to hit, except by
// special ranged attacks). His ability ファントムソード doubles
// シフトブレイク's power while his HP is at or below half.
export function noctisCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "ルシスの王子",
    classId: "hero",
    elementId: "brave",
    rarity: "ultra",
    hp: 138,
    atk: 30,
    intel: 26,
    def: 17,
    spd: 32,
    skill1Name: "シフトブレイク",
    skill1Power: 95,
    skill1Desc: "シフトした次のターンは威力290になる",
    skill1Element: "brave",
    skill2Name: "シフト",
    skill2Power: 100,
    skill2Desc: "遠くに離れてHPを回復する。特殊な遠距離技以外はずれる",
    skill2Element: "brave",
    abilityName: "ファントムソード",
    abilityDesc: "HPが半分以下になると、歴代王の力によってシフトブレイクの威力が2倍になる",
    subElementId: null,
    appearance: {
      species: "noctis",
      form: "humanoid",
      skin: "#f2c79b",
      hairStyle: 0,
      hair: "#23232e",
      primary: "#1b1b24",
      secondary: "#2c2c38",
      accent: "#7ab8f4",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#2a3a6a",
    },
    scene: { bgTop: "#4d2c07", bgBottom: "#170d02", pattern: "rays", effect: "sparkles", effectColor: "#f5821f" },
  };
}

// The Monster Hunter names (ハンター and his aliases) always summon
// the Hunter: new バトル element (brown), with a dedicated pixel
// sprite in leather-and-steel hunting armor. 真・溜め斬り (power
// 280) charges the greatsword and brings it down with a red
// shockwave; 竜撃砲 (power 80) is an all-target gunlance blast that
// can leave its targets やけど状態 for 2 turns (1/8 max HP per turn).
// His ability 狩人の本能 wakes at or below half HP: attack x1.4 and
// defense x1.3 (damage taken divided by 1.3 in this game), wrapped
// in a dedicated aura.
export const HUNTER_NAMES = [
  "ハンター",
  "モンスターハンター",
  "MHハンター",
  "狩人",
  "モンハンの主人公",
  "新米ハンター",
  "熟練ハンター",
  "ベテランハンター",
  "ギルド所属ハンター",
  "Monster Hunter",
];

export function hunterCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "百戦錬磨の狩人",
    classId: "swordsman",
    elementId: "brave",
    rarity: "ultra",
    hp: 150,
    atk: 31,
    intel: 20,
    def: 22,
    spd: 24,
    skill1Name: "真・溜め斬り",
    skill1Power: 280,
    skill1Desc: "大剣に力を溜め、渾身の一撃を叩き込む",
    skill1Element: "brave",
    skill2Name: "竜撃砲",
    skill2Power: 80,
    skill2Desc: "全体に爆発を起こす。低確率で2ターンやけど状態にする",
    skill2Element: "fire",
    abilityName: "狩人の本能",
    abilityDesc: "HPが50%以下になると発動。こうげきが1.4倍、ぼうぎょが1.3倍になり、専用オーラを纏う",
    subElementId: null,
    appearance: {
      species: "hunter",
      form: "humanoid",
      skin: "#eec39a",
      hairStyle: 0,
      hair: "#3a2617",
      primary: "#8a5a2e",
      secondary: "#4a3626",
      accent: "#c8402a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#4a3016", bgBottom: "#170d04", pattern: "rays", effect: "embers", effectColor: "#d98a3a" },
  };
}

// The name リンク always summons Link: ブレイブ element, with a
// dedicated pixel sprite (green cap and tunic, Master Sword and
// Hylian shield). 回転斬り (power 230) charges pale-blue light into
// the sword and spins him once, the light slash spreading out;
// バクダン (power 75) is an all-target bomb blast.
export function linkCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "ハイラルを救う勇者",
    classId: "hero",
    elementId: "brave",
    rarity: "ultra",
    hp: 140,
    atk: 30,
    intel: 22,
    def: 20,
    spd: 29,
    skill1Name: "回転斬り",
    skill1Power: 230,
    skill1Desc: "剣に力を溜め、身体ごと回転して斬りつける",
    skill1Element: "brave",
    skill2Name: "バクダン",
    skill2Power: 75,
    skill2Desc: "爆弾を投げつけ、広範囲に爆発を起こす",
    skill2Element: "fire",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "link",
      form: "humanoid",
      skin: "#f2c79b",
      hairStyle: 0,
      hair: "#e8c85a",
      primary: "#3f9142",
      secondary: "#e8e2d0",
      accent: "#7a4a26",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#2a5a9d",
    },
    scene: { bgTop: "#4d2c07", bgBottom: "#170d02", pattern: "rays", effect: "sparkles", effectColor: "#f5821f" },
  };
}

// The name はなかっぱ always summons Hanakappa: ウォータ element,
// with a dedicated pixel sprite (a kappa boy with the legendary
// wakaran flower in his head dish). わか蘭の力 (ranged, power 260)
// opens the flower wide and fires light energy; 花びらアタック
// (ranged, power 180) swirls petals into the target and leaves it
// in 幻状態 for 2 turns. His ability とりあえず花を咲かせよう
// triggers at or below 40% HP: the flower blooms wide and his
// speed rises x1.5 for 2 turns.
export function hanakappaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "頭に花を咲かせる陽気な少年",
    classId: "monster",
    elementId: "water",
    rarity: "ultra",
    hp: 128,
    atk: 27,
    intel: 24,
    def: 16,
    spd: 31,
    skill1Name: "わか蘭の力",
    skill1Power: 260,
    skill1Desc: "伝説の花「わか蘭」の力を解放し、エネルギーを放つ",
    skill1Element: "water",
    skill2Name: "花びらアタック",
    skill2Power: 180,
    skill2Desc: "大量の花びらを飛ばして攻撃する。2ターン幻状態にする",
    skill2Element: "wind",
    abilityName: "とりあえず花を咲かせよう",
    abilityDesc: "HPが40%以下になると発動。頭の花が大きく咲き誇り、2ターンの間すばやさが1.5倍になる",
    subElementId: null,
    appearance: {
      species: "hanakappa",
      form: "humanoid",
      skin: "#a9d97c",
      hairStyle: 0,
      hair: "#6abe30",
      primary: "#3f9142",
      secondary: "#f2ecd8",
      accent: "#f28c13",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: { bgTop: "#0a2f5e", bgBottom: "#030f1f", pattern: "waves", effect: "petals", effectColor: "#ff9ec7" },
  };
}

// The name メタグロス always summons Metagross: メタル element,
// with a dedicated pixel sprite (steel quadruped, gold cross).
// コメットパンチ (melee, power 250) dashes in with silver-glowing
// arms and a star burst on impact, with a 20% chance to raise its
// own attack x1.3 for 2 turns; ラスターカノン (ranged, power 190)
// gathers light into the cross on its forehead and fires a beam.
// Its ability クリアボディ nullifies opponent-inflicted stat-down
// effects (幻状態・混乱状態), flashing pale-blue energy.
export function metagrossCard(name: string): GeneratedCard {
  return {
    name: "メタグロス",
    epithet: "てつあしポケモン",
    classId: "robot",
    elementId: "metal",
    rarity: "ultra",
    hp: 1040,
    atk: 45,
    intel: 44,
    def: 40,
    spd: 38,
    skill1Name: "コメットパンチ",
    skill1Power: 270,
    skill1Desc: "彗星のような拳で敵1体を近距離から殴る。30%の確率で自分のこうげきが1段階上がる。",
    skill1Element: "metal",
    skill2Name: "ラスターカノン",
    skill2Power: 140,
    skill2Desc: "光の束を敵全体に遠距離から放つ。30%の確率で相手のぼうぎょが1段階下がる。使った後は2ターン使えない。",
    skill2Element: "metal",
    abilityName: "クリアボディ",
    abilityDesc: "相手から受ける能力低下効果を無効化する。",
    subElementId: "psycho",
    appearance: {
      species: "metagross",
      form: "humanoid",
      skin: "#7d9cc4",
      hairStyle: 0,
      hair: "#5a7a9d",
      primary: "#5a7a9d",
      secondary: "#3d5878",
      accent: "#e8c33a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#e23a2e",
    },
    scene: { bgTop: "#3a4256", bgBottom: "#10141f", pattern: "grid", effect: "sparkles", effectColor: "#c7d0e0" },
  };
}

// The Hiiragi Nana names (柊ナナ and her aliases) always summon
// Nana from Talentless Nana: new フェイカー element — one element
// holding both ホーリー and ダークネス (neutral in the advantage
// cycle; the darkness side is also carried as her sub element, so
// her ダークネス knife takes the type-match bonus). ナイフ攻撃
// (melee, ダークネス, power 220) slips behind the target and
// leaves it 出血状態 for 2 turns; 心理誘導 (ranged, フェイカー,
// no power) talks the target down — its attack is halved and it
// falls into 混乱状態 for 2 turns.
export const NANA_NAMES = [
  "柊ナナ",
  "ナナ",
  "無能なナナ",
  "柊ナナ（無能なナナ）",
  "人類の敵の暗殺者",
  "能力者島の転校生",
  "ナナちゃん",
  "Nana Hiiragi",
  "Talentless Nana",
  "Munou na Nana",
];

export function nanaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "葛藤する暗殺者",
    classId: "assassin",
    elementId: "faker",
    rarity: "ultra",
    hp: 132,
    atk: 30,
    intel: 24,
    def: 15,
    spd: 36,
    skill1Name: "ナイフ攻撃",
    skill1Power: 220,
    skill1Desc: "ナイフで素早く斬りつける。2ターン出血状態にする",
    skill1Element: "dark",
    skill2Name: "心理誘導",
    skill2Power: 0,
    skill2Desc: "話術で油断させる。2ターン、攻撃力を半減させ混乱状態にする",
    skill2Element: "faker",
    abilityName: null,
    abilityDesc: null,
    subElementId: "dark",
    appearance: {
      species: "nana",
      form: "humanoid",
      skin: "#f6d3ac",
      hairStyle: 0,
      hair: "#e58bb1",
      primary: "#2e3a5c",
      secondary: "#f2eee6",
      accent: "#d92b3a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#6a3a8a",
    },
    scene: { bgTop: "#33224d", bgBottom: "#0d0716", pattern: "vortex", effect: "motes", effectColor: "#c9a0e8" },
  };
}

// The name 花子くん always summons Hanako-kun: ホラー element,
// with a dedicated pixel sprite (black gakuran, gold buttons, the
// seal on his cheek, kitchen knife in hand). 鬼火 (ranged, ホラー,
// power 230) sends the pale-blue wisps he commands flying at the
// target, with a low chance to leave it やけど状態 for 2 turns —
// the ファイア side of the move. 祓いの包丁 (melee, ホラー,
// power 190) closes the distance in an instant and slashes down
// with an eerily glowing knife.
export function hanakoCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "かもめ学園七不思議七番・トイレの花子さん",
    classId: "monster",
    elementId: "horror",
    rarity: "ultra",
    hp: 126,
    atk: 29,
    intel: 30,
    def: 16,
    spd: 33,
    skill1Name: "鬼火",
    skill1Power: 230,
    skill1Desc: "不思議な炎を飛ばして攻撃する。低確率で2ターンやけど状態にする",
    skill1Element: "horror",
    skill2Name: "祓いの包丁",
    skill2Power: 190,
    skill2Desc: "包丁で素早く斬りつける",
    skill2Element: "horror",
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance: {
      species: "hanako",
      form: "humanoid",
      skin: "#f2ddc4",
      hairStyle: 0,
      hair: "#26222c",
      primary: "#23232b",
      secondary: "#383844",
      accent: "#7cc7ff",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#c22e2e",
    },
    scene: { bgTop: "#14213d", bgBottom: "#05070f", pattern: "stars", effect: "motes", effectColor: "#7cc7ff" },
  };
}
