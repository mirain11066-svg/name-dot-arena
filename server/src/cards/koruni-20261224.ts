// @ts-nocheck
// nda-koruni-v1 コルニ指定仕様 (2026-12-24, 未來指定・添付画像そのまま)
import { extraFixedCard } from "../card-core";
export const KORUNI_RARITY = { pkhukorrina: "ultra" };
export const KORUNI_HP = { pkhukorrina: 970 };
const ALIASES = ["コルニ", "こるに", "Korrina", "カロスのコルニ", "コルニ（ポケットモンスター）", "ポケットモンスターのコルニ"];
export function koruniCard(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("コルニ", {
    epithet: "継承者", classId: "trainer", elementId: "brave", subElementId: "psycho",
    hp: 970, atk: 42, spd: 46, form: "humanoid", species: "pkhukorrina",
    skin: "#ffe0d0", hair: "#f2d06b", primary: "#f4f4f4", secondary: "#d92b2b", accent: "#2b6fd9",
    s1: ["はどうだん", 260, "brave"],
    d1: "ルカリオを繰り出し、波導の力を凝縮した弾を放つ。ヒットした相手を30%でひるみにする。",
    s2: ["グロウパンチ", 140, "brave"],
    d2: "ルカリオを繰り出し、勢いを増しながら拳を振るう。ヒットするたびに自分のこうげきが1段階上昇する。使った後は2ターン使えない。",
    ab: ["命爆発！！", "HPが50%以下になると、ルカリオとともに命を燃やし切り、与えるダメージが30%アップする代わりに、ターン終了時に自分の最大HPの5%分のダメージを受ける。"],
  });
  return { ...c, rarity: "ultra" };
}
