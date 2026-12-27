// @ts-nocheck
// nda-jane-doe-v2 ジェーン・ドゥ（ゼンゼロ）乃木憂助仕様で既存上書き (2026-12-28、添付参考でドット絵新規生成・文字なし・横構図・新エリー都の路地とネオン)
// SSRブレイブ・ダークネス「潜入捜査官」HP1005こうげき44ぼうぎょ35すばやさ47。
// 刃の舞踏272近単（30%でひるみ、effects表）CTなし、終幕のカーテンコール128近全（各10%で混乱、effects表）CT2。
// アビリティ「洞察」は状態異常の相手へクリティカル率上昇＋攻撃された時30%回避（1ターン1回、battle側）。
// 既存species zzjaneを維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const JANE_DOE_RARITY = { "zzjane": "ultra" };
export const JANE_DOE_HP = { "zzjane": 1005 };
const ALIASES = ["ジェーン・ドゥ", "じぇーん・どぅ", "ジェーンドゥ", "じぇーんどぅ", "Jane Doe", "jane doe", "ゼンゼロのジェーン・ドゥ", "ジェーン・ドゥ（ゼンゼロ）", "ぜんぜろのじぇーん・どぅ"];
export function janeDoe20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ジェーン・ドゥ", {
    epithet: "潜入捜査官", classId: "assassin", elementId: "brave", subElementId: "dark",
    hp: 1005, atk: 44, spd: 47, form: "humanoid", species: "zzjane",
    skin: "#ffe0d0", hair: "#2c3e4a", primary: "#3d6b6b", secondary: "#23232e", accent: "#d92b3a",
    s1: ["刃の舞踏", 272, "brave"],
    d1: "刃を舞うように振るって相手1体へ近距離から斬りかかる。30%の確率で相手をひるみ状態にする。",
    s2: ["終幕のカーテンコール", 128, "dark"],
    d2: "終幕のカーテンコールで敵全体へ近距離から斬り込む。それぞれ10%の確率で相手を混乱状態にする。",
    ab: ["洞察", "状態異常の相手へのクリティカル率が上がる。攻撃された時、30%の確率で回避する（1ターンに1回まで）。"],
  });
  return { ...c, rarity: "ultra", def: 35 };
}
