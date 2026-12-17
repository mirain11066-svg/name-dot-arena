// @ts-nocheck
// バッチ141: 忍たま乱太郎20枚（摂津のきり丸〜不破雷蔵、七松小平太重複無視）。「忍術学園の絆」拡張+新ギミック「六年生の連携」(六年生同士+10%/体、battle.tsx nintama141Mult)。ユキは月代ユキと同名のため作品付き名・作品選択候補。立花仙蔵のみ絵未生成。
// カードデータ（作品別ファイル。旧 generate.ts L23013-L23100）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ141: 忍たま乱太郎20枚（摂津のきり丸〜不破雷蔵、七松小平太重複無視）。「忍術学園の絆」拡張+新ギミック「六年生の連携」(六年生同士+10%/体、battle.tsx nintama141Mult)。ユキは月代ユキと同名のため作品付き名・作品選択候補。立花仙蔵のみ絵未生成。
export const B141_0_NAMES = ["摂津のきり丸", "せっつのきりまる", "セッツノキリマル", "摂津のきり丸（忍たま乱太郎）", "きり丸", "Kirimaru"];
export function b141_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アルバイトの達人", classId: "assassin", elementId: "earth", subElementId: "faker", hp: 248, atk: 41, spd: 47, form: "humanoid", species: "nintamakirimaru", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5ad2c8", secondary: "#4a4a8a", accent: "#f4c92f", s1: ["小銭拾いの速業", 284, "faker"], d1: "落ちた小銭を拾う速業で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["アルバイト大作戦", 162, "earth"], d2: "あらゆるアルバイトの道具で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["お金に目がない", "25%の確率で攻撃を回避する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_1_NAMES = ["福富しんべヱ", "ふくとみしんべえ", "フクトミシンべエ", "福富しんべヱ（忍たま乱太郎）", "しんべヱ", "しんべえ", "Shinbee"];
export function b141_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "堺の豪商の若旦那", classId: "fighter", elementId: "earth", subElementId: "lovely", hp: 268, atk: 42, spd: 30, form: "humanoid", species: "nintamashinbee", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5ad2c8", secondary: "#2f9df4", accent: "#f4c92f", s1: ["怪力の頭突き", 288, "earth"], d1: "石のように硬い頭の頭突きで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["粘着鼻水の術", 164, "lovely"], d2: "粘着力のある鼻水で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["おっとりマイペース", "受けるダメージが常に20%減る。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_2_NAMES = ["土井半助", "どいはんすけ", "ドイハンスケ", "土井半助（忍たま乱太郎）", "半助", "土井先生", "Hansuke Doi"];
export function b141_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一年は組の教科担当", classId: "mage", elementId: "flame", subElementId: "psycho", hp: 272, atk: 44, spd: 42, form: "humanoid", species: "nintamadoi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a5a", secondary: "#5a6a8a", accent: "#e8862a", s1: ["火薬の調合", 292, "flame"], d1: "火薬委員顧問の調合した爆薬で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["兵法の授業", 166, "psycho"], d2: "兵法の授業の圧で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["胃が痛い", "自分の攻撃は状態異常耐性・無効化を無視する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_3_NAMES = ["山田伝蔵", "やまだでんぞう", "ヤマダデンゾウ", "山田伝蔵（忍たま乱太郎）", "伝蔵", "山田先生", "伝子", "Denzo Yamada"];
export function b141_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一年は組の実技担当", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 284, atk: 45, spd: 38, form: "humanoid", species: "nintamadenzo", skin: "#ffe3d0", hair: "#4a3226", primary: "#2e5a3a", secondary: "#8a6a4a", accent: "#f4c92f", s1: ["戦忍の実技", 294, "battle"], d1: "元戦忍の実技指導の打撃で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["変装・伝子さん", 168, "earth"], d2: "女装の伝子さんの迫力で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["父親のような愛情", "場にいる間、味方全体のこうげきが1.15倍になる。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_4_NAMES = ["山田利吉", "やまだりきち", "ヤマダリキチ", "山田利吉（忍たま乱太郎）", "利吉", "Rikichi Yamada"];
export function b141_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フリーの売れっ子忍者", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 276, atk: 45, spd: 49, form: "humanoid", species: "nintamarikichi", skin: "#ffe3d0", hair: "#4a2a1a", primary: "#1a2a4a", secondary: "#3a4a6a", accent: "#c8ccd8", s1: ["フリー忍者の苦無", 292, "dark"], d1: "売れっ子フリー忍者の苦無で敵1体を遠距離から撃つ。20%の確率で相手を毒状態にする。", s2: ["夜の潜入", 166, "wind"], d2: "音もなく潜入する夜の業で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["クールな美青年", "クリティカル率が30%になる。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_5_NAMES = ["食堂のおばちゃん", "しょくどうのおばちゃん", "ショクドウノオバチャン", "食堂のおばちゃん（忍たま乱太郎）"];
export function b141_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お残しは許しまへんで", classId: "priest", elementId: "flame", subElementId: "lovely", hp: 270, atk: 43, spd: 34, form: "humanoid", species: "nintamashokudo", skin: "#ffe3d0", hair: "#6a4230", primary: "#ffffff", secondary: "#8a4a6a", accent: "#e8862a", s1: ["お残しは許しまへんでー！", 290, "flame"], d1: "食堂のおばちゃんの怒号とお玉で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["学園食堂のごはん", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["パワフル食堂", "味方のHPを回復すると、自分もその半分回復する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_6_NAMES = ["ヘムヘム", "へむへむ", "ヘムヘム（忍たま乱太郎）", "Hemhem"];
export function b141_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "学園長の愛犬", classId: "monster", elementId: "normal", subElementId: "wind", hp: 252, atk: 41, spd: 44, form: "beast", species: "nintamahemhem", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#4a4a8a", accent: "#f28ab8", s1: ["忍犬の体当たり", 282, "normal"], d1: "忍犬ヘムヘムの体当たりで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["のんびりお昼寝", 160, "wind"], d2: "のんびりした欠伸の波で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["忍術学園の人気者", "毎ターン終了時、HPが70回復する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_7_NAMES = ["学園長先生", "がくえんちょうせんせい", "ガクエンチョウセンセイ", "学園長先生（忍たま乱太郎）", "大川平次渦正", "おおかわへいじうずまさ", "学園長"];
export function b141_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍術学園の創設者", classId: "mage", elementId: "psycho", subElementId: "light", hp: 278, atk: 44, spd: 33, form: "humanoid", species: "nintamagakuencho", skin: "#ffe3d0", hair: "#ffffff", primary: "#2e5a3a", secondary: "#8a6a4a", accent: "#f4c92f", s1: ["思いつきの命令", 292, "psycho"], d1: "学園長の思いつきの命令で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["学園長の扇子", 166, "light"], d2: "扇子を振る学園長の威厳で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["思いつきで振り回す", "場にいる間、敵全体の与えるダメージが0.9倍になる。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_8_NAMES = ["ユキ（忍たま乱太郎）", "忍たま乱太郎のユキ", "ゆき（忍たま乱太郎）", "Yuki (Nintama)"];
export function b141_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "くの一教室のリーダー格", classId: "assassin", elementId: "lovely", subElementId: "wind", hp: 250, atk: 42, spd: 46, form: "humanoid", species: "nintamayuki", skin: "#ffe3d0", hair: "#e8862a", primary: "#d92b4a", secondary: "#ff8fc7", accent: "#f4c92f", s1: ["くの一のいたずら", 286, "lovely"], d1: "くの一教室のいたずらで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["手裏剣の舞", 164, "wind"], d2: "手裏剣の舞で敵全体を遠距離から撃つ。20%の確率で相手を混乱状態にする。", ab: ["お転婆くの一", "25%の確率で攻撃を回避する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_9_NAMES = ["トモミ", "ともみ", "トモミ（忍たま乱太郎）", "Tomomi"];
export function b141_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怪力のくの一", classId: "fighter", elementId: "battle", subElementId: "lovely", hp: 254, atk: 43, spd: 40, form: "humanoid", species: "nintamatomomi", skin: "#ffe3d0", hair: "#2a4a9a", primary: "#d92b4a", secondary: "#ff8fc7", accent: "#7cc7ff", s1: ["空手の達人", 290, "battle"], d1: "包囲網を突破する空手で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["優しい笑顔の圧", 164, "lovely"], d2: "優しい笑顔の裏の怪力で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["怒ると怖い", "状態異常の間、与えるダメージが1.5倍になる。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_10_NAMES = ["シゲ", "しげ", "シゲ（忍たま乱太郎）", "大川シゲ", "おおかわしげ", "おシゲちゃん", "Shige"];
export function b141_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "学園長の孫娘", classId: "priest", elementId: "lovely", subElementId: "light", hp: 248, atk: 40, spd: 45, form: "humanoid", species: "nintamashige", skin: "#ffe3d0", hair: "#6a4230", primary: "#d92b4a", secondary: "#ffb7d5", accent: "#ffffff", s1: ["ハンカチの優しさ", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["身軽なくの一", 282, "lovely"], d2: "ぽっちゃり体型とは裏腹の身軽さで敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["仲裁役", "毎ターン終了時、HPが70回復する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_11_NAMES = ["善法寺伊作", "ぜんぽうじいさく", "ゼンポウジイサク", "善法寺伊作（忍たま乱太郎）", "伊作", "Isaku Zenpoji"];
export function b141_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "保健委員長", classId: "priest", elementId: "light", subElementId: "wind", hp: 266, atk: 42, spd: 40, form: "humanoid", species: "nintamaisaku", skin: "#ffe3d0", hair: "#a86a3a", primary: "#1e4a2e", secondary: "#5cc94a", accent: "#ffffff", s1: ["保健委員長の手当て", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["雑兵槍", 288, "wind"], d2: "雑兵槍の穂先で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["不運大魔王", "味方のHPを回復すると、自分もその半分回復する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_12_NAMES = ["食満留三郎", "けまとめさぶろう", "ケマトメサブロウ", "食満留三郎（忍たま乱太郎）", "留三郎", "Tomesaburo Kema"];
export function b141_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "用具委員長", classId: "fighter", elementId: "metal", subElementId: "battle", hp: 280, atk: 45, spd: 43, form: "humanoid", species: "nintamatome", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1e4a2e", secondary: "#c8ccd8", accent: "#e8862a", s1: ["鉄双節棍", 294, "metal"], d1: "鉄双節棍の連打で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["勝負だ！", 168, "battle"], d2: "熱血の勝負宣言で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["兄貴肌の用具委員長", "状態異常の間、与えるダメージが1.5倍になる。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_13_NAMES = ["潮江文次郎", "しおえもんじろう", "シオエモンジロウ", "潮江文次郎（忍たま乱太郎）", "文次郎", "Monjiro Shioe"];
export function b141_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "会計委員長", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 282, atk: 46, spd: 41, form: "humanoid", species: "nintamamonjiro", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1e4a2e", secondary: "#8a6a4a", accent: "#f4c92f", s1: ["10キロの算盤", 296, "earth"], d1: "10キロの鉄算盤を振り回して敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ギンギンに行こうぜ！", 168, "battle"], d2: "ギンギンの鍛錬の気迫で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["会計委員長の厳格さ", "場にいる間、敵全体の与えるダメージが0.9倍になる。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_14_NAMES = ["立花仙蔵", "たちばなせんぞう", "タチバナセンゾウ", "立花仙蔵（忍たま乱太郎）", "仙蔵", "Senzo Tachibana"];
export function b141_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "作法委員長", classId: "mage", elementId: "flame", subElementId: "psycho", hp: 270, atk: 45, spd: 44, form: "humanoid", species: "nintamasenzo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1e4a2e", secondary: "#2a2a3a", accent: "#e8862a", s1: ["宝録火矢", 294, "flame"], d1: "火薬の専門家が放つ宝録火矢で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["忍術は科学", 166, "psycho"], d2: "冷静な計算に基づく火薬の爆発で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["学園一のクール", "自分の攻撃は状態異常耐性・無効化を無視する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_15_NAMES = ["中在家長次", "なかざいけちょうじ", "ナカザイケチョウジ", "中在家長次（忍たま乱太郎）", "長次", "Choji Nakazaike"];
export function b141_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "図書委員長", classId: "assassin", elementId: "dark", subElementId: "earth", hp: 284, atk: 44, spd: 36, form: "humanoid", species: "nintamachoji", skin: "#ffe3d0", hair: "#2a2a32", primary: "#1e4a2e", secondary: "#5a4a3a", accent: "#c8ccd8", s1: ["縄標", 292, "dark"], d1: "縄標を自在に操り敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["もそもその圧", 166, "earth"], d2: "寡黙な図書委員長の圧で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["沈黙の生き字引", "受けるダメージが常に20%減る。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_16_NAMES = ["七松小平太", "ななまつこへいた", "ナナマツコヘイタ", "七松小平太（忍たま乱太郎）", "小平太", "Koheita Nanamatsu"];
export function b141_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "体育委員長", classId: "fighter", elementId: "wind", subElementId: "battle", hp: 278, atk: 45, spd: 48, form: "humanoid", species: "nintamakoheita", skin: "#ffe3d0", hair: "#6a4230", primary: "#1e4a2e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["八方手裏剣", 292, "wind"], d1: "八方手裏剣を投げて敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["いけいけどんどん", 168, "battle"], d2: "いけいけどんどんの突進で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["野生児の体力", "クリティカル率が30%になる。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_17_NAMES = ["久々知兵助", "くくちへいすけ", "ククチヘイスケ", "久々知兵助（忍たま乱太郎）", "兵助", "豆腐小僧", "Heisuke Kukuchi"];
export function b141_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "火薬委員長代理", classId: "mage", elementId: "flame", subElementId: "earth", hp: 262, atk: 43, spd: 39, form: "humanoid", species: "nintamaheisuke", skin: "#ffe3d0", hair: "#2a2a32", primary: "#3a3a7a", secondary: "#7cc7ff", accent: "#ffffff", s1: ["豆腐小僧の火薬", 290, "flame"], d1: "火薬委員会の調合した爆薬で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["豆腐の知識", 164, "earth"], d2: "豆腐への情熱を語り尽くして敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["真面目な火薬委員", "自分の攻撃は状態異常耐性・無効化を無視する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_18_NAMES = ["尾浜勘右衛門", "おはまかんえもん", "オハマカンエモン", "尾浜勘右衛門（忍たま乱太郎）", "勘右衛門", "Kanemon Ohama"];
export function b141_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "学級委員長委員会委員長代理", classId: "assassin", elementId: "metal", subElementId: "wind", hp: 264, atk: 43, spd: 42, form: "humanoid", species: "nintamakanemon", skin: "#ffe3d0", hair: "#6a4230", primary: "#3a3a7a", secondary: "#c8ccd8", accent: "#7cc7ff", s1: ["万力鎖", 290, "metal"], d1: "万力鎖を振り回して敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["まとめ役の号令", 164, "wind"], d2: "学級委員長のまとめ役の号令で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["巻き込まれ体質", "25%の確率で攻撃を回避する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B141_19_NAMES = ["不破雷蔵", "ふわらいぞう", "フワライゾウ", "不破雷蔵（忍たま乱太郎）", "雷蔵", "Raizo Fuwa"];
export function b141_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "図書委員長代理", classId: "mage", elementId: "psycho", subElementId: "water", hp: 260, atk: 42, spd: 38, form: "humanoid", species: "nintamaraizo", skin: "#ffe3d0", hair: "#a86a3a", primary: "#3a3a7a", secondary: "#7cc7ff", accent: "#f6d97a", s1: ["図書委員の苦無", 288, "psycho"], d1: "図書委員長代理の苦無で敵1体を遠距離から撃つ。20%の確率で相手を幻状態にする。", s2: ["優柔不断の迷い", 162, "water"], d2: "選択に迷い続ける波紋で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["温厚な誠実さ", "毎ターン終了時、HPが70回復する。忍術学園の絆：自分以外の忍たま乱太郎の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH141_CARDS: [string[], (name: string) => GeneratedCard][] = [[B141_0_NAMES, b141_0Card], [B141_1_NAMES, b141_1Card], [B141_2_NAMES, b141_2Card], [B141_3_NAMES, b141_3Card], [B141_4_NAMES, b141_4Card], [B141_5_NAMES, b141_5Card], [B141_6_NAMES, b141_6Card], [B141_7_NAMES, b141_7Card], [B141_8_NAMES, b141_8Card], [B141_9_NAMES, b141_9Card], [B141_10_NAMES, b141_10Card], [B141_11_NAMES, b141_11Card], [B141_12_NAMES, b141_12Card], [B141_13_NAMES, b141_13Card], [B141_14_NAMES, b141_14Card], [B141_15_NAMES, b141_15Card], [B141_16_NAMES, b141_16Card], [B141_17_NAMES, b141_17Card], [B141_18_NAMES, b141_18Card], [B141_19_NAMES, b141_19Card]];
export function batch141Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH141_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
