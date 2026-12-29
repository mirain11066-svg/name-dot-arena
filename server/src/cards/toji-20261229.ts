// @ts-nocheck
// nda-toji-v2 伏黒甚爾（呪術廻戦）乃木憂助仕様で既存上書き (2026-12-29、未來添付参考をあまり変えず最高峰ドット品質で描き直し・文字なし・高専の森と石段、紫の格納呪霊を肩に巻き白いズボンで低く構えて突進)
// URブレイブ・ダークネス「術師殺し」HP1085こうげき50ぼうぎょ40すばやさ49。
// 釈魂刀292ブレイブ近単（30%でひるみ、effects表）CTなし、天逆鉾・万里ノ鎖140ダークネス遠全（各10%で封印、effects表）CT2。
// アビリティ「天与呪縛・フィジカルギフテッド」はターン開始時30%でこうげき・すばやさ1段階上昇（battle側 beginRound）。
// 既存伏黒甚爾（species jjktoji、旧仕様）を同キャラ上書き。species jjktoji維持で所持・絵を引き継ぐ。ガチャカットイン「五条悟は俺が殺した。」はApp側。
import { extraFixedCard } from "../card-core";
export const TOJI_RARITY = { "jjktoji": "legend" };
export const TOJI_HP = { "jjktoji": 1085 };
const ALIASES = ["伏黒甚爾", "ふしぐろとうじ", "甚爾", "とうじ", "禪院甚爾", "ぜんいんとうじ", "呪術廻戦の伏黒甚爾", "伏黒甚爾（呪術廻戦）", "じゅじゅつかいせんのふしぐろとうじ", "術師殺し", "じゅつしごろし", "Toji Fushiguro", "Fushiguro Toji"];
export function toji20261229Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("伏黒甚爾", {
    epithet: "術師殺し", classId: "swordsman", elementId: "brave", subElementId: "dark",
    hp: 1085, atk: 50, spd: 49, form: "humanoid", species: "jjktoji",
    skin: "#f2c79b", hair: "#14141c", primary: "#2a2f3a", secondary: "#5b4a72", accent: "#e8e4da",
    s1: ["釈魂刀（しゃくこんとう）", 292, "brave"],
    d1: "あらゆる物の硬度を無視して魂を切り裂く刀で斬りつける。ヒットした相手は30%でひるみになる。",
    s2: ["天逆鉾・万里ノ鎖（あまのさかほこ・ばんりのくさり）", 140, "dark"],
    d2: "際限なく伸びる鎖に天逆鉾を繋ぎ、発動中の術式を強制解除しながら薙ぎ払う。各相手は10%で封印になる。使った後は2ターン使えない。",
    ab: ["天与呪縛・フィジカルギフテッド", "ターン開始時、30%で自分のこうげきとすばやさが1段階上がる。呪力ゼロの代償に得た規格外の肉体と五感で、術師の動きを先読みする。"],
  });
  return { ...c, rarity: "legend", def: 40 };
}
