// @ts-nocheck
// バッチ37: 第五人格残り13枚＋DBD7枚
// カードデータ（作品別ファイル。旧 generate.ts L13801-L13906）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ37: 第五人格残り13枚＋DBD7枚 ----
// 第五人格（傭兵〜呪術師）13枚とDBD（トラッパー〜
// ハントレス）7枚で新規20枚。レイスはAPEXのレイスと
// 同名のため作品名つき正規名＋collisions.ts候補選択に
// 登録（裸名・ふりがなで候補表示）。ハントレスは絵が
// 生成できず未生成（通常スプライト表示）、他19枚は
// 生成ドット絵（背景あり・顔可視）を sprite.tsx
// FULL_CARD_ART に所有。
export const IDVMERCENARY_NAMES = ["傭兵", "ようへい", "ヨウヘイ", "傭兵（第五人格）", "ナワーブ・サベダー", "なわーぶ・さべだー", "ナワーブサベダー"];
export function idvMercenaryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の傭兵", classId: "hero", elementId: "battle", subElementId: "wind", hp: 268, atk: 36, spd: 38, form: "humanoid", species: "idvmercenary", skin: "#f2c79b", hair: "#6b4a2a", primary: "#2e7d4f", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["肘当てダッシュ", 216, "battle"], d1: "肘当てで加速して敵1体に近距離から体当たりする。25%の確率で相手を恐怖状態にする。", s2: ["戦場の救助", 0, "lovely"], d2: "仲間を救助する勢いで味方全体のこうげきを1段階アップさせる。", ab: ["傭兵の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const IDVCOORDINATOR_NAMES = ["空軍", "くうぐん", "クウグン", "空軍（第五人格）", "マルタ・ベハンフィール", "まるた・べはんふぃーる", "マルタベハンフィール"];
export function idvCoordinatorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の空軍", classId: "hero", elementId: "wind", subElementId: "battle", hp: 254, atk: 33, spd: 36, form: "humanoid", species: "idvcoordinator", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#5d4037", secondary: "#ffffff", accent: "#7cc7ff", s1: ["信号銃の閃光", 188, "wind"], d1: "信号銃の閃光で敵1体を遠距離から眩ませる。25%の確率で相手を幻状態にする。", s2: ["航空支援の号令", 0, "battle"], d2: "航空支援の号令で味方全体のこうげきを1段階アップさせる。", ab: ["空軍の先手", "常に先手で攻撃する。"] });
}
export const IDVPRIESTESS_NAMES = ["祭司", "さいし", "サイシ", "祭司（第五人格）", "フィオナ・ギルマン", "ふぃおな・ぎるまん", "フィオナギルマン"];
export function idvPriestessCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の祭司", classId: "priest", elementId: "psycho", subElementId: "light", hp: 258, atk: 31, spd: 30, form: "humanoid", species: "idvpriestess", skin: "#ffe0d0", hair: "#b03a2a", primary: "#5e2a8a", secondary: "#23232e", accent: "#f4c92f", s1: ["聖なる門の加護", 154, "light"], d1: "聖なる門の加護で味方全体のHPを回復する。", s2: ["門の彼方の祈り", 208, "psycho"], d2: "門の彼方からの祈りの力で敵1体を遠距離から惑わす。25%の確率で相手を混乱状態にする。", ab: ["祭司の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const IDVMECHANIC_NAMES = ["機械技師", "きかいぎし", "キカイギシ", "機械技師（第五人格）", "トレイシー・レズニック", "とれいしー・れずにっく", "トレイシーレズニック"];
export function idvMechanicCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の機械技師", classId: "mage", elementId: "thunder", subElementId: "metal", hp: 248, atk: 30, spd: 33, form: "humanoid", species: "idvmechanic", skin: "#ffe0d0", hair: "#f6c945", primary: "#8a6a4a", secondary: "#3a3f4a", accent: "#7cc7ff", s1: ["ロボット人形の操作", 198, "thunder"], d1: "ロボット人形を操って敵1体を遠距離から打つ。25%の確率で相手を麻痺状態にする。", s2: ["暗号機の解読", 0, "metal"], d2: "暗号機を解読しきり、味方全体のこうげきを1段階アップさせる。", ab: ["機械技師の急所", "クリティカル率が30%になる。"] });
}
export const IDVFORWARD_NAMES = ["オフェンス", "おふぇんす", "オフェンス（第五人格）", "ウィリアム・エリス", "うぃりあむ・えりす", "ウィリアムエリス"];
export function idvForwardCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園のオフェンス", classId: "hero", elementId: "battle", subElementId: "earth", hp: 272, atk: 37, spd: 34, form: "humanoid", species: "idvforward", skin: "#8a5a3a", hair: "#23232e", primary: "#2a4d9b", secondary: "#f4c92f", accent: "#d92b3a", s1: ["全力ラグビータックル", 238, "battle"], d1: "全力のタックルで敵1体を近距離から吹き飛ばす。25%の確率で相手を恐怖状態にする。", s2: ["スクラムの咆哮", 146, "earth"], d2: "スクラムの咆哮で敵全体を遠距離からすくませる。20%の確率で相手を混乱状態にする。", ab: ["オフェンスの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const IDVMINDSEYE_NAMES = ["心眼", "しんがん", "シンガン", "心眼（第五人格）", "ヘレナ・アダムス", "へれな・あだむす", "ヘレナアダムス"];
export function idvMindseyeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の心眼", classId: "mage", elementId: "psycho", subElementId: "normal", hp: 246, atk: 27, spd: 29, form: "humanoid", species: "idvmindseye", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#b39ddb", s1: ["音の反響", 176, "psycho"], d1: "杖の音の反響で敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["杖の探知", 0, "normal"], d2: "杖の探知で敵の位置を暴き、味方全体のこうげきを1段階アップさせる。", ab: ["心眼の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const IDVPERFUMER_NAMES = ["調香師", "ちょうこうし", "チョウコウシ", "調香師（第五人格）", "ヴェラ・ナイール", "ゔぇら・ないーる", "ヴェラナイール"];
export function idvPerfumerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の調香師", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 252, atk: 29, spd: 35, form: "humanoid", species: "idvperfumer", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0c0", secondary: "#ffffff", accent: "#7cc7ff", s1: ["香水の手当て", 184, "lovely"], d1: "忘却の香水の香りで味方1体のHPを回復する。", s2: ["魅惑の香り", 202, "wind"], d2: "魅惑の香りで敵1体を遠距離から惑わす。25%の確率で相手を興奮状態にする。", ab: ["調香師の悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。"] });
}
export const IDVCOWBOY_NAMES = ["カウボーイ", "かうぼーい", "カウボーイ（第五人格）", "ケヴィン・アユソ", "けゔぃん・あゆそ", "ケヴィンアユソ"];
export function idvCowboyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園のカウボーイ", classId: "hero", elementId: "earth", subElementId: "wind", hp: 260, atk: 34, spd: 37, form: "humanoid", species: "idvcowboy", skin: "#c98a5a", hair: "#23232e", primary: "#8a4a2a", secondary: "#f6e3c0", accent: "#d92b3a", s1: ["投げ縄の救出", 222, "earth"], d1: "投げ縄で敵1体を遠距離から絡め取る。25%の確率で相手を麻痺状態にする。", s2: ["荒野の口笛", 0, "wind"], d2: "荒野の口笛で味方全体のこうげきを1段階アップさせる。", ab: ["カウボーイの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。"] });
}
export const IDVDANCER_NAMES = ["踊り子", "おどりこ", "オドリコ", "踊り子（第五人格）", "マルガレータ・ツェレ", "まるがれーた・つぇれ", "マルガレータツェレ"];
export function idvDancerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の踊り子", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 250, atk: 30, spd: 39, form: "humanoid", species: "idvdancer", skin: "#ffe0d0", hair: "#f6c945", primary: "#d92b3a", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["オルゴールの旋律", 168, "lovely"], d1: "オルゴールの旋律で敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", s2: ["情熱の舞踏", 226, "flame"], d2: "情熱の舞踏で敵1体を近距離から蹴り上げる。25%の確率で相手を火傷状態にする。", ab: ["舞踏の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const IDVSEER_NAMES = ["占い師", "うらないし", "ウラナイシ", "占い師（第五人格）", "イライ・クラーク", "いらい・くらーく", "イライクラーク"];
export function idvSeerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の占い師", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 256, atk: 32, spd: 31, form: "humanoid", species: "idvseer", skin: "#f2c79b", hair: "#6b4a2a", primary: "#3a3f4a", secondary: "#5e2a8a", accent: "#7cc7ff", s1: ["フクロウの守護", 0, "psycho"], d1: "相棒のフクロウの守護で味方全体のこうげきを1段階アップさせる。", s2: ["予言の視線", 212, "dark"], d2: "予言の視線で敵1体を遠距離から射抜く。25%の確率で相手を幻状態にする。", ab: ["占い師の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const IDVEMBALMER_NAMES = ["納棺師", "のうかんし", "ノウカンシ", "納棺師（第五人格）", "イソップ・カール", "いそっぷ・かーる", "イソップカール"];
export function idvEmbalmerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の納棺師", classId: "priest", elementId: "dark", subElementId: "normal", hp: 262, atk: 31, spd: 28, form: "humanoid", species: "idvembalmer", skin: "#ffe0d0", hair: "#b8bcc8", primary: "#3a3f4a", secondary: "#ffffff", accent: "#b39ddb", s1: ["納棺の儀式", 230, "dark"], d1: "納棺の儀式で敵1体を近距離から棺に誘う。25%の確率で相手を呪い状態にする。", s2: ["死化粧の手当て", 190, "normal"], d2: "丁寧な手当てで味方1体のHPを回復する。", ab: ["納棺師の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const IDVPROSPECTOR_NAMES = ["探鉱者", "たんこうしゃ", "タンコウシャ", "探鉱者（第五人格）", "ノートン・キャンベル", "のーとん・きゃんべる", "ノートンキャンベル"];
export function idvProspectorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の探鉱者", classId: "hero", elementId: "earth", subElementId: "metal", hp: 264, atk: 35, spd: 32, form: "humanoid", species: "idvprospector", skin: "#f2c79b", hair: "#3a2a1a", primary: "#5d4037", secondary: "#8a6a4a", accent: "#f4c92f", s1: ["磁石の反発", 218, "metal"], d1: "磁石の反発で敵1体を遠距離から弾き飛ばす。25%の確率で相手を麻痺状態にする。", s2: ["鉱脈の衝撃", 158, "earth"], d2: "鉱脈を叩く衝撃で敵全体を遠距離から揺らす。20%の確率で相手を混乱状態にする。", ab: ["探鉱者の執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const IDVENCHANTRESS_NAMES = ["呪術師", "じゅじゅつし", "ジュジュツシ", "呪術師（第五人格）", "パトリシア・ドーヴァル", "ぱとりしあ・どーゔぁる", "パトリシアドーヴァル"];
export function idvEnchantressCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荘園の呪術師", classId: "mage", elementId: "dark", subElementId: "creepy", hp: 258, atk: 34, spd: 30, form: "humanoid", species: "idvenchantress", skin: "#8a5a3a", hair: "#23232e", primary: "#ffffff", secondary: "#f4c92f", accent: "#b39ddb", s1: ["呪いの猿像", 234, "dark"], d1: "呪いの猿像の力で敵1体を遠距離から呪う。25%の確率で相手を呪い状態にする。", s2: ["呪術の囁き", 162, "creepy"], d2: "呪術の囁きで敵全体を遠距離から脅かす。20%の確率で相手を恐怖状態にする。", ab: ["呪術師の悪戯", "攻撃が命中したとき、25%の確率で相手を呪い状態にする。"] });
}
export const DBDTRAPPER_NAMES = ["トラッパー", "とらっぱー", "トラッパー（DBD）", "エヴァン・マクミラン", "えゔぁん・まくみらん", "エヴァンマクミラン"];
export function dbdTrapperCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エンティティの罠師", classId: "monster", elementId: "horror", subElementId: "earth", hp: 274, atk: 38, spd: 26, form: "humanoid", species: "dbdtrapper", skin: "#c98a5a", hair: "#3a2a1a", primary: "#3a3f4a", secondary: "#5d4037", accent: "#d92b3a", s1: ["ベアトラップ", 242, "horror"], d1: "仕掛けたベアトラップで敵1体を近距離から捕らえる。25%の確率で相手を麻痺状態にする。", s2: ["仕掛け罠の連鎖", 138, "horror"], d2: "仕掛け罠の連鎖で敵全体を遠距離から脅かす。20%の確率で相手を恐怖状態にする。", ab: ["トラッパーの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const DBDWRAITH_NAMES = ["レイス（DBD）", "レイス（Dead by Daylight）", "フィリップ・オジョモ", "ふぃりっぷ・おじょも", "フィリップオジョモ"];
export function dbdWraithCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霧の亡霊", classId: "monster", elementId: "dark", subElementId: "horror", hp: 262, atk: 35, spd: 39, form: "humanoid", species: "dbdwraith", skin: "#8a8f7a", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#7cc7ff", s1: ["嘆きの鐘", 196, "dark"], d1: "嘆きの鐘の音で敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["亡霊の奇襲", 236, "horror"], d2: "透明化からの奇襲で敵1体を近距離から襲う。25%の確率で相手を恐怖状態にする。", ab: ["霧渡りの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const DBDHILLBILLY_NAMES = ["ヒルビリー", "ひるびりー", "ヒルビリー（DBD）", "マックス・トンプソン", "まっくす・とんぷそん", "マックストンプソン"];
export function dbdHillbillyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "農場の狂気", classId: "monster", elementId: "horror", subElementId: "battle", hp: 270, atk: 39, spd: 33, form: "humanoid", species: "dbdhillbilly", skin: "#f2c79b", hair: "#6b4a2a", primary: "#3a4a5a", secondary: "#5d4037", accent: "#d92b3a", s1: ["チェーンソーの疾走", 248, "battle"], d1: "チェーンソーを振り回して疾走し、敵1体を近距離から斬る。25%の確率で相手を恐怖状態にする。", s2: ["ハンマーの一撃", 224, "horror"], d2: "ハンマーの一撃で敵1体を近距離から打つ。", ab: ["ヒルビリーの執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const DBDNURSE_NAMES = ["ナース", "なーす", "ナース（DBD）", "サリー・スミスソン", "さりー・すみすそん", "サリースミスソン"];
export function dbdNurseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霧の看護師", classId: "monster", elementId: "horror", subElementId: "psycho", hp: 256, atk: 36, spd: 34, form: "humanoid", species: "dbdnurse", skin: "#e8e0d8", hair: "#b8bcc8", primary: "#ffffff", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["ブリンクの奇襲", 232, "psycho"], d1: "ブリンクで瞬間移動して敵1体を近距離から襲う。25%の確率で相手を幻状態にする。", s2: ["骨鋸の投擲", 206, "horror"], d2: "骨鋸を投げて敵1体を遠距離から斬る。", ab: ["ナースの先手", "常に先手で攻撃する。"] });
}
export const DBDHAG_NAMES = ["ハグ", "はぐ", "ハグ（DBD）", "リサ・シャーウッド", "りさ・しゃーうっど", "リサシャーウッド"];
export function dbdHagCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "沼の魔女", classId: "monster", elementId: "creepy", subElementId: "earth", hp: 260, atk: 34, spd: 29, form: "humanoid", species: "dbdhag", skin: "#8a9a7a", hair: "#3a2a1a", primary: "#5d4037", secondary: "#2e7d4f", accent: "#f4c92f", s1: ["幻影の罠", 0, "creepy"], d1: "泥の幻影の罠で味方全体のこうげきを1段階アップさせる。", s2: ["沼の爪撃", 228, "creepy"], d2: "沼から飛び出して敵1体を近距離から爪で裂く。25%の確率で相手を毒状態にする。", ab: ["ハグの悪戯", "攻撃が命中したとき、25%の確率で相手を毒状態にする。"] });
}
export const DBDDOCTOR_NAMES = ["ドクター", "どくたー", "ドクター（DBD）", "ハーマン・カーター", "はーまん・かーたー", "ハーマンカーター"];
export function dbdDoctorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狂気の医師", classId: "monster", elementId: "thunder", subElementId: "horror", hp: 266, atk: 35, spd: 30, form: "humanoid", species: "dbddoctor", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["電撃ショック療法", 214, "thunder"], d1: "電撃ショック療法で敵1体を遠距離から痺れさせる。25%の確率で相手を麻痺状態にする。", s2: ["狂気の放電", 166, "thunder"], d2: "狂気の放電で敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["ドクターの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const DBDHUNTRESS_NAMES = ["ハントレス", "はんとれす", "ハントレス（DBD）", "アンナ（ハントレス）", "あんな（はんとれす）"];
export function dbdHuntressCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霧の女狩人", classId: "monster", elementId: "horror", subElementId: "wind", hp: 268, atk: 37, spd: 32, form: "humanoid", species: "dbdhuntress", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#5d4037", secondary: "#ffffff", accent: "#d92b3a", s1: ["投げ斧", 244, "wind"], d1: "投げ斧で敵1体を遠距離から狙い撃つ。25%の確率で相手を恐怖状態にする。", s2: ["子守唄のハミング", 150, "horror"], d2: "子守唄のハミングで敵全体を遠距離から惑わす。20%の確率で相手を幻状態にする。", ab: ["ハントレスの急所", "クリティカル率が30%になる。"] });
}
export const BATCH37_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [IDVMERCENARY_NAMES, idvMercenaryCard], [IDVCOORDINATOR_NAMES, idvCoordinatorCard],
  [IDVPRIESTESS_NAMES, idvPriestessCard], [IDVMECHANIC_NAMES, idvMechanicCard],
  [IDVFORWARD_NAMES, idvForwardCard], [IDVMINDSEYE_NAMES, idvMindseyeCard],
  [IDVPERFUMER_NAMES, idvPerfumerCard], [IDVCOWBOY_NAMES, idvCowboyCard],
  [IDVDANCER_NAMES, idvDancerCard], [IDVSEER_NAMES, idvSeerCard],
  [IDVEMBALMER_NAMES, idvEmbalmerCard], [IDVPROSPECTOR_NAMES, idvProspectorCard],
  [IDVENCHANTRESS_NAMES, idvEnchantressCard], [DBDTRAPPER_NAMES, dbdTrapperCard],
  [DBDWRAITH_NAMES, dbdWraithCard], [DBDHILLBILLY_NAMES, dbdHillbillyCard],
  [DBDNURSE_NAMES, dbdNurseCard], [DBDHAG_NAMES, dbdHagCard],
  [DBDDOCTOR_NAMES, dbdDoctorCard], [DBDHUNTRESS_NAMES, dbdHuntressCard],
];
export function batch37Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH37_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
