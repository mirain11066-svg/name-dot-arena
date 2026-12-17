// @ts-nocheck
// バッチ32: VIVANT残り12 + UNDERTALE繰り上げ8
// カードデータ（作品別ファイル。旧 generate.ts L13267-L13373）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ32: VIVANT残り12 + UNDERTALE繰り上げ8 ----
// 黒須駿・ドラム・ノゴーン・ベキ・ノコルと、UNDERTALEの
// サンズ・パピルスは既存カードのため無視し、UNDERTALE
// 続き（トリエル〜メタトン）を繰り上げて20枚。サムは
// GTAのサム・ハウザーと同名のため作品名つき正規名＋
// collisions.ts候補選択に登録（裸名・ふりがなで候補表示）。
// キャラ以外19枚は生成ドット絵（背景あり・顔可視）を
// sprite.tsx FULL_CARD_ART に所有。キャラは絵が未生成
// （生成できなかったため）。
export const VVPIYO_NAMES = ["ピヨ", "ぴよ", "ピヨ（VIVANT）", "ぴよ（VIVANT）", "Piyo"];
export function vvPiyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テントの交渉役", classId: "hero", elementId: "dark", subElementId: "faker", hp: 278, atk: 36, spd: 30, form: "humanoid", species: "vvpiyo", skin: "#e8b48c", hair: "#23232e", primary: "#6e7278", secondary: "#3a3f4a", accent: "#c8a24a", s1: ["交渉決裂の圧", 245, "dark"], d1: "交渉決裂の圧で敵1体を遠距離から追い詰める。25%の確率で相手を恐怖状態にする。", s2: ["テント幹部の号令", 0, "dark"], d2: "テント幹部の号令で味方全体のこうげきを1段階アップさせる。", ab: ["ピヨの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const VVALI_NAMES = ["アリ", "あり", "アリ・カーン", "あり・かーん", "アリ（VIVANT）", "あり（VIVANT）", "Ali Khan"];
export function vvAliCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "GFL社の社長", classId: "hero", elementId: "faker", subElementId: "dark", hp: 262, atk: 35, spd: 36, form: "humanoid", species: "vvali", skin: "#f2c79b", hair: "#23232e", primary: "#b09a72", secondary: "#8a2a2a", accent: "#d92b3a", s1: ["アリの密談", 235, "faker"], d1: "密談の駆け引きで敵1体を遠距離から惑わす。25%の確率で相手を混乱状態にする。", s2: ["GFL社の資金網", 165, "faker"], d2: "資金網の圧力で敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["アリの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const VVCHINGGIS_NAMES = ["チンギス", "ちんぎす", "チンギス（VIVANT）", "ちんぎす（VIVANT）", "Chinggis"];
export function vvChinggisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バルカ警察の精鋭", classId: "ranger", elementId: "metal", subElementId: "battle", hp: 282, atk: 38, spd: 34, form: "humanoid", species: "vvchinggis", skin: "#e8b48c", hair: "#16161c", primary: "#23232e", secondary: "#3a3f4a", accent: "#c8a24a", s1: ["バルカ警察の狙撃", 265, "metal"], d1: "狙撃で敵1体を遠距離から撃ち抜く。25%の確率で相手を恐怖状態にする。", s2: ["チンギスの制圧射撃", 175, "metal"], d2: "制圧射撃で敵全体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", ab: ["チンギスの急所", "クリティカル率が30%になる。"] });
}
export const VVSAM_NAMES = ["サム（VIVANT）", "さむ（VIVANT）", "VIVANTのサム", "Sam (VIVANT)"];
export function vvSamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "CIAの情報屋", classId: "ranger", elementId: "psycho", subElementId: "metal", hp: 258, atk: 34, spd: 37, form: "humanoid", species: "vvsam", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3e5a74", secondary: "#23232e", accent: "#7cc7ff", s1: ["CIAの情報網", 240, "psycho"], d1: "情報網の解析で敵1体を遠距離から追い詰める。25%の確率で相手を幻状態にする。", s2: ["サムの援護射撃", 170, "metal"], d2: "援護射撃で敵全体を遠距離から撃つ。20%の確率で相手を混乱状態にする。", ab: ["サムの先手", "常に先手で攻撃する。"] });
}
export const VVOOTA_NAMES = ["太田梨歩", "おおたりほ", "オオタリホ", "梨歩", "りほ", "Ota Riho"];
export function vvOotaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブルーウォーカー", classId: "mage", elementId: "thunder", subElementId: "psycho", hp: 248, atk: 35, spd: 42, form: "humanoid", species: "vvoota", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#26355e", secondary: "#23232e", accent: "#3e9be8", s1: ["ブルーウォーカーの侵入", 255, "thunder"], d1: "システムへ侵入し敵1体を遠距離から麻痺させる。25%の確率で相手を麻痺状態にする。", s2: ["送金システム改変", 165, "psycho"], d2: "送金システムを改変し敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["太田の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。"] });
}
export const VVYAMAMOTO_NAMES = ["山本巧", "やまもとたくみ", "ヤマモトタクミ", "山本（VIVANT）", "やまもと（VIVANT）", "Yamamoto Takumi"];
export function vvYamamotoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テントのモニター", classId: "hero", elementId: "faker", subElementId: "dark", hp: 260, atk: 34, spd: 31, form: "humanoid", species: "vvyamamoto", skin: "#f2c79b", hair: "#16161c", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["山本の裏工作", 230, "faker"], d1: "裏工作で敵1体を遠距離から追い詰める。25%の確率で相手を恐怖状態にする。", s2: ["モニターの連絡網", 0, "faker"], d2: "モニターの連絡網で味方全体のこうげきを1段階アップさせる。", ab: ["山本の執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const VVUSAMI_NAMES = ["宇佐美哲也", "うさみてつや", "ウサミテツヤ", "宇佐美", "うさみ", "Usami Tetsuya"];
export function vvUsamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エネルギー事業部長", classId: "hero", elementId: "normal", subElementId: "battle", hp: 272, atk: 33, spd: 28, form: "humanoid", species: "vvusami", skin: "#f2c79b", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["部長の叱責", 225, "normal"], d1: "部長の叱責で敵1体を遠距離から圧倒する。25%の確率で相手を混乱状態にする。", s2: ["エネルギー事業部の号令", 0, "normal"], d2: "エネルギー事業部の号令で味方全体のこうげきを1段階アップさせる。", ab: ["宇佐美の統率", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const VVNAGANO_NAMES = ["長野利彦", "ながのとしひこ", "ナガノトシヒコ", "長野（VIVANT）", "ながの（VIVANT）", "Nagano Toshihiko"];
export function vvNaganoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "丸菱商事専務", classId: "hero", elementId: "battle", subElementId: "faker", hp: 280, atk: 37, spd: 33, form: "humanoid", species: "vvnagano", skin: "#f2c79b", hair: "#8a8a9a", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["専務の決断", 250, "battle"], d1: "専務の決断の一撃で敵1体を近距離から打つ。25%の確率で相手を恐怖状態にする。", s2: ["別班の采配", 0, "battle"], d2: "別班の采配で味方全体のこうげきを1段階アップさせる。", ab: ["長野の加護", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const VVTOJO_NAMES = ["東条翔太", "とうじょうしょうた", "トウジョウショウタ", "東条", "とうじょう", "Tojo Shota"];
export function vvTojoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ホワイトハッカー", classId: "mage", elementId: "thunder", subElementId: "lovely", hp: 252, atk: 34, spd: 40, form: "humanoid", species: "vvtojo", skin: "#ffe0d0", hair: "#23232e", primary: "#c0272d", secondary: "#ffffff", accent: "#7cc7ff", s1: ["ホワイトハッカーの解析", 235, "thunder"], d1: "解析の電撃で敵1体を遠距離から撃つ。25%の確率で相手を麻痺状態にする。", s2: ["東条の手当て", 180, "lovely"], d2: "東条の手当てで味方1体のHPを回復する。", ab: ["東条の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const VVSUZUKI_NAMES = ["鈴木祥", "すずきしょう", "スズキショウ", "鈴木（VIVANT）", "すずき（VIVANT）", "Suzuki Sho"];
export function vvSuzukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "公安部の捜査官", classId: "hero", elementId: "battle", subElementId: "normal", hp: 266, atk: 36, spd: 35, form: "humanoid", species: "vvsuzuki", skin: "#f2c79b", hair: "#16161c", primary: "#26355e", secondary: "#ffffff", accent: "#3e9be8", s1: ["公安の追跡", 245, "battle"], d1: "公安の追跡で敵1体へ近距離から迫り打つ。25%の確率で相手を麻痺状態にする。", s2: ["鈴木の援護", 170, "battle"], d2: "鈴木の援護で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["鈴木の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const VVHIROSE_NAMES = ["廣瀬瑞稀", "ひろせみずき", "ヒロセミズキ", "広瀬瑞稀", "廣瀬", "ひろせ", "Hirose Mizuki"];
export function vvHiroseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "別班の女性隊員", classId: "hero", elementId: "battle", subElementId: "wind", hp: 270, atk: 38, spd: 41, form: "humanoid", species: "vvhirose", skin: "#ffe0d0", hair: "#16161c", primary: "#26355e", secondary: "#ffffff", accent: "#f49ac1", s1: ["別班の格闘", 260, "battle"], d1: "別班の格闘で敵1体を近距離から打つ。25%の確率で相手を恐怖状態にする。", s2: ["廣瀬の疾走", 175, "wind"], d2: "疾走の連撃で敵全体を近距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["廣瀬の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const VVNOGITAKU_NAMES = ["乃木卓", "のぎたく", "ノギタク", "Nogi Taku"];
export function vvNogitakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "若き日の公安捜査官", classId: "hero", elementId: "battle", subElementId: "earth", hp: 288, atk: 39, spd: 36, form: "humanoid", species: "vvnogitaku", skin: "#f2c79b", hair: "#16161c", primary: "#26355e", secondary: "#c8b48a", accent: "#e8862a", s1: ["公安外事の任務", 270, "battle"], d1: "公安外事の任務の一撃で敵1体を近距離から打つ。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["砂漠の誓い", 180, "earth"], d2: "砂漠の誓いの砂嵐で敵全体を遠距離から襲う。20%の確率で相手を混乱状態にする。", ab: ["乃木卓の執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const UTFRISK_NAMES = ["フリスク", "ふりすく", "Frisk"];
export function utFriskCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "決意の子", classId: "hero", elementId: "lovely", subElementId: "light", hp: 250, atk: 32, spd: 38, form: "humanoid", species: "utfrisk", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3e5a9e", secondary: "#f49ac1", accent: "#d92b3a", s1: ["決意のハート", 230, "light"], d1: "決意のハートの輝きで敵1体を遠距離から打つ。25%の確率で相手を興奮状態にする。", s2: ["みんなと仲良く", 175, "lovely"], d2: "みんなと仲良くの気持ちで味方全体のHPを回復する。", ab: ["フリスクの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const UTCHARA_NAMES = ["キャラ", "きゃら", "キャラ（UNDERTALE）", "きゃら（UNDERTALE）", "Chara"];
export function utCharaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最初の人間", classId: "assassin", elementId: "dark", subElementId: "horror", hp: 262, atk: 39, spd: 39, form: "humanoid", species: "utchara", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3a7a3a", secondary: "#f6e3a1", accent: "#d92b3a", s1: ["キャラのナイフ", 265, "dark"], d1: "ナイフで敵1体を近距離から切り裂く。25%の確率で相手を呪い状態にする。", s2: ["ジェノサイドの囁き", 170, "horror"], d2: "囁きで敵全体を遠距離から怯ませる。20%の確率で相手を恐怖状態にする。", ab: ["キャラの悪戯", "攻撃が命中したとき、25%の確率で相手を呪い状態にする。"] });
}
export const UTTORIEL_NAMES = ["トリエル", "とりえる", "Toriel"];
export function utTorielCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "遺跡の母", classId: "priest", elementId: "flame", subElementId: "lovely", hp: 285, atk: 35, spd: 30, form: "humanoid", species: "uttoriel", skin: "#ffffff", hair: "#ffffff", primary: "#5e2a8a", secondary: "#ffffff", accent: "#3e9be8", s1: ["トリエルの炎魔法", 240, "flame"], d1: "炎魔法で敵1体を遠距離から焼く。25%の確率で相手をやけど状態にする。", s2: ["バタースコッチパイ", 185, "lovely"], d2: "バタースコッチパイで味方全体のHPを回復する。", ab: ["トリエルの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const UTASGORE_NAMES = ["アズゴア", "あずごあ", "アズゴア・ドリーマー", "あずごあ・どりーまー", "Asgore"];
export function utAsgoreCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地下の王", classId: "knight", elementId: "flame", subElementId: "battle", hp: 295, atk: 40, spd: 27, form: "humanoid", species: "utasgore", skin: "#ffffff", hair: "#f6c945", primary: "#c8a24a", secondary: "#5e2a8a", accent: "#d92b3a", s1: ["王の三叉槍", 275, "battle"], d1: "王の三叉槍で敵1体を近距離から突く。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["王の炎弾", 175, "flame"], d2: "王の炎弾で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["アズゴアの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const UTASRIEL_NAMES = ["アズリエル", "あずりえる", "アズリエル・ドリーマー", "あずりえる・どりーまー", "Asriel"];
export function utAsrielCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地下の王子", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 255, atk: 33, spd: 36, form: "humanoid", species: "utasriel", skin: "#ffffff", hair: "#ffffff", primary: "#3a7a3a", secondary: "#f6c945", accent: "#f4c92f", s1: ["黄金の花束", 220, "lovely"], d1: "黄金の花束の輝きで敵1体を遠距離から打つ。25%の確率で相手を興奮状態にする。", s2: ["アズリエルの手当て", 185, "lovely"], d2: "アズリエルの手当てで味方1体のHPを回復する。", ab: ["アズリエルの絆", "味方全員が健在の間、自分のこうげきが1.2倍になる。"] });
}
export const UTFLOWEY_NAMES = ["フラウィ", "ふらうぃ", "フラウィー", "ふらうぃー", "Flowey"];
export function utFloweyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "友達の花", classId: "mage", elementId: "horror", subElementId: "faker", hp: 248, atk: 36, spd: 40, form: "humanoid", species: "utflowey", skin: "#ffffff", hair: "#f4c92f", primary: "#f4c92f", secondary: "#3a7a3a", accent: "#ffffff", s1: ["友達ペレット", 245, "horror"], d1: "友達ペレットで敵1体を遠距離から撃つ。25%の確率で相手を毒状態にする。", s2: ["フラウィの嘲笑", 165, "faker"], d2: "嘲笑で敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["フラウィの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。"] });
}
export const UTALPHYS_NAMES = ["アルフィー", "あるふぃー", "アルフィー博士", "あるふぃーはかせ", "Alphys"];
export function utAlphysCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王立科学者", classId: "mage", elementId: "thunder", subElementId: "psycho", hp: 254, atk: 34, spd: 33, form: "humanoid", species: "utalphys", skin: "#f4a92a", hair: "#e8862a", primary: "#ffffff", secondary: "#3a3f4a", accent: "#7cc7ff", s1: ["アルフィーの発明品", 235, "thunder"], d1: "発明品の電撃で敵1体を遠距離から撃つ。25%の確率で相手を麻痺状態にする。", s2: ["アルフィーの応援", 0, "psycho"], d2: "アルフィーの応援で味方全体のこうげきを1段階アップさせる。", ab: ["王立科学者の支援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const UTMETTATON_NAMES = ["メタトン", "めたとん", "メタトンEX", "めたとんEX", "Mettaton"];
export function utMettatonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地下のスター", classId: "hero", elementId: "metal", subElementId: "lovely", hp: 272, atk: 37, spd: 42, form: "humanoid", species: "utmettaton", skin: "#8a8a9a", hair: "#16161c", primary: "#e83a8a", secondary: "#23232e", accent: "#f49ac1", s1: ["メタトンのショータイム", 255, "lovely"], d1: "ショータイムの輝きで敵1体を遠距離から魅了する。25%の確率で相手を興奮状態にする。", s2: ["脚の舞踏", 180, "battle"], d2: "脚の舞踏で敵全体を近距離から薙ぐ。20%の確率で相手を興奮状態にする。", ab: ["メタトンの急所", "クリティカル率が30%になる。"] });
}
export const BATCH32_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [VVPIYO_NAMES, vvPiyoCard], [VVALI_NAMES, vvAliCard],
  [VVCHINGGIS_NAMES, vvChinggisCard], [VVSAM_NAMES, vvSamCard],
  [VVOOTA_NAMES, vvOotaCard], [VVYAMAMOTO_NAMES, vvYamamotoCard],
  [VVUSAMI_NAMES, vvUsamiCard], [VVNAGANO_NAMES, vvNaganoCard],
  [VVTOJO_NAMES, vvTojoCard], [VVSUZUKI_NAMES, vvSuzukiCard],
  [VVHIROSE_NAMES, vvHiroseCard], [VVNOGITAKU_NAMES, vvNogitakuCard],
  [UTFRISK_NAMES, utFriskCard], [UTCHARA_NAMES, utCharaCard],
  [UTTORIEL_NAMES, utTorielCard], [UTASGORE_NAMES, utAsgoreCard],
  [UTASRIEL_NAMES, utAsrielCard], [UTFLOWEY_NAMES, utFloweyCard],
  [UTALPHYS_NAMES, utAlphysCard], [UTMETTATON_NAMES, utMettatonCard],
];
export function batch32Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH32_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
