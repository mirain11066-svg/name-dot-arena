// @ts-nocheck
// nda-gojo-v2 五条悟（呪術廻戦）乃木憂助仕様で既存上書き (2026-12-29、未來添付参考をあまり変えず最高峰ドット品質で描き直し・文字なし・無量空処を思わせる宇宙的な深淵背景)
// LRサイコ・ホーリー「現代最強の呪術師」HP1180こうげき50ぼうぎょ42すばやさ48。
// 虚式・茈298サイコ遠単（30%で封印、effects表）CT1、領域展開・無量空処140サイコ遠全（各10%で恐怖、effects表）CT2。
// アビリティ「無下限呪術・六眼」は攻撃を受けた時30%でダメージ無効（battle側 rkEvadeChance）。
// 既存五条悟（species jjkgojo、旧仕様）を同キャラ上書き。species維持で所持・絵を引き継ぎ、別カード・候補化しない。
import { extraFixedCard } from "../card-core";
export const GOJO_RARITY = { "jjkgojo": "lr" };
export const GOJO_HP = { "jjkgojo": 1180 };
const ALIASES = ["五条悟", "ごじょうさとる", "五条", "Satoru Gojo", "Gojo Satoru", "呪術廻戦の五条悟", "五条悟（呪術廻戦）", "じゅじゅつかいせんのごじょうさとる", "現代最強の呪術師", "げんだいさいきょうのじゅじゅつし"];
export function gojo20261229Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("五条悟", {
    epithet: "現代最強の呪術師", classId: "mage", elementId: "psycho", subElementId: "light",
    hp: 1180, atk: 50, spd: 48, form: "humanoid", species: "jjkgojo",
    skin: "#f6d7c3", hair: "#f4f6ff", primary: "#17171f", secondary: "#23232e", accent: "#57c8ff",
    s1: ["虚式・茈（きょしき・むらさき）", 298, "psycho"],
    d1: "順転「蒼」と反転「赫」の無限を衝突させ、生成した仮想の質量を押し出して対象を消し飛ばす。ヒットした相手は30%で封印になる。使った後は1ターン使えない。",
    s2: ["領域展開・無量空処（りょういきてんかい・むりょうくうしょ）", 140, "psycho"],
    d2: "対象を無下限の内部へ引き込み、知覚と伝達へ無限回の作業を強制して動きを止める。各相手は10%で恐怖になる。使った後は2ターン使えない。",
    ab: ["無下限呪術・六眼", "攻撃を受けた時、30%でそのダメージを無効にする。無限を現出する不可侵のバリアと、呪力操作を極限まで精密にする六眼で攻撃を届かせない。"],
  });
  return { ...c, rarity: "lr", def: 42 };
}
