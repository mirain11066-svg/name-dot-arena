// @ts-nocheck
// nda-sorcerer-mission-v1 ソーサラー（未來仕様・ミッション報酬＋召喚ヒット、2026-12-28、添付参考をあんまり変えず最高峰ドット・文字なし・横構図・氷と風の星空の塔）
// SSRアイス・ウィンド「氷風の魔法使い」HP940こうげき38ぼうぎょ38すばやさ45。
// アビリティ「高度な防御魔法」ターン終了後に味方全員のぼうぎょ1段階上昇（battle側 sweep）。
// わざ1「アイスニードル」アイス威力230遠単・30%凍結（effects表）。わざ2「ザ・ウィンド」ウィンド威力なし遠全（味方全体すばやさ2段階上昇、battle側 useSorcererSupport、CT1）。
import { extraFixedCard } from "../card-core";
export const SORCERER_RARITY = { "sorcerer-mission": "ultra" };
export const SORCERER_HP = { "sorcerer-mission": 940 };
const ALIASES = ["ソーサラー", "そーさらー", "Sorcerer", "sorcerer"];
export function sorcerer20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ソーサラー", {
    epithet: "氷風の魔法使い", classId: "mage", elementId: "ice", subElementId: "wind",
    hp: 940, atk: 38, spd: 45, form: "humanoid", species: "sorcerer-mission",
    skin: "#ffe0d0", hair: "#7cc7ff", primary: "#164e7a", secondary: "#f4c92f", accent: "#7cc7ff",
    s1: ["アイスニードル", 230, "ice"],
    d1: "氷の針で相手1体に遠距離から攻撃する。30%の確率で相手を凍結状態にする。",
    s2: ["ザ・ウィンド", 0, "wind"],
    d2: "風の魔法で味方全体のすばやさが2段階上がる。使った後は1ターン使えない。",
    ab: ["高度な防御魔法", "ターン終了後に、味方全員のぼうぎょが1段階上がる。"],
  });
  return { ...c, rarity: "ultra", def: 38 };
}
