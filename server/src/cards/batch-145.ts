// @ts-nocheck
// バッチ145: どろろ残り11枚+鬼灯の冷徹先頭9枚。「鬼神退治の旅」拡張+新ギミック「地獄の獄卒連携」(鬼灯の冷徹同士+7%/体、battle.tsx hz145Mult)。九尾の狐・陸奥・イタチ・閻魔大王・シロ・茄子・芥子は同名のため作品付き名・作品選択候補。全20枚絵あり。どろろ(バッチ144)の絵は生成拒否で未生成のまま保留。
// カードデータ（作品別ファイル。旧 generate.ts L23365-L23452）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ145: どろろ残り11枚+鬼灯の冷徹先頭9枚。「鬼神退治の旅」拡張+新ギミック「地獄の獄卒連携」(鬼灯の冷徹同士+7%/体、battle.tsx hz145Mult)。九尾の狐・陸奥・イタチ・閻魔大王・シロ・茄子・芥子は同名のため作品付き名・作品選択候補。全20枚絵あり。どろろ(バッチ144)の絵は生成拒否で未生成のまま保留。
export const B145_0_NAMES = ["九尾の狐（どろろ）", "きゅうびのきつね", "キュウビノキツネ", "九尾", "Kyubi Dororo"];
export function b145_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "48の鬼神の一体", classId: "monster", elementId: "flame", subElementId: "faker", hp: 272, atk: 46, spd: 44, form: "beast", species: "drkyubi", skin: "#ffe3d0", hair: "#f4e8c8", primary: "#f4e8c8", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["狐火の九尾", 294, "flame"], d1: "九本の尾から放つ狐火で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["妖狐の幻術", 166, "faker"], d2: "妖狐の幻術で敵全体を遠距離から打つ。この攻撃は相手の属性相性を無視する。20%の確率で相手を幻状態にする。", ab: ["鬼神の妖気", "状態異常の間、与えるダメージが1.5倍になる。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_1_NAMES = ["ミドロ号", "みどろごう", "ミドロゴウ", "ミドロ", "Midoro"];
export function b145_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖怪に取り憑かれた馬", classId: "monster", elementId: "dark", subElementId: "battle", hp: 270, atk: 46, spd: 47, form: "beast", species: "drmidoro", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a32", secondary: "#5a1f2a", accent: "#d92b3a", s1: ["ミドロ号の蹴り", 292, "battle"], d1: "妖馬の後ろ蹴りで敵1体を近距離から打つ。HPが半分以上のとき威力292、半分以下になると威力220になる。20%の確率で相手を麻痺状態にする。", s2: ["暴走する妖馬", 164, "dark"], d2: "暴走する妖馬の突進で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["乗り手を操る妖怪", "攻撃を回避されると、こうげきが3段階上がる。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_2_NAMES = ["陸奥（どろろ）", "むつ", "ムツ", "Mutsu Dororo"];
export function b145_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "多宝丸の弓使い", classId: "swordsman", elementId: "wind", subElementId: "battle", hp: 262, atk: 45, spd: 46, form: "humanoid", species: "drmutsu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e4a3a", secondary: "#1a1a22", accent: "#c8ccd8", s1: ["陸奥の弓矢", 290, "wind"], d1: "弓矢で敵1体を遠距離から射る。40%の確率で相手の能力アップを自分のものにする。20%の確率で相手を麻痺状態にする。", s2: ["多宝丸への忠誠", 164, "battle"], d2: "忠誠の矢の雨で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["姉弟の絆", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_3_NAMES = ["兵庫", "ひょうご", "ヒョウゴ", "兵庫（どろろ）", "Hyogo Dororo"];
export function b145_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "多宝丸の剣士", classId: "swordsman", elementId: "battle", subElementId: "earth", hp: 268, atk: 45, spd: 40, form: "humanoid", species: "drhyogo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a4a", secondary: "#1a1a22", accent: "#c8ccd8", s1: ["兵庫の太刀", 280, "battle"], d1: "太刀で敵1体を近距離から斬る。状態異常にかかっているときのみ使用できる。状態異常の効果を無視する。20%の確率で相手を麻痺状態にする。", s2: ["姉を守る剣", 164, "earth"], d2: "姉を守る剣の波で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["陸奥の弟", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_4_NAMES = ["イタチ（どろろ）", "いたち", "イタチの斎吾", "いたちのさいご", "Itachi Dororo"];
export function b145_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "火袋を裏切った盗賊", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 256, atk: 44, spd: 45, form: "humanoid", species: "dritachi", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#6a5230", secondary: "#3a2a1a", accent: "#f4c92f", s1: ["雷火筒", 290, "flame"], d1: "短筒の雷火筒で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。クールタイム1。", s2: ["道連れの雷火筒", 0, "faker"], d2: "このターンに敵カードが自分を倒すと、そのカードを道連れにする。LR・SPLRには効かない。", ab: ["寝返りの盗賊", "自分の攻撃は状態異常耐性・無効化を無視する。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_5_NAMES = ["助六", "すけろく", "スケロク", "Sukeroku"];
export function b145_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ばんもんの少年", classId: "fighter", elementId: "earth", subElementId: "brave", hp: 246, atk: 42, spd: 42, form: "humanoid", species: "drsukeroku", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a6a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ばんもん越え", 286, "earth"], d1: "板塀を越える決意の拳で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["母に会いたい", 162, "brave"], d2: "母を思う少年の叫びで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["壁に隔てられた少年", "状態異常が治るとHPが最大HPの1/4回復する。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_6_NAMES = ["お須志", "おすし", "オスシ", "Osushi"];
export function b145_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "兄思いの少女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 248, atk: 41, spd: 34, form: "humanoid", species: "drosushi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#e8e0d0", secondary: "#ffffff", accent: "#ff8fc7", s1: ["兄の無事を祈って", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["田之介への思い", 286, "lovely"], d2: "兄を思う少女の思いで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["兄思いの妹", "味方のHPを回復すると、自分もその半分回復する。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_7_NAMES = ["田之介", "たのすけ", "タノスケ", "仁木田之介", "にきたのすけ", "Tanosuke"];
export function b145_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖刀に取り憑かれた浪人", classId: "swordsman", elementId: "dark", subElementId: "battle", hp: 264, atk: 45, spd: 42, form: "humanoid", species: "drtanosuke", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a3a", secondary: "#5a1f2a", accent: "#c8ccd8", s1: ["妖刀・似蛭", 294, "dark"], d1: "妖刀・似蛭で敵1体を近距離から斬る。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["似蛭に操られて", 164, "battle"], d2: "妖刀に操られた斬撃で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["妖刀の呪い", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_8_NAMES = ["どんぶり長者", "どんぶりちょうじゃ", "ドンブリチョウジャ", "Donburi Choja"];
export function b145_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖怪に取り憑かれた長者", classId: "fighter", elementId: "earth", subElementId: "faker", hp: 276, atk: 43, spd: 26, form: "humanoid", species: "drdonburi", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#2a3a5a", secondary: "#f4c92f", accent: "#d92b3a", s1: ["どんぶり飯", 288, "earth"], d1: "山盛りのどんぶり飯で敵1体を近距離から打つ。20%の確率で相手をねむけ状態にする。", s2: ["底なしの食欲", 166, "faker"], d2: "底なしの食欲の波で敵全体を遠距離から打つ。30%の確率で相手をねむけ状態にする。", ab: ["常に腹が空く長者", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_9_NAMES = ["火袋", "ひぶくろ", "ヒブクロ", "Hibukuro"];
export function b145_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "どろろの父の盗賊頭", classId: "fighter", elementId: "flame", subElementId: "battle", hp: 270, atk: 46, spd: 38, form: "humanoid", species: "drhibukuro", skin: "#ffe3d0", hair: "#1a1a22", primary: "#6a5230", secondary: "#3a2a1a", accent: "#d92b3a", s1: ["盗賊頭の太刀", 292, "battle"], d1: "盗賊頭の太刀で敵1体を近距離から斬る。20%の確率で相手を麻痺状態にする。", s2: ["奪った米を分け与える", 164, "flame"], d2: "奪った米を分け与える義賊の炎で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["義賊の頭領", "相手の攻撃力・威力アップ効果を無効化する。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_10_NAMES = ["しらぬい", "シラヌイ", "しらぬい（どろろ）", "Shiranui Dororo"];
export function b145_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鮫を飼う若者", classId: "assassin", elementId: "water", subElementId: "horror", hp: 260, atk: 45, spd: 44, form: "humanoid", species: "drshiranui", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a4a6a", secondary: "#1a1a22", accent: "#7cc7ff", s1: ["二郎丸と三郎丸", 292, "water"], d1: "人喰い鮫の二郎丸と三郎丸で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["白骨岬の鮫たち", 164, "horror"], d2: "白骨岬の鮫たちの群れで敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["鮫への憧れ", "HPが0になると、敵全体に150のダメージを与える。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_11_NAMES = ["鬼灯", "ほおずき", "ホオズキ", "鬼灯（鬼灯の冷徹）", "Hoozuki"];
export function b145_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "閻魔大王の第一補佐官", classId: "fighter", elementId: "dark", subElementId: "flame", hp: 276, atk: 47, spd: 42, form: "humanoid", species: "hzhoozuki", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#8a1f2a", accent: "#d92b3a", s1: ["金棒の一撃", 296, "dark"], d1: "棘付きの金棒で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["冷徹な補佐官", 166, "flame"], d2: "冷徹な采配の炎で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", ab: ["地獄の実質的な支配者", "相手の攻撃力・威力アップ効果を無効化する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_12_NAMES = ["閻魔大王（鬼灯の冷徹）", "えんまだいおう", "エンマダイオウ", "Enma Hoozuki"];
export function b145_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄の王", classId: "mage", elementId: "dark", subElementId: "light", hp: 280, atk: 46, spd: 28, form: "humanoid", species: "hzenma", skin: "#ffe3d0", hair: "#1a1a22", primary: "#3a2a4a", secondary: "#8a6a3a", accent: "#f4c92f", s1: ["閻魔の裁き", 294, "dark"], d1: "閻魔の裁きで敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["浄玻璃の鏡", 166, "light"], d2: "浄玻璃の鏡の光で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["十王の長", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_13_NAMES = ["シロ（鬼灯の冷徹）", "しろ", "シロ", "Shiro Hoozuki"];
export function b145_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桃太郎のお供の白犬", classId: "fighter", elementId: "brave", subElementId: "wind", hp: 252, atk: 43, spd: 46, form: "beast", species: "hzshiro", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#2a3a5a", accent: "#d92b3a", s1: ["シロの金棒", 288, "brave"], d1: "金棒で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["天然な獄卒犬", 162, "wind"], d2: "天然な獄卒犬の疾走で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["好奇心旺盛な天然", "攻撃を回避されると、こうげきが3段階上がる。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_14_NAMES = ["柿助", "かきすけ", "カキスケ", "Kakisuke"];
export function b145_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桃太郎のお供の猿", classId: "fighter", elementId: "earth", subElementId: "leaf", hp: 254, atk: 43, spd: 44, form: "beast", species: "hzkakisuke", skin: "#ffe3d0", hair: "#6a4230", primary: "#8a6a4a", secondary: "#2a3a5a", accent: "#d92b3a", s1: ["柿助の金棒", 288, "earth"], d1: "金棒で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["チームのブレーン", 162, "leaf"], d2: "思慮深い猿の策で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["蟹への恨み", "自分の攻撃は状態異常耐性・無効化を無視する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_15_NAMES = ["ルリオ", "るりお", "ルリオ（鬼灯の冷徹）", "Rurio"];
export function b145_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桃太郎のお供の雉", classId: "fighter", elementId: "wind", subElementId: "flame", hp: 250, atk: 43, spd: 48, form: "beast", species: "hzrurio", skin: "#ffe3d0", hair: "#2e7d32", primary: "#2e7d32", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ロケットランチャー", 290, "wind"], d1: "自称ロケットランチャーの突進で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["雉の羽ばたき", 162, "flame"], d2: "雉の羽ばたきの炎で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["おだてに弱い雉", "状態異常の間、与えるダメージが1.5倍になる。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_16_NAMES = ["お香", "おこう", "オコウ", "Okou"];
export function b145_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "衆合地獄の主任補佐", classId: "mage", elementId: "lovely", subElementId: "dark", hp: 264, atk: 45, spd: 38, form: "humanoid", species: "hzokou", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a3a8a", secondary: "#ff8fc7", accent: "#d92b3a", s1: ["帯の蛇たち", 292, "dark"], d1: "帯代わりの二匹の蛇で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["妖艶な女獄卒", 164, "lovely"], d2: "妖艶な女獄卒の微笑みで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["鬼灯の幼馴染", "敵カードがHPを回復するたびに、こうげきが1段階上がる。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_17_NAMES = ["唐瓜", "からうり", "カラウリ", "Karauri"];
export function b145_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "しっかり者の小鬼獄卒", classId: "fighter", elementId: "battle", subElementId: "earth", hp: 252, atk: 43, spd: 42, form: "humanoid", species: "hzkarauri", skin: "#ffe3d0", hair: "#8a6a4a", primary: "#2a2a32", secondary: "#5a6a7a", accent: "#c8ccd8", s1: ["唐瓜の金棒", 288, "battle"], d1: "金棒で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["真面目な新人獄卒", 162, "earth"], d2: "真面目な新人獄卒の号令で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["二本角のしっかり者", "状態異常が治るとHPが最大HPの1/4回復する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_18_NAMES = ["茄子（鬼灯の冷徹）", "なすび", "ナスビ", "Nasubi Hoozuki"];
export function b145_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マイペースな小鬼獄卒", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 252, atk: 43, spd: 40, form: "humanoid", species: "hznasubi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a32", secondary: "#5a3a8a", accent: "#c8ccd8", s1: ["茄子の金棒", 288, "psycho"], d1: "金棒で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["芸術肌の天然", 162, "wind"], d2: "芸術肌の天然な発想で敵全体を遠距離から打つ。30%の確率で相手をねむけ状態にする。", ab: ["三本角の垂れ目", "毎ターン終了時、HPが70回復する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B145_19_NAMES = ["芥子（鬼灯の冷徹）", "からし", "カラシ", "Karashi Hoozuki"];
export function b145_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "じわじわ報復する兎", classId: "assassin", elementId: "flame", subElementId: "horror", hp: 256, atk: 45, spd: 47, form: "beast", species: "hzkarashi", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#8a6a4a", accent: "#d92b3a", s1: ["かちかち山の報復", 292, "flame"], d1: "かちかち山の報復の炎で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["じわじわ報復するであります", 164, "horror"], d2: "じわじわ報復する兎の怨念で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["狸への怨念", "状態異常をかけるたびに、HPを60回復する。地獄の獄卒連携：自分以外の鬼灯の冷徹の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH145_CARDS: [string[], (name: string) => GeneratedCard][] = [[B145_0_NAMES, b145_0Card], [B145_1_NAMES, b145_1Card], [B145_2_NAMES, b145_2Card], [B145_3_NAMES, b145_3Card], [B145_4_NAMES, b145_4Card], [B145_5_NAMES, b145_5Card], [B145_6_NAMES, b145_6Card], [B145_7_NAMES, b145_7Card], [B145_8_NAMES, b145_8Card], [B145_9_NAMES, b145_9Card], [B145_10_NAMES, b145_10Card], [B145_11_NAMES, b145_11Card], [B145_12_NAMES, b145_12Card], [B145_13_NAMES, b145_13Card], [B145_14_NAMES, b145_14Card], [B145_15_NAMES, b145_15Card], [B145_16_NAMES, b145_16Card], [B145_17_NAMES, b145_17Card], [B145_18_NAMES, b145_18Card], [B145_19_NAMES, b145_19Card]];
export function batch145Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH145_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
