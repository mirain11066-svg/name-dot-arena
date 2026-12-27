// @ts-nocheck
// nda-koruni-za-v1 コルニ（ポケモンZA）乃木憂助仕様 (2026-12-27、ポケモンZA、添付参考でドット絵新規生成・署名文字なし・横構図)
// URブレイブ・メタル「波導の継承者」HP1045こうげき48ぼうぎょ37すばやさ47。
// はどうだん288遠単・必中・30%でひるみ、インファイト296近単・使用後ぼうぎょ・すばやさ1段階ダウン・CT4。
// アビリティ「メガシンカの絆」はHP半分以下で1回、こうげき・すばやさ1段階上昇＋クリティカル率上昇（battle側）。
// 前コルニ（SSR・pkhukorrina）とは別species koruni-za。裸名コルニ/こるには候補選択（collisions）で分け、
// このカードは作品名付き表記でのみ解決する（召喚ヒットを被らせない）。
import { extraFixedCard } from "../card-core";
export const KORUNI_ZA_RARITY = { "koruni-za": "legend" };
export const KORUNI_ZA_HP = { "koruni-za": 1045 };
const ALIASES = ["コルニ（ポケモンZA）", "ポケモンZAのコルニ", "こるに（ぽけもんZA）", "ぽけもんZAのこるに", "コルニ（ポケットモンスターZA）", "ポケットモンスターZAのコルニ", "コルニZA", "ZAのコルニ", "Korrina (Pokemon ZA)", "Korrina (Pokémon ZA)"];
export function koruniZa20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("コルニ（ポケモンZA）", {
    epithet: "波導の継承者", classId: "trainer", elementId: "brave", subElementId: "metal",
    hp: 1045, atk: 48, spd: 47, form: "humanoid", species: "koruni-za",
    skin: "#ffe0d0", hair: "#f2d06b", primary: "#2b4fd9", secondary: "#7ee08a", accent: "#b04fd9",
    s1: ["はどうだん", 288, "brave"],
    d1: "波導の力を凝縮した弾を放ち、相手1体を遠距離から攻撃する。必ず命中し、ヒットした相手を30%でひるみ状態にする。",
    s2: ["インファイト", 296, "brave"],
    d2: "守りを捨てて相手1体を近距離から攻撃する。使用後、自分のぼうぎょとすばやさが1段階下がる。使った後は4ターン使えない。",
    ab: ["メガシンカの絆", "HPが半分以下になると1回だけ、こうげきとすばやさが1段階上がり、クリティカル率が上がる。"],
  });
  return { ...c, rarity: "legend", def: 37 };
}
