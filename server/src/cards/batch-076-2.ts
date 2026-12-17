// @ts-nocheck
// バッチ76: SPY×FAMILY残り10＋逃げ上手の若君10。ロイド・アーニャ・ヨル・ボンド・ユーリ・フィオナ・フランキー・ヘンリー・ベッキー・ダミアン・ドノバン・メリンダ・シルヴィア等は追加済みのため飛ばし、SPY残りと逃げ若を繰り上げて20枚。ユーイン・アッジは正式名ユーイン・エッジバーグの別名として召喚可。（続き）
// カードデータ（作品別ファイル。旧 generate.ts L18697-L19897）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";
import {
MSHABEL_NAMES, MSHABYSS_NAMES, MSHCELL_NAMES, MSHDELISASTER_NAMES, MSHDOOM_NAMES,
MSHDOT_NAMES, MSHEPIDEM_NAMES, MSHFAMIN_NAMES, MSHFINN_NAMES, MSHINNOCENT_NAMES, MSHKALDO_NAMES,
MSHLANCE_NAMES, MSHLEMON_NAMES, MSHMARGARETTE_NAMES, MSHMASH_NAMES, MSHRAYNE_NAMES,
MSHWAHLBERG_NAMES, mshabelCard, mshabyssCard, mshcellCard, mshdelisasterCard, mshdoomCard,
mshdotCard, mshepidemCard, mshfaminCard, mshfinnCard, mshinnocentCard, mshkaldoCard,
mshlanceCard, mshlemonCard, mshmargaretteCard, mshmashCard, mshrayneCard, mshwahlbergCard
} from "./batch-076";

export const MSHGROSS_NAMES = ["グロス", "ぐろす", "グロス（マッシュル）", "マッシュルのグロス"];
export function mshgrossCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "解析魔法の魔法学校教師", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 250, atk: 35, spd: 36, form: "humanoid", species: "mshgross", skin: "#ffe0d0", hair: "#d8c8a8", primary: "#26355e", secondary: "#ffffff", accent: "#57b7e8", s1: ["グロスの解析弾", 244, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["グロスの癒し", 182, "light"], d2: "味方1体のHPを回復する。", ab: ["グロスの急所", "クリティカル率が30%に上がる。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHTORUNESU_NAMES = ["トルネス", "とるねす", "トルネス（マッシュル）", "マッシュルのトルネス"];
export function mshtorunesuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "音符魔法のオルカ寮生", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 246, atk: 36, spd: 40, form: "humanoid", species: "mshtorunesu", skin: "#ffe0d0", hair: "#8d6e63", primary: "#5a6b4a", secondary: "#ffffff", accent: "#9a5cf0", s1: ["トルネスの音符弾", 244, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["トルネスの旋律嵐", 166, "lovely"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["トルネスの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSHLEVI_NAMES = ["レヴィ・ローズクォーツ", "れゔぃ・ろーずくぉーつ", "レヴィローズクォーツ", "れびろーずくおーつ", "Levi Rosequartz", "Levis Rosequartz", "レヴィ・ローズクォーツ（マッシュル）", "マッシュルのレヴィ・ローズクォーツ", "レヴィ", "れゔぃ", "れび"];
export function mshleviCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "磁力と雷の二杖使い", classId: "mage", elementId: "thunder", subElementId: "metal", hp: 260, atk: 40, spd: 43, form: "humanoid", species: "mshlevi", skin: "#ffe0d0", hair: "#e8d8a8", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["インヴァリアブルレールガン", 262, "thunder"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["マグネッツライトニングボール", 172, "metal"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["レヴィの絆", "味方が全員立っている間、攻撃力が1.2倍になる。マッシュルの共鳴：自分以外のマッシュルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH90_CARDS: [string[], (name: string) => GeneratedCard][] = [[MSHMASH_NAMES, mshmashCard], [MSHFINN_NAMES, mshfinnCard], [MSHLANCE_NAMES, mshlanceCard], [MSHDOT_NAMES, mshdotCard], [MSHLEMON_NAMES, mshlemonCard], [MSHRAYNE_NAMES, mshrayneCard], [MSHKALDO_NAMES, mshkaldoCard], [MSHABEL_NAMES, mshabelCard], [MSHABYSS_NAMES, mshabyssCard], [MSHMARGARETTE_NAMES, mshmargaretteCard], [MSHWAHLBERG_NAMES, mshwahlbergCard], [MSHINNOCENT_NAMES, mshinnocentCard], [MSHCELL_NAMES, mshcellCard], [MSHDOOM_NAMES, mshdoomCard], [MSHEPIDEM_NAMES, mshepidemCard], [MSHDELISASTER_NAMES, mshdelisasterCard], [MSHFAMIN_NAMES, mshfaminCard], [MSHGROSS_NAMES, mshgrossCard], [MSHTORUNESU_NAMES, mshtorunesuCard], [MSHLEVI_NAMES, mshleviCard]];
export function batch90Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH90_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ91: ロシデレ指定10（更科瑠夏は彼女、お借りしますのキャラとして登録、九条千里・久世朝風は原作確認できず指定名で登録）＋SAO先頭10は追加済みのためSAO残り8（セルカ、デュソルバート、レンリ、シェータ、イスカーン、ゼクシード、フレニーカ、兎沢深澄）＋ウィッチウォッチ先頭2（若月ニコ、乙木守仁）で20枚。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視、全20枚）。
export const RDALYA_NAMES = ["アリサ・ミハイロヴナ・九条", "ありさ・みはいろゔな・くじょう", "アリサミハイロヴナ九条", "ありさみはいろぶなくじょう", "アーリャ", "あーりゃ", "アリサ・ミハイロヴナ・九条（ロシデレ）", "ロシデレのアリサ・ミハイロヴナ・九条", "Alisa Mikhailovna Kujou"];
export function rdalyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロシア語でデレる隣の席の銀髪姫", classId: "mage", elementId: "ice", subElementId: "lovely", hp: 258, atk: 37, spd: 42, form: "humanoid", species: "rdalya", skin: "#ffe0d0", hair: "#e8ecf4", primary: "#26355e", secondary: "#d92b3a", accent: "#57b7e8", s1: ["ロシア語のデレ", 248, "ice"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["アーリャの号令", 0, "lovely"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["アーリャの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ロシデレの共鳴：自分以外のロシデレの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RDMASACHIKA_NAMES = ["久世政近", "くぜまさちか", "クゼマサチカ", "Masachika Kuze", "久世政近（ロシデレ）", "ロシデレの久世政近"];
export function rdmasachikaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロシア語が分かる寝不足の隣の席", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 252, atk: 36, spd: 38, form: "humanoid", species: "rdmasachika", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#57b7e8", accent: "#f4c92f", s1: ["政近のロシア語理解", 246, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["政近の癒し", 184, "faker"], d2: "味方1体のHPを回復する。", ab: ["政近の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。ロシデレの共鳴：自分以外のロシデレの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RDYUKI_NAMES = ["周防有希", "すおうゆき", "スオウユキ", "Yuki Suou", "周防有希（ロシデレ）", "ロシデレの周防有希"];
export function rdyukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "演技派の小悪魔お嬢様", classId: "assassin", elementId: "lovely", subElementId: "faker", hp: 250, atk: 35, spd: 44, form: "humanoid", species: "rdyuki", skin: "#ffe0d0", hair: "#16161c", primary: "#26355e", secondary: "#f06292", accent: "#ffffff", s1: ["有希の演技", 244, "lovely"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["有希の小悪魔嵐", 168, "faker"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["有希の絆", "味方が全員立っている間、攻撃力が1.2倍になる。ロシデレの共鳴：自分以外のロシデレの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RDAYANO_NAMES = ["君嶋綾乃", "きみしまあやの", "キミシマアヤノ", "Ayano Kimishima", "君嶋綾乃（ロシデレ）", "ロシデレの君嶋綾乃"];
export function rdayanoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無口無表情の従者", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 246, atk: 36, spd: 46, form: "humanoid", species: "rdayano", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#3a4256", accent: "#57b7e8", s1: ["綾乃のボールペン刺突", 248, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["綾乃の無音嵐", 166, "metal"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["綾乃の先手", "常に先手で行動する。ロシデレの共鳴：自分以外のロシデレの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RDCHISAKI_NAMES = ["更科茅咲", "さらしなちさき", "サラシナチサキ", "Chisaki Sarashina", "更科茅咲（ロシデレ）", "ロシデレの更科茅咲"];
export function rdchisakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "学園の征母・剣道部大将", classId: "knight", elementId: "battle", subElementId: "flame", hp: 268, atk: 40, spd: 40, form: "humanoid", species: "rdchisaki", skin: "#ffe0d0", hair: "#2a2018", primary: "#ffffff", secondary: "#26355e", accent: "#d92b3a", s1: ["茅咲の剣道一閃", 260, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["茅咲の征母嵐", 174, "flame"], d2: "敵全体を近距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["茅咲の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ロシデレの共鳴：自分以外のロシデレの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RDNONOA_NAMES = ["宮前乃々亜", "みやまえののあ", "ミヤマエノノア", "Nonoa Miyamae", "宮前乃々亜（ロシデレ）", "ロシデレの宮前乃々亜"];
export function rdnonoaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人心を読む社交の達人", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 248, atk: 35, spd: 41, form: "humanoid", species: "rdnonoa", skin: "#ffe0d0", hair: "#d8b078", primary: "#26355e", secondary: "#f4c95d", accent: "#f06292", s1: ["乃々亜の心理分析", 246, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["乃々亜の魅惑嵐", 168, "lovely"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["乃々亜の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ロシデレの共鳴：自分以外のロシデレの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RDSAYAKA_NAMES = ["谷山沙也加", "たにやまさやか", "タニヤマサヤカ", "Sayaka Taniyama", "谷山沙也加（ロシデレ）", "ロシデレの谷山沙也加"];
export function rdsayakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真っ直ぐな努力家", classId: "fighter", elementId: "light", subElementId: "wind", hp: 246, atk: 34, spd: 39, form: "humanoid", species: "rdsayaka", skin: "#ffe0d0", hair: "#7a4a2b", primary: "#26355e", secondary: "#f5821f", accent: "#ffffff", s1: ["沙也加の真っ直ぐな一撃", 244, "light"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["沙也加の癒し", 184, "wind"], d2: "味方1体のHPを回復する。", ab: ["沙也加の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。ロシデレの共鳴：自分以外のロシデレの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKRUKA_NAMES = ["更科瑠夏", "さらしなるか", "サラシナルカ", "Ruka Sarashina", "更科瑠夏（彼女、お借りします）", "彼女、お借りしますの更科瑠夏"];
export function kkrukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ドキドキを求める仮カノジョ", classId: "assassin", elementId: "lovely", subElementId: "thunder", hp: 242, atk: 34, spd: 45, form: "humanoid", species: "kkruka", skin: "#ffe0d0", hair: "#6d4c2f", primary: "#ffffff", secondary: "#57b7e8", accent: "#2a6fd9", s1: ["瑠夏のドキドキ突撃", 246, "lovely"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["瑠夏の仮カノジョ嵐", 166, "thunder"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["瑠夏の執念", "ダメージを受けるたび、こうげきが1段階アップする。"] });
}
export const RDCHISATO_NAMES = ["九条千里", "くじょうちさと", "クジョウチサト", "くじょうせんり", "クジョウセンリ", "九条千里（ロシデレ）", "ロシデレの九条千里"];
export function rdchisatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "九条家の雪の姫", classId: "mage", elementId: "ice", subElementId: "wind", hp: 250, atk: 35, spd: 40, form: "humanoid", species: "rdchisato", skin: "#ffe0d0", hair: "#e8ecf4", primary: "#26355e", secondary: "#a8d8f0", accent: "#ffffff", s1: ["千里の氷弾", 246, "ice"], d1: "敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["千里の号令", 0, "wind"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["千里の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ロシデレの共鳴：自分以外のロシデレの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RDASAKAZE_NAMES = ["久世朝風", "くぜあさかぜ", "クゼアサカゼ", "久世朝風（ロシデレ）", "ロシデレの久世朝風"];
export function rdasakazeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "朝風の久世家", classId: "fighter", elementId: "wind", subElementId: "light", hp: 248, atk: 35, spd: 43, form: "humanoid", species: "rdasakaze", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#57b7e8", accent: "#f4c95d", s1: ["朝風の疾風", 246, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["朝風の回復歌", 186, "light"], d2: "味方全体のHPを回復する。", ab: ["朝風の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。ロシデレの共鳴：自分以外のロシデレの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SAOSELKA_NAMES = ["セルカ・ツーベルク", "せるか・つーべるく", "セルカツーベルク", "せるかつーべるく", "Selka Zuberg", "セルカ", "せるか", "セルカ・ツーベルク（SAO）", "SAOのセルカ・ツーベルク"];
export function saoselkaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "教会の神聖術見習い", classId: "priest", elementId: "light", subElementId: "water", hp: 242, atk: 32, spd: 36, form: "humanoid", species: "saoselka", skin: "#ffe0d0", hair: "#f4c95d", primary: "#2a6fd9", secondary: "#ffffff", accent: "#f4c92f", s1: ["セルカの神聖術", 240, "light"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["セルカの癒し", 186, "water"], d2: "味方1体のHPを回復する。", ab: ["セルカの癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。SAOの共鳴：自分以外のSAOの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SAODUSOLBERT_NAMES = ["デュソルバート", "でゅそるばーと", "デュソルバート・シンセシス・セブン", "でゅそるばーと・しんせしす・せぶん", "デュソルバートシンセシスセブン", "でゅそるばーとしんせしすせぶん", "Deusolbert", "デュソルバート（SAO）", "SAOのデュソルバート"];
export function saodusolbertCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熾焔弓の整合騎士", classId: "knight", elementId: "flame", subElementId: "metal", hp: 266, atk: 39, spd: 32, form: "humanoid", species: "saodusolbert", skin: "#ffe0d0", hair: "#6d4c2f", primary: "#8a2a2a", secondary: "#c0c8d4", accent: "#f5821f", s1: ["熾焔弓", 258, "flame"], d1: "敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["デュソルバートの炎嵐", 172, "metal"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["デュソルバートの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。SAOの共鳴：自分以外のSAOの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SAORENLY_NAMES = ["レンリ", "れんり", "レンリ・シンセシス・トゥエニセブン", "れんり・しんせしす・とぅえにせぶん", "レンリシンセシストゥエニセブン", "れんりしんせしすとぅえにせぶん", "Renly", "レンリ（SAO）", "SAOのレンリ"];
export function saorenlyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雙翼刃の若き整合騎士", classId: "knight", elementId: "leaf", subElementId: "wind", hp: 248, atk: 36, spd: 45, form: "humanoid", species: "saorenly", skin: "#ffe0d0", hair: "#a8d8a8", primary: "#2e7d32", secondary: "#c0c8d4", accent: "#f4c92f", s1: ["雙翼刃", 248, "leaf"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["レンリの双翼嵐", 168, "wind"], d2: "敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["レンリの先手", "常に先手で行動する。SAOの共鳴：自分以外のSAOの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SAOSCHETA_NAMES = ["シェータ", "しぇーた", "シェータ・シンセシス・トゥエルブ", "しぇーた・しんせしす・とぅえるぶ", "シェータシンセシストゥエルブ", "しぇーたしんせしすとぅえるぶ", "Scheta", "シェータ（SAO）", "SAOのシェータ"];
export function saoschetaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無音の黒百合剣士", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 260, atk: 40, spd: 44, form: "humanoid", species: "saoscheta", skin: "#ffe0d0", hair: "#3a4256", primary: "#5a6472", secondary: "#16161c", accent: "#9a5cf0", s1: ["黒百合の剣", 260, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["シェータの無音嵐", 170, "metal"], d2: "敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["シェータの急所", "クリティカル率が30%に上がる。SAOの共鳴：自分以外のSAOの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SAOISKAHN_NAMES = ["イスカーン", "いすかーん", "Iskahn", "イスカーン（SAO）", "SAOのイスカーン"];
export function saoiskahnCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "拳闘士ギルドの王者", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 268, atk: 40, spd: 38, form: "humanoid", species: "saoiskahn", skin: "#ffe0d0", hair: "#f4c95d", primary: "#8a2a2a", secondary: "#f5821f", accent: "#f4c92f", s1: ["イスカーンの拳", 260, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["イスカーンの豪拳嵐", 172, "flame"], d2: "敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["イスカーンの執念", "ダメージを受けるたび、こうげきが1段階アップする。SAOの共鳴：自分以外のSAOの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SAOZEXCEED_NAMES = ["ゼクシード", "ぜくしーど", "XeXeeD", "ゼクシード（SAO）", "SAOのゼクシード"];
export function saozexceedCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "GGOの人気プレイヤー", classId: "ranger", elementId: "thunder", subElementId: "metal", hp: 250, atk: 37, spd: 40, form: "humanoid", species: "saozexceed", skin: "#ffe0d0", hair: "#d8dde2", primary: "#ffffff", secondary: "#2e9e8a", accent: "#57b7e8", s1: ["ゼクシードの狙撃", 252, "thunder"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ゼクシードの号令", 0, "metal"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ゼクシードの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。SAOの共鳴：自分以外のSAOの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SAOFRENICA_NAMES = ["フレニーカ", "ふれにーか", "Frenica", "フレニーカ（SAO）", "SAOのフレニーカ"];
export function saofrenicaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣術学院の修剣士", classId: "knight", elementId: "water", subElementId: "light", hp: 240, atk: 31, spd: 37, form: "humanoid", species: "saofrenica", skin: "#ffe0d0", hair: "#8d6e63", primary: "#2a6fd9", secondary: "#ffffff", accent: "#57b7e8", s1: ["フレニーカの剣", 240, "water"], d1: "敵1体を近距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["フレニーカの癒し", 184, "light"], d2: "味方1体のHPを回復する。", ab: ["フレニーカの絆", "味方が全員立っている間、攻撃力が1.2倍になる。SAOの共鳴：自分以外のSAOの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const SAOMITO_NAMES = ["兎沢深澄", "とざわみすみ", "トザワミスミ", "Misumi Tozawa", "ミト（SAO）", "SAOのミト", "そーどあーと・おんらいんのミト", "ソードアートオンラインのミト", "兎沢深澄（SAO）", "SAOの兎沢深澄"];
export function saomitoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大鎌のベータテスター", classId: "assassin", elementId: "dark", subElementId: "psycho", hp: 256, atk: 38, spd: 46, form: "humanoid", species: "saomito", skin: "#ffe0d0", hair: "#c8a8e8", primary: "#3a2e5a", secondary: "#16161c", accent: "#d92b3a", s1: ["ヴァリアブル・シックル", 256, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["ミトの鎌嵐", 170, "psycho"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ミトの吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。SAOの共鳴：自分以外のSAOの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWNICO_NAMES = ["若月ニコ", "わかづきにこ", "ワカヅキニコ", "Nico Wakatsuki", "若月ニコ（ウィッチウォッチ）", "ウィッチウォッチの若月ニコ"];
export function wwnicoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "千の魔女", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 252, atk: 37, spd: 42, form: "humanoid", species: "wwnico", skin: "#ffe0d0", hair: "#b06a3a", primary: "#a83a2a", secondary: "#f28bb4", accent: "#9a5cf0", s1: ["ニコの魔法弾", 248, "lovely"], d1: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ニコの回復魔法", 186, "psycho"], d2: "味方全体のHPを回復する。", ab: ["ニコの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWMORIHITO_NAMES = ["乙木守仁", "おとぎもりひと", "オトギモリヒト", "Morihito Otogi", "モイちゃん", "もいちゃん", "乙木守仁（ウィッチウォッチ）", "ウィッチウォッチの乙木守仁"];
export function wwmorihitoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼の使い魔", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 270, atk: 40, spd: 36, form: "humanoid", species: "wwmorihito", skin: "#ffe0d0", hair: "#16161c", primary: "#ffffff", secondary: "#26355e", accent: "#2e7d32", s1: ["守仁の鬼気功拳", 260, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["守仁の家事嵐", 172, "battle"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["守仁の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH91_CARDS: [string[], (name: string) => GeneratedCard][] = [[RDALYA_NAMES, rdalyaCard], [RDMASACHIKA_NAMES, rdmasachikaCard], [RDYUKI_NAMES, rdyukiCard], [RDAYANO_NAMES, rdayanoCard], [RDCHISAKI_NAMES, rdchisakiCard], [RDNONOA_NAMES, rdnonoaCard], [RDSAYAKA_NAMES, rdsayakaCard], [KKRUKA_NAMES, kkrukaCard], [RDCHISATO_NAMES, rdchisatoCard], [RDASAKAZE_NAMES, rdasakazeCard], [SAOSELKA_NAMES, saoselkaCard], [SAODUSOLBERT_NAMES, saodusolbertCard], [SAORENLY_NAMES, saorenlyCard], [SAOSCHETA_NAMES, saoschetaCard], [SAOISKAHN_NAMES, saoiskahnCard], [SAOZEXCEED_NAMES, saozexceedCard], [SAOFRENICA_NAMES, saofrenicaCard], [SAOMITO_NAMES, saomitoCard], [WWNICO_NAMES, wwnicoCard], [WWMORIHITO_NAMES, wwmorihitoCard]];
export function batch91Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH91_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ92: ウィッチウォッチ18（風祭監志、真神圭護、霧生見晴、清宮天流、宮尾音夢、真桑悠里、伊武荊、黒和小麦、神社みつば、藤木累、真神大我、清宮涼華、小式、次萩不乱、ウルフ、デスメタル、ジキル、ウォーロック）＋トリコ先頭2（トリコ、小松）。追加済みなしのため対象20枚をそのまま追加（依頼表記の黒和みうは黒和小麦、藤木ユキは藤木累、シキは小式、フランは次萩不乱を正規名とし依頼表記でも召喚可。神社みつば・真神大我・デスメタルは原作確認できず指定名で登録）。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視、小松のみ絵未生成で19枚）。
export const WWKANSHI_NAMES = ["風祭監志", "かざまつりかんし", "カザマツリカンシ", "Kanshi Kazamatsuri", "風祭監志（ウィッチウォッチ）", "ウィッチウォッチの風祭監志", "カンシ", "かんし"];
export function wwkanshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天狗のカラス使い魔", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 252, atk: 36, spd: 48, form: "humanoid", species: "wwkanshi", skin: "#ffe0d0", hair: "#f4c95d", primary: "#23232e", secondary: "#ffffff", accent: "#57b7e8", s1: ["カンシの風斬り", 248, "wind"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["カンシの旋風嵐", 168, "battle"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["カンシの先手", "常に先手で行動する。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWKEIGO_NAMES = ["真神圭護", "まがみけいご", "マガミケイゴ", "Keigo Magami", "真神圭護（ウィッチウォッチ）", "ウィッチウォッチの真神圭護", "ケイゴ", "けいご"];
export function wwkeigoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三日月に怯える狼男", classId: "fighter", elementId: "dark", subElementId: "battle", hp: 258, atk: 37, spd: 40, form: "humanoid", species: "wwkeigo", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#2e9e8a", s1: ["ケイゴの三日月爪", 250, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ケイゴの号令", 0, "battle"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ケイゴの絆", "味方が全員立っている間、攻撃力が1.2倍になる。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWMIHARU_NAMES = ["霧生見晴", "きりゅうみはる", "キリュウミハル", "Miharu Kiryu", "霧生見晴（ウィッチウォッチ）", "ウィッチウォッチの霧生見晴", "ミハル", "みはる"];
export function wwmiharuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "吸血鬼の美少年", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 246, atk: 36, spd: 44, form: "humanoid", species: "wwmiharu", skin: "#ffe0d0", hair: "#f4c95d", primary: "#ffffff", secondary: "#23232e", accent: "#57b7e8", s1: ["ミハルの吸魂", 246, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ミハルの霧嵐", 166, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ミハルの吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWTENRYU_NAMES = ["清宮天流", "きよみやてんりゅう", "キヨミヤテンリュウ", "Tenryu Kiyomiya", "清宮天流（ウィッチウォッチ）", "ウィッチウォッチの清宮天流"];
export function wwtenryuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王道を愛する生徒会長", classId: "knight", elementId: "light", subElementId: "battle", hp: 262, atk: 38, spd: 38, form: "humanoid", species: "wwtenryu", skin: "#ffe0d0", hair: "#f4c95d", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["天流の王道号令", 0, "light"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["天流の生徒会嵐", 170, "battle"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["天流の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWNEMU_NAMES = ["宮尾音夢", "みやおねむ", "ミヤオネム", "Nemu Miyao", "宮尾音夢（ウィッチウォッチ）", "ウィッチウォッチの宮尾音夢", "ネム", "ねむ"];
export function wwnemuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒猫に変身する白魔女", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 248, atk: 35, spd: 42, form: "humanoid", species: "wwnemu", skin: "#ffe0d0", hair: "#16161c", primary: "#1e4d3a", secondary: "#f28bb4", accent: "#9a5cf0", s1: ["ネムの黒猫魔法", 246, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ネムの回復魔法", 186, "lovely"], d2: "味方全体のHPを回復する。", ab: ["ネムの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWYURI_NAMES = ["真桑悠里", "まくわゆうり", "マクワユウリ", "Yuri Makuwa", "真桑悠里（ウィッチウォッチ）", "ウィッチウォッチの真桑悠里"];
export function wwyuriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オタクを隠す担任教師", classId: "mage", elementId: "psycho", subElementId: "light", hp: 244, atk: 33, spd: 36, form: "humanoid", species: "wwyuri", skin: "#ffe0d0", hair: "#7a4a2b", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["悠里先生の指導", 242, "psycho"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["悠里の癒し", 184, "light"], d2: "味方1体のHPを回復する。", ab: ["悠里の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWIBARA_NAMES = ["伊武荊", "いぶいばら", "イブイバラ", "Ibara Ibu", "伊武荊（ウィッチウォッチ）", "ウィッチウォッチの伊武荊"];
export function wwibaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "薔薇を手にする副会長", classId: "assassin", elementId: "leaf", subElementId: "lovely", hp: 256, atk: 38, spd: 40, form: "humanoid", species: "wwibara", skin: "#ffe0d0", hair: "#16161c", primary: "#23232e", secondary: "#d92b3a", accent: "#f06292", s1: ["荊の薔薇鞭", 252, "leaf"], d1: "敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["荊の薔薇嵐", 170, "lovely"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["荊の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWKOMUGI_NAMES = ["黒和小麦", "くろわこむぎ", "クロワコムギ", "Komugi Kurowa", "黒和小麦（ウィッチウォッチ）", "ウィッチウォッチの黒和小麦", "黒和みう", "くろわみう", "クロワミウ"];
export function wwkomugiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パン屋の白魔女見習い", classId: "priest", elementId: "flame", subElementId: "light", hp: 242, atk: 34, spd: 39, form: "humanoid", species: "wwkomugi", skin: "#ffe0d0", hair: "#8d6e63", primary: "#ffffff", secondary: "#f4c95d", accent: "#f5821f", s1: ["小麦のパン魔法", 244, "flame"], d1: "敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["小麦の焼きたて嵐", 166, "light"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["小麦の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWMITSUBA_NAMES = ["神社みつば", "じんじゃみつば", "ジンジャミツバ", "神社みつば（ウィッチウォッチ）", "ウィッチウォッチの神社みつば", "みつば"];
export function wwmitsubaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神楽鈴の巫女", classId: "priest", elementId: "light", subElementId: "leaf", hp: 240, atk: 32, spd: 41, form: "humanoid", species: "wwmitsuba", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#d92b3a", accent: "#2e7d32", s1: ["みつばの神楽鈴", 240, "light"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["みつばの回復歌", 186, "leaf"], d2: "味方全体のHPを回復する。", ab: ["みつばの癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWRUI_NAMES = ["藤木累", "ふじきるい", "フジキルイ", "Rui Fujiki", "藤木累（ウィッチウォッチ）", "ウィッチウォッチの藤木累", "藤木ユキ", "ふじきゆき", "フジキユキ"];
export function wwruiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破壊衝動を溜める生徒会長", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 250, atk: 36, spd: 38, form: "humanoid", species: "wwrui", skin: "#ffe0d0", hair: "#3a2e5a", primary: "#5a6472", secondary: "#ffffff", accent: "#57b7e8", s1: ["累の生徒会采配", 0, "psycho"], d1: "味方全体のこうげきを1段階アップさせる。", s2: ["累の眼鏡嵐", 168, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["累の絆", "味方が全員立っている間、攻撃力が1.2倍になる。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWTAIGA_NAMES = ["真神大我", "まがみたいが", "マガミタイガ", "真神大我（ウィッチウォッチ）", "ウィッチウォッチの真神大我"];
export function wwtaigaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狼男の家長", classId: "fighter", elementId: "dark", subElementId: "earth", hp: 272, atk: 40, spd: 34, form: "humanoid", species: "wwtaiga", skin: "#ffe0d0", hair: "#16161c", primary: "#16161c", secondary: "#3a4256", accent: "#f4c92f", s1: ["大我の狼王爪", 262, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["大我の咆哮嵐", 174, "earth"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["大我の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWSUZUKA_NAMES = ["清宮涼華", "きよみやすずか", "キヨミヤスズカ", "Suzuka Kiyomiya", "清宮涼華（ウィッチウォッチ）", "ウィッチウォッチの清宮涼華"];
export function wwsuzukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不器用な完璧お嬢様", classId: "priest", elementId: "lovely", subElementId: "light", hp: 242, atk: 33, spd: 37, form: "humanoid", species: "wwsuzuka", skin: "#ffe0d0", hair: "#f4c95d", primary: "#26355e", secondary: "#ffffff", accent: "#f06292", s1: ["涼華の書道", 242, "lovely"], d1: "敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["涼華の癒し", 184, "light"], d2: "味方1体のHPを回復する。", ab: ["涼華の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWSHIKI_NAMES = ["小式", "こしき", "コシキ", "小式（ウィッチウォッチ）", "ウィッチウォッチの小式", "シキ（ウィッチウォッチ）", "ウィッチウォッチのシキ"];
export function wwshikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紙人形の式神", classId: "assassin", elementId: "light", subElementId: "psycho", hp: 238, atk: 34, spd: 50, form: "humanoid", species: "wwshiki", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["シキの紙人形突撃", 246, "light"], d1: "敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["シキの式神嵐", 164, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["シキの先手", "常に先手で行動する。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWFRAN_NAMES = ["次萩不乱", "つぎはぎふらん", "ツギハギフラン", "Fran Tsugihagi", "次萩不乱（ウィッチウォッチ）", "ウィッチウォッチの次萩不乱", "フラン（ウィッチウォッチ）", "ウィッチウォッチのフラン", "フランちゃん", "ふらんちゃん"];
export function wwfranCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才科学者のロボット少女", classId: "ranger", elementId: "metal", subElementId: "thunder", hp: 248, atk: 37, spd: 43, form: "humanoid", species: "wwfran", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["フラン拳", 254, "metal"], d1: "敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["フランのステルス嵐", 168, "thunder"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["フランの急所", "クリティカル率が30%に上がる。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWWOLF_NAMES = ["ウルフ", "うるふ", "Wolf (Witch Watch)", "ウルフ（ウィッチウォッチ）", "ウィッチウォッチのウルフ"];
export function wwwolfCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三日月で現れるもう一つの人格", classId: "fighter", elementId: "dark", subElementId: "battle", hp: 264, atk: 40, spd: 46, form: "humanoid", species: "wwwolf", skin: "#ffe0d0", hair: "#23232e", primary: "#16161c", secondary: "#26355e", accent: "#d92b3a", s1: ["ウルフの爪撃", 260, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ウルフの遠吠え嵐", 172, "battle"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ウルフの執念", "ダメージを受けるたび、こうげきが1段階アップする。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWDEATHMETAL_NAMES = ["デスメタル", "ですめたる", "Death Metal (Witch Watch)", "デスメタル（ウィッチウォッチ）", "ウィッチウォッチのデスメタル"];
export function wwdeathmetalCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒魔女の爆音使い", classId: "mage", elementId: "dark", subElementId: "metal", hp: 258, atk: 39, spd: 39, form: "humanoid", species: "wwdeathmetal", skin: "#ffe0d0", hair: "#16161c", primary: "#16161c", secondary: "#9a5cf0", accent: "#d92b3a", s1: ["デスメタルの絶叫", 254, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["デスメタルの爆音嵐", 170, "metal"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["デスメタルの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWJEKYLL_NAMES = ["ジキル", "じきる", "Jekyll (Witch Watch)", "ジキル（ウィッチウォッチ）", "ウィッチウォッチのジキル"];
export function wwjekyllCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破壊衝動の解放者", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 266, atk: 40, spd: 41, form: "humanoid", species: "wwjekyll", skin: "#ffe0d0", hair: "#3a2e5a", primary: "#5a6472", secondary: "#d92b3a", accent: "#f5821f", s1: ["ジキルの破壊拳", 262, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["ジキルの破壊嵐", 172, "flame"], d2: "敵全体を近距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["ジキルの執念", "ダメージを受けるたび、こうげきが1段階アップする。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const WWWARLOCK_NAMES = ["ウォーロック", "うぉーろっく", "うおーろっく", "Warlock (Witch Watch)", "ウォーロック（ウィッチウォッチ）", "ウィッチウォッチのウォーロック", "黒魔女ウォーロック"];
export function wwwarlockCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒魔導を信奉する黒魔女", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 268, atk: 39, spd: 32, form: "humanoid", species: "wwwarlock", skin: "#ffe0d0", hair: "#16161c", primary: "#16161c", secondary: "#3a2e5a", accent: "#9a5cf0", s1: ["ウォーロックの黒魔導", 258, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。", s2: ["ウォーロックの闇嵐", 174, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ウォーロックの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ウィッチウォッチの共鳴：自分以外のウィッチウォッチの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKTORIKO_NAMES = ["トリコ", "とりこ", "Toriko", "トリコ（トリコ）", "トリコのトリコ", "美食屋トリコ"];
export function trktorikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人生のフルコースを求める美食屋", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 276, atk: 40, spd: 40, form: "humanoid", species: "trktoriko", skin: "#ffe0d0", hair: "#2a6fd9", primary: "#f5821f", secondary: "#ffffff", accent: "#d92b3a", s1: ["釘パンチ", 264, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["フォーク＆ナイフ", 174, "flame"], d2: "敵全体を近距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["トリコの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKKOMATSU_NAMES = ["小松", "こまつ", "Komatsu", "小松（トリコ）", "トリコの小松", "料理人小松"];
export function trkkomatsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ホテルグルメの料理長", classId: "priest", elementId: "leaf", subElementId: "light", hp: 240, atk: 31, spd: 36, form: "humanoid", species: "trkkomatsu", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#2e7d32", accent: "#f4c92f", s1: ["メルクの包丁", 242, "metal"], d1: "敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["小松のフルコース", 186, "light"], d2: "味方全体のHPを回復する。", ab: ["小松の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH92_CARDS: [string[], (name: string) => GeneratedCard][] = [[WWKANSHI_NAMES, wwkanshiCard], [WWKEIGO_NAMES, wwkeigoCard], [WWMIHARU_NAMES, wwmiharuCard], [WWTENRYU_NAMES, wwtenryuCard], [WWNEMU_NAMES, wwnemuCard], [WWYURI_NAMES, wwyuriCard], [WWIBARA_NAMES, wwibaraCard], [WWKOMUGI_NAMES, wwkomugiCard], [WWMITSUBA_NAMES, wwmitsubaCard], [WWRUI_NAMES, wwruiCard], [WWTAIGA_NAMES, wwtaigaCard], [WWSUZUKA_NAMES, wwsuzukaCard], [WWSHIKI_NAMES, wwshikiCard], [WWFRAN_NAMES, wwfranCard], [WWWOLF_NAMES, wwwolfCard], [WWDEATHMETAL_NAMES, wwdeathmetalCard], [WWJEKYLL_NAMES, wwjekyllCard], [WWWARLOCK_NAMES, wwwarlockCard], [TRKTORIKO_NAMES, trktorikoCard], [TRKKOMATSU_NAMES, trkkomatsuCard]];
export function batch92Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH92_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ93: トリコ18（ココ、サニー、ゼブラ、リン、マンサム、茂松、鉄平、次郎、節乃、与作、一龍、次郎坊、ミドラ、アルファロ、スタージュン、グリンパーチ、トミーロッド、バリーガモン）＋ヤニねこ2（ヤニねこ、ハメねこ）。追加済みなしのため対象20枚をそのまま追加（ココ・サニー・ゼブラ・リン・鉄平・次郎坊は裸名が既存カードと衝突するため（トリコ）付き正規名＋衝突候補登録、ミドラは三虎でも召喚可。次郎坊は原作での存在を確認できず指定名で登録）。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視）。
export const TRKCOCO_NAMES = ["ココ（トリコ）", "ここ（とりこ）", "トリコのココ", "美食屋ココ", "Coco (Toriko)", "ポイズンココ"];
export function trkcocoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "毒人間・美食屋四天王", classId: "mage", elementId: "creepy", subElementId: null, hp: 258, atk: 37, spd: 42, form: "humanoid", species: "trkcoco", skin: "#ffe0d0", hair: "#16161c", primary: "#16161c", secondary: "#3a2e5a", accent: "#9a5cf0", s1: ["ポイズンライフル", 252, "creepy"], d1: "敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["ポイズンドレッシング", 168, "creepy"], d2: "敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["ココの悪戯", "攻撃が命中したとき、25%の確率で相手を毒状態にする。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKSUNNY_NAMES = ["サニー（トリコ）", "さにー（とりこ）", "トリコのサニー", "美食屋サニー", "Sunny (Toriko)"];
export function trksunnyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美意識の美食屋四天王", classId: "fighter", elementId: "lovely", subElementId: "wind", hp: 262, atk: 38, spd: 40, form: "humanoid", species: "trksunny", skin: "#ffe0d0", hair: "#f06292", primary: "#26355e", secondary: "#f4c95d", accent: "#57b7e8", s1: ["ヘアパンチ", 258, "lovely"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["ヘアトルネード", 170, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["サニーの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKZEBRA_NAMES = ["ゼブラ（トリコ）", "ぜぶら（とりこ）", "トリコのゼブラ", "美食屋ゼブラ", "Zebra (Toriko)"];
export function trkzebraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四天王一の問題児", classId: "fighter", elementId: "battle", subElementId: "wind", hp: 274, atk: 40, spd: 36, form: "humanoid", species: "trkzebra", skin: "#ffe0d0", hair: "#7a1f1f", primary: "#16161c", secondary: "#5a6472", accent: "#d92b3a", s1: ["ボイスミサイル", 262, "battle"], d1: "敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["サウンドバズーカ", 174, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ゼブラの執念", "ダメージを受けるたび、こうげきが1段階アップする。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKRIN_NAMES = ["リン（トリコ）", "りん（とりこ）", "トリコのリン", "鈴（トリコ）", "すず（とりこ）", "Rin (Toriko)", "猛獣使いリン"];
export function trkrinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "IGO専属の猛獣使い", classId: "ranger", elementId: "lovely", subElementId: "leaf", hp: 244, atk: 34, spd: 41, form: "humanoid", species: "trkrin", skin: "#ffe0d0", hair: "#16161c", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["フレグランスソード", 246, "lovely"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["フレグランスバズーカ", 166, "leaf"], d2: "敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["リンの絆", "味方が全員立っている間、攻撃力が1.2倍になる。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKMANSAM_NAMES = ["マンサム", "まんさむ", "トリコのマンサム", "マンサム（トリコ）", "Mansam", "IGOのマンサム"];
export function trkmansamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "IGO開発局長", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 272, atk: 40, spd: 33, form: "humanoid", species: "trkmansam", skin: "#ffe0d0", hair: "#f2c79b", primary: "#26355e", secondary: "#ffffff", accent: "#f5821f", s1: ["ウォンテッドパンチ", 264, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["フライパンサンドイッチ", 172, "flame"], d2: "敵全体を近距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["マンサムの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKSHIGEMATSU_NAMES = ["茂松", "しげまつ", "シゲマツ", "トリコの茂松", "茂松（トリコ）", "Shigematsu", "IGO副会長茂松"];
export function trkshigematsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "IGO副会長", classId: "knight", elementId: "dark", subElementId: "battle", hp: 266, atk: 39, spd: 35, form: "humanoid", species: "trkshigematsu", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#5a6472", accent: "#f4c92f", s1: ["茂松の殺気拳", 258, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["茂松の号令", 0, "dark"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["茂松の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKTEPPEI_NAMES = ["鉄平（トリコ）", "てっぺい（とりこ）", "トリコの鉄平", "再生屋鉄平", "Teppei (Toriko)"];
export function trkteppeiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フリーの再生屋", classId: "priest", elementId: "leaf", subElementId: "battle", hp: 254, atk: 36, spd: 44, form: "humanoid", species: "trkteppei", skin: "#ffe0d0", hair: "#2e9e5b", primary: "#2e7d32", secondary: "#ffffff", accent: "#f4c92f", s1: ["インパクトノッキング", 250, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["鉄平の癒し", 186, "leaf"], d2: "味方全体のHPを回復する。", ab: ["鉄平の癒し手", "ターン終了時、味方全体のHPが最大HPの5%回復する。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKJIRO_NAMES = ["次郎", "じろう", "ジロウ", "トリコの次郎", "次郎（トリコ）", "ノッキングマスター", "のっきんぐますたー", "二狼", "じろう（とりこ）", "Jiro (Toriko)"];
export function trkjiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ノッキングマスター", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 276, atk: 40, spd: 38, form: "humanoid", species: "trkjiro", skin: "#ffe0d0", hair: "#ffffff", primary: "#5d4037", secondary: "#d9c9a0", accent: "#f5821f", s1: ["ビッグバン", 266, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["グランドノッキング", 174, "earth"], d2: "敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["次郎の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKSETSUNO_NAMES = ["節乃", "せつの", "セツノ", "トリコの節乃", "節乃（トリコ）", "セツ婆", "せつばあ", "Setsuno", "美食人間国宝節乃"];
export function trksetsunoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食人間国宝の料理人", classId: "priest", elementId: "wind", subElementId: "metal", hp: 260, atk: 38, spd: 39, form: "humanoid", species: "trksetsuno", skin: "#ffe0d0", hair: "#f28bb4", primary: "#f06292", secondary: "#ffffff", accent: "#57b7e8", s1: ["クックロード", 256, "metal"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["大圧力鍋", 172, "wind"], d2: "敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["節乃の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKYOSAKU_NAMES = ["与作", "よさく", "ヨサク", "トリコの与作", "与作（トリコ）", "赤い再生屋", "Yosaku"];
export function trkyosakuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤い再生屋", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 268, atk: 39, spd: 37, form: "humanoid", species: "trkyosaku", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#16161c", accent: "#f4c92f", s1: ["ウッドパンチ", 260, "battle"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["与作の癒し", 184, "flame"], d2: "味方1体のHPを回復する。", ab: ["与作の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKICHIRYU_NAMES = ["一龍", "いちりゅう", "イチリュウ", "トリコの一龍", "一龍（トリコ）", "IGO会長一龍", "Ichiryu"];
export function trkichiryuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "IGO会長", classId: "knight", elementId: "light", subElementId: "battle", hp: 278, atk: 40, spd: 36, form: "humanoid", species: "trkichiryu", skin: "#ffe0d0", hair: "#f4c95d", primary: "#7a4a2b", secondary: "#d9c9a0", accent: "#f5821f", s1: ["刺し箸", 264, "light"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["乱れ箸", 176, "battle"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["一龍の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKJIROBO_NAMES = ["次郎坊（トリコ）", "じろうぼう（とりこ）", "トリコの次郎坊", "美食會の次郎坊", "Jirobo (Toriko)"];
export function trkjiroboCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食會の荒くれ", classId: "assassin", elementId: "dark", subElementId: "earth", hp: 256, atk: 38, spd: 43, form: "humanoid", species: "trkjirobo", skin: "#ffe0d0", hair: "#3a2e5a", primary: "#16161c", secondary: "#5d4037", accent: "#9a5cf0", s1: ["次郎坊の爪撃", 254, "dark"], d1: "敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["次郎坊の土煙嵐", 168, "earth"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["次郎坊の先手", "常に先手で行動する。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKMIDORA_NAMES = ["ミドラ", "みどら", "トリコのミドラ", "ミドラ（トリコ）", "三虎", "みとら", "ミトラ", "美食會ボス", "Midora"];
export function trkmidoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食會ボス", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 280, atk: 40, spd: 34, form: "humanoid", species: "trkmidora", skin: "#ffe0d0", hair: "#2a1a3a", primary: "#16161c", secondary: "#3a2e5a", accent: "#9a5cf0", s1: ["ハングリートング", 266, "dark"], d1: "敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["メテオスパイス", 178, "psycho"], d2: "敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["ミドラの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKALFARO_NAMES = ["アルファロ", "あるふぁろ", "トリコのアルファロ", "アルファロ（トリコ）", "美食會ギャルソン", "Alfaro"];
export function trkalfaroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食會ギャルソン", classId: "assassin", elementId: "metal", subElementId: "dark", hp: 264, atk: 38, spd: 42, form: "humanoid", species: "trkalfaro", skin: "#ffe0d0", hair: "#23232e", primary: "#16161c", secondary: "#ffffff", accent: "#f4c92f", s1: ["金の皿", 256, "metal"], d1: "敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["皿手裏剣", 170, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["アルファロの急所", "クリティカル率が30%に上がる。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKSTARJUN_NAMES = ["スタージュン", "すたーじゅん", "スタージュン（トリコ）", "トリコのスタージュン", "スター", "すたー", "Starjun", "美食會副料理長スタージュン"];
export function trkstarjunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食會副料理長", classId: "fighter", elementId: "flame", subElementId: "dark", hp: 272, atk: 40, spd: 39, form: "humanoid", species: "trkstarjun", skin: "#ffe0d0", hair: "#16161c", primary: "#16161c", secondary: "#3a2e5a", accent: "#f5821f", s1: ["バーナーナイフ", 264, "flame"], d1: "敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["火炎旋風", 174, "dark"], d2: "敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["スタージュンの執念", "ダメージを受けるたび、こうげきが1段階アップする。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKGRINPATCH_NAMES = ["グリンパーチ", "ぐりんぱーち", "グリンパーチ（トリコ）", "トリコのグリンパーチ", "グリン", "ぐりん", "Grinpatch"];
export function trkgrinpatchCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食會副料理長", classId: "mage", elementId: "wind", subElementId: "poison", hp: 266, atk: 38, spd: 35, form: "humanoid", species: "trkgrinpatch", skin: "#ffe0d0", hair: "#16161c", primary: "#5d4037", secondary: "#d9c9a0", accent: "#2e9e8a", s1: ["ブレスバズーカ", 258, "wind"], d1: "敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ブレスミサイル", 172, "poison"], d2: "敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["グリンパーチの吸収", "攻撃で与えたダメージの25%だけ自分のHPが回復する。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKTOMMYROD_NAMES = ["トミーロッド", "とみーろっど", "トミーロッド（トリコ）", "トリコのトミーロッド", "とみー", "Tommyrod"];
export function trktommyrodCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食會副料理長", classId: "assassin", elementId: "creepy", subElementId: "leaf", hp: 258, atk: 38, spd: 46, form: "humanoid", species: "trktommyrod", skin: "#ffe0d0", hair: "#f4c95d", primary: "#2e7d32", secondary: "#f06292", accent: "#57b7e8", s1: ["ボムエッグ", 254, "creepy"], d1: "敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ボムエッグストーム", 168, "leaf"], d2: "敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["トミーロッドの悪戯", "攻撃が命中したとき、25%の確率で相手を毒状態にする。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TRKBARRYGAMON_NAMES = ["バリーガモン", "ばりーがもん", "バリーガモン（トリコ）", "トリコのバリーガモン", "Barrygamon"];
export function trkbarrygamonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食會第4支部長", classId: "knight", elementId: "earth", subElementId: "metal", hp: 274, atk: 39, spd: 28, form: "humanoid", species: "trkbarrygamon", skin: "#ffe0d0", hair: "#23232e", primary: "#5a6472", secondary: "#3a4256", accent: "#f5821f", s1: ["ミンチクラッシュ", 260, "earth"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ミンチラリアット", 170, "metal"], d2: "敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["バリーガモンの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。トリコの共鳴：自分以外のトリコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YNYANINEKO_NAMES = ["ヤニねこ", "やにねこ", "ヤニネコ", "佐藤ヤニ子", "さとうやにこ", "ヤニ子", "やにこ", "Yanineko", "Chainsmoker Cat"];
export function ynyaninekoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "煙草が命の猫獣人", classId: "ranger", elementId: "faker", subElementId: "normal", hp: 242, atk: 34, spd: 40, form: "humanoid", species: "ynyanineko", skin: "#ffe0d0", hair: "#cfd8e3", primary: "#f5f0e6", secondary: "#3a5a8c", accent: "#f5821f", s1: ["ヤニねこの煙幕", 244, "faker"], d1: "敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ヤニねこの灰皿嵐", 164, "normal"], d2: "敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ヤニねこの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。ヤニねこの共鳴：自分以外のヤニねこの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const YNHAMENEKO_NAMES = ["ハメねこ", "はめねこ", "ハメネコ", "ハメ子", "はめこ", "ゆるふわ天使ハメ子", "Hameneko"];
export function ynhamenekoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "格ゲー配信者の猫獣人", classId: "fighter", elementId: "lovely", subElementId: "thunder", hp: 240, atk: 35, spd: 45, form: "humanoid", species: "ynhameneko", skin: "#ffe0d0", hair: "#3a2e5a", primary: "#9a5cf0", secondary: "#f28bb4", accent: "#57b7e8", s1: ["ハメねこのコンボ拳", 248, "lovely"], d1: "敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ハメねこの配信嵐", 166, "thunder"], d2: "敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ハメねこの先手", "常に先手で行動する。ヤニねこの共鳴：自分以外のヤニねこの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH93_CARDS: [string[], (name: string) => GeneratedCard][] = [[TRKCOCO_NAMES, trkcocoCard], [TRKSUNNY_NAMES, trksunnyCard], [TRKZEBRA_NAMES, trkzebraCard], [TRKRIN_NAMES, trkrinCard], [TRKMANSAM_NAMES, trkmansamCard], [TRKSHIGEMATSU_NAMES, trkshigematsuCard], [TRKTEPPEI_NAMES, trkteppeiCard], [TRKJIRO_NAMES, trkjiroCard], [TRKSETSUNO_NAMES, trksetsunoCard], [TRKYOSAKU_NAMES, trkyosakuCard], [TRKICHIRYU_NAMES, trkichiryuCard], [TRKJIROBO_NAMES, trkjiroboCard], [TRKMIDORA_NAMES, trkmidoraCard], [TRKALFARO_NAMES, trkalfaroCard], [TRKSTARJUN_NAMES, trkstarjunCard], [TRKGRINPATCH_NAMES, trkgrinpatchCard], [TRKTOMMYROD_NAMES, trktommyrodCard], [TRKBARRYGAMON_NAMES, trkbarrygamonCard], [YNYANINEKO_NAMES, ynyaninekoCard], [YNHAMENEKO_NAMES, ynhamenekoCard]];
export function batch93Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH93_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}

// バッチ94: ヤニねこ8（アルねこ、イモねこ、オサねこ、キモねこ、クソねこ、ケツねこ、サメねこ、タバねこ）＋デジタルモンスター12（アグモン〜テントモン）。モブサイコ100の12名は追加済みのため飛ばして次作品を繰り上げ。キモねこはにゃんこ大戦争のキモネコと裸名が衝突するため（ヤニねこ）付き正規名＋衝突候補登録。アルねこのみ原作実在（酒井アル子）、他7名は原作確認できず指定名で登録。ふりがな・フリガナでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視）、アルねこだけ絵未生成。
export const B94_0_NAMES = ["アルねこ", "あるねこ", "アルネコ", "酒井アル子", "さかいあるこ", "サカイアルコ", "アル子", "あるこ", "アルねこ（ヤニねこ）"];
export function b94_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "酒漬けの留年大学生", classId: "mage", elementId: "water", subElementId: "lovely", hp: 238, atk: 33, spd: 38, form: "humanoid", species: "ynaruneko", skin: "#ffe3d0", hair: "#e8d8b0", primary: "#d8c8a8", secondary: "#8a6a4a", accent: "#c85a7a", s1: ["アルねこの一升瓶投げ", 246, "water"], d1: "一升瓶を投げつけ敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["アルねこの酔いどれ嵐", 164, "water"], d2: "酔いどれの嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["アルねこの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。ヤニねこの共鳴：自分以外のヤニねこの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_1_NAMES = ["イモねこ", "いもねこ", "イモネコ", "イモねこ（ヤニねこ）"];
export function b94_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "芋まみれの田舎ねこ", classId: "fighter", elementId: "earth", subElementId: "leaf", hp: 252, atk: 35, spd: 30, form: "humanoid", species: "ynimoneko", skin: "#ffe0c8", hair: "#7a4a2a", primary: "#b08954", secondary: "#7a5a3a", accent: "#c86a8a", s1: ["イモねこの焼き芋拳", 250, "earth"], d1: "熱々の焼き芋拳で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["イモねこの芋掘り嵐", 168, "leaf"], d2: "芋掘りの嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["イモねこの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。ヤニねこの共鳴：自分以外のヤニねこの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_2_NAMES = ["オサねこ", "おさねこ", "オサネコ", "オサねこ（ヤニねこ）"];
export function b94_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ねこ達の長", classId: "knight", elementId: "battle", subElementId: "normal", hp: 258, atk: 36, spd: 34, form: "humanoid", species: "ynosaneko", skin: "#e8d8c8", hair: "#b8b8c0", primary: "#2a2a32", secondary: "#5a5a66", accent: "#c8a85a", s1: ["オサねこの号令拳", 252, "battle"], d1: "長の一撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["オサねこの号令", 0, "battle"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["オサねこの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ヤニねこの共鳴：自分以外のヤニねこの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_3_NAMES = ["キモねこ（ヤニねこ）", "キモねこ", "きもねこ", "キモネコ"];
export function b94_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ねっとり視線の主", classId: "assassin", elementId: "horror", subElementId: "creepy", hp: 236, atk: 34, spd: 42, form: "humanoid", species: "ynkimoneko", skin: "#e8e0d8", hair: "#1a1a22", primary: "#2a2a36", secondary: "#4a4a5a", accent: "#a8d84a", s1: ["キモねこの粘着視線", 244, "horror"], d1: "粘着質な視線で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["キモねこのねっとり嵐", 162, "creepy"], d2: "ねっとりした嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["キモねこの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。ヤニねこの共鳴：自分以外のヤニねこの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_4_NAMES = ["クソねこ", "くそねこ", "クソネコ", "クソねこ（ヤニねこ）"];
export function b94_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "罵倒のメガホン", classId: "fighter", elementId: "faker", subElementId: "dark", hp: 240, atk: 35, spd: 44, form: "humanoid", species: "ynkusoneko", skin: "#ffd8b8", hair: "#e87830", primary: "#2a2a2e", secondary: "#3a5a8a", accent: "#f0c040", s1: ["クソねこの罵倒拳", 248, "faker"], d1: "罵倒と共に拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["クソねこの悪態嵐", 166, "dark"], d2: "悪態の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["クソねこの先手", "ターン開始時、最も早く行動する。ヤニねこの共鳴：自分以外のヤニねこの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_5_NAMES = ["ケツねこ", "けつねこ", "ケツネコ", "ケツねこ（ヤニねこ）"];
export function b94_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巨大尻尾の舞姫", classId: "fighter", elementId: "lovely", subElementId: "battle", hp: 254, atk: 36, spd: 36, form: "humanoid", species: "ynketsuneko", skin: "#ffe0e8", hair: "#f07aa8", primary: "#2a2a44", secondary: "#f07aa8", accent: "#4a7ad8", s1: ["ケツねこのヒップアタック", 256, "battle"], d1: "巨大な尻尾のヒップアタックで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ケツねこの尻尾嵐", 170, "lovely"], d2: "尻尾を振り回し敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ケツねこの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。ヤニねこの共鳴：自分以外のヤニねこの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_6_NAMES = ["サメねこ", "さめねこ", "サメネコ", "サメねこ（ヤニねこ）"];
export function b94_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鮫フードの狩人", classId: "assassin", elementId: "water", subElementId: "ice", hp: 248, atk: 37, spd: 40, form: "humanoid", species: "ynsameneko", skin: "#ffe3d0", hair: "#7a94b0", primary: "#6a86a4", secondary: "#2a3a55", accent: "#f0c040", s1: ["サメねこの鮫牙噛み", 254, "water"], d1: "鋭い鮫牙で敵1体を近距離から噛む。20%の確率で相手を恐怖状態にする。", s2: ["サメねこの潮騒嵐", 168, "water"], d2: "潮騒の嵐で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["サメねこの吸収", "与えたダメージの25%だけ自分のHPを回復する。ヤニねこの共鳴：自分以外のヤニねこの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_7_NAMES = ["タバねこ", "たばねこ", "タバネコ", "タバねこ（ヤニねこ）"];
export function b94_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "煙草束の配達人", classId: "ranger", elementId: "flame", subElementId: "faker", hp: 242, atk: 34, spd: 39, form: "humanoid", species: "yntabaneko", skin: "#ffd8b8", hair: "#7a4a2a", primary: "#3a7a44", secondary: "#2a5a33", accent: "#c83a3a", s1: ["タバねこの束煙幕", 244, "flame"], d1: "煙草の束の煙幕で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["タバねこの煙草嵐", 164, "flame"], d2: "煙草の嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["タバねこの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。ヤニねこの共鳴：自分以外のヤニねこの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_8_NAMES = ["アグモン", "あぐもん", "アグモン（デジタルモンスター）", "Agumon"];
export function b94_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勇気の小恐竜", classId: "monster", elementId: "flame", subElementId: "battle", hp: 246, atk: 36, spd: 38, form: "dragon", species: "dgagumon", skin: "#f5c04a", hair: "#f5c04a", primary: "#f5c04a", secondary: "#e8a83a", accent: "#4ac86a", s1: ["ベビーフレイム", 248, "flame"], d1: "小さな火球で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["アグモンの爪嵐", 166, "battle"], d2: "大きな爪の嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["アグモンの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_9_NAMES = ["グレイモン", "ぐれいもん", "グレイモン（デジタルモンスター）", "Greymon"];
export function b94_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "骨兜の暴君", classId: "monster", elementId: "flame", subElementId: "earth", hp: 268, atk: 39, spd: 32, form: "dragon", species: "dggreymon", skin: "#f08830", hair: "#a8845a", primary: "#f08830", secondary: "#2a5ab8", accent: "#c83a3a", s1: ["メガフレイム", 260, "flame"], d1: "大火球で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["グレイモンの角嵐", 172, "earth"], d2: "角の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["グレイモンの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_10_NAMES = ["メタルグレイモン", "めたるぐれいもん", "メタルグレイモン（デジタルモンスター）", "MetalGreymon"];
export function b94_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "半機械の破壊者", classId: "monster", elementId: "metal", subElementId: "flame", hp: 276, atk: 40, spd: 30, form: "dragon", species: "dgmetalgreymon", skin: "#f08830", hair: "#8a94a4", primary: "#8a94a4", secondary: "#7a4ac8", accent: "#3ab8d8", s1: ["ギガデストロイヤー", 266, "metal"], d1: "胸のハッチからミサイルを放ち敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["メタルグレイモンの翼嵐", 174, "flame"], d2: "破れた翼の嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["メタルグレイモンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_11_NAMES = ["ウォーグレイモン", "うぉーぐれいもん", "ウォーグレイモン（デジタルモンスター）", "WarGreymon"];
export function b94_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜戦士の勇者", classId: "monster", elementId: "battle", subElementId: "metal", hp: 280, atk: 40, spd: 42, form: "dragon", species: "dgwargreymon", skin: "#f08830", hair: "#c83a3a", primary: "#e8a83a", secondary: "#8a94a4", accent: "#4ac86a", s1: ["ガイアフォース", 266, "flame"], d1: "大気の力を集めた巨大火球で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["ブレイブトルネード", 174, "metal"], d2: "回転しながら敵全体を近距離から切り裂く。20%の確率で相手を封印状態にする。", ab: ["ウォーグレイモンの執念", "ダメージを受けるたび、こうげきが1段階アップする。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_12_NAMES = ["ガブモン", "がぶもん", "ガブモン（デジタルモンスター）", "Gabumon"];
export function b94_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "毛皮を被る臆病者", classId: "monster", elementId: "ice", subElementId: "normal", hp: 240, atk: 34, spd: 40, form: "beast", species: "dggabumon", skin: "#f5d84a", hair: "#b8cce8", primary: "#b8cce8", secondary: "#2a5ab8", accent: "#c83a3a", s1: ["プチファイアー", 244, "flame"], d1: "青い小さな炎で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ガブモンの角嵐", 164, "ice"], d2: "角の冷気の嵐で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["ガブモンの悪戯", "攻撃が命中したとき、25%の確率で相手を凍結状態にする。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_13_NAMES = ["ガルルモン", "がるるもん", "ガルルモン（デジタルモンスター）", "Garurumon"];
export function b94_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "刃毛の青狼", classId: "monster", elementId: "ice", subElementId: "wind", hp: 262, atk: 38, spd: 44, form: "beast", species: "dggarurumon", skin: "#d8e4f5", hair: "#d8e4f5", primary: "#d8e4f5", secondary: "#3a4a8a", accent: "#c83a3a", s1: ["フォックスファイアー", 256, "ice"], d1: "青白い炎で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["ガルルモンの疾風嵐", 170, "wind"], d2: "疾風の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ガルルモンの先手", "ターン開始時、最も早く行動する。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_14_NAMES = ["ワーガルルモン", "わーがるるもん", "ワーガルルモン（デジタルモンスター）", "WereGarurumon"];
export function b94_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月下の狼男", classId: "monster", elementId: "battle", subElementId: "ice", hp: 270, atk: 39, spd: 46, form: "beast", species: "dgweregarurumon", skin: "#d8e4f5", hair: "#d8e4f5", primary: "#3a5a9a", secondary: "#7a4a2a", accent: "#c83a3a", s1: ["カイザーネイル", 260, "battle"], d1: "爪のメリケンで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ワーガルルモンの月嵐", 172, "ice"], d2: "月の冷気の嵐で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["ワーガルルモンの急所", "急所に当たりやすい。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_15_NAMES = ["メタルガルルモン", "めたるがるるもん", "メタルガルルモン（デジタルモンスター）", "MetalGarurumon"];
export function b94_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "絶対零度の鋼狼", classId: "monster", elementId: "metal", subElementId: "ice", hp: 278, atk: 40, spd: 48, form: "beast", species: "dgmetalgarurumon", skin: "#8a94a4", hair: "#8a94a4", primary: "#3a5ab8", secondary: "#c8d4e4", accent: "#c83a3a", s1: ["コキュートスブレス", 266, "ice"], d1: "絶対零度の冷気で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。クールタイム1。", s2: ["メタルガルルモンのミサイル嵐", 176, "metal"], d2: "ミサイルの嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["メタルガルルモンの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_16_NAMES = ["ピヨモン", "ぴよもん", "ピヨモン（デジタルモンスター）", "Piyomon", "Biyomon"];
export function b94_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "愛の小鳥", classId: "monster", elementId: "wind", subElementId: "flame", hp: 236, atk: 33, spd: 42, form: "bird", species: "dgpiyomon", skin: "#f5a8c8", hair: "#3a7ad8", primary: "#f5a8c8", secondary: "#3a7ad8", accent: "#f0c040", s1: ["マジカルファイアー", 242, "flame"], d1: "緑の魔法の炎で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ピヨモンの羽嵐", 162, "wind"], d2: "羽の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ピヨモンの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_17_NAMES = ["バードラモン", "ばーどらもん", "バードラモン（デジタルモンスター）", "Birdramon"];
export function b94_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎の巨鳥", classId: "monster", elementId: "flame", subElementId: "wind", hp: 258, atk: 37, spd: 45, form: "bird", species: "dgbirdramon", skin: "#e86830", hair: "#e86830", primary: "#e86830", secondary: "#c83a1a", accent: "#3a7ad8", s1: ["メテオウィング", 254, "flame"], d1: "翼から炎の流星を放ち敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["バードラモンの炎嵐", 170, "flame"], d2: "炎の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["バードラモンの悪戯", "攻撃が命中したとき、25%の確率で相手をやけど状態にする。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_18_NAMES = ["ガルダモン", "がるだもん", "ガルダモン（デジタルモンスター）", "Garudamon"];
export function b94_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空の鳥人戦士", classId: "monster", elementId: "wind", subElementId: "flame", hp: 272, atk: 39, spd: 47, form: "bird", species: "dggarudamon", skin: "#d84a3a", hair: "#f5f5f5", primary: "#d84a3a", secondary: "#f5f5f5", accent: "#f0c040", s1: ["シャドーウィング", 262, "wind"], d1: "真空の刃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ガルダモンの翼嵐", 174, "wind"], d2: "翼の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ガルダモンの執念", "ダメージを受けるたび、こうげきが1段階アップする。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B94_19_NAMES = ["テントモン", "てんともん", "テントモン（デジタルモンスター）", "Tentomon"];
export function b94_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "知識のてんとう虫", classId: "monster", elementId: "thunder", subElementId: "leaf", hp: 244, atk: 35, spd: 36, form: "beast", species: "dgtentomon", skin: "#d83a3a", hair: "#2a2a2e", primary: "#d83a3a", secondary: "#2a2a2e", accent: "#4ac86a", s1: ["プチサンダー", 246, "thunder"], d1: "触角から電撃を放ち敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["テントモンの電撃嵐", 166, "thunder"], d2: "電撃の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["テントモンの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH94_CARDS: [string[], (name: string) => GeneratedCard][] = [[B94_0_NAMES, b94_0Card], [B94_1_NAMES, b94_1Card], [B94_2_NAMES, b94_2Card], [B94_3_NAMES, b94_3Card], [B94_4_NAMES, b94_4Card], [B94_5_NAMES, b94_5Card], [B94_6_NAMES, b94_6Card], [B94_7_NAMES, b94_7Card], [B94_8_NAMES, b94_8Card], [B94_9_NAMES, b94_9Card], [B94_10_NAMES, b94_10Card], [B94_11_NAMES, b94_11Card], [B94_12_NAMES, b94_12Card], [B94_13_NAMES, b94_13Card], [B94_14_NAMES, b94_14Card], [B94_15_NAMES, b94_15Card], [B94_16_NAMES, b94_16Card], [B94_17_NAMES, b94_17Card], [B94_18_NAMES, b94_18Card], [B94_19_NAMES, b94_19Card]];
export function batch94Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH94_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ95: デジタルモンスター残り20（アトラーカブテリモン〜ガンマモン）。追加済みなしのため対象20枚をそのまま追加。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内）、1枚ずつ目視確認済み。
export const B95_0_NAMES = ["アトラーカブテリモン", "あとらーかぶてりもん", "アトラーカブテリモン（デジタルモンスター）", "AtlurKabuterimon"];
export function b95_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤い甲虫騎士", classId: "monster", elementId: "thunder", subElementId: "earth", hp: 268, atk: 39, spd: 30, form: "beast", species: "dgatlurkabuterimon", skin: "#d83a3a", hair: "#d83a3a", primary: "#d83a3a", secondary: "#8a1a1a", accent: "#3ab8d8", s1: ["ホーンバスター", 258, "thunder"], d1: "巨大な角で敵1体を近距離から突き刺す。20%の確率で相手を麻痺状態にする。", s2: ["メガブラスター", 172, "thunder"], d2: "角から電撃を放ち敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["アトラーカブテリモンの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_1_NAMES = ["ヘラクルカブテリモン", "へらくるかぶてりもん", "ヘラクルカブテリモン（デジタルモンスター）", "HerakleKabuterimon"];
export function b95_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黄金の甲虫王", classId: "monster", elementId: "thunder", subElementId: "metal", hp: 282, atk: 40, spd: 36, form: "beast", species: "dgheraklekabuterimon", skin: "#e8b83a", hair: "#e8b83a", primary: "#e8b83a", secondary: "#b8860b", accent: "#c83a3a", s1: ["ギガブラスター", 268, "thunder"], d1: "黄金の角から超電撃を放ち敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["ヘラクルカブテリモンの角嵐", 176, "earth"], d2: "巨大な角の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ヘラクルカブテリモンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_2_NAMES = ["パルモン", "ぱるもん", "パルモン（デジタルモンスター）", "Palmon"];
export function b95_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "花を背負う植物", classId: "monster", elementId: "leaf", subElementId: "lovely", hp: 236, atk: 33, spd: 38, form: "plant", species: "dgpalmon", skin: "#7ac74a", hair: "#f28bb4", primary: "#7ac74a", secondary: "#4a8a3a", accent: "#9a5cf0", s1: ["ポイズンアイビー", 242, "leaf"], d1: "毒の蔦で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["パルモンの花嵐", 162, "leaf"], d2: "花びらの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["パルモンの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_3_NAMES = ["トゲモン", "とげもん", "トゲモン（デジタルモンスター）", "Togemon"];
export function b95_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サボテンのボクサー", classId: "monster", elementId: "leaf", subElementId: "battle", hp: 262, atk: 38, spd: 28, form: "plant", species: "dgtogemon", skin: "#4aa84a", hair: "#e86830", primary: "#4aa84a", secondary: "#2a7a2a", accent: "#d83a3a", s1: ["チクチクバンバン", 170, "leaf"], d1: "全身のトゲを飛ばし敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["トゲモンのボクシング拳", 252, "battle"], d2: "赤いグローブの拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["トゲモンの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_4_NAMES = ["リリモン", "りりもん", "リリモン（デジタルモンスター）", "Lilimon"];
export function b95_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "花の妖精", classId: "mage", elementId: "leaf", subElementId: "lovely", hp: 248, atk: 36, spd: 44, form: "humanoid", species: "dglilimon", skin: "#b8e8a8", hair: "#4aa84a", primary: "#f28bb4", secondary: "#7ac74a", accent: "#f5d84a", s1: ["フラワーキャノン", 256, "leaf"], d1: "両手を合わせて花の大砲を放ち敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["リリモンの花びら嵐", 168, "lovely"], d2: "花びらの嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["リリモンの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_5_NAMES = ["ゴマモン", "ごまもん", "ゴマモン（デジタルモンスター）", "Gomamon"];
export function b95_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魚を呼ぶアザラシ", classId: "monster", elementId: "water", subElementId: "ice", hp: 238, atk: 34, spd: 40, form: "beast", species: "dggomamon", skin: "#f5f5f5", hair: "#e86830", primary: "#f5f5f5", secondary: "#9a7bd8", accent: "#4ac86a", s1: ["マーチングフィッシュ", 246, "water"], d1: "魚の大群を呼び敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ゴマモンの潮嵐", 164, "water"], d2: "潮の嵐で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["ゴマモンの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_6_NAMES = ["イッカクモン", "いっかくもん", "イッカクモン（デジタルモンスター）", "Ikkakumon"];
export function b95_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一角のセイウチ", classId: "monster", elementId: "ice", subElementId: "water", hp: 266, atk: 39, spd: 30, form: "beast", species: "dgikkakumon", skin: "#f5f5f5", hair: "#f5f5f5", primary: "#f5f5f5", secondary: "#c8d4e4", accent: "#2a2a2e", s1: ["ハープーンバルカン", 258, "ice"], d1: "頭の角をミサイルのように放ち敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["イッカクモンの体当たり嵐", 170, "water"], d2: "巨体の体当たりで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["イッカクモンの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_7_NAMES = ["ズドモン", "ずどもん", "ズドモン（デジタルモンスター）", "Zudomon"];
export function b95_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雷ハンマーの巨漢", classId: "monster", elementId: "thunder", subElementId: "water", hp: 274, atk: 40, spd: 32, form: "beast", species: "dgzudomon", skin: "#e8a83a", hair: "#f5f5f5", primary: "#e8a83a", secondary: "#4aa84a", accent: "#8a94a4", s1: ["ハンマースパーク", 266, "thunder"], d1: "雷のハンマーで敵1体を近距離から叩きつける。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["ズドモンの雷嵐", 174, "thunder"], d2: "雷の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ズドモンの執念", "ダメージを受けるたび、こうげきが1段階アップする。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_8_NAMES = ["パタモン", "ぱたもん", "パタモン（デジタルモンスター）", "Patamon"];
export function b95_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "耳で飛ぶ希望", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 236, atk: 33, spd: 42, form: "bird", species: "dgpatamon", skin: "#f5a83a", hair: "#f5a83a", primary: "#f5a83a", secondary: "#f5e8d0", accent: "#3a7ad8", s1: ["エアショット", 242, "wind"], d1: "空気の弾で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["パタモンの羽嵐", 162, "wind"], d2: "耳羽の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["パタモンの先手", "ターン開始時、最も早く行動する。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_9_NAMES = ["エンジェモン", "えんじぇもん", "エンジェモン（デジタルモンスター）", "Angemon"];
export function b95_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "希望の天使", classId: "knight", elementId: "holy", subElementId: "brave", hp: 260, atk: 38, spd: 40, form: "humanoid", species: "dgangemon", skin: "#ffe0d0", hair: "#f5d84a", primary: "#f5f5f5", secondary: "#3a5ab8", accent: "#e8b83a", s1: ["ヘブンズナックル", 260, "holy"], d1: "黄金に輝く聖拳で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["エンジェモンの聖光嵐", 172, "holy"], d2: "聖光の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["エンジェモンの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_10_NAMES = ["ホーリーエンジェモン", "ほーりーえんじぇもん", "ホーリーエンジェモン（デジタルモンスター）", "HolyAngemon"];
export function b95_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天国の門の守護者", classId: "knight", elementId: "holy", subElementId: "metal", hp: 274, atk: 40, spd: 42, form: "humanoid", species: "dgholyangemon", skin: "#ffe0d0", hair: "#f5d84a", primary: "#c8d4e4", secondary: "#e8b83a", accent: "#9a5cf0", s1: ["ホーリーエクスカリバー", 264, "holy"], d1: "紫の光剣で敵1体を近距離から斬る。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["ヘブンズゲート", 0, "holy"], d2: "天国の門を開き、倒れた味方1人をHP半分で蘇生する。クールタイム3ターン。", ab: ["ホーリーエンジェモンの悪戯", "攻撃が命中したとき、25%の確率で相手を封印状態にする。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_11_NAMES = ["テイルモン", "ているもん", "テイルモン（デジタルモンスター）", "Tailmon"];
export function b95_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "聖なる子猫", classId: "monster", elementId: "holy", subElementId: "lovely", hp: 242, atk: 35, spd: 46, form: "cat", species: "dgtailmon", skin: "#f5f5f5", hair: "#9a7bd8", primary: "#f5f5f5", secondary: "#4aa84a", accent: "#e8b83a", s1: ["ネコパンチ", 250, "battle"], d1: "大きな爪の拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["テイルモンの猫嵐", 166, "holy"], d2: "爪の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["テイルモンの急所", "急所に当たりやすい。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_12_NAMES = ["エンジェウーモン", "えんじぇうーもん", "エンジェウーモン（デジタルモンスター）", "Angewomon"];
export function b95_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "光の女神", classId: "knight", elementId: "holy", subElementId: "lovely", hp: 268, atk: 39, spd: 44, form: "humanoid", species: "dgangewomon", skin: "#ffe0d0", hair: "#f5d84a", primary: "#f5f5f5", secondary: "#f28bb4", accent: "#c8d4e4", s1: ["ホーリーアロー", 262, "holy"], d1: "光の矢で敵1体を遠距離から射抜く。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["エンジェウーモンの聖光嵐", 174, "holy"], d2: "聖光の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["エンジェウーモンの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_13_NAMES = ["オメガモン", "おめがもん", "オメガモン（デジタルモンスター）", "Omegamon"];
export function b95_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白き聖騎士", classId: "knight", elementId: "holy", subElementId: "metal", hp: 282, atk: 40, spd: 44, form: "humanoid", species: "dgomegamon", skin: "#f5f5f5", hair: "#e8b83a", primary: "#f5f5f5", secondary: "#3a5ab8", accent: "#c83a3a", s1: ["グレイソード", 268, "battle"], d1: "竜の剣で敵1体を近距離から斬る。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["ガルルキャノン", 176, "ice"], d2: "狼の大砲で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["オメガモンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_14_NAMES = ["インペリアルドラモン", "いんぺりあるどらもん", "インペリアルドラモン（デジタルモンスター）", "Imperialdramon"];
export function b95_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "古代龍の皇帝", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 280, atk: 40, spd: 38, form: "dragon", species: "dgimperialdramon", skin: "#2a3a5a", hair: "#c83a3a", primary: "#2a3a5a", secondary: "#c83a3a", accent: "#c8d4e4", s1: ["ポジトロンレーザー", 266, "dragon"], d1: "背の大砲から光線を放ち敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["メガデス", 178, "dark"], d2: "暗黒の球で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["インペリアルドラモンの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_15_NAMES = ["デュークモン", "でゅーくもん", "デュークモン（デジタルモンスター）", "Dukemon"];
export function b95_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅蓮の聖騎士", classId: "knight", elementId: "holy", subElementId: "metal", hp: 276, atk: 40, spd: 40, form: "humanoid", species: "dgdukemon", skin: "#f5f5f5", hair: "#c83a3a", primary: "#f5f5f5", secondary: "#c83a3a", accent: "#e8b83a", s1: ["ロイヤルセイバー", 264, "holy"], d1: "聖槍で敵1体を近距離から突く。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["デュークモンの聖槍嵐", 174, "holy"], d2: "聖槍の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["デュークモンの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_16_NAMES = ["アルフォースブイドラモン", "あるふぉーすぶいどらもん", "アルフォースブイドラモン（デジタルモンスター）", "Alforce V-dramon", "アルフォース・ブイドラモン", "あるふぉーす・ぶいどらもん"];
export function b95_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "疾風の聖騎士", classId: "knight", elementId: "wind", subElementId: "metal", hp: 272, atk: 39, spd: 50, form: "dragon", species: "dgalforcevdramon", skin: "#2a5ab8", hair: "#e8b83a", primary: "#2a5ab8", secondary: "#f5f5f5", accent: "#e8b83a", s1: ["シャイニングVフォース", 262, "wind"], d1: "V字の光線で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["アルフォースの疾風嵐", 174, "wind"], d2: "疾風の嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["アルフォースブイドラモンの先手", "ターン開始時、最も早く行動する。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_17_NAMES = ["シャイングレイモン", "しゃいんぐれいもん", "シャイングレイモン（デジタルモンスター）", "ShineGreymon"];
export function b95_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太陽の光竜", classId: "monster", elementId: "flame", subElementId: "dragon", hp: 278, atk: 40, spd: 40, form: "dragon", species: "dgshinegreymon", skin: "#f08830", hair: "#f5f5f5", primary: "#f08830", secondary: "#f5f5f5", accent: "#c83a3a", s1: ["グロリアスバースト", 268, "flame"], d1: "太陽の炎で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["シャイングレイモンの太陽嵐", 176, "flame"], d2: "太陽の炎の嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["シャイングレイモンの執念", "ダメージを受けるたび、こうげきが1段階アップする。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_18_NAMES = ["オメガシャウトモン", "おめがしゃうともん", "オメガシャウトモン（デジタルモンスター）", "OmegaShoutmon"];
export function b95_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黄金のシャウト王", classId: "monster", elementId: "flame", subElementId: "battle", hp: 270, atk: 39, spd: 48, form: "dragon", species: "dgomegashoutmon", skin: "#e8b83a", hair: "#e8b83a", primary: "#e8b83a", secondary: "#b8860b", accent: "#3a7ad8", s1: ["ビクトライズバンキング", 264, "flame"], d1: "黄金の拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["オメガシャウトモンの音波嵐", 174, "battle"], d2: "音波の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["オメガシャウトモンの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B95_19_NAMES = ["ガンマモン", "がんまもん", "ガンマモン（デジタルモンスター）", "Gammamon"];
export function b95_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幽霊狩りの子竜", classId: "monster", elementId: "flame", subElementId: "dark", hp: 240, atk: 34, spd: 42, form: "dragon", species: "dggammamon", skin: "#f5f5f5", hair: "#f5f5f5", primary: "#f5f5f5", secondary: "#a8c8e8", accent: "#3a5ab8", s1: ["ブレイククロー", 248, "flame"], d1: "炎の爪で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["ガンマモンの青炎嵐", 164, "flame"], d2: "青い炎の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ガンマモンの根性", "致命傷を受けてもHP1で一度だけ耐える。デジタルモンスターの共鳴：自分以外のデジタルモンスターの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH95_CARDS: [string[], (name: string) => GeneratedCard][] = [[B95_0_NAMES, b95_0Card], [B95_1_NAMES, b95_1Card], [B95_2_NAMES, b95_2Card], [B95_3_NAMES, b95_3Card], [B95_4_NAMES, b95_4Card], [B95_5_NAMES, b95_5Card], [B95_6_NAMES, b95_6Card], [B95_7_NAMES, b95_7Card], [B95_8_NAMES, b95_8Card], [B95_9_NAMES, b95_9Card], [B95_10_NAMES, b95_10Card], [B95_11_NAMES, b95_11Card], [B95_12_NAMES, b95_12Card], [B95_13_NAMES, b95_13Card], [B95_14_NAMES, b95_14Card], [B95_15_NAMES, b95_15Card], [B95_16_NAMES, b95_16Card], [B95_17_NAMES, b95_17Card], [B95_18_NAMES, b95_18Card], [B95_19_NAMES, b95_19Card]];
export function batch95Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH95_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ96: 超かぐや姫！8（酒寄彩葉、かぐや、八千代、月見ヤチヨ、帝アキラ、駒沢雷、駒沢乃依、綾紬芦花）＋涼宮ハルヒの憂鬱12（涼宮ハルヒ、キョン、長門有希、朝比奈みくる、古泉一樹、朝倉涼子、鶴屋さん、谷口、国木田、喜緑江美里、キョンの妹、シャミセン）。追加済みなしのため対象20枚をそのまま追加（かぐやは四宮かぐやと裸名が衝突するため（超かぐや姫！）付き正規名＋衝突候補登録、ヤチヨは八千代と月見ヤチヨの衝突候補登録）。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、1枚ずつ目視確認済み。駒沢乃依と喜緑江美里だけ絵未生成。
export const B96_0_NAMES = ["酒寄彩葉", "さかよりあやは", "サカヨリアヤハ", "彩葉", "あやは", "アヤハ", "酒寄彩葉（超かぐや姫！）"];
export function b96_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "推し活とバイトの両立少女", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 248, atk: 36, spd: 42, form: "humanoid", species: "ckayaha", skin: "#ffe0d0", hair: "#3a2a5a", primary: "#2a3a6a", secondary: "#1a1a2e", accent: "#57b7e8", s1: ["キーターの旋律", 254, "psycho"], d1: "キーターの音色で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["彩葉の推し活嵐", 168, "lovely"], d2: "推しへの愛の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["彩葉の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。超かぐや姫！の共鳴：自分以外の超かぐや姫！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_1_NAMES = ["かぐや（超かぐや姫！）", "カグヤ（超かぐや姫！）", "超かぐや姫", "ちょうかぐやひめ", "チョウカグヤヒメ", "ギャルかぐや", "ぎゃるかぐや"];
export function b96_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ギャルいかぐや姫", classId: "mage", elementId: "holy", subElementId: "lovely", hp: 262, atk: 38, spd: 44, form: "humanoid", species: "ckkaguya", skin: "#ffe3d0", hair: "#c8a06a", primary: "#d83a3a", secondary: "#a8c83a", accent: "#2a2a2e", s1: ["かぐやの月光キャノン", 262, "holy"], d1: "月の光の大砲で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["かぐやの竹取嵐", 172, "leaf"], d2: "竹林の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["かぐやの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。超かぐや姫！の共鳴：自分以外の超かぐや姫！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_2_NAMES = ["八千代", "はちせんよ", "八千代（超かぐや姫！）"];
export function b96_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ツクヨミの管理人", classId: "mage", elementId: "holy", subElementId: "psycho", hp: 266, atk: 39, spd: 40, form: "humanoid", species: "ckyachiyo", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#2a2a5a", secondary: "#d83a5a", accent: "#e8b83a", s1: ["八千代の月見傘", 260, "holy"], d1: "赤い和傘の月光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["八千代の提灯嵐", 174, "flame"], d2: "提灯の炎の嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["八千代の癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。超かぐや姫！の共鳴：自分以外の超かぐや姫！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_3_NAMES = ["月見ヤチヨ", "つきみやちよ", "ツキミヤチヨ", "月見八千代", "つきみはちせんよ"];
export function b96_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大人気ライバー", classId: "mage", elementId: "lovely", subElementId: "holy", hp: 258, atk: 38, spd: 46, form: "humanoid", species: "cktsukimiyachiyo", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#2a2a5a", secondary: "#f28bb4", accent: "#e8b83a", s1: ["ワールドイズマイン", 258, "lovely"], d1: "歌声で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ヤチヨの配信嵐", 170, "psycho"], d2: "配信の熱狂で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ヤチヨの先手", "ターン開始時、最も早く行動する。超かぐや姫！の共鳴：自分以外の超かぐや姫！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_4_NAMES = ["帝アキラ", "みかどあきら", "ミカドアキラ", "アキラ（超かぐや姫！）", "あきら（超かぐや姫！）"];
export function b96_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブラックオニキスのリーダー", classId: "fighter", elementId: "dark", subElementId: "flame", hp: 264, atk: 39, spd: 43, form: "humanoid", species: "ckakira", skin: "#ffd8b8", hair: "#d83a3a", primary: "#1a1a22", secondary: "#7a4ac8", accent: "#3a7ad8", s1: ["帝アキラの鬼拳", 262, "dark"], d1: "鬼の角を光らせ拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["OnyXXX", 172, "dark"], d2: "ブラックオニキスの歌声で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["帝アキラの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。超かぐや姫！の共鳴：自分以外の超かぐや姫！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_5_NAMES = ["駒沢雷", "こまざわらい", "コマザワライ", "雷（超かぐや姫！）", "らい（超かぐや姫！）"];
export function b96_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "寡黙な雷の鬼", classId: "assassin", elementId: "thunder", subElementId: "dark", hp: 256, atk: 38, spd: 47, form: "humanoid", species: "ckrai", skin: "#ffe0d0", hair: "#b8bcc8", primary: "#1a1a22", secondary: "#7a4ac8", accent: "#c8d4e4", s1: ["駒沢雷の雷撃拳", 260, "thunder"], d1: "雷を纏った拳で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["駒沢雷の静寂嵐", 170, "dark"], d2: "静寂の闇で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["駒沢雷の急所", "急所に当たりやすい。超かぐや姫！の共鳴：自分以外の超かぐや姫！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_6_NAMES = ["駒沢乃依", "こまざわのい", "コマザワノイ", "乃依", "のい", "ノイ"];
export function b96_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "和風メイドの鬼", classId: "fighter", elementId: "lovely", subElementId: "dark", hp: 250, atk: 37, spd: 45, form: "humanoid", species: "cknoi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#f28bb4", secondary: "#1a1a22", accent: "#d83a5a", s1: ["乃依のメイド拳", 256, "lovely"], d1: "フリルを翻し拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["乃依の猫耳嵐", 168, "dark"], d2: "猫耳の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["乃依の悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。超かぐや姫！の共鳴：自分以外の超かぐや姫！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_7_NAMES = ["綾紬芦花", "あやつむぎろか", "アヤツムギロカ", "芦花", "ろか", "ロカ"];
export function b96_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クールで茶目っ気な友人", classId: "ranger", elementId: "leaf", subElementId: "wind", hp: 244, atk: 35, spd: 41, form: "humanoid", species: "ckroka", skin: "#ffe0d0", hair: "#b08954", primary: "#e8e8e8", secondary: "#8a94a4", accent: "#c86a3a", s1: ["芦花の鹿角アタック", 250, "leaf"], d1: "鹿の角で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["芦花の見守り", 0, "leaf"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["芦花の癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。超かぐや姫！の共鳴：自分以外の超かぐや姫！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_8_NAMES = ["涼宮ハルヒ", "すずみやはるひ", "スズミヤハルヒ", "ハルヒ", "はるひ", "涼宮"];
export function b96_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "SOS団団長", classId: "hero", elementId: "brave", subElementId: "psycho", hp: 268, atk: 40, spd: 45, form: "humanoid", species: "hhharuhi", skin: "#ffe0d0", hair: "#6a4a2a", primary: "#f5f5f5", secondary: "#2a3a6a", accent: "#f0c040", s1: ["ハルヒの世界改変", 266, "psycho"], d1: "無意識の力で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["God knows...", 176, "brave"], d2: "ギターの熱唱で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ハルヒの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。涼宮ハルヒの共鳴：自分以外の涼宮ハルヒの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_9_NAMES = ["キョン", "きょん", "キョン（涼宮ハルヒ）", "きょん（涼宮ハルヒ）"];
export function b96_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "やれやれな主人公", classId: "fighter", elementId: "normal", subElementId: "brave", hp: 252, atk: 36, spd: 38, form: "humanoid", species: "hhkyon", skin: "#ffd8b8", hair: "#6a4a2a", primary: "#1a1a22", secondary: "#3a3a44", accent: "#c8a85a", s1: ["キョンのツッコミ拳", 254, "battle"], d1: "的確なツッコミと拳で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["キョンのやれやれ嵐", 166, "normal"], d2: "呆れた溜息の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["キョンの根性", "致命傷を受けてもHP1で一度だけ耐える。涼宮ハルヒの共鳴：自分以外の涼宮ハルヒの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_10_NAMES = ["長門有希", "ながとゆき", "ナガトユキ", "長門", "ながと", "有希", "ゆき（涼宮ハルヒ）"];
export function b96_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無口な情報統合思念体", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 260, atk: 39, spd: 42, form: "humanoid", species: "hhnagato", skin: "#ffe3d0", hair: "#9a8aa8", primary: "#f5f5f5", secondary: "#2a3a6a", accent: "#c83a3a", s1: ["長門の情報操作", 264, "psycho"], d1: "情報を書き換え敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["長門の詠唱嵐", 172, "dark"], d2: "高速詠唱の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["長門の悪戯", "攻撃が命中したとき、25%の確率で相手を封印状態にする。涼宮ハルヒの共鳴：自分以外の涼宮ハルヒの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_11_NAMES = ["朝比奈みくる", "あさひなみくる", "アサヒナミクル", "みくる", "ミクル", "朝比奈さん", "あさひなさん"];
export function b96_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未来人メイド", classId: "mage", elementId: "lovely", subElementId: "holy", hp: 242, atk: 34, spd: 40, form: "humanoid", species: "hhmikuru", skin: "#ffe3d0", hair: "#a85a3a", primary: "#1a1a22", secondary: "#f5f5f5", accent: "#f28bb4", s1: ["みくるのお茶アタック", 248, "lovely"], d1: "湯呑みのお茶で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["みくるの禁則事項", 0, "holy"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["みくるの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。涼宮ハルヒの共鳴：自分以外の涼宮ハルヒの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_12_NAMES = ["古泉一樹", "こいずみいつき", "コイズミイツキ", "古泉", "こいずみ", "一樹", "いつき（涼宮ハルヒ）"];
export function b96_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "笑顔の超能力者", classId: "mage", elementId: "flame", subElementId: "psycho", hp: 254, atk: 38, spd: 44, form: "humanoid", species: "hhkoizumi", skin: "#ffd8b8", hair: "#a87a4a", primary: "#1a1a22", secondary: "#3a3a44", accent: "#d83a3a", s1: ["古泉の赤い球体", 260, "flame"], d1: "赤く光る球体で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["古泉の閉鎖空間嵐", 170, "psycho"], d2: "閉鎖空間の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["古泉の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。涼宮ハルヒの共鳴：自分以外の涼宮ハルヒの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_13_NAMES = ["朝倉涼子", "あさくらりょうこ", "アサクラリョウコ", "朝倉", "あさくら", "涼子", "りょうこ（涼宮ハルヒ）"];
export function b96_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優等生の仮面", classId: "assassin", elementId: "dark", subElementId: "psycho", hp: 256, atk: 39, spd: 48, form: "humanoid", species: "hhasakura", skin: "#ffe3d0", hair: "#3a8a9a", primary: "#f5f5f5", secondary: "#2a3a6a", accent: "#c8d4e4", s1: ["朝倉のナイフ", 264, "dark"], d1: "隠し持ったナイフで敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["朝倉の教室嵐", 170, "psycho"], d2: "書き換えた教室の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["朝倉の急所", "急所に当たりやすい。涼宮ハルヒの共鳴：自分以外の涼宮ハルヒの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_14_NAMES = ["鶴屋さん", "つるやさん", "ツルヤサン", "鶴屋", "つるや"];
export function b96_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "豪快なお嬢様", classId: "fighter", elementId: "leaf", subElementId: "brave", hp: 258, atk: 38, spd: 43, form: "humanoid", species: "hhtsuruya", skin: "#ffe0d0", hair: "#2a6a4a", primary: "#f5f5f5", secondary: "#2a3a6a", accent: "#c83a3a", s1: ["鶴屋さんの豪快拳", 260, "battle"], d1: "豪快な拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["鶴屋さんのめがっさ嵐", 172, "leaf"], d2: "めがっさ元気な嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["鶴屋さんの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。涼宮ハルヒの共鳴：自分以外の涼宮ハルヒの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_15_NAMES = ["谷口", "たにぐち", "タニグチ", "谷口（涼宮ハルヒ）", "アホの谷口", "あほのたにぐち"];
export function b96_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アホの谷口", classId: "fighter", elementId: "faker", subElementId: "normal", hp: 240, atk: 34, spd: 41, form: "humanoid", species: "hhtaniguchi", skin: "#ffd8b8", hair: "#5a4632", primary: "#1a1a22", secondary: "#3a3a44", accent: "#c8a85a", s1: ["谷口のナンパ拳", 248, "faker"], d1: "軽いノリの拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["谷口のランク付け嵐", 164, "normal"], d2: "勝手なランク付けの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["谷口の先手", "ターン開始時、最も早く行動する。涼宮ハルヒの共鳴：自分以外の涼宮ハルヒの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_16_NAMES = ["国木田", "くにきだ", "クニキダ", "国木田（涼宮ハルヒ）"];
export function b96_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "飄々とした秀才", classId: "ranger", elementId: "wind", subElementId: "normal", hp: 242, atk: 35, spd: 40, form: "humanoid", species: "hhkunikida", skin: "#ffe0d0", hair: "#b08954", primary: "#1a1a22", secondary: "#3a3a44", accent: "#c8a85a", s1: ["国木田の協力拳", 250, "battle"], d1: "協力的な拳で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["国木田の準団員嵐", 166, "wind"], d2: "準団員の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["国木田の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。涼宮ハルヒの共鳴：自分以外の涼宮ハルヒの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_17_NAMES = ["喜緑江美里", "きみどりえみり", "キミドリエミリ", "喜緑", "きみどり", "江美里", "えみり（涼宮ハルヒ）"];
export function b96_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生徒会の書記", classId: "mage", elementId: "leaf", subElementId: "holy", hp: 244, atk: 35, spd: 39, form: "humanoid", species: "hhkimidori", skin: "#ffe3d0", hair: "#3a5a44", primary: "#f5f5f5", secondary: "#2a3a6a", accent: "#c83a3a", s1: ["喜緑の悩み相談", 252, "psycho"], d1: "悩み相談の言葉で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["喜緑の生徒会嵐", 168, "leaf"], d2: "生徒会の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["喜緑の癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。涼宮ハルヒの共鳴：自分以外の涼宮ハルヒの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_18_NAMES = ["キョンの妹", "きょんのいもうと", "キョンノイモウト", "妹（涼宮ハルヒ）"];
export function b96_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元気いっぱいの妹", classId: "fighter", elementId: "lovely", subElementId: "normal", hp: 236, atk: 33, spd: 44, form: "humanoid", species: "hhkyonsis", skin: "#ffe3d0", hair: "#6a4a2a", primary: "#f28bb4", secondary: "#f5f5f5", accent: "#d83a5a", s1: ["妹のじゃれつき", 246, "lovely"], d1: "じゃれついて敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["妹のシャミセン嵐", 164, "normal"], d2: "シャミセンと一緒に敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["妹の吸収", "与えたダメージの25%だけ自分のHPを回復する。涼宮ハルヒの共鳴：自分以外の涼宮ハルヒの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B96_19_NAMES = ["シャミセン", "しゃみせん", "シャミ", "しゃみ"];
export function b96_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "喋る三毛猫", classId: "monster", elementId: "normal", subElementId: "psycho", hp: 238, atk: 34, spd: 46, form: "cat", species: "hhshamisen", skin: "#f5f5f5", hair: "#b08954", primary: "#f5f5f5", secondary: "#2a2a2e", accent: "#c83a3a", s1: ["シャミセンの猫パンチ", 250, "battle"], d1: "猫パンチで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["シャミセンのお喋り嵐", 166, "psycho"], d2: "人間の言葉の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["シャミセンの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。涼宮ハルヒの共鳴：自分以外の涼宮ハルヒの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH96_CARDS: [string[], (name: string) => GeneratedCard][] = [[B96_0_NAMES, b96_0Card], [B96_1_NAMES, b96_1Card], [B96_2_NAMES, b96_2Card], [B96_3_NAMES, b96_3Card], [B96_4_NAMES, b96_4Card], [B96_5_NAMES, b96_5Card], [B96_6_NAMES, b96_6Card], [B96_7_NAMES, b96_7Card], [B96_8_NAMES, b96_8Card], [B96_9_NAMES, b96_9Card], [B96_10_NAMES, b96_10Card], [B96_11_NAMES, b96_11Card], [B96_12_NAMES, b96_12Card], [B96_13_NAMES, b96_13Card], [B96_14_NAMES, b96_14Card], [B96_15_NAMES, b96_15Card], [B96_16_NAMES, b96_16Card], [B96_17_NAMES, b96_17Card], [B96_18_NAMES, b96_18Card], [B96_19_NAMES, b96_19Card]];
export function batch96Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH96_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ97: Angel Beats!16（音無結弦、立華かなで、仲村ゆり、日向秀樹、ユイ、岩沢雅美、ひさ子、入江みゆき、関根しおり、野田、椎名、藤巻、大山、松下、TK、高松）＋はたらく魔王さま！4（真奥貞夫、遊佐恵美、芦屋四郎、漆原半蔵）。追加済みなしのため対象20枚をそのまま追加（ユイはSAOのユイと裸名が衝突するため（Angel Beats!）付き正規名＋衝突候補登録、日向・入江・ゆり・半蔵も衝突候補登録）。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、1枚ずつ目視確認済み。音無結弦・仲村ゆり・野田だけ絵未生成。
export const B97_0_NAMES = ["音無結弦", "おとなしゆづる", "オトナシユヅル", "おとなしゆずる", "オトナシユズル", "音無", "おとなし", "結弦", "ゆづる", "音無結弦（Angel Beats!）", "エンジェルビーツの音無結弦"];
export function b97_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死後の世界の新入り", classId: "fighter", elementId: "brave", subElementId: "normal", hp: 258, atk: 37, spd: 42, form: "humanoid", species: "abotonashi", skin: "#ffd8b8", hair: "#c86a3a", primary: "#d8c8a8", secondary: "#3a3a44", accent: "#2a4a8a", s1: ["音無の狙撃", 258, "battle"], d1: "ライフルで敵1体を遠距離から撃つ。20%の確率で相手を混乱状態にする。", s2: ["音無の号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["音無の絆", "味方が全員生存している間、与えるダメージが1.2倍になる。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_1_NAMES = ["立華かなで", "たちばなかなで", "タチバナカナデ", "立華", "たちばな", "かなで", "カナデ", "天使（Angel Beats!）", "てんし（Angel Beats!）", "立華かなで（Angel Beats!）"];
export function b97_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天使と呼ばれた生徒会長", classId: "fighter", elementId: "holy", subElementId: "metal", hp: 266, atk: 39, spd: 44, form: "humanoid", species: "abkanade", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#f5f0e8", secondary: "#8a94a4", accent: "#c8a85a", s1: ["ハンドソニック", 264, "metal"], d1: "手から生えた刃で敵1体を近距離から斬る。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["かなでの天使嵐", 174, "holy"], d2: "天使の光の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["かなでの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_2_NAMES = ["仲村ゆり", "なかむらゆり", "ナカムラユリ", "仲村", "なかむら", "ゆりっぺ", "ユリッペ", "仲村ゆり（Angel Beats!）"];
export function b97_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死んだ世界戦線リーダー", classId: "fighter", elementId: "battle", subElementId: "brave", hp: 262, atk: 39, spd: 43, form: "humanoid", species: "abyuri", skin: "#ffe3d0", hair: "#7a4a9a", primary: "#d8c8a8", secondary: "#3a3a44", accent: "#2a8a4a", s1: ["ゆりのライフル", 260, "battle"], d1: "ライフルで敵1体を遠距離から撃つ。20%の確率で相手を恐怖状態にする。", s2: ["ゆりの作戦嵐", 172, "brave"], d2: "作戦の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ゆりの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_3_NAMES = ["日向秀樹", "ひなたひでき", "ヒナタヒデキ", "秀樹", "ひでき", "日向（Angel Beats!）", "ひなた（Angel Beats!）", "日向秀樹（Angel Beats!）"];
export function b97_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "戦線のムードメーカー", classId: "fighter", elementId: "wind", subElementId: "battle", hp: 252, atk: 36, spd: 45, form: "humanoid", species: "abhinata", skin: "#ffd8b8", hair: "#3a5a9a", primary: "#d8c8a8", secondary: "#3a3a44", accent: "#c83a3a", s1: ["日向の全力スイング", 254, "battle"], d1: "野球のフルスイングで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["日向のムード嵐", 166, "wind"], d2: "ムードメーカーの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["日向の絆", "味方が全員生存している間、与えるダメージが1.2倍になる。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_4_NAMES = ["ユイ（Angel Beats!）", "ゆい（Angel Beats!）", "ユイ（エンジェルビーツ）", "吉岡ユイ", "よしおかゆい", "ヨシオカユイ", "にゃんにゃんユイ"];
export function b97_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小悪魔ギタリスト", classId: "fighter", elementId: "lovely", subElementId: "creepy", hp: 244, atk: 35, spd: 46, form: "humanoid", species: "abyui", skin: "#ffe3d0", hair: "#f28bb4", primary: "#f5f5f5", secondary: "#2a3a6a", accent: "#1a1a22", s1: ["ユイのギターアタック", 252, "lovely"], d1: "ギターを振り回し敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ユイの悪魔嵐", 168, "creepy"], d2: "小悪魔の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ユイの急所", "急所に当たりやすい。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_5_NAMES = ["岩沢雅美", "いわさわまさみ", "イワサワマサミ", "岩沢まさみ", "岩沢", "いわさわ", "雅美", "まさみ", "岩沢雅美（Angel Beats!）"];
export function b97_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガルデモ初代ボーカル", classId: "mage", elementId: "flame", subElementId: "lovely", hp: 256, atk: 38, spd: 40, form: "humanoid", species: "abiwasawa", skin: "#ffe3d0", hair: "#a84a6a", primary: "#f5f5f5", secondary: "#2a3a6a", accent: "#d83a5a", s1: ["My Song", 260, "flame"], d1: "魂の歌声で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["岩沢の歌声嵐", 170, "lovely"], d2: "歌声の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["岩沢の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_6_NAMES = ["ひさ子", "ひさこ", "ヒサコ", "淵田ひさ子", "ふちたひさこ", "ひさ子（Angel Beats!）"];
export function b97_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガルデモのリードギター", classId: "mage", elementId: "thunder", subElementId: "battle", hp: 250, atk: 37, spd: 42, form: "humanoid", species: "abhisako", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#f5f5f5", secondary: "#2a3a6a", accent: "#c83a3a", s1: ["ひさ子のギターソロ", 256, "thunder"], d1: "ギターソロの電撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ひさ子の雷嵐", 168, "thunder"], d2: "雷の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ひさ子の急所", "急所に当たりやすい。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_7_NAMES = ["入江みゆき", "いりえみゆき", "イリエミユキ", "みゆき（Angel Beats!）", "みゆきち", "入江みゆき（Angel Beats!）"];
export function b97_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガルデモのドラマー", classId: "mage", elementId: "water", subElementId: "lovely", hp: 242, atk: 34, spd: 39, form: "humanoid", species: "abirie", skin: "#ffe3d0", hair: "#9a7ac8", primary: "#f5f5f5", secondary: "#2a3a6a", accent: "#f28bb4", s1: ["入江のドラムビート", 248, "water"], d1: "ドラムのビートで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["入江の癒し", 0, "lovely"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["入江の絆", "味方が全員生存している間、与えるダメージが1.2倍になる。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_8_NAMES = ["関根しおり", "せきねしおり", "セキネシオリ", "関根", "せきね", "しおり", "シオリ", "しおりん", "関根しおり（Angel Beats!）"];
export function b97_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガルデモのベース", classId: "mage", elementId: "leaf", subElementId: "faker", hp: 246, atk: 35, spd: 43, form: "humanoid", species: "absekine", skin: "#ffe3d0", hair: "#e8a83a", primary: "#f5f5f5", secondary: "#2a3a6a", accent: "#3a9a4a", s1: ["関根のベースライン", 250, "leaf"], d1: "ベースの低音で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["関根の悪戯嵐", 166, "faker"], d2: "悪戯の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["関根の急所", "急所に当たりやすい。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_9_NAMES = ["野田", "のだ", "ノダ", "野田（Angel Beats!）", "のだ（Angel Beats!）"];
export function b97_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "戦線の切り込み隊長", classId: "fighter", elementId: "battle", subElementId: "metal", hp: 260, atk: 39, spd: 41, form: "humanoid", species: "abnoda", skin: "#ffd8b8", hair: "#6a4a8a", primary: "#d8c8a8", secondary: "#3a3a44", accent: "#2a4a8a", s1: ["野田のハルバード", 262, "battle"], d1: "ハルバードで敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["野田の切り込み嵐", 170, "metal"], d2: "切り込みの嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["野田の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_10_NAMES = ["椎名", "しいな", "シイナ", "椎名枝里", "しいなえり", "椎名（Angel Beats!）"];
export function b97_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "浅はか忍者", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 254, atk: 38, spd: 48, form: "humanoid", species: "abshiina", skin: "#ffe3d0", hair: "#2a3a6a", primary: "#f5f5f5", secondary: "#2a3a6a", accent: "#7a4a9a", s1: ["椎名のクナイ", 260, "dark"], d1: "クナイを投げ敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["椎名の忍術嵐", 170, "wind"], d2: "忍術の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["椎名の急所", "急所に当たりやすい。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_11_NAMES = ["藤巻", "ふじまき", "フジマキ", "藤巻（Angel Beats!）"];
export function b97_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "永遠の噛ませ犬", classId: "fighter", elementId: "faker", subElementId: "battle", hp: 248, atk: 36, spd: 42, form: "humanoid", species: "abfujimaki", skin: "#ffd8b8", hair: "#3a3a44", primary: "#d8c8a8", secondary: "#3a3a44", accent: "#c8a85a", s1: ["藤巻のバット", 254, "battle"], d1: "バットで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["藤巻の噛ませ嵐", 166, "faker"], d2: "噛ませ犬の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["藤巻の絆", "味方が全員生存している間、与えるダメージが1.2倍になる。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_12_NAMES = ["大山", "おおやま", "オオヤマ", "大山（Angel Beats!）"];
export function b97_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の薄い戦線メンバー", classId: "fighter", elementId: "normal", subElementId: "leaf", hp: 240, atk: 33, spd: 40, form: "humanoid", species: "abooyama", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#d8c8a8", secondary: "#3a3a44", accent: "#2a4a8a", s1: ["大山の地味拳", 246, "normal"], d1: "地味な拳で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["大山の号令", 0, "leaf"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["大山の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_13_NAMES = ["松下", "まつした", "マツシタ", "松下五段", "まつしたごだん", "松下（Angel Beats!）"];
export function b97_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "松下五段", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 268, atk: 40, spd: 34, form: "humanoid", species: "abmatsushita", skin: "#ffd8b8", hair: "#5a4632", primary: "#d8c8a8", secondary: "#3a3a44", accent: "#c83a3a", s1: ["松下五段の投げ", 264, "battle"], d1: "柔道の投げで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["松下の柔道嵐", 172, "earth"], d2: "柔道の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["松下の巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_14_NAMES = ["TK", "ティーケー", "てぃーけー", "TK（Angel Beats!）", "ティーケー（Angel Beats!）"];
export function b97_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謎のブレイクダンサー", classId: "fighter", elementId: "wind", subElementId: "faker", hp: 252, atk: 37, spd: 49, form: "humanoid", species: "abtk", skin: "#ffd8b8", hair: "#e8c85a", primary: "#d8c8a8", secondary: "#1a1a22", accent: "#8a2a3a", s1: ["TKのブレイクダンス", 258, "wind"], d1: "ブレイクダンスの蹴りで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["TKの英語嵐", 168, "faker"], d2: "謎の英語の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["TKの急所", "急所に当たりやすい。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_15_NAMES = ["高松", "たかまつ", "タカマツ", "高松（Angel Beats!）"];
export function b97_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "戦線唯一の常識人", classId: "mage", elementId: "psycho", subElementId: "normal", hp: 246, atk: 35, spd: 38, form: "humanoid", species: "abtakamatsu", skin: "#ffe0d0", hair: "#2a3a5a", primary: "#d8c8a8", secondary: "#3a3a44", accent: "#2a4a8a", s1: ["高松の眼鏡光線", 252, "psycho"], d1: "眼鏡の光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["高松の筋肉嵐", 166, "battle"], d2: "脱いだ筋肉の嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["高松の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。Angel Beats!の共鳴：自分以外のAngel Beats!の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_16_NAMES = ["真奥貞夫", "まおうさだお", "マオウサダオ", "真奥", "まおう", "貞夫", "さだお", "魔王サタン", "まおうさたん", "真奥貞夫（はたらく魔王さま！）"];
export function b97_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マグロナルドの魔王", classId: "fighter", elementId: "dark", subElementId: "flame", hp: 268, atk: 40, spd: 42, form: "humanoid", species: "mkmaou", skin: "#ffd8b8", hair: "#2a4a3a", primary: "#d83a3a", secondary: "#1a1a22", accent: "#f0c040", s1: ["魔王の魔力弾", 266, "dark"], d1: "魔力の弾で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["真奥の接客嵐", 174, "flame"], d2: "接客スマイルの嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["真奥の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_17_NAMES = ["遊佐恵美", "ゆさえみ", "ユサエミ", "恵美", "えみ", "勇者エミリア", "ゆうしゃえみりあ", "エミリア（はたらく魔王さま！）", "遊佐恵美（はたらく魔王さま！）"];
export function b97_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勇者エミリア", classId: "hero", elementId: "holy", subElementId: "brave", hp: 264, atk: 39, spd: 45, form: "humanoid", species: "mkyusa", skin: "#ffe3d0", hair: "#d83a4a", primary: "#f5f5f5", secondary: "#5a4a7a", accent: "#f0c040", s1: ["進化聖剣・片翼", 264, "holy"], d1: "聖剣で敵1体を近距離から斬る。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["恵美の聖剣嵐", 172, "brave"], d2: "聖剣の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["恵美の絆", "味方が全員生存している間、与えるダメージが1.2倍になる。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_18_NAMES = ["芦屋四郎", "あしやしろう", "アシヤシロウ", "芦屋", "あしや", "四郎", "しろう", "アルシエル", "あるしえる", "芦屋四郎（はたらく魔王さま！）"];
export function b97_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔王城の家事担当", classId: "fighter", elementId: "earth", subElementId: "dark", hp: 258, atk: 37, spd: 40, form: "humanoid", species: "mkashiya", skin: "#ffe0d0", hair: "#e8d8a8", primary: "#3a6a4a", secondary: "#1a1a22", accent: "#c8a85a", s1: ["芦屋の家計簿アタック", 254, "earth"], d1: "家計簿で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["芦屋の号令", 0, "dark"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["芦屋の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B97_19_NAMES = ["漆原半蔵", "うるしはらはんぞう", "ウルシハラハンゾウ", "漆原", "うるしはら", "ルシフェル（はたらく魔王さま！）", "るしふぇる（はたらく魔王さま！）", "漆原半蔵（はたらく魔王さま！）"];
export function b97_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "引きこもりルシフェル", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 250, atk: 38, spd: 44, form: "humanoid", species: "mkurushihara", skin: "#ffe3d0", hair: "#7a5ac8", primary: "#2a2a3a", secondary: "#1a1a22", accent: "#9a7ac8", s1: ["漆原の魔力弾", 258, "dark"], d1: "魔力の弾で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。", s2: ["漆原のネット嵐", 168, "psycho"], d2: "ネットの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["漆原の急所", "急所に当たりやすい。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH97_CARDS: [string[], (name: string) => GeneratedCard][] = [[B97_0_NAMES, b97_0Card], [B97_1_NAMES, b97_1Card], [B97_2_NAMES, b97_2Card], [B97_3_NAMES, b97_3Card], [B97_4_NAMES, b97_4Card], [B97_5_NAMES, b97_5Card], [B97_6_NAMES, b97_6Card], [B97_7_NAMES, b97_7Card], [B97_8_NAMES, b97_8Card], [B97_9_NAMES, b97_9Card], [B97_10_NAMES, b97_10Card], [B97_11_NAMES, b97_11Card], [B97_12_NAMES, b97_12Card], [B97_13_NAMES, b97_13Card], [B97_14_NAMES, b97_14Card], [B97_15_NAMES, b97_15Card], [B97_16_NAMES, b97_16Card], [B97_17_NAMES, b97_17Card], [B97_18_NAMES, b97_18Card], [B97_19_NAMES, b97_19Card]];
export function batch97Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH97_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ98: はたらく魔王さま！9（佐々木千穂、鎌月鈴乃、木崎真弓、アラス・ラムス、アシエス・アーラ、アムニス、オルバ・メイヤー、エメラダ・エトゥーヴァ、アルバート・エンデ。ルシフェルは漆原半蔵として追加済みのため飛ばし）＋薫る花は凛と咲く10（紬凛太郎、和栗薫子、宇佐美翔平、依田絢斗、夏沢朔、保科昴、沢渡海莉、美山玲奈、紬杏子、紬京介）＋オーバーロード1（アインズ・ウール・ゴウン）繰り上げで20枚。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。木崎真弓だけ絵未生成。
export const B98_0_NAMES = ["佐々木千穂", "ささきちほ", "ササキチホ", "千穂", "ちほ", "チホ", "佐々木千穂（はたらく魔王さま！）"];
export function b98_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マグロナルドの看板娘", classId: "fighter", elementId: "lovely", subElementId: "flame", hp: 246, atk: 35, spd: 43, form: "humanoid", species: "mkchiho", skin: "#ffe3d0", hair: "#b08954", primary: "#d83a3a", secondary: "#1a1a22", accent: "#f0c040", s1: ["千穂のスマイルトレイ", 252, "lovely"], d1: "笑顔でトレイを運び敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["千穂のポテト嵐", 168, "flame"], d2: "揚げたてポテトの嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["千穂の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_1_NAMES = ["鎌月鈴乃", "かまづきすずの", "カマヅキスズノ", "鈴乃", "すずの", "スズノ", "クレスティア・ベル", "クレスティアベル", "鎌月鈴乃（はたらく魔王さま！）"];
export function b98_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "異端審問官クレスティア・ベル", classId: "fighter", elementId: "holy", subElementId: "metal", hp: 262, atk: 39, spd: 41, form: "humanoid", species: "mksuzuno", skin: "#ffe3d0", hair: "#2a3a6a", primary: "#2a2a3a", secondary: "#c8a83a", accent: "#d83a3a", s1: ["鈴乃の戦鎚", 264, "metal"], d1: "大きな戦鎚で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["鈴乃の聖光嵐", 172, "holy"], d2: "聖なる光の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["鈴乃の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_2_NAMES = ["木崎真弓", "きざきまゆみ", "キザキマユミ", "木崎真弓（はたらく魔王さま！）", "大家さん（はたらく魔王さま！）"];
export function b98_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴィラ・ローザ笹塚の大家", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 256, atk: 37, spd: 36, form: "humanoid", species: "mkkisaki", skin: "#ffe3d0", hair: "#7a4a9a", primary: "#5a3a7a", secondary: "#2a1a3a", accent: "#c8a85a", s1: ["真弓の扇子", 254, "psycho"], d1: "扇子の一振りで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["真弓の家賃嵐", 168, "dark"], d2: "家賃督促の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["真弓の癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_3_NAMES = ["アラス・ラムス", "あらすらむす", "アラスラムス", "アラス", "あらす", "ラムス", "らむす", "アラス・ラムス（はたらく魔王さま！）"];
export function b98_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔王と勇者の娘", classId: "mage", elementId: "holy", subElementId: "lovely", hp: 240, atk: 34, spd: 45, form: "humanoid", species: "mkalaras", skin: "#ffe3d0", hair: "#e8e0f0", primary: "#f0c040", secondary: "#7ac8e8", accent: "#f28bb4", s1: ["アラスの聖剣の欠片", 250, "holy"], d1: "聖剣の欠片の光で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["アラスのおねだり嵐", 166, "lovely"], d2: "おねだりの嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["アラスの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_4_NAMES = ["アシエス・アーラ", "あしえすあーら", "アシエスアーラ", "アシエス", "あしえす", "アーラ", "あーら", "アシエス・アーラ（はたらく魔王さま！）"];
export function b98_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元気いっぱいの少女", classId: "fighter", elementId: "wind", subElementId: "lovely", hp: 244, atk: 35, spd: 46, form: "humanoid", species: "mkacies", skin: "#ffe3d0", hair: "#c8c8d8", primary: "#f0c040", secondary: "#6a7a4a", accent: "#9a7ac8", s1: ["アシエスの突進", 252, "wind"], d1: "勢いよく突進し敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["アシエスの元気嵐", 168, "lovely"], d2: "元気いっぱいの嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["アシエスの先手", "ターン開始時、最も早く行動する。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_5_NAMES = ["アムニス", "あむにす", "アムニス（はたらく魔王さま！）", "あむにす（はたらく魔王さま！）"];
export function b98_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水を司る天使", classId: "mage", elementId: "water", subElementId: "holy", hp: 254, atk: 38, spd: 42, form: "humanoid", species: "mkamnis", skin: "#ffe3d0", hair: "#7ac8e8", primary: "#f5f5f5", secondary: "#3a7ad8", accent: "#a8e8f0", s1: ["アムニスの水流", 258, "water"], d1: "水流で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["アムニスの聖水嵐", 170, "holy"], d2: "聖水の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["アムニスの吸収", "与えたダメージの25%だけ自分のHPを回復する。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_6_NAMES = ["オルバ・メイヤー", "おるばめいやー", "オルバメイヤー", "オルバ", "おるば", "メイヤー", "めいやー", "オルバ・メイヤー（はたらく魔王さま！）"];
export function b98_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "教会の大神官", classId: "priest", elementId: "holy", subElementId: "dark", hp: 258, atk: 38, spd: 35, form: "humanoid", species: "mkorba", skin: "#ffe3d0", hair: "#c8c8c8", primary: "#1a1a22", secondary: "#c8a85a", accent: "#8a2a3a", s1: ["オルバの聖光", 260, "holy"], d1: "聖なる光で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["オルバの審判嵐", 172, "dark"], d2: "審判の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["オルバの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_7_NAMES = ["エメラダ・エトゥーヴァ", "えめらだえとぅーゔぁ", "エメラダエトゥーヴァ", "エメラダ", "えめらだ", "エメラダ・エトゥーヴァ（はたらく魔王さま！）"];
export function b98_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宮廷魔術師", classId: "mage", elementId: "leaf", subElementId: "psycho", hp: 252, atk: 38, spd: 43, form: "humanoid", species: "mkemerada", skin: "#ffe3d0", hair: "#a8d8a8", primary: "#d83a3a", secondary: "#f5f5f5", accent: "#3a9a4a", s1: ["エメラダの魔法弾", 258, "psycho"], d1: "魔法弾で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["エメラダの緑嵐", 170, "leaf"], d2: "緑の魔法の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["エメラダの急所", "急所に当たりやすい。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_8_NAMES = ["アルバート・エンデ", "あるばーとえんで", "アルバートエンデ", "アルバート", "あるばーと", "エンデ", "えんで", "アルバート・エンデ（はたらく魔王さま！）"];
export function b98_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勇者パーティーの武闘家", classId: "fighter", elementId: "battle", subElementId: "flame", hp: 266, atk: 40, spd: 40, form: "humanoid", species: "mkalbert", skin: "#ffe3d0", hair: "#a85a3a", primary: "#8a2a2a", secondary: "#f5f5f5", accent: "#c8a85a", s1: ["アルバートの鉄拳", 266, "battle"], d1: "鉄拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["アルバートの炎嵐", 174, "flame"], d2: "炎の拳の嵐で敵全体を近距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["アルバートの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。はたらく魔王さま！の共鳴：自分以外のはたらく魔王さま！の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_9_NAMES = ["紬凛太郎", "つむぎりんたろう", "ツムギリンタロウ", "凛太郎", "りんたろう", "リンタロウ", "紬凛太郎（薫る花は凛と咲く）"];
export function b98_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ケーキ屋の息子", classId: "fighter", elementId: "brave", subElementId: "leaf", hp: 264, atk: 39, spd: 42, form: "humanoid", species: "khrintaro", skin: "#ffe3d0", hair: "#e8d8a8", primary: "#1a1a22", secondary: "#3a3a44", accent: "#c8a85a", s1: ["凛太郎の誠実拳", 262, "battle"], d1: "誠実な拳で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["凛太郎のケーキ嵐", 170, "lovely"], d2: "ケーキの甘い嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["凛太郎の根性", "致命傷を受けてもHP1で一度だけ耐える。薫る花は凛と咲くの共鳴：自分以外の薫る花は凛と咲くの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_10_NAMES = ["和栗薫子", "わぐりかおるこ", "ワグリカオルコ", "薫子", "かおるこ", "カオルコ", "和栗薫子（薫る花は凛と咲く）"];
export function b98_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桔梗の花", classId: "mage", elementId: "lovely", subElementId: "holy", hp: 244, atk: 34, spd: 40, form: "humanoid", species: "khkaoruko", skin: "#ffe3d0", hair: "#3a2a4a", primary: "#f2a8c8", secondary: "#f5f5f5", accent: "#1a1a22", s1: ["薫子の花束", 250, "lovely"], d1: "花束の香りで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["薫子の癒し", 0, "holy"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["薫子の癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。薫る花は凛と咲くの共鳴：自分以外の薫る花は凛と咲くの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_11_NAMES = ["宇佐美翔平", "うさみしょうへい", "ウサミショウヘイ", "翔平", "しょうへい", "ショウヘイ", "宇佐美翔平（薫る花は凛と咲く）"];
export function b98_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "千鳥のムードメーカー", classId: "fighter", elementId: "flame", subElementId: "wind", hp: 252, atk: 37, spd: 45, form: "humanoid", species: "khshohei", skin: "#ffe3d0", hair: "#b85a3a", primary: "#1a1a22", secondary: "#3a3a44", accent: "#d83a3a", s1: ["翔平のカラオケ拳", 256, "flame"], d1: "熱唱と拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["翔平の笑顔嵐", 168, "wind"], d2: "笑顔の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["翔平の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。薫る花は凛と咲くの共鳴：自分以外の薫る花は凛と咲くの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_12_NAMES = ["依田絢斗", "よりたあやと", "ヨリタアヤト", "絢斗", "あやと", "アヤト", "依田絢斗（薫る花は凛と咲く）"];
export function b98_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "穏やかな秀才", classId: "mage", elementId: "psycho", subElementId: "normal", hp: 246, atk: 35, spd: 39, form: "humanoid", species: "khayato", skin: "#ffe3d0", hair: "#2a2a3a", primary: "#1a1a22", secondary: "#3a3a44", accent: "#7ac8e8", s1: ["絢斗の参考書", 252, "psycho"], d1: "参考書の知識で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["絢斗の号令", 0, "normal"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["絢斗の絆", "味方が全員生存している間、与えるダメージが1.2倍になる。薫る花は凛と咲くの共鳴：自分以外の薫る花は凛と咲くの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_13_NAMES = ["夏沢朔", "なつさわさく", "ナツサワサク", "朔", "さく", "サク", "夏沢朔（薫る花は凛と咲く）"];
export function b98_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クールな千鳥生", classId: "fighter", elementId: "dark", subElementId: "wind", hp: 250, atk: 37, spd: 44, form: "humanoid", species: "khsaku", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#3a3a44", accent: "#3a7ad8", s1: ["朔の鋭い一撃", 258, "dark"], d1: "鋭い一撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["朔の夜風嵐", 168, "wind"], d2: "夜風の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["朔の急所", "急所に当たりやすい。薫る花は凛と咲くの共鳴：自分以外の薫る花は凛と咲くの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_14_NAMES = ["保科昴", "ほしなすばる", "ホシナスバル", "昴", "すばる", "スバル", "保科昴（薫る花は凛と咲く）"];
export function b98_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桔梗の凛とした少女", classId: "fighter", elementId: "leaf", subElementId: "holy", hp: 248, atk: 36, spd: 43, form: "humanoid", species: "khsubaru", skin: "#ffe3d0", hair: "#b8d8c8", primary: "#f2a8c8", secondary: "#f5f5f5", accent: "#3a9a6a", s1: ["昴の凛とした一撃", 254, "leaf"], d1: "凛とした一撃で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["昴の花嵐", 168, "holy"], d2: "花の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["昴の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。薫る花は凛と咲くの共鳴：自分以外の薫る花は凛と咲くの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_15_NAMES = ["沢渡海莉", "さわたりかいり", "サワタリカイリ", "海莉", "かいり", "カイリ", "沢渡海莉（薫る花は凛と咲く）"];
export function b98_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "明るい桔梗生", classId: "mage", elementId: "water", subElementId: "lovely", hp: 242, atk: 34, spd: 44, form: "humanoid", species: "khkairi", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#f2a8c8", secondary: "#f5f5f5", accent: "#3a7ad8", s1: ["海莉のスマホ閃光", 248, "water"], d1: "スマホの閃光で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["海莉の笑顔嵐", 166, "lovely"], d2: "笑顔の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["海莉の先手", "ターン開始時、最も早く行動する。薫る花は凛と咲くの共鳴：自分以外の薫る花は凛と咲くの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_16_NAMES = ["美山玲奈", "みやまれいな", "ミヤマレイナ", "玲奈", "れいな", "レイナ", "美山玲奈（薫る花は凛と咲く）"];
export function b98_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ケーキ好きの桔梗生", classId: "mage", elementId: "earth", subElementId: "lovely", hp: 242, atk: 34, spd: 41, form: "humanoid", species: "khreina", skin: "#ffe3d0", hair: "#a87a4a", primary: "#f2a8c8", secondary: "#f5f5f5", accent: "#d83a5a", s1: ["玲奈のケーキ投げ", 248, "earth"], d1: "ケーキを投げ敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["玲奈の甘い嵐", 166, "lovely"], d2: "甘い香りの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["玲奈の吸収", "与えたダメージの25%だけ自分のHPを回復する。薫る花は凛と咲くの共鳴：自分以外の薫る花は凛と咲くの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_17_NAMES = ["紬杏子", "つむぎきょうこ", "ツムギキョウコ", "紬杏子（薫る花は凛と咲く）"];
export function b98_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ケーキ屋の看板娘", classId: "fighter", elementId: "flame", subElementId: "lovely", hp: 254, atk: 37, spd: 40, form: "humanoid", species: "khkyoko", skin: "#ffe3d0", hair: "#e8c85a", primary: "#f5f5f5", secondary: "#6a8a5a", accent: "#d83a5a", s1: ["杏子のトレイアタック", 256, "flame"], d1: "トレイで敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["杏子の看板嵐", 168, "lovely"], d2: "看板娘の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["杏子の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。薫る花は凛と咲くの共鳴：自分以外の薫る花は凛と咲くの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_18_NAMES = ["紬京介", "つむぎきょうすけ", "ツムギキョウスケ", "京介", "きょうすけ", "キョウスケ", "紬京介（薫る花は凛と咲く）"];
export function b98_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パティシエの父", classId: "mage", elementId: "earth", subElementId: "flame", hp: 256, atk: 37, spd: 38, form: "humanoid", species: "khkyosuke", skin: "#ffe3d0", hair: "#2a2a3a", primary: "#f5f5f5", secondary: "#1a1a22", accent: "#c86a3a", s1: ["京介のデコレーション", 254, "earth"], d1: "デコレーションケーキで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["京介のオーブン嵐", 168, "flame"], d2: "オーブンの熱風で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["京介の癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。薫る花は凛と咲くの共鳴：自分以外の薫る花は凛と咲くの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B98_19_NAMES = ["アインズ・ウール・ゴウン", "あいんずうーるごうん", "アインズウールゴウン", "アインズ", "あいんず", "モモンガ", "ももんが", "アインズ・ウール・ゴウン（オーバーロード）"];
export function b98_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ナザリックの魔導王", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 268, atk: 40, spd: 41, form: "humanoid", species: "olainz", skin: "#ffe3d0", hair: "#f5f5f5", primary: "#1a1a2e", secondary: "#5a3a7a", accent: "#c8a85a", s1: ["心臓掌握", 268, "dark"], d1: "心臓を握り潰し敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["黒き豊穣への貢", 176, "dark"], d2: "黒い仔山羊の嵐で敵全体を遠距離から打つ。20%の確率で相手を呪い状態にする。", ab: ["アインズの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH98_CARDS: [string[], (name: string) => GeneratedCard][] = [[B98_0_NAMES, b98_0Card], [B98_1_NAMES, b98_1Card], [B98_2_NAMES, b98_2Card], [B98_3_NAMES, b98_3Card], [B98_4_NAMES, b98_4Card], [B98_5_NAMES, b98_5Card], [B98_6_NAMES, b98_6Card], [B98_7_NAMES, b98_7Card], [B98_8_NAMES, b98_8Card], [B98_9_NAMES, b98_9Card], [B98_10_NAMES, b98_10Card], [B98_11_NAMES, b98_11Card], [B98_12_NAMES, b98_12Card], [B98_13_NAMES, b98_13Card], [B98_14_NAMES, b98_14Card], [B98_15_NAMES, b98_15Card], [B98_16_NAMES, b98_16Card], [B98_17_NAMES, b98_17Card], [B98_18_NAMES, b98_18Card], [B98_19_NAMES, b98_19Card]];
export function batch98Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH98_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ99: オーバーロード20（アルベド、シャルティア・ブラッドフォールン、アウラ・ベラ・フィオーラ、マーレ・ベロ・フィオーレ、デミウルゴス、コキュートス、セバス・チャン、ナーベラル・ガンマ、シズ・デルタ、ソリュシャン・イプシロン、エントマ・ヴァシリッサ・ゼータ、ユリ・アルファ、ルプスレギナ・ベータ、ガルガンチュア、パンドラズ・アクター、ヴィクティム、ペストーニャ、ニグレド、ラナー・ティエール・シャルドロン・ライル・ヴァイセルフ、クライム。CZ2128・デルタはシズ・デルタと同一のため別名として統合。アルベド・アウラ・デミウルゴス・コキュートスは他作品と裸名が衝突するため（オーバーロード）付き正規名＋衝突候補登録）。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。全員絵あり。
export const B99_0_NAMES = ["アルベド（オーバーロード）", "あるべど（オーバーロード）", "アルベド（オバロ）", "あるべど（おーばーろーど）", "Albedo (Overlord)"];
export function b99_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "純白の悪魔", classId: "fighter", elementId: "dark", subElementId: "lovely", hp: 272, atk: 40, spd: 38, form: "humanoid", species: "olalbedo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#f5f5f5", secondary: "#1a1a22", accent: "#c8a85a", s1: ["バルディッシュ", 266, "dark"], d1: "大斧バルディッシュで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["アルベドの微笑み", 172, "lovely"], d2: "魅惑の微笑みで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["アルベドの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_1_NAMES = ["シャルティア・ブラッドフォールン", "しゃるてぃあぶらっどふぉーるん", "シャルティアブラッドフォールン", "シャルティア", "しゃるてぃあ", "シャルティア・ブラッドフォールン（オーバーロード）"];
export function b99_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "血の戦乙女", classId: "fighter", elementId: "dark", subElementId: "horror", hp: 268, atk: 40, spd: 44, form: "humanoid", species: "olshalltear", skin: "#f5e8e8", hair: "#e8e0f0", primary: "#3a1a4a", secondary: "#8a1a3a", accent: "#f28bb4", s1: ["スポイトランス", 264, "dark"], d1: "スポイトランスで敵1体を近距離から貫く。20%の確率で相手を恐怖状態にする。", s2: ["血の嵐", 170, "horror"], d2: "血の嵐で敵全体を遠距離から打つ。20%の確率で相手を呪い状態にする。", ab: ["シャルティアの吸血", "与えたダメージの25%だけ自分のHPを回復する。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_2_NAMES = ["アウラ・ベラ・フィオーラ", "あうらべらふぃおーら", "アウラベラフィオーラ", "アウラ（オーバーロード）", "あうら（オーバーロード）"];
export function b99_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "負けん気溢れる名調教師", classId: "fighter", elementId: "wind", subElementId: "leaf", hp: 252, atk: 37, spd: 47, form: "humanoid", species: "olaura", skin: "#c88a5a", hair: "#e8c85a", primary: "#f5f5f5", secondary: "#a82a2a", accent: "#c8a85a", s1: ["調教の鞭", 254, "wind"], d1: "鞭をしならせ敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["魔獣の群れ", 168, "leaf"], d2: "手懐けた魔獣の群れで敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["アウラの号令", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_3_NAMES = ["マーレ・ベロ・フィオーレ", "まーれべろふぃおーれ", "マーレベロフィオーレ", "マーレ", "まーれ", "マーレ・ベロ・フィオーレ（オーバーロード）"];
export function b99_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "頼りない大自然の使者", classId: "mage", elementId: "leaf", subElementId: "earth", hp: 258, atk: 38, spd: 40, form: "humanoid", species: "olmare", skin: "#c88a5a", hair: "#e8c85a", primary: "#f5f5f5", secondary: "#2a4a8a", accent: "#3a9a4a", s1: ["大地の怒り", 260, "earth"], d1: "大地を隆起させ敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["マーレの癒し", 0, "leaf"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["マーレの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_4_NAMES = ["デミウルゴス（オーバーロード）", "でみうるごす（オーバーロード）", "デミウルゴス（オバロ）", "Demiurge (Overlord)"];
export function b99_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎獄の造物主", classId: "mage", elementId: "flame", subElementId: "dark", hp: 264, atk: 40, spd: 42, form: "humanoid", species: "oldemiurge", skin: "#ffe3d0", hair: "#1a1a22", primary: "#d84a1a", secondary: "#f5f5f5", accent: "#1a1a22", s1: ["地獄の炎", 266, "flame"], d1: "地獄の炎で敵1体を遠距離から焼く。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["悪魔の囁き", 174, "dark"], d2: "悪魔の囁きで敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["デミウルゴスの謀略", "急所に当たりやすい。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_5_NAMES = ["コキュートス（オーバーロード）", "こきゅーとす（オーバーロード）", "コキュートス（オバロ）", "Cocytus (Overlord)"];
export function b99_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷河の支配者", classId: "fighter", elementId: "ice", subElementId: "metal", hp: 278, atk: 40, spd: 36, form: "humanoid", species: "olcocytus", skin: "#a8d8e8", hair: "#7ac8e8", primary: "#3a7ad8", secondary: "#c8e8f0", accent: "#f0c040", s1: ["斬神刀皇", 268, "ice"], d1: "四本の腕の刀で敵1体を近距離から斬る。20%の確率で相手を凍結状態にする。クールタイム1。", s2: ["氷結の吐息", 172, "ice"], d2: "氷結の吐息で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["コキュートスの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_6_NAMES = ["セバス・チャン", "せばすちゃん", "セバスチャン", "セバス", "せばす", "セバス・チャン（オーバーロード）"];
export function b99_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鋼の執事", classId: "fighter", elementId: "battle", subElementId: "metal", hp: 270, atk: 40, spd: 43, form: "humanoid", species: "olsebas", skin: "#ffe3d0", hair: "#e8e8e8", primary: "#1a1a22", secondary: "#f5f5f5", accent: "#c8a85a", s1: ["セバスの拳", 266, "battle"], d1: "鋼の拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["執事の連撃", 170, "metal"], d2: "執事の連撃で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["セバスの根性", "致命傷を受けてもHP1で一度だけ耐える。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_7_NAMES = ["ナーベラル・ガンマ", "なーべらるがんま", "ナーベラルガンマ", "ナーベラル", "なーべらる", "ナーベラル・ガンマ（オーバーロード）"];
export function b99_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美しき雷のメイド", classId: "mage", elementId: "thunder", subElementId: "dark", hp: 256, atk: 39, spd: 45, form: "humanoid", species: "olnarberal", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#f5f5f5", accent: "#7ac8e8", s1: ["二重の最雷撃", 262, "thunder"], d1: "二重の最雷撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["雷の嵐", 170, "thunder"], d2: "雷の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ナーベラルの先手", "ターン開始時、最も早く行動する。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_8_NAMES = ["シズ・デルタ", "しずでるた", "シズデルタ", "シズ", "しず", "CZ2128・デルタ", "CZ2128デルタ", "しーぜっとでるた", "シズ・デルタ（オーバーロード）"];
export function b99_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "静寂の狙撃メイド", classId: "fighter", elementId: "metal", subElementId: "faker", hp: 250, atk: 38, spd: 46, form: "humanoid", species: "olshizu", skin: "#ffe3d0", hair: "#d85a1a", primary: "#1a1a22", secondary: "#f5f5f5", accent: "#3a9a4a", s1: ["静寂の狙撃", 260, "metal"], d1: "静寂の狙撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["制圧射撃", 166, "faker"], d2: "制圧射撃で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["シズの急所", "急所に当たりやすい。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_9_NAMES = ["ソリュシャン・イプシロン", "そりゅしゃんいぷしろん", "ソリュシャンイプシロン", "ソリュシャン", "そりゅしゃん", "ソリュシャン・イプシロン（オーバーロード）"];
export function b99_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "捕食スライムメイド", classId: "mage", elementId: "water", subElementId: "dark", hp: 254, atk: 37, spd: 41, form: "humanoid", species: "olsolution", skin: "#ffe3d0", hair: "#e8c85a", primary: "#1a1a22", secondary: "#f5f5f5", accent: "#c8c8d8", s1: ["溶解液", 256, "water"], d1: "溶解液で敵1体を近距離から溶かす。20%の確率で相手を毒状態にする。", s2: ["スライムの波", 168, "water"], d2: "スライムの波で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ソリュシャンの捕食", "与えたダメージの25%だけ自分のHPを回復する。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_10_NAMES = ["エントマ・ヴァシリッサ・ゼータ", "えんとまゔぁしりっさぜーた", "エントマヴァシリッサゼータ", "エントマ", "えんとま", "エントマ・ヴァシリッサ・ゼータ（オーバーロード）"];
export function b99_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蟲のメイド", classId: "mage", elementId: "horror", subElementId: "leaf", hp: 248, atk: 36, spd: 44, form: "humanoid", species: "olentoma", skin: "#ffe3d0", hair: "#f28bb4", primary: "#3a1a2a", secondary: "#f5f5f5", accent: "#d83a3a", s1: ["蟲の顎", 252, "horror"], d1: "蟲の顎で敵1体を近距離から噛む。20%の確率で相手を毒状態にする。", s2: ["蟲の群れ", 166, "leaf"], d2: "蟲の群れで敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["エントマの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_11_NAMES = ["ユリ・アルファ", "ゆりあるふぁ", "ユリアルファ", "ユリ・アルファ（オーバーロード）"];
export function b99_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "戦闘メイド長", classId: "fighter", elementId: "metal", subElementId: "battle", hp: 262, atk: 39, spd: 39, form: "humanoid", species: "olyuri", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#f5f5f5", accent: "#3a7ad8", s1: ["ユリの拳", 262, "metal"], d1: "棘付きの籠手で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["メイド長の号令", 0, "battle"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ユリの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_12_NAMES = ["ルプスレギナ・ベータ", "るぷすれぎなべーた", "ルプスレギナベータ", "ルプスレギナ", "るぷすれぎな", "ルプスレギナ・ベータ（オーバーロード）"];
export function b99_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サディスティックメイド", classId: "priest", elementId: "flame", subElementId: "lovely", hp: 258, atk: 38, spd: 45, form: "humanoid", species: "ollupusregina", skin: "#ffe3d0", hair: "#d83a1a", primary: "#6a3a1a", secondary: "#f5f5f5", accent: "#f0c040", s1: ["十字メイス", 260, "flame"], d1: "巨大な十字メイスで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ルプスレギナの回復", 0, "holy"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["ルプスレギナの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_13_NAMES = ["ガルガンチュア", "がるがんちゅあ", "ガルガンチュア（オーバーロード）"];
export function b99_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "攻城用ゴーレム", classId: "monster", elementId: "earth", subElementId: "metal", hp: 286, atk: 40, spd: 28, form: "humanoid", species: "olgargantua", skin: "#a89a8a", hair: "#8a7a6a", primary: "#6a5a4a", secondary: "#a89a8a", accent: "#d83a3a", s1: ["巨石の拳", 270, "earth"], d1: "巨石の拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["地震の踏みつけ", 176, "earth"], d2: "地震の踏みつけで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ガルガンチュアの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_14_NAMES = ["パンドラズ・アクター", "ぱんどらずあくたー", "パンドラズアクター", "パンドラズ・アクター（オーバーロード）"];
export function b99_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "領域守護者", classId: "mage", elementId: "faker", subElementId: "dark", hp: 260, atk: 38, spd: 42, form: "humanoid", species: "olpandora", skin: "#f0e8d8", hair: "#1a1a22", primary: "#1a1a2e", secondary: "#c8a85a", accent: "#d83a3a", s1: ["模倣の魔法", 258, "faker"], d1: "模倣した魔法で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["演技の嵐", 170, "dark"], d2: "大げさな演技の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["パンドラズの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_15_NAMES = ["ヴィクティム", "ゔぃくてぃむ", "ヴィクティム（オーバーロード）"];
export function b99_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "殉教の天使", classId: "priest", elementId: "holy", subElementId: "horror", hp: 246, atk: 34, spd: 38, form: "humanoid", species: "olvictim", skin: "#f28bb4", hair: "#f2a8c8", primary: "#f28bb4", secondary: "#d83a5a", accent: "#a8e8f0", s1: ["天使の光", 248, "holy"], d1: "天使の光で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["殉教の歌", 164, "horror"], d2: "殉教の歌で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ヴィクティムの根性", "致命傷を受けてもHP1で一度だけ耐える。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_16_NAMES = ["ペストーニャ", "ぺすとーにゃ", "ペストーニャ（オーバーロード）", "ペストーニャ・ショートケーキ・ワンコ"];
export function b99_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "犬頭のメイド長", classId: "priest", elementId: "lovely", subElementId: "holy", hp: 252, atk: 35, spd: 40, form: "humanoid", species: "olpestonia", skin: "#c8a87a", hair: "#8a6a4a", primary: "#1a1a22", secondary: "#f5f5f5", accent: "#f28bb4", s1: ["ペストーニャの笑顔", 250, "lovely"], d1: "優しい笑顔で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["メイド長の手当て", 0, "holy"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["ペストーニャの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_17_NAMES = ["ニグレド", "にぐれど", "ニグレド（オーバーロード）"];
export function b99_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "情報収集の悪魔", classId: "mage", elementId: "horror", subElementId: "dark", hp: 258, atk: 38, spd: 41, form: "humanoid", species: "olnigredo", skin: "#e8e0e0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#3a3a44", accent: "#c8c8d8", s1: ["大鋏", 260, "horror"], d1: "巨大な鋏で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。", s2: ["ニグレドの囁き", 170, "dark"], d2: "不気味な囁きで敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ニグレドの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_18_NAMES = ["ラナー・ティエール・シャルドロン・ライル・ヴァイセルフ", "らなーてぃえーるしゃるどろんらいるゔぁいせるふ", "ラナーティエールシャルドロンライルヴァイセルフ", "ラナー", "らなー", "ラナー・ティエール", "ラナーティエール"];
export function b99_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黄金の姫", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 244, atk: 34, spd: 39, form: "humanoid", species: "olrenner", skin: "#ffe3d0", hair: "#e8c85a", primary: "#7ac8e8", secondary: "#f5f5f5", accent: "#f0a83a", s1: ["黄金の策謀", 248, "psycho"], d1: "黄金の策謀で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["姫の微笑み", 164, "lovely"], d2: "姫の微笑みで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ラナーの策謀", "急所に当たりやすい。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B99_19_NAMES = ["クライム", "くらいむ", "クライム（オーバーロード）"];
export function b99_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "姫を守る騎士", classId: "fighter", elementId: "brave", subElementId: "metal", hp: 256, atk: 37, spd: 42, form: "humanoid", species: "olclimb", skin: "#ffe3d0", hair: "#e8c85a", primary: "#c8c8d8", secondary: "#5a3a7a", accent: "#7ac8e8", s1: ["クライムの剣", 256, "metal"], d1: "騎士の剣で敵1体を近距離から斬る。20%の確率で相手を封印状態にする。", s2: ["騎士の突撃", 166, "brave"], d2: "騎士の突撃で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["クライムの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH99_CARDS: [string[], (name: string) => GeneratedCard][] = [[B99_0_NAMES, b99_0Card], [B99_1_NAMES, b99_1Card], [B99_2_NAMES, b99_2Card], [B99_3_NAMES, b99_3Card], [B99_4_NAMES, b99_4Card], [B99_5_NAMES, b99_5Card], [B99_6_NAMES, b99_6Card], [B99_7_NAMES, b99_7Card], [B99_8_NAMES, b99_8Card], [B99_9_NAMES, b99_9Card], [B99_10_NAMES, b99_10Card], [B99_11_NAMES, b99_11Card], [B99_12_NAMES, b99_12Card], [B99_13_NAMES, b99_13Card], [B99_14_NAMES, b99_14Card], [B99_15_NAMES, b99_15Card], [B99_16_NAMES, b99_16Card], [B99_17_NAMES, b99_17Card], [B99_18_NAMES, b99_18Card], [B99_19_NAMES, b99_19Card]];
export function batch99Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH99_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ100: オーバーロード残り10（ブレイン・アングラウス、ガゼフ・ストロノーフ、イビルアイ、モモン、ジルクニフ・ルーン・ファーロード・エル＝ニクス、フールーダ・パラダイン、リク・アガネイア、ツアー、番外席次、スレイン法国の漆黒聖典）＋幼女戦記10（ターニャ・デグレチャフ、ヴィーシャ、エーリッヒ・フォン・レルゲン、マテウス・ヨハン・ヴァイス、ケーニッヒ、ノイマン、ハンス・フォン・ゼートゥーア、クルト・フォン・ルーデルドルフ、アンソン・スー、メアリー・スー）。ターニャ・ヴァイス・リク・メアリーは裸名が他作品と衝突するため衝突候補登録。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。ターニャ・デグレチャフだけ絵未生成。
export const B100_0_NAMES = ["ブレイン・アングラウス", "ぶれいんあんぐらうす", "ブレインアングラウス", "ブレイン", "ぶれいん", "ブレイン・アングラウス（オーバーロード）"];
export function b100_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才剣士", classId: "fighter", elementId: "battle", subElementId: "wind", hp: 258, atk: 39, spd: 45, form: "humanoid", species: "olbrain", skin: "#ffe3d0", hair: "#3a5a9a", primary: "#2a2a3a", secondary: "#c8b898", accent: "#d83a3a", s1: ["秘剣・虎落笛", 262, "battle"], d1: "秘剣・虎落笛で敵1体を近距離から斬る。20%の確率で相手を封印状態にする。", s2: ["ブレインの連斬", 168, "wind"], d2: "鋭い連斬で敵全体を近距離から斬る。20%の確率で相手を恐怖状態にする。", ab: ["ブレインの急所", "急所に当たりやすい。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_1_NAMES = ["ガゼフ・ストロノーフ", "がぜふすとろのーふ", "ガゼフストロノーフ", "ガゼフ", "がぜふ", "ガゼフ・ストロノーフ（オーバーロード）"];
export function b100_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王国最強の戦士長", classId: "fighter", elementId: "brave", subElementId: "metal", hp: 272, atk: 40, spd: 38, form: "humanoid", species: "olgazef", skin: "#f2c79b", hair: "#3a2a1a", primary: "#f5f5f5", secondary: "#a82a2a", accent: "#c8a85a", s1: ["六光連斬", 266, "metal"], d1: "六光連斬で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["戦士長の号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ガゼフの根性", "致命傷を受けてもHP1で一度だけ耐える。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_2_NAMES = ["イビルアイ", "いびるあい", "イビルアイ（オーバーロード）", "国堕とし", "くにおとし"];
export function b100_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "国堕としの吸血姫", classId: "mage", elementId: "dark", subElementId: "horror", hp: 254, atk: 38, spd: 44, form: "humanoid", species: "olevileye", skin: "#ffe3d0", hair: "#e8c85a", primary: "#8a1a2a", secondary: "#1a1a22", accent: "#f28bb4", s1: ["水晶の散弾", 260, "dark"], d1: "水晶の散弾で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。", s2: ["吸血姫の嵐", 170, "horror"], d2: "吸血姫の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["イビルアイの吸血", "与えたダメージの25%だけ自分のHPを回復する。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_3_NAMES = ["モモン", "ももん", "モモン（オーバーロード）", "漆黒の英雄", "しっこくのえいゆう"];
export function b100_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "漆黒の英雄", classId: "fighter", elementId: "dark", subElementId: "metal", hp: 276, atk: 40, spd: 40, form: "humanoid", species: "olmomon", skin: "#c8c8d8", hair: "#1a1a22", primary: "#1a1a22", secondary: "#8a1a1a", accent: "#c8a85a", s1: ["漆黒の大剣", 268, "dark"], d1: "二振りの大剣で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["漆黒の旋風", 172, "metal"], d2: "大剣の旋風で敵全体を近距離から斬る。20%の確率で相手を混乱状態にする。", ab: ["モモンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_4_NAMES = ["ジルクニフ・ルーン・ファーロード・エル＝ニクス", "じるくにふるーんふぁーろーどえるにくす", "ジルクニフルーンファーロードエルニクス", "ジルクニフ", "じるくにふ", "鮮血帝", "せんけつてい"];
export function b100_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鮮血帝", classId: "mage", elementId: "psycho", subElementId: "flame", hp: 248, atk: 36, spd: 41, form: "humanoid", species: "oljircniv", skin: "#ffe3d0", hair: "#e8c85a", primary: "#a82a2a", secondary: "#1a1a22", accent: "#c8a85a", s1: ["鮮血帝の策謀", 254, "psycho"], d1: "鮮血帝の策謀で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["帝国の号令", 0, "flame"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ジルクニフの策謀", "急所に当たりやすい。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_5_NAMES = ["フールーダ・パラダイン", "ふーるーだぱらだいん", "フールーダパラダイン", "フールーダ", "ふーるーだ", "フールーダ・パラダイン（オーバーロード）"];
export function b100_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "帝国首席宮廷魔術師", classId: "mage", elementId: "psycho", subElementId: "holy", hp: 246, atk: 38, spd: 36, form: "humanoid", species: "olfluder", skin: "#ffe3d0", hair: "#e8e8e8", primary: "#e8dcc0", secondary: "#c8a85a", accent: "#7ac8e8", s1: ["フールーダの大魔法", 262, "psycho"], d1: "大魔法で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["魔術師の嵐", 168, "holy"], d2: "魔術の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["フールーダの先手", "ターン開始時、最も早く行動する。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_6_NAMES = ["リク・アガネイア", "りくあがねいあ", "リクアガネイア", "リク・アガネイア（オーバーロード）"];
export function b100_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白金の鎧の騎士", classId: "fighter", elementId: "metal", subElementId: "holy", hp: 270, atk: 40, spd: 42, form: "humanoid", species: "olriku", skin: "#e8e8f0", hair: "#c8c8d8", primary: "#e8e8f0", secondary: "#1a1a22", accent: "#7ac8e8", s1: ["白金の剣", 266, "metal"], d1: "白金の剣で敵1体を近距離から斬る。20%の確率で相手を封印状態にする。", s2: ["世界隔絶の結界", 170, "holy"], d2: "結界の光で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["リクの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_7_NAMES = ["ツアー", "つあー", "ツァインドルクス＝ヴァイシオン", "つぁいんどるくすゔぁいしおん", "ツァインドルクスヴァイシオン", "白金の竜王", "はっきんのりゅうおう", "ツアー（オーバーロード）"];
export function b100_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白金の竜王", classId: "monster", elementId: "dragon", subElementId: "metal", hp: 286, atk: 40, spd: 34, form: "dragon", species: "oltsa", skin: "#e8eef5", hair: "#c8d8e8", primary: "#e8eef5", secondary: "#5a6a7a", accent: "#7ac8e8", s1: ["竜王の爪", 268, "dragon"], d1: "竜王の爪で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["白金の吐息", 174, "metal"], d2: "白金の吐息で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["ツアーの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_8_NAMES = ["番外席次", "ばんがいせきじ", "番外席次（オーバーロード）", "絶死絶命", "ぜっしぜつめい", "ゼッシ・ゼツメイ", "ぜっしぜつめい"];
export function b100_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "絶死絶命", classId: "fighter", elementId: "dark", subElementId: "horror", hp: 264, atk: 40, spd: 47, form: "humanoid", species: "olzesshi", skin: "#f5e8e8", hair: "#1a1a22", primary: "#1a1a22", secondary: "#f5f5f5", accent: "#c8a85a", s1: ["大鎌の一閃", 268, "dark"], d1: "大鎌で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["絶死絶命の歌", 170, "horror"], d2: "不気味な歌で敵全体を遠距離から打つ。20%の確率で相手を呪い状態にする。", ab: ["番外席次の急所", "急所に当たりやすい。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_9_NAMES = ["スレイン法国の漆黒聖典", "すれいんほうこくのしっこくせいてん", "漆黒聖典", "しっこくせいてん", "スレイン法国の漆黒聖典（オーバーロード）"];
export function b100_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人類最強の特殊部隊", classId: "fighter", elementId: "holy", subElementId: "dark", hp: 280, atk: 39, spd: 39, form: "humanoid", species: "olblackscripture", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#2a3a6a", secondary: "#c8a85a", accent: "#7ac8e8", s1: ["漆黒聖典の連携", 264, "holy"], d1: "連携攻撃で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["聖典の斉射", 172, "dark"], d2: "斉射で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["漆黒聖典の絆", "味方が全員生存している間、与えるダメージが1.2倍になる。オーバーロードの共鳴：自分以外のオーバーロードの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_10_NAMES = ["ターニャ・デグレチャフ", "たーにゃでぐれちゃふ", "ターニャデグレチャフ", "ターニャ（幼女戦記）", "たーにゃ（ようじょせんき）", "ラインの悪魔", "らいんのあくま"];
export function b100_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ラインの悪魔", classId: "mage", elementId: "flame", subElementId: "psycho", hp: 252, atk: 40, spd: 48, form: "humanoid", species: "ystanya", skin: "#ffe3d0", hair: "#e8c85a", primary: "#3a4a2a", secondary: "#a82a2a", accent: "#7ac8e8", s1: ["エレニウム九五式", 266, "flame"], d1: "演算宝珠の魔力で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["爆裂術式", 172, "psycho"], d2: "爆裂術式で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ターニャの先手", "ターン開始時、最も早く行動する。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_11_NAMES = ["ヴィーシャ", "ゔぃーしゃ", "ヴィクトーリヤ・イヴァーノヴナ・セレブリャコーフ", "ゔぃくとーりやいゔぁーのゔなせれぶりゃこーふ", "ヴィクトーリヤイヴァーノヴナセレブリャコーフ", "ヴィーシャ（幼女戦記）"];
export function b100_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ターニャの副官", classId: "fighter", elementId: "wind", subElementId: "flame", hp: 250, atk: 36, spd: 44, form: "humanoid", species: "ysvisha", skin: "#ffe3d0", hair: "#a87a4a", primary: "#4a5a3a", secondary: "#6a5a3a", accent: "#7ac8e8", s1: ["ヴィーシャの狙撃", 256, "wind"], d1: "狙撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["副官の手当て", 0, "holy"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["ヴィーシャの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_12_NAMES = ["エーリッヒ・フォン・レルゲン", "えーりっひふぉんれるげん", "エーリッヒフォンレルゲン", "レルゲン", "れるげん", "エーリッヒ・フォン・レルゲン（幼女戦記）"];
export function b100_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "参謀本部の常識人", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 246, atk: 35, spd: 40, form: "humanoid", species: "yslergen", skin: "#ffe3d0", hair: "#2a3a5a", primary: "#3a4a2a", secondary: "#a82a2a", accent: "#c8c8d8", s1: ["レルゲンの作戦", 252, "psycho"], d1: "作戦で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["参謀の号令", 0, "metal"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["レルゲンの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_13_NAMES = ["マテウス・ヨハン・ヴァイス", "まてうすよはんゔぁいす", "マテウスヨハンヴァイス", "ヴァイス（幼女戦記）", "ゔぁいす（ようじょせんき）"];
export function b100_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第二中隊長", classId: "fighter", elementId: "battle", subElementId: "wind", hp: 260, atk: 38, spd: 43, form: "humanoid", species: "ysweiss", skin: "#ffe3d0", hair: "#2a2a2a", primary: "#3a4a2a", secondary: "#a82a2a", accent: "#c8a85a", s1: ["ヴァイスの突撃", 260, "battle"], d1: "突撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["中隊の斉射", 168, "wind"], d2: "斉射で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ヴァイスの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_14_NAMES = ["ケーニッヒ", "けーにっひ", "ヴィリバルト・ケーニッヒ", "ゔぃりばるとけーにっひ", "ケーニッヒ（幼女戦記）"];
export function b100_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第三中隊長", classId: "fighter", elementId: "thunder", subElementId: "battle", hp: 258, atk: 38, spd: 42, form: "humanoid", species: "yskoenig", skin: "#ffe3d0", hair: "#6a4a2a", primary: "#3a4a2a", secondary: "#5a5a3a", accent: "#f0c040", s1: ["ケーニッヒの射撃", 258, "thunder"], d1: "射撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["魔導の斉射", 166, "battle"], d2: "斉射で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ケーニッヒの急所", "急所に当たりやすい。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_15_NAMES = ["ノイマン", "のいまん", "ノイマン（幼女戦記）"];
export function b100_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第四中隊長", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 256, atk: 37, spd: 41, form: "humanoid", species: "ysneumann", skin: "#f2c79b", hair: "#6a4a2a", primary: "#4a5a3a", secondary: "#1a1a22", accent: "#d83a3a", s1: ["ノイマンの射撃", 256, "flame"], d1: "射撃で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["笑撃の斉射", 166, "battle"], d2: "斉射で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ノイマンの根性", "致命傷を受けてもHP1で一度だけ耐える。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_16_NAMES = ["ハンス・フォン・ゼートゥーア", "はんすふぉんぜーとぅーあ", "ハンスフォンゼートゥーア", "ゼートゥーア", "ぜーとぅーあ", "ハンス・フォン・ゼートゥーア（幼女戦記）"];
export function b100_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "参謀次長", classId: "mage", elementId: "psycho", subElementId: "holy", hp: 250, atk: 36, spd: 38, form: "humanoid", species: "yszettour", skin: "#ffe3d0", hair: "#9a9a9a", primary: "#3a4a2a", secondary: "#a82a2a", accent: "#c8a85a", s1: ["ゼートゥーアの戦略", 256, "psycho"], d1: "戦略で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["参謀次長の号令", 0, "holy"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ゼートゥーアの策謀", "急所に当たりやすい。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_17_NAMES = ["クルト・フォン・ルーデルドルフ", "くるとふぉんるーでるどるふ", "クルトフォンルーデルドルフ", "ルーデルドルフ", "るーでるどるふ", "クルト・フォン・ルーデルドルフ（幼女戦記）"];
export function b100_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "参謀総長代理", classId: "mage", elementId: "earth", subElementId: "psycho", hp: 254, atk: 37, spd: 37, form: "humanoid", species: "ysrudersdorf", skin: "#ffe3d0", hair: "#4a4a4a", primary: "#3a4a2a", secondary: "#a82a2a", accent: "#c8a85a", s1: ["ルーデルドルフの号砲", 258, "earth"], d1: "号砲で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["総長の威圧射撃", 168, "psycho"], d2: "威圧射撃で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ルーデルドルフの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_18_NAMES = ["アンソン・スー", "あんそんすー", "アンソンスー", "アンソン", "あんそん", "アンソン・スー（幼女戦記）"];
export function b100_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不屈の魔導師", classId: "fighter", elementId: "wind", subElementId: "holy", hp: 258, atk: 39, spd: 45, form: "humanoid", species: "ysanson", skin: "#f2c79b", hair: "#6a4a2a", primary: "#2a2a3a", secondary: "#5a5a6a", accent: "#7ac8e8", s1: ["アンソンの狙撃", 262, "wind"], d1: "狙撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["不屈の斉射", 168, "holy"], d2: "斉射で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["アンソンの根性", "致命傷を受けてもHP1で一度だけ耐える。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B100_19_NAMES = ["メアリー・スー", "めありーすー", "メアリースー", "メアリー・スー（幼女戦記）"];
export function b100_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "復讐の魔導師", classId: "mage", elementId: "flame", subElementId: "holy", hp: 256, atk: 40, spd: 46, form: "humanoid", species: "ysmary", skin: "#ffe3d0", hair: "#d86a1a", primary: "#2a3a6a", secondary: "#a82a2a", accent: "#f0c040", s1: ["メアリーの魔弾", 264, "flame"], d1: "魔弾で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["復讐の嵐", 170, "holy"], d2: "復讐の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["メアリーの吸血", "与えたダメージの25%だけ自分のHPを回復する。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH100_CARDS: [string[], (name: string) => GeneratedCard][] = [[B100_0_NAMES, b100_0Card], [B100_1_NAMES, b100_1Card], [B100_2_NAMES, b100_2Card], [B100_3_NAMES, b100_3Card], [B100_4_NAMES, b100_4Card], [B100_5_NAMES, b100_5Card], [B100_6_NAMES, b100_6Card], [B100_7_NAMES, b100_7Card], [B100_8_NAMES, b100_8Card], [B100_9_NAMES, b100_9Card], [B100_10_NAMES, b100_10Card], [B100_11_NAMES, b100_11Card], [B100_12_NAMES, b100_12Card], [B100_13_NAMES, b100_13Card], [B100_14_NAMES, b100_14Card], [B100_15_NAMES, b100_15Card], [B100_16_NAMES, b100_16Card], [B100_17_NAMES, b100_17Card], [B100_18_NAMES, b100_18Card], [B100_19_NAMES, b100_19Card]];
export function batch100Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH100_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ101: 幼女戦記残り9（ウィリアム・ダグラス・ドレイク、ヴォーレン・グランツ、セヴラン・ビアント、イーレン・シュワルツコフ、アーデルハイト・フォン・シューゲル、オリヤ・ゲンリホフ、ロメール、ピエール・ミシェル・ド・ルーゴ、存在X。ドレイクとウィリアム・ダグラス・ドレイクは同一人物のため1枚に統合）＋ユーリ!!! on ICE11（勝生勇利、ヴィクトル・ニキフォロフ、ユーリ・プリセツキー、クリストフ・ジャコメッティ、ピチット・チュラノン、オタベック・アルティン、ジャン・ジャック・ルロワ、ミケーレ・クリスピーノ、サーラ・クリスピーノ、エミル・ネコラ、ギオルギー・ポポーヴィッチ）。ユーリ・クリストフは裸名が他作品と衝突するため衝突候補登録。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。グランツだけ絵未生成。
export const B101_0_NAMES = ["ウィリアム・ダグラス・ドレイク", "うぃりあむだぐらすどれいく", "ウィリアムダグラスドレイク", "ドレイク", "どれいく", "ウィリアム・ドレイク", "うぃりあむどれいく", "ウィリアムドレイク", "ドレイク（幼女戦記）"];
export function b101_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "連合王国の精鋭中佐", classId: "fighter", elementId: "wind", subElementId: "battle", hp: 262, atk: 39, spd: 44, form: "humanoid", species: "ysdrake", skin: "#ffe3d0", hair: "#6a4a2a", primary: "#3a5a3a", secondary: "#2a2a3a", accent: "#7ac8e8", s1: ["ドレイクの狙撃", 262, "wind"], d1: "狙撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["義勇軍の斉射", 168, "battle"], d2: "斉射で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ドレイクの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_1_NAMES = ["ヴォーレン・グランツ", "ゔぉーれんぐらんつ", "ヴォーレングランツ", "グランツ", "ぐらんつ", "グランツ（幼女戦記）"];
export function b101_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第203大隊の良心", classId: "fighter", elementId: "wind", subElementId: "holy", hp: 248, atk: 36, spd: 43, form: "humanoid", species: "ysgrantz", skin: "#ffe3d0", hair: "#e8c85a", primary: "#3a4a2a", secondary: "#a82a2a", accent: "#7ac8e8", s1: ["グランツの射撃", 254, "wind"], d1: "射撃で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["グランツの手当て", 0, "holy"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["グランツの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_2_NAMES = ["セヴラン・ビアント", "せゔらんびあんと", "セヴランビアント", "ビアント", "びあんと", "ビアント（幼女戦記）"];
export function b101_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "共和国の航空魔導士", classId: "fighter", elementId: "water", subElementId: "wind", hp: 256, atk: 38, spd: 45, form: "humanoid", species: "ysvianto", skin: "#ffe3d0", hair: "#a87a4a", primary: "#2a3a6a", secondary: "#c8c8d8", accent: "#d83a3a", s1: ["ビアントの狙撃", 258, "water"], d1: "狙撃で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["共和国の斉射", 166, "wind"], d2: "斉射で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ビアントの先手", "ターン開始時、最も早く行動する。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_3_NAMES = ["イーレン・シュワルツコフ", "いーれんしゅわるつこふ", "イーレンシュワルツコフ", "シュワルツコフ", "しゅわるつこふ", "シュワルツコフ（幼女戦記）"];
export function b101_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第203大隊の魔導士", classId: "fighter", elementId: "dark", subElementId: "battle", hp: 258, atk: 38, spd: 42, form: "humanoid", species: "ysschwarzkopf", skin: "#ffe3d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#1a1a22", accent: "#c8a85a", s1: ["シュワルツコフの突撃", 260, "dark"], d1: "突撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["黒衣の斉射", 168, "battle"], d2: "斉射で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["シュワルツコフの根性", "致命傷を受けてもHP1で一度だけ耐える。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_4_NAMES = ["アーデルハイト・フォン・シューゲル", "あーでるはいとふぉんしゅーげる", "アーデルハイトフォンシューゲル", "アーデルハイド・フォン・シューゲル", "あーでるはいどふぉんしゅーげる", "シューゲル", "しゅーげる", "シューゲル（幼女戦記）"];
export function b101_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "演算宝珠の主任技師", classId: "mage", elementId: "thunder", subElementId: "psycho", hp: 244, atk: 37, spd: 36, form: "humanoid", species: "ysschugel", skin: "#ffe3d0", hair: "#e8e8e8", primary: "#f5f5f5", secondary: "#5a3a7a", accent: "#7ac8e8", s1: ["エレニウム九五式・試作", 264, "thunder"], d1: "試作演算宝珠の魔力で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["宝珠の暴走", 172, "psycho"], d2: "暴走した魔力で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["シューゲルの策謀", "急所に当たりやすい。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_5_NAMES = ["オリヤ・ゲンリホフ", "おりやげんりほふ", "オリヤゲンリホフ", "オリヤ", "おりや", "オリヤ・ゲンリホフ（幼女戦記）"];
export function b101_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "連邦の航空魔導士", classId: "fighter", elementId: "ice", subElementId: "flame", hp: 254, atk: 38, spd: 44, form: "humanoid", species: "ysolya", skin: "#ffe3d0", hair: "#6a4a2a", primary: "#4a5a3a", secondary: "#a82a2a", accent: "#d83a3a", s1: ["オリヤの狙撃", 258, "ice"], d1: "狙撃で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["連邦の斉射", 166, "flame"], d2: "斉射で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["オリヤの執念", "ダメージを受けるたび、こうげきが1段階アップする。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_6_NAMES = ["ロメール", "ろめーる", "ロメール（幼女戦記）", "南方大陸の名将", "なんぽうたいりくのめいしょう"];
export function b101_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "南方大陸の機動戦の名将", classId: "mage", elementId: "earth", subElementId: "battle", hp: 266, atk: 39, spd: 40, form: "humanoid", species: "ysromel", skin: "#ffe3d0", hair: "#4a4a4a", primary: "#c8b898", secondary: "#6a5a3a", accent: "#a82a2a", s1: ["ロメールの機動戦", 260, "earth"], d1: "機動戦で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["南方軍団の号令", 0, "battle"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ロメールの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_7_NAMES = ["ピエール・ミシェル・ド・ルーゴ", "ぴえーるみしぇるどるーご", "ピエールミシェルド・ルーゴ", "ピエールミシェルドールーゴ", "ド・ルーゴ", "どるーご", "ドルーゴ", "ド・ルーゴ（幼女戦記）"];
export function b101_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "共和国の将軍", classId: "mage", elementId: "psycho", subElementId: "water", hp: 260, atk: 38, spd: 38, form: "humanoid", species: "ysdelugo", skin: "#ffe3d0", hair: "#2a2a2a", primary: "#2a3a6a", secondary: "#c8a85a", accent: "#d83a3a", s1: ["ド・ルーゴの戦略", 258, "psycho"], d1: "戦略で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["共和国の号令", 0, "water"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ド・ルーゴの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_8_NAMES = ["存在X", "そんざいえっくす", "ソンザイエックス", "存在X（幼女戦記）"];
export function b101_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "自らを神と称する者", classId: "mage", elementId: "holy", subElementId: "horror", hp: 282, atk: 40, spd: 42, form: "humanoid", species: "ysbeingx", skin: "#ffe3d0", hair: "#e8e8e8", primary: "#f5f0e0", secondary: "#c8a85a", accent: "#f0c040", s1: ["神の試練", 268, "holy"], d1: "神の試練で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["信仰の嵐", 174, "horror"], d2: "信仰の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["存在Xの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。幼女戦記の共鳴：自分以外の幼女戦記の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_9_NAMES = ["勝生勇利", "かつきゆうり", "カツキユウリ", "勇利", "ゆうり", "勝生勇利（ユーリ!!! on ICE）"];
export function b101_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "崖っぷちのスケーター", classId: "fighter", elementId: "ice", subElementId: "lovely", hp: 256, atk: 38, spd: 45, form: "humanoid", species: "yoiyuuri", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a5a9a", secondary: "#1a1a22", accent: "#7ac8e8", s1: ["勇利の四回転フリップ", 262, "ice"], d1: "四回転フリップで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["ユーリ・オン・アイス", 170, "lovely"], d2: "情熱の演技で敵全体を近距離から魅了する。20%の確率で相手を混乱状態にする。", ab: ["勇利の執念", "ダメージを受けるたび、こうげきが1段階アップする。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_10_NAMES = ["ヴィクトル・ニキフォロフ", "ゔぃくとるにきふぉろふ", "ヴィクトルニキフォロフ", "ヴィクトル", "ゔぃくとる", "ヴィクトル・ニキフォロフ（ユーリ!!! on ICE）"];
export function b101_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷上のリビングレジェンド", classId: "mage", elementId: "ice", subElementId: "psycho", hp: 264, atk: 40, spd: 46, form: "humanoid", species: "yoivictor", skin: "#ffe3d0", hair: "#c8c8d8", primary: "#5a3a7a", secondary: "#1a1a22", accent: "#7ac8e8", s1: ["ヴィクトルの四回転ルッツ", 266, "ice"], d1: "四回転ルッツで敵1体を近距離から打つ。20%の確率で相手を凍結状態にする。クールタイム1。", s2: ["伝説のステップ", 172, "psycho"], d2: "伝説のステップで敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ヴィクトルの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_11_NAMES = ["ユーリ・プリセツキー", "ゆーりぷりせつきー", "ユーリプリセツキー", "ユリオ", "ゆりお", "ユーリ・プリセツキー（ユーリ!!! on ICE）"];
export function b101_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロシアの妖精", classId: "fighter", elementId: "ice", subElementId: "dark", hp: 250, atk: 39, spd: 48, form: "humanoid", species: "yoiyurio", skin: "#ffe3d0", hair: "#e8c85a", primary: "#1a1a22", secondary: "#2a5a9a", accent: "#7ac8e8", s1: ["ユリオの四回転サルコウ", 264, "ice"], d1: "四回転サルコウで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["アガペーの演技", 168, "dark"], d2: "アガペーの演技で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ユリオの先手", "ターン開始時、最も早く行動する。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_12_NAMES = ["クリストフ・ジャコメッティ", "くりすとふじゃこめてぃ", "クリストフジャコメッティ", "クリストフ・ジャコメッティ（ユーリ!!! on ICE）"];
export function b101_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "色気の破壊兵器", classId: "fighter", elementId: "lovely", subElementId: "ice", hp: 258, atk: 38, spd: 43, form: "humanoid", species: "yoichris", skin: "#ffe3d0", hair: "#e8c85a", primary: "#5a3a7a", secondary: "#1a1a22", accent: "#f28bb4", s1: ["クリストフの四回転ルッツ", 260, "lovely"], d1: "四回転ルッツで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["色気のステップ", 170, "ice"], d2: "色気のステップで敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["クリストフの悪戯", "攻撃が当たったとき、25%の確率で相手を興奮状態にする。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_13_NAMES = ["ピチット・チュラノン", "ぴちっとちゅらのん", "ピチットチュラノン", "ピチット", "ぴちっと", "ピチット・チュラノン（ユーリ!!! on ICE）"];
export function b101_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "タイの好青年スケーター", classId: "fighter", elementId: "flame", subElementId: "ice", hp: 248, atk: 36, spd: 44, form: "humanoid", species: "yoiphichit", skin: "#ffe3d0", hair: "#1a1a22", primary: "#a82a2a", secondary: "#c8a85a", accent: "#f0c040", s1: ["ピチットの四回転トウループ", 256, "flame"], d1: "四回転トウループで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ハムスターの応援演技", 0, "ice"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["ピチットの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_14_NAMES = ["オタベック・アルティン", "おたべっくあるてぃん", "オタベックアルティン", "オタベック", "おたべっく", "オタベック・アルティン（ユーリ!!! on ICE）"];
export function b101_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カザフの英雄", classId: "fighter", elementId: "metal", subElementId: "ice", hp: 262, atk: 39, spd: 42, form: "humanoid", species: "yoiotabek", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#3a3a4a", accent: "#7ac8e8", s1: ["オタベックの四回転サルコウ", 262, "metal"], d1: "四回転サルコウで敵1体を近距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["英雄のステップ", 168, "ice"], d2: "英雄のステップで敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["オタベックの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_15_NAMES = ["ジャン・ジャック・ルロワ", "じゃんじゃっくるろわ", "ジャンジャックルロワ", "JJ", "ジェイジェイ", "じぇいじぇい", "ジャン・ジャック・ルロワ（ユーリ!!! on ICE）"];
export function b101_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カナダの王者JJ", classId: "fighter", elementId: "psycho", subElementId: "ice", hp: 260, atk: 39, spd: 44, form: "humanoid", species: "yoijj", skin: "#ffe3d0", hair: "#1a1a22", primary: "#c8b8e8", secondary: "#5a3a7a", accent: "#d83a3a", s1: ["JJの四回転ルッツ", 264, "psycho"], d1: "四回転ルッツで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["JJポーズの演技", 170, "ice"], d2: "JJポーズの演技で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["JJの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_16_NAMES = ["ミケーレ・クリスピーノ", "みけーれくりすぴーの", "ミケーレクリスピーノ", "ミケーレ", "みけーれ", "ミケーレ・クリスピーノ（ユーリ!!! on ICE）"];
export function b101_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イタリアの情熱スケーター", classId: "fighter", elementId: "dark", subElementId: "ice", hp: 256, atk: 38, spd: 43, form: "humanoid", species: "yoimichele", skin: "#ffe3d0", hair: "#6a4a2a", primary: "#1a1a22", secondary: "#c8c8d8", accent: "#7ac8e8", s1: ["ミケーレの四回転サルコウ", 260, "dark"], d1: "四回転サルコウで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["情熱のステップ", 168, "ice"], d2: "情熱のステップで敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ミケーレの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_17_NAMES = ["サーラ・クリスピーノ", "さーらくりすぴーの", "サーラクリスピーノ", "サーラ", "さーら", "サーラ・クリスピーノ（ユーリ!!! on ICE）"];
export function b101_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イタリアの女神スケーター", classId: "mage", elementId: "water", subElementId: "ice", hp: 252, atk: 37, spd: 45, form: "humanoid", species: "yoisara", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a5a9a", secondary: "#5a3a7a", accent: "#f28bb4", s1: ["サーラの三回転ルッツ", 258, "water"], d1: "三回転ルッツで敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["女神のステップ", 168, "ice"], d2: "女神のステップで敵全体を近距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["サーラの策謀", "急所に当たりやすい。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_18_NAMES = ["エミル・ネコラ", "えみるねこら", "エミルネコラ", "エミル", "えみる", "エミル・ネコラ（ユーリ!!! on ICE）"];
export function b101_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ダイナミック・スケーター", classId: "fighter", elementId: "wind", subElementId: "ice", hp: 254, atk: 37, spd: 46, form: "humanoid", species: "yoiemil", skin: "#ffe3d0", hair: "#a87a4a", primary: "#2e7d32", secondary: "#1a1a22", accent: "#7ac8e8", s1: ["エミルの四回転トウループ", 258, "wind"], d1: "四回転トウループで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["爽やかなステップ", 166, "ice"], d2: "爽やかなステップで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["エミルの根性", "致命傷を受けてもHP1で一度だけ耐える。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B101_19_NAMES = ["ギオルギー・ポポーヴィッチ", "ぎおるぎーぽぽーゔぃっち", "ギオルギーポポーヴィッチ", "ギオルギー", "ぎおるぎー", "ギオルギー・ポポーヴィッチ（ユーリ!!! on ICE）"];
export function b101_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悲劇のスケーター", classId: "mage", elementId: "horror", subElementId: "ice", hp: 254, atk: 38, spd: 41, form: "humanoid", species: "yoigeorgi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#8a1a2a", accent: "#c8a85a", s1: ["ギオルギーの四回転トウループ", 260, "horror"], d1: "四回転トウループで敵1体を近距離から打つ。20%の確率で相手を呪い状態にする。", s2: ["悲劇のステップ", 168, "ice"], d2: "悲劇のステップで敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ギオルギーの執念", "ダメージを受けるたび、こうげきが1段階アップする。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH101_CARDS: [string[], (name: string) => GeneratedCard][] = [[B101_0_NAMES, b101_0Card], [B101_1_NAMES, b101_1Card], [B101_2_NAMES, b101_2Card], [B101_3_NAMES, b101_3Card], [B101_4_NAMES, b101_4Card], [B101_5_NAMES, b101_5Card], [B101_6_NAMES, b101_6Card], [B101_7_NAMES, b101_7Card], [B101_8_NAMES, b101_8Card], [B101_9_NAMES, b101_9Card], [B101_10_NAMES, b101_10Card], [B101_11_NAMES, b101_11Card], [B101_12_NAMES, b101_12Card], [B101_13_NAMES, b101_13Card], [B101_14_NAMES, b101_14Card], [B101_15_NAMES, b101_15Card], [B101_16_NAMES, b101_16Card], [B101_17_NAMES, b101_17Card], [B101_18_NAMES, b101_18Card], [B101_19_NAMES, b101_19Card]];
export function batch101Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH101_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ102: ユーリ!!! on ICE残り10（レオ・デ・ラ・イグレシア、グァンホン・ジー、イ・スンギル、南健次郎、スン・ルー、リリア・バラノフスカヤ、ヤコフ・フェルツマン、ミナコ、マッカチン、マリア・プリセツキー）＋乙女ゲームの破滅フラグしかない悪役令嬢に転生してしまった…10（カタリナ・クラエス、ジオルド・スティアート、キース・クラエス、アラン・スティアート、ニコル・アスカルト、メアリ・ハント、ソフィア・アスカルト、マリア・キャンベル、シリウス・ディーク、アン・シェリー）。裸名が他作品と衝突するものは衝突候補登録。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。全員絵あり。
export const B102_0_NAMES = ["レオ・デ・ラ・イグレシア", "れおでらいぐれしあ", "レオデライグレシア", "レオ", "れお", "レオ・デ・ラ・イグレシア（ユーリ!!! on ICE）"];
export function b102_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陽気なアメリカのスケーター", classId: "fighter", elementId: "wind", subElementId: "ice", hp: 252, atk: 37, spd: 45, form: "humanoid", species: "yoileo", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#1a1a22", secondary: "#e8862a", accent: "#f0c040", s1: ["レオの四回転トウループ", 258, "wind"], d1: "四回転トウループで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["レオの応援ステップ", 166, "ice"], d2: "応援ステップで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["レオの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_1_NAMES = ["グァンホン・ジー", "ぐぁんほんじー", "グァンホンジー", "グァンホン", "ぐぁんほん", "ジ・グァンホン", "じぐぁんほん", "グァンホン・ジー（ユーリ!!! on ICE）"];
export function b102_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "中国の内気なスケーター", classId: "fighter", elementId: "earth", subElementId: "ice", hp: 248, atk: 36, spd: 44, form: "humanoid", species: "yoiguanghong", skin: "#ffe3d0", hair: "#a87a4a", primary: "#5a6a3a", secondary: "#6a4a2a", accent: "#a8d88a", s1: ["グァンホンの三回転アクセル", 254, "earth"], d1: "三回転アクセルで敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ぬいぐるみの癒し", 0, "ice"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["グァンホンの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_2_NAMES = ["イ・スンギル", "いすんぎる", "イスンギル", "スンギル", "すんぎる", "イ・スンギル（ユーリ!!! on ICE）"];
export function b102_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "韓国の孤高のスケーター", classId: "fighter", elementId: "dark", subElementId: "ice", hp: 256, atk: 38, spd: 43, form: "humanoid", species: "yoiseunggil", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a3a7a", secondary: "#d83a3a", accent: "#f0c040", s1: ["スンギルの四回転サルコウ", 262, "dark"], d1: "四回転サルコウで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["虹羽のステップ", 168, "ice"], d2: "虹色の羽根のステップで敵全体を近距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["スンギルの策謀", "急所に当たりやすい。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_3_NAMES = ["南健次郎", "みなみけんじろう", "ミナミケンジロウ", "健次郎", "けんじろう", "南健次郎（ユーリ!!! on ICE）"];
export function b102_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "九州の元気なスケーター", classId: "fighter", elementId: "flame", subElementId: "ice", hp: 250, atk: 37, spd: 47, form: "humanoid", species: "yoikenjiro", skin: "#ffe3d0", hair: "#e8c85a", primary: "#1a1a22", secondary: "#d83a3a", accent: "#f0c040", s1: ["健次郎の三回転アクセル", 260, "flame"], d1: "三回転アクセルで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["健次郎の全力ステップ", 164, "ice"], d2: "全力ステップで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["健次郎の先手", "ターン開始時、最も早く行動する。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_4_NAMES = ["スン・ルー", "すんるー", "スンルー", "スン", "すん", "ルー", "るー", "スン・ルー（ユーリ!!! on ICE）"];
export function b102_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "静かなる氷のスケーター", classId: "fighter", elementId: "water", subElementId: "ice", hp: 252, atk: 37, spd: 44, form: "humanoid", species: "yoiseunglee", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#1a6a7a", secondary: "#2a5a9a", accent: "#c8c8d8", s1: ["スン・ルーの四回転トウループ", 256, "water"], d1: "四回転トウループで敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["波紋のステップ", 166, "ice"], d2: "波紋のステップで敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["スン・ルーの執念", "ダメージを受けるたび、こうげきが1段階アップする。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_5_NAMES = ["リリア・バラノフスカヤ", "りりあばらのふすかや", "リリアバラノフスカヤ", "リリア", "りりあ", "リリア・バラノフスカヤ（ユーリ!!! on ICE）"];
export function b102_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元プリマの厳格な指導者", classId: "mage", elementId: "psycho", subElementId: "ice", hp: 258, atk: 38, spd: 40, form: "humanoid", species: "yoililia", skin: "#ffe3d0", hair: "#2a2a2a", primary: "#d8a81a", secondary: "#6a4a2a", accent: "#f0c040", s1: ["リリアのバレエ指導", 258, "psycho"], d1: "厳しいバレエ指導で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["リリアの号令", 0, "ice"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["リリアの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_6_NAMES = ["ヤコフ・フェルツマン", "やこふふぇるつまん", "ヤコフフェルツマン", "ヤコフ", "やこふ", "ヤコフ・フェルツマン（ユーリ!!! on ICE）"];
export function b102_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロシアの名コーチ", classId: "mage", elementId: "metal", subElementId: "ice", hp: 262, atk: 38, spd: 38, form: "humanoid", species: "yoiyakov", skin: "#ffe3d0", hair: "#c8c8c8", primary: "#1a1a22", secondary: "#2a5a9a", accent: "#7ac8e8", s1: ["ヤコフの叱咤", 260, "metal"], d1: "叱咤で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["ヤコフの喝", 164, "ice"], d2: "喝で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ヤコフの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_7_NAMES = ["ミナコ", "みなこ", "奥川ミナコ", "おくかわみなこ", "オクカワミナコ", "ミナコ（ユーリ!!! on ICE）"];
export function b102_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バレエ教室の先生", classId: "mage", elementId: "lovely", subElementId: "wind", hp: 252, atk: 36, spd: 42, form: "humanoid", species: "yoiminako", skin: "#ffe3d0", hair: "#6a4a2a", primary: "#c8b898", secondary: "#2a5a9a", accent: "#f28bb4", s1: ["ミナコのバレエレッスン", 252, "lovely"], d1: "バレエレッスンで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ミナコの応援", 0, "wind"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["ミナコの悪戯", "攻撃が当たったとき、25%の確率で相手を興奮状態にする。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_8_NAMES = ["マッカチン", "まっかちん", "マッカチン（ユーリ!!! on ICE）"];
export function b102_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴィクトルの愛犬", classId: "monster", elementId: "lovely", subElementId: "ice", hp: 254, atk: 36, spd: 46, form: "beast", species: "yoimakkachin", skin: "#ffe3d0", hair: "#8a6a4a", primary: "#8a6a4a", secondary: "#c8b898", accent: "#f28bb4", s1: ["マッカチンの体当たり", 254, "lovely"], d1: "体当たりで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["マッカチンの雪遊び", 168, "ice"], d2: "雪遊びで敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["マッカチンの根性", "致命傷を受けてもHP1で一度だけ耐える。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_9_NAMES = ["マリア・プリセツキー", "まりあぷりせつきー", "マリアプリセツキー", "マリア", "まりあ", "マリア・プリセツキー（ユーリ!!! on ICE）"];
export function b102_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ユーリを想う母", classId: "mage", elementId: "light", subElementId: "ice", hp: 254, atk: 37, spd: 41, form: "humanoid", species: "yoimaria", skin: "#ffe3d0", hair: "#e8c85a", primary: "#2e5a3a", secondary: "#f5f0e0", accent: "#c8a85a", s1: ["マリアの花束", 256, "light"], d1: "花束の祝福で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["マリアの祈り", 0, "ice"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["マリアの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ユーリ!!! on ICEの共鳴：自分以外のユーリ!!! on ICEの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_10_NAMES = ["カタリナ・クラエス", "かたりなくらえす", "カタリナクラエス", "カタリナ", "かたりな", "カタリナ・クラエス（乙女ゲームの破滅フラグ）"];
export function b102_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破滅回避に燃える悪役令嬢", classId: "hero", elementId: "earth", subElementId: "lovely", hp: 258, atk: 37, spd: 43, form: "humanoid", species: "hmfkatarina", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#2a3a7a", secondary: "#c8a85a", accent: "#7ac8e8", s1: ["カタリナのくわ振り", 260, "earth"], d1: "くわで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["畑仕事の土ぼこり", 170, "lovely"], d2: "畑仕事の土ぼこりで敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["カタリナの執念", "ダメージを受けるたび、こうげきが1段階アップする。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_11_NAMES = ["ジオルド・スティアート", "じおるどすてぃあーと", "ジオルドスティアート", "ジオルド", "じおるど", "ジオルド・スティアート（乙女ゲームの破滅フラグ）"];
export function b102_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "腹黒い第三王子", classId: "knight", elementId: "flame", subElementId: "brave", hp: 262, atk: 39, spd: 44, form: "humanoid", species: "hmfgeordo", skin: "#ffe3d0", hair: "#e8c85a", primary: "#f5f0e0", secondary: "#8a1a2a", accent: "#f0c040", s1: ["ジオルドの炎魔法", 264, "flame"], d1: "炎魔法で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["ジオルドの牽制", 168, "brave"], d2: "牽制で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ジオルドの策謀", "急所に当たりやすい。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_12_NAMES = ["キース・クラエス", "きーすくらえす", "キースクラエス", "キース", "きーす", "キース・クラエス（乙女ゲームの破滅フラグ）"];
export function b102_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゴーレム使いの義弟", classId: "mage", elementId: "earth", subElementId: "battle", hp: 258, atk: 38, spd: 42, form: "humanoid", species: "hmfkeith", skin: "#ffe3d0", hair: "#e8c85a", primary: "#f5f0e0", secondary: "#6a4a2a", accent: "#2e7d32", s1: ["キースのゴーレム", 262, "earth"], d1: "土のゴーレムで敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["キースの土魔法", 166, "battle"], d2: "土魔法で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["キースの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_13_NAMES = ["アラン・スティアート", "あらんすてぃあーと", "アランスティアート", "アラン", "あらん", "アラン・スティアート（乙女ゲームの破滅フラグ）"];
export function b102_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "音楽好きの第四王子", classId: "knight", elementId: "water", subElementId: "battle", hp: 260, atk: 38, spd: 43, form: "humanoid", species: "hmfalan", skin: "#ffe3d0", hair: "#c8c8d8", primary: "#2a2a3a", secondary: "#5a6890", accent: "#7ac8e8", s1: ["アランの水魔法", 260, "water"], d1: "水魔法で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["アランの演奏", 168, "battle"], d2: "バイオリンの演奏で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["アランの悪戯", "攻撃が当たったとき、25%の確率で相手を興奮状態にする。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_14_NAMES = ["ニコル・アスカルト", "にこるあすかると", "ニコルアスカルト", "ニコル", "にこる", "ニコル・アスカルト（乙女ゲームの破滅フラグ）"];
export function b102_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔性の美貌の宰相の息子", classId: "mage", elementId: "wind", subElementId: "psycho", hp: 256, atk: 37, spd: 44, form: "humanoid", species: "hmfnicol", skin: "#ffe3d0", hair: "#2a2a3a", primary: "#3a5a4a", secondary: "#c8a85a", accent: "#f5f0e0", s1: ["ニコルの風魔法", 258, "wind"], d1: "風魔法で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ニコルの微笑み", 166, "psycho"], d2: "微笑みで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ニコルの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_15_NAMES = ["メアリ・ハント", "めありはんと", "メアリハント", "メアリ", "めあり", "メアリ・ハント（乙女ゲームの破滅フラグ）"];
export function b102_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カタリナ大好きな侯爵令嬢", classId: "mage", elementId: "water", subElementId: "lovely", hp: 254, atk: 37, spd: 43, form: "humanoid", species: "hmfmary", skin: "#ffe3d0", hair: "#a85a3a", primary: "#e8a81a", secondary: "#f28bb4", accent: "#d83a3a", s1: ["メアリの水魔法", 258, "water"], d1: "水魔法で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["メアリの水牢", 166, "lovely"], d2: "水牢で敵全体を近距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["メアリの先手", "ターン開始時、最も早く行動する。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_16_NAMES = ["ソフィア・アスカルト", "そふぃああすかると", "ソフィアアスカルト", "ソフィア", "そふぃあ", "ソフィア・アスカルト（乙女ゲームの破滅フラグ）"];
export function b102_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "本好きの白髪令嬢", classId: "mage", elementId: "wind", subElementId: "light", hp: 250, atk: 36, spd: 42, form: "humanoid", species: "hmfsophia", skin: "#ffe3d0", hair: "#f5f5f5", primary: "#2e5a3a", secondary: "#f5f0e0", accent: "#d83a3a", s1: ["ソフィアの風魔法", 254, "wind"], d1: "風魔法で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ソフィアの読書会", 0, "light"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["ソフィアの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_17_NAMES = ["マリア・キャンベル", "まりあきゃんべる", "マリアキャンベル", "マリア", "まりあ", "マリア・キャンベル（乙女ゲームの破滅フラグ）"];
export function b102_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "光魔法のヒロイン", classId: "priest", elementId: "light", subElementId: "lovely", hp: 252, atk: 36, spd: 41, form: "humanoid", species: "hmfmaria", skin: "#ffe3d0", hair: "#e8c85a", primary: "#ffffff", secondary: "#f28bb4", accent: "#f0c040", s1: ["マリアの光魔法", 256, "light"], d1: "光魔法で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["マリアのお菓子", 0, "lovely"], d2: "味方1体のHPを最大HPの40%回復する。クールタイム2ターン。", ab: ["マリアの吸血", "与えたダメージの25%だけ自分のHPを回復する。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_18_NAMES = ["シリウス・ディーク", "しりうすでぃーく", "シリウスディーク", "シリウス", "しりうす", "ラファエル・ウォルト", "らふぁえるうぉると", "ラファエルウォルト", "ラファエル・ウォルト（乙女ゲームの破滅フラグ）", "シリウス・ディーク（乙女ゲームの破滅フラグ）"];
export function b102_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇を抱えた生徒会長", classId: "mage", elementId: "dark", subElementId: "horror", hp: 260, atk: 39, spd: 43, form: "humanoid", species: "hmfsirius", skin: "#ffe3d0", hair: "#d83a3a", primary: "#2a2a3a", secondary: "#5a3a7a", accent: "#7ac8e8", s1: ["シリウスの闇魔法", 264, "dark"], d1: "闇魔法で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["シリウスの暗躍", 170, "horror"], d2: "暗躍で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["シリウスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B102_19_NAMES = ["アン・シェリー", "あんしぇりー", "アンシェリー", "アン", "あん", "アン・シェリー（乙女ゲームの破滅フラグ）"];
export function b102_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カタリナ付きのメイド", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 254, atk: 36, spd: 42, form: "humanoid", species: "hmfanne", skin: "#ffe3d0", hair: "#6a4a2a", primary: "#2a2a3a", secondary: "#ffffff", accent: "#7ac8e8", s1: ["アンの紅茶", 254, "battle"], d1: "紅茶の給仕で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["アンのお世話", 164, "lovely"], d2: "お世話で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["アンの根性", "致命傷を受けてもHP1で一度だけ耐える。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH102_CARDS: [string[], (name: string) => GeneratedCard][] = [[B102_0_NAMES, b102_0Card], [B102_1_NAMES, b102_1Card], [B102_2_NAMES, b102_2Card], [B102_3_NAMES, b102_3Card], [B102_4_NAMES, b102_4Card], [B102_5_NAMES, b102_5Card], [B102_6_NAMES, b102_6Card], [B102_7_NAMES, b102_7Card], [B102_8_NAMES, b102_8Card], [B102_9_NAMES, b102_9Card], [B102_10_NAMES, b102_10Card], [B102_11_NAMES, b102_11Card], [B102_12_NAMES, b102_12Card], [B102_13_NAMES, b102_13Card], [B102_14_NAMES, b102_14Card], [B102_15_NAMES, b102_15Card], [B102_16_NAMES, b102_16Card], [B102_17_NAMES, b102_17Card], [B102_18_NAMES, b102_18Card], [B102_19_NAMES, b102_19Card]];
export function batch102Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH102_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ103: 乙女ゲームの破滅フラグしかない悪役令嬢に転生してしまった…残り（ジェフリー・スティアート、イアン・スティアート、スザンナ・ランドール、セリーナ・バーグ、ルーファス・ブロード、ジオルドの母＝アランの母は同一人物のため1枚に統合、カタリナの母、トム。ラファエル・ウォルトはシリウス・ディークと同一人物のため別名として統合）＋ご注文はうさぎですか？（保登心愛、香風智乃、天々座理世、宇治松千夜、桐間紗路、条河麻耶、奈津恵、青山ブルーマウンテン、保登モカ、香風タカヒロ＝チノの父、ティッピー、千夜の祖母）。裸名が他作品と衝突するものは衝突候補登録。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。全員絵あり。
export const B103_0_NAMES = ["ジェフリー・スティアート", "じぇふりーすてぃあーと", "ジェフリースティアート", "ジェフリー", "じぇふりー", "ジェフリー・スティアート（乙女ゲームの破滅フラグ）"];
export function b103_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "弟大好きな第一王子", classId: "knight", elementId: "light", subElementId: "brave", hp: 262, atk: 38, spd: 41, form: "humanoid", species: "hmfjeffrey", skin: "#ffe3d0", hair: "#c8c8d8", primary: "#1a1a22", secondary: "#8a1a2a", accent: "#f0c040", s1: ["ジェフリーの王族の剣", 262, "light"], d1: "王族の剣で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ジェフリーの弟溺愛号令", 0, "brave"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["ジェフリーの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_1_NAMES = ["イアン・スティアート", "いあんすてぃあーと", "イアンスティアート", "イアン", "いあん", "イアン・スティアート（乙女ゲームの破滅フラグ）"];
export function b103_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "静かなる第二王子", classId: "mage", elementId: "water", subElementId: "psycho", hp: 256, atk: 37, spd: 40, form: "humanoid", species: "hmfian", skin: "#ffe3d0", hair: "#e8c85a", primary: "#f5f0e0", secondary: "#7ac8e8", accent: "#2a8a9a", s1: ["イアンの水魔法", 258, "water"], d1: "水魔法で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["イアンの静かな読書", 166, "psycho"], d2: "静かな読書の圧で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["イアンの策謀", "急所に当たりやすい。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_2_NAMES = ["スザンナ・ランドール", "すざんならんどーる", "スザンナランドール", "スザンナ", "すざんな", "スザンナ・ランドール（乙女ゲームの破滅フラグ）"];
export function b103_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "変装上手な魔法省の才女", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 258, atk: 38, spd: 44, form: "humanoid", species: "hmfsusanna", skin: "#ffe3d0", hair: "#a87a4a", primary: "#2a2a3a", secondary: "#ffffff", accent: "#d83a3a", s1: ["スザンナの闇魔法", 262, "dark"], d1: "闇魔法で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["メイドの変装", 168, "psycho"], d2: "メイドの変装で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["スザンナの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_3_NAMES = ["セリーナ・バーグ", "せりーなばーぐ", "セリーナバーグ", "セリーナ", "せりーな", "セリーナ・バーグ（乙女ゲームの破滅フラグ）"];
export function b103_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "内気な第二王子の婚約者", classId: "priest", elementId: "water", subElementId: "lovely", hp: 252, atk: 36, spd: 41, form: "humanoid", species: "hmfselena", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#b48ad8", secondary: "#f5f0e0", accent: "#f28bb4", s1: ["セリーナの水魔法", 254, "water"], d1: "水魔法で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["セリーナの祈り", 0, "lovely"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["セリーナの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_4_NAMES = ["ルーファス・ブロード", "るーふぁすぶろーど", "ルーファスブロード", "ルーファス", "るーふぁす", "ルーファス・ブロード（乙女ゲームの破滅フラグ）"];
export function b103_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青髪の執事", classId: "mage", elementId: "dark", subElementId: "wind", hp: 260, atk: 39, spd: 43, form: "humanoid", species: "hmfrufus", skin: "#ffe3d0", hair: "#7ac8e8", primary: "#1a1a22", secondary: "#ffffff", accent: "#2a5a9a", s1: ["ルーファスの闇魔法", 266, "dark"], d1: "闇魔法で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["執事の給仕", 168, "wind"], d2: "執事の給仕で敵全体を近距離から打つ。20%の確率で相手を封印状態にする。", ab: ["ルーファスの吸血", "与えたダメージの25%だけ自分のHPを回復する。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_5_NAMES = ["ジオルドの母", "じおるどのはは", "ジオルドノハハ", "アランの母", "あらんのはは", "アランノハハ", "ジオルドの母（乙女ゲームの破滅フラグ）", "アランの母（乙女ゲームの破滅フラグ）"];
export function b103_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "双子の王子を育てた王妃", classId: "priest", elementId: "light", subElementId: "lovely", hp: 264, atk: 37, spd: 39, form: "humanoid", species: "hmfqueen", skin: "#ffe3d0", hair: "#c8a87a", primary: "#f5f0e0", secondary: "#2a3a7a", accent: "#f0c040", s1: ["王妃の祝福", 258, "light"], d1: "王妃の祝福で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["母の抱擁", 0, "lovely"], d2: "味方1体のHPを最大HPの40%回復する。クールタイム2ターン。", ab: ["王妃の応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_6_NAMES = ["カタリナの母", "かたりなのはは", "カタリナノハハ", "ミリディアナ・クラエス", "みりでぃあなくらえす", "ミリディアナクラエス", "ミリディアナ", "みりでぃあな", "カタリナの母（乙女ゲームの破滅フラグ）"];
export function b103_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "娘に厳しいクラエス公爵夫人", classId: "mage", elementId: "earth", subElementId: "battle", hp: 260, atk: 38, spd: 40, form: "humanoid", species: "hmfmilidiana", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#2a3a7a", secondary: "#d83a3a", accent: "#7ac8e8", s1: ["ミリディアナのお説教", 264, "earth"], d1: "厳しいお説教で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["扇子の叱責", 168, "battle"], d2: "扇子の叱責で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["ミリディアナの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_7_NAMES = ["トム", "とむ", "トム（乙女ゲームの破滅フラグ）"];
export function b103_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "畑仕事を支える庭師", classId: "fighter", elementId: "earth", subElementId: "wind", hp: 254, atk: 36, spd: 42, form: "humanoid", species: "hmftom", skin: "#ffe3d0", hair: "#a87a4a", primary: "#5a6a3a", secondary: "#8a6a4a", accent: "#a8d88a", s1: ["トムの野菜投げ", 254, "earth"], d1: "新鮮な野菜を投げて敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["畑の水まき", 166, "wind"], d2: "畑の水まきで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["トムの根性", "致命傷を受けてもHP1で一度だけ耐える。乙女ゲームの破滅フラグの共鳴：自分以外の乙女ゲームの破滅フラグの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_8_NAMES = ["保登心愛", "ほとここあ", "ホトココア", "ココア", "ここあ", "保登心愛（ご注文はうさぎですか？）", "ココア（ご注文はうさぎですか？）"];
export function b103_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ぴょんぴょん元気な看板娘", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 256, atk: 37, spd: 43, form: "humanoid", species: "guccocoa", skin: "#ffe3d0", hair: "#e8a86a", primary: "#f28bb4", secondary: "#ffffff", accent: "#d83a3a", s1: ["ココアのラテアート", 258, "lovely"], d1: "ラテアートの祝福で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ぴょんぴょん接客", 168, "flame"], d2: "ぴょんぴょん接客で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ココアの悪戯", "攻撃が当たったとき、25%の確率で相手を興奮状態にする。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_9_NAMES = ["香風智乃", "かふうちの", "カフウチノ", "チノ", "ちの", "香風智乃（ご注文はうさぎですか？）", "チノ（ご注文はうさぎですか？）"];
export function b103_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ラビットハウスの小さな店主", classId: "mage", elementId: "water", subElementId: "ice", hp: 250, atk: 36, spd: 41, form: "humanoid", species: "gucchino", skin: "#ffe3d0", hair: "#a8c8e8", primary: "#2a5a9a", secondary: "#ffffff", accent: "#1a1a22", s1: ["チノのカプチーノ", 256, "water"], d1: "カプチーノの香りで敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["ティッピーのもふもふ", 0, "ice"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["チノの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_10_NAMES = ["天々座理世", "てでざりぜ", "テデザリゼ", "リゼ", "りぜ", "天々座理世（ご注文はうさぎですか？）", "リゼ（ご注文はうさぎですか？）"];
export function b103_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "軍人気質のツインテール", classId: "fighter", elementId: "battle", subElementId: "wind", hp: 260, atk: 39, spd: 45, form: "humanoid", species: "gucrize", skin: "#ffe3d0", hair: "#5a3a7a", primary: "#7a4a9a", secondary: "#ffffff", accent: "#1a1a22", s1: ["リゼのモデルガン", 264, "battle"], d1: "モデルガンで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["リゼの護身術", 170, "wind"], d2: "護身術で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["リゼの先手", "ターン開始時、最も早く行動する。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_11_NAMES = ["宇治松千夜", "うじまつちや", "ウジマツチヤ", "千夜", "ちや", "宇治松千夜（ご注文はうさぎですか？）", "千夜（ご注文はうさぎですか？）"];
export function b103_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "甘兎庵の和風看板娘", classId: "priest", elementId: "earth", subElementId: "lovely", hp: 254, atk: 36, spd: 40, form: "humanoid", species: "gucchiya", skin: "#ffe3d0", hair: "#2e4a3a", primary: "#2e7d32", secondary: "#ffffff", accent: "#f28bb4", s1: ["千夜の和菓子", 254, "earth"], d1: "和菓子の甘さで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["甘兎庵のおもてなし", 0, "lovely"], d2: "味方1体のHPを最大HPの40%回復する。クールタイム2ターン。", ab: ["千夜の癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_12_NAMES = ["桐間紗路", "きりましゃろ", "キリマシャロ", "シャロ", "しゃろ", "桐間紗路（ご注文はうさぎですか？）", "シャロ（ご注文はうさぎですか？）"];
export function b103_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フルール・ド・ラパンのメイド", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 252, atk: 36, spd: 42, form: "humanoid", species: "gucsharo", skin: "#ffe3d0", hair: "#e8c85a", primary: "#1a1a22", secondary: "#ffffff", accent: "#f28bb4", s1: ["シャロのハーブティー", 256, "wind"], d1: "ハーブティーの香りで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["カフェイン暴走", 170, "lovely"], d2: "カフェインで暴走して敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["シャロの執念", "ダメージを受けるたび、こうげきが1段階アップする。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_13_NAMES = ["条河麻耶", "じょうがまや", "ジョウガマヤ", "マヤ", "まや", "条河麻耶（ご注文はうさぎですか？）", "マヤ（ご注文はうさぎですか？）"];
export function b103_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元気いっぱいのチマメ隊", classId: "fighter", elementId: "wind", subElementId: "battle", hp: 252, atk: 37, spd: 47, form: "humanoid", species: "gucmaya", skin: "#ffe3d0", hair: "#2a3a5a", primary: "#7ac8e8", secondary: "#ffffff", accent: "#f0c040", s1: ["マヤのバレエ回転", 258, "wind"], d1: "バレエの回転で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["マヤのいたずら", 166, "battle"], d2: "いたずらで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["マヤの先手", "ターン開始時、最も早く行動する。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_14_NAMES = ["奈津恵", "なつめぐみ", "ナツメグミ", "メグ", "めぐ", "奈津恵（ご注文はうさぎですか？）", "メグ（ご注文はうさぎですか？）"];
export function b103_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バレエが得意なチマメ隊", classId: "priest", elementId: "light", subElementId: "wind", hp: 250, atk: 36, spd: 44, form: "humanoid", species: "gucmeg", skin: "#ffe3d0", hair: "#c86a4a", primary: "#f2b8c8", secondary: "#ffffff", accent: "#d83a3a", s1: ["メグのバレエ", 254, "light"], d1: "バレエの舞いで敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["メグの応援", 0, "wind"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["メグの声援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_15_NAMES = ["青山ブルーマウンテン", "あおやまぶるーまうんてん", "アオヤマブルーマウンテン", "青山", "あおやま", "青山ブルーマウンテン（ご注文はうさぎですか？）"];
export function b103_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "万年筆を愛する小説家", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 258, atk: 38, spd: 40, form: "humanoid", species: "gucaoyama", skin: "#ffe3d0", hair: "#d8b87a", primary: "#2a3a7a", secondary: "#ffffff", accent: "#8a1a2a", s1: ["青山の万年筆", 262, "psycho"], d1: "万年筆の一筆で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["うさぎになったバリスタ", 168, "dark"], d2: "小説の世界に引き込んで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["青山の策謀", "急所に当たりやすい。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_16_NAMES = ["保登モカ", "ほともか", "ホトモカ", "モカ", "もか", "保登モカ（ご注文はうさぎですか？）", "モカ（ご注文はうさぎですか？）"];
export function b103_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パン屋のお姉ちゃん", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 258, atk: 37, spd: 41, form: "humanoid", species: "gucmoka", skin: "#ffe3d0", hair: "#c89a6a", primary: "#d83a3a", secondary: "#ffffff", accent: "#f2b8c8", s1: ["モカの焼きたてパン", 258, "flame"], d1: "焼きたてパンで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["お姉ちゃんの抱擁", 0, "lovely"], d2: "味方1体のHPを最大HPの40%回復する。クールタイム2ターン。", ab: ["モカの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_17_NAMES = ["香風タカヒロ", "かふうたかひろ", "カフウタカヒロ", "タカヒロ", "たかひろ", "チノの父", "ちののちち", "香風タカヒロ（ご注文はうさぎですか？）", "タカヒロ（ご注文はうさぎですか？）"];
export function b103_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜のラビットハウスのバーテンダー", classId: "mage", elementId: "dark", subElementId: "battle", hp: 262, atk: 38, spd: 38, form: "humanoid", species: "guctakahiro", skin: "#ffe3d0", hair: "#8a7a6a", primary: "#1a1a22", secondary: "#ffffff", accent: "#c8a85a", s1: ["タカヒロのカクテル", 260, "dark"], d1: "カクテルの酔いで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["バーの号令", 0, "battle"], d2: "味方全体のこうげきを1段階アップさせる。", ab: ["タカヒロの巨躯", "ぼうぎょが下がって受けるダメージが0.8倍になる。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_18_NAMES = ["ティッピー", "てぃっぴー", "ティッピー（ご注文はうさぎですか？）"];
export function b103_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "もふもふアンゴラうさぎ", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 248, atk: 36, spd: 39, form: "beast", species: "guctippy", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#f2b8c8", accent: "#f28bb4", s1: ["ティッピーの頭突き", 252, "lovely"], d1: "もふもふ頭突きで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["もふもふ毛玉", 164, "wind"], d2: "もふもふの毛玉で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ティッピーの根性", "致命傷を受けてもHP1で一度だけ耐える。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B103_19_NAMES = ["千夜の祖母", "ちやのそぼ", "チヤノソボ", "千夜の祖母（ご注文はうさぎですか？）"];
export function b103_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "甘兎庵の優しいおばあちゃん", classId: "priest", elementId: "earth", subElementId: "light", hp: 256, atk: 36, spd: 37, form: "humanoid", species: "gucchiyagrandma", skin: "#ffe3d0", hair: "#c8c8c8", primary: "#5a6a4a", secondary: "#ffffff", accent: "#f0c040", s1: ["おばあちゃんの和菓子", 254, "earth"], d1: "和菓子の甘さで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["甘兎庵の味", 0, "light"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["おばあちゃんの癒し手", "ターン終了時、味方全体のHPを最大HPの5%回復する。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH103_CARDS: [string[], (name: string) => GeneratedCard][] = [[B103_0_NAMES, b103_0Card], [B103_1_NAMES, b103_1Card], [B103_2_NAMES, b103_2Card], [B103_3_NAMES, b103_3Card], [B103_4_NAMES, b103_4Card], [B103_5_NAMES, b103_5Card], [B103_6_NAMES, b103_6Card], [B103_7_NAMES, b103_7Card], [B103_8_NAMES, b103_8Card], [B103_9_NAMES, b103_9Card], [B103_10_NAMES, b103_10Card], [B103_11_NAMES, b103_11Card], [B103_12_NAMES, b103_12Card], [B103_13_NAMES, b103_13Card], [B103_14_NAMES, b103_14Card], [B103_15_NAMES, b103_15Card], [B103_16_NAMES, b103_16Card], [B103_17_NAMES, b103_17Card], [B103_18_NAMES, b103_18Card], [B103_19_NAMES, b103_19Card]];
export function batch103Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH103_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ104: ご注文はうさぎですか？残り（真手凛、神沙映月、神沙夏明、風衣葉冬優、レイ、カノ、杏、なっちゃん、ミキ、保登ちよこ。エルの姉は実在しないためエルの別名として統合）＋かぐや様は告らせたい（田沼翼、白銀父、四宮雲鷹、四宮黄光、四宮青龍、四宮雁庵、四条眞妃、風野、荻野コウ、龍珠桃。四宮かぐや・白銀御行・藤原千花・石上優・伊井野ミコ・早坂愛・柏木渚・白銀圭・子安つばめ・大仏こばちは追加済みのため無視して繰り上げ）。裸名が他作品と衝突するものは衝突候補登録。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、目視確認済み。全員絵あり。
export const B104_0_NAMES = ["真手凛", "まてりん", "マテリン", "凛", "りん", "リン", "凛ちゃんさん", "りんちゃんさん", "真手凛（ご注文はうさぎですか？）", "凛（ご注文はうさぎですか？）"];
export function b104_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青山担当の熱血編集者", classId: "mage", elementId: "psycho", subElementId: "battle", hp: 254, atk: 37, spd: 42, form: "humanoid", species: "gucrin", skin: "#ffe3d0", hair: "#26355e", primary: "#26355e", secondary: "#ffffff", accent: "#3a9a5a", s1: ["凛の原稿チェック", 260, "psycho"], d1: "凛の原稿チェックで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["締切の催促", 168, "battle"], d2: "締切の催促で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["凛の策謀", "急所に当たりやすい。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_1_NAMES = ["神沙映月", "じんじゃえる", "ジンジャエル", "エル", "える", "エルの姉", "えるのあね", "神沙映月（ご注文はうさぎですか？）", "エル（ご注文はうさぎですか？）"];
export function b104_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブライトバニーのお嬢様姉", classId: "mage", elementId: "lovely", subElementId: "light", hp: 252, atk: 36, spd: 41, form: "humanoid", species: "gucel", skin: "#ffe3d0", hair: "#f2d06a", primary: "#1a1a22", secondary: "#ffffff", accent: "#f28bb4", s1: ["エルの小切手", 258, "lovely"], d1: "エルの小切手で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ブライトバニーのチップ", 170, "light"], d2: "ブライトバニーのチップで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["エルの悪戯", "攻撃が当たったとき、25%の確率で相手を興奮状態にする。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_2_NAMES = ["神沙夏明", "じんじゃなつめ", "ジンジャナツメ", "ナツメ", "なつめ", "神沙夏明（ご注文はうさぎですか？）", "ナツメ（ご注文はうさぎですか？）"];
export function b104_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "しっかり者の双子の妹", classId: "priest", elementId: "water", subElementId: "lovely", hp: 250, atk: 36, spd: 40, form: "humanoid", species: "gucnatsume", skin: "#ffe3d0", hair: "#f2d06a", primary: "#26355e", secondary: "#ffffff", accent: "#b48ad8", s1: ["ナツメの接客", 254, "water"], d1: "ナツメの接客で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ナツメのフォロー", 0, "lovely"], d2: "味方全体のHPを最大HPの25%回復する。クールタイム2ターン。", ab: ["ナツメの絆", "味方が全員生存している間、与えるダメージが1.2倍になる。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_3_NAMES = ["風衣葉冬優", "ふいばふゆ", "フイバフユ", "フユ", "ふゆ", "風衣葉冬優（ご注文はうさぎですか？）", "フユ（ご注文はうさぎですか？）"];
export function b104_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チェスと腹話術の少女", classId: "mage", elementId: "ice", subElementId: "dark", hp: 248, atk: 37, spd: 39, form: "humanoid", species: "gucfuyu", skin: "#ffe3d0", hair: "#1a2340", primary: "#1a2340", secondary: "#ffffff", accent: "#7ac8e8", s1: ["フユのチェス", 262, "ice"], d1: "フユのチェスで敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。クールタイム1。", s2: ["フユの腹話術", 166, "dark"], d2: "フユの腹話術で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["フユの先手", "すばやさに関係なく先に行動する。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_4_NAMES = ["レイ", "れい", "レイ（ご注文はうさぎですか？）"];
export function b104_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クラスの番長", classId: "knight", elementId: "battle", subElementId: "flame", hp: 256, atk: 38, spd: 41, form: "humanoid", species: "gucrei", skin: "#ffe3d0", hair: "#5a3a2a", primary: "#ffffff", secondary: "#8a2a3a", accent: "#d83a3a", s1: ["レイの番長キック", 260, "battle"], d1: "レイの番長キックで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["レイの睨み", 168, "flame"], d2: "レイの睨みで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["レイの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_5_NAMES = ["カノ", "かの", "カノ（ご注文はうさぎですか？）"];
export function b104_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冗談好きなクラスメイト", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 250, atk: 36, spd: 44, form: "humanoid", species: "guckano", skin: "#ffe3d0", hair: "#c88a5a", primary: "#ffffff", secondary: "#8a2a3a", accent: "#f0c040", s1: ["カノの冗談", 254, "wind"], d1: "カノの冗談で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["カノの大工仕事", 166, "lovely"], d2: "カノの大工仕事で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["カノの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_6_NAMES = ["杏", "あんず", "アンズ", "杏（ご注文はうさぎですか？）", "あんず（ご注文はうさぎですか？）"];
export function b104_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ツインテールのクラスメイト", classId: "mage", elementId: "lovely", subElementId: "wind", hp: 248, atk: 35, spd: 42, form: "humanoid", species: "gucanzu", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#ffffff", secondary: "#8a2a3a", accent: "#f28bb4", s1: ["あんずの着替え作戦", 252, "lovely"], d1: "あんずの着替え作戦で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["あんずの噂話", 164, "wind"], d2: "あんずの噂話で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["あんずの応援", "自分が場にいる間、味方全体の攻撃力が1.15倍になる。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_7_NAMES = ["なっちゃん", "ナッチャン", "なっちゃん（ご注文はうさぎですか？）"];
export function b104_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ボブとサイドテールの少女", classId: "mage", elementId: "earth", subElementId: "lovely", hp: 252, atk: 36, spd: 40, form: "humanoid", species: "gucnacchan", skin: "#ffe3d0", hair: "#6a4a3a", primary: "#ffffff", secondary: "#8a2a3a", accent: "#7ac8e8", s1: ["なっちゃんの衣装替え", 256, "earth"], d1: "なっちゃんの衣装替えで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["なっちゃんの警戒", 166, "lovely"], d2: "なっちゃんの警戒で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["なっちゃんの根性", "致命傷を受けてもHP1で一度だけ耐える。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B104_8_NAMES = ["ミキ", "みき", "ミキ（ご注文はうさぎですか？）"];
export function b104_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "情報通のクラスメイト", classId: "assassin", elementId: "psycho", subElementId: "wind", hp: 248, atk: 36, spd: 45, form: "humanoid", species: "gucmiki", skin: "#ffe3d0", hair: "#4a3a2a", primary: "#ffffff", secondary: "#8a2a3a", accent: "#3a9a5a", s1: ["ミキの情報収集", 254, "psycho"], d1: "ミキの情報収集で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ミキの噂拡散", 168, "wind"], d2: "ミキの噂拡散で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ミキの策謀", "急所に当たりやすい。ご注文はうさぎですか？の共鳴：自分以外のご注文はうさぎですか？の味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
