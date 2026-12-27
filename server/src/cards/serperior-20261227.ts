// @ts-nocheck
// nda-serperior-v2 ジャローダ乃木憂助仕様で既存上書き (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図・森と木漏れ日)
// SRリーフ・ノーン「ロイヤルポケモン」HP925こうげき38ぼうぎょ36すばやさ43。
// へびにらみ50遠単・必ず麻痺、リーフストーム250遠単・自分のこうげき2段階ダウン・CT1。
// アビリティ「あまのじゃく」は自分に影響する能力変化が反転する（battle側changeStage、
// リーフストームの自己ダウンは反転して2段階アップ）。
// speciesは既存"serperior"のまま。
import { extraFixedCard } from "../card-core";
export const SERPERIOR_RARITY = { "serperior": "sr" };
export const SERPERIOR_HP = { "serperior": 925 };
const ALIASES = ["ジャローダ", "じゃろーだ", "Serperior", "serperior", "ポケモンのジャローダ", "ジャローダ（ポケモン）", "ポケットモンスターのジャローダ", "ジャローダ（ポケットモンスター）", "ぽけもんのじゃろーだ"];
export function serperior20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ジャローダ", {
    epithet: "ロイヤルポケモン", classId: "monster", elementId: "leaf", subElementId: "none",
    hp: 925, atk: 38, spd: 43, form: "serpent", species: "serperior",
    skin: "#2e7d32", hair: "#e8d878", primary: "#2e7d32", secondary: "#e8d878", accent: "#c9a227",
    s1: ["へびにらみ", 50, "none"],
    d1: "鋭いへびの視線で相手1体を遠距離から攻撃する。ヒットした相手を必ず麻痺状態にする。",
    s2: ["リーフストーム", 250, "leaf"],
    d2: "木の葉の嵐で相手1体を遠距離から攻撃する。使うと自分のこうげきが2段階下がる。使った後は1ターン使えない。",
    ab: ["あまのじゃく", "自分に影響する能力変化が反転する。上がるはずの能力は下がり、下がるはずの能力は上がる。"],
  });
  return { ...c, rarity: "sr", def: 36 };
}
