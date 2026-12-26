// @ts-nocheck
// nda-hikari-v1 ヒカリ（ポケットモンスター）乃木憂助仕様 (2026-12-27、添付参考でドット絵新規生成)
// SSRウォータ・ラブリー「トップコーディネーターを目指す少女」HP1015こうげき43ぼうぎょ37すばやさ40。
// バブルこうせん268遠単・30%で相手すばやさ1段階ダウン、
// 強さの象徴が光り輝くスチールレイ288遠単・30%で相手ぼうぎょ1段階ダウン・CT4。
// アビリティ「大丈夫！」は味方が状態異常になった時30%で治し、
// HP半分以下で1回だけこうげき・すばやさ1段階上昇（battle側）。
// 裸名「ヒカリ」「ひかり」はゼノブレイド2等と衝突するため別名に入れず、
// collisions.ts の作品選択候補で選べるようにする。新規species pkhikari。
import { extraFixedCard } from "../card-core";
export const HIKARI_RARITY = { pkhikari: "ultra" };
export const HIKARI_HP = { pkhikari: 1015 };
const ALIASES = ["ヒカリ（ポケットモンスター）", "ひかり（ぽけっとものすたー）", "ポケットモンスターのヒカリ", "ポケモンのヒカリ", "シンオウのヒカリ", "しんおうのひかり", "ヒカリ（シンオウ）", "Dawn", "Hikari (Pokemon)", "Hikari (Pokémon)"];
export function hikari20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  // カード名は作品名付き: 裸名「ヒカリ」は金剛ヒカリ/ゼノブレイド2のヒカリと
  // 名前キー解決で説明・アビリティが混ざるため（nda-hikari-v2）。
  const c = extraFixedCard("ヒカリ（ポケットモンスター）", {
    epithet: "トップコーディネーターを目指す少女", classId: "trainer", elementId: "water", subElementId: "lovely",
    hp: 1015, atk: 43, spd: 40, form: "humanoid", species: "pkhikari",
    skin: "#ffe0d0", hair: "#2b3a67", primary: "#23232e", secondary: "#f4a9c0", accent: "#d92b3a",
    s1: ["バブルこうせん", 268, "water"],
    d1: "ポッチャマと一緒に放つ泡の光線で相手1体を遠距離から攻撃する。ヒットした相手を30%ですばやさ1段階ダウンにする。",
    s2: ["強さの象徴が光り輝くスチールレイ", 288, "metal"],
    d2: "コンテストのスポットライトのように光り輝く鋼の光線で相手1体を遠距離から攻撃する。ヒットした相手を30%でぼうぎょ1段階ダウンにする。使った後は4ターン使えない。",
    ab: ["大丈夫！", "味方が状態異常になった時、30%の確率で治す。自分のHPが半分以下になった時、こうげきとすばやさが1段階上がる。1試合に1回だけ。"],
  });
  return { ...c, rarity: "ultra", def: 37 };
}
