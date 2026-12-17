// @ts-nocheck
// バッチ24: 原神残り11 + スターレイル繰り上げ9
// カードデータ（作品別ファイル。旧 generate.ts L12433-L12534）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ24: 原神残り11 + スターレイル繰り上げ9 ----
// カフカは追加済みのため重複扱いで繰り上げ、符玄までで20枚。
// 重複組カフカはふりがな召喚だけ補完する（下の登録参照）。
export const GSKLEE_NAMES = ["クレー", "くれー", "Klee"];
export function gsKleeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "逃げ回る太陽", classId: "mage", elementId: "flame", subElementId: "lovely", hp: 215, atk: 36, spd: 38, form: "humanoid", species: "gsklee", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ぽんぽん爆弾", 175, "flame"], d1: "跳ねる爆弾で敵全体を遠距離から吹き飛ばす。25%の確率で相手をやけど状態にする。", s2: ["ドッカン花火", 250, "flame"], d2: "特大の花火爆弾で敵1体を遠距離から吹き飛ばす。30%の確率で相手をやけど状態にする。", ab: ["四つ葉の幸運", "クリティカル率が30%に上がる。"] });
}
export const GSALBEDO_NAMES = ["アルベド", "あるべど", "Albedo"];
export function gsAlbedoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白亜の申し子", classId: "alchemist", elementId: "earth", subElementId: "metal", hp: 245, atk: 37, spd: 34, form: "humanoid", species: "gsalbedo", skin: "#ffe8e0", hair: "#f2e3c0", primary: "#ffffff", secondary: "#26355e", accent: "#f4c92f", s1: ["陽華の花", 180, "earth"], d1: "岩の花を咲かせ、敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["創生法・擬似陽華", 255, "earth"], d2: "錬金術の岩花で敵1体を遠距離から砕く。25%の確率で相手を石化状態にする。", ab: ["白亜の探究", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const GSEULA_NAMES = ["エウルア", "えうるあ", "エウルア・ローレンス", "Eula"];
export function gsEulaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷霧の淑女", classId: "knight", elementId: "ice", subElementId: "battle", hp: 270, atk: 39, spd: 36, form: "humanoid", species: "gseula", skin: "#ffe0d0", hair: "#a8d8f0", primary: "#26355e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["氷潮の渦", 185, "ice"], d1: "大剣の舞いで敵全体を近距離から薙ぐ。20%の確率で相手を凍結状態にする。", s2: ["凝浪の光剣", 265, "ice"], d2: "氷の光剣で敵1体を近距離から叩き斬る。25%の確率で相手を凍結状態にする。使用後は1ターン休む。", ab: ["復讐の舞踏", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。"] });
}
export const GSKEQING_NAMES = ["刻晴", "こくせい", "コクセイ", "Keqing"];
export function gsKeqingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "疾雷の玉衡", classId: "swordsman", elementId: "thunder", subElementId: "battle", hp: 235, atk: 38, spd: 46, form: "humanoid", species: "gskeqing", skin: "#ffe0d0", hair: "#c9a8e8", primary: "#5e2a8a", secondary: "#ffffff", accent: "#f4c92f", s1: ["星辰帰位", 240, "thunder"], d1: "雷楔と共に瞬移し、敵1体を近距離から斬る。25%の確率で相手を麻痺状態にする。", s2: ["天街巡遊", 170, "thunder"], d2: "雷の影で敵全体を遠距離から斬り抜ける。20%の確率で相手を麻痺状態にする。", ab: ["雷楔の疾走", "常に先手で攻撃する。"] });
}
export const GSQIQI_NAMES = ["七七", "なな", "ナナ", "Qiqi"];
export function gsQiqiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷の薬採り少女", classId: "priest", elementId: "ice", subElementId: "lovely", hp: 250, atk: 32, spd: 33, form: "humanoid", species: "gsqiqi", skin: "#f2ecff", hair: "#c9b8e8", primary: "#5e2a8a", secondary: "#7cc7ff", accent: "#f4c92f", s1: ["仙法・寒病鬼差", 160, "ice"], d1: "氷の霊の力で味方全体のHPを回復する。", s2: ["救苦度厄", 230, "ice"], d2: "氷の剣で敵1体を近距離から斬る。25%の確率で相手を凍結状態にする。", ab: ["凍てつく再生", "毎ターン、味方全体のHPが最大HPの1/20回復する。"] });
}
export const GSHUTAO_NAMES = ["胡桃", "ふーたお", "フータオ", "Hu Tao"];
export function gsHutaoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雪解けの梅の香り", classId: "assassin", elementId: "flame", subElementId: "horror", hp: 240, atk: 39, spd: 42, form: "humanoid", species: "gshutao", skin: "#ffe0d0", hair: "#6d4c41", primary: "#23232e", secondary: "#d92b3a", accent: "#f49ac1", s1: ["蝶導来生", 260, "flame"], d1: "彼岸の蝶をまとい、敵1体を近距離から突く。25%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["安神秘法", 0, "flame"], d2: "秘法で味方全体のこうげきを1段階アップさせる。", ab: ["彼岸の蝶", "攻撃で与えたダメージの25%だけ自分のHPが回復する。"] });
}
export const GSZHONGLI_NAMES = ["鍾離", "しょうり", "ショウリ", "Zhongli"];
export function gsZhongliCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "岩王帝君", classId: "knight", elementId: "earth", subElementId: "brave", hp: 320, atk: 38, spd: 30, form: "humanoid", species: "gszhongli", skin: "#ffe0d0", hair: "#4a3226", primary: "#23232e", secondary: "#f4c92f", accent: "#e07b2a", s1: ["地心", 185, "earth"], d1: "岩の柱を立て、敵全体を遠距離から震わせる。20%の確率で相手を石化状態にする。", s2: ["天星", 270, "earth"], d2: "天から岩の星を落とし、敵1体を遠距離から砕く。30%の確率で相手を石化状態にする。使用後は1ターン休む。", ab: ["岩の契約", "ぼうぎょが上がって受けるダメージが20%減る。"] });
}
export const GSTARTAGLIA_NAMES = ["タルタリヤ", "たるたりや", "公子", "Tartaglia"];
export function gsTartagliaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闘争の渦", classId: "knight", elementId: "water", subElementId: "battle", hp: 255, atk: 40, spd: 44, form: "humanoid", species: "gstartaglia", skin: "#ffe0d0", hair: "#e07b2a", primary: "#5d6d7e", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["魔王武装・狂瀾", 255, "water"], d1: "水の双剣で敵1体を近距離から斬り裂く。25%の確率で相手を混乱状態にする。", s2: ["断流・斬", 175, "water"], d2: "水刃の乱舞で敵全体を近距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["闘争本能", "HPが半分以下のとき、与えるダメージが1.25倍になる。"] });
}
export const GSXIAO_NAMES = ["魈", "しょう", "ショウ", "Xiao"];
export function gsXiaoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "護法夜叉", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 245, atk: 40, spd: 48, form: "humanoid", species: "gsxiao", skin: "#ffe0d0", hair: "#1a6d5a", primary: "#ffffff", secondary: "#5e2a8a", accent: "#7ac74f", s1: ["風輪両立", 235, "wind"], d1: "風をまとい敵1体を近距離から突く。25%の確率で相手を恐怖状態にする。", s2: ["靖妖儺舞", 180, "wind"], d2: "夜叉の舞いで敵全体を近距離から薙ぐ。25%の確率で相手を恐怖状態にする。", ab: ["儺面の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const GSRAIDEN_NAMES = ["雷電将軍", "らいでんしょうぐん", "ライデンショウグン", "雷電", "Raiden Shogun"];
export function gsRaidenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一心浄土の主", classId: "knight", elementId: "thunder", subElementId: "brave", hp: 310, atk: 40, spd: 38, form: "humanoid", species: "gsraiden", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#d92b3a", s1: ["無想の一太刀", 275, "thunder"], d1: "無想の一太刀で敵1体を近距離から斬り捨てる。30%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["奥義・夢想真説", 185, "thunder"], d2: "雷の輪から放つ斬撃で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["永遠の威圧", "自分が場にいる間、敵全体の与えるダメージが10%減る。"] });
}
export const GSAYAKA_NAMES = ["神里綾華", "かみさとあやか", "カミサトアヤカ", "綾華", "あやか", "Ayaka"];
export function gsAyakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白鷺の姫君", classId: "swordsman", elementId: "ice", subElementId: "lovely", hp: 250, atk: 37, spd: 40, form: "humanoid", species: "gsayaka", skin: "#ffe0d0", hair: "#a8d8f0", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["神里流・氷華", 245, "ice"], d1: "氷華の太刀で敵1体を近距離から斬る。25%の確率で相手を凍結状態にする。", s2: ["神里流・霜滅", 175, "ice"], d2: "霜の旋風で敵全体を遠距離から凍らせる。20%の確率で相手を凍結状態にする。", ab: ["白鷺の剣技", "クリティカル率が30%に上がる。"] });
}
export const HSRTRAILBLAZER_NAMES = ["開拓者", "かいたくしゃ", "カイタクシャ", "開拓者（崩壊スターレイル）", "Trailblazer"];
export function hsrTrailblazerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星核の器", classId: "hero", elementId: "normal", subElementId: "brave", hp: 265, atk: 38, spd: 36, form: "humanoid", species: "hsrtrailblazer", skin: "#ffe0d0", hair: "#9aa5b8", primary: "#23232e", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["ルールは破るためにある", 250, "normal"], d1: "バットで敵1体を近距離から打ち飛ばす。25%の確率で相手を混乱状態にする。", s2: ["炎槍・炎滅の槍", 180, "flame"], d2: "炎の槍で敵全体を近距離から薙ぐ。20%の確率で相手をやけど状態にする。", ab: ["開拓の絆", "味方全員が健在な間、自分の与えるダメージが1.2倍になる。"] });
}
export const HSRMARCH_NAMES = ["三月なのか", "みつきなのか", "ミツキナノカ", "March 7th"];
export function hsrMarchCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷漬けの少女", classId: "ranger", elementId: "ice", subElementId: "lovely", hp: 235, atk: 34, spd: 40, form: "humanoid", species: "hsrmarch", skin: "#ffe0d0", hair: "#f49ac1", primary: "#ffffff", secondary: "#2a4d9b", accent: "#7cc7ff", s1: ["氷結の矢", 230, "ice"], d1: "氷の矢で敵1体を遠距離から射る。25%の確率で相手を凍結状態にする。", s2: ["少女の決意", 165, "ice"], d2: "氷の護りで味方全体のHPを回復する。", ab: ["六相氷の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const HSRDANHENG_NAMES = ["丹恒", "たんこう", "タンコウ", "Dan Heng"];
export function hsrDanhengCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "持明の末裔", classId: "knight", elementId: "wind", subElementId: "water", hp: 250, atk: 38, spd: 45, form: "humanoid", species: "hsrdanheng", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#1a6d5a", accent: "#f4c92f", s1: ["雲騎槍術・疾風", 245, "wind"], d1: "撃雲の槍で敵1体を近距離から突く。25%の確率で相手を恐怖状態にする。", s2: ["蒼龍濯世", 175, "water"], d2: "蒼龍の水流で敵全体を遠距離から洗う。25%の確率で相手を幻状態にする。", ab: ["雲騎の身捌き", "25%の確率で攻撃を回避する。"] });
}
export const HSRHIMEKO_NAMES = ["姫子", "ひめこ", "ヒメコ", "姫子（崩壊スターレイル）", "Himeko"];
export function hsrHimekoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星穹列車の領航員", classId: "mage", elementId: "flame", subElementId: "lovely", hp: 255, atk: 37, spd: 34, form: "humanoid", species: "hsrhimeko", skin: "#ffe0d0", hair: "#d92b3a", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["軌道砲撃", 260, "flame"], d1: "列車の軌道砲で敵1体を遠距離から焼く。25%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["勝利の哨戒", 170, "flame"], d2: "ドローンの丸鋸で敵全体を遠距離から薙ぐ。20%の確率で相手をやけど状態にする。", ab: ["領航員の号令", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const HSRWELT_NAMES = ["ヴェルト", "べると", "ベルト", "ヴェルト・ヨウ", "Welt"];
export function hsrWeltCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "理の律者", classId: "mage", elementId: "dark", subElementId: "metal", hp: 260, atk: 38, spd: 32, form: "humanoid", species: "hsrwelt", skin: "#ffe0d0", hair: "#6d4c41", primary: "#5d6d7e", secondary: "#23232e", accent: "#d92b3a", s1: ["重力の渦", 180, "dark"], d1: "重力の渦で敵全体を遠距離から引き寄せる。25%の確率で相手を混乱状態にする。", s2: ["擬似ブラックホール", 265, "dark"], d2: "擬似ブラックホールで敵1体を遠距離から呑み込む。25%の確率で相手を恐怖状態にする。使用後は1ターン休む。", ab: ["重力の拘束", "攻撃が命中したとき、25%の確率で相手を麻痺状態にする。"] });
}
export const HSRSILVERWOLF_NAMES = ["銀狼", "ぎんろう", "ギンロウ", "Silver Wolf"];
export function hsrSilverwolfCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星核ハンターのハッカー", classId: "assassin", elementId: "thunder", subElementId: "faker", hp: 225, atk: 36, spd: 47, form: "humanoid", species: "hsrsilverwolf", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#5e2a8a", accent: "#7cc7ff", s1: ["システムクラッシュ", 240, "thunder"], d1: "ハッキングで敵1体を遠距離から落とす。30%の確率で相手を麻痺状態にする。", s2: ["ぎゃくてんせかい", 0, "faker"], d2: "場を3ターンの間『リバース』にする。リバースではすばやさの低い順に行動する。使用後は2ターン休む。", ab: ["エーテル編集", "25%の確率で攻撃を回避する。"] });
}
export const HSRBLADE_NAMES = ["刃", "刃（崩壊スターレイル）", "じん（スターレイル）", "Blade"];
export function hsrBladeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "彼岸の剣客", classId: "swordsman", elementId: "wind", subElementId: "dark", hp: 285, atk: 40, spd: 42, form: "humanoid", species: "hsrblade", skin: "#ffe8e0", hair: "#26355e", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["支離剣", 255, "wind"], d1: "ひび割れた剣で敵1体を近距離から斬る。25%の確率で相手を呪い状態にする。", s2: ["彼岸葬送", 185, "dark"], d2: "彼岸の花と共に敵全体を近距離から斬り払う。20%の確率で相手を恐怖状態にする。", ab: ["不死の肉身", "HPが0になるダメージを受けても、1回だけHP1で耐える。"] });
}
export const HSRJINGYUAN_NAMES = ["景元", "けいげん", "ケイゲン", "Jing Yuan"];
export function hsrJingyuanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神策将軍", classId: "knight", elementId: "thunder", subElementId: "brave", hp: 300, atk: 39, spd: 35, form: "humanoid", species: "hsrjingyuan", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["神君・斬勘破邪", 270, "thunder"], d1: "神君の一撃で敵1体を遠距離から砕く。25%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["景元の采配", 0, "thunder"], d2: "将軍の采配で味方全体のこうげきを1段階アップさせる。", ab: ["神策府の号令", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。"] });
}
export const HSRFUXUAN_NAMES = ["符玄", "ふげん", "フゲン", "Fu Xuan"];
export function hsrFuxuanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太卜司の太卜", classId: "mage", elementId: "psycho", subElementId: "light", hp: 240, atk: 35, spd: 38, form: "humanoid", species: "hsrfuxuan", skin: "#ffe0d0", hair: "#f49ac1", primary: "#ffffff", secondary: "#5e2a8a", accent: "#f4c92f", s1: ["窮観陣", 175, "psycho"], d1: "占いの陣で敵全体を遠距離から惑わす。25%の確率で相手を幻状態にする。", s2: ["乾坤の陣", 160, "light"], d2: "乾坤の陣で味方全体のHPを回復する。", ab: ["窮観の法眼", "クリティカル率が30%に上がる。"] });
}
export const BATCH24_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [GSKLEE_NAMES, gsKleeCard], [GSALBEDO_NAMES, gsAlbedoCard],
  [GSEULA_NAMES, gsEulaCard], [GSKEQING_NAMES, gsKeqingCard],
  [GSQIQI_NAMES, gsQiqiCard], [GSHUTAO_NAMES, gsHutaoCard],
  [GSZHONGLI_NAMES, gsZhongliCard], [GSTARTAGLIA_NAMES, gsTartagliaCard],
  [GSXIAO_NAMES, gsXiaoCard], [GSRAIDEN_NAMES, gsRaidenCard],
  [GSAYAKA_NAMES, gsAyakaCard], [HSRTRAILBLAZER_NAMES, hsrTrailblazerCard],
  [HSRMARCH_NAMES, hsrMarchCard], [HSRDANHENG_NAMES, hsrDanhengCard],
  [HSRHIMEKO_NAMES, hsrHimekoCard], [HSRWELT_NAMES, hsrWeltCard],
  [HSRSILVERWOLF_NAMES, hsrSilverwolfCard], [HSRBLADE_NAMES, hsrBladeCard],
  [HSRJINGYUAN_NAMES, hsrJingyuanCard], [HSRFUXUAN_NAMES, hsrFuxuanCard],
];
export function batch24Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH24_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
