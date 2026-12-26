// @ts-nocheck
// nda-mikey-v1 佐野万次郎（マイキー）乃木憂助仕様 (2026-12-27、添付参考でドット絵新規生成)
// URブレイブ・ダークネス「無敵のマイキー」HP1060こうげき50ぼうぎょ38すばやさ46。
// 核弾頭ハイキック295近単・30%ひるみ・クリティカル率上昇、東京卍會総長の威圧125近全CT5・各10%恐怖。
// アビリティ「黒い衝動」はHP半分以下で1回こうげき2段階上昇＋クリティカル率上昇、
// 味方が倒れた時こうげき1段階上昇（battle側）。
// 既存species mikey（東京リベンジャーズ30枚）を維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const MIKEY_RARITY = { mikey: "legend" };
export const MIKEY_HP = { mikey: 1060 };
const ALIASES = ["佐野万次郎（マイキー）", "佐野万次郎", "さのまんじろう", "マイキー", "まいきー", "Manjiro Sano", "Mikey", "佐野万次郎（東京リベンジャーズ）", "東京リベンジャーズの佐野万次郎", "東京リベンジャーズのマイキー"];
export function mikey20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("佐野万次郎（マイキー）", {
    epithet: "無敵のマイキー", classId: "hero", elementId: "brave", subElementId: "dark",
    hp: 1060, atk: 50, spd: 46, form: "humanoid", species: "mikey",
    skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e",
    s1: ["核弾頭ハイキック", 295, "brave"],
    d1: "核弾頭のようなハイキックで相手1体を近距離から蹴り上げる。ヒットした相手を30%でひるみ状態にし、クリティカル率が上がる。",
    s2: ["東京卍會総長の威圧", 125, "dark"],
    d2: "東京卍會総長の威圧で相手全体を近距離から圧倒する。ヒットした相手をそれぞれ10%で恐怖状態にする。使った後は5ターン使えない。",
    ab: ["黒い衝動", "HPが半分以下になった時、1回だけこうげきが2段階上がり、クリティカル率が上がる。味方が倒れた時、こうげきが1段階上がる。"],
  });
  return { ...c, rarity: "legend", def: 38 };
}
