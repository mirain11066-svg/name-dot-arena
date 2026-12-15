// @ts-nocheck
// 自動作品タスク バッチ18 (2026-12-11): ニーアオートマタ
// カードデータ（作品別ファイル。旧 generate.ts L11796-L11905）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 自動作品タスク バッチ18 (2026-12-11): ニーアオートマタ
// 残り（複製された街の機械生命体）+ ニーアレプリカント +
// ニーアリィンカーネーション先頭。ヨルハ部隊司令官は司令官
// ホワイトと同一人物、エミール・デボル・ポポルはオートマタ
// カードと同一人物のため重複扱いで繰り上げ（P-33・カリル・
// 白い少女・ママ）。同名衝突（ニーア・ヨナ・ギデオン・魔王）
// は作品名つき正規名で登録し collisions.ts の候補にも追加。
// Fixed SP cards with generated full-card dot art; HP pinned
// exact in FINAL_HP_PIN. Battle riders live in battle.tsx
// ogomOnHit + STATUS_ON_HIT; ranged / all-target marks and
// cooldowns live in game.ts.
export const NACOPIED_NAMES = ["複製された街の機械生命体", "ふくせいされたまちのきかいせいめいたい", "複製された街", "ふくせいされたまち"];
export function naCopiedCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白亜の複製都市", classId: "monster", elementId: "metal", subElementId: "creepy", hp: 545, atk: 36, spd: 26, form: "robot", species: "nacopied", skin: "#d8cbb0", hair: "#d8cbb0", primary: "#f2f2f2", secondary: "#c8ccd8", accent: "#d92b3a", s1: ["白亜の街の崩落", 255, "metal"], d1: "白い街の崩落で敵1体を遠距離から押し潰す。30%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["機械生命体の群れ", 165, "metal"], d2: "機械生命体の群れで敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["白の複製", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const NRNIERYOUNG_NAMES = ["ニーア（少年期）", "にーあ（しょうねんき）", "少年ニーア", "しょうねんにーあ", "ニーア少年期"];
export function nrNierYoungCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "妹を想う少年", classId: "hero", elementId: "brave", subElementId: "battle", hp: 510, atk: 37, spd: 40, form: "humanoid", species: "nrnieryoung", skin: "#ffe8dc", hair: "#e8e8e8", primary: "#23232e", secondary: "#c8ccd8", accent: "#7cc7ff", s1: ["少年の剣", 240, "battle"], d1: "剣で敵1体を近距離から斬る。25%の確率で相手をすくみ状態にする。", s2: ["ヨナへの想い", 155, "lovely"], d2: "妹への想いで味方全体のHPを回復する。", ab: ["妹を守る約束", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const NRNIERADULT_NAMES = ["ニーア（青年期）", "にーあ（せいねんき）", "青年ニーア", "せいねんにーあ", "ニーア青年期"];
export function nrNierAdultCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "復讐に生きる青年", classId: "hero", elementId: "battle", subElementId: "dark", hp: 575, atk: 40, spd: 38, form: "humanoid", species: "nrnieradult", skin: "#ffe8dc", hair: "#e8e8e8", primary: "#23232e", secondary: "#3a3f52", accent: "#d92b3a", s1: ["百獣の剣王", 270, "battle"], d1: "大剣で敵1体を近距離から斬り裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["闇の手", 175, "dark"], d2: "闇の手で敵全体を遠距離から掴み潰す。25%の確率で相手を恐怖状態にする。", ab: ["復讐の青年", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const NRYONAH_NAMES = ["ヨナ（ニーアレプリカント）", "よな（にーあれぷりかんと）", "ニーアレプリカントのヨナ", "ヨナちゃん"];
export function nrYonahCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒文病の少女", classId: "priest", elementId: "lovely", subElementId: "light", hp: 480, atk: 30, spd: 32, form: "humanoid", species: "nryonah", skin: "#ffe8dc", hair: "#f2f2f2", primary: "#ffffff", secondary: "#2a9d8f", accent: "#f49ac1", s1: ["ヨナの手紙", 215, "lovely"], d1: "手紙の言葉で敵1体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", s2: ["ヨナの笑顔", 150, "lovely"], d2: "笑顔で味方全体のHPを回復する。", ab: ["黒文病", "攻撃を受けたとき、20%の確率で攻撃した相手を呪い状態にする。"] });
}
export const NRKAINE_NAMES = ["カイネ", "かいね", "カイネ（ニーアレプリカント）", "Kainé"];
export function nrKaineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マモノ憑きの剣士", classId: "assassin", elementId: "battle", subElementId: "dark", hp: 560, atk: 40, spd: 44, form: "humanoid", species: "nrkaine", skin: "#ffe8dc", hair: "#e8e8e8", primary: "#1f4e5f", secondary: "#23232e", accent: "#ffffff", s1: ["カイネの鋸剣", 260, "battle"], d1: "鋸剣で敵1体を近距離から切り裂く。25%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["暴言の嵐", 170, "dark"], d2: "暴言の嵐で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["マモノ憑き", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const NRWEISS_NAMES = ["白の書", "しろのしょ", "シロの書", "グリモア・ヴァイス", "ぐりもあ・ゔぁいす"];
export function nrWeissCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "傲慢な白の魔書", classId: "mage", elementId: "light", subElementId: "psycho", hp: 505, atk: 35, spd: 36, form: "ghost", species: "nrweiss", skin: "#f2f2f2", hair: "#f2f2f2", primary: "#ffffff", secondary: "#c8ccd8", accent: "#f4c92f", s1: ["白の書の黒槍", 245, "light"], d1: "黒槍で敵1体を遠距離から貫く。25%の確率で相手を封印状態にする。", s2: ["封印の言葉", 0, "light"], d2: "封印の言葉で味方全体のこうげきを1段階アップさせる。", ab: ["傲慢な魔書", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const NRNOIR_NAMES = ["黒の書", "くろのしょ", "クロの書", "グリモア・ノワール", "ぐりもあ・のわーる"];
export function nrNoirCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "契約の黒の魔書", classId: "mage", elementId: "dark", subElementId: "horror", hp: 520, atk: 37, spd: 34, form: "ghost", species: "nrnoir", skin: "#3a3f52", hair: "#3a3f52", primary: "#23232e", secondary: "#c8ccd8", accent: "#d92b3a", s1: ["黒の書の衝撃", 250, "dark"], d1: "衝撃波で敵1体を遠距離から幻惑する。30%の確率で相手を幻状態にする。使用後は1ターン休む。", s2: ["影の眷属", 165, "dark"], d2: "影の眷属で敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["契約の書", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const NRSHADOWLORD_NAMES = ["魔王（ニーアレプリカント）", "まおう（にーあれぷりかんと）", "ニーアレプリカントの魔王", "シャドウロード"];
export function nrShadowlordCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "娘を想う魔王", classId: "monster", elementId: "dark", subElementId: "battle", hp: 585, atk: 40, spd: 36, form: "humanoid", species: "nrshadowlord", skin: "#ffe8dc", hair: "#e8e8e8", primary: "#23232e", secondary: "#3a3f52", accent: "#d92b3a", s1: ["魔王の大剣", 275, "dark"], d1: "大剣で敵1体を近距離から斬り裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["影の波動", 180, "dark"], d2: "影の波動で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["娘への執着", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const NRMASKEDKING_NAMES = ["仮面の王", "かめんのおう", "仮面の王（ニーアレプリカント）"];
export function nrMaskedKingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "砂の国の仮面の王", classId: "knight", elementId: "earth", subElementId: "brave", hp: 530, atk: 36, spd: 33, form: "humanoid", species: "nrmaskedking", skin: "#ffe8dc", hair: "#23232e", primary: "#3a2a1a", secondary: "#f4c92f", accent: "#d92b3a", s1: ["仮面の王の槍", 245, "battle"], d1: "槍で敵1体を近距離から貫く。25%の確率で相手のすばやさが1段階低下する。", s2: ["砂の国の号令", 0, "earth"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["掟の王", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const NRFYRA_NAMES = ["フィーア", "ふぃーあ", "フィーア（ニーアレプリカント）", "Fyra"];
export function nrFyraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王に仕える侍女", classId: "hero", elementId: "wind", subElementId: "earth", hp: 515, atk: 35, spd: 39, form: "humanoid", species: "nrfyra", skin: "#ffe8dc", hair: "#23232e", primary: "#3a3f52", secondary: "#f4c92f", accent: "#d92b3a", s1: ["フィーアの槍", 240, "battle"], d1: "槍で敵1体を近距離から貫く。20%の確率で相手をすくみ状態にする。", s2: ["砂塵の舞", 160, "wind"], d2: "砂塵の舞で敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["王への忠誠", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const NRTYRANN_NAMES = ["テュラン", "てゅらん", "テュラン（ニーアレプリカント）", "Tyrann"];
export function nrTyrannCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "憑依するマモノ", classId: "monster", elementId: "horror", subElementId: "dark", hp: 540, atk: 38, spd: 37, form: "ghost", species: "nrtyrann", skin: "#23232e", hair: "#23232e", primary: "#1a1a24", secondary: "#3a3f52", accent: "#f4c92f", s1: ["テュランの爪", 255, "horror"], d1: "爪で敵1体を近距離から切り裂く。25%の確率で相手を幻状態にする。", s2: ["影の嘲笑", 170, "dark"], d2: "嘲笑で敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["憑依するマモノ", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}
export const NRHALUA_NAMES = ["ハルア", "はるあ", "ハルア（ニーアレプリカント）", "Halua"];
export function nrHaluaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "マモノになった少女", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 495, atk: 33, spd: 38, form: "humanoid", species: "nrhalua", skin: "#ffe8dc", hair: "#b08a5a", primary: "#a8c8a0", secondary: "#ffffff", accent: "#7a4fd9", s1: ["ハルアの影弾", 235, "dark"], d1: "影弾で敵1体を遠距離から撃つ。25%の確率で相手を恐怖状態にする。", s2: ["兄妹の歌", 155, "lovely"], d2: "兄妹の歌で味方全体のHPを回復する。", ab: ["マモノの少女", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const NRGIDEON_NAMES = ["ギデオン（ニーアレプリカント）", "ぎでおん（にーあれぷりかんと）", "ニーアレプリカントのギデオン"];
export function nrGideonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "屑鉄の武器屋", classId: "hero", elementId: "metal", subElementId: "flame", hp: 500, atk: 34, spd: 32, form: "humanoid", species: "nrgideon", skin: "#ffe8dc", hair: "#5a3a22", primary: "#7a5a3a", secondary: "#3a3f52", accent: "#f28c28", s1: ["ギデオンの鍛造", 230, "metal"], d1: "鍛造の槌で敵1体を近距離から打つ。25%の確率で相手をやけど状態にする。", s2: ["武器屋の品揃え", 0, "metal"], d2: "品揃えで味方全体のこうげきを1段階アップさせる。", ab: ["兄への想い", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const NRJAKOB_NAMES = ["ヤコブ", "やこぶ", "ヤコブ（ニーアレプリカント）", "Jakob"];
export function nrJakobCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "弟を守る兄", classId: "hero", elementId: "metal", subElementId: "earth", hp: 525, atk: 36, spd: 30, form: "humanoid", species: "nrjakob", skin: "#ffe8dc", hair: "#3a2a1a", primary: "#5a4a3a", secondary: "#7a8a4a", accent: "#f28c28", s1: ["ヤコブの鉄槌", 245, "metal"], d1: "鉄槌で敵1体を近距離から打ち砕く。25%の確率で相手をすくみ状態にする。", s2: ["屑鉄シャワー", 160, "metal"], d2: "屑鉄の雨で敵全体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", ab: ["弟を守る兄", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const NRLOUISE_NAMES = ["ルイーゼ", "るいーぜ", "ルイーゼ（ニーアレプリカント）", "Louise"];
export function nrLouiseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "難破船の少女", classId: "mage", elementId: "water", subElementId: "horror", hp: 535, atk: 38, spd: 35, form: "humanoid", species: "nrlouise", skin: "#ffe8dc", hair: "#4a4a55", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["ルイーゼの水流", 250, "water"], d1: "水流で敵1体を遠距離から幻惑する。30%の確率で相手を幻状態にする。使用後は1ターン休む。", s2: ["難破船の歌", 170, "water"], d2: "歌で敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["孤独な少女", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const NRHOOK_NAMES = ["フック", "ふっく", "フック（ニーアレプリカント）", "Hook"];
export function nrHookCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉤爪の巨大マモノ", classId: "monster", elementId: "horror", subElementId: "battle", hp: 570, atk: 40, spd: 24, form: "ghost", species: "nrhook", skin: "#23232e", hair: "#23232e", primary: "#1a1a24", secondary: "#3a3f52", accent: "#f4c92f", s1: ["フックの鉤爪", 265, "horror"], d1: "鉤爪で敵1体を近距離から引き裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["影の咆哮", 175, "horror"], d2: "咆哮で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["巨大なマモノ", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const NRP33_NAMES = ["P-33", "ぴーさんじゅうさん", "ピー33", "P33"];
export function nrP33Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "屑鉄の守護機械", classId: "monster", elementId: "metal", subElementId: "earth", hp: 555, atk: 39, spd: 22, form: "robot", species: "nrp33", skin: "#7a8aa0", hair: "#7a8aa0", primary: "#5a6a82", secondary: "#3a3f52", accent: "#f28c28", s1: ["P-33の鉄拳", 260, "metal"], d1: "鉄拳で敵1体を近距離から打ち砕く。25%の確率で相手を麻痺状態にする。使用後は1ターン休む。", s2: ["屑鉄の砲撃", 170, "metal"], d2: "砲撃で敵全体を遠距離から吹き飛ばす。20%の確率で相手をやけど状態にする。", ab: ["カリルを守る機械", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const NRKALIL_NAMES = ["カリル", "かりる", "カリル（ニーアレプリカント）", "Kalil"];
export function nrKalilCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さなマモノの子", classId: "monster", elementId: "dark", subElementId: "lovely", hp: 485, atk: 31, spd: 36, form: "ghost", species: "nrkalil", skin: "#23232e", hair: "#23232e", primary: "#1a1a24", secondary: "#3a3f52", accent: "#f4c92f", s1: ["カリルの影弾", 220, "dark"], d1: "影弾で敵1体を遠距離から惑わせる。30%の確率で相手を混乱状態にする。", s2: ["P-33との絆", 150, "dark"], d2: "絆の力で味方全体のHPを回復する。", ab: ["小さなマモノ", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const NRWHITEGIRL_NAMES = ["白い少女", "しろいしょうじょ", "白い少女（ニーアリィンカーネーション）"];
export function nrWhiteGirlCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "檻の白い少女", classId: "hero", elementId: "light", subElementId: "brave", hp: 545, atk: 37, spd: 34, form: "humanoid", species: "nrwhitegirl", skin: "#ffe8dc", hair: "#f6e3c0", primary: "#ffffff", secondary: "#f2e8d0", accent: "#7cc7ff", s1: ["白い少女の剣", 250, "light"], d1: "剣で敵1体を近距離から斬る。25%の確率で相手を封印状態にする。", s2: ["檻の光", 165, "light"], d2: "檻の光で敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["檻の少女", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const NRMAMA_NAMES = ["ママ（ニーアリィンカーネーション）", "まま（にーありぃんかーねーしょん）", "ニーアリィンカーネーションのママ", "ママ", "まま"];
export function nrMamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "檻の案内人", classId: "priest", elementId: "light", subElementId: "creepy", hp: 490, atk: 32, spd: 40, form: "ghost", species: "nrmama", skin: "#f2f2f2", hair: "#f2f2f2", primary: "#ffffff", secondary: "#c8c8e8", accent: "#23232e", s1: ["ママの導き", 225, "light"], d1: "導きの声で敵1体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", s2: ["ママの子守唄", 155, "light"], d2: "子守唄で味方全体のHPを回復する。", ab: ["檻の案内人", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const BATCH18_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [NACOPIED_NAMES, naCopiedCard], [NRNIERYOUNG_NAMES, nrNierYoungCard],
  [NRNIERADULT_NAMES, nrNierAdultCard], [NRYONAH_NAMES, nrYonahCard],
  [NRKAINE_NAMES, nrKaineCard], [NRWEISS_NAMES, nrWeissCard],
  [NRNOIR_NAMES, nrNoirCard], [NRSHADOWLORD_NAMES, nrShadowlordCard],
  [NRMASKEDKING_NAMES, nrMaskedKingCard], [NRFYRA_NAMES, nrFyraCard],
  [NRTYRANN_NAMES, nrTyrannCard], [NRHALUA_NAMES, nrHaluaCard],
  [NRGIDEON_NAMES, nrGideonCard], [NRJAKOB_NAMES, nrJakobCard],
  [NRLOUISE_NAMES, nrLouiseCard], [NRHOOK_NAMES, nrHookCard],
  [NRP33_NAMES, nrP33Card], [NRKALIL_NAMES, nrKalilCard],
  [NRWHITEGIRL_NAMES, nrWhiteGirlCard], [NRMAMA_NAMES, nrMamaCard],
];
export function batch18Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH18_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
