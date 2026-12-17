// @ts-nocheck
// バッチ49: 僕ヤバ残り13枚＋白猫プロジェクト先頭7枚
// カードデータ（作品別ファイル。旧 generate.ts L15054-L15149）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ49: 僕ヤバ残り13枚＋白猫プロジェクト先頭7枚 ----
// ふりがな・フリガナ・中黒なしでも召喚可。アイリス／カイル／
// エレノアは裸名が他作品と衝突するため作品名つきが正式名で、
// collisions.ts に候補登録。各キャラ画像を1人ずつ調べ、生成
// ドット絵18枚（背景あり・顔可視）を sprite.tsx FULL_CARD_ART
// に所有（安堂カンナ・市川香菜は絵未生成）。僕ヤバ「図書室の
// 距離」（バッチ48と共通）、白猫「ルーン共鳴」（HP半分以上で
// 与ダメージ+12%、battle.tsx snRuneMult）。
export const BYCHIHIRON_NAMES = ["小林ちひろ", "こばやしちひろ", "コバヤシチヒロ", "小林ちひろ（僕の心のヤバイやつ）", "ちぃ", "ばやしこ", "Chihiro Kobayashi"];
export function bychihiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山田の親友・ちぃ", classId: "priest", elementId: "lovely", subElementId: "light", hp: 250, atk: 33, spd: 34, form: "humanoid", species: "bychihiro", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f6e3c0", secondary: "#2a4d9b", accent: "#d92b3a", s1: ["ちぃの手当て", 168, "light"], d1: "しっかり者の手当てで味方1体のHPを回復する。", s2: ["ちぃのツッコミ", 196, "lovely"], d2: "的確なツッコミで敵1体を遠距離から惑わせる。20%の確率で相手を混乱状態にする。", ab: ["ちぃの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYMOEKO_NAMES = ["関根萌子", "せきねもえこ", "セキネモエコ", "関根萌子（僕の心のヤバイやつ）", "Moeko Sekine"];
export function bymoekoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゆるふわギャル", classId: "hero", elementId: "lovely", subElementId: "psycho", hp: 248, atk: 35, spd: 37, form: "humanoid", species: "bymoeko", skin: "#ffe0d0", hair: "#c98a4a", primary: "#f6e3c0", secondary: "#2a4d9b", accent: "#f06292", s1: ["萌のきゃるん", 210, "lovely"], d1: "きゃるんとした笑顔で敵1体を遠距離から惑わせる。25%の確率で相手を興奮状態にする。", s2: ["萌のオタク知識", 0, "psycho"], d2: "兄仕込みのオタク知識で敵1体のこうげきを1段階低下させる。", ab: ["萌の悪戯", "攻撃が命中したとき、25%の確率で相手を興奮状態にする。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYSERINA_NAMES = ["吉田芹那", "よしだせりな", "ヨシダセリナ", "吉田芹那（僕の心のヤバイやつ）", "Serina Yoshida"];
export function byserinaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "姉御肌のにゃあ", classId: "hero", elementId: "battle", subElementId: "flame", hp: 262, atk: 37, spd: 33, form: "humanoid", species: "byserina", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#f6e3c0", secondary: "#2a4d9b", accent: "#e8862a", s1: ["芹那のバスケ叩きつけ", 224, "battle"], d1: "バスケットボールを叩きつけて敵1体を近距離から威圧する。", s2: ["芹那の啖呵", 154, "flame"], d2: "姉御肌の啖呵で敵全体を遠距離から怯えさせる。20%の確率で相手を恐怖状態にする。", ab: ["芹那の執念", "ダメージを受けるたび、こうげきが1段階アップする。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYADACHI_NAMES = ["足立翔", "あだちしょう", "アダチショウ", "足立翔（僕の心のヤバイやつ）", "Sho Adachi"];
export function byadachiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "やんちゃな茶髪", classId: "hero", elementId: "wind", subElementId: "faker", hp: 252, atk: 36, spd: 38, form: "humanoid", species: "byadachi", skin: "#ffe0d0", hair: "#8a5a2a", primary: "#ffffff", secondary: "#2a4d9b", accent: "#38bdf8", s1: ["足立の悪ふざけ", 208, "faker"], d1: "悪ふざけで敵1体を近距離から翻弄する。20%の確率で相手を混乱状態にする。", s2: ["足立の猥談", 148, "wind"], d2: "猥談の嵐で敵全体を遠距離から動揺させる。", ab: ["足立の身捌き", "25%の確率で攻撃を回避する。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYKANZAKI_NAMES = ["神崎健太", "かんざきけんた", "カンザキケンタ", "神崎健太（僕の心のヤバイやつ）", "Kenta Kanzaki"];
export function bykanzakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "穏やかなクラスメイト", classId: "hero", elementId: "brave", subElementId: "wind", hp: 258, atk: 34, spd: 32, form: "humanoid", species: "bykanzaki", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#2a4d9b", accent: "#7fd4e8", s1: ["神崎のパス", 202, "wind"], d1: "正確なパスで敵1体を遠距離から打ち倒す。", s2: ["神崎の見守り", 0, "brave"], d2: "穏やかな見守りで味方全体のこうげきを1段階アップさせる。", ab: ["神崎の絆", "味方全員が立っている間、こうげきが1.2倍になる。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYOTA_NAMES = ["太田力", "おおたちから", "オオタチカラ", "太田力（僕の心のヤバイやつ）", "Chikara Ota"];
export function byotaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "力持ちのクラスメイト", classId: "hero", elementId: "earth", subElementId: "battle", hp: 270, atk: 37, spd: 26, form: "humanoid", species: "byota", skin: "#ffe0d0", hair: "#101018", primary: "#ffffff", secondary: "#2a4d9b", accent: "#e8862a", s1: ["太田の力仕事", 228, "earth"], d1: "力仕事の勢いで敵1体を近距離から押し倒す。", s2: ["太田の地団駄", 150, "earth"], d2: "地団駄の振動で敵全体を遠距離から揺らす。20%の確率で相手を麻痺状態にする。", ab: ["太田の巨躯", "ぼうぎょが上がって受けるダメージが20%減る。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYHARA_NAMES = ["原穂乃香", "はらほのか", "ハラホノカ", "原穂乃香（僕の心のヤバイやつ）", "Honoka Hara"];
export function byharaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "優しいクラスメイト", classId: "priest", elementId: "light", subElementId: "lovely", hp: 254, atk: 33, spd: 30, form: "humanoid", species: "byhara", skin: "#ffe8e0", hair: "#3a2a1a", primary: "#f6e3c0", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["穂乃香の手当て", 172, "light"], d1: "優しい手当てで味方1体のHPを回復する。", s2: ["穂乃香の微笑み", 196, "lovely"], d2: "柔らかな微笑みで敵1体を遠距離から惑わせる。20%の確率で相手を幻状態にする。", ab: ["穂乃香の癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYNANJO_NAMES = ["南条ハルヤ", "なんじょうはるや", "ナンジョウハルヤ", "南条ハルヤ（僕の心のヤバイやつ）", "Haruya Nanjo"];
export function bynanjoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バスケ部の先輩", classId: "hero", elementId: "brave", subElementId: "wind", hp: 266, atk: 38, spd: 36, form: "humanoid", species: "bynanjo", skin: "#ffe0d0", hair: "#5a4a3a", primary: "#ffffff", secondary: "#c0272d", accent: "#e8862a", s1: ["南条のダンク", 232, "battle"], d1: "豪快なダンクで敵1体を近距離から叩き込む。", s2: ["南条の3ポイント", 206, "wind"], d2: "3ポイントシュートで敵1体を遠距離から射抜く。", ab: ["南条の先手", "常に先手で攻撃する。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYANDO_NAMES = ["安堂カンナ", "あんどうかんな", "アンドウカンナ", "安堂カンナ（僕の心のヤバイやつ）", "Kanna Ando"];
export function byandoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "山田のマネージャー", classId: "mage", elementId: "faker", subElementId: "psycho", hp: 256, atk: 35, spd: 34, form: "humanoid", species: "byando", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#ffffff", accent: "#f06292", s1: ["安堂のスケジュール管理", 0, "psycho"], d1: "完璧なスケジュール管理で敵全体のすばやさを1段階低下させる。", s2: ["安堂の交渉術", 204, "faker"], d2: "巧みな交渉術で敵1体を遠距離から翻弄する。20%の確率で相手を混乱状態にする。", ab: ["安堂の威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYKANA_NAMES = ["市川香菜", "いちかわかな", "イチカワカナ", "市川香菜（僕の心のヤバイやつ）", "Kana Ichikawa"];
export function bykanaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バンドのボーカル", classId: "mage", elementId: "thunder", subElementId: "lovely", hp: 260, atk: 37, spd: 35, form: "humanoid", species: "bykana", skin: "#ffe8e0", hair: "#101018", primary: "#23232e", secondary: "#7a4fd0", accent: "#f4c92f", s1: ["香菜のライブシャウト", 226, "thunder"], d1: "ライブのシャウトで敵1体を遠距離から震わせる。20%の確率で相手を麻痺状態にする。", s2: ["香菜の新曲", 156, "lovely"], d2: "新曲の歌声で敵全体を遠距離から魅了する。25%の確率で相手を興奮状態にする。", ab: ["香菜の急所", "クリティカル率が30%になる。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYYAMAMAMA_NAMES = ["山田の母", "やまだのはは", "山田さなえ", "やまださなえ", "ヤマダサナエ", "山田の母（僕の心のヤバイやつ）", "Sanae Yamada"];
export function byyamamamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "杏奈のお母さん", classId: "priest", elementId: "light", subElementId: "lovely", hp: 262, atk: 33, spd: 28, form: "humanoid", species: "byyamamama", skin: "#ffe0d0", hair: "#1a2340", primary: "#f6e3c0", secondary: "#ffffff", accent: "#f06292", s1: ["さなえの手料理", 166, "light"], d1: "温かい手料理で味方全体のHPを回復する。", s2: ["さなえのお小言", 0, "psycho"], d2: "お母さんのお小言で敵全体のこうげきを1段階低下させる。", ab: ["さなえの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYYAMAPAPA_NAMES = ["山田の父", "やまだのちち", "山田の父（僕の心のヤバイやつ）", "Anna Yamada's Father"];
export function byyamapapaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "大柄で怖い見た目の父", classId: "hero", elementId: "dark", subElementId: "battle", hp: 278, atk: 39, spd: 27, form: "humanoid", species: "byyamapapa", skin: "#f2c79b", hair: "#101018", primary: "#23232e", secondary: "#3a3a4a", accent: "#38bdf8", s1: ["父の威圧感", 234, "dark"], d1: "大柄な体格の威圧感で敵1体を近距離から怯えさせる。20%の確率で相手を恐怖状態にする。", s2: ["父のゲーム対戦", 198, "battle"], d2: "ゲーム対戦の腕前で敵1体を遠距離から翻弄する。", ab: ["父の根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const BYTENCHO_NAMES = ["職業体験先の店長", "しょくぎょうたいけんさきのてんちょう", "ショクギョウタイケンサキノテンチョウ", "職業体験先の店長（僕の心のヤバイやつ）"];
export function bytenchoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "職業体験先の店長", classId: "hero", elementId: "earth", subElementId: "light", hp: 258, atk: 34, spd: 29, form: "humanoid", species: "bytencho", skin: "#ffe0d0", hair: "#3a2a1a", primary: "#2e7d32", secondary: "#ffffff", accent: "#f4c92f", s1: ["店長の品出し", 200, "earth"], d1: "手際よい品出しで敵1体を近距離から押し倒す。", s2: ["店長の接客指導", 0, "light"], d2: "丁寧な接客指導で味方全体のこうげきを1段階アップさせる。", ab: ["店長の絆", "味方全員が立っている間、こうげきが1.2倍になる。図書室の距離：ダメージを受けている間、与えるダメージが15%上がる。"] });
}
export const SNIRIS_NAMES = ["アイリス（白猫プロジェクト）", "白猫プロジェクトのアイリス", "しろねこぷろじぇくとのあいりす", "Iris (Shironeko Project)"];
export function snirisCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白の巫女・光の王", classId: "priest", elementId: "light", subElementId: "lovely", hp: 268, atk: 38, spd: 34, form: "humanoid", species: "sniris", skin: "#ffe8e0", hair: "#7cc7ff", primary: "#ffffff", secondary: "#38bdf8", accent: "#f4c92f", s1: ["カリダ・ルークス", 240, "light"], d1: "光の王の呪文で敵1体を遠距離から射抜く。", s2: ["光の王の翼", 168, "light"], d2: "光の翼を広げて敵全体を遠距離から包む。20%の確率で相手を幻状態にする。", ab: ["アイリスの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNCATRA_NAMES = ["キャトラ", "きゃとら", "キャトラ（白猫プロジェクト）", "白猫プロジェクトのキャトラ", "Catra (Shironeko Project)"];
export function sncatraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "しゃべる白猫", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 244, atk: 34, spd: 40, form: "beast", species: "sncatra", skin: "#ffffff", hair: "#ffffff", primary: "#ffffff", secondary: "#38bdf8", accent: "#f06292", s1: ["キャトラの引っかき", 206, "wind"], d1: "鋭い爪で敵1体を近距離から引っかく。", s2: ["キャトラの号令", 0, "lovely"], d2: "元気な号令で味方全体のこうげきを1段階アップさせる。", ab: ["キャトラの悪戯", "攻撃が命中したとき、25%の確率で相手を混乱状態にする。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNKYLE_NAMES = ["カイル（白猫プロジェクト）", "白猫プロジェクトのカイル", "しろねこぷろじぇくとかいる", "カイル・ハイトランド", "Kyle (Shironeko Project)"];
export function snkyleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "冒険家の剣士", classId: "knight", elementId: "brave", subElementId: "wind", hp: 270, atk: 39, spd: 36, form: "humanoid", species: "snkyle", skin: "#ffe0d0", hair: "#e8c85a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["カイルの剣技", 238, "battle"], d1: "冒険家の剣技で敵1体を近距離から斬り裂く。", s2: ["カイルの疾風斬", 210, "wind"], d2: "疾風の斬撃で敵1体を遠距離から切り裂く。", ab: ["カイルの先手", "常に先手で攻撃する。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNFAIOS_NAMES = ["ファイオス", "ふぁいおす", "ファイオス（白猫プロジェクト）", "白猫プロジェクトのファイオス", "Faios"];
export function snfaiosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "銀髪の剣士", classId: "knight", elementId: "dark", subElementId: "metal", hp: 276, atk: 40, spd: 35, form: "humanoid", species: "snfaios", skin: "#ffe8e0", hair: "#e8ecf2", primary: "#23232e", secondary: "#5a5a72", accent: "#c0272d", s1: ["ファイオスの大剣", 244, "metal"], d1: "大剣の一撃で敵1体を近距離から叩き斬る。", s2: ["ファイオスの闇波", 162, "dark"], d2: "闇の波動で敵全体を遠距離から侵す。20%の確率で相手を封印状態にする。", ab: ["ファイオスの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNELEANOR_NAMES = ["エレノア（白猫プロジェクト）", "白猫プロジェクトのエレノア", "しろねこぷろじぇくとのえれのあ", "Eleanor (Shironeko Project)"];
export function sneleanorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "運命のルーンの少女", classId: "priest", elementId: "light", subElementId: "psycho", hp: 262, atk: 37, spd: 33, form: "humanoid", species: "sneleanor", skin: "#ffe8e0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#38bdf8", accent: "#7a4fd0", s1: ["運命のルーン", 232, "light"], d1: "運命のルーンの光で敵1体を遠距離から射抜く。20%の確率で相手を幻状態にする。", s2: ["エレノアの祈り", 170, "light"], d2: "真摯な祈りで味方1体のHPを回復する。", ab: ["エレノアの絆", "味方全員が立っている間、こうげきが1.2倍になる。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNYAMINOOU_NAMES = ["闇の王", "やみのおう", "ヤミノオウ", "闇の王（白猫プロジェクト）", "白猫プロジェクトの闇の王", "King of Darkness (Shironeko Project)"];
export function snyaminoouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "闇の王", classId: "monster", elementId: "dark", subElementId: "horror", hp: 290, atk: 40, spd: 28, form: "humanoid", species: "snyaminoou", skin: "#5a4a72", hair: "#101018", primary: "#101018", secondary: "#3a2a5a", accent: "#b39ddb", s1: ["闇の王の魔剣", 248, "dark"], d1: "闇の魔剣で敵1体を近距離から斬り裂く。20%の確率で相手を呪い状態にする。", s2: ["闇の奔流", 170, "dark"], d2: "闇の奔流で敵全体を遠距離から飲み込む。20%の確率で相手を恐怖状態にする。", ab: ["闇の王の吸収", "与えたダメージの25%分、自分のHPを回復する。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const SNSHIRO_NAMES = ["シロー", "しろー", "シロー（白猫プロジェクト）", "白猫プロジェクトのシロー", "Shiro (Shironeko Project)"];
export function snshiroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白猫の冒険者", classId: "hero", elementId: "wind", subElementId: "brave", hp: 264, atk: 37, spd: 38, form: "humanoid", species: "snshiro", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#38bdf8", accent: "#f4c92f", s1: ["シローの一閃", 230, "wind"], d1: "鋭い一閃で敵1体を近距離から斬り抜ける。", s2: ["シローの旋風", 158, "wind"], d2: "旋風を巻き起こして敵全体を遠距離から吹き飛ばす。", ab: ["シローの身捌き", "25%の確率で攻撃を回避する。ルーン共鳴：HPが半分以上の間、与えるダメージが12%上がる。"] });
}
export const BATCH49_CARDS: [string[], (name: string) => GeneratedCard][] = [[BYCHIHIRON_NAMES, bychihiroCard], [BYMOEKO_NAMES, bymoekoCard], [BYSERINA_NAMES, byserinaCard], [BYADACHI_NAMES, byadachiCard], [BYKANZAKI_NAMES, bykanzakiCard], [BYOTA_NAMES, byotaCard], [BYHARA_NAMES, byharaCard], [BYNANJO_NAMES, bynanjoCard], [BYANDO_NAMES, byandoCard], [BYKANA_NAMES, bykanaCard], [BYYAMAMAMA_NAMES, byyamamamaCard], [BYYAMAPAPA_NAMES, byyamapapaCard], [BYTENCHO_NAMES, bytenchoCard], [SNIRIS_NAMES, snirisCard], [SNCATRA_NAMES, sncatraCard], [SNKYLE_NAMES, snkyleCard], [SNFAIOS_NAMES, snfaiosCard], [SNELEANOR_NAMES, sneleanorCard], [SNYAMINOOU_NAMES, snyaminoouCard], [SNSHIRO_NAMES, snshiroCard]];
export function batch49Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH49_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
