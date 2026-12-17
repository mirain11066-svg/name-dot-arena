// @ts-nocheck
// バッチ48: モンハン残り11枚＋氷の城壁7枚＋僕ヤバ2枚
// カードデータ（作品別ファイル。旧 generate.ts L14957-L15053）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ48: モンハン残り11枚＋氷の城壁7枚＋僕ヤバ2枚 ----
// ベヒーモスは追加済みのため無視し、山田杏奈を繰り上げて
// 20枚。ふりがな・フリガナ・中黒なしでも召喚可。各キャラ
// 画像を1人ずつ調べ、生成ドット絵20枚（背景あり・顔可視）
// を sprite.tsx FULL_CARD_ART に所有。作品固有ギミック:
// モンハン「古龍の咆哮」（バッチ47と共通）、氷の城壁
// 「心の城壁」（HP半分以上で与ダメージ+10%、battle.tsx
// kjWallMult）、僕ヤバ「図書室の距離」（ダメージを受けて
// いる間与ダメージ+15%、battle.tsx byHeartMult）。
export const MHZORAH_NAMES = ["ゾラ・マグダラオス", "ゾラマグダラオス", "ぞら・まぐだらおす", "ぞらまぐだらおす", "ゾラ・マグダラオス（モンスターハンター）", "Zorah Magdaros"];
export function mhzorahCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熔山龍", classId: "monster", elementId: "earth", subElementId: "flame", hp: 296, atk: 39, spd: 20, form: "dragon", species: "mhzorah", skin: "#3a3a4a", hair: "#c0272d", primary: "#3a3a4a", secondary: "#23232e", accent: "#ff5a2a", s1: ["熔山龍の体当たり", 260, "earth"], d1: "山のような巨体で敵1体を近距離から押し潰す。20%の確率で相手をやけど状態にする。", s2: ["排熱器官の噴火", 170, "flame"], d2: "排熱器官を噴火させて敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["ゾラの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHSHARA_NAMES = ["アン・イシュワルダ", "アンイシュワルダ", "あん・いしゅわるだ", "あんいしゅわるだ", "アン・イシュワルダ（モンスターハンター）", "Shara Ishvalda"];
export function mhsharaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地啼龍", classId: "monster", elementId: "earth", subElementId: "dragon", hp: 288, atk: 38, spd: 26, form: "dragon", species: "mhshara", skin: "#d8cfc0", hair: "#8a7a5a", primary: "#d8cfc0", secondary: "#5a4a3a", accent: "#38bdf8", s1: ["地啼龍の振動波", 240, "earth"], d1: "地を啼かせる振動波で敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["砂の津波", 158, "earth"], d2: "砂の津波で敵全体を遠距離から押し流す。20%の確率で相手を混乱状態にする。", ab: ["地啼龍の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHXENO_NAMES = ["ゼノ・ジーヴァ", "ゼノジーヴァ", "ぜの・じーゔぁ", "ぜのじーゔぁ", "ゼノ・ジーヴァ（モンスターハンター）", "Xeno'jiiva"];
export function mhxenoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冥灯龍", classId: "monster", elementId: "dragon", subElementId: "light", hp: 286, atk: 39, spd: 30, form: "dragon", species: "mhxeno", skin: "#bfe8ff", hair: "#38bdf8", primary: "#bfe8ff", secondary: "#7cc7ff", accent: "#ffffff", s1: ["冥灯龍の光線", 254, "dragon"], d1: "青白い光線で敵1体を遠距離から射抜く。", s2: ["青白い龍炎", 166, "light"], d2: "青白い龍炎で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["冥灯龍の急所", "クリティカル率が30%になる。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHKTAROTH_NAMES = ["マム・タロト", "マムタロト", "まむ・たろと", "まむたろと", "マム・タロト（モンスターハンター）", "Kulve Taroth"];
export function mhktarothCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爛輝龍", classId: "monster", elementId: "flame", subElementId: "metal", hp: 290, atk: 38, spd: 28, form: "dragon", species: "mhktaroth", skin: "#f4c92f", hair: "#e8862a", primary: "#f4c92f", secondary: "#c0272d", accent: "#ffffff", s1: ["爛輝龍の金色の角", 246, "metal"], d1: "金色の角で敵1体を近距離から突き倒す。20%の確率で相手をやけど状態にする。", s2: ["溶金の奔流", 162, "flame"], d2: "溶けた金の奔流で敵全体を遠距離から押し流す。20%の確率で相手をやけど状態にする。", ab: ["爛輝龍の吸収", "与えたダメージの25%分、自分のHPを回復する。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHRAJANSP_NAMES = ["ラージャン特殊個体", "らーじゃんとくしゅこたい", "ラージャン（特殊個体）", "特殊個体ラージャン", "Rajang (Special Individual)"];
export function mhrajanspCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特殊個体の金獅子", classId: "monster", elementId: "thunder", subElementId: "battle", hp: 278, atk: 40, spd: 36, form: "beast", species: "mhrajansp", skin: "#3a2a1a", hair: "#f4c92f", primary: "#3a2a1a", secondary: "#23232e", accent: "#f4c92f", s1: ["特殊個体の雷拳", 252, "thunder"], d1: "雷を纏う拳で敵1体を近距離から打ち倒す。20%の確率で相手を麻痺状態にする。", s2: ["金獅子の気弾", 210, "thunder"], d2: "気弾を放って敵1体を遠距離から撃ち抜く。", ab: ["特殊個体の執念", "ダメージを受けるたび、こうげきが1段階アップする。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHFRAJANG_NAMES = ["激昂したラージャン", "げきこうしたらーじゃん", "激昂ラージャン", "げきこうらーじゃん", "Furious Rajang"];
export function mhfrajangCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "激昂の金獅子", classId: "monster", elementId: "thunder", subElementId: "dark", hp: 282, atk: 40, spd: 38, form: "beast", species: "mhfrajang", skin: "#23232e", hair: "#f4c92f", primary: "#23232e", secondary: "#c0272d", accent: "#ff5a2a", s1: ["激昂の拳", 258, "battle"], d1: "激昂の拳で敵1体を近距離から叩き潰す。20%の確率で相手を恐怖状態にする。", s2: ["雷光ブレス", 168, "thunder"], d2: "雷光のブレスで敵全体を遠距離から焼く。20%の確率で相手を麻痺状態にする。", ab: ["激昂ラージャンの身捌き", "25%の確率で攻撃を回避する。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHSEETHING_NAMES = ["紅蓮滾るバゼルギウス", "ぐれんたぎるばぜるぎうす", "紅蓮バゼルギウス", "Seething Bazelgeuse"];
export function mhseethingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅蓮の爆鱗竜", classId: "monster", elementId: "flame", subElementId: "wind", hp: 284, atk: 39, spd: 32, form: "dragon", species: "mhseething", skin: "#5a2a4a", hair: "#c0272d", primary: "#5a2a4a", secondary: "#23232e", accent: "#ff5a2a", s1: ["爆鱗の急降下", 250, "flame"], d1: "爆鱗を撒きながら敵1体へ近距離から急降下する。20%の確率で相手をやけど状態にする。", s2: ["紅蓮の爆鱗雨", 170, "flame"], d2: "爆鱗の雨で敵全体を遠距離から爆撃する。20%の確率で相手をやけど状態にする。", ab: ["紅蓮の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHSAVAGE_NAMES = ["怒り喰らうイビルジョー", "いかりくらういびるじょー", "怒りイビルジョー", "Savage Deviljho"];
export function mhsavageCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怒り喰らう恐暴竜", classId: "monster", elementId: "dragon", subElementId: "battle", hp: 286, atk: 40, spd: 30, form: "dragon", species: "mhsavage", skin: "#2e5a2e", hair: "#c0272d", primary: "#2e5a2e", secondary: "#101018", accent: "#ff5a2a", s1: ["恐暴竜の丸かじり", 256, "dragon"], d1: "巨大な顎で敵1体を近距離から丸かじりする。20%の確率で相手を呪い状態にする。", s2: ["龍属性ブレス", 164, "dragon"], d2: "龍属性のブレスで敵全体を遠距離から侵す。20%の確率で相手を呪い状態にする。", ab: ["恐暴竜の吸収", "与えたダメージの25%分、自分のHPを回復する。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHRNERG_NAMES = ["悉くを殲ぼすネルギガンテ", "ことごとくをほろぼすねるぎがんて", "悉くネルギガンテ", "Ruiner Nergigante"];
export function mhrnergCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悉くを殲ぼす滅尽龍", classId: "monster", elementId: "dragon", subElementId: "battle", hp: 288, atk: 39, spd: 34, form: "dragon", species: "mhrnerg", skin: "#23232e", hair: "#e8ecf2", primary: "#23232e", secondary: "#5a5a72", accent: "#c0c8d4", s1: ["滅尽の棘突進", 254, "dragon"], d1: "鋼の棘を纏って敵1体へ近距離から突進する。", s2: ["棘雨", 166, "dragon"], d2: "棘の雨で敵全体を遠距離から刺す。20%の確率で相手を呪い状態にする。", ab: ["滅尽龍の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHSCORNED_NAMES = ["怨嗟響めくマガイマガド", "えんさひびめくまがいまがど", "怨嗟マガイマガド", "Scorned Magnamalo"];
export function mhscornedCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怨嗟響めく怨虎竜", classId: "monster", elementId: "battle", subElementId: "flame", hp: 284, atk: 39, spd: 36, form: "beast", species: "mhscorned", skin: "#2a3a6a", hair: "#7a4fd0", primary: "#2a3a6a", secondary: "#f4c92f", accent: "#b39ddb", s1: ["鬼火の大爆発", 252, "flame"], d1: "鬼火を大爆発させて敵1体を遠距離から吹き飛ばす。20%の確率で相手を混乱状態にする。", s2: ["怨虎の腕刃", 226, "battle"], d2: "腕刃で敵1体を近距離から斬り裂く。", ab: ["マガイマガドの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const MHPRIMORD_NAMES = ["原初を刻むメル・ゼナ", "原初を刻むメルゼナ", "げんしょをきざむめる・ぜな", "げんしょをきざむめるぜな", "Primordial Malzeno"];
export function mhprimordCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "原初を刻む爵銀龍", classId: "monster", elementId: "dark", subElementId: "dragon", hp: 286, atk: 38, spd: 37, form: "dragon", species: "mhprimord", skin: "#e8ecf2", hair: "#c0272d", primary: "#e8ecf2", secondary: "#7a1a2a", accent: "#ff5a7a", s1: ["爵銀龍の血爪", 248, "dark"], d1: "血を纏う爪で敵1体を近距離から切り裂く。20%の確率で相手を封印状態にする。", s2: ["精気吸収の霧", 160, "dark"], d2: "精気を吸う霧で敵全体を遠距離から包む。20%の確率で相手を封印状態にする。", ab: ["爵銀龍の吸収", "与えたダメージの25%分、自分のHPを回復する。古龍の咆哮：HPが半分以下の間、与えるダメージが15%上がる。"] });
}
export const KJMINATO_NAMES = ["雨宮湊", "あまみやみなと", "アマミヤミナト", "雨宮湊（氷の城壁）", "Minato Amamiya"];
export function kjminatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "誰とでも仲良くなれる少年", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 250, atk: 34, spd: 38, form: "humanoid", species: "kjminato", skin: "#ffe0d0", hair: "#8a5a2a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f06292", s1: ["湊の距離の詰め方", 204, "lovely"], d1: "人懐っこく距離を詰めて敵1体を近距離から惑わせる。25%の確率で相手を興奮状態にする。", s2: ["サッカーのパス", 148, "wind"], d2: "正確なパス回しで敵全体を遠距離から翻弄する。", ab: ["湊の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。心の城壁：HPが半分以上の間、与えるダメージが10%上がる。"] });
}
export const KJKOYUKI_NAMES = ["氷川小雪", "ひかわこゆき", "ヒカワコユキ", "氷川小雪（氷の城壁）", "Koyuki Hikawa"];
export function kjkoyukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "女王と呼ばれる少女", classId: "mage", elementId: "ice", subElementId: "lovely", hp: 246, atk: 35, spd: 30, form: "humanoid", species: "kjkoyuki", skin: "#ffe8e0", hair: "#b07a4a", primary: "#2a4d9b", secondary: "#7fd4e8", accent: "#38bdf8", s1: ["小雪の氷の視線", 212, "ice"], d1: "冷たい視線で敵1体を遠距離から凍らせる。20%の確率で相手を凍結状態にする。", s2: ["氷の城壁", 0, "ice"], d2: "心の壁を築いて敵全体のすばやさを1段階低下させる。", ab: ["小雪の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。心の城壁：HPが半分以上の間、与えるダメージが10%上がる。"] });
}
export const KJMIKI_NAMES = ["安曇美姫", "あずみみき", "アズミミキ", "安曇美姫（氷の城壁）", "Miki Azumi"];
export function kjmikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青梅竹馬の人気者", classId: "priest", elementId: "lovely", subElementId: "light", hp: 252, atk: 33, spd: 36, form: "humanoid", species: "kjmiki", skin: "#ffe0d0", hair: "#e8c85a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#38bdf8", s1: ["美姫の手当て", 170, "light"], d1: "明るい笑顔の手当てで味方1体のHPを回復する。", s2: ["美姫の笑顔", 152, "lovely"], d2: "太陽のような笑顔で敵全体を遠距離から惑わせる。20%の確率で相手を興奮状態にする。", ab: ["美姫の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。心の城壁：HPが半分以上の間、与えるダメージが10%上がる。"] });
}
export const KJYOTA_NAMES = ["日野陽太", "ひのようた", "ヒノヨウタ", "日野陽太（氷の城壁）", "Yota Hino"];
export function kjyotaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "穏やかな長身", classId: "hero", elementId: "brave", subElementId: "earth", hp: 266, atk: 36, spd: 28, form: "humanoid", species: "kjyota", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#e8862a", s1: ["陽太のバスケシュート", 216, "brave"], d1: "長身からのシュートで敵1体を遠距離から打ち倒す。", s2: ["陽太の見守り", 0, "brave"], d2: "穏やかな見守りで味方全体のこうげきを1段階アップさせる。", ab: ["陽太の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。心の城壁：HPが半分以上の間、与えるダメージが10%上がる。"] });
}
export const KJTSUKIKO_NAMES = ["霜島月子", "しもじまつきこ", "シモジマツキコ", "霜島月子（氷の城壁）", "Tsukiko Shimojima"];
export function kjtsukikoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美術部の図書委員", classId: "mage", elementId: "psycho", subElementId: "leaf", hp: 244, atk: 34, spd: 32, form: "humanoid", species: "kjtsukiko", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7a4fd0", s1: ["月子のスケッチ", 200, "psycho"], d1: "鋭いスケッチで敵1体を遠距離から惑わせる。25%の確率で相手を幻状態にする。", s2: ["月子の直感", 0, "psycho"], d2: "鋭い直感の指摘で敵1体のこうげきを1段階低下させる。", ab: ["月子の急所", "クリティカル率が30%になる。心の城壁：HPが半分以上の間、与えるダメージが10%上がる。"] });
}
export const KJTSUBASA_NAMES = ["五十嵐翼", "いがらしつばさ", "イガラシツバサ", "五十嵐翼（氷の城壁）", "Tsubasa Igarashi"];
export function kjtsubasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小雪の元彼", classId: "hero", elementId: "wind", subElementId: "battle", hp: 254, atk: 35, spd: 37, form: "humanoid", species: "kjtsubasa", skin: "#ffe0d0", hair: "#23232e", primary: "#3a3a4a", secondary: "#ffffff", accent: "#38bdf8", s1: ["翼の練習試合", 214, "battle"], d1: "練習試合の勢いで敵1体を近距離から押し倒す。", s2: ["翼の告白", 198, "wind"], d2: "真っ直ぐな告白で敵1体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["翼の先手", "常に先手で攻撃する。心の城壁：HPが半分以上の間、与えるダメージが10%上がる。"] });
}
export const KJMINAMAMA_NAMES = ["ミナトの母親", "みなとの母親", "みなとのははおや", "雨宮湊の母親", "あまみやみなとの母親"];
export function kjminamamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "湊のお母さん", classId: "priest", elementId: "light", subElementId: "lovely", hp: 258, atk: 32, spd: 26, form: "humanoid", species: "kjminamama", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f06292", secondary: "#ffffff", accent: "#f4c92f", s1: ["母の手料理", 164, "light"], d1: "温かい手料理で味方全体のHPを回復する。", s2: ["母のお小言", 0, "psycho"], d2: "お母さんのお小言で敵全体のこうげきを1段階低下させる。", ab: ["ミナトの母の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。心の城壁：HPが半分以上の間、与えるダメージが10%上がる。"] });
}
export const BYKYOTARO_NAMES = ["市川京太郎", "いちかわきょうたろう", "イチカワキョウタロウ", "市川京太郎（僕の心のヤバイやつ）", "Kyotaro Ichikawa"];
export function bykyotaroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "中二病の陰キャ", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 248, atk: 36, spd: 34, form: "humanoid", species: "bykyotaro", skin: "#ffe8e0", hair: "#101018", primary: "#23232e", secondary: "#ffffff", accent: "#38bdf8", s1: ["京太郎の猟奇本", 214, "dark"], d1: "猟奇本の知識で敵1体を遠距離から怯えさせる。20%の確率で相手を恐怖状態にする。", s2: ["図書室の妄想", 0, "psycho"], d2: "図書室での妄想で敵1体のすばやさを1段階低下させる。", ab: ["京太郎の身捌き", "25%の確率で攻撃を回避する。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYANNA_NAMES = ["山田杏奈", "やまだあんな", "ヤマダアンナ", "山田杏奈（僕の心のヤバイやつ）", "Anna Yamada"];
export function byannaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "学園カースト頂点の美少女", classId: "hero", elementId: "lovely", subElementId: "light", hp: 256, atk: 34, spd: 35, form: "humanoid", species: "byanna", skin: "#ffe0d0", hair: "#1a2340", primary: "#f6e3c0", secondary: "#2a4d9b", accent: "#f06292", s1: ["杏奈の笑顔", 218, "lovely"], d1: "モデルの笑顔で敵1体を遠距離から惑わせる。25%の確率で相手を興奮状態にする。", s2: ["おにぎりの分け合い", 158, "light"], d2: "おにぎりを分け合って味方全体のHPを回復する。", ab: ["杏奈の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BATCH48_CARDS: [string[], (name: string) => GeneratedCard][] = [[MHZORAH_NAMES, mhzorahCard], [MHSHARA_NAMES, mhsharaCard], [MHXENO_NAMES, mhxenoCard], [MHKTAROTH_NAMES, mhktarothCard], [MHRAJANSP_NAMES, mhrajanspCard], [MHFRAJANG_NAMES, mhfrajangCard], [MHSEETHING_NAMES, mhseethingCard], [MHSAVAGE_NAMES, mhsavageCard], [MHRNERG_NAMES, mhrnergCard], [MHSCORNED_NAMES, mhscornedCard], [MHPRIMORD_NAMES, mhprimordCard], [KJMINATO_NAMES, kjminatoCard], [KJKOYUKI_NAMES, kjkoyukiCard], [KJMIKI_NAMES, kjmikiCard], [KJYOTA_NAMES, kjyotaCard], [KJTSUKIKO_NAMES, kjtsukikoCard], [KJTSUBASA_NAMES, kjtsubasaCard], [KJMINAMAMA_NAMES, kjminamamaCard], [BYKYOTARO_NAMES, bykyotaroCard], [BYANNA_NAMES, byannaCard]];
export function batch48Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH48_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
