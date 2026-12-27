// @ts-nocheck
// nda-runerigus-v2 デスバーン乃木憂助仕様で既存上書き (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図・満月と岩場の背景)
// SRグラウンド・ホラー「えにきざまれた記憶」HP915こうげき38ぼうぎょ42すばやさ22。
// シャドーボール238遠単・30%で相手ぼうぎょ1段階ダウン、
// じしん118近全・各10%でひるみ・CT5。
// アビリティ「さまようたましい」は近距離わざで攻撃された時30%で攻撃相手を恐怖（1ターンに1回、battle側）。
// speciesは既存"runerigus"のまま。
import { extraFixedCard } from "../card-core";
export const RUNERIGUS_RARITY = { "runerigus": "sr" };
export const RUNERIGUS_HP = { "runerigus": 915 };
const ALIASES = ["デスバーン", "ですばーん", "Runerigus", "runerigus", "ポケモンのデスバーン", "デスバーン（ポケモン）", "ポケットモンスターのデスバーン", "デスバーン（ポケットモンスター）", "ぽけもんのですばーん"];
export function runerigus20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("デスバーン", {
    epithet: "えにきざまれた記憶", classId: "monster", elementId: "earth", subElementId: "horror",
    hp: 915, atk: 38, spd: 22, form: "golem", species: "runerigus",
    skin: "#8a7f78", hair: "#5a4a42", primary: "#9a8d84", secondary: "#6b5a50", accent: "#b03040",
    s1: ["シャドーボール", 238, "horror"],
    d1: "影の球を相手1体へ遠距離から放つ。ヒットした相手のぼうぎょを30%で1段階下げる。",
    s2: ["じしん", 118, "earth"],
    d2: "地面を激しく揺らして相手全体を近距離から攻撃する。ヒットした相手をそれぞれ10%でひるみ状態にする。使った後は5ターン使えない。",
    ab: ["さまようたましい", "近距離わざで攻撃された時、30%で攻撃した相手を恐怖状態にする。1ターンに1回。"],
  });
  return { ...c, rarity: "sr", def: 42 };
}
