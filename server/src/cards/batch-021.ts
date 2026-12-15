// @ts-nocheck
// バッチ21: モンハン残り10体は追加済みのため重複扱いで繰り上げ
// カードデータ（作品別ファイル。旧 generate.ts L12122-L12223）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ21: モンハン残り10体は追加済みのため重複扱いで繰り上げ ----
// ブラキディオス〜メル・ゼナは既存カードのため、ふりがな召喚だけ
// 補完し、ブレイブリーデフォルト残り（デニス・ジャンヌは同名衝突で
// 繰り上げ）＋七つの大罪続き先頭3枚で20枚。
export const BDAGNES_NAMES = ["アニエス・オブリージュ", "あにえすおぶりーじゅ", "アニエス", "あにえす", "Agnes Oblige"];
export function bdAgnesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風の巫女", classId: "priest", elementId: "wind", subElementId: "light", hp: 515, atk: 34, spd: 32, form: "humanoid", species: "bdagnes", skin: "#ffe0d0", hair: "#4a2c14", primary: "#ffffff", secondary: "#23232e", accent: "#7ac74f", s1: ["風のクリスタルの祈り", 165, "wind"], d1: "風のクリスタルへの祈りで敵全体を遠距離から吹き飛ばす。25%の確率で相手のすばやさが1段階下がる。", s2: ["巫女の回復", 170, "light"], d2: "祈りで味方1体のHPを回復する。", ab: ["クリスタルの巫女", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const BDRINGABEL_NAMES = ["リングアベル", "りんぐあべる", "Ringabel"];
export function bdRingabelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "記憶なき色男", classId: "hero", elementId: "faker", subElementId: "wind", hp: 525, atk: 36, spd: 42, form: "humanoid", species: "bdringabel", skin: "#ffe0d0", hair: "#f2d06b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["リングアベルの短剣", 235, "faker"], d1: "短剣で敵1体を近距離から斬る。25%の確率で相手を幻状態にする。", s2: ["手記の予言", 0, "wind"], d2: "手記の予言で味方全体のすばやさを1段階アップさせる。", ab: ["Dの手記", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const BDEDEA_NAMES = ["イデア・リー", "いでありー", "Edea Lee"];
export function bdEdeaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "公国の剣士", classId: "knight", elementId: "brave", subElementId: "battle", hp: 545, atk: 38, spd: 34, form: "humanoid", species: "bdedea", skin: "#ffe0d0", hair: "#f2d06b", primary: "#ffffff", secondary: "#d92b3a", accent: "#c0c8d4", s1: ["イデアの剣", 250, "brave"], d1: "剣で敵1体を近距離から斬る。25%の確率で相手をすくみ状態にする。", s2: ["イデアの突進", 170, "battle"], d2: "突進で敵全体に近距離から斬り込む。20%の確率で相手を恐怖状態にする。", ab: ["正義の心", "HPが半分以下になったとき、1回だけこうげきが1段階アップする。"] });
}
export const BDAIRY_NAMES = ["エアリー", "えありー", "Airy"];
export function bdAiryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "クリスタルの妖精", classId: "mage", elementId: "light", subElementId: "faker", hp: 490, atk: 35, spd: 44, form: "humanoid", species: "bdairy", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#7cc7ff", secondary: "#ffffff", accent: "#ffd7ec", s1: ["エアリーの光弾", 230, "light"], d1: "光弾で敵1体を遠距離から撃つ。25%の確率で相手を幻状態にする。", s2: ["妖精の粉", 145, "faker"], d2: "妖精の粉で敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["妖精の羽", "攻撃を受けたとき、25%の確率で攻撃した相手を幻状態にする。"] });
}
export const BDPROVIDENCE_NAMES = ["プロビデンス", "ぷろびでんす", "Providence"];
export function bdProvidenceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神を名乗る者", classId: "monster", elementId: "dark", subElementId: "light", hp: 595, atk: 40, spd: 26, form: "golem", species: "bdprovidence", skin: "#f2c79b", hair: "#d94f70", primary: "#d94f70", secondary: "#ffffff", accent: "#f4c92f", s1: ["プロビデンスの裁き", 270, "dark"], d1: "神の裁きで敵1体を遠距離から打ち砕く。30%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["世界の書き換え", 180, "light"], d2: "世界を書き換え、敵全体を遠距離から歪める。25%の確率で相手を混乱状態にする。", ab: ["神の威圧", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const BDYULYANA_NAMES = ["ユルヤナ", "ゆるやな", "ユルヤナの老師", "ゆるやなのろうし", "Sage Yulyana"];
export function bdYulyanaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "老師", classId: "mage", elementId: "earth", subElementId: "psycho", hp: 505, atk: 36, spd: 28, form: "humanoid", species: "bdyulyana", skin: "#f2c79b", hair: "#e8ecf2", primary: "#5e2a8a", secondary: "#3a3f52", accent: "#f4c92f", s1: ["老師の召喚術", 240, "psycho"], d1: "召喚術で敵1体を遠距離から撃つ。25%の確率で相手を混乱状態にする。", s2: ["老師の知恵", 0, "earth"], d2: "知恵で味方全体のこうげきを1段階アップさせる。", ab: ["老師の眉毛", "攻撃が命中したとき、20%の確率で相手のこうげきが1段階下がる。"] });
}
export const BDVICTORIA_NAMES = ["ヴィクトリア・F・シュタイン", "ゔぃくとりあえふしゅたいん", "ヴィクトリア", "ゔぃくとりあ", "Victoria F. Stein"];
export function bdVictoriaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "病弱な魔術師", classId: "mage", elementId: "dark", subElementId: "creepy", hp: 495, atk: 37, spd: 30, form: "humanoid", species: "bdvictoria", skin: "#ffe0d0", hair: "#f2d06b", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ヴィクトリアの呪詛", 245, "dark"], d1: "呪詛で敵1体を遠距離から蝕む。30%の確率で相手を毒状態にする。", s2: ["黒薔薇の霧", 155, "creepy"], d2: "黒薔薇の霧で敵全体を遠距離から包む。20%の確率で相手を毒状態にする。", ab: ["病弱な体", "HPが半分以下になったとき、1回だけ最大HPの1/6回復する。"] });
}
export const BDVICTOR_NAMES = ["ヴィクター・S・コート", "ゔぃくたーえすこーと", "Victor S. Court"];
export function bdVictorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "錬金術師", classId: "alchemist", elementId: "metal", subElementId: "flame", hp: 530, atk: 37, spd: 36, form: "humanoid", species: "bdvictor", skin: "#ffe0d0", hair: "#2a2018", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ヴィクターの細剣", 240, "metal"], d1: "細剣で敵1体を近距離から突く。25%の確率で相手を毒状態にする。", s2: ["錬金爆弾", 165, "flame"], d2: "錬金爆弾で敵全体を遠距離から焼く。20%の確率で相手を火傷状態にする。", ab: ["錬金術の知識", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const BDPURIN_NAMES = ["プリン・ア・ラ・モード", "ぷりんあらもーど", "Purin a la Mode"];
export function bdPurinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "甘いもの大好き", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 500, atk: 34, spd: 38, form: "humanoid", species: "bdpurin", skin: "#ffe0d0", hair: "#f2d06b", primary: "#f06292", secondary: "#ffffff", accent: "#e8862a", s1: ["プリンスプーン", 225, "lovely"], d1: "巨大スプーンで敵1体を近距離から叩く。25%の確率で相手を混乱状態にする。", s2: ["プリンのおすそ分け", 150, "normal"], d2: "プリンを分けて味方全体のHPを回復する。", ab: ["甘い香り", "攻撃を受けたとき、25%の確率で攻撃した相手を混乱状態にする。"] });
}
export const BDJEAN_NAMES = ["ジャン・アンガルド", "じゃんあんがるど", "ジャン", "じゃん", "Jean Angard"];
export function bdJeanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フェンサー", classId: "swordsman", elementId: "wind", subElementId: "battle", hp: 535, atk: 38, spd: 46, form: "humanoid", species: "bdjean", skin: "#f2c79b", hair: "#6d4c41", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["ジャンのレイピア", 245, "wind"], d1: "レイピアで敵1体を近距離から突く。25%の確率で相手のすばやさが1段階下がる。", s2: ["フェンシングの舞", 160, "battle"], d2: "舞うような剣技で敵全体を近距離から斬る。20%の確率で相手をすくみ状態にする。", ab: ["烈火のウルフ", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const BDNIKOLAI_NAMES = ["ニコライ・ニコラニコフ", "にこらいにこらにこふ", "ニコライ", "にこらい", "Nikolai Nikolanikov"];
export function bdNikolaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "司教", classId: "priest", elementId: "light", subElementId: "dark", hp: 540, atk: 37, spd: 30, form: "humanoid", species: "bdnikolai", skin: "#ffe0d0", hair: "#2a2018", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["ニコライの聖杖", 240, "light"], d1: "聖杖の光で敵1体を遠距離から撃つ。25%の確率で相手を恐怖状態にする。", s2: ["司教の説教", 155, "dark"], d2: "説教で敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["司教の威厳", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const BDMAGNOLIA_NAMES = ["マグノリア・アーチ", "まぐのりああーち", "マグノリア", "まぐのりあ", "Magnolia Arch"];
export function bdMagnoliaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "月の民", classId: "hero", elementId: "psycho", subElementId: "light", hp: 530, atk: 37, spd: 40, form: "humanoid", species: "bdmagnolia", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#2a4d9b", accent: "#d92b3a", s1: ["マグノリアの槍", 250, "psycho"], d1: "槍で敵1体を近距離から突く。25%の確率で相手をすくみ状態にする。", s2: ["月の光", 165, "light"], d2: "月の光で敵全体を遠距離から照らす。20%の確率で相手を幻状態にする。", ab: ["月の加護", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const BDYEW_NAMES = ["ユウ・ゼネオルシア", "ゆうぜねおるしあ", "ユウ", "ゆう", "Yew Geneolgia"];
export function bdYewCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "騎士団の青年", classId: "knight", elementId: "brave", subElementId: "light", hp: 540, atk: 37, spd: 35, form: "humanoid", species: "bdyew", skin: "#ffe0d0", hair: "#6d4c41", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["ユウの剣", 245, "brave"], d1: "剣で敵1体を近距離から斬る。25%の確率で相手をすくみ状態にする。", s2: ["騎士の号令", 0, "light"], d2: "号令で味方全体のこうげきを1段階アップさせる。", ab: ["ゼネオルシアの誇り", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const BDANNE_NAMES = ["アナゼル・ディー", "あなぜるでぃー", "アナゼル", "あなぜる", "Anne"];
export function bdAnneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒騎士", classId: "monster", elementId: "dark", subElementId: "horror", hp: 565, atk: 39, spd: 38, form: "humanoid", species: "bdanne", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#9a5cf0", s1: ["アナゼルの赤刃", 260, "dark"], d1: "赤いエネルギー刃で敵1体を近距離から斬る。30%の確率で相手を毒状態にする。使用後は1ターン休む。", s2: ["黒騎士の威圧", 170, "horror"], d2: "威圧で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["百鬼夜行", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const BDLESTER_NAMES = ["レスター・ド・ロッソ", "れすたーどろっそ", "Lester De Rosso"];
export function bdLesterCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "吸血鬼の城主", classId: "monster", elementId: "dark", subElementId: "lovely", hp: 555, atk: 38, spd: 34, form: "humanoid", species: "bdlester", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["レスターの吸血", 250, "dark"], d1: "吸血で敵1体を近距離から蝕む。命中したとき、自分のHPが最大HPの1/16回復する。", s2: ["吸血鬼の霧", 160, "lovely"], d2: "霧で敵全体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", ab: ["不老の城主", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const BDOBLIVION_NAMES = ["オブリビオン", "おぶりびおん", "皇帝オブリビオン", "こうていおぶりびおん", "Emperor Oblivion"];
export function bdOblivionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "皇帝", classId: "knight", elementId: "dark", subElementId: "metal", hp: 580, atk: 40, spd: 30, form: "humanoid", species: "bdoblivion", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#f4c92f", accent: "#d92b3a", s1: ["オブリビオンの大剣", 270, "dark"], d1: "大剣で敵1体を近距離から叩き斬る。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["皇帝の号令", 175, "metal"], d2: "号令とともに敵全体を遠距離から打つ。25%の確率で相手のこうげきが1段階下がる。", ab: ["皇帝の威厳", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const BDENIGMA_NAMES = ["エニグマ", "えにぐま", "Enigma"];
export function bdEnigmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "謎の存在", classId: "robot", elementId: "psycho", subElementId: "dark", hp: 550, atk: 38, spd: 39, form: "humanoid", species: "bdenigma", skin: "#3a3f52", hair: "#9a5cf0", primary: "#23232e", secondary: "#9a5cf0", accent: "#f06292", s1: ["エニグマの電撃", 245, "psycho"], d1: "電撃で敵1体を遠距離から撃つ。25%の確率で相手を麻痺状態にする。", s2: ["謎の波動", 165, "dark"], d2: "謎の波動で敵全体を遠距離から歪める。20%の確率で相手を混乱状態にする。", ab: ["解析不能", "攻撃を受けたとき、25%の確率で攻撃した相手を混乱状態にする。"] });
}
export const NTSARTHUR_NAMES = ["アーサー・ペンドラゴン", "あーさーぺんどらごん", "Arthur Pendragon"];
export function ntsArthurCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キャメロットの王", classId: "knight", elementId: "brave", subElementId: "light", hp: 560, atk: 39, spd: 36, form: "humanoid", species: "ntsarthur", skin: "#ffe0d0", hair: "#c98a5a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["エクスカリバー", 265, "brave"], d1: "聖剣エクスカリバーで敵1体を近距離から斬る。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["王の光", 170, "light"], d2: "王の光で敵全体を遠距離から照らす。20%の確率で相手を幻状態にする。", ab: ["混沌の王", "HPが半分以下になったとき、1回だけこうげきとすばやさが1段階アップする。"] });
}
export const NTSMARGARET_NAMES = ["マーガレット・リオネス", "まーがれっとりおねす", "Margaret Liones"];
export function ntsMargaretCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "リオネスの王女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 505, atk: 33, spd: 31, form: "humanoid", species: "ntsmargaret", skin: "#ffe0d0", hair: "#c9a7eb", primary: "#ffffff", secondary: "#c9a7eb", accent: "#f4c92f", s1: ["マーガレットの光", 220, "light"], d1: "光の魔力で敵1体を遠距離から撃つ。25%の確率で相手を幻状態にする。", s2: ["王女の癒し", 165, "lovely"], d2: "癒しの光で味方全体のHPを回復する。", ab: ["優しい心", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const NTSGILTHUNDER_NAMES = ["ギルサンダー", "ぎるさんだー", "Gilthunder"];
export function ntsGilthunderCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雷の聖騎士", classId: "knight", elementId: "thunder", subElementId: "brave", hp: 550, atk: 39, spd: 38, form: "humanoid", species: "ntsgilthunder", skin: "#ffe0d0", hair: "#f2a7c3", primary: "#c0c8d4", secondary: "#26355e", accent: "#f4c92f", s1: ["雷帝の剣", 255, "thunder"], d1: "雷をまとう剣で敵1体を近距離から斬る。25%の確率で相手を麻痺状態にする。", s2: ["落雷", 175, "thunder"], d2: "落雷で敵全体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", ab: ["雷の加護", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階下がる。"] });
}
export const BATCH21_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [BDAGNES_NAMES, bdAgnesCard], [BDRINGABEL_NAMES, bdRingabelCard],
  [BDEDEA_NAMES, bdEdeaCard], [BDAIRY_NAMES, bdAiryCard],
  [BDPROVIDENCE_NAMES, bdProvidenceCard], [BDYULYANA_NAMES, bdYulyanaCard],
  [BDVICTORIA_NAMES, bdVictoriaCard], [BDVICTOR_NAMES, bdVictorCard],
  [BDPURIN_NAMES, bdPurinCard], [BDJEAN_NAMES, bdJeanCard],
  [BDNIKOLAI_NAMES, bdNikolaiCard], [BDMAGNOLIA_NAMES, bdMagnoliaCard],
  [BDYEW_NAMES, bdYewCard], [BDANNE_NAMES, bdAnneCard],
  [BDLESTER_NAMES, bdLesterCard], [BDOBLIVION_NAMES, bdOblivionCard],
  [BDENIGMA_NAMES, bdEnigmaCard], [NTSARTHUR_NAMES, ntsArthurCard],
  [NTSMARGARET_NAMES, ntsMargaretCard], [NTSGILTHUNDER_NAMES, ntsGilthunderCard],
];
export function batch21Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH21_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
