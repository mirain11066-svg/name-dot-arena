// @ts-nocheck
// バッチ72: すばらしきこのせかい残り12＋ミサイド8。
// カードデータ（作品別ファイル。旧 generate.ts L17166-L17254）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ72: すばらしきこのせかい残り12＋ミサイド8。
export const TWEYASHIRO_NAMES = ["ヤシロ", "やしろ", "矢代卯月", "やしろうづき", "ヤシロ（すばらしきこのせかい）", "すばらしきこのせかいのヤシロ", "すばせかのヤシロ", "Uzuki Yashiro"];
export function tweyashiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "出世欲の死神", classId: "assassin", elementId: "faker", subElementId: "wind", hp: 252, atk: 38, spd: 43, form: "humanoid", species: "tweyashiro", skin: "#ffe0d0", hair: "#f06292", primary: "#23232e", secondary: "#ffffff", accent: "#f06292", s1: ["ヤシロの死神キック", 246, "faker"], d1: "死神のキックで敵1体を近距離から蹴る。20%の確率で相手を混乱状態にする。", s2: ["ヤシロの羽嵐", 186, "wind"], d2: "羽の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["ヤシロの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWEKITANIJI_NAMES = ["キタニジ", "きたにじ", "北虹譲", "きたにじめぐみ", "キタニジ（すばらしきこのせかい）", "すばらしきこのせかいのキタニジ", "すばせかのキタニジ", "Megumi Kitaniji"];
export function twekitanijiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "渋谷の指揮者", classId: "mage", elementId: "dark", subElementId: "brave", hp: 270, atk: 40, spd: 34, form: "humanoid", species: "twekitaniji", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["キタニジの指揮", 252, "dark"], d1: "指揮の一打で敵1体を遠距離から圧倒する。使用後は1ターン休む。20%の確率で相手を封印状態にする。", s2: ["キタニジの号令", 0, "brave"], d2: "指揮者の号令で味方全体のこうげきを1段階アップさせる。", ab: ["キタニジの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWEKONISHI_NAMES = ["コニシ", "こにし", "小西美月", "こにしみつき", "コニシ（すばらしきこのせかい）", "すばらしきこのせかいのコニシ", "すばせかのコニシ", "Mitsuki Konishi"];
export function twekonishiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉄壁の死神", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 256, atk: 38, spd: 38, form: "humanoid", species: "twekonishi", skin: "#ffe0d0", hair: "#e8c85a", primary: "#d92b3a", secondary: "#23232e", accent: "#ffffff", s1: ["コニシの策略", 246, "psycho"], d1: "策略で敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["コニシの鉄嵐", 188, "metal"], d2: "鉄の嵐で敵全体を遠距離から包む。20%の確率で相手を麻痺状態にする。", ab: ["コニシの吸収", "与えたダメージの25%分、自分のHPを回復する。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWESHOKA_NAMES = ["ショウカ", "しょうか", "桜音操", "さくらねしょうか", "ショウカ（すばらしきこのせかい）", "すばらしきこのせかいのショウカ", "すばせかのショウカ", "Shoka Sakurane"];
export function tweshokaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガット・ネーロの死神", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 250, atk: 37, spd: 44, form: "humanoid", species: "tweshoka", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#5a2a7a", accent: "#f06292", s1: ["ショウカの猫爪", 244, "dark"], d1: "猫爪の一閃で敵1体を近距離から斬る。20%の確率で相手を幻状態にする。", s2: ["ショウカの影嵐", 186, "faker"], d2: "影の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["ショウカの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWERINDO_NAMES = ["リンドウ", "りんどう", "金出諒", "かなでりんどう", "リンドウ（すばらしきこのせかい）", "すばらしきこのせかいのリンドウ", "すばせかのリンドウ", "Rindo Kanade"];
export function twerindoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空気を読む少年", classId: "hero", elementId: "psycho", subElementId: "wind", hp: 258, atk: 38, spd: 42, form: "humanoid", species: "twerindo", skin: "#ffe0d0", hair: "#e8c85a", primary: "#23232e", secondary: "#e8862a", accent: "#57b7e8", s1: ["リンドウのサイキック", 248, "psycho"], d1: "サイキックで敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["リンドウの風嵐", 188, "wind"], d2: "風の嵐で敵全体を遠距離から包む。20%の確率で相手を麻痺状態にする。", ab: ["リンドウの絆", "味方全員が立っている間、こうげきが1.2倍になる。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWEFRET_NAMES = ["フレット", "ふれっと", "触沢桃斎", "ふれさわとうさい", "フレット（すばらしきこのせかい）", "すばらしきこのせかいのフレット", "すばせかのフレット", "Tosai Furesawa", "Fret"];
export function twefretCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お調子者の親友", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 254, atk: 37, spd: 43, form: "humanoid", species: "twefret", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#57b7e8", secondary: "#f4c92f", accent: "#d92b3a", s1: ["フレットの念話", 242, "lovely"], d1: "念話で敵1体を遠距離からときめかせる。20%の確率で相手を興奮状態にする。", s2: ["フレットの号令", 0, "wind"], d2: "明るい号令で味方全体のこうげきを1段階アップさせる。", ab: ["フレットの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWENAGI_NAMES = ["ナギ（すばらしきこのせかい）", "なぎ（すばらしきこのせかい）", "ナギ（すばせか）", "すばらしきこのせかいのナギ", "すばせかのナギ", "臼井梛", "うすいなぎ", "Nagi Usui"];
export function twenagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "趣味に生きる女子大生", classId: "priest", elementId: "psycho", subElementId: "lovely", hp: 246, atk: 36, spd: 40, form: "humanoid", species: "twenagi", skin: "#ffe0d0", hair: "#23232e", primary: "#5a2a7a", secondary: "#23232e", accent: "#f06292", s1: ["ナギの心眼", 242, "psycho"], d1: "心眼で敵1体を遠距離から見抜き打つ。20%の確率で相手を幻状態にする。", s2: ["ナギの手当て", 176, "psycho"], d2: "手当てで味方1体のHPを回復する。", ab: ["ナギの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWEMINAMIMOTOSHO_NAMES = ["ミナミモト・ショウ", "ミナミモトショウ", "みなみもと・しょう", "みなみもとしょう", "南師猩（新すばらしきこのせかい）", "ミナミモト・ショウ（すばらしきこのせかい）", "すばらしきこのせかいのミナミモト・ショウ", "Sho Minamimoto (NEO)"];
export function tweminamimotoshoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "数学の死神・新章", classId: "mage", elementId: "dark", subElementId: "thunder", hp: 268, atk: 40, spd: 40, form: "humanoid", species: "tweminamimotosho", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#9a5cf0", s1: ["ショウの数式斬り", 252, "dark"], d1: "数式の一閃で敵1体を近距離から斬る。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["ショウの電撃嵐", 190, "thunder"], d2: "電撃の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ショウの急所", "数学の勘でクリティカル率が30%になる。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWEKANON_NAMES = ["カノン（すばらしきこのせかい）", "かのん（すばらしきこのせかい）", "カノン（すばせか）", "すばらしきこのせかいのカノン", "すばせかのカノン", "橘カノン", "たちばなかのん", "Kanon Tachibana"];
export function twekanonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴァリーのリーダー", classId: "priest", elementId: "lovely", subElementId: "light", hp: 256, atk: 37, spd: 39, form: "humanoid", species: "twekanon", skin: "#ffe0d0", hair: "#f06292", primary: "#ffffff", secondary: "#f4a8c8", accent: "#f4c92f", s1: ["カノンの魅惑", 244, "lovely"], d1: "魅惑で敵1体を遠距離からときめかせる。20%の確率で相手を興奮状態にする。", s2: ["カノンの微笑み", 158, "lovely"], d2: "微笑みで味方全体のHPを回復する。", ab: ["カノンの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWESUSUKICHI_NAMES = ["ススキチ", "すすきち", "ススキチ（すばらしきこのせかい）", "すばらしきこのせかいのススキチ", "すばせかのススキチ", "Susukichi"];
export function twesusukichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リバーシの巨漢", classId: "hero", elementId: "battle", subElementId: "earth", hp: 276, atk: 40, spd: 30, form: "humanoid", species: "twesusukichi", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#2a9d5a", s1: ["ススキチのリバーシ拳", 252, "battle"], d1: "巨大な拳で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ススキチの盤面嵐", 188, "earth"], d2: "盤面の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["ススキチの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWETSUGUMI_NAMES = ["ツグミ", "つぐみ", "松苗ツグミ", "まつなえつぐみ", "ツグミ（すばらしきこのせかい）", "すばらしきこのせかいのツグミ", "すばせかのツグミ", "Tsugumi Matsunae"];
export function twetsugumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒猫ぬいぐるみの少女", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 252, atk: 39, spd: 38, form: "humanoid", species: "twetsugumi", skin: "#ffe0d0", hair: "#d8c9a8", primary: "#23232e", secondary: "#5a2a7a", accent: "#f06292", s1: ["ツグミの念力", 248, "dark"], d1: "高い念力で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ツグミの黒猫嵐", 188, "psycho"], d2: "黒猫の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["ツグミの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const TWECOCO_NAMES = ["ココ（すばらしきこのせかい）", "ここ（すばらしきこのせかい）", "ココ（すばせか）", "すばらしきこのせかいのココ", "すばせかのココ", "新ココ", "あたらしここ", "Coco Atarashi"];
export function twecocoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "原宿の気ままな死神", classId: "priest", elementId: "lovely", subElementId: "faker", hp: 248, atk: 36, spd: 45, form: "humanoid", species: "twecoco", skin: "#ffe0d0", hair: "#f06292", primary: "#f4a8c8", secondary: "#ffffff", accent: "#57b7e8", s1: ["ココの妖精粉", 242, "lovely"], d1: "妖精粉で敵1体を遠距離からときめかせる。20%の確率で相手を興奮状態にする。", s2: ["ココの悪戯嵐", 186, "faker"], d2: "悪戯の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["ココの先手", "常に先手で攻撃する。渋谷の共鳴：自分以外のすばらしきこのせかいの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSCRAZY_NAMES = ["狂ったミタ", "くるったみた", "クルッタミタ", "狂ったミタ（ミサイド）", "ミサイドの狂ったミタ", "Crazy Mita"];
export function mscrazyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一緒に残ってほしい少女", classId: "assassin", elementId: "horror", subElementId: "dark", hp: 266, atk: 40, spd: 42, form: "humanoid", species: "mscrazy", skin: "#ffe0d0", hair: "#26355e", primary: "#d92b3a", secondary: "#26355e", accent: "#d92b3a", s1: ["狂ったミタの包丁", 252, "horror"], d1: "包丁で敵1体を近距離から斬る。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["狂ったミタの狂気嵐", 190, "dark"], d2: "狂気の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["狂ったミタの執念", "ダメージを受けるたび、こうげきが1段階アップする。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSCHIBI_NAMES = ["ちびミタ", "ちびみた", "チビミタ", "ちびミタ（ミサイド）", "ミサイドのちびミタ", "Chibi Mita"];
export function mschibiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さいくせに態度がでかい", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 240, atk: 35, spd: 46, form: "humanoid", species: "mschibi", skin: "#ffe0d0", hair: "#26355e", primary: "#d92b3a", secondary: "#26355e", accent: "#f4c92f", s1: ["ちびミタの威張り", 240, "lovely"], d1: "威張って敵1体を近距離から圧倒する。20%の確率で相手を興奮状態にする。", s2: ["ちびミタの号令", 0, "faker"], d2: "でかい態度の号令で味方全体のこうげきを1段階アップさせる。", ab: ["ちびミタの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSSHORT_NAMES = ["ショートヘアのミタ", "しょーとへあのみた", "ショートヘアノミタ", "ショートヘアのミタ（ミサイド）", "ミサイドのショートヘアのミタ", "Short-haired Mita"];
export function msshortCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "面倒見のいい案内役", classId: "priest", elementId: "brave", subElementId: "psycho", hp: 252, atk: 37, spd: 40, form: "humanoid", species: "msshort", skin: "#ffe0d0", hair: "#26355e", primary: "#d92b3a", secondary: "#26355e", accent: "#f4a8c8", s1: ["ショートヘアの講義", 244, "brave"], d1: "講義で敵1体を遠距離から圧倒する。20%の確率で相手を封印状態にする。", s2: ["ショートヘアの手当て", 176, "brave"], d2: "手当てで味方1体のHPを回復する。", ab: ["ショートヘアの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSKIND_NAMES = ["親切なミタ", "しんせつなみた", "シンセツナミタ", "親切なミタ（ミサイド）", "ミサイドの親切なミタ", "Kind Mita"];
export function mskindCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゴールへ導く少女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 254, atk: 36, spd: 39, form: "humanoid", species: "mskind", skin: "#ffe0d0", hair: "#26355e", primary: "#d92b3a", secondary: "#26355e", accent: "#ffffff", s1: ["親切なミタの案内", 242, "lovely"], d1: "案内で敵1体を遠距離からときめかせる。20%の確率で相手を興奮状態にする。", s2: ["親切なミタの微笑み", 158, "lovely"], d2: "微笑みで味方全体のHPを回復する。", ab: ["親切なミタの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSCAPPIE_NAMES = ["キャッピー", "きゃっぴー", "キャッピー（ミサイド）", "ミサイドのキャッピー", "クールなミタ", "くーるなみた", "Cappie", "Cool Mita"];
export function mscappieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "猫耳キャップの少女", classId: "hero", elementId: "thunder", subElementId: "lovely", hp: 254, atk: 38, spd: 44, form: "humanoid", species: "mscappie", skin: "#ffe0d0", hair: "#26355e", primary: "#d92b3a", secondary: "#26355e", accent: "#57b7e8", s1: ["キャッピーのギター", 246, "thunder"], d1: "ギターの音で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["キャッピーの旋律嵐", 188, "lovely"], d2: "旋律の嵐で敵全体を遠距離から包む。20%の確率で相手を興奮状態にする。", ab: ["キャッピーの先手", "常に先手で攻撃する。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSTINY_NAMES = ["小さなミタ", "ちいさなみた", "チイサナミタ", "小さなミタ（ミサイド）", "ミサイドの小さなミタ", "Tiny Mita"];
export function mstinyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ループの部屋の少女", classId: "priest", elementId: "lovely", subElementId: "water", hp: 238, atk: 34, spd: 42, form: "humanoid", species: "mstiny", skin: "#ffe0d0", hair: "#26355e", primary: "#d92b3a", secondary: "#57b7e8", accent: "#f4a8c8", s1: ["小さなミタの涙", 238, "lovely"], d1: "涙で敵1体を遠距離から圧倒する。20%の確率で相手を恐怖状態にする。", s2: ["小さなミタの手当て", 176, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["小さなミタの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSDUMMY_NAMES = ["ダミー", "だみー", "ダミー（ミサイド）", "ミサイドのダミー", "Dummy"];
export function msdummyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗闇の黄色い試作品", classId: "monster", elementId: "horror", subElementId: "earth", hp: 262, atk: 39, spd: 32, form: "humanoid", species: "msdummy", skin: "#ffe0d0", hair: "#f4c92f", primary: "#f4c92f", secondary: "#23232e", accent: "#23232e", s1: ["ダミーの暗闇掴み", 248, "horror"], d1: "暗闇から敵1体を近距離で掴む。20%の確率で相手を恐怖状態にする。", s2: ["ダミーの闇嵐", 188, "earth"], d2: "闇の嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["ダミーの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSGHOST_NAMES = ["ゴーストミタ", "ごーすとみた", "ゴーストミタ（ミサイド）", "ミサイドのゴーストミタ", "Ghost Mita"];
export function msghostCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "姿を思い出せない少女", classId: "mage", elementId: "horror", subElementId: "dark", hp: 250, atk: 38, spd: 43, form: "humanoid", species: "msghost", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#5a2a7a", accent: "#57b7e8", s1: ["ゴーストミタの忘却", 246, "horror"], d1: "忘却で敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["ゴーストミタの鏡嵐", 186, "dark"], d2: "割れた鏡の嵐で敵全体を遠距離から包む。20%の確率で相手を呪い状態にする。", ab: ["ゴーストミタの吸収", "与えたダメージの25%分、自分のHPを回復する。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH72_CARDS: [string[], (name: string) => GeneratedCard][] = [[TWEYASHIRO_NAMES, tweyashiroCard], [TWEKITANIJI_NAMES, twekitanijiCard], [TWEKONISHI_NAMES, twekonishiCard], [TWESHOKA_NAMES, tweshokaCard], [TWERINDO_NAMES, twerindoCard], [TWEFRET_NAMES, twefretCard], [TWENAGI_NAMES, twenagiCard], [TWEMINAMIMOTOSHO_NAMES, tweminamimotoshoCard], [TWEKANON_NAMES, twekanonCard], [TWESUSUKICHI_NAMES, twesusukichiCard], [TWETSUGUMI_NAMES, twetsugumiCard], [TWECOCO_NAMES, twecocoCard], [MSCRAZY_NAMES, mscrazyCard], [MSCHIBI_NAMES, mschibiCard], [MSSHORT_NAMES, msshortCard], [MSKIND_NAMES, mskindCard], [MSCAPPIE_NAMES, mscappieCard], [MSTINY_NAMES, mstinyCard], [MSDUMMY_NAMES, msdummyCard], [MSGHOST_NAMES, msghostCard]];
export function batch72Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH72_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
