// @ts-nocheck
// nda-lillie-v1 リーリエ乃木憂助仕様 (2026-12-27、添付参考でドット絵新規生成)
// SSRラブリー・サイコ「ほしぐもちゃんを守る少女」HP1020こうげき42ぼうぎょ39すばやさ36。
// ムーンフォース272遠単・30%で相手こうげき1段階ダウン、
// ほしぐもちゃんのテレポート威力-・全体回復（味方全体HP最大HPの15%回復＋状態異常1つ治す＋すばやさ1段階上昇）CT4。
// アビリティ「ほしぐもちゃんを守る」は味方被弾時30%でダメージ半分＋ターン終了時味方単体6%回復（battle側）。
// 既存species pkhuririe を維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const LILLIE_RARITY = { pkhuririe: "ultra" };
export const LILLIE_HP = { pkhuririe: 1020 };
const ALIASES = ["リーリエ", "りーりえ", "Lillie", "アローラのリーリエ", "リーリエ（ポケットモンスター）", "ポケットモンスターのリーリエ"];
export function lillie20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("リーリエ", {
    epithet: "ほしぐもちゃんを守る少女", classId: "trainer", elementId: "lovely", subElementId: "psycho",
    hp: 1020, atk: 42, spd: 36, form: "humanoid", species: "pkhuririe",
    skin: "#ffe0d0", hair: "#f2d98c", primary: "#ffffff", secondary: "#f4a9c0", accent: "#7ec8e3",
    s1: ["ムーンフォース", 272, "lovely"],
    d1: "月の光を集めた力で相手1体を遠距離から攻撃する。ヒットした相手を30%でこうげき1段階ダウンにする。",
    s2: ["ほしぐもちゃんのテレポート", 0, "psycho"],
    d2: "ほしぐもちゃんの力で味方全体を包む全体回復。味方全体のHPを最大HPの15%回復し、状態異常を1つ治し、すばやさが1段階上がる。使った後は4ターン使えない。",
    ab: ["ほしぐもちゃんを守る", "味方が攻撃を受けた時、30%の確率で受けるダメージが半分になる。ターン終了時、味方単体のHPを最大HPの6%回復する。"],
  });
  return { ...c, rarity: "ultra", def: 39 };
}
