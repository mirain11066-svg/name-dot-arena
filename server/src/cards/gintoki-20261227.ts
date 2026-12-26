// @ts-nocheck
// nda-gintoki-v1 坂田銀時乃木憂助仕様 (2026-12-27、添付参考でドット絵新規生成・署名文字なし)
// URブレイブ・ノーン「白夜叉」HP1075こうげき50ぼうぎょ40すばやさ44。
// 洞爺湖の一閃296近単・30%ひるみ・クリティカル率30%、糖分補給威力-・味方全体HP12%回復＋状態異常1つ治す＋こうげき1段階上昇CT4。
// アビリティ「護るべきもの」はHP半分以下で1回こうげき・すばやさ1段階上昇＋クリティカル率上昇、味方が攻撃を受けた時30%で反撃（battle側）。
// 既存species gtgintokiを維持し、旧定義（HP190等）より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const GINTOKI_RARITY = { gtgintoki: "legend" };
export const GINTOKI_HP = { gtgintoki: 1075 };
const ALIASES = ["坂田銀時", "さかたぎんとき", "銀時", "ぎんとき", "銀さん", "ぎんさん", "Gintoki Sakata", "Gintoki", "坂田銀時（銀魂）", "銀魂の坂田銀時"];
export function gintoki20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("坂田銀時", {
    epithet: "白夜叉", classId: "hero", elementId: "brave", subElementId: "normal",
    hp: 1075, atk: 50, spd: 44, form: "humanoid", species: "gtgintoki",
    skin: "#ffe0d0", hair: "#e8e4da", primary: "#23283d", secondary: "#ffffff", accent: "#3a6ea5",
    s1: ["洞爺湖の一閃", 296, "brave"],
    d1: "洞爺湖の木刀で相手1体を近距離から斬る。ヒットした相手を30%でひるみ状態にする。クリティカル率が30%になる。",
    s2: ["糖分補給", 0, "normal"],
    d2: "甘いもので味方全体を元気にする全体回復。味方全体のHPを最大HPの12%回復し、状態異常を1つ治し、こうげきが1段階上がる。使った後は4ターン使えない。",
    ab: ["護るべきもの", "HPが半分以下になると1回だけ、こうげきとすばやさが1段階上がり、クリティカル率が上がる。味方が攻撃を受けた時、30%の確率で攻撃した相手に反撃する。"],
  });
  return { ...c, rarity: "legend", def: 40 };
}
