// @ts-nocheck
// nda-tutorial-foes-v1 (2026-12-29 未來指示): チュートリアル敵モンスタービートルR／バーバリアンRを固定カード登録・召喚ヒット。
// チュートリアル敵としての表示はカードから出たモンスターのためレアリティなし（battle側 rarity:"none"、内部強さはR相応）。
import { extraFixedCard } from "../card-core";
export const TUTORIAL_FOES_RARITY = { "monster-beetle": "rare", "barbarian": "rare" };
export const TUTORIAL_FOES_HP = { "monster-beetle": 860, "barbarian": 780 };
const DEFS = [
  { name: "モンスタービートル", aliases: ["モンスタービートル", "もんすたーびーとる"], rarity: "rare", def: 38,
    cfg: { epithet: "森の重甲虫", classId: "monster", elementId: "earth", subElementId: "leaf", hp: 860, atk: 36, spd: 26, form: "beast", species: "monster-beetle",
      skin: "#2e4a2a", hair: "#16281a", primary: "#2e4a2a", secondary: "#16281a", accent: "#e2483a",
      s1: ["角突進", 230, "brave"], d1: "立派な一本角で相手1体に近距離からまっすぐ突進する。",
      s2: ["甲殻震動", 130, "earth"], d2: "甲殻を震わせて地面を揺らし、相手全体に遠距離から攻撃する。20%の確率でひるみ状態にする。使った後は1ターン使えない。",
      ab: ["硬い甲殻", "受けるダメージが15%軽減される。"] } },
  { name: "バーバリアン", aliases: ["バーバリアン", "ばーばりあん"], rarity: "rare", def: 30,
    cfg: { epithet: "荒野の戦士", classId: "human", elementId: "brave", subElementId: "earth", hp: 780, atk: 40, spd: 34, form: "human", species: "barbarian",
      skin: "#e8b08a", hair: "#6b3a1f", primary: "#7a4a26", secondary: "#4a2c14", accent: "#c9c9c9",
      s1: ["大斧振り下ろし", 240, "brave"], d1: "大きな斧を相手1体に近距離から力任せに振り下ろす。",
      s2: ["雄叫び", 0, "brave"], d2: "荒野に響く雄叫びで相手全体のこうげきを1段階下げる。使った後は1ターン使えない。",
      ab: ["荒野の血", "HPが半分以下になると、与えるダメージが15%上がる。"] } },
];
export function tutorialFoes20261229Card(name) {
  const d = DEFS.find((x) => x.aliases.includes(name));
  if (!d) return null;
  const c = extraFixedCard(d.name, d.cfg);
  return { ...c, rarity: d.rarity, def: d.def };
}
