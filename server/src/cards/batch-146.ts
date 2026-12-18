// @ts-nocheck
// バッチ146: 鬼灯の冷徹残り18枚+かいけつゾロリ先頭2枚。「地獄の獄卒連携」拡張（HZ145_SPECIES空だった不具合も修正）+新ギミック「いたずらの王者の旅」(かいけつゾロリ同士+7%/体、battle.tsx zr146Mult)。桃太郎・蓬・ベルゼブブ・リリス・サタン・ミキは同名のため作品付き名・作品選択候補。絵は生成サービス障害で未生成（pending）。
// カードデータ（作品別ファイル。旧 generate.ts L23453-L23540）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ146: 鬼灯の冷徹残り18枚+かいけつゾロリ先頭2枚。「地獄の獄卒連携」拡張（HZ145_SPECIES空だった不具合も修正）+新ギミック「いたずらの王者の旅」(かいけつゾロリ同士+7%/体、battle.tsx zr146Mult)。桃太郎・蓬・ベルゼブブ・リリス・サタン・ミキは同名のため作品付き名・作品選択候補。絵は生成サービス障害で未生成（pending）。
export const B146_0_NAMES = ["白澤", "はくたく", "ハクタク", "白澤（鬼灯の冷徹）", "Hakutaku"];
export function b146_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桃源郷の漢方薬局の神獣", classId: "mage", elementId: "light", subElementId: "leaf", hp: 270, atk: 45, spd: 40, form: "humanoid", species: "hzhakutaku", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#ffffff", secondary: "#2e7d32", accent: "#f4c92f", s1: ["白澤の漢方薬", 150, "light"], d1: "味方1人のHPを回復する。", s2: ["神獣の知識", 164, "leaf"], d2: "神獣の知識の波で敵全体を遠距離から打つ。この攻撃は相手の属性相性を無視する。20%の確率で相手を幻状態にする。", ab: ["女好きの神獣", "味方のHPを回復すると、自分もその半分回復する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_1_NAMES = ["桃太郎（鬼灯の冷徹）", "ももたろう", "モモタロウ", "桃太郎（ほおずき）", "Momotaro Hoozuki"];
export function b146_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "薬剤師を目指す元鬼退治", classId: "swordsman", elementId: "brave", subElementId: "leaf", hp: 264, atk: 45, spd: 42, form: "humanoid", species: "hzmomotaro", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#2a3a5a", accent: "#ff8fc7", s1: ["桃太郎の刀", 290, "brave"], d1: "刀で敵1体を近距離から斬る。HPが半分以上のとき威力290、半分以下になると威力230になる。20%の確率で相手を興奮状態にする。", s2: ["仙桃の薬学", 162, "leaf"], d2: "仙桃の薬の香りで敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["お供への思い", "攻撃を回避されると、こうげきが3段階上がる。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_2_NAMES = ["座敷童子（一子）", "いちこ", "イチコ", "一子", "座敷童子一子", "Ichiko"];
export function b146_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒髪黒着物の座敷童子", classId: "mage", elementId: "dark", subElementId: "horror", hp: 248, atk: 43, spd: 44, form: "humanoid", species: "hzichiko", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#ffffff", accent: "#d92b3a", s1: ["一子の小判", 288, "dark"], d1: "小判を投げて敵1体を遠距離から打つ。40%の確率で相手の能力アップを自分のものにする。20%の確率で相手を恐怖状態にする。", s2: ["無表情のイタズラ", 162, "horror"], d2: "無表情なイタズラで敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["双子の座敷童子", "状態異常になると、目の前の相手も同じ状態異常になる。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_3_NAMES = ["座敷童子（二子）", "にこ", "ニコ", "二子", "座敷童子二子", "Niko"];
export function b146_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白髪白着物の座敷童子", classId: "mage", elementId: "light", subElementId: "horror", hp: 248, atk: 43, spd: 44, form: "humanoid", species: "hzniko", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#1a1a22", accent: "#d92b3a", s1: ["二子の小判", 288, "light"], d1: "小判を投げて敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["無表情のイタズラ", 162, "horror"], d2: "無表情なイタズラで敵全体を遠距離から打つ。30%の確率で相手をねむけ状態にする。", ab: ["双子の座敷童子", "状態異常が治るとHPが最大HPの1/4回復する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_4_NAMES = ["ピーチ・マキ", "ぴーちまき", "ピーチマキ", "マキ（鬼灯の冷徹）", "Peach Maki"];
export function b146_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄のアイドル", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 254, atk: 44, spd: 46, form: "humanoid", species: "hzmaki", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ff8fc7", secondary: "#ffffff", accent: "#d92b3a", s1: ["キャラメル桃ジャム120%", 290, "lovely"], d1: "アイドルソングで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["金魚草イメージガール", 164, "faker"], d2: "金魚草大使の笑顔で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["迷走するキャラ", "敵カードがHPを回復するたびに、こうげきが1段階上がる。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_5_NAMES = ["檎", "檎（鬼灯の冷徹）", "Gon Hoozuki"]; // 裸名ゴン/ごんはHUNTER×HUNTERのゴンと衝突するため候補選択 (nda-gon-art-v1)
export function b146_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "野干の情報屋", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 256, atk: 44, spd: 47, form: "humanoid", species: "hzgon", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#6a5230", secondary: "#2a2a32", accent: "#f4c92f", s1: ["野干の情報網", 288, "faker"], d1: "裏社会の情報で敵1体を遠距離から打つ。50%の確率で相手の能力アップを自分のものにする。20%の確率で相手を混乱状態にする。", s2: ["賭博狂いの野干", 162, "dark"], d2: "賭けの駆け引きで敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["変化上手の野干", "自分の攻撃は状態異常耐性・無効化を無視する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_6_NAMES = ["金魚草", "きんぎょそう", "キンギョソウ", "金魚草（鬼灯の冷徹）", "Kingyosou"];
export function b146_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "叫ぶ地獄の植物", classId: "monster", elementId: "leaf", subElementId: "horror", hp: 262, atk: 44, spd: 30, form: "beast", species: "hzkingyosou", skin: "#ffe3d0", hair: "#2e7d32", primary: "#2e7d32", secondary: "#f5821f", accent: "#d92b3a", s1: ["金魚草の絶叫", 292, "horror"], d1: "金魚の顔の花の絶叫で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["金魚草畑", 166, "leaf"], d2: "金魚草畑の合唱で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["地獄の名物植物", "HPが0になると、敵全体に160のダメージを与える。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_7_NAMES = ["烏頭", "うず", "ウズ", "烏頭（鬼灯の冷徹）", "Uzu"];
export function b146_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "技術課の拷問器具開発者", classId: "mage", elementId: "metal", subElementId: "dark", hp: 258, atk: 44, spd: 40, form: "humanoid", species: "hzuzu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a32", secondary: "#5a3a8a", accent: "#7cc7ff", s1: ["拷問器具の試作機", 290, "metal"], d1: "試作の拷問器具で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["機械獄卒", 164, "dark"], d2: "機械獄卒の群れで敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["無茶な技術企画", "状態異常をかけるたびに、HPを60回復する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_8_NAMES = ["蓬（鬼灯の冷徹）", "よもぎ", "ヨモギ", "Yomogi Hoozuki"];
export function b146_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "技術課の調整役", classId: "mage", elementId: "leaf", subElementId: "psycho", hp: 256, atk: 43, spd: 38, form: "humanoid", species: "hzyomogi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e4a3a", secondary: "#2a2a32", accent: "#ff8fc7", s1: ["拷問器具の調整", 286, "leaf"], d1: "調整済みの器具で敵1体を遠距離から打つ。状態異常にかかっているときのみ使用できる。状態異常の効果を無視する。威力286。20%の確率で相手を毒状態にする。", s2: ["サブカル好きの鬼", 162, "psycho"], d2: "漫画・アニメ文化の波で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["鬼灯の幼馴染", "毎ターン終了時、HPが70回復する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_9_NAMES = ["ベルゼブブ（鬼灯の冷徹）", "べるぜぶぶ", "Beelzebub Hoozuki"];
export function b146_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "EU地獄の蠅の王", classId: "mage", elementId: "dark", subElementId: "faker", hp: 272, atk: 46, spd: 40, form: "humanoid", species: "hzbelze", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a32", secondary: "#5a1f2a", accent: "#f4c92f", s1: ["蠅の王の威圧", 294, "dark"], d1: "蠅の王の威圧で敵1体を遠距離から打つ。この攻撃は相手の属性相性を無視する。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["EU地獄の外交", 166, "faker"], d2: "EU地獄の外交圧力で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["鬼灯への対抗心", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_10_NAMES = ["リリス（鬼灯の冷徹）", "りりす", "レディ・リリス", "Lilith Hoozuki"];
export function b146_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベルゼブブ夫人", classId: "mage", elementId: "lovely", subElementId: "dark", hp: 266, atk: 45, spd: 42, form: "humanoid", species: "hzlilith", skin: "#ffe3d0", hair: "#8a6a3a", primary: "#5a1f2a", secondary: "#1a1a22", accent: "#ff8fc7", s1: ["誘惑の微笑み", 292, "lovely"], d1: "誘惑の微笑みで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["EU地獄の社交界", 164, "dark"], d2: "社交界の圧力で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["男を誘惑する本分", "状態異常の間、与えるダメージが1.5倍になる。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_11_NAMES = ["サタン（鬼灯の冷徹）", "さたん", "Satan Hoozuki"];
export function b146_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "EU地獄の王", classId: "fighter", elementId: "dark", subElementId: "flame", hp: 280, atk: 47, spd: 34, form: "humanoid", species: "hzsatan", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a1f2a", secondary: "#1a1a22", accent: "#f4c92f", s1: ["サタン王の一撃", 296, "dark"], d1: "魔王の拳で敵1体を近距離から打つ。HPが半分以上のとき威力296、半分以下になると威力240になる。20%の確率で相手を恐怖状態にする。", s2: ["EU地獄の業火", 166, "flame"], d2: "EU地獄の業火で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", ab: ["西洋地獄の支配者", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_12_NAMES = ["ミキ（鬼灯の冷徹）", "みき", "幹", "Miki Hoozuki"];
export function b146_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゴスロリ野干アイドル", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 252, atk: 44, spd: 46, form: "humanoid", species: "hzmiki", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#ff8fc7", accent: "#ffffff", s1: ["まきみきの歌声", 288, "lovely"], d1: "ユニットの歌声で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ニャーンのキャラ", 162, "dark"], d2: "語尾ニャーンのキャラで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["野干のアイドル", "攻撃を回避されると、こうげきが3段階上がる。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_13_NAMES = ["春一", "はるいち", "ハルイチ", "春一（鬼灯の冷徹）", "Haruichi"];
export function b146_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "摩訶鉢特摩のブリザード", classId: "fighter", elementId: "ice", subElementId: "wind", hp: 276, atk: 46, spd: 44, form: "humanoid", species: "hzharuichi", skin: "#ffe3d0", hair: "#ffffff", primary: "#7cc7ff", secondary: "#ffffff", accent: "#2f9df4", s1: ["雪合戦の豪速球", 294, "ice"], d1: "容赦ない雪玉で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。クールタイム1。", s2: ["八寒地獄の吹雪", 166, "wind"], d2: "八寒地獄の吹雪で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["頑丈な雪鬼", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_14_NAMES = ["漢", "おとこ", "漢さん", "漢の兄貴", "漢（鬼灯の冷徹）", "Otoko"];
export function b146_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宋帝庁の看板猫", classId: "fighter", elementId: "brave", subElementId: "faker", hp: 260, atk: 44, spd: 42, form: "beast", species: "hzotoko", skin: "#ffe3d0", hair: "#8a6a4a", primary: "#8a6a4a", secondary: "#ffffff", accent: "#d92b3a", s1: ["漢の兄貴の猫パンチ", 290, "brave"], d1: "二足歩行の猫の拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["よきにはからえ", 0, "faker"], d2: "このターンに敵カードが自分を倒すと、そのカードを道連れにする。LR・SPLRには効かない。", ab: ["自由な猫獄卒", "相手の攻撃力・威力アップ効果を無効化する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_15_NAMES = ["奪衣婆", "だつえば", "ダツエバ", "奪衣婆（鬼灯の冷徹）", "Datsueba"];
export function b146_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三途の川の鬼婆", classId: "mage", elementId: "water", subElementId: "horror", hp: 268, atk: 45, spd: 36, form: "humanoid", species: "hzdatsueba", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#5a3a8a", secondary: "#2a4a6a", accent: "#d92b3a", s1: ["衣を剥ぐ手", 292, "water"], d1: "亡者の衣を剥ぐ手で敵1体を近距離から打つ。40%の確率で相手の能力アップを自分のものにする。20%の確率で相手を恐怖状態にする。", s2: ["三途の川の怒号", 164, "horror"], d2: "三途の川の怒号で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["賽の河原の乳婆", "恐怖状態の間、全能力が3段階上がる。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_16_NAMES = ["夜叉一", "やしゃいち", "ヤシャイチ", "夜叉一（鬼灯の冷徹）", "Yashaichi"];
export function b146_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "子煩悩な夜叉", classId: "fighter", elementId: "brave", subElementId: "earth", hp: 274, atk: 46, spd: 40, form: "humanoid", species: "hzyashaichi", skin: "#ffe3d0", hair: "#6a4230", primary: "#2a3a5a", secondary: "#8a6a4a", accent: "#f4c92f", s1: ["夜叉の金棒", 294, "brave"], d1: "夜叉の金棒で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["子煩悩な夜叉", 164, "earth"], d2: "子供たちを守る気迫で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["溺愛する父親", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_17_NAMES = ["夜叉次郎", "やしゃじろう", "ヤシャジロウ", "夜叉次郎（鬼灯の冷徹）", "Yashajiro"];
export function b146_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜叉一の息子", classId: "fighter", elementId: "wind", subElementId: "brave", hp: 250, atk: 43, spd: 48, form: "humanoid", species: "hzyashajiro", skin: "#ffe3d0", hair: "#8a6a4a", primary: "#2f9df4", secondary: "#ffffff", accent: "#f4c92f", s1: ["夜叉次郎の突進", 286, "wind"], d1: "元気な突進で敵1体を近距離から打つ。状態異常にかかっているときのみ使用できる。状態異常の効果を無視する。威力286。20%の確率で相手を興奮状態にする。", s2: ["獄卒デビュー", 162, "brave"], d2: "獄卒デビューの気合で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["すくすく育った子", "状態異常をかけるたびに、HPを50回復する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_18_NAMES = ["ゾロリ", "ぞろり", "ゾロリ（かいけつゾロリ）", "かいけつゾロリ", "Zorori"];
export function b146_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "いたずらの王者を目指すキツネ", classId: "assassin", elementId: "faker", subElementId: "brave", hp: 262, atk: 45, spd: 46, form: "beast", species: "zrzorori", skin: "#ffe3d0", hair: "#f5821f", primary: "#5a3a8a", secondary: "#1a1a22", accent: "#f4c92f", s1: ["ゾロリの発明品", 292, "faker"], d1: "天才発明のメカで敵1体を遠距離から打つ。50%の確率で相手の能力アップを自分のものにする。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["いたずらの王者", 164, "brave"], d2: "いたずらの仕掛けで敵全体を遠距離から打つ。この攻撃は相手の属性相性を無視する。20%の確率で相手を幻状態にする。", ab: ["情に厚い発明家", "攻撃を回避されると、こうげきが3段階上がる。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B146_19_NAMES = ["イシシ", "いしし", "イシシ（かいけつゾロリ）", "Ishishi"];
export function b146_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾロリの弟子のイノシシ兄", classId: "fighter", elementId: "earth", subElementId: "brave", hp: 254, atk: 43, spd: 40, form: "beast", species: "zrishishi", skin: "#ffe3d0", hair: "#8a6a4a", primary: "#7cc7ff", secondary: "#2e7d32", accent: "#f4c92f", s1: ["イシシの体当たり", 288, "earth"], d1: "イノシシの体当たりで敵1体を近距離から打つ。HPが半分以上のとき威力288、半分以下になると威力220になる。20%の確率で相手を麻痺状態にする。", s2: ["メロンパンの香り", 162, "brave"], d2: "好物のメロンパンの香りで敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["せんせい慕う弟子", "毎ターン終了時、HPが60回復する。いたずらの王者の旅：自分以外のかいけつゾロリの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH146_CARDS: [string[], (name: string) => GeneratedCard][] = [[B146_0_NAMES, b146_0Card], [B146_1_NAMES, b146_1Card], [B146_2_NAMES, b146_2Card], [B146_3_NAMES, b146_3Card], [B146_4_NAMES, b146_4Card], [B146_5_NAMES, b146_5Card], [B146_6_NAMES, b146_6Card], [B146_7_NAMES, b146_7Card], [B146_8_NAMES, b146_8Card], [B146_9_NAMES, b146_9Card], [B146_10_NAMES, b146_10Card], [B146_11_NAMES, b146_11Card], [B146_12_NAMES, b146_12Card], [B146_13_NAMES, b146_13Card], [B146_14_NAMES, b146_14Card], [B146_15_NAMES, b146_15Card], [B146_16_NAMES, b146_16Card], [B146_17_NAMES, b146_17Card], [B146_18_NAMES, b146_18Card], [B146_19_NAMES, b146_19Card]];
export function batch146Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH146_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
