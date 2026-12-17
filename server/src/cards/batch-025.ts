// @ts-nocheck
// バッチ25: スターレイル残り10 + 今日から俺は!!先頭10
// カードデータ（作品別ファイル。旧 generate.ts L12535-L12635）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ25: スターレイル残り10 + 今日から俺は!!先頭10 ----
// 羅刹・黄泉は既存カードと同名のため作品名つき正規名＋
// collisions.ts候補選択に登録（裸名・ふりがなで候補表示）。
export const HSRYANQING_NAMES = ["彦卿", "げんきょう", "ゲンキョウ", "Yanqing"];
export function hsrYanqingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雲騎の天才剣士", classId: "swordsman", elementId: "ice", subElementId: "battle", hp: 240, atk: 37, spd: 48, form: "humanoid", species: "hsryanqing", skin: "#ffe0d0", hair: "#f2d06b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7cc7ff", s1: ["飛剣・霜華", 245, "ice"], d1: "氷の飛剣で敵1体を近距離から斬る。25%の確率で相手を凍結状態にする。", s2: ["剣陣・六合", 175, "ice"], d2: "六本の飛剣の陣で敵全体を遠距離から斬る。20%の確率で相手を凍結状態にする。", ab: ["智剣連心", "クリティカル率が30%に上がる。"] });
}
export const HSRBAILU_NAMES = ["白露", "びゃくろ", "ビャクロ", "Bailu"];
export function hsrBailuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "持明の龍女", classId: "priest", elementId: "thunder", subElementId: "lovely", hp: 250, atk: 32, spd: 36, form: "humanoid", species: "hsrbailu", skin: "#ffe8f2", hair: "#c9a8e8", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["龍女の吐息", 165, "thunder"], d1: "龍の吐息で味方全体のHPを回復する。", s2: ["紫電の尾撃", 230, "thunder"], d2: "紫電をまとった尾で敵1体を近距離から打つ。25%の確率で相手を麻痺状態にする。", ab: ["持明の癒し", "毎ターン、味方全体のHPが最大HPの1/20回復する。"] });
}
export const HSRLOUCHA_NAMES = ["羅刹（崩壊スターレイル）", "らせつ（崩壊スターレイル）", "羅刹（スターレイル）", "Luocha"];
export function hsrLuochaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "棺を背負う行商人", classId: "priest", elementId: "light", subElementId: "dark", hp: 265, atk: 35, spd: 34, form: "humanoid", species: "hsrluocha", skin: "#ffe8e0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#1a6d5a", accent: "#f4c92f", s1: ["白花の棺", 240, "light"], d1: "棺から放つ白花の光で敵1体を遠距離から打つ。25%の確率で相手を封印状態にする。", s2: ["豊穣の結界", 170, "light"], d2: "豊穣の結界で味方全体のHPを回復する。", ab: ["死生の理", "攻撃で与えたダメージの25%だけ自分のHPが回復する。"] });
}
export const HSRINGETSU_NAMES = ["飲月", "いんげつ", "インゲツ", "丹恒・飲月", "Dan Heng Imbibitor Lunae"];
export function hsrIngetsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "持明龍尊", classId: "knight", elementId: "water", subElementId: "dragon", hp: 295, atk: 40, spd: 38, form: "humanoid", species: "hsringetsu", skin: "#ffe0d0", hair: "#23232e", primary: "#1a6d5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["蒼龍の濯世", 270, "water"], d1: "蒼龍の水流で敵1体を遠距離から洗い流す。25%の確率で相手を幻状態にする。使用後は1ターン休む。", s2: ["龍尊の咆哮", 180, "dragon"], d2: "龍尊の咆哮で敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["龍尊の威圧", "自分が場にいる間、敵全体の与えるダメージが10%減る。"] });
}
export const HSRJINGLIU_NAMES = ["鏡流", "きょうりゅう", "キョウリュウ", "Jingliu"];
export function hsrJingliuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣首", classId: "swordsman", elementId: "ice", subElementId: "dark", hp: 285, atk: 40, spd: 42, form: "humanoid", species: "hsrjingliu", skin: "#ffe8f2", hair: "#e8ecf2", primary: "#26355e", secondary: "#23232e", accent: "#d92b3a", s1: ["澹月転魄", 275, "ice"], d1: "月光の剣で敵1体を近距離から斬り捨てる。30%の確率で相手を凍結状態にする。使用後は1ターン休む。", s2: ["霜の剣気", 185, "ice"], d2: "霜の剣気で敵全体を遠距離から凍らせる。20%の確率で相手を凍結状態にする。", ab: ["魔陰の身", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const HSRTOPAZ_NAMES = ["トパーズ", "とぱーず", "トパーズ＆カブ", "Topaz"];
export function hsrTopazCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星間平和の査定士", classId: "ranger", elementId: "flame", subElementId: "metal", hp: 255, atk: 36, spd: 40, form: "humanoid", species: "hsrtopaz", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#d92b3a", secondary: "#26355e", accent: "#f4c92f", s1: ["カブの突進", 250, "flame"], d1: "相棒のカブの突進で敵1体を近距離から吹き飛ばす。25%の確率で相手をやけど状態にする。", s2: ["債務処理", 170, "metal"], d2: "金貨の雨で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["幸運の査定", "クリティカル率が30%に上がる。"] });
}
export const HSRHUOHUO_NAMES = ["フォフォ", "ふぉふぉ", "Huohuo"];
export function hsrHuohuoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "尾巴に憑かれた判官", classId: "priest", elementId: "wind", subElementId: "horror", hp: 235, atk: 33, spd: 39, form: "humanoid", species: "hsrhuohuo", skin: "#ffe8e0", hair: "#7ac74f", primary: "#1a6d5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["尾巴の炎", 235, "wind"], d1: "尾巴の炎で敵1体を遠距離から焼く。25%の確率で相手を恐怖状態にする。", s2: ["厄除けの符", 160, "wind"], d2: "厄除けの符で味方全体のHPを回復する。", ab: ["厄除けの身捌き", "25%の確率で攻撃を回避する。"] });
}
export const HSRARGENTI_NAMES = ["アルジェンティ", "あるじぇんてぃ", "Argenti"];
export function hsrArgentiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "純美の騎士", classId: "knight", elementId: "brave", subElementId: "lovely", hp: 290, atk: 38, spd: 33, form: "humanoid", species: "hsrargenti", skin: "#ffe0d0", hair: "#d92b3a", primary: "#ffffff", secondary: "#f4c92f", accent: "#d92b3a", s1: ["純美の槍", 265, "brave"], d1: "純美の槍で敵1体を近距離から貫く。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["薔薇の雨", 175, "lovely"], d2: "薔薇の花びらの雨で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["純美の加護", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const HSRACHERON_NAMES = ["黄泉（崩壊スターレイル）", "よみ（崩壊スターレイル）", "黄泉（スターレイル）", "Acheron"];
export function hsrAcheronCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "虚無の巡海レンジャー", classId: "swordsman", elementId: "thunder", subElementId: "dark", hp: 300, atk: 40, spd: 44, form: "humanoid", species: "hsracheron", skin: "#ffe8f2", hair: "#5e2a8a", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["黄泉返りの太刀", 275, "thunder"], d1: "雷の太刀で敵1体を近距離から斬り捨てる。30%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["残夢の斬撃", 190, "dark"], d2: "残夢の斬撃で敵全体を遠距離から斬る。20%の確率で相手を呪い状態にする。", ab: ["虚無の影", "25%の確率で攻撃を回避する。"] });
}
export const HSRAVENTURINE_NAMES = ["アベンチュリン", "あべんちゅりん", "Aventurine"];
export function hsrAventurineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ギャンブラーの石心", classId: "mage", elementId: "metal", subElementId: "faker", hp: 270, atk: 35, spd: 37, form: "humanoid", species: "hsraventurine", skin: "#ffe0d0", hair: "#f2d06b", primary: "#1a6d5a", secondary: "#23232e", accent: "#f4c92f", s1: ["チップの雨", 180, "metal"], d1: "カジノチップの雨で敵全体を遠距離から打つ。25%の確率で相手を混乱状態にする。", s2: ["オールイン", 260, "faker"], d2: "全てを賭けた一撃で敵1体を遠距離から打つ。30%の確率で相手を混乱状態にする。使用後は1ターン休む。", ab: ["石心の賭け", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const KOKMITSUHASHI_NAMES = ["三橋貴志", "みつはしたかし", "ミツハシタカシ", "三橋"];
export function kokMitsuhashiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "卑怯上等の金髪", classId: "hero", elementId: "battle", subElementId: "faker", hp: 260, atk: 36, spd: 42, form: "humanoid", species: "kokmitsuhashi", skin: "#f2c79b", hair: "#f2d06b", primary: "#23232e", secondary: "#23232e", accent: "#f4c92f", s1: ["卑怯な頭突き", 245, "battle"], d1: "卑怯な頭突きで敵1体を近距離から打つ。25%の確率で相手を混乱状態にする。", s2: ["金髪の威圧", 165, "faker"], d2: "金髪の威圧で敵全体を遠距離から怯えさせる。20%の確率で相手を恐怖状態にする。", ab: ["卑怯者の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const KOKITO_NAMES = ["伊藤真司", "いとうしんじ", "イトウシンジ"];
export function kokItoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トゲトゲ頭の正義漢", classId: "hero", elementId: "battle", subElementId: "brave", hp: 275, atk: 37, spd: 38, form: "humanoid", species: "kokito", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#23232e", accent: "#d92b3a", s1: ["伊藤の正義拳", 255, "battle"], d1: "正義の拳で敵1体を近距離から殴る。25%の確率で相手を恐怖状態にする。", s2: ["伊藤の咆哮", 0, "brave"], d2: "気合の咆哮で味方全体のこうげきを1段階アップさせる。", ab: ["曲がらない心", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const KOKIMAI_NAMES = ["今井勝俊", "いまいかつとし", "イマイカツトシ"];
export function kokImaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅羽高の番長", classId: "knight", elementId: "battle", subElementId: "normal", hp: 300, atk: 39, spd: 30, form: "humanoid", species: "kokimai", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#5d6d7e", accent: "#d92b3a", s1: ["今井の鉄拳", 265, "battle"], d1: "番長の鉄拳で敵1体を近距離から殴り倒す。25%の確率で相手を混乱状態にする。使用後は1ターン休む。", s2: ["紅羽の突撃", 170, "battle"], d2: "紅羽高の突撃で敵全体を近距離から薙ぐ。20%の確率で相手を恐怖状態にする。", ab: ["番長の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const KOKTANIGAWA_NAMES = ["谷川安夫", "たにがわやすお", "タニガワヤスオ", "谷川"];
export function kokTanigawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "今井の右腕", classId: "hero", elementId: "faker", subElementId: "battle", hp: 240, atk: 33, spd: 35, form: "humanoid", species: "koktanigawa", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#2a4d9b", accent: "#7cc7ff", s1: ["谷川の奇襲", 230, "faker"], d1: "奇襲の一撃で敵1体を近距離から打つ。25%の確率で相手を混乱状態にする。", s2: ["谷川の援護", 155, "battle"], d2: "援護の叫びで敵全体を遠距離から怯えさせる。20%の確率で相手を恐怖状態にする。", ab: ["右腕の絆", "味方全員が健在な間、自分の与えるダメージが1.2倍になる。"] });
}
export const KOKAKASAKA_NAMES = ["赤坂理子", "あかさかりこ", "アカサカリコ"];
export function kokAkasakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "合気道の道場娘", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 250, atk: 35, spd: 41, form: "humanoid", species: "kokakasaka", skin: "#ffe0d0", hair: "#a9744f", primary: "#ffffff", secondary: "#26355e", accent: "#f49ac1", s1: ["合気投げ", 240, "battle"], d1: "合気道の投げで敵1体を近距離から投げ飛ばす。25%の確率で相手を麻痺状態にする。", s2: ["道場の応援", 160, "lovely"], d2: "道場の応援で味方全体のHPを回復する。", ab: ["道場娘の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const KOKHAYAKAWA_NAMES = ["早川京子", "はやかわきょうこ", "ハヤカワキョウコ"];
export function kokHayakawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元スケバンの彼女", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 245, atk: 34, spd: 39, form: "humanoid", species: "kokhayakawa", skin: "#ffe0d0", hair: "#3a2a22", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["スケバンの蹴り", 235, "battle"], d1: "スケバン時代の蹴りで敵1体を近距離から打つ。25%の確率で相手を恐怖状態にする。", s2: ["京子の声援", 0, "lovely"], d2: "京子の声援で味方全体のこうげきを1段階アップさせる。", ab: ["彼女の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const KOKKATAGIRI_NAMES = ["片桐智司", "かたぎりさとし", "カタギリサトシ", "片桐"];
export function kokKatagiriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "開久高の最強", classId: "knight", elementId: "battle", subElementId: "dark", hp: 305, atk: 40, spd: 40, form: "humanoid", species: "kokkatagiri", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#5d6d7e", s1: ["開久の拳", 270, "battle"], d1: "開久最強の拳で敵1体を近距離から殴り倒す。30%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["智司の威圧", 180, "dark"], d2: "最強の威圧で敵全体を遠距離から怯えさせる。25%の確率で相手を恐怖状態にする。", ab: ["最強の威圧", "自分が場にいる間、敵全体の与えるダメージが10%減る。"] });
}
export const KOKSAGARA_NAMES = ["相良猛", "さがらたけし", "サガラタケシ", "相良"];
export function kokSagaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "開久の狂犬", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 280, atk: 39, spd: 43, form: "humanoid", species: "koksagara", skin: "#ffe8e0", hair: "#23232e", primary: "#23232e", secondary: "#23232e", accent: "#d92b3a", s1: ["ナイフの斬撃", 260, "dark"], d1: "ナイフの斬撃で敵1体を近距離から斬る。25%の確率で相手を呪い状態にする。", s2: ["相良の咆哮", 175, "battle"], d2: "狂犬の咆哮で敵全体を近距離から震わせる。20%の確率で相手を混乱状態にする。", ab: ["狂犬の執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const KOKNAKANO_NAMES = ["中野誠", "なかのまこと", "ナカノマコト"];
export function kokNakanoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "軟葉高の刺客", classId: "assassin", elementId: "battle", subElementId: "wind", hp: 255, atk: 36, spd: 44, form: "humanoid", species: "koknakano", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#5d6d7e", accent: "#7ac74f", s1: ["中野の飛び蹴り", 250, "wind"], d1: "飛び蹴りで敵1体を近距離から打つ。25%の確率で相手を混乱状態にする。", s2: ["中野の奇襲", 170, "battle"], d2: "刺客の奇襲で敵全体を遠距離から襲う。20%の確率で相手を恐怖状態にする。", ab: ["刺客の先手", "常に先手で攻撃する。"] });
}
export const KOKTAKASAKI_NAMES = ["高崎秀一", "たかさきしゅういち", "タカサキシュウイチ"];
export function kokTakasakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "転校生の強者", classId: "knight", elementId: "brave", subElementId: "battle", hp: 285, atk: 38, spd: 36, form: "humanoid", species: "koktakasaki", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["高崎の拳", 260, "brave"], d1: "転校生の拳で敵1体を近距離から殴る。25%の確率で相手を恐怖状態にする。", s2: ["高崎の乱打", 175, "battle"], d2: "乱打の連撃で敵全体を近距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["転校生の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const BATCH25_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [HSRYANQING_NAMES, hsrYanqingCard], [HSRBAILU_NAMES, hsrBailuCard],
  [HSRLOUCHA_NAMES, hsrLuochaCard], [HSRINGETSU_NAMES, hsrIngetsuCard],
  [HSRJINGLIU_NAMES, hsrJingliuCard], [HSRTOPAZ_NAMES, hsrTopazCard],
  [HSRHUOHUO_NAMES, hsrHuohuoCard], [HSRARGENTI_NAMES, hsrArgentiCard],
  [HSRACHERON_NAMES, hsrAcheronCard], [HSRAVENTURINE_NAMES, hsrAventurineCard],
  [KOKMITSUHASHI_NAMES, kokMitsuhashiCard], [KOKITO_NAMES, kokItoCard],
  [KOKIMAI_NAMES, kokImaiCard], [KOKTANIGAWA_NAMES, kokTanigawaCard],
  [KOKAKASAKA_NAMES, kokAkasakaCard], [KOKHAYAKAWA_NAMES, kokHayakawaCard],
  [KOKKATAGIRI_NAMES, kokKatagiriCard], [KOKSAGARA_NAMES, kokSagaraCard],
  [KOKNAKANO_NAMES, kokNakanoCard], [KOKTAKASAKI_NAMES, kokTakasakiCard],
];
export function batch25Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH25_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
