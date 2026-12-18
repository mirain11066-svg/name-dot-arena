// @ts-nocheck
// バッチ76: SPY×FAMILY残り10＋逃げ上手の若君10。ロイド・アーニャ・ヨル・ボンド・ユーリ・フィオナ・フランキー・ヘンリー・ベッキー・ダミアン・ドノバン・メリンダ・シルヴィア等は追加済みのため飛ばし、SPY残りと逃げ若を繰り上げて20枚。ユーイン・アッジは正式名ユーイン・エッジバーグの別名として召喚可。（続き）
// カードデータ（作品別ファイル。旧 generate.ts L21098-L22396）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";
import { B118_0_NAMES, B118_1_NAMES, B118_2_NAMES, b118_0Card, b118_1Card } from "./batch-076-3";

export function b118_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "超お嬢様のサブカル女子", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 256, atk: 36, spd: 41, form: "humanoid", species: "atlucy", skin: "#ffe3d0", hair: "#f4c92f", primary: "#23233e", secondary: "#ffffff", accent: "#f06292", s1: ["ルーのスマホ撮影", 262, "psycho"], d1: "ルーのスマホ撮影で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ルーの書庫の知識嵐", 163, "lovely"], d2: "ルーの書庫の知識嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["ルーの策謀", "急所に当たりやすい（急所率30%）。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_3_NAMES = ["筋森益荒男", "すじもりますらお", "スジモリマスラオ", "筋森", "すじもり", "益荒男", "ますらお", "あやかしトライアングルの筋森", "Masurao Sujimori"];
export function b118_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元傭兵の筋肉教師", classId: "fighter", elementId: "brave", subElementId: "earth", hp: 288, atk: 40, spd: 36, form: "humanoid", species: "atsujimori", skin: "#ffe3d0", hair: "#23232e", primary: "#ffffff", secondary: "#23233e", accent: "#d92b3a", s1: ["筋森のマッスルパンチ", 282, "brave"], d1: "筋森のマッスルパンチで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["筋トレの号令嵐", 168, "earth"], d2: "筋トレの号令嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["筋森の巨躯", "受けるダメージが常に20%減る。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_4_NAMES = ["人面蜘蛛", "じんめんぐも", "ジンメングモ", "減罵", "げんば", "ゲンバ", "あやかしトライアングルの人面蜘蛛", "Human-faced Spider"];
export function b118_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "交通事故を起こす妖", classId: "monster", elementId: "creepy", subElementId: "dark", hp: 280, atk: 39, spd: 38, form: "beast", species: "atjinmengumo", skin: "#ffe3d0", hair: "#3a3f4a", primary: "#3a3f4a", secondary: "#c0c6d0", accent: "#d92b3a", s1: ["人面蜘蛛の糸", 276, "creepy"], d1: "人面蜘蛛の糸で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["人面の群れ嵐", 167, "dark"], d2: "人面の群れ嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["人面蜘蛛の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_5_NAMES = ["タダレ", "ただれ", "爛", "あやかしトライアングルのタダレ", "Tadare"];
export function b118_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剛腕入道の妖", classId: "monster", elementId: "earth", subElementId: "brave", hp: 292, atk: 40, spd: 32, form: "humanoid", species: "attadare", skin: "#ffe3d0", hair: "#23232e", primary: "#6a3fa0", secondary: "#23232e", accent: "#f4c92f", s1: ["タダレの剛腕", 286, "earth"], d1: "タダレの剛腕で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["タダレの地響き嵐", 170, "brave"], d2: "タダレの地響き嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["タダレの巨躯", "受けるダメージが常に20%減る。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_6_NAMES = ["歌川画楽", "うたがわがらく", "ウタガワガラク", "歌川", "画楽", "がらく", "ガラク", "あやかしトライアングルの画楽", "Garaku Utagawa"];
export function b118_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "絵筆の付喪神", classId: "mage", elementId: "psycho", subElementId: "leaf", hp: 270, atk: 38, spd: 42, form: "humanoid", species: "atgaraku", skin: "#ffe3d0", hair: "#23232e", primary: "#2a4d5e", secondary: "#ffffff", accent: "#d92b3a", s1: ["画現術・猛獣", 274, "psycho"], d1: "画現術・猛獣で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["画現術・百花嵐", 166, "leaf"], d2: "画現術・百花嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["画楽の策謀", "急所に当たりやすい（急所率30%）。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_7_NAMES = ["オモカゲ", "おもかげ", "あやかしトライアングルのオモカゲ", "Omokage"];
export function b118_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "すずの分身の妖", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 260, atk: 37, spd: 44, form: "humanoid", species: "atomokage", skin: "#ffe3d0", hair: "#4a2c6a", primary: "#23232e", secondary: "#f06292", accent: "#ffffff", s1: ["オモカゲのキス", 266, "lovely"], d1: "オモカゲのキスで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["オモカゲの感覚共有嵐", 165, "psycho"], d2: "オモカゲの感覚共有嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["オモカゲの吸収", "与えたダメージの25%を回復する。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_8_NAMES = ["日喰想介", "ひのじきそうすけ", "ヒノジキソウスケ", "日喰", "想介", "そうすけ", "ソウスケ", "あやかしトライアングルの想介", "Sousuke Hinojiki"];
export function b118_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魄を喰らう人妖", classId: "assassin", elementId: "dark", subElementId: "creepy", hp: 284, atk: 40, spd: 45, form: "humanoid", species: "atsousuke", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#6a3fa0", accent: "#d92b3a", s1: ["影喰", 282, "dark"], d1: "影喰で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["恐怖の美食嵐", 169, "creepy"], d2: "恐怖の美食嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["想介の吸収", "与えたダメージの25%を回復する。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_9_NAMES = ["とっくり転がし", "とっくりころがし", "トックリコロガシ", "とっくり", "あやかしトライアングルのとっくり転がし", "Tokkuri Korogashi"];
export function b118_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人を転ばせる低級妖", classId: "monster", elementId: "earth", subElementId: "faker", hp: 250, atk: 34, spd: 40, form: "beast", species: "attokkuri", skin: "#ffe3d0", hair: "#c0c6d0", primary: "#e8ecf2", secondary: "#37c8d9", accent: "#2a4d9b", s1: ["とっくり転倒", 256, "earth"], d1: "とっくり転倒で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["転がり回る嵐", 160, "faker"], d2: "転がり回る嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["とっくりの根性", "致命傷を受けてもHP1で一度だけ耐える。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_10_NAMES = ["タヌマロ", "たぬまろ", "茶釜狸", "ちゃがまたぬき", "あやかしトライアングルのタヌマロ", "Tanumaro"];
export function b118_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "茶釜一族の化け狸", classId: "mage", elementId: "wind", subElementId: "faker", hp: 262, atk: 37, spd: 42, form: "beast", species: "attanumaro", skin: "#ffe3d0", hair: "#8a5a2b", primary: "#5d4037", secondary: "#f6e3c0", accent: "#2e7d32", s1: ["夢幻蒸気", 268, "wind"], d1: "夢幻蒸気で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["化かし合いの嵐", 165, "faker"], d2: "化かし合いの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["タヌマロの悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_11_NAMES = ["チョッチー", "ちょっちー", "チョッチ", "提灯お化け", "あやかしトライアングルのチョッチー", "Chocchi"];
export function b118_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "提灯の妖", classId: "mage", elementId: "flame", subElementId: "creepy", hp: 254, atk: 36, spd: 43, form: "beast", species: "atchocchi", skin: "#ffe3d0", hair: "#f59e0b", primary: "#f6e3c0", secondary: "#d92b3a", accent: "#f59e0b", s1: ["チョッチーの舌ペロ", 260, "flame"], d1: "チョッチーの舌ペロで敵1体を近距離から打つ。20%の確率で相手を火傷状態にする。", s2: ["提灯の灯り嵐", 163, "creepy"], d2: "提灯の灯り嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["チョッチーの先手", "すばやさに関係なく先に行動する。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_12_NAMES = ["風巻清弦", "かざまきせいげん", "カザマキセイゲン", "清弦", "せいげん", "セイゲン", "あやかしトライアングルの清弦", "Seigen Kazamaki"];
export function b118_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "引退した祓忍の祖父", classId: "priest", elementId: "wind", subElementId: "light", hp: 268, atk: 37, spd: 35, form: "humanoid", species: "atseigen", skin: "#ffe3d0", hair: "#e8ecf2", primary: "#3a2a5a", secondary: "#ffffff", accent: "#37c8d9", s1: ["清弦の封印巻物", 270, "wind"], d1: "清弦の封印巻物で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["清弦の手当て", 0, "light"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["清弦の応援", "場にいる間、味方全体のこうげきが1.15倍になる。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_13_NAMES = ["香炉木恋緒", "こおろぎれお", "こうろぎれお", "コオロギレオ", "香炉木", "恋緒", "れお", "レオ", "あやかしトライアングルの恋緒", "Reo Korogi"];
export function b118_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "祓忍具の天才職人", classId: "fighter", elementId: "metal", subElementId: "flame", hp: 262, atk: 37, spd: 44, form: "humanoid", species: "atreo", skin: "#ffe3d0", hair: "#6a3fa0", primary: "#f06292", secondary: "#ffffff", accent: "#f4c92f", s1: ["恋緒の風魔手裏剣", 268, "metal"], d1: "恋緒の風魔手裏剣で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["香炉の煙嵐", 165, "flame"], d2: "香炉の煙嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["恋緒の策謀", "急所に当たりやすい（急所率30%）。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_14_NAMES = ["香炉木獅子丸", "こおろぎししまる", "こうろぎししまる", "コオロギシシマル", "獅子丸", "ししまる", "シシマル", "あやかしトライアングルの獅子丸", "Shishimaru Korogi"];
export function b118_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベテラン祓忍具職人", classId: "fighter", elementId: "earth", subElementId: "metal", hp: 284, atk: 39, spd: 34, form: "humanoid", species: "atshishimaru", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#5d4037", secondary: "#f6e3c0", accent: "#f59e0b", s1: ["獅子丸の金槌", 278, "earth"], d1: "獅子丸の金槌で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["職人の道具嵐", 167, "metal"], d2: "職人の道具嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["獅子丸の巨躯", "受けるダメージが常に20%減る。あやかしトライアングルの共鳴：自分以外のあやかしトライアングルの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B118_15_NAMES = ["桃太郎（桃太郎電鉄）", "桃太郎電鉄の桃太郎", "ももてつのももたろう", "桃鉄の桃太郎", "Momotaro Dentetsu"];
export function b118_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桃鉄の主人公", classId: "hero", elementId: "brave", subElementId: "leaf", hp: 272, atk: 38, spd: 42, form: "humanoid", species: "mtmomotaro", skin: "#ffe3d0", hair: "#23232e", primary: "#f28cb5", secondary: "#ffffff", accent: "#d92b3a", s1: ["桃太郎のきびだんご", 272, "brave"], d1: "桃太郎のきびだんごで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["目的地到着ボーナス嵐", 166, "leaf"], d2: "目的地到着ボーナス嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["桃太郎の絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B118_16_NAMES = ["夜叉姫", "やしゃひめ", "ヤシャヒメ", "桃太郎電鉄の夜叉姫", "ももてつのやしゃひめ", "Yashahime Momotetsu"];
export function b118_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桃鉄の鬼姫", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 266, atk: 38, spd: 44, form: "humanoid", species: "mtyashahime", skin: "#ffe3d0", hair: "#23232e", primary: "#6a1a3a", secondary: "#f06292", accent: "#f4c92f", s1: ["夜叉姫の扇", 272, "dark"], d1: "夜叉姫の扇で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。", s2: ["夜叉の舞嵐", 166, "lovely"], d2: "夜叉の舞嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["夜叉姫の悪戯", "攻撃が当たったとき、25%の確率で相手を呪い状態にする。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B118_17_NAMES = ["貧乏神", "びんぼうがみ", "ビンボウガミ", "桃太郎電鉄の貧乏神", "ももてつのびんぼうがみ", "Binbogami"];
export function b118_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "憑くと金が減る神", classId: "monster", elementId: "faker", subElementId: "dark", hp: 270, atk: 37, spd: 40, form: "humanoid", species: "mtbinbogami", skin: "#ffe3d0", hair: "#8a5a2b", primary: "#5d4037", secondary: "#c0c6d0", accent: "#f4c92f", s1: ["貧乏神の悪戯", 268, "faker"], d1: "貧乏神の悪戯で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["所持金マイナス嵐", 165, "dark"], d2: "所持金マイナス嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["貧乏神の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B118_18_NAMES = ["ミニボンビー", "みにぼんびー", "桃太郎電鉄のミニボンビー", "ももてつのみにぼんびー", "Mini Bonby"];
export function b118_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さな貧乏神", classId: "monster", elementId: "faker", subElementId: "lovely", hp: 252, atk: 35, spd: 47, form: "humanoid", species: "mtminibonby", skin: "#ffe3d0", hair: "#f28cb5", primary: "#f6e3c0", secondary: "#f06292", accent: "#f4c92f", s1: ["ミニボンビーの小悪戯", 258, "faker"], d1: "ミニボンビーの小悪戯で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ミニの散財嵐", 162, "lovely"], d2: "ミニの散財嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ミニボンビーの先手", "すばやさに関係なく先に行動する。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B118_19_NAMES = ["キングボンビー", "きんぐぼんびー", "桃太郎電鉄のキングボンビー", "ももてつのきんぐぼんびー", "King Bonby"];
export function b118_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "貧乏神の王", classId: "monster", elementId: "dark", subElementId: "faker", hp: 294, atk: 40, spd: 36, form: "humanoid", species: "mtkingbonby", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#6a1a3a", secondary: "#f4c92f", accent: "#d92b3a", s1: ["キングボンビーの破産宣告", 286, "dark"], d1: "キングボンビーの破産宣告で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["キングの散財嵐", 171, "faker"], d2: "キングの散財嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["キングボンビーの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const BATCH118_CARDS: [string[], (name: string) => GeneratedCard][] = [[B118_0_NAMES, b118_0Card], [B118_1_NAMES, b118_1Card], [B118_2_NAMES, b118_2Card], [B118_3_NAMES, b118_3Card], [B118_4_NAMES, b118_4Card], [B118_5_NAMES, b118_5Card], [B118_6_NAMES, b118_6Card], [B118_7_NAMES, b118_7Card], [B118_8_NAMES, b118_8Card], [B118_9_NAMES, b118_9Card], [B118_10_NAMES, b118_10Card], [B118_11_NAMES, b118_11Card], [B118_12_NAMES, b118_12Card], [B118_13_NAMES, b118_13Card], [B118_14_NAMES, b118_14Card], [B118_15_NAMES, b118_15Card], [B118_16_NAMES, b118_16Card], [B118_17_NAMES, b118_17Card], [B118_18_NAMES, b118_18Card], [B118_19_NAMES, b118_19Card]];
export function batch118Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH118_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ119: 桃太郎電鉄残り15（ナイトメアボンビー〜西郷隆盛）＋メグとばけもの2（メグ・ロイ）＋ブルーアーカイブ繰り上げ3（ホシノ・セリカ・アヤネ・ノノミ・ヒナ・アコ・イオリ・アズサ・ハナコ・コハル・ツルギ・ミカ等は既追加のため無視し、伊落マリー・羽川ハスミ・桐藤ナギサ）。同名（歴史ヒーロー／メグ／ロイ／マリー）は作品付き名＋衝突候補、裸名は候補経由。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ調べて参考に生成ドット絵（背景あり・顔可視・頭全体が画面内・上見切れなし）、顔・髪型・特徴を照合済み。坂本龍馬（桃太郎電鉄）のみ絵未生成。作品固有ギミック「桃太郎電鉄の共鳴」（拡張）「メグとばけものの絆」「ブルーアーカイブの共鳴」。
export const B119_0_NAMES = ["ナイトメアボンビー", "ないとめあぼんびー", "ナイトメア", "桃太郎電鉄のナイトメアボンビー", "Nightmare Bonby"];
export function b119_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪夢を運ぶ貧乏神", classId: "monster", elementId: "dark", subElementId: "psycho", hp: 282, atk: 39, spd: 42, form: "humanoid", species: "mtdnightmare", skin: "#ffe3d0", hair: "#f4c92f", primary: "#6a3fa0", secondary: "#ffffff", accent: "#d92b3a", s1: ["ナイトメアの悪夢", 280, "dark"], d1: "ナイトメアの悪夢で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["悪夢の翼嵐", 168, "psycho"], d2: "悪夢の翼嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ナイトメアの悪戯", "攻撃が当たったとき、25%の確率で相手を幻状態にする。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_1_NAMES = ["バクレツボンビー", "ばくれつぼんびー", "爆裂ボンビー", "桃太郎電鉄のバクレツボンビー", "Bakuretsu Bonby"];
export function b119_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "7マスで爆発する貧乏神", classId: "monster", elementId: "flame", subElementId: "metal", hp: 276, atk: 39, spd: 38, form: "beast", species: "mtdbakuretsu", skin: "#ffe3d0", hair: "#f06292", primary: "#2a4d9b", secondary: "#d92b3a", accent: "#f59e0b", s1: ["バクレツ大爆発", 284, "flame"], d1: "バクレツ大爆発で敵1体を近距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["爆発の余波嵐", 170, "metal"], d2: "爆発の余波嵐で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["バクレツの根性", "致命傷を受けてもHP1で一度だけ耐える。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_2_NAMES = ["パーセントボンビー", "ぱーせんとぼんびー", "桃太郎電鉄のパーセントボンビー", "Percent Bonby"];
export function b119_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "収益率を狂わせる貧乏神", classId: "monster", elementId: "faker", subElementId: "lovely", hp: 268, atk: 37, spd: 44, form: "humanoid", species: "mtdpercent", skin: "#ffe3d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#2e7d32", s1: ["パーセントの悪戯", 270, "faker"], d1: "パーセントの悪戯で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["収益率マイナス嵐", 166, "lovely"], d2: "収益率マイナス嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["パーセントの悪戯心", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_3_NAMES = ["マイナ〜スボンビー", "マイナスボンビー", "まいなすぼんびー", "まいな〜すぼんびー", "桃太郎電鉄のマイナスボンビー", "Minus Bonby"];
export function b119_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "石の体を持つ貧乏神", classId: "monster", elementId: "earth", subElementId: "dark", hp: 292, atk: 40, spd: 33, form: "beast", species: "mtdminus", skin: "#ffe3d0", hair: "#3a3f4a", primary: "#8a8f98", secondary: "#c0c6d0", accent: "#6a3fa0", s1: ["マイナスの重圧", 286, "earth"], d1: "マイナスの重圧で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["石の崩落嵐", 170, "dark"], d2: "石の崩落嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["マイナスの巨躯", "受けるダメージが常に20%減る。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_4_NAMES = ["デビルボンビー", "でびるぼんびー", "桃太郎電鉄のデビルボンビー", "Devil Bonby"];
export function b119_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怪獣のような貧乏神", classId: "monster", elementId: "dark", subElementId: "flame", hp: 296, atk: 40, spd: 36, form: "beast", species: "mtddevil", skin: "#ffe3d0", hair: "#3a2a5a", primary: "#3a2a5a", secondary: "#d92b3a", accent: "#f06292", s1: ["デビルの咆哮", 288, "dark"], d1: "デビルの咆哮で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["デビルの炎嵐", 172, "flame"], d2: "デビルの炎嵐で敵全体を遠距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["デビルの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_5_NAMES = ["ポコン", "ぽこん", "桃太郎電鉄のポコン", "Pocon"];
export function b119_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太陽の紋章の貧乏神", classId: "mage", elementId: "flame", subElementId: "lovely", hp: 264, atk: 37, spd: 45, form: "humanoid", species: "mtdpocon", skin: "#ffe3d0", hair: "#6a3fa0", primary: "#6a3fa0", secondary: "#f4c92f", accent: "#f59e0b", s1: ["ポコンの太陽光線", 268, "flame"], d1: "ポコンの太陽光線で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ポコンの魅惑嵐", 164, "lovely"], d2: "ポコンの魅惑嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ポコンの吸収", "与えたダメージの25%を回復する。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_6_NAMES = ["デストロイ号", "ですとろいごう", "デストロイ", "桃太郎電鉄のデストロイ号", "Destroy-go"];
export function b119_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最凶の破壊列車", classId: "monster", elementId: "flame", subElementId: "dark", hp: 298, atk: 40, spd: 34, form: "beast", species: "mtddestroy", skin: "#ffe3d0", hair: "#6a3fa0", primary: "#6a3fa0", secondary: "#f4c92f", accent: "#d92b3a", s1: ["デストロイ号の突進", 290, "flame"], d1: "デストロイ号の突進で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["破壊の炎嵐", 172, "dark"], d2: "破壊の炎嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["デストロイ号の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_7_NAMES = ["織田信長（桃太郎電鉄）", "おだのぶなが（ももてつ）", "桃太郎電鉄の織田信長", "桃鉄の織田信長", "Oda Nobunaga Momotetsu"];
export function b119_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天下布武のヒーロー", classId: "knight", elementId: "flame", subElementId: "dark", hp: 288, atk: 40, spd: 40, form: "humanoid", species: "mtdnobunaga", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["信長の火縄銃", 284, "flame"], d1: "信長の火縄銃で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["天下布武の嵐", 169, "dark"], d2: "天下布武の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["信長の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_8_NAMES = ["豊臣秀吉（桃太郎電鉄）", "とよとみひでよし（ももてつ）", "桃太郎電鉄の豊臣秀吉", "桃鉄の豊臣秀吉", "Toyotomi Hideyoshi Momotetsu"];
export function b119_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天下人のヒーロー", classId: "knight", elementId: "earth", subElementId: "brave", hp: 280, atk: 39, spd: 42, form: "humanoid", species: "mtdhideyoshi", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#f4c92f", secondary: "#ffffff", accent: "#2e7d32", s1: ["秀吉の千成瓢箪", 278, "earth"], d1: "秀吉の千成瓢箪で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["秀吉の人たらし嵐", 167, "brave"], d2: "秀吉の人たらし嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["秀吉の応援", "場にいる間、味方全体のこうげきが1.15倍になる。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_9_NAMES = ["徳川家康（桃太郎電鉄）", "とくがわいえやす（ももてつ）", "桃太郎電鉄の徳川家康", "桃鉄の徳川家康", "Tokugawa Ieyasu Momotetsu"];
export function b119_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天下泰平のヒーロー", classId: "knight", elementId: "earth", subElementId: "light", hp: 290, atk: 38, spd: 35, form: "humanoid", species: "mtdieyasu", skin: "#ffe3d0", hair: "#8a8f98", primary: "#2a4d5e", secondary: "#f4c92f", accent: "#ffffff", s1: ["家康の葵の紋", 276, "earth"], d1: "家康の葵の紋で敵1体を近距離から打つ。20%の確率で相手を封印状態にする。", s2: ["家康の手当て", 0, "light"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["家康の巨躯", "受けるダメージが常に20%減る。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_10_NAMES = ["坂本龍馬（桃太郎電鉄）", "さかもとりょうま（ももてつ）", "桃太郎電鉄の坂本龍馬", "桃鉄の坂本龍馬", "Sakamoto Ryoma Momotetsu"];
export function b119_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "維新のヒーロー", classId: "swordsman", elementId: "wind", subElementId: "brave", hp: 274, atk: 39, spd: 46, form: "humanoid", species: "mtdryoma", skin: "#ffe3d0", hair: "#23232e", primary: "#2a4d5e", secondary: "#ffffff", accent: "#d92b3a", s1: ["龍馬の維新の一太刀", 282, "wind"], d1: "龍馬の維新の一太刀で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["龍馬の船出嵐", 168, "brave"], d2: "龍馬の船出嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["龍馬の先手", "すばやさに関係なく先に行動する。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_11_NAMES = ["源義経（桃太郎電鉄）", "みなもとのよしつね（ももてつ）", "桃太郎電鉄の源義経", "桃鉄の源義経", "Minamoto no Yoshitsune Momotetsu"];
export function b119_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "八艘飛びのヒーロー", classId: "swordsman", elementId: "wind", subElementId: "brave", hp: 270, atk: 39, spd: 48, form: "humanoid", species: "mtdyoshitsune", skin: "#ffe3d0", hair: "#23232e", primary: "#ffffff", secondary: "#2a4d9b", accent: "#f28cb5", s1: ["義経の八艘飛び", 280, "wind"], d1: "義経の八艘飛びで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["義経の桜吹雪嵐", 167, "brave"], d2: "義経の桜吹雪嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["義経の先手", "すばやさに関係なく先に行動する。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_12_NAMES = ["武田信玄（桃太郎電鉄）", "たけだしんげん（ももてつ）", "桃太郎電鉄の武田信玄", "桃鉄の武田信玄", "Takeda Shingen Momotetsu"];
export function b119_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "甲斐の虎のヒーロー", classId: "knight", elementId: "flame", subElementId: "earth", hp: 292, atk: 40, spd: 36, form: "humanoid", species: "mtdshingen", skin: "#ffe3d0", hair: "#ffffff", primary: "#5d4037", secondary: "#d92b3a", accent: "#f4c92f", s1: ["信玄の軍配", 286, "flame"], d1: "信玄の軍配で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["風林火山の嵐", 170, "earth"], d2: "風林火山の嵐で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["信玄の絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_13_NAMES = ["伊達政宗（桃太郎電鉄）", "だてまさむね（ももてつ）", "桃太郎電鉄の伊達政宗", "桃鉄の伊達政宗", "Date Masamune Momotetsu"];
export function b119_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "独眼竜のヒーロー", classId: "swordsman", elementId: "dark", subElementId: "brave", hp: 282, atk: 40, spd: 43, form: "humanoid", species: "mtdmasamune", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["政宗の独眼竜の一太刀", 284, "dark"], d1: "政宗の独眼竜の一太刀で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["政宗の三日月嵐", 168, "brave"], d2: "政宗の三日月嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["政宗の策謀", "急所に当たりやすい（急所率30%）。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_14_NAMES = ["西郷隆盛", "さいごうたかもり", "サイゴウタカモリ", "西郷どん", "桃太郎電鉄の西郷隆盛", "Saigo Takamori"];
export function b119_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "敬天愛人のヒーロー", classId: "knight", elementId: "earth", subElementId: "brave", hp: 294, atk: 39, spd: 37, form: "humanoid", species: "mtdsaigo", skin: "#ffe3d0", hair: "#23232e", primary: "#3a3f4a", secondary: "#ffffff", accent: "#2e7d32", s1: ["西郷どんの号令", 280, "earth"], d1: "西郷どんの号令で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["西郷どんの手当て", 0, "brave"], d2: "味方1体のHPを60回復する。クールタイム2。", ab: ["西郷どんの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。桃太郎電鉄の共鳴：自分以外の桃太郎電鉄の味方が場にいるほど、与えるダメージが1体につき6%上がる。ボンビー憑依：貧乏神系が味方にいると、敵全体の与えるダメージがさらに下がる。"] });
}
export const B119_15_NAMES = ["メグ（メグとばけもの）", "めぐ（めぐとばけもの）", "メグとばけもののメグ", "Meg"];
export function b119_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怪物と旅する少女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 254, atk: 35, spd: 44, form: "humanoid", species: "mbmeg", skin: "#ffe3d0", hair: "#f4c92f", primary: "#37c8d9", secondary: "#ffffff", accent: "#f28cb5", s1: ["メグの笑顔", 258, "lovely"], d1: "メグの笑顔で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["メグの手当て", 0, "light"], d2: "味方1体のHPを60回復する。クールタイム2。", ab: ["メグの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。メグとばけものの絆：自分以外のメグとばけものの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B119_16_NAMES = ["ロイ（メグとばけもの）", "ろい（めぐとばけもの）", "メグとばけもののロイ", "Roy Meg"];
export function b119_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "少女を守る怪物", classId: "monster", elementId: "brave", subElementId: "earth", hp: 296, atk: 40, spd: 36, form: "humanoid", species: "mbroy", skin: "#ffe3d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["ロイの剛腕", 288, "brave"], d1: "ロイの剛腕で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["ロイの地響き嵐", 170, "earth"], d2: "ロイの地響き嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ロイの巨躯", "受けるダメージが常に20%減る。メグとばけものの絆：自分以外のメグとばけものの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B119_17_NAMES = ["伊落マリー", "いおちまりー", "イオチマリー", "ブルーアーカイブのマリー", "Mari Iochi"];
export function b119_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シスターフッドのシスター", classId: "priest", elementId: "light", subElementId: "lovely", hp: 260, atk: 36, spd: 40, form: "humanoid", species: "bamari", skin: "#ffe3d0", hair: "#e8862a", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["マリーの祈りの光", 264, "light"], d1: "マリーの祈りの光で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["マリーの手当て", 0, "lovely"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["マリーの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B119_18_NAMES = ["羽川ハスミ", "はねかわはすみ", "ハネカワハスミ", "ハスミ", "はすみ", "ブルーアーカイブのハスミ", "Hasumi Hanekawa"];
export function b119_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義実現委員会の副委員長", classId: "hero", elementId: "dark", subElementId: "brave", hp: 284, atk: 40, spd: 38, form: "humanoid", species: "bahasumi", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ハスミの狙撃", 284, "dark"], d1: "ハスミの狙撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ハスミの制圧射撃嵐", 169, "brave"], d2: "ハスミの制圧射撃嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["ハスミの策謀", "急所に当たりやすい（急所率30%）。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B119_19_NAMES = ["桐藤ナギサ", "きりふじなぎさ", "キリフジナギサ", "ナギサ", "なぎさ", "ブルーアーカイブのナギサ", "Nagisa Kirifuji"];
export function b119_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ティーパーティーのホスト", classId: "mage", elementId: "light", subElementId: "lovely", hp: 266, atk: 38, spd: 41, form: "humanoid", species: "banagisa", skin: "#ffe3d0", hair: "#e8e2d0", primary: "#ffffff", secondary: "#f28cb5", accent: "#f4c92f", s1: ["ナギサの紅茶の香り", 270, "light"], d1: "ナギサの紅茶の香りで敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ナギサのお茶会嵐", 166, "lovely"], d2: "ナギサのお茶会嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ナギサの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH119_CARDS: [string[], (name: string) => GeneratedCard][] = [[B119_0_NAMES, b119_0Card], [B119_1_NAMES, b119_1Card], [B119_2_NAMES, b119_2Card], [B119_3_NAMES, b119_3Card], [B119_4_NAMES, b119_4Card], [B119_5_NAMES, b119_5Card], [B119_6_NAMES, b119_6Card], [B119_7_NAMES, b119_7Card], [B119_8_NAMES, b119_8Card], [B119_9_NAMES, b119_9Card], [B119_10_NAMES, b119_10Card], [B119_11_NAMES, b119_11Card], [B119_12_NAMES, b119_12Card], [B119_13_NAMES, b119_13Card], [B119_14_NAMES, b119_14Card], [B119_15_NAMES, b119_15Card], [B119_16_NAMES, b119_16Card], [B119_17_NAMES, b119_17Card], [B119_18_NAMES, b119_18Card], [B119_19_NAMES, b119_19Card]];
export function batch119Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH119_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ120: ブルーアーカイブ続き20枚（百合園セイア〜近衛ミナ。既追加のホシノ・セリカ・アヤネ・ノノミ・ヒナ・アコ・イオリ・アズサ・ハナコ・コハル・ツルギ・ミカ・アル・カヨコ・ムツキ・ハルカ・ユウカ・ネル・チナツ・ヒフミ・マリー・ハスミ・ナギサ等は無視し繰り上げ）。同名裸名（ノア・アスナ・カリン・アカネ・トキ・ミドリ・アリス・ツバキ・ミナ）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み。豊見コトリ・守月スズミのみ絵未生成。ギミック「ブルーアーカイブの共鳴」を全45枚に拡張。バッチ119のアビリティRK登録漏れも修正。
export const B120_0_NAMES = ["百合園セイア", "ゆりぞのせいあ", "ユリゾノセイア", "セイア", "せいあ", "ブルーアーカイブのセイア", "Seia Yurizono"];
export function b120_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ティーパーティーの予言者", classId: "mage", elementId: "light", subElementId: "psycho", hp: 262, atk: 37, spd: 40, form: "humanoid", species: "baseia", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#f4c92f", accent: "#37c8d9", s1: ["セイアの予知の光", 272, "light"], d1: "セイアの予知の光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["セイアの小鳥の祝福", 0, "lovely"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["セイアの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_1_NAMES = ["生塩ノア", "うしおのあ", "ウシオノア", "ブルーアーカイブのノア", "Noa Ushio"];
export function b120_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セミナーの書記", classId: "mage", elementId: "psycho", subElementId: "light", hp: 266, atk: 38, spd: 42, form: "humanoid", species: "banoa", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#ffffff", secondary: "#2a4d9b", accent: "#37c8d9", s1: ["ノアの記録の弾丸", 274, "psycho"], d1: "ノアの記録の弾丸で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["ノアの記憶の嵐", 167, "light"], d2: "ノアの記憶の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ノアの策謀", "急所に当たりやすい（急所率30%）。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_2_NAMES = ["一之瀬アスナ", "いちのせあすな", "イチノセアスナ", "ブルーアーカイブのアスナ", "Asuna Ichinose"];
export function b120_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "C&Cのメイド", classId: "hero", elementId: "brave", subElementId: "lovely", hp: 278, atk: 39, spd: 47, form: "humanoid", species: "baasuna", skin: "#ffe3d0", hair: "#c9a294", primary: "#23232e", secondary: "#ffffff", accent: "#37c8d9", s1: ["アスナの突撃射撃", 282, "brave"], d1: "アスナの突撃射撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["アスナの笑顔の嵐", 168, "lovely"], d2: "アスナの笑顔の嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["アスナの先手", "すばやさに関係なく先に行動する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_3_NAMES = ["角楯カリン", "かくだてかりん", "カクダテカリン", "ブルーアーカイブのカリン", "Karin Kakudate"];
export function b120_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "C&Cの狙撃手", classId: "assassin", elementId: "dark", subElementId: "brave", hp: 280, atk: 40, spd: 39, form: "humanoid", species: "bakarin", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#f28cb5", accent: "#37c8d9", s1: ["カリンの対物狙撃", 288, "dark"], d1: "カリンの対物狙撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["カリンの制圧嵐", 169, "brave"], d2: "カリンの制圧嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["カリンの策謀", "急所に当たりやすい（急所率30%）。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_4_NAMES = ["室笠アカネ", "むろかさあかね", "ムロカサアカネ", "ブルーアーカイブのアカネ", "Akane Murokasa"];
export function b120_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "C&Cのメイド長", classId: "priest", elementId: "lovely", subElementId: "light", hp: 268, atk: 37, spd: 41, form: "humanoid", species: "baakane", skin: "#ffe3d0", hair: "#d9c9a0", primary: "#ffffff", secondary: "#23232e", accent: "#37c8d9", s1: ["アカネの精密射撃", 270, "lovely"], d1: "アカネの精密射撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["アカネの手当て", 0, "light"], d2: "味方1体のHPを60回復する。クールタイム2。", ab: ["アカネの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_5_NAMES = ["飛鳥馬トキ", "あすまととき", "アスマトキ", "ブルーアーカイブのトキ", "Toki Asuma"];
export function b120_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "C&Cのエージェント", classId: "assassin", elementId: "metal", subElementId: "brave", hp: 276, atk: 39, spd: 48, form: "humanoid", species: "batoki", skin: "#ffe3d0", hair: "#f2d06b", primary: "#23232e", secondary: "#ffffff", accent: "#37c8d9", s1: ["トキの高速射撃", 284, "metal"], d1: "トキの高速射撃で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["トキの閃光嵐", 168, "brave"], d2: "トキの閃光嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["トキの先手", "すばやさに関係なく先に行動する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_6_NAMES = ["白石ウタハ", "しらいしうたは", "シライシウタハ", "ウタハ", "うたは", "ブルーアーカイブのウタハ", "Utaha Shiraishi"];
export function b120_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エンジニア部の部長", classId: "mage", elementId: "metal", subElementId: "psycho", hp: 282, atk: 38, spd: 36, form: "humanoid", species: "bautaha", skin: "#ffe3d0", hair: "#b39ddb", primary: "#ffffff", secondary: "#2a4d9b", accent: "#f06292", s1: ["ウタハの試作砲", 286, "metal"], d1: "ウタハの試作砲で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["ウタハの機械嵐", 170, "psycho"], d2: "ウタハの機械嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ウタハの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_7_NAMES = ["猫塚ヒビキ", "ねこづかひびき", "ネコヅカヒビキ", "ヒビキ", "ひびき", "ブルーアーカイブのヒビキ", "Hibiki Nekozuka"];
export function b120_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エンジニア部の猫耳", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 270, atk: 39, spd: 45, form: "humanoid", species: "bahibiki", skin: "#ffe3d0", hair: "#23232e", primary: "#f4c92f", secondary: "#23232e", accent: "#ffffff", s1: ["ヒビキの計算射撃", 280, "dark"], d1: "ヒビキの計算射撃で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["ヒビキの爆薬嵐", 167, "metal"], d2: "ヒビキの爆薬嵐で敵全体を近距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["ヒビキの悪戯", "攻撃が当たったとき、25%の確率で相手を毒状態にする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_8_NAMES = ["豊見コトリ", "とよみことり", "トヨミコトリ", "コトリ", "ことり", "ブルーアーカイブのコトリ", "Kotori Toyomi"];
export function b120_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エンジニア部の発明家", classId: "hero", elementId: "flame", subElementId: "metal", hp: 264, atk: 38, spd: 43, form: "humanoid", species: "bakotori", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["コトリのミニガン", 276, "flame"], d1: "コトリのミニガンで敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["コトリの大発明嵐", 166, "metal"], d2: "コトリの大発明嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["コトリの怒り", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_9_NAMES = ["才羽ミドリ", "さいばみどり", "サイバミドリ", "ブルーアーカイブのミドリ", "Midori Saiba"];
export function b120_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゲーム開発部の双子", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 260, atk: 37, spd: 44, form: "humanoid", species: "bamidori", skin: "#ffe3d0", hair: "#f2d06b", primary: "#2e7d32", secondary: "#ffffff", accent: "#37c8d9", s1: ["ミドリの猫耳射撃", 268, "wind"], d1: "ミドリの猫耳射撃で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ミドリの双子嵐", 165, "lovely"], d2: "ミドリの双子嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ミドリの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_10_NAMES = ["才羽モモイ", "さいばももい", "サイバモモイ", "モモイ", "ももい", "ブルーアーカイブのモモイ", "Momoi Saiba"];
export function b120_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゲーム開発部の双子", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 262, atk: 38, spd: 46, form: "humanoid", species: "bamomoi", skin: "#ffe3d0", hair: "#f2d06b", primary: "#f06292", secondary: "#ffffff", accent: "#d92b3a", s1: ["モモイの情熱射撃", 274, "flame"], d1: "モモイの情熱射撃で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["モモイのゲーム嵐", 166, "lovely"], d2: "モモイのゲーム嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["モモイの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_11_NAMES = ["花岡ユズ", "はなおかゆず", "ハナオカユズ", "ユズ", "ゆず", "ブルーアーカイブのユズ", "Yuzu Hanaoka"];
export function b120_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゲーム開発部の部長", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 258, atk: 37, spd: 38, form: "humanoid", species: "bayuzu", skin: "#ffe3d0", hair: "#d92b3a", primary: "#ffffff", secondary: "#f59e0b", accent: "#2a4d9b", s1: ["ユズの集中射撃", 272, "psycho"], d1: "ユズの集中射撃で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["ユズの隠れ家回復", 0, "lovely"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["ユズの根性", "致命傷を受けてもHP1で一度だけ耐える。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_12_NAMES = ["天童アリス", "てんどうありす", "テンドウアリス", "ブルーアーカイブのアリス", "アリス（ブルーアーカイブ）", "Aris Tendo"];
export function b120_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゲーム開発部の勇者", classId: "hero", elementId: "light", subElementId: "metal", hp: 284, atk: 40, spd: 42, form: "humanoid", species: "baaris", skin: "#ffe3d0", hair: "#3a3f4a", primary: "#ffffff", secondary: "#23232e", accent: "#37c8d9", s1: ["アリスのレールガン", 290, "light"], d1: "アリスのレールガンで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["アリスの光の嵐", 171, "metal"], d2: "アリスの光の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["アリスの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_13_NAMES = ["棗イロハ", "なつめいろは", "ナツメイロハ", "イロハ", "いろは", "ブルーアーカイブのイロハ", "Iroha Natsume"];
export function b120_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "万魔殿の参謀", classId: "mage", elementId: "dark", subElementId: "flame", hp: 272, atk: 39, spd: 40, form: "humanoid", species: "bairoha", skin: "#ffe3d0", hair: "#e83e8c", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["イロハの戦車砲撃", 284, "dark"], d1: "イロハの戦車砲撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["イロハの炎の嵐", 168, "flame"], d2: "イロハの炎の嵐で敵全体を遠距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["イロハの策謀", "急所に当たりやすい（急所率30%）。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_14_NAMES = ["歌住サクラコ", "うたずみさくらこ", "ウタズミサクラコ", "サクラコ", "さくらこ", "ブルーアーカイブのサクラコ", "Sakurako Utazumi"];
export function b120_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シスターフッドの長", classId: "priest", elementId: "light", subElementId: "dark", hp: 274, atk: 38, spd: 37, form: "humanoid", species: "basakurako", skin: "#ffe3d0", hair: "#c0c6d0", primary: "#23232e", secondary: "#ffffff", accent: "#37c8d9", s1: ["サクラコの聖なる射撃", 280, "light"], d1: "サクラコの聖なる射撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["サクラコの祈りの嵐", 167, "dark"], d2: "サクラコの祈りの嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["サクラコの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_15_NAMES = ["蒼森ミネ", "あおもりみね", "アオモリミネ", "ミネ", "みね", "ブルーアーカイブのミネ", "Mine Aomori"];
export function b120_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "救護騎士団の団長", classId: "knight", elementId: "light", subElementId: "brave", hp: 292, atk: 39, spd: 35, form: "humanoid", species: "bamine", skin: "#ffe3d0", hair: "#a8d8ea", primary: "#ffffff", secondary: "#f28cb5", accent: "#f4c92f", s1: ["ミネの盾突撃", 282, "light"], d1: "ミネの盾突撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["ミネの救護回復", 0, "lovely"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["ミネの巨躯", "受けるダメージが常に20%減る。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_16_NAMES = ["伊原木ヨシミ", "いばらぎよしみ", "イバラギヨシミ", "ヨシミ", "よしみ", "ブルーアーカイブのヨシミ", "Yoshimi Ibaragi"];
export function b120_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "放課後スイーツ部のツンデレ", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 266, atk: 38, spd: 44, form: "humanoid", species: "bayoshimi", skin: "#ffe3d0", hair: "#f2c14e", primary: "#d92b3a", secondary: "#ffffff", accent: "#f28cb5", s1: ["ヨシミの強気射撃", 276, "flame"], d1: "ヨシミの強気射撃で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ヨシミのスイーツ嵐", 166, "lovely"], d2: "ヨシミのスイーツ嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ヨシミの怒り", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_17_NAMES = ["守月スズミ", "もりづきすずみ", "モリヅキスズミ", "スズミ", "すずみ", "ブルーアーカイブのスズミ", "Suzumi Morizuki"];
export function b120_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トリニティ自警団", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 278, atk: 39, spd: 47, form: "humanoid", species: "basuzumi", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#8a8f98", secondary: "#d92b3a", accent: "#f28cb5", s1: ["スズミの閃光射撃", 284, "wind"], d1: "スズミの閃光射撃で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["スズミの銀髪嵐", 168, "dark"], d2: "スズミの銀髪嵐で敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["スズミの先手", "すばやさに関係なく先に行動する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_18_NAMES = ["春日ツバキ", "かすがつばき", "カスガツバキ", "ブルーアーカイブのツバキ", "Tsubaki Kasuga"];
export function b120_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "修行部の盾", classId: "knight", elementId: "flame", subElementId: "earth", hp: 294, atk: 38, spd: 34, form: "humanoid", species: "batsubaki", skin: "#ffe3d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ツバキの盾圧", 280, "flame"], d1: "ツバキの盾圧で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["ツバキの大地嵐", 169, "earth"], d2: "ツバキの大地嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ツバキの巨躯", "受けるダメージが常に20%減る。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B120_19_NAMES = ["近衛ミナ", "このえみな", "コノエミナ", "ブルーアーカイブのミナ", "Mina Konoe"];
export function b120_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴァルキューレの教官", classId: "hero", elementId: "metal", subElementId: "dark", hp: 286, atk: 40, spd: 41, form: "humanoid", species: "bamina", skin: "#ffe3d0", hair: "#a8b8c0", primary: "#23232e", secondary: "#ffffff", accent: "#2e7d32", s1: ["ミナの教官射撃", 286, "metal"], d1: "ミナの教官射撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["ミナの制圧嵐", 170, "dark"], d2: "ミナの制圧嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["ミナの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH120_CARDS: [string[], (name: string) => GeneratedCard][] = [[B120_0_NAMES, b120_0Card], [B120_1_NAMES, b120_1Card], [B120_2_NAMES, b120_2Card], [B120_3_NAMES, b120_3Card], [B120_4_NAMES, b120_4Card], [B120_5_NAMES, b120_5Card], [B120_6_NAMES, b120_6Card], [B120_7_NAMES, b120_7Card], [B120_8_NAMES, b120_8Card], [B120_9_NAMES, b120_9Card], [B120_10_NAMES, b120_10Card], [B120_11_NAMES, b120_11Card], [B120_12_NAMES, b120_12Card], [B120_13_NAMES, b120_13Card], [B120_14_NAMES, b120_14Card], [B120_15_NAMES, b120_15Card], [B120_16_NAMES, b120_16Card], [B120_17_NAMES, b120_17Card], [B120_18_NAMES, b120_18Card], [B120_19_NAMES, b120_19Card]];
export function batch120Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH120_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ121: ブルーアーカイブ続き20枚（仲正イチカ〜赤司ジュンコ。既追加は無視し繰り上げ）。同名裸名（フウカ・リオ・アイリ・エイミ・イズミ）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み。宇沢レイサのみ絵未生成。ギミック「ブルーアーカイブの共鳴」を全65枚に拡張。「アリス」候補に天童アリスが並ぶよう別名も補強。
export const B121_0_NAMES = ["仲正イチカ", "なかまさいちか", "ナカマサイチカ", "イチカ", "いちか", "ブルーアーカイブのイチカ", "Ichika Nakamasa"];
export function b121_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義実現委員会の糸目", classId: "hero", elementId: "light", subElementId: "brave", hp: 282, atk: 39, spd: 44, form: "humanoid", species: "baichika", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#37c8d9", s1: ["イチカの正義の連射", 284, "light"], d1: "イチカの正義の連射で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["イチカの桜嵐", 168, "brave"], d2: "イチカの桜嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["イチカの先手", "すばやさに関係なく先に行動する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_1_NAMES = ["朝顔ハナエ", "あさがおはなえ", "アサガオハナエ", "ハナエ", "はなえ", "ブルーアーカイブのハナエ", "Hanae Asagao"];
export function b121_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "救護騎士団のナース", classId: "priest", elementId: "lovely", subElementId: "light", hp: 264, atk: 37, spd: 42, form: "humanoid", species: "bahanae", skin: "#ffe3d0", hair: "#b39ddb", primary: "#f28cb5", secondary: "#ffffff", accent: "#37c8d9", s1: ["ハナエの救護射撃", 270, "lovely"], d1: "ハナエの救護射撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["ハナエの手当て", 0, "light"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["ハナエの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_2_NAMES = ["静山マシロ", "しずやまましろ", "シズヤママシロ", "マシロ", "ましろ", "ブルーアーカイブのマシロ", "Mashiro Shizuyama"];
export function b121_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義実現委員会の狙撃手", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 276, atk: 40, spd: 40, form: "humanoid", species: "bamashiro", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#37c8d9", s1: ["マシロの巨大狙撃", 290, "dark"], d1: "マシロの巨大狙撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["マシロの制圧嵐", 169, "metal"], d2: "マシロの制圧嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["マシロの策謀", "急所に当たりやすい（急所率30%）。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_3_NAMES = ["円堂シミコ", "えんどうしみこ", "エンドウシミコ", "シミコ", "しみこ", "ブルーアーカイブのシミコ", "Shimiko Endo"];
export function b121_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "図書委員会の司書", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 260, atk: 37, spd: 38, form: "humanoid", species: "bashimiko", skin: "#ffe3d0", hair: "#f2a65a", primary: "#ffffff", secondary: "#37c8d9", accent: "#37c8d9", s1: ["シミコの知識の弾丸", 272, "psycho"], d1: "シミコの知識の弾丸で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["シミコの本の嵐", 166, "wind"], d2: "シミコの本の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["シミコの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_4_NAMES = ["戒野ミサキ", "いましのみさき", "イマシノミサキ", "ミサキ", "みさき", "ブルーアーカイブのミサキ", "Misaki Imashino"];
export function b121_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アリウススクワッドの爆弾魔", classId: "assassin", elementId: "dark", subElementId: "flame", hp: 274, atk: 39, spd: 45, form: "humanoid", species: "bamisaki", skin: "#ffe3d0", hair: "#2a3550", primary: "#ffffff", secondary: "#23232e", accent: "#37c8d9", s1: ["ミサキの爆薬射撃", 282, "dark"], d1: "ミサキの爆薬射撃で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。", s2: ["ミサキの爆風嵐", 170, "flame"], d2: "ミサキの爆風嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ミサキの悪戯", "攻撃が当たったとき、25%の確率で相手を火傷状態にする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_5_NAMES = ["秤アツコ", "はかりあつこ", "ハカリアツコ", "アツコ", "あつこ", "ブルーアーカイブのアツコ", "Atsuko Hakari"];
export function b121_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アリウスの姫", classId: "priest", elementId: "light", subElementId: "psycho", hp: 270, atk: 38, spd: 39, form: "humanoid", species: "baatsuko", skin: "#ffe3d0", hair: "#c9b8e8", primary: "#ffffff", secondary: "#a8d8ea", accent: "#37c8d9", s1: ["アツコの青薔薇の光", 278, "light"], d1: "アツコの青薔薇の光で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["アツコの祈りの回復", 0, "lovely"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["アツコの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_6_NAMES = ["槌永ヒヨリ", "つちながひより", "ツチナガヒヨリ", "ヒヨリ", "ひより", "ブルーアーカイブのヒヨリ", "Hiyori Tsuchinaga"];
export function b121_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アリウススクワッドの狙撃手", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 266, atk: 39, spd: 43, form: "humanoid", species: "bahiyori", skin: "#ffe3d0", hair: "#7fd8c8", primary: "#ffffff", secondary: "#23232e", accent: "#37c8d9", s1: ["ヒヨリの臆病狙撃", 286, "wind"], d1: "ヒヨリの臆病狙撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["ヒヨリの逃げ足嵐", 167, "dark"], d2: "ヒヨリの逃げ足嵐で敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ヒヨリの先手", "すばやさに関係なく先に行動する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_7_NAMES = ["狐坂ワカモ", "こさかわかも", "コサカワカモ", "ワカモ", "わかも", "ブルーアーカイブのワカモ", "Wakamo Kosaka"];
export function b121_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "災厄の狐", classId: "assassin", elementId: "flame", subElementId: "dark", hp: 288, atk: 40, spd: 46, form: "humanoid", species: "bawakamo", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#37c8d9", s1: ["ワカモの狐火射撃", 288, "flame"], d1: "ワカモの狐火射撃で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["ワカモの災厄嵐", 171, "dark"], d2: "ワカモの災厄嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ワカモの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_8_NAMES = ["愛清フウカ", "あいきよふうか", "アイキヨフウカ", "ブルーアーカイブのフウカ", "Fuuka Aikiyo"];
export function b121_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "給食部の創設者", classId: "priest", elementId: "earth", subElementId: "lovely", hp: 268, atk: 37, spd: 40, form: "humanoid", species: "bafuuka", skin: "#ffe3d0", hair: "#2a4d9b", primary: "#ffffff", secondary: "#f4c92f", accent: "#37c8d9", s1: ["フウカのお玉アタック", 268, "earth"], d1: "フウカのお玉アタックで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["フウカの給食回復", 0, "lovely"], d2: "味方1体のHPを60回復する。クールタイム2。", ab: ["フウカの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_9_NAMES = ["明星ヒマリ", "あけぼしひまり", "アケボシヒマリ", "ヒマリ", "ひまり", "ブルーアーカイブのヒマリ", "Himari Akeboshi"];
export function b121_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特異現象捜査部の部長", classId: "mage", elementId: "psycho", subElementId: "light", hp: 262, atk: 38, spd: 36, form: "humanoid", species: "bahimari", skin: "#ffe3d0", hair: "#d6f0f5", primary: "#ffffff", secondary: "#37c8d9", accent: "#37c8d9", s1: ["ヒマリの超天才演算", 284, "psycho"], d1: "ヒマリの超天才演算で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["ヒマリの星屑嵐", 169, "light"], d2: "ヒマリの星屑嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ヒマリの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_10_NAMES = ["調月リオ", "つかつきりお", "ツカツキリオ", "ブルーアーカイブのリオ", "Rio Tsukatsuki"];
export function b121_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セミナーの会長", classId: "mage", elementId: "dark", subElementId: "metal", hp: 284, atk: 40, spd: 41, form: "humanoid", species: "bario", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#37c8d9", s1: ["リオの冷徹な号令射撃", 286, "dark"], d1: "リオの冷徹な号令射撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["リオの制圧嵐", 170, "metal"], d2: "リオの制圧嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["リオの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_11_NAMES = ["和楽チセ", "わらくちせ", "ワラクチセ", "チセ", "ちせ", "ブルーアーカイブのチセ", "Chise Waraku"];
export function b121_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陰陽部の部長", classId: "mage", elementId: "water", subElementId: "flame", hp: 266, atk: 38, spd: 42, form: "humanoid", species: "bachise", skin: "#ffe3d0", hair: "#3a7bd5", primary: "#ffffff", secondary: "#d92b3a", accent: "#37c8d9", s1: ["チセの温泉の術", 276, "water"], d1: "チセの温泉の術で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["チセの鬼火嵐", 168, "flame"], d2: "チセの鬼火嵐で敵全体を遠距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["チセの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_12_NAMES = ["宇沢レイサ", "うざわれいさ", "ウザワレイサ", "レイサ", "れいさ", "ブルーアーカイブのレイサ", "Reisa Uzawa"];
export function b121_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トリニティの自警団", classId: "hero", elementId: "light", subElementId: "brave", hp: 272, atk: 38, spd: 47, form: "humanoid", species: "bareisa", skin: "#ffe3d0", hair: "#f7c8d8", primary: "#ffffff", secondary: "#f28cb5", accent: "#37c8d9", s1: ["レイサの正義パンチ射撃", 280, "light"], d1: "レイサの正義パンチ射撃で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["レイサの自警嵐", 167, "brave"], d2: "レイサの自警嵐で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["レイサの怒り", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_13_NAMES = ["錠前サオリ", "じょうまえさおり", "ジョウマエサオリ", "サオリ", "さおり", "ブルーアーカイブのサオリ", "Saori Joumae"];
export function b121_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アリウススクワッドのリーダー", classId: "hero", elementId: "dark", subElementId: "brave", hp: 292, atk: 40, spd: 42, form: "humanoid", species: "basaori", skin: "#ffe3d0", hair: "#2a3550", primary: "#ffffff", secondary: "#23232e", accent: "#37c8d9", s1: ["サオリの冷酷な連射", 290, "dark"], d1: "サオリの冷酷な連射で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["サオリの制圧嵐", 170, "brave"], d2: "サオリの制圧嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["サオリの巨躯", "受けるダメージが常に20%減る。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_14_NAMES = ["栗村アイリ", "くりむらあいり", "クリムラアイリ", "ブルーアーカイブのアイリ", "Airi Kurimura"];
export function b121_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "放課後スイーツ部の歌姫", classId: "priest", elementId: "lovely", subElementId: "light", hp: 262, atk: 37, spd: 43, form: "humanoid", species: "baairi", skin: "#ffe3d0", hair: "#8a5a3b", primary: "#ffffff", secondary: "#f28cb5", accent: "#37c8d9", s1: ["アイリのスイーツ射撃", 270, "lovely"], d1: "アイリのスイーツ射撃で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["アイリの甘い回復", 0, "light"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["アイリの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_15_NAMES = ["和泉元エイミ", "いずみもとえいみ", "イズミモトエイミ", "ブルーアーカイブのエイミ", "Eimi Izumimoto"];
export function b121_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特異現象捜査部の護衛", classId: "knight", elementId: "metal", subElementId: "light", hp: 290, atk: 39, spd: 38, form: "humanoid", species: "baeimi", skin: "#ffe3d0", hair: "#f28cb5", primary: "#23232e", secondary: "#ffffff", accent: "#37c8d9", s1: ["エイミの護衛射撃", 282, "metal"], d1: "エイミの護衛射撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["エイミの鉄壁嵐", 169, "light"], d2: "エイミの鉄壁嵐で敵全体を近距離から打つ。20%の確率で相手を封印状態にする。", ab: ["エイミの巨躯", "受けるダメージが常に20%減る。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_16_NAMES = ["黒舘ハルナ", "くろだてはるな", "クロダテハルナ", "ハルナ", "はるな", "ブルーアーカイブのハルナ", "Haruna Kurodate"];
export function b121_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食研究会の会長", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 278, atk: 40, spd: 39, form: "humanoid", species: "baharuna", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#d92b3a", accent: "#37c8d9", s1: ["ハルナの美食狙撃", 288, "dark"], d1: "ハルナの美食狙撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ハルナの晩餐嵐", 170, "lovely"], d2: "ハルナの晩餐嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ハルナの策謀", "急所に当たりやすい（急所率30%）。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_17_NAMES = ["獅子堂イズミ", "ししどういずみ", "シシドウイズミ", "ブルーアーカイブのイズミ", "Izumi Shishidou"];
export function b121_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食研究会の大食い", classId: "hero", elementId: "earth", subElementId: "flame", hp: 280, atk: 39, spd: 44, form: "humanoid", species: "baizumi", skin: "#ffe3d0", hair: "#f2d06b", primary: "#23232e", secondary: "#d92b3a", accent: "#37c8d9", s1: ["イズミの大食い突撃", 282, "earth"], d1: "イズミの大食い突撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["イズミの満腹嵐", 168, "flame"], d2: "イズミの満腹嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["イズミの根性", "致命傷を受けてもHP1で一度だけ耐える。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_18_NAMES = ["鰐渕アカリ", "わにぶちあかり", "ワニブチアカリ", "アカリ", "あかり", "ブルーアーカイブのアカリ", "Akari Wanibuchi"];
export function b121_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食研究会の爆食娘", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 276, atk: 39, spd: 45, form: "humanoid", species: "baakari", skin: "#ffe3d0", hair: "#f2d06b", primary: "#23232e", secondary: "#d92b3a", accent: "#37c8d9", s1: ["アカリの爆食射撃", 284, "flame"], d1: "アカリの爆食射撃で敵1体を近距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["アカリの大盛り嵐", 169, "lovely"], d2: "アカリの大盛り嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["アカリの怒り", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B121_19_NAMES = ["赤司ジュンコ", "あかしじゅんこ", "アカシジュンコ", "ジュンコ", "じゅんこ", "ブルーアーカイブのジュンコ", "Junko Akashi"];
export function b121_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食研究会の味見役", classId: "hero", elementId: "flame", subElementId: "dark", hp: 270, atk: 38, spd: 43, form: "humanoid", species: "bajunko", skin: "#ffe3d0", hair: "#d92b3a", primary: "#23232e", secondary: "#f28cb5", accent: "#37c8d9", s1: ["ジュンコの味見射撃", 278, "flame"], d1: "ジュンコの味見射撃で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ジュンコの辛口嵐", 167, "dark"], d2: "ジュンコの辛口嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ジュンコの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH121_CARDS: [string[], (name: string) => GeneratedCard][] = [[B121_0_NAMES, b121_0Card], [B121_1_NAMES, b121_1Card], [B121_2_NAMES, b121_2Card], [B121_3_NAMES, b121_3Card], [B121_4_NAMES, b121_4Card], [B121_5_NAMES, b121_5Card], [B121_6_NAMES, b121_6Card], [B121_7_NAMES, b121_7Card], [B121_8_NAMES, b121_8Card], [B121_9_NAMES, b121_9Card], [B121_10_NAMES, b121_10Card], [B121_11_NAMES, b121_11Card], [B121_12_NAMES, b121_12Card], [B121_13_NAMES, b121_13Card], [B121_14_NAMES, b121_14Card], [B121_15_NAMES, b121_15Card], [B121_16_NAMES, b121_16Card], [B121_17_NAMES, b121_17Card], [B121_18_NAMES, b121_18Card], [B121_19_NAMES, b121_19Card]];
export function batch121Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH121_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ122: ブルーアーカイブ続き20枚（氷室セナ〜天神山オトギ。既追加は無視し繰り上げ）。同名裸名（セナ・ヒカリ・カンナ・カスミ・ミモリ・ナツ・ミユ・サキ・マキ・リン・エリ・エリカ）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み。霞沢ミユ・小塗マキのみ絵未生成。ギミック「ブルーアーカイブの共鳴」を全85枚に拡張。
export const B122_0_NAMES = ["氷室セナ", "ひむろせな", "ヒムロセナ", "ブルーアーカイブのセナ", "Sena Himuro"];
export function b122_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "救急医学部の部長", classId: "priest", elementId: "light", subElementId: "lovely", hp: 268, atk: 37, spd: 40, form: "humanoid", species: "basena", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#2a4d9b", secondary: "#ffffff", accent: "#37c8d9", s1: ["セナの救急射撃", 272, "light"], d1: "セナの救急射撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["セナの応急手当て", 0, "lovely"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["セナの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_1_NAMES = ["橘ヒカリ", "たちばなひかり", "タチバナヒカリ", "ブルーアーカイブのヒカリ", "Hikari Tachibana"];
export function b122_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハイランダーの車掌", classId: "hero", elementId: "wind", subElementId: "light", hp: 270, atk: 38, spd: 46, form: "humanoid", species: "bahikari", skin: "#ffe3d0", hair: "#a8d8a8", primary: "#23232e", secondary: "#37c8d9", accent: "#37c8d9", s1: ["ヒカリの出発進行射撃", 280, "wind"], d1: "ヒカリの出発進行射撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["ヒカリの信号嵐", 167, "light"], d2: "ヒカリの信号嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ヒカリの先手", "すばやさに関係なく先に行動する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_2_NAMES = ["橘ノゾミ", "たちばなのぞみ", "タチバナノゾミ", "ノゾミ", "のぞみ", "ブルーアーカイブのノゾミ", "Nozomi Tachibana"];
export function b122_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハイランダーの車掌", classId: "hero", elementId: "wind", subElementId: "dark", hp: 270, atk: 38, spd: 45, form: "humanoid", species: "banozomi", skin: "#ffe3d0", hair: "#a8d8a8", primary: "#23232e", secondary: "#d92b3a", accent: "#37c8d9", s1: ["ノゾミの誘導射撃", 278, "wind"], d1: "ノゾミの誘導射撃で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ノゾミの汽笛嵐", 168, "dark"], d2: "ノゾミの汽笛嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ノゾミの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_3_NAMES = ["尾刃カンナ", "おがたかんな", "オガタカンナ", "ブルーアーカイブのカンナ", "Kanna Ogata"];
export function b122_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴァルキューレ公安局長", classId: "knight", elementId: "metal", subElementId: "light", hp: 290, atk: 39, spd: 38, form: "humanoid", species: "bakanna", skin: "#ffe3d0", hair: "#f2d06b", primary: "#23232e", secondary: "#37c8d9", accent: "#37c8d9", s1: ["カンナの公安局射撃", 282, "metal"], d1: "カンナの公安局射撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["カンナの制圧嵐", 169, "light"], d2: "カンナの制圧嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["カンナの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_4_NAMES = ["鬼怒川カスミ", "きぬがわかすみ", "キヌガワカスミ", "ブルーアーカイブのカスミ", "Kasumi Kinugawa"];
export function b122_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "温泉開発部の部長", classId: "mage", elementId: "flame", subElementId: "earth", hp: 264, atk: 39, spd: 43, form: "humanoid", species: "bakasumi", skin: "#ffe3d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#37c8d9", s1: ["カスミの温泉掘削射撃", 284, "flame"], d1: "カスミの温泉掘削射撃で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["カスミの間欠泉嵐", 170, "earth"], d2: "カスミの間欠泉嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["カスミの悪戯", "攻撃が当たったとき、25%の確率で相手を火傷状態にする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_5_NAMES = ["水羽ミモリ", "みずはみもり", "ミズハミモリ", "ブルーアーカイブのミモリ", "Mimori Mizuha"];
export function b122_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "修行部の巫女", classId: "priest", elementId: "lovely", subElementId: "water", hp: 266, atk: 37, spd: 39, form: "humanoid", species: "bamimori", skin: "#ffe3d0", hair: "#f7c8d8", primary: "#d92b3a", secondary: "#ffffff", accent: "#37c8d9", s1: ["ミモリの桜花射撃", 270, "lovely"], d1: "ミモリの桜花射撃で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ミモリの手当て", 0, "water"], d2: "味方1体のHPを60回復する。クールタイム2。", ab: ["ミモリの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_6_NAMES = ["柚鳥ナツ", "ゆとりなつ", "ユトリナツ", "ブルーアーカイブのナツ", "Natsu Yutori"];
export function b122_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "放課後スイーツ部のマイペース", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 268, atk: 38, spd: 41, form: "humanoid", species: "banatsu", skin: "#ffe3d0", hair: "#f7c8d8", primary: "#ffffff", secondary: "#d92b3a", accent: "#37c8d9", s1: ["ナツのスイーツ射撃", 276, "lovely"], d1: "ナツのスイーツ射撃で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ナツの甘味嵐", 166, "flame"], d2: "ナツの甘味嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ナツの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_7_NAMES = ["大野ツクヨ", "おおのつくよ", "オオノツクヨ", "ツクヨ", "つくよ", "ブルーアーカイブのツクヨ", "Tsukuyo Oono"];
export function b122_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍術研究部の忍者", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 272, atk: 40, spd: 47, form: "humanoid", species: "batsukuyo", skin: "#ffe3d0", hair: "#23232e", primary: "#b39ddb", secondary: "#d92b3a", accent: "#37c8d9", s1: ["ツクヨの忍刀一閃", 288, "dark"], d1: "ツクヨの忍刀一閃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ツクヨの手裏剣嵐", 168, "wind"], d2: "ツクヨの手裏剣嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ツクヨの先手", "すばやさに関係なく先に行動する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_8_NAMES = ["月雪ミヤコ", "つきゆきみやこ", "ツキユキミヤコ", "ミヤコ", "みやこ", "ブルーアーカイブのミヤコ", "Miyako Tsukiyuki"];
export function b122_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "RABBIT小隊の隊長", classId: "hero", elementId: "light", subElementId: "metal", hp: 280, atk: 39, spd: 44, form: "humanoid", species: "bamiyako", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#ffffff", secondary: "#37c8d9", accent: "#37c8d9", s1: ["ミヤコの隊長射撃", 284, "light"], d1: "ミヤコの隊長射撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["ミヤコの制圧嵐", 169, "metal"], d2: "ミヤコの制圧嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ミヤコの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_9_NAMES = ["風倉モエ", "かぜくらもえ", "カゼクラモエ", "モエ", "もえ", "ブルーアーカイブのモエ", "Moe Kazekura"];
export function b122_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "RABBIT小隊の重火器担当", classId: "hero", elementId: "metal", subElementId: "flame", hp: 282, atk: 40, spd: 36, form: "humanoid", species: "bamoe", skin: "#ffe3d0", hair: "#c9a294", primary: "#2a4d9b", secondary: "#f4c92f", accent: "#37c8d9", s1: ["モエの重機関銃掃射", 290, "metal"], d1: "モエの重機関銃掃射で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["モエの弾幕嵐", 171, "flame"], d2: "モエの弾幕嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["モエの巨躯", "受けるダメージが常に20%減る。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_10_NAMES = ["霞沢ミユ", "かすみざわみゆ", "カスミザワミユ", "ブルーアーカイブのミユ", "Miyu Kasumizawa"];
export function b122_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "RABBIT小隊の狙撃手", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 262, atk: 39, spd: 42, form: "humanoid", species: "bamiyu", skin: "#ffe3d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#37c8d9", accent: "#37c8d9", s1: ["ミユの狙撃", 292, "dark"], d1: "ミユの狙撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ミユの隠密嵐", 165, "wind"], d2: "ミユの隠密嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ミユの策謀", "急所に当たりやすい（急所率30%）。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_11_NAMES = ["空井サキ", "そらいさき", "ソライサキ", "ブルーアーカイブのサキ", "Saki Sorai"];
export function b122_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "RABBIT小隊の偵察担当", classId: "knight", elementId: "earth", subElementId: "metal", hp: 288, atk: 38, spd: 40, form: "humanoid", species: "basaki", skin: "#ffe3d0", hair: "#5a4a8a", primary: "#2a4d9b", secondary: "#f4c92f", accent: "#37c8d9", s1: ["サキの偵察射撃", 280, "earth"], d1: "サキの偵察射撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["サキの突撃嵐", 168, "metal"], d2: "サキの突撃嵐で敵全体を近距離から打つ。20%の確率で相手を封印状態にする。", ab: ["サキの根性", "致命傷を受けてもHP1で一度だけ耐える。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_12_NAMES = ["音瀬コタマ", "おとせこたま", "オトセコタマ", "コタマ", "こたま", "ブルーアーカイブのコタマ", "Kotama Otose"];
export function b122_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴェリタスの盗聴担当", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 264, atk: 38, spd: 43, form: "humanoid", species: "bakotama", skin: "#ffe3d0", hair: "#f2d06b", primary: "#23232e", secondary: "#f59e0b", accent: "#37c8d9", s1: ["コタマの盗聴射撃", 278, "psycho"], d1: "コタマの盗聴射撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["コタマのノイズ嵐", 167, "metal"], d2: "コタマのノイズ嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["コタマの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_13_NAMES = ["小塗マキ", "こぬりまき", "コヌリマキ", "ブルーアーカイブのマキ", "Maki Konuri"];
export function b122_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴェリタスのグラフィティ担当", classId: "assassin", elementId: "flame", subElementId: "wind", hp: 266, atk: 39, spd: 46, form: "humanoid", species: "bamaki", skin: "#ffe3d0", hair: "#d96a4a", primary: "#23232e", secondary: "#37c8d9", accent: "#37c8d9", s1: ["マキのグラフィティ狙撃", 286, "flame"], d1: "マキのグラフィティ狙撃で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["マキのスプレー嵐", 167, "wind"], d2: "マキのスプレー嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["マキの策謀", "急所に当たりやすい（急所率30%）。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_14_NAMES = ["七神リン", "なながみりん", "ナナガミリン", "ブルーアーカイブのリン", "Rin Nanagami"];
export function b122_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "連邦生徒会の首席行政官", classId: "mage", elementId: "light", subElementId: "psycho", hp: 284, atk: 40, spd: 39, form: "humanoid", species: "barin", skin: "#ffe3d0", hair: "#23232e", primary: "#ffffff", secondary: "#37c8d9", accent: "#37c8d9", s1: ["リンの行政命令射撃", 288, "light"], d1: "リンの行政命令射撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["リンの統治嵐", 170, "psycho"], d2: "リンの統治嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["リンの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_15_NAMES = ["御稜ナグサ", "ごりょうなぐさ", "ゴリョウナグサ", "ナグサ", "なぐさ", "ブルーアーカイブのナグサ", "Nagusa Goryou"];
export function b122_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "百花繚乱の委員長", classId: "hero", elementId: "water", subElementId: "light", hp: 282, atk: 40, spd: 41, form: "humanoid", species: "banagusa", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#a8d8ea", secondary: "#ffffff", accent: "#37c8d9", s1: ["ナグサの調停射撃", 286, "water"], d1: "ナグサの調停射撃で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["ナグサの百花嵐", 169, "light"], d2: "ナグサの百花嵐で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["ナグサの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_16_NAMES = ["里浜ウミカ", "さとはまうみか", "サトハマウミカ", "ウミカ", "うみか", "ブルーアーカイブのウミカ", "Umika Satohama"];
export function b122_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お祭り運営委員会の給仕", classId: "priest", elementId: "water", subElementId: "lovely", hp: 264, atk: 37, spd: 42, form: "humanoid", species: "baumika", skin: "#ffe3d0", hair: "#c9c9d4", primary: "#2a4d9b", secondary: "#ffffff", accent: "#37c8d9", s1: ["ウミカのお祭り射撃", 270, "water"], d1: "ウミカのお祭り射撃で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ウミカのおもてなし回復", 0, "lovely"], d2: "味方全体のHPを40回復する。クールタイム2。", ab: ["ウミカの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_17_NAMES = ["白尾エリ", "しらおえり", "シラオエリ", "ブルーアーカイブのエリ", "Eri Shirao"];
export function b122_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オカルト研究会の魔女", classId: "mage", elementId: "dark", subElementId: "flame", hp: 262, atk: 38, spd: 40, form: "humanoid", species: "baeri", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#d92b3a", accent: "#37c8d9", s1: ["エリの魔導書射撃", 280, "dark"], d1: "エリの魔導書射撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["エリのオカルト嵐", 167, "flame"], d2: "エリのオカルト嵐で敵全体を遠距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["エリの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_18_NAMES = ["旗見エリカ", "はたみえりか", "ハタミエリカ", "ブルーアーカイブのエリカ", "Erika Hatami"];
export function b122_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キラキラ部のギャル", classId: "hero", elementId: "dark", subElementId: "lovely", hp: 272, atk: 39, spd: 44, form: "humanoid", species: "baerika", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#d92b3a", accent: "#37c8d9", s1: ["エリカのヒョウ柄射撃", 282, "dark"], d1: "エリカのヒョウ柄射撃で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["エリカのキラキラ嵐", 168, "lovely"], d2: "エリカのキラキラ嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["エリカの怒り", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B122_19_NAMES = ["天神山オトギ", "てんじんやまおとぎ", "テンジンヤマオトギ", "オトギ", "おとぎ", "ブルーアーカイブのオトギ", "Otogi Tenjinyama"];
export function b122_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "FOX小隊の狙撃手", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 274, atk: 40, spd: 45, form: "humanoid", species: "baotogi", skin: "#ffe3d0", hair: "#c9a294", primary: "#ffffff", secondary: "#d92b3a", accent: "#37c8d9", s1: ["オトギのFOX狙撃", 290, "wind"], d1: "オトギのFOX狙撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["オトギの通信嵐", 169, "dark"], d2: "オトギの通信嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["オトギの先手", "すばやさに関係なく先に行動する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const BATCH122_CARDS: [string[], (name: string) => GeneratedCard][] = [[B122_0_NAMES, b122_0Card], [B122_1_NAMES, b122_1Card], [B122_2_NAMES, b122_2Card], [B122_3_NAMES, b122_3Card], [B122_4_NAMES, b122_4Card], [B122_5_NAMES, b122_5Card], [B122_6_NAMES, b122_6Card], [B122_7_NAMES, b122_7Card], [B122_8_NAMES, b122_8Card], [B122_9_NAMES, b122_9Card], [B122_10_NAMES, b122_10Card], [B122_11_NAMES, b122_11Card], [B122_12_NAMES, b122_12Card], [B122_13_NAMES, b122_13Card], [B122_14_NAMES, b122_14Card], [B122_15_NAMES, b122_15Card], [B122_16_NAMES, b122_16Card], [B122_17_NAMES, b122_17Card], [B122_18_NAMES, b122_18Card], [B122_19_NAMES, b122_19Card]];
export function batch122Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH122_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ123: ブルーアーカイブ残り16枚（勇美カエデ〜桜井ミヨ）＋アークナイツ先頭4枚（ホシグマ〜サリア）。既追加は無視し繰り上げ。同名裸名（カエデ・カヤ・マコト・サツキ・サヤ・シュン・ルミ・フユ・エクシア・サリア）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み。全20枚絵あり。ギミック「ブルーアーカイブの共鳴」を全101枚に拡張し、アークナイツ新ギミック「ロドスの連携」を追加。
export const B123_0_NAMES = ["勇美カエデ", "いさみかえで", "イサミカエデ", "ブルーアーカイブのカエデ", "Kaede Isami"];
export function b123_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "修行部の巫女", classId: "priest", elementId: "flame", subElementId: "wind", hp: 272, atk: 38, spd: 44, form: "humanoid", species: "bakaede", skin: "#ffe3d0", hair: "#23232e", primary: "#d92b3a", secondary: "#ffffff", accent: "#f28cb5", s1: ["カエデの紅葉射撃", 278, "flame"], d1: "カエデの紅葉射撃で敵1体を近距離から打つ。20%の確率で相手を火傷状態にする。", s2: ["カエデの祭囃子嵐", 166, "wind"], d2: "カエデの祭囃子嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["カエデの元気", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_1_NAMES = ["中務キリノ", "なかつかさきりの", "ナカツカサキリノ", "キリノ", "きりの", "ブルーアーカイブのキリノ", "Kirino Nakatsukasa"];
export function b123_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生活安全局の熱血警官", classId: "hero", elementId: "light", subElementId: "metal", hp: 276, atk: 38, spd: 42, form: "humanoid", species: "bakirino", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#ffffff", secondary: "#2a4d9b", accent: "#37c8d9", s1: ["キリノの正義射撃", 274, "light"], d1: "キリノの正義射撃で敵1体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["キリノのスモーク嵐", 164, "metal"], d2: "キリノのスモーク嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["キリノの熱血", "HPが半分以下になると、与えるダメージが1.2倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_2_NAMES = ["由良木モモカ", "ゆらぎももか", "ユラギモモカ", "モモカ", "ももか", "ブルーアーカイブのモモカ", "Momoka Yuragi"];
export function b123_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "連邦生徒会の怠け者", classId: "mage", elementId: "lovely", subElementId: "dark", hp: 264, atk: 37, spd: 40, form: "humanoid", species: "bamomoka", skin: "#ffe3d0", hair: "#f28cb5", primary: "#ffffff", secondary: "#2a4d9b", accent: "#f28cb5", s1: ["モモカのポテチ射撃", 270, "lovely"], d1: "モモカのポテチ射撃で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["モモカのサボり嵐", 162, "dark"], d2: "モモカのサボり嵐で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["モモカの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_3_NAMES = ["岩櫃アユム", "いわびつあゆむ", "イワビツアユム", "アユム", "あゆむ", "ブルーアーカイブのアユム", "Ayumu Iwabitsu"];
export function b123_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "連邦生徒会の事務員", classId: "priest", elementId: "light", subElementId: "wind", hp: 270, atk: 37, spd: 38, form: "humanoid", species: "baayumu", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#2a4d9b", accent: "#37c8d9", s1: ["アユムの書類射撃", 272, "light"], d1: "アユムの書類射撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["アユムの黒翼嵐", 165, "wind"], d2: "アユムの黒翼嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["アユムの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_4_NAMES = ["不知火カヤ", "しらぬいかや", "シラヌイカヤ", "ブルーアーカイブのカヤ", "Kaya Shiranui"];
export function b123_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "連邦生徒会の野心家", classId: "mage", elementId: "dark", subElementId: "light", hp: 274, atk: 39, spd: 41, form: "humanoid", species: "bakaya", skin: "#ffe3d0", hair: "#f7c8d8", primary: "#ffffff", secondary: "#2a4d9b", accent: "#37c8d9", s1: ["カヤの権謀射撃", 282, "dark"], d1: "カヤの権謀射撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["カヤの粛清嵐", 167, "light"], d2: "カヤの粛清嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["カヤの策謀", "急所に当たりやすい（急所率30%）。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_5_NAMES = ["羽沼マコト", "はぬままこと", "ハヌママコト", "ブルーアーカイブのマコト", "Makoto Hanuma"];
export function b123_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "万魔殿の議長", classId: "hero", elementId: "dark", subElementId: "flame", hp: 284, atk: 40, spd: 39, form: "humanoid", species: "bamakoto", skin: "#ffe3d0", hair: "#c0c6d0", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["マコトの万魔殿射撃", 286, "dark"], d1: "マコトの万魔殿射撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["マコトの威圧嵐", 169, "flame"], d2: "マコトの威圧嵐で敵全体を近距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["マコトの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_6_NAMES = ["元宮チアキ", "もとみやちあき", "モトミヤチアキ", "チアキ", "ちあき", "ブルーアーカイブのチアキ", "Chiaki Motomiya"];
export function b123_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "万魔殿の情報屋", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 268, atk: 38, spd: 45, form: "humanoid", species: "bachiaki", skin: "#ffe3d0", hair: "#3a2a5e", primary: "#23232e", secondary: "#d92b3a", accent: "#e8862a", s1: ["チアキの盗撮射撃", 276, "dark"], d1: "チアキの盗撮射撃で敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["チアキのスキャンダル嵐", 166, "faker"], d2: "チアキのスキャンダル嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["チアキの先手", "すばやさに関係なく先に行動する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_7_NAMES = ["京極サツキ", "きょうごくさつき", "キョウゴクサツキ", "ブルーアーカイブのサツキ", "Satsuki Kyougoku"];
export function b123_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "万魔殿の社交家", classId: "mage", elementId: "lovely", subElementId: "dark", hp: 278, atk: 39, spd: 37, form: "humanoid", species: "basatsuki", skin: "#ffe3d0", hair: "#f7a8c4", primary: "#23232e", secondary: "#d92b3a", accent: "#f28cb5", s1: ["サツキの魅惑射撃", 280, "lovely"], d1: "サツキの魅惑射撃で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["サツキの夜会嵐", 168, "dark"], d2: "サツキの夜会嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["サツキの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_8_NAMES = ["竜華キサキ", "りゅうげきさき", "リュウゲキサキ", "キサキ", "きさき", "ブルーアーカイブのキサキ", "Kisaki Ryuuge"];
export function b123_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "玄龍門の門主", classId: "knight", elementId: "dark", subElementId: "dragon", hp: 288, atk: 40, spd: 36, form: "humanoid", species: "bakisaki", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#2a4d9b", accent: "#37c8d9", s1: ["キサキの玄龍射撃", 288, "dark"], d1: "キサキの玄龍射撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["キサキの龍気嵐", 170, "dragon"], d2: "キサキの龍気嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["キサキの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_9_NAMES = ["春原ココナ", "すのはらここな", "スノハラココナ", "ココナ", "ここな", "ブルーアーカイブのココナ", "Kokona Sunohara"];
export function b123_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "梅花園の小さな教官", classId: "hero", elementId: "wind", subElementId: "light", hp: 262, atk: 38, spd: 43, form: "humanoid", species: "bakokona", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#ffffff", accent: "#37c8d9", s1: ["ココナの教官射撃", 274, "wind"], d1: "ココナの教官射撃で敵1体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["ココナの梅花嵐", 163, "light"], d2: "ココナの梅花嵐で敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ココナの根性", "致命傷を受けてもHP1で一度だけ耐える。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_10_NAMES = ["薬子サヤ", "やくしさや", "ヤクシサヤ", "ブルーアーカイブのサヤ", "Saya Yakushi"];
export function b123_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "練丹術研究会の実験者", classId: "alchemist", elementId: "water", subElementId: "leaf", hp: 266, atk: 37, spd: 44, form: "humanoid", species: "basaya", skin: "#ffe3d0", hair: "#a8d8ea", primary: "#7fd8b8", secondary: "#ffffff", accent: "#37c8d9", s1: ["サヤの実験射撃", 272, "water"], d1: "サヤの実験射撃で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["サヤの薬品嵐", 165, "leaf"], d2: "サヤの薬品嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["サヤの悪戯", "攻撃が当たったとき、25%の確率で相手を毒状態にする。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_11_NAMES = ["春原シュン", "すのはらしゅん", "スノハラシュン", "ブルーアーカイブのシュン", "Shun Sunohara"];
export function b123_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "梅花園の園長", classId: "priest", elementId: "dark", subElementId: "lovely", hp: 282, atk: 39, spd: 35, form: "humanoid", species: "bashun", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#5e2a8a", accent: "#7fd8b8", s1: ["シュンの梅花射撃", 284, "dark"], d1: "シュンの梅花射撃で敵1体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", s2: ["シュンの包容嵐", 169, "lovely"], d2: "シュンの包容嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["シュンの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_12_NAMES = ["朱城ルミ", "あけしろるみ", "アケシロルミ", "ブルーアーカイブのルミ", "Rumi Akeshiro"];
export function b123_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "玄武商会の会長", classId: "hero", elementId: "flame", subElementId: "earth", hp: 276, atk: 39, spd: 40, form: "humanoid", species: "barumi", skin: "#ffe3d0", hair: "#c9a294", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ルミの商会射撃", 280, "flame"], d1: "ルミの商会射撃で敵1体を近距離から打つ。20%の確率で相手を火傷状態にする。", s2: ["ルミの金運嵐", 167, "earth"], d2: "ルミの金運嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ルミの絆", "味方全員が場にいる間、与えるダメージが1.2倍になる。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_13_NAMES = ["鹿山レイジョ", "かやまれいじょ", "カヤマレイジョ", "レイジョ", "れいじょ", "ブルーアーカイブのレイジョ", "Reijo Kayama"];
export function b123_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "玄武商会の護衛", classId: "fighter", elementId: "brave", subElementId: "flame", hp: 280, atk: 40, spd: 42, form: "humanoid", species: "bareijo", skin: "#ffe3d0", hair: "#a83a5e", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["レイジョの護衛射撃", 284, "brave"], d1: "レイジョの護衛射撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["レイジョの蹴撃嵐", 168, "flame"], d2: "レイジョの蹴撃嵐で敵全体を近距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["レイジョの巨躯", "受けるダメージが常に20%減る。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_14_NAMES = ["若狭フユ", "わかさふゆ", "ワカサフユ", "ブルーアーカイブのフユ", "Fuyu Wakasa"];
export function b123_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特殊交易部の商人", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 270, atk: 38, spd: 46, form: "humanoid", species: "bafuyu", skin: "#ffe3d0", hair: "#2e5e4e", primary: "#2e5e4e", secondary: "#ffffff", accent: "#f4c92f", s1: ["フユの交易射撃", 278, "wind"], d1: "フユの交易射撃で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["フユの闇市嵐", 166, "dark"], d2: "フユの闇市嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["フユの策謀", "急所に当たりやすい（急所率30%）。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_15_NAMES = ["桜井ミヨ", "さくらいみよ", "サクライミヨ", "ミヨ", "みよ", "ブルーアーカイブのミヨ", "Miyo Sakurai"];
export function b123_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特殊交易部の運び屋", classId: "ranger", elementId: "light", subElementId: "wind", hp: 268, atk: 37, spd: 41, form: "humanoid", species: "bamiyo", skin: "#ffe3d0", hair: "#c0c6d0", primary: "#2e5e4e", secondary: "#ffffff", accent: "#7fd8b8", s1: ["ミヨの配達射撃", 274, "light"], d1: "ミヨの配達射撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["ミヨの桜吹雪嵐", 164, "wind"], d2: "ミヨの桜吹雪嵐で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["ミヨの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ブルーアーカイブの共鳴：自分以外のブルーアーカイブの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const B123_16_NAMES = ["ホシグマ", "ほしぐま", "ホシグマ（アークナイツ）", "アークナイツのホシグマ", "Hoshiguma"];
export function b123_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "龍門近衛局の重装", classId: "knight", elementId: "metal", subElementId: "earth", hp: 296, atk: 40, spd: 34, form: "humanoid", species: "akhoshiguma", skin: "#ffe3d0", hair: "#1a7a6e", primary: "#23232e", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["ホシグマの般若盾撃", 290, "metal"], d1: "ホシグマの般若盾撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["ホシグマの鬼嵐", 171, "earth"], d2: "ホシグマの鬼嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ホシグマの巨躯", "受けるダメージが常に20%減る。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B123_17_NAMES = ["エクシア（アークナイツ）", "アークナイツのエクシア", "Exusiai"];
export function b123_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ペンギン急便の配達員", classId: "ranger", elementId: "light", subElementId: "thunder", hp: 268, atk: 39, spd: 48, form: "humanoid", species: "akexusiai", skin: "#ffe3d0", hair: "#d92b3a", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["エクシアの速射", 282, "light"], d1: "エクシアの速射で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["エクシアの弾幕嵐", 168, "thunder"], d2: "エクシアの弾幕嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["エクシアの先手", "すばやさに関係なく先に行動する。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B123_18_NAMES = ["イフリータ", "いふりーた", "イフリータ（アークナイツ）", "アークナイツのイフリータ", "Ifrit"];
export function b123_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ライン生命の術師", classId: "mage", elementId: "flame", subElementId: "dark", hp: 264, atk: 40, spd: 39, form: "humanoid", species: "akifrit", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#23232e", accent: "#e8862a", s1: ["イフリータの火炎放射", 292, "flame"], d1: "イフリータの火炎放射で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["イフリータの爆炎嵐", 172, "dark"], d2: "イフリータの爆炎嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["イフリータの怒り", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B123_19_NAMES = ["サリア（アークナイツ）", "アークナイツのサリア", "Saria (Arknights)"];
export function b123_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ライン生命の重装", classId: "knight", elementId: "earth", subElementId: "light", hp: 292, atk: 38, spd: 36, form: "humanoid", species: "aksaria", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#ffffff", secondary: "#23232e", accent: "#e8862a", s1: ["サリアの盾撃", 278, "earth"], d1: "サリアの盾撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["サリアのカルシウム回復", 110, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["サリアの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const BATCH123_CARDS: [string[], (name: string) => GeneratedCard][] = [[B123_0_NAMES, b123_0Card], [B123_1_NAMES, b123_1Card], [B123_2_NAMES, b123_2Card], [B123_3_NAMES, b123_3Card], [B123_4_NAMES, b123_4Card], [B123_5_NAMES, b123_5Card], [B123_6_NAMES, b123_6Card], [B123_7_NAMES, b123_7Card], [B123_8_NAMES, b123_8Card], [B123_9_NAMES, b123_9Card], [B123_10_NAMES, b123_10Card], [B123_11_NAMES, b123_11Card], [B123_12_NAMES, b123_12Card], [B123_13_NAMES, b123_13Card], [B123_14_NAMES, b123_14Card], [B123_15_NAMES, b123_15Card], [B123_16_NAMES, b123_16Card], [B123_17_NAMES, b123_17Card], [B123_18_NAMES, b123_18Card], [B123_19_NAMES, b123_19Card]];
export function batch123Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH123_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ124: アークナイツ残り16枚（シージ〜ロスモンティス）＋ワンダと巨像4枚（ワンダ〜ドルミン）。同名裸名（スルト・チェン・ブレイズ・ワンダ・モノ）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み。全20枚絵あり。ギミック「ロドスの連携」を全20枚に拡張し、ワンダと巨像新ギミック「巨像の絆」を追加。
export const B124_0_NAMES = ["シージ", "しーじ", "シージ（アークナイツ）", "アークナイツのシージ", "Siege"];
export function b124_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "グラスゴーのリーダー", classId: "hero", elementId: "metal", subElementId: "brave", hp: 288, atk: 40, spd: 38, form: "humanoid", species: "aksiege", skin: "#ffe3d0", hair: "#e8b64c", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["シージのハンマー粉砕", 290, "metal"], d1: "シージのハンマー粉砕で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["シージのグラスゴー旋風", 170, "brave"], d2: "シージのグラスゴー旋風で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["シージの巨躯", "受けるダメージが常に20%減る。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_1_NAMES = ["スルト（アークナイツ）", "アークナイツのスルト", "Surtr (Arknights)"];
export function b124_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レーヴァテインの担い手", classId: "mage", elementId: "flame", subElementId: "dark", hp: 270, atk: 42, spd: 36, form: "humanoid", species: "aksurtr", skin: "#ffe3d0", hair: "#d92b3a", primary: "#23232e", secondary: "#ffffff", accent: "#e8862a", s1: ["スルトのレーヴァテイン", 295, "flame"], d1: "スルトのレーヴァテインで敵1体を近距離から斬る。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["スルトの終末の炎嵐", 175, "dark"], d2: "スルトの終末の炎嵐で敵全体を遠距離から焼く。20%の確率で相手を火傷状態にする。", ab: ["スルトの怒り", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_2_NAMES = ["テンニンカ", "てんにんか", "テンニンカ（アークナイツ）", "アークナイツのテンニンカ", "Myrtle"];
export function b124_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロドスの旗手", classId: "priest", elementId: "light", subElementId: "lovely", hp: 260, atk: 36, spd: 40, form: "humanoid", species: "akmyrtle", skin: "#ffe3d0", hair: "#f2a0b5", primary: "#ffffff", secondary: "#2a4d9b", accent: "#37c8d9", s1: ["テンニンカの旗振り回復", 120, "lovely"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["テンニンカの応援旗嵐", 165, "light"], d2: "テンニンカの応援旗嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["テンニンカの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_3_NAMES = ["ムリナール", "むりなーる", "ムリナール（アークナイツ）", "アークナイツのムリナール", "Mlynar"];
export function b124_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ニアール家の騎士", classId: "knight", elementId: "light", subElementId: "metal", hp: 284, atk: 41, spd: 39, form: "humanoid", species: "akmlynar", skin: "#ffe3d0", hair: "#e8d8a0", primary: "#23232e", secondary: "#f4c92f", accent: "#f4c92f", s1: ["ムリナールの騎士剣", 288, "light"], d1: "ムリナールの騎士剣で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ムリナールの黄金旋風", 168, "metal"], d2: "ムリナールの黄金旋風で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["ムリナールの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_4_NAMES = ["オーキッド", "おーきっど", "オーキッド（アークナイツ）", "アークナイツのオーキッド", "Orchid"];
export function b124_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロドスの教官", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 262, atk: 38, spd: 41, form: "humanoid", species: "akorchid", skin: "#ffe3d0", hair: "#5e2a8a", primary: "#23232e", secondary: "#ffffff", accent: "#8a5ac8", s1: ["オーキッドの鞭撃", 280, "dark"], d1: "オーキッドの鞭撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["オーキッドの夢魔嵐", 167, "psycho"], d2: "オーキッドの夢魔嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["オーキッドの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_5_NAMES = ["アーミヤ", "あーみや", "アーミヤ（アークナイツ）", "アークナイツのアーミヤ", "Amiya"];
export function b124_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロドスのリーダー", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 268, atk: 40, spd: 42, form: "humanoid", species: "akamiya", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#26355e", secondary: "#37c8d9", accent: "#37c8d9", s1: ["アーミヤの精神爆発", 286, "psycho"], d1: "アーミヤの精神爆発で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["アーミヤの影嵐", 170, "dark"], d2: "アーミヤの影嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["アーミヤの急所", "勘でクリティカル率が30%になる。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_6_NAMES = ["ケルシー", "けるしー", "ケルシー（アークナイツ）", "アークナイツのケルシー", "Kal'tsit"];
export function b124_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロドスの医療責任者", classId: "priest", elementId: "earth", subElementId: "dark", hp: 280, atk: 39, spd: 37, form: "humanoid", species: "akkaltsit", skin: "#ffe3d0", hair: "#c9c9d4", primary: "#ffffff", secondary: "#2e7d4f", accent: "#2e7d4f", s1: ["ケルシーのMon3tr爪撃", 282, "dark"], d1: "ケルシーのMon3tr爪撃で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["ケルシーの医療回復", 115, "earth"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["ケルシーの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_7_NAMES = ["チェン（アークナイツ）", "アークナイツのチェン", "Ch'en"];
export function b124_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "龍門近衛局の警視", classId: "hero", elementId: "water", subElementId: "brave", hp: 276, atk: 41, spd: 44, form: "humanoid", species: "akchen", skin: "#ffe3d0", hair: "#26355e", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["チェンの赤霄抜刀", 290, "water"], d1: "チェンの赤霄抜刀で敵1体を近距離から斬る。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["チェンの龍門旋風", 169, "brave"], d2: "チェンの龍門旋風で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["チェンの先手", "すばやさに関係なく先に行動する。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_8_NAMES = ["テキサス", "てきさす", "テキサス（アークナイツ）", "アークナイツのテキサス", "Texas"];
export function b124_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ペンギン急便の配達員", classId: "assassin", elementId: "thunder", subElementId: "dark", hp: 266, atk: 40, spd: 47, form: "humanoid", species: "aktexas", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#e8862a", s1: ["テキサスの剣雨", 284, "thunder"], d1: "テキサスの剣雨で敵1体を近距離から斬る。20%の確率で相手を麻痺状態にする。", s2: ["テキサスの配達嵐", 168, "dark"], d2: "テキサスの配達嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["テキサスの急所", "勘でクリティカル率が30%になる。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_9_NAMES = ["ブレイズ（アークナイツ）", "アークナイツのブレイズ", "Blaze (Arknights)"];
export function b124_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロドスの精鋭オペレーター", classId: "hero", elementId: "flame", subElementId: "brave", hp: 282, atk: 41, spd: 40, form: "humanoid", species: "akblaze", skin: "#ffe3d0", hair: "#26355e", primary: "#ffffff", secondary: "#37c8d9", accent: "#37c8d9", s1: ["ブレイズのチェーンソー", 288, "flame"], d1: "ブレイズのチェーンソーで敵1体を近距離から斬る。20%の確率で相手を火傷状態にする。", s2: ["ブレイズの青炎嵐", 172, "brave"], d2: "ブレイズの青炎嵐で敵全体を近距離から打つ。20%の確率で相手を火傷状態にする。", ab: ["ブレイズの怒り", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_10_NAMES = ["スカジ", "すかじ", "スカジ（アークナイツ）", "アークナイツのスカジ", "Skadi"];
export function b124_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アビサルハンター", classId: "hero", elementId: "water", subElementId: "dark", hp: 290, atk: 42, spd: 35, form: "humanoid", species: "akskadi", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#d92b3a", accent: "#d92b3a", s1: ["スカジの大剣落とし", 295, "water"], d1: "スカジの大剣落としで敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["スカジの深海嵐", 170, "dark"], d2: "スカジの深海嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["スカジの巨躯", "受けるダメージが常に20%減る。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_11_NAMES = ["ラップランド", "らっぷらんど", "ラップランド（アークナイツ）", "アークナイツのラップランド", "Lappland"];
export function b124_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "孤高の狼", classId: "assassin", elementId: "dark", subElementId: "brave", hp: 272, atk: 41, spd: 45, form: "humanoid", species: "aklappland", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ラップランドの双剣", 286, "dark"], d1: "ラップランドの双剣で敵1体を近距離から斬る。20%の確率で相手を混乱状態にする。", s2: ["ラップランドの狼嵐", 169, "brave"], d2: "ラップランドの狼嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ラップランドの執念", "ダメージを受けるたび、こうげきが1段階アップする。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_12_NAMES = ["W（アークナイツ）", "アークナイツのW", "ダブリュー", "だぶりゅー", "W (Arknights)"];
export function b124_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サルカズの傭兵", classId: "assassin", elementId: "flame", subElementId: "dark", hp: 264, atk: 40, spd: 43, form: "humanoid", species: "akw", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#d92b3a", accent: "#d92b3a", s1: ["Wの爆破射撃", 288, "flame"], d1: "Wの爆破射撃で敵1体を遠距離から打つ。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["Wの地雷嵐", 175, "dark"], d2: "Wの地雷嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["Wの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_13_NAMES = ["アンジェリーナ", "あんじぇりーな", "アンジェリーナ（アークナイツ）", "アークナイツのアンジェリーナ", "Angelina"];
export function b124_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロドスのメッセンジャー", classId: "mage", elementId: "wind", subElementId: "psycho", hp: 260, atk: 38, spd: 42, form: "humanoid", species: "akangelina", skin: "#ffe3d0", hair: "#c9a294", primary: "#37c8d9", secondary: "#ffffff", accent: "#37c8d9", s1: ["アンジェリーナの重力杖", 278, "wind"], d1: "アンジェリーナの重力杖で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["アンジェリーナの反重力嵐", 166, "psycho"], d2: "アンジェリーナの反重力嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["アンジェリーナの応援", "場にいる間、味方全体のこうげきが1.15倍になる。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_14_NAMES = ["ドーベルマン", "どーべるまん", "ドーベルマン（アークナイツ）", "アークナイツのドーベルマン", "Dobermann"];
export function b124_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロドスの教官", classId: "knight", elementId: "brave", subElementId: "earth", hp: 278, atk: 39, spd: 38, form: "humanoid", species: "akdobermann", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#f4c92f", accent: "#f4c92f", s1: ["ドーベルマンの鞭撃", 282, "brave"], d1: "ドーベルマンの鞭撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["ドーベルマンの訓練嵐", 168, "earth"], d2: "ドーベルマンの訓練嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ドーベルマンの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_15_NAMES = ["ロスモンティス", "ろすもんてぃす", "ロスモンティス（アークナイツ）", "アークナイツのロスモンティス", "Rosmontis"];
export function b124_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロドスの精鋭オペレーター", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 262, atk: 41, spd: 39, form: "humanoid", species: "akrosmontis", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#ffffff", secondary: "#37c8d9", accent: "#37c8d9", s1: ["ロスモンティスの浮遊兵器", 292, "psycho"], d1: "ロスモンティスの浮遊兵器で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["ロスモンティスの念力嵐", 173, "metal"], d2: "ロスモンティスの念力嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["ロスモンティスの急所", "勘でクリティカル率が30%になる。ロドスの連携：自分以外のアークナイツの味方が場にいるほど、与えるダメージが1体につき8%上がる。"] });
}
export const B124_16_NAMES = ["ワンダ（ワンダと巨像）", "ワンダと巨像のワンダ", "Wander"];
export function b124_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巨像を倒す少年", classId: "hero", elementId: "light", subElementId: "brave", hp: 270, atk: 39, spd: 44, form: "humanoid", species: "scwander", skin: "#ffe3d0", hair: "#5a4028", primary: "#8a6a4a", secondary: "#d8c9a0", accent: "#37c8d9", s1: ["ワンダの古代剣", 285, "light"], d1: "ワンダの古代剣で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。", s2: ["ワンダの弓射撃", 235, "brave"], d2: "ワンダの弓射撃で敵1体を遠距離から射る。20%の確率で相手をすくみ状態にする。", ab: ["ワンダの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。巨像の絆：自分以外のワンダと巨像の味方が場にいるほど、与えるダメージが1体につき10%上がる。"] });
}
export const B124_17_NAMES = ["モノ（ワンダと巨像）", "ワンダと巨像のモノ", "Mono (Shadow of the Colossus)"];
export function b124_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眠り続ける少女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 258, atk: 36, spd: 34, form: "humanoid", species: "scmono", skin: "#ffe3d0", hair: "#23232e", primary: "#ffffff", secondary: "#d8c9a0", accent: "#ffffff", s1: ["モノの祈り回復", 125, "lovely"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["モノの眠りの光", 160, "light"], d2: "モノの眠りの光で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["モノの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。巨像の絆：自分以外のワンダと巨像の味方が場にいるほど、与えるダメージが1体につき10%上がる。"] });
}
export const B124_18_NAMES = ["アグロ", "あぐろ", "アグロ（ワンダと巨像）", "ワンダと巨像のアグロ", "Agro"];
export function b124_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忠実な黒馬", classId: "monster", elementId: "wind", subElementId: "earth", hp: 280, atk: 38, spd: 48, form: "beast", species: "scagro", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#8a6a4a", s1: ["アグロの突進", 280, "wind"], d1: "アグロの突進で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["アグロの疾走嵐", 168, "earth"], d2: "アグロの疾走嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["アグロの先手", "すばやさに関係なく先に行動する。巨像の絆：自分以外のワンダと巨像の味方が場にいるほど、与えるダメージが1体につき10%上がる。"] });
}
export const B124_19_NAMES = ["ドルミン", "どるみん", "ドルミン（ワンダと巨像）", "ワンダと巨像のドルミン", "Dormin"];
export function b124_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "禁断の地の存在", classId: "monster", elementId: "dark", subElementId: "horror", hp: 296, atk: 42, spd: 30, form: "golem", species: "scdormin", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#5e2a8a", accent: "#ffffff", s1: ["ドルミンの影爪", 295, "dark"], d1: "ドルミンの影爪で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ドルミンの闇嵐", 178, "horror"], d2: "ドルミンの闇嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ドルミンの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。巨像の絆：自分以外のワンダと巨像の味方が場にいるほど、与えるダメージが1体につき10%上がる。"] });
}
export const BATCH124_CARDS: [string[], (name: string) => GeneratedCard][] = [[B124_0_NAMES, b124_0Card], [B124_1_NAMES, b124_1Card], [B124_2_NAMES, b124_2Card], [B124_3_NAMES, b124_3Card], [B124_4_NAMES, b124_4Card], [B124_5_NAMES, b124_5Card], [B124_6_NAMES, b124_6Card], [B124_7_NAMES, b124_7Card], [B124_8_NAMES, b124_8Card], [B124_9_NAMES, b124_9Card], [B124_10_NAMES, b124_10Card], [B124_11_NAMES, b124_11Card], [B124_12_NAMES, b124_12Card], [B124_13_NAMES, b124_13Card], [B124_14_NAMES, b124_14Card], [B124_15_NAMES, b124_15Card], [B124_16_NAMES, b124_16Card], [B124_17_NAMES, b124_17Card], [B124_18_NAMES, b124_18Card], [B124_19_NAMES, b124_19Card]];
export function batch124Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH124_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ125（最終）: ワンダと巨像残り1枚（エモン）。裸名エモンは他作品と衝突なし。ふりがな・フリガナでも召喚可。画像検索で参考（白い木彫りの仮面・青灰色フードローブ・幾何学模様の前掛け・灰色の髭）を確認し生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髭・仮面を照合済み。ギミック「巨像の絆」をエモンにも拡張。
export const B125_0_NAMES = ["エモン", "えもん", "エモン（ワンダと巨像）", "ワンダと巨像のエモン", "Lord Emon", "Emon"];
export function b125_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "禁断の地の長老", classId: "priest", elementId: "light", subElementId: "earth", hp: 276, atk: 39, spd: 33, form: "humanoid", species: "scemon", skin: "#ffe3d0", hair: "#c9c9d4", primary: "#5a6a72", secondary: "#8a6a4a", accent: "#ffffff", s1: ["エモンの封印の祈り", 282, "light"], d1: "エモンの封印の祈りで敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["エモンの掟の光嵐", 168, "earth"], d2: "エモンの掟の光嵐で敵全体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["エモンの掟", "場にいる間、敵全体の与えるダメージが0.9倍になる。巨像の絆：自分以外のワンダと巨像の味方が場にいるほど、与えるダメージが1体につき10%上がる。"] });
}
export const BATCH125_CARDS: [string[], (name: string) => GeneratedCard][] = [[B125_0_NAMES, b125_0Card]];
export function batch125Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH125_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ126: 青の祓魔師20枚（奥村燐〜神木玉雲。ルシファーはルシフェルと同一人物のため重複として無視し繰り上げ）。同名裸名（クロ・ルシフェル・サタン・アーサー）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み（出雲はまろ眉で作り直し、イゴールは眼帯の左右を反転修正）。藤本獅郎のみ絵未生成。青の祓魔師新ギミック「青の炎の共鳴」を追加。
export const B126_0_NAMES = ["奥村燐", "おくむらりん", "奥村燐（青の祓魔師）", "青の祓魔師の奥村燐", "Rin Okumura"];
export function b126_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サタンの息子", classId: "hero", elementId: "flame", subElementId: "dark", hp: 288, atk: 42, spd: 40, form: "humanoid", species: "aoexrin", skin: "#ffe3d0", hair: "#1a2340", primary: "#23232e", secondary: "#ffffff", accent: "#37c8d9", s1: ["燐の倶利伽羅", 295, "flame"], d1: "燐の倶利伽羅で敵1体を近距離から斬る。20%の確率で相手を火傷状態にする。クールタイム1。", s2: ["燐の青い炎嵐", 170, "dark"], d2: "燐の青い炎嵐で敵全体を遠距離から焼く。20%の確率で相手を恐怖状態にする。", ab: ["燐の怒り", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_1_NAMES = ["奥村雪男", "おくむらゆきお", "奥村雪男（青の祓魔師）", "青の祓魔師の奥村雪男", "Yukio Okumura"];
export function b126_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才祓魔師", classId: "knight", elementId: "metal", subElementId: "light", hp: 268, atk: 40, spd: 42, form: "humanoid", species: "aoexyukio", skin: "#ffe3d0", hair: "#5a4028", primary: "#23232e", secondary: "#ffffff", accent: "#37c8d9", s1: ["雪男の二丁拳銃", 282, "metal"], d1: "雪男の二丁拳銃で敵1体を遠距離から撃つ。20%の確率で相手を封印状態にする。", s2: ["雪男の聖弾嵐", 165, "light"], d2: "雪男の聖弾嵐で敵全体を遠距離から撃つ。20%の確率で相手を混乱状態にする。", ab: ["雪男の急所", "勘でクリティカル率が30%になる。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_2_NAMES = ["杜山しえみ", "もりやましえみ", "杜山しえみ（青の祓魔師）", "青の祓魔師の杜山しえみ", "Shiemi Moriyama"];
export function b126_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "庭園の少女", classId: "priest", elementId: "earth", subElementId: "lovely", hp: 256, atk: 35, spd: 36, form: "humanoid", species: "aoexshiemi", skin: "#ffe3d0", hair: "#e8d8a0", primary: "#26355e", secondary: "#ffffff", accent: "#f2a0b5", s1: ["しえみの庭園回復", 125, "lovely"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["しえみの蔓嵐", 160, "earth"], d2: "しえみの蔓嵐で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["しえみの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_3_NAMES = ["勝呂竜士", "すぐろりゅうじ", "勝呂竜士（青の祓魔師）", "青の祓魔師の勝呂竜士", "Ryuji Suguro"];
export function b126_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "明陀の跡取り", classId: "hero", elementId: "brave", subElementId: "flame", hp: 290, atk: 41, spd: 34, form: "humanoid", species: "aoexsuguro", skin: "#ffe3d0", hair: "#5a4028", primary: "#23232e", secondary: "#ffffff", accent: "#e8b64c", s1: ["勝呂の詠唱拳", 288, "brave"], d1: "勝呂の詠唱拳で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["勝呂の火界嵐", 172, "flame"], d2: "勝呂の火界嵐で敵全体を近距離から焼く。20%の確率で相手を火傷状態にする。", ab: ["勝呂の巨躯", "受けるダメージが常に20%減る。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_4_NAMES = ["志摩廉造", "しまれんぞう", "志摩廉造（青の祓魔師）", "青の祓魔師の志摩廉造", "Renzo Shima"];
export function b126_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "飄々たるスパイ", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 264, atk: 38, spd: 45, form: "humanoid", species: "aoexshima", skin: "#ffe3d0", hair: "#e88aa0", primary: "#23232e", secondary: "#ffffff", accent: "#e88aa0", s1: ["志摩のキリク撃", 278, "wind"], d1: "志摩のキリク撃で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["志摩の黒炎弾", 235, "dark"], d2: "志摩の黒炎弾で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["志摩の悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_5_NAMES = ["三輪子猫丸", "みわこねこまる", "三輪子猫丸（青の祓魔師）", "青の祓魔師の三輪子猫丸", "Konekomaru Miwa"];
export function b126_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "詠唱の秀才", classId: "priest", elementId: "light", subElementId: "earth", hp: 258, atk: 36, spd: 38, form: "humanoid", species: "aoexkonekomaru", skin: "#ffe3d0", hair: "#c9c9d4", primary: "#23232e", secondary: "#ffffff", accent: "#37c8d9", s1: ["子猫丸の経文嵐", 166, "light"], d1: "子猫丸の経文嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["子猫丸の祈り回復", 115, "earth"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["子猫丸の応援", "場にいる間、味方全体のこうげきが1.15倍になる。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_6_NAMES = ["神木出雲", "かみきいずも", "神木出雲（青の祓魔師）", "青の祓魔師の神木出雲", "Izumo Kamiki"];
export function b126_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巫女の血統", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 262, atk: 39, spd: 41, form: "humanoid", species: "aoexizumo", skin: "#ffe3d0", hair: "#3a2a5e", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["出雲の白狐撃", 284, "psycho"], d1: "出雲の白狐撃で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["出雲の狐火嵐", 168, "wind"], d2: "出雲の狐火嵐で敵全体を遠距離から焼く。20%の確率で相手を恐怖状態にする。", ab: ["出雲の先手", "すばやさに関係なく先に行動する。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_7_NAMES = ["クロ（青の祓魔師）", "青の祓魔師のクロ", "Kuro (Blue Exorcist)"];
export function b126_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "二尾の猫又", classId: "monster", elementId: "dark", subElementId: "flame", hp: 270, atk: 40, spd: 48, form: "beast", species: "aoexkuro", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#37c8d9", s1: ["クロの青炎爪", 286, "dark"], d1: "クロの青炎爪で敵1体を近距離から引っかく。20%の確率で相手を火傷状態にする。", s2: ["クロの猫又嵐", 170, "flame"], d2: "クロの猫又嵐で敵全体を近距離から焼く。20%の確率で相手を混乱状態にする。", ab: ["クロの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_8_NAMES = ["メフィスト・フェレス", "メフィストフェレス", "めふぃすと・ふぇれす", "めふぃすとふぇれす", "メフィスト・フェレス（青の祓魔師）", "青の祓魔師のメフィスト・フェレス", "Mephisto Pheles"];
export function b126_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "時間の悪魔", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 292, atk: 42, spd: 39, form: "humanoid", species: "aoexmephisto", skin: "#ffe3d0", hair: "#3a3a8a", primary: "#ffffff", secondary: "#8a5ac8", accent: "#f4c92f", s1: ["メフィストの時間停止", 294, "dark"], d1: "メフィストの時間停止で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。クールタイム1。", s2: ["メフィストの虚無嵐", 175, "psycho"], d2: "メフィストの虚無嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["メフィストの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_9_NAMES = ["藤本獅郎", "ふじもとしろう", "藤本獅郎（青の祓魔師）", "青の祓魔師の藤本獅郎", "Shiro Fujimoto"];
export function b126_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の祓魔師", classId: "priest", elementId: "light", subElementId: "brave", hp: 284, atk: 41, spd: 36, form: "humanoid", species: "aoexshiro", skin: "#ffe3d0", hair: "#c9c9d4", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["藤本の散弾撃", 290, "light"], d1: "藤本の散弾撃で敵1体を近距離から撃つ。20%の確率で相手を恐怖状態にする。", s2: ["藤本の聖句嵐", 168, "brave"], d2: "藤本の聖句嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["藤本の癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_10_NAMES = ["霧隠シュラ", "きりがくれしゅら", "霧隠シュラ（青の祓魔師）", "青の祓魔師の霧隠シュラ", "Shura Kirigakure"];
export function b126_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蛇の剣士", classId: "hero", elementId: "flame", subElementId: "brave", hp: 276, atk: 42, spd: 44, form: "humanoid", species: "aoexshura", skin: "#ffe3d0", hair: "#e85a7a", primary: "#23232e", secondary: "#d92b3a", accent: "#e85a7a", s1: ["シュラの魔剣斬", 292, "flame"], d1: "シュラの魔剣斬で敵1体を近距離から斬る。20%の確率で相手を火傷状態にする。", s2: ["シュラの蛇嵐", 173, "brave"], d2: "シュラの蛇嵐で敵全体を近距離から斬る。20%の確率で相手をすくみ状態にする。", ab: ["シュラの執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_11_NAMES = ["アーサー・オーギュスト・エンジェル", "アーサーオーギュストエンジェル", "あーさー・おーぎゅすと・えんじぇる", "あーさーおーぎゅすとえんじぇる", "アーサー・オーギュスト・エンジェル（青の祓魔師）", "青の祓魔師のアーサー・オーギュスト・エンジェル", "Arthur Auguste Angel"];
export function b126_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "聖騎士", classId: "knight", elementId: "light", subElementId: "metal", hp: 286, atk: 42, spd: 40, form: "humanoid", species: "aoexarthur", skin: "#ffe3d0", hair: "#e8d8a0", primary: "#ffffff", secondary: "#f4c92f", accent: "#37c8d9", s1: ["アーサーのカリバーン", 294, "light"], d1: "アーサーのカリバーンで敵1体を近距離から斬る。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["アーサーの聖光嵐", 170, "metal"], d2: "アーサーの聖光嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["アーサーの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_12_NAMES = ["ルシフェル（青の祓魔師）", "青の祓魔師のルシフェル", "ルシファー（青の祓魔師）", "青の祓魔師のルシファー", "Lucifer (Blue Exorcist)"];
export function b126_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "光の王", classId: "mage", elementId: "light", subElementId: "dark", hp: 296, atk: 43, spd: 37, form: "humanoid", species: "aoexlucifer", skin: "#ffe3d0", hair: "#e8d8a0", primary: "#2a6a7a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ルシフェルの光輝撃", 296, "light"], d1: "ルシフェルの光輝撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ルシフェルの堕天嵐", 178, "dark"], d2: "ルシフェルの堕天嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ルシフェルの吸収", "与えたダメージの25%を吸収して回復する。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_13_NAMES = ["サタン（青の祓魔師）", "青の祓魔師のサタン", "Satan (Blue Exorcist)"];
export function b126_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "虚無界の神", classId: "monster", elementId: "flame", subElementId: "dark", hp: 298, atk: 43, spd: 35, form: "humanoid", species: "aoexsatan", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#37c8d9", accent: "#37c8d9", s1: ["サタンの青い業火", 180, "flame"], d1: "サタンの青い業火で敵全体を遠距離から焼く。20%の確率で相手を火傷状態にする。", s2: ["サタンの虚無爪", 297, "dark"], d2: "サタンの虚無爪で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", ab: ["サタンの巨躯", "受けるダメージが常に20%減る。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_14_NAMES = ["アマイモン", "あまいもん", "アマイモン（青の祓魔師）", "青の祓魔師のアマイモン", "Amaimon"];
export function b126_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地の王", classId: "monster", elementId: "earth", subElementId: "dark", hp: 280, atk: 41, spd: 43, form: "humanoid", species: "aoexamaimon", skin: "#ffe3d0", hair: "#2e7d4f", primary: "#7a2a3a", secondary: "#f4c92f", accent: "#2e7d4f", s1: ["アマイモンの地爪", 288, "earth"], d1: "アマイモンの地爪で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["アマイモンの蟲嵐", 172, "dark"], d2: "アマイモンの蟲嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["アマイモンの悪戯", "攻撃が当たったとき、25%の確率で相手を毒状態にする。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_15_NAMES = ["イゴール・ネイガウス", "イゴールネイガウス", "いごーる・ねいがうす", "いごーるねいがうす", "イゴール・ネイガウス（青の祓魔師）", "青の祓魔師のイゴール・ネイガウス", "Igor Neigaus"];
export function b126_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眼帯の研究者", classId: "mage", elementId: "metal", subElementId: "dark", hp: 272, atk: 40, spd: 38, form: "humanoid", species: "aoexigor", skin: "#ffe3d0", hair: "#5a4028", primary: "#23232e", secondary: "#ffffff", accent: "#8a5ac8", s1: ["イゴールの実験弾", 284, "metal"], d1: "イゴールの実験弾で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["イゴールの毒霧嵐", 168, "dark"], d2: "イゴールの毒霧嵐で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["イゴールの策謀", "勘でクリティカル率が30%になる。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_16_NAMES = ["宝生蝮", "ほうじょうまむし", "宝生蝮（青の祓魔師）", "青の祓魔師の宝生蝮", "Mamushi Hojo"];
export function b126_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蛇の巫女", classId: "hero", elementId: "dark", subElementId: "earth", hp: 274, atk: 41, spd: 40, form: "humanoid", species: "aoexmamushi", skin: "#ffe3d0", hair: "#23232e", primary: "#26355e", secondary: "#f4c92f", accent: "#37c8d9", s1: ["蝮の蛇腕撃", 287, "dark"], d1: "蝮の蛇腕撃で敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["蝮の毒蛇嵐", 170, "earth"], d2: "蝮の毒蛇嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["蝮の執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_17_NAMES = ["宝生蟒", "ほうじょううわばみ", "宝生蟒（青の祓魔師）", "青の祓魔師の宝生蟒", "Uwabami Hojo"];
export function b126_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宝生家の家長", classId: "priest", elementId: "earth", subElementId: "brave", hp: 292, atk: 40, spd: 32, form: "humanoid", species: "aoexuwabami", skin: "#ffe3d0", hair: "#3a3a3a", primary: "#26355e", secondary: "#f4c92f", accent: "#f4c92f", s1: ["蟒の僧正拳", 290, "earth"], d1: "蟒の僧正拳で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["蟒の明陀嵐", 169, "brave"], d2: "蟒の明陀嵐で敵全体を近距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["蟒の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_18_NAMES = ["宝生錦", "ほうじょうにしき", "宝生錦（青の祓魔師）", "青の祓魔師の宝生錦", "Nishiki Hojo"];
export function b126_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鋭眼の次女", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 266, atk: 39, spd: 42, form: "humanoid", species: "aoexnishiki", skin: "#ffe3d0", hair: "#23232e", primary: "#26355e", secondary: "#f4c92f", accent: "#37c8d9", s1: ["錦の蛇眼撃", 280, "dark"], d1: "錦の蛇眼撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["錦の毒牙嵐", 167, "wind"], d2: "錦の毒牙嵐で敵全体を近距離から打つ。20%の確率で相手を毒状態にする。", ab: ["錦の先手", "すばやさに関係なく先に行動する。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B126_19_NAMES = ["神木玉雲", "かみきたまも", "神木玉雲（青の祓魔師）", "青の祓魔師の神木玉雲", "Tamamo Kamiki"];
export function b126_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神降ろしの巫女", classId: "priest", elementId: "light", subElementId: "psycho", hp: 278, atk: 41, spd: 38, form: "humanoid", species: "aoextamamo", skin: "#ffe3d0", hair: "#23232e", primary: "#ffffff", secondary: "#d92b3a", accent: "#d92b3a", s1: ["玉雲の狐神嵐", 174, "light"], d1: "玉雲の狐神嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["玉雲の神楽回復", 120, "psycho"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["玉雲の癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH126_CARDS: [string[], (name: string) => GeneratedCard][] = [[B126_0_NAMES, b126_0Card], [B126_1_NAMES, b126_1Card], [B126_2_NAMES, b126_2Card], [B126_3_NAMES, b126_3Card], [B126_4_NAMES, b126_4Card], [B126_5_NAMES, b126_5Card], [B126_6_NAMES, b126_6Card], [B126_7_NAMES, b126_7Card], [B126_8_NAMES, b126_8Card], [B126_9_NAMES, b126_9Card], [B126_10_NAMES, b126_10Card], [B126_11_NAMES, b126_11Card], [B126_12_NAMES, b126_12Card], [B126_13_NAMES, b126_13Card], [B126_14_NAMES, b126_14Card], [B126_15_NAMES, b126_15Card], [B126_16_NAMES, b126_16Card], [B126_17_NAMES, b126_17Card], [B126_18_NAMES, b126_18Card], [B126_19_NAMES, b126_19Card]];
export function batch126Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH126_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ127: 青の祓魔師残り10（志摩柔造〜エギン家の関係者。蝮・志摩廉造は追加済み、ライトニングとルーイン・ライトは同一人物のため重複として無視し繰り上げ）＋魔法使いの嫁10（羽鳥チセ〜ミハイル・レンフレッド。レンフレッドはミハイル・レンフレッドと同一人物）。同名裸名（ライトニング・ステラ・アリス・チセ・ユーリ）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み（ライトニングは顔が見えるよう、カルタフィルスは縦長に作り直し）。全20枚絵あり。青の祓魔師ギミック「青の炎の共鳴」を拡張し、魔法使いの嫁新ギミック「隣人の祝福」を追加。
export const B127_0_NAMES = ["志摩柔造", "しまじゅうぞう", "柔造", "じゅうぞう", "志摩柔造（青の祓魔師）", "青の祓魔師の志摩柔造", "Juzo Shima"];
export function b127_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "志摩家長男", classId: "hero", elementId: "brave", subElementId: "earth", hp: 282, atk: 41, spd: 38, form: "humanoid", species: "aoexjuzo", skin: "#ffe3d0", hair: "#5a4028", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["柔造の明陀拳", 288, "brave"], d1: "柔造の明陀拳で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["柔造の詠唱嵐", 168, "earth"], d2: "柔造の詠唱嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["柔造の長男の意地", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_1_NAMES = ["志摩金造", "しまきんぞう", "金造", "きんぞう", "志摩金造（青の祓魔師）", "青の祓魔師の志摩金造", "Kinzo Shima"];
export function b127_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "金髪の次男", classId: "fighter", elementId: "flame", subElementId: "wind", hp: 268, atk: 40, spd: 44, form: "humanoid", species: "aoexkinzo", skin: "#ffe3d0", hair: "#e8c85a", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["金造の火炎蹴り", 280, "flame"], d1: "金造の火炎蹴りで敵1体を近距離から蹴る。20%の確率で相手を火傷状態にする。", s2: ["金造の疾風嵐", 166, "wind"], d2: "金造の疾風嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["金造の先手", "すばやさに関係なく先に行動する。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_2_NAMES = ["志摩八百造", "しまやおぞう", "八百造", "やおぞう", "志摩八百造（青の祓魔師）", "青の祓魔師の志摩八百造", "Yaozo Shima"];
export function b127_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不浄王の傷跡", classId: "priest", elementId: "earth", subElementId: "dark", hp: 286, atk: 40, spd: 33, form: "humanoid", species: "aoexyaozo", skin: "#ffe3d0", hair: "#5a4028", primary: "#7ab8d9", secondary: "#ffffff", accent: "#d92b3a", s1: ["八百造の封印経", 172, "earth"], d1: "八百造の封印経で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["八百造の祈り回復", 118, "dark"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["八百造の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_3_NAMES = ["志摩剛造", "しまごうぞう", "剛造", "ごうぞう", "志摩剛造（青の祓魔師）", "青の祓魔師の志摩剛造", "Gozo Shima"];
export function b127_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眼鏡の三男", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 264, atk: 39, spd: 42, form: "humanoid", species: "aoexgozo", skin: "#ffe3d0", hair: "#2a7a8a", primary: "#23232e", secondary: "#ffffff", accent: "#37c8d9", s1: ["剛造の念弾", 282, "psycho"], d1: "剛造の念弾で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["剛造の旋風嵐", 167, "wind"], d2: "剛造の旋風嵐で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["剛造の策謀", "勘でクリティカル率が30%になる。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_4_NAMES = ["ライトニング（青の祓魔師）", "青の祓魔師のライトニング", "ルーイン・ライト", "ルーインライト", "るーいん・らいと", "るーいんらいと", "ルーイン・ライト（青の祓魔師）", "青の祓魔師のルーイン・ライト", "Lewin Light", "Lightning (Blue Exorcist)"];
export function b127_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才祓魔師", classId: "mage", elementId: "thunder", subElementId: "wind", hp: 284, atk: 43, spd: 46, form: "humanoid", species: "aoexlightning", skin: "#ffe3d0", hair: "#1a3a3a", primary: "#e8e0c8", secondary: "#37c8d9", accent: "#f4c92f", s1: ["ライトニングの雷撃", 296, "thunder"], d1: "ライトニングの雷撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["ライトニングの嵐", 176, "wind"], d2: "ライトニングの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ライトニングの悪戯", "攻撃が当たったとき、25%の確率で相手を麻痺状態にする。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_5_NAMES = ["オセオラ・レッドアーム", "オセオラレッドアーム", "おせおら・れっどあーむ", "おせおられっどあーむ", "オセオラ", "オセオラ・レッドアーム（青の祓魔師）", "青の祓魔師のオセオラ・レッドアーム", "Osceola Redarm"];
export function b127_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤い腕の祓魔師", classId: "hero", elementId: "earth", subElementId: "flame", hp: 292, atk: 42, spd: 34, form: "humanoid", species: "aoexosceola", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#8a4a3a", accent: "#d92b3a", s1: ["オセオラの大地拳", 292, "earth"], d1: "オセオラの大地拳で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["オセオラの炎嵐", 170, "flame"], d2: "オセオラの炎嵐で敵全体を近距離から焼く。20%の確率で相手を火傷状態にする。", ab: ["オセオラの巨躯", "受けるダメージが常に20%減る。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_6_NAMES = ["リック・リン", "リックリン", "りっく・りん", "りっくりん", "リック・リン（青の祓魔師）", "青の祓魔師のリック・リン", "Rick Lincoln"];
export function b127_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ライトニングの弟子", classId: "knight", elementId: "metal", subElementId: "thunder", hp: 266, atk: 39, spd: 43, form: "humanoid", species: "aoexrick", skin: "#ffe3d0", hair: "#b84a2a", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["リックの速射", 284, "metal"], d1: "リックの速射で敵1体を遠距離から撃つ。20%の確率で相手を封印状態にする。", s2: ["リックの雷弾嵐", 167, "thunder"], d2: "リックの雷弾嵐で敵全体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", ab: ["リックの応援", "場にいる間、味方全体のこうげきが1.15倍になる。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_7_NAMES = ["藤堂三郎太", "とうどうさぶろうた", "藤堂三郎太（青の祓魔師）", "青の祓魔師の藤堂三郎太", "Saburota Todo"];
export function b127_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不浄王に魅入られし者", classId: "mage", elementId: "dark", subElementId: "earth", hp: 274, atk: 41, spd: 37, form: "humanoid", species: "aoextodo", skin: "#ffe3d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#8a5ac8", s1: ["藤堂の瘴気弾", 290, "dark"], d1: "藤堂の瘴気弾で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["藤堂の腐敗嵐", 172, "earth"], d2: "藤堂の腐敗嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["藤堂の吸収", "与えたダメージの25%を吸収して回復する。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_8_NAMES = ["ユーリ・エギン", "ユーリエギン", "ゆーり・えぎん", "ゆーりえぎん", "ユーリ・エギン（青の祓魔師）", "青の祓魔師のユーリ・エギン", "Yuri Egin"];
export function b127_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪魔と心を通わせた少女", classId: "priest", elementId: "light", subElementId: "flame", hp: 262, atk: 38, spd: 40, form: "humanoid", species: "aoexyuri", skin: "#ffe3d0", hair: "#23232e", primary: "#8a8a9a", secondary: "#ffffff", accent: "#37c8d9", s1: ["ユーリの青い祈り", 168, "light"], d1: "ユーリの青い祈りで敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ユーリの癒し回復", 122, "flame"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["ユーリの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_9_NAMES = ["エギン家の関係者", "えぎんけのかんけいしゃ", "エギン家関係者", "えぎんけかんけいしゃ", "エギン家の関係者（青の祓魔師）", "青の祓魔師のエギン家の関係者"];
export function b127_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バチカンの名家", classId: "priest", elementId: "light", subElementId: "metal", hp: 270, atk: 39, spd: 35, form: "humanoid", species: "aoexegin", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["エギン家の裁き", 286, "light"], d1: "エギン家の裁きで敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["エギン家の号令嵐", 166, "metal"], d2: "エギン家の号令嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["エギン家の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。青の炎の共鳴：自分以外の青の祓魔師の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_10_NAMES = ["羽鳥チセ", "はとりちせ", "羽鳥チセ（魔法使いの嫁）", "魔法使いの嫁の羽鳥チセ", "Chise Hatori"];
export function b127_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜の愛し仔", classId: "mage", elementId: "dark", subElementId: "earth", hp: 264, atk: 40, spd: 39, form: "humanoid", species: "mhychise", skin: "#ffe3d0", hair: "#d92b3a", primary: "#b82a3a", secondary: "#ffffff", accent: "#2e7d4f", s1: ["チセの影縫い", 288, "dark"], d1: "チセの影縫いで敵1体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["チセの茨嵐", 170, "earth"], d2: "チセの茨嵐で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["チセの執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_11_NAMES = ["エリアス・エインズワース", "エリアスエインズワース", "えりあす・えいんずわーす", "えりあすえいんずわーす", "エリアス", "エリアス・エインズワース（魔法使いの嫁）", "魔法使いの嫁のエリアス・エインズワース", "Elias Ainsworth"];
export function b127_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "茨の魔法使い", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 294, atk: 43, spd: 36, form: "humanoid", species: "mhyelias", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#1a1a22", secondary: "#8a2a3a", accent: "#f4c92f", s1: ["エリアスの茨撃", 296, "dark"], d1: "エリアスの茨撃で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["エリアスの影嵐", 176, "psycho"], d2: "エリアスの影嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["エリアスの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_12_NAMES = ["ルツ", "るつ", "ルツ（魔法使いの嫁）", "魔法使いの嫁のルツ", "Ruth"];
export function b127_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒妖犬", classId: "monster", elementId: "dark", subElementId: "brave", hp: 278, atk: 41, spd: 45, form: "humanoid", species: "mhyruth", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ルツの影爪", 290, "dark"], d1: "ルツの影爪で敵1体を近距離から引っかく。20%の確率で相手を恐怖状態にする。", s2: ["ルツの黒犬嵐", 170, "brave"], d2: "ルツの黒犬嵐で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["ルツの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_13_NAMES = ["シルキー", "しるきー", "シルキー（魔法使いの嫁）", "魔法使いの嫁のシルキー", "Silky"];
export function b127_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "家事妖精", classId: "priest", elementId: "lovely", subElementId: "earth", hp: 256, atk: 35, spd: 41, form: "humanoid", species: "mhysilky", skin: "#ffe3d0", hair: "#e8d8a0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#d92b3a", s1: ["シルキーの家事回復", 124, "lovely"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["シルキーの掃除嵐", 162, "earth"], d2: "シルキーの掃除嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["シルキーの癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_14_NAMES = ["アンジェリカ・バーレイ", "アンジェリカバーレイ", "あんじぇりか・ばーれい", "あんじぇりかばーれい", "アンジェリカ", "アンジェリカ・バーレイ（魔法使いの嫁）", "魔法使いの嫁のアンジェリカ・バーレイ", "Angelica Barley"];
export function b127_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法道具職人", classId: "mage", elementId: "metal", subElementId: "light", hp: 266, atk: 39, spd: 38, form: "humanoid", species: "mhyangelica", skin: "#ffe3d0", hair: "#5a4028", primary: "#ffffff", secondary: "#5a6a72", accent: "#37c8d9", s1: ["アンジェリカの魔道具弾", 284, "metal"], d1: "アンジェリカの魔道具弾で敵1体を遠距離から撃つ。20%の確率で相手を封印状態にする。", s2: ["アンジェリカの閃光嵐", 167, "light"], d2: "アンジェリカの閃光嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["アンジェリカの策謀", "勘でクリティカル率が30%になる。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_15_NAMES = ["リンデル", "りんでる", "リンデル（魔法使いの嫁）", "魔法使いの嫁のリンデル", "Lindel"];
export function b127_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜の番人", classId: "mage", elementId: "wind", subElementId: "light", hp: 280, atk: 41, spd: 42, form: "humanoid", species: "mhylindel", skin: "#ffe3d0", hair: "#e8d8a0", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["リンデルの竜風撃", 290, "wind"], d1: "リンデルの竜風撃で敵1体を遠距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["リンデルの聖光嵐", 170, "light"], d2: "リンデルの聖光嵐で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["リンデルの先手", "すばやさに関係なく先に行動する。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_16_NAMES = ["カルタフィルス", "かるたふぃるす", "カルタフィルス（ヨセフ）", "カルタフィルス（魔法使いの嫁）", "魔法使いの嫁のカルタフィルス", "ヨセフ", "よせふ", "ヨセフ（魔法使いの嫁）", "Cartaphilus", "Joseph"];
export function b127_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "彷徨える者", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 288, atk: 42, spd: 40, form: "humanoid", species: "mhycartaphilus", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#5e2a4a", secondary: "#ffffff", accent: "#8a5ac8", s1: ["カルタフィルスの呪縛", 294, "dark"], d1: "カルタフィルスの呪縛で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["カルタフィルスの幻嵐", 173, "psycho"], d2: "カルタフィルスの幻嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["カルタフィルスの吸収", "与えたダメージの25%を吸収して回復する。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_17_NAMES = ["ステラ・バークレム", "ステラバークレム", "すてら・ばーくれむ", "すてらばーくれむ", "ステラ・バークレム（魔法使いの嫁）", "魔法使いの嫁のステラ・バークレム", "Stella Barklem"];
export function b127_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チセの友人", classId: "hero", elementId: "lovely", subElementId: "ice", hp: 258, atk: 36, spd: 43, form: "humanoid", species: "mhystella", skin: "#ffe3d0", hair: "#c8a06a", primary: "#e8d8b8", secondary: "#d92b3a", accent: "#d92b3a", s1: ["ステラの雪玉撃", 276, "ice"], d1: "ステラの雪玉撃で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["ステラの笑顔嵐", 164, "lovely"], d2: "ステラの笑顔嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ステラの応援", "場にいる間、味方全体のこうげきが1.15倍になる。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_18_NAMES = ["アリス・スウェーン", "アリススウェーン", "ありす・すうぇーん", "ありすすうぇーん", "アリス・スウェーン（魔法使いの嫁）", "魔法使いの嫁のアリス・スウェーン", "Alice Swayne"];
export function b127_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レンフレッドの弟子", classId: "fighter", elementId: "brave", subElementId: "flame", hp: 272, atk: 41, spd: 44, form: "humanoid", species: "mhyalice", skin: "#ffe3d0", hair: "#e8d8a0", primary: "#d92b3a", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["アリスの格闘拳", 288, "brave"], d1: "アリスの格闘拳で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["アリスの炎嵐", 168, "flame"], d2: "アリスの炎嵐で敵全体を近距離から焼く。20%の確率で相手を火傷状態にする。", ab: ["アリスの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B127_19_NAMES = ["ミハイル・レンフレッド", "ミハイルレンフレッド", "みはいる・れんふれっど", "みはいるれんふれっど", "レンフレッド", "れんふれっど", "ミハイル・レンフレッド（魔法使いの嫁）", "魔法使いの嫁のミハイル・レンフレッド", "Mikhail Renfred"];
export function b127_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔術師", classId: "knight", elementId: "metal", subElementId: "dark", hp: 282, atk: 42, spd: 39, form: "humanoid", species: "mhyrenfred", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#8a8a9a", accent: "#23232e", s1: ["レンフレッドの魔弾", 292, "metal"], d1: "レンフレッドの魔弾で敵1体を遠距離から撃つ。20%の確率で相手を封印状態にする。", s2: ["レンフレッドの影嵐", 171, "dark"], d2: "レンフレッドの影嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["レンフレッドの巨躯", "受けるダメージが常に20%減る。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH127_CARDS: [string[], (name: string) => GeneratedCard][] = [[B127_0_NAMES, b127_0Card], [B127_1_NAMES, b127_1Card], [B127_2_NAMES, b127_2Card], [B127_3_NAMES, b127_3Card], [B127_4_NAMES, b127_4Card], [B127_5_NAMES, b127_5Card], [B127_6_NAMES, b127_6Card], [B127_7_NAMES, b127_7Card], [B127_8_NAMES, b127_8Card], [B127_9_NAMES, b127_9Card], [B127_10_NAMES, b127_10Card], [B127_11_NAMES, b127_11Card], [B127_12_NAMES, b127_12Card], [B127_13_NAMES, b127_13Card], [B127_14_NAMES, b127_14Card], [B127_15_NAMES, b127_15Card], [B127_16_NAMES, b127_16Card], [B127_17_NAMES, b127_17Card], [B127_18_NAMES, b127_18Card], [B127_19_NAMES, b127_19Card]];
export function batch127Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH127_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ128（最終）: 魔法使いの嫁残り16（サイモン・カラム〜セス・ノエル。ミハイル・レンフレッドは追加済みのため無視）。20枚に満たないため残り全部でキュー終了。同名裸名（サイモン・ゾーイ・アイザック・オベロン・モリガン）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み。リアン・スクリム＝ジョーのみ絵未生成、他15枚絵あり。魔法使いの嫁ギミック「隣人の祝福」を全員に拡張。
export const B128_0_NAMES = ["サイモン・カラム", "サイモンカラム", "さいもん・からむ", "さいもんからむ", "サイモン・カラム（魔法使いの嫁）", "魔法使いの嫁のサイモン・カラム", "Simon Kalm"];
export function b128_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "教会の神父", classId: "priest", elementId: "light", subElementId: "earth", hp: 262, atk: 37, spd: 36, form: "humanoid", species: "mhysimon", skin: "#ffe3d0", hair: "#e8d8a0", primary: "#8a8a9a", secondary: "#23232e", accent: "#f4c92f", s1: ["サイモンの聖十字撃", 282, "light"], d1: "サイモンの聖十字撃で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["サイモンの祈り", 128, "earth"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["サイモンの見守り", "場にいる間、味方全体が受ける状態異常の成功率が下がる。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_1_NAMES = ["ネヴィン", "ねゔぃん", "ネヴィン（魔法使いの嫁）", "魔法使いの嫁のネヴィン", "Nevin"];
export function b128_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "古代の竜", classId: "monster", elementId: "dragon", subElementId: "earth", hp: 298, atk: 43, spd: 28, form: "humanoid", species: "mhynevin", skin: "#ffe3d0", hair: "#8a9a7a", primary: "#6a7a5e", secondary: "#4a5a42", accent: "#a8c88a", s1: ["ネヴィンの角撃", 294, "dragon"], d1: "ネヴィンの角撃で敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。クールタイム1。", s2: ["ネヴィンの森の息吹", 172, "earth"], d2: "ネヴィンの森の息吹で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["ネヴィンの大地還り", "倒れたとき、味方全体のHPを少し回復する。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_2_NAMES = ["ティターニア", "てぃたーにあ", "ティターニア（魔法使いの嫁）", "魔法使いの嫁のティターニア", "Titania"];
export function b128_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖精女王", classId: "mage", elementId: "earth", subElementId: "lovely", hp: 286, atk: 42, spd: 40, form: "humanoid", species: "mhytitania", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["ティターニアの蔓縛", 290, "earth"], d1: "ティターニアの蔓縛で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["ティターニアの花嵐", 176, "lovely"], d2: "ティターニアの花嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ティターニアの女王の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_3_NAMES = ["オベロン（魔法使いの嫁）", "オベロン魔法使いの嫁", "おべろん（まほうつかいのよめ）", "魔法使いの嫁のオベロン", "Oberon"];
export function b128_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖精王", classId: "mage", elementId: "wind", subElementId: "earth", hp: 278, atk: 41, spd: 46, form: "humanoid", species: "mhyoberon", skin: "#ffe3d0", hair: "#2e7d4f", primary: "#23232e", secondary: "#8a6a42", accent: "#37c8d9", s1: ["オベロンの角突き", 288, "wind"], d1: "オベロンの角突きで敵1体を近距離から打つ。20%の確率で相手をすくみ状態にする。", s2: ["オベロンの悪戯嵐", 168, "earth"], d2: "オベロンの悪戯嵐で敵全体を近距離から打つ。20%の確率で相手を幻状態にする。", ab: ["オベロンの先手", "すばやさに関係なく先に行動する。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_4_NAMES = ["ゾーイ・アイビー", "ゾーイアイビー", "ぞーい・あいびー", "ぞーいあいびー", "ゾーイ・アイビー（魔法使いの嫁）", "魔法使いの嫁のゾーイ・アイビー", "Zoe Ivy", "Zoe Ivey"];
export function b128_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蛇髪の少年", classId: "mage", elementId: "earth", subElementId: "psycho", hp: 258, atk: 38, spd: 42, form: "humanoid", species: "mhyzoe", skin: "#ffe3d0", hair: "#7fd8a8", primary: "#8a5a2e", secondary: "#d92b3a", accent: "#2e7d4f", s1: ["ゾーイの蛇髪撃", 280, "earth"], d1: "ゾーイの蛇髪撃で敵1体を遠距離から打つ。20%の確率で相手を石化状態にする。", s2: ["ゾーイの蛇群嵐", 166, "psycho"], d2: "ゾーイの蛇群嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["ゾーイのゴルゴーンの血", "攻撃を受けて生き残ったとき、自分のすばやさが1段階アップする。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_5_NAMES = ["フィロメラ・サージェント", "フィロメラサージェント", "ふぃろめら・さーじぇんと", "ふぃろめらさーじぇんと", "フィロメラ", "ふぃろめら", "フィロメラ・サージェント（魔法使いの嫁）", "魔法使いの嫁のフィロメラ・サージェント", "Philomela Sargant"];
export function b128_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サージェント家の娘", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 254, atk: 39, spd: 38, form: "humanoid", species: "mhyphilomela", skin: "#ffe3d0", hair: "#c8b8e8", primary: "#8a5a2e", secondary: "#5e2a4a", accent: "#8a5ac8", s1: ["フィロメラの呪縛弾", 284, "dark"], d1: "フィロメラの呪縛弾で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。", s2: ["フィロメラの影嵐", 164, "psycho"], d2: "フィロメラの影嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["フィロメラの執念", "HPが半分以下になると、与えるダメージが1.2倍になる。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_6_NAMES = ["ヴェロニカ・リッケンバッカー", "ヴェロニカリッケンバッカー", "ゔぇろにか・りっけんばっかー", "ゔぇろにかりっけんばっかー", "ヴェロニカ", "ゔぇろにか", "ヴェロニカ・リッケンバッカー（魔法使いの嫁）", "魔法使いの嫁のヴェロニカ・リッケンバッカー", "Veronica Rickenbacker"];
export function b128_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "七つの盾の息女", classId: "mage", elementId: "light", subElementId: "lovely", hp: 260, atk: 38, spd: 40, form: "humanoid", species: "mhyveronica", skin: "#ffe3d0", hair: "#e8d8a0", primary: "#8a5a2e", secondary: "#23232e", accent: "#37c8d9", s1: ["ヴェロニカの光弾", 282, "light"], d1: "ヴェロニカの光弾で敵1体を遠距離から打つ。相手の強化効果を1つ解除する。", s2: ["ヴェロニカの微笑み", 120, "lovely"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["ヴェロニカの盾の加護", "場にいる間、味方全体が受けるダメージが少し減る。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_7_NAMES = ["リアン・スクリム＝ジョー", "リアンスクリムジョー", "りあん・すくりむじょー", "りあんすくりむじょー", "リアン", "りあん", "リアン・スクリム＝ジョー（魔法使いの嫁）", "魔法使いの嫁のリアン・スクリム＝ジョー", "Rian Scrimgeour"];
export function b128_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "七つの盾の嫡男", classId: "knight", elementId: "metal", subElementId: "brave", hp: 274, atk: 41, spd: 39, form: "humanoid", species: "mhyrian", skin: "#ffe3d0", hair: "#e8d8a0", primary: "#8a5a2e", secondary: "#23232e", accent: "#f4c92f", s1: ["リアンの盾撃", 288, "metal"], d1: "リアンの盾撃で敵1体を近距離から打つ。20%の確率で相手のこうげきを1段階下げる。", s2: ["リアンの守護陣", 170, "brave"], d2: "リアンの守護陣で敵全体を近距離から打つ。20%の確率で相手をすくみ状態にする。", ab: ["リアンの誇り", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_8_NAMES = ["アイザック・ファウラー", "アイザックファウラー", "あいざっく・ふぁうらー", "あいざっくふぁうらー", "アイザック・ファウラー（魔法使いの嫁）", "魔法使いの嫁のアイザック・ファウラー", "Isaac Fowler"];
export function b128_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フードの少年", classId: "mage", elementId: "wind", subElementId: "earth", hp: 256, atk: 37, spd: 44, form: "humanoid", species: "mhyisaac", skin: "#ffe3d0", hair: "#1a1a22", primary: "#8a5a2e", secondary: "#2a4d9b", accent: "#37c8d9", s1: ["アイザックの風弾", 278, "wind"], d1: "アイザックの風弾で敵1体を遠距離から打つ。20%の確率で相手のすばやさを1段階下げる。", s2: ["アイザックの土嵐", 162, "earth"], d2: "アイザックの土嵐で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["アイザックの気遣い", "場にいる間、味方全体が毎ターン少しずつ回復する。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_9_NAMES = ["ゾーイの父", "ぞーいのちち", "ゾーイの父親", "ぞーいのちちおや", "ゾーイの父（魔法使いの嫁）", "魔法使いの嫁のゾーイの父"];
export function b128_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人外言語の研究者", classId: "mage", elementId: "earth", subElementId: "psycho", hp: 266, atk: 38, spd: 35, form: "humanoid", species: "mhyzoefather", skin: "#ffe3d0", hair: "#5a4028", primary: "#8a5a2e", secondary: "#ffffff", accent: "#2e7d4f", s1: ["ゾーイの父の研究弾", 280, "earth"], d1: "ゾーイの父の研究弾で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["ゾーイの父の蛇嵐", 165, "psycho"], d2: "ゾーイの父の蛇嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["ゾーイの父の愛情", "味方が倒れたとき、自分のこうげきとすばやさが1段階アップする。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_10_NAMES = ["エヴァ・ヘインズ", "エヴァヘインズ", "えゔぁ・へいんず", "えゔぁへいんず", "エヴァ", "えゔぁ", "エヴァ・ヘインズ（魔法使いの嫁）", "魔法使いの嫁のエヴァ・ヘインズ", "Eva Hines"];
export function b128_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "薬草の魔女", classId: "priest", elementId: "earth", subElementId: "lovely", hp: 258, atk: 36, spd: 37, form: "humanoid", species: "mhyeva", skin: "#ffe3d0", hair: "#a85a2e", primary: "#2e7d4f", secondary: "#ffffff", accent: "#f2a0b5", s1: ["エヴァの薬草弾", 276, "earth"], d1: "エヴァの薬草弾で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["エヴァの癒し薬", 124, "lovely"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["エヴァの薬草知識", "場にいる間、味方全体が受ける状態異常の成功率が下がる。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_11_NAMES = ["ラハブ", "らはぶ", "ラハブ（魔法使いの嫁）", "魔法使いの嫁のラハブ", "Rahab"];
export function b128_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "学院の魔女", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 272, atk: 41, spd: 41, form: "humanoid", species: "mhyrahab", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#23232e", accent: "#37c8d9", s1: ["ラハブの精神弾", 290, "psycho"], d1: "ラハブの精神弾で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["ラハブの影嵐", 170, "dark"], d2: "ラハブの影嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ラハブの洞察", "相手の強化効果を無視してダメージを与える。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_12_NAMES = ["モリガン（魔法使いの嫁）", "モリガン魔法使いの嫁", "もりがん（まほうつかいのよめ）", "魔法使いの嫁のモリガン", "Morrigan"];
export function b128_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冬と死の女神", classId: "mage", elementId: "ice", subElementId: "dark", hp: 292, atk: 43, spd: 38, form: "humanoid", species: "mhymorrigan", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["モリガンの冬の槍", 296, "ice"], d1: "モリガンの冬の槍で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["モリガンのカラス嵐", 176, "dark"], d2: "モリガンのカラス嵐で敵全体を遠距離から打つ。20%の確率で相手を呪い状態にする。", ab: ["モリガンの死の加護", "倒れたとき、攻撃した相手にダメージを与える。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_13_NAMES = ["ナイアス", "ないあす", "ナイアス（魔法使いの嫁）", "魔法使いの嫁のナイアス", "Naias"];
export function b128_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水の妖精", classId: "mage", elementId: "water", subElementId: "lovely", hp: 252, atk: 37, spd: 47, form: "humanoid", species: "mhynaias", skin: "#ffe3d0", hair: "#37a8d9", primary: "#7fd8f0", secondary: "#ffffff", accent: "#37c8d9", s1: ["ナイアスの水槍", 278, "water"], d1: "ナイアスの水槍で敵1体を遠距離から打つ。20%の確率で相手のすばやさを1段階下げる。", s2: ["ナイアスの清流嵐", 164, "lovely"], d2: "ナイアスの清流嵐で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["ナイアスの清流", "場にいる間、味方全体が毎ターン少しずつ回復する。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_14_NAMES = ["エインセル", "えいんせる", "エインセル（魔法使いの嫁）", "魔法使いの嫁のエインセル", "Einsel"];
export function b128_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妖精の少年", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 250, atk: 36, spd: 48, form: "humanoid", species: "mhyeinsel", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#2e7d4f", secondary: "#ffffff", accent: "#a8e88a", s1: ["エインセルの風刃", 276, "wind"], d1: "エインセルの風刃で敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["エインセルの光粉嵐", 162, "lovely"], d2: "エインセルの光粉嵐で敵全体を遠距離から打つ。20%の確率で相手をねむけ状態にする。", ab: ["エインセルの悪戯", "すばやさに関係なく先に行動する。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B128_15_NAMES = ["セス・ノエル", "セスノエル", "せす・のえる", "せすのえる", "セス", "せす", "セス・ノエル（魔法使いの嫁）", "魔法使いの嫁のセス・ノエル", "Seth Noel"];
export function b128_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "競売の仲介人", classId: "hero", elementId: "metal", subElementId: "faker", hp: 268, atk: 39, spd: 40, form: "humanoid", species: "mhyseth", skin: "#ffe3d0", hair: "#23232e", primary: "#6a7a6e", secondary: "#ffffff", accent: "#f4c92f", s1: ["セスの交渉撃", 284, "metal"], d1: "セスの交渉撃で敵1体を近距離から打つ。相手の強化効果を1つ解除する。", s2: ["セスの競売嵐", 166, "faker"], d2: "セスの競売嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["セスの見極め", "相手のHPが半分以下のとき、与えるダメージが1.2倍になる。隣人の祝福：自分以外の魔法使いの嫁の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH128_CARDS: [string[], (name: string) => GeneratedCard][] = [[B128_0_NAMES, b128_0Card], [B128_1_NAMES, b128_1Card], [B128_2_NAMES, b128_2Card], [B128_3_NAMES, b128_3Card], [B128_4_NAMES, b128_4Card], [B128_5_NAMES, b128_5Card], [B128_6_NAMES, b128_6Card], [B128_7_NAMES, b128_7Card], [B128_8_NAMES, b128_8Card], [B128_9_NAMES, b128_9Card], [B128_10_NAMES, b128_10Card], [B128_11_NAMES, b128_11Card], [B128_12_NAMES, b128_12Card], [B128_13_NAMES, b128_13Card], [B128_14_NAMES, b128_14Card], [B128_15_NAMES, b128_15Card]];
export function batch128Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH128_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ129: 魔法少女にあこがれて20枚（柊うてな〜マジアマジック）。同名裸名（はるか・小夜・薫子・ネモ）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み。水神小夜・姉母ネモのみ絵未生成、他18枚絵あり。新ギミック「あこがれの共鳴」を追加。
export const B129_0_NAMES = ["柊うてな", "ひいらぎうてな", "ヒイラギウテナ", "うてな", "ウテナ", "柊うてな（魔法少女にあこがれて）", "魔法少女にあこがれての柊うてな", "Utena Hiiragi"];
export function b129_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔法少女にあこがれる少女", classId: "hero", elementId: "lovely", subElementId: "dark", hp: 258, atk: 37, spd: 40, form: "humanoid", species: "makoutena", skin: "#ffe3d0", hair: "#3a2a4a", primary: "#ffffff", secondary: "#2e5a42", accent: "#f4c92f", s1: ["うてなの憧れ弾", 276, "lovely"], d1: "憧れの気持ちを込めた弾で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["うてなの応援嵐", 164, "dark"], d2: "推しへの声援の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["うてなの応援", "場にいる間、味方全体のこうげきが1.15倍になる。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_1_NAMES = ["阿良河キウィ", "あらがきうぃ", "アラガキウィ", "キウィ", "きうぃ", "阿良河キウィ（魔法少女にあこがれて）", "魔法少女にあこがれての阿良河キウィ", "Kiwi Araga"];
export function b129_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バズりたいギャル", classId: "hero", elementId: "flame", subElementId: "metal", hp: 262, atk: 38, spd: 44, form: "humanoid", species: "makokiwi", skin: "#ffe3d0", hair: "#f2d06b", primary: "#e8d8b8", secondary: "#2e5a42", accent: "#f4c92f", s1: ["キウィの自撮り弾", 278, "flame"], d1: "自撮りの閃光弾で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["キウィの炎上嵐", 166, "metal"], d2: "炎上騒ぎの嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["キウィの先手", "すばやさに関係なく先に行動する。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_2_NAMES = ["杜乃こりす", "もりのこりす", "モリノコリス", "こりす", "コリス", "杜乃こりす（魔法少女にあこがれて）", "魔法少女にあこがれての杜乃こりす", "Korisu Morino"];
export function b129_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人形遊びの少女", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 252, atk: 36, spd: 34, form: "humanoid", species: "makokorisu", skin: "#ffe3d0", hair: "#f2d06b", primary: "#7fd8f0", secondary: "#ffffff", accent: "#d92b3a", s1: ["こりすの人形弾", 274, "psycho"], d1: "人形を操る弾で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["こりすのぬいぐるみ嵐", 162, "lovely"], d2: "ぬいぐるみの嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["こりすの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_3_NAMES = ["花菱はるか", "はなびしはるか", "ハナビシハルカ", "花菱はるか（魔法少女にあこがれて）", "魔法少女にあこがれての花菱はるか", "Haruka Hanabishi"];
export function b129_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元気なクラスメイト", classId: "hero", elementId: "lovely", subElementId: "light", hp: 266, atk: 38, spd: 42, form: "humanoid", species: "makoharuka", skin: "#ffe3d0", hair: "#f06292", primary: "#ffffff", secondary: "#2e5a42", accent: "#f4c92f", s1: ["はるかの笑顔弾", 280, "lovely"], d1: "笑顔の弾で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["はるかの回復エール", 122, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["はるかの絆", "味方全員が場にいる間、自分のこうげきが1.2倍になる。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_4_NAMES = ["水神小夜", "みずかみさよ", "ミズカミサヨ", "みなかみさよ", "水神小夜（魔法少女にあこがれて）", "魔法少女にあこがれての水神小夜", "Sayo Mizukami"];
export function b129_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神社の巫女", classId: "priest", elementId: "water", subElementId: "ice", hp: 264, atk: 39, spd: 38, form: "humanoid", species: "makosayo", skin: "#ffe3d0", hair: "#37a8d9", primary: "#ffffff", secondary: "#d92b3a", accent: "#37c8d9", s1: ["小夜の水弾", 282, "water"], d1: "清らかな水弾で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["小夜の氷嵐", 168, "ice"], d2: "氷の嵐で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["小夜の執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_5_NAMES = ["天川薫子", "あまかわかおるこ", "アマカワカオルコ", "てんかわかおるこ", "天川薫子（魔法少女にあこがれて）", "魔法少女にあこがれての天川薫子", "Kaoruko Tenkawa"];
export function b129_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "京言葉の少女", classId: "hero", elementId: "thunder", subElementId: "lovely", hp: 260, atk: 38, spd: 43, form: "humanoid", species: "makokaoruko", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#2e5a42", accent: "#f4c92f", s1: ["薫子の毒舌弾", 280, "thunder"], d1: "鋭い毒舌の弾で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["薫子の猫嵐", 166, "lovely"], d2: "猫のような嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["薫子の策謀", "勘でクリティカル率が30%になる。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_6_NAMES = ["姉母ネモ", "あねもねも", "アネモネモ", "姉母ネモ（魔法少女にあこがれて）", "魔法少女にあこがれての姉母ネモ", "Nemo Anemo"];
export function b129_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の少女", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 256, atk: 38, spd: 46, form: "humanoid", species: "makonemo", skin: "#ffe3d0", hair: "#7fd8a8", primary: "#8a8a9a", secondary: "#23232e", accent: "#37c8d9", s1: ["ネモの影弾", 280, "dark"], d1: "影の弾で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ネモの影嵐", 166, "wind"], d2: "影の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ネモの先手", "すばやさに関係なく先に行動する。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_7_NAMES = ["阿古屋真珠", "あこやまじゅ", "アコヤマジュ", "真珠", "まじゅ", "マジュ", "阿古屋真珠（魔法少女にあこがれて）", "魔法少女にあこがれての阿古屋真珠", "Matama Akoya"];
export function b129_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アイドル志望", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 258, atk: 37, spd: 41, form: "humanoid", species: "makomatama", skin: "#ffe3d0", hair: "#3a2a4a", primary: "#ffffff", secondary: "#37a8d9", accent: "#f06292", s1: ["真珠の歌弾", 276, "lovely"], d1: "歌声の弾で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["真珠の音波嵐", 164, "wind"], d2: "音波の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["真珠の応援", "場にいる間、味方全体のこうげきが1.15倍になる。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_8_NAMES = ["ロコムジカ", "ろこむじか", "ロコムジカ（魔法少女にあこがれて）", "魔法少女にあこがれてのロコムジカ", "Loco Musica"];
export function b129_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "音波のアイドル", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 272, atk: 40, spd: 42, form: "humanoid", species: "makoloco", skin: "#ffe3d0", hair: "#3a2a4a", primary: "#ffffff", secondary: "#37a8d9", accent: "#f4c92f", s1: ["ロコムジカの熱唱弾", 288, "wind"], d1: "熱唱の音波弾で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ロコムジカのライブ嵐", 172, "lovely"], d2: "ライブの音波嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ロコムジカの絆", "味方全員が場にいる間、自分のこうげきが1.2倍になる。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_9_NAMES = ["ルベルブルーメ", "るべるぶるーめ", "ルベルブルーメ（魔法少女にあこがれて）", "魔法少女にあこがれてのルベルブルーメ", "Leberblume"];
export function b129_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影渡りの幹部", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 270, atk: 40, spd: 48, form: "humanoid", species: "makoleber", skin: "#ffe3d0", hair: "#37a8a0", primary: "#37a8a0", secondary: "#23232e", accent: "#f4c92f", s1: ["ルベルの影爪", 290, "dark"], d1: "影の爪で敵1体を近距離から引っかく。20%の確率で相手を恐怖状態にする。", s2: ["ルベルの影縛り嵐", 170, "wind"], d2: "影縛りの嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ルベルの悪戯", "攻撃が当たったとき、25%の確率で相手を恐怖状態にする。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_10_NAMES = ["ヴェナリータ", "ゔぇなりーた", "ヴェナ", "ゔぇな", "ヴェナリータ（魔法少女にあこがれて）", "魔法少女にあこがれてのヴェナリータ", "Venalita"];
export function b129_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エノルミータのマスコット", classId: "monster", elementId: "dark", subElementId: "faker", hp: 254, atk: 36, spd: 47, form: "humanoid", species: "makovena", skin: "#ffe3d0", hair: "#1a1a22", primary: "#1a1a22", secondary: "#f4c92f", accent: "#f4c92f", s1: ["ヴェナリータの契約弾", 278, "dark"], d1: "契約の弾で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["ヴェナリータの転移嵐", 164, "faker"], d2: "転移門の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ヴェナリータの策謀", "勘でクリティカル率が30%になる。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_11_NAMES = ["シスタギガント", "しすたぎがんと", "シスターギガント", "しすたーぎがんと", "シスタギガント（魔法少女にあこがれて）", "魔法少女にあこがれてのシスタギガント", "Sister Gigant"];
export function b129_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "巨大化する修道女", classId: "knight", elementId: "holy", subElementId: "earth", hp: 296, atk: 43, spd: 30, form: "humanoid", species: "makogigant", skin: "#ffe3d0", hair: "#f2a0b5", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["ギガントの踏みつけ", 294, "earth"], d1: "巨大な足で敵1体を近距離から踏みつける。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ギガントの聖嵐", 174, "holy"], d2: "聖なる嵐で敵全体を近距離から打つ。20%の確率で相手を封印状態にする。", ab: ["ギガントの巨躯", "受けるダメージが常に20%減る。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_12_NAMES = ["ロードエノルメ", "ろーどえのるめ", "ロードエノルメ（魔法少女にあこがれて）", "魔法少女にあこがれてのロードエノルメ", "Lord Enorme"];
export function b129_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロード団のボス", classId: "mage", elementId: "dark", subElementId: "metal", hp: 292, atk: 43, spd: 36, form: "humanoid", species: "makoenorme", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["エノルメの魔物弾", 296, "dark"], d1: "魔物を生む弾で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["エノルメの粘液嵐", 176, "metal"], d2: "粘液魔物の嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["エノルメの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_13_NAMES = ["マジアベーゼ", "まじあべーぜ", "マジアベーゼ（魔法少女にあこがれて）", "魔法少女にあこがれてのマジアベーゼ", "Magia Baiser"];
export function b129_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悪の女幹部", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 284, atk: 42, spd: 44, form: "humanoid", species: "makobaiser", skin: "#ffe3d0", hair: "#5e2a6e", primary: "#ffffff", secondary: "#5e2a6e", accent: "#f4c92f", s1: ["支配の鞭フルスタ・ドミネイト", 292, "dark"], d1: "支配の鞭で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ベーゼの魔物嵐", 174, "lovely"], d2: "魔物の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ベーゼの吸収", "与えたダメージの25%を吸収して回復する。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_14_NAMES = ["レオパルト", "れおぱると", "レオパルト（魔法少女にあこがれて）", "魔法少女にあこがれてのレオパルト", "Leopard"];
export function b129_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆撃の幹部", classId: "fighter", elementId: "flame", subElementId: "metal", hp: 278, atk: 42, spd: 45, form: "humanoid", species: "makoleopard", skin: "#ffe3d0", hair: "#f2d06b", primary: "#2e5a42", secondary: "#f4c92f", accent: "#d92b3a", s1: ["レオパルトの爆弾弾", 290, "flame"], d1: "爆弾の弾で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["レオパルトの銃撃嵐", 172, "metal"], d2: "銃撃の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["レオパルトの執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_15_NAMES = ["ネロアリス", "ねろありす", "ネロアリス（魔法少女にあこがれて）", "魔法少女にあこがれてのネロアリス", "Nero Alice"];
export function b129_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ドールハウスの幹部", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 276, atk: 41, spd: 36, form: "humanoid", species: "makonero", skin: "#ffe3d0", hair: "#f2d06b", primary: "#37a8d9", secondary: "#ffffff", accent: "#d92b3a", s1: ["ネロアリスの人形弾", 288, "psycho"], d1: "人形の弾で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["ネロアリスのドールハウス嵐", 170, "dark"], d2: "ドールハウスの嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ネロアリスの回復見守り", "場にいる間、味方全体が毎ターン少しずつ回復する。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_16_NAMES = ["マジアアズール", "まじああずーる", "マジアアズール（魔法少女にあこがれて）", "魔法少女にあこがれてのマジアアズール", "Magia Azul"];
export function b129_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トレスマジアの剣士", classId: "knight", elementId: "ice", subElementId: "water", hp: 282, atk: 42, spd: 40, form: "humanoid", species: "makoazul", skin: "#ffe3d0", hair: "#37a8d9", primary: "#37a8d9", secondary: "#ffffff", accent: "#f06292", s1: ["アズールの氷剣", 292, "ice"], d1: "氷の剣で敵1体を近距離から斬る。20%の確率で相手を凍結状態にする。", s2: ["アズールの水嵐", 172, "water"], d2: "水の嵐で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["アズールの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_17_NAMES = ["マジアサルファ", "まじあさるふぁ", "マジアサルファ（魔法少女にあこがれて）", "魔法少女にあこがれてのマジアサルファ", "Magia Sulfur"];
export function b129_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トレスマジアの盾", classId: "knight", elementId: "thunder", subElementId: "light", hp: 286, atk: 41, spd: 39, form: "humanoid", species: "makosulfur", skin: "#ffe3d0", hair: "#f2d06b", primary: "#f4c92f", secondary: "#ffffff", accent: "#f06292", s1: ["サルファの雷弾", 288, "thunder"], d1: "雷の弾で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["サルファの結界嵐", 170, "light"], d2: "結界の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["サルファの巨躯", "受けるダメージが常に20%減る。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_18_NAMES = ["マジアマゼンタ", "まじあまぜんた", "マジアマゼンタ（魔法少女にあこがれて）", "魔法少女にあこがれてのマジアマゼンタ", "Magia Magenta"];
export function b129_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トレスマジアのリーダー", classId: "hero", elementId: "lovely", subElementId: "light", hp: 280, atk: 41, spd: 43, form: "humanoid", species: "makomagenta", skin: "#ffe3d0", hair: "#f06292", primary: "#f06292", secondary: "#ffffff", accent: "#f4c92f", s1: ["マゼンタの槍撃", 290, "lovely"], d1: "ハートの槍で敵1体を近距離から突く。20%の確率で相手を興奮状態にする。", s2: ["マゼンタの回復ハート", 126, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["マゼンタの応援", "場にいる間、味方全体のこうげきが1.15倍になる。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B129_19_NAMES = ["マジアマジック", "まじあまじっく", "マジアマジック（魔法少女にあこがれて）", "魔法少女にあこがれてのマジアマジック", "Magia Magic"];
export function b129_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星屑の魔法少女", classId: "mage", elementId: "psycho", subElementId: "light", hp: 274, atk: 40, spd: 45, form: "humanoid", species: "makomagic", skin: "#ffe3d0", hair: "#c8b8e8", primary: "#ffffff", secondary: "#8a5ac8", accent: "#f4c92f", s1: ["マジックの星弾", 288, "psycho"], d1: "星屑の弾で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["マジックの星嵐", 170, "light"], d2: "星屑の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["マジックの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。あこがれの共鳴：自分以外の魔法少女にあこがれての味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH129_CARDS: [string[], (name: string) => GeneratedCard][] = [[B129_0_NAMES, b129_0Card], [B129_1_NAMES, b129_1Card], [B129_2_NAMES, b129_2Card], [B129_3_NAMES, b129_3Card], [B129_4_NAMES, b129_4Card], [B129_5_NAMES, b129_5Card], [B129_6_NAMES, b129_6Card], [B129_7_NAMES, b129_7Card], [B129_8_NAMES, b129_8Card], [B129_9_NAMES, b129_9Card], [B129_10_NAMES, b129_10Card], [B129_11_NAMES, b129_11Card], [B129_12_NAMES, b129_12Card], [B129_13_NAMES, b129_13Card], [B129_14_NAMES, b129_14Card], [B129_15_NAMES, b129_15Card], [B129_16_NAMES, b129_16Card], [B129_17_NAMES, b129_17Card], [B129_18_NAMES, b129_18Card], [B129_19_NAMES, b129_19Card]];
export function batch129Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH129_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ130: 暗殺教室20枚（殺せんせー〜柳沢誇太郎）。同名裸名（渚・カルマ・カエデ・ひなた・龍之介・メグ・りお・こたろう）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み。烏間惟臣・磯貝悠馬・千葉龍之介のみ絵未生成、他17枚絵あり。新ギミック「E組の連携」を追加。
export const B130_0_NAMES = ["殺せんせー", "ころせんせー", "コロセンセー", "殺先生", "ころ先生", "殺せんせー（暗殺教室）", "暗殺教室の殺せんせー", "Koro-sensei", "Korosensei"];
export function b130_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マッハ20の担任", classId: "monster", elementId: "wind", subElementId: "light", hp: 296, atk: 43, spd: 50, form: "humanoid", species: "anskorosensei", skin: "#ffe3d0", hair: "#f4c92f", primary: "#23232e", secondary: "#f4c92f", accent: "#e8862a", s1: ["マッハ20の触手乱打", 288, "wind"], d1: "マッハ20の触手で敵1体を近距離から乱打する。20%の確率で相手を恐怖状態にする。", s2: ["殺せんせーの授業嵐", 172, "light"], d2: "超高速の授業の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["殺せんせーの先手", "すばやさに関係なく先に行動する。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_1_NAMES = ["潮田渚", "しおたなぎさ", "シオタナギサ", "潮田", "しおた", "潮田渚（暗殺教室）", "暗殺教室の潮田渚", "Nagisa Shiota"];
export function b130_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗殺の才能", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 262, atk: 38, spd: 46, form: "humanoid", species: "ansnagisa", skin: "#ffe3d0", hair: "#7fb8e8", primary: "#6a7a8a", secondary: "#ffffff", accent: "#37a8d9", s1: ["猫だまし", 282, "dark"], d1: "猫だましで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["渚の狙撃弾", 170, "wind"], d2: "狙撃弾の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["渚の悪戯", "攻撃が当たったとき、25%の確率で相手を恐怖状態にする。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_2_NAMES = ["赤羽業", "あかばねかるま", "アカバネカルマ", "赤羽", "あかばね", "業", "赤羽業（暗殺教室）", "暗殺教室の赤羽業", "Karma Akabane"];
export function b130_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "E組の秀才", classId: "assassin", elementId: "flame", subElementId: "dark", hp: 278, atk: 41, spd: 44, form: "humanoid", species: "anskarma", skin: "#ffe3d0", hair: "#d92b3a", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["カルマのいたずら斬り", 286, "flame"], d1: "いたずら斬りで敵1体を近距離から斬る。20%の確率で相手をやけど状態にする。", s2: ["カルマの挑発嵐", 168, "dark"], d2: "挑発の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["カルマの策謀", "勘でクリティカル率が30%になる。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_3_NAMES = ["茅野カエデ", "かやのかえで", "カヤノカエデ", "茅野", "かやの", "茅野カエデ（暗殺教室）", "暗殺教室の茅野カエデ", "Kaede Kayano"];
export function b130_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "プリン大好き", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 258, atk: 37, spd: 42, form: "humanoid", species: "anskaede", skin: "#ffe3d0", hair: "#37a88a", primary: "#6a7a8a", secondary: "#ffffff", accent: "#37c8a8", s1: ["カエデの触手髪", 280, "lovely"], d1: "触手髪で敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["プリン爆弾嵐", 166, "wind"], d2: "プリン爆弾の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["カエデの応援", "場にいる間、味方全体のこうげきが1.15倍になる。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_4_NAMES = ["烏間惟臣", "からすまただおみ", "カラスマタダオミ", "烏間", "からすま", "惟臣", "ただおみ", "烏間惟臣（暗殺教室）", "暗殺教室の烏間惟臣", "Tadaomi Karasuma"];
export function b130_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "防衛省の教官", classId: "knight", elementId: "brave", subElementId: "metal", hp: 290, atk: 42, spd: 40, form: "humanoid", species: "anskarasuma", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#8a8a9a", s1: ["烏間の格闘術", 292, "brave"], d1: "格闘術で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["烏間の指揮射撃", 170, "metal"], d2: "指揮射撃で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["烏間の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_5_NAMES = ["イリーナ・イェラビッチ", "イリーナイェラビッチ", "いりーな・いぇらびっち", "いりーないぇらびっち", "イリーナ", "いりーな", "ビッチ先生", "びっちせんせー", "イリーナ・イェラビッチ（暗殺教室）", "暗殺教室のイリーナ・イェラビッチ", "Irina Jelavic"];
export function b130_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗殺のプロ", classId: "assassin", elementId: "lovely", subElementId: "dark", hp: 270, atk: 40, spd: 43, form: "humanoid", species: "ansirina", skin: "#ffe3d0", hair: "#f2d06b", primary: "#7fd8f0", secondary: "#23232e", accent: "#f06292", s1: ["イリーナの魅惑キス", 284, "lovely"], d1: "魅惑のキスで敵1体を近距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["ビッチ先生の銃撃嵐", 170, "dark"], d2: "銃撃の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["イリーナの悪戯", "攻撃が当たったとき、25%の確率で相手を興奮状態にする。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_6_NAMES = ["磯貝悠馬", "いそがいゆうま", "イソガイユウマ", "磯貝", "いそがい", "悠馬", "ゆうま", "磯貝悠馬（暗殺教室）", "暗殺教室の磯貝悠馬", "Yuma Isogai"];
export function b130_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "E組の委員長", classId: "hero", elementId: "brave", subElementId: "light", hp: 272, atk: 39, spd: 41, form: "humanoid", species: "ansisogai", skin: "#ffe3d0", hair: "#5a3a2a", primary: "#6a7a8a", secondary: "#ffffff", accent: "#f4c92f", s1: ["磯貝のナイフ術", 282, "brave"], d1: "ナイフ術で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。", s2: ["磯貝の号令嵐", 168, "light"], d2: "号令の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["磯貝の絆", "味方全員が場にいる間、自分のこうげきが1.2倍になる。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_7_NAMES = ["前原陽斗", "まえはらひろと", "マエハラヒロト", "前原", "まえはら", "陽斗", "ひろと", "前原陽斗（暗殺教室）", "暗殺教室の前原陽斗", "Hiroto Maehara"];
export function b130_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "E組のムードメーカー", classId: "fighter", elementId: "wind", subElementId: "brave", hp: 266, atk: 39, spd: 45, form: "humanoid", species: "ansmaehara", skin: "#ffe3d0", hair: "#c88a4a", primary: "#e8d8b8", secondary: "#ffffff", accent: "#37a8d9", s1: ["前原の奇襲蹴り", 280, "wind"], d1: "奇襲蹴りで敵1体を近距離から蹴る。20%の確率で相手を麻痺状態にする。", s2: ["前原の連携嵐", 166, "brave"], d2: "連携の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["前原の先手", "すばやさに関係なく先に行動する。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_8_NAMES = ["岡野ひなた", "おかのひなた", "オカノヒナタ", "岡野", "おかの", "岡野ひなた（暗殺教室）", "暗殺教室の岡野ひなた", "Hinata Okano"];
export function b130_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "体操の達人", classId: "fighter", elementId: "wind", subElementId: "lovely", hp: 260, atk: 38, spd: 48, form: "humanoid", species: "ansokano", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#6a7a8a", secondary: "#ffffff", accent: "#f06292", s1: ["岡野の体操蹴り", 282, "wind"], d1: "体操蹴りで敵1体を近距離から蹴る。20%の確率で相手を麻痺状態にする。", s2: ["岡野の跳躍嵐", 164, "lovely"], d2: "跳躍の嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["岡野の悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_9_NAMES = ["神崎有希子", "かんざきゆきこ", "カンザキユキコ", "神崎", "かんざき", "有希子", "ゆきこ", "神崎有希子（暗殺教室）", "暗殺教室の神崎有希子", "Yukiko Kanzaki"];
export function b130_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "E組のマドンナ", classId: "priest", elementId: "water", subElementId: "lovely", hp: 264, atk: 37, spd: 39, form: "humanoid", species: "anskanzaki", skin: "#ffe3d0", hair: "#23232e", primary: "#6a7a8a", secondary: "#ffffff", accent: "#f06292", s1: ["神崎のゲーム弾", 276, "water"], d1: "ゲーム弾で敵1体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["神崎の癒しエール", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["神崎の応援", "場にいる間、味方全体のこうげきが1.15倍になる。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_10_NAMES = ["奥田愛美", "おくだまなみ", "オクダマナミ", "奥田", "おくだ", "愛美", "まなみ", "奥田愛美（暗殺教室）", "暗殺教室の奥田愛美", "Manami Okuda"];
export function b130_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "化学の少女", classId: "mage", elementId: "psycho", subElementId: "earth", hp: 256, atk: 38, spd: 36, form: "humanoid", species: "ansokuda", skin: "#ffe3d0", hair: "#23232e", primary: "#ffffff", secondary: "#6a7a8a", accent: "#8a5ac8", s1: ["奥田の毒薬フラスコ", 278, "psycho"], d1: "毒薬フラスコで敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["奥田の化学嵐", 166, "earth"], d2: "化学反応の嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["奥田の癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_11_NAMES = ["速水凛香", "はやみりんか", "ハヤミリンカ", "速水", "はやみ", "凛香", "りんか", "速水凛香（暗殺教室）", "暗殺教室の速水凛香", "Rinka Hayami"];
export function b130_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狙撃の仕事人", classId: "assassin", elementId: "metal", subElementId: "wind", hp: 268, atk: 40, spd: 42, form: "humanoid", species: "anshayami", skin: "#ffe3d0", hair: "#c88a5a", primary: "#6a7a8a", secondary: "#ffffff", accent: "#37a88a", s1: ["速水の精密狙撃", 290, "metal"], d1: "精密狙撃で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。クールタイム1。", s2: ["速水の援護射撃嵐", 168, "wind"], d2: "援護射撃の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["速水の急所", "勘でクリティカル率が30%になる。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_12_NAMES = ["千葉龍之介", "ちばりゅうのすけ", "チバリュウノスケ", "千葉", "ちば", "千葉龍之介（暗殺教室）", "暗殺教室の千葉龍之介", "Ryunosuke Chiba"];
export function b130_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無口な狙撃手", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 268, atk: 40, spd: 38, form: "humanoid", species: "anschiba", skin: "#ffe3d0", hair: "#1a1a22", primary: "#6a7a8a", secondary: "#ffffff", accent: "#8a8a9a", s1: ["千葉の精密狙撃", 292, "dark"], d1: "精密狙撃で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["千葉の援護射撃嵐", 168, "metal"], d2: "援護射撃の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["千葉の急所", "勘でクリティカル率が30%になる。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_13_NAMES = ["寺坂竜馬", "てらさかりょうま", "テラサカリョウマ", "寺坂", "てらさか", "竜馬", "りょうま", "寺坂竜馬（暗殺教室）", "暗殺教室の寺坂竜馬", "Ryoma Terasaka"];
export function b130_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "E組の番長", classId: "fighter", elementId: "earth", subElementId: "brave", hp: 288, atk: 42, spd: 34, form: "humanoid", species: "ansterasaka", skin: "#ffe3d0", hair: "#5a3a2a", primary: "#6a7a8a", secondary: "#ffffff", accent: "#e8862a", s1: ["寺坂の体当たり", 286, "earth"], d1: "体当たりで敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["寺坂の怒号嵐", 170, "brave"], d2: "怒号の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["寺坂の巨躯", "受けるダメージが常に20%減る。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_14_NAMES = ["杉野友人", "すぎのともひと", "スギノトモヒト", "杉野", "すぎの", "友人", "ともひと", "杉野友人（暗殺教室）", "暗殺教室の杉野友人", "Tomohito Sugino"];
export function b130_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "野球少年", classId: "hero", elementId: "wind", subElementId: "brave", hp: 264, atk: 39, spd: 43, form: "humanoid", species: "anssugino", skin: "#ffe3d0", hair: "#2a3a6e", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["杉野の魔球", 280, "wind"], d1: "魔球で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["杉野の野球嵐", 166, "brave"], d2: "野球の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["杉野の絆", "味方全員が場にいる間、自分のこうげきが1.2倍になる。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_15_NAMES = ["中村莉桜", "なかむらりお", "ナカムラリオ", "中村", "なかむら", "莉桜", "中村莉桜（暗殺教室）", "暗殺教室の中村莉桜", "Rio Nakamura"];
export function b130_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "英語の達人", classId: "hero", elementId: "lovely", subElementId: "thunder", hp: 262, atk: 38, spd: 44, form: "humanoid", species: "ansnakamura", skin: "#ffe3d0", hair: "#f2d06b", primary: "#e8d8b8", secondary: "#ffffff", accent: "#37a8d9", s1: ["中村の英語弾", 278, "lovely"], d1: "英語弾で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["中村の銃撃嵐", 166, "thunder"], d2: "銃撃の嵐で敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["中村の策謀", "勘でクリティカル率が30%になる。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_16_NAMES = ["片岡メグ", "かたおかめぐ", "カタオカメグ", "片岡", "かたおか", "片岡メグ（暗殺教室）", "暗殺教室の片岡メグ", "Meg Kataoka"];
export function b130_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "E組の副委員長", classId: "knight", elementId: "brave", subElementId: "light", hp: 274, atk: 40, spd: 40, form: "humanoid", species: "anskataoka", skin: "#ffe3d0", hair: "#c88a5a", primary: "#6a7a8a", secondary: "#ffffff", accent: "#a8e88a", s1: ["片岡のナイフ術", 284, "brave"], d1: "ナイフ術で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。", s2: ["片岡の号令回復", 126, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["片岡の応援", "場にいる間、味方全体のこうげきが1.15倍になる。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_17_NAMES = ["堀部糸成", "ほりべいとな", "ホリベイトナ", "堀部", "ほりべ", "糸成", "いとな", "堀部糸成（暗殺教室）", "暗殺教室の堀部糸成", "Itona Horibe"];
export function b130_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "触手の少年", classId: "monster", elementId: "dark", subElementId: "wind", hp: 284, atk: 43, spd: 47, form: "humanoid", species: "ansitona", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["糸成の触手", 294, "dark"], d1: "触手で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["糸成の触手嵐", 174, "wind"], d2: "触手の嵐で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["糸成の執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_18_NAMES = ["浅野學峯", "あさのがくほう", "アサノガクホウ", "浅野学峯", "浅野", "あさの", "學峯", "がくほう", "浅野學峯（暗殺教室）", "暗殺教室の浅野學峯", "Gakuho Asano"];
export function b130_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "椚ヶ丘の理事長", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 288, atk: 42, spd: 36, form: "humanoid", species: "ansasano", skin: "#ffe3d0", hair: "#c88a5a", primary: "#3a2a4a", secondary: "#ffffff", accent: "#8a5ac8", s1: ["浅野の支配術", 292, "psycho"], d1: "支配術で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。クールタイム1。", s2: ["浅野の威圧嵐", 172, "dark"], d2: "威圧の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["浅野の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B130_19_NAMES = ["柳沢誇太郎", "やなぎさわこたろう", "ヤナギサワコタロウ", "柳沢", "やなぎさわ", "誇太郎", "柳沢誇太郎（暗殺教室）", "暗殺教室の柳沢誇太郎", "Kotaro Yanagisawa"];
export function b130_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マッドサイエンティスト", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 286, atk: 43, spd: 38, form: "humanoid", species: "ansyanagisawa", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#ffffff", secondary: "#23232e", accent: "#37c8a8", s1: ["柳沢の実験弾", 294, "dark"], d1: "実験弾で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。クールタイム1。", s2: ["柳沢の触手嵐", 174, "psycho"], d2: "触手の嵐で敵全体を遠距離から打つ。20%の確率で相手を毒状態にする。", ab: ["柳沢の吸収", "与えたダメージの25%を吸収して回復する。E組の連携：自分以外の暗殺教室の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH130_CARDS: [string[], (name: string) => GeneratedCard][] = [[B130_0_NAMES, b130_0Card], [B130_1_NAMES, b130_1Card], [B130_2_NAMES, b130_2Card], [B130_3_NAMES, b130_3Card], [B130_4_NAMES, b130_4Card], [B130_5_NAMES, b130_5Card], [B130_6_NAMES, b130_6Card], [B130_7_NAMES, b130_7Card], [B130_8_NAMES, b130_8Card], [B130_9_NAMES, b130_9Card], [B130_10_NAMES, b130_10Card], [B130_11_NAMES, b130_11Card], [B130_12_NAMES, b130_12Card], [B130_13_NAMES, b130_13Card], [B130_14_NAMES, b130_14Card], [B130_15_NAMES, b130_15Card], [B130_16_NAMES, b130_16Card], [B130_17_NAMES, b130_17Card], [B130_18_NAMES, b130_18Card], [B130_19_NAMES, b130_19Card]];
export function batch130Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH130_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ131: 黒執事20枚（セバスチャン・ミカエリス〜チャールズ・フィップス）。同名裸名（セバスチャン・エリザベス・タナカ・アグニ・チャールズ・ウィリアム・ロナルド・エリック・アラン）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み。メイリンのみ絵未生成（生成拒否）、他19枚絵あり。新ギミック「女王の番犬の連携」を追加。新アビリティ・わざバリエーション（状態異常耐性無視・アイテム封じ・状態異常時与ダメ1.5倍・恐怖時全能力+3・回避時攻+3・鏡写し状態異常・全体攻撃一身受け・脱皮回復・味方回復時自己回復・冥界・リフレク・リバース・ダメージ・ランダム3回・激怒・状態異常相手威力1.5倍）を活用。
export const B131_0_NAMES = ["セバスチャン・ミカエリス", "セバスチャンミカエリス", "せばすちゃん・みかえりす", "せばすちゃんみかえりす", "セバスチャン・ミカエリス（黒執事）", "黒執事のセバスチャン・ミカエリス", "Sebastian Michaelis"];
export function b131_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒執事", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 298, atk: 44, spd: 48, form: "humanoid", species: "kshsebastian", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["銀食器の投擲", 286, "dark"], d1: "銀のナイフを敵1体へ遠距離から投げる。20%の確率で相手を恐怖状態にする。恐怖状態の相手への威力が1.5倍になる。", s2: ["執事の銀食器嵐", 174, "faker"], d2: "銀食器の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["悪魔の執事", "自分の攻撃は状態異常耐性・無効化を無視する。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_1_NAMES = ["シエル・ファントムハイヴ", "シエルファントムハイヴ", "しえる・ふぁんとむはいゔ", "しえるふぁんとむはいゔ", "シエル", "しえる", "シエル・ファントムハイヴ（黒執事）", "黒執事のシエル・ファントムハイヴ", "Ciel Phantomhive"];
export function b131_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "女王の番犬", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 262, atk: 38, spd: 40, form: "humanoid", species: "kshciel", skin: "#ffe3d0", hair: "#2a3a5e", primary: "#23232e", secondary: "#ffffff", accent: "#37a8d9", s1: ["ファントムハイヴの銃撃", 282, "psycho"], d1: "拳銃で敵1体を遠距離から撃つ。20%の確率で相手を恐怖状態にする。", s2: ["女王の番犬の霧", 0, "dark"], d2: "場を3ターンの間『冥界』にする。冥界では回復がダメージになる。使用後は2ターン休む。", ab: ["女王の番犬の威圧", "戦闘開始時、相手は2ターンの間アイテムを使えない。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_2_NAMES = ["グレル・サトクリフ", "グレルサトクリフ", "ぐれる・さとくりふ", "ぐれるさとくりふ", "グレル", "ぐれる", "グレル・サトクリフ（黒執事）", "黒執事のグレル・サトクリフ", "Grell Sutcliffe"];
export function b131_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤の死神", classId: "assassin", elementId: "flame", subElementId: "dark", hp: 282, atk: 43, spd: 46, form: "humanoid", species: "kshgrell", skin: "#ffe3d0", hair: "#d92b3a", primary: "#23232e", secondary: "#d92b3a", accent: "#f06292", s1: ["デスサイズ・チェーンソー", 292, "flame"], d1: "チェーンソー型の死神の鎌で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。出血状態の相手への威力が1.5倍になる。", s2: ["赤の死神嵐", 172, "dark"], d2: "赤い嵐で敵全体を遠距離から打つ。30%で相手を激怒状態にする。", ab: ["赤の死神", "状態異常の間、与えるダメージが1.5倍になる。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_3_NAMES = ["葬儀屋", "そうぎや", "ソウギヤ", "アンダーテイカー", "あんだーていかー", "葬儀屋（黒執事）", "黒執事の葬儀屋", "Undertaker"];
export function b131_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説の死神", classId: "assassin", elementId: "horror", subElementId: "dark", hp: 290, atk: 43, spd: 42, form: "humanoid", species: "kshundertaker", skin: "#ffe3d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#6a7a8a", accent: "#8a5ac8", s1: ["葬儀屋の大鎌", 294, "horror"], d1: "巨大な鎌で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["棺桶の嵐", 174, "dark"], d2: "棺桶の嵐で敵全体を遠距離から打つ。20%の確率で相手を呪い状態にする。", ab: ["葬儀屋の笑い", "恐怖状態の間、全能力が3段階上がる。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_4_NAMES = ["エリザベス・ミッドフォード", "エリザベスミッドフォード", "えりざべす・みっどふぉーど", "えりざべすみっどふぉーど", "リジー", "りじー", "エリザベス・ミッドフォード（黒執事）", "黒執事のエリザベス・ミッドフォード", "Elizabeth Midford"];
export function b131_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣の天才", classId: "swordsman", elementId: "brave", subElementId: "light", hp: 270, atk: 41, spd: 44, form: "humanoid", species: "kshelizabeth", skin: "#ffe3d0", hair: "#f2d06b", primary: "#f06292", secondary: "#ffffff", accent: "#f4c92f", s1: ["ミッドフォードの双剣", 288, "brave"], d1: "双剣で敵1体を近距離から斬る。20%の確率で相手を混乱状態にする。", s2: ["令嬢の剣嵐", 170, "light"], d2: "剣の嵐で敵全体を近距離から斬る。20%の確率で相手を興奮状態にする。", ab: ["剣の天才", "攻撃を回避されると、こうげきが3段階上がる。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_5_NAMES = ["劉", "劉（ラウ）", "ラウ", "らう", "劉（黒執事）", "黒執事の劉", "Lau"];
export function b131_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "上海マフィアの首領", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 276, atk: 40, spd: 38, form: "humanoid", species: "kshlau", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e5e4e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["劉の針撃", 284, "faker"], d1: "針で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["劉の反射の霧", 0, "dark"], d2: "このターン自分を攻撃した相手へ、受けたダメージの1.5倍を反射する。使用後は2ターン休む。", ab: ["劉の策謀", "勘でクリティカル率が30%になる。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_6_NAMES = ["藍猫", "らんまお", "ランマオ", "藍猫（黒執事）", "黒執事の藍猫", "Ran-Mao"];
export function b131_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "上海の刺客", classId: "assassin", elementId: "creepy", subElementId: "lovely", hp: 264, atk: 39, spd: 47, form: "humanoid", species: "kshranmao", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a6e", secondary: "#f4c92f", accent: "#f06292", s1: ["藍猫の爪撃", 284, "creepy"], d1: "爪武器で敵1体を近距離から斬る。20%の確率で相手を毒状態にする。", s2: ["藍猫の舞嵐", 166, "lovely"], d2: "舞の嵐で敵全体を近距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["藍猫の鏡", "状態異常になると、目の前の相手も同じ状態異常になる。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_7_NAMES = ["バルドロイ", "ばるどろい", "バルドロイ（黒執事）", "黒執事のバルドロイ", "Baldroy"];
export function b131_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆発料理人", classId: "fighter", elementId: "flame", subElementId: "metal", hp: 288, atk: 42, spd: 34, form: "humanoid", species: "kshbaldroy", skin: "#ffe3d0", hair: "#c88a4a", primary: "#ffffff", secondary: "#6a7a8a", accent: "#e8862a", s1: ["バルドロイの火炎放射", 290, "flame"], d1: "火炎放射で敵1体を遠距離から焼く。20%の確率で相手をやけど状態にする。", s2: ["爆発クッキング嵐", 172, "metal"], d2: "爆発の嵐で敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["料理人の盾", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_8_NAMES = ["フィニアン", "ふぃにあん", "フィニアン（黒執事）", "黒執事のフィニアン", "Finnian"];
export function b131_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怪力の庭師", classId: "fighter", elementId: "earth", subElementId: "wind", hp: 274, atk: 42, spd: 36, form: "humanoid", species: "kshfinnian", skin: "#ffe3d0", hair: "#f2d06b", primary: "#8a6a4a", secondary: "#ffffff", accent: "#37a88a", s1: ["フィニアンの怪力投げ", 290, "earth"], d1: "怪力で敵1体を近距離から投げ飛ばす。20%の確率で相手を麻痺状態にする。", s2: ["庭師の石嵐", 168, "wind"], d2: "石の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["フィニアンの巨躯", "受けるダメージが常に20%減る。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_9_NAMES = ["メイリン", "めいりん", "メイリン（黒執事）", "黒執事のメイリン", "Mey-Rin"];
export function b131_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眼鏡のメイド", classId: "assassin", elementId: "metal", subElementId: "lovely", hp: 262, atk: 39, spd: 45, form: "humanoid", species: "kshmeirin", skin: "#ffe3d0", hair: "#8a2a3a", primary: "#23232e", secondary: "#ffffff", accent: "#f06292", s1: ["メイリンの二丁拳銃", 284, "metal"], d1: "二丁拳銃で敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["メイドの乱射", 96, "lovely"], d2: "ランダムな相手へ3回攻撃する。", ab: ["メイリンの悪戯", "攻撃が当たったとき、25%の確率で相手を混乱状態にする。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_10_NAMES = ["タナカ（黒執事）", "タナカ", "たなか", "田中", "黒執事のタナカ", "Tanaka"];
export function b131_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ファントムハイヴ家の執事", classId: "knight", elementId: "light", subElementId: "brave", hp: 268, atk: 38, spd: 32, form: "humanoid", species: "kshtanaka", skin: "#ffe3d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["田中の柔術", 280, "brave"], d1: "柔術で敵1体を近距離から投げる。20%の確率で相手を恐怖状態にする。", s2: ["お茶の時間回復", 124, "light"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["田中の癒し手", "場にいる間、味方全体が毎ターン少しずつ回復する。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_11_NAMES = ["スネーク", "すねーく", "スネーク（黒執事）", "黒執事のスネーク", "Snake"];
export function b131_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蛇使いのサーカス団員", classId: "assassin", elementId: "creepy", subElementId: "dark", hp: 266, atk: 40, spd: 43, form: "humanoid", species: "kshsnake", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#3a4a3a", secondary: "#23232e", accent: "#f4c92f", s1: ["スネークの毒牙", 284, "creepy"], d1: "毒蛇の牙で敵1体を近距離から噛む。20%の確率で相手を毒状態にする。毒状態の相手への威力が1.5倍になる。", s2: ["蛇たちの嵐", 168, "dark"], d2: "蛇の群れで敵全体を遠距離から襲う。20%の確率で相手を毒状態にする。", ab: ["蛇の脱皮", "状態異常が治るとHPが最大HPの1/4回復する。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_12_NAMES = ["エリック・スリングビー", "エリックスリングビー", "えりっく・すりんぐびー", "えりっくすりんぐびー", "エリック・スリングビー（黒執事）", "黒執事のエリック・スリングビー", "Eric Slingby"];
export function b131_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死神", classId: "assassin", elementId: "metal", subElementId: "dark", hp: 280, atk: 42, spd: 41, form: "humanoid", species: "ksheric", skin: "#ffe3d0", hair: "#f2d06b", primary: "#23232e", secondary: "#ffffff", accent: "#8a8a9a", s1: ["死神の鋸刃", 290, "metal"], d1: "鋸刃の鎌で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["魂回収の嵐", 170, "dark"], d2: "魂回収の嵐で敵全体を遠距離から打つ。20%の確率で相手を呪い状態にする。", ab: ["エリックの執念", "攻撃を受けて生き残ったとき、自分のこうげきが1段階アップする。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_13_NAMES = ["アラン・ハンフリーズ", "アランハンフリーズ", "あらん・はんふりーず", "あらんはんふりーず", "アラン・ハンフリーズ（黒執事）", "黒執事のアラン・ハンフリーズ", "Alan Humphries"];
export function b131_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優しい死神", classId: "priest", elementId: "light", subElementId: "psycho", hp: 264, atk: 38, spd: 39, form: "humanoid", species: "kshalan", skin: "#ffe3d0", hair: "#c88a5a", primary: "#23232e", secondary: "#ffffff", accent: "#a8e88a", s1: ["アランの死神鎌", 280, "light"], d1: "死神の鎌で敵1体を近距離から斬る。20%の確率で相手を封印状態にする。", s2: ["記録の逆転", 0, "psycho"], d2: "場を3ターンの間『リバース』にする。リバースではすばやさの低い順に行動する。使用後は2ターン休む。", ab: ["アランの応援", "場にいる間、味方全体のこうげきが1.15倍になる。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_14_NAMES = ["ロナルド・ノックス", "ロナルドノックス", "ろなるど・のっくす", "ろなるどのっくす", "ロナルド・ノックス（黒執事）", "黒執事のロナルド・ノックス", "Ronald Knox"];
export function b131_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陽気な死神", classId: "fighter", elementId: "wind", subElementId: "metal", hp: 268, atk: 39, spd: 46, form: "humanoid", species: "kshronald", skin: "#ffe3d0", hair: "#f2d06b", primary: "#23232e", secondary: "#ffffff", accent: "#37a8d9", s1: ["ロナルドの芝刈り機", 284, "wind"], d1: "芝刈り機型の鎌で敵1体を近距離から斬る。20%の確率で相手を混乱状態にする。", s2: ["残業ペナルティ", 160, "metal"], d2: "すばやさが最も高いカードへダメージを与える（敵味方問わない）。使用後は1ターン休む。", ab: ["ロナルドの先手", "すばやさに関係なく先に行動する。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_15_NAMES = ["ウィリアム・T・スピアーズ", "ウィリアムTスピアーズ", "うぃりあむ・てぃー・すぴあーず", "うぃりあむてぃーすぴあーず", "ウィリアム・T・スピアーズ（黒執事）", "黒執事のウィリアム・T・スピアーズ", "William T. Spears"];
export function b131_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死神派遣協会の管理職", classId: "knight", elementId: "metal", subElementId: "psycho", hp: 284, atk: 43, spd: 40, form: "humanoid", species: "kshwilliam", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#8a8a9a", s1: ["ウィリアムの伸縮鎌", 292, "metal"], d1: "伸縮する鎌で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。封印状態の相手への威力が1.5倍になる。クールタイム1。", s2: ["残業命令の嵐", 172, "psycho"], d2: "命令の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["ウィリアムの威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_16_NAMES = ["アグニ（黒執事）", "アグニ", "あぐに", "黒執事のアグニ", "Agni"];
export function b131_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神の右手", classId: "knight", elementId: "flame", subElementId: "brave", hp: 278, atk: 42, spd: 38, form: "humanoid", species: "kshagni", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#2e5e4e", secondary: "#f4c92f", accent: "#e8862a", s1: ["アグニの神の右手", 290, "flame"], d1: "神の右手で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["アグニのカレー回復", 126, "flame"], d2: "味方全体のHPを回復する。クールタイム2。", ab: ["神の右手の祈り", "味方のHPを回復すると、自分もその半分回復する。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_17_NAMES = ["ソーマ・アスマン・カダール", "ソーマアスマンカダール", "そーま・あすまん・かだーる", "そーまあすまんかだーる", "ソーマ", "そーま", "ソーマ・アスマン・カダール（黒執事）", "黒執事のソーマ・アスマン・カダール", "Soma Asman Kadar"];
export function b131_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベンガルの王子", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 266, atk: 38, spd: 37, form: "humanoid", species: "kshsoma", skin: "#ffe3d0", hair: "#8a5ac8", primary: "#ffffff", secondary: "#f4c92f", accent: "#f06292", s1: ["ソーマの剣舞", 280, "lovely"], d1: "剣舞で敵1体を近距離から斬る。20%の確率で相手を興奮状態にする。", s2: ["王子の号令嵐", 166, "flame"], d2: "号令の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["ソーマの応援", "場にいる間、味方全体のこうげきが1.15倍になる。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_18_NAMES = ["チャールズ・グレイ", "チャールズグレイ", "ちゃーるず・ぐれい", "ちゃーるずぐれい", "グレイ", "ぐれい", "チャールズ・グレイ（黒執事）", "黒執事のチャールズ・グレイ", "Charles Grey"];
export function b131_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "女王の執事", classId: "swordsman", elementId: "brave", subElementId: "metal", hp: 276, atk: 42, spd: 47, form: "humanoid", species: "kshgrey", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#ffffff", secondary: "#23232e", accent: "#37a8d9", s1: ["グレイの双剣", 290, "brave"], d1: "双剣で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["女王の騎士嵐", 170, "metal"], d2: "剣の嵐で敵全体を近距離から斬る。20%の確率で相手を混乱状態にする。", ab: ["グレイの先手", "すばやさに関係なく先に行動する。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B131_19_NAMES = ["チャールズ・フィップス", "チャールズフィップス", "ちゃーるず・ふぃっぷす", "ちゃーるずふぃっぷす", "フィップス", "ふぃっぷす", "チャールズ・フィップス（黒執事）", "黒執事のチャールズ・フィップス", "Charles Phipps"];
export function b131_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "女王の執事", classId: "swordsman", elementId: "ice", subElementId: "metal", hp: 274, atk: 41, spd: 44, form: "humanoid", species: "kshphipps", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#ffffff", secondary: "#23232e", accent: "#7cc7ff", s1: ["フィップスの剣撃", 288, "ice"], d1: "剣で敵1体を近距離から斬る。20%の確率で相手を凍結状態にする。凍結状態の相手への威力が1.5倍になる。", s2: ["白の騎士嵐", 168, "metal"], d2: "剣の嵐で敵全体を遠距離から打つ。20%の確率で相手を凍結状態にする。", ab: ["フィップスの巨躯", "受けるダメージが常に20%減る。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH131_CARDS: [string[], (name: string) => GeneratedCard][] = [[B131_0_NAMES, b131_0Card], [B131_1_NAMES, b131_1Card], [B131_2_NAMES, b131_2Card], [B131_3_NAMES, b131_3Card], [B131_4_NAMES, b131_4Card], [B131_5_NAMES, b131_5Card], [B131_6_NAMES, b131_6Card], [B131_7_NAMES, b131_7Card], [B131_8_NAMES, b131_8Card], [B131_9_NAMES, b131_9Card], [B131_10_NAMES, b131_10Card], [B131_11_NAMES, b131_11Card], [B131_12_NAMES, b131_12Card], [B131_13_NAMES, b131_13Card], [B131_14_NAMES, b131_14Card], [B131_15_NAMES, b131_15Card], [B131_16_NAMES, b131_16Card], [B131_17_NAMES, b131_17Card], [B131_18_NAMES, b131_18Card], [B131_19_NAMES, b131_19Card]];
export function batch131Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH131_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ132: 黒執事残り11枚（ヴィンセント・ファントムハイヴ〜ヴォルフラム・ゲルツ、スネーク重複無視）＋トモちゃんは女の子！9枚（相沢智〜久保田の母）。同名裸名（ヴィンセント・レイチェル・クローディア・ジョーカー・ビースト・ピーター・ウェンディ・リアン・みすず・キャロル・こうすけ・淳一郎）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み。全20枚絵あり。黒執事ギミック「女王の番犬の連携」を拡張し、新ギミック「幼なじみの絆」を追加。新アビリティ・わざバリエーション（状態異常時与ダメ1.5倍・看破・鏡写し・アイテム封じ・慈愛・回避時攻+3・絆の守り・全体攻撃一身受け・変身狩り・耐性無視・脱皮回復・毎ターン回復・冥界・リバース・リフレク・ダメージ・ランダム3回・激怒・状態異常相手威力1.5倍）を活用。
export const B132_0_NAMES = ["ヴィンセント・ファントムハイヴ", "ヴィンセントファントムハイヴ", "ゔぃんせんと・ふぁんとむはいゔ", "ゔぃんせんとふぁんとむはいゔ", "ヴィンセント・ファントムハイヴ（黒執事）", "黒執事のヴィンセント・ファントムハイヴ", "Vincent Phantomhive"];
export function b132_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "先代の女王の番犬", classId: "knight", elementId: "dark", subElementId: "brave", hp: 292, atk: 43, spd: 41, form: "humanoid", species: "kshvincent", skin: "#ffe3d0", hair: "#1a2438", primary: "#23232e", secondary: "#ffffff", accent: "#37a8d9", s1: ["ファントムハイヴの剣撃", 290, "dark"], d1: "剣で敵1体を近距離から斬る。20%の確率で相手を恐怖状態にする。恐怖状態の相手への威力が1.5倍になる。", s2: ["番犬の号令嵐", 172, "brave"], d2: "号令の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["先代番犬の威圧", "戦闘開始時、相手は2ターンの間アイテムを使えない。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_1_NAMES = ["レイチェル・ファントムハイヴ", "レイチェルファントムハイヴ", "れいちぇる・ふぁんとむはいゔ", "れいちぇるふぁんとむはいゔ", "レイチェル・ファントムハイヴ（黒執事）", "黒執事のレイチェル・ファントムハイヴ", "Rachel Phantomhive"];
export function b132_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優しき伯爵夫人", classId: "priest", elementId: "lovely", subElementId: "light", hp: 262, atk: 37, spd: 34, form: "humanoid", species: "kshrachel", skin: "#ffe3d0", hair: "#e8b06a", primary: "#a8d8f0", secondary: "#ffffff", accent: "#f06292", s1: ["伯爵夫人の祈り回復", 126, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["薔薇園の嵐", 168, "lovely"], d2: "薔薇の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["母の慈愛", "味方のHPを回復すると、自分もその半分回復する。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_2_NAMES = ["クローディア・ファントムハイヴ", "クローディアファントムハイヴ", "くろーでぃあ・ふぁんとむはいゔ", "くろーでぃあふぁんとむはいゔ", "クローディア・ファントムハイヴ（黒執事）", "黒執事のクローディア・ファントムハイヴ", "Claudia Phantomhive"];
export function b132_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "喪服の女王の番犬", classId: "mage", elementId: "horror", subElementId: "dark", hp: 284, atk: 42, spd: 38, form: "humanoid", species: "kshclaudia", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#3a3a4a", accent: "#8a5ac8", s1: ["喪服の鞭撃", 288, "horror"], d1: "鞭で敵1体を近距離から打つ。20%の確率で相手を呪い状態にする。", s2: ["冥界の霧", 0, "dark"], d2: "場を3ターンの間『冥界』にする。冥界では回復がダメージになる。使用後は2ターン休む。", ab: ["番犬の呪い", "状態異常になると、目の前の相手も同じ状態異常になる。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_3_NAMES = ["ディーデリヒ", "でぃーでりひ", "ディーデリヒ（黒執事）", "黒執事のディーデリヒ", "Diedrich"];
export function b132_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ドイツの貴族", classId: "knight", elementId: "metal", subElementId: "earth", hp: 280, atk: 41, spd: 36, form: "humanoid", species: "kshdiedrich", skin: "#ffe3d0", hair: "#2a2a2a", primary: "#2e5e4e", secondary: "#23232e", accent: "#f4c92f", s1: ["ディーデリヒの射撃", 286, "metal"], d1: "銃で敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["銀の盆嵐", 168, "earth"], d2: "銀食器の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["貴族の看破", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
// 裸名「ジョーカー」「じょーかー」は登録しない: ペルソナ5の
// ジョーカー【SSR】HP980 (series-defs-9 smtjoker) が先に出る。
// 裸名は collisions.ts の候補選択 (ペルソナ5/黒執事) 経由。
export const B132_4_NAMES = ["ジョーカー（黒執事）", "黒執事のジョーカー", "Joker (Black Butler)"];
export function b132_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "サーカスの座長", classId: "assassin", elementId: "faker", subElementId: "flame", hp: 278, atk: 42, spd: 45, form: "humanoid", species: "kshjoker", skin: "#ffe3d0", hair: "#e8862a", primary: "#6a3a8a", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ジョーカーの骨手", 288, "faker"], d1: "骨の義手で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["ジャグリング嵐", 96, "flame"], d2: "ランダムな相手へ3回攻撃する。", ab: ["座長の悪戯", "自分の攻撃は状態異常耐性・無効化を無視する。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_5_NAMES = ["ビースト（黒執事）", "ビースト", "びーすと", "黒執事のビースト", "Beast (Black Butler)"];
export function b132_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "猛獣使い", classId: "fighter", elementId: "brave", subElementId: "horror", hp: 286, atk: 43, spd: 39, form: "humanoid", species: "kshbeast", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#8a2a3a", accent: "#d92b3a", s1: ["ビーストの鞭撃", 290, "brave"], d1: "鞭で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。出血状態の相手への威力が1.5倍になる。", s2: ["猛獣の咆哮嵐", 172, "horror"], d2: "咆哮の嵐で敵全体を遠距離から打つ。30%で相手を激怒状態にする。", ab: ["猛獣使いの怒り", "状態異常の間、与えるダメージが1.5倍になる。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_6_NAMES = ["ドール", "どーる", "ドール（黒執事）", "黒執事のドール", "そばかす", "Doll (Black Butler)"];
export function b132_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "綱渡りの少女", classId: "assassin", elementId: "wind", subElementId: "lovely", hp: 260, atk: 38, spd: 48, form: "humanoid", species: "kshdoll", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#ffffff", secondary: "#f7c8d8", accent: "#37a8d9", s1: ["ドールの綱渡り蹴り", 282, "wind"], d1: "綱の上から敵1体を近距離から蹴る。20%の確率で相手を混乱状態にする。", s2: ["白薔薇の嵐", 166, "lovely"], d2: "白薔薇の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["綱渡りの回避", "攻撃を回避されると、こうげきが3段階上がる。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_7_NAMES = ["ピーター（黒執事）", "ピーター", "ぴーたー", "黒執事のピーター", "Peter (Black Butler)"];
export function b132_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空中ブランコの少年", classId: "fighter", elementId: "wind", subElementId: "brave", hp: 258, atk: 38, spd: 47, form: "humanoid", species: "kshpeter", skin: "#ffe3d0", hair: "#f2d06b", primary: "#37a88a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ピーターの空中蹴り", 280, "wind"], d1: "空中ブランコから敵1体を近距離から蹴る。20%の確率で相手を混乱状態にする。", s2: ["ブランコ嵐", 164, "brave"], d2: "ブランコの嵐で敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["空中ブランコの連携", "自分以外の味方の能力が1段階上がっているごとに、ぼうぎょが上がって受けるダメージが3%減る。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_8_NAMES = ["ウェンディ（黒執事）", "ウェンディ", "うぇんでぃ", "黒執事のウェンディ", "Wendy (Black Butler)"];
export function b132_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空中ブランコの少女", classId: "fighter", elementId: "lovely", subElementId: "wind", hp: 258, atk: 38, spd: 46, form: "humanoid", species: "kshwendy", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#f06292", secondary: "#23232e", accent: "#f4c92f", s1: ["ウェンディの空中蹴り", 280, "lovely"], d1: "空中ブランコから敵1体を近距離から蹴る。20%の確率で相手を興奮状態にする。", s2: ["逆転のブランコ", 0, "wind"], d2: "場を3ターンの間『リバース』にする。リバースではすばやさの低い順に行動する。使用後は2ターン休む。", ab: ["空中ブランコの快癒", "状態異常が治るとHPが最大HPの1/4回復する。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_9_NAMES = ["リアン・ストーカー", "リアンストーカー", "りあん・すとーかー", "りあんすとーかー", "リアン・ストーカー（黒執事）", "黒執事のリアン・ストーカー", "Ryan Stoker"];
export function b132_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "社交界の寵児", classId: "mage", elementId: "light", subElementId: "faker", hp: 270, atk: 40, spd: 40, form: "humanoid", species: "kshstoker", skin: "#ffe3d0", hair: "#c8b8e8", primary: "#ffffff", secondary: "#23232e", accent: "#8a5ac8", s1: ["ストーカーの剣撃", 284, "light"], d1: "剣で敵1体を近距離から斬る。20%の確率で相手を混乱状態にする。", s2: ["晩餐会の嵐", 168, "faker"], d2: "晩餐の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["社交界の盾", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_10_NAMES = ["ヴォルフラム・ゲルツ", "ヴォルフラムゲルツ", "ゔぉるふらむ・げるつ", "ゔぉるふらむげるつ", "ヴォルフラム", "ゔぉるふらむ", "ヴォルフラム・ゲルツ（黒執事）", "黒執事のヴォルフラム・ゲルツ", "Wolfram Gelzer"];
export function b132_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狼の軍人執事", classId: "fighter", elementId: "metal", subElementId: "brave", hp: 290, atk: 44, spd: 37, form: "humanoid", species: "kshwolfram", skin: "#ffe3d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#2e5e4e", accent: "#37a8d9", s1: ["ヴォルフラムの射撃", 292, "metal"], d1: "銃で敵1体を遠距離から撃つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["狼の嵐", 170, "brave"], d2: "狼の嵐で敵全体を近距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["狼の変身狩り", "変身後・合体後・メガシンカした相手へのダメージが2倍になる（オルギア・覚醒には効かない）。女王の番犬の連携：自分以外の黒執事の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_11_NAMES = ["相沢智", "あいざわとも", "智", "とも", "トモちゃん", "相沢智（トモちゃんは女の子！）", "トモちゃんは女の子！の相沢智", "Tomo Aizawa"];
export function b132_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ボーイッシュな少女", classId: "fighter", elementId: "brave", subElementId: "flame", hp: 282, atk: 43, spd: 44, form: "humanoid", species: "tomotomo", skin: "#ffe3d0", hair: "#d92b3a", primary: "#2e7d4e", secondary: "#ffffff", accent: "#d92b3a", s1: ["トモの空手拳", 290, "brave"], d1: "空手の拳で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["トモの回し蹴り嵐", 170, "flame"], d2: "回し蹴りの嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["トモの闘志", "状態異常の間、与えるダメージが1.5倍になる。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_12_NAMES = ["久保田淳一郎", "くぼたじゅんいちろう", "淳一郎", "じゅんいちろう", "ジュン", "久保田淳一郎（トモちゃんは女の子！）", "トモちゃんは女の子！の久保田淳一郎", "Junichiro Kubota"];
export function b132_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鈍感な幼なじみ", classId: "fighter", elementId: "brave", subElementId: "earth", hp: 286, atk: 42, spd: 38, form: "humanoid", species: "tomojun", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e7d4e", secondary: "#ffffff", accent: "#8a5a3a", s1: ["淳一郎の空手拳", 288, "brave"], d1: "空手の拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["鈍感ペナルティ", 160, "earth"], d2: "すばやさが最も高いカードへダメージを与える（敵味方問わない）。使用後は1ターン休む。", ab: ["鈍感の看破", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_13_NAMES = ["群堂みすず", "ぐんどうみすず", "みすず", "群堂みすず（トモちゃんは女の子！）", "トモちゃんは女の子！の群堂みすず", "Misuzu Gundo"];
export function b132_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "毒舌な親友", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 262, atk: 39, spd: 40, form: "humanoid", species: "tomomisuzu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2e7d4e", secondary: "#ffffff", accent: "#8a5ac8", s1: ["みすずの毒舌", 284, "dark"], d1: "毒舌で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。呪い状態の相手への威力が1.5倍になる。", s2: ["みすずの策謀嵐", 166, "psycho"], d2: "策謀の嵐で敵全体を遠距離から打つ。30%で相手を激怒状態にする。", ab: ["みすずの鏡", "状態異常になると、目の前の相手も同じ状態異常になる。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_14_NAMES = ["キャロル・オールストン", "キャロルオールストン", "きゃろる・おーるすとん", "きゃろるおーるすとん", "キャロル", "きゃろる", "キャロル・オールストン（トモちゃんは女の子！）", "トモちゃんは女の子！のキャロル・オールストン", "Carol Olston"];
export function b132_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "英国のお嬢様", classId: "priest", elementId: "lovely", subElementId: "light", hp: 266, atk: 38, spd: 36, form: "humanoid", species: "tomocarol", skin: "#ffe3d0", hair: "#f2d06b", primary: "#2e7d4e", secondary: "#ffffff", accent: "#f06292", s1: ["キャロルの微笑み回復", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["キャロルの花嵐", 166, "lovely"], d2: "花の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["キャロルの慈愛", "味方のHPを回復すると、自分もその半分回復する。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_15_NAMES = ["御崎光助", "みさきこうすけ", "光助", "こうすけ", "御崎光助（トモちゃんは女の子！）", "トモちゃんは女の子！の御崎光助", "Kosuke Misaki"];
export function b132_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "イケメン御曹司", classId: "hero", elementId: "light", subElementId: "lovely", hp: 268, atk: 39, spd: 42, form: "humanoid", species: "tomokosuke", skin: "#ffe3d0", hair: "#f2d06b", primary: "#2e7d4e", secondary: "#6a2a3a", accent: "#37a8d9", s1: ["光助の微笑み撃", 282, "light"], d1: "微笑みの光で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["御曹司の反射", 0, "lovely"], d2: "このターン自分を攻撃した相手へ、受けたダメージの1.5倍を反射する。使用後は2ターン休む。", ab: ["光助の空振り怒り", "攻撃を回避されると、こうげきが3段階上がる。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_16_NAMES = ["田辺達巳", "たなべたつみ", "達巳", "たつみ", "田辺達巳（トモちゃんは女の子！）", "トモちゃんは女の子！の田辺達巳", "Tatsumi Tanabe"];
export function b132_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "みすずに片思い", classId: "fighter", elementId: "earth", subElementId: "brave", hp: 264, atk: 39, spd: 39, form: "humanoid", species: "tomotatsumi", skin: "#ffe3d0", hair: "#8a5a3a", primary: "#2e7d4e", secondary: "#e8d8b0", accent: "#e8862a", s1: ["達巳の告白拳", 282, "earth"], d1: "告白の拳で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["達巳の熱意嵐", 96, "brave"], d2: "ランダムな相手へ3回攻撃する。", ab: ["達巳の快癒", "状態異常が治るとHPが最大HPの1/4回復する。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_17_NAMES = ["相沢五郎", "あいざわごろう", "五郎", "ごろう", "相沢五郎（トモちゃんは女の子！）", "トモちゃんは女の子！の相沢五郎", "Goro Aizawa"];
export function b132_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空手道場の師範", classId: "fighter", elementId: "brave", subElementId: "flame", hp: 296, atk: 44, spd: 35, form: "humanoid", species: "tomogoro", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["五郎の正拳突き", 294, "brave"], d1: "正拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["師範の咆哮嵐", 172, "flame"], d2: "咆哮の嵐で敵全体を遠距離から打つ。30%で相手を激怒状態にする。", ab: ["師範の盾", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_18_NAMES = ["相沢あけみ", "あいざわあけみ", "あけみ", "相沢あけみ（トモちゃんは女の子！）", "トモちゃんは女の子！の相沢あけみ", "Akemi Aizawa"];
export function b132_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "トモそっくりの母", classId: "fighter", elementId: "flame", subElementId: "brave", hp: 276, atk: 41, spd: 41, form: "humanoid", species: "tomoakemi", skin: "#ffe3d0", hair: "#d92b3a", primary: "#2e5e4e", secondary: "#3a6ea8", accent: "#f06292", s1: ["あけみの張り手", 286, "flame"], d1: "張り手で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["あけみのからかい嵐", 168, "brave"], d2: "からかいの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["あけみの大地の恵み", "毎ターン終了時、HPが70回復する。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B132_19_NAMES = ["久保田の母", "くぼたのはは", "久保田の母（トモちゃんは女の子！）", "トモちゃんは女の子！の久保田の母", "Junichiro Kubota's Mother"];
export function b132_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優しいお母さん", classId: "priest", elementId: "light", subElementId: "lovely", hp: 260, atk: 37, spd: 33, form: "humanoid", species: "tomokubotamama", skin: "#ffe3d0", hair: "#3a2a1a", primary: "#f2e3a0", secondary: "#ffffff", accent: "#f06292", s1: ["お母さんのお茶回復", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["お母さんの小言嵐", 164, "lovely"], d2: "小言の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["お母さんの絆の守り", "自分以外の味方の能力が1段階上がっているごとに、ぼうぎょが上がって受けるダメージが3%減る。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const BATCH132_CARDS: [string[], (name: string) => GeneratedCard][] = [[B132_0_NAMES, b132_0Card], [B132_1_NAMES, b132_1Card], [B132_2_NAMES, b132_2Card], [B132_3_NAMES, b132_3Card], [B132_4_NAMES, b132_4Card], [B132_5_NAMES, b132_5Card], [B132_6_NAMES, b132_6Card], [B132_7_NAMES, b132_7Card], [B132_8_NAMES, b132_8Card], [B132_9_NAMES, b132_9Card], [B132_10_NAMES, b132_10Card], [B132_11_NAMES, b132_11Card], [B132_12_NAMES, b132_12Card], [B132_13_NAMES, b132_13Card], [B132_14_NAMES, b132_14Card], [B132_15_NAMES, b132_15Card], [B132_16_NAMES, b132_16Card], [B132_17_NAMES, b132_17Card], [B132_18_NAMES, b132_18Card], [B132_19_NAMES, b132_19Card]];
export function batch132Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH132_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
// バッチ133: トモちゃんは女の子！残り4枚（キャロルの母〜群堂の母）＋ノーゲーム・ノーライフ16枚（空〜シンク・ニルヴァレン）。フィー・ニルヴァレンはフィール・ニルヴァレンの愛称のため同一人物として1枚に統合し、シンク・ニルヴァレンまで繰り上げ。同名裸名（空・白・テト）は作品選択候補経由、既存カード上書きなし。ふりがな・フリガナ・中点なしでも召喚可。各キャラ画像を1人ずつ画像検索して参考に生成ドット絵（背景あり・顔可視・頭全体画面内・上見切れなし）、顔・髪型・特徴を照合済み。全20枚絵あり。トモちゃんギミック「幼なじみの絆」を拡張し、新ギミック「十の盟約」を追加。
export const B133_0_NAMES = ["キャロルの母", "きゃろるのはは", "フェリス・オールストン", "フェリスオールストン", "ふぇりす・おーるすとん", "ふぇりすおーるすとん", "キャロルの母（トモちゃんは女の子！）", "トモちゃんは女の子！のキャロルの母", "Ferris Olston"];
export function b133_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "姉のような母", classId: "priest", elementId: "lovely", subElementId: "light", hp: 264, atk: 38, spd: 36, form: "humanoid", species: "tomocarolmama", skin: "#ffe3d0", hair: "#f2d06b", primary: "#f7c8d8", secondary: "#ffffff", accent: "#f06292", s1: ["フェリスの微笑み回復", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["オールストン家の花嵐", 168, "lovely"], d2: "花の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["母の慈愛", "味方のHPを回復すると、自分もその半分回復する。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_1_NAMES = ["御崎の母", "みさきのはは", "御崎の母（トモちゃんは女の子！）", "トモちゃんは女の子！の御崎の母", "Kosuke Misaki's Mother"];
export function b133_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "御曹司の母", classId: "priest", elementId: "light", subElementId: "lovely", hp: 262, atk: 37, spd: 34, form: "humanoid", species: "tomomisakimama", skin: "#ffe3d0", hair: "#c88a5a", primary: "#e8d8b0", secondary: "#ffffff", accent: "#f06292", s1: ["お茶会の回復", 124, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["御崎家の小言嵐", 164, "lovely"], d2: "小言の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["母の絆の守り", "自分以外の味方の能力が1段階上がっているごとに、ぼうぎょが上がって受けるダメージが3%減る。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_2_NAMES = ["群堂の父", "ぐんどうのちち", "群堂の父（トモちゃんは女の子！）", "トモちゃんは女の子！の群堂の父", "Misuzu Gundo's Father"];
export function b133_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "穏やかな父", classId: "fighter", elementId: "earth", subElementId: "brave", hp: 278, atk: 40, spd: 35, form: "humanoid", species: "tomogundopapa", skin: "#ffe3d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#3a3a4a", accent: "#37a8d9", s1: ["父の帰宅拳", 284, "earth"], d1: "拳で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["父の説教嵐", 166, "brave"], d2: "説教の嵐で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["父の看破", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_3_NAMES = ["群堂の母", "ぐんどうのはは", "群堂みさき", "ぐんどうみさき", "群堂の母（トモちゃんは女の子！）", "トモちゃんは女の子！の群堂の母", "Misaki Gundo"];
export function b133_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "みすずの母", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 270, atk: 40, spd: 40, form: "humanoid", species: "tomogundomama", skin: "#ffe3d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#8a5ac8", s1: ["みさきの毒舌", 286, "dark"], d1: "毒舌で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。呪い状態の相手への威力が1.5倍になる。", s2: ["母の策謀嵐", 168, "psycho"], d2: "策謀の嵐で敵全体を遠距離から打つ。30%で相手を激怒状態にする。", ab: ["母の鏡", "状態異常になると、目の前の相手も同じ状態異常になる。幼なじみの絆：自分以外のトモちゃんは女の子！の味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_4_NAMES = ["空（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフの空", "そら（ノーゲーム・ノーライフ）", "Sora (No Game No Life)"];
export function b133_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空白の兄", classId: "hero", elementId: "psycho", subElementId: "faker", hp: 276, atk: 42, spd: 44, form: "humanoid", species: "ngnlsora", skin: "#ffe3d0", hair: "#8a3a2a", primary: "#f4c92f", secondary: "#23232e", accent: "#d92b3a", s1: ["空の読み切り", 292, "psycho"], d1: "相手の手を読み切り、敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["人類種の逆転劇", 170, "faker"], d2: "逆転の策で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["空白の兄の威圧", "戦闘開始時、相手は2ターンの間アイテムを使えない。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_5_NAMES = ["白（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフの白", "しろ（ノーゲーム・ノーライフ）", "Shiro (No Game No Life)"];
export function b133_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空白の妹", classId: "mage", elementId: "ice", subElementId: "psycho", hp: 258, atk: 40, spd: 42, form: "humanoid", species: "ngnlshiro", skin: "#ffe3d0", hair: "#d8e8f8", primary: "#6a4a9a", secondary: "#ffffff", accent: "#d92b3a", s1: ["白の完全計算", 290, "ice"], d1: "完全な計算で敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。凍結状態の相手への威力が1.5倍になる。", s2: ["白の演算嵐", 96, "psycho"], d2: "ランダムな相手へ3回攻撃する。", ab: ["白の勘", "勘でクリティカル率が30%になる。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_6_NAMES = ["ステファニー・ドーラ", "ステファニードーラ", "すてふぁにー・どーら", "すてふぁにーどーら", "ステフ", "すてふ", "ステファニー・ドーラ（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのステファニー・ドーラ", "Stephanie Dola"];
export function b133_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エルキアの苦労人", classId: "priest", elementId: "lovely", subElementId: "light", hp: 266, atk: 38, spd: 38, form: "humanoid", species: "ngnlsteph", skin: "#ffe3d0", hair: "#e85a7a", primary: "#ffffff", secondary: "#37a8d9", accent: "#f4c92f", s1: ["ステフの内政回復", 126, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["ステフの書類嵐", 168, "lovely"], d2: "書類の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ステフの慈愛", "味方のHPを回復すると、自分もその半分回復する。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_7_NAMES = ["ジブリール", "じぶりーる", "ジブリール（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのジブリール", "Jibril"];
export function b133_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天翼種の番外個体", classId: "mage", elementId: "wind", subElementId: "light", hp: 292, atk: 44, spd: 48, form: "humanoid", species: "ngnljibril", skin: "#ffe3d0", hair: "#f28ab8", primary: "#ffffff", secondary: "#8a5ac8", accent: "#f4c92f", s1: ["ジブリールの天撃", 294, "wind"], d1: "天翼の力で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["ジブリールの知識嵐", 172, "light"], d2: "知識の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["天翼種の耐性無視", "自分の攻撃は状態異常耐性・無効化を無視する。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_8_NAMES = ["初瀬いづな", "はつせいづな", "いづな", "初瀬いづな（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフの初瀬いづな", "Izuna Hatsuse"];
export function b133_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "獣人種の少女", classId: "fighter", elementId: "brave", subElementId: "wind", hp: 268, atk: 41, spd: 49, form: "humanoid", species: "ngnlizuna", skin: "#ffe3d0", hair: "#2a3a6e", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["いづなの血壊", 290, "brave"], d1: "血壊の拳で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["いづなの疾風嵐", 168, "wind"], d2: "疾風の嵐で敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["血壊の闘志", "状態異常の間、与えるダメージが1.5倍になる。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_9_NAMES = ["初瀬いの", "はつせいの", "いの", "初瀬いの（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフの初瀬いの", "Ino Hatsuse"];
export function b133_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "獣人種の長老", classId: "fighter", elementId: "earth", subElementId: "brave", hp: 296, atk: 44, spd: 36, form: "humanoid", species: "ngnlino", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#3a4a6e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["いのの剛拳", 294, "earth"], d1: "剛拳で敵1体を近距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["いのの咆哮嵐", 172, "brave"], d2: "咆哮の嵐で敵全体を近距離から打つ。30%で相手を激怒状態にする。", ab: ["長老の盾", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_10_NAMES = ["クラミー・ツェル", "クラミーツェル", "くらみー・つぇる", "くらみーつぇる", "クラミー", "くらみー", "クラミー・ツェル（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのクラミー・ツェル", "Chlammy Zell"];
export function b133_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王位を狙う少女", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 264, atk: 40, spd: 41, form: "humanoid", species: "ngnlkurami", skin: "#ffe3d0", hair: "#4a2a6e", primary: "#23232e", secondary: "#ffffff", accent: "#8a5ac8", s1: ["クラミーの策撃", 286, "dark"], d1: "策の光で敵1体を遠距離から打つ。20%の確率で相手を呪い状態にする。呪い状態の相手への威力が1.5倍になる。", s2: ["クラミーの記憶嵐", 168, "psycho"], d2: "記憶の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["クラミーの鏡", "状態異常になると、目の前の相手も同じ状態異常になる。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_11_NAMES = ["フィール・ニルヴァレン", "フィールニルヴァレン", "ふぃーる・にるゔぁれん", "ふぃーるにるゔぁれん", "フィー・ニルヴァレン", "フィーニルヴァレン", "ふぃー・にるゔぁれん", "ふぃーにるゔぁれん", "フィー", "ふぃー", "フィール・ニルヴァレン（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのフィール・ニルヴァレン", "Fiel Nilvalen"];
export function b133_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "六重術者のエルフ", classId: "mage", elementId: "wind", subElementId: "psycho", hp: 274, atk: 42, spd: 40, form: "humanoid", species: "ngnlfiel", skin: "#ffe3d0", hair: "#f2d06b", primary: "#37a88a", secondary: "#ffffff", accent: "#d92b3a", s1: ["フィールの六重魔法", 292, "wind"], d1: "六重の魔法で敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。封印状態の相手への威力が1.5倍になる。", s2: ["フィールの魔法嵐", 172, "psycho"], d2: "魔法の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["六重術者の応援", "場にいる間、味方全体のこうげきが1.15倍になる。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_12_NAMES = ["テト（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのテト", "てと（ノーゲーム・ノーライフ）", "唯一神テト", "Tet (No Game No Life)"];
export function b133_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "唯一神", classId: "hero", elementId: "light", subElementId: "faker", hp: 290, atk: 44, spd: 47, form: "humanoid", species: "ngnltet", skin: "#ffe3d0", hair: "#e85aa8", primary: "#8a5ac8", secondary: "#37a8d9", accent: "#f4c92f", s1: ["テトの神の一手", 294, "light"], d1: "神の一手で敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。クールタイム1。", s2: ["テトの盤面反転", 0, "faker"], d2: "場を3ターンの間『リバース』にする。リバースではすばやさの低い順に行動する。使用後は2ターン休む。", ab: ["唯一神の先手", "すばやさに関係なく先に行動する。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_13_NAMES = ["アズリール", "あずりーる", "アズリール（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのアズリール", "Azril"];
export function b133_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "全翼代理", classId: "mage", elementId: "water", subElementId: "light", hp: 294, atk: 44, spd: 43, form: "humanoid", species: "ngnlazril", skin: "#ffe3d0", hair: "#37a88a", primary: "#ffffff", secondary: "#37a88a", accent: "#f4c92f", s1: ["アズリールの天撃", 294, "water"], d1: "天翼の力で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["アズリールの翼嵐", 174, "light"], d2: "翼の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["全翼代理の威圧", "場にいる間、敵全体の与えるダメージが0.9倍になる。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_14_NAMES = ["アルトシュ", "あるとしゅ", "アルトシュ（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのアルトシュ", "Artosh"];
export function b133_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "戦神", classId: "knight", elementId: "dark", subElementId: "brave", hp: 298, atk: 45, spd: 38, form: "humanoid", species: "ngnlartosh", skin: "#ffe3d0", hair: "#2a1a3a", primary: "#23232e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["アルトシュの神槍", 296, "dark"], d1: "神槍で敵1体を近距離から貫く。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["戦神の咆哮嵐", 174, "brave"], d2: "咆哮の嵐で敵全体を近距離から打つ。30%で相手を激怒状態にする。", ab: ["戦神の変身狩り", "変身後・合体後・メガシンカした相手へのダメージが2倍になる（オルギア・覚醒には効かない）。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_15_NAMES = ["コローネ・ドーラ", "コローネドーラ", "ころーね・どーら", "ころーねどーら", "コローネ", "ころーね", "コローネ・ドーラ（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのコローネ・ドーラ", "Corone Dola"];
export function b133_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エルキア建国の女王", classId: "priest", elementId: "flame", subElementId: "light", hp: 268, atk: 39, spd: 39, form: "humanoid", species: "ngnlcorone", skin: "#ffe3d0", hair: "#e85a7a", primary: "#3a6ea8", secondary: "#e8d8b0", accent: "#f4c92f", s1: ["コローネの灯火回復", 126, "light"], d1: "味方全体のHPを回復する。クールタイム2。", s2: ["コローネの号令嵐", 168, "flame"], d2: "号令の嵐で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["建国女王の快癒", "状態異常が治るとHPが最大HPの1/4回復する。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_16_NAMES = ["ラフィール", "らふぃーる", "ラフィール（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのラフィール", "Raphael (No Game No Life)"];
export function b133_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天翼種の戦士", classId: "knight", elementId: "light", subElementId: "wind", hp: 286, atk: 43, spd: 45, form: "humanoid", species: "ngnlraphael", skin: "#ffe3d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#f4c92f", accent: "#37a8d9", s1: ["ラフィールの天槍", 292, "light"], d1: "天槍で敵1体を近距離から貫く。20%の確率で相手を封印状態にする。", s2: ["ラフィールの翼嵐", 170, "wind"], d2: "翼の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["天翼種の回避", "攻撃を回避されると、こうげきが3段階上がる。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_17_NAMES = ["エルキア国王", "えるきあこくおう", "エルキア先王", "えるきあせんおう", "エルキア国王（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのエルキア国王", "King of Elkia"];
export function b133_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "愚王と呼ばれた先王", classId: "knight", elementId: "earth", subElementId: "brave", hp: 280, atk: 40, spd: 32, form: "humanoid", species: "ngnlking", skin: "#ffe3d0", hair: "#e8e8f0", primary: "#8a2a3a", secondary: "#f4c92f", accent: "#37a8d9", s1: ["先王の盤面", 286, "earth"], d1: "盤面の策で敵1体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", s2: ["先王の遺志嵐", 168, "brave"], d2: "遺志の嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["先王の看破", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_18_NAMES = ["巫女（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフの巫女", "巫女", "みこ", "東部連合の巫女", "Shrine Maiden (No Game No Life)"];
export function b133_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "東部連合の長", classId: "priest", elementId: "flame", subElementId: "psycho", hp: 292, atk: 43, spd: 42, form: "humanoid", species: "ngnlmiko", skin: "#ffe3d0", hair: "#f2c94a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["巫女の神託", 292, "flame"], d1: "神託の炎で敵1体を遠距離から打つ。20%の確率で相手をやけど状態にする。やけど状態の相手への威力が1.5倍になる。", s2: ["巫女の結界嵐", 172, "psycho"], d2: "結界の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["巫女の大地の恵み", "毎ターン終了時、HPが70回復する。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
export const B133_19_NAMES = ["シンク・ニルヴァレン", "シンクニルヴァレン", "しんく・にるゔぁれん", "しんくにるゔぁれん", "シンク", "しんく", "シンク・ニルヴァレン（ノーゲーム・ノーライフ）", "ノーゲーム・ノーライフのシンク・ニルヴァレン", "Shinku Nilvalen"];
export function b133_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "八重術者のエルフ", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 288, atk: 44, spd: 41, form: "humanoid", species: "ngnlshinku", skin: "#ffe3d0", hair: "#f2d06b", primary: "#6a3a8a", secondary: "#37a88a", accent: "#d92b3a", s1: ["シンクの八重魔法", 294, "psycho"], d1: "八重の魔法で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。クールタイム1。", s2: ["シンクの魔法嵐", 174, "wind"], d2: "魔法の嵐で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["八重術者の巨躯", "受けるダメージが常に20%減る。十の盟約：自分以外のノーゲーム・ノーライフの味方が場にいるほど、与えるダメージが1体につき7%上がる。"] });
}
