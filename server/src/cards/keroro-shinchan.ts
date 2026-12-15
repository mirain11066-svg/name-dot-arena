// @ts-nocheck
// ケロロ軍曹残り + クレヨンしんちゃん batch
// カードデータ（作品別ファイル。旧 generate.ts L10918-L11013）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ケロロ軍曹残り + クレヨンしんちゃん batch
// (auto queue batch 10, 2026-12-11): 西澤桃華 /
// サブロー / 東谷小雪 / アンゴル＝モア /
// ポール森山 / 556 / ラビー / ヴァイパー /
// ガルル中尉 / ゾルル兵長 / プルル看護長 /
// ダークケロロ / 野原みさえ / 野原ひろし /
// 野原ひまわり / シロ / 風間トオル / 桜田ネネ /
// 佐藤マサオ / ボーちゃん. 野原しんのすけは
// 追加済みのため無視しボーちゃんを繰り上げ。
// ヴァイパーは同名衝突のため作品名付き。
// Fixed SP cards with generated full-card dot art
// (species kr* / sc* in sprite.tsx FULL_CARD_ART);
// HP pinned exact in FINAL_HP_PIN. Battle riders
// live in battle.tsx ogomOnHit + STATUS_ON_HIT;
// ranged / all-target marks and cooldowns live
// in game.ts.
export const KRMOMOKA_NAMES = ["西澤桃華", "にしざわももか", "ニシザワモモカ", "桃華", "ももか（ケロロ軍曹）", "Momoka Nishizawa"];
export function krMomokaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "西澤財閥のお嬢様", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 475, atk: 31, spd: 34, form: "humanoid", species: "krmomoka", skin: "#ffe0d0", hair: "#7fb8e8", primary: "#f2a0b5", secondary: "#ffffff", accent: "#7a5af5", s1: ["桃華の裏の顔", 215, "faker"], d1: "裏の顔の迫力で敵1体を近距離からすくませる。30%の確率で相手をすくみ状態にする。", s2: ["西澤家の財力", 0, "lovely"], d2: "西澤家の財力で味方全体のこうげきを1段階アップさせる。", ab: ["二重人格", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const KRSABURO_NAMES = ["サブロー", "さぶろう（ケロロ軍曹）", "サブロー（ケロロ軍曹）", "Saburo"];
export function krSaburoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "現実を描く少年", classId: "mage", elementId: "psycho", subElementId: "faker", hp: 490, atk: 33, spd: 36, form: "humanoid", species: "krsaburo", skin: "#ffe0d0", hair: "#c8ccd8", primary: "#2e8a5a", secondary: "#ffffff", accent: "#d92b3a", s1: ["現実改変の鉛筆", 225, "psycho"], d1: "描いたものを現実にする鉛筆で敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["サブローのスケッチ", 155, "faker"], d2: "不思議なスケッチで敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["無限の可能性", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階低下する。"] });
}
export const KRKOYUKI_NAMES = ["東谷小雪", "あずまやこゆき", "アズマヤコユキ", "小雪", "こゆき（ケロロ軍曹）", "Koyuki Azumaya"];
export function krKoyukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍びの少女", classId: "hero", elementId: "battle", subElementId: "wind", hp: 500, atk: 36, spd: 46, form: "humanoid", species: "krkoyuki", skin: "#ffe0d0", hair: "#2a9d6a", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["小雪の手裏剣", 220, "battle"], d1: "手裏剣の投擲で敵1体を遠距離から斬り裂く。25%の確率で相手のすばやさが1段階低下する。", s2: ["忍びの里の風", 160, "wind"], d2: "忍びの里の風をまとって敵全体を近距離から翻弄する。", ab: ["忍びの身軽さ", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const KRMOIS_NAMES = ["アンゴル＝モア", "アンゴルモア", "あんごるもあ", "モア", "もあ（ケロロ軍曹）", "Angol Mois"];
export function krMoisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破壊神の娘", classId: "priest", elementId: "light", subElementId: "dark", hp: 540, atk: 38, spd: 35, form: "humanoid", species: "krmois", skin: "#ffe0d0", hair: "#f4c92f", primary: "#ffffff", secondary: "#7fb8e8", accent: "#d92b3a", s1: ["ルシファースピア", 245, "light"], d1: "惑星を砕く槍で敵1体を遠距離から貫く。20%の確率で相手を恐怖状態にする。", s2: ["モアの笑顔", 150, "lovely"], d2: "無垢な笑顔で味方全体のHPを回復する。", ab: ["破壊神の娘", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const KRPAUL_NAMES = ["ポール森山", "ぽーるもりやま", "ポールモリヤマ", "ポール（ケロロ軍曹）", "Paul Moriyama"];
export function krPaulCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "西澤家の執事", classId: "hero", elementId: "normal", subElementId: "brave", hp: 520, atk: 32, spd: 28, form: "humanoid", species: "krpaul", skin: "#f2c79b", hair: "#c8ccd8", primary: "#23232e", secondary: "#ffffff", accent: "#d8b25a", s1: ["ポールの紅茶", 150, "normal"], d1: "完璧な紅茶で味方1人のHPを回復する。", s2: ["ポールの威圧", 190, "brave"], d2: "執事の威圧で敵全体を遠距離から圧倒する。25%の確率で相手を恐怖状態にする。", ab: ["西澤家に仕える執事", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const KR556_NAMES = ["556", "コゴロー", "こごろー", "556（ケロロ軍曹）", "Kogoro"];
export function kr556Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙探偵", classId: "hero", elementId: "faker", subElementId: "battle", hp: 485, atk: 34, spd: 38, form: "beast", species: "kr556", skin: "#ffffff", hair: "#f4c92f", primary: "#8a6a4a", secondary: "#ffffff", accent: "#7a5af5", s1: ["宇宙探偵の推理", 210, "faker"], d1: "鋭い推理で敵1体を遠距離から混乱させる。30%の確率で相手を混乱状態にする。", s2: ["556の追跡", 165, "battle"], d2: "執念の追跡で敵全体を近距離から追い詰める。20%の確率で相手を封印状態にする。", ab: ["名探偵の勘", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const KRRABBY_NAMES = ["ラビー", "らびー（ケロロ軍曹）", "ラビー（ケロロ軍曹）", "Rabby"];
export function krRabbyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "うさぎの宇宙人", classId: "hero", elementId: "lovely", subElementId: "creepy", hp: 455, atk: 30, spd: 42, form: "beast", species: "krrabby", skin: "#f2a0b5", hair: "#ffffff", primary: "#f2a0b5", secondary: "#ffffff", accent: "#d92b3a", s1: ["ラビーのにんじんブラスター", 200, "lovely"], d1: "にんじん型ブラスターで敵1体を遠距離から撃つ。30%の確率で相手を興奮状態にする。", s2: ["ぴょんぴょんジャンプ", 150, "wind"], d2: "跳ね回るジャンプで敵全体を近距離から混乱させる。20%の確率で相手を混乱状態にする。", ab: ["うさ耳の聴覚", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}
export const KRVIPER_NAMES = ["ヴァイパー（ケロロ軍曹）", "ヴァイパー星人", "ゔぁいぱー（ケロロ軍曹）", "Viper (Keroro)"];
export function krViperCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蛇の侵略者", classId: "monster", elementId: "dark", subElementId: "battle", hp: 525, atk: 37, spd: 33, form: "beast", species: "krviper", skin: "#f28a8a", hair: "#7a1a3a", primary: "#ffffff", secondary: "#26355e", accent: "#f4c92f", s1: ["ヴァイパーの毒牙", 235, "dark"], d1: "毒牙で敵1体を近距離から噛みつく。30%の確率で相手を毒状態にする。", s2: ["蛇の軍団", 160, "creepy"], d2: "蛇の軍団で敵全体を遠距離から襲う。20%の確率で相手を恐怖状態にする。", ab: ["ヴァイパー星人の執念", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const KRGARURU_NAMES = ["ガルル中尉", "がるるちゅうい", "ガルルチュウイ", "ガルル", "がるる", "Garuru"];
export function krGaruruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガルル小隊隊長", classId: "hero", elementId: "battle", subElementId: "metal", hp: 560, atk: 39, spd: 32, form: "beast", species: "krgaruru", skin: "#7a5af5", hair: "#3a2a6a", primary: "#3a2a6a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ガルルのハンマー", 250, "battle"], d1: "巨大ハンマーで敵1体を近距離から叩き潰す。30%の確率で相手をすくみ状態にする。", s2: ["ガルル小隊の号令", 0, "metal"], d2: "ガルル小隊の号令で味方全体のこうげきを1段階アップさせる。", ab: ["ガルル小隊隊長", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const KRZORURU_NAMES = ["ゾルル兵長", "ぞるるへいちょう", "ゾルルヘイチョウ", "ゾルル", "ぞるる", "Zoruru"];
export function krZoruruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "半機械の暗殺者", classId: "hero", elementId: "dark", subElementId: "metal", hp: 515, atk: 38, spd: 44, form: "beast", species: "krzoruru", skin: "#c8ccd8", hair: "#f4c92f", primary: "#5a5a72", secondary: "#23232e", accent: "#d92b3a", s1: ["ゾルルの暗殺剣", 240, "dark"], d1: "暗殺剣で敵1体を近距離から斬り裂く。25%の確率で相手を毒状態にする。", s2: ["機械化の残像", 155, "metal"], d2: "機械化した体の残像で敵全体を近距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["半機械の体", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/12回復する。"] });
}
export const KRPURURU_NAMES = ["プルル看護長", "ぷるるかんごちょう", "プルルカンゴチョウ", "プルル", "ぷるる", "Pururu"];
export function krPururuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガルル小隊の看護長", classId: "priest", elementId: "lovely", subElementId: "light", hp: 470, atk: 29, spd: 36, form: "beast", species: "krpururu", skin: "#b39ddb", hair: "#7a5af5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#d92b3a", s1: ["プルルの注射", 185, "lovely"], d1: "巨大注射で敵1体を近距離から突く。20%の確率で相手をまひ状態にする。", s2: ["看護長の手当て", 155, "light"], d2: "看護長の手当てで味方全体のHPを回復する。", ab: ["医療兵の優しさ", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。味方のHPを回復すると、自分もその半分回復する。"] });
}
export const KRDARKKERORO_NAMES = ["ダークケロロ", "だーくけろろ", "ダークケロロ（ケロロ軍曹）", "Dark Keroro"];
export function krDarkKeroroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の軍曹", classId: "monster", elementId: "dark", subElementId: "horror", hp: 565, atk: 40, spd: 37, form: "beast", species: "krdarkkeroro", skin: "#2e8a5a", hair: "#23232e", primary: "#23232e", secondary: "#7a1a3a", accent: "#f4c92f", s1: ["ダークケロロの闇", 255, "dark"], d1: "闇の力で敵1体を遠距離から飲み込む。30%の確率で相手を恐怖状態にする。", s2: ["闇の侵略", 165, "horror"], d2: "闇の侵略で敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["闇の軍曹", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const SCMISAE_NAMES = ["野原みさえ", "のはらみさえ", "ノハラミサエ", "みさえ", "Misae Nohara"];
export function scMisaeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "野原家の母", classId: "hero", elementId: "battle", subElementId: "flame", hp: 505, atk: 36, spd: 34, form: "humanoid", species: "scmisae", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f2a0b5", secondary: "#7fb8e8", accent: "#d92b3a", s1: ["みさえのグリグリ攻撃", 230, "battle"], d1: "拳のグリグリ攻撃で敵1体を近距離から懲らしめる。30%の確率で相手をすくみ状態にする。", s2: ["母ちゃんの説教", 160, "flame"], d2: "母ちゃんの説教で敵全体を遠距離から圧倒する。25%の確率で相手を恐怖状態にする。", ab: ["野原家の母", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const SCHIROSHI_NAMES = ["野原ひろし", "のはらひろし", "ノハラヒロシ", "ひろし（クレヨンしんちゃん）", "Hiroshi Nohara"];
export function scHiroshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "野原家の父", classId: "hero", elementId: "normal", subElementId: "brave", hp: 525, atk: 33, spd: 30, form: "humanoid", species: "schiroshi", skin: "#f2c79b", hair: "#23232e", primary: "#d8c9a8", secondary: "#ffffff", accent: "#2a7a7a", s1: ["ひろしの靴下", 205, "creepy"], d1: "強烈な靴下の匂いで敵1体を遠距離から混乱させる。30%の確率で相手を混乱状態にする。", s2: ["ひろしの意地", 0, "brave"], d2: "サラリーマンの意地で味方全体のこうげきを1段階アップさせる。", ab: ["住宅ローンの重み", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const SCHIMAWARI_NAMES = ["野原ひまわり", "のはらひまわり", "ノハラヒマワリ", "ひまわり（クレヨンしんちゃん）", "Himawari Nohara"];
export function scHimawariCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "野原家の赤ちゃん", classId: "hero", elementId: "lovely", subElementId: "light", hp: 445, atk: 27, spd: 32, form: "humanoid", species: "schimawari", skin: "#ffe0d0", hair: "#8a5a34", primary: "#f4c92f", secondary: "#f2a0b5", accent: "#e8862a", s1: ["ひまわりの笑顔", 180, "lovely"], d1: "赤ちゃんの笑顔で敵1体を遠距離からときめかせる。35%の確率で相手を興奮状態にする。", s2: ["きらきら大好き", 145, "light"], d2: "きらきらしたものへの執着で敵全体を遠距離から混乱させる。20%の確率で相手を混乱状態にする。", ab: ["赤ちゃんの魅力", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const SCSHIRO_NAMES = ["シロ（クレヨンしんちゃん）", "しろ（クレヨンしんちゃん）", "野原シロ", "のはらしろ", "Shiro (Shin-chan)"];
export function scShiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "野原家の愛犬", classId: "hero", elementId: "normal", subElementId: "wind", hp: 465, atk: 31, spd: 40, form: "beast", species: "scshiro", skin: "#ffffff", hair: "#ffffff", primary: "#ffffff", secondary: "#26355e", accent: "#26355e", s1: ["シロの体当たり", 210, "normal"], d1: "小さな体の体当たりで敵1体を近距離から吹き飛ばす。25%の確率で相手をすくみ状態にする。", s2: ["シロの遠吠え", 150, "wind"], d2: "遠吠えで敵全体を遠距離から震え上がらせる。20%の確率で相手を恐怖状態にする。", ab: ["野原家の番犬", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const SCKAZAMA_NAMES = ["風間トオル", "かざまとおる", "カザマトオル", "風間くん", "かざまくん", "Toru Kazama"];
export function scKazamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "かすかべ防衛隊の優等生", classId: "mage", elementId: "psycho", subElementId: "normal", hp: 460, atk: 30, spd: 35, form: "humanoid", species: "sckazama", skin: "#ffe0d0", hair: "#26355e", primary: "#7fb8e8", secondary: "#ffffff", accent: "#26355e", s1: ["風間くんの知識", 200, "psycho"], d1: "豊富な知識で敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["かすかべ防衛隊の作戦", 0, "normal"], d2: "かすかべ防衛隊の作戦で味方全体のこうげきを1段階アップさせる。", ab: ["優等生のプライド", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階低下する。"] });
}
export const SCNENE_NAMES = ["桜田ネネ", "さくらだねね", "サクラダネネ", "ネネちゃん", "ねねちゃん", "Nene Sakurada"];
export function scNeneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リアルおままごとの女王", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 455, atk: 31, spd: 36, form: "humanoid", species: "scnene", skin: "#ffe0d0", hair: "#a85a34", primary: "#f2a0b5", secondary: "#ffffff", accent: "#2a9d6a", s1: ["ネネちゃんのうさぎ", 215, "lovely"], d1: "うさぎのぬいぐるみで敵1体を近距離から叩く。25%の確率で相手をすくみ状態にする。", s2: ["リアルおままごと", 155, "faker"], d2: "リアルおままごとに敵全体を近距離から巻き込む。30%の確率で相手を混乱状態にする。", ab: ["ネネちゃんの圧", "攻撃を受けたとき、20%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const SCMASAO_NAMES = ["佐藤マサオ", "さとうまさお", "サトウマサオ", "マサオくん", "まさおくん", "Masao Sato"];
export function scMasaoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "泣き虫の園児", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 440, atk: 26, spd: 33, form: "humanoid", species: "scmasao", skin: "#ffe0d0", hair: "#7fb8e8", primary: "#2e8a5a", secondary: "#26355e", accent: "#f2a0b5", s1: ["マサオくんの涙", 175, "water"], d1: "大粒の涙で敵1体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", s2: ["マサオくんの応援", 150, "lovely"], d2: "一生懸命な応援で味方1人のHPを回復する。", ab: ["泣き虫の勇気", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const SCBOCHAN_NAMES = ["ボーちゃん", "ぼーちゃん", "ボーちゃん（クレヨンしんちゃん）", "Bo-chan"];
export function scBochanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "石マニアの園児", classId: "mage", elementId: "psycho", subElementId: "earth", hp: 480, atk: 29, spd: 27, form: "humanoid", species: "scbochan", skin: "#ffe0d0", hair: "#23232e", primary: "#f4c92f", secondary: "#26355e", accent: "#8a8a8a", s1: ["ボーちゃんの石", 195, "earth"], d1: "大切な石を投げて敵1体を遠距離から打つ。25%の確率で相手のすばやさが1段階低下する。", s2: ["鼻水の神秘", 160, "psycho"], d2: "鼻水の神秘的な動きで敵全体を遠距離から幻惑する。30%の確率で相手を幻状態にする。", ab: ["石マニアの集中", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
