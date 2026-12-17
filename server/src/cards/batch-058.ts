// @ts-nocheck
// バッチ58: SEKIRO残り6枚＋スプラトゥーン14枚
// カードデータ（作品別ファイル。旧 generate.ts L15918-L16013）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ58: SEKIRO残り6枚＋スプラトゥーン14枚 ----
// ふりがな・フリガナ・中黒なしでも召喚可（別名は
// ALIAS_CANONICAL にも登録し正規名へ寄せる）。各キャラ
// 画像を1人ずつ調べ、生成ドット絵20枚（背景あり・顔可視）
// を sprite.tsx FULL_CARD_ART に所有。SEKIRO勢は
// 「忍びの覚悟」、スプラトゥーン勢は「インクの勢い」
// （どちらもHP半分以下で与ダメージ+12%、battle.tsx
// skShinobiMult / sptInkMult）。
export const SKHIBULL_NAMES = ["火牛", "ひうし", "ヒウシ", "火牛（SEKIRO）", "SEKIROの火牛", "Blazing Bull"];
export function skhibullCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "葦名城の火牛", classId: "monster", elementId: "flame", subElementId: "earth", hp: 274, atk: 40, spd: 30, form: "beast", species: "skhibull", skin: "#3a2a2a", hair: "#23232e", primary: "#23232e", secondary: "#c9a227", accent: "#f4532a", s1: ["火牛の炎突進", 246, "flame"], d1: "燃える角で敵1体を近距離から突き上げる。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["火牛の藁炎", 186, "earth"], d2: "燃える藁を振り回して敵全体を近距離から薙ぎ払う。", ab: ["火牛の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKJUZOU_NAMES = ["うわばみの重蔵", "うわばみのじゅうぞう", "ウワバミノジュウゾウ", "重蔵", "じゅうぞう", "うわばみの重蔵（SEKIRO）", "SEKIROのうわばみの重蔵", "Juzou the Drunkard"];
export function skjuzouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "うわばみの酒豪", classId: "knight", elementId: "battle", subElementId: "water", hp: 272, atk: 39, spd: 24, form: "humanoid", species: "skjuzou", skin: "#f2c79b", hair: "#23232e", primary: "#5e2a3a", secondary: "#e8e2d0", accent: "#7cc7ff", s1: ["重蔵の大太刀", 242, "battle"], d1: "大太刀で敵1体を近距離から叩き斬る。", s2: ["重蔵の酒吹き", 180, "water"], d2: "酒を吹きかけて敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["重蔵の吸収", "与えたダメージの25%分、自分のHPを回復する。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKKOYOU_NAMES = ["孤影衆", "こえいしゅう", "コエイシュウ", "孤影衆（SEKIRO）", "SEKIROの孤影衆", "孤影衆 太刀足", "Lone Shadow"];
export function skkoyouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "内府の孤影衆", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 254, atk: 37, spd: 47, form: "humanoid", species: "skkoyou", skin: "#f2c79b", hair: "#23232e", primary: "#3a2a5e", secondary: "#23232e", accent: "#9a5cf0", s1: ["孤影衆の居合", 238, "dark"], d1: "居合斬りで敵1体を近距離から切り裂く。20%の確率で相手を恐怖状態にする。", s2: ["孤影衆の毒霧蹴り", 182, "wind"], d2: "毒霧をまとった蹴りで敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["孤影衆の身捌き", "25%の確率で攻撃を回避する。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKSHICHINON_NAMES = ["七本槍・山内式部利勝", "七本槍山内式部利勝", "しちほんやり・やまうちしきぶとしかつ", "しちほんやりやまうちしきぶとしかつ", "山内式部利勝", "やまうちしきぶとしかつ", "葦名七本槍", "あしなしちほんやり", "Seven Ashina Spears"];
export function skshichihonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "葦名七本槍", classId: "knight", elementId: "battle", subElementId: "metal", hp: 268, atk: 39, spd: 34, form: "humanoid", species: "skshichihon", skin: "#f2c79b", hair: "#23232e", primary: "#26355e", secondary: "#5a5a72", accent: "#f4c92f", s1: ["七本槍の十字槍", 244, "battle"], d1: "十字槍で敵1体を近距離から突く。使用後は1ターン休む。", s2: ["七本槍の槍旋風", 184, "wind"], d2: "槍の旋風で敵全体を近距離から薙ぎ払う。", ab: ["七本槍の急所", "急所を突く勘でクリティカル率が30%になる。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKKATCHU_NAMES = ["甲冑武者", "かっちゅうむしゃ", "カッチュウムシャ", "甲冑武者（SEKIRO）", "SEKIROの甲冑武者", "Armoured Warrior"];
export function skkatchuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "西洋甲冑の武者", classId: "knight", elementId: "metal", subElementId: "battle", hp: 274, atk: 38, spd: 22, form: "humanoid", species: "skkatchu", skin: "#ffe0d0", hair: "#6d4c41", primary: "#8a94a8", secondary: "#5a5a72", accent: "#d92b3a", s1: ["甲冑武者の大剣", 240, "metal"], d1: "大剣で敵1体を近距離から叩き斬る。", s2: ["甲冑武者の睨み", 0, "battle"], d2: "甲冑越しの睨みで敵全体のこうげきを1段階低下させる。", ab: ["甲冑武者の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKDOJUN_NAMES = ["道順", "どうじゅん", "ドウジュン", "道順（SEKIRO）", "SEKIROの道順", "Doujun"];
export function skdojunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "捨て牢の外科医", classId: "mage", elementId: "horror", subElementId: "psycho", hp: 252, atk: 35, spd: 36, form: "humanoid", species: "skdojun", skin: "#ffe0d0", hair: "#23232e", primary: "#2e5a3a", secondary: "#e8e2d0", accent: "#d92b3a", s1: ["道順の赤成り玉", 232, "horror"], d1: "赤成り玉の実験で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。", s2: ["道順の実験薬", 174, "light"], d2: "実験薬で味方1体のHPを回復する。", ab: ["道順の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTINKLING_NAMES = ["インクリング", "いんくりんぐ", "インクリング（スプラトゥーン）", "スプラトゥーンのインクリング", "Inkling"];
export function sptinklingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イカの若者", classId: "hero", elementId: "water", subElementId: "brave", hp: 258, atk: 37, spd: 44, form: "humanoid", species: "sptinkling", skin: "#ffe0d0", hair: "#f07f2e", primary: "#f07f2e", secondary: "#26355e", accent: "#7cc7ff", s1: ["インクリングのスプラシューター", 236, "water"], d1: "スプラシューターで敵1体を遠距離から撃つ。", s2: ["インクリングのボム投げ", 184, "flame"], d2: "ボムを投げて敵全体を遠距離から爆破する。20%の確率で相手をやけど状態にする。", ab: ["インクリングの身捌き", "イカダッシュで25%の確率で攻撃を回避する。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTOCTOLING_NAMES = ["オクトリング", "おくとりんぐ", "オクトリング（スプラトゥーン）", "スプラトゥーンのオクトリング", "Octoling"];
export function sptoctolingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "タコの若者", classId: "assassin", elementId: "water", subElementId: "dark", hp: 256, atk: 37, spd: 45, form: "humanoid", species: "sptoctoling", skin: "#ffe0d0", hair: "#e84a7a", primary: "#e84a7a", secondary: "#23232e", accent: "#f49ac1", s1: ["オクトリングのローラー", 240, "water"], d1: "ローラーで敵1体を近距離から轢く。", s2: ["オクトリングのタコ足払い", 180, "earth"], d2: "タコ足払いで敵全体を近距離から転ばせる。", ab: ["オクトリングの急所", "急所を突く勘でクリティカル率が30%になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTAORI_NAMES = ["アオリ", "あおり", "アオリ（スプラトゥーン）", "スプラトゥーンのアオリ", "Callie"];
export function sptaoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シオカラーズのお気楽担当", classId: "mage", elementId: "lovely", subElementId: "water", hp: 254, atk: 36, spd: 40, form: "humanoid", species: "sptaori", skin: "#ffe0d0", hair: "#23232e", primary: "#e84a9a", secondary: "#23232e", accent: "#f49ac1", s1: ["アオリのマイクパフォーマンス", 234, "lovely"], d1: "マイクパフォーマンスで敵1体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["アオリのシオカラ節", 186, "lovely"], d2: "シオカラ節で敵全体を遠距離から打つ。", ab: ["アオリの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTHOTARU_NAMES = ["ホタル", "ほたる", "ホタル（スプラトゥーン）", "スプラトゥーンのホタル", "Marie"];
export function spthotaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シオカラーズのツッコミ担当", classId: "mage", elementId: "lovely", subElementId: "wind", hp: 254, atk: 36, spd: 38, form: "humanoid", species: "spthotaru", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#3ecf5a", secondary: "#e8e8f0", accent: "#b8f04a", s1: ["ホタルの冷静なツッコミ", 232, "lovely"], d1: "冷静なツッコミで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ホタルのシオカラ節", 184, "wind"], d2: "シオカラ節で敵全体を遠距離から打つ。", ab: ["ホタルの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTHIME_NAMES = ["ヒメ", "ひめ", "ヒメ（スプラトゥーン）", "スプラトゥーンのヒメ", "ホウズキ・ヒメ", "ホウズキヒメ", "ほうずき・ひめ", "ほうずきひめ", "Pearl"];
export function spthimeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テンタクルズの天才ラッパー", classId: "mage", elementId: "lovely", subElementId: "thunder", hp: 250, atk: 38, spd: 42, form: "humanoid", species: "spthime", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#f49ac1", accent: "#f4c92f", s1: ["ヒメの高速ラップ", 242, "thunder"], d1: "高速ラップで敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["ヒメの王冠ビーム", 182, "lovely"], d2: "王冠ビームで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ヒメの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTIIDA_NAMES = ["イイダ", "いいだ", "イイダ（スプラトゥーン）", "スプラトゥーンのイイダ", "Marina"];
export function sptiidaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "テンタクルズのDJ", classId: "mage", elementId: "water", subElementId: "psycho", hp: 258, atk: 36, spd: 36, form: "humanoid", species: "sptiida", skin: "#8a5a3a", hair: "#2e8a7a", primary: "#23232e", secondary: "#2e8a7a", accent: "#7cc7ff", s1: ["イイダのDJミックス", 186, "psycho"], d1: "DJミックスで敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", s2: ["イイダの手当て", 176, "water"], d2: "手当てで味方1体のHPを回復する。", ab: ["イイダの絆", "味方全員が立っている間、こうげきが1.2倍になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTFUUKA_NAMES = ["フウカ", "ふうか", "フウカ（スプラトゥーン）", "スプラトゥーンのフウカ", "Shiver"];
export function sptfuukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "すりみ連合のサメ使い", classId: "assassin", elementId: "water", subElementId: "dark", hp: 256, atk: 37, spd: 41, form: "humanoid", species: "sptfuuka", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#7cc7ff", accent: "#d92b3a", s1: ["フウカの扇子斬り", 238, "dark"], d1: "扇子で敵1体を近距離から切り裂く。", s2: ["フウカのサメライド", 186, "water"], d2: "サメライドで敵全体を遠距離から突っ込む。", ab: ["フウカの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTUTSUHO_NAMES = ["ウツホ", "うつほ", "ウツホ（スプラトゥーン）", "スプラトゥーンのウツホ", "Frye"];
export function sptutsuhoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "すりみ連合の太鼓打ち", classId: "hero", elementId: "flame", subElementId: "wind", hp: 254, atk: 37, spd: 43, form: "humanoid", species: "sptutsuho", skin: "#c98a5a", hair: "#f4c92f", primary: "#f4c92f", secondary: "#d92b3a", accent: "#f07f2e", s1: ["ウツホの太鼓乱打", 236, "flame"], d1: "太鼓乱打で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ウツホのウツボ召喚", 184, "water"], d2: "ウツボを召喚して敵全体を遠距離から打つ。", ab: ["ウツホの執念", "ダメージを受けるたび、こうげきが1段階アップする。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTMANTARO_NAMES = ["マンタロー", "まんたろー", "マンタロー（スプラトゥーン）", "スプラトゥーンのマンタロー", "Big Man"];
export function sptmantaroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "すりみ連合のマンタ", classId: "monster", elementId: "water", subElementId: "earth", hp: 272, atk: 38, spd: 28, form: "beast", species: "sptmantaro", skin: "#8a94a8", hair: "#5a5a72", primary: "#8a94a8", secondary: "#ffffff", accent: "#d92b3a", s1: ["マンタローのマンタ突進", 242, "water"], d1: "マンタ突進で敵1体を近距離から吹き飛ばす。", s2: ["マンタローの波乗り", 184, "water"], d2: "波乗りで敵全体を遠距離から打つ。", ab: ["マンタローの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTJUDGE_NAMES = ["ジャッジくん", "じゃっじくん", "ジャッジくん（スプラトゥーン）", "スプラトゥーンのジャッジくん", "Judd"];
export function sptjudgeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勝敗をジャッジする猫", classId: "monster", elementId: "normal", subElementId: "lovely", hp: 262, atk: 35, spd: 30, form: "beast", species: "sptjudge", skin: "#ffffff", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#e84a9a", s1: ["ジャッジくんの判定旗", 230, "normal"], d1: "判定旗を振って敵1体を遠距離から打つ。", s2: ["ジャッジくんの昼寝", 0, "lovely"], d2: "昼寝の安心感で味方全体のこうげきを1段階アップさせる。", ab: ["ジャッジくんの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTKOJUDGE_NAMES = ["コジャッジくん", "こじゃっじくん", "コジャッジくん（スプラトゥーン）", "スプラトゥーンのコジャッジくん", "Li'l Judd"];
export function sptkojudgeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さなジャッジ猫", classId: "monster", elementId: "normal", subElementId: "lovely", hp: 248, atk: 34, spd: 38, form: "beast", species: "sptkojudge", skin: "#ffffff", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#3ecf5a", s1: ["コジャッジくんの小旗", 228, "normal"], d1: "小旗を振って敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["コジャッジくんの応援旗", 0, "lovely"], d2: "応援旗の圧で敵全体のすばやさを1段階低下させる。", ab: ["コジャッジくんの絆", "味方全員が立っている間、こうげきが1.2倍になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTSHIOKARA_NAMES = ["シオカラーズ", "しおからーず", "シオカラーズ（スプラトゥーン）", "スプラトゥーンのシオカラーズ", "Squid Sisters"];
export function sptshiokaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハイカラのアイドルデュオ", classId: "mage", elementId: "lovely", subElementId: "water", hp: 266, atk: 38, spd: 40, form: "humanoid", species: "sptshiokara", skin: "#ffe0d0", hair: "#23232e", primary: "#e84a9a", secondary: "#3ecf5a", accent: "#f4c92f", s1: ["シオカラーズのデュエット", 244, "lovely"], d1: "デュエットで敵1体を遠距離から魅了する。使用後は1ターン休む。20%の確率で相手を興奮状態にする。", s2: ["シオカラーズの合唱", 188, "lovely"], d2: "合唱で敵全体を遠距離から打つ。", ab: ["シオカラーズの絆", "味方全員が立っている間、こうげきが1.2倍になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTTENTACLES_NAMES = ["テンタクルズ", "てんたくるず", "テンタクルズ（スプラトゥーン）", "スプラトゥーンのテンタクルズ", "Off the Hook"];
export function spttentaclesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハイカラスクエアのデュオ", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 266, atk: 38, spd: 41, form: "humanoid", species: "spttentacles", skin: "#ffe0d0", hair: "#ffffff", primary: "#f49ac1", secondary: "#2e8a7a", accent: "#f4c92f", s1: ["テンタクルズのラップ＆DJ", 244, "psycho"], d1: "ラップとDJで敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を混乱状態にする。", s2: ["テンタクルズのビート", 188, "thunder"], d2: "ビートで敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["テンタクルズの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SPTSURIMI_NAMES = ["すりみ連合", "すりみれんごう", "スリミレンゴウ", "すりみ連合（スプラトゥーン）", "スプラトゥーンのすりみ連合", "Deep Cut"];
export function sptsurimiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バンカラの祭りトリオ", classId: "hero", elementId: "water", subElementId: "flame", hp: 270, atk: 39, spd: 39, form: "humanoid", species: "sptsurimi", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["すりみ連合の祭囃子", 246, "flame"], d1: "祭囃子で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["すりみ連合のすりみ踊り", 188, "water"], d2: "すりみ踊りで敵全体を遠距離から打つ。", ab: ["すりみ連合の絆", "味方全員が立っている間、こうげきが1.2倍になる。インクの勢い：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const BATCH58_CARDS: [string[], (name: string) => GeneratedCard][] = [[SKHIBULL_NAMES, skhibullCard], [SKJUZOU_NAMES, skjuzouCard], [SKKOYOU_NAMES, skkoyouCard], [SKSHICHINON_NAMES, skshichihonCard], [SKKATCHU_NAMES, skkatchuCard], [SKDOJUN_NAMES, skdojunCard], [SPTINKLING_NAMES, sptinklingCard], [SPTOCTOLING_NAMES, sptoctolingCard], [SPTAORI_NAMES, sptaoriCard], [SPTHOTARU_NAMES, spthotaruCard], [SPTHIME_NAMES, spthimeCard], [SPTIIDA_NAMES, sptiidaCard], [SPTFUUKA_NAMES, sptfuukaCard], [SPTUTSUHO_NAMES, sptutsuhoCard], [SPTMANTARO_NAMES, sptmantaroCard], [SPTJUDGE_NAMES, sptjudgeCard], [SPTKOJUDGE_NAMES, sptkojudgeCard], [SPTSHIOKARA_NAMES, sptshiokaraCard], [SPTTENTACLES_NAMES, spttentaclesCard], [SPTSURIMI_NAMES, sptsurimiCard]];
export function batch58Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH58_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
