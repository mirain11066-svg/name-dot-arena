// @ts-nocheck
// 自動作品タスク バッチ15 (2026-12-11): 真・女神転生残り +
// カードデータ（作品別ファイル。旧 generate.ts L11474-L11580）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- 自動作品タスク バッチ15 (2026-12-11): 真・女神転生残り +
// ドラゴンズドグマ先頭。メルセデスはメルセデス・コルテス、
// セレナはセリーナ（シャドウバース）の別名、エステラは
// ドラクエの竜族の巫女と同名のため作品名つき正規名で登録し、
// collisions.ts の候補にも追加。Fixed SP cards with generated
// full-card dot art (species smt* / dd* in sprite.tsx
// FULL_CARD_ART); HP pinned exact in FINAL_HP_PIN. Battle
// riders live in battle.tsx ogomOnHit + STATUS_ON_HIT; ranged /
// all-target marks and cooldowns live in game.ts.
export const SMTAOGAMI_NAMES = ["アオガミ", "あおがみ", "アオガミ（真・女神転生）", "Aogami"];
export function smtAogamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "人造悪魔プロトタイプ", classId: "hero", elementId: "brave", subElementId: "metal", hp: 560, atk: 39, spd: 40, form: "humanoid", species: "smtaogami", skin: "#f2f2f2", hair: "#7a8aa8", primary: "#ffffff", secondary: "#d92b3a", accent: "#2e7fd9", s1: ["アオガミの光刃", 255, "light"], d1: "光の刃で敵1体を近距離から斬り裂く。25%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["プロト悪魔の雷撃", 170, "thunder"], d2: "雷撃で敵全体を遠距離から撃つ。25%の確率で相手をまひ状態にする。", ab: ["人造悪魔の加護", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const SMTTAO_NAMES = ["磯野上タオ", "いそのかみたお", "イソノカミタオ", "タオ（真・女神転生）", "Tao Isonokami"];
export function smtTaoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "女神の生まれ変わり", classId: "mage", elementId: "light", subElementId: "lovely", hp: 500, atk: 33, spd: 38, form: "humanoid", species: "smttao", skin: "#ffe0d0", hair: "#23232e", primary: "#7cc7ff", secondary: "#ffffff", accent: "#2e7fd9", s1: ["タオの聖なる光", 230, "light"], d1: "聖なる光で敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["女神の祈り", 160, "light"], d2: "女神への祈りで味方全体のHPを回復する。", ab: ["霊感の少女", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const SMTYUZURU_NAMES = ["敦田ユヅル", "あつたゆづる", "アツタユヅル", "ユヅル（真・女神転生）", "Yuzuru Atsuta"];
export function smtYuzuruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベテル日本支部員", classId: "hero", elementId: "psycho", subElementId: "brave", hp: 525, atk: 36, spd: 37, form: "humanoid", species: "smtyuzuru", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#2e7fd9", accent: "#7cc7ff", s1: ["ユヅルの銃撃", 240, "metal"], d1: "銃撃で敵1体を遠距離から狙う。25%の確率で相手のすばやさが1段階低下する。", s2: ["ベテルの号令", 0, "brave"], d2: "ベテルの号令で味方全体のこうげきを1段階アップさせる。", ab: ["敦田家の跡取り", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const SMTYOKO_NAMES = ["尋峯ヨーコ", "ひろみねよーこ", "ヒロミネヨーコ", "ヨーコ（真・女神転生）", "Yoko Hiromine"];
export function smtYokoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "復讐の女神", classId: "hero", elementId: "dark", subElementId: "psycho", hp: 535, atk: 38, spd: 41, form: "humanoid", species: "smtyoko", skin: "#ffe0d0", hair: "#23232e", primary: "#e8dcc0", secondary: "#d92b3a", accent: "#5e2a8a", s1: ["ヨーコの復讐の刃", 250, "dark"], d1: "復讐の刃で敵1体を近距離から斬る。25%の確率で相手を呪い状態にする。", s2: ["復讐の女神の叫び", 165, "dark"], d2: "復讐の叫びで敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["復讐の女神", "攻撃を受けたとき、20%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const DDARISEN_NAMES = ["覚者", "かくしゃ", "カクシャ", "覚者（ドラゴンズドグマ）", "Arisen"];
export function ddArisenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心臓を奪われし者", classId: "hero", elementId: "brave", subElementId: "dragon", hp: 565, atk: 40, spd: 38, form: "humanoid", species: "ddarisen", skin: "#ffe0d0", hair: "#3a3f52", primary: "#3a3f52", secondary: "#d92b3a", accent: "#f28c28", s1: ["覚者の剣", 260, "battle"], d1: "大剣で敵1体を近距離から斬り裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["ポーンへの号令", 0, "brave"], d2: "ポーンへの号令で味方全体のこうげきを1段階アップさせる。", ab: ["心臓を奪われし者", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const DDMERCEDES_NAMES = ["メルセデス（ドラゴンズドグマ）", "めるせです（どらごんずどぐま）", "ドラゴンズドグマのメルセデス", "サー・メルセデス", "Mercedes Marten"];
export function ddMercedesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "誇り高き女騎士", classId: "hero", elementId: "battle", subElementId: "brave", hp: 540, atk: 38, spd: 36, form: "humanoid", species: "ddmercedes", skin: "#c88a5a", hair: "#23232e", primary: "#c8ccd8", secondary: "#d92b3a", accent: "#ffffff", s1: ["メルセデスの剣", 245, "battle"], d1: "騎士の剣で敵1体を近距離から斬る。25%の確率で相手をすくみ状態にする。", s2: ["白いマントの突撃", 160, "wind"], d2: "白いマントを翻して敵全体に近距離から突撃する。25%の確率で相手のすばやさが1段階低下する。", ab: ["誇り高き騎士", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const DDQUINA_NAMES = ["キナ", "きな", "キナ（ドラゴンズドグマ）", "ドラゴンズドグマのキナ", "Quina"];
export function ddQuinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カサディスの癒し手", classId: "mage", elementId: "light", subElementId: "leaf", hp: 495, atk: 32, spd: 36, form: "humanoid", species: "ddquina", skin: "#ffe0d0", hair: "#8a5a34", primary: "#f2e8d0", secondary: "#7ac74f", accent: "#f4c92f", s1: ["キナのイングル", 225, "flame"], d1: "炎魔法イングルで敵1体を遠距離から焼く。25%の確率で相手をやけど状態にする。", s2: ["アノダイン", 160, "light"], d2: "回復魔法アノダインで味方全体のHPを回復する。", ab: ["幼馴染の想い", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const DDSELENE_NAMES = ["セレナ（ドラゴンズドグマ）", "せれな（どらごんずどぐま）", "ドラゴンズドグマのセレナ", "魔女セレナ", "Selene (Dragon's Dogma)"];
export function ddSeleneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "呪いの森の魔女", classId: "mage", elementId: "dark", subElementId: "leaf", hp: 490, atk: 34, spd: 39, form: "humanoid", species: "ddselene", skin: "#ffe0d0", hair: "#23232e", primary: "#2e7d32", secondary: "#23232e", accent: "#f4c92f", s1: ["セレナの魔女の呪い", 235, "dark"], d1: "魔女の呪いで敵1体を遠距離から蝕む。30%の確率で相手を呪い状態にする。", s2: ["呪いの森の霧", 155, "dark"], d2: "呪いの森の霧で敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["魔女の弟子", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const DDAELINORE_NAMES = ["エリノア", "えりのあ", "エリノア（ドラゴンズドグマ）", "領妃エリノア", "Aelinore"];
export function ddAelinoreCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "グランソレンの領妃", classId: "hero", elementId: "lovely", subElementId: "light", hp: 485, atk: 31, spd: 34, form: "humanoid", species: "ddaelinore", skin: "#ffe0d0", hair: "#c8a86a", primary: "#ffffff", secondary: "#7ac74f", accent: "#f4c92f", s1: ["エリノアの懇願", 220, "lovely"], d1: "切ない懇願で敵1体を遠距離からときめかせる。30%の確率で相手を興奮状態にする。", s2: ["領妃の祈り", 155, "light"], d2: "領妃の祈りで味方全体のHPを回復する。", ab: ["領妃の気品", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const DDMADELEINE_NAMES = ["マデリン", "までりん", "マデリン（ドラゴンズドグマ）", "ドラゴンズドグマのマデリン", "Madeleine"];
export function ddMadeleineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "強欲な女商人", classId: "assassin", elementId: "faker", subElementId: "lovely", hp: 480, atk: 32, spd: 42, form: "humanoid", species: "ddmadeleine", skin: "#ffe0d0", hair: "#f4c92f", primary: "#2e7d32", secondary: "#f28c28", accent: "#d92b3a", s1: ["マデリンの商談", 225, "faker"], d1: "巧みな商談で敵1体を遠距離から惑わせる。25%の確率で相手を混乱状態にする。", s2: ["マデリンの色仕掛け", 150, "lovely"], d2: "色仕掛けで敵全体を遠距離からときめかせる。25%の確率で相手を興奮状態にする。", ab: ["強欲な商人", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const DDJULIEN_NAMES = ["ジュリアン", "じゅりあん", "ジュリアン（ドラゴンズドグマ）", "ドラゴンズドグマのジュリアン", "Julien"];
export function ddJulienCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "救済の指導者", classId: "hero", elementId: "dark", subElementId: "battle", hp: 550, atk: 39, spd: 35, form: "humanoid", species: "ddjulien", skin: "#ffe0d0", hair: "#c8a86a", primary: "#23232e", secondary: "#5e2a8a", accent: "#f4c92f", s1: ["ジュリアンのメイス", 255, "battle"], d1: "ねじれたメイスで敵1体を近距離から叩く。25%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["救済の教え", 165, "dark"], d2: "救済の教えで敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["救済の指導者", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const DDFESTE_NAMES = ["フェステ", "ふぇすて", "フェステ（ドラゴンズドグマ）", "道化フェステ", "Feste"];
export function ddFesteCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "領都の宮廷道化師", classId: "hero", elementId: "faker", subElementId: "wind", hp: 475, atk: 31, spd: 44, form: "humanoid", species: "ddfeste", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#f4c92f", accent: "#ffffff", s1: ["フェステの道化芸", 215, "faker"], d1: "道化芸で敵1体を近距離から翻弄する。30%の確率で相手を混乱状態にする。", s2: ["道化の鈴の音", 145, "wind"], d2: "鈴の音で敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["宮廷道化師", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const DDALDOUS_NAMES = ["オルダス", "おるだす", "オルダス（ドラゴンズドグマ）", "ドラゴンズドグマのオルダス", "Aldous"];
export function ddAldousCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "領王の側近", classId: "mage", elementId: "psycho", subElementId: "light", hp: 515, atk: 34, spd: 30, form: "humanoid", species: "ddaldous", skin: "#ffe0d0", hair: "#8a8f9a", primary: "#23232e", secondary: "#8a2a3a", accent: "#ffffff", s1: ["オルダスの勅命", 230, "psycho"], d1: "勅命の重みで敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", s2: ["王命の伝達", 0, "psycho"], d2: "王命の伝達で味方全体のこうげきを1段階アップさせる。", ab: ["領王の側近", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const DDBARNABY_NAMES = ["バーナビー", "ばーなびー", "バーナビー（ドラゴンズドグマ）", "ドラゴンズドグマのバーナビー", "Barnaby"];
export function ddBarnabyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ポーンギルドの管理人", classId: "hero", elementId: "normal", subElementId: "psycho", hp: 500, atk: 33, spd: 35, form: "humanoid", species: "ddbarnaby", skin: "#ffe0d0", hair: "#8a5a34", primary: "#f2e8d0", secondary: "#3a3f52", accent: "#f4c92f", s1: ["バーナビーの案内", 220, "normal"], d1: "丁寧な案内で敵1体を遠距離から翻弄する。25%の確率で相手のすばやさが1段階低下する。", s2: ["ポーンギルドの号令", 0, "normal"], d2: "ポーンギルドの号令で味方全体のこうげきを1段階アップさせる。", ab: ["ポーンギルドの管理人", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const DDEDMUN_NAMES = ["エドマン", "えどまん", "エドマン（ドラゴンズドグマ）", "領王エドマン", "Duke Edmun"];
export function ddEdmunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜を討ちし領王", classId: "hero", elementId: "brave", subElementId: "dark", hp: 560, atk: 39, spd: 28, form: "humanoid", species: "ddedmun", skin: "#ffe0d0", hair: "#5a3a2a", primary: "#2a4d9b", secondary: "#d92b3a", accent: "#f4c92f", s1: ["エドマンの王剣", 255, "battle"], d1: "王剣で敵1体を近距離から斬る。25%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["領王の威圧", 170, "dark"], d2: "領王の威圧で敵全体を遠距離から震え上がらせる。25%の確率で相手を恐怖状態にする。", ab: ["竜を討ちし領王", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const DDGRIGORI_NAMES = ["グレゴル", "ぐれごる", "グレゴル（ドラゴンズドグマ）", "竜グレゴル", "Grigori"];
export function ddGrigoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心臓を喰らう竜", classId: "monster", elementId: "dragon", subElementId: "flame", hp: 580, atk: 40, spd: 30, form: "dragon", species: "ddgrigori", skin: "#d92b3a", hair: "#8a1a1a", primary: "#d92b3a", secondary: "#f2d8b0", accent: "#f28c28", s1: ["グレゴルの爪", 265, "dragon"], d1: "巨大な爪で敵1体を近距離から引き裂く。30%の確率で相手をすくみ状態にする。使用後は1ターン休む。", s2: ["グレゴルの炎ブレス", 175, "flame"], d2: "炎のブレスで敵全体を遠距離から焼き尽くす。25%の確率で相手をやけど状態にする。", ab: ["心臓を喰らう竜", "攻撃を受けたとき、25%の確率で攻撃した相手を恐怖状態にする。"] });
}
export const DDASALAM_NAMES = ["アッサラーム", "あっさらーむ", "アッサラーム（ドラゴンズドグマ）", "宿屋アッサラーム", "Asalam"];
export function ddAsalamCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ユニオン宿の主人", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 505, atk: 33, spd: 34, form: "humanoid", species: "ddasalam", skin: "#8a5a34", hair: "#23232e", primary: "#f4c92f", secondary: "#8a8f9a", accent: "#5a3a2a", s1: ["アッサラームの歓待", 220, "lovely"], d1: "温かい歓待で敵1体を遠距離からときめかせる。25%の確率で相手を興奮状態にする。", s2: ["ユニオン宿の休息", 155, "normal"], d2: "宿での休息で味方全体のHPを回復する。", ab: ["宿屋の主人", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const DDREYNARD_NAMES = ["レイナード", "れいなーど", "レイナード（ドラゴンズドグマ）", "行商人レイナード", "Reynard"];
export function ddReynardCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "父を探す行商人", classId: "assassin", elementId: "wind", subElementId: "faker", hp: 495, atk: 34, spd: 43, form: "humanoid", species: "ddreynard", skin: "#ffe0d0", hair: "#23232e", primary: "#8a5a34", secondary: "#ffffff", accent: "#d92b3a", s1: ["レイナードの短剣", 235, "battle"], d1: "短剣で敵1体を近距離から斬る。20%の確率で相手をすくみ状態にする。", s2: ["行商人の品揃え", 150, "faker"], d2: "品揃えの披露で敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["父を探す行商人", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const DDSERDUNCAN_NAMES = ["サー・ダンカン", "さー・だんかん", "サーダンカン", "ダンカン（ドラゴンズドグマ）", "Ser Duncan"];
export function ddSerDuncanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜狩りの使者", classId: "hero", elementId: "battle", subElementId: "metal", hp: 530, atk: 37, spd: 33, form: "humanoid", species: "ddserduncan", skin: "#ffe0d0", hair: "#5a3a2a", primary: "#c8ccd8", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ダンカンの剣", 245, "battle"], d1: "騎士の剣で敵1体を近距離から斬る。25%の確率で相手をすくみ状態にする。", s2: ["竜狩りの許可証", 0, "battle"], d2: "竜狩りの許可証の提示で味方全体のこうげきを1段階アップさせる。", ab: ["竜狩りの使者", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const DDAESTELLA_NAMES = ["エステラ（ドラゴンズドグマ）", "えすてら（どらごんずどぐま）", "ドラゴンズドグマのエステラ", "雑貨屋エステラ", "Aestella"];
export function ddAestellaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カサディスの雑貨屋", classId: "hero", elementId: "water", subElementId: "normal", hp: 485, atk: 31, spd: 32, form: "humanoid", species: "ddaestella", skin: "#ffe0d0", hair: "#23232e", primary: "#7cc7ff", secondary: "#8a5a34", accent: "#ffffff", s1: ["エステラの雑貨投げ", 215, "normal"], d1: "雑貨を投げて敵1体を遠距離から翻弄する。25%の確率で相手のすばやさが1段階低下する。", s2: ["カサディスの恵み", 150, "water"], d2: "カサディスの恵みで味方全体のHPを回復する。", ab: ["雑貨屋の女将", "攻撃を受けたとき、20%の確率で攻撃した相手を興奮状態にする。"] });
}
export const BATCH15_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [SMTAOGAMI_NAMES, smtAogamiCard], [SMTTAO_NAMES, smtTaoCard],
  [SMTYUZURU_NAMES, smtYuzuruCard], [SMTYOKO_NAMES, smtYokoCard],
  [DDARISEN_NAMES, ddArisenCard], [DDMERCEDES_NAMES, ddMercedesCard],
  [DDQUINA_NAMES, ddQuinaCard], [DDSELENE_NAMES, ddSeleneCard],
  [DDAELINORE_NAMES, ddAelinoreCard], [DDMADELEINE_NAMES, ddMadeleineCard],
  [DDJULIEN_NAMES, ddJulienCard], [DDFESTE_NAMES, ddFesteCard],
  [DDALDOUS_NAMES, ddAldousCard], [DDBARNABY_NAMES, ddBarnabyCard],
  [DDEDMUN_NAMES, ddEdmunCard], [DDGRIGORI_NAMES, ddGrigoriCard],
  [DDASALAM_NAMES, ddAsalamCard], [DDREYNARD_NAMES, ddReynardCard],
  [DDSERDUNCAN_NAMES, ddSerDuncanCard], [DDAESTELLA_NAMES, ddAestellaCard],
];
export function batch15Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH15_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
