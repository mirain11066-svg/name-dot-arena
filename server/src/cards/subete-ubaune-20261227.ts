// @ts-nocheck
// nda-subete-ubaune-v1 スベテ・ウバウネ乃木憂助仕様で新規追加 (2026-12-27、添付参考でドット絵新規生成・文字なし・横構図・夕陽ヶ丘工場と瘴気)
// LRダークネス・ホラー「すべてを奪う怨念」HP1250こうげき50ぼうぎょ42すばやさ32。
// タマシイスイトルネ298遠単・与ダメ30%HP回復・30%恐怖、スベテホロビルネ140遠全・各10%恐怖・CT5。
// アビリティ「ナニカウバウネ」はターン終了時30%で相手1体のこうげき・ぼうぎょ・すばやさどれか1つを1段階下げ自分の同じ能力を1段階上げる（battle側subeteUbauneSteal）。
import { extraFixedCard } from "../card-core";
export const SUBETE_UBAUNE_RARITY = { "subete-ubaune": "lr" };
export const SUBETE_UBAUNE_HP = { "subete-ubaune": 1250 };
const ALIASES = ["スベテ・ウバウネ", "すべて・うばうね", "スベテウバウネ", "すべてうばうね", "妖怪ウォッチのスベテ・ウバウネ", "スベテ・ウバウネ（妖怪ウォッチ）", "妖怪ウォッチバスターズのスベテ・ウバウネ", "スベテ・ウバウネ（妖怪ウォッチバスターズ）", "ようかいウォッチのすべて・うばうね"];
export function subeteUbaune20261227Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("スベテ・ウバウネ", {
    epithet: "すべてを奪う怨念", classId: "monster", elementId: "dark", subElementId: "horror",
    hp: 1250, atk: 50, spd: 32, form: "beast", species: "subete-ubaune",
    skin: "#f2eef2", hair: "#8e44ad", primary: "#2b2135", secondary: "#b07cc6", accent: "#e53935",
    s1: ["タマシイスイトルネ", 298, "dark"],
    d1: "相手1体の魂を遠距離から吸い取る。与えたダメージの30%だけ自分のHPが回復し、30%の確率で恐怖状態にする。",
    s2: ["スベテホロビルネ", 140, "horror"],
    d2: "怨念を敵全体へ遠距離から放つ。各10%の確率で恐怖状態にする。使った後は5ターン使えない。",
    ab: ["ナニカウバウネ", "ターン終了時、30%の確率で相手1体のこうげき・ぼうぎょ・すばやさのどれか1つを1段階下げ、自分の同じ能力を1段階上げる。"],
  });
  return { ...c, rarity: "lr", def: 42 };
}
