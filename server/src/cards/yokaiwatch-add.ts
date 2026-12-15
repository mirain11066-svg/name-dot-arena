// @ts-nocheck
// 妖怪ウォッチ（追加）
// カードデータ（作品別ファイル。旧 generate.ts L27984-L27990）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 妖怪ウォッチ（追加） -------------------------------------------------
// One more fixed SP card so the batch reaches 50.
export const TSUCHINOKO_NAMES = ["ツチノコ", "Tsuchinoko"];
export function tsuchinokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幻の妖怪", classId: "monster", elementId: "earth", subElementId: "lovely", hp: 125, atk: 22, spd: 28, form: "beast", species: "tsuchinoko", skin: "#ffe0d0", hair: "#e8c85a", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["ツチノコパンチ", 230, "earth"], s2: ["まるまり", 210, "lovely"] });
}
