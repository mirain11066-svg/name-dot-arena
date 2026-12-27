// @ts-nocheck
// nda-motoko-v1 草薙素子乃木憂助仕様 (2026-12-27、攻殻機動隊、添付参考でドット絵新規生成・文字なし・横構図)
// URメタル・サイコ「少佐」HP1060こうげき49ぼうぎょ40すばやさ46。
// ゴーストハック288遠単・30%で封印、義体の格闘282近単・30%でひるみ・クリティカル率30%・CT1。
// アビリティ「熱光学迷彩」は攻撃を受けた時30%で回避（1ターン1回まで）、
// 回避に成功すると2ターンの間クリティカル率が30%になる（battle側）。
// 新規species motoko-kusanagi。既存に草薙素子・攻殻機動隊のカードはなく、同名候補の衝突なし。
import { extraFixedCard } from "../card-core";
export const MOTOKO_RARITY = { "motoko-kusanagi": "legend" };
export const MOTOKO_HP = { "motoko-kusanagi": 1060 };
const ALIASES = ["草薙素子", "くさなぎもとこ", "草薙素子（攻殻機動隊）", "攻殻機動隊の草薙素子", "Motoko Kusanagi", "Kusanagi Motoko"];
export function motoko20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("草薙素子", {
    epithet: "少佐", classId: "assassin", elementId: "metal", subElementId: "psycho",
    hp: 1060, atk: 49, spd: 46, form: "humanoid", species: "motoko-kusanagi",
    skin: "#ffe0d0", hair: "#1b7f9e", primary: "#3a4a5e", secondary: "#23232e", accent: "#c22a3a",
    s1: ["ゴーストハック", 288, "psycho"],
    d1: "相手の電脳へ潜り込んでゴーストを書き換え、相手1体を遠距離から攻撃する。ヒットした相手を30%で封印状態にする。",
    s2: ["義体の格闘", 282, "metal"],
    d2: "義体の力を活かした格闘で相手1体を近距離から攻撃する。ヒットした相手を30%でひるみ状態にし、クリティカル率が30%になる。使った後は1ターン使えない。",
    ab: ["熱光学迷彩", "攻撃を受けた時、30%の確率で回避する（1ターンに1回まで）。回避に成功すると、2ターンの間クリティカル率が30%になる。"],
  });
  return { ...c, rarity: "legend", def: 40 };
}
