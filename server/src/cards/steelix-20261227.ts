// @ts-nocheck
// nda-steelix-v2 ハガネール乃木憂助仕様で既存上書き (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図・岩場の背景)
// SSRメタル・グラウンド「鉄へび」HP1015こうげき42ぼうぎょ45すばやさ24。
// アイアンテール262近単・30%で相手ぼうぎょ1段階ダウン、
// すなじごく122近全・各10%ですばやさ1段階ダウン・CT2。
// アビリティ「がんじょう」はHP満タン時に倒れるダメージでもHP1残る・1試合1回（battle側）。
// speciesは既存"steelix"のまま。ハガネールナイト→メガハガネールのメガシンカルート（megaSX／プレビュー）を潰さない。
// メガ側（HP1055・こうげき45・すなのちから1.3倍）より劣る仕様。
import { extraFixedCard } from "../card-core";
export const STEELIX_RARITY = { "steelix": "ultra" };
export const STEELIX_HP = { "steelix": 1015 };
const ALIASES = ["ハガネール", "はがねーる", "Steelix", "steelix", "ポケモンのハガネール", "ハガネール（ポケモン）", "ポケットモンスターのハガネール", "ハガネール（ポケットモンスター）", "ぽけもんのはがねーる"];
export function steelix20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ハガネール", {
    epithet: "鉄へび", classId: "monster", elementId: "metal", subElementId: "earth",
    hp: 1015, atk: 42, spd: 24, form: "serpent", species: "steelix",
    skin: "#b9bec8", hair: "#8f96a3", primary: "#aab0bc", secondary: "#7d838f", accent: "#e23a2e",
    s1: ["アイアンテール", 262, "metal"],
    d1: "鋼鉄の尾で相手1体を近距離から叩く。ヒットした相手のぼうぎょを30%で1段階下げる。",
    s2: ["すなじごく", 122, "earth"],
    d2: "砂の渦で相手全体を近距離から巻き込む。ヒットした相手のすばやさをそれぞれ10%で1段階下げる。使った後は2ターン使えない。",
    ab: ["がんじょう", "HPが満タンの時、倒れるダメージを受けてもHP1で耐える。1試合に1回。"],
  });
  return { ...c, rarity: "ultra", def: 45 };
}
