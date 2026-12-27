// @ts-nocheck
// nda-remielle-dan-v1 レミエール・ダン乃木憂助仕様 (2026-12-27、ゼンゼロ、添付参考でドット絵新規生成・文字なし・横構図・赤背景)
// SSRホーリー・ラブリー「流明の舞姫」HP990こうげき43ぼうぎょ35すばやさ45。
// 花と翼のロンド268近単・30%で幻、繚乱のフィナーレ128遠全・各10%で幻・CT5。
// アビリティ「芳しき花々の誘い」は登場時味方全体こうげき1段階上昇、
// 状態異常の相手へのクリティカル率30%（battle側）。
// 既存レミエール・ダン／同名カードなしのため新規species remielle-dan。
import { extraFixedCard } from "../card-core";
export const REMIELLE_DAN_RARITY = { "remielle-dan": "ultra" };
export const REMIELLE_DAN_HP = { "remielle-dan": 990 };
const ALIASES = ["レミエール・ダン", "れみえーる・だん", "レミエールダン", "れみえーるだん", "レミエール", "れみえーる", "Remielle Dan", "remielle dan", "ゼンゼロのレミエール・ダン", "レミエール・ダン（ゼンゼロ）", "ゼンレスゾーンゼロのレミエール・ダン", "レミエール・ダン（ゼンレスゾーンゼロ）", "ぜんぜろのれみえーる・だん", "ゼンゼロのレミエール", "レミエール（ゼンゼロ）"];
export function remielleDan20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("レミエール・ダン", {
    epithet: "流明の舞姫", classId: "hero", elementId: "light", subElementId: "lovely",
    hp: 990, atk: 43, spd: 45, form: "humanoid", species: "remielle-dan",
    skin: "#ffe0d0", hair: "#f7a8c4", primary: "#23203a", secondary: "#c8102e", accent: "#8f7bff",
    s1: ["花と翼のロンド", 268, "light"],
    d1: "花と翼の舞いで相手1体を近距離から攻撃する。ヒットした相手を30%で幻状態にする。",
    s2: ["繚乱のフィナーレ", 128, "light"],
    d2: "繚乱の花々と翼の光で相手全体を遠距離から攻撃する。ヒットした相手をそれぞれ10%で幻状態にする。使った後は5ターン使えない。",
    ab: ["芳しき花々の誘い", "登場した時、味方全体のこうげきが1段階上がる。状態異常の相手へのクリティカル率が30%になる。"],
  });
  return { ...c, rarity: "ultra", def: 35 };
}
