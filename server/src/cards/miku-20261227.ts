// @ts-nocheck
// nda-miku-v1 初音ミク乃木憂助仕様 (2026-12-27、添付参考でドット絵新規生成)
// URラブリー・エレキ「電子の歌姫」HP1070こうげき49ぼうぎょ36すばやさ47。
// 初音ミクの消失292遠単・30%封印・クリティカル率30%、みくみくにしてあげる♪128遠全CT5・各10%興奮。
// アビリティ「電子の歌姫」は登場時味方全体のすばやさ（x1.2）とクリティカル率（30%）が2ターン上昇、
// 味方が状態異常になった時30%で治す（battle側）。
// 既存species hatsunemikuを維持し、旧定義（HP144等）より先に解決して所持済みも寄せる。
// 「ミク」「みく」は中野三玖の別名なので入れない。
import { extraFixedCard } from "../card-core";
export const MIKU_RARITY = { hatsunemiku: "legend" };
export const MIKU_HP = { hatsunemiku: 1070 };
const ALIASES = ["初音ミク", "はつねみく", "はつね みく", "Hatsune Miku", "Miku Hatsune", "初音ミク（VOCALOID）", "VOCALOIDの初音ミク", "ボーカロイドの初音ミク"];
export function miku20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("初音ミク", {
    epithet: "電子の歌姫", classId: "hero", elementId: "lovely", subElementId: "thunder",
    hp: 1070, atk: 49, spd: 47, form: "humanoid", species: "hatsunemiku",
    skin: "#ffe0d0", hair: "#39c5bb", primary: "#39c5bb", secondary: "#3a3f4a", accent: "#e60033",
    s1: ["初音ミクの消失", 292, "thunder"],
    d1: "電子の歌が消えゆくほどの速さで相手1体を遠距離から攻撃する。ヒットした相手を30%で封印状態にする。クリティカル率が30%になる。",
    s2: ["みくみくにしてあげる♪", 128, "lovely"],
    d2: "みくみくにしてあげる歌声で相手全体を遠距離から攻撃する。ヒットした相手をそれぞれ10%で興奮状態にする。使った後は5ターン使えない。",
    ab: ["電子の歌姫", "登場時に味方全体のすばやさとクリティカル率が2ターンの間上がる。味方が状態異常になった時、30%の確率でその状態異常を治す。"],
  });
  return { ...c, rarity: "legend", def: 36 };
}
