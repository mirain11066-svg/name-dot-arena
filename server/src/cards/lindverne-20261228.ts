// @ts-nocheck
// nda-lindverne-v1 リンドヴェルヌ・サンブリンガー（ゼンゼロ）乃木憂助仕様で新規追加 (2026-12-28、添付参考でドット絵新規生成・文字なし・横構図・夜明け篝火と炎)
// URファイア・ブレイブ「夜を燃やす大剣」HP1070こうげき50ぼうぎょ42すばやさ40。
// 焼ける夜288近単（30%でやけど、effects表）CTなし、焼ける夜・永夜の終焉128近全（各10%でやけど、effects表）CT2。
// アビリティ「燼痕」はやけど状態の相手へのクリティカル率上昇＋ターン終了時30%で相手1体をやけど（battle側）。
// 「リンドヴェルヌ」だけでもヒット（別名＋canonicalの・前半共通解決）。既存に同名キャラなし（照合済み）。species zzlindverne。
import { extraFixedCard } from "../card-core";
export const LINDVERNE_RARITY = { "zzlindverne": "legend" };
export const LINDVERNE_HP = { "zzlindverne": 1070 };
const ALIASES = ["リンドヴェルヌ・サンブリンガー", "りんどゔぇるぬ・さんぶりんがー", "リンドヴェルヌサンブリンガー", "りんどゔぇるぬさんぶりんがー", "リンドヴェルヌ", "りんどゔぇるぬ", "ゼンゼロのリンドヴェルヌ・サンブリンガー", "リンドヴェルヌ・サンブリンガー（ゼンゼロ）", "ゼンゼロのリンドヴェルヌ", "リンドヴェルヌ（ゼンゼロ）", "ぜんぜろのりんどゔぇるぬ・さんぶりんがー", "ぜんぜろのりんどゔぇるぬ"];
export function lindverne20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("リンドヴェルヌ・サンブリンガー", {
    epithet: "夜を燃やす大剣", classId: "warrior", elementId: "flame", subElementId: "brave",
    hp: 1070, atk: 50, spd: 40, form: "humanoid", species: "zzlindverne",
    skin: "#ffe3d6", hair: "#d7dde8", primary: "#c62828", secondary: "#23232e", accent: "#f59e0b",
    s1: ["焼ける夜", 288, "flame"],
    d1: "燃える大剣で相手1体へ近距離から斬りかかる。30%の確率で相手をやけど状態にする。",
    s2: ["焼ける夜・永夜の終焉", 128, "flame"],
    d2: "永夜を終わらせる炎で敵全体へ近距離から斬り込む。それぞれ10%の確率で相手をやけど状態にする。使った後は2ターン使えない。",
    ab: ["燼痕", "やけど状態の相手へのクリティカル率が上がる。ターン終了時、30%の確率で相手1体をやけど状態にする。"],
  });
  return { ...c, rarity: "legend", def: 42 };
}
