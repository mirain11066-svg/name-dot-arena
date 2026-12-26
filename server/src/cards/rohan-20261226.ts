// @ts-nocheck
// nda-rohan-v1 岸辺露伴指定仕様 (2026-12-26, 未來指定・添付参考でドット絵新規生成)
import { extraFixedCard } from "../card-core";
export const ROHAN_RARITY = { rohan: "ultra" };
export const ROHAN_HP = { rohan: 940 };
const ALIASES = ["岸辺露伴", "きしべろはん", "きしべ ろはん", "露伴", "ろはん", "Rohan Kishibe", "Rohan", "岸辺露伴（ジョジョの奇妙な冒険）", "ジョジョの奇妙な冒険の岸辺露伴"];
export function rohan20261226Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("岸辺露伴", {
    epithet: "天才漫画家", classId: "hero", elementId: "psycho", subElementId: "holy",
    hp: 940, atk: 40, spd: 44, form: "humanoid", species: "rohan",
    skin: "#ffe0d0", hair: "#2e9e4f", primary: "#ffffff", secondary: "#f28bb4", accent: "#2bb3d9",
    s1: ["記憶を読み取る", 250, "psycho"],
    d1: "相手の人生を本として開き、弱点を見抜く。ヒットした相手のこうげきを1段階低下させる。",
    s2: ["命令を書き込む", 130, "psycho"],
    d2: "開いたページに絶対の命令を書き込む。ヒットした相手を30%で恐怖にする。使った後は2ターン使えない。",
    ab: ["ヘブンズ・ドアー（天国への扉）", "自分のわざがヒットした相手を30%で封印にする。相手を本に変え、最後に使ったわざのページを閉ざす。"],
  });
  return { ...c, rarity: "ultra" };
}
