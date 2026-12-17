// @ts-nocheck
// バッチ55: ガンダムシリーズ20枚（カミーユ・ビダン〜
// カードデータ（作品別ファイル。旧 generate.ts L15630-L15723）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- バッチ55: ガンダムシリーズ20枚（カミーユ・ビダン〜
// ドモン・カッシュ） ----
// ふりがな・フリガナ・中黒なしでも召喚可。各キャラ画像を1人ずつ
// 調べ、生成ドット絵20枚（背景あり・顔可視）を sprite.tsx
// FULL_CARD_ART に所有。ガンダム勢「ニュータイプの閃き」
// （HP半分以下で与ダメージ+12%、battle.tsx gdNewtypeMult）。
export const GDKAMILLE_NAMES = ["カミーユ・ビダン", "かみーゆ・びだん", "カミーユビダン", "かみーゆびだん", "カミーユ・ビダン（ガンダム）", "ガンダムのカミーユ・ビダン", "Zガンダムのカミーユ・ビダン", "Kamille Bidan"];
export function gdkamilleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "Zガンダムのパイロット", classId: "hero", elementId: "psycho", subElementId: "brave", hp: 262, atk: 37, spd: 43, form: "humanoid", species: "gdkamille", skin: "#f2c79b", hair: "#26355e", primary: "#ffffff", secondary: "#2a4d9b", accent: "#d92b3a", s1: ["カミーユのウェイブライダー突撃", 238, "metal"], d1: "ウェイブライダー形態で敵1体に近距離から突撃する。使用後は1ターン休む。", s2: ["カミーユのバイオセンサー", 176, "psycho"], d2: "バイオセンサーの光で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["カミーユの身捌き", "25%の確率で攻撃を回避する。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDJUDAU_NAMES = ["ジュドー・アーシタ", "じゅどー・あーした", "ジュドーアーシタ", "じゅどーあーした", "ジュドー", "じゅどー", "ジュドー・アーシタ（ガンダム）", "ガンダムのジュドー・アーシタ", "ZZガンダムのジュドー・アーシタ", "Judau Ashta"];
export function gdjudauCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ZZガンダムのパイロット", classId: "hero", elementId: "brave", subElementId: "metal", hp: 268, atk: 38, spd: 40, form: "humanoid", species: "gdjudau", skin: "#f2c79b", hair: "#5d4037", primary: "#ffffff", secondary: "#d92b3a", accent: "#2a4d9b", s1: ["ジュドーのハイメガキャノン", 246, "metal"], d1: "ハイメガキャノンで敵1体を遠距離から撃ち抜く。使用後は1ターン休む。", s2: ["ジュドーのダブルビームライフル", 182, "metal"], d2: "ダブルビームライフルで敵全体を遠距離から打つ。", ab: ["ジュドーの絆", "味方全員が立っている間、こうげきが1.2倍になる。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDHAMAN_NAMES = ["ハマーン・カーン", "はまーん・かーん", "ハマーンカーン", "はまーんかーん", "ハマーン", "はまーん", "ハマーン・カーン（ガンダム）", "ガンダムのハマーン・カーン", "Haman Karn"];
export function gdhamanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アクシズの女王", classId: "knight", elementId: "dark", subElementId: "psycho", hp: 266, atk: 39, spd: 38, form: "humanoid", species: "gdhaman", skin: "#f2c79b", hair: "#d94f9a", primary: "#23232e", secondary: "#f4c92f", accent: "#d94f9a", s1: ["ハマーンのファンネル包囲", 184, "psycho"], d1: "ファンネルで敵全体を遠距離から包囲射撃する。20%の確率で相手を幻状態にする。", s2: ["ハマーンのビームサーベル", 236, "metal"], d2: "キュベレイのビームサーベルで敵1体を近距離から切り裂く。", ab: ["ハマーンの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDSIROCCO_NAMES = ["パプテマス・シロッコ", "ぱぷてます・しろっこ", "パプテマスシロッコ", "ぱぷてますしろっこ", "シロッコ", "しろっこ", "シロッコ（ガンダム）", "ガンダムのシロッコ", "Paptimus Scirocco"];
export function gdsiroccoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "木星帰りの男", classId: "knight", elementId: "dark", subElementId: "metal", hp: 264, atk: 38, spd: 36, form: "humanoid", species: "gdsirocco", skin: "#f2c79b", hair: "#7a4fd0", primary: "#ffffff", secondary: "#7cc7ff", accent: "#d92b3a", s1: ["シロッコのビームライフル", 234, "metal"], d1: "ジ・Oのビームライフルで敵1体を遠距離から撃ち抜く。", s2: ["シロッコの圧力", 0, "psycho"], d2: "圧力のような言葉で敵全体のこうげきを1段階低下させる。", ab: ["シロッコの悪戯", "攻撃が命中したとき、25%の確率で相手を幻状態にする。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDQUATTRO_NAMES = ["クワトロ・バジーナ", "くわとろ・ばじーな", "クワトロバジーナ", "くわとろばじーな", "クワトロ", "くわとろ", "クワトロ・バジーナ（ガンダム）", "ガンダムのクワトロ・バジーナ", "Quattro Bajeena"];
export function gdquattroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "金色のモビルスーツのパイロット", classId: "knight", elementId: "flame", subElementId: "metal", hp: 268, atk: 39, spd: 45, form: "humanoid", species: "gdquattro", skin: "#f2c79b", hair: "#f6d94a", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["クワトロのビームライフル", 236, "metal"], d1: "百式のビームライフルで敵1体を遠距離から撃ち抜く。", s2: ["クワトロのメガバズーカランチャー", 186, "flame"], d2: "メガ・バズーカ・ランチャーで敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", ab: ["クワトロの先手", "常に先手で攻撃する。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDBANAGHER_NAMES = ["バナージ・リンクス", "ばなーじ・りんくす", "バナージリンクス", "ばなーじりんくす", "バナージ", "ばなーじ", "バナージ・リンクス（ガンダム）", "ガンダムのバナージ・リンクス", "ガンダムUCのバナージ・リンクス", "Banagher Links"];
export function gdbanagherCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ユニコーンガンダムのパイロット", classId: "hero", elementId: "light", subElementId: "metal", hp: 260, atk: 36, spd: 40, form: "humanoid", species: "gdbanagher", skin: "#f2c79b", hair: "#6d4c41", primary: "#ffffff", secondary: "#9aa3b2", accent: "#f06292", s1: ["バナージのビームマグナム", 244, "metal"], d1: "NT-Dのビームマグナムで敵1体を遠距離から撃ち抜く。使用後は1ターン休む。", s2: ["バナージの覚悟", 0, "light"], d2: "可能性を信じる覚悟で味方全体のこうげきを1段階アップさせる。", ab: ["バナージの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDFRONTAL_NAMES = ["フル・フロンタル", "ふる・ふろんたる", "フルフロンタル", "ふるふろんたる", "フロンタル", "ふろんたる", "フル・フロンタル（ガンダム）", "ガンダムのフル・フロンタル", "ガンダムUCのフル・フロンタル", "Full Frontal"];
export function gdfrontalCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤い彗星の再来", classId: "knight", elementId: "flame", subElementId: "dark", hp: 270, atk: 40, spd: 42, form: "humanoid", species: "gdfrontal", skin: "#f2c79b", hair: "#f6d94a", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["フロンタルのバズーカ", 188, "flame"], d1: "シナンジュのバズーカで敵全体を遠距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["フロンタルのビーム・アックス", 238, "flame"], d2: "ビーム・アックスで敵1体を近距離から切り裂く。", ab: ["フロンタルの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDSETSUNA_NAMES = ["刹那・F・セイエイ", "せつな・えふ・せいえい", "刹那Fセイエイ", "せつなえふせいえい", "刹那", "せつな", "刹那・F・セイエイ（ガンダム）", "ガンダムの刹那・F・セイエイ", "ガンダム00の刹那・F・セイエイ", "Setsuna F. Seiei"];
export function gdsetsunaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ガンダムマイスター", classId: "hero", elementId: "brave", subElementId: "metal", hp: 262, atk: 38, spd: 44, form: "humanoid", species: "gdsetsuna", skin: "#f2c79b", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#3ecf5a", s1: ["刹那のGNソード", 240, "metal"], d1: "GNソードで敵1体を近距離から切り裂く。", s2: ["刹那のトランザム", 0, "thunder"], d2: "トランザムで味方全体のこうげきを1段階アップさせる。", ab: ["刹那の急所", "クリティカル率が30%になる。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDLOCKON_NAMES = ["ロックオン・ストラトス", "ろっくおん・すとらとす", "ロックオンストラトス", "ろっくおんすとらとす", "ロックオン", "ろっくおん", "ロックオン・ストラトス（ガンダム）", "ガンダムのロックオン・ストラトス", "ガンダム00のロックオン・ストラトス", "Lockon Stratos"];
export function gdlockonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "狙撃手", classId: "ranger", elementId: "metal", subElementId: "wind", hp: 258, atk: 37, spd: 38, form: "humanoid", species: "gdlockon", skin: "#f2c79b", hair: "#6d4c41", primary: "#2e8a5a", secondary: "#ffffff", accent: "#f07f2e", s1: ["ロックオンのGNスナイパーライフル", 242, "metal"], d1: "GNスナイパーライフルで敵1体を遠距離から狙撃する。使用後は1ターン休む。", s2: ["ロックオンのGNミサイル", 180, "flame"], d2: "GNミサイルで敵全体を遠距離から打つ。", ab: ["ロックオンの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDALLELUJAH_NAMES = ["アレルヤ・ハプティズム", "あれるや・はぷてぃずむ", "アレルヤハプティズム", "あれるやはぷてぃずむ", "アレルヤ", "あれるや", "アレルヤ・ハプティズム（ガンダム）", "ガンダムのアレルヤ・ハプティズム", "ガンダム00のアレルヤ・ハプティズム", "Allelujah Haptism"];
export function gdallelujahCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "超兵", classId: "hero", elementId: "wind", subElementId: "psycho", hp: 256, atk: 36, spd: 46, form: "humanoid", species: "gdallelujah", skin: "#f2c79b", hair: "#26355e", primary: "#f07f2e", secondary: "#ffffff", accent: "#3ecf5a", s1: ["アレルヤのGNビームサブマシンガン", 178, "metal"], d1: "GNビームサブマシンガンで敵全体を遠距離から打つ。", s2: ["アレルヤのハレルヤ", 238, "dark"], d2: "ハレルヤの人格で敵1体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["アレルヤの身捌き", "25%の確率で攻撃を回避する。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDTIERIA_NAMES = ["ティエリア・アーデ", "てぃえりあ・あーで", "ティエリアアーデ", "てぃえりああーで", "ティエリア", "てぃえりあ", "ティエリア・アーデ（ガンダム）", "ガンダムのティエリア・アーデ", "ガンダム00のティエリア・アーデ", "Tieria Erde"];
export function gdtieriaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヴェーダと繋がる者", classId: "mage", elementId: "psycho", subElementId: "metal", hp: 258, atk: 37, spd: 36, form: "humanoid", species: "gdtieria", skin: "#f2c79b", hair: "#7a4fd0", primary: "#7a4fd0", secondary: "#ffffff", accent: "#d92b3a", s1: ["ティエリアのGNバズーカ", 186, "metal"], d1: "GNバズーカで敵全体を遠距離から打つ。", s2: ["ティエリアのトライアルシステム", 0, "psycho"], d2: "トライアルシステムで敵全体のすばやさを1段階低下させる。", ab: ["ティエリアの吸収", "与えたダメージの25%分、自分のHPを回復する。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDKIRA_NAMES = ["キラ・ヤマト", "きら・やまと", "キラヤマト", "きらやまと", "キラ", "きら", "キラ・ヤマト（ガンダム）", "ガンダムのキラ・ヤマト", "ガンダムSEEDのキラ・ヤマト", "Kira Yamato"];
export function gdkiraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強のコーディネーター", classId: "hero", elementId: "brave", subElementId: "light", hp: 266, atk: 38, spd: 42, form: "humanoid", species: "gdkira", skin: "#f2c79b", hair: "#6d4c41", primary: "#2a4d9b", secondary: "#ffffff", accent: "#d92b3a", s1: ["キラのフルバースト", 190, "metal"], d1: "フリーダムのフルバーストで敵全体を遠距離から打つ。", s2: ["キラのビームサーベル連斬", 234, "metal"], d2: "ビームサーベル連斬で敵1体を近距離から切り裂く。", ab: ["キラの絆", "味方全員が立っている間、こうげきが1.2倍になる。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDATHRUN_NAMES = ["アスラン・ザラ", "あすらん・ざら", "アスランザラ", "あすらんざら", "アスラン", "あすらん", "アスラン・ザラ（ガンダム）", "ガンダムのアスラン・ザラ", "ガンダムSEEDのアスラン・ザラ", "Athrun Zala"];
export function gdathrunCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "紅の騎士", classId: "knight", elementId: "flame", subElementId: "brave", hp: 264, atk: 38, spd: 40, form: "humanoid", species: "gdathrun", skin: "#f2c79b", hair: "#26355e", primary: "#d92b3a", secondary: "#23232e", accent: "#3ecf5a", s1: ["アスランのビームブーメラン", 232, "metal"], d1: "ジャスティスのビームブーメランで敵1体を遠距離から切り裂く。", s2: ["アスランのファトゥム突撃", 182, "flame"], d2: "ファトゥムの突撃で敵全体を近距離から打つ。", ab: ["アスランの執念", "ダメージを受けるたび、こうげきが1段階アップする。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDLACUS_NAMES = ["ラクス・クライン", "らくす・くらいん", "ラクスクライン", "らくすくらいん", "ラクス", "らくす", "ラクス・クライン（ガンダム）", "ガンダムのラクス・クライン", "ガンダムSEEDのラクス・クライン", "Lacus Clyne"];
export function gdlacusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "歌姫", classId: "priest", elementId: "lovely", subElementId: "light", hp: 250, atk: 32, spd: 34, form: "humanoid", species: "gdlacus", skin: "#f2c79b", hair: "#f49ac1", primary: "#ffffff", secondary: "#7a4fd0", accent: "#f4c92f", s1: ["ラクスの平和の歌声", 0, "lovely"], d1: "平和の歌声で味方全体のこうげきを1段階アップさせる。", s2: ["ラクスの手当て", 176, "light"], d2: "ラクスの手当てで味方1体のHPを回復する。", ab: ["ラクスの癒し", "ターン終了時、味方全体のHPが最大HPの5%回復する。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDSHINN_NAMES = ["シン・アスカ", "しん・あすか", "シンアスカ", "しんあすか", "シン・アスカ（ガンダム）", "ガンダムのシン・アスカ", "ガンダムSEEDのシン・アスカ", "Shinn Asuka"];
export function gdshinnCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怒りのデスティニー", classId: "hero", elementId: "flame", subElementId: "dark", hp: 262, atk: 39, spd: 41, form: "humanoid", species: "gdshinn", skin: "#f2c79b", hair: "#23232e", primary: "#d92b3a", secondary: "#23232e", accent: "#f07f2e", s1: ["シンのアロンダイト", 242, "metal"], d1: "アロンダイトで敵1体を近距離から切り裂く。使用後は1ターン休む。", s2: ["シンのパルマフィオキーナ", 184, "flame"], d2: "パルマフィオキーナで敵全体を近距離から焼く。20%の確率で相手をやけど状態にする。", ab: ["シンの悪戯", "攻撃が命中したとき、25%の確率で相手を恐怖状態にする。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDLUNAMARIA_NAMES = ["ルナマリア・ホーク", "るなまりあ・ほーく", "ルナマリアホーク", "るなまりあほーく", "ルナマリア", "るなまりあ", "ルナマリア・ホーク（ガンダム）", "ガンダムのルナマリア・ホーク", "ガンダムSEEDのルナマリア・ホーク", "Lunamaria Hawke"];
export function gdlunamariaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "赤服のパイロット", classId: "ranger", elementId: "flame", subElementId: "lovely", hp: 254, atk: 35, spd: 39, form: "humanoid", species: "gdlunamaria", skin: "#f2c79b", hair: "#d92b6a", primary: "#d92b3a", secondary: "#23232e", accent: "#f49ac1", s1: ["ルナマリアのビームライフル", 230, "metal"], d1: "インパルスのビームライフルで敵1体を遠距離から撃ち抜く。", s2: ["ルナマリアのエクスカリバー投擲", 176, "metal"], d2: "エクスカリバーを投げて敵全体を遠距離から打つ。", ab: ["ルナマリアの応援", "自分が場にいる間、味方全体の与えるダメージが1.15倍になる。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDSULETTA_NAMES = ["スレッタ・マーキュリー", "すれった・まーきゅりー", "スレッタマーキュリー", "すれったまーきゅりー", "スレッタ", "すれった", "スレッタ・マーキュリー（ガンダム）", "ガンダムのスレッタ・マーキュリー", "水星の魔女のスレッタ・マーキュリー", "Suletta Mercury"];
export function gdsulettaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "水星の魔女", classId: "hero", elementId: "psycho", subElementId: "metal", hp: 258, atk: 37, spd: 40, form: "humanoid", species: "gdsuletta", skin: "#f2c79b", hair: "#d94f3a", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["スレッタのガンビット", 186, "psycho"], d1: "エアリアルのガンビットで敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", s2: ["スレッタのビームサーベル", 232, "metal"], d2: "ビームサーベルで敵1体を近距離から切り裂く。", ab: ["スレッタの絆", "味方全員が立っている間、こうげきが1.2倍になる。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDMIORINE_NAMES = ["ミオリネ・レンブラン", "みおりね・れんぶらん", "ミオリネレンブラン", "みおりねれんぶらん", "ミオリネ", "みおりね", "ミオリネ・レンブラン（ガンダム）", "ガンダムのミオリネ・レンブラン", "水星の魔女のミオリネ・レンブラン", "Miorine Rembran"];
export function gdmiorineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レンブラン家の令嬢", classId: "hero", elementId: "lovely", subElementId: "brave", hp: 248, atk: 31, spd: 33, form: "humanoid", species: "gdmiorine", skin: "#f2c79b", hair: "#e8e8f0", primary: "#ffffff", secondary: "#23232e", accent: "#f4c92f", s1: ["ミオリネの号令", 0, "brave"], d1: "ミオリネの号令で味方全体のこうげきを1段階アップさせる。", s2: ["ミオリネの手当て", 170, "light"], d2: "ミオリネの手当てで味方1体のHPを回復する。", ab: ["ミオリネの威圧", "自分が場にいる間、敵全体の与えるダメージが0.9倍になる。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDHEERO_NAMES = ["ヒイロ・ユイ", "ひいろ・ゆい", "ヒイロユイ", "ひいろゆい", "ヒイロ・ユイ（ガンダム）", "ガンダムのヒイロ・ユイ", "ガンダムWのヒイロ・ユイ", "Heero Yuy"];
export function gdheeroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "完璧な兵士", classId: "hero", elementId: "metal", subElementId: "dark", hp: 264, atk: 39, spd: 43, form: "humanoid", species: "gdheero", skin: "#f2c79b", hair: "#5d4037", primary: "#2e8a5a", secondary: "#26355e", accent: "#d92b3a", s1: ["ヒイロのツインバスターライフル", 248, "metal"], d1: "ツインバスターライフルで敵1体を遠距離から撃ち抜く。使用後は1ターン休む。", s2: ["ヒイロのビームサーベル", 230, "metal"], d2: "ビームサーベルで敵1体を近距離から切り裂く。", ab: ["ヒイロの根性", "HPが0になるダメージを受けても、1回だけHP1で耐える。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const GDDOMON_NAMES = ["ドモン・カッシュ", "どもん・かっしゅ", "ドモンカッシュ", "どもんかっしゅ", "ドモン", "どもん", "ドモン・カッシュ（ガンダム）", "ガンダムのドモン・カッシュ", "Gガンダムのドモン・カッシュ", "Domon Kasshu"];
export function gddomonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キング・オブ・ハート", classId: "hero", elementId: "battle", subElementId: "flame", hp: 272, atk: 40, spd: 42, form: "humanoid", species: "gddomon", skin: "#f2c79b", hair: "#26355e", primary: "#e8dcc0", secondary: "#2e8a5a", accent: "#d92b3a", s1: ["ドモンの爆熱ゴッドフィンガー", 246, "flame"], d1: "爆熱ゴッドフィンガーで敵1体を近距離から焼く。使用後は1ターン休む。20%の確率で相手をやけど状態にする。", s2: ["ドモンの石破天驚拳", 188, "battle"], d2: "石破天驚拳で敵全体を遠距離から打つ。", ab: ["ドモンの巨躯", "ぼうぎょが上がって受けるダメージが20%減る。ニュータイプの閃き：HPが半分以下の間、与えるダメージが12%上がる。"] });
}
export const BATCH55_CARDS: [string[], (name: string) => GeneratedCard][] = [[GDKAMILLE_NAMES, gdkamilleCard], [GDJUDAU_NAMES, gdjudauCard], [GDHAMAN_NAMES, gdhamanCard], [GDSIROCCO_NAMES, gdsiroccoCard], [GDQUATTRO_NAMES, gdquattroCard], [GDBANAGHER_NAMES, gdbanagherCard], [GDFRONTAL_NAMES, gdfrontalCard], [GDSETSUNA_NAMES, gdsetsunaCard], [GDLOCKON_NAMES, gdlockonCard], [GDALLELUJAH_NAMES, gdallelujahCard], [GDTIERIA_NAMES, gdtieriaCard], [GDKIRA_NAMES, gdkiraCard], [GDATHRUN_NAMES, gdathrunCard], [GDLACUS_NAMES, gdlacusCard], [GDSHINN_NAMES, gdshinnCard], [GDLUNAMARIA_NAMES, gdlunamariaCard], [GDSULETTA_NAMES, gdsulettaCard], [GDMIORINE_NAMES, gdmiorineCard], [GDHEERO_NAMES, gdheeroCard], [GDDOMON_NAMES, gddomonCard]];
export function batch55Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH55_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
