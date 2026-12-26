// @ts-nocheck
// nda-teto-v1 重音テト指定仕様 (2026-12-27, 未來指定・添付参考でドット絵新規生成)
// URラブリー・エレキ「キメラの歌姫」HP1020こうげき44すばやさ47。
// ドリルツインテール85x3近単・1発ごと15%興奮、おちゃめ機能140遠全CT2・30%混乱。
// アビリティ「フランスパン大好き」はHP50%以下で1試合1回最大HP15%回復（battle側）。
import { extraFixedCard } from "../card-core";
export const TETO_RARITY = { teto: "legend" };
export const TETO_HP = { teto: 1020 };
const ALIASES = ["重音テト", "かさねてと", "かさね てと", "テト", "てと", "Kasane Teto", "Teto Kasane", "重音テト（UTAU）", "UTAUの重音テト", "重音テト（ボーカロイド）"];
export function teto20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("重音テト", {
    epithet: "キメラの歌姫", classId: "hero", elementId: "lovely", subElementId: "thunder",
    hp: 1020, atk: 44, spd: 47, form: "humanoid", species: "teto",
    skin: "#ffe0d0", hair: "#d92b3a", primary: "#5a4a8a", secondary: "#f28bb4", accent: "#d92b3a",
    s1: ["ドリルツインテール", 85, "lovely"],
    d1: "赤いドリルツインテールを高速回転させて3回ぶつける。1発ごとにヒットした相手を15%で興奮にする。",
    s2: ["おちゃめ機能", 140, "thunder"],
    d2: "ステージいっぱいに響く歌声で相手全体を遠距離から攻撃する。ヒットした相手を30%で混乱にする。使った後は2ターン使えない。",
    ab: ["フランスパン大好き", "HPが50%以下になった時、フランスパンを食べて最大HPの15%回復する。1試合に1回だけ。"],
  });
  return { ...c, rarity: "legend" };
}
