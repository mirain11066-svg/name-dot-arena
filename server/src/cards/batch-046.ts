// @ts-nocheck
// バッチ46: おさるのジョージ残り14枚＋ぼくのなつやすみ先頭6枚
// カードデータ（作品別ファイル。旧 generate.ts L14763-L14858）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ46: おさるのジョージ残り14枚＋ぼくのなつやすみ先頭6枚 ----
// 追加済みなしのため対象20枚をそのまま追加。ふりがな・
// フリガナ・中黒なしでも召喚可（裸名が他作品と衝突する
// ものは collisions.ts の候補選択に回す）。各キャラ画像を
// 1人ずつ調べ、生成ドット絵20枚（背景あり・顔可視）を
// sprite.tsx FULL_CARD_ART に所有。作品固有ギミック:
// ジョージ「好奇心」（バッチ45と共通、battle.tsx
// cgCuriosityMult）、ぼくなつ「夏休みの思い出」（HP80%以上で
// 与ダメージ+15%、battle.tsx bnSummerMult）。
export const CGSTEVE_NAMES = ["スティーブ（おさるのジョージ）", "おさるのジョージのスティーブ", "すてぃーぶ（おさるのじょーじ）", "Steve (Curious George)"];
export function cgsteveCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "街の少年", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 244, atk: 33, spd: 36, form: "humanoid", species: "cgsteve", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#e8862a", secondary: "#2a5ab0", accent: "#f4c92f", s1: ["スティーブのいたずら", 196, "lovely"], d1: "いたずらで敵1体を近距離からからかう。25%の確率で相手を混乱状態にする。", s2: ["スティーブのボール投げ", 148, "normal"], d2: "ボールをばらまいて敵全体を遠距離から転ばせる。20%の確率で相手を興奮状態にする。", ab: ["スティーブの身捌き", "25%の確率で攻撃を回避する。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGBETSY_NAMES = ["ベッツィー", "べっつぃー", "ベッツィー（おさるのジョージ）", "おさるのジョージのベッツィー", "Betsy (Curious George)"];
export function cgbetsyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤いワゴンの少女", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 242, atk: 32, spd: 35, form: "humanoid", species: "cgbetsy", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#38bdf8", secondary: "#7fd4e8", accent: "#d92b3a", s1: ["ベッツィーのワゴン", 204, "wind"], d1: "赤いワゴンの勢いで敵1体を遠距離から押し倒す。", s2: ["ベッツィーの手当て", 162, "light"], d2: "優しい手当てで味方1体のHPを回復する。", ab: ["ベッツィーの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGBILL_NAMES = ["ビル（おさるのジョージ）", "おさるのジョージのビル", "びる（おさるのじょーじ）", "Bill (Curious George)"];
export function cgbillCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "田舎の新聞配達少年", classId: "hero", elementId: "normal", subElementId: "wind", hp: 250, atk: 34, spd: 38, form: "humanoid", species: "cgbill", skin: "#ffe0d0", hair: "#c94f2a", primary: "#f4c92f", secondary: "#2a5ab0", accent: "#e8862a", s1: ["ビルの新聞配達", 154, "normal"], d1: "新聞をばらまいて敵全体を遠距離から惑わせる。20%の確率で相手を麻痺状態にする。", s2: ["ビルの自転車", 210, "metal"], d2: "自転車の勢いで敵1体を近距離から押し倒す。", ab: ["ビルの急所", "クリティカル率が30%になる。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGHUNDLEY_NAMES = ["ハンドリー", "はんどりー", "ハンドリー（おさるのジョージ）", "おさるのジョージのハンドリー", "Hundley"];
export function cghundleyCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロビーの番犬", classId: "monster", elementId: "normal", subElementId: "lovely", hp: 248, atk: 33, spd: 30, form: "beast", species: "cghundley", skin: "#d98a4a", hair: "#b06a2a", primary: "#d98a4a", secondary: "#c0272d", accent: "#f4c92f", s1: ["ハンドリーの噛みつき", 188, "normal"], d1: "番犬の噛みつきで敵1体を近距離から追い払う。20%の確率で相手を恐怖状態にする。", s2: ["ロビーの見張り", 0, "lovely"], d2: "凛とした見張りで敵全体のすばやさを1段階低下させる。", ab: ["ハンドリーの品格", "ぼうぎょが上がって受けるダメージが20%減る。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGMARGARET_NAMES = ["マーガレット（おさるのジョージ）", "おさるのジョージのマーガレット", "まーがれっと（おさるのじょーじ）", "マーガレットおばさん", "Aunt Margaret"];
export function cgmargaretCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優しいおばさん", classId: "priest", elementId: "lovely", subElementId: "light", hp: 254, atk: 31, spd: 26, form: "humanoid", species: "cgmargaret", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#7a4fd0", secondary: "#ffffff", accent: "#f06292", s1: ["マーガレットの手料理", 158, "light"], d1: "温かい手料理で味方全体のHPを回復する。", s2: ["マーガレットのお小言", 0, "psycho"], d2: "優しいお小言で敵1体のこうげきを1段階低下させる。", ab: ["マーガレットの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGJUNIOR_NAMES = ["ジュニア", "じゅにあ", "ジュニア（おさるのジョージ）", "おさるのジョージのジュニア", "ジュニア・ブルームズベリー", "Junior Bloomsberry"];
export function cgjuniorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "博物館を狙う息子", classId: "hero", elementId: "dark", subElementId: "metal", hp: 256, atk: 36, spd: 28, form: "humanoid", species: "cgjunior", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#6b4a2a", secondary: "#23232e", accent: "#c0c8d4", s1: ["ジュニアの駐車場計画", 216, "metal"], d1: "駐車場計画の図面で敵1体を遠距離から圧倒する。20%の確率で相手を混乱状態にする。", s2: ["ジュニアの嫉妬", 198, "dark"], d2: "嫉妬の一撃で敵1体を近距離から打ち倒す。", ab: ["ジュニアの悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGLARRY_NAMES = ["ラリー", "らりー", "ラリー（おさるのジョージ）", "おさるのジョージのラリー", "Larry (Curious George)"];
export function cglarryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "湖畔の釣り人", classId: "hero", elementId: "water", subElementId: "leaf", hp: 252, atk: 34, spd: 29, form: "humanoid", species: "cglarry", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#2e7d32", secondary: "#5a7a3a", accent: "#38bdf8", s1: ["ラリーの釣り糸", 208, "water"], d1: "釣り糸を操って敵1体を遠距離から引き倒す。", s2: ["ラリーの湖畔ランチ", 150, "leaf"], d2: "湖畔のランチで味方全体のHPを回復する。", ab: ["ラリーの吸収", "与えたダメージの25%分、自分のHPを回復する。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGALLIE_NAMES = ["アリー", "ありー", "アリー（おさるのジョージ）", "おさるのジョージのアリー", "Allie Renkins"];
export function cgallieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "農場の元気娘", classId: "hero", elementId: "leaf", subElementId: "wind", hp: 240, atk: 33, spd: 40, form: "humanoid", species: "cgallie", skin: "#ffe0d0", hair: "#c94f2a", primary: "#f4c92f", secondary: "#2a5ab0", accent: "#e8862a", s1: ["アリーの農場ダッシュ", 202, "leaf"], d1: "農場を駆け回る勢いで敵1体を近距離から押し倒す。25%の確率で相手を興奮状態にする。", s2: ["アリーの凧揚げ", 150, "wind"], d2: "凧を操って敵全体を遠距離から惑わせる。", ab: ["アリーの先手", "常に先手で攻撃する。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGCHARKIE_NAMES = ["チャーキー", "ちゃーきー", "チャーキー（おさるのジョージ）", "おさるのジョージのチャーキー", "Charkie"];
export function cgcharkieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "はちゃめちゃコッカースパニエル", classId: "monster", elementId: "normal", subElementId: "wind", hp: 238, atk: 34, spd: 44, form: "beast", species: "cgcharkie", skin: "#23232e", hair: "#101018", primary: "#23232e", secondary: "#3a3a4a", accent: "#f06292", s1: ["チャーキーの猛ダッシュ", 214, "normal"], d1: "猛ダッシュで敵1体を近距離から突き倒す。", s2: ["チャーキーのバックフリップ", 146, "wind"], d2: "バックフリップで敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["チャーキーの急所", "クリティカル率が30%になる。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGFLAMES_NAMES = ["フレイムス", "ふれいむす", "フレイムス（おさるのジョージ）", "おさるのジョージのフレイムス", "Flames (Curious George)"];
export function cgflamesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "勇敢な消防士", classId: "hero", elementId: "water", subElementId: "flame", hp: 260, atk: 36, spd: 30, form: "humanoid", species: "cgflames", skin: "#ffe0d0", hair: "#23232e", primary: "#f4c92f", secondary: "#d92b3a", accent: "#38bdf8", s1: ["フレイムスの放水", 220, "water"], d1: "強力な放水で敵1体を遠距離から吹き飛ばす。20%の確率で相手をやけど状態にする。", s2: ["フレイムスの消火泡", 156, "flame"], d2: "消火泡をまいて敵全体を遠距離から包む。", ab: ["フレイムスの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGPEPPERONI_NAMES = ["ペパロニ", "ぺぱろに", "ペパロニ（おさるのジョージ）", "おさるのジョージのペパロニ", "Pepperoni (Curious George)"];
export function cgpepperoniCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピザ職人", classId: "hero", elementId: "flame", subElementId: "lovely", hp: 258, atk: 34, spd: 27, form: "humanoid", species: "cgpepperoni", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#ffffff", secondary: "#c0272d", accent: "#3a9a4a", s1: ["ペパロニのピザ", 164, "flame"], d1: "焼きたてピザで味方全体のHPを回復する。", s2: ["ペパロニの麺棒", 206, "metal"], d2: "麺棒で敵1体を近距離から叩く。20%の確率で相手をやけど状態にする。", ab: ["ペパロニの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGCLAUDIA_NAMES = ["クラウディア（おさるのジョージ）", "おさるのジョージのクラウディア", "くらうでぃあ（おさるのじょーじ）", "Claudia (Curious George)"];
export function cgclaudiaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優雅な貴婦人", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 246, atk: 35, spd: 31, form: "humanoid", species: "cgclaudia", skin: "#ffe0d0", hair: "#23232e", primary: "#7a3ab0", secondary: "#4a2a6a", accent: "#f06292", s1: ["クラウディアの微笑み", 212, "lovely"], d1: "優雅な微笑みで敵1体を遠距離から惑わせる。25%の確率で相手を幻状態にする。", s2: ["クラウディアの気品", 0, "psycho"], d2: "気品の圧で敵全体のこうげきを1段階低下させる。", ab: ["クラウディアの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGRANKIN_NAMES = ["ミセス・ランキン", "みせすらんきん", "ミセスランキン", "ミセス・ランキン（おさるのジョージ）", "おさるのジョージのミセス・ランキン", "Mrs. Renkins"];
export function cgrankinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "農場のおかみさん", classId: "hero", elementId: "leaf", subElementId: "earth", hp: 256, atk: 33, spd: 25, form: "humanoid", species: "cgrankin", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2a5ab0", secondary: "#c0272d", accent: "#f4c92f", s1: ["ランキンの畑野菜", 152, "leaf"], d1: "畑の野菜をばらまいて敵全体を遠距離から押し流す。", s2: ["ランキンの手当て", 168, "light"], d2: "農家のおかみさんの手当てで味方1体のHPを回復する。", ab: ["ランキンの絆", "味方全員が場にいる間、自分の与えるダメージが1.2倍になる。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const CGBLOOMSBERRY_NAMES = ["ミスター・ブルームズベリー", "みすたーぶるーむずべりー", "ミスターブルームズベリー", "ブルームズベリー", "ぶるーむずべりー", "Mr. Bloomsberry"];
export function cgbloomsberryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "博物館の館長", classId: "hero", elementId: "brave", subElementId: "earth", hp: 262, atk: 35, spd: 24, form: "humanoid", species: "cgbloomsberry", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["ブルームズベリーの号令", 0, "brave"], d1: "館長の号令で味方全体のこうげきを1段階アップさせる。", s2: ["ブルームズベリーの杖", 200, "earth"], d2: "館長の杖で敵1体を近距離から打ち倒す。", ab: ["ブルームズベリーの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。好奇心：HPが減るほど与えるダメージが上がる（最大30%）。"] });
}
export const BNBOKU_NAMES = ["ボク", "ぼく", "ボク（ぼくのなつやすみ）", "ぼくのなつやすみのボク", "ぼく（ぼくのなつやすみ）", "Boku (Boku no Natsuyasumi)"];
export function bnbokuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夏休みの少年", classId: "hero", elementId: "leaf", subElementId: "wind", hp: 246, atk: 34, spd: 38, form: "humanoid", species: "bnboku", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#2a5ab0", accent: "#f4c92f", s1: ["ボクの虫取り網", 198, "leaf"], d1: "虫取り網で敵1体を近距離から捕らえる。20%の確率で相手をすくみ状態にする。", s2: ["ボクの凧揚げ", 210, "wind"], d2: "凧を操って敵1体を遠距離から打ち倒す。", ab: ["ボクの身捌き", "25%の確率で攻撃を回避する。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNMOE_NAMES = ["萌", "もえ", "萌（ぼくのなつやすみ）", "ぼくのなつやすみの萌", "Moe (Boku no Natsuyasumi)"];
export function bnmoeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "夏のいとこのお姉さん", classId: "priest", elementId: "lovely", subElementId: "light", hp: 250, atk: 32, spd: 33, form: "humanoid", species: "bnmoe", skin: "#ffe0d0", hair: "#23232e", primary: "#f4c92f", secondary: "#ffffff", accent: "#f06292", s1: ["萌の手当て", 170, "light"], d1: "優しい手当てで味方1体のHPを回復する。", s2: ["萌の夏の微笑み", 154, "lovely"], d2: "夏の微笑みで敵全体を遠距離から惑わせる。20%の確率で相手を興奮状態にする。", ab: ["萌の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNSHIRABE_NAMES = ["詩", "しらべ", "詩（ぼくのなつやすみ）", "ぼくのなつやすみの詩", "Shirabe"];
export function bnshirabeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "朝顔の少女", classId: "hero", elementId: "leaf", subElementId: "lovely", hp: 240, atk: 31, spd: 36, form: "humanoid", species: "bnshirabe", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#f06292", secondary: "#ffffff", accent: "#7a4fd0", s1: ["詩の朝顔の歌", 148, "leaf"], d1: "朝顔の歌で敵全体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", s2: ["詩の花束", 186, "lovely"], d2: "花束を振り回して敵1体を近距離から押し倒す。", ab: ["詩の悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNOJI_NAMES = ["おじちゃん", "おじちゃん（ぼくのなつやすみ）", "ぼくのなつやすみのおじちゃん"];
export function bnojiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "陶芸のおじちゃん", classId: "hero", elementId: "earth", subElementId: "battle", hp: 268, atk: 38, spd: 26, form: "humanoid", species: "bnoji", skin: "#f2c79b", hair: "#23232e", primary: "#2a5ab0", secondary: "#5a3a2a", accent: "#e8862a", s1: ["おじちゃんの陶芸", 224, "earth"], d1: "陶芸の腕前で敵1体を近距離から打ち倒す。", s2: ["おじちゃんのろくろ", 0, "earth"], d2: "ろくろの圧で敵1体のすばやさを1段階低下させる。", ab: ["おじちゃんの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNOBA_NAMES = ["おばちゃん", "おばちゃん（ぼくのなつやすみ）", "ぼくのなつやすみのおばちゃん"];
export function bnobaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "スイカのおばちゃん", classId: "priest", elementId: "light", subElementId: "lovely", hp: 260, atk: 33, spd: 27, form: "humanoid", species: "bnoba", skin: "#ffe0d0", hair: "#3a3a4a", primary: "#7fd4e8", secondary: "#f06292", accent: "#3a9a4a", s1: ["おばちゃんのスイカ分け", 166, "light"], d1: "冷たいスイカで味方全体のHPを回復する。", s2: ["おばちゃんの拳", 192, "normal"], d2: "おばちゃんの拳で敵1体を近距離から打ち倒す。", ab: ["おばちゃんの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BNGUTS_NAMES = ["ガッツ", "がっつ", "ガッツ（ぼくのなつやすみ）", "ぼくのなつやすみのガッツ", "Guts (Boku no Natsuyasumi)"];
export function bngutsCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カブトムシの少年", classId: "hero", elementId: "leaf", subElementId: "battle", hp: 254, atk: 37, spd: 39, form: "humanoid", species: "bnguts", skin: "#f2c79b", hair: "#23232e", primary: "#2e7d32", secondary: "#f4c92f", accent: "#6b4a2a", s1: ["ガッツのカブトムシ相撲", 228, "leaf"], d1: "カブトムシ相撲の勢いで敵1体を近距離から押し倒す。", s2: ["ガッツの虫かご投げ", 196, "battle"], d2: "虫かごを投げて敵1体を遠距離から打ち倒す。20%の確率で相手を麻痺状態にする。", ab: ["ガッツの執念", "ダメージを受けるたび、こうげきが1段階アップする。夏休みの思い出：HPが80%以上の間、与えるダメージが15%上がる。"] });
}
export const BATCH46_CARDS: [string[], (name: string) => GeneratedCard][] = [[CGSTEVE_NAMES, cgsteveCard], [CGBETSY_NAMES, cgbetsyCard], [CGBILL_NAMES, cgbillCard], [CGHUNDLEY_NAMES, cghundleyCard], [CGMARGARET_NAMES, cgmargaretCard], [CGJUNIOR_NAMES, cgjuniorCard], [CGLARRY_NAMES, cglarryCard], [CGALLIE_NAMES, cgallieCard], [CGCHARKIE_NAMES, cgcharkieCard], [CGFLAMES_NAMES, cgflamesCard], [CGPEPPERONI_NAMES, cgpepperoniCard], [CGCLAUDIA_NAMES, cgclaudiaCard], [CGRANKIN_NAMES, cgrankinCard], [CGBLOOMSBERRY_NAMES, cgbloomsberryCard], [BNBOKU_NAMES, bnbokuCard], [BNMOE_NAMES, bnmoeCard], [BNSHIRABE_NAMES, bnshirabeCard], [BNOJI_NAMES, bnojiCard], [BNOBA_NAMES, bnobaCard], [BNGUTS_NAMES, bngutsCard]];
export function batch46Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH46_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
