// @ts-nocheck
// nda-ye-shunguang-v1 葉瞬光乃木憂助仕様 (2026-12-27、添付参考でドット絵新規生成・文字署名なし・横構図・背景は雲海の山々)
// SSRブレイブ・メタル「虚狩り・青溟司命」HP1005こうげき44ぼうぎょ36すばやさ46。
// 澄心境・飛光272近単・30%でひるみ・クリティカル率上昇、
// 慧剣よ天を開け128近全・各10%でひるみ・CT5。
// アビリティ「無明照破」は自身のすばやさが相手より高い時こうげき15%上昇、
// HP半分以下でクリティカル率上昇（battle側）。
import { extraFixedCard } from "../card-core";
export const YE_SHUNGUANG_RARITY = { "ye-shunguang": "ultra" };
export const YE_SHUNGUANG_HP = { "ye-shunguang": 1005 };
const ALIASES = ["葉瞬光", "イェ・シュングァン", "いぇ・しゅんぐぁん", "イェシュングァン", "いぇしゅんぐぁん", "ようしゅんこう", "ヨウシュンコウ", "Ye Shunguang", "ye shunguang", "ゼンゼロの葉瞬光", "葉瞬光（ゼンゼロ）", "ゼンレスゾーンゼロの葉瞬光", "葉瞬光（ゼンレスゾーンゼロ）", "ぜんぜろのようしゅんこう"];
export function yeShunguang20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("葉瞬光", {
    epithet: "虚狩り・青溟司命", classId: "hero", elementId: "brave", subElementId: "metal",
    hp: 1005, atk: 44, spd: 46, form: "humanoid", species: "ye-shunguang",
    skin: "#ffe0d0", hair: "#6b3a26", primary: "#f2f2f2", secondary: "#c8102e", accent: "#d9a441",
    s1: ["澄心境・飛光", 272, "brave"],
    d1: "澄んだ心境から放つ飛光の剣撃で相手1体を近距離から斬る。ヒットした相手を30%でひるみ状態にする。クリティカル率が上がる。",
    s2: ["慧剣よ天を開け", 128, "metal"],
    d2: "慧剣の光で天を開き、相手全体を近距離から斬る。ヒットした相手をそれぞれ10%でひるみ状態にする。使った後は5ターン使えない。",
    ab: ["無明照破", "自分のすばやさが相手より高い時、こうげきが15%上がる。自分のHPが半分以下の時、クリティカル率が上がる。"],
  });
  return { ...c, rarity: "ultra", def: 36 };
}
