// @ts-nocheck
// nda-six-20261219f: player photo cards 2026-12-19
// ツンデツンデ / ズガドーン (新規・仮仕様) / メガオーダイル (既存メガ形態仕様で単体召喚可)
// ラウドボーン / カミツルギ / ジヘッド は既存仕様維持・絵差し替えのみ (ひらがな別名だけ追加)
import type { GeneratedCard } from "../card-core";
import { skeledirgeCard } from "./fixed-cards";
import { kartanaCard } from "./pokemon-33";
import { zweilousCard } from "./pokemon-19";
function base(o): GeneratedCard {
  const appearance = { form: "beast", skin: "#8a8f98", hairStyle: 0, hair: "#2a2a2a",
    primary: "#8a8f98", secondary: "#5a5f68", accent: "#57d8e8",
    headgear: "none", weapon: "none", back: "none", eye: "#57d8e8", ...o.appearance };
  return { classId: "monster", intel: 36, def: 36,
    scene: { bgTop: "#2a2f3a", bgBottom: "#0d1016", pattern: "rays", effect: "sparkles", effectColor: "#c7d0e0" },
    ...o, appearance };
}
// ツンデツンデ いしがきポケモン メタル・グラウンド (仮仕様)
export const STAKATAKA_NAMES = ["ツンデツンデ", "つんでつんで", "Stakataka", "ツンデツンデ（ポケモン）"];
export function stakatakaCard(): GeneratedCard {
  return base({ name: "ツンデツンデ", epithet: "いしがきポケモン", elementId: "metal", subElementId: "earth",
    rarity: "ultra", hp: 1060, atk: 44, spd: 18,
    skill1Name: "ジャイロボール", skill1Power: 260, skill1Element: "metal",
    skill1Desc: "石の体を回転させて敵1体に近距離からぶつかる。30%の確率ですくみを付与する。",
    skill2Name: "じしん", skill2Power: 140, skill2Element: "earth",
    skill2Desc: "大地を揺らして近距離の相手全員を打つ。30%の確率で相手のすばやさが1段階低下する。使用後は2ターン休む。",
    abilityName: "ビーストブースト", abilityDesc: "このカードで敵を倒すと、こうげきが1段階アップする。",
    appearance: { species: "stakataka", primary: "#8a8f98", secondary: "#5a5f68", accent: "#57d8e8" },
    scene: { bgTop: "#2a2f3a", bgBottom: "#0d1016", pattern: "grid", effect: "motes", effectColor: "#57d8e8" } });
}
// ズガドーン はなびポケモン ファイア・ホラー (仮仕様)
export const BLACEPHALON_NAMES = ["ズガドーン", "ずがどーん", "Blacephalon", "ズガドーン（ポケモン）"];
export function blacephalonCard(): GeneratedCard {
  return base({ name: "ズガドーン", epithet: "はなびポケモン", elementId: "fire", subElementId: "horror",
    rarity: "ultra", hp: 900, atk: 48, spd: 42,
    skill1Name: "ビックリヘッド", skill1Power: 280, skill1Element: "fire",
    skill1Desc: "自分の頭を爆発させて敵1体を遠距離から打つ。使用後、自分のHPが最大HPの1/4減る。使用後は1ターン休む。",
    skill2Name: "シャドーボール", skill2Power: 130, skill2Element: "horror",
    skill2Desc: "影の球を遠距離の相手全員へ放つ。30%の確率で恐怖を付与する。使用後は2ターン休む。",
    abilityName: "ビーストブースト", abilityDesc: "このカードで敵を倒すと、すばやさが1段階アップする。",
    appearance: { species: "blacephalon", form: "humanoid", primary: "#f6f0e0", secondary: "#e86ab0", accent: "#57d8e8", hair: "#f6f0e0" },
    scene: { bgTop: "#3a0d2a", bgBottom: "#14040f", pattern: "rays", effect: "sparkles", effectColor: "#f0a03a" } });
}
// メガオーダイル あごポケモン ウォータ・ドラゴン
// 既存のメガシンカ形態 (client/src/game.ts megaFeraligatrFighter) と同じ仕様で単体召喚可。
export const MEGAFERALIGATR_NAMES = ["メガオーダイル", "めがおーだいる", "Mega Feraligatr", "メガオーダイル（ポケモン）"];
export function megaFeraligatrCard(): GeneratedCard {
  return base({ name: "メガオーダイル", epithet: "あごポケモン", elementId: "water", subElementId: "dragon",
    rarity: "legend", hp: 1055, atk: 50, spd: 40,
    skill1Name: "アクアジェット", skill1Power: 150, skill1Element: "water",
    skill1Desc: "水をまとって敵1体に突進する近距離攻撃。先制で使える。",
    skill2Name: "とっしん", skill2Power: 220, skill2Element: "brave",
    skill2Desc: "敵1体に突進する近距離攻撃。使用後、反動で自分のHPが最大HPの1/8減る。",
    abilityName: "ドラゴンスキン", abilityDesc: "ノーンタイプのわざがドラゴンタイプになる。さらに、そのわざの威力が1.2倍になる。",
    appearance: { species: "megaferaligatr", primary: "#2a7ab8", secondary: "#c43a4a", accent: "#f6cf2e", hair: "#c43a4a" },
    scene: { bgTop: "#123a5a", bgBottom: "#06182a", pattern: "rays", effect: "sparkles", effectColor: "#57b8e8" } });
}
// 既存3枚のひらがな別名 (仕様は既存のまま、名前は正規名で返す)
export const SKELEDIRGE_HIRA_NAMES = ["らうどぼーん"];
export const KARTANA_HIRA_NAMES = ["かみつるぎ"];
export const ZWEILOUS_HIRA_NAMES = ["じへっど"];
export function fixed20261219fCard(name: string): GeneratedCard | null {
  if (STAKATAKA_NAMES.includes(name)) return stakatakaCard();
  if (BLACEPHALON_NAMES.includes(name)) return blacephalonCard();
  if (MEGAFERALIGATR_NAMES.includes(name)) return megaFeraligatrCard();
  if (SKELEDIRGE_HIRA_NAMES.includes(name)) return skeledirgeCard("ラウドボーン");
  if (KARTANA_HIRA_NAMES.includes(name)) return kartanaCard("カミツルギ");
  if (ZWEILOUS_HIRA_NAMES.includes(name)) return zweilousCard("ジヘッド");
  return null;
}
