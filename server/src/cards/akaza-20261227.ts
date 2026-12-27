// @ts-nocheck
// nda-akaza-v1 猗窩座乃木憂助仕様 (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図)
// URブレイブ・ダークネス「強者を求める武闘派」HP1090こうげき50ぼうぎょ39すばやさ47。
// 破壊殺・滅式298近単・30%ひるみ・クリティカル率40%、破壊殺・終式・青銀乱残光130近全・各10%ひるみ・CT2。
// アビリティ「術式展開・羅針」はクリティカル率20%常時、攻撃を受けた時30%回避（1ターン1回まで、battle側）。
// 既存species kimetsu029を維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const AKAZA_RARITY = { kimetsu029: "legend" };
export const AKAZA_HP = { kimetsu029: 1090 };
const ALIASES = ["猗窩座", "あかざ", "アカザ", "Akaza", "猗窩座（鬼滅の刃）", "鬼滅の刃の猗窩座", "鬼滅の猗窩座"];
export function akaza20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("猗窩座", {
    epithet: "強者を求める武闘派", classId: "fighter", elementId: "brave", subElementId: "dark",
    hp: 1090, atk: 50, spd: 47, form: "humanoid", species: "kimetsu029",
    skin: "#9db8d6", hair: "#e86a92", primary: "#7a2e4a", secondary: "#ffffff", accent: "#22d3ee",
    s1: ["破壊殺・滅式", 298, "brave"],
    d1: "全身の力を拳に集めて踏み込み、相手1体を近距離から殴る。ヒットした相手を30%でひるみ状態にする。クリティカル率が40%になる。",
    s2: ["破壊殺・終式・青銀乱残光", 130, "dark"],
    d2: "羅針の雪片から無数の拳撃を放ち、敵全体を近距離から攻撃する。各相手を10%でひるみ状態にする。使った後は2ターン使えない。",
    ab: ["術式展開・羅針", "クリティカル率が20%になる。攻撃を受けた時、30%の確率で回避する（1ターンに1回まで）。"],
  });
  return { ...c, rarity: "legend", def: 39 };
}
