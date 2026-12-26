// @ts-nocheck
// nda-josuke-v1 東方仗助指定仕様 (2026-12-26, 未來指定・添付参考でドット絵新規生成)
import { extraFixedCard } from "../card-core";
export const JOSUKE_RARITY = { josuke: "ultra" };
export const JOSUKE_HP = { josuke: 980 };
const ALIASES = ["東方仗助", "ひがしかたじょうすけ", "ひがしかた じょうすけ", "仗助", "じょうすけ", "Josuke Higashikata", "Josuke", "東方仗助（ジョジョの奇妙な冒険）", "ジョジョの奇妙な冒険の東方仗助"];
export function josuke20261226Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("東方仗助", {
    epithet: "杜王町の守護者", classId: "hero", elementId: "brave", subElementId: "holy",
    hp: 980, atk: 44, spd: 45, form: "humanoid", species: "josuke",
    skin: "#ffe0d0", hair: "#1a1a2e", primary: "#1c2340", secondary: "#f4c92f", accent: "#f4c92f",
    s1: ["ドララララッシュ", 90, "brave"],
    d1: "時速300kmの拳の連打を叩き込む。1発ごとにヒットした相手を10%でひるみにする。",
    s2: ["修復", 220, "holy"],
    d2: "壊れた物や負傷した体を、触れて元の形に戻す。自分以外の味方1体のHPを回復し、状態異常を解除する。",
    ab: ["クレイジー・ダイヤモンド", "ターン終了時、自分以外の味方全体のHPを最大HPの5%回復する。自分の傷は直せない。"],
  });
  return { ...c, rarity: "ultra" };
}
