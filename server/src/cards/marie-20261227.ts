// @ts-nocheck
// nda-marie-v1 マリィ乃木憂助仕様 (2026-12-27、添付参考でドット絵新規生成)
// SSRダークネス・エレキ「スパイクタウンを盛り上げるライバル」HP1005こうげき43ぼうぎょ36すばやさ44。
// オーラぐるま272近単・30%で麻痺、ソウルクラッシュ288近単・30%で相手こうげき1段階ダウン・CT1。
// アビリティ「エール団の応援」は登場時味方全体こうげき・すばやさ1段階上昇、
// HP半分以下で1回だけ自身こうげき1段階上昇（battle側）。
// 既存species pkhumarnie を維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const MARIE_RARITY = { pkhumarnie: "ultra" };
export const MARIE_HP = { pkhumarnie: 1005 };
const ALIASES = ["マリィ", "まりぃ", "Marnie", "ガラルのマリィ", "マリィ（ポケットモンスター）", "ポケットモンスターのマリィ", "ポケモンのマリィ", "スパイクタウンのマリィ"];
export function marie20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("マリィ", {
    epithet: "スパイクタウンを盛り上げるライバル", classId: "trainer", elementId: "dark", subElementId: "thunder",
    hp: 1005, atk: 43, spd: 44, form: "humanoid", species: "pkhumarnie",
    skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#e5638c", accent: "#37c8d9",
    s1: ["オーラぐるま", 272, "thunder"],
    d1: "モルペコと一緒に電気の車輪で相手1体を近距離から攻撃する。ヒットした相手を30%で麻痺状態にする。",
    s2: ["ソウルクラッシュ", 288, "dark"],
    d2: "悪のオーラをまとった一撃で相手1体を近距離から攻撃する。ヒットした相手を30%でこうげき1段階ダウンにする。使った後は1ターン使えない。",
    ab: ["エール団の応援", "登場した時、味方全体のこうげきとすばやさが1段階上がる。自分のHPが半分以下になった時、こうげきが1段階上がる。1試合に1回だけ。"],
  });
  return { ...c, rarity: "ultra", def: 36 };
}
