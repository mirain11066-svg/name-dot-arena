// @ts-nocheck
// nda-jane-doe-v2 ジェーン・ドゥ（ゼンゼロ）乃木憂助仕様で既存上書き (2026-12-28、添付参考でドット絵新規生成・文字なし・横構図・新エリー都の路地とネオン)
// SSRブレイブ・ダークネス「潜入捜査官」HP1005こうげき44ぼうぎょ35すばやさ47。
// 刃の舞踏272近単（30%でひるみ、effects表）CTなし、終幕のカーテンコール128近全（各10%で混乱、effects表）CT2。
// アビリティ「洞察」は状態異常の相手へクリティカル率上昇＋攻撃された時30%回避（1ターン1回、battle側）。
// 既存species zzjaneを維持し、旧定義より先に解決して所持済みも寄せる。
import { extraFixedCard } from "../card-core";
export const JANE_DOE_RARITY = { "zzjane": "ultra", "zzjane-ex": "ultra" }; // nda-ex-evolve-v1 レアリティ不変
export const JANE_DOE_HP = { "zzjane": 1005, "zzjane-ex": 1045 }; // nda-ex-jane-formal-v1 EX正式HP1045
const ALIASES = ["ジェーン・ドゥ", "じぇーん・どぅ", "ジェーンドゥ", "じぇーんどぅ", "Jane Doe", "jane doe", "ゼンゼロのジェーン・ドゥ", "ジェーン・ドゥ（ゼンゼロ）", "ぜんぜろのじぇーん・どぅ"];
export function janeDoe20261228Card(name) {
  if (!ALIASES.includes(name)) return null;
  const c = extraFixedCard("ジェーン・ドゥ", {
    epithet: "潜入捜査官", classId: "assassin", elementId: "brave", subElementId: "dark",
    hp: 1005, atk: 44, spd: 47, form: "humanoid", species: "zzjane",
    skin: "#ffe0d0", hair: "#2c3e4a", primary: "#3d6b6b", secondary: "#23232e", accent: "#d92b3a",
    s1: ["刃の舞踏", 272, "brave"],
    d1: "刃を舞うように振るって相手1体へ近距離から斬りかかる。30%の確率で相手をひるみ状態にする。",
    s2: ["終幕のカーテンコール", 128, "dark"],
    d2: "終幕のカーテンコールで敵全体へ近距離から斬り込む。それぞれ10%の確率で相手を混乱状態にする。",
    ab: ["洞察", "状態異常の相手へのクリティカル率が上がる。攻撃された時、30%の確率で回避する（1ターンに1回まで）。"],
  });
  return { ...c, rarity: "ultra", def: 35 };
}

// nda-ex-evolve-v1 (2026-12-29 未來指示「EX化可能なカード追加。
// まずはジェーン・ドゥから。イラストは生成せずそのまま」
// 「レアリティは変わらんように」): EX化後の姿。レアリティは
// EX化前と同じSSR（サーバー側で所持行のrarityを維持）。
// nda-ex-jane-formal-v1 (2026-12-29 乃木憂助正式仕様): 二つ名
// 「パッションの舞踏者」ブレイブ・ダークネス HP1045 こうげき48
// ぼうぎょ38 すばやさ50。アビリティ「パッション」は攻撃ヒット時
// 30%でこうげき・すばやさ1段階上昇（battle側 janeExPassion）。
// サルコウジャンプ288ブレイブ近単30%ひるみCTなし、
// ファイナルカーテン140ダークネス遠全各10%混乱CT2。
export function janeDoeExCard() {
  const c = extraFixedCard("ジェーン・ドゥ", {
    epithet: "パッションの舞踏者", classId: "assassin", elementId: "brave", subElementId: "dark",
    hp: 1045, atk: 48, spd: 50, form: "humanoid", species: "zzjane-ex",
    skin: "#ffe0d0", hair: "#1c1c26", primary: "#3d6b6b", secondary: "#23232e", accent: "#d92b3a",
    s1: ["サルコウジャンプ", 288, "brave"],
    d1: "サルコウジャンプで相手1体へ近距離から跳びかかる。30%の確率で相手をひるみ状態にする。",
    s2: ["ファイナルカーテン", 140, "dark"],
    d2: "ファイナルカーテンで敵全体へ遠距離から斬り込み、それぞれ10%の確率で混乱状態にする。使った後は2ターン使えない。",
    ab: ["パッション", "自分の攻撃がヒットした時、30%の確率で自分のこうげきとすばやさが1段階上がる。"],
  });
  return { ...c, rarity: "ultra", def: 38 };
}
