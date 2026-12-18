// @ts-nocheck
// nda-gonsan-v1: ゴンさん (photo-reference, spec provisional)
import type { GeneratedCard } from "../card-core";
export const GONSAN2026_NAMES = ["ゴンさん", "ごんさん", "ゴンさん（HUNTER×HUNTER）", "HUNTER×HUNTERのゴンさん", "Gon-san"];
export function gonSanCard(): GeneratedCard {
  return { name: "ゴンさん", epithet: "ありったけ", classId: "hero",
    elementId: "brave", subElementId: "horror", rarity: "legend",
    hp: 1100, atk: 50, intel: 36, def: 36, spd: 40,
    skill1Name: "ジャンケングー", skill1Power: 300, skill1Element: "brave",
    skill1Desc: "ありったけのオーラを込めた拳で敵1体を近距離から打つ。30%の確率ですくみを付与する。使用後は1ターン休む。",
    skill2Name: "ジャンケンパー", skill2Power: 150, skill2Element: "brave",
    skill2Desc: "オーラの衝撃波で遠距離の相手全員をなぎ払う。30%の確率で恐怖を付与する。使用後は2ターン休む。",
    abilityName: "ありったけ", abilityDesc: "自身の与ダメが30%アップし、被ダメが10%ダウンする。",
    appearance: { species: "gonsan2026", form: "humanoid", skin: "#f2c79b", hairStyle: 2,
      hair: "#1a1408", primary: "#f6f0e0", secondary: "#2c6e35", accent: "#f4c92f",
      headgear: "none", weapon: "none", back: "none", eye: "#8a5a1a" },
    scene: { bgTop: "#3a2a10", bgBottom: "#0d0906", pattern: "rays", effect: "embers", effectColor: "#f4c92f" } };
}
export function fixed20261219dCard(name: string): GeneratedCard | null {
  if (GONSAN2026_NAMES.includes(name)) return gonSanCard();
  return null;
}
