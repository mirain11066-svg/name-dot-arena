// @ts-nocheck
// nda-shagaru-v2 シャガルマガラ（モンスターハンター）乃木憂助仕様で既存上書き (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図・天空山と紫鱗粉)
// URドラゴン・ホラー「天廻龍」HP1090こうげき50ぼうぎょ39すばやさ44。
// 狂竜ブレス288遠単（30%混乱）、翼脚の叩きつけ128近全（各10%ひるみ）CT2。
// アビリティ「狂竜ウイルス」は状態異常の相手へのクリティカル率上昇＋ターン終了時30%で相手1体を混乱（battle側）。
// 既存species mh2shagaruを維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const SHAGARU_RARITY = { "mh2shagaru": "legend" };
export const SHAGARU_HP = { "mh2shagaru": 1090 };
const ALIASES = ["シャガルマガラ", "しゃがるまがら", "Shagaru Magala", "shagaru magala", "モンスターハンターのシャガルマガラ", "シャガルマガラ（モンスターハンター）", "モンハンのシャガルマガラ", "シャガルマガラ（モンハン）", "もんすたーはんたーのしゃがるまがら"];
export function shagaru20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("シャガルマガラ", {
    epithet: "天廻龍", classId: "monster", elementId: "dragon", subElementId: "horror",
    hp: 1090, atk: 50, spd: 44, form: "dragon", species: "mh2shagaru",
    skin: "#c9a227", hair: "#7b2d8b", primary: "#c9a227", secondary: "#5e35b1", accent: "#b388ff",
    s1: ["狂竜ブレス", 288, "horror"],
    d1: "紫の狂竜ウイルスをまとったブレスを相手1体へ遠距離から放つ。30%の確率で混乱状態にする。",
    s2: ["翼脚の叩きつけ", 128, "dragon"],
    d2: "大きな翼脚を近距離の敵全体へ叩きつける。各敵に10%の確率でひるみ状態にする。使った後は2ターン使えない。",
    ab: ["狂竜ウイルス", "状態異常の相手を攻撃するとき、クリティカル率が上がる。ターン終了時、30%の確率で相手1体を混乱状態にする。"],
  });
  return { ...c, rarity: "legend", def: 39 };
}
