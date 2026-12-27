// @ts-nocheck
// nda-shisa-v2 シーサー（ちいかわ）乃木憂助仕様で既存上書き (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図・ラーメン屋「郎」店内と湯気)
// SRラブリー・ブレイブ「スーパーアルバイター」HP905こうげき36ぼうぎょ34すばやさ40。
// 郎のラーメン威力-・近・味方全体回復（HP最大HPの15%回復＋状態異常1つ治す＋こうげき1段階上昇）CT2、
// 締めのステーキ238近単・30%で興奮。
// アビリティ「魔除けの守り」は味方被弾時30%でダメージ半分＋ターン終了時味方1体最大HPの5%回復（battle側）。
// 既存species shisaを維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const SHISA_RARITY = { "shisa": "sr" };
export const SHISA_HP = { "shisa": 905 };
const ALIASES = ["シーサー", "しーさー", "Shisa", "shisa", "ちいかわのシーサー", "シーサー（ちいかわ）", "ちいかわのしーさー"];
export function shisa20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("シーサー", {
    epithet: "スーパーアルバイター", classId: "monster", elementId: "lovely", subElementId: "brave",
    hp: 905, atk: 36, spd: 40, form: "beast", species: "shisa",
    skin: "#fdf3d0", hair: "#e8862a", primary: "#e8862a", secondary: "#fff3d6", accent: "#f49ac1",
    s1: ["郎のラーメン", 0, "lovely"],
    d1: "湯気の立つ郎のラーメンを味方全体へ振る舞う全体回復。味方全体のHPを最大HPの15%回復し、状態異常を1つ治し、こうげきが1段階上がる。使った後は2ターン使えない。",
    s2: ["締めのステーキ", 238, "brave"],
    d2: "締めのステーキを相手1体へ近距離から豪快に振るう。30%の確率で興奮状態にする。",
    ab: ["魔除けの守り", "味方が攻撃された時、30%の確率で受けるダメージが半分になる。ターン終了時、味方1体のHPを最大HPの5%回復する。"],
  });
  return { ...c, rarity: "sr", def: 34 };
}
