// @ts-nocheck
// nda-nemurin-mission-v1 ネムリン（アイコンの子、2026-12-30 未來指示。
// チュートリアル完了メインミッション報酬＋召喚ヒット、添付参考を
// あんまり変えず最高峰ドット・文字なし・横構図・城下町と噴水）
// SSRウォータ・ラブリー「アリーナの王冠マスコット」HP1100こうげき42ぼうぎょ40すばやさ44。
// アビリティ「王冠の応援」ターン終了後に味方全員のすばやさ1段階上昇（battle側 sweep）。
// わざ1「あわあわクラウン」ウォータ威力230遠単・30%ひるみ（effects表）。
// わざ2「みんなにエール」ラブリー威力なし遠全（味方全体すばやさ1段階上昇＋HP少し回復、battle側、CT2）。
import { extraFixedCard } from "../card-core";
export const NEMURIN_RARITY = { "nemurin-mission": "ultra" };
export const NEMURIN_HP = { "nemurin-mission": 1100 };
const ALIASES = ["ネムリン", "ねむりん", "Nemurin", "nemurin"];
export function nemurin20261230Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ネムリン", {
    epithet: "アリーナの王冠マスコット", classId: "monster", elementId: "water", subElementId: "lovely",
    hp: 1100, atk: 42, spd: 44, form: "beast", species: "nemurin-mission",
    skin: "#eaf7ff", hair: "#7cc7ff", primary: "#7cc7ff", secondary: "#f4c92f", accent: "#ff9ec7",
    s1: ["あわあわクラウン", 230, "water"],
    d1: "王冠からあわを飛ばして相手1体に遠距離から攻撃する。30%の確率で相手をひるみ状態にする。",
    s2: ["みんなにエール", 0, "lovely"],
    d2: "みんなを応援して、味方全体のすばやさが1段階上がり、HPが少し回復する。使った後は2ターン使えない。",
    ab: ["王冠の応援", "ターン終了後に、味方全員のすばやさが1段階上がる。"],
  });
  return { ...c, rarity: "ultra", def: 40 };
}
