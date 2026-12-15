// @ts-nocheck
// ゆらぎ荘の幽奈さん残り + ケロロ軍曹 batch
// カードデータ（作品別ファイル。旧 generate.ts L10824-L10917）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ゆらぎ荘の幽奈さん残り + ケロロ軍曹 batch
// (auto queue batch 9, 2026-12-11): 仲居ちとせ /
// 神刀朧 / 兵藤聡 / 龍雅玄士郎 / 緋扇かるら /
// 夢咲春夢 / マトラ / 宵ノ坂酌人 / 伏黒夜々の母 /
// 雨野流禅 / 雨野雲雀 / 雨野夕凪 / 湯ノ花幽奈の父 /
// 湯ノ花幽奈の母 / タママ二等兵 / クルル曹長 /
// ドロロ兵長 / 日向冬樹 / 日向夏美 / 日向秋.
// ケロロ軍曹・ギロロ伍長は追加済みのため無視し、
// 日向夏美・日向秋を繰り上げ。Fixed SP cards with
// generated full-card dot art (species yr* / kr* in
// sprite.tsx FULL_CARD_ART); HP pinned exact in
// FINAL_HP_PIN. Battle riders live in battle.tsx
// ogomOnHit + STATUS_ON_HIT; ranged / all-target marks
// and cooldowns live in game.ts.
export const YRCHITOSE_NAMES = ["仲居ちとせ", "なかいちとせ", "ナカイチトセ", "ちとせ", "Chitose Nakai"];
export function yrChitoseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゆらぎ荘の管理人", classId: "priest", elementId: "light", subElementId: "lovely", hp: 470, atk: 29, spd: 33, form: "humanoid", species: "yrchitose", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#ffffff", secondary: "#7a1a3a", accent: "#d8b25a", s1: ["座敷童の幸運", 150, "light"], d1: "座敷童の幸運で味方全体のHPを回復する。", s2: ["不運の反動", 185, "dark"], d2: "運勢操作の反動で敵1体を遠距離から不運に陥れる。30%の確率で相手を恐怖状態にする。", ab: ["母親的存在", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const YROBORO_NAMES = ["神刀朧", "しんとうおぼろ", "シントウオボロ", "朧", "おぼろ", "Oboro Shinto"];
export function yrOboroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "龍雅家の護り刀", classId: "swordsman", elementId: "battle", subElementId: "metal", hp: 520, atk: 38, spd: 40, form: "humanoid", species: "yroboro", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#23232e", secondary: "#ffffff", accent: "#7fb8e8", s1: ["神刀一閃", 240, "battle"], d1: "腕を刀に変えた一閃で敵1体を近距離から斬り裂く。30%の確率で相手をすくみ状態にする。", s2: ["腕刀乱舞", 160, "metal"], d2: "両腕の刀の乱舞で敵全体を近距離から斬り刻む。", ab: ["護り刀の忠誠", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const YRHYODO_NAMES = ["兵藤聡", "ひょうどうさとし", "ヒョウドウサトシ", "Satoshi Hyodo"];
export function yrHyodoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "お調子者の友人", classId: "hero", elementId: "normal", subElementId: "faker", hp: 455, atk: 30, spd: 35, form: "humanoid", species: "yrhyodo", skin: "#f2c79b", hair: "#1a1a22", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["聡のナンパ", 180, "faker"], d1: "軽いノリのナンパで敵1体を近距離から翻弄する。35%の確率で相手を興奮状態にする。", s2: ["お調子者の盛り上げ", 145, "normal"], d2: "お調子者の盛り上げで敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["図太い心", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const YRGEN_NAMES = ["龍雅玄士郎", "りゅうがげんしろう", "リュウガゲンシロウ", "玄士郎", "げんしろう", "Genshiro Ryuga"];
export function yrGenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒龍神", classId: "monster", elementId: "dragon", subElementId: "water", hp: 575, atk: 40, spd: 34, form: "humanoid", species: "yrgen", skin: "#c98a5a", hair: "#1a1a22", primary: "#23232e", secondary: "#26355e", accent: "#7fb8e8", s1: ["黒龍神の咆哮", 245, "dragon"], d1: "黒龍神の咆哮で敵1体を遠距離から震え上がらせる。30%の確率で相手を恐怖状態にする。", s2: ["龍雅湖の波動", 165, "water"], d2: "龍雅湖の波動で敵全体を遠距離から押し流す。", ab: ["黒龍神の威光", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const YRKARURA_NAMES = ["緋扇かるら", "ひおうぎかるら", "ヒオウギカルラ", "かるら", "Karura Hiogi"];
export function yrKaruraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大天狗の嫡子", classId: "hero", elementId: "wind", subElementId: "flame", hp: 515, atk: 37, spd: 38, form: "humanoid", species: "yrkarura", skin: "#ffe0d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["大天狗の扇風", 230, "wind"], d1: "大天狗の扇の風で敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["緋扇の炎舞", 160, "flame"], d2: "緋色の炎の舞で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["大天狗の嫡子", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const YRHARUMU_NAMES = ["夢咲春夢", "ゆめさきはるむ", "ユメサキハルム", "春夢", "はるむ", "Harumu Yumesaki"];
export function yrHarumuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夢魔の保健室の先生", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 480, atk: 32, spd: 36, form: "humanoid", species: "yrharumu", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#ffffff", secondary: "#f2a0b5", accent: "#7a5af5", s1: ["夢魔の誘い", 215, "psycho"], d1: "夢魔の誘いで敵1体を遠距離から幻惑する。30%の確率で相手を幻状態にする。", s2: ["春夢の保健室", 150, "lovely"], d2: "保健室の安らぎで味方1人のHPを回復する。", ab: ["夢魔の微笑み", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const YRMATORA_NAMES = ["マトラ", "まとら", "巳虎神マトラ", "みこがみまとら", "Matora Mikogami"];
export function yrMatoraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鵺の妖怪", classId: "monster", elementId: "battle", subElementId: "horror", hp: 545, atk: 39, spd: 36, form: "humanoid", species: "yrmatora", skin: "#c98a5a", hair: "#3a2a22", primary: "#7a4a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["鵺の爪撃", 240, "battle"], d1: "鵺の爪撃で敵1体を近距離から切り裂く。25%の確率で相手をすくみ状態にする。", s2: ["マトラのタイマン", 155, "horror"], d2: "タイマン勝負の気迫で敵全体を近距離から圧倒する。25%の確率で相手を恐怖状態にする。", ab: ["好戦的な鵺", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/12回復する。"] });
}
export const YRSHAKUHITO_NAMES = ["宵ノ坂酌人", "よいのざかしゃくひと", "ヨイノザカシャクヒト", "酌人", "しゃくひと"];
export function yrShakuhitoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宵ノ坂家の鬼", classId: "monster", elementId: "flame", subElementId: "horror", hp: 555, atk: 38, spd: 27, form: "humanoid", species: "yrshakuhito", skin: "#f2c79b", hair: "#1a1a22", primary: "#7a1a3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["鬼の酒盛り", 235, "flame"], d1: "鬼火と酒盛りの勢いで敵1体を近距離から焼く。30%の確率で相手をやけど状態にする。", s2: ["宵ノ坂の号令", 0, "horror"], d2: "宵ノ坂家の号令で味方全体のこうげきを1段階アップさせる。", ab: ["鬼の酒豪", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const YRYAYAMOM_NAMES = ["伏黒夜々の母", "ふしぐろややのはは", "フシグロヤヤノハハ", "夜々の母", "ややのはは"];
export function yrYayaMomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夜々の母", classId: "hero", elementId: "creepy", subElementId: "lovely", hp: 475, atk: 29, spd: 31, form: "humanoid", species: "yryayamom", skin: "#ffe0d0", hair: "#3a7a7a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#7a5af5", s1: ["母の猫じゃらし", 185, "creepy"], d1: "猫じゃらしの動きで敵1体を遠距離から混乱させる。30%の確率で相手を混乱状態にする。", s2: ["夜々の母の味", 150, "lovely"], d2: "母の味で味方全体のHPを回復する。", ab: ["猫神を見守る母", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}
export const YRRYUZEN_NAMES = ["雨野流禅", "あまのりゅうぜん", "アマノリュウゼン", "あめのりゅうぜん", "流禅", "りゅうぜん"];
export function yrRyuzenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "占流館の占い師", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 490, atk: 33, spd: 35, form: "humanoid", species: "yrryuzen", skin: "#ffe0d0", hair: "#26355e", primary: "#5e2a8a", secondary: "#23232e", accent: "#f4c92f", s1: ["流禅の占い", 210, "psycho"], d1: "占いの結果で敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["占流館の霊視", 150, "dark"], d2: "霊視の力で敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["霊視能力", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階低下する。"] });
}
export const YRHIBARI_NAMES = ["雨野雲雀", "あまのひばり", "アマノヒバリ", "あめのひばり", "雲雀", "ひばり", "Hibari Ameno"];
export function yrHibariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "誅魔忍軍の忍者", classId: "hero", elementId: "battle", subElementId: "wind", hp: 485, atk: 35, spd: 43, form: "humanoid", species: "yrhibari", skin: "#ffe0d0", hair: "#7a5af5", primary: "#26355e", secondary: "#23232e", accent: "#f2a0b5", s1: ["雲雀の苦無", 220, "battle"], d1: "苦無の投擲で敵1体を遠距離から封じ込める。20%の確率で相手を封印状態にする。", s2: ["誅魔忍軍の連携", 155, "wind"], d2: "誅魔忍軍の連携で敵全体を近距離から翻弄する。", ab: ["負けず嫌い", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const YRYUNAGI_NAMES = ["雨野夕凪", "あまのゆうなぎ", "アマノユウナギ", "あめのゆうなぎ", "夕凪", "ゆうなぎ"];
export function yrYunagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雨野家の母", classId: "hero", elementId: "dark", subElementId: "battle", hp: 510, atk: 34, spd: 32, form: "humanoid", species: "yryunagi", skin: "#ffe0d0", hair: "#5e2a8a", primary: "#26355e", secondary: "#23232e", accent: "#7fb8e8", s1: ["夕凪の忍術", 225, "dark"], d1: "夕凪の忍術で敵1体を近距離から幻惑する。25%の確率で相手を幻状態にする。", s2: ["雨野家の家訓", 0, "battle"], d2: "雨野家の家訓で味方全体のこうげきを1段階アップさせる。", ab: ["雨野家の母", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const YRYUUNADAD_NAMES = ["湯ノ花幽奈の父", "ゆのはなゆうなのちち", "ユノハナユウナノチチ", "幽奈の父", "ゆうなのちち"];
export function yrYuunaDadCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幽奈の父", classId: "hero", elementId: "horror", subElementId: "brave", hp: 525, atk: 35, spd: 29, form: "humanoid", species: "yryuunadad", skin: "#f2c79b", hair: "#8a8a8a", primary: "#7fb8e8", secondary: "#ffffff", accent: "#d8b25a", s1: ["幽奈の父の威厳", 220, "horror"], d1: "父の威厳で敵1体を遠距離から圧倒する。30%の確率で相手を恐怖状態にする。", s2: ["湯ノ花家の家訓", 0, "brave"], d2: "湯ノ花家の家訓で味方全体のこうげきを1段階アップさせる。", ab: ["娘想いの父", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const YRYUUNAMOM_NAMES = ["湯ノ花幽奈の母", "ゆのはなゆうなのはは", "ユノハナユウナノハハ", "幽奈の母", "ゆうなのはは"];
export function yrYuunaMomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幽奈の母", classId: "hero", elementId: "lovely", subElementId: "light", hp: 485, atk: 30, spd: 30, form: "humanoid", species: "yryuunamom", skin: "#ffe0d0", hair: "#f2d7e8", primary: "#d92b3a", secondary: "#ffffff", accent: "#f2a0b5", s1: ["幽奈の母の面影", 185, "lovely"], d1: "母の面影で敵1体を遠距離からときめかせる。30%の確率で相手を興奮状態にする。", s2: ["湯ノ花家の温もり", 150, "light"], d2: "湯ノ花家の温もりで味方全体のHPを回復する。", ab: ["母の包容力", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const KRTAMAMA_NAMES = ["タママ二等兵", "たままにとうへい", "タママニトウヘイ", "タママ", "たまま", "Tamama"];
export function krTamamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ケロン軍二等兵", classId: "hero", elementId: "dark", subElementId: "faker", hp: 460, atk: 34, spd: 38, form: "beast", species: "krtamama", skin: "#ffffff", hair: "#26355e", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["タママインパクト", 235, "dark"], d1: "口から放つ衝撃波で敵1体を遠距離から吹き飛ばす。", s2: ["タママの嫉妬", 155, "faker"], d2: "嫉妬のオーラで敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["軍曹大好き", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const KRKURURU_NAMES = ["クルル曹長", "くるるそうちょう", "クルルソウチョウ", "Kururu"];
export function krKururuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ケロン軍曹長", classId: "mage", elementId: "thunder", subElementId: "psycho", hp: 475, atk: 36, spd: 33, form: "beast", species: "krkururu", skin: "#ffffff", hair: "#f4c92f", primary: "#f4c92f", secondary: "#ffffff", accent: "#e8862a", s1: ["クルルの発明兵器", 230, "thunder"], d1: "発明兵器の電撃で敵1体を遠距離から痺れさせる。30%の確率で相手をまひ状態にする。", s2: ["クククの笑い", 150, "psycho"], d2: "不気味な笑い声で敵全体を遠距離から混乱させる。30%の確率で相手を混乱状態にする。", ab: ["天才発明家", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階低下する。"] });
}
export const KRDORORO_NAMES = ["ドロロ兵長", "どろろへいちょう", "ドロロヘイチョウ", "ドロロ", "どろろ", "Dororo"];
export function krDororoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ケロン軍兵長", classId: "hero", elementId: "battle", subElementId: "dark", hp: 500, atk: 37, spd: 45, form: "beast", species: "krdororo", skin: "#ffffff", hair: "#7fb8e8", primary: "#7fb8e8", secondary: "#ffffff", accent: "#8a8a8a", s1: ["ドロロの手裏剣", 225, "battle"], d1: "手裏剣の投擲で敵1体を遠距離から斬り裂く。", s2: ["忍びの残像", 160, "dark"], d2: "忍びの残像で敵全体を近距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["忍びの心", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const KRFUYUKI_NAMES = ["日向冬樹", "ひなたふゆき", "ヒナタフユキ", "冬樹", "ふゆき", "Fuyuki Hinata"];
export function krFuyukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オカルト少年", classId: "hero", elementId: "normal", subElementId: "psycho", hp: 455, atk: 28, spd: 34, form: "humanoid", species: "krfuyuki", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#7fae5a", secondary: "#ffffff", accent: "#26355e", s1: ["冬樹のオカルト知識", 195, "psycho"], d1: "オカルト知識で敵1体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", s2: ["冬樹の応援", 150, "normal"], d2: "優しい応援で味方1人のHPを回復する。", ab: ["オカルト少年", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const KRNATSUMI_NAMES = ["日向夏美", "ひなたなつみ", "ヒナタナツミ", "なつみ（ケロロ軍曹）", "Natsumi Hinata"];
export function krNatsumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "日向家の長女", classId: "hero", elementId: "battle", subElementId: "flame", hp: 495, atk: 36, spd: 39, form: "humanoid", species: "krnatsumi", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["夏美のパンチ", 230, "battle"], d1: "渾身のパンチで敵1体を近距離から殴り飛ばす。30%の確率で相手をすくみ状態にする。", s2: ["夏美の怒り", 160, "flame"], d2: "怒りのオーラで敵全体を近距離から圧倒する。20%の確率で相手を恐怖状態にする。", ab: ["運動神経抜群", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const KRAKI_NAMES = ["日向秋", "ひなたあき", "ヒナタアキ", "あき（ケロロ軍曹）", "Aki Hinata"];
export function krAkiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "日向家の母・漫画編集者", classId: "hero", elementId: "lovely", subElementId: "brave", hp: 505, atk: 33, spd: 31, form: "humanoid", species: "kraki", skin: "#ffe0d0", hair: "#8a5a34", primary: "#f2a0b5", secondary: "#ffffff", accent: "#d92b3a", s1: ["秋の編集者魂", 210, "lovely"], d1: "編集者の情熱で敵1体を遠距離からときめかせる。25%の確率で相手を興奮状態にする。", s2: ["日向家の食卓", 155, "brave"], d2: "日向家の食卓で味方全体のHPを回復する。", ab: ["日向家の母", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
