// @ts-nocheck
// nda-seika-za-v1 セイカ（ポケモンZA）乃木憂助仕様で新規追加 (2026-12-28、添付参考でドット絵生成・文字なし・横構図・ミアレシティとプリズムタワー、ワニノコ一緒)
// URウォータ・ブレイブ「MZ団の主人公」HP1060こうげき49ぼうぎょ38すばやさ44。
// アクアブレイク288近単（30%でひるみ、effects表）CTなし、MZ団の連携威力なし遠味方全体（こうげき・すばやさ1段階上昇＋状態異常1つ治す、battle側 useConnieSupport）CT2。
// アビリティ「メガリング」はHP半分以下で1試合1回こうげき・すばやさ1段階上昇＋クリティカル率上昇（battle側）。
// 既存にセイカ単独カードなし（照合済み、樋口聖華等は別物）。species seika-za。
import { extraFixedCard } from "../card-core";
export const SEIKA_ZA_RARITY = { "seika-za": "legend" };
export const SEIKA_ZA_HP = { "seika-za": 1060 };
const ALIASES = ["セイカ", "せいか", "ポケモンZAのセイカ", "セイカ（ポケモンZA）", "ぽけもんzaのせいか", "ポケットモンスターのセイカ", "セイカ（ポケットモンスター）", "MZ団のセイカ", "Seika", "seika"];
export function seikaZa20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("セイカ", {
    epithet: "MZ団の主人公", classId: "trainer", elementId: "water", subElementId: "brave",
    hp: 1060, atk: 49, spd: 44, form: "humanoid", species: "seika-za",
    skin: "#ffe3d6", hair: "#6b4a35", primary: "#7ac70c", secondary: "#ffffff", accent: "#d92b3a",
    s1: ["アクアブレイク", 288, "water"],
    d1: "水をまとって相手1体に近距離からぶつかる。30%の確率で相手をひるみ状態にする。",
    s2: ["MZ団の連携", 0, "brave"],
    d2: "味方全体のこうげきとすばやさが1段階上がり、状態異常を1つ治す。使った後は2ターン使えない。",
    ab: ["メガリング", "HPが半分以下になると、1試合に1回だけこうげきとすばやさが1段階上がり、クリティカル率が上がる。"],
  });
  return { ...c, rarity: "legend", def: 38 };
}
