// @ts-nocheck
// nda-all-20261219c: player specs 2026-12-19
// USAピョン3形態 / クラピカ+絶対時間 / ウヴォーギン exact.
import type { GeneratedCard } from "../card-core";
function base(o): GeneratedCard {
  const appearance = { form: "humanoid", skin: "#f0c8a0", hairStyle: 0, hair: "#2a2a2a",
    primary: "#f6cf2e", secondary: "#26a6a0", accent: "#e2546a",
    headgear: "none", weapon: "none", back: "none", eye: "#20242e", ...o.appearance };
  return { classId: "monster", intel: 36, def: 36,
    scene: { bgTop: "#123f2a", bgBottom: "#071a10", pattern: "rays", effect: "sparkles", effectColor: "#7be495" },
    ...o, appearance };
}
// USAピョン: バトル指定はブレイブ統一
export const USAPYON2026_NAMES = ["USAピョン", "USAピョン（妖怪ウォッチ）", "妖怪ウォッチのUSAピョン", "うさぴょん", "Usapyon"];
export function usapyonCard(): GeneratedCard {
  return base({ name: "USAピョン", epithet: "メリケン妖怪", elementId: "brave", subElementId: null,
    rarity: "sr", hp: 880, atk: 34, spd: 40,
    skill1Name: "ショット", skill1Power: 230, skill1Element: "brave",
    skill1Desc: "ラビットショットで敵1体を遠距離から撃つ。30%の確率で興奮を付与する。",
    skill2Name: "あられの術（あられのじゅつ）", skill2Power: 120, skill2Element: "ice",
    skill2Desc: "あられを降らせ遠距離の相手全員を打つ。30%の確率で相手のすばやさが1段階低下する。使用後は1ターン休む。",
    abilityName: "ベイダーモード", abilityDesc: "自身のHPが50%以下になった時、ベイダーモードに変身する。",
    appearance: { species: "usapyon2026", primary: "#f6cf2e", secondary: "#7fd4e8" } });
}
export const USAPYON_VADER_NAMES = ["USAピョン（ベイダーモード）", "ベイダーモードのUSAピョン", "うさぴょん（べいだーもーど）"];
export function usapyonVaderCard(): GeneratedCard {
  return base({ name: "USAピョン（ベイダーモード）", epithet: "メリケン妖怪", elementId: "brave", subElementId: "dark",
    rarity: "ultra", hp: 920, atk: 42, spd: 44,
    skill1Name: "ラビットショット", skill1Power: 260, skill1Element: "dark",
    skill1Desc: "赤いビームを敵1体へ遠距離から乱射する。30%の確率で恐怖を付与する。",
    skill2Name: "極太USAビーム（ごくぶとUSAビーム）", skill2Power: 140, skill2Element: "brave",
    skill2Desc: "極太ビームで遠距離の相手全員をなぎ払う。30%の確率でやけどを付与する。使用後は2ターン休む。",
    abilityName: "怒り", abilityDesc: "自身の与ダメが20%アップする。アイテム「エンペラーチップ」を使うとエンペラーモードに変身する。",
    appearance: { species: "usapyon-vader", primary: "#f6cf2e", secondary: "#20242e", eye: "#e23a3a" } });
}
export const USAPYON_EMPEROR_NAMES = ["USAピョン（エンペラーモード）", "エンペラーモードのUSAピョン", "うさぴょん（えんぺらーもーど）"];
export function usapyonEmperorCard(): GeneratedCard {
  return base({ name: "USAピョン（エンペラーモード）", epithet: "メリケン妖怪", elementId: "brave", subElementId: "dark",
    rarity: "legend", hp: 1000, atk: 48, spd: 48,
    skill1Name: "ラビットショット", skill1Power: 280, skill1Element: "dark",
    skill1Desc: "ピンクのビームを敵1体へ遠距離から高速で乱射する。30%の確率で恐怖を付与する。使用後は1ターン休む。",
    skill2Name: "インペリアルビーム", skill2Power: 150, skill2Element: "brave",
    skill2Desc: "絶大な威力のビームで遠距離の相手全員をなぎ払う。30%の確率でやけどを付与する。使用後は2ターン休む。",
    abilityName: "エンペラーモード", abilityDesc: "自身の与ダメが30%アップし、被ダメが10%ダウンする。",
    appearance: { species: "usapyon-emperor", primary: "#f6a8c8", secondary: "#5a2a6a", eye: "#ff5a8a" } });
}
export const KURAPIKA2026_NAMES = ["クラピカ", "クラピカ（HUNTER×HUNTER）", "HUNTER×HUNTERのクラピカ", "くらぴか", "Kurapika"];
export function kurapikaCard(): GeneratedCard {
  return base({ name: "クラピカ", epithet: "クルタ族の生き残り", elementId: "metal", subElementId: null,
    rarity: "ultra", hp: 940, atk: 40, spd: 42,
    skill1Name: "導く薬指の鎖（ダウジングチェーン）", skill1Power: 240, skill1Element: "metal",
    skill1Desc: "球の鎖で敵1体を遠距離から打つ。30%の確率で幻を付与する。",
    skill2Name: "癒す親指の鎖（ホーリーチェーン）", skill2Power: 200, skill2Element: "light",
    skill2Desc: "鎖で傷を癒す単体回復。味方1人のHPを200回復する。",
    abilityName: "緋の眼（ひのめ）", abilityDesc: "自身のHPが50%以下になった時、絶対時間に変身する。",
    appearance: { species: "kurapika2026", primary: "#2a4a8a", secondary: "#f6f0e0", hair: "#f6d92e", eye: "#2a3a5a" } });
}
export const KURAPIKA_EMPEROR_NAMES = ["クラピカ（絶対時間）", "絶対時間のクラピカ", "くらぴか（ぜったいじかん）", "エンペラータイムのクラピカ"];
export function kurapikaEmperorCard(): GeneratedCard {
  return base({ name: "クラピカ（絶対時間）", epithet: "クルタ族の生き残り", elementId: "metal", subElementId: "dark",
    rarity: "legend", hp: 980, atk: 46, spd: 46,
    skill1Name: "束縛する中指の鎖（チェーンジェイル）", skill1Power: 280, skill1Element: "metal",
    skill1Desc: "鎖で敵1体を遠距離から拘束し、絶状態にする。30%の確率で拘束を付与する。使用後は1ターン休む。",
    skill2Name: "律する小指の鎖（ジャッジメントチェーン）", skill2Power: 270, skill2Element: "metal",
    skill2Desc: "短剣の鎖を敵1体の心臓へ近距離から刺す。30%の確率で封印を付与する。使用後は1ターン休む。",
    abilityName: "絶対時間（エンペラータイム）", abilityDesc: "自身の与ダメが20%アップする。ターン終了時、自身のHPが5%減る。",
    appearance: { species: "kurapika-emperor", primary: "#e8e0d0", secondary: "#8a2a3a", hair: "#f6d92e", eye: "#e23a3a" } });
}
export const UVOGIN2026_NAMES = ["ウヴォーギン", "ウヴォーギン（HUNTER×HUNTER）", "HUNTER×HUNTERのウヴォーギン", "うゔぉーぎん", "Uvogin"];
export function uvoginCard(): GeneratedCard {
  return base({ name: "ウヴォーギン", epithet: "幻影旅団No.11", elementId: "brave", subElementId: null,
    rarity: "ultra", hp: 1050, atk: 45, spd: 30,
    skill1Name: "超破壊拳（ビッグバンインパクト）", skill1Power: 280, skill1Element: "brave",
    skill1Desc: "オーラを込めた右ストレートを敵1体へ近距離から放つ。30%の確率ですくみを付与する。使用後は1ターン休む。",
    skill2Name: "破岩弾（はがんだん）", skill2Power: 130, skill2Element: "earth",
    skill2Desc: "岩盤を砕き、破片を遠距離の相手全員へ飛ばす。30%の確率で相手のすばやさが1段階低下する。使用後は1ターン休む。",
    abilityName: "強化系（きょうかけい）", abilityDesc: "自身の被ダメが20%ダウンする。",
    appearance: { species: "uvogin2026", form: "beast", primary: "#5a4a3a", secondary: "#8a8a9a", hair: "#b8b8c8" } });
}
export const RAZOR2026_NAMES = ["レイザー", "レイザー（HUNTER×HUNTER）", "HUNTER×HUNTERのレイザー", "ハンターハンターのレイザー", "れいざー", "Razor"];
export function razor2026Card(): GeneratedCard {
  return base({ name: "レイザー", epithet: "ゲームマスター", elementId: "brave", subElementId: null,
    rarity: "ultra", hp: 1020, atk: 44, spd: 36,
    skill1Name: "オーラ球（オーラきゅう）", skill1Power: 280, skill1Element: "normal",
    skill1Desc: "オーラの球を敵1体へ遠距離から投げつける。30%の確率ですくみを付与する。使用後は1ターン休む。",
    skill2Name: "ドッジボール", skill2Power: 140, skill2Element: "brave",
    skill2Desc: "念を込めたボールを遠距離の相手全員へ投げる。30%の確率で相手のこうげきが1段階低下する。使用後は2ターン休む。",
    abilityName: "14人の悪魔（じゅうよにんのあくま）", abilityDesc: "攻撃が命中した時、30%の確率で威力100の追撃を行う。",
    appearance: { species: "razor2026", primary: "#f0ead8", secondary: "#8a1a2a", hair: "#3a2a5a" } });
}
export const CONAN2026_NAMES = ["江戸川コナン", "コナン", "江戸川コナン（名探偵コナン）", "名探偵コナンの江戸川コナン", "えどがわこなん", "こなん", "Edogawa Conan", "Conan Edogawa"]; // nda-conan-v1
export function conan2026Card(): GeneratedCard {
  return base({ name: "江戸川コナン", epithet: "真実はいつもひとつ", elementId: "faker", subElementId: null,
    rarity: "sr", hp: 860, atk: 32, spd: 44,
    skill1Name: "キック力増強シューズ（キックりょくぞうきょうシューズ）", skill1Power: 240, skill1Element: "thunder",
    skill1Desc: "巨大サッカーボールを敵1体へ遠距離から蹴り飛ばす。30%の確率ですくみを付与する。",
    skill2Name: "腕時計型麻酔銃（うでどけいがたますいじゅう）", skill2Power: 0, skill2Element: "normal",
    skill2Desc: "敵1体へ遠距離から麻酔針を撃ち、ねむけを付与する。使用後は1ターン休む。",
    abilityName: "推理（すいり）", abilityDesc: "ターン終了時、相手全体の能力上昇を解除する。",
    appearance: { species: "conan2026", primary: "#26355e", secondary: "#d92b3a", hair: "#4a2c1a", eye: "#2a6ad9" } });
}
export const GAWAIN2026_NAMES = ["ガウェイン（黙示録の四騎士）", "黙示録の四騎士のガウェイン", "ガウェイン（七つの大罪）", "七つの大罪のガウェイン", "がうぇいん（もくしろくのよんきし）", "がうぇいん（ななつのたいざい）", "Gawain (Four Knights of the Apocalypse)"]; // nda-gawain-v2 作品表記は黙示録の四騎士（未來指定）
export function gawain2026Card(): GeneratedCard {
  return base({ name: "ガウェイン（黙示録の四騎士）", epithet: "太陽の騎士", elementId: "flame", subElementId: "light",
    rarity: "legend", hp: 1020, atk: 46, spd: 40,
    skill1Name: "ルースレス・バイオレンス", skill1Power: 280, skill1Element: "flame",
    skill1Desc: "太陽の魔力を込めた一撃を敵1体へ近距離から叩き込む。30%の確率でやけどを付与する。使用後は1ターン休む。",
    skill2Name: "炸裂する太陽（サンシャインバースト）", skill2Power: 150, skill2Element: "flame",
    skill2Desc: "太陽の魔力を遠距離の相手全員へ放つ。30%の確率でやけどを付与する。使用後は2ターン休む。",
    abilityName: "金色の魔力（こんじきのまりょく）", abilityDesc: "ターン終了時、自身のこうげきが1段階アップする（最大3段階）。",
    appearance: { species: "gawain2026", primary: "#2e6b34", secondary: "#e8e4f4", hair: "#1d3a8a", eye: "#2a6ad9" } });
}

export const SHINICHI2026_NAMES = ["工藤新一", "工藤新一（くどうしんいち）", "工藤新一（名探偵コナン）", "名探偵コナンの工藤新一", "くどうしんいち", "Shinichi Kudo", "Kudo Shinichi"]; // nda-shinichi-v1
export function shinichi2026Card(): GeneratedCard {
  return base({ name: "工藤新一", epithet: "平成のホームズ", elementId: "faker", subElementId: null,
    rarity: "ultra", hp: 920, atk: 38, spd: 42,
    skill1Name: "サッカーシュート", skill1Power: 260, skill1Element: "normal",
    skill1Desc: "サッカーボールを敵1体へ遠距離から蹴り飛ばす。30%の確率でクリティカルとなる。",
    skill2Name: "推理披露（すいりひろう）", skill2Power: 0, skill2Element: "faker",
    skill2Desc: "推理を披露し、遠距離の相手全員へ30%の確率で恐怖を付与する。使用後は1ターン休む。",
    abilityName: "推理（すいり）", abilityDesc: "ターン終了時、相手全体の能力上昇を解除し、こうげきを1段階低下させる。",
    appearance: { species: "shinichi2026", primary: "#26355e", secondary: "#d92b3a", hair: "#2a2018", eye: "#2a6ad9" } });
}
export const RAN2026_NAMES = ["毛利蘭", "毛利蘭（もうりらん）", "毛利蘭（名探偵コナン）", "名探偵コナンの毛利蘭", "もうりらん", "蘭", "らん", "Ran Mori", "Mori Ran"]; // nda-ran-v1
export function ran2026Card(): GeneratedCard {
  return base({ name: "毛利蘭", epithet: "空手部主将", elementId: "brave", subElementId: null,
    rarity: "sr", hp: 900, atk: 36, spd: 40,
    skill1Name: "回し蹴り（まわしげり）", skill1Power: 250, skill1Element: "brave",
    skill1Desc: "鋭い回し蹴りを敵1体へ近距離から放つ。30%の確率でクリティカルとなる。",
    skill2Name: "正拳突き（せいけんづき）", skill2Power: 240, skill2Element: "brave",
    skill2Desc: "正拳で敵1体を近距離から突く。30%の確率で相手のこうげきが1段階低下する。",
    abilityName: "守るための力（まもるためのちから）", abilityDesc: "味方のHPが50%以下の時、自身の与ダメが20%アップする。",
    appearance: { species: "ran2026", primary: "#26355e", secondary: "#ffffff", hair: "#2a2018", eye: "#2a6ad9" } });
}
export function fixed20261219cCard(name: string): GeneratedCard | null {
  if (SHINICHI2026_NAMES.includes(name)) return shinichi2026Card(); // nda-shinichi-v1
  if (GAWAIN2026_NAMES.includes(name)) return gawain2026Card(); // nda-gawain-v1
  if (RAN2026_NAMES.includes(name)) return ran2026Card(); // nda-ran-v1
  if (CONAN2026_NAMES.includes(name)) return conan2026Card(); // nda-conan-v1
  if (USAPYON_EMPEROR_NAMES.includes(name)) return usapyonEmperorCard();
  if (USAPYON_VADER_NAMES.includes(name)) return usapyonVaderCard();
  if (USAPYON2026_NAMES.includes(name)) return usapyonCard();
  if (KURAPIKA_EMPEROR_NAMES.includes(name)) return kurapikaEmperorCard();
  if (KURAPIKA2026_NAMES.includes(name)) return kurapikaCard();
  if (UVOGIN2026_NAMES.includes(name)) return uvoginCard();
  if (RAZOR2026_NAMES.includes(name)) return razor2026Card(); // nda-razor-v1
  return null;
}
