// @ts-nocheck
// nda-teto-v2 重音テト乃木憂助仕様 (2026-12-27, 添付参考でドット絵新規生成)
// URフェイカー・ラブリー「嘘から生まれた歌姫」HP1055こうげき48ぼうぎょ37すばやさ44。
// おちゃめ機能288遠単・30%興奮・クリティカル率30%（状態異常の相手には45%）、
// 嘘の歌姫128遠全CT5・各10%混乱。
// アビリティ「嘘から本当へ」はHP半分以下で1回だけ最大HP15%回復＋こうげき・すばやさ1段階上昇、
// 状態異常の相手へのクリティカル率上昇（battle側）。
import { extraFixedCard } from "../card-core";
export const TETO_RARITY = { teto: "legend" };
export const TETO_HP = { teto: 1055 };
const ALIASES = ["重音テト", "かさねてと", "かさね てと", "テト", "てと", "Kasane Teto", "Teto Kasane", "重音テト（UTAU）", "UTAUの重音テト", "重音テト（ボーカロイド）"];
export function teto20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("重音テト", {
    epithet: "嘘から生まれた歌姫", classId: "hero", elementId: "faker", subElementId: "lovely",
    hp: 1055, atk: 48, spd: 44, form: "humanoid", species: "teto",
    skin: "#ffe0d0", hair: "#b84a3a", primary: "#6a7a8a", secondary: "#f28bb4", accent: "#d92b3a",
    s1: ["おちゃめ機能", 288, "lovely"],
    d1: "ステージいっぱいに響く歌声で相手1体を遠距離から攻撃する。ヒットした相手を30%で興奮にする。クリティカル率が30%になる。",
    s2: ["嘘の歌姫", 128, "faker"],
    d2: "4月1日に生まれた嘘の歌で相手全体を遠距離から攻撃する。ヒットした相手をそれぞれ10%で混乱にする。使った後は5ターン使えない。",
    ab: ["嘘から本当へ", "HPが半分以下になった時、最大HPの15%回復し、こうげきとすばやさが1段階上がる。1試合に1回だけ。状態異常の相手へのクリティカル率が上がる。"],
  });
  return { ...c, rarity: "legend", def: 37 };
}
