// @ts-nocheck
// バッチ27: Slay the Spire残り10 + MARVEL先頭10
// カードデータ（作品別ファイル。旧 generate.ts L12737-L12840）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ27: Slay the Spire残り10 + MARVEL先頭10 ----
// ソーは既存カード（雷神・ムジョルニア）と重複のため無視し
// ワスプを繰り上げ。ガーディアン／ホークアイは既存カードと
// 同名のため作品名つき正規名＋collisions.ts候補選択に登録
// （裸名・ふりがなで候補表示）。MARVEL勢9枚（ワスプ以外）は
// 絵が生成できず未生成（通常スプライト表示）。
export const STSLAGAVULIN_NAMES = ["ラガヴーリン", "らがゔーりん", "Lagavulin"];
export function stsLagavulinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眠れる甲殻獣", classId: "monster", elementId: "earth", subElementId: "dark", hp: 305, atk: 39, spd: 22, form: "beast", species: "stslagavulin", skin: "#e8dcc8", hair: "#8a6a4a", primary: "#cbb89a", secondary: "#5e2a8a", accent: "#d92b3a", s1: ["眠りからの覚醒", 260, "earth"], d1: "目覚めた甲殻獣が敵1体を近距離から殴りつける。25%の確率で相手を混乱状態にする。使用後は1ターン休む。", s2: ["金属化の甲殻", 0, "metal"], d2: "金属化した甲殻の守りで味方全体のこうげきを1段階アップさせる。", ab: ["金属化", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const STSGREMLINNOB_NAMES = ["グレムリンの貴族", "ぐれむりんのきぞく", "グレムリン貴族", "Gremlin Nob"];
export function stsGremlinNobCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "激怒する貴族", classId: "monster", elementId: "battle", subElementId: "dark", hp: 285, atk: 40, spd: 34, form: "humanoid", species: "stsgremlinnob", skin: "#d92b3a", hair: "#f4c92f", primary: "#d92b3a", secondary: "#6d4c41", accent: "#f4c92f", s1: ["頭蓋骨砕き", 265, "battle"], d1: "骨の棍棒で敵1体を近距離から叩き潰す。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["怒号の突進", 175, "dark"], d2: "怒号とともに敵全体へ近距離から突進する。20%の確率で相手を混乱状態にする。", ab: ["激怒", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const STSGREMLINWIZARD_NAMES = ["グレムリンの魔術師", "ぐれむりんのまじゅつし", "グレムリン魔術師", "Gremlin Wizard"];
export function stsGremlinWizardCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "溜めて放つ魔術師", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 235, atk: 36, spd: 38, form: "humanoid", species: "stsgremlinwizard", skin: "#7ac74f", hair: "#1a6d5a", primary: "#5e2a8a", secondary: "#23232e", accent: "#e583c8", s1: ["チャージ魔弾", 255, "dark"], d1: "溜め込んだ魔力を敵1体へ遠距離から放つ。25%の確率で相手を呪い状態にする。", s2: ["魔術師の花火", 165, "flame"], d2: "魔法の花火で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["魔弾の呪い", "攻撃が命中したとき、25%の確率で相手を呪い状態にする。"] });
}
export const STSGREMLINMINION_NAMES = ["グレムリンのつかい魔", "ぐれむりんのつかいま", "グレムリンの使い魔", "Gremlin Minion"];
export function stsGremlinMinionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盾を担ぐつかい魔", classId: "monster", elementId: "faker", subElementId: "creepy", hp: 245, atk: 32, spd: 42, form: "humanoid", species: "stsgremlinminion", skin: "#e07b2a", hair: "#23232e", primary: "#a9744f", secondary: "#5d6d7e", accent: "#f4c92f", s1: ["盾の体当たり", 230, "metal"], d1: "大きな盾で敵1体へ近距離から体当たりする。25%の確率で相手を麻痺状態にする。", s2: ["盗品のばらまき", 160, "faker"], d2: "盗んだ品々を敵全体へ遠距離からばらまく。20%の確率で相手を混乱状態にする。", ab: ["つかい魔の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const STSGREMLINMAD_NAMES = ["グレムリンの暴漢", "ぐれむりんのぼうかん", "グレムリン暴漢", "Mad Gremlin"];
export function stsGremlinMadCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怒れる暴漢", classId: "monster", elementId: "battle", subElementId: "creepy", hp: 260, atk: 38, spd: 36, form: "humanoid", species: "stsgremlinmad", skin: "#e07b2a", hair: "#d92b3a", primary: "#8a4a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["暴漢の棍棒", 250, "battle"], d1: "棍棒を振り回し敵1体を近距離から殴る。25%の確率で相手を混乱状態にする。", s2: ["暴れ回る", 170, "creepy"], d2: "暴れ回って敵全体を近距離から薙ぎ払う。20%の確率で相手を恐怖状態にする。", ab: ["暴漢の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const STSSLIMEBOSS_NAMES = ["スライムボス", "すらいむぼす", "Slime Boss"];
export function stsSlimeBossCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巨大スライムの王", classId: "monster", elementId: "water", subElementId: "creepy", hp: 320, atk: 37, spd: 24, form: "slime", species: "stsslimeboss", skin: "#7ac74f", hair: "#1a6d5a", primary: "#7ac74f", secondary: "#2f9df4", accent: "#f4c92f", s1: ["スライムプレス", 265, "water"], d1: "巨大な体で敵1体を近距離から押し潰す。25%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["粘液スプラッシュ", 175, "water"], d2: "粘液を敵全体へ遠距離から浴びせる。20%の確率で相手を毒状態にする。", ab: ["分裂する体", "毎ターン、味方全体のHPが最大HPの1/20回復する。"] });
}
export const STSGUARDIAN_NAMES = ["ガーディアン（Slay the Spire）", "がーでぃあん（Slay the Spire）", "尖塔のガーディアン", "The Guardian"];
export function stsGuardianCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "尖塔の守護者", classId: "monster", elementId: "metal", subElementId: "earth", hp: 315, atk: 39, spd: 26, form: "golem", species: "stsguardian", skin: "#e8ecf2", hair: "#5d6d7e", primary: "#5d6d7e", secondary: "#23232e", accent: "#7ac74f", s1: ["渦巻く一撃", 260, "metal"], d1: "渦巻く腕の一撃で敵1体を近距離から打つ。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["防御モード", 0, "metal"], d2: "防御モードの構えで味方全体のこうげきを1段階アップさせる。", ab: ["古代の装甲", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const STSHEXAGHOST_NAMES = ["ヘクサゴースト", "へくさごーすと", "Hexaghost"];
export function stsHexaghostCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "六つの鬼火", classId: "mage", elementId: "flame", subElementId: "horror", hp: 290, atk: 38, spd: 35, form: "ghost", species: "stshexaghost", skin: "#e07b2a", hair: "#7ac74f", primary: "#23232e", secondary: "#e07b2a", accent: "#7ac74f", s1: ["ヘクサゴーストの業火", 260, "flame"], d1: "地獄の業火で敵1体を遠距離から焼き尽くす。25%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["六つの鬼火", 175, "horror"], d2: "六つの鬼火で敵全体を遠距離から包む。20%の確率で相手を呪い状態にする。", ab: ["鬼火の呪い", "攻撃が命中したとき、25%の確率で相手を呪い状態にする。"] });
}
export const STSBRONZE_NAMES = ["ブロンズ・オートマトン", "ぶろんず・おーとまとん", "ブロンズオートマトン", "Bronze Automaton"];
export function stsBronzeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青銅の自動人形", classId: "robot", elementId: "metal", subElementId: "thunder", hp: 310, atk: 38, spd: 28, form: "robot", species: "stsbronze", skin: "#a9744f", hair: "#6d4c41", primary: "#a9744f", secondary: "#26355e", accent: "#7cc7ff", s1: ["青銅の光線", 265, "thunder"], d1: "胸のコアから光線を敵1体へ遠距離から放つ。25%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["ブロンズオーブ", 170, "metal"], d2: "浮遊する青銅オーブで敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["オーブの連携", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const STSCHAMP_NAMES = ["チャンプ", "ちゃんぷ", "The Champ"];
export function stsChampCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "尖塔の王者", classId: "knight", elementId: "battle", subElementId: "metal", hp: 300, atk: 40, spd: 33, form: "humanoid", species: "stschamp", skin: "#5d6d7e", hair: "#26355e", primary: "#26355e", secondary: "#5d6d7e", accent: "#f4c92f", s1: ["処刑の一撃", 270, "battle"], d1: "大剣の処刑の一撃で敵1体を近距離から斬る。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["挑発の演説", 0, "faker"], d2: "王者の挑発の演説で味方全体のこうげきを1段階アップさせる。", ab: ["王者の威圧", "自分が場にいる間、敵全体の与えるダメージが10%減る。"] });
}
export const MVSPIDERMAN_NAMES = ["スパイダーマン", "すぱいだーまん", "Spider-Man", "Spiderman"];
export function mvSpidermanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "親愛なる隣人", classId: "hero", elementId: "battle", subElementId: "wind", hp: 255, atk: 36, spd: 48, form: "humanoid", species: "mvspiderman", skin: "#ffe0d0", hair: "#6d4c41", primary: "#d92b3a", secondary: "#2a4d9b", accent: "#ffffff", s1: ["ウェブストライク", 245, "battle"], d1: "糸で引き寄せ敵1体を近距離から殴る。25%の確率で相手を麻痺状態にする。", s2: ["ウェブシューター", 165, "wind"], d2: "蜘蛛の糸を敵全体へ遠距離から浴びせる。20%の確率で相手を混乱状態にする。", ab: ["スパイダーセンス", "25%の確率で攻撃を回避する。"] });
}
export const MVIRONMAN_NAMES = ["アイアンマン", "あいあんまん", "Iron Man", "Ironman"];
export function mvIronmanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才発明家", classId: "hero", elementId: "metal", subElementId: "flame", hp: 285, atk: 39, spd: 38, form: "humanoid", species: "mvironman", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["リパルサー", 255, "metal"], d1: "掌のリパルサーで敵1体を遠距離から撃つ。25%の確率で相手をやけど状態にする。", s2: ["ユニビーム", 175, "flame"], d2: "胸のユニビームで敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["アークリアクター", "毎ターン、味方全体のHPが最大HPの1/20回復する。"] });
}
export const MVCAPTAINAMERICA_NAMES = ["キャプテン・アメリカ", "きゃぷてん・あめりか", "キャプテンアメリカ", "Captain America"];
export function mvCaptainAmericaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星条旗の英雄", classId: "hero", elementId: "brave", subElementId: "metal", hp: 290, atk: 38, spd: 36, form: "humanoid", species: "mvcaptainamerica", skin: "#ffe0d0", hair: "#f6c945", primary: "#2a4d9b", secondary: "#d92b3a", accent: "#ffffff", s1: ["シールドスロー", 250, "metal"], d1: "円形の盾を敵1体へ遠距離から投げつける。25%の確率で相手を混乱状態にする。", s2: ["アベンジャーズ・アッセンブル", 0, "brave"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["星条旗の絆", "味方全員が健在な間、自分の与えるダメージが1.2倍になる。"] });
}
export const MVHULK_NAMES = ["ハルク", "はるく", "Hulk", "The Hulk"];
export function mvHulkCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怒れる緑の巨人", classId: "monster", elementId: "battle", subElementId: "earth", hp: 320, atk: 40, spd: 30, form: "humanoid", species: "mvhulk", skin: "#5cc94a", hair: "#23232e", primary: "#5cc94a", secondary: "#5e2a8a", accent: "#7ac74f", s1: ["ハルクスマッシュ", 270, "battle"], d1: "巨大な拳で敵1体を近距離から叩き潰す。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["地面砕き", 180, "earth"], d2: "地面を砕く衝撃で敵全体を近距離から震わせる。20%の確率で相手を麻痺状態にする。", ab: ["怒りの巨躯", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const MVBLACKWIDOW_NAMES = ["ブラック・ウィドウ", "ぶらっく・うぃどう", "ブラックウィドウ", "Black Widow"];
export function mvBlackWidowCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒い未亡人", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 245, atk: 36, spd: 46, form: "humanoid", species: "mvblackwidow", skin: "#ffe0d0", hair: "#d92b3a", primary: "#23232e", secondary: "#23232e", accent: "#d92b3a", s1: ["ウィドウズバイト", 245, "thunder"], d1: "手首の電撃で敵1体を近距離から打つ。25%の確率で相手を麻痺状態にする。", s2: ["応急手当", 180, "lovely"], d2: "味方1体のHPを回復する。", ab: ["黒い未亡人の急所", "クリティカル率が30%に上がる。"] });
}
export const MVHAWKEYE_NAMES = ["ホークアイ（MARVEL）", "ほーくあい（MARVEL）", "マーベルのホークアイ", "Hawkeye (Marvel)"];
export function mvHawkeyeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "世界最高の弓使い", classId: "ranger", elementId: "wind", subElementId: "normal", hp: 250, atk: 37, spd: 42, form: "humanoid", species: "mvhawkeye", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#26355e", secondary: "#5e2a8a", accent: "#f4c92f", s1: ["爆裂矢", 255, "flame"], d1: "爆裂する矢で敵1体を遠距離から射抜く。25%の確率で相手をやけど状態にする。", s2: ["ホークアイの矢雨", 170, "wind"], d2: "矢の雨で敵全体を遠距離から射る。20%の確率で相手を混乱状態にする。", ab: ["ホークアイの眼", "クリティカル率が30%に上がる。"] });
}
export const MVSTRANGE_NAMES = ["ドクター・ストレンジ", "どくたー・すとれんじ", "ドクターストレンジ", "Doctor Strange"];
export function mvStrangeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "至高の魔術師", classId: "mage", elementId: "psycho", subElementId: "light", hp: 270, atk: 38, spd: 37, form: "humanoid", species: "mvstrange", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#d92b3a", accent: "#e07b2a", s1: ["魔法の鞭", 250, "psycho"], d1: "魔法の鞭で敵1体を遠距離から打つ。25%の確率で相手を幻状態にする。", s2: ["セラフィムの盾", 170, "light"], d2: "魔法の盾の加護で味方全体のHPを回復する。", ab: ["至高の魔術師", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const MVBLACKPANTHER_NAMES = ["ブラックパンサー", "ぶらっくぱんさー", "ブラック・パンサー", "Black Panther"];
export function mvBlackPantherCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ワカンダの王", classId: "hero", elementId: "dark", subElementId: "battle", hp: 275, atk: 39, spd: 45, form: "humanoid", species: "mvblackpanther", skin: "#8a5a3a", hair: "#23232e", primary: "#23232e", secondary: "#23232e", accent: "#c0c8d4", s1: ["ヴィブラニウムクロー", 260, "metal"], d1: "爪で敵1体を近距離から切り裂く。25%の確率で相手を恐怖状態にする。", s2: ["ワカンダの咆哮", 0, "brave"], d2: "王の咆哮で味方全体のこうげきを1段階アップさせる。", ab: ["ヴィブラニウムスーツ", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const MVANTMAN_NAMES = ["アントマン", "あんとまん", "Ant-Man", "Antman"];
export function mvAntmanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "縮むヒーロー", classId: "hero", elementId: "creepy", subElementId: "battle", hp: 240, atk: 34, spd: 44, form: "humanoid", species: "mvantman", skin: "#ffe0d0", hair: "#6d4c41", primary: "#d92b3a", secondary: "#23232e", accent: "#c0c8d4", s1: ["縮小パンチ", 240, "battle"], d1: "縮んで加速した拳で敵1体を近距離から殴る。25%の確率で相手を混乱状態にする。", s2: ["蟻の大群", 165, "creepy"], d2: "蟻の大群で敵全体を遠距離から襲う。20%の確率で相手を麻痺状態にする。", ab: ["蟻の絆", "味方全員が健在な間、自分の与えるダメージが1.2倍になる。"] });
}
export const MVWASP_NAMES = ["ワスプ", "わすぷ", "Wasp", "The Wasp"];
export function mvWaspCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "羽ばたくヒーロー", classId: "hero", elementId: "wind", subElementId: "thunder", hp: 245, atk: 35, spd: 47, form: "humanoid", species: "mvwasp", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#23232e", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["スティンガーブラスト", 250, "thunder"], d1: "手のひらの電撃で敵1体を遠距離から撃つ。25%の確率で相手を麻痺状態にする。", s2: ["羽音の攪乱", 160, "wind"], d2: "高速の羽音で敵全体を遠距離から攪乱する。20%の確率で相手を混乱状態にする。", ab: ["ワスプの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const BATCH27_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [STSLAGAVULIN_NAMES, stsLagavulinCard], [STSGREMLINNOB_NAMES, stsGremlinNobCard],
  [STSGREMLINWIZARD_NAMES, stsGremlinWizardCard], [STSGREMLINMINION_NAMES, stsGremlinMinionCard],
  [STSGREMLINMAD_NAMES, stsGremlinMadCard], [STSSLIMEBOSS_NAMES, stsSlimeBossCard],
  [STSGUARDIAN_NAMES, stsGuardianCard], [STSHEXAGHOST_NAMES, stsHexaghostCard],
  [STSBRONZE_NAMES, stsBronzeCard], [STSCHAMP_NAMES, stsChampCard],
  [MVSPIDERMAN_NAMES, mvSpidermanCard], [MVIRONMAN_NAMES, mvIronmanCard],
  [MVCAPTAINAMERICA_NAMES, mvCaptainAmericaCard], [MVHULK_NAMES, mvHulkCard],
  [MVBLACKWIDOW_NAMES, mvBlackWidowCard], [MVHAWKEYE_NAMES, mvHawkeyeCard],
  [MVSTRANGE_NAMES, mvStrangeCard], [MVBLACKPANTHER_NAMES, mvBlackPantherCard],
  [MVANTMAN_NAMES, mvAntmanCard], [MVWASP_NAMES, mvWaspCard],
];
export function batch27Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH27_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
