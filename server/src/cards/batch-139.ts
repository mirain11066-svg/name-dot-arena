// @ts-nocheck
// バッチ139: ベルセルク続き20枚 (ゾッド〜ラクシャス)。新ギミック「因果律の支配」(ゴッドハンド同士で+10%/体、battle.tsx bsr139Mult) +「蝕を生き延びた絆」拡張。
// カードデータ（作品別ファイル。旧 generate.ts L22837-L22924）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ139: ベルセルク続き20枚 (ゾッド〜ラクシャス)。新ギミック「因果律の支配」(ゴッドハンド同士で+10%/体、battle.tsx bsr139Mult) +「蝕を生き延びた絆」拡張。
export const B139_0_NAMES = ["ゾッド", "ぞっど", "ゾッド（ベルセルク）", "ベルセルクのゾッド", "不死のゾッド", "ノスフェラトゥ・ゾッド", "Zodd"];
export function b139_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不死のゾッド", classId: "fighter", elementId: "dark", subElementId: "battle", hp: 294, atk: 46, spd: 38, form: "humanoid", species: "bsrzodd", skin: "#c88a5a", hair: "#1a1a22", primary: "#23232e", secondary: "#5a3a2a", accent: "#d92b3a", s1: ["不死の剣撃", 292, "battle"], d1: "三百年戦い続けた大剣で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。恐怖状態の相手への威力が1.5倍になる。", s2: ["使徒の咆哮", 168, "dark"], d2: "獣の使徒形態の咆哮で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["不死身", "毎ターン終了時、HPが70回復する。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_1_NAMES = ["ワイアルド", "わいあるど", "ワイアルド（ベルセルク）", "ベルセルクのワイアルド", "Wyald"];
export function b139_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒犬騎士団団長", classId: "fighter", elementId: "horror", subElementId: "dark", hp: 290, atk: 45, spd: 36, form: "humanoid", species: "bsrwyald", skin: "#8a5a42", hair: "#1a1a22", primary: "#23232e", secondary: "#3a3a4a", accent: "#d92b3a", s1: ["黒犬の爪撃", 290, "horror"], d1: "原始人のような剛腕の爪で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["エンジョイ＆エキサイティング", 166, "dark"], d2: "享楽の狂騒で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["黒犬の団長", "受けるダメージが常に20%減る。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_2_NAMES = ["ロシーヌ", "ろしーぬ", "ロシーヌ（ベルセルク）", "ベルセルクのロシーヌ", "Rosine"];
export function b139_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霧の谷の妖精", classId: "mage", elementId: "wind", subElementId: "creepy", hp: 256, atk: 42, spd: 49, form: "humanoid", species: "bsrrosine", skin: "#ffe3d0", hair: "#8a7a5a", primary: "#a89878", secondary: "#7fe8c8", accent: "#f4c92f", s1: ["音速の妖精針", 288, "wind"], d1: "音速で飛ぶ妖精の針で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["妖精の鱗粉嵐", 166, "creepy"], d2: "蛾の翅の鱗粉で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["霧の谷の女王", "25%の確率で攻撃を回避する。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_3_NAMES = ["モズグス", "もずぐす", "モズグス（ベルセルク）", "ベルセルクのモズグス", "Mozgus"];
export function b139_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "血の経典", classId: "priest", elementId: "light", subElementId: "flame", hp: 284, atk: 44, spd: 34, form: "humanoid", species: "bsrmozgus", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#ffffff", secondary: "#f4c92f", accent: "#d92b3a", s1: ["聖書の背の裁き", 290, "light"], d1: "分厚い聖書の背で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["千の炎", 168, "flame"], d2: "天使の翼から放つ千の炎で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", ab: ["狂信の頂礼", "状態異常の間、与えるダメージが1.5倍になる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_4_NAMES = ["ボイド", "ぼいど", "ボイド（ベルセルク）", "ベルセルクのボイド", "Void (Berserk)"];
export function b139_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天使長", classId: "mage", elementId: "dark", subElementId: "horror", hp: 292, atk: 46, spd: 37, form: "humanoid", species: "bsrvoid", skin: "#b8a898", hair: "#8a2432", primary: "#23232e", secondary: "#3a3a4a", accent: "#8a5ac8", s1: ["因果律の烙印", 294, "dark"], d1: "生贄の烙印を刻む因果律で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。恐怖状態の相手への威力が1.5倍になる。", s2: ["次元の鏡", 168, "horror"], d2: "次元を歪める鏡で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["ゴッドハンドの主導者", "自分の攻撃は状態異常耐性・無効化を無視する。因果律の支配：自分以外のゴッドハンドの味方が場にいるほど、与えるダメージが1体につき10%上がる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_5_NAMES = ["スラン", "すらん", "スラン（ベルセルク）", "ベルセルクのスラン", "Slan"];
export function b139_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "胎海の娼姫", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 286, atk: 45, spd: 44, form: "humanoid", species: "bsrslan", skin: "#ffe3d0", hair: "#2e5a3a", primary: "#23232e", secondary: "#8a5ac8", accent: "#d92b3a", s1: ["闇の子の抱擁", 292, "dark"], d1: "闇の子宮の抱擁で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["蝙蝠翼の嵐", 166, "lovely"], d2: "蝙蝠の翼の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["胎海の娼姫", "攻撃を回避されると、こうげきが3段階上がる。因果律の支配：自分以外のゴッドハンドの味方が場にいるほど、与えるダメージが1体につき10%上がる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_6_NAMES = ["ユービック", "ゆーびっく", "ユービック（ベルセルク）", "ベルセルクのユービック", "Ubik"];
export function b139_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "嘲笑うゴッドハンド", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 272, atk: 43, spd: 46, form: "humanoid", species: "bsrubik", skin: "#a8c8d8", hair: "#37a8d9", primary: "#2e5a7a", secondary: "#ffffff", accent: "#f4c92f", s1: ["過去の幻影", 288, "psycho"], d1: "過去の映像を再現する幻影で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["闇を切り裂く夢", 166, "faker"], d2: "光の鷹の夢を送り敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["饒舌な嘲笑", "クリティカル率が30%になる。因果律の支配：自分以外のゴッドハンドの味方が場にいるほど、与えるダメージが1体につき10%上がる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_7_NAMES = ["コンラッド", "こんらっど", "コンラッド（ベルセルク）", "ベルセルクのコンラッド", "Conrad (Berserk)"];
export function b139_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "疫病を運ぶゴッドハンド", classId: "mage", elementId: "creepy", subElementId: "dark", hp: 288, atk: 44, spd: 33, form: "humanoid", species: "bsrconrad", skin: "#d8c8b8", hair: "#8a7a5a", primary: "#5a4a3a", secondary: "#3a3a4a", accent: "#7fe8c8", s1: ["疫病の鼠群", 168, "creepy"], d1: "疫病を運ぶ鼠の群れで敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["必然の祭壇", 290, "dark"], d2: "蝕の祭壇の必然で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["寡黙な必然", "受けるダメージが常に20%減る。因果律の支配：自分以外のゴッドハンドの味方が場にいるほど、与えるダメージが1体につき10%上がる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_8_NAMES = ["フェムト（ベルセルク）", "ベルセルクのフェムト", "闇の鷹", "渇望の福王", "Femto (Berserk)"];
export function b139_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の鷹", classId: "knight", elementId: "dark", subElementId: "brave", hp: 294, atk: 46, spd: 45, form: "humanoid", species: "bsrfemto", skin: "#ffe3d0", hair: "#1a1a22", primary: "#111118", secondary: "#23232e", accent: "#8a2432", s1: ["空間圧縮", 294, "dark"], d1: "空間を質量化して握り潰し敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。恐怖状態の相手への威力が1.5倍になる。", s2: ["黒い翼の旋風", 168, "brave"], d2: "マント状の黒い翼で敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["渇望の福王", "すばやさに関係なく先に行動する。因果律の支配：自分以外のゴッドハンドの味方が場にいるほど、与えるダメージが1体につき10%上がる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_9_NAMES = ["リッケルト", "りっけると", "リッケルト（ベルセルク）", "ベルセルクのリッケルト", "Rickert"];
export function b139_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣の丘の鍛冶屋", classId: "ranger", elementId: "earth", subElementId: "metal", hp: 264, atk: 41, spd: 42, form: "humanoid", species: "bsrrickert", skin: "#ffe3d0", hair: "#a87a4a", primary: "#8a5a3a", secondary: "#c8b898", accent: "#37a8d9", s1: ["リッケルトのボウガン", 286, "earth"], d1: "ボウガンの名手の矢で敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["鍛冶屋の炸裂弾", 166, "metal"], d2: "自作の炸裂弾で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["剣の丘の墓標", "味方のHPを回復すると、自分もその半分回復する。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_10_NAMES = ["エリカ（ベルセルク）", "ベルセルクのエリカ", "Erica (Berserk)"];
export function b139_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゴドーの孫娘", classId: "priest", elementId: "lovely", subElementId: "leaf", hp: 254, atk: 38, spd: 43, form: "humanoid", species: "bsrerica", skin: "#ffe3d0", hair: "#c89858", primary: "#a8d8f0", secondary: "#ffffff", accent: "#f28ab8", s1: ["エリカの手当て", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["丘の花束", 284, "lovely"], d2: "剣の丘に供える花束で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["鍛冶屋の孫娘", "毎ターン終了時、HPが70回復する。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_11_NAMES = ["ガストン", "がすとん", "ガストン（ベルセルク）", "ベルセルクのガストン", "Gaston (Berserk)"];
export function b139_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "切り込み隊副隊長", classId: "swordsman", elementId: "earth", subElementId: "brave", hp: 272, atk: 42, spd: 40, form: "humanoid", species: "bsrgaston", skin: "#f2c79b", hair: "#2a2a32", primary: "#5a7a3a", secondary: "#c8ccd8", accent: "#f4c92f", s1: ["切り込み隊の剣", 288, "brave"], d1: "切り込み隊副隊長の剣で敵1体を近距離から斬る。20%の確率で相手を麻痺状態にする。", s2: ["仕立て屋の針仕事", 164, "earth"], d2: "器用な針仕事の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["人情の副隊長", "場にいる間、味方全体のこうげきが1.15倍になる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_12_NAMES = ["ジュドー（ベルセルク）", "ベルセルクのジュドー", "Judeau"];
export function b139_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鷹の団の参謀", classId: "assassin", elementId: "wind", subElementId: "brave", hp: 274, atk: 43, spd: 48, form: "humanoid", species: "bsrjudeau", skin: "#ffe3d0", hair: "#e8b84a", primary: "#2e7d32", secondary: "#c8ccd8", accent: "#37a8d9", s1: ["百発百中の投げナイフ", 290, "wind"], d1: "百発百中の投げナイフで敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["二刀のカトラス", 166, "brave"], d2: "二刀のカトラスの舞いで敵全体を近距離から斬る。20%の確率で相手を混乱状態にする。", ab: ["多才な参謀", "クリティカル率が30%になる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_13_NAMES = ["ピピン", "ぴぴん", "ピピン（ベルセルク）", "ベルセルクのピピン", "Pippin (Berserk)"];
export function b139_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鷹の団随一の巨漢", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 292, atk: 45, spd: 35, form: "humanoid", species: "bsrpippin", skin: "#d8a878", hair: "#1a1a22", primary: "#5a4a3a", secondary: "#c8ccd8", accent: "#8a2432", s1: ["モーニングスター", 292, "battle"], d1: "巨大なモーニングスターで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ウォーハンマーの地響き", 168, "earth"], d2: "ウォーハンマーの地響きで敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["寡黙な巨漢", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_14_NAMES = ["コルカス", "こるかす", "コルカス（ベルセルク）", "ベルセルクのコルカス", "Corkus"];
export function b139_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元盗賊団団長", classId: "swordsman", elementId: "faker", subElementId: "dark", hp: 266, atk: 41, spd: 41, form: "humanoid", species: "bsrcorkus", skin: "#f2c79b", hair: "#2a2a32", primary: "#3a3a4a", secondary: "#8a5a3a", accent: "#f4c92f", s1: ["コルカスの剣", 286, "faker"], d1: "ハイエナ根性の剣で敵1体を近距離から斬る。20%の確率で相手を混乱状態にする。", s2: ["千人長の号令", 164, "dark"], d2: "千人長の号令で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["出世欲の千人長", "攻撃を回避されると、こうげきが3段階上がる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_15_NAMES = ["ルカ（ベルセルク）", "ベルセルクのルカ", "Luca (Berserk)"];
export function b139_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "難民キャンプの姉御", classId: "priest", elementId: "lovely", subElementId: "light", hp: 262, atk: 39, spd: 40, form: "humanoid", species: "bsrluca", skin: "#ffe3d0", hair: "#4a2a1a", primary: "#8a5a3a", secondary: "#f8c8dc", accent: "#f4c92f", s1: ["ルカの手料理", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["姉御の叱咤", 284, "lovely"], d2: "姉御肌の叱咤で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["みんなの姉御", "味方のHPを回復すると、自分もその半分回復する。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_16_NAMES = ["ニーナ（ベルセルク）", "ベルセルクのニーナ", "Nina (Berserk)"];
export function b139_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "儚き乙女", classId: "priest", elementId: "water", subElementId: "lovely", hp: 256, atk: 38, spd: 42, form: "humanoid", species: "bsrnina", skin: "#ffe8e0", hair: "#2a2a32", primary: "#5a6a8a", secondary: "#c8d8f0", accent: "#f28ab8", s1: ["ニーナの祈り", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["儚い願い", 284, "water"], d2: "儚い願いの波紋で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["儚き命", "状態異常の間、与えるダメージが1.5倍になる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_17_NAMES = ["アザン", "あざん", "アザン（ベルセルク）", "ベルセルクのアザン", "Azan"];
export function b139_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "聖鉄鎖騎士団副団長", classId: "knight", elementId: "light", subElementId: "metal", hp: 280, atk: 43, spd: 38, form: "humanoid", species: "bsrazan", skin: "#f2c79b", hair: "#6e3a1a", primary: "#c8ccd8", secondary: "#ffffff", accent: "#37a8d9", s1: ["鉄の長杖", 288, "metal"], d1: "金属の長杖の武術で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["騎士の心得", 166, "light"], d2: "騎士道の心得で敵全体を近距離から打つ。20%の確率で相手を封印状態にする。", ab: ["橋の騎士", "受けるダメージが常に20%減る。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_18_NAMES = ["グルンベルド", "ぐるんべるど", "グルンベルド（ベルセルク）", "ベルセルクのグルンベルド", "炎の巨竜", "Grunbeld"];
export function b139_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎の巨竜", classId: "knight", elementId: "flame", subElementId: "dragon", hp: 294, atk: 46, spd: 36, form: "humanoid", species: "bsrgrunbeld", skin: "#f2c79b", hair: "#d92b1a", primary: "#8a2432", secondary: "#c8ccd8", accent: "#e8862a", s1: ["巨竜の戦鎚", 294, "dragon"], d1: "巨大な戦鎚で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。恐怖状態の相手への威力が1.5倍になる。", s2: ["鋼玉竜の炎", 168, "flame"], d2: "鋼玉の結晶をまとう巨竜の炎で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", ab: ["炎竜の騎士", "場にいる間、敵全体の与えるダメージが0.9倍になる。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B139_19_NAMES = ["ラクシャス", "らくしゃす", "ラクシャス（ベルセルク）", "ベルセルクのラクシャス", "夜魔", "Rakshas"];
export function b139_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜魔", classId: "assassin", elementId: "dark", subElementId: "creepy", hp: 270, atk: 44, spd: 49, form: "humanoid", species: "bsrrakshas", skin: "#e8e8f0", hair: "#1a1a22", primary: "#111118", secondary: "#23232e", accent: "#ffffff", s1: ["夜魔の暗殺", 292, "dark"], d1: "気配を消した暗殺術で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["吹き矢の撹乱", 166, "creepy"], d2: "吹き矢で敵全体を遠距離から撃つ。20%の確率で相手を混乱状態にする。", ab: ["グリフィスの首を狙う者", "25%の確率で攻撃を回避する。蝕を生き延びた絆：自分以外のベルセルクの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH139_CARDS: [string[], (name: string) => GeneratedCard][] = [[B139_0_NAMES, b139_0Card], [B139_1_NAMES, b139_1Card], [B139_2_NAMES, b139_2Card], [B139_3_NAMES, b139_3Card], [B139_4_NAMES, b139_4Card], [B139_5_NAMES, b139_5Card], [B139_6_NAMES, b139_6Card], [B139_7_NAMES, b139_7Card], [B139_8_NAMES, b139_8Card], [B139_9_NAMES, b139_9Card], [B139_10_NAMES, b139_10Card], [B139_11_NAMES, b139_11Card], [B139_12_NAMES, b139_12Card], [B139_13_NAMES, b139_13Card], [B139_14_NAMES, b139_14Card], [B139_15_NAMES, b139_15Card], [B139_16_NAMES, b139_16Card], [B139_17_NAMES, b139_17Card], [B139_18_NAMES, b139_18Card], [B139_19_NAMES, b139_19Card]];
export function batch139Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH139_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
