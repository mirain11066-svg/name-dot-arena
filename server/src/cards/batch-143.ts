// @ts-nocheck
// バッチ143: おじゃる丸残り12枚+蟲師先頭8枚。「月光町の絆」拡張+新ギミック「蟲師の旅路」(蟲師同士+7%/体、battle.tsx mushi143Mult)。トミー・エンマ大王・星野・スイは同名のため作品付き名・作品選択候補。淡幽は狩房淡幽として登録し両表記で召喚可。全20枚絵あり。
// カードデータ（作品別ファイル。旧 generate.ts L23189-L23276）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ143: おじゃる丸残り12枚+蟲師先頭8枚。「月光町の絆」拡張+新ギミック「蟲師の旅路」(蟲師同士+7%/体、battle.tsx mushi143Mult)。トミー・エンマ大王・星野・スイは同名のため作品付き名・作品選択候補。淡幽は狩房淡幽として登録し両表記で召喚可。全20枚絵あり。
export const B143_0_NAMES = ["ニコリン坊", "にこりんぼう", "ニコリンボウ", "ニコリン坊（おじゃる丸）", "ニコ坊", "Nikorinbou"];
export function b143_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "満願神社の狛犬", classId: "priest", elementId: "light", subElementId: "lovely", hp: 252, atk: 41, spd: 36, form: "beast", species: "ojnikorin", skin: "#ffe3d0", hair: "#ffffff", primary: "#ffffff", secondary: "#2f6ab8", accent: "#ff8fc7", s1: ["にこにこ狛犬の回復", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["満願神社の笑顔", 162, "lovely"], d2: "にこにこの笑顔の波で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["穏やかな狛犬", "毎ターン終了時、HPが70回復する。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_1_NAMES = ["トミー（おじゃる丸）", "とみー", "トミー", "田村富美男", "たむらとみお", "タムラトミオ", "Tomio Tamura"];
export function b143_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歴史好きの祖父", classId: "mage", elementId: "earth", subElementId: "psycho", hp: 258, atk: 42, spd: 30, form: "humanoid", species: "ojtommy", skin: "#ffe3d0", hair: "#ffffff", primary: "#6a8a4a", secondary: "#8a6a3a", accent: "#f6d97a", s1: ["古い民話の知恵", 288, "earth"], d1: "古い民話の知恵で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["丸太小屋の昔話", 164, "psycho"], d2: "丸太小屋で語る昔話で敵全体を遠距離から打つ。30%の確率で相手をねむけ状態にする。クールタイム1。", ab: ["シャクに興味津々", "自分の攻撃は状態異常耐性・無効化を無視する。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_2_NAMES = ["エンマ大王（おじゃる丸）", "えんまだいおう", "エンマダイオウ", "エンマ大王", "閻魔大王", "Enma Ojarumaru"];
export function b143_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エンマ界の大王", classId: "mage", elementId: "dark", subElementId: "flame", hp: 292, atk: 46, spd: 32, form: "humanoid", species: "ojenma", skin: "#ffe3d0", hair: "#ffffff", primary: "#5a3a8a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["エンマ界の裁き", 298, "dark"], d1: "エンマ界の大王の裁きで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["シャクを取り戻せ", 168, "flame"], d2: "シャク奪還の号令と炎で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["子鬼トリオの父", "相手の攻撃力・威力アップ効果を無効化する。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_3_NAMES = ["貧ちゃん", "びんちゃん", "ビンチャン", "貧乏神", "びんぼうがみ", "Binchan"];
export function b143_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "やる気を吸う貧乏神", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 250, atk: 43, spd: 40, form: "humanoid", species: "ojbinchan", skin: "#ffe3d0", hair: "#2a2a32", primary: "#ff8fc7", secondary: "#8a8a9a", accent: "#ffffff", s1: ["やる気吸い取り", 290, "dark"], d1: "やる気を吸い取って敵1体を遠距離から打つ。30%の確率で相手をねむけ状態にする。", s2: ["貧乏神の分身", 164, "faker"], d2: "細胞分裂のような分身で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["まったり貧乏神", "状態異常の間、与えるダメージが1.5倍になる。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_4_NAMES = ["うすいさちよ", "うすいさちよ", "ウスイサチヨ", "うすいさちよ（おじゃる丸）", "Sachiyo Usui"];
export function b143_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "少女漫画家", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 246, atk: 41, spd: 34, form: "humanoid", species: "ojusui", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ff8fc7", secondary: "#ffffff", accent: "#2f9df4", s1: ["少女漫画の原稿", 286, "psycho"], d1: "締め切り間際の原稿の波で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["まったり原稿回復", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["貧ちゃんのお気に入り", "味方のHPを回復すると、自分もその半分回復する。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_5_NAMES = ["ケンさん", "けんさん", "ケンサン", "ケン", "ケン（おじゃる丸）", "Ken Ojarumaru"];
export function b143_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フリーター青年", classId: "fighter", elementId: "wind", subElementId: "battle", hp: 264, atk: 44, spd: 45, form: "humanoid", species: "ojken", skin: "#ffe3d0", hair: "#6a4230", primary: "#2f9df4", secondary: "#ffffff", accent: "#5cc94a", s1: ["バイトの達人", 290, "wind"], d1: "何でもこなすバイトの技で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["フラフラじゃないフリーター", 164, "battle"], d2: "フリーターの意地で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["人助けの青年", "攻撃を回避されると、こうげきが3段階上がる。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_6_NAMES = ["乙女先生", "おとめせんせい", "オトメセンセイ", "乙女先生（おじゃる丸）", "Otome Sensei"];
export function b143_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バレエ教師", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 254, atk: 42, spd: 44, form: "humanoid", species: "ojotome", skin: "#ffe3d0", hair: "#6a4230", primary: "#ff8fc7", secondary: "#ffffff", accent: "#f4c92f", s1: ["優雅なバレエ", 288, "lovely"], d1: "優雅なバレエの舞で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["乙女先生のレッスン", 162, "wind"], d2: "バレエレッスンの号令で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["みんなの憧れ", "状態異常が治るとHPが最大HPの1/4回復する。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_7_NAMES = ["館長さん", "かんちょうさん", "カンチョウサン", "館長さん（おじゃる丸）", "お化け屋敷の館長"];
export function b143_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お化け屋敷の館長", classId: "mage", elementId: "horror", subElementId: "dark", hp: 262, atk: 44, spd: 38, form: "humanoid", species: "ojkantyo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#5a3a8a", accent: "#d92b3a", s1: ["ドラキュラの館長", 290, "horror"], d1: "ドラキュラのような館長の威圧で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["お化け屋敷の仕掛け", 164, "dark"], d2: "お化け屋敷の仕掛けで敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["白い顔に青い目", "恐怖状態の間、全能力が3段階上がる。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_8_NAMES = ["星野（おじゃる丸）", "ほしの", "ホシノ", "星野", "Hoshino Ojarumaru"];
export function b143_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地球を狙う宇宙人の少年", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 248, atk: 42, spd: 36, form: "humanoid", species: "ojhoshino", skin: "#ffe3d0", hair: "#1a1a22", primary: "#3a4a6a", secondary: "#c8ccd8", accent: "#f4c92f", s1: ["マジックハンド", 288, "metal"], d1: "マジックハンドで敵1体を遠距離から捕まえて打つ。20%の確率で相手を封印状態にする。", s2: ["オジャルマール", 162, "psycho"], d2: "無表情な宇宙人の念波で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["丁髷の宇宙人", "攻撃を回避されると、こうげきが3段階上がる。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_9_NAMES = ["星野パパ", "ほしのパパ", "ホシノパパ", "星野パパ（おじゃる丸）"];
export function b143_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地球が欲しい宇宙人の父", classId: "mage", elementId: "earth", subElementId: "psycho", hp: 266, atk: 43, spd: 28, form: "humanoid", species: "ojhoshinopapa", skin: "#ffe3d0", hair: "#1a1a22", primary: "#3a4a6a", secondary: "#8a6a3a", accent: "#2f9df4", s1: ["地球をくれ", 290, "earth"], d1: "地球をくれと迫る圧で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["オジャマール", 164, "psycho"], d2: "言い間違いの念波で敵全体を遠距離から打つ。30%の確率で相手をねむけ状態にする。", ab: ["気が小さい侵略者", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_10_NAMES = ["星野ママ", "ほしのまま", "ホシノママ", "星野ママ（おじゃる丸）"];
export function b143_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "しっかり者の宇宙人の母", classId: "priest", elementId: "lovely", subElementId: "earth", hp: 260, atk: 42, spd: 34, form: "humanoid", species: "ojhoshinomama", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a3a8a", secondary: "#ff8fc7", accent: "#f4c92f", s1: ["星野ママの回復", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["二本ちょん髷の母", 286, "lovely"], d2: "二本のちょん髷の母の笑顔で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["宇宙一のお星持ち", "味方のHPを回復すると、自分もその半分回復する。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_11_NAMES = ["金ちゃんのパパ", "きんちゃんのぱぱ", "キンチャンノパパ", "金ちゃんのパパ（おじゃる丸）", "坂田金太郎の父"];
export function b143_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大金持ちの紳士", classId: "fighter", elementId: "earth", subElementId: "lovely", hp: 270, atk: 43, spd: 32, form: "humanoid", species: "ojkintaropapa", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#ffffff", accent: "#f4c92f", s1: ["豪邸の当主", 288, "earth"], d1: "豪邸の当主の威厳で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["金持ちの優しさ", 164, "lovely"], d2: "優しい金持ちの笑顔で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["優しい大金持ち", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。月光町の絆：自分以外のおじゃる丸の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_12_NAMES = ["ギンコ", "ぎんこ", "ギンコ", "ギンコ（蟲師）", "Ginko"];
export function b143_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蟲を呼ぶ旅の蟲師", classId: "mage", elementId: "wind", subElementId: "leaf", hp: 272, atk: 45, spd: 42, form: "humanoid", species: "mushiginko", skin: "#ffe3d0", hair: "#ffffff", primary: "#3a4a5a", secondary: "#5a7a5a", accent: "#7cc7a0", s1: ["蟲煙草の煙", 294, "wind"], d1: "蟲避けの蟲煙草の煙で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["光酒の蟲たち", 166, "leaf"], d2: "光る蟲たちの群れで敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["蟲と共存する蟲師", "自分の攻撃は状態異常耐性・無効化を無視する。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_13_NAMES = ["ぬい", "ぬい", "ヌイ", "ぬい（蟲師）", "Nui"];
export function b143_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白髪の女蟲師", classId: "priest", elementId: "dark", subElementId: "light", hp: 258, atk: 43, spd: 36, form: "humanoid", species: "mushinui", skin: "#ffe3d0", hair: "#ffffff", primary: "#5a6a7a", secondary: "#ffffff", accent: "#7cc7a0", s1: ["常闇の霧", 290, "dark"], d1: "常闇の霧で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["銀蠱の回復", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["ギンコの師", "毎ターン終了時、HPが70回復する。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_14_NAMES = ["化野", "あだしの", "アダシノ", "化野（蟲師）", "Adashino"];
export function b143_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "収集好きの里医者", classId: "priest", elementId: "water", subElementId: "earth", hp: 260, atk: 42, spd: 34, form: "humanoid", species: "mushiadashino", skin: "#ffe3d0", hair: "#1a1a22", primary: "#3a5a6a", secondary: "#8a6a3a", accent: "#ffffff", s1: ["里医者の治療", 286, "water"], d1: "里医者の治療の術で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["珍品コレクション", 162, "earth"], d2: "蔵いっぱいの珍品コレクションで敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["珍しい物が大好き", "状態異常が治るとHPが最大HPの1/4回復する。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_15_NAMES = ["狩房淡幽", "かりぶさたんゆう", "カリブサタンユウ", "淡幽", "たんゆう", "タンユウ", "狩房淡幽（蟲師）", "Tanyuu Karibusa"];
export function b143_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "四代目筆記者", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 264, atk: 44, spd: 33, form: "humanoid", species: "mushitanyuu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a6a", secondary: "#5a3a8a", accent: "#ffffff", s1: ["禁種の蟲の封印", 292, "dark"], d1: "禁種の蟲を封じる筆記で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["蟲の話を書き記す", 164, "psycho"], d2: "蟲を屠った話の筆記で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["筆記者の宿命", "相手の攻撃力・威力アップ効果を無効化する。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_16_NAMES = ["虹郎", "こうろう", "コウロウ", "虹郎（蟲師）", "Kourou"];
export function b143_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "虹を追う男", classId: "fighter", elementId: "water", subElementId: "wind", hp: 268, atk: 44, spd: 43, form: "humanoid", species: "mushinijiro", skin: "#ffe3d0", hair: "#1a1a22", primary: "#3a5a7a", secondary: "#8a6a3a", accent: "#ff8fc7", s1: ["虹蛇を追って", 290, "water"], d1: "虹蛇を追う執念で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["雨が来る虹が立つ", 164, "wind"], d2: "雨の前に立つ逆さ虹で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["五年間虹を追う", "状態異常の間、与えるダメージが1.5倍になる。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_17_NAMES = ["スイ（蟲師）", "すい", "スイ", "Sui Mushishi"];
export function b143_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "瞼の光の少女", classId: "priest", elementId: "light", subElementId: "water", hp: 246, atk: 41, spd: 32, form: "humanoid", species: "mushisui", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a5a", secondary: "#ffffff", accent: "#7cc7a0", s1: ["瞼の光", 286, "light"], d1: "瞼の内の光の河で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["緑の義眼の回復", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["ふたつめの瞼", "毎ターン終了時、HPが70回復する。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_18_NAMES = ["ビキ", "びき", "ビキ", "ビキ（蟲師）", "Biki"];
export function b143_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗闇を共有する少年", classId: "fighter", elementId: "earth", subElementId: "water", hp: 252, atk: 42, spd: 38, form: "humanoid", species: "mushibiki", skin: "#ffe3d0", hair: "#1a1a22", primary: "#3a4a6a", secondary: "#8a6a3a", accent: "#ffffff", s1: ["土蔵の守り手", 288, "earth"], d1: "土蔵でスイを守る少年の拳で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["暗闇の共有", 162, "water"], d2: "共有した暗闇の波で敵全体を遠距離から打つ。30%の確率で相手をねむけ状態にする。", ab: ["幼馴染を守る", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B143_19_NAMES = ["イサザ", "いさざ", "イサザ", "イサザ（蟲師）", "Isaza"];
export function b143_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "光脈を追うワタリ", classId: "assassin", elementId: "wind", subElementId: "water", hp: 262, atk: 44, spd: 46, form: "humanoid", species: "mushiisaza", skin: "#ffe3d0", hair: "#1a1a22", primary: "#3a6a5a", secondary: "#8a6a3a", accent: "#7cc7ff", s1: ["光脈筋の情報", 290, "wind"], d1: "光脈筋の変動を読む一撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["草を踏む音", 164, "water"], d2: "草を踏む音と滝つぼの水で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["ワタリの者", "攻撃を回避されると、こうげきが3段階上がる。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH143_CARDS: [string[], (name: string) => GeneratedCard][] = [[B143_0_NAMES, b143_0Card], [B143_1_NAMES, b143_1Card], [B143_2_NAMES, b143_2Card], [B143_3_NAMES, b143_3Card], [B143_4_NAMES, b143_4Card], [B143_5_NAMES, b143_5Card], [B143_6_NAMES, b143_6Card], [B143_7_NAMES, b143_7Card], [B143_8_NAMES, b143_8Card], [B143_9_NAMES, b143_9Card], [B143_10_NAMES, b143_10Card], [B143_11_NAMES, b143_11Card], [B143_12_NAMES, b143_12Card], [B143_13_NAMES, b143_13Card], [B143_14_NAMES, b143_14Card], [B143_15_NAMES, b143_15Card], [B143_16_NAMES, b143_16Card], [B143_17_NAMES, b143_17Card], [B143_18_NAMES, b143_18Card], [B143_19_NAMES, b143_19Card]];
export function batch143Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH143_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
