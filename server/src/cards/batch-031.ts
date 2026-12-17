// @ts-nocheck
// バッチ31: テラフォーマーズ残り18 + VIVANT繰り上げ2
// カードデータ（作品別ファイル。旧 generate.ts L13160-L13266）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ31: テラフォーマーズ残り18 + VIVANT繰り上げ2 ----
// 乃木憂助・野崎守は既存カードのため無視し、VIVANT続き
// （柚木薫、黒須駿・ドラム・ノゴーン・ベキ・ノコルも既存
// のため飛ばしてバトラカ）を繰り上げて20枚。紅・ジェットは
// 他作品の同名カードがあるため作品名つき正規名＋
// collisions.ts候補選択に登録（裸名・ふりがなで候補表示）。
// ジョセフ・G・ニュートン以外19枚は生成ドット絵（背景あり・
// 顔可視）を sprite.tsx FULL_CARD_ART に所有。ジョセフは
// 絵が未生成（生成できなかったため）。
export const TFMICHELLE_NAMES = ["ミッシェル・K・デイヴス", "みっしぇる・k・でいゔす", "ミッシェル", "みっしぇる", "ミッシェル・デイヴス", "Michelle K. Davis"];
export function tfMichelleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バクダンオオアリの班長", classId: "hero", elementId: "battle", subElementId: "flame", hp: 280, atk: 39, spd: 36, form: "humanoid", species: "tfmichelle", skin: "#ffe0d0", hair: "#f6c945", primary: "#ffffff", secondary: "#c0272d", accent: "#d92b3a", s1: ["バクダンオオアリの爆発", 260, "flame"], d1: "触れた場所を爆発させて敵1体を近距離から吹き飛ばす。25%の確率で相手をやけど状態にする。", s2: ["第2班の号令", 0, "battle"], d2: "第2班の号令で味方全体のこうげきを1段階アップさせる。", ab: ["班長の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const TFADOLF_NAMES = ["アドルフ・ラインハルト", "あどるふ・らいんはると", "アドルフ", "あどるふ", "Adolf Reinhard"];
export function tfAdolfCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "デンキウナギの班長", classId: "hero", elementId: "thunder", subElementId: "water", hp: 275, atk: 40, spd: 34, form: "humanoid", species: "tfadolf", skin: "#ffe0d0", hair: "#f6e3a1", primary: "#ffffff", secondary: "#26355e", accent: "#7cc7ff", s1: ["デンキウナギの放電", 275, "thunder"], d1: "生物史上最強の電撃で敵1体を遠距離から焼く。25%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["電撃の棘", 165, "thunder"], d2: "電撃をまとった棘を敵全体へ遠距離から放つ。20%の確率で相手を麻痺状態にする。", ab: ["アドルフの執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const TFMARCOS_NAMES = ["マルコス・エリングラッド・ガルシア", "まるこす・えりんぐらっど・がるしあ", "マルコス", "まるこす", "マルコス・E・ガルシア", "Marcos Garcia"];
export function tfMarcosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アシダカグモの疾走", classId: "hero", elementId: "battle", subElementId: "wind", hp: 260, atk: 37, spd: 46, form: "humanoid", species: "tfmarcos", skin: "#ffe0d0", hair: "#f6c945", primary: "#ffffff", secondary: "#26355e", accent: "#7cc7ff", s1: ["アシダカグモの初速", 250, "battle"], d1: "圧倒的な初速で敵1体へ近距離から突っ込む。25%の確率で相手を恐怖状態にする。", s2: ["マルコスの声援", 0, "lovely"], d2: "マルコスの声援で味方全体のこうげきを1段階アップさせる。", ab: ["マルコスの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const TFALEX_NAMES = ["アレックス・カンドリ・スチュワート", "あれっくす・かんどり・すちゅわーと", "アレックス・スチュワート", "あれっくす・すちゅわーと", "Alex Stewart"];
export function tfAlexCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オウギワシの翼", classId: "hero", elementId: "wind", subElementId: "battle", hp: 255, atk: 36, spd: 44, form: "humanoid", species: "tfalex", skin: "#ffe0d0", hair: "#2e7d4f", primary: "#ffffff", secondary: "#2a9d8a", accent: "#7cc7ff", s1: ["オウギワシの急降下", 255, "wind"], d1: "鷲の翼で急降下し敵1体を近距離から掴み裂く。25%の確率で相手を混乱状態にする。", s2: ["鷲の羽ばたき", 170, "wind"], d2: "鷲の羽ばたきの突風で敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["鷲の急所", "クリティカル率が30%になる。"] });
}
export const TFONIZUKA_NAMES = ["鬼塚慶次", "おにづかけいじ", "オニヅカケイジ", "鬼塚", "おにづか", "Onizuka Keiji"];
export function tfOnizukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "モンハナシャコの拳", classId: "hero", elementId: "battle", subElementId: "water", hp: 270, atk: 39, spd: 38, form: "humanoid", species: "tfonizuka", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#ffffff", secondary: "#26355e", accent: "#2a9d8a", s1: ["モンハナシャコのパンチ", 270, "battle"], d1: "シャコの拳で敵1体を近距離から砕く。25%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["ライト級の連打", 180, "battle"], d2: "元世界王者の連打で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["鬼塚の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const TFSANJO_NAMES = ["三条加奈子", "さんじょうかなこ", "サンジョウカナコ", "加奈子", "かなこ", "Sanjo Kanako"];
export function tfSanjoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハリオアマツバメの翼", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 250, atk: 35, spd: 47, form: "humanoid", species: "tfsanjo", skin: "#ffe0d0", hair: "#3a2a6e", primary: "#ffffff", secondary: "#26355e", accent: "#d92b3a", s1: ["ハリオアマツバメの疾翔", 240, "wind"], d1: "燕の翼で高速飛行し敵1体を近距離から切り裂く。25%の確率で相手を混乱状態にする。", s2: ["燕の羽音", 160, "wind"], d2: "燕の羽音の振動で敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", ab: ["加奈子の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const TFSYLVESTER_NAMES = ["シルヴェスター・アシモフ", "しるゔぇすたー・あしもふ", "シルヴェスター", "しるゔぇすたー", "Sylvester Asimov"];
export function tfSylvesterCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "タスマニアン・キング・クラブ", classId: "hero", elementId: "earth", subElementId: "metal", hp: 295, atk: 40, spd: 28, form: "humanoid", species: "tfsylvester", skin: "#f2c79b", hair: "#a84a2a", primary: "#ffffff", secondary: "#26355e", accent: "#f4c92f", s1: ["キングクラブの鋏", 265, "earth"], d1: "巨大な蟹の鋏で敵1体を近距離から挟み砕く。25%の確率で相手を恐怖状態にする。", s2: ["第3班の号令", 0, "battle"], d2: "第3班の号令で味方全体のこうげきを1段階アップさせる。", ab: ["キングクラブの甲殻", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const TFIVAN_NAMES = ["イワン・ペレペルキナ", "いわん・ぺれぺるきな", "イワン", "いわん", "Ivan Perepelkina"];
export function tfIvanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チョウセンアサガオの幻覚", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 260, atk: 36, spd: 33, form: "humanoid", species: "tfivan", skin: "#ffe0d0", hair: "#8a8a9a", primary: "#23232e", secondary: "#ffffff", accent: "#9a5cf0", s1: ["チョウセンアサガオの幻覚", 235, "psycho"], d1: "幻覚を見せて敵1体を遠距離から惑わす。25%の確率で相手を幻状態にする。", s2: ["幻覚の花粉", 175, "psycho"], d2: "幻覚の花粉で敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", ab: ["イワンの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。"] });
}
export const TFLIU_NAMES = ["劉翊武", "りゅういーうー", "リュウイーウー", "劉将軍", "りゅうしょうぐん", "Liu Yiwu"];
export function tfLiuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヒョウモンダコの将軍", classId: "hero", elementId: "water", subElementId: "dark", hp: 285, atk: 39, spd: 35, form: "humanoid", species: "tfliu", skin: "#f2c79b", hair: "#23232e", primary: "#26355e", secondary: "#23232e", accent: "#7cc7ff", s1: ["ヒョウモンダコの毒手", 255, "water"], d1: "青い輪の触手で敵1体を近距離から締め上げる。25%の確率で相手を毒状態にする。", s2: ["中国拳法の連撃", 185, "battle"], d2: "中国拳法の連撃で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["劉将軍の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const TFJOSEPH_NAMES = ["ジョセフ・G・ニュートン", "じょせふ・g・にゅーとん", "ジョセフ・ニュートン", "じょせふ・にゅーとん", "Joseph G. Newton"];
export function tfJosephCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人類の到達点", classId: "hero", elementId: "battle", subElementId: "light", hp: 290, atk: 40, spd: 42, form: "humanoid", species: "tfjoseph", skin: "#ffe0d0", hair: "#f6c945", primary: "#c0c8d4", secondary: "#26355e", accent: "#f4c92f", s1: ["ニュートンの剣", 285, "battle"], d1: "人類の到達点の剣で敵1体を近距離から斬り伏せる。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["ジョセフの号令", 0, "light"], d2: "ジョセフの号令で味方全体のこうげきを1段階アップさせる。", ab: ["人類到達点の加護", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const TFEVA_NAMES = ["エヴァ・フロスト", "えゔぁ・ふろすと", "エヴァ（テラフォーマーズ）", "えゔぁ（テラフォーマーズ）", "Eva Frost"];
export function tfEvaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "プラナリアの再生", classId: "hero", elementId: "lovely", subElementId: "water", hp: 245, atk: 33, spd: 36, form: "humanoid", species: "tfeva", skin: "#ffe0d0", hair: "#f6e3a1", primary: "#ffffff", secondary: "#26355e", accent: "#7cc7ff", s1: ["プラナリアの再生", 180, "lovely"], d1: "プラナリアの再生力で味方全体のHPを回復する。", s2: ["エヴァの叫び", 210, "battle"], d2: "退きなさいと叫び敵1体を遠距離から怯ませる。25%の確率で相手を恐怖状態にする。", ab: ["エヴァの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const TFHONG_NAMES = ["紅（テラフォーマーズ）", "ほん（テラフォーマーズ）", "テラフォーマーズの紅", "Hong (Terra Formars)"];
export function tfHongCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "細菌型の少女", classId: "mage", elementId: "horror", subElementId: "dark", hp: 250, atk: 34, spd: 38, form: "humanoid", species: "tfhong", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#c0272d", accent: "#3ecf5a", s1: ["細菌の霧", 230, "horror"], d1: "細菌の霧で敵1体を遠距離から蝕む。25%の確率で相手を毒状態にする。", s2: ["紅の細菌散布", 165, "horror"], d2: "細菌を散布し敵全体を遠距離から蝕む。20%の確率で相手を毒状態にする。", ab: ["細菌の悪戯", "攻撃が命中したとき、25%の確率で相手を毒状態にする。"] });
}
export const TFBAO_NAMES = ["爆致嵐", "ばお・つーらん", "バオ・ツーラン", "ばおつーらん", "Bao Tsuran"];
export function tfBaoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チャツボボヤの出芽", classId: "hero", elementId: "creepy", subElementId: "water", hp: 265, atk: 36, spd: 30, form: "humanoid", species: "tfbao", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#e8862a", s1: ["出芽の増殖", 245, "creepy"], d1: "出芽で増えた体で敵1体を近距離から押し潰す。25%の確率で相手を混乱状態にする。", s2: ["ボヤの群れ", 170, "creepy"], d2: "ボヤの群れで敵全体を近距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["爆致嵐の吸収", "与えたダメージの25%だけ自分のHPが回復する。"] });
}
export const TFJET_NAMES = ["ジェット（テラフォーマーズ）", "じぇっと（テラフォーマーズ）", "テラフォーマーズのジェット", "Jet (Terra Formars)"];
export function tfJetCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ニシキテッポウエビの衝撃波", classId: "hero", elementId: "water", subElementId: "thunder", hp: 260, atk: 37, spd: 40, form: "humanoid", species: "tfjet", skin: "#e8b48c", hair: "#23232e", primary: "#ffffff", secondary: "#26355e", accent: "#7cc7ff", s1: ["テッポウエビの衝撃波", 260, "water"], d1: "テッポウエビの衝撃波で敵1体を遠距離から撃つ。25%の確率で相手を麻痺状態にする。", s2: ["ソナーの波紋", 165, "water"], d2: "ソナーの波紋で敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["ジェットの急所", "クリティカル率が30%になる。"] });
}
export const TFYAEKO_NAMES = ["八重子", "やえこ", "ヤエコ", "柳瀬川八恵子", "やなせがわやえこ", "Yaeko Yanasegawa"];
export function tfYaekoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シマスカンクの匂い", classId: "hero", elementId: "horror", subElementId: "lovely", hp: 248, atk: 33, spd: 37, form: "humanoid", species: "tfyaeko", skin: "#ffe0d0", hair: "#f6e3a1", primary: "#e8e2d0", secondary: "#8a8a9a", accent: "#23232e", s1: ["シマスカンクの噴射", 225, "horror"], d1: "スカンクの匂いを敵1体へ遠距離から噴射する。25%の確率で相手を混乱状態にする。", s2: ["八重子の手当て", 175, "lovely"], d2: "八重子の手当てで味方1体のHPを回復する。", ab: ["八重子の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const TFALEXANDER_NAMES = ["アレクサンドル・アシモフ", "あれくさんどる・あしもふ", "アレクサンドル", "あれくさんどる", "Alexander Asimov"];
export function tfAlexanderCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スマトラオオヒラタクワガタ", classId: "hero", elementId: "battle", subElementId: "earth", hp: 285, atk: 40, spd: 32, form: "humanoid", species: "tfalexander", skin: "#f2c79b", hair: "#a84a2a", primary: "#ffffff", secondary: "#26355e", accent: "#23232e", s1: ["クワガタの大顎", 275, "battle"], d1: "クワガタの大顎で敵1体を近距離から挟み砕く。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["アシモフの咆哮", 175, "battle"], d2: "アシモフの咆哮で敵全体を近距離から怯ませる。20%の確率で相手を恐怖状態にする。", ab: ["アレクサンドルの執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const TFKUSAMA_NAMES = ["草間朝太郎", "くさまあさたろう", "クサマアサタロウ", "草間", "くさま", "Asataro Kusama"];
export function tfKusamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ワシミミズクの免許皆伝", classId: "hero", elementId: "wind", subElementId: "dark", hp: 280, atk: 38, spd: 39, form: "humanoid", species: "tfkusama", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["ワシミミズクの爪", 260, "wind"], d1: "ミミズクの爪で敵1体を近距離から切り裂く。25%の確率で相手を恐怖状態にする。", s2: ["夜の羽音", 170, "dark"], d2: "夜の羽音で敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", ab: ["免許皆伝の急所", "クリティカル率が30%になる。"] });
}
export const TFHONGO_NAMES = ["本郷丈一", "ほんごうじょういち", "ホンゴウジョウイチ", "Joichi Hongo"];
export function tfHongoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サバクトビバッタの脚", classId: "hero", elementId: "battle", subElementId: "wind", hp: 265, atk: 37, spd: 45, form: "humanoid", species: "tfhongo", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#ffffff", secondary: "#26355e", accent: "#7cc7ff", s1: ["タイガーショット", 255, "battle"], d1: "バッタの脚力の蹴りで敵1体を近距離から弾く。25%の確率で相手を麻痺状態にする。", s2: ["バッタの跳躍蹴り", 175, "wind"], d2: "跳躍蹴りで敵全体を近距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["本郷の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const VVYUZUKI_NAMES = ["柚木薫", "ゆずきかおる", "ユズキカオル", "薫", "かおる", "Kaoru Yuzuki"];
export function vvYuzukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バルカの医師", classId: "priest", elementId: "lovely", subElementId: "light", hp: 252, atk: 32, spd: 34, form: "humanoid", species: "vvyuzuki", skin: "#ffe0d0", hair: "#23232e", primary: "#7a1a3a", secondary: "#26355e", accent: "#d92b3a", s1: ["薫の手当て", 190, "lovely"], d1: "医師の手当てで味方1体のHPを回復する。", s2: ["医療の祈り", 170, "light"], d2: "医療の祈りで味方全体のHPを回復する。", ab: ["薫の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const VVBATORAKA_NAMES = ["バトラカ", "ばとらか", "バトラカ（VIVANT）", "ばとらか（VIVANT）", "Batoraka"];
export function vvBatorakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サングラスの幹部", classId: "hero", elementId: "dark", subElementId: "faker", hp: 268, atk: 35, spd: 31, form: "humanoid", species: "vvbatoraka", skin: "#e8b48c", hair: "#3a3a3a", primary: "#7a1a3a", secondary: "#23232e", accent: "#f4c92f", s1: ["バトラカの号令", 0, "dark"], d1: "バトラカの号令で味方全体のこうげきを1段階アップさせる。", s2: ["テントの追跡", 230, "faker"], d2: "テントの追跡で敵1体を遠距離から追い詰める。25%の確率で相手を恐怖状態にする。", ab: ["バトラカの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const BATCH31_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [TFMICHELLE_NAMES, tfMichelleCard], [TFADOLF_NAMES, tfAdolfCard],
  [TFMARCOS_NAMES, tfMarcosCard], [TFALEX_NAMES, tfAlexCard],
  [TFONIZUKA_NAMES, tfOnizukaCard], [TFSANJO_NAMES, tfSanjoCard],
  [TFSYLVESTER_NAMES, tfSylvesterCard], [TFIVAN_NAMES, tfIvanCard],
  [TFLIU_NAMES, tfLiuCard], [TFJOSEPH_NAMES, tfJosephCard],
  [TFEVA_NAMES, tfEvaCard], [TFHONG_NAMES, tfHongCard],
  [TFBAO_NAMES, tfBaoCard], [TFJET_NAMES, tfJetCard],
  [TFYAEKO_NAMES, tfYaekoCard], [TFALEXANDER_NAMES, tfAlexanderCard],
  [TFKUSAMA_NAMES, tfKusamaCard], [TFHONGO_NAMES, tfHongoCard],
  [VVYUZUKI_NAMES, vvYuzukiCard], [VVBATORAKA_NAMES, vvBatorakaCard],
];
export function batch31Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH31_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
