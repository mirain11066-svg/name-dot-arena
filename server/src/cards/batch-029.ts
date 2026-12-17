// @ts-nocheck
// バッチ29: 黒神話：悟空残り9 + FGO11
// カードデータ（作品別ファイル。旧 generate.ts L12947-L13052）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ29: 黒神話：悟空残り9 + FGO11 ----
// アルトリア・ギルガメッシュ・エミヤ・クー・フーリン・
// ジャンヌ・ダルクは既存のFateカードと同一人物のため無視し、
// FGO続き（坂田金時〜BB）を繰り上げ。牛魔王／沖田総司／
// 宮本武蔵／織田信長／マーリンは他作品の同名カードがあるため
// 作品名つき正規名＋collisions.ts候補選択に登録（裸名・
// ふりがなで候補表示）。全20枚とも生成ドット絵（背景あり・
// 顔可視）を sprite.tsx FULL_CARD_ART に所有。
export const BMWUMEI_NAMES = ["五妹", "うーめい", "ウーメイ", "ごめい", "ゴメイ", "五妹（黒神話：悟空）", "Fifth Sister"];
export function bmwWumeiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盤糸洞の五女", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 250, atk: 35, spd: 41, form: "humanoid", species: "bmwwumei", skin: "#ffe0d0", hair: "#23232e", primary: "#5e2a8a", secondary: "#1a6d5a", accent: "#f4c92f", s1: ["五妹の毒爪", 240, "dark"], d1: "毒を帯びた爪で敵1体を近距離から切り裂く。25%の確率で相手を毒状態にする。", s2: ["糸繰りの舞", 165, "creepy"], d2: "繰り出した糸で敵全体を遠距離から絡める。20%の確率で相手を麻痺状態にする。", ab: ["五妹の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const BMWLIUMEI_NAMES = ["六妹", "りゅうめい", "リュウメイ", "ろくめい", "ロクメイ", "六妹（黒神話：悟空）", "Sixth Sister"];
export function bmwLiumeiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盤糸洞の末妹", classId: "mage", elementId: "lovely", subElementId: "creepy", hp: 235, atk: 32, spd: 45, form: "humanoid", species: "bmwliumei", skin: "#ffe0d0", hair: "#23232e", primary: "#c9a06a", secondary: "#9a7bff", accent: "#7cc7ff", s1: ["六妹の糸玉", 225, "lovely"], d1: "糸玉を敵1体へ遠距離から投げつける。25%の確率で相手を混乱状態にする。", s2: ["水辺の子守唄", 160, "lovely"], d2: "子守唄の響きで味方全体のHPを回復する。", ab: ["末妹の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const BMWZIZHUER_NAMES = ["紫蛛児", "ししゅじ", "シシュジ", "紫蛛児（黒神話：悟空）", "Violet Spider"];
export function bmwZizhuerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盤糸洞の母", classId: "monster", elementId: "creepy", subElementId: "dark", hp: 300, atk: 39, spd: 33, form: "humanoid", species: "bmwzizhuer", skin: "#f2e2d8", hair: "#23232e", primary: "#3a1a5e", secondary: "#23232e", accent: "#9a7bff", s1: ["紫蛛の顎", 260, "creepy"], d1: "巨大な蜘蛛の顎で敵1体を近距離から噛み砕く。25%の確率で相手を毒状態にする。使用後は1ターン休む。", s2: ["盤糸洞の網", 175, "dark"], d2: "洞窟いっぱいの網で敵全体を遠距離から覆う。20%の確率で相手を呪い状態にする。", ab: ["母蜘蛛の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const BMWHONGYI_NAMES = ["紅依", "こうい", "コウイ", "ほんいー", "ホンイー", "紅依（黒神話：悟空）", "Hong Yi"];
export function bmwHongyiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅衣の蜘蛛精", classId: "assassin", elementId: "flame", subElementId: "creepy", hp: 265, atk: 37, spd: 39, form: "humanoid", species: "bmwhongyi", skin: "#ffe8e0", hair: "#23232e", primary: "#c0272d", secondary: "#23232e", accent: "#f4c92f", s1: ["紅依の炎爪", 250, "flame"], d1: "炎をまとった爪で敵1体を近距離から切り裂く。25%の確率で相手をやけど状態にする。", s2: ["紅の糸雨", 170, "flame"], d2: "紅い糸の雨で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["紅衣の吸収", "与えたダメージの25%だけ自分のHPが回復する。"] });
}
export const BMWPINPIN_NAMES = ["萍萍", "ぴんぴん", "ピンピン", "へいへい", "ヘイヘイ", "萍萍（黒神話：悟空）", "Pingping"];
export function bmwPinpinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水辺の蜘蛛精", classId: "mage", elementId: "water", subElementId: "lovely", hp: 240, atk: 33, spd: 36, form: "humanoid", species: "bmwpinpin", skin: "#ffe0d0", hair: "#23232e", primary: "#f6e3c0", secondary: "#7ac74f", accent: "#7cc7ff", s1: ["萍萍の水糸", 230, "water"], d1: "水をまとった糸で敵1体を遠距離から縛る。25%の確率で相手を麻痺状態にする。", s2: ["萍萍の手当て", 175, "lovely"], d2: "萍萍の手当てで味方1体のHPを回復する。", ab: ["萍萍の加護", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const BMWNIUMOWANG_NAMES = ["牛魔王（黒神話：悟空）", "ぎゅうまおう（黒神話：悟空）", "黒神話の牛魔王", "平天大聖", "へいてんたいせい", "Bull Demon King"];
export function bmwNiumowangCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "平天大聖", classId: "monster", elementId: "earth", subElementId: "dark", hp: 320, atk: 40, spd: 26, form: "humanoid", species: "bmwniumowang", skin: "#8a6a4a", hair: "#23232e", primary: "#3a2a1a", secondary: "#5d4037", accent: "#d92b3a", s1: ["平天大聖の角", 270, "earth"], d1: "巨大な角で敵1体を近距離から突き上げる。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["牛魔王の咆哮", 180, "earth"], d2: "大地を揺らす咆哮で敵全体を近距離から吹き飛ばす。20%の確率で相手を混乱状態にする。", ab: ["平天の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const BMWTIESHAN_NAMES = ["鉄扇公主", "てっせんこうしゅ", "テッセンコウシュ", "鉄扇公主（黒神話：悟空）", "Princess Iron Fan"];
export function bmwTieshanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "芭蕉扇の公主", classId: "mage", elementId: "wind", subElementId: "flame", hp: 270, atk: 36, spd: 38, form: "humanoid", species: "bmwtieshan", skin: "#fff0e8", hair: "#e8ecf2", primary: "#e8ecf2", secondary: "#7cc7ff", accent: "#c0272d", s1: ["芭蕉扇の突風", 245, "wind"], d1: "芭蕉扇の突風で敵1体を遠距離から吹き飛ばす。25%の確率で相手を混乱状態にする。", s2: ["鉄扇の旋風", 175, "wind"], d2: "渦巻く旋風で敵全体を遠距離から巻き上げる。20%の確率で相手を麻痺状態にする。", ab: ["公主の扇技", "クリティカル率が30%になる。"] });
}
export const BMWHONGHAIER_NAMES = ["紅孩児", "こうがいじ", "コウガイジ", "紅孩児（黒神話：悟空）", "聖嬰大王", "せいえいたいおう", "Red Boy"];
export function bmwHonghaierCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "聖嬰大王", classId: "hero", elementId: "flame", subElementId: "battle", hp: 260, atk: 38, spd: 44, form: "humanoid", species: "bmwhonghaier", skin: "#ffe0d0", hair: "#23232e", primary: "#c0272d", secondary: "#f4c92f", accent: "#e07b2a", s1: ["火尖槍", 255, "flame"], d1: "炎の槍で敵1体を近距離から貫く。25%の確率で相手をやけど状態にする。", s2: ["三昧真火", 185, "flame"], d2: "消えない真火で敵全体を遠距離から焼き尽くす。20%の確率で相手をやけど状態にする。", ab: ["聖嬰の執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const BMWHUANGMEI_NAMES = ["黄眉大王", "こうびだいおう", "コウビダイオウ", "黄眉", "こうび", "黄眉大王（黒神話：悟空）", "Yellowbrow"];
export function bmwHuangmeiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小雷音寺の主", classId: "mage", elementId: "light", subElementId: "dark", hp: 310, atk: 39, spd: 28, form: "humanoid", species: "bmwhuangmei", skin: "#e8c8a8", hair: "#f4c92f", primary: "#c9862a", secondary: "#5d4037", accent: "#f4c92f", s1: ["金鐃の響き", 250, "light"], d1: "金鐃の響きで敵1体を遠距離から閉じ込める。25%の確率で相手を麻痺状態にする。", s2: ["黄眉の説法", 0, "light"], d2: "説法の声で味方全体のこうげきを1段階アップさせる。", ab: ["小雷音の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const FGOMASH_NAMES = ["マシュ・キリエライト", "ましゅ・きりえらいと", "マシュキリエライト", "ましゅきりえらいと", "マシュ（FGO）", "Mash Kyrielight"];
export function fgoMashCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盾の騎士", classId: "knight", elementId: "light", subElementId: "metal", hp: 295, atk: 34, spd: 32, form: "humanoid", species: "fgomash", skin: "#ffe0d0", hair: "#e8c8d8", primary: "#23232e", secondary: "#5e2a8a", accent: "#9a7bff", s1: ["盾の突進", 235, "metal"], d1: "巨大な盾で敵1体へ近距離から突進する。25%の確率で相手を麻痺状態にする。", s2: ["決意の盾", 170, "light"], d2: "決意の光で味方全体のHPを回復する。", ab: ["盾騎士の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const FGOJEANNEALTER_NAMES = ["ジャンヌ・ダルク〔オルタ〕", "じゃんぬ・だるくおるた", "ジャンヌオルタ", "じゃんぬおるた", "ジャンヌ・ダルク（オルタ）", "Jeanne d'Arc Alter"];
export function fgoJeanneAlterCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜の魔女", classId: "knight", elementId: "flame", subElementId: "dark", hp: 280, atk: 39, spd: 36, form: "humanoid", species: "fgojeannealter", skin: "#ffe8e0", hair: "#e8ecf2", primary: "#23232e", secondary: "#5e2a8a", accent: "#d92b3a", s1: ["吼え立てよ、我が憤怒", 265, "flame"], d1: "憤怒の炎で敵1体を遠距離から焼き尽くす。25%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["竜の旗", 180, "dark"], d2: "竜の旗を振るい敵全体を近距離から薙ぎ払う。20%の確率で相手を恐怖状態にする。", ab: ["竜魔女の執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const FGONERO_NAMES = ["ネロ・クラウディウス", "ねろ・くらうでぃうす", "ネロクラウディウス", "ねろくらうでぃうす", "ネロ（FGO）", "Nero Claudius"];
export function fgoNeroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ローマの皇帝", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 265, atk: 37, spd: 38, form: "humanoid", species: "fgonero", skin: "#ffe0d0", hair: "#f6c945", primary: "#c0272d", secondary: "#ffffff", accent: "#f4c92f", s1: ["陛下の剣", 245, "flame"], d1: "深紅の剣で敵1体を近距離から斬る。25%の確率で相手をやけど状態にする。", s2: ["黄金劇場", 175, "lovely"], d2: "黄金劇場の歌声で敵全体を遠距離から魅了する。20%の確率で相手を興奮状態にする。", ab: ["皇帝の歌声", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const FGOOKITA_NAMES = ["沖田総司（FGO）", "おきたそうじ（FGO）", "FGOの沖田総司", "沖田総司（Fate）", "Okita Souji (FGO)"];
export function fgoOkitaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "新選組一番隊隊長", classId: "swordsman", elementId: "wind", subElementId: "battle", hp: 250, atk: 38, spd: 47, form: "humanoid", species: "fgookita", skin: "#ffe0d0", hair: "#f6e3a1", primary: "#f49ac1", secondary: "#c0275e", accent: "#23232e", s1: ["無明三段突き", 260, "wind"], d1: "神速の三段突きで敵1体を近距離から貫く。25%の確率で相手を恐怖状態にする。", s2: ["桜吹雪の斬撃", 170, "wind"], d2: "桜吹雪とともに敵全体を遠距離から斬る。20%の確率で相手を混乱状態にする。", ab: ["沖田の急所", "クリティカル率が30%になる。"] });
}
export const FGOMUSASHI_NAMES = ["宮本武蔵（FGO）", "みやもとむさし（FGO）", "FGOの宮本武蔵", "宮本武蔵（Fate）", "Miyamoto Musashi (FGO)"];
export function fgoMusashiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "二天一流", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 275, atk: 39, spd: 42, form: "humanoid", species: "fgomusashi", skin: "#ffe0d0", hair: "#e8d8e8", primary: "#c0272d", secondary: "#26355e", accent: "#ffffff", s1: ["六道五輪・倶利伽羅天象", 270, "battle"], d1: "仁王の剣で敵1体を近距離から斬り伏せる。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["二天一流・双剣", 185, "wind"], d2: "双剣の乱舞で敵全体を近距離から斬る。20%の確率で相手を混乱状態にする。", ab: ["空の境地", "25%の確率で攻撃を回避する。"] });
}
export const FGONOBUNAGA_NAMES = ["織田信長（FGO）", "おだのぶなが（FGO）", "FGOの織田信長", "織田信長（Fate）", "Oda Nobunaga (FGO)"];
export function fgoNobunagaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第六天魔王", classId: "hero", elementId: "flame", subElementId: "dark", hp: 270, atk: 38, spd: 40, form: "humanoid", species: "fgonobunaga", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#c0272d", accent: "#f4c92f", s1: ["三千世界", 260, "flame"], d1: "無数の火縄銃で敵全体を遠距離から焼き払う。20%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["火縄銃の斉射", 240, "metal"], d2: "火縄銃の斉射で敵1体を遠距離から撃つ。25%の確率で相手を麻痺状態にする。", ab: ["魔王の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。"] });
}
export const FGOKINTOKI_NAMES = ["坂田金時", "さかたきんとき", "サカタキントキ", "坂田金時（FGO）", "Sakata Kintoki"];
export function fgoKintokiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黄金のバーサーカー", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 290, atk: 40, spd: 37, form: "humanoid", species: "fgokintoki", skin: "#f2c79b", hair: "#f6c945", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["ゴールデンスパーク", 265, "thunder"], d1: "黄金の雷をまとった斧で敵1体を近距離から叩き割る。25%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["黄金の斧", 180, "thunder"], d2: "黄金の斧を振り回し敵全体を近距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["黄金の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。状態異常の間、与えるダメージが1.5倍になる。"] });
}
export const FGOMERLIN_NAMES = ["マーリン（FGO）", "まーりん（FGO）", "FGOのマーリン", "マーリン（Fate）", "Merlin (FGO)"];
export function fgoMerlinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "花の魔術師", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 255, atk: 35, spd: 39, form: "humanoid", species: "fgomerlin", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#23232e", accent: "#f49ac1", s1: ["夢幻の花園", 240, "psycho"], d1: "夢幻の花園で敵1体を遠距離から惑わす。25%の確率で相手を幻状態にする。", s2: ["英雄作成", 0, "lovely"], d2: "英雄作成の魔術で味方全体のこうげきを1段階アップさせる。", ab: ["花の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。"] });
}
export const FGOSCATHACH_NAMES = ["スカサハ", "すかさは", "スカサハ（FGO）", "すかさは（FGO）", "FGOのスカサハ", "Scathach"];
export function fgoScathachCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の国の女王", classId: "hero", elementId: "dark", subElementId: "battle", hp: 285, atk: 40, spd: 43, form: "humanoid", species: "fgoscathach", skin: "#ffe0d0", hair: "#3a1a5e", primary: "#23232e", secondary: "#5e2a8a", accent: "#c0272d", s1: ["ゲイ・ボルク・オルタナティブ", 270, "dark"], d1: "魔槍を敵1体へ遠距離から投げ貫く。25%の確率で相手を呪い状態にする。使用後は1ターン休む。", s2: ["魔境の智慧", 0, "dark"], d2: "魔境の智慧で味方全体のこうげきを1段階アップさせる。", ab: ["影の女王の急所", "クリティカル率が30%になる。"] });
}
export const FGOMELT_NAMES = ["メルトリリス", "めるとりりす", "メルトリリス（FGO）", "Meltryllis"];
export function fgoMeltCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水のアルターエゴ", classId: "assassin", elementId: "water", subElementId: "dark", hp: 260, atk: 38, spd: 45, form: "humanoid", species: "fgomelt", skin: "#ffe0d0", hair: "#c9a8e8", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["サラスヴァティ・メルトアウト", 255, "water"], d1: "溶解の蹴撃で敵1体を近距離から溶かす。25%の確率で相手を呪い状態にする。", s2: ["溶解の舞", 175, "water"], d2: "溶解の舞で敵全体を遠距離から溶かす。20%の確率で相手を麻痺状態にする。", ab: ["溶解の吸収", "与えたダメージの25%だけ自分のHPが回復する。"] });
}
export const FGOBB_NAMES = ["BB", "びーびー", "ビービー", "BB（FGO）", "FGOのBB"];
export function fgoBbCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ムーンキャンサー", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 265, atk: 36, spd: 41, form: "humanoid", species: "fgobb", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#23232e", secondary: "#ffffff", accent: "#c0272d", s1: ["BBチャンネル", 245, "psycho"], d1: "BBチャンネルの放送で敵1体を遠距離から惑わす。25%の確率で相手を混乱状態にする。", s2: ["BBの囁き", 170, "dark"], d2: "BBの囁きで敵全体を遠距離から蝕む。20%の確率で相手を呪い状態にする。", ab: ["BBの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。"] });
}
export const BATCH29_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [BMWUMEI_NAMES, bmwWumeiCard], [BMWLIUMEI_NAMES, bmwLiumeiCard],
  [BMWZIZHUER_NAMES, bmwZizhuerCard], [BMWHONGYI_NAMES, bmwHongyiCard],
  [BMWPINPIN_NAMES, bmwPinpinCard], [BMWNIUMOWANG_NAMES, bmwNiumowangCard],
  [BMWTIESHAN_NAMES, bmwTieshanCard], [BMWHONGHAIER_NAMES, bmwHonghaierCard],
  [BMWHUANGMEI_NAMES, bmwHuangmeiCard], [FGOMASH_NAMES, fgoMashCard],
  [FGOJEANNEALTER_NAMES, fgoJeanneAlterCard], [FGONERO_NAMES, fgoNeroCard],
  [FGOOKITA_NAMES, fgoOkitaCard], [FGOMUSASHI_NAMES, fgoMusashiCard],
  [FGONOBUNAGA_NAMES, fgoNobunagaCard], [FGOKINTOKI_NAMES, fgoKintokiCard],
  [FGOMERLIN_NAMES, fgoMerlinCard], [FGOSCATHACH_NAMES, fgoScathachCard],
  [FGOMELT_NAMES, fgoMeltCard], [FGOBB_NAMES, fgoBbCard],
];
export function batch29Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH29_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
