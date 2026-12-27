// @ts-nocheck
// nda-senya-v1 セーニャ最終版 (2026-12-27、未來指定＋乃木憂助数値、添付参考ドット絵・文字なし・横構図)
// 通常SRホーリー・ラブリー「ラムダの僧侶」HP925こうげき38ぼうぎょ35すばやさ37。
// アビリティ「双子の絆・覚醒」ターン終了時味方全体HP4%回復、味方ベロニカが倒れた時覚醒1回・HP引き継ぎ（battle側）。
// ホーリーライト248遠単・30%封印、ベホマラー味方全体HP18%回復＋状態異常1つ治す・CT1（battle useBehoma）。
// 覚醒URホーリー・ウィンド「目覚めし」名前はセーニャのまま HP1050こうげき47ぼうぎょ41すばやさ42。
// アビリティ「ラムダの祈り」わざ使用時追加ベホマラーで味方全体HP200回復（battle側、1ターン1回）。
// メラガイアー292遠単・30%やけど、バギムーチョ130遠全・各10%出血・CT2。
// 通常species serena（既存維持）／覚醒species serena-awakenedで内部identityを分け、同名でも潰れない。
import { extraFixedCard } from "../card-core";
export const SENYA_RARITY = { serena: "sr", "serena-awakened": "legend" };
export const SENYA_HP = { serena: 925, "serena-awakened": 1050 };
const ALIASES = ["セーニャ", "せーにゃ", "Serena", "セーニャ（ドラゴンクエストXI）", "セーニャ（ドラクエ11）", "ドラクエ11のセーニャ", "ドラゴンクエストXIのセーニャ"];
const AWAKENED_ALIASES = ["セーニャ（覚醒）", "セーニャ(覚醒)", "覚醒セーニャ", "せーにゃ（かくせい）", "目覚めしセーニャ", "Serena (Awakened)"];
export function senya20261227Card(name) {
  if (AWAKENED_ALIASES.includes(name)) {
    const c = extraFixedCard("セーニャ（覚醒）", { // 内部identity用・表示名はセーニャ（toCard/card.tsxで寄せる）
      epithet: "目覚めし", classId: "mage", elementId: "light", subElementId: "wind",
      hp: 1050, atk: 47, spd: 42, form: "humanoid", species: "serena-awakened",
      skin: "#ffe0d0", hair: "#f2c53d", primary: "#1a9e4b", secondary: "#ffffff", accent: "#d92b3a",
      s1: ["メラガイアー", 292, "flame"],
      d1: "極大の火球を敵1体に遠距離から放つ。30%の確率で相手をやけど状態にする。",
      s2: ["バギムーチョ", 130, "wind"],
      d2: "巨大な真空の渦で敵全体を遠距離から切り裂く。各10%の確率で相手を出血状態にする。使った後は2ターン使えない。",
      ab: ["ラムダの祈り", "自分がわざを使ったとき、追加のベホマラーで味方全体のHPを200回復する。"],
    });
    return { ...c, rarity: "legend", def: 41 };
  }
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("セーニャ", {
    epithet: "ラムダの僧侶", classId: "mage", elementId: "light", subElementId: "lovely",
    hp: 925, atk: 38, spd: 37, form: "humanoid", species: "serena",
    skin: "#ffe0d0", hair: "#f2c53d", primary: "#1a9e4b", secondary: "#ffffff", accent: "#f2c53d",
    s1: ["ホーリーライト", 248, "light"],
    d1: "聖なる光を敵1体に遠距離から放つ。30%の確率で相手を封印状態にする。",
    s2: ["ベホマラー", 0, "light"],
    d2: "味方全体のHPを最大HPの18%回復し、状態異常を1つ治す。使った後は1ターン使えない。",
    ab: ["双子の絆・覚醒", "ターン終了時、味方全体のHPを最大HPの4%回復する。味方のベロニカが倒れた時、覚醒する（1回のみ、HPは引き継ぐ）。イラスト・ステータス・アビリティ・わざが変わる。"],
  });
  return { ...c, rarity: "sr", def: 35 };
}
