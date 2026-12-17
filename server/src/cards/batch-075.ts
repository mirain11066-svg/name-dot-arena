// @ts-nocheck
// バッチ75: 魔法騎士レイアース残り6＋アオのハコ14。
// カードデータ（作品別ファイル。旧 generate.ts L17416-L17496）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ75: 魔法騎士レイアース残り6＋アオのハコ14。
export const RAYCALDINA_NAMES = ["カルディナ", "かるでぃな", "カルディナ（魔法騎士レイアース）", "魔法騎士レイアースのカルディナ", "レイアースのカルディナ", "Caldina"];
export function raycaldinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "関西弁の幻惑師", classId: "mage", elementId: "psycho", subElementId: "lovely", hp: 256, atk: 38, spd: 43, form: "humanoid", species: "raycaldina", skin: "#b07a4f", hair: "#f4a8c8", primary: "#f4c92f", secondary: "#ffffff", accent: "#d92b3a", s1: ["カルディナの幻惑", 246, "psycho"], d1: "幻惑の術で敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["カルディナの幻影嵐", 188, "lovely"], d2: "幻影の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["カルディナの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYLANTIS_NAMES = ["ランティス", "らんてぃす", "ランティス（魔法騎士レイアース）", "魔法騎士レイアースのランティス", "レイアースのランティス", "Lantis"];
export function raylantisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ザガートの弟", classId: "swordsman", elementId: "dark", subElementId: "brave", hp: 270, atk: 40, spd: 40, form: "humanoid", species: "raylantis", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#9a5cf0", s1: ["ランティスの魔剣", 252, "dark"], d1: "魔剣で敵1体を近距離から斬る。使用後は1ターン休む。20%の確率で相手を呪い状態にする。", s2: ["ランティスの黒嵐", 190, "brave"], d2: "黒い嵐で敵全体を近距離から薙ぐ。20%の確率で相手を恐怖状態にする。", ab: ["ランティスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYEAGLE_NAMES = ["イーグル・ビジョン", "いーぐる・びじょん", "イーグルビジョン", "いーぐるびじょん", "イーグル", "いーぐる", "イーグル・ビジョン（魔法騎士レイアース）", "魔法騎士レイアースのイーグル・ビジョン", "Eagle Vision"];
export function rayeagleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オートザムの司令官", classId: "hero", elementId: "light", subElementId: "wind", hp: 262, atk: 39, spd: 42, form: "humanoid", species: "rayeagle", skin: "#ffe0d0", hair: "#e8d28a", primary: "#ffffff", secondary: "#2a9d8f", accent: "#f4c92f", s1: ["イーグルの指揮砲", 248, "light"], d1: "戦艦の指揮砲で敵1体を遠距離から撃つ。20%の確率で相手を麻痺状態にする。", s2: ["イーグルの号令", 0, "wind"], d2: "司令官の号令で味方全体のこうげきを1段階アップさせる。", ab: ["イーグルの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYGEO_NAMES = ["ジェオ・メトロ", "じぇお・めとろ", "ジェオメトロ", "じぇおめとろ", "ジェオ", "じぇお", "ジェオ・メトロ（魔法騎士レイアース）", "魔法騎士レイアースのジェオ・メトロ", "Geo Metro"];
export function raygeoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "オートザムの副官", classId: "hero", elementId: "battle", subElementId: "earth", hp: 272, atk: 40, spd: 36, form: "humanoid", species: "raygeo", skin: "#f2c79b", hair: "#23232e", primary: "#2a9d5a", secondary: "#23232e", accent: "#ffffff", s1: ["ジェオの豪腕", 250, "battle"], d1: "豪腕で敵1体を近距離から殴る。20%の確率で相手を麻痺状態にする。", s2: ["ジェオの突進嵐", 188, "earth"], d2: "突進の嵐で敵全体を近距離から薙ぎ倒す。20%の確率で相手を混乱状態にする。", ab: ["ジェオの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYZETA_NAMES = ["ゼータ", "ぜーた", "ゼータ（魔法騎士レイアース）", "魔法騎士レイアースのゼータ", "レイアースのゼータ", "チゼータのゼータ", "Zeta (Rayearth)"];
export function rayzetaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チゼータの第二王女", classId: "mage", elementId: "flame", subElementId: "lovely", hp: 252, atk: 37, spd: 44, form: "humanoid", species: "rayzeta", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#d92b3a", secondary: "#f4c92f", accent: "#f4a8c8", s1: ["ゼータのジン召喚", 246, "flame"], d1: "守護のジンを召喚して敵1体を遠距離から襲わせる。20%の確率で相手をやけど状態にする。", s2: ["ゼータの炎嵐", 188, "lovely"], d2: "炎の嵐で敵全体を遠距離から包む。20%の確率で相手を興奮状態にする。", ab: ["ゼータの先手", "常に先手で攻撃する。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYTATRA_NAMES = ["タトラ", "たとら", "タトラ（魔法騎士レイアース）", "魔法騎士レイアースのタトラ", "レイアースのタトラ", "チゼータのタトラ", "Tatra"];
export function raytatraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "チゼータの第一王女", classId: "priest", elementId: "water", subElementId: "light", hp: 258, atk: 38, spd: 38, form: "humanoid", species: "raytatra", skin: "#ffe0d0", hair: "#5a3a2a", primary: "#57b7e8", secondary: "#ffffff", accent: "#f4c92f", s1: ["タトラのジン召喚", 244, "water"], d1: "守護のジンを召喚して敵1体を遠距離から襲わせる。20%の確率で相手を凍結状態にする。", s2: ["タトラのお茶会", 158, "water"], d2: "お茶会のひとときで味方全体のHPを回復する。", ab: ["タトラの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHTAIKI_NAMES = ["猪股大喜", "いのまたたいき", "イノマタタイキ", "大喜", "たいき", "猪股大喜（アオのハコ）", "アオのハコの猪股大喜", "Taiki Inomata"];
export function ahtaikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "朝練のバドミントン少年", classId: "hero", elementId: "wind", subElementId: "brave", hp: 260, atk: 38, spd: 45, form: "humanoid", species: "ahtaiki", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#57b7e8", s1: ["大喜のスマッシュ", 248, "wind"], d1: "渾身のスマッシュで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["大喜のシャトル嵐", 188, "brave"], d2: "シャトルの嵐で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["大喜の絆", "味方全員が立っている間、こうげきが1.2倍になる。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHCHINATSU_NAMES = ["鹿野千夏", "かのちなつ", "カノチナツ", "千夏", "ちなつ", "鹿野千夏（アオのハコ）", "アオのハコの鹿野千夏", "Chinatsu Kano"];
export function ahchinatsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "女子バスケ部のエース", classId: "hero", elementId: "water", subElementId: "lovely", hp: 264, atk: 39, spd: 43, form: "humanoid", species: "ahchinatsu", skin: "#ffe0d0", hair: "#23232e", primary: "#2a6fd9", secondary: "#ffffff", accent: "#f4a8c8", s1: ["千夏のジャンプシュート", 250, "water"], d1: "ジャンプシュートで敵1体を遠距離から打つ。20%の確率で相手を興奮状態にする。", s2: ["千夏のドライブ嵐", 188, "lovely"], d2: "ドライブの嵐で敵全体を近距離から切り込む。20%の確率で相手を混乱状態にする。", ab: ["千夏の急所", "勘でクリティカル率が30%になる。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHHINA_NAMES = ["蝶野雛", "ちょうのひな", "チョウノヒナ", "雛", "ひな", "蝶野雛（アオのハコ）", "アオのハコの蝶野雛", "Hina Chono"];
export function ahhinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "新体操部の期待の星", classId: "priest", elementId: "lovely", subElementId: "wind", hp: 250, atk: 36, spd: 46, form: "humanoid", species: "ahhina", skin: "#ffe0d0", hair: "#c98a6a", primary: "#f06292", secondary: "#ffffff", accent: "#f4c92f", s1: ["雛のリボン演技", 244, "lovely"], d1: "リボンの演技で敵1体を遠距離からときめかせる。20%の確率で相手を興奮状態にする。", s2: ["雛の微笑み", 158, "lovely"], d2: "微笑みで味方全体のHPを回復する。", ab: ["雛の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHKYO_NAMES = ["笠原匡", "かさはらきょう", "カサハラキョウ", "匡", "きょう", "笠原匡（アオのハコ）", "アオのハコの笠原匡", "Kyo Kasahara"];
export function ahkyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷静な親友", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 252, atk: 37, spd: 41, form: "humanoid", species: "ahkyo", skin: "#ffe0d0", hair: "#3a3a4a", primary: "#26355e", secondary: "#ffffff", accent: "#57b7e8", s1: ["匡の読み", 244, "psycho"], d1: "冷静な読みで敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["匡の手当て", 176, "psycho"], d2: "手当てで味方1体のHPを回復する。", ab: ["匡の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHHARYU_NAMES = ["針生健吾", "はりゅうけんご", "ハリュウケンゴ", "針生", "はりゅう", "針生健吾（アオのハコ）", "アオのハコの針生健吾", "Kengo Haryu"];
export function ahharyuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バドミントン部の先輩", classId: "hero", elementId: "flame", subElementId: "battle", hp: 266, atk: 40, spd: 44, form: "humanoid", species: "ahharyu", skin: "#ffe0d0", hair: "#a85a3a", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["針生の跳躍スマッシュ", 252, "flame"], d1: "跳躍スマッシュで敵1体を近距離から打つ。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["針生の煽り嵐", 188, "battle"], d2: "煽りの嵐で敵全体を遠距離から威圧する。20%の確率で相手を恐怖状態にする。", ab: ["針生の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHAYAME_NAMES = ["守屋菖蒲", "もりやあやめ", "モリヤアヤメ", "守屋菖蒲（アオのハコ）", "アオのハコの守屋菖蒲", "Ayame Moriya"];
export function ahayameCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小悪魔な後輩", classId: "priest", elementId: "lovely", subElementId: "psycho", hp: 248, atk: 36, spd: 42, form: "humanoid", species: "ahayame", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#f4a8c8", secondary: "#ffffff", accent: "#9a5cf0", s1: ["菖蒲の小悪魔スマイル", 242, "lovely"], d1: "小悪魔スマイルで敵1体を遠距離からときめかせる。20%の確率で相手を興奮状態にする。", s2: ["菖蒲の手当て", 176, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["菖蒲の吸収", "与えたダメージの25%分、自分のHPを回復する。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHYUSA_NAMES = ["遊佐将十郎", "ゆさしょうじゅうろう", "ユサショウジュウロウ", "遊佐", "ゆさ", "遊佐将十郎（アオのハコ）", "アオのハコの遊佐将十郎", "Shojiro Yusa"];
export function ahyusaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才バドミントン選手", classId: "hero", elementId: "thunder", subElementId: "wind", hp: 262, atk: 39, spd: 47, form: "humanoid", species: "ahyusa", skin: "#ffe0d0", hair: "#c9c2b8", primary: "#f4c92f", secondary: "#23232e", accent: "#57b7e8", s1: ["遊佐の雷速スマッシュ", 250, "thunder"], d1: "雷速スマッシュで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["遊佐の号令", 0, "wind"], d2: "天才の号令で味方全体のこうげきを1段階アップさせる。", ab: ["遊佐の先手", "常に先手で攻撃する。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHHYODO_NAMES = ["兵藤将太", "ひょうどうしょうた", "ヒョウドウショウタ", "兵藤", "ひょうどう", "兵藤将太（アオのハコ）", "アオのハコの兵藤将太", "Shota Hyodo"];
export function ahhyodoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "頼れる先輩", classId: "hero", elementId: "earth", subElementId: "brave", hp: 268, atk: 39, spd: 38, form: "humanoid", species: "ahhyodo", skin: "#ffe0d0", hair: "#23232e", primary: "#2a9d5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["兵藤の重スマッシュ", 248, "earth"], d1: "重いスマッシュで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["兵藤の号令", 0, "brave"], d2: "頼れる号令で味方全体のこうげきを1段階アップさせる。", ab: ["兵藤の根性", "倒れる攻撃を受けても、1度だけHP1で耐える。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHKISHI_NAMES = ["岸祥一郎", "きししょういちろう", "キシショウイチロウ", "岸", "きし", "岸祥一郎（アオのハコ）", "アオのハコの岸祥一郎", "Shoichiro Kishi"];
export function ahkishiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バスケ部のムードメーカー", classId: "hero", elementId: "battle", subElementId: "water", hp: 270, atk: 40, spd: 40, form: "humanoid", species: "ahkishi", skin: "#f2c79b", hair: "#23232e", primary: "#e8862a", secondary: "#ffffff", accent: "#2a6fd9", s1: ["岸のダンク", 250, "battle"], d1: "豪快なダンクで敵1体を近距離から打つ。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["岸の速攻嵐", 188, "water"], d2: "速攻の嵐で敵全体を近距離から切り込む。20%の確率で相手を混乱状態にする。", ab: ["岸の執念", "ダメージを受けるたび、こうげきが1段階アップする。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHCHIHARU_NAMES = ["鹿野千春", "かのちはる", "カノチハル", "鹿野千春（アオのハコ）", "アオのハコの鹿野千春", "Chiharu Kano"];
export function ahchiharuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "千夏の母", classId: "priest", elementId: "water", subElementId: "lovely", hp: 254, atk: 37, spd: 36, form: "humanoid", species: "ahchiharu", skin: "#ffe0d0", hair: "#23232e", primary: "#57b7e8", secondary: "#ffffff", accent: "#f4a8c8", s1: ["千春のシュート", 244, "water"], d1: "往年のシュートで敵1体を遠距離から打つ。20%の確率で相手を凍結状態にする。", s2: ["千春の微笑み", 158, "lovely"], d2: "微笑みで味方全体のHPを回復する。", ab: ["千春の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHCHIKAGE_NAMES = ["鹿野千景", "かのちかげ", "カノチカゲ", "千景", "ちかげ", "鹿野千景（アオのハコ）", "アオのハコの鹿野千景", "Chikage Kano"];
export function ahchikageCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "千夏の父", classId: "hero", elementId: "dark", subElementId: "brave", hp: 268, atk: 39, spd: 34, form: "humanoid", species: "ahchikage", skin: "#ffe0d0", hair: "#3a3a4a", primary: "#23232e", secondary: "#ffffff", accent: "#9a5cf0", s1: ["千景の帰国", 248, "dark"], d1: "突然の帰国で敵1体を遠距離から威圧する。20%の確率で相手を恐怖状態にする。", s2: ["千景の号令", 0, "brave"], d2: "父の号令で味方全体のこうげきを1段階アップさせる。", ab: ["千景の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHSAKI_NAMES = ["猪股咲季", "いのまたさき", "イノマタサキ", "咲季", "さき", "猪股咲季（アオのハコ）", "アオのハコの猪股咲季", "Saki Inomata"];
export function ahsakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大喜の母", classId: "priest", elementId: "lovely", subElementId: "flame", hp: 252, atk: 36, spd: 37, form: "humanoid", species: "ahsaki", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#f4a8c8", secondary: "#ffffff", accent: "#e8862a", s1: ["咲季のオムライス", 242, "flame"], d1: "手作りオムライスで敵1体を遠距離からときめかせる。20%の確率で相手を興奮状態にする。", s2: ["咲季の手料理", 158, "lovely"], d2: "手料理で味方全体のHPを回復する。", ab: ["咲季の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHDAIKI_NAMES = ["猪股大貴", "いのまただいき", "イノマタダイキ", "大貴", "だいき", "猪股大貴（アオのハコ）", "アオのハコの猪股大貴", "Daiki Inomata"];
export function ahdaikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大喜の父", classId: "hero", elementId: "earth", subElementId: "lovely", hp: 264, atk: 38, spd: 35, form: "humanoid", species: "ahdaiki", skin: "#ffe0d0", hair: "#23232e", primary: "#2a9d5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["大貴の見守り拳", 246, "earth"], d1: "見守りの拳で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["大貴の手当て", 176, "earth"], d2: "手当てで味方1体のHPを回復する。", ab: ["大貴の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const AHHINAOBA_NAMES = ["蝶野雛の祖母", "ちょうのひなのそぼ", "チョウノヒナノソボ", "雛の祖母", "ひなのそぼ", "蝶野雛の祖母（アオのハコ）", "アオのハコの蝶野雛の祖母", "Hina's Grandmother"];
export function ahhinaobaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雛の祖母", classId: "priest", elementId: "light", subElementId: "lovely", hp: 246, atk: 35, spd: 32, form: "humanoid", species: "ahhinaoba", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#9a7bff", secondary: "#ffffff", accent: "#f4a8c8", s1: ["祖母のお茶", 240, "light"], d1: "温かいお茶で敵1体を遠距離から和ませる。20%の確率で相手を幻状態にする。", s2: ["祖母の微笑み", 158, "light"], d2: "微笑みで味方全体のHPを回復する。", ab: ["祖母の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。青春の共鳴：自分以外のアオのハコの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
