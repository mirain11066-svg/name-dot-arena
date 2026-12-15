// @ts-nocheck
// クレヨンしんちゃん残り + ポケモン + 有名配信者 batch
// カードデータ（作品別ファイル。旧 generate.ts L11014-L11139）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";
import { KR556_NAMES, KRDARKKERORO_NAMES, KRGARURU_NAMES, KRKOYUKI_NAMES, KRMOIS_NAMES,
  KRMOMOKA_NAMES, KRPAUL_NAMES, KRPURURU_NAMES, KRRABBY_NAMES, KRSABURO_NAMES, KRVIPER_NAMES,
  KRZORURU_NAMES, SCBOCHAN_NAMES, SCHIMAWARI_NAMES, SCHIROSHI_NAMES, SCKAZAMA_NAMES, SCMASAO_NAMES,
  SCMISAE_NAMES, SCNENE_NAMES, SCSHIRO_NAMES, kr556Card, krDarkKeroroCard, krGaruruCard,
  krKoyukiCard, krMoisCard, krMomokaCard, krPaulCard, krPururuCard, krRabbyCard, krSaburoCard,
  krViperCard, krZoruruCard, scBochanCard, scHimawariCard, scHiroshiCard, scKazamaCard,
  scMasaoCard, scMisaeCard, scNeneCard, scShiroCard } from "./keroro-shinchan";

// クレヨンしんちゃん残り + ポケモン + 有名配信者 batch
// (auto queue batch 11, 2026-12-11): アクション仮面 /
// ぶりぶりざえもん / 酢乙女あい / 黒磯 / よしなが先生 /
// まつざか先生 / 園長先生 / 上尾先生 / 野原銀の介 /
// 野原つる / ふかづめ竜子 / ベベノム / アーゴヨン /
// HIKAKIN / はじめしゃちょー / ヒカル（YouTuber） /
// 東海オンエア / フィッシャーズ / すしらーめん《りく》 /
// ラファエル（YouTuber）. ポワルンは追加済みのため無視し
// ラファエルを繰り上げ。裸の「ヒカル」は進藤ヒカル、
// 「ラファエル」はモンストと衝突するため作品名付き
// カード名 + collisions.ts 候補選択に登録。Fixed SP cards
// with generated full-card dot art (species sc* / poipole /
// naganadel / yt* in sprite.tsx FULL_CARD_ART; ヒカルだけ
// 絵が未生成); HP pinned exact in FINAL_HP_PIN. Battle
// riders live in battle.tsx ogomOnHit + STATUS_ON_HIT;
// ranged / all-target marks and cooldowns live in game.ts.
export const SCACTION_NAMES = ["アクション仮面", "あくしょんかめん", "アクションカメン", "Action Mask"];
export function scActionCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義のヒーロー", classId: "hero", elementId: "brave", subElementId: "battle", hp: 560, atk: 40, spd: 38, form: "humanoid", species: "scaction", skin: "#ffe0d0", hair: "#26355e", primary: "#2e8a5a", secondary: "#26355e", accent: "#d92b3a", s1: ["アクションパンチ", 245, "battle"], d1: "正義の拳で敵1体を近距離から殴り飛ばす。30%の確率で相手をすくみ状態にする。", s2: ["アクションビーム", 165, "light"], d2: "額のビームで敵全体を遠距離から照射する。20%の確率で相手を恐怖状態にする。", ab: ["正義の心", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const SCBURIBURI_NAMES = ["ぶりぶりざえもん", "ブリブリザエモン", "ぶりぶり", "Buriburizaemon"];
export function scBuriburiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "自由な豚侍", classId: "hero", elementId: "faker", subElementId: "battle", hp: 485, atk: 34, spd: 36, form: "beast", species: "scburiburi", skin: "#f2a0b5", hair: "#f2a0b5", primary: "#7a5af5", secondary: "#ffffff", accent: "#d8b25a", s1: ["ぶりぶり剣術", 225, "battle"], d1: "豚侍の剣術で敵1体を近距離から斬りつける。25%の確率で相手をすくみ状態にする。", s2: ["ぶりぶりの屁", 150, "creepy"], d2: "強烈な屁で敵全体を遠距離から混乱させる。30%の確率で相手を混乱状態にする。", ab: ["自由奔放", "攻撃を受けたとき、20%の確率で攻撃した相手を混乱状態にする。"] });
}
export const SCAI_NAMES = ["酢乙女あい", "すおとめあい", "スオトメアイ", "あいちゃん", "Ai Suotome"];
export function scAiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "酢乙女家のお嬢様", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 460, atk: 29, spd: 35, form: "humanoid", species: "scai", skin: "#ffe0d0", hair: "#8a5a34", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["あいちゃんの薔薇", 195, "lovely"], d1: "薔薇の香りで敵1体を遠距離からときめかせる。35%の確率で相手を興奮状態にする。", s2: ["お嬢様の差し入れ", 150, "lovely"], d2: "お嬢様の豪華な差し入れで味方全体のHPを回復する。", ab: ["しんのすけ大好き", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const SCKUROISO_NAMES = ["黒磯", "くろいそ", "クロイソ", "Kuroiso"];
export function scKuroisoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "あいちゃんのボディガード", classId: "hero", elementId: "battle", subElementId: "metal", hp: 540, atk: 38, spd: 34, form: "humanoid", species: "sckuroiso", skin: "#f2c79b", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#7fb8e8", s1: ["黒磯の護衛術", 240, "battle"], d1: "ボディガードの護衛術で敵1体を近距離から制圧する。25%の確率で相手のすばやさが1段階低下する。", s2: ["黒磯の威圧射撃", 160, "metal"], d2: "威圧射撃で敵全体を遠距離から牽制する。25%の確率で相手を恐怖状態にする。", ab: ["ボディガードの忠誠", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const SCYOSHINAGA_NAMES = ["よしなが先生", "吉永みどり", "よしながみどり", "ヨシナガセンセイ", "吉永先生", "よしなが", "Midori Yoshinaga"];
export function scYoshinagaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ひまわり組の先生", classId: "priest", elementId: "lovely", subElementId: "light", hp: 480, atk: 28, spd: 33, form: "humanoid", species: "scyoshinaga", skin: "#ffe0d0", hair: "#8a5a34", primary: "#7fae5a", secondary: "#ffffff", accent: "#f4c92f", s1: ["よしなが先生の笑顔", 150, "lovely"], d1: "優しい笑顔で味方全体のHPを回復する。", s2: ["よしなが先生の説教", 190, "light"], d2: "先生の説教で敵1体を遠距離から封じ込める。25%の確率で相手を封印状態にする。", ab: ["優しい担任", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const SCMATSUZAKA_NAMES = ["まつざか先生", "松坂梅", "まつざかうめ", "マツザカセンセイ", "松坂先生", "Ume Matsuzaka"];
export function scMatsuzakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ばら組の先生", classId: "hero", elementId: "faker", subElementId: "lovely", hp: 490, atk: 32, spd: 35, form: "humanoid", species: "scmatsuzaka", skin: "#ffe0d0", hair: "#1a4a4a", primary: "#7a5af5", secondary: "#ffffff", accent: "#d92b3a", s1: ["まつざか先生のプライド", 215, "faker"], d1: "高いプライドの圧で敵1体を近距離から圧倒する。30%の確率で相手を恐怖状態にする。", s2: ["まつざか先生の婚活", 155, "lovely"], d2: "婚活の熱意で敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["見栄っ張り", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const SCENCHO_NAMES = ["園長先生", "高倉文太", "たかくらぶんた", "エンチョウセンセイ", "組長先生", "くみちょうせんせい", "Bunta Takakura"];
export function scEnchoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "強面の園長", classId: "hero", elementId: "horror", subElementId: "brave", hp: 565, atk: 39, spd: 27, form: "humanoid", species: "scencho", skin: "#c98a5a", hair: "#1a1a22", primary: "#f4c92f", secondary: "#26355e", accent: "#23232e", s1: ["組長の威圧", 250, "horror"], d1: "組長級の威圧で敵1体を近距離から震え上がらせる。35%の確率で相手を恐怖状態にする。", s2: ["園長先生の涙", 0, "brave"], d2: "優しい園長先生の涙で味方全体のこうげきを1段階アップさせる。", ab: ["優しい組長", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const SCAGEO_NAMES = ["上尾先生", "上尾ますみ", "あげおますみ", "アゲオセンセイ", "Masumi Ageo"];
export function scAgeoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "さくら組の先生", classId: "mage", elementId: "psycho", subElementId: "normal", hp: 465, atk: 30, spd: 34, form: "humanoid", species: "scageo", skin: "#ffe0d0", hair: "#a85a34", primary: "#7fb8e8", secondary: "#ffffff", accent: "#f4c92f", s1: ["上尾先生の二重人格", 220, "psycho"], d1: "眼鏡を外したもう一人の人格で敵1体を近距離から翻弄する。30%の確率で相手を混乱状態にする。", s2: ["上尾先生の応援", 150, "normal"], d2: "一生懸命な応援で味方1人のHPを回復する。", ab: ["妄想少女", "攻撃を受けたとき、20%の確率で攻撃した相手を幻状態にする。"] });
}
export const SCGINNOSUKE_NAMES = ["野原銀の介", "のはらぎんのすけ", "ノハラギンノスケ", "銀の介", "ぎんのすけ", "Ginnosuke Nohara"];
export function scGinnosukeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "秋田のじいちゃん", classId: "hero", elementId: "normal", subElementId: "faker", hp: 500, atk: 33, spd: 29, form: "humanoid", species: "scginnosuke", skin: "#f2c79b", hair: "#c8ccd8", primary: "#f4c92f", secondary: "#8a6a4a", accent: "#d92b3a", s1: ["銀の介のいたずら", 210, "faker"], d1: "じいちゃんのいたずらで敵1体を近距離から混乱させる。30%の確率で相手を混乱状態にする。", s2: ["銀の介の昔話", 150, "normal"], d2: "長ーい昔話で敵全体を遠距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["頑固じいちゃん", "HPが半分以下になったとき、1回だけ最大HPの1/6回復し、こうげきが1段階アップする。"] });
}
export const SCTSURU_NAMES = ["野原つる", "のはらつる", "ノハラツル", "つるばあちゃん", "Tsuru Nohara"];
export function scTsuruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "秋田のばあちゃん", classId: "priest", elementId: "lovely", subElementId: "normal", hp: 475, atk: 27, spd: 28, form: "humanoid", species: "sctsuru", skin: "#ffe0d0", hair: "#8a8a8a", primary: "#7fb8e8", secondary: "#7a5af5", accent: "#f2a0b5", s1: ["つるばあちゃんの煮物", 155, "lovely"], d1: "秋田の煮物で味方全体のHPを回復する。", s2: ["つるばあちゃんの小言", 185, "normal"], d2: "ばあちゃんの小言で敵1体を遠距離から封じ込める。30%の確率で相手を封印状態にする。", ab: ["ばあちゃんの知恵", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階低下する。"] });
}
export const SCRYUKO_NAMES = ["ふかづめ竜子", "フカヅメリュウコ", "竜子", "りゅうこ（クレヨンしんちゃん）", "Ryuko Fukazume"];
export function scRyukoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅さそり隊隊長", classId: "hero", elementId: "battle", subElementId: "flame", hp: 505, atk: 36, spd: 37, form: "humanoid", species: "scryuko", skin: "#ffe0d0", hair: "#8a5a34", primary: "#d92b3a", secondary: "#ffffff", accent: "#23232e", s1: ["紅さそり隊の鉄拳", 235, "battle"], d1: "紅さそり隊隊長の鉄拳で敵1体を近距離から殴る。25%の確率で相手をすくみ状態にする。", s2: ["竜子の啖呵", 160, "flame"], d2: "啖呵を切って敵全体を遠距離から圧倒する。25%の確率で相手を恐怖状態にする。", ab: ["紅さそり隊隊長", "攻撃が命中したとき、20%の確率で自分のこうげきが1段階アップする。"] });
}
export const POIPOLE_NAMES = ["ベベノム", "べべのむ", "ベベノム（ポケモン）", "Poipole"];
export function poipoleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "毒針ポケモン", classId: "monster", elementId: "dark", subElementId: "psycho", hp: 470, atk: 35, spd: 44, form: "dragon", species: "poipole", skin: "#7a5af5", hair: "#f2a0b5", primary: "#7a5af5", secondary: "#f2a0b5", accent: "#5ad2e8", s1: ["ベベノムの毒針", 230, "dark"], d1: "頭の毒針から毒液を飛ばし敵1体を遠距離から刺す。30%の確率で相手を毒状態にする。", s2: ["アシッドボム", 150, "dark"], d2: "酸の爆弾で敵全体を遠距離から溶かす。20%の確率で相手を毒状態にする。", ab: ["ウルトラビーストの毒液", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/16回復する。"] });
}
export const NAGANADEL_NAMES = ["アーゴヨン", "あーごよん", "アーゴヨン（ポケモン）", "Naganadel"];
export function naganadelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "毒針ポケモン", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 575, atk: 40, spd: 42, form: "dragon", species: "naganadel", skin: "#5e2a8a", hair: "#f2a0b5", primary: "#5e2a8a", secondary: "#23232e", accent: "#5ad2e8", s1: ["アーゴヨンのりゅうせいぐん", 260, "dragon"], d1: "隕石群を降らせて敵1体を遠距離から潰す。使用後は1ターン休む。", s2: ["へどろウェーブ", 165, "dark"], d2: "汚泥の波で敵全体を遠距離から飲み込む。25%の確率で相手を毒状態にする。", ab: ["ビーストブースト", "攻撃が命中したとき、25%の確率で自分のすばやさが1段階アップする。"] });
}
export const YTHIKAKIN_NAMES = ["HIKAKIN", "ヒカキン", "ひかきん", "Hikakin"];
export function ytHikakinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "YouTubeの王", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 530, atk: 34, spd: 36, form: "humanoid", species: "ythikakin", skin: "#ffe0d0", hair: "#8a5a34", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ブンブンハロー", 215, "normal"], d1: "元気な挨拶で敵1体を遠距離からときめかせる。30%の確率で相手を興奮状態にする。", s2: ["ヒカキンのビートボックス", 160, "psycho"], d2: "ビートボックスのリズムで敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["登録者への感謝", "HPが半分以下になったとき、1回だけ味方全体のHPが最大HPの1/10回復する。"] });
}
export const YTHAJIME_NAMES = ["はじめしゃちょー", "ハジメシャチョー", "はじめしゃちょー（YouTuber）", "Hajime Syacho"];
export function ytHajimeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "畑の社長", classId: "hero", elementId: "faker", subElementId: "wind", hp: 515, atk: 33, spd: 38, form: "humanoid", species: "ythajime", skin: "#ffe0d0", hair: "#3a2a22", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["はじめしゃちょーの実験", 225, "faker"], d1: "大規模な実験で敵1体を遠距離から混乱させる。30%の確率で相手を混乱状態にする。", s2: ["畑の風", 155, "wind"], d2: "畑を駆け回って敵全体を近距離から翻弄する。20%の確率で相手を混乱状態にする。", ab: ["自由な社長", "攻撃が命中したとき、20%の確率で自分のすばやさが1段階アップする。"] });
}
export const YTHIKARU_NAMES = ["ヒカル（YouTuber）", "ひかる（YouTuber）", "ヒカル（ユーチューバー）", "Hikaru (YouTuber)"];
export function ytHikaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ネクストステージ", classId: "hero", elementId: "faker", subElementId: "metal", hp: 525, atk: 35, spd: 37, form: "humanoid", species: "ythikaru", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#23232e", secondary: "#ffffff", accent: "#d8b25a", s1: ["ヒカルの祭り", 230, "faker"], d1: "祭りの熱狂で敵1体を遠距離からときめかせる。35%の確率で相手を興奮状態にする。", s2: ["ネクストステージ", 0, "metal"], d2: "次のステージへ味方全体のこうげきを1段階アップさせる。", ab: ["勝負師", "攻撃が命中したとき、20%の確率で相手のすばやさが1段階低下する。"] });
}
export const YTTOKAI_NAMES = ["東海オンエア", "とうかいおんえあ", "トウカイオンエア", "Tokai On Air"];
export function ytTokaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "岡崎の6人組", classId: "hero", elementId: "normal", subElementId: "brave", hp: 555, atk: 37, spd: 39, form: "humanoid", species: "yttokai", skin: "#ffe0d0", hair: "#e8862a", primary: "#e8862a", secondary: "#26355e", accent: "#f4c92f", s1: ["東海オンエアの企画", 240, "normal"], d1: "6人総出の企画で敵1体を近距離から圧倒する。30%の確率で相手をすくみ状態にする。", s2: ["岡崎の笑い", 165, "brave"], d2: "岡崎の笑いで敵全体を遠距離からときめかせる。25%の確率で相手を興奮状態にする。", ab: ["6人の絆", "HPが半分以下になったとき、1回だけ味方全体のこうげきが1段階アップする。"] });
}
export const YTFISCHERS_NAMES = ["フィッシャーズ", "ふぃっしゃーず", "フィッシャーズ（YouTuber）", "Fischer's"];
export function ytFischersCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "7人の幼馴染", classId: "hero", elementId: "wind", subElementId: "normal", hp: 545, atk: 36, spd: 40, form: "humanoid", species: "ytfischers", skin: "#ffe0d0", hair: "#1a1a22", primary: "#d92b3a", secondary: "#ffffff", accent: "#7fb8e8", s1: ["フィッシャーズのアスレチック", 235, "wind"], d1: "アスレチックの身のこなしで敵1体を近距離から翻弄する。25%の確率で相手のすばやさが1段階低下する。", s2: ["フィッシャーズの笑い声", 160, "normal"], d2: "7人の笑い声で敵全体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", ab: ["幼馴染の絆", "HPが半分以下になったとき、1回だけ味方全体のすばやさが1段階アップする。"] });
}
export const YTRIKU_NAMES = ["すしらーめん《りく》", "すしらーめんりく", "スシラーメンリク", "りく（すしらーめん）", "Sushi Ramen Riku"];
export function ytRikuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "実験系YouTuber", classId: "mage", elementId: "water", subElementId: "faker", hp: 495, atk: 34, spd: 41, form: "humanoid", species: "ytriku", skin: "#ffe0d0", hair: "#1a1a22", primary: "#26355e", secondary: "#ffffff", accent: "#5ad2e8", s1: ["りくの大実験", 230, "water"], d1: "水を使った大実験で敵1体を遠距離から混乱させる。25%の確率で相手を混乱状態にする。", s2: ["すしらーめんの工作", 155, "faker"], d2: "自作の工作装置で敵全体を近距離から幻惑する。25%の確率で相手を幻状態にする。", ab: ["実験大好き", "攻撃が命中したとき、20%の確率で自分のHPが最大HPの1/12回復する。"] });
}
export const YTRAPHAEL_NAMES = ["ラファエル（YouTuber）", "らふぁえる（YouTuber）", "ラファエル（ユーチューバー）", "Raphael (YouTuber)"];
export function ytRaphaelCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "仮面のYouTuber", classId: "hero", elementId: "dark", subElementId: "faker", hp: 520, atk: 35, spd: 36, form: "humanoid", species: "ytraphael", skin: "#ffffff", hair: "#23232e", primary: "#8a8a8a", secondary: "#23232e", accent: "#ffffff", s1: ["ラファエルの仮面", 220, "dark"], d1: "白い仮面の不気味さで敵1体を近距離から震え上がらせる。30%の確率で相手を恐怖状態にする。", s2: ["ラファエルの企画", 160, "faker"], d2: "仮面の企画力で敵全体を遠距離からときめかせる。25%の確率で相手を興奮状態にする。", ab: ["仮面の素顔", "攻撃を受けたとき、20%の確率で攻撃した相手を恐怖状態にする。"] });
}
// Batch 10 + 11 dispatch table (keeps generateFromNameInner
// under the TS control-flow size limit).
export const BATCH1011_CARDS: [string[], (name: string) => GeneratedCard][] = [
  [KRMOMOKA_NAMES, krMomokaCard], [KRSABURO_NAMES, krSaburoCard],
  [KRKOYUKI_NAMES, krKoyukiCard], [KRMOIS_NAMES, krMoisCard],
  [KRPAUL_NAMES, krPaulCard], [KR556_NAMES, kr556Card],
  [KRRABBY_NAMES, krRabbyCard], [KRVIPER_NAMES, krViperCard],
  [KRGARURU_NAMES, krGaruruCard], [KRZORURU_NAMES, krZoruruCard],
  [KRPURURU_NAMES, krPururuCard], [KRDARKKERORO_NAMES, krDarkKeroroCard],
  [SCMISAE_NAMES, scMisaeCard], [SCHIROSHI_NAMES, scHiroshiCard],
  [SCHIMAWARI_NAMES, scHimawariCard], [SCSHIRO_NAMES, scShiroCard],
  [SCKAZAMA_NAMES, scKazamaCard], [SCNENE_NAMES, scNeneCard],
  [SCMASAO_NAMES, scMasaoCard], [SCBOCHAN_NAMES, scBochanCard],
  [SCACTION_NAMES, scActionCard], [SCBURIBURI_NAMES, scBuriburiCard],
  [SCAI_NAMES, scAiCard], [SCKUROISO_NAMES, scKuroisoCard],
  [SCYOSHINAGA_NAMES, scYoshinagaCard], [SCMATSUZAKA_NAMES, scMatsuzakaCard],
  [SCENCHO_NAMES, scEnchoCard], [SCAGEO_NAMES, scAgeoCard],
  [SCGINNOSUKE_NAMES, scGinnosukeCard], [SCTSURU_NAMES, scTsuruCard],
  [SCRYUKO_NAMES, scRyukoCard], [POIPOLE_NAMES, poipoleCard],
  [NAGANADEL_NAMES, naganadelCard], [YTHIKAKIN_NAMES, ytHikakinCard],
  [YTHAJIME_NAMES, ytHajimeCard], [YTHIKARU_NAMES, ytHikaruCard],
  [YTTOKAI_NAMES, ytTokaiCard], [YTFISCHERS_NAMES, ytFischersCard],
  [YTRIKU_NAMES, ytRikuCard], [YTRAPHAEL_NAMES, ytRaphaelCard],
];
export function batch1011Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH1011_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
