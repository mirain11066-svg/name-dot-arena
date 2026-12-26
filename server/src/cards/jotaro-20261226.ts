// @ts-nocheck
// nda-jotaro-v1 空条承太郎指定仕様 (2026-12-26, 未來指定・添付参考でドット絵新規生成)
// 変身前SSRブレイブ・サイコ「無敵のスタンド使い」HP1000こうげき45ぼうぎょ27すばやさ45、
// スタープラチナでHP50%以下に変身（1試合1回・HP残り引き継ぎ）。
// 変身後URブレイブ・サイコ「時を止める者」こうげき48ぼうぎょ28すばやさ47、
// 時を止めるで変身時に相手全体ひるみ。オラオララッシュ90/95×3近単1発ごと10%ひるみ、
// スターフィンガー270/280近単CT1・30%クリティカル。
import { extraFixedCard } from "../card-core";
export const JOTARO_RARITY = { jotaro: "ultra", "jotaro-world": "legend" };
export const JOTARO_HP = { jotaro: 1000, "jotaro-world": 1000 };
const ALIASES = ["空条承太郎", "くうじょうじょうたろう", "くうじょう じょうたろう", "承太郎", "じょうたろう", "ジョータロ", "Jotaro Kujo", "Jotaro", "空条承太郎（ジョジョの奇妙な冒険）", "ジョジョの奇妙な冒険の空条承太郎", "空条承太郎（ジョジョ）", "スタープラチナ", "ジョジョ3部", "くうじょう"];
const WORLD_ALIASES = ["空条承太郎（スタープラチナ・ザ・ワールド）", "空条承太郎(スタープラチナ・ザ・ワールド)", "スタープラチナ・ザ・ワールド", "くうじょうじょうたろう（すたーぷらちな・ざ・わーるど）", "Jotaro Kujo (Star Platinum: The World)"];
export function jotaro20261226Card(name) {
  if (WORLD_ALIASES.includes(name)) {
    const c = extraFixedCard("空条承太郎（スタープラチナ・ザ・ワールド）", {
      epithet: "時を止める者", classId: "hero", elementId: "brave", subElementId: "psycho",
      hp: 1000, atk: 48, spd: 47, form: "humanoid", species: "jotaro-world",
      skin: "#f2c79b", hair: "#14161a", primary: "#ffffff", secondary: "#8a6fd6", accent: "#f4c92f",
      s1: ["オラオララッシュ", 95, "brave"],
      d1: "時を止めた世界で、スタープラチナの拳を高速で連打する。1発ごとにヒットした相手を10%でひるみにする。",
      s2: ["スターフィンガー", 280, "brave"],
      d2: "スタープラチナの指を伸ばして相手を貫く。30%でクリティカルになる。使った後は1ターン使えない。",
      ab: ["時を止める", "変身した時、相手全体をひるみにする。"],
    });
    return { ...c, rarity: "legend" };
  }
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("空条承太郎", {
    epithet: "無敵のスタンド使い", classId: "hero", elementId: "brave", subElementId: "psycho",
    hp: 1000, atk: 45, spd: 45, form: "humanoid", species: "jotaro",
    skin: "#f2c79b", hair: "#14161a", primary: "#23232b", secondary: "#7a1f2b", accent: "#f4c92f",
    s1: ["オラオララッシュ", 90, "brave"],
    d1: "スタープラチナの拳を高速で連打する。1発ごとにヒットした相手を10%でひるみにする。",
    s2: ["スターフィンガー", 270, "brave"],
    d2: "スタープラチナの指を伸ばして相手を貫く。30%でクリティカルになる。使った後は1ターン使えない。",
    ab: ["スタープラチナ", "HPが50%以下になると、空条承太郎（スタープラチナ・ザ・ワールド）に変身する。1試合に1回だけ。"],
  });
  return { ...c, rarity: "ultra" };
}
