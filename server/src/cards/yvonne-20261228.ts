// @ts-nocheck
// nda-yvonne-v1 イヴォンヌ（アークナイツ:エンドフィールド）乃木憂助仕様で新規追加 (2026-12-28、添付参考をあんまり変えずドット絵新規生成・文字・署名なし・横構図・雪と氷結晶)
// URアイス・メタル「寒冷の銃使い」HP1055こうげき49ぼうぎょ36すばやさ45。
// ひえひえビーム・β型288遠単（30%で凍結、effects表）CTなし、アイスシューター128遠全（各10%で凍結、effects表）CT2。
// アビリティ「氷点」は凍結状態の相手へのクリティカル率大きく上昇＋ターン終了時30%で相手1体を凍結（battle側）。
// 既存にイヴォンヌ／Yvonneのカードなし（照合済み）。species efyvonne。
import { extraFixedCard } from "../card-core";
export const YVONNE_RARITY = { "efyvonne": "legend" };
export const YVONNE_HP = { "efyvonne": 1055 };
const ALIASES = ["イヴォンヌ", "いゔぉんぬ", "いヴォンヌ", "いぶぉんぬ", "いゔおんぬ", "Yvonne", "yvonne", "アークナイツ:エンドフィールドのイヴォンヌ", "イヴォンヌ（アークナイツ:エンドフィールド）", "エンドフィールドのイヴォンヌ", "イヴォンヌ（エンドフィールド）", "あーくないつえんどふぃーるどのいゔぉんぬ", "えんどふぃーるどのいゔぉんぬ"];
export function yvonne20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("イヴォンヌ", {
    epithet: "寒冷の銃使い", classId: "assassin", elementId: "ice", subElementId: "metal",
    hp: 1055, atk: 49, spd: 45, form: "humanoid", species: "efyvonne",
    skin: "#ffe3d6", hair: "#f472b6", primary: "#ffffff", secondary: "#23232e", accent: "#7cc7ff",
    s1: ["ひえひえビーム・β型", 288, "ice"],
    d1: "冷気のビームで相手1体を遠距離から撃つ。30%の確率で相手を凍結状態にする。",
    s2: ["アイスシューター", 128, "ice"],
    d2: "氷の弾丸で敵全体を遠距離から撃つ。それぞれ10%の確率で相手を凍結状態にする。使った後は2ターン使えない。",
    ab: ["氷点", "凍結状態の相手へのクリティカル率が大きく上がる。ターン終了時、30%の確率で相手1体を凍結状態にする。"],
  });
  return { ...c, rarity: "legend", def: 36 };
}
