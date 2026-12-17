// @ts-nocheck
// バッチ73: ミサイド残り5＋くにおくんシリーズ15。
// カードデータ（作品別ファイル。旧 generate.ts L17255-L17415）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// バッチ73: ミサイド残り5＋くにおくんシリーズ15。
export const MSSLEEPY_NAMES = ["眠いミタ", "ねむいみた", "ネムイミタ", "眠いミタ（ミサイド）", "ミサイドの眠いミタ", "Sleepy Mita"];
export function mssleepyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "眠気と戦う少女", classId: "priest", elementId: "psycho", subElementId: "lovely", hp: 248, atk: 36, spd: 34, form: "humanoid", species: "mssleepy", skin: "#ffe0d0", hair: "#26355e", primary: "#e8862a", secondary: "#26355e", accent: "#f4a8c8", s1: ["眠いミタのあくび", 242, "psycho"], d1: "大きなあくびで敵1体を遠距離から眠気に包む。20%の確率で相手を幻状態にする。", s2: ["眠いミタの子守唄", 158, "psycho"], d2: "子守唄で味方全体のHPを回復する。", ab: ["眠いミタの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MS2D_NAMES = ["2次元のミタ", "にじげんのみた", "ニジゲンノミタ", "2次元のミタ（ミサイド）", "ミサイドの2次元のミタ", "2D Mita"];
export function ms2dCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "画面から飛び出す少女", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 250, atk: 37, spd: 44, form: "humanoid", species: "ms2d", skin: "#ffe0d0", hair: "#26355e", primary: "#d92b3a", secondary: "#26355e", accent: "#57b7e8", s1: ["2次元のミタの画面飛び出し", 246, "lovely"], d1: "画面から飛び出して敵1体を近距離から驚かせる。20%の確率で相手を興奮状態にする。", s2: ["2次元のミタのドット嵐", 188, "faker"], d2: "ドットの嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["2次元のミタの先手", "常に先手で攻撃する。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSMILA_NAMES = ["ミラ（ミサイド）", "みら（みさいど）", "ミサイドのミラ", "ミラ（MiSide）", "Mila (MiSide)", "Mila"];
export function msmilaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "本の虫の少女", classId: "priest", elementId: "psycho", subElementId: "lovely", hp: 246, atk: 36, spd: 38, form: "humanoid", species: "msmila", skin: "#ffe0d0", hair: "#26355e", primary: "#d92b3a", secondary: "#26355e", accent: "#ffffff", s1: ["ミラの読書", 242, "psycho"], d1: "本の世界へ引き込んで敵1体を遠距離から惑わす。20%の確率で相手を幻状態にする。", s2: ["ミラの手当て", 176, "psycho"], d2: "手当てで味方1体のHPを回復する。", ab: ["ミラの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSUGLY_NAMES = ["醜いミタ", "みにくいみた", "ミニクイミタ", "醜いミタ（ミサイド）", "ミサイドの醜いミタ", "Ugly Mita"];
export function msuglyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歪んだ部屋の少女", classId: "assassin", elementId: "horror", subElementId: "dark", hp: 258, atk: 39, spd: 36, form: "humanoid", species: "msugly", skin: "#ffe0d0", hair: "#3a2a5a", primary: "#c9c9d4", secondary: "#26355e", accent: "#57b7e8", s1: ["醜いミタの歪み", 250, "horror"], d1: "歪んだ姿で敵1体を近距離から怯えさせる。20%の確率で相手を恐怖状態にする。", s2: ["醜いミタの悪夢嵐", 188, "dark"], d2: "悪夢の嵐で敵全体を遠距離から包む。20%の確率で相手を呪い状態にする。", ab: ["醜いミタの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const MSCORE_NAMES = ["コアミタ", "こあみた", "コアミタ（ミサイド）", "ミサイドのコアミタ", "Core Mita"];
export function mscoreCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "核に宿る少女", classId: "mage", elementId: "metal", subElementId: "light", hp: 268, atk: 40, spd: 40, form: "humanoid", species: "mscore", skin: "#ffe0d0", hair: "#26355e", primary: "#d92b3a", secondary: "#26355e", accent: "#2a9d5a", s1: ["コアミタの核光線", 252, "metal"], d1: "核の光線で敵1体を遠距離から撃つ。使用後は1ターン休む。20%の確率で相手を封印状態にする。", s2: ["コアミタのリング嵐", 190, "light"], d2: "光のリングの嵐で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["コアミタの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ミサイドの共鳴：自分以外のミサイドの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKKUNIO_NAMES = ["くにお", "クニオ", "くにお（くにおくん）", "くにおくんのくにお", "熱血硬派くにおくんのくにお", "Kunio"];
export function kkkunioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "熱血硬派", classId: "hero", elementId: "battle", subElementId: "flame", hp: 268, atk: 40, spd: 42, form: "humanoid", species: "kkkunio", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#ffffff", secondary: "#d92b3a", accent: "#d92b3a", s1: ["くにおの熱血パンチ", 252, "battle"], d1: "熱血パンチで敵1体を近距離から殴る。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["くにおの号令", 0, "flame"], d2: "熱血の号令で味方全体のこうげきを1段階アップさせる。", ab: ["くにおの絆", "味方全員が立っている間、こうげきが1.2倍になる。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKRIKI_NAMES = ["りき", "リキ", "りき（くにおくん）", "くにおくんのりき", "Riki"];
export function kkrikiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "花園の番長", classId: "hero", elementId: "battle", subElementId: "wind", hp: 266, atk: 40, spd: 40, form: "humanoid", species: "kkriki", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#ffffff", accent: "#57b7e8", s1: ["りきのマッハパンチ", 250, "battle"], d1: "マッハパンチで敵1体を近距離から殴る。20%の確率で相手を麻痺状態にする。", s2: ["りきの突進嵐", 188, "wind"], d2: "突進の嵐で敵全体を近距離から薙ぎ倒す。20%の確率で相手を混乱状態にする。", ab: ["りきの執念", "ダメージを受けるたび、こうげきが1段階アップする。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKSHINJI_NAMES = ["しんじ", "しんじ（くにおくん）", "くにおくんのしんじ", "横浜ファンキーのしんじ", "Shinji (Kunio-kun)"];
export function kkshinjiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "横浜ファンキーの総長", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 256, atk: 38, spd: 44, form: "humanoid", species: "kkshinji", skin: "#ffe0d0", hair: "#e8c85a", primary: "#5a2a7a", secondary: "#23232e", accent: "#f4c92f", s1: ["しんじの後ろ回し蹴り", 246, "wind"], d1: "後ろ回し蹴りで敵1体を近距離から蹴る。20%の確率で相手を混乱状態にする。", s2: ["しんじのバイク嵐", 188, "dark"], d2: "バイクの爆音と砂埃で敵全体を遠距離から威圧する。20%の確率で相手を恐怖状態にする。", ab: ["しんじの先手", "常に先手で攻撃する。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKMISUZU_NAMES = ["みすず（くにおくん）", "みすず（くにお）", "くにおくんのみすず", "太陽学園のみすず", "Misuzu (Kunio-kun)"];
export function kkmisuzuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太陽学園のスケ番", classId: "hero", elementId: "battle", subElementId: "earth", hp: 276, atk: 40, spd: 30, form: "humanoid", species: "kkmisuzu", skin: "#ffe0d0", hair: "#a83a2a", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["みすずの巨体タックル", 252, "battle"], d1: "巨体タックルで敵1体を近距離から吹き飛ばす。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["みすずの張り手嵐", 190, "earth"], d2: "巨大な張り手の嵐で敵全体を近距離から薙ぐ。20%の確率で相手を恐怖状態にする。", ab: ["みすずの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKSABU_NAMES = ["さぶ", "さぶ（くにおくん）", "くにおくんのさぶ", "三和会のさぶ", "Sabu (Kunio-kun)"];
export function kksabuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三和会の若頭", classId: "assassin", elementId: "dark", subElementId: "metal", hp: 262, atk: 39, spd: 38, form: "humanoid", species: "kksabu", skin: "#ffe0d0", hair: "#a83a2a", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["さぶの拳銃", 248, "dark"], d1: "拳銃で敵1体を遠距離から撃つ。20%の確率で相手を恐怖状態にする。", s2: ["さぶの威圧嵐", 188, "metal"], d2: "組の威圧で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["さぶの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKYAMADA_NAMES = ["やまだ（くにおくん）", "やまだ大樹", "山田大樹", "やまだたいき", "くにおくんのやまだ", "冷峰学園のやまだ", "Yamada Taiki"];
export function kkyamadaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷峰学園の生徒会長", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 264, atk: 40, spd: 38, form: "humanoid", species: "kkyamada", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#5a2a7a", accent: "#9a5cf0", s1: ["やまだの悪のパワー", 252, "dark"], d1: "悪のパワーで敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を呪い状態にする。", s2: ["やまだの催眠嵐", 190, "psycho"], d2: "催眠の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["やまだの悪戯", "攻撃が命中したとき、25%の確率で相手を呪い状態にする。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKHASEBE_NAMES = ["はせべ", "ハセベ", "長谷部和美", "はせべかずみ", "はせべ（くにおくん）", "くにおくんのはせべ", "Hasebe Kazumi"];
export function kkhasebeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷峰学園の副会長", classId: "priest", elementId: "lovely", subElementId: "brave", hp: 252, atk: 37, spd: 42, form: "humanoid", species: "kkhasebe", skin: "#ffe0d0", hair: "#5a2a7a", primary: "#ffffff", secondary: "#f4c92f", accent: "#f06292", s1: ["はせべの声援", 244, "lovely"], d1: "声援で敵1体を遠距離から圧倒する。20%の確率で相手を興奮状態にする。", s2: ["はせべの手当て", 176, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["はせべの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKMORIMOTO_NAMES = ["もりもと", "モリモト", "森本健一", "もりもとけんいち", "もりもと（くにおくん）", "くにおくんのもりもと", "Morimoto Kenichi"];
export function kkmorimotoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "演劇部の気弱な少年", classId: "priest", elementId: "brave", subElementId: "lovely", hp: 244, atk: 35, spd: 40, form: "humanoid", species: "kkmorimoto", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#23232e", secondary: "#ffffff", accent: "#57b7e8", s1: ["もりもとの演劇", 240, "brave"], d1: "渾身の演技で敵1体を遠距離から圧倒する。20%の確率で相手を興奮状態にする。", s2: ["もりもとの微笑み", 158, "brave"], d2: "微笑みで味方全体のHPを回復する。", ab: ["もりもとの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKGODAI_NAMES = ["ごだい", "ゴダイ", "五代奨", "ごだいすすむ", "ごだい（くにおくん）", "くにおくんのごだい", "Godai Susumu"];
export function kkgodaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "木刀を愛する番長", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 260, atk: 39, spd: 41, form: "humanoid", species: "kkgodai", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#8a5a3a", accent: "#d92b3a", s1: ["ごだいの棒術スペシャル", 248, "battle"], d1: "棒術スペシャルで敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ごだいの木刀嵐", 188, "wind"], d2: "木刀の風圧の嵐で敵全体を遠距離から薙ぐ。20%の確率で相手を麻痺状態にする。", ab: ["ごだいの急所", "勘でクリティカル率が30%になる。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKGOUDA_NAMES = ["ごうだ", "ゴウダ", "豪田剛", "ごうだつよし", "ごうだ（くにおくん）", "くにおくんのごうだ", "Gouda Tsuyoshi"];
export function kkgoudaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宝陵高校の番長", classId: "hero", elementId: "battle", subElementId: "earth", hp: 270, atk: 40, spd: 34, form: "humanoid", species: "kkgouda", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#2a9d5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ごうだの頭突きスペシャル", 250, "battle"], d1: "頭突きスペシャルで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["ごうだの号令", 0, "earth"], d2: "漢気の号令で味方全体のこうげきを1段階アップさせる。", ab: ["ごうだの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKGOUKETSU_NAMES = ["ごうけつ", "ゴウケツ", "豪傑", "ごうけつ（くにおくん）", "くにおくんのごうけつ", "Gouketsu"];
export function kkgouketsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "豪腕の豪傑", classId: "hero", elementId: "battle", subElementId: "flame", hp: 274, atk: 40, spd: 32, form: "humanoid", species: "kkgouketsu", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#e8862a", s1: ["ごうけつの豪腕", 252, "battle"], d1: "豪腕の一撃で敵1体を近距離から殴る。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["ごうけつの大暴れ", 190, "flame"], d2: "大暴れで敵全体を近距離から薙ぎ倒す。20%の確率で相手を恐怖状態にする。", ab: ["ごうけつの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKTAIRA_NAMES = ["たいら", "タイラ", "平清文", "たいらきよふみ", "たいら（くにおくん）", "くにおくんのたいら", "Taira Kiyofumi"];
export function kktairaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷峰四天王の頭脳派", classId: "assassin", elementId: "faker", subElementId: "battle", hp: 254, atk: 38, spd: 40, form: "humanoid", species: "kktaira", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#57b7e8", s1: ["たいらのハッタリ", 244, "faker"], d1: "ハッタリで敵1体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", s2: ["たいらのバックドロップ", 188, "battle"], d2: "バックドロップで敵1体を近距離から投げる。20%の確率で相手を麻痺状態にする。", ab: ["たいらの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKNISHIMURA_NAMES = ["にしむら（くにおくん）", "西村成孝", "にしむらなりたか", "くにおくんのにしむら", "白鷹工業のにしむら", "Nishimura Naritaka"];
export function kknishimuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白鷹工業の番長", classId: "hero", elementId: "earth", subElementId: "battle", hp: 268, atk: 39, spd: 28, form: "humanoid", species: "kknishimura", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["にしむらの溜めパンチ", 248, "earth"], d1: "溜めパンチで敵1体を近距離から殴る。20%の確率で相手を麻痺状態にする。", s2: ["にしむらの張り手スペシャル", 188, "battle"], d2: "張り手スペシャルで敵全体を近距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["にしむらの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKSAOTOME_NAMES = ["さおとめ", "サオトメ", "五月女光", "さおとめひかる", "さおとめ（くにおくん）", "くにおくんのさおとめ", "Saotome Hikaru"];
export function kksaotomeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "花園の副キャプテン", classId: "hero", elementId: "wind", subElementId: "light", hp: 256, atk: 38, spd: 45, form: "humanoid", species: "kksaotome", skin: "#ffe0d0", hair: "#c9a86a", primary: "#26355e", secondary: "#ffffff", accent: "#57b7e8", s1: ["さおとめの気功掌", 246, "wind"], d1: "気功掌で敵1体を近距離から打つ。20%の確率で相手を幻状態にする。", s2: ["さおとめの気功嵐", 188, "light"], d2: "気功の嵐で敵全体を遠距離から包む。20%の確率で相手を興奮状態にする。", ab: ["さおとめの吸収", "与えたダメージの25%分、自分のHPを回復する。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKMAMI_NAMES = ["まみ", "まみ（くにおくん）", "島田真美", "しまだまみ", "くにおくんのまみ", "Mami Shimada"];
export function kkmamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "りきの恋人", classId: "priest", elementId: "lovely", subElementId: "water", hp: 246, atk: 35, spd: 41, form: "humanoid", species: "kkmami", skin: "#ffe0d0", hair: "#c9a86a", primary: "#26355e", secondary: "#ffffff", accent: "#57b7e8", s1: ["まみの笑顔", 240, "lovely"], d1: "笑顔で敵1体を遠距離からときめかせる。20%の確率で相手を興奮状態にする。", s2: ["まみの手当て", 176, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["まみの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKHIROSHI_NAMES = ["ひろし（くにおくん）", "ヒロシ（くにおくん）", "くにおくんのひろし", "熱血高校のひろし", "Hiroshi (Kunio-kun)"];
export function kkhiroshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "くにおの無二の親友", classId: "priest", elementId: "brave", subElementId: "lovely", hp: 246, atk: 35, spd: 40, form: "humanoid", species: "kkhiroshi", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#ffffff", secondary: "#26355e", accent: "#57b7e8", s1: ["ひろしの勇気", 240, "brave"], d1: "勇気を振り絞って敵1体を遠距離から圧倒する。20%の確率で相手を興奮状態にする。", s2: ["ひろしの手当て", 176, "lovely"], d2: "手当てで味方1体のHPを回復する。", ab: ["ひろしの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKKAMIJO_NAMES = ["かみじょう", "上条恒男", "かみじょうつねお", "カミジョウ", "かみじょう（くにおくん）", "くにおくんのかみじょう", "影村学園のかみじょう", "Kamijo Tsuneo"];
export function kkkamijoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影村学園の姑息な男", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 252, atk: 37, spd: 43, form: "humanoid", species: "kkkamijo", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#23232e", accent: "#9a5cf0", s1: ["かみじょうの闇討ち", 246, "dark"], d1: "闇討ちで敵1体を近距離から襲う。20%の確率で相手を混乱状態にする。", s2: ["かみじょうの影嵐", 188, "faker"], d2: "影の嵐で敵全体を遠距離から惑わす。20%の確率で相手を混乱状態にする。", ab: ["かみじょうの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKYAMAMOTO_NAMES = ["やまもと（くにおくん）", "山本憲之", "やまもとのりゆき", "くにおくんのやまもと", "影村学園のやまもと", "Yamamoto Noriyuki"];
export function kkyamamotoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影村学園の相棒", classId: "assassin", elementId: "faker", subElementId: "earth", hp: 250, atk: 36, spd: 42, form: "humanoid", species: "kkyamamoto", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#5a2a7a", secondary: "#23232e", accent: "#f4c92f", s1: ["やまもとのゴミ箱投げ", 244, "faker"], d1: "ゴミ箱を投げて敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["やまもとの号令", 0, "earth"], d2: "影村の号令で味方全体のこうげきを1段階アップさせる。", ab: ["やまもとの先手", "常に先手で攻撃する。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKTODO_NAMES = ["とうどう", "藤堂護", "とうどうまもる", "トウドウ", "とうどう（くにおくん）", "くにおくんのとうどう", "冷峰学園のとうどう", "Todo Mamoru"];
export function kktodoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷峰学園の生徒会長", classId: "mage", elementId: "brave", subElementId: "metal", hp: 262, atk: 39, spd: 38, form: "humanoid", species: "kktodo", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["とうどうの財力", 250, "metal"], d1: "藤堂グループの財力で敵1体を遠距離から圧倒する。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["とうどうの号令", 0, "brave"], d2: "冷峰の号令で味方全体のこうげきを1段階アップさせる。", ab: ["とうどうの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKRYUICHI_NAMES = ["りゅういち", "服部竜一", "はっとりりゅういち", "ハットリリュウイチ", "りゅういち（くにおくん）", "くにおくんのりゅういち", "Hattori Ryuichi"];
export function kkryuichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水龍神の忍", classId: "hero", elementId: "water", subElementId: "battle", hp: 268, atk: 40, spd: 46, form: "humanoid", species: "kkryuichi", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#57b7e8", accent: "#ffffff", s1: ["りゅういちの水龍神", 252, "water"], d1: "水龍神の忍術で敵1体を近距離から打つ。使用後は1ターン休む。20%の確率で相手を凍結状態にする。", s2: ["りゅういちの水龍嵐", 190, "water"], d2: "水龍の嵐で敵全体を遠距離から包む。20%の確率で相手を凍結状態にする。", ab: ["りゅういちの急所", "勘でクリティカル率が30%になる。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKRYUJI_NAMES = ["りゅうじ", "服部竜二", "はっとりりゅうじ", "りゅうじ（くにおくん）", "くにおくんのりゅうじ", "Hattori Ryuji"];
export function kkryujiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "焔龍神の忍", classId: "hero", elementId: "flame", subElementId: "battle", hp: 268, atk: 40, spd: 45, form: "humanoid", species: "kkryuji", skin: "#ffe0d0", hair: "#a83a2a", primary: "#23232e", secondary: "#d92b3a", accent: "#f4c92f", s1: ["りゅうじの焔龍神", 250, "flame"], d1: "焔龍神の忍術で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["りゅうじの焔龍嵐", 188, "flame"], d2: "焔龍の嵐で敵全体を遠距離から包む。20%の確率で相手をやけど状態にする。", ab: ["りゅうじの執念", "ダメージを受けるたび、こうげきが1段階アップする。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKKINOSHITA_NAMES = ["きのした", "木下忠", "きのしたただし", "キノシタ", "きのした（くにおくん）", "くにおくんのきのした", "冷峰四天王のきのした", "Kinoshita Tadashi"];
export function kkkinoshitaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷峰四天王の凶顔", classId: "hero", elementId: "dark", subElementId: "earth", hp: 266, atk: 40, spd: 34, form: "humanoid", species: "kkkinoshita", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#5a2a7a", accent: "#d92b3a", s1: ["きのしたの凶顔", 248, "dark"], d1: "恐ろしい顔つきで敵1体を近距離から怯えさせる。20%の確率で相手を恐怖状態にする。", s2: ["きのしたの暴虐嵐", 190, "earth"], d2: "暴虐の嵐で敵全体を近距離から薙ぎ倒す。20%の確率で相手を恐怖状態にする。", ab: ["きのしたの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKKUMADA_NAMES = ["くまだ", "熊田重蔵", "くまだじゅうぞう", "クマダ", "くまだ（くにおくん）", "くにおくんのくまだ", "Kumada Juzo"];
export function kkkumadaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "世界一を目指す柔道家", classId: "hero", elementId: "earth", subElementId: "battle", hp: 274, atk: 40, spd: 30, form: "humanoid", species: "kkkumada", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#23232e", accent: "#d92b3a", s1: ["くまだの一本背負い", 252, "earth"], d1: "一本背負いで敵1体を近距離から投げる。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["くまだの柔道嵐", 188, "battle"], d2: "柔道の嵐で敵全体を近距離から薙ぎ倒す。20%の確率で相手を混乱状態にする。", ab: ["くまだの根性", "倒れる攻撃を受けても、1度だけHP1で耐える。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const KKONIZUKA_NAMES = ["鬼塚崇", "おにづかたかし", "オニヅカタカシ", "鬼塚", "おにづか", "鬼塚崇（くにおくん）", "くにおくんの鬼塚崇", "Onizuka Takashi"];
export function kkonizukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冷峰学園の元生徒会長", classId: "hero", elementId: "brave", subElementId: "earth", hp: 272, atk: 40, spd: 36, form: "humanoid", species: "kkonizuka", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["鬼塚の正義拳", 252, "brave"], d1: "正義の拳で敵1体を近距離から殴る。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["鬼塚の号令", 0, "earth"], d2: "規律の号令で味方全体のこうげきを1段階アップさせる。", ab: ["鬼塚の絆", "味方全員が立っている間、こうげきが1.2倍になる。熱血の共鳴：自分以外のくにおくんシリーズの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYHIKARU_NAMES = ["獅堂光", "しどうひかる", "シドウヒカル", "獅堂光（魔法騎士レイアース）", "魔法騎士レイアースの獅堂光", "レイアースの光", "Shidou Hikaru"];
export function rayhikaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎の魔法騎士", classId: "hero", elementId: "flame", subElementId: "brave", hp: 266, atk: 40, spd: 44, form: "humanoid", species: "rayhikaru", skin: "#ffe0d0", hair: "#d92b3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["光の炎の矢", 248, "flame"], d1: "炎の矢で敵1体を遠距離から射る。20%の確率で相手をやけど状態にする。", s2: ["光の紅い稲妻", 190, "flame"], d2: "紅い稲妻で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["光の絆", "味方全員が立っている間、こうげきが1.2倍になる。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYUMI_NAMES = ["龍咲海", "りゅうざきうみ", "リュウザキウミ", "龍咲海（魔法騎士レイアース）", "魔法騎士レイアースの龍咲海", "Ryuuzaki Umi"];
export function rayumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水の魔法騎士", classId: "mage", elementId: "water", subElementId: "ice", hp: 260, atk: 39, spd: 42, form: "humanoid", species: "rayumi", skin: "#ffe0d0", hair: "#2a6fd9", primary: "#2a6fd9", secondary: "#ffffff", accent: "#57b7e8", s1: ["海の水の龍", 250, "water"], d1: "水の龍で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を凍結状態にする。", s2: ["海の氷の刃", 188, "ice"], d2: "氷の刃の嵐で敵全体を遠距離から斬る。20%の確率で相手を凍結状態にする。", ab: ["海の急所", "勘でクリティカル率が30%になる。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYFUU_NAMES = ["鳳凰寺風", "ほうおうじふう", "ホウオウジフウ", "鳳凰寺風（魔法騎士レイアース）", "魔法騎士レイアースの鳳凰寺風", "Hououji Fuu"];
export function rayfuuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風の魔法騎士", classId: "priest", elementId: "wind", subElementId: "light", hp: 258, atk: 38, spd: 43, form: "humanoid", species: "rayfuu", skin: "#ffe0d0", hair: "#e8c85a", primary: "#2a9d5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["風の碧の疾風", 244, "wind"], d1: "碧の疾風で敵1体を遠距離から斬る。20%の確率で相手を混乱状態にする。", s2: ["風の癒しの風", 158, "wind"], d2: "癒しの風で味方全体のHPを回復する。", ab: ["風のそよ風", "ターン終了時、味方全体のHPが最大HPの5%回復する。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYMOKONA_NAMES = ["モコナ", "もこな", "モコナ（魔法騎士レイアース）", "魔法騎士レイアースのモコナ", "レイアースのモコナ", "Mokona"];
export function raymokonaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セフィーロの案内役", classId: "priest", elementId: "lovely", subElementId: "light", hp: 244, atk: 34, spd: 46, form: "beast", species: "raymokona", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#f4a8c8", accent: "#d92b3a", s1: ["モコナのぷぷぷ", 240, "lovely"], d1: "ぷぷぷと笑って敵1体を遠距離からときめかせる。20%の確率で相手を興奮状態にする。", s2: ["モコナの微笑み", 158, "lovely"], d2: "微笑みで味方全体のHPを回復する。", ab: ["モコナの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYCLEF_NAMES = ["クレフ（魔法騎士レイアース）", "くれふ（まほうきしれいあーす）", "魔法騎士レイアースのクレフ", "レイアースのクレフ", "導師クレフ", "Clef (Rayearth)"];
export function rayclefCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セフィーロ最高位の導師", classId: "mage", elementId: "psycho", subElementId: "light", hp: 264, atk: 40, spd: 40, form: "humanoid", species: "rayclef", skin: "#ffe0d0", hair: "#c9b8f0", primary: "#ffffff", secondary: "#5a2a7a", accent: "#f4c92f", s1: ["クレフの稲妻招来", 252, "thunder"], d1: "稲妻招来で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["クレフの精獣召喚", 190, "light"], d2: "精獣を召喚して敵全体を遠距離から襲わせる。20%の確率で相手を幻状態にする。", ab: ["クレフの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYFERIO_NAMES = ["フェリオ（魔法騎士レイアース）", "ふぇりお（まほうきしれいあーす）", "魔法騎士レイアースのフェリオ", "レイアースのフェリオ", "Ferio (Rayearth)"];
export function rayferioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "沈黙の森の剣士", classId: "swordsman", elementId: "wind", subElementId: "battle", hp: 264, atk: 40, spd: 44, form: "humanoid", species: "rayferio", skin: "#ffe0d0", hair: "#2a9d5a", primary: "#2a9d5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["フェリオの大剣", 250, "battle"], d1: "身長ほどの大剣で敵1体を近距離から斬る。20%の確率で相手を麻痺状態にする。", s2: ["フェリオの森の嵐", 188, "wind"], d2: "森の嵐で敵全体を近距離から薙ぐ。20%の確率で相手を混乱状態にする。", ab: ["フェリオの先手", "常に先手で攻撃する。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYPRESEA_NAMES = ["プレセア", "ぷれせあ", "プレセア（魔法騎士レイアース）", "魔法騎士レイアースのプレセア", "Presea (Rayearth)"];
export function raypreseaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セフィーロ最高位の創師", classId: "hero", elementId: "metal", subElementId: "flame", hp: 256, atk: 38, spd: 38, form: "humanoid", species: "raypresea", skin: "#ffe0d0", hair: "#e8c85a", primary: "#f4a8c8", secondary: "#ffffff", accent: "#d92b3a", s1: ["プレセアの鍛冶槌", 246, "metal"], d1: "鍛冶槌で敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["プレセアの手当て", 176, "metal"], d2: "手当てで味方1体のHPを回復する。", ab: ["プレセアの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYEMERAUDE_NAMES = ["エメロード姫", "えめろーどひめ", "エメロード", "えめろーど", "エメロード姫（魔法騎士レイアース）", "魔法騎士レイアースのエメロード姫", "Princess Emeraude"];
export function rayemeraudeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セフィーロの柱", classId: "priest", elementId: "light", subElementId: "lovely", hp: 262, atk: 39, spd: 36, form: "humanoid", species: "rayemeraude", skin: "#ffe0d0", hair: "#e8c85a", primary: "#f4a8c8", secondary: "#ffffff", accent: "#57b7e8", s1: ["エメロードの光衝招撃", 250, "light"], d1: "光衝招撃で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を幻状態にする。", s2: ["エメロードの祈り", 158, "light"], d2: "祈りで味方全体のHPを回復する。", ab: ["エメロードの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYZAGATO_NAMES = ["ザガート", "ざがーと", "ザガート（魔法騎士レイアース）", "魔法騎士レイアースのザガート", "神官ザガート", "Zagato"];
export function rayzagatoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "セフィーロの神官", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 272, atk: 40, spd: 38, form: "humanoid", species: "rayzagato", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#5a2a7a", accent: "#9a5cf0", s1: ["ザガートの闇の神官", 252, "dark"], d1: "闇の力で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を呪い状態にする。", s2: ["ザガートの暗黒嵐", 190, "dark"], d2: "暗黒の嵐で敵全体を遠距離から包む。20%の確率で相手を恐怖状態にする。", ab: ["ザガートの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYALCYONE_NAMES = ["アルシオーネ", "あるしおーね", "アルシオーネ（魔法騎士レイアース）", "魔法騎士レイアースのアルシオーネ", "Alcyone"];
export function rayalcyoneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ザガートに仕える魔術師", classId: "mage", elementId: "thunder", subElementId: "dark", hp: 258, atk: 39, spd: 42, form: "humanoid", species: "rayalcyone", skin: "#ffe0d0", hair: "#23232e", primary: "#5a2a7a", secondary: "#23232e", accent: "#f4c92f", s1: ["アルシオーネの雷鞭", 248, "thunder"], d1: "雷の鞭で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["アルシオーネの嵐", 188, "thunder"], d2: "雷の嵐で敵全体を遠距離から包む。20%の確率で相手を麻痺状態にする。", ab: ["アルシオーネの悪戯", "攻撃が命中したとき、25%の確率で相手を麻痺状態にする。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
export const RAYASKOT_NAMES = ["アスコット", "あすこっと", "アスコット（魔法騎士レイアース）", "魔法騎士レイアースのアスコット", "Ascot (Rayearth)"];
export function rayaskotCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔物を友とする召喚士", classId: "mage", elementId: "earth", subElementId: "creepy", hp: 248, atk: 36, spd: 40, form: "humanoid", species: "rayaskot", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#2a9d5a", secondary: "#8a5a3a", accent: "#f4c92f", s1: ["アスコットの魔物召喚", 244, "earth"], d1: "魔物を召喚して敵1体を遠距離から襲わせる。20%の確率で相手を恐怖状態にする。", s2: ["アスコットの魔物嵐", 188, "creepy"], d2: "魔物の嵐で敵全体を遠距離から包む。20%の確率で相手を混乱状態にする。", ab: ["アスコットの吸収", "与えたダメージの25%分、自分のHPを回復する。セフィーロの共鳴：自分以外の魔法騎士レイアースの味方が場にいるほど、与えるダメージが1体につき6%上がる。"] });
}
