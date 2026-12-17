// @ts-nocheck
// バッチ56: ガンダム残り5枚＋SINoALICE15枚
// カードデータ（作品別ファイル。旧 generate.ts L15724-L15820）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ56: ガンダム残り5枚＋SINoALICE15枚 ----
// ふりがな・フリガナ・中黒なしでも召喚可。同名衝突する
// SINoALICE勢は作品名つき正規名＋collisions.ts候補選択。
// 各キャラ画像を1人ずつ調べ、生成ドット絵19枚（背景あり・
// 顔可視、三日月・オーガスだけ絵未生成）を sprite.tsx
// FULL_CARD_ART に所有。ガンダム勢「ニュータイプの閃き」、
// SINoALICE勢「ライブラリの衝動」（HP半分以下で与ダメージ
// +12%、battle.tsx gdNewtypeMult / saLibraryMult）。
export const GDGARROD_NAMES = ["ガロード・ラン", "がろーど・らん", "ガロードラン", "がろーどらん", "ガロード", "がろーど", "ガロード・ラン（ガンダム）", "ガンダムのガロード・ラン", "ガンダムXのガロード・ラン", "Garrod Ran"];
export function gdgarrodCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎のモビルスーツ乗り", classId: "hero", elementId: "brave", subElementId: "metal", hp: 262, atk: 37, spd: 41, form: "humanoid", species: "gdgarrod", skin: "#f2c79b", hair: "#1e5a3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["ガロードのサテライトキャノン", 248, "metal"], d1: "サテライトキャノンで敵1体を遠距離から撃ち抜く。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["ガロードのビームサーベル", 228, "metal"], d2: "ビームサーベルで敵1体を近距離から切り裂く。", ab: ["ガロードの急所", "炎のモビルスーツ乗りの勘でクリティカル率が30%になる。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDMIKAZUKI_NAMES = ["三日月・オーガス", "みかづき・おーがす", "三日月オーガス", "みかづきおーがす", "三日月", "みかづき", "ミカ", "みか", "三日月・オーガス（ガンダム）", "ガンダムの三日月・オーガス", "鉄血のオルフェンズの三日月・オーガス", "Mikazuki Augus"];
export function gdmikazukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉄華団の悪魔", classId: "hero", elementId: "dark", subElementId: "metal", hp: 258, atk: 39, spd: 44, form: "humanoid", species: "gdmikazuki", skin: "#f2c79b", hair: "#23232e", primary: "#2e8a5a", secondary: "#ffffff", accent: "#d92b3a", s1: ["三日月のバルバトスメイス", 242, "metal"], d1: "バルバトスのメイスで敵1体を近距離から叩き潰す。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["三日月のテイルブレード", 180, "dark"], d2: "テイルブレードを振り回して敵全体を遠距離から切り裂く。", ab: ["三日月の執念", "ダメージを受けるたび、こうげきが1段階アップする。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDORGA_NAMES = ["オルガ・イツカ", "おるが・いつか", "オルガイツカ", "おるがいつか", "オルガ", "おるが", "オルガ・イツカ（ガンダム）", "ガンダムのオルガ・イツカ", "鉄血のオルフェンズのオルガ・イツカ", "Orga Itsuka"];
export function gdorgaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉄華団団長", classId: "hero", elementId: "brave", subElementId: "dark", hp: 266, atk: 36, spd: 34, form: "humanoid", species: "gdorga", skin: "#c98a5a", hair: "#e8e8f0", primary: "#d92b3a", secondary: "#2e8a5a", accent: "#f4c92f", s1: ["オルガの号令", 0, "brave"], d1: "止まるんじゃねぇぞ！の号令で味方全体のこうげきを1段階アップさせる。", s2: ["オルガの拳銃", 224, "metal"], d2: "拳銃で敵1体を遠距離から撃ち抜く。", ab: ["オルガの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDMCGILLIS_NAMES = ["マクギリス・ファリド", "まくぎりす・ふぁりど", "マクギリスファリド", "まくぎりすふぁりど", "マクギリス", "まくぎりす", "マクギリス・ファリド（ガンダム）", "ガンダムのマクギリス・ファリド", "鉄血のオルフェンズのマクギリス・ファリド", "McGillis Fareed"];
export function gdmcgillisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ギャラルホルンの改革者", classId: "knight", elementId: "dark", subElementId: "metal", hp: 264, atk: 38, spd: 38, form: "humanoid", species: "gdmcgillis", skin: "#f2c79b", hair: "#f6d94a", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["マクギリスのバエル双剣", 238, "metal"], d1: "バエルの双剣で敵1体を近距離から切り裂く。", s2: ["マクギリスの策謀", 0, "psycho"], d2: "策謀の言葉で敵全体のこうげきを1段階低下させる。", ab: ["マクギリスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDSEKAI_NAMES = ["カミキ・セカイ", "かみき・せかい", "カミキセカイ", "かみきせかい", "セカイ", "せかい", "カミキ・セカイ（ガンダム）", "ガンダムのカミキ・セカイ", "ビルドファイターズトライのカミキ・セカイ", "Sekai Kamiki"];
export function gdsekaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "次元覇王流拳法の使い手", classId: "hero", elementId: "battle", subElementId: "flame", hp: 260, atk: 38, spd: 43, form: "humanoid", species: "gdsekai", skin: "#f2c79b", hair: "#d92b3a", primary: "#ffffff", secondary: "#d92b3a", accent: "#f07f2e", s1: ["セカイの次元覇王流聖拳突き", 244, "battle"], d1: "次元覇王流聖拳突きで敵1体を近距離から突く。使用後は1ターン休む。", s2: ["セカイの鳳凰覇王拳", 186, "flame"], d2: "鳳凰覇王拳の炎で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["セカイの身捌き", "25%の確率で攻撃を回避する。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAALICE_NAMES = ["アリス（シノアリス）", "ありす（しのありす）", "シノアリスのアリス", "SINoALICEのアリス", "Alice (SINoALICE)"];
export function saaliceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "束縛の少女", classId: "hero", elementId: "dark", subElementId: "psycho", hp: 262, atk: 38, spd: 42, form: "humanoid", species: "saalice", skin: "#ffe0d0", hair: "#26355e", primary: "#23232e", secondary: "#ffffff", accent: "#2a7ad0", s1: ["アリスの懐中時計刀", 240, "dark"], d1: "懐中時計の鍔の刀で敵1体を近距離から切り裂く。20%の確率で相手を封印状態にする。", s2: ["アリスの青い兎耳炎", 182, "psycho"], d2: "青い兎耳の炎で敵全体を遠距離から焼く。20%の確率で相手を幻状態にする。", ab: ["アリスの急所", "束縛の勘でクリティカル率が30%になる。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SASNOW_NAMES = ["スノウホワイト", "すのうほわいと", "スノウホワイト（シノアリス）", "シノアリスのスノウホワイト", "SINoALICEのスノウホワイト", "Snow White (SINoALICE)"];
export function sasnowCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義の少女", classId: "knight", elementId: "light", subElementId: "brave", hp: 268, atk: 37, spd: 34, form: "humanoid", species: "sasnow", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["スノウの正義の大剣", 242, "light"], d1: "正義の大剣で敵1体を近距離から切り裂く。使用後は1ターン休む。", s2: ["スノウの血薔薇", 178, "dark"], d2: "血塗られた薔薇を撒いて敵全体を遠距離から打つ。", ab: ["スノウの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAAKAZUKIN_NAMES = ["赤ずきん", "あかずきん", "赤ずきん（シノアリス）", "シノアリスの赤ずきん", "SINoALICEの赤ずきん", "Little Red Riding Hood (SINoALICE)"];
export function saakazukinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暴力の少女", classId: "hero", elementId: "flame", subElementId: "dark", hp: 256, atk: 39, spd: 45, form: "humanoid", species: "saakazukin", skin: "#ffe0d0", hair: "#c98a5a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f07f2e", s1: ["赤ずきんの拷問具", 238, "flame"], d1: "拷問具で敵1体を近距離から切り裂く。25%の確率で相手を恐怖状態にする。", s2: ["赤ずきんの遊び", 184, "dark"], d2: "殺戮の遊びで敵全体を遠距離から襲う。20%の確率で相手を混乱状態にする。", ab: ["赤ずきんの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SACINDERELLA_NAMES = ["シンデレラ（シノアリス）", "しんでれら（しのありす）", "シノアリスのシンデレラ", "SINoALICEのシンデレラ", "Cinderella (SINoALICE)"];
export function sacinderellaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "卑劣の少女", classId: "ranger", elementId: "faker", subElementId: "dark", hp: 254, atk: 36, spd: 40, form: "humanoid", species: "sacinderella", skin: "#ffe0d0", hair: "#f49ac1", primary: "#23232e", secondary: "#f49ac1", accent: "#f4c92f", s1: ["シンデレラの銃撃", 232, "metal"], d1: "銃で敵1体を遠距離から撃ち抜く。", s2: ["シンデレラのガラスの靴蹴り", 226, "faker"], d2: "ガラスの靴の蹴りで敵1体を近距離から蹴り飛ばす。20%の確率で相手を興奮状態にする。", ab: ["シンデレラの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAKAGUYA_NAMES = ["かぐや姫（シノアリス）", "かぐやひめ（しのありす）", "シノアリスのかぐや姫", "SINoALICEのかぐや姫", "Kaguya Hime (SINoALICE)"];
export function sakaguyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "被虐の月の姫", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 266, atk: 37, spd: 32, form: "humanoid", species: "sakaguya", skin: "#ffe0d0", hair: "#23232e", primary: "#7a4fd0", secondary: "#23232e", accent: "#7cc7ff", s1: ["かぐやの被虐の薙刀", 236, "dark"], d1: "被虐の薙刀で敵1体を近距離から切り裂く。", s2: ["かぐやの月光", 184, "light"], d2: "月光の炎で敵全体を遠距離から焼く。", ab: ["かぐやの吸収", "与えたダメージの25%分、自分のHPを回復する。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAIBARA_NAMES = ["いばら姫（シノアリス）", "いばらひめ（しのありす）", "シノアリスのいばら姫", "SINoALICEのいばら姫", "Sleeping Beauty (SINoALICE)"];
export function saibaraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "睡眠の姫", classId: "mage", elementId: "leaf", subElementId: "dark", hp: 260, atk: 35, spd: 28, form: "humanoid", species: "saibara", skin: "#ffe0d0", hair: "#c98a5a", primary: "#ffffff", secondary: "#7a4fd0", accent: "#3ecf5a", s1: ["いばらの八つ裂き", 234, "leaf"], d1: "黒いいばらで敵1体を近距離から八つ裂きにする。20%の確率で相手を毒状態にする。", s2: ["いばら姫の子守唄", 0, "psycho"], d2: "子守唄で敵全体のすばやさを1段階低下させる。", ab: ["いばら姫の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAMERMAID_NAMES = ["人魚姫", "にんぎょひめ", "人魚姫（シノアリス）", "シノアリスの人魚姫", "SINoALICEの人魚姫", "Little Mermaid (SINoALICE)"];
export function samermaidCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悲哀の少女", classId: "mage", elementId: "water", subElementId: "lovely", hp: 252, atk: 36, spd: 36, form: "humanoid", species: "samermaid", skin: "#ffe0d0", hair: "#2a7ad0", primary: "#7cc7ff", secondary: "#ffffff", accent: "#f49ac1", s1: ["人魚姫の尾びれ打ち", 230, "water"], d1: "極太の尾びれで敵1体を近距離から打ち据える。", s2: ["人魚姫の悲哀の歌", 180, "water"], d2: "悲哀の歌声で敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["人魚姫の悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAPINOCCHIO_NAMES = ["ピノキオ", "ぴのきお", "ピノキオ（シノアリス）", "シノアリスのピノキオ", "SINoALICEのピノキオ", "Pinocchio (SINoALICE)"];
export function sapinocchioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "依存の少年", classId: "hero", elementId: "leaf", subElementId: "faker", hp: 250, atk: 34, spd: 38, form: "humanoid", species: "sapinocchio", skin: "#ffe0d0", hair: "#6d4c41", primary: "#2e8a5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ピノキオの杖の暴言", 228, "faker"], d1: "口の悪い杖の暴言で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["ピノキオの依存", 0, "leaf"], d2: "杖に任せきりの号令で味方全体のこうげきを1段階アップさせる。", ab: ["ピノキオの絆", "味方全員が立っている間、こうげきが1.2倍になる。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAGRETEL_NAMES = ["グレーテル", "ぐれーてる", "ヘンゼル・グレーテル", "へんぜる・ぐれーてる", "ヘンゼルグレーテル", "グレーテル（シノアリス）", "シノアリスのグレーテル", "SINoALICEのグレーテル", "Gretel (SINoALICE)"];
export function sagretelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "虚妄の兄妹", classId: "assassin", elementId: "horror", subElementId: "dark", hp: 258, atk: 37, spd: 39, form: "humanoid", species: "sagretel", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5a5a72", secondary: "#23232e", accent: "#3ecf5a", s1: ["グレーテルの鳥かご", 232, "horror"], d1: "歯のモチーフの鳥かごで敵1体を近距離から噛み砕く。20%の確率で相手を封印状態にする。", s2: ["グレーテルのワイヤー", 178, "metal"], d2: "ワイヤーを張って敵全体を遠距離から切り裂く。", ab: ["グレーテルの身捌き", "25%の確率で攻撃を回避する。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAPIGS_NAMES = ["三匹の子豚", "さんびきのこぶた", "三匹の子豚（シノアリス）", "シノアリスの三匹の子豚", "SINoALICEの三匹の子豚", "Three Little Pigs (SINoALICE)"];
export function sapigsCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暴食の三姉妹", classId: "hero", elementId: "lovely", subElementId: "earth", hp: 272, atk: 38, spd: 30, form: "humanoid", species: "sapigs", skin: "#ffd7ec", hair: "#f49ac1", primary: "#d92b3a", secondary: "#2a7ad0", accent: "#3ecf5a", s1: ["子豚の暴食バイト", 240, "battle"], d1: "暴食の噛みつきで敵1体を近距離から噛み砕く。使用後は1ターン休む。", s2: ["子豚のケーキ投げ", 176, "lovely"], d2: "ケーキを投げて敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["三匹の子豚の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SADOROTHY_NAMES = ["ドロシー（シノアリス）", "どろしー（しのありす）", "シノアリスのドロシー", "SINoALICEのドロシー", "Dorothy (SINoALICE)"];
export function sadorothyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "探究の少女", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 254, atk: 37, spd: 41, form: "humanoid", species: "sadorothy", skin: "#ffe0d0", hair: "#6d4c41", primary: "#ffffff", secondary: "#2a7ad0", accent: "#f4c92f", s1: ["ドロシーの探究の注射器", 234, "psycho"], d1: "探究の注射器で敵1体を遠距離から刺す。20%の確率で相手を毒状態にする。", s2: ["ドロシーの研究薬", 172, "light"], d2: "研究薬で味方1体のHPを回復する。", ab: ["ドロシーの急所", "探究の勘でクリティカル率が30%になる。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SANUTCRACKER_NAMES = ["くるみ割り人形", "くるみわりにんぎょう", "くるみ割り人形（シノアリス）", "シノアリスのくるみ割り人形", "SINoALICEのくるみ割り人形", "Nutcracker (SINoALICE)"];
export function sanutcrackerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "老害の翁", classId: "knight", elementId: "earth", subElementId: "battle", hp: 270, atk: 39, spd: 24, form: "humanoid", species: "sanutcracker", skin: "#c98a5a", hair: "#ffffff", primary: "#d92b3a", secondary: "#f4c92f", accent: "#23232e", s1: ["くるみ割り人形の噛み潰し", 246, "battle"], d1: "大きな顎で敵1体の頭を近距離からクルミの如く噛み潰す。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["くるみ割り人形の説教", 0, "normal"], d2: "これだから最近の若者は、の説教で敵全体のこうげきを1段階低下させる。", ab: ["くるみ割り人形の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SARAPUNZEL_NAMES = ["ラプンツェル（シノアリス）", "らぷんつぇる（しのありす）", "シノアリスのラプンツェル", "SINoALICEのラプンツェル", "Rapunzel (SINoALICE)"];
export function sarapunzelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "純潔の乙女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 256, atk: 34, spd: 35, form: "humanoid", species: "sarapunzel", skin: "#ffe0d0", hair: "#f6d94a", primary: "#ffffff", secondary: "#f4c92f", accent: "#f49ac1", s1: ["ラプンツェルの金髪鞭", 228, "light"], d1: "長い金髪を鞭にして敵1体を遠距離から打つ。", s2: ["ラプンツェルの癒しの杖", 174, "light"], d2: "癒しの杖で味方1体のHPを回復する。", ab: ["ラプンツェルの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAHAMELIN_NAMES = ["ハーメルン", "はーめるん", "ハーメルン（シノアリス）", "シノアリスのハーメルン", "SINoALICEのハーメルン", "ハーメルンの笛吹き男", "Hamelin (SINoALICE)"];
export function sahamelinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "耽美の笛吹き男", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 260, atk: 37, spd: 42, form: "humanoid", species: "sahamelin", skin: "#ffe0d0", hair: "#7a4fd0", primary: "#7a4fd0", secondary: "#23232e", accent: "#f4c92f", s1: ["ハーメルンの笛", 186, "psycho"], d1: "耽美の笛の音で敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", s2: ["ハーメルンの美剣", 232, "wind"], d2: "美しい剣で敵1体を近距離から切り裂く。", ab: ["ハーメルンの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAMATCH_NAMES = ["マッチ売りの少女", "まっちうりのしょうじょ", "マッチ売りの少女（シノアリス）", "シノアリスのマッチ売りの少女", "SINoALICEのマッチ売りの少女", "Little Match Girl (SINoALICE)"];
export function samatchCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "業火の少女", classId: "mage", elementId: "flame", subElementId: "dark", hp: 252, atk: 38, spd: 37, form: "humanoid", species: "samatch", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#5a5a72", secondary: "#d92b3a", accent: "#3ecf5a", s1: ["マッチ売りの業火", 242, "flame"], d1: "業火のマッチで敵1体を遠距離から焼き尽くす。使用後は1ターン休む。25%の確率で相手をやけど状態にする。", s2: ["マッチ売りの節約術", 0, "faker"], d2: "もったいない！の節約術で敵全体のすばやさを1段階低下させる。", ab: ["マッチ売りの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const BATCH56_CARDS: [string[], (name: string) => GeneratedCard][] = [[GDGARROD_NAMES, gdgarrodCard], [GDMIKAZUKI_NAMES, gdmikazukiCard], [GDORGA_NAMES, gdorgaCard], [GDMCGILLIS_NAMES, gdmcgillisCard], [GDSEKAI_NAMES, gdsekaiCard], [SAALICE_NAMES, saaliceCard], [SASNOW_NAMES, sasnowCard], [SAAKAZUKIN_NAMES, saakazukinCard], [SACINDERELLA_NAMES, sacinderellaCard], [SAKAGUYA_NAMES, sakaguyaCard], [SAIBARA_NAMES, saibaraCard], [SAMERMAID_NAMES, samermaidCard], [SAPINOCCHIO_NAMES, sapinocchioCard], [SAGRETEL_NAMES, sagretelCard], [SAPIGS_NAMES, sapigsCard], [SADOROTHY_NAMES, sadorothyCard], [SANUTCRACKER_NAMES, sanutcrackerCard], [SARAPUNZEL_NAMES, sarapunzelCard], [SAHAMELIN_NAMES, sahamelinCard], [SAMATCH_NAMES, samatchCard]];
export function batch56Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH56_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
