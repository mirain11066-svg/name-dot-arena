// @ts-nocheck
// 自動作品タスク バッチ16 (2026-12-11): ドラゴンズドグマ残り +
// カードデータ（作品別ファイル。旧 generate.ts L11581-L11687）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 自動作品タスク バッチ16 (2026-12-11): ドラゴンズドグマ残り +
// ドラッグオンドラグーン先頭。ドラゴン（グレゴル）とカイムは
// 既存カードのため重複として飛ばし、ワン・ツーへ繰り上げ。
// マナ・エリス・ゼロは既存カードと同名のため作品名つき正規名で
// 登録し、collisions.ts の候補にも追加。Fixed SP cards with
// generated full-card dot art (species dd*/dod* in sprite.tsx
// FULL_CARD_ART); HP pinned exact in FINAL_HP_PIN. Battle riders
// live in battle.tsx ogomOnHit + STATUS_ON_HIT; ranged /
// all-target marks and cooldowns live in game.ts.
export const DDURDRAGON_NAMES = ["ウルドラゴン", "うるどらごん", "ウルドラゴン（ドラゴンズドグマ）", "Ur-Dragon"];
export function ddUrDragonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "腐敗の巨竜", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 585, atk: 40, spd: 26, form: "dragon", species: "ddurdragon", skin: "#3a3f52", hair: "#23232e", primary: "#3a3f52", secondary: "#5e2a8a", accent: "#d92b3a", s1: ["ウルドラゴンの爪", 265, "dragon"], d1: "腐敗した巨大な爪で敵1体を近距離から引き裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["腐敗のブレス", 175, "dark"], d2: "腐敗のブレスで敵全体を遠距離から蝕む。25%の確率で相手を毒状態にする。", ab: ["千年の腐敗", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const DDDISA_NAMES = ["ディーサ", "でぃーさ", "ディーサ（ドラゴンズドグマ）", "女王ディーサ", "Disa"];
export function ddDisaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴェルムントの女王", classId: "hero", elementId: "faker", subElementId: "psycho", hp: 505, atk: 33, spd: 32, form: "humanoid", species: "dddisa", skin: "#ffe0d0", hair: "#8a4a2a", primary: "#2e5a3a", secondary: "#8a5a34", accent: "#f4c92f", s1: ["ディーサの謀略", 230, "faker"], d1: "巧みな謀略で敵1体を遠距離から惑わせる。30%の確率で相手を混乱状態にする。", s2: ["女王の勅令", 0, "psycho"], d2: "女王の勅令で味方全体のこうげきを1段階アップさせる。", ab: ["策謀の女王", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const DDNADINIA_NAMES = ["ナデニア", "なでにあ", "ナデニア（ドラゴンズドグマ）", "神皇ナデニア", "Nadinia"];
export function ddNadiniaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バクバタルの神皇", classId: "priest", elementId: "light", subElementId: "leaf", hp: 520, atk: 34, spd: 30, form: "beast", species: "ddnadinia", skin: "#f2e8d0", hair: "#f2e8d0", primary: "#7ac74f", secondary: "#f2e8d0", accent: "#f4c92f", s1: ["ナデニアの祈祷", 235, "light"], d1: "神皇の祈祷で敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["神皇の加護", 160, "light"], d2: "神皇の加護で味方全体のHPを回復する。", ab: ["獣人の神皇", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const DODANGEL_NAMES = ["アンヘル", "あんへる", "アンヘル（ドラッグオンドラグーン）", "紅き竜アンヘル", "Angelus"];
export function dodAngelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅き竜", classId: "monster", elementId: "dragon", subElementId: "flame", hp: 580, atk: 40, spd: 34, form: "dragon", species: "dodangel", skin: "#d92b3a", hair: "#8a1a1a", primary: "#d92b3a", secondary: "#f28c28", accent: "#f4c92f", s1: ["アンヘルの炎ブレス", 260, "flame"], d1: "炎のブレスで敵1体を遠距離から焼き尽くす。30%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["竜の翼撃", 170, "wind"], d2: "巨大な翼で敵全体を近距離から薙ぎ払う。20%の確率で相手を恐怖状態にする。", ab: ["契約の竜", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const DODFURIAE_NAMES = ["フリアエ", "ふりあえ", "フリアエ（ドラッグオンドラグーン）", "封印の女神フリアエ", "Furiae"];
export function dodFuriaeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "封印の女神", classId: "priest", elementId: "light", subElementId: "lovely", hp: 490, atk: 31, spd: 33, form: "humanoid", species: "dodfuriae", skin: "#ffe0d0", hair: "#c8ccd8", primary: "#c8b8e8", secondary: "#ffffff", accent: "#7cc7ff", s1: ["フリアエの封印", 225, "light"], d1: "封印の力で敵1体を遠距離から封じ込める。30%の確率で相手を封印状態にする。", s2: ["封印の祈り", 155, "light"], d2: "封印の女神の祈りで味方全体のHPを回復する。", ab: ["封印の女神", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const DODINUART_NAMES = ["イウヴァルト", "いうゔぁると", "イウヴァルト（ドラッグオンドラグーン）", "Inuart"];
export function dodInuartCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竪琴の貴公子", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 515, atk: 35, spd: 36, form: "humanoid", species: "dodinuart", skin: "#ffe0d0", hair: "#c0392b", primary: "#d92b3a", secondary: "#5a3a2a", accent: "#f4c92f", s1: ["イウヴァルトの竪琴", 235, "wind"], d1: "竪琴の音色で敵1体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", s2: ["貴公子の剣", 160, "battle"], d2: "貴公子の剣で敵全体を近距離から斬り払う。20%の確率で相手をすくみ状態にする。", ab: ["フリアエへの想い", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const DODVERDELET_NAMES = ["ヴェルドレ", "うゔぇるどれ", "ヴェルドレ（ドラッグオンドラグーン）", "Verdelet"];
export function dodVerdeletCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "封印の神官", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 530, atk: 36, spd: 29, form: "humanoid", species: "dodverdelet", skin: "#f2f2f2", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#8a2a3a", s1: ["ヴェルドレの呪詛", 245, "dark"], d1: "神官の呪詛で敵1体を遠距離から蝕む。30%の確率で相手を呪い状態にする。", s2: ["神官の説教", 165, "psycho"], d2: "狂信的な説教で敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["狂信の神官", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const DODARIOCH_NAMES = ["アリオーシュ", "ありおーしゅ", "アリオーシュ（ドラッグオンドラグーン）", "Arioch"];
export function dodAriochCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狂気の女戦士", classId: "hero", elementId: "battle", subElementId: "dark", hp: 545, atk: 39, spd: 37, form: "humanoid", species: "dodarioch", skin: "#ffe0d0", hair: "#23232e", primary: "#c8a86a", secondary: "#8a5a34", accent: "#d92b3a", s1: ["アリオーシュの斧", 255, "battle"], d1: "大斧で敵1体を近距離から叩き割る。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["狂気の咆哮", 165, "dark"], d2: "狂気の咆哮で敵全体を近距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["子を喰らう狂気", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const DODLEONARD_NAMES = ["レオナール", "れおなーる", "レオナール（ドラッグオンドラグーン）", "Leonard"];
export function dodLeonardCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盲目の隠者", classId: "hero", elementId: "leaf", subElementId: "brave", hp: 525, atk: 36, spd: 31, form: "humanoid", species: "dodleonard", skin: "#ffe0d0", hair: "#e8dcc0", primary: "#7a6a4a", secondary: "#2e7d32", accent: "#f4c92f", s1: ["レオナールの杖", 240, "leaf"], d1: "杖の一撃で敵1体を近距離から打ち据える。30%の確率で相手のすばやさが1段階低下する。", s2: ["隠者の祈り", 155, "light"], d2: "隠者の祈りで味方全体のHPを回復する。", ab: ["盲目の剣士", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const DODSEERE_NAMES = ["セエレ", "せえれ", "セエレ（ドラッグオンドラグーン）", "Seere"];
export function dodSeereCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゴーレムと契約せし少年", classId: "mage", elementId: "earth", subElementId: "psycho", hp: 495, atk: 32, spd: 35, form: "humanoid", species: "dodseere", skin: "#ffe0d0", hair: "#f4c92f", primary: "#c8ccd8", secondary: "#3a3f52", accent: "#7ac74f", s1: ["セエレのゴーレム", 240, "earth"], d1: "契約したゴーレムの拳で敵1体を近距離から押し潰す。25%の確率で相手をすくみ状態にする。", s2: ["時の静止", 0, "psycho"], d2: "時を止める力で味方全体のこうげきを1段階アップさせる。", ab: ["契約の少年", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const DODMANAH_NAMES = ["マナ（ドラッグオンドラグーン）", "まな（どらっぐおんどらぐーん）", "ドラッグオンドラグーンのマナ", "Manah"];
export function dodManahCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "希望なき少女", classId: "mage", elementId: "dark", subElementId: "horror", hp: 500, atk: 34, spd: 38, form: "humanoid", species: "dodmanah", skin: "#ffe0d0", hair: "#f4c92f", primary: "#d92b3a", secondary: "#23232e", accent: "#8a1a1a", s1: ["マナの絶望", 245, "dark"], d1: "絶望の力で敵1体を遠距離から蝕む。30%の確率で相手を恐怖状態にする。", s2: ["希望なき叫び", 160, "horror"], d2: "希望なき叫びで敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["母を求める心", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}
export const DODNOWE_NAMES = ["ノウェ", "のうぇ", "ノウェ（ドラッグオンドラグーン）", "Nowe"];
export function dodNoweCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜と契約せし騎士", classId: "hero", elementId: "brave", subElementId: "dragon", hp: 555, atk: 39, spd: 39, form: "humanoid", species: "dodnowe", skin: "#ffe0d0", hair: "#8a5a34", primary: "#ffffff", secondary: "#b08a4a", accent: "#2e7fd9", s1: ["ノウェの剣", 255, "battle"], d1: "騎士の剣で敵1体を近距離から斬る。25%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["レグナへの号令", 0, "dragon"], d2: "竜への号令で味方全体のこうげきを1段階アップさせる。", ab: ["竜の騎士", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const DODERIS_NAMES = ["エリス（ドラッグオンドラグーン）", "えりす（どらっぐおんどらぐーん）", "ドラッグオンドラグーンのエリス", "Eris (Drakengard)"];
export function dodErisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "封印の騎士", classId: "hero", elementId: "brave", subElementId: "metal", hp: 530, atk: 37, spd: 36, form: "humanoid", species: "doderis", skin: "#ffe0d0", hair: "#8a5a34", primary: "#c8ccd8", secondary: "#ffffff", accent: "#2e7fd9", s1: ["エリスの槍", 245, "battle"], d1: "両刃の槍で敵1体を近距離から貫く。25%の確率で相手のすばやさが1段階低下する。", s2: ["封印騎士の突撃", 160, "wind"], d2: "封印騎士の突撃で敵全体に近距離から斬り込む。20%の確率で相手をすくみ状態にする。", ab: ["幼馴染の騎士", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const DODURICK_NAMES = ["ユーリック", "ゆーりっく", "ユーリック（ドラッグオンドラグーン）", "Urick"];
export function dodUrickCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "死を運ぶ男", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 535, atk: 38, spd: 42, form: "humanoid", species: "dodurick", skin: "#ffe0d0", hair: "#f2f2f2", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["ユーリックの大鎌", 255, "dark"], d1: "大鎌で敵1体を近距離から刈り取る。25%の確率で相手を呪い状態にする。使用後は1ターン休む。", s2: ["死神の風", 165, "wind"], d2: "死神の風で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["不死の呪い", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const DODGISMOR_NAMES = ["ジスモア", "じすもあ", "ジスモア（ドラッグオンドラグーン）", "Gismor"];
export function dodGismorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "封印騎士団長", classId: "knight", elementId: "metal", subElementId: "dark", hp: 560, atk: 40, spd: 28, form: "humanoid", species: "dodgismor", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#f4c92f", secondary: "#8a5a34", accent: "#23232e", s1: ["ジスモアの剣", 260, "battle"], d1: "団長の剣で敵1体を近距離から斬り裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["黄金の威圧", 170, "dark"], d2: "黄金の鎧の威圧で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["騎士団長の威厳", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const DODHANCH_NAMES = ["ハンチ", "はんち", "ハンチ（ドラッグオンドラグーン）", "Hanch"];
export function dodHanchCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "封印の守護者", classId: "mage", elementId: "psycho", subElementId: "leaf", hp: 505, atk: 34, spd: 40, form: "humanoid", species: "dodhanch", skin: "#ffe0d0", hair: "#c0392b", primary: "#23232e", secondary: "#2a9d8f", accent: "#2e4d9b", s1: ["ハンチの幻術", 235, "psycho"], d1: "幻術で敵1体を遠距離から幻惑する。30%の確率で相手を幻状態にする。", s2: ["ハンチの結界", 155, "leaf"], d2: "守護者の結界で味方全体のHPを回復する。", ab: ["封印の守護者", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const DODLEGNA_NAMES = ["レグナ", "れぐな", "レグナ（ドラッグオンドラグーン）", "黒き竜レグナ", "Legna"];
export function dodLegnaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒き竜", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 575, atk: 40, spd: 32, form: "dragon", species: "dodlegna", skin: "#23232e", hair: "#23232e", primary: "#23232e", secondary: "#3a3f52", accent: "#f4c92f", s1: ["レグナの爪", 260, "dragon"], d1: "黒き爪で敵1体を近距離から引き裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["黒竜のブレス", 175, "dark"], d2: "黒竜のブレスで敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["黒き竜の威圧", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const DODZERO_NAMES = ["ゼロ（ドラッグオンドラグーン）", "ぜろ（どらっぐおんどらぐーん）", "ドラッグオンドラグーンのゼロ", "Zero (Drakengard)"];
export function dodZeroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歌姫を狩る女", classId: "hero", elementId: "battle", subElementId: "dark", hp: 565, atk: 40, spd: 44, form: "humanoid", species: "dodzero", skin: "#ffe0d0", hair: "#f2f2f2", primary: "#ffffff", secondary: "#23232e", accent: "#f49ac1", s1: ["ゼロの剣", 265, "battle"], d1: "歌姫狩りの剣で敵1体を近距離から斬り裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["滅びの歌", 170, "dark"], d2: "滅びの歌で敵全体を遠距離から蝕む。25%の確率で相手を呪い状態にする。", ab: ["滅びの歌姫", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const DODONE_NAMES = ["ワン", "わん", "ワン（ドラッグオンドラグーン）", "歌姫ワン", "One (Drakengard)"];
export function dodOneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歌姫の長姉", classId: "mage", elementId: "light", subElementId: "psycho", hp: 550, atk: 38, spd: 38, form: "humanoid", species: "dodone", skin: "#ffe0d0", hair: "#f4c92f", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["ワンの円環", 250, "light"], d1: "円環の刃で敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["秩序の歌", 165, "psycho"], d2: "秩序の歌で敵全体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", ab: ["秩序の歌姫", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const DODTWO_NAMES = ["ツー", "つー", "ツー（ドラッグオンドラグーン）", "歌姫ツー", "Two (Drakengard)"];
export function dodTwoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歌姫の次女", classId: "mage", elementId: "water", subElementId: "lovely", hp: 535, atk: 37, spd: 39, form: "humanoid", species: "dodtwo", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#23232e", secondary: "#7cc7ff", accent: "#f49ac1", s1: ["ツーの水刃", 245, "water"], d1: "水の刃で敵1体を遠距離から斬る。30%の確率で相手のすばやさが1段階低下する。", s2: ["愛の歌", 160, "lovely"], d2: "愛の歌で敵全体を遠距離からときめかせる。25%の確率で相手を興奮状態にする。", ab: ["愛の歌姫", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const BATCH16_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [DDURDRAGON_NAMES, ddUrDragonCard], [DDDISA_NAMES, ddDisaCard],
  [DDNADINIA_NAMES, ddNadiniaCard], [DODANGEL_NAMES, dodAngelCard],
  [DODFURIAE_NAMES, dodFuriaeCard], [DODINUART_NAMES, dodInuartCard],
  [DODVERDELET_NAMES, dodVerdeletCard], [DODARIOCH_NAMES, dodAriochCard],
  [DODLEONARD_NAMES, dodLeonardCard], [DODSEERE_NAMES, dodSeereCard],
  [DODMANAH_NAMES, dodManahCard], [DODNOWE_NAMES, dodNoweCard],
  [DODERIS_NAMES, dodErisCard], [DODURICK_NAMES, dodUrickCard],
  [DODGISMOR_NAMES, dodGismorCard], [DODHANCH_NAMES, dodHanchCard],
  [DODLEGNA_NAMES, dodLegnaCard], [DODZERO_NAMES, dodZeroCard],
  [DODONE_NAMES, dodOneCard], [DODTWO_NAMES, dodTwoCard],
];
export function batch16Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH16_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
