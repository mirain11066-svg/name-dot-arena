// @ts-nocheck
// バッチ33: UNDERTALE残り＋その他繰り上げ20
// カードデータ（作品別ファイル。旧 generate.ts L13374-L13479）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ33: UNDERTALE残り＋その他繰り上げ20 ----
// バードリーは既存カード（裸名）のため無視。マッドダミーは
// ぷんすかマネキンと同一キャラのため重複扱いで無視し、
// ドッグアミー・ジェリーを繰り上げて20枚。ふりがな・
// フリガナでも召喚ヒットするよう各名前リストに読みを登録。
// 20枚全て生成ドット絵（背景あり・顔可視）を sprite.tsx
// FULL_CARD_ART に所有。
export const UTUNDYNE_NAMES = ["アンダイン", "あんだいん", "アンダイン（UNDERTALE）", "あんだいん（UNDERTALE）", "Undyne"];
export function utUndyneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義の槍使い", classId: "knight", elementId: "water", subElementId: "battle", hp: 288, atk: 39, spd: 34, form: "humanoid", species: "utundyne", skin: "#3e9be8", hair: "#d92b3a", primary: "#3a3f4a", secondary: "#23232e", accent: "#7cc7ff", s1: ["正義の槍", 268, "water"], d1: "正義の槍で敵1体を近距離から突く。25%の確率で相手を恐怖状態にする。", s2: ["アンダインの槍雨", 172, "water"], d2: "アンダインの槍雨を降らせ敵全体を遠距離から撃つ。20%の確率で相手を恐怖状態にする。", ab: ["アンダインの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const UTNAPSTABLOOK_NAMES = ["ナプスタブルーク", "なぷすたぶるーく", "ナプスタ", "なぷすた", "Napstablook", "ナプスタブークのおじさん", "なぷすたぶーくのおじさん", "ナプスタブルークのおじさん", "なぷすたぶるーくのおじさん"];
export function utNapstablookCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "涙のDJ", classId: "monster", elementId: "horror", subElementId: "lovely", hp: 246, atk: 30, spd: 28, form: "ghost", species: "utnapstablook", skin: "#ffffff", hair: "#c8d8e8", primary: "#ffffff", secondary: "#c8d8e8", accent: "#7cc7ff", s1: ["涙の雨", 205, "horror"], d1: "涙の雨で敵1体を遠距離から濡らす。25%の確率で相手を幻状態にする。", s2: ["ゴーストミックス", 0, "lovely"], d2: "ゴーストミックスの音楽で味方全体のこうげきを1段階アップさせる。", ab: ["ナプスタブルークの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const UTTEMMIE_NAMES = ["テミー", "てみー", "テミー（UNDERTALE）", "てみー（UNDERTALE）", "Temmie"];
export function utTemmieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テミー村の住人", classId: "monster", elementId: "lovely", subElementId: "normal", hp: 238, atk: 28, spd: 40, form: "cat", species: "uttemmie", skin: "#ffffff", hair: "#8a8a9a", primary: "#3e9be8", secondary: "#f4c92f", accent: "#f49ac1", s1: ["テミーフレーク乱射", 192, "lovely"], d1: "テミーフレークを乱射し敵1体を遠距離から撃つ。25%の確率で相手を興奮状態にする。", s2: ["テミーの手当て", 168, "lovely"], d2: "テミーの手当てで味方1体のHPを回復する。", ab: ["テミーの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。"] });
}
export const UTMUFFET_NAMES = ["マフェット", "まふぇっと", "Muffet"];
export function utMuffetCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蜘蛛のベイクセール", classId: "mage", elementId: "creepy", subElementId: "dark", hp: 262, atk: 36, spd: 36, form: "humanoid", species: "utmuffet", skin: "#c8b8e8", hair: "#23232e", primary: "#c0272d", secondary: "#23232e", accent: "#f49ac1", s1: ["蜘蛛の糸縛り", 242, "creepy"], d1: "蜘蛛の糸で敵1体を遠距離から縛る。25%の確率で相手を毒状態にする。", s2: ["クモの群れ", 164, "creepy"], d2: "クモの群れを放ち敵全体を遠距離から襲う。20%の確率で相手を毒状態にする。", ab: ["マフェットの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const UTGASTER_NAMES = ["ガスター", "がすたー", "W.D.ガスター", "ダブリュー・ディー・ガスター", "Gaster", "W. D. Gaster"];
export function utGasterCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "消えた科学者", classId: "mage", elementId: "horror", subElementId: "dark", hp: 270, atk: 38, spd: 30, form: "ghost", species: "utgaster", skin: "#ffffff", hair: "#16161c", primary: "#16161c", secondary: "#ffffff", accent: "#9a5cf0", s1: ["ガスターの虚空砲", 278, "dark"], d1: "虚空砲で敵1体を遠距離から撃ち抜く。25%の確率で相手を呪い状態にする。使用後は1ターン休む。", s2: ["虚空の囁き", 158, "horror"], d2: "虚空の囁きで敵全体を遠距離から怯ませる。20%の確率で相手を恐怖状態にする。", ab: ["ガスターの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。"] });
}
export const UTGRILLBY_NAMES = ["グリルビー", "ぐりるびー", "Grillby"];
export function utGrillbyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎のバーテンダー", classId: "hero", elementId: "flame", subElementId: "normal", hp: 258, atk: 34, spd: 32, form: "humanoid", species: "utgrillby", skin: "#f07f2e", hair: "#f4c92f", primary: "#23232e", secondary: "#ffffff", accent: "#e8862a", s1: ["グリルビーの炎", 228, "flame"], d1: "炎の拳で敵1体を遠距離から焼く。25%の確率で相手をやけど状態にする。", s2: ["バーのもてなし", 182, "lovely"], d2: "バーのもてなしで味方全体のHPを回復する。", ab: ["グリルビーの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const UTMONSTERKID_NAMES = ["モンスターキッド", "もんすたーきっど", "Monster Kid"];
export function utMonsterKidCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アンダインに憧れる子", classId: "monster", elementId: "normal", subElementId: "brave", hp: 242, atk: 29, spd: 38, form: "beast", species: "utmonsterkid", skin: "#f4c92f", hair: "#e8862a", primary: "#f4c92f", secondary: "#8a5a2a", accent: "#3e9be8", s1: ["キッドの憧れ突進", 214, "normal"], d1: "キッドの憧れ突進で敵1体へ近距離から体当たりする。25%の確率で相手を興奮状態にする。", s2: ["キッドの応援", 0, "brave"], d2: "キッドの応援で味方全体のこうげきを1段階アップさせる。", ab: ["モンスターキッドの絆", "味方全員が健在の間、自分のこうげきが1.2倍になる。"] });
}
export const UTMADDUMMY_NAMES = ["ぷんすかマネキン", "ぷんすかまねきん", "プンスカマネキン", "マッドダミー", "まっどだみー", "Mad Dummy"];
export function utMadDummyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怒れるマネキン", classId: "monster", elementId: "creepy", subElementId: "faker", hp: 264, atk: 35, spd: 33, form: "golem", species: "utmaddummy", skin: "#e8dcc8", hair: "#c8b48a", primary: "#e8dcc8", secondary: "#8a5a2a", accent: "#d92b3a", s1: ["ぷんすかナイフ", 236, "creepy"], d1: "ナイフを飛ばし敵1体を遠距離から切り裂く。25%の確率で相手を恐怖状態にする。", s2: ["マネキンの群れ", 176, "faker"], d2: "小さなマネキンの群れで敵全体を遠距離から襲う。20%の確率で相手を混乱状態にする。", ab: ["ぷんすかマネキンの執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const UTMADMEWMEW_NAMES = ["ぷんすかみゅうみゅう", "プンスカミュウミュウ", "マッドミュウミュウ", "まっどみゅうみゅう", "Mad Mew Mew"];
export function utMadMewMewCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怒れる猫人形", classId: "monster", elementId: "creepy", subElementId: "lovely", hp: 266, atk: 37, spd: 39, form: "cat", species: "utmadmewmew", skin: "#ffd7ec", hair: "#f06292", primary: "#f49ac1", secondary: "#c0272d", accent: "#f4c92f", s1: ["みゅうみゅうの爪", 256, "creepy"], d1: "鋭い爪で敵1体を近距離から切り裂く。25%の確率で相手を呪い状態にする。", s2: ["みゅうみゅうの舞踏", 178, "lovely"], d2: "みゅうみゅうの舞踏で敵全体を近距離から薙ぐ。20%の確率で相手を興奮状態にする。", ab: ["みゅうみゅうの急所", "クリティカル率が30%になる。"] });
}
export const UTNICECREAM_NAMES = ["ナイスクリームガイ", "ないすくりーむがい", "ナイスクリーム屋", "ないすくりーむや", "Nice Cream Guy"];
export function utNiceCreamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "笑顔のアイスクリーム屋", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 244, atk: 28, spd: 33, form: "beast", species: "utnicecream", skin: "#7cc7ff", hair: "#7cc7ff", primary: "#f4c92f", secondary: "#c0272d", accent: "#f49ac1", s1: ["ナイスクリーム投げ", 188, "lovely"], d1: "ナイスクリームを投げ敵1体を遠距離から撃つ。25%の確率で相手を興奮状態にする。", s2: ["ナイスクリームの手当て", 162, "lovely"], d2: "ナイスクリームの手当てで味方1体のHPを回復する。", ab: ["ナイスクリームの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const UTBURGERPANTS_NAMES = ["バーガーパンツ", "ばーがーぱんつ", "Burgerpants"];
export function utBurgerpantsCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "疲れた店員", classId: "hero", elementId: "normal", subElementId: "faker", hp: 250, atk: 31, spd: 29, form: "cat", species: "utburgerpants", skin: "#e8b48c", hair: "#c98a54", primary: "#f49ac1", secondary: "#f4c92f", accent: "#c0272d", s1: ["バーガーパンツの愚痴", 222, "faker"], d1: "愚痴の圧で敵1体を遠距離から追い詰める。25%の確率で相手を混乱状態にする。", s2: ["グランバーガー乱投", 154, "normal"], d2: "グランバーガーを乱投し敵全体を遠距離から撃つ。20%の確率で相手を混乱状態にする。", ab: ["バーガーパンツの吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。"] });
}
export const UTSNOWDRAKE_NAMES = ["スノードレイク", "すのーどれいく", "Snowdrake"];
export function utSnowdrakeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ジョーク好きの氷竜", classId: "monster", elementId: "ice", subElementId: "wind", hp: 248, atk: 32, spd: 37, form: "dragon", species: "utsnowdrake", skin: "#bcd2e8", hair: "#7cc7ff", primary: "#7cc7ff", secondary: "#f4c92f", accent: "#ffffff", s1: ["氷のジョーク", 232, "ice"], d1: "氷のジョークで敵1体を遠距離から凍らせる。25%の確率で相手を凍結状態にする。", s2: ["吹雪のギャグ", 166, "ice"], d2: "吹雪のギャグで敵全体を遠距離から凍らせる。20%の確率で相手を凍結状態にする。", ab: ["スノードレイクの悪戯", "攻撃が命中したとき、25%の確率で相手を凍結状態にする。"] });
}
export const UTRG01_NAMES = ["ロイヤル・ガード1号", "ろいやる・がーどいちごう", "ロイヤルガード1号", "ろいやるがーどいちごう", "Royal Guard 01", "RG01", "ロイヤル・ガード", "ろいやる・がーど", "ロイヤルガード", "ろいやるがーど", "Royal Guard"];
export function utRg01Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "兎耳の王立騎士", classId: "knight", elementId: "metal", subElementId: "battle", hp: 280, atk: 37, spd: 30, form: "humanoid", species: "utrg01", skin: "#ffffff", hair: "#8a8a9a", primary: "#3a3f4a", secondary: "#23232e", accent: "#c8ccd8", s1: ["王立騎士の槍", 252, "metal"], d1: "王立騎士の槍で敵1体を近距離から突く。25%の確率で相手を恐怖状態にする。", s2: ["守護の号令", 0, "battle"], d2: "守護の号令で味方全体のこうげきを1段階アップさせる。", ab: ["ロイヤルガード1号の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const UTRG02_NAMES = ["ロイヤル・ガード2号", "ろいやる・がーどにごう", "ロイヤルガード2号", "ろいやるがーどにごう", "Royal Guard 02", "RG02"];
export function utRg02Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜角の王立騎士", classId: "knight", elementId: "battle", subElementId: "metal", hp: 282, atk: 38, spd: 28, form: "dragon", species: "utrg02", skin: "#8a8a9a", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#9a5cf0", s1: ["王立騎士の大剣", 262, "battle"], d1: "王立騎士の大剣で敵1体を近距離から斬る。25%の確率で相手を恐怖状態にする。", s2: ["王立騎士の咆哮", 174, "battle"], d2: "王立騎士の咆哮で敵全体を遠距離から怯ませる。20%の確率で相手を混乱状態にする。", ab: ["ロイヤルガード2号の執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const UTGLYDE_NAMES = ["グライド", "ぐらいど", "グライド（UNDERTALE）", "ぐらいど（UNDERTALE）", "Glyde"];
export function utGlydeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "自慢げな怪魚", classId: "monster", elementId: "water", subElementId: "faker", hp: 254, atk: 33, spd: 35, form: "fish", species: "utglyde", skin: "#3e9be8", hair: "#7cc7ff", primary: "#3e9be8", secondary: "#ffffff", accent: "#f4c92f", s1: ["グライドの自慢話", 246, "faker"], d1: "自慢話の圧で敵1体を遠距離から追い詰める。25%の確率で相手を混乱状態にする。", s2: ["グライドの自慢大会", 184, "water"], d2: "自慢大会の水しぶきで敵全体を遠距離から撃つ。20%の確率で相手を興奮状態にする。", ab: ["グライドの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。"] });
}
export const UTGREATERDOG_NAMES = ["グレータードッグ", "ぐれーたーどっぐ", "Greater Dog"];
export function utGreaterDogCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鎧の大きな犬", classId: "knight", elementId: "battle", subElementId: "normal", hp: 286, atk: 39, spd: 31, form: "beast", species: "utgreaterdog", skin: "#ffffff", hair: "#ffffff", primary: "#c8ccd8", secondary: "#8a8a9a", accent: "#3e9be8", s1: ["グレータードッグの槍", 272, "battle"], d1: "大きな槍で敵1体を近距離から突く。25%の確率で相手を恐怖状態にする。", s2: ["グレータードッグの突進", 180, "normal"], d2: "グレータードッグの突進で敵全体へ近距離から体当たりする。20%の確率で相手を混乱状態にする。", ab: ["グレータードッグの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const UTLESSERDOG_NAMES = ["レッサードッグ", "れっさーどっぐ", "Lesser Dog"];
export function utLesserDogCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "首の伸びる犬騎士", classId: "knight", elementId: "normal", subElementId: "battle", hp: 240, atk: 30, spd: 41, form: "beast", species: "utlesserdog", skin: "#ffffff", hair: "#f6e3c0", primary: "#8a8a9a", secondary: "#23232e", accent: "#f49ac1", s1: ["レッサードッグの剣", 208, "battle"], d1: "剣で敵1体を近距離から斬る。25%の確率で相手を興奮状態にする。", s2: ["首伸ばしアタック", 202, "normal"], d2: "伸びた首で敵1体を遠距離から頭突きする。25%の確率で相手を混乱状態にする。", ab: ["レッサードッグの先手", "常に先手で攻撃する。"] });
}
export const UTDOGAMY_NAMES = ["ドッグミー", "どっぐみー", "Dogamy"];
export function utDogamyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "斧の犬夫婦・夫", classId: "knight", elementId: "battle", subElementId: "lovely", hp: 268, atk: 36, spd: 34, form: "beast", species: "utdogamy", skin: "#ffffff", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#f49ac1", s1: ["ドッグミーの斧", 258, "battle"], d1: "斧で敵1体を近距離から斬る。25%の確率で相手を恐怖状態にする。", s2: ["夫婦の連携", 170, "lovely"], d2: "夫婦の連携で敵全体を近距離から薙ぐ。20%の確率で相手を興奮状態にする。", ab: ["ドッグミーの絆", "味方全員が健在の間、自分のこうげきが1.2倍になる。"] });
}
export const UTDOGARESSA_NAMES = ["ドッグアミー", "どっぐあみー", "Dogaressa"];
export function utDogaressaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "斧の犬夫婦・妻", classId: "knight", elementId: "battle", subElementId: "lovely", hp: 266, atk: 35, spd: 35, form: "beast", species: "utdogaressa", skin: "#ffffff", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#e83a8a", s1: ["ドッグアミーの斧", 238, "battle"], d1: "斧で敵1体を近距離から斬る。25%の確率で相手を混乱状態にする。", s2: ["ドッグアミーの手当て", 160, "lovely"], d2: "ドッグアミーの手当てで味方1体のHPを回復する。", ab: ["ドッグアミーの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const UTJERRY_NAMES = ["ジェリー", "じぇりー", "ジェリー（UNDERTALE）", "じぇりー（UNDERTALE）", "Jerry"];
export function utJerryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "うざい居座り魔物", classId: "monster", elementId: "faker", subElementId: "normal", hp: 252, atk: 29, spd: 26, form: "slime", species: "utjerry", skin: "#f6e3a1", hair: "#e8dcc8", primary: "#f6e3a1", secondary: "#ffffff", accent: "#8a8a9a", s1: ["ジェリーの居座り", 198, "faker"], d1: "居座りの圧で敵1体を近距離から押しのける。25%の確率で相手を混乱状態にする。", s2: ["ジェリーのうざ絡み", 148, "faker"], d2: "うざ絡みで敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["ジェリーの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const BATCH33_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [UTUNDYNE_NAMES, utUndyneCard], [UTNAPSTABLOOK_NAMES, utNapstablookCard],
  [UTTEMMIE_NAMES, utTemmieCard], [UTMUFFET_NAMES, utMuffetCard],
  [UTGASTER_NAMES, utGasterCard], [UTGRILLBY_NAMES, utGrillbyCard],
  [UTMONSTERKID_NAMES, utMonsterKidCard], [UTMADDUMMY_NAMES, utMadDummyCard],
  [UTMADMEWMEW_NAMES, utMadMewMewCard], [UTNICECREAM_NAMES, utNiceCreamCard],
  [UTBURGERPANTS_NAMES, utBurgerpantsCard], [UTSNOWDRAKE_NAMES, utSnowdrakeCard],
  [UTRG01_NAMES, utRg01Card], [UTRG02_NAMES, utRg02Card],
  [UTGLYDE_NAMES, utGlydeCard], [UTGREATERDOG_NAMES, utGreaterDogCard],
  [UTLESSERDOG_NAMES, utLesserDogCard], [UTDOGAMY_NAMES, utDogamyCard],
  [UTDOGARESSA_NAMES, utDogaressaCard], [UTJERRY_NAMES, utJerryCard],
];
export function batch33Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH33_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
