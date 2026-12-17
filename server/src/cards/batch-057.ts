// @ts-nocheck
// バッチ57: SINoALICE残り6枚＋SEKIRO14枚
// カードデータ（作品別ファイル。旧 generate.ts L15821-L15917）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ57: SINoALICE残り6枚＋SEKIRO14枚 ----
// ふりがな・フリガナ・中黒なしでも召喚可。同名衝突する
// 勢は作品名つき正規名＋collisions.ts候補選択。
// 各キャラ画像を1人ずつ調べ、生成ドット絵19枚（背景あり・
// 顔可視、獅子猿だけ絵未生成）を sprite.tsx
// FULL_CARD_ART に所有。SINoALICE勢「ライブラリの衝動」、
// SEKIRO勢「忍びの覚悟」（どちらもHP半分以下で与ダメージ
// +12%、battle.tsx saLibraryMult / skShinobiMult）。
export const SAALADDIN_NAMES = ["アラジン（シノアリス）", "あらじん（しのありす）", "シノアリスのアラジン", "SINoALICEのアラジン", "Aladdin (SINoALICE)"];
export function saaladdinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "成金の若者", classId: "hero", elementId: "faker", subElementId: "metal", hp: 262, atk: 37, spd: 40, form: "humanoid", species: "saaladdin", skin: "#ffe0d0", hair: "#f6d94a", primary: "#2a7ad0", secondary: "#ffffff", accent: "#f4c92f", s1: ["アラジンの魔法のランプ", 240, "metal"], d1: "魔法のランプの魔神で敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["アラジンの金貨ばらまき", 180, "faker"], d2: "金貨をばらまいて敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["アラジンの急所", "成金の勘でクリティカル率が30%になる。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SASCHEHERAZADE_NAMES = ["シェヘラザード（シノアリス）", "しぇへらざーど（しのありす）", "シノアリスのシェヘラザード", "SINoALICEのシェヘラザード", "Scheherazade (SINoALICE)"];
export function sascheherazadeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "千夜一夜の語り手", classId: "mage", elementId: "lovely", subElementId: "psycho", hp: 256, atk: 36, spd: 36, form: "humanoid", species: "sascheherazade", skin: "#ffe0d0", hair: "#23232e", primary: "#7a4fd0", secondary: "#f49ac1", accent: "#f4c92f", s1: ["シェヘラザードの千夜物語", 186, "psycho"], d1: "千夜の物語で敵全体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", s2: ["シェヘラザードの夜明けの語り", 0, "lovely"], d2: "夜明けまでの語りで味方全体のこうげきを1段階アップさせる。", ab: ["シェヘラザードの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SARAOU_NAMES = ["ラオウ（シノアリス）", "らおう（しのありす）", "シノアリスのラオウ", "SINoALICEのラオウ", "Raou (SINoALICE)"];
export function saraouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "枯淡の少女", classId: "knight", elementId: "dark", subElementId: "earth", hp: 268, atk: 38, spd: 30, form: "humanoid", species: "saraou", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#5a5a72", secondary: "#ffffff", accent: "#d92b3a", s1: ["ラオウの薙刀", 242, "earth"], d1: "薙刀で敵1体を近距離から切り裂く。使用後は1ターン休む。", s2: ["ラオウの枯れ葉散らし", 178, "wind"], d2: "枯れ葉を散らして敵全体を遠距離から打つ。", ab: ["ラオウの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAYOKUBOU_NAMES = ["ヨクボウ", "よくぼう", "ヨクボウ（シノアリス）", "シノアリスのヨクボウ", "SINoALICEのヨクボウ", "Yokubou (SINoALICE)"];
export function sayokubouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "欲望の化身", classId: "mage", elementId: "dark", subElementId: "horror", hp: 260, atk: 38, spd: 39, form: "humanoid", species: "sayokubou", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#d92b3a", s1: ["ヨクボウの赤い糸", 236, "dark"], d1: "欲望の赤い糸で敵1体を遠距離から縛る。20%の確率で相手を封印状態にする。", s2: ["ヨクボウの渇望", 184, "horror"], d2: "渇望の波動で敵全体を遠距離から襲う。20%の確率で相手を混乱状態にする。", ab: ["ヨクボウの吸収", "与えたダメージの25%分、自分のHPを回復する。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAGISHIN_NAMES = ["ギシン", "ぎしん", "ギシン（シノアリス）", "シノアリスのギシン", "SINoALICEのギシン", "Gishin (SINoALICE)"];
export function sagishinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "疑心の人形", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 252, atk: 35, spd: 42, form: "humanoid", species: "sagishin", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#26355e", secondary: "#ffffff", accent: "#7cc7ff", s1: ["ギシンの操り糸", 230, "psycho"], d1: "操り糸で敵1体を遠距離から操る。20%の確率で相手を混乱状態にする。", s2: ["ギシンの煽り口上", 0, "faker"], d2: "煽り口上で敵全体のすばやさを1段階低下させる。", ab: ["ギシンの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SAANKI_NAMES = ["アンキ", "あんき", "アンキ（シノアリス）", "シノアリスのアンキ", "SINoALICEのアンキ", "Anki (SINoALICE)"];
export function saankiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗鬼の人形", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 254, atk: 36, spd: 44, form: "humanoid", species: "saanki", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#7a4fd0", accent: "#f4c92f", s1: ["アンキの操り糸", 232, "dark"], d1: "操り糸で敵1体を近距離から切り裂く。20%の確率で相手を恐怖状態にする。", s2: ["アンキの嘲笑", 0, "faker"], d2: "嘲笑で敵全体のこうげきを1段階低下させる。", ab: ["アンキの身捌き", "25%の確率で攻撃を回避する。ライブラリの衝動：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKWOLF_NAMES = ["狼（隻狼）", "おおかみ（せきろう）", "隻狼", "せきろう", "狼（SEKIRO）", "SEKIROの狼", "隻狼の狼", "Wolf (SEKIRO)", "Sekiro"];
export function skwolfCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "隻狼", classId: "hero", elementId: "battle", subElementId: "dark", hp: 264, atk: 39, spd: 46, form: "humanoid", species: "skwolf", skin: "#f2c79b", hair: "#23232e", primary: "#c96a2e", secondary: "#5a5a72", accent: "#d92b3a", s1: ["狼の忍殺", 246, "battle"], d1: "忍殺で敵1体を近距離から仕留める。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["狼の手裏剣", 186, "metal"], d2: "手裏剣を投げて敵全体を遠距離から打つ。", ab: ["狼の身捌き", "25%の確率で攻撃を回避する。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKKURO_NAMES = ["九郎", "くろう", "九郎（SEKIRO）", "SEKIROの九郎", "平田九郎", "ひらたくろう", "Kuro (SEKIRO)"];
export function skkuroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "竜胤の御子", classId: "priest", elementId: "light", subElementId: "lovely", hp: 250, atk: 34, spd: 34, form: "humanoid", species: "skkuro", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["九郎の不死斬り", 228, "light"], d1: "不死斬りで敵1体を近距離から切り裂く。20%の確率で相手を封印状態にする。", s2: ["九郎の竜胤の加護", 174, "light"], d2: "竜胤の加護で味方1体のHPを回復する。", ab: ["九郎の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKGENICHIRO_NAMES = ["葦名弦一郎", "あしなげんいちろう", "弦一郎", "げんいちろう", "葦名弦一郎（SEKIRO）", "SEKIROの葦名弦一郎", "Genichiro Ashina"];
export function skgenichiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "葦名の若き当主", classId: "knight", elementId: "thunder", subElementId: "battle", hp: 266, atk: 38, spd: 40, form: "humanoid", species: "skgenichiro", skin: "#f2c79b", hair: "#23232e", primary: "#26355e", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["弦一郎の巴流雷返し", 244, "thunder"], d1: "巴流雷返しで敵1体を遠距離から打つ。使用後は1ターン休む。20%の確率で相手を麻痺状態にする。", s2: ["弦一郎の浮舟", 182, "battle"], d2: "浮舟の連斬で敵全体を近距離から切り裂く。", ab: ["弦一郎の執念", "ダメージを受けるたび、こうげきが1段階アップする。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKISSHIN_NAMES = ["葦名一心", "あしないっしん", "一心", "いっしん", "葦名一心（SEKIRO）", "SEKIROの葦名一心", "剣聖一心", "Isshin Ashina"];
export function skisshinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "剣聖", classId: "knight", elementId: "battle", subElementId: "flame", hp: 270, atk: 40, spd: 38, form: "humanoid", species: "skisshin", skin: "#f2c79b", hair: "#e8e8f0", primary: "#23232e", secondary: "#5a5a72", accent: "#f07f2e", s1: ["一心の葦名十字", 248, "battle"], d1: "葦名十字で敵1体を近距離から切り裂く。使用後は1ターン休む。", s2: ["一心の炎上斬り", 188, "flame"], d2: "炎の剣気で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["一心の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKEMMA_NAMES = ["エマ（SEKIRO）", "えま（せきろう）", "SEKIROのエマ", "隻狼のエマ", "Emma (SEKIRO)"];
export function skemmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "医師", classId: "priest", elementId: "light", subElementId: "battle", hp: 256, atk: 35, spd: 38, form: "humanoid", species: "skemma", skin: "#ffe0d0", hair: "#23232e", primary: "#5e2a3a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["エマの葦名流", 232, "battle"], d1: "葦名流の剣で敵1体を近距離から切り裂く。", s2: ["エマの傷薬", 176, "light"], d2: "傷薬で味方1体のHPを回復する。", ab: ["エマの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKBUSSHI_NAMES = ["仏師", "ぶっし", "仏師（SEKIRO）", "SEKIROの仏師", "荒れ寺の仏師", "Sculptor (SEKIRO)"];
export function skbusshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怒りの仏師", classId: "knight", elementId: "earth", subElementId: "flame", hp: 272, atk: 39, spd: 26, form: "humanoid", species: "skbusshi", skin: "#c98a5a", hair: "#23232e", primary: "#6d4c41", secondary: "#23232e", accent: "#f07f2e", s1: ["仏師の怒り彫り", 242, "flame"], d1: "怒りの鑿で敵1体を近距離から彫り抜く。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["仏師の守り刀", 0, "earth"], d2: "守り刀の心構えで味方全体のこうげきを1段階アップさせる。", ab: ["仏師の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKFUKURO_NAMES = ["梟（SEKIRO）", "ふくろう（せきろう）", "SEKIROの梟", "隻狼の梟", "義父", "ぎふ", "Owl (SEKIRO)"];
export function skfukuroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "義父", classId: "assassin", elementId: "dark", subElementId: "flame", hp: 268, atk: 39, spd: 36, form: "humanoid", species: "skfukuro", skin: "#f2c79b", hair: "#e8e8f0", primary: "#23232e", secondary: "#5a5a72", accent: "#d92b3a", s1: ["梟の忍殺", 244, "dark"], d1: "忍殺で敵1体を近距離から仕留める。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["梟の火薬玉", 184, "flame"], d2: "火薬玉で敵全体を遠距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["梟の悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKOCHOU_NAMES = ["まぼろしお蝶", "まぼろしおちょう", "お蝶", "おちょう", "まぼろしお蝶（SEKIRO）", "SEKIROのまぼろしお蝶", "Lady Butterfly"];
export function skochouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "まぼろしの老婆", classId: "assassin", elementId: "psycho", subElementId: "dark", hp: 258, atk: 37, spd: 43, form: "humanoid", species: "skochou", skin: "#ffe0d0", hair: "#e8e8f0", primary: "#2e5a3a", secondary: "#7a4fd0", accent: "#f49ac1", s1: ["お蝶のクナイ", 234, "metal"], d1: "クナイを投げて敵1体を遠距離から打つ。", s2: ["お蝶のまぼろし蝶", 186, "psycho"], d2: "まぼろしの蝶で敵全体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", ab: ["お蝶の身捌き", "25%の確率で攻撃を回避する。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKSHISHI_NAMES = ["獅子猿", "ししざる", "獅子猿（SEKIRO）", "SEKIROの獅子猿", "Guardian Ape"];
export function skshishiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "谷底の守り猿", classId: "monster", elementId: "earth", subElementId: "battle", hp: 274, atk: 40, spd: 32, form: "beast", species: "skshishi", skin: "#e8e2d0", hair: "#ffffff", primary: "#e8e2d0", secondary: "#5a5a72", accent: "#d92b3a", s1: ["獅子猿の雄叫び", 0, "battle"], d1: "雄叫びで敵全体のこうげきを1段階低下させる。", s2: ["獅子猿の不死斬り", 246, "battle"], d2: "首の不死斬りで敵1体を近距離から切り裂く。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", ab: ["獅子猿の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKHAKAISHOU_NAMES = ["破戒僧（SEKIRO）", "はかいそう（せきろう）", "SEKIROの破戒僧", "隻狼の破戒僧", "Corrupted Monk"];
export function skhakaishouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "淤加美の破戒僧", classId: "knight", elementId: "water", subElementId: "dark", hp: 266, atk: 38, spd: 34, form: "humanoid", species: "skhakaishou", skin: "#d8e8e0", hair: "#23232e", primary: "#2e5a5a", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["破戒僧の薙刀", 240, "water"], d1: "薙刀で敵1体を近距離から切り裂く。", s2: ["破戒僧の幻影", 182, "dark"], d2: "幻影で敵全体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", ab: ["破戒僧の吸収", "与えたダメージの25%分、自分のHPを回復する。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKSANZARU_NAMES = ["見る猿・聞く猿・言う猿", "みるさる・きくさる・いうさる", "見る猿聞く猿言う猿", "みるさるきくさるいうさる", "三猿", "さんざる", "見る猿・聞く猿・言う猿（SEKIRO）", "SEKIROの見る猿・聞く猿・言う猿", "Folding Screen Monkeys"];
export function sksanzaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "仙峯寺の三猿", classId: "mage", elementId: "psycho", subElementId: "wind", hp: 252, atk: 34, spd: 45, form: "beast", species: "sksanzaru", skin: "#f2c79b", hair: "#6d4c41", primary: "#d92b3a", secondary: "#2a7ad0", accent: "#3ecf5a", s1: ["三猿の屏風隠れ", 0, "psycho"], d1: "屏風隠れで敵全体のすばやさを1段階低下させる。", s2: ["三猿の悪戯", 180, "wind"], d2: "三猿の悪戯で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["三猿の絆", "味方全員が立っている間、こうげきが1.2倍になる。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKMIYA_NAMES = ["宮の破戒僧", "みやのはかいそう", "宮の破戒僧（SEKIRO）", "SEKIROの宮の破戒僧", "True Corrupted Monk"];
export function skmiyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "源の宮の破戒僧", classId: "knight", elementId: "water", subElementId: "psycho", hp: 270, atk: 39, spd: 35, form: "humanoid", species: "skmiya", skin: "#d8e8e0", hair: "#23232e", primary: "#26355e", secondary: "#7cc7ff", accent: "#f49ac1", s1: ["宮の破戒僧の薙刀", 246, "water"], d1: "薙刀で敵1体を近距離から切り裂く。使用後は1ターン休む。", s2: ["宮の破戒僧の分身", 186, "psycho"], d2: "分身で敵全体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", ab: ["宮の破戒僧の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKSAKURA_NAMES = ["桜竜", "さくらりゅう", "桜竜（SEKIRO）", "SEKIROの桜竜", "Divine Dragon"];
export function sksakuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "源の桜竜", classId: "monster", elementId: "dragon", subElementId: "light", hp: 272, atk: 39, spd: 30, form: "serpent", species: "sksakura", skin: "#f6e3ec", hair: "#f49ac1", primary: "#f6e3ec", secondary: "#3ecf5a", accent: "#f49ac1", s1: ["桜竜の七支刀", 248, "dragon"], d1: "七支刀で敵1体を近距離から切り裂く。使用後は1ターン休む。", s2: ["桜竜の桜吹雪", 188, "wind"], d2: "桜吹雪で敵全体を遠距離から打つ。", ab: ["桜竜の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const SKGYOUBU_NAMES = ["鬼形部", "おにぎょうぶ", "鬼形部（SEKIRO）", "SEKIROの鬼形部", "鬼庭形部雅孝", "Gyoubu Oniwa"];
export function skgyoubuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "葦名の鬼形部", classId: "knight", elementId: "battle", subElementId: "earth", hp: 270, atk: 39, spd: 33, form: "humanoid", species: "skgyoubu", skin: "#f2c79b", hair: "#23232e", primary: "#5a3a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["鬼形部の大槍", 244, "battle"], d1: "大槍で敵1体を近距離から突く。使用後は1ターン休む。20%の確率で相手を恐怖状態にする。", s2: ["鬼形部の鬼馬突撃", 186, "earth"], d2: "鬼馬の突撃で敵全体を近距離から踏み荒らす。", ab: ["鬼形部の応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。忍びの覚悟：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const BATCH57_CARDS: [string[], (name: string) => GeneratedCard][] = [[SAALADDIN_NAMES, saaladdinCard], [SASCHEHERAZADE_NAMES, sascheherazadeCard], [SARAOU_NAMES, saraouCard], [SAYOKUBOU_NAMES, sayokubouCard], [SAGISHIN_NAMES, sagishinCard], [SAANKI_NAMES, saankiCard], [SKWOLF_NAMES, skwolfCard], [SKKURO_NAMES, skkuroCard], [SKGENICHIRO_NAMES, skgenichiroCard], [SKISSHIN_NAMES, skisshinCard], [SKEMMA_NAMES, skemmaCard], [SKBUSSHI_NAMES, skbusshiCard], [SKFUKURO_NAMES, skfukuroCard], [SKOCHOU_NAMES, skochouCard], [SKSHISHI_NAMES, skshishiCard], [SKHAKAISHOU_NAMES, skhakaishouCard], [SKSANZARU_NAMES, sksanzaruCard], [SKMIYA_NAMES, skmiyaCard], [SKSAKURA_NAMES, sksakuraCard], [SKGYOUBU_NAMES, skgyoubuCard]];
export function batch57Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH57_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
