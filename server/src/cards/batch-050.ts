// @ts-nocheck
// バッチ50: 白猫プロジェクト残り20枚
// カードデータ（作品別ファイル。旧 generate.ts L15150-L15245）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ50: 白猫プロジェクト残り20枚 ----
// ふりがな・フリガナ・中黒なしでも召喚可。ジン／シエラ／
// ティナ／アイシャ／トワ／ルカ／レイン／ネモ／ノア／ヨナは
// 裸名が他作品と衝突するため作品名つきが正式名で、
// collisions.ts に候補登録。各キャラ画像を1人ずつ調べ、生成
// ドット絵19枚（背景あり・顔可視）を sprite.tsx FULL_CARD_ART
// に所有（ネモは絵未生成）。白猫「ルーン共鳴」（バッチ49と
// 共通、battle.tsx snRuneMult）。
export const SNSAYA_NAMES = ["サヤ", "さや", "サヤ", "サヤ（白猫プロジェクト）", "白猫プロジェクトのサヤ", "Saya (Shironeko Project)"];
export function snsayaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "呪いの鎖の少女", classId: "mage", elementId: "dark", subElementId: "psycho", hp: 256, atk: 37, spd: 33, form: "humanoid", species: "snsaya", skin: "#ffe8e0", hair: "#e8ecf2", primary: "#f7c8d8", secondary: "#3a2a5a", accent: "#38bdf8", s1: ["サヤの鎖", 228, "dark"], d1: "呪いの鎖で敵1体を遠距離から締めつける。20%の確率で相手を呪い状態にする。", s2: ["鎖の結界", 0, "dark"], d2: "鎖の結界で敵全体のこうげきを1段階低下させる。", ab: ["サヤの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNJIN_NAMES = ["ジン（白猫プロジェクト）", "白猫プロジェクトのジン", "しろねこぷろじぇくとのじん", "白猫ジン", "Jin (Shironeko Project)"];
export function snjinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青き鎖の剣士", classId: "knight", elementId: "brave", subElementId: "wind", hp: 272, atk: 39, spd: 36, form: "humanoid", species: "snjin", skin: "#ffe8e0", hair: "#e8ecf2", primary: "#26355e", secondary: "#ffffff", accent: "#e8862a", s1: ["ジンの聖剣", 242, "battle"], d1: "聖剣の一撃で敵1体を近距離から斬り裂く。使用後は1ターン休む。", s2: ["青き鎖の波", 164, "wind"], d2: "青いエネルギーの鎖の波で敵全体を遠距離から薙ぎ払う。", ab: ["ジンの先手", "常に先手で攻撃する。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNIXIA_NAMES = ["イクシア", "いくしあ", "イクシア", "イクシア（白猫プロジェクト）", "白猫プロジェクトのイクシア", "Ixia (Shironeko Project)"];
export function snixiaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "猫耳の双剣士", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 250, atk: 35, spd: 42, form: "humanoid", species: "snixia", skin: "#ffe8e0", hair: "#38c8c8", primary: "#f06292", secondary: "#ffffff", accent: "#f4c92f", s1: ["イクシア双剣", 214, "wind"], d1: "双剣の連撃で敵1体を近距離から斬り刻む。25%の確率で相手を興奮状態にする。", s2: ["猫耳ダンス", 0, "lovely"], d2: "元気な猫耳ダンスで味方全体のこうげきを1段階アップさせる。", ab: ["イクシアの身捌き", "25%の確率で攻撃を回避する。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNKUROKA_NAMES = ["クロカ", "くろか", "クロカ", "クロカ（白猫プロジェクト）", "白猫プロジェクトのクロカ", "Kuroka (Shironeko Project)"];
export function snkurokaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "金翼の剣姫", classId: "knight", elementId: "light", subElementId: "metal", hp: 266, atk: 38, spd: 34, form: "humanoid", species: "snkuroka", skin: "#ffe8e0", hair: "#c8ccd8", primary: "#ffffff", secondary: "#f7c8d8", accent: "#f4c92f", s1: ["クロカの双翼剣", 236, "metal"], d1: "スカートに仕込んだ双剣で敵1体を近距離から斬り裂く。", s2: ["金翼の光", 160, "light"], d2: "金色の翼の光で敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["クロカの絆", "味方全員が立っている間、こうげきが1.2倍になる。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNSIERRA_NAMES = ["シエラ（白猫プロジェクト）", "白猫プロジェクトのシエラ", "しろねこぷろじぇくとのしえら", "白猫シエラ", "Sierra (Shironeko Project)"];
export function snsierraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空を翔ける弓使い", classId: "ranger", elementId: "wind", subElementId: "light", hp: 252, atk: 36, spd: 39, form: "humanoid", species: "snsierra", skin: "#ffe8e0", hair: "#f6c945", primary: "#ffffff", secondary: "#38bdf8", accent: "#f4c92f", s1: ["シエラの弓矢", 226, "wind"], d1: "空からの弓矢で敵1体を遠距離から射抜く。", s2: ["空の祝福", 164, "light"], d2: "空の祝福の光で味方全体のHPを回復する。", ab: ["シエラの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNTINA_NAMES = ["ティナ（白猫プロジェクト）", "白猫プロジェクトのティナ", "しろねこぷろじぇくとのてぃな", "白猫ティナ", "Tina (Shironeko Project)"];
export function sntinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅白の魔道士", classId: "mage", elementId: "flame", subElementId: "light", hp: 260, atk: 38, spd: 32, form: "humanoid", species: "sntina", skin: "#ffe8e0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#c0272d", accent: "#f4c92f", s1: ["ティナの炎杖", 238, "flame"], d1: "炎の杖の魔法で敵1体を遠距離から焼く。20%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["紅白の祈り", 170, "light"], d2: "紅白の衣の祈りで味方1体のHPを回復する。", ab: ["ティナの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNROUSHE_NAMES = ["ルウシェ", "るうしぇ", "ルウシェ", "ルウシェ（白猫プロジェクト）", "白猫プロジェクトのルウシェ", "Roushe (Shironeko Project)"];
export function snrousheCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "機械翼の弓姫", classId: "ranger", elementId: "light", subElementId: "wind", hp: 262, atk: 37, spd: 38, form: "humanoid", species: "snroushe", skin: "#ffe8e0", hair: "#f2f2f2", primary: "#ffffff", secondary: "#f4c92f", accent: "#38bdf8", s1: ["ルウシェの光弓", 232, "light"], d1: "光の弓矢で敵1体を遠距離から射抜く。", s2: ["機械翼の嵐", 158, "wind"], d2: "機械の翼の嵐で敵全体を遠距離から吹き飛ばす。", ab: ["ルウシェの急所", "クリティカル率が30%になる。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNCHARLOTTE_NAMES = ["シャルロット", "しゃるろっと", "シャルロット", "シャルロット（白猫プロジェクト）", "白猫プロジェクトのシャルロット", "Charlotte (Shironeko Project)"];
export function sncharlotteCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎剣の猫耳姫", classId: "knight", elementId: "flame", subElementId: "battle", hp: 268, atk: 40, spd: 35, form: "humanoid", species: "sncharlotte", skin: "#ffe8e0", hair: "#f6c945", primary: "#c0272d", secondary: "#f4c92f", accent: "#f06292", s1: ["シャルロットの炎剣", 246, "flame"], d1: "燃え盛る炎剣で敵1体を近距離から斬り裂く。20%の確率で相手をやけど状態にする。使用後は1ターン休む。", s2: ["猫耳フレイム", 166, "flame"], d2: "猫耳姫の炎で敵全体を遠距離から焼く。", ab: ["シャルロットの執念", "ダメージを受けるたび、こうげきが1段階アップする。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNJUDA_NAMES = ["ジュダ", "じゅだ", "ジュダ", "ジュダ（白猫プロジェクト）", "白猫プロジェクトのジュダ", "Juda (Shironeko Project)"];
export function snjudaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "黒衣の大剣士", classId: "knight", elementId: "dark", subElementId: "metal", hp: 274, atk: 40, spd: 33, form: "humanoid", species: "snjuda", skin: "#ffe8e0", hair: "#e8ecf2", primary: "#23232e", secondary: "#ffffff", accent: "#c0c8d4", s1: ["ジュダの大剣", 244, "dark"], d1: "黒衣の大剣で敵1体を近距離から叩き斬る。20%の確率で相手を恐怖状態にする。使用後は1ターン休む。", s2: ["黒衣の威圧", 0, "dark"], d2: "黒衣の威圧で敵1体のすばやさを1段階低下させる。", ab: ["ジュダの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNAISHA_NAMES = ["アイシャ（白猫プロジェクト）", "白猫プロジェクトのアイシャ", "しろねこぷろじぇくとのあいしゃ", "白猫アイシャ", "Aisha (Shironeko Project)"];
export function snaishaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎の大剣使い", classId: "hero", elementId: "flame", subElementId: "battle", hp: 264, atk: 39, spd: 34, form: "humanoid", species: "snaisha", skin: "#ffe8e0", hair: "#23232e", primary: "#c0272d", secondary: "#23232e", accent: "#f4c92f", s1: ["アイシャの大剣", 240, "battle"], d1: "大きな剣の一撃で敵1体を近距離から叩き斬る。", s2: ["アイシャの炎薙ぎ", 162, "flame"], d2: "炎をまとった薙ぎ払いで敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["アイシャの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNSETSUNA_NAMES = ["セツナ", "せつな", "セツナ", "セツナ（白猫プロジェクト）", "白猫プロジェクトのセツナ", "Setsuna (Shironeko Project)"];
export function snsetsunaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青髪の巫女", classId: "priest", elementId: "leaf", subElementId: "psycho", hp: 254, atk: 35, spd: 31, form: "humanoid", species: "snsetsuna", skin: "#ffe8e0", hair: "#38bdf8", primary: "#2a6db0", secondary: "#ffffff", accent: "#f49ac1", s1: ["セツナの神杖", 222, "leaf"], d1: "神杖の力で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["桜の結界", 166, "light"], d2: "桜の結界の光で味方全体のHPを回復する。", ab: ["セツナの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNTOWA_NAMES = ["トワ（白猫プロジェクト）", "白猫プロジェクトのトワ", "しろねこぷろじぇくとのとわ", "白猫トワ", "Towa (Shironeko Project)"];
export function sntowaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "蒼剣の騎士", classId: "knight", elementId: "water", subElementId: "metal", hp: 266, atk: 38, spd: 36, form: "humanoid", species: "sntowa", skin: "#ffe8e0", hair: "#38bdf8", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["トワの蒼剣", 238, "water"], d1: "蒼く輝く剣で敵1体を近距離から斬り裂く。20%の確率で相手を凍結状態にする。", s2: ["歯車の回転", 160, "metal"], d2: "巨大な歯車の回転で敵全体を遠距離から薙ぎ払う。", ab: ["トワの先手", "常に先手で攻撃する。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNLUCA_NAMES = ["ルカ（白猫プロジェクト）", "白猫プロジェクトのルカ", "しろねこぷろじぇくとのるか", "白猫ルカ", "Luca (Shironeko Project)"];
export function snlucaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ランタンの天使", classId: "priest", elementId: "light", subElementId: "lovely", hp: 258, atk: 34, spd: 33, form: "humanoid", species: "snluca", skin: "#ffe8e0", hair: "#c9b8e8", primary: "#ffffff", secondary: "#f4c92f", accent: "#f49ac1", s1: ["ルカのランタン", 168, "light"], d1: "ランタンの温かい光で味方1体のHPを回復する。", s2: ["羽根の光", 204, "light"], d2: "羽根の光で敵1体を遠距離から射抜く。20%の確率で相手を幻状態にする。", ab: ["ルカの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNRAIN_NAMES = ["レイン（白猫プロジェクト）", "白猫プロジェクトのレイン", "しろねこぷろじぇくとのれいん", "白猫レイン", "Rain (Shironeko Project)"];
export function snrainCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "子育て元悪魔殺し", classId: "mage", elementId: "dark", subElementId: "light", hp: 270, atk: 39, spd: 34, form: "humanoid", species: "snrain", skin: "#ffe8e0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#f49ac1", accent: "#c0272d", s1: ["レインの魔杖", 240, "dark"], d1: "棘の魔杖の魔法で敵1体を遠距離から貫く。20%の確率で相手を封印状態にする。使用後は1ターン休む。", s2: ["羽根の弾丸", 210, "metal"], d2: "羽根の弾丸で敵1体を遠距離から撃ち抜く。", ab: ["レインの急所", "クリティカル率が30%になる。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNNEMO_NAMES = ["ネモ（白猫プロジェクト）", "白猫プロジェクトのネモ", "しろねこぷろじぇくとのねも", "白猫ネモ", "Nemo (Shironeko Project)"];
export function snnemoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "深海の少女", classId: "mage", elementId: "water", subElementId: "psycho", hp: 256, atk: 37, spd: 35, form: "humanoid", species: "snnemo", skin: "#ffe8e0", hair: "#2a6db0", primary: "#38bdf8", secondary: "#bfe8ff", accent: "#d92b3a", s1: ["ネモの深海波", 230, "water"], d1: "深海の波で敵1体を遠距離から飲み込む。20%の確率で相手を混乱状態にする。", s2: ["赤い宝石の輝き", 0, "psycho"], d2: "赤い宝石の輝きで敵全体のすばやさを1段階低下させる。", ab: ["ネモの身捌き", "25%の確率で攻撃を回避する。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNNOAH_NAMES = ["ノア（白猫プロジェクト）", "白猫プロジェクトのノア", "しろねこぷろじぇくとののあ", "白猫ノア", "Noah (Shironeko Project)"];
export function snnoahCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "方舟の使者", classId: "priest", elementId: "water", subElementId: "light", hp: 262, atk: 36, spd: 32, form: "humanoid", species: "snnoah", skin: "#ffe8e0", hair: "#26355e", primary: "#7a4fd0", secondary: "#ffffff", accent: "#38bdf8", s1: ["方舟の使者の波", 224, "water"], d1: "方舟を導く波で敵1体を遠距離から押し流す。", s2: ["クラゲの癒し", 162, "water"], d2: "クラゲの優しい光で味方全体のHPを回復する。", ab: ["ノアの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNDYLAN_NAMES = ["ディラン", "でぃらん", "ディラン", "ディラン（白猫プロジェクト）", "白猫プロジェクトのディラン", "Dylan (Shironeko Project)"];
export function sndylanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紫衣の双武器使い", classId: "knight", elementId: "dark", subElementId: "psycho", hp: 276, atk: 40, spd: 30, form: "humanoid", species: "sndylan", skin: "#ffe8e0", hair: "#3a2a1a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#b39ddb", s1: ["ディランの双武器", 242, "dark"], d1: "双武器の連撃で敵1体を近距離から斬り刻む。20%の確率で相手を呪い状態にする。使用後は1ターン休む。", s2: ["紫衣の威圧", 0, "psycho"], d2: "紫衣の威圧で敵全体のこうげきを1段階低下させる。", ab: ["ディランの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNYONA_NAMES = ["ヨナ（白猫プロジェクト）", "白猫プロジェクトのヨナ", "しろねこぷろじぇくとのよな", "白猫ヨナ", "Yona (Shironeko Project)"];
export function snyonaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷剣の少女", classId: "hero", elementId: "ice", subElementId: "wind", hp: 260, atk: 38, spd: 39, form: "humanoid", species: "snyona", skin: "#ffe8e0", hair: "#e8ecf2", primary: "#23232e", secondary: "#ffffff", accent: "#7fd4e8", s1: ["ヨナの氷剣", 236, "ice"], d1: "氷の剣で敵1体を近距離から斬り裂く。20%の確率で相手を凍結状態にする。", s2: ["雪原の疾走", 0, "wind"], d2: "雪原を駆ける疾走で味方全体のこうげきを1段階アップさせる。", ab: ["ヨナの悪戯", "攻撃が命中したとき、25%の確率で相手を凍結状態にする。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNKIARA_NAMES = ["キアラ", "きあら", "キアラ", "キアラ（白猫プロジェクト）", "白猫プロジェクトのキアラ", "Kiara (Shironeko Project)"];
export function snkiaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "青い薔薇の少女", classId: "mage", elementId: "dark", subElementId: "flame", hp: 258, atk: 38, spd: 36, form: "humanoid", species: "snkiara", skin: "#ffe8e0", hair: "#d92b3a", primary: "#ffffff", secondary: "#23232e", accent: "#38bdf8", s1: ["青い薔薇の棘", 234, "dark"], d1: "青い薔薇の棘で敵1体を遠距離から貫く。20%の確率で相手を呪い状態にする。", s2: ["紅蓮の薔薇", 164, "flame"], d2: "紅蓮の薔薇の炎で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["キアラの吸収", "与えたダメージの25%分、自分のHPを回復する。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNRIRUTET_NAMES = ["リルテット", "りるてっと", "リルテット", "リルテット（白猫プロジェクト）", "白猫プロジェクトのリルテット", "Rirutet (Shironeko Project)"];
export function snrirutetCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "潜入捜査官", classId: "hero", elementId: "metal", subElementId: "light", hp: 254, atk: 36, spd: 40, form: "humanoid", species: "snrirutet", skin: "#ffe8e0", hair: "#f6c945", primary: "#ffffff", secondary: "#26355e", accent: "#38bdf8", s1: ["リルテットの剣", 228, "metal"], d1: "未来の剣で敵1体を近距離から斬り裂く。", s2: ["潜入捜査の号令", 0, "light"], d2: "潜入捜査の号令で味方全体のこうげきを1段階アップさせる。", ab: ["リルテットの絆", "味方全員が立っている間、こうげきが1.2倍になる。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const BATCH50_CARDS: [string[], (name: string) => GeneratedCard][] = [[SNSAYA_NAMES, snsayaCard], [SNJIN_NAMES, snjinCard], [SNIXIA_NAMES, snixiaCard], [SNKUROKA_NAMES, snkurokaCard], [SNSIERRA_NAMES, snsierraCard], [SNTINA_NAMES, sntinaCard], [SNROUSHE_NAMES, snrousheCard], [SNCHARLOTTE_NAMES, sncharlotteCard], [SNJUDA_NAMES, snjudaCard], [SNAISHA_NAMES, snaishaCard], [SNSETSUNA_NAMES, snsetsunaCard], [SNTOWA_NAMES, sntowaCard], [SNLUCA_NAMES, snlucaCard], [SNRAIN_NAMES, snrainCard], [SNNEMO_NAMES, snnemoCard], [SNNOAH_NAMES, snnoahCard], [SNDYLAN_NAMES, sndylanCard], [SNYONA_NAMES, snyonaCard], [SNKIARA_NAMES, snkiaraCard], [SNRIRUTET_NAMES, snrirutetCard]];
export function batch50Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH50_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
