// @ts-nocheck
// 僕は友達が少ない残り + ぼくたちは勉強ができない batch
// カードデータ（作品別ファイル。旧 generate.ts L10637-L10823）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// 僕は友達が少ない残り + ぼくたちは勉強ができない batch
// (auto queue batch 7, 2026-12-11): 高山マリア /
// 高山ケイト / 遊佐葵 / 日高日向 /
// ステラ・レッドフィールド / 柏崎天馬 / 羽瀬川隼人 /
// 羽瀬川母 / 三日月家の執事 / 夜空の母 / 星奈の母 /
// 星奈の兄 / 理科の父 / 幸村の母 / 唯我成幸 /
// 古橋文乃 / 緒方理珠 / 武元うるか / 桐須真冬 /
// 小美浪あすみ. Fixed SP cards with generated full-card
// dot art (species hg* / bb* in sprite.tsx
// FULL_CARD_ART); HP pinned exact in FINAL_HP_PIN.
// Battle riders live in battle.tsx ogomOnHit +
// STATUS_ON_HIT; ranged / all-target marks and
// cooldowns live in game.ts.
export const HGMARIA_NAMES = ["高山マリア", "たかやままりあ", "タカヤママリア", "マリア（僕は友達が少ない）", "Maria Takayama"];
export function hgMariaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "飛び級シスター顧問", classId: "priest", elementId: "light", subElementId: "lovely", hp: 445, atk: 28, spd: 38, form: "humanoid", species: "hgmaria", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#26355e", secondary: "#ffffff", accent: "#d8b25a", s1: ["マリアの罵倒", 185, "light"], d1: "下品な罵倒で敵1体を遠距離から圧倒する。30%の確率で相手を恐怖状態にする。", s2: ["聖歌の祈り", 140, "light"], d2: "聖歌の祈りで味方全体のHPを回復する。", ab: ["隣人部の顧問", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const HGKATE_NAMES = ["高山ケイト", "たかやまけいと", "タカヤマケイト", "ケイト（僕は友達が少ない）", "マザー・ケイト", "Kate Takayama"];
export function hgKateCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マザー・ケイト", classId: "priest", elementId: "light", subElementId: "dark", hp: 495, atk: 33, spd: 32, form: "humanoid", species: "hgkate", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#26355e", secondary: "#ffffff", accent: "#7a5af5", s1: ["ケイトの説教", 210, "light"], d1: "ロックな説教で敵1体を遠距離から言い負かす。25%の確率で相手を封印状態にする。", s2: ["ロックな祈り", 150, "dark"], d2: "ロックな祈りで敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["妹想いのシスコン", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const HGAOI_NAMES = ["遊佐葵", "ゆさあおい", "ユサアオイ", "葵（僕は友達が少ない）", "Aoi Yusa"];
export function hgAoiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "学年2位の会計", classId: "hero", elementId: "psycho", subElementId: "normal", hp: 460, atk: 30, spd: 37, form: "humanoid", species: "hgaoi", skin: "#ffe0d0", hair: "#b84a3a", primary: "#1f4d2e", secondary: "#ffffff", accent: "#7a5af5", s1: ["葵の計算", 195, "psycho"], d1: "精密な計算で敵1体を遠距離から追い詰める。30%の確率で相手のすばやさが1段階低下する。", s2: ["生徒会の帳簿", 135, "normal"], d2: "帳簿の数字で敵全体を遠距離から混乱させる。20%の確率で相手を混乱状態にする。", ab: ["星奈への憧れ", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const HGHINA_NAMES = ["日高日向", "ひだかひなた", "ヒダカヒナタ", "日向（僕は友達が少ない）", "Hinata Hidaka"];
export function hgHinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "豪放磊落な生徒会長", classId: "hero", elementId: "battle", subElementId: "brave", hp: 525, atk: 38, spd: 34, form: "humanoid", species: "hghina", skin: "#ffe0d0", hair: "#1a1a22", primary: "#1f4d2e", secondary: "#ffffff", accent: "#d92b3a", s1: ["日向の怪力", 230, "battle"], d1: "男勝りの怪力で敵1体を近距離から殴り飛ばす。30%の確率で相手をすくみ状態にする。", s2: ["日向会長の号令", 155, "brave"], d2: "剣豪口調の号令で敵全体を近距離から圧倒する。25%の確率で相手を恐怖状態にする。", ab: ["人を見た目で判断しない", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const HGSTELLA_NAMES = ["ステラ・レッドフィールド", "すてられっどふぃーるど", "ステラレッドフィールド", "ステラ", "Stella Redfield"];
export function hgStellaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "柏崎家の執事", classId: "hero", elementId: "ice", subElementId: "lovely", hp: 510, atk: 34, spd: 30, form: "humanoid", species: "hgstella", skin: "#ffe0d0", hair: "#f6d06b", primary: "#23232e", secondary: "#ffffff", accent: "#7fb8e8", s1: ["ステラの紅茶", 150, "ice"], d1: "完璧な紅茶で味方1人のHPを回復する。", s2: ["執事の圧", 205, "ice"], d2: "無表情の圧で敵1体を遠距離から凍りつかせる。20%の確率で相手を凍結状態にする。", ab: ["完璧な給仕", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/12回復する。"] });
}
export const HGTENMA_NAMES = ["柏崎天馬", "かしわざきてんま", "カシワザキテンマ", "柏崎ペガサス", "かしわざきぺがさす", "Pegasus Kashiwazaki"];
export function hgTenmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "聖クロニカ学園理事長", classId: "hero", elementId: "brave", subElementId: "light", hp: 555, atk: 37, spd: 28, form: "humanoid", species: "hgtenma", skin: "#f2c79b", hair: "#f6d06b", primary: "#23232e", secondary: "#ffffff", accent: "#d8b25a", s1: ["天馬の威厳", 220, "brave"], d1: "理事長の威厳で敵1体を遠距離から圧倒する。30%の確率で相手を恐怖状態にする。", s2: ["理事長の号令", 0, "light"], d2: "理事長の号令で味方全体のこうげきが1段階アップする。", ab: ["娘想いの理事長", "HPが半分以下になったとき、1回だけ最大HPの1/6回復する。"] });
}
export const HGHAYATO_NAMES = ["羽瀬川隼人", "はせがわはやと", "ハセガワハヤト", "隼人（僕は友達が少ない）", "Hayato Hasegawa"];
export function hgHayatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旅する考古学者", classId: "hero", elementId: "earth", subElementId: "normal", hp: 520, atk: 35, spd: 31, form: "humanoid", species: "hghayato", skin: "#f2c79b", hair: "#c98a4b", primary: "#8a6a4a", secondary: "#e8e2d0", accent: "#d8b25a", s1: ["隼人の発掘", 200, "earth"], d1: "発掘の勢いで敵1体を近距離から掘り起こす。25%の確率で相手のすばやさが1段階低下する。", s2: ["海外からの手紙", 145, "normal"], d2: "海外からの手紙で敵全体を遠距離から混乱させる。20%の確率で相手を混乱状態にする。", ab: ["考古学者の勘", "攻撃が命中したとき、20%の確率で相手のこうげきが1段階低下する。"] });
}
export const HGHASEGAMOM_NAMES = ["羽瀬川母", "はせがわはは", "ハセガワハハ", "羽瀬川小鷹の母", "はせがわこだかのはは", "小鷹の母", "こだかのはは"];
export function hgHasegaMomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "英国出身の母", classId: "hero", elementId: "lovely", subElementId: "light", hp: 470, atk: 29, spd: 30, form: "humanoid", species: "hghasegamom", skin: "#ffe0d0", hair: "#f6d06b", primary: "#f2e8dc", secondary: "#ffffff", accent: "#7fb8e8", s1: ["母の面影", 175, "lovely"], d1: "母の面影で敵1体を遠距離からときめかせる。30%の確率で相手を興奮状態にする。", s2: ["家族のアルバム", 140, "light"], d2: "家族のアルバムで味方全体のHPを回復する。", ab: ["母の見守り", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const HGBUTLER_NAMES = ["三日月家の執事", "みかづきけのしつじ", "ミカヅキケノシツジ", "夜空の執事", "よぞらのしつじ"];
export function hgButlerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三日月家の執事", classId: "hero", elementId: "dark", subElementId: "faker", hp: 500, atk: 33, spd: 33, form: "humanoid", species: "hgbutler", skin: "#f2c79b", hair: "#e8e2d0", primary: "#23232e", secondary: "#ffffff", accent: "#7a5af5", s1: ["執事の作法", 195, "dark"], d1: "完璧な作法で敵1体を近距離から封じ込める。20%の確率で相手を封印状態にする。", s2: ["夜の給仕", 150, "faker"], d2: "夜の給仕で敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["影の仕え", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const HGYOZOMOM_NAMES = ["夜空の母", "よぞらのはは", "ヨゾラノハハ", "三日月夜空の母", "みかづきよぞらのはは"];
export function hgYozoMomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜空の母", classId: "hero", elementId: "dark", subElementId: "lovely", hp: 475, atk: 30, spd: 32, form: "humanoid", species: "hgyozomom", skin: "#ffe0d0", hair: "#3a2a22", primary: "#26355e", secondary: "#ffffff", accent: "#f2a0b5", s1: ["夜空の母の小言", 180, "dark"], d1: "母の小言で敵1体を遠距離から追い詰める。25%の確率で相手を恐怖状態にする。", s2: ["夜空の母の味", 150, "lovely"], d2: "母の味で味方全体のHPを回復する。", ab: ["娘を想う母心", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const HGSENAMOM_NAMES = ["星奈の母", "せなのはは", "セナノハハ", "柏崎星奈の母", "かしわざきせなのはは"];
export function hgSenaMomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星奈の母", classId: "hero", elementId: "lovely", subElementId: "flame", hp: 485, atk: 31, spd: 31, form: "humanoid", species: "hgsenamom", skin: "#ffe0d0", hair: "#f6d06b", primary: "#7a1a3a", secondary: "#ffffff", accent: "#d8b25a", s1: ["母の微笑み", 185, "lovely"], d1: "優雅な微笑みで敵1体を遠距離からときめかせる。35%の確率で相手を興奮状態にする。", s2: ["柏崎家の食卓", 155, "flame"], d2: "豪華な食卓で味方全体のHPを回復する。", ab: ["母の包容力", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const HGSENABRO_NAMES = ["星奈の兄", "せなのあに", "セナノアニ", "柏崎星奈の兄", "かしわざきせなのあに"];
export function hgSenaBroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星奈の兄", classId: "hero", elementId: "battle", subElementId: "flame", hp: 505, atk: 36, spd: 35, form: "humanoid", species: "hgsenabro", skin: "#f2c79b", hair: "#f6d06b", primary: "#1f4d2e", secondary: "#ffffff", accent: "#d92b3a", s1: ["兄のビンタ", 215, "battle"], d1: "兄のビンタで敵1体を近距離から叩きのめす。25%の確率で相手をすくみ状態にする。", s2: ["兄の威圧", 160, "flame"], d2: "兄の威圧で敵全体を近距離から圧倒する。20%の確率で相手を恐怖状態にする。", ab: ["妹想いの兄", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const HGRICADAD_NAMES = ["理科の父", "りかのちち", "リカノチチ", "志熊理科の父", "しぐまりかのちち"];
export function hgRicaDadCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "理科の父・研究者", classId: "mage", elementId: "thunder", subElementId: "psycho", hp: 515, atk: 34, spd: 29, form: "humanoid", species: "hgricadad", skin: "#f2c79b", hair: "#8a5a34", primary: "#ffffff", secondary: "#26355e", accent: "#f4c92f", s1: ["研究者の実験", 225, "thunder"], d1: "実験装置の放電で敵1体を遠距離から痺れさせる。30%の確率で相手を麻痺状態にする。", s2: ["理科の父の研究ノート", 140, "psycho"], d2: "研究ノートの知識で敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["天才の血筋", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階低下する。"] });
}
export const HGYUKIMOM_NAMES = ["幸村の母", "ゆきむらのはは", "ユキムラノハハ", "楠幸村の母", "くすのきゆきむらのはは"];
export function hgYukiMomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幸村の母", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 465, atk: 28, spd: 34, form: "humanoid", species: "hgyukimom", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#7fae5a", secondary: "#ffffff", accent: "#f2a0b5", s1: ["幸村への応援", 150, "wind"], d1: "母の応援とお弁当で味方1人のHPを回復する。", s2: ["幸村の母の説教", 165, "lovely"], d2: "母の説教で敵全体を遠距離から圧倒する。20%の確率で相手を恐怖状態にする。", ab: ["息子想いの母", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const BBNARIYUKI_NAMES = ["唯我成幸", "ゆいがなりゆき", "ユイガナリユキ", "成幸", "なりゆき", "Nariyuki Yuiga"];
export function bbNariyukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "教育係の秀才", classId: "hero", elementId: "normal", subElementId: "brave", hp: 490, atk: 32, spd: 36, form: "humanoid", species: "bbnariyuki", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["成幸の指導", 195, "normal"], d1: "丁寧な指導で敵1体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", s2: ["影の帝王の授業", 150, "brave"], d2: "影の帝王の授業で敵全体を遠距離から封じ込める。20%の確率で相手を封印状態にする。", ab: ["努力の秀才", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const BBFUMINO_NAMES = ["古橋文乃", "ふるはしふみの", "フルハシフミノ", "文乃", "ふみの", "Fumino Furuhashi"];
export function bbFuminoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "文学の森の眠り姫", classId: "hero", elementId: "water", subElementId: "psycho", hp: 470, atk: 30, spd: 35, form: "humanoid", species: "bbfumino", skin: "#ffe0d0", hair: "#26355e", primary: "#7fb8e8", secondary: "#ffffff", accent: "#f2a0b5", s1: ["文乃の朗読", 200, "water"], d1: "美しい朗読で敵1体を遠距離から幻惑する。30%の確率で相手を幻状態にする。", s2: ["文学の森", 145, "psycho"], d2: "文学の森に敵全体を遠距離から迷い込ませる。25%の確率で相手を混乱状態にする。", ab: ["圧倒的な文才", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}
export const BBRIZU_NAMES = ["緒方理珠", "おがたりず", "オガタリズ", "理珠", "りず", "Rizu Ogata"];
export function bbRizuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "機械仕掛けの親指姫", classId: "mage", elementId: "thunder", subElementId: "ice", hp: 465, atk: 31, spd: 34, form: "humanoid", species: "bbrizu", skin: "#ffe0d0", hair: "#e8862a", primary: "#7fb8e8", secondary: "#ffffff", accent: "#d92b3a", s1: ["理珠の計算", 210, "thunder"], d1: "完璧な計算で敵1体を遠距離から痺れさせる。25%の確率で相手を麻痺状態にする。", s2: ["数式の雨", 150, "ice"], d2: "数式の雨で敵全体を遠距離から凍りつかせる。15%の確率で相手を凍結状態にする。", ab: ["合理主義の才女", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階低下する。"] });
}
export const BBURUKA_NAMES = ["武元うるか", "たけもとうるか", "タケモトウルカ", "うるか", "Uruka Takemoto"];
export function bbUrukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水泳部のエース", classId: "hero", elementId: "water", subElementId: "wind", hp: 500, atk: 35, spd: 42, form: "humanoid", species: "bburuka", skin: "#c98a5a", hair: "#7a2a3a", primary: "#26355e", secondary: "#ffffff", accent: "#7fb8e8", s1: ["うるかのクロール", 220, "water"], d1: "高速クロールで敵1体に近距離から突っ込む。25%の確率で相手をすくみ状態にする。", s2: ["うるかの水しぶき", 155, "wind"], d2: "大きな水しぶきで敵全体を近距離から混乱させる。20%の確率で相手を混乱状態にする。", ab: ["人魚の泳ぎ", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const BBMAFUYU_NAMES = ["桐須真冬", "きりすまふゆ", "キリスマフユ", "真冬", "まふゆ", "Mafuyu Kirisu"];
export function bbMafuyuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷の女王", classId: "hero", elementId: "ice", subElementId: "brave", hp: 525, atk: 36, spd: 33, form: "humanoid", species: "bbmafuyu", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#3a2a4a", secondary: "#23232e", accent: "#7fb8e8", s1: ["真冬の指導", 225, "ice"], d1: "氷のような指導で敵1体を遠距離から凍りつかせる。25%の確率で相手を凍結状態にする。", s2: ["フィギュアの舞", 160, "brave"], d2: "フィギュアスケートの舞で敵全体を遠距離から圧倒する。20%の確率で相手を恐怖状態にする。", ab: ["薄氷の女王", "HPが半分以下になったとき、1回だけ最大HPの1/8回復し、こうげきが1段階アップする。"] });
}
export const BBASUMI_NAMES = ["小美浪あすみ", "こみなみあすみ", "コミナミアスミ", "あすみ", "Asumi Kominami"];
export function bbAsumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "医学部志望の先輩", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 460, atk: 29, spd: 38, form: "humanoid", species: "bbasumi", skin: "#ffe0d0", hair: "#7a5af5", primary: "#23232e", secondary: "#ffffff", accent: "#f2a0b5", s1: ["あすみの看護", 150, "lovely"], d1: "医学知識の看護で味方1人のHPを回復する。", s2: ["メイドの接客", 180, "faker"], d2: "メイド喫茶の接客で敵1体を近距離から翻弄する。35%の確率で相手を興奮状態にする。", ab: ["先輩の余裕", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}

// ぼくたちは勉強ができない残り + ゆらぎ荘の幽奈さん
// batch (auto queue batch 8, 2026-12-11): 小美浪あかり /
// 関城紗和子 / 川瀬あゆ子 / 海原智波 / 唯我水希 /
// 唯我和樹 / 唯我花枝 / 緒方理珠の父 / 緒方理珠の母 /
// 武元うるかの母 / 武元うるかの父 / 桐須美春 / 真冬の母 /
// 真冬の父 / 冬空コガラシ / 湯ノ花幽奈 / 宮崎千紗希 /
// 雨野狭霧 / 荒覇吐呑子 / 伏黒夜々. Fixed SP cards with
// generated full-card dot art (species bb* / yr* in
// sprite.tsx FULL_CARD_ART; 川瀬あゆ子's art could not be
// generated, so she renders imageless for now); HP pinned
// exact in FINAL_HP_PIN. Battle riders live in battle.tsx
// ogomOnHit + STATUS_ON_HIT; ranged / all-target marks
// live in game.ts.
export const BBAKARI_NAMES = ["小美浪あかり", "こみなみあかり", "コミナミアカリ", "あかり", "Akari Kominami"];
export function bbAkariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "あすみの妹", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 450, atk: 28, spd: 39, form: "humanoid", species: "bbakari", skin: "#ffe0d0", hair: "#7a5af5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#7a5af5", s1: ["あかりの応援", 150, "lovely"], d1: "一生懸命な応援で味方1人のHPを回復する。", s2: ["あかりの姉自慢", 175, "faker"], d2: "大好きな姉の自慢話で敵全体を遠距離から翻弄する。30%の確率で相手を興奮状態にする。", ab: ["小さな先輩気取り", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const BBSEKIJO_NAMES = ["関城紗和子", "せきじょうさわこ", "セキジョウサワコ", "紗和子", "さわこ", "Sawako Sekijou"];
export function bbSekijoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "理珠の親友", classId: "hero", elementId: "psycho", subElementId: "dark", hp: 475, atk: 31, spd: 34, form: "humanoid", species: "bbsekijo", skin: "#ffe0d0", hair: "#26355e", primary: "#7a1a3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["紗和子の嫉妬", 205, "psycho"], d1: "理珠への嫉妬心で敵1体を遠距離から追い詰める。30%の確率で相手を混乱状態にする。", s2: ["理珠への独占欲", 150, "dark"], d2: "独占欲むき出しの圧で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["理珠一筋", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const BBKAWASE_NAMES = ["川瀬あゆ子", "かわせあゆこ", "カワセアユコ", "あゆ子", "あゆこ", "Ayuko Kawase"];
export function bbKawaseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水泳部のムードメーカー", classId: "hero", elementId: "water", subElementId: "lovely", hp: 465, atk: 30, spd: 37, form: "humanoid", species: "bbkawase", skin: "#ffe0d0", hair: "#8a5a34", primary: "#26355e", secondary: "#ffffff", accent: "#7fb8e8", s1: ["あゆ子の水鉄砲", 190, "water"], d1: "水鉄砲の連射で敵1体を遠距離からびしょ濡れにする。25%の確率で相手のすばやさが1段階低下する。", s2: ["プールサイドの声援", 145, "water"], d2: "プールサイドからの声援で味方全体のHPを回復する。", ab: ["元気な応援団", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const BBCHINAMI_NAMES = ["海原智波", "うみはらちなみ", "ウミハラチナミ", "智波", "ちなみ", "Chinami Umihara"];
export function bbChinamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "しっかり者の友人", classId: "hero", elementId: "wind", subElementId: "normal", hp: 460, atk: 29, spd: 36, form: "humanoid", species: "bbchinami", skin: "#ffe0d0", hair: "#26355e", primary: "#7fb8e8", secondary: "#ffffff", accent: "#d92b3a", s1: ["智波のツッコミ", 185, "wind"], d1: "鋭いツッコミで敵1体を近距離からたじろがせる。25%の確率で相手をすくみ状態にする。", s2: ["海原の潮風", 150, "wind"], d2: "潮風と一緒に敵全体を遠距離から混乱させる。20%の確率で相手を混乱状態にする。", ab: ["しっかり者", "攻撃が命中したとき、20%の確率で相手のこうげきが1段階低下する。"] });
}
export const BBMIZUKI_NAMES = ["唯我水希", "ゆいがみずき", "ユイガミズキ", "水希", "みずき", "Mizuki Yuiga"];
export function bbMizukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "兄想いの妹", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 470, atk: 32, spd: 38, form: "humanoid", species: "bbmizuki", skin: "#ffe0d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#ffffff", accent: "#f2a0b5", s1: ["水希のブラコン", 215, "flame"], d1: "兄への独占欲を燃やして敵1体を近距離から圧倒する。25%の確率で相手を恐怖状態にする。", s2: ["兄への手料理", 150, "lovely"], d2: "兄のために作った手料理で味方全体のHPを回復する。", ab: ["兄想いの妹", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const BBKAZUKI_NAMES = ["唯我和樹", "ゆいがかずき", "ユイガカズキ", "和樹", "かずき", "Kazuki Yuiga"];
export function bbKazukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "唯我家の末っ子", classId: "hero", elementId: "earth", subElementId: "normal", hp: 440, atk: 27, spd: 40, form: "humanoid", species: "bbkazuki", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#7fae5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["和樹のいたずら", 180, "earth"], d1: "元気いっぱいのいたずらで敵1体を近距離から驚かせる。20%の確率で相手をすくみ状態にする。", s2: ["唯我家の元気玉", 140, "normal"], d2: "末っ子の元気玉で敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["末っ子の元気", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const BBHANAE_NAMES = ["唯我花枝", "ゆいがはなえ", "ユイガハナエ", "花枝", "はなえ", "Hanae Yuiga"];
export function bbHanaeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "唯我家の母", classId: "hero", elementId: "light", subElementId: "lovely", hp: 495, atk: 30, spd: 30, form: "humanoid", species: "bbhanae", skin: "#ffe0d0", hair: "#8a5a34", primary: "#f2e8dc", secondary: "#ffffff", accent: "#f2a0b5", s1: ["花枝の母の味", 155, "light"], d1: "温かい母の味で味方全体のHPを回復する。", s2: ["働く母の背中", 0, "light"], d2: "家族を支える母の背中で味方全体のこうげきを1段階アップさせる。", ab: ["家族を支える母", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const BBRIZUDAD_NAMES = ["緒方理珠の父", "おがたりずのちち", "オガタリズノチチ", "理珠の父", "りずのちち", "緒方うどんの店主"];
export function bbRizuDadCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "緒方うどんの店主", classId: "hero", elementId: "earth", subElementId: "battle", hp: 530, atk: 36, spd: 28, form: "humanoid", species: "bbrizudad", skin: "#f2c79b", hair: "#e8862a", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["緒方うどんの麺打ち", 225, "earth"], d1: "職人の麺打ちの勢いで敵1体を近距離から叩きのめす。30%の確率で相手をすくみ状態にする。", s2: ["頑固親父の説教", 160, "battle"], d2: "頑固親父の説教で敵全体を近距離から圧倒する。25%の確率で相手を恐怖状態にする。", ab: ["うどん職人の意地", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const BBRIZUMOM_NAMES = ["緒方理珠の母", "おがたりずのはは", "オガタリズノハハ", "理珠の母", "りずのはは"];
export function bbRizuMomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "緒方家の母", classId: "hero", elementId: "lovely", subElementId: "ice", hp: 480, atk: 29, spd: 31, form: "humanoid", species: "bbrizumom", skin: "#ffe0d0", hair: "#e8862a", primary: "#f2e8dc", secondary: "#ffffff", accent: "#7fb8e8", s1: ["母の面影のうどん", 150, "lovely"], d1: "母の面影を感じるうどんで味方1人のHPを回復する。", s2: ["緒方家の温もり", 145, "ice"], d2: "緒方家の温もりと冷たい風で敵全体を遠距離から凍りつかせる。15%の確率で相手を凍結状態にする。", ab: ["優しい見守り", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const BBURUKAMOM_NAMES = ["武元うるかの母", "たけもとうるかのはは", "タケモトウルカノハハ", "うるかの母", "うるかのはは"];
export function bbUrukaMomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "武元家の母", classId: "hero", elementId: "water", subElementId: "lovely", hp: 490, atk: 31, spd: 32, form: "humanoid", species: "bburukamom", skin: "#ffe0d0", hair: "#7a2a3a", primary: "#7fb8e8", secondary: "#ffffff", accent: "#f2a0b5", s1: ["うるか母の応援", 150, "water"], d1: "母の大きな応援で味方全体のHPを回復する。", s2: ["武元家の食卓", 170, "lovely"], d2: "豪快な武元家の食卓で敵1体を近距離からときめかせる。30%の確率で相手を興奮状態にする。", ab: ["娘想いの母", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const BBURUKADAD_NAMES = ["武元うるかの父", "たけもとうるかのちち", "タケモトウルカノチチ", "うるかの父", "うるかのちち"];
export function bbUrukaDadCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "武元家の父", classId: "hero", elementId: "battle", subElementId: "water", hp: 520, atk: 35, spd: 29, form: "humanoid", species: "bburukadad", skin: "#f2c79b", hair: "#7a2a3a", primary: "#26355e", secondary: "#ffffff", accent: "#7fb8e8", s1: ["父の背泳ぎ指導", 210, "battle"], d1: "豪快な背泳ぎ指導で敵1体を近距離から圧倒する。25%の確率で相手をすくみ状態にする。", s2: ["武元家の家訓", 0, "water"], d2: "武元家の家訓で味方全体のこうげきを1段階アップさせる。", ab: ["豪快な父", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const BBMIHARU_NAMES = ["桐須美春", "きりすみはる", "キリスミハル", "美春", "みはる", "Miharu Kirisu"];
export function bbMiharuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "真冬の妹・スケーター", classId: "hero", elementId: "ice", subElementId: "lovely", hp: 485, atk: 33, spd: 41, form: "humanoid", species: "bbmiharu", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#7fb8e8", secondary: "#ffffff", accent: "#f2a0b5", s1: ["美春のジャンプ", 220, "ice"], d1: "フィギュアスケートのジャンプで敵1体を近距離から凍りつかせる。20%の確率で相手を凍結状態にする。", s2: ["氷上の舞踏", 155, "lovely"], d2: "氷上の舞踏で敵全体を遠距離から魅了する。25%の確率で相手を興奮状態にする。", ab: ["姉想いの妹", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const BBMAFUYUMOM_NAMES = ["真冬の母", "まふゆのはは", "マフユノハハ", "桐須真冬の母", "きりすまふゆのはは"];
export function bbMafuyuMomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桐須家の母", classId: "hero", elementId: "ice", subElementId: "dark", hp: 500, atk: 32, spd: 30, form: "humanoid", species: "bbmafuyumom", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#3a2a4a", secondary: "#23232e", accent: "#7fb8e8", s1: ["桐須家の躾", 205, "ice"], d1: "厳しい躾で敵1体を遠距離から凍りつかせる。25%の確率で相手を凍結状態にする。", s2: ["母の冷たい視線", 150, "dark"], d2: "冷たい視線で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["厳格な母", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階低下する。"] });
}
export const BBMAFUYUDAD_NAMES = ["真冬の父", "まふゆのちち", "マフユノチチ", "桐須真冬の父", "きりすまふゆのちち"];
export function bbMafuyuDadCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "桐須家の当主", classId: "hero", elementId: "brave", subElementId: "ice", hp: 535, atk: 36, spd: 27, form: "humanoid", species: "bbmafuyudad", skin: "#f2c79b", hair: "#c9a0a8", primary: "#23232e", secondary: "#ffffff", accent: "#7fb8e8", s1: ["真冬の父の威厳", 220, "brave"], d1: "当主の威厳で敵1体を遠距離から圧倒する。30%の確率で相手を恐怖状態にする。", s2: ["桐須家の家訓", 0, "ice"], d2: "桐須家の家訓で味方全体のこうげきを1段階アップさせる。", ab: ["桐須家の当主", "HPが半分以下になったとき、1回だけ最大HPの1/6回復する。"] });
}
export const YRKOGARASHI_NAMES = ["冬空コガラシ", "ふゆぞらこがらし", "フユゾラコガラシ", "コガラシ", "こがらし", "Kogarashi Fuyuzora"];
export function yrKogarashiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "霊媒体質の青年", classId: "hero", elementId: "battle", subElementId: "light", hp: 545, atk: 38, spd: 36, form: "humanoid", species: "yrkogarashi", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#e8862a", accent: "#7fb8e8", s1: ["霊力拳", 235, "battle"], d1: "霊力を込めた拳で敵1体を近距離から殴り飛ばす。30%の確率で相手をすくみ状態にする。", s2: ["幽霊退治の型", 165, "light"], d2: "幽霊退治の型で敵全体を近距離から圧倒する。20%の確率で相手を恐怖状態にする。", ab: ["霊媒体質", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const YRYUUNA_NAMES = ["湯ノ花幽奈", "ゆのはなゆうな", "ユノハナユウナ", "幽奈", "ゆうな", "Yuuna Yunohana"];
export function yrYuunaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゆらぎ荘の地縛霊", classId: "hero", elementId: "horror", subElementId: "lovely", hp: 480, atk: 33, spd: 39, form: "humanoid", species: "yryuuna", skin: "#ffe0d0", hair: "#f2d7e8", primary: "#d92b3a", secondary: "#ffffff", accent: "#7fb8e8", s1: ["幽奈のポルターガイスト", 215, "horror"], d1: "ポルターガイスト現象で敵1体を遠距離から幻惑する。30%の確率で相手を幻状態にする。", s2: ["ゆらぎ荘の温泉", 150, "lovely"], d2: "ゆらぎ荘の温泉で味方全体のHPを回復する。", ab: ["地縛霊の想い", "攻撃を受けたとき、25%の確率で攻撃した相手を幻状態にする。"] });
}
export const YRCHISAKI_NAMES = ["宮崎千紗希", "みやざきちさき", "ミヤザキチサキ", "千紗希", "ちさき", "Chisaki Miyazaki"];
export function yrChisakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "明るいクラスメイト", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 465, atk: 30, spd: 37, form: "humanoid", species: "yrchisaki", skin: "#ffe0d0", hair: "#e8862a", primary: "#26355e", secondary: "#ffffff", accent: "#f2a0b5", s1: ["千紗希の笑顔", 185, "lovely"], d1: "明るい笑顔で敵1体を遠距離からときめかせる。35%の確率で相手を興奮状態にする。", s2: ["クラスメイトの輪", 145, "wind"], d2: "クラスメイトの輪の空気で敵全体を遠距離から混乱させる。20%の確率で相手を混乱状態にする。", ab: ["明るいクラスメイト", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const YRSAGIRI_NAMES = ["雨野狭霧", "あまのさぎり", "アマノサギリ", "狭霧", "さぎり", "Sagiri Ameno"];
export function yrSagiriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雨野家の対魔忍", classId: "hero", elementId: "battle", subElementId: "dark", hp: 505, atk: 37, spd: 44, form: "humanoid", species: "yrsagiri", skin: "#ffe0d0", hair: "#7a5af5", primary: "#26355e", secondary: "#23232e", accent: "#7a5af5", s1: ["狭霧の苦無", 230, "battle"], d1: "苦無の投擲で敵1体を遠距離から封じ込める。20%の確率で相手を封印状態にする。", s2: ["雨野流忍術", 160, "dark"], d2: "雨野流の忍術で敵全体を近距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["対魔忍の勘", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const YRNONKO_NAMES = ["荒覇吐呑子", "あらはばきのんこ", "アラハバキノンコ", "呑子", "のんこ", "Nonko Arahabaki"];
export function yrNonkoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "酒豪の鬼", classId: "monster", elementId: "flame", subElementId: "horror", hp: 555, atk: 39, spd: 28, form: "humanoid", species: "yrnonko", skin: "#ffe0d0", hair: "#3a2a22", primary: "#7a1a3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["呑子の鬼火", 240, "flame"], d1: "鬼火を放って敵1体を遠距離から焼き尽くす。30%の確率で相手をやけど状態にする。", s2: ["呑子の酒盛り", 160, "horror"], d2: "豪快な酒盛りの空気で敵全体を近距離から混乱させる。30%の確率で相手を混乱状態にする。", ab: ["鬼の酒豪", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/12回復する。"] });
}
export const YRYAYA_NAMES = ["伏黒夜々", "ふしぐろやや", "フシグロヤヤ", "夜々", "やや", "Yaya Fushiguro"];
export function yrYayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "猫神の依り代", classId: "hero", elementId: "creepy", subElementId: "dark", hp: 455, atk: 34, spd: 42, form: "humanoid", species: "yryaya", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#f2a0b5", secondary: "#ffffff", accent: "#7a5af5", s1: ["夜々の猫パンチ", 210, "creepy"], d1: "猫神の力の猫パンチで敵1体を近距離から叩きのめす。25%の確率で相手をすくみ状態にする。", s2: ["猫神の加護", 150, "dark"], d2: "猫神の加護で味方全体のHPを回復する。", ab: ["眠たがりの猫神", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}
