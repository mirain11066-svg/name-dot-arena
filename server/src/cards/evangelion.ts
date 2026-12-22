// @ts-nocheck
// エヴァンゲリオン
// カードデータ（作品別ファイル。旧 generate.ts L6600-L6638）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- エヴァンゲリオン ---------------------------------------------------
// Fixed SP cards with generated full-card art (species keys shinji,
// rei, asuka, kaworu, misato, gendo, eva01, eva02 in sprite.tsx
// FULL_CARD_ART). Anime characters are SP per the game's rule; HP
// stays at or below 200, こうげき at or below 40 and skill power at
// or below 300. 白上フブキ's bare alias フブキ is NOT registered:
// it already belongs to the One Punch Man フブキ.
export const SHINJI_NAMES = ["碇シンジ", "シンジ", "Shinji Ikari", "Ikari Shinji"];
export function shinjiCard(_name: string): GeneratedCard {
  return extraFixedCard("碇シンジ", { epithet: "シンクロ率∞のパイロット", classId: "hero", elementId: "brave", subElementId: null, hp: 920, atk: 38, spd: 36, form: "humanoid", species: "shinji", skin: "#f2c79b", hair: "#4a3428", primary: "#ffffff", secondary: "#2a2f3a", accent: "#d98a3a", s1: ["パレットライフル", 240, "brave"], d1: "初号機のパレットライフルで敵1体を遠距離から撃つ。30%の確率で相手のすばやさを1段階下げる。", s2: ["プログレッシブナイフ", 230, "brave"], d2: "初号機のナイフで敵1体を近距離から切り裂く。30%の確率で相手をすくみ状態にする。", ab: ["シンクロ率∞", "自身のブレイブの与ダメが20%アップする。"] });
}
export const REI_NAMES = ["綾波レイ", "レイ", "Rei Ayanami", "Ayanami Rei"];
export function reiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ファーストチルドレン", classId: "hero", elementId: "water", subElementId: null, hp: 135, atk: 25, spd: 26, form: "humanoid", species: "rei", skin: "#ffe8e0", hair: "#a8c8e8", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ロンギヌスの槍", 240, "light"], s2: ["静寂の一撃", 180, "water"] });
}
// アスカ2枚 (player request 2026-12-19, nda-asuka-two-v1):
// 「アスカ」で惣流/式波の候補選択 (collisions.ts)、各フルネーム
// でも当たる。仕様は未來指定がなかったのでこちらで決めた仮:
// 両方SSR・ファイア/ブレイブ・HP940前後、アビリティ
// 「弐号機のパイロット」(ファイア与ダメ20%アップ、battle配線済み)。
export const ASUKA_SORYU_NAMES = ["惣流・アスカ・ラングレー", "そうりゅうあすからんぐれー", "惣流アスカ", "そうりゅうあすか", "Asuka Langley Soryu", "Soryu Asuka Langley"];
export function asukaSoryuCard(_name: string): GeneratedCard {
  return {
    name: "惣流・アスカ・ラングレー",
    epithet: "セカンドチルドレン",
    classId: "hero",
    elementId: "fire",
    subElementId: "brave",
    rarity: "ultra",
    hp: 940, atk: 42, intel: 40, def: 30, spd: 44,
    skill1Name: "プログレッシブナイフ",
    skill1Power: 260,
    skill1Desc: "弐号機のナイフで敵1体を近距離から切り裂く。30%の確率で相手をすくみ状態にする。",
    skill1Element: "brave",
    skill2Name: "弐号機・獣化",
    skill2Power: 140,
    skill2Desc: "獣化した弐号機が敵全体を遠距離から襲う。30%の確率で相手をやけど状態にする。使用後は2ターン休む。",
    skill2Element: "fire",
    abilityName: "弐号機のパイロット",
    abilityDesc: "自身のファイアの与ダメが20%アップする。",
    appearance: { species: "asuka-soryu", form: "humanoid", skin: "#ffe0d0", hairStyle: 3, hair: "#c97a3a", primary: "#d92b3a", secondary: "#2a2f3a", accent: "#3ecf5a", headgear: "none", weapon: "dagger", back: "none", eye: "#2a6ac4" },
    scene: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}
export const ASUKA_SHIKINAMI_NAMES = ["式波・アスカ・ラングレー", "しきなみあすからんぐれー", "式波アスカ", "しきなみあすか", "Asuka Langley Shikinami", "Shikinami Asuka Langley"];
export function asukaShikinamiCard(_name: string): GeneratedCard {
  return {
    name: "式波・アスカ・ラングレー",
    epithet: "エヴァ改2号機のパイロット",
    classId: "hero",
    elementId: "fire",
    subElementId: "brave",
    rarity: "ultra",
    hp: 960, atk: 43, intel: 41, def: 31, spd: 43,
    skill1Name: "改2号機・突撃",
    skill1Power: 270,
    skill1Desc: "改2号機で敵1体へ近距離から突撃する。30%の確率で相手を恐怖状態にする。",
    skill1Element: "fire",
    skill2Name: "パレットライフル",
    skill2Power: 130,
    skill2Desc: "ライフルで敵全体を遠距離から撃つ。30%の確率で相手のすばやさを1段階下げる。使用後は2ターン休む。",
    skill2Element: "brave",
    abilityName: "弐号機のパイロット",
    abilityDesc: "自身のファイアの与ダメが20%アップする。",
    appearance: { species: "asuka-shikinami", form: "humanoid", skin: "#ffe0d0", hairStyle: 3, hair: "#c97a3a", primary: "#d92b3a", secondary: "#2a2f3a", accent: "#3ecf5a", headgear: "none", weapon: "dagger", back: "none", eye: "#2a6ac4" },
    scene: { bgTop: "#3a1a2e", bgBottom: "#12060f", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  };
}
// 旧単体アスカ互換: 裸名「アスカ」は候補選択を通るが、
// 所持済み旧カードや直接解決では惣流側へ寄せる。
export const ASUKA_NAMES = [...ASUKA_SORYU_NAMES, ...ASUKA_SHIKINAMI_NAMES];
export function asukaCard(name: string): GeneratedCard {
  return ASUKA_SHIKINAMI_NAMES.includes(name) ? asukaShikinamiCard(name) : asukaSoryuCard(name);
}
export const KAWORU_NAMES = ["渚カヲル", "カヲル", "Kaworu Nagisa", "Nagisa Kaworu"];
export function kaworuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フィフスチルドレン", classId: "hero", elementId: "light", subElementId: "dark", hp: 145, atk: 29, spd: 27, form: "humanoid", species: "kaworu", skin: "#ffe8e0", hair: "#c0c8d4", primary: "#26355e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["A.T.フィールド", 220, "light"], s2: ["月光の旋律", 190, "light"] });
}
export const MISATO_NAMES = ["葛城ミサト", "ミサト", "Misato Katsuragi", "Katsuragi Misato"];
export function misatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ネルフ作戦部長", classId: "hero", elementId: "brave", subElementId: null, hp: 130, atk: 24, spd: 25, form: "humanoid", species: "misato", skin: "#e8b48c", hair: "#5e2a6e", primary: "#c0272d", secondary: "#1a1a22", accent: "#c0c8d4", s1: ["作戦指揮", 200, "brave"], s2: ["クロスボウ連射", 210, "brave"] });
}
export const GENDO_NAMES = ["碇ゲンドウ", "ゲンドウ", "Gendo Ikari", "Ikari Gendo"];
export function gendoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ネルフ司令", classId: "hero", elementId: "dark", subElementId: null, hp: 150, atk: 27, spd: 20, form: "humanoid", species: "gendo", skin: "#e8b48c", hair: "#2a2320", primary: "#23232e", secondary: "#1a1a22", accent: "#f49a3c", s1: ["人類補完計画", 250, "dark"], s2: ["冷徹な采配", 180, "dark"] });
}
export const EVA01_NAMES = ["エヴァンゲリオン初号機", "初号機", "エヴァ初号機", "EVA-01", "Evangelion Unit-01"];
export function eva01Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暴走する巨神", classId: "monster", elementId: "dark", subElementId: "brave", hp: 200, atk: 34, spd: 22, form: "beast", species: "eva01", skin: "#7a3aa0", hair: "#3ecf5a", primary: "#6a2a9a", secondary: "#3ecf5a", accent: "#f4b92f", s1: ["暴走", 280, "dark"], s2: ["咆哮", 100, "brave"] });
}
export const EVA02_NAMES = ["エヴァンゲリオン2号機", "2号機", "エヴァ2号機", "EVA-02", "Evangelion Unit-02"];
export function eva02Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅き巨神", classId: "monster", elementId: "fire", subElementId: "brave", hp: 195, atk: 33, spd: 26, form: "beast", species: "eva02", skin: "#c0272d", hair: "#f49a3c", primary: "#c0272d", secondary: "#f49a3c", accent: "#ffe680", s1: ["獣化咆哮", 260, "fire"], s2: ["連装ニードル", 210, "brave"] });
}
