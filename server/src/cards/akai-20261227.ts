// @ts-nocheck
// nda-akai-v1 赤井秀一乃木憂助仕様 (2026-12-27、新規生成ドット絵)
// URメタル・ダークネス「銀の弾丸（シルバーブレット）」HP1065こうげき49ぼうぎょ40すばやさ42。
// 700ヤード狙撃295遠単・30%封印・クリティカル率大きく上昇（50%）、截拳道262近単・30%ひるみCT3。
// アビリティ「銀の弾丸」は遠距離わざ必中＋クリティカル率上昇、相手の能力上昇を30%で打ち消す（battle側）。
// 沖矢昴は作らない（別名にも入れない）。既存species akaiを維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const AKAI_RARITY = { akai: "legend" };
export const AKAI_HP = { akai: 1065 };
const ALIASES = ["赤井秀一", "あかいしゅういち", "赤井", "ライ", "Shuichi Akai", "Akai Shuichi", "諸星大", "赤井秀一（名探偵コナン）", "名探偵コナンの赤井秀一"];
export function akai20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("赤井秀一", {
    epithet: "銀の弾丸（シルバーブレット）", classId: "assassin", elementId: "metal", subElementId: "dark",
    hp: 1065, atk: 49, spd: 42, form: "humanoid", species: "akai",
    skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#3a3f4a", accent: "#c0c8d8",
    s1: ["700ヤード狙撃", 295, "metal"],
    d1: "700ヤード先の相手1体を遠距離から必中で狙撃する。ヒットした相手を30%で封印状態にし、クリティカル率が大きく上がる。",
    s2: ["截拳道", 262, "brave"],
    d2: "截拳道の鋭い一撃で相手1体を近距離から攻撃する。ヒットした相手を30%でひるみ状態にする。使った後は3ターン使えない。",
    ab: ["銀の弾丸", "遠距離わざは必中になり、クリティカル率が上がる。相手の能力が上がった時、30%の確率でその上昇を打ち消す。"],
  });
  return { ...c, rarity: "legend", def: 40 };
}
