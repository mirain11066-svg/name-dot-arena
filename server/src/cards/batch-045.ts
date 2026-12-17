// @ts-nocheck
// バッチ45: きかんしゃトーマス残り14枚＋おさるのジョージ6枚
// カードデータ（作品別ファイル。旧 generate.ts L14667-L14762）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ45: きかんしゃトーマス残り14枚＋おさるのジョージ6枚 ----
// 追加済みなしのため対象20枚をそのまま追加。ふりがな・
// フリガナ・中黒なしでも召喚可（裸名が他作品と衝突する
// ものは collisions.ts の候補選択に回す）。各キャラ画像を
// 1人ずつ調べ、生成ドット絵19枚（背景あり・顔可視）を
// sprite.tsx FULL_CARD_ART に所有（ジョージのみ絵未生成）。
// 作品固有ギミック: トーマス「定時運行」（バッチ44と共通、
// battle.tsx ttOnTimeMult）、ジョージ「好奇心」（HPが減る
// ほど与ダメージ最大+30%、battle.tsx cgCuriosityMult）。
export const TTTOBY_NAMES = ["トビー（きかんしゃトーマス）", "きかんしゃトーマスのトビー", "とびー（きかんしゃとーます）", "Toby the Tram Engine"];
export function tttobyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "7番の路面機関車", classId: "monster", elementId: "metal", subElementId: "earth", hp: 246, atk: 33, spd: 28, form: "golem", species: "tttoby", skin: "#c0c8d4", hair: "#23232e", primary: "#8a5a2a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["トビーのベル", 150, "wind"], d1: "ベルの音色で敵全体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", s2: ["トビーの牽引", 202, "metal"], d2: "路面機関車の牽引で敵1体を近距離から押し倒す。", ab: ["トビーの身捌き", "25%の確率で攻撃を回避する。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTDUCK_NAMES = ["ダック（きかんしゃトーマス）", "ダック", "だっく", "きかんしゃトーマスのダック", "Duck the Great Western Engine"];
export function ttduckCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "8番の大西部機関車", classId: "monster", elementId: "metal", subElementId: "water", hp: 258, atk: 36, spd: 30, form: "golem", species: "ttduck", skin: "#c0c8d4", hair: "#23232e", primary: "#5a7a3a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ダックの貨物運搬", 212, "metal"], d1: "貨物運搬の勢いで敵1体を近距離から押し倒す。", s2: ["港の汽笛", 0, "water"], d2: "港に響く汽笛で敵全体のすばやさを1段階低下させる。", ab: ["ダックの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTDONALD_NAMES = ["ドナルド（きかんしゃトーマス）", "きかんしゃトーマスのドナルド", "どなるど（きかんしゃとーます）", "Donald the Scottish Engine"];
export function ttdonaldCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スコットランドの双子機関車", classId: "monster", elementId: "metal", subElementId: "ice", hp: 266, atk: 37, spd: 27, form: "golem", species: "ttdonald", skin: "#c0c8d4", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#7fd4e8", s1: ["ドナルドの雪かき", 218, "metal"], d1: "雪かきの勢いで敵1体を近距離から吹き飛ばす。20%の確率で相手を凍結状態にする。", s2: ["高原の汽笛", 156, "wind"], d2: "高原に響く汽笛で敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["ドナルドの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTDOUGLAS_NAMES = ["ダグラス（きかんしゃトーマス）", "きかんしゃトーマスのダグラス", "だぐらす（きかんしゃとーます）", "Douglas the Scottish Engine"];
export function ttdouglasCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スコットランドの双子機関車", classId: "monster", elementId: "metal", subElementId: "thunder", hp: 264, atk: 36, spd: 28, form: "golem", species: "ttdouglas", skin: "#c0c8d4", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ダグラスの救援", 152, "light"], d1: "救援の手配で味方全体のHPを回復する。", s2: ["ダグラスの突進", 208, "metal"], d2: "力強い突進で敵1体を近距離から押し倒す。", ab: ["ダグラスの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTOLIVER_NAMES = ["オリバー（きかんしゃトーマス）", "きかんしゃトーマスのオリバー", "おりばー（きかんしゃとーます）", "Oliver the Great Western Engine"];
export function ttoliverCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "11番の大西部機関車", classId: "monster", elementId: "metal", subElementId: "leaf", hp: 254, atk: 35, spd: 33, form: "golem", species: "ttoliver", skin: "#c0c8d4", hair: "#23232e", primary: "#2e7d32", secondary: "#d92b3a", accent: "#f4c92f", s1: ["オリバーの脱出", 222, "metal"], d1: "スクラップ置き場からの脱出の勢いで敵1体を近距離から突き倒す。20%の確率で相手を興奮状態にする。", s2: ["オリバーの手当て", 162, "light"], d2: "優しい手当てで味方1体のHPを回復する。", ab: ["オリバーの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTEMILY_NAMES = ["エミリー（きかんしゃトーマス）", "エミリー", "えみりー", "きかんしゃトーマスのエミリー", "Emily the Emerald Engine"];
export function ttemilyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エメラルドの機関車", classId: "monster", elementId: "metal", subElementId: "lovely", hp: 256, atk: 34, spd: 36, form: "golem", species: "ttemily", skin: "#c0c8d4", hair: "#23232e", primary: "#1a6a4a", secondary: "#f4c92f", accent: "#f06292", s1: ["エミリーの疾走", 210, "metal"], d1: "大きな動輪の疾走で敵1体を近距離から押し倒す。", s2: ["花畑の汽笛", 152, "lovely"], d2: "花畑に響く汽笛で敵全体を遠距離から惑わせる。25%の確率で相手を興奮状態にする。", ab: ["エミリーの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTHIRO_NAMES = ["ヒロ（きかんしゃトーマス）", "きかんしゃトーマスのヒロ", "ひろ（きかんしゃとーます）", "Hiro the Japanese Engine"];
export function tthiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "日本の機関車", classId: "monster", elementId: "metal", subElementId: "brave", hp: 274, atk: 39, spd: 29, form: "golem", species: "tthiro", skin: "#c0c8d4", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ヒロの力走", 234, "metal"], d1: "日本の機関車の力走で敵1体を近距離から轢き倒す。", s2: ["桜の汽笛", 0, "brave"], d2: "桜に響く汽笛で味方全体のこうげきを1段階アップさせる。", ab: ["ヒロの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTSPENCER_NAMES = ["スペンサー（きかんしゃトーマス）", "スペンサー", "すぺんさー", "きかんしゃトーマスのスペンサー", "Spencer the Silver Engine"];
export function ttspencerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "銀色の特急機関車", classId: "monster", elementId: "metal", subElementId: "wind", hp: 262, atk: 38, spd: 40, form: "golem", species: "ttspencer", skin: "#c0c8d4", hair: "#23232e", primary: "#c0c8d4", secondary: "#d92b3a", accent: "#38bdf8", s1: ["スペンサーの特急", 230, "metal"], d1: "銀色の特急の勢いで敵1体を近距離から突き倒す。", s2: ["銀の輝き", 160, "light"], d2: "磨かれた銀の車体の輝きで敵全体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", ab: ["スペンサーの先手", "常に先手で攻撃する。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTDIESEL_NAMES = ["ディーゼル（きかんしゃトーマス）", "きかんしゃトーマスのディーゼル", "でぃーぜる（きかんしゃとーます）", "Diesel the Devious Engine"];
export function ttdieselCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "意地悪なディーゼル機関車", classId: "monster", elementId: "metal", subElementId: "dark", hp: 252, atk: 36, spd: 32, form: "golem", species: "ttdiesel", skin: "#c0c8d4", hair: "#23232e", primary: "#23232e", secondary: "#3a3a4a", accent: "#d92b3a", s1: ["ディーゼルの悪だくみ", 0, "dark"], d1: "悪だくみの囁きで敵1体のこうげきを1段階低下させる。", s2: ["ディーゼルの押し出し", 206, "metal"], d2: "貨車の押し出しで敵1体を近距離から突き倒す。20%の確率で相手を恐怖状態にする。", ab: ["ディーゼルの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTBOCO_NAMES = ["ボコ（きかんしゃトーマス）", "ボコ", "ぼこ", "きかんしゃトーマスのボコ", "Boco the Diesel Engine"];
export function ttbocoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優しいディーゼル機関車", classId: "monster", elementId: "metal", subElementId: "thunder", hp: 268, atk: 35, spd: 26, form: "golem", species: "ttboco", skin: "#c0c8d4", hair: "#23232e", primary: "#3a9a4a", secondary: "#f4c92f", accent: "#38bdf8", s1: ["ボコの牽引", 214, "metal"], d1: "力強い牽引で敵1体を近距離から引き倒す。", s2: ["ボコの手当て", 166, "light"], d2: "優しい手当てで味方1体のHPを回復する。", ab: ["ボコの吸収", "与えたダメージの25%分、自分のHPを回復する。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTDAISY_NAMES = ["デイジー（きかんしゃトーマス）", "きかんしゃトーマスのデイジー", "でいじー（きかんしゃとーます）", "Daisy the Diesel Railcar"];
export function ttdaisyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "気位の高い気動車", classId: "monster", elementId: "metal", subElementId: "lovely", hp: 248, atk: 34, spd: 34, form: "golem", species: "ttdaisy", skin: "#c0c8d4", hair: "#23232e", primary: "#3a9a4a", secondary: "#f4c92f", accent: "#f06292", s1: ["デイジーの気まぐれ", 192, "faker"], d1: "気まぐれな言動で敵1体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", s2: ["デイジーの発車", 204, "metal"], d2: "気動車の発車の勢いで敵1体を近距離から押し倒す。", ab: ["デイジーの急所", "クリティカル率が30%になる。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTBILL_NAMES = ["ビル（きかんしゃトーマス）", "きかんしゃトーマスのビル", "びる（きかんしゃとーます）", "Bill the Twin Engine"];
export function ttbillCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "粘土山の双子機関車", classId: "monster", elementId: "metal", subElementId: "earth", hp: 244, atk: 33, spd: 37, form: "golem", species: "ttbill", skin: "#c0c8d4", hair: "#23232e", primary: "#f4c92f", secondary: "#d92b3a", accent: "#e8862a", s1: ["ビルのいたずら", 190, "metal"], d1: "いたずらの体当たりで敵1体を近距離から押し倒す。25%の確率で相手を興奮状態にする。", s2: ["粘土の山崩し", 148, "earth"], d2: "粘土の山を崩して敵全体を遠距離から埋める。20%の確率で相手を麻痺状態にする。", ab: ["ビルの執念", "ダメージを受けるたび、こうげきが1段階アップする。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTBEN_NAMES = ["ベン（きかんしゃトーマス）", "きかんしゃトーマスのベン", "べん（きかんしゃとーます）", "Ben the Twin Engine"];
export function ttbenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "粘土山の双子機関車", classId: "monster", elementId: "metal", subElementId: "wind", hp: 244, atk: 33, spd: 36, form: "golem", species: "ttben", skin: "#c0c8d4", hair: "#23232e", primary: "#f4c92f", secondary: "#d92b3a", accent: "#38bdf8", s1: ["ベンのいたずら", 196, "metal"], d1: "いたずらの体当たりで敵1体を近距離から押し倒す。20%の確率で相手を混乱状態にする。", s2: ["粘土の運搬", 154, "earth"], d2: "粘土の貨車をぶつけて敵全体を遠距離から押し流す。", ab: ["ベンの身捌き", "25%の確率で攻撃を回避する。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const TTREBECCA_NAMES = ["レベッカ（きかんしゃトーマス）", "きかんしゃトーマスのレベッカ", "れべっか（きかんしゃとーます）", "Rebecca the Yellow Engine"];
export function ttrebeccaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黄色い機関車", classId: "monster", elementId: "metal", subElementId: "light", hp: 260, atk: 35, spd: 31, form: "golem", species: "ttrebecca", skin: "#c0c8d4", hair: "#23232e", primary: "#f4c92f", secondary: "#1a6a4a", accent: "#e8862a", s1: ["レベッカの牽引", 216, "metal"], d1: "力強い牽引で敵1体を近距離から引き倒す。", s2: ["ひまわりの汽笛", 0, "light"], d2: "ひまわり畑に響く汽笛で敵全体のこうげきを1段階低下させる。", ab: ["レベッカの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。定時運行：HPが満タンの間、与えるダメージが15%上がる。"] });
}
export const CGGEORGE_NAMES = ["ジョージ（おさるのジョージ）", "おさるのジョージのジョージ", "じょーじ（おさるのじょーじ）", "Curious George"];
export function cggeorgeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "好奇心旺盛な小猿", classId: "monster", elementId: "leaf", subElementId: "lovely", hp: 242, atk: 34, spd: 42, form: "beast", species: "cggeorge", skin: "#e8c8a0", hair: "#8a5a2a", primary: "#8a5a2a", secondary: "#e8c8a0", accent: "#f4c92f", s1: ["ジョージのいたずら", 198, "leaf"], d1: "いたずらで敵1体を近距離から引っかく。25%の確率で相手を混乱状態にする。", s2: ["ジョージのバナナの皮", 150, "lovely"], d2: "バナナの皮をばらまいて敵全体を遠距離から転ばせる。20%の確率で相手を興奮状態にする。", ab: ["ジョージの身捌き", "25%の確率で攻撃を回避する。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGYELLOWHAT_NAMES = ["黄色い帽子のおじさん", "きいろいぼうしのおじさん", "黄色い帽子のおじさん（おさるのジョージ）", "おさるのジョージの黄色い帽子のおじさん", "Man with the Yellow Hat"];
export function cgyellowhatCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黄色い帽子の探検家", classId: "hero", elementId: "brave", subElementId: "earth", hp: 258, atk: 35, spd: 30, form: "humanoid", species: "cgyellowhat", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f4c92f", secondary: "#f4c92f", accent: "#e8862a", s1: ["探検家のロープ", 208, "earth"], d1: "探検家のロープで敵1体を遠距離から捕らえる。", s2: ["黄色い帽子の号令", 0, "brave"], d2: "黄色い帽子の号令で味方全体のこうげきを1段階アップさせる。", ab: ["黄色い帽子の絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGDOORMAN_NAMES = ["ドアマン（おさるのジョージ）", "ドアマン", "どあまん", "おさるのジョージのドアマン", "The Doorman"];
export function cgdoormanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マンションのドアマン", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 250, atk: 32, spd: 28, form: "humanoid", species: "cgdoorman", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#c0272d", secondary: "#f4c92f", accent: "#f4c92f", s1: ["ドアマンのお出迎え", 0, "lovely"], d1: "丁寧なお出迎えで敵全体のすばやさを1段階低下させる。", s2: ["ハンディの散歩", 188, "normal"], d2: "愛犬ハンディとの散歩の勢いで敵1体を近距離から押し倒す。", ab: ["ドアマンの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGWISEMAN_NAMES = ["ワイズマン博士", "わいずまんはかせ", "ワイズマン博士（おさるのジョージ）", "おさるのジョージのワイズマン博士", "Professor Wiseman"];
export function cgwisemanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "科学博物館の博士", classId: "mage", elementId: "psycho", subElementId: "thunder", hp: 246, atk: 36, spd: 27, form: "humanoid", species: "cgwiseman", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#38bdf8", accent: "#f4c92f", s1: ["ワイズマンの実験", 214, "psycho"], d1: "科学実験の光で敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["科学の講義", 156, "thunder"], d2: "科学の講義で敵全体を遠距離から圧倒する。", ab: ["ワイズマンの急所", "クリティカル率が30%になる。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGPISGHETTI_NAMES = ["ピスゲッティさん", "ぴすげってぃさん", "ピスゲッティ", "ピスゲッティさん（おさるのジョージ）", "Chef Pisghetti"];
export function cgpisghettiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イタリア料理店のシェフ", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 262, atk: 34, spd: 24, form: "humanoid", species: "cgpisghetti", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#ffffff", secondary: "#c0272d", accent: "#3a9a4a", s1: ["ピスゲッティのパスタ", 166, "flame"], d1: "特製パスタで味方全体のHPを回復する。", s2: ["ピスゲッティのフライパン", 212, "metal"], d2: "熱いフライパンで敵1体を近距離から叩く。20%の確率で相手をやけど状態にする。", ab: ["ピスゲッティの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGGNOCCHI_NAMES = ["ニョッキ（おさるのジョージ）", "ニョッキ", "にょっき", "おさるのジョージのニョッキ", "Gnocchi the Cat"];
export function cggnocchiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レストランの猫", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 240, atk: 33, spd: 39, form: "beast", species: "cggnocchi", skin: "#e8c8a0", hair: "#b08a5a", primary: "#d8b088", secondary: "#38bdf8", accent: "#38bdf8", s1: ["ニョッキの爪", 194, "lovely"], d1: "猫の爪で敵1体を近距離から引っかく。", s2: ["ニョッキの毛づくろい", 160, "light"], d2: "毛づくろいの癒しで味方1体のHPを回復する。", ab: ["ニョッキの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const BATCH45_CARDS: [string[], (name: string) => GeneratedCard][] = [[TTTOBY_NAMES, tttobyCard], [TTDUCK_NAMES, ttduckCard], [TTDONALD_NAMES, ttdonaldCard], [TTDOUGLAS_NAMES, ttdouglasCard], [TTOLIVER_NAMES, ttoliverCard], [TTEMILY_NAMES, ttemilyCard], [TTHIRO_NAMES, tthiroCard], [TTSPENCER_NAMES, ttspencerCard], [TTDIESEL_NAMES, ttdieselCard], [TTBOCO_NAMES, ttbocoCard], [TTDAISY_NAMES, ttdaisyCard], [TTBILL_NAMES, ttbillCard], [TTBEN_NAMES, ttbenCard], [TTREBECCA_NAMES, ttrebeccaCard], [CGGEORGE_NAMES, cggeorgeCard], [CGYELLOWHAT_NAMES, cgyellowhatCard], [CGDOORMAN_NAMES, cgdoormanCard], [CGWISEMAN_NAMES, cgwisemanCard], [CGPISGHETTI_NAMES, cgpisghettiCard], [CGGNOCCHI_NAMES, cggnocchiCard]];
export function batch45Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH45_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
