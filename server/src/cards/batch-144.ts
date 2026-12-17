// @ts-nocheck
// バッチ144: 蟲師残り11枚+どろろ先頭9枚。「蟲師の旅路」拡張+新ギミック「鬼神退治の旅」(どろろ同士+7%/体、battle.tsx dororo144Mult)。ヨキ・セツ・しげ・トキ・ナギ・ヨモギ・ヒヨリ・どろろは同名のため作品付き名・作品選択候補。どろろのみ絵未生成、他19枚絵あり。
// カードデータ（作品別ファイル。旧 generate.ts L23277-L23364）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ144: 蟲師残り11枚+どろろ先頭9枚。「蟲師の旅路」拡張+新ギミック「鬼神退治の旅」(どろろ同士+7%/体、battle.tsx dororo144Mult)。ヨキ・セツ・しげ・トキ・ナギ・ヨモギ・ヒヨリ・どろろは同名のため作品付き名・作品選択候補。どろろのみ絵未生成、他19枚絵あり。
export const B144_0_NAMES = ["ヨキ（蟲師）", "よき", "蟲師のヨキ", "Yoki Mushishi"];
export function b144_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ギンコの本名の少年", classId: "mage", elementId: "wind", subElementId: "leaf", hp: 250, atk: 42, spd: 40, form: "humanoid", species: "mushiyoki", skin: "#ffe3d0", hair: "#1a1a22", primary: "#6a5230", secondary: "#3a5a3a", accent: "#7cc7a0", s1: ["行商の旅の蟲たち", 288, "wind"], d1: "蟲が見える少年の蟲たちで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["常闇の池", 162, "dark"], d2: "常闇の池の闇で敵全体を遠距離から打つ。30%の確率で相手をねむけ状態にする。クールタイム1。", ab: ["蟲が見える少年", "自分の攻撃は状態異常耐性・無効化を無視する。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_1_NAMES = ["セツ（蟲師）", "せつ", "鬼蠱のセツ", "Setsu Mushishi"];
export function b144_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竹の蟲の娘", classId: "priest", elementId: "leaf", subElementId: "water", hp: 254, atk: 41, spd: 34, form: "humanoid", species: "mushisetsu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#8aa88a", secondary: "#ffffff", accent: "#7cc7a0", s1: ["白い竹の水", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["間借り竹の竹林", 164, "leaf"], d2: "竹林の蟲の力で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["鬼蠱", "味方のHPを回復すると、自分もその半分回復する。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_2_NAMES = ["真火", "まほ", "マホ", "真火（蟲師）", "Maho"];
export function b144_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "柔らかい角の少年", classId: "fighter", elementId: "earth", subElementId: "wind", hp: 248, atk: 43, spd: 38, form: "humanoid", species: "mushimaho", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a6a", secondary: "#ffffff", accent: "#c8ccd8", s1: ["呍の角", 290, "earth"], d1: "額の柔らかい角の力で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["遠くの囁き", 162, "wind"], d2: "遠くの異音の波で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["音を喰う蟲", "状態異常の間、与えるダメージが1.5倍になる。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_3_NAMES = ["みかげ", "ミカゲ", "みかげ（蟲師）", "Mikage"];
export function b144_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "残り紅の老婆", classId: "priest", elementId: "dark", subElementId: "lovely", hp: 246, atk: 41, spd: 30, form: "humanoid", species: "mushimikage", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#6a5a7a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["大禍時の影踏み", 288, "dark"], d1: "夕暮れの影踏みの力で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["残り紅の夕暮れ", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["入れ替わりの記憶", "状態異常が治るとHPが最大HPの1/4回復する。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_4_NAMES = ["カジ", "かじ", "カジ（蟲師）", "Kaji"];
export function b144_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "渡し舟の少年", classId: "fighter", elementId: "water", subElementId: "wind", hp: 252, atk: 42, spd: 42, form: "humanoid", species: "mushikaji", skin: "#ffe3d0", hair: "#1a1a22", primary: "#6a5a4a", secondary: "#3a5a7a", accent: "#ffffff", s1: ["渡し舟の棹", 288, "water"], d1: "渡し舟の棹で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["暁の蛇", 164, "dark"], d2: "記憶を喰らう影魂の蛇で敵全体を遠距離から打つ。30%の確率で相手をねむけ状態にする。", ab: ["母を支える少年", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_5_NAMES = ["クマド", "くまど", "薬袋クマド", "やくぶくろくまど", "クマド（蟲師）", "Kumado Minai"];
export function b144_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "薬袋家の当主", classId: "mage", elementId: "dark", subElementId: "earth", hp: 276, atk: 46, spd: 40, form: "humanoid", species: "mushikumado", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a3a", secondary: "#5a4a3a", accent: "#7cc7a0", s1: ["棘のみち", 296, "dark"], d1: "棘のみちの蟲の力で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["薬袋家の蟲針", 166, "earth"], d2: "最古の蟲師一派の蟲針で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["魂なき蟲師", "相手の攻撃力・威力アップ効果を無効化する。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_6_NAMES = ["しげ（蟲師）", "しげ", "シゲ", "Shige Mushishi"];
export function b144_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "錆びた鳴き声の少女", classId: "mage", elementId: "earth", subElementId: "psycho", hp: 248, atk: 42, spd: 36, form: "humanoid", species: "mushishige", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a7a9a", secondary: "#ffffff", accent: "#c86a3a", s1: ["野錆を呼ぶ声", 290, "earth"], d1: "野錆を呼び寄せる声で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["封印した声", 164, "psycho"], d2: "封印していた声の波で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", ab: ["声を封じた少女", "自分の攻撃は状態異常耐性・無効化を無視する。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_7_NAMES = ["トキ（蟲師）", "とき", "Toki Mushishi"];
export function b144_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "里の少女", classId: "priest", elementId: "water", subElementId: "leaf", hp: 246, atk: 41, spd: 38, form: "humanoid", species: "mushitoki", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a8a5a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["清流の蟲たち", 286, "water"], d1: "清流に集う蟲たちで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["里の回復", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["蟲と暮らす里娘", "毎ターン終了時、HPが70回復する。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_8_NAMES = ["ナギ（蟲師）", "なぎ", "Nagi Mushishi"];
export function b144_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生き神の幼馴染", classId: "fighter", elementId: "water", subElementId: "wind", hp: 250, atk: 42, spd: 44, form: "humanoid", species: "mushinagi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a5a", secondary: "#ffffff", accent: "#7cc7ff", s1: ["岩を削る決意", 288, "earth"], d1: "島の岩を削る決意の拳で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["露を吸う群れ", 162, "water"], d2: "露を吸う蟲の群れで敵全体を遠距離から打つ。30%の確率で相手をねむけ状態にする。", ab: ["あこやの幼馴染", "攻撃を回避されると、こうげきが3段階上がる。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_9_NAMES = ["ヨモギ（蟲師）", "よもぎ", "Yomogi Mushishi"];
export function b144_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "薬草の少女", classId: "priest", elementId: "leaf", subElementId: "lovely", hp: 248, atk: 41, spd: 36, form: "humanoid", species: "mushiyomogi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a9a4a", secondary: "#ffffff", accent: "#ff8fc7", s1: ["よもぎの薬草", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["春の蟲たち", 162, "leaf"], d2: "春の野に集う蟲たちで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["薬草摘みの少女", "味方のHPを回復すると、自分もその半分回復する。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_10_NAMES = ["ヒヨリ（蟲師）", "ひより", "ヒヨリ", "Hiyori Mushishi"];
export function b144_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "日蝕む翳の白髪少女", classId: "mage", elementId: "dark", subElementId: "light", hp: 252, atk: 44, spd: 38, form: "humanoid", species: "mushihiyori", skin: "#ffe3d0", hair: "#ffffff", primary: "#2a3a6a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["日蝕みの影", 292, "dark"], d1: "日蝕みの影で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["月蝕みの光", 164, "light"], d2: "月蝕みの光で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["太陽を避ける少女", "恐怖状態の間、全能力が3段階上がる。蟲師の旅路：自分以外の蟲師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_11_NAMES = ["百鬼丸", "ひゃっきまる", "ヒャッキマル", "Hyakkimaru"];
export function b144_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼神を狩る義体の剣士", classId: "swordsman", elementId: "battle", subElementId: "dark", hp: 278, atk: 47, spd: 48, form: "humanoid", species: "drhyakkimaru", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1f2a22", secondary: "#3a4a3a", accent: "#c8ccd8", s1: ["義手の仕込み剣", 298, "battle"], d1: "義手に仕込まれた剣で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。", s2: ["鬼神狩りの双剣", 168, "battle"], d2: "両腕の仕込み剣で敵全体を近距離から斬る。20%の確率で相手を混乱状態にする。", ab: ["48の鬼神を追う", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_12_NAMES = ["どろろ（どろろ）", "どろろ", "ドロロ", "Dororo"];
export function b144_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "刀泥棒の子供", classId: "assassin", elementId: "wind", subElementId: "faker", hp: 244, atk: 41, spd: 50, form: "humanoid", species: "drdororo", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e5a3a", secondary: "#8a6a3a", accent: "#f4c92f", s1: ["刀泥棒の小刀", 286, "wind"], d1: "盗んだ小刀で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["へっちゃらだい", 162, "faker"], d2: "へっちゃらな笑顔の波で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["百鬼丸の相棒", "攻撃を回避されると、こうげきが3段階上がる。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_13_NAMES = ["多宝丸", "たほうまる", "タホウマル", "Tahomaru"];
export function b144_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "醍醐の若君", classId: "swordsman", elementId: "brave", subElementId: "battle", hp: 268, atk: 45, spd: 44, form: "humanoid", species: "drtahomaru", skin: "#ffe3d0", hair: "#1a1a22", primary: "#e8e8f0", secondary: "#5a6a8a", accent: "#d92b3a", s1: ["若君の太刀", 292, "battle"], d1: "若君の太刀で敵1体を近距離から斬る。20%の確率で相手を麻痺状態にする。", s2: ["醍醐軍の号令", 164, "brave"], d2: "醍醐軍への号令で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["国を守る若君", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_14_NAMES = ["醍醐景光", "だいごかげみつ", "ダイゴカゲミツ", "景光", "かげみつ", "Kagemitsu Daigo"];
export function b144_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鬼神と契約した武将", classId: "fighter", elementId: "dark", subElementId: "flame", hp: 274, atk: 46, spd: 34, form: "humanoid", species: "drkagemitsu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#5a3a2a", accent: "#f4c92f", s1: ["鬼神との契約", 296, "dark"], d1: "鬼神との契約の力で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["戦国の野望", 166, "flame"], d2: "戦国の野望の炎で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["繁栄と引き換えの契約", "HPが0になると、敵全体に150のダメージを与える。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_15_NAMES = ["寿海", "じゅかい", "ジュカイ", "Jukai"];
export function b144_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "義体を作る医師", classId: "priest", elementId: "earth", subElementId: "metal", hp: 260, atk: 42, spd: 30, form: "humanoid", species: "drjukai", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#6a5230", secondary: "#8a6a3a", accent: "#ffffff", s1: ["寿海の治療", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["義手義足の職人技", 162, "metal"], d2: "義手義足を作る職人技で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["百鬼丸の育ての親", "味方のHPを回復すると、自分もその半分回復する。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_16_NAMES = ["縫の方", "ぬいのかた", "ヌイノカタ", "Nui no Kata"];
export function b144_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "百鬼丸の母", classId: "priest", elementId: "light", subElementId: "lovely", hp: 250, atk: 41, spd: 32, form: "humanoid", species: "drnui", skin: "#ffe3d0", hair: "#1a1a22", primary: "#c8b8e8", secondary: "#ffffff", accent: "#ff8fc7", s1: ["母の祈り", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["観音像への祈願", 286, "light"], d2: "観音像への祈願の光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["我が子を思う母", "毎ターン終了時、HPが70回復する。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_17_NAMES = ["琵琶丸", "びわまる", "ビワマル", "Biwamaru"];
export function b144_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盲目の琵琶法師", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 262, atk: 44, spd: 36, form: "humanoid", species: "drbiwamaru", skin: "#ffe3d0", hair: "#c8ccd8", primary: "#6a5230", secondary: "#8a6a3a", accent: "#f4c92f", s1: ["琵琶の音色", 290, "psycho"], d1: "琵琶の音色で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["妖気を感じる耳", 164, "wind"], d2: "妖気を聞き分ける音の波で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", ab: ["魂の色が見える", "敵カードがHPを回復するたびに、こうげきが1段階上がる。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_18_NAMES = ["万代", "ばんだい", "バンダイ", "Bandai Dororo"];
export function b144_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "女名主の妖怪", classId: "mage", elementId: "horror", subElementId: "faker", hp: 266, atk: 45, spd: 38, form: "humanoid", species: "drbandai", skin: "#ffe3d0", hair: "#1a1a22", primary: "#8a1f2a", secondary: "#f4c92f", accent: "#ff8fc7", s1: ["人面瘡の妖気", 292, "horror"], d1: "人面瘡の妖気で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["金小僧の金", 164, "faker"], d2: "金小僧の金の輝きで敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["村を支配する女名主", "状態異常の間、与えるダメージが1.5倍になる。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B144_19_NAMES = ["鯖目", "さばめ", "サバメ", "Sabame"];
export function b144_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "まいまいおんばの夫", classId: "swordsman", elementId: "battle", subElementId: "creepy", hp: 264, atk: 44, spd: 40, form: "humanoid", species: "drsabame", skin: "#ffe3d0", hair: "#1a1a22", primary: "#5a6a7a", secondary: "#2a3a4a", accent: "#c8ccd8", s1: ["鯖目の太刀", 290, "battle"], d1: "侍の太刀で敵1体を近距離から斬る。20%の確率で相手を麻痺状態にする。", s2: ["銀粉の蛾", 164, "creepy"], d2: "銀粉をまく蛾の群れで敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["妻を守る侍", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。鬼神退治の旅：自分以外のどろろの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH144_CARDS: [string[], (name: string) => GeneratedCard][] = [[B144_0_NAMES, b144_0Card], [B144_1_NAMES, b144_1Card], [B144_2_NAMES, b144_2Card], [B144_3_NAMES, b144_3Card], [B144_4_NAMES, b144_4Card], [B144_5_NAMES, b144_5Card], [B144_6_NAMES, b144_6Card], [B144_7_NAMES, b144_7Card], [B144_8_NAMES, b144_8Card], [B144_9_NAMES, b144_9Card], [B144_10_NAMES, b144_10Card], [B144_11_NAMES, b144_11Card], [B144_12_NAMES, b144_12Card], [B144_13_NAMES, b144_13Card], [B144_14_NAMES, b144_14Card], [B144_15_NAMES, b144_15Card], [B144_16_NAMES, b144_16Card], [B144_17_NAMES, b144_17Card], [B144_18_NAMES, b144_18Card], [B144_19_NAMES, b144_19Card]];
export function batch144Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH144_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
