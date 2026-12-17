// @ts-nocheck
// バッチ44: イタリアン・ブレインロット14枚＋きかんしゃトーマス6枚
// カードデータ（作品別ファイル。旧 generate.ts L14557-L14666）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ44: イタリアン・ブレインロット14枚＋きかんしゃトーマス6枚 ----
// 追加済みなしのため対象20枚をそのまま追加。中黒なし表記・
// ふりがな・フリガナでも召喚可（トーマス勢の裸名は他作品と
// 衝突するため collisions.ts の候補選択に回し、ジェームスのみ
// 裸名可）。各キャラ画像を1人ずつ調べ、生成ドット絵20枚
// （背景あり・顔可視）を sprite.tsx FULL_CARD_ART に所有。
// 作品固有ギミック: ブレインロット「呪文の連呼」（生存する
// 他のブレインロット味方1枚につき与ダメージ+5%）、トーマス
// 「定時運行」（HP満タン時与ダメージ+15%）。どちらも
// battle.tsx の brChantMult / ttOnTimeMult（表示・両ダメージ
// 経路で共通）。アサシーノ双刀は2回攻撃。
export const BRTRALALERO_NAMES = ["トララレロ・トラララ", "トララレロトラララ", "とらら・とららら", "とららとららら", "トララレロ・トラララ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのトララレロ・トラララ", "Tralalero Tralala"];
export function brtralaleroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スニーカーのサメ", classId: "monster", elementId: "water", subElementId: "wind", hp: 258, atk: 37, spd: 40, form: "beast", species: "brtralalero", skin: "#7fb8d8", hair: "#2a6db0", primary: "#2a6db0", secondary: "#ffffff", accent: "#38bdf8", s1: ["トララレロ・キック", 212, "water"], d1: "スニーカーの三本脚で敵1体を近距離から蹴り飛ばす。20%の確率で相手を恐怖状態にする。", s2: ["三本脚の疾走", 0, "wind"], d2: "三本脚の疾走で味方全体のこうげきを1段階アップさせる。", ab: ["トララレロの身捌き", "25%の確率で攻撃を回避する。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRBOMBARDIRO_NAMES = ["ボンバルディーロ・クロコディーロ", "ボンバルディーロクロコディーロ", "ぼんばるでぃーろ・くろこでぃーろ", "ぼんばるでぃーろくろこでぃーろ", "ボンバルディーロ・クロコディーロ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのボンバルディーロ・クロコディーロ", "Bombardiro Crocodilo"];
export function brbombardiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆撃ワニ", classId: "monster", elementId: "metal", subElementId: "flame", hp: 272, atk: 39, spd: 28, form: "dragon", species: "brbombardiro", skin: "#5a8a3a", hair: "#3a5a2a", primary: "#5a6b4a", secondary: "#8a9a7a", accent: "#e8862a", s1: ["ボンバルディーロ爆撃", 168, "flame"], d1: "爆撃機の体から敵全体を遠距離から爆撃する。20%の確率で相手をやけど状態にする。", s2: ["ワニの急降下", 226, "battle"], d2: "ワニの顎で敵1体を近距離から噛み砕く。", ab: ["ボンバルディーロの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRBALLERINA_NAMES = ["バレリーナ・カプチーナ", "バレリーナカプチーナ", "ばれりーな・かぷちーな", "ばれりーなかぷちーな", "バレリーナ・カプチーナ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのバレリーナ・カプチーナ", "Ballerina Cappuccina"];
export function brballerinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カプチーノの踊り子", classId: "priest", elementId: "lovely", subElementId: "light", hp: 242, atk: 33, spd: 38, form: "humanoid", species: "brballerina", skin: "#fff3e0", hair: "#8a5a2a", primary: "#f7c8d8", secondary: "#ffffff", accent: "#f06292", s1: ["バレリーナの回転", 186, "lovely"], d1: "優雅な回転で敵1体を近距離から惑わせる。25%の確率で相手を興奮状態にする。", s2: ["カプチーナの手当て", 172, "light"], d2: "温かいカプチーノの香りで味方1体のHPを回復する。", ab: ["バレリーナの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRCAPPUCCINO_NAMES = ["カプチーノ・アサシーノ", "カプチーノアサシーノ", "かぷちーの・あさしーの", "かぷちーのあさしーの", "カプチーノ・アサシーノ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのカプチーノ・アサシーノ", "Cappuccino Assassino"];
export function brcappuccinoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗殺カプチーノ", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 250, atk: 38, spd: 42, form: "humanoid", species: "brcappuccino", skin: "#fff3e0", hair: "#5a3a1a", primary: "#23232e", secondary: "#3a3a4a", accent: "#d92b3a", s1: ["アサシーノ双刀", 104, "dark"], d1: "二刀の刀で敵1体を近距離から2回連続で斬る。", s2: ["忍び寄る泡", 0, "dark"], d2: "忍び寄る泡の気配で敵1体のすばやさを1段階低下させる。", ab: ["アサシーノの急所", "クリティカル率が30%になる。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRPATAPIM_NAMES = ["ブルブル・パタピム", "ブルブルパタピム", "ぶるぶる・ぱたぴむ", "ぶるぶるぱたぴむ", "ブルブル・パタピム（イタリアン・ブレインロット）", "イタリアン・ブレインロットのブルブル・パタピム", "Brr Brr Patapim"];
export function brpatapimCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大鼻の森番", classId: "monster", elementId: "leaf", subElementId: "earth", hp: 268, atk: 36, spd: 24, form: "golem", species: "brpatapim", skin: "#d8b088", hair: "#6b4a2a", primary: "#5a8a3a", secondary: "#8a5a2a", accent: "#f4c92f", s1: ["パタピムの根っこ", 158, "leaf"], d1: "森の根っこで敵全体を遠距離から絡め取る。20%の確率で相手を毒状態にする。", s2: ["パタピムの手当て", 150, "leaf"], d2: "森の恵みで味方全体のHPを回復する。", ab: ["パタピムの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRBONECA_NAMES = ["ボネカ・アンバラブ", "ボネカアンバラブ", "ぼねか・あんばらぶ", "ぼねかあんばらぶ", "ボネカ・アンバラブ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのボネカ・アンバラブ", "Boneca Ambalabu"];
export function brbonecaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "タイヤガエル", classId: "monster", elementId: "earth", subElementId: "creepy", hp: 260, atk: 35, spd: 30, form: "beast", species: "brboneca", skin: "#6ab04a", hair: "#3a7a2a", primary: "#23232e", secondary: "#3a3a4a", accent: "#6ab04a", s1: ["ボネカ・タイヤプレス", 218, "earth"], d1: "タイヤの体で敵1体を近距離から押し潰す。", s2: ["アンバラブの威圧", 0, "creepy"], d2: "不気味な威圧で敵1体のこうげきを1段階低下させる。", ab: ["ボネカの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRLIRILI_NAMES = ["リリリ・ラリラ", "リリリラリラ", "りりり・らりら", "りりりらりら", "リリリ・ラリラ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのリリリ・ラリラ", "Lirili Larila"];
export function brliriliCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サボテン象", classId: "monster", elementId: "leaf", subElementId: "lovely", hp: 256, atk: 32, spd: 26, form: "beast", species: "brlirili", skin: "#8ac86a", hair: "#5a9a4a", primary: "#5a9a4a", secondary: "#f7c8d8", accent: "#f06292", s1: ["リリリの鼻シャワー", 176, "water"], d1: "長い鼻のシャワーで敵全体を遠距離から濡らす。", s2: ["サボテンの抱擁", 198, "leaf"], d2: "トゲの抱擁で敵1体を近距離から締めつける。25%の確率で相手を毒状態にする。", ab: ["リリリの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRTRIPPI_NAMES = ["トリッピ・トロッピ", "トリッピトロッピ", "とりっぴ・とろっぴ", "とりっぴとろっぴ", "トリッピ・トロッピ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのトリッピ・トロッピ", "Trippi Troppi"];
export function brtrippiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エビネコ", classId: "monster", elementId: "water", subElementId: "creepy", hp: 244, atk: 34, spd: 39, form: "beast", species: "brtrippi", skin: "#f0a04a", hair: "#e8862a", primary: "#f48a6a", secondary: "#ffd7c8", accent: "#38bdf8", s1: ["トリッピの爪", 192, "water"], d1: "ネコの爪で敵1体を近距離から引っかく。", s2: ["トロッピの泡", 154, "water"], d2: "海の泡で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["トリッピの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRFRIGO_NAMES = ["フリゴ・カメロ", "フリゴカメロ", "ふりご・かめろ", "ふりごかめろ", "フリゴ・カメロ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのフリゴ・カメロ", "Frigo Camelo"];
export function brfrigoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷蔵庫ラクダ", classId: "monster", elementId: "ice", subElementId: "earth", hp: 266, atk: 35, spd: 22, form: "golem", species: "brfrigo", skin: "#d8a868", hair: "#a8743a", primary: "#e8ecf2", secondary: "#c0c8d4", accent: "#7fd4e8", s1: ["フリゴ冷気", 182, "ice"], d1: "冷蔵庫の冷気で敵全体を遠距離から凍らせる。20%の確率で相手を凍結状態にする。", s2: ["カメロのブーツ蹴り", 214, "earth"], d2: "大きなブーツで敵1体を近距離から蹴り上げる。", ab: ["フリゴの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRBOMBOMBINI_NAMES = ["ボンボンビーニ・グジーニ", "ボンボンビーニグジーニ", "ぼんぼんびーに・ぐじーに", "ぼんぼんびーにぐじーに", "ボンボンビーニ・グジーニ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのボンボンビーニ・グジーニ", "Bombombini Gusini"];
export function brbombombiniCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆撃ガチョウ", classId: "monster", elementId: "wind", subElementId: "metal", hp: 252, atk: 37, spd: 36, form: "dragon", species: "brbombombini", skin: "#ffffff", hair: "#e8ecf2", primary: "#8a9a7a", secondary: "#ffffff", accent: "#e8862a", s1: ["グジーニ爆撃", 162, "flame"], d1: "空から敵全体を遠距離から爆撃する。20%の確率で相手を恐怖状態にする。", s2: ["ガチョウの急降下", 220, "wind"], d2: "ガチョウのくちばしで敵1体を近距離から突く。", ab: ["グジーニの先手", "常に先手で攻撃する。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRSIGMA_NAMES = ["シグマボーイ", "しぐまぼーい", "シグマボーイ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのシグマボーイ", "Sigma Boy"];
export function brsigmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "寿司ペンギン", classId: "monster", elementId: "ice", subElementId: "lovely", hp: 248, atk: 36, spd: 33, form: "beast", species: "brsigma", skin: "#23232e", hair: "#f48a6a", primary: "#23232e", secondary: "#ffffff", accent: "#f48a6a", s1: ["シグマの眼光", 0, "psycho"], d1: "シグマの眼光で敵全体のこうげきを1段階低下させる。", s2: ["サーモン握り打", 208, "lovely"], d2: "頭のサーモン握りで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["シグマの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRGARAM_NAMES = ["ガラマラマラマ", "がらまらまらま", "ガラマラマララマン", "がらまらまららまん", "ガラマラマラマ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのガラマラマラマ", "Garamararamararaman", "ガラマラマララマン・ダン・マドゥドゥンドゥン"];
export function brgaramCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "塩と蜂蜜", classId: "monster", elementId: "normal", subElementId: "horror", hp: 262, atk: 34, spd: 27, form: "golem", species: "brgaram", skin: "#ffffff", hair: "#e8c85a", primary: "#ffffff", secondary: "#e8a12a", accent: "#f4c92f", s1: ["ガラマ塩嵐", 170, "normal"], d1: "塩の嵐で敵全体を遠距離から目くらましする。20%の確率で相手を幻状態にする。", s2: ["蜂蜜の罠", 0, "lovely"], d2: "ねばねば蜂蜜の罠で敵1体のすばやさを1段階低下させる。", ab: ["ガラマの執念", "ダメージを受けるたび、こうげきが1段階アップする。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRORCALERO_NAMES = ["オルカレロ・オルカラ", "オルカレロオルカラ", "おるかれろ・おるから", "おるかれろおるから", "オルカレロ・オルカラ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのオルカレロ・オルカラ", "Orcalero Orcala"];
export function brorcaleroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スニーカーシャチ", classId: "monster", elementId: "water", subElementId: "dark", hp: 264, atk: 38, spd: 37, form: "beast", species: "brorcalero", skin: "#23232e", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#38bdf8", s1: ["オルカレロ・キック", 216, "water"], d1: "白いスニーカーで敵1体を近距離から蹴り飛ばす。", s2: ["シャチの波乗り", 156, "water"], d2: "大きな波で敵全体を遠距離から押し流す。", ab: ["オルカレロの吸収", "与えたダメージの25%分、自分のHPを回復する。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const BRTRALALITA_NAMES = ["トララリタ・トラララ", "トララリタトラララ", "とららりた・とららら", "とららりたとららら", "トララリタ・トラララ（イタリアン・ブレインロット）", "イタリアン・ブレインロットのトララリタ・トラララ", "Tralalita Tralala"];
export function brtralalitaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピンクのサメ", classId: "monster", elementId: "lovely", subElementId: "water", hp: 246, atk: 35, spd: 41, form: "beast", species: "brtralalita", skin: "#a8d8f0", hair: "#f06292", primary: "#7fb8d8", secondary: "#ffffff", accent: "#f06292", s1: ["トララリタ・キック", 196, "lovely"], d1: "ピンクのスニーカーで敵1体を近距離から蹴る。25%の確率で相手を興奮状態にする。", s2: ["リボンの波", 148, "water"], d2: "リボンの波で敵全体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", ab: ["トララリタの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。呪文の連呼：生存する他のブレインロット味方1枚につき、与えるダメージが5%上がる。"] });
}
export const TTTHOMAS_NAMES = ["トーマス（きかんしゃトーマス）", "きかんしゃトーマスのトーマス", "きかんしゃとーます", "Thomas the Tank Engine"];
export function ttthomasCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "1番の青い機関車", classId: "monster", elementId: "metal", subElementId: "brave", hp: 258, atk: 36, spd: 34, form: "golem", species: "ttthomas", skin: "#c0c8d4", hair: "#23232e", primary: "#2a6db0", secondary: "#d92b3a", accent: "#f4c92f", s1: ["トーマスの突進", 214, "metal"], d1: "元気いっぱいの突進で敵1体を近距離から押し倒す。", s2: ["汽笛の号令", 0, "brave"], d2: "汽笛の号令で味方全体のこうげきを1段階アップさせる。", ab: ["トーマスの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTEDWARD_NAMES = ["エドワード（きかんしゃトーマス）", "きかんしゃトーマスのエドワード", "Edward the Blue Engine"];
export function ttedwardCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "2番の紳士機関車", classId: "monster", elementId: "metal", subElementId: "water", hp: 254, atk: 34, spd: 30, form: "golem", species: "ttedward", skin: "#c0c8d4", hair: "#23232e", primary: "#2a5a9a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["エドワードの牽引", 198, "metal"], d1: "力強い牽引で敵1体を近距離から引き倒す。", s2: ["エドワードの手当て", 168, "light"], d2: "優しい手当てで味方1体のHPを回復する。", ab: ["エドワードの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTHENRY_NAMES = ["ヘンリー（きかんしゃトーマス）", "きかんしゃトーマスのヘンリー", "Henry the Green Engine"];
export function tthenryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "3番の緑の機関車", classId: "monster", elementId: "metal", subElementId: "leaf", hp: 270, atk: 37, spd: 26, form: "golem", species: "tthenry", skin: "#c0c8d4", hair: "#23232e", primary: "#2e7d32", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ヘンリーの体当たり", 222, "metal"], d1: "大きな体当たりで敵1体を近距離から吹き飛ばす。", s2: ["森の汽笛", 152, "wind"], d2: "森に響く汽笛で敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["ヘンリーの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTGORDON_NAMES = ["ゴードン（きかんしゃトーマス）", "きかんしゃトーマスのゴードン", "Gordon the Big Engine"];
export function ttgordonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "4番の特急機関車", classId: "monster", elementId: "metal", subElementId: "battle", hp: 276, atk: 39, spd: 32, form: "golem", species: "ttgordon", skin: "#c0c8d4", hair: "#23232e", primary: "#2a6db0", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ゴードンの特急突進", 238, "metal"], d1: "特急の勢いで敵1体を近距離から轢き倒す。", s2: ["威厳の汽笛", 0, "battle"], d2: "威厳の汽笛で敵全体のこうげきを1段階低下させる。", ab: ["ゴードンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTJAMES_NAMES = ["ジェームス（きかんしゃトーマス）", "ジェームス", "じぇーむす", "きかんしゃトーマスのジェームス", "James the Red Engine"];
export function ttjamesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "5番の赤い機関車", classId: "monster", elementId: "metal", subElementId: "flame", hp: 252, atk: 37, spd: 35, form: "golem", species: "ttjames", skin: "#c0c8d4", hair: "#23232e", primary: "#c0272d", secondary: "#23232e", accent: "#f4c92f", s1: ["ジェームスの疾走", 208, "metal"], d1: "自慢の赤い車体で敵1体を近距離から突き倒す。20%の確率で相手を興奮状態にする。", s2: ["赤い車体の輝き", 160, "lovely"], d2: "ピカピカの車体の輝きで敵全体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", ab: ["ジェームスの急所", "クリティカル率が30%になる。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTPERCY_NAMES = ["パーシー（きかんしゃトーマス）", "きかんしゃトーマスのパーシー", "Percy the Small Engine"];
export function ttpercyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "6番の郵便機関車", classId: "monster", elementId: "metal", subElementId: "light", hp: 244, atk: 33, spd: 38, form: "golem", species: "ttpercy", skin: "#c0c8d4", hair: "#23232e", primary: "#3a9a4a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["パーシーの郵便配達", 186, "metal"], d1: "郵便配達の勢いで敵1体を近距離から押し倒す。", s2: ["夜の郵便列車", 146, "light"], d2: "夜の郵便列車の灯りで敵全体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", ab: ["パーシーの身捌き", "25%の確率で攻撃を回避する。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const BATCH44_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [BRTRALALERO_NAMES, brtralaleroCard], [BRBOMBARDIRO_NAMES, brbombardiroCard],
  [BRBALLERINA_NAMES, brballerinaCard], [BRCAPPUCCINO_NAMES, brcappuccinoCard],
  [BRPATAPIM_NAMES, brpatapimCard], [BRBONECA_NAMES, brbonecaCard],
  [BRLIRILI_NAMES, brliriliCard], [BRTRIPPI_NAMES, brtrippiCard],
  [BRFRIGO_NAMES, brfrigoCard], [BRBOMBOMBINI_NAMES, brbombombiniCard],
  [BRSIGMA_NAMES, brsigmaCard], [BRGARAM_NAMES, brgaramCard],
  [BRORCALERO_NAMES, brorcaleroCard], [BRTRALALITA_NAMES, brtralalitaCard],
  [TTTHOMAS_NAMES, ttthomasCard], [TTEDWARD_NAMES, ttedwardCard],
  [TTHENRY_NAMES, tthenryCard], [TTGORDON_NAMES, ttgordonCard],
  [TTJAMES_NAMES, ttjamesCard], [TTPERCY_NAMES, ttpercyCard],
];
export function batch44Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH44_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
