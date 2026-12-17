// @ts-nocheck
// バッチ43: イカゲーム残り19枚＋イタリアン・ブレインロット1枚
// カードデータ（作品別ファイル。旧 generate.ts L14449-L14556）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ43: イカゲーム残り19枚＋イタリアン・ブレインロット1枚 ----
// ソン・ギフンは追加済みのため無視し、順に繰り上げて新規20枚。
// 中黒なし表記・ふりがな・フリガナでも召喚可（アリ／ジュノの裸名は
// 他作品と衝突するため collisions.ts の候補選択に回す）。生成
// ドット絵（背景あり・顔可視）19枚を sprite.tsx FULL_CARD_ART に
// 所有（フロントマンは絵未生成）。作品固有ギミック「賞金プール」:
// イカゲーム勢は倒れた味方1枚につき与えるダメージが10%上がる
// （battle.tsx の igPrizePoolMult、表示・両ダメージ経路で共通）。
// ブレインロットのトゥントゥントゥンサフールはバット3回攻撃。
export const IGSANGWOO_NAMES = ["チョ・サンウ", "チョサンウ", "ちょ・さんう", "ちょさんう", "チョ・サンウ（イカゲーム）", "イカゲームのチョ・サンウ", "サンウ", "さんう", "218番"];
export function igsangwooCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "218番の秀才", classId: "mage", elementId: "faker", subElementId: "dark", hp: 252, atk: 37, spd: 31, form: "humanoid", species: "igsangwoo", skin: "#f2c79b", hair: "#23232e", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["型抜きの針先", 188, "faker"], d1: "型抜きの針先で敵1体を遠距離から正確に突く。", s2: ["ビー玉の裏切り", 0, "faker"], d2: "ビー玉勝負の裏切りで敵全体のこうげきを1段階低下させる。", ab: ["サンウの急所", "クリティカル率が30%になる。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGSAEBYEOK_NAMES = ["カン・セビョク", "カンセビョク", "かん・せびょく", "かんせびょく", "カン・セビョク（イカゲーム）", "イカゲームのカン・セビョク", "セビョク", "せびょく", "067番"];
export function igsaebyeokCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "067番のスリ", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 244, atk: 35, spd: 42, form: "humanoid", species: "igsaebyeok", skin: "#ffe0d0", hair: "#23232e", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["スリのナイフ", 204, "dark"], d1: "スリのナイフで敵1体を近距離から斬る。20%の確率で相手を毒状態にする。", s2: ["換気口の潜入", 0, "dark"], d2: "換気口から忍び寄り、敵1体のすばやさを1段階低下させる。", ab: ["セビョクの身捌き", "25%の確率で攻撃を回避する。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGILNAM_NAMES = ["オ・イルナム", "オイルナム", "お・いるなむ", "おいるなむ", "オ・イルナム（イカゲーム）", "イカゲームのオ・イルナム", "イルナム", "いるなむ", "001番"];
export function igilnamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "001番の老人", classId: "mage", elementId: "horror", subElementId: "dark", hp: 240, atk: 36, spd: 22, form: "humanoid", species: "igilnam", skin: "#f2c79b", hair: "#e8ecf2", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["だるまさんがころんだ", 172, "horror"], d1: "巨大人形の視線で敵全体を遠距離から射抜く。20%の確率で相手を幻状態にする。", s2: ["ゲームの設計者", 0, "horror"], d2: "ゲームの設計者の号令で味方全体のこうげきを1段階アップさせる。", ab: ["イルナムの吸収", "与えたダメージの25%分、自分のHPを回復する。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGDEOKSU_NAMES = ["チャン・ドクス", "チャンドクス", "ちゃん・どくす", "ちゃんどくす", "チャン・ドクス（イカゲーム）", "イカゲームのチャン・ドクス", "ドクス", "どくす", "101番"];
export function igdeoksuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "101番のチンピラ", classId: "hero", elementId: "battle", subElementId: "dark", hp: 272, atk: 39, spd: 27, form: "humanoid", species: "igdeoksu", skin: "#e8b184", hair: "#23232e", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["101番の鉄拳", 228, "battle"], d1: "101番の鉄拳で敵1体を近距離から殴り倒す。", s2: ["夜の襲撃", 156, "dark"], d2: "消灯後の襲撃で敵全体を近距離から襲う。20%の確率で相手を混乱状態にする。", ab: ["ドクスの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGMINYEO_NAMES = ["ハン・ミニョ", "ハンミニョ", "はん・みにょ", "はんみにょ", "ハン・ミニョ（イカゲーム）", "イカゲームのハン・ミニョ", "ミニョ", "みにょ", "212番"];
export function igminyeoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "212番の女", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 246, atk: 34, spd: 33, form: "humanoid", species: "igminyeo", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ミニョの色仕掛け", 178, "lovely"], d1: "色仕掛けで敵1体を遠距離から惑わせる。30%の確率で相手を興奮状態にする。", s2: ["橋の上の道連れ", 214, "faker"], d2: "橋の上で敵1体を道連れに近距離から引き倒す。20%の確率で相手を呪い状態にする。", ab: ["ミニョの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGALI_NAMES = ["アリ・アブドゥル", "アリアブドゥル", "あり・あぶどぅる", "ありあぶどぅる", "アリ・アブドゥル（イカゲーム）", "イカゲームのアリ・アブドゥル", "199番"];
export function igaliCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "199番の善人", classId: "hero", elementId: "brave", subElementId: "normal", hp: 266, atk: 38, spd: 29, form: "humanoid", species: "igali", skin: "#c98a54", hair: "#23232e", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["アリの綱引き", 196, "brave"], d1: "綱引きの怪力で敵1体を近距離から引き倒す。20%の確率で相手を恐怖状態にする。", s2: ["アリの手当て", 168, "light"], d2: "優しい手当てで味方1体のHPを回復する。", ab: ["アリの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGJIYEONG_NAMES = ["ジヨン", "じよん", "ジヨン（イカゲーム）", "イカゲームのジヨン", "240番"];
export function igjiyeongCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "240番の少女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 238, atk: 32, spd: 35, form: "humanoid", species: "igjiyeong", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ジヨンの祈り", 146, "light"], d1: "穏やかな祈りで味方全体のHPを回復する。", s2: ["240番の微笑み", 182, "lovely"], d2: "無邪気な微笑みで敵1体を遠距離から惑わせる。25%の確率で相手を幻状態にする。", ab: ["ジヨンの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGJUNHO_NAMES = ["ファン・ジュノ", "ファンジュノ", "ふぁん・じゅの", "ふぁんじゅの", "ファン・ジュノ（イカゲーム）", "イカゲームのファン・ジュノ"];
export function igjunhoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "潜入捜査官", classId: "ranger", elementId: "metal", subElementId: "brave", hp: 256, atk: 37, spd: 36, form: "humanoid", species: "igjunho", skin: "#f2c79b", hair: "#23232e", primary: "#26355e", secondary: "#f06292", accent: "#d92b3a", s1: ["ジュノの射撃", 212, "metal"], d1: "拳銃の射撃で敵1体を遠距離から撃つ。", s2: ["潜入捜査の記録", 158, "faker"], d2: "潜入捜査の記録を突きつけ、敵全体を遠距離から動揺させる。20%の確率で相手を混乱状態にする。", ab: ["ジュノの先手", "常に先手で攻撃する。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGFRONTMAN_NAMES = ["フロントマン", "ふろんとまん", "フロントマン（イカゲーム）", "イカゲームのフロントマン", "ファン・インホ", "ファンインホ", "ふぁん・いんほ", "ふぁんいんほ"];
export function igfrontmanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒い仮面の管理者", classId: "mage", elementId: "dark", subElementId: "horror", hp: 268, atk: 39, spd: 30, form: "humanoid", species: "igfrontman", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#3a3a4a", accent: "#d92b3a", s1: ["フロントマンの宣告", 186, "dark"], d1: "管理者の宣告で敵全体を遠距離から震え上がらせる。20%の確率で相手を恐怖状態にする。", s2: ["平等のルール", 0, "dark"], d2: "平等のルールを課し、敵1体のこうげきを1段階低下させる。", ab: ["フロントマンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGMEONGGI_NAMES = ["ハン・ミョンギ", "ハンミョンギ", "はん・みょんぎ", "はんみょんぎ", "ハン・ミョンギ（イカゲーム）", "イカゲームのハン・ミョンギ", "ミョンギ", "みょんぎ", "333番", "MGコイン"];
export function igmyeonggiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "333番の投資家", classId: "mage", elementId: "faker", subElementId: "thunder", hp: 248, atk: 35, spd: 34, form: "humanoid", species: "igmyeonggi", skin: "#ffe0d0", hair: "#23232e", primary: "#0f766e", secondary: "#ffffff", accent: "#38bdf8", s1: ["MGコインの暴落", 164, "faker"], d1: "暴落の知らせで敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", s2: ["ミョンギの凍結相場", 0, "faker"], d2: "凍りついた相場の空気で敵全体のすばやさを1段階低下させる。", ab: ["ミョンギの執念", "ダメージを受けるたび、こうげきが1段階アップする。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGHYUNJU_NAMES = ["チョ・ヒョンジュ", "チョヒョンジュ", "ちょ・ひょんじゅ", "ちょひょんじゅ", "チョ・ヒョンジュ（イカゲーム）", "イカゲームのチョ・ヒョンジュ", "ヒョンジュ", "ひょんじゅ", "120番"];
export function ighyunjuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "120番の元特殊部隊", classId: "hero", elementId: "brave", subElementId: "battle", hp: 262, atk: 38, spd: 37, form: "humanoid", species: "ighyunju", skin: "#ffe0d0", hair: "#23232e", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ヒョンジュの援護射撃", 176, "metal"], d1: "援護射撃で敵全体を遠距離から制圧する。", s2: ["120番の格闘術", 216, "battle"], d2: "特殊部隊仕込みの格闘術で敵1体を近距離から倒す。", ab: ["ヒョンジュの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGYONGSIK_NAMES = ["パク・ヨンシク", "パクヨンシク", "ぱく・よんしく", "ぱくよんしく", "パク・ヨンシク（イカゲーム）", "イカゲームのパク・ヨンシク", "ヨンシク", "よんしく", "007番"];
export function igyongsikCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "007番の息子", classId: "hero", elementId: "normal", subElementId: "faker", hp: 250, atk: 33, spd: 32, form: "humanoid", species: "igyongsik", skin: "#f2c79b", hair: "#23232e", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ヨンシクの賭け", 190, "faker"], d1: "一か八かの賭けで敵1体を遠距離から攻める。20%の確率で相手を興奮状態にする。", s2: ["母への謝罪", 150, "light"], d2: "母への謝罪の気持ちで味方1体のHPを回復する。", ab: ["ヨンシクの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGGEUMJA_NAMES = ["チャン・グムジャ", "チャングムジャ", "ちゃん・ぐむじゃ", "ちゃんぐむじゃ", "チャン・グムジャ（イカゲーム）", "イカゲームのチャン・グムジャ", "グムジャ", "ぐむじゃ", "149番"];
export function iggeumjaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "149番の母", classId: "priest", elementId: "light", subElementId: "lovely", hp: 254, atk: 33, spd: 24, form: "humanoid", species: "iggeumja", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["母の叱咤", 0, "lovely"], d1: "母の叱咤で味方全体のこうげきを1段階アップさせる。", s2: ["かんざしの刺突", 202, "metal"], d2: "かんざしで敵1体を近距離から突く。20%の確率で相手を毒状態にする。", ab: ["母子の絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGDAEHO_NAMES = ["カン・デホ", "カンデホ", "かん・でほ", "かんでほ", "カン・デホ（イカゲーム）", "イカゲームのカン・デホ", "デホ", "でほ", "388番"];
export function igdaehoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "388番の海兵隊", classId: "hero", elementId: "battle", subElementId: "wind", hp: 258, atk: 36, spd: 38, form: "humanoid", species: "igdaeho", skin: "#f2c79b", hair: "#23232e", primary: "#0f766e", secondary: "#ffffff", accent: "#38bdf8", s1: ["デホの突撃", 208, "battle"], d1: "海兵隊の突撃で敵1体を近距離から押し倒す。", s2: ["弾薬の運搬", 154, "normal"], d2: "弾薬を運ぶ勢いで敵全体を遠距離から圧する。20%の確率で相手を興奮状態にする。", ab: ["デホの身捌き", "25%の確率で攻撃を回避する。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGNOEUL_NAMES = ["ノウル", "のうる", "ノウル（イカゲーム）", "イカゲームのノウル", "カン・ノウル", "カンノウル", "かん・のうる", "かんのうる", "011番"];
export function ignoeulCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピンクの狙撃手", classId: "ranger", elementId: "metal", subElementId: "dark", hp: 252, atk: 38, spd: 39, form: "humanoid", species: "ignoeul", skin: "#ffe0d0", hair: "#23232e", primary: "#f06292", secondary: "#23232e", accent: "#d92b3a", s1: ["ノウルの狙撃", 226, "metal"], d1: "正確な狙撃で敵1体を遠距離から撃ち抜く。", s2: ["監視の威圧射撃", 148, "dark"], d2: "威圧射撃で敵全体を遠距離から牽制する。25%の確率で相手を恐怖状態にする。", ab: ["ノウルの急所", "クリティカル率が30%になる。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGGYEONGSEOK_NAMES = ["パク・ギョンソク", "パクギョンソク", "ぱく・ぎょんそく", "ぱくぎょんそく", "パク・ギョンソク（イカゲーム）", "イカゲームのパク・ギョンソク", "ギョンソク", "ぎょんそく", "246番"];
export function iggyeongseokCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "246番の画家", classId: "priest", elementId: "light", subElementId: "normal", hp: 248, atk: 34, spd: 30, form: "humanoid", species: "iggyeongseok", skin: "#f2c79b", hair: "#23232e", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ギョンソクの肖像画", 176, "light"], d1: "肖像画の視線で敵1体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", s2: ["娘への手紙", 192, "light"], d2: "娘への手紙の想いで味方1体のHPを回復する。", ab: ["ギョンソクの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGJEONGDAE_NAMES = ["イム・ジョンデ", "イムジョンデ", "いむ・じょんで", "いむじょんで", "イム・ジョンデ（イカゲーム）", "イカゲームのイム・ジョンデ", "ジョンデ", "じょんで", "100番"];
export function igjeongdaeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "100番の老人", classId: "mage", elementId: "faker", subElementId: "earth", hp: 260, atk: 36, spd: 23, form: "humanoid", species: "igjeongdae", skin: "#f2c79b", hair: "#c0c8d4", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ジョンデの演説", 168, "faker"], d1: "煽動の演説で敵全体を遠距離から熱狂させる。20%の確率で相手を興奮状態にする。", s2: ["ジョンデの杖撃ち", 200, "earth"], d2: "杖で敵1体を近距離から力任せに打つ。", ab: ["ジョンデの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGSEMI_NAMES = ["セミ", "せみ", "セミ（イカゲーム）", "イカゲームのセミ", "380番"];
export function igsemiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "380番の少女", classId: "assassin", elementId: "faker", subElementId: "creepy", hp: 242, atk: 34, spd: 40, form: "humanoid", species: "igsemi", skin: "#ffe0d0", hair: "#23232e", primary: "#0f766e", secondary: "#ffffff", accent: "#d92b3a", s1: ["セミの挑発", 172, "faker"], d1: "挑発的な言葉で敵1体を遠距離から煽る。25%の確率で相手を興奮状態にする。", s2: ["380番のナイフ", 198, "creepy"], d2: "ナイフで敵1体を近距離から斬りつける。20%の確率で相手を恐怖状態にする。", ab: ["セミの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const IGTHANOS_NAMES = ["タノス", "たのす", "タノス（イカゲーム）", "イカゲームのタノス", "チェ・スボン", "チェスボン", "230番"];
export function igthanosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "230番のラッパー", classId: "mage", elementId: "creepy", subElementId: "lovely", hp: 256, atk: 37, spd: 36, form: "humanoid", species: "igthanos", skin: "#ffe0d0", hair: "#9a5cf0", primary: "#0f766e", secondary: "#ffffff", accent: "#f06292", s1: ["タノスのラップ", 180, "creepy"], d1: "ノリノリのラップで敵全体を遠距離から翻弄する。20%の確率で相手を混乱状態にする。", s2: ["タノスのフォーク", 218, "metal"], d2: "フォークで敵1体を近距離から突き刺す。", ab: ["タノスの執念", "ダメージを受けるたび、こうげきが1段階アップする。賞金プール：倒れた味方1枚につき、自分の与えるダメージが10%上がる。"] });
}
export const BRTUNG_NAMES = ["トゥントゥントゥンサフール", "とぅんとぅんとぅんさふーる", "トゥントゥントゥン・サフール", "トゥントゥンサフール", "Tung Tung Tung Sahur"];
export function brtungCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜明けの丸太", classId: "monster", elementId: "earth", subElementId: "creepy", hp: 274, atk: 38, spd: 26, form: "golem", species: "brtung", skin: "#a06a3a", hair: "#6b4a2a", primary: "#8a5a2a", secondary: "#6b4a2a", accent: "#f4c92f", s1: ["トゥントゥントゥン・バット", 78, "earth"], d1: "野球バットで敵1体を近距離から3回連続で叩く。", s2: ["サフールの太鼓", 166, "creepy"], d2: "夜明け前の太鼓の音で敵全体を遠距離から震わせる。20%の確率で相手を恐怖状態にする。", ab: ["丸太の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const BATCH43_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [IGSANGWOO_NAMES, igsangwooCard], [IGSAEBYEOK_NAMES, igsaebyeokCard],
  [IGILNAM_NAMES, igilnamCard], [IGDEOKSU_NAMES, igdeoksuCard],
  [IGMINYEO_NAMES, igminyeoCard], [IGALI_NAMES, igaliCard],
  [IGJIYEONG_NAMES, igjiyeongCard], [IGJUNHO_NAMES, igjunhoCard],
  [IGFRONTMAN_NAMES, igfrontmanCard], [IGMEONGGI_NAMES, igmyeonggiCard],
  [IGHYUNJU_NAMES, ighyunjuCard], [IGYONGSIK_NAMES, igyongsikCard],
  [IGGEUMJA_NAMES, iggeumjaCard], [IGDAEHO_NAMES, igdaehoCard],
  [IGNOEUL_NAMES, ignoeulCard], [IGGYEONGSEOK_NAMES, iggyeongseokCard],
  [IGJEONGDAE_NAMES, igjeongdaeCard], [IGSEMI_NAMES, igsemiCard],
  [IGTHANOS_NAMES, igthanosCard], [BRTUNG_NAMES, brtungCard],
];
export function batch43Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH43_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
