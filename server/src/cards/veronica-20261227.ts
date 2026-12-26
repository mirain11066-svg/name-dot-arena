// @ts-nocheck
// nda-veronica-v1 ベロニカ乃木憂助仕様 (2026-12-27、未來指定・添付参考ドット絵・文字なし・横構図)
// SSRファイア・アイス「天才魔法使い」HP940こうげき45ぼうぎょ30すばやさ42。
// アビリティ「魔力かくせい」自身ファイア・アイスわざ威力+15%常時、
// 味方にセーニャがいる時自身とセーニャのクリティカル率が30%になる（battle側）。
// メラガイアー292遠単・30%やけど、マヒャド130遠全・各10%凍結・CT5。
// 既存species veronicaを維持し、旧定義（導かれし魔法使い・やまびこの心得）より先に
// 解決して所持済みも寄せる。味方ベロニカが倒れるとセーニャが覚醒する連動は
// species veronica判定のまま（battle側 nda-senya-v1）。
import { extraFixedCard } from "../card-core";
export const VERONICA_RARITY = { veronica: "ultra" };
export const VERONICA_HP = { veronica: 940 };
const ALIASES = ["ベロニカ", "べろにか", "Veronica", "ベロニカ（ドラゴンクエストXI）", "ベロニカ（ドラクエ11）", "ドラクエ11のベロニカ", "ドラゴンクエストXIのベロニカ"];
export function veronica20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ベロニカ", {
    epithet: "天才魔法使い", classId: "mage", elementId: "flame", subElementId: "ice",
    hp: 940, atk: 45, spd: 42, form: "humanoid", species: "veronica",
    skin: "#ffe0d0", hair: "#f2c53d", primary: "#c22a2a", secondary: "#ffffff", accent: "#7ec8e3",
    s1: ["メラガイアー", 292, "flame"],
    d1: "極大の火球を敵1体に遠距離から放つ。30%の確率で相手をやけど状態にする。",
    s2: ["マヒャド", 130, "ice"],
    d2: "猛吹雪で敵全体を遠距離から凍らせる。各10%の確率で相手を凍結状態にする。使った後は5ターン使えない。",
    ab: ["魔力かくせい", "自身のファイア・アイス属性わざの威力が15%上がる（常時）。味方にセーニャがいる時、自身とセーニャのクリティカル率が30%になる。"],
  });
  return { ...c, rarity: "ultra", def: 30 };
}
