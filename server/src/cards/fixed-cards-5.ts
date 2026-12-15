// @ts-nocheck
// 固定カード（ヒーローバンクほか）
// カードデータ（作品別ファイル。旧 generate.ts L71616-L72815）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import { ALIAS_CANONICAL } from "./alias-register";

export var KAITO_NAMES = ["長田カイト", "Kaito Gouda"];
export function kaitoCard(name) {
  return extraFixedCard(name, { epithet: "ゴールドに選ばれし少年", classId: "hero", elementId: "metal", subElementId: "brave", hp: 165, atk: 30, spd: 31, form: "humanoid", species: "kaitohb", skin: "#f2c79b", hair: "#6d4c41", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ゴールドパンチ", 240, "metal"], s2: ["借金返済ビーム", 210, "metal"], d2: "借金を吹き飛ばす遠距離攻撃" });
}
export var ENTERGOLD_NAMES = ["エンター・ザ・ゴールド", "エンターザゴールド", "Enter the Gold"];
export function entergoldCard(name) {
  return extraFixedCard(name, { epithet: "黄金のヒーロー", classId: "hero", elementId: "metal", subElementId: "light", hp: 190, atk: 35, spd: 30, form: "humanoid", species: "entergold", skin: "#f4c92f", hair: "#f4c92f", primary: "#f4c92f", secondary: "#d92b3a", accent: "#ffffff", s1: ["ゴールドラッシュ", 270, "metal"], s2: ["諭吉スプラッシュ", 80, "metal"], d2: "お札のシャワーを浴びせる全体攻撃" });
}
export var NAGARE_NAMES = ["天野ナガレ", "ナガレ", "Nagare Amano", "Nagare"];
export function nagareCard(name) {
  return extraFixedCard(name, { epithet: "冷徹なライバル", classId: "hero", elementId: "battle", subElementId: "dark", hp: 168, atk: 32, spd: 33, form: "humanoid", species: "nagarehb", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#ffffff", accent: "#5a7fd9", s1: ["ドミネートキック", 250, "battle"], s2: ["冷徹な一撃", 220, "dark"] });
}
export var DOMINATOR_NAMES = ["ザ・ドミネーター", "ドミネーター", "Dominator"];
export function dominatorCard(name) {
  return extraFixedCard(name, { epithet: "支配のヒーロー", classId: "hero", elementId: "dark", subElementId: "metal", hp: 192, atk: 36, spd: 27, form: "humanoid", species: "dominator", skin: "#3a3f4a", hair: "#23232e", primary: "#23232e", secondary: "#9a5cf0", accent: "#9a5cf0", s1: ["ドミネーションブロー", 280, "dark"], s2: ["支配の威圧", 190, "dark"], d2: "威圧で動きを鈍らせる遠距離攻撃" });
}
export var DOMINIONDOLLAR_NAMES = ["ザ・ドミニオン・ダラー", "ドミニオン・ダラー", "ドミニオンダラー", "ザドミニオンダラー", "Dominion Dollar", "The Dominion Dollar"];
export function dominiondollarCard(name) {
  return extraFixedCard(name, { epithet: "支配の紙幣ヒーロー", classId: "hero", elementId: "metal", subElementId: "dark", hp: 190, atk: 35, spd: 28, form: "humanoid", species: "dominiondollar", skin: "#f2c79b", hair: "#1f3d2b", primary: "#1f5c3a", secondary: "#f4c92f", accent: "#f4c92f", s1: ["ドミニオンプレス", 250, "metal"], s2: ["ダラービーム砲", 200, "dark"], d1: "巨大な紙幣で押し潰す近距離攻撃", d2: "紙幣砲から闇のビームを放つ遠距離攻撃" });
}
export var SENHB_NAMES = ["宝条セン", "セン", "Sen Houjou", "Sen"];
export function senhbCard(name) {
  return extraFixedCard(name, { epithet: "大財閥の御曹司", classId: "hero", elementId: "metal", subElementId: "faker", hp: 158, atk: 28, spd: 29, form: "humanoid", species: "senhb", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#f4c92f", accent: "#f4c92f", s1: ["札束ビンタ", 230, "metal"], s2: ["買収工作", 170, "faker"], d2: "札束で相手を惑わす遠距離攻撃" });
}
export var JUSTICEHB_NAMES = ["セイギ・ザ・ジャスティス", "Justice"];
export function justicehbCard(name) {
  return extraFixedCard(name, { epithet: "正義のヒーロー", classId: "hero", elementId: "light", subElementId: "battle", hp: 185, atk: 33, spd: 28, form: "humanoid", species: "justicehb", skin: "#dfe6f5", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["ジャスティスブレイク", 260, "light"], s2: ["正義の鉄槌", 240, "battle"] });
}
export var FUKUTA_NAMES = ["フクタ", "金田フクタ", "Fukuta"];
export function fukutaCard(name) {
  return extraFixedCard(name, { epithet: "食いしん坊のムードメーカー", classId: "hero", elementId: "earth", subElementId: "normal", hp: 180, atk: 29, spd: 21, form: "humanoid", species: "fukuta", skin: "#f2c79b", hair: "#1a1a22", primary: "#2e7d5b", secondary: "#ffffff", accent: "#e8862a", s1: ["フクタボディプレス", 250, "earth"], s2: ["おやつ回復", 120, "normal"], d2: "味方1人のHPを回復する" });
}
export var ROKUTA_NAMES = ["ロクタ", "関ロクタ", "Rokuta"];
export function rokutaCard(name) {
  return extraFixedCard(name, { epithet: "小さな参謀", classId: "hero", elementId: "wind", subElementId: "faker", hp: 135, atk: 24, spd: 34, form: "humanoid", species: "rokuta", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#f4c92f", secondary: "#ffffff", accent: "#2e7d5b", s1: ["やりくりシュート", 200, "wind"], s2: ["節約トラップ", 180, "faker"], d1: "コインを投げつける遠距離攻撃" });
}
export var SAKURAHB_NAMES = ["長田サクラ", "サクラ（ヒーローバンク）", "Sakura Gouda"];
export function sakurahbCard(name) {
  return extraFixedCard(name, { epithet: "カイトの姉", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 148, atk: 25, spd: 28, form: "humanoid", species: "sakurahb", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["お姉ちゃんパンチ", 220, "lovely"], s2: ["家計のやりくり回復", 130, "normal"], d2: "味方1人のHPを回復する" });
}
export var MONEYGHOST_NAMES = ["マネーゴースト", "Money Ghost"];
export function moneyghostCard(name) {
  return extraFixedCard(name, { epithet: "お金の亡霊ヒーロー", classId: "monster", elementId: "horror", subElementId: "dark", hp: 170, atk: 31, spd: 32, form: "ghost", species: "moneyghost", skin: "#dfe6f5", hair: "#dfe6f5", primary: "#5a6890", secondary: "#23232e", accent: "#f4c92f", s1: ["ゴーストタックル", 240, "horror"], s2: ["呪いの金貨弾", 210, "dark"], d2: "呪いの金貨を撃ち出す遠距離攻撃" });
}
export var BISONHB_NAMES = ["アイアンバイソン", "Iron Bison"];
export function bisonhbCard(name) {
  return extraFixedCard(name, { epithet: "鋼鉄の猛牛", classId: "robot", elementId: "earth", subElementId: "battle", hp: 195, atk: 34, spd: 20, form: "beast", species: "bisonhb", skin: "#9aa5b8", hair: "#5d4037", primary: "#5d4037", secondary: "#9aa5b8", accent: "#d92b3a", s1: ["バイソンチャージ", 270, "earth"], s2: ["地響きスタンプ", 85, "earth"], d2: "地面を揺らす全体攻撃" });
}
export var SAMURAIBLUE_NAMES = ["サムライ・ブルー", "サムライブルー", "Samurai Blue"];
export function samuraiblueCard(name) {
  return extraFixedCard(name, { epithet: "蒼き侍ヒーロー", classId: "swordsman", elementId: "water", subElementId: "battle", hp: 172, atk: 33, spd: 32, form: "humanoid", species: "samuraiblue", skin: "#dfe6f5", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7fd4e8", s1: ["蒼流居合斬り", 260, "water"], s2: ["水月斬", 230, "water"] });
}
export var SHINOBIHB_NAMES = ["シノビ", "ニンジャヒーロー", "Shinobi"];
export function shinobihbCard(name) {
  return extraFixedCard(name, { epithet: "影の忍者ヒーロー", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 155, atk: 30, spd: 38, form: "humanoid", species: "shinobihb", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#2e7d5b", accent: "#d92b3a", s1: ["手裏剣乱舞", 220, "wind"], s2: ["影縫い", 200, "dark"], d1: "手裏剣を投げつける遠距離攻撃" });
}
export var DARKGOLD_NAMES = ["ダークゴールド", "ブラックゴールド", "Dark Gold"];
export function darkgoldCard(name) {
  return extraFixedCard(name, { epithet: "黒き黄金のヒーロー", classId: "hero", elementId: "dark", subElementId: "metal", hp: 188, atk: 35, spd: 29, form: "humanoid", species: "darkgold", skin: "#23232e", hair: "#23232e", primary: "#23232e", secondary: "#f4c92f", accent: "#9a5cf0", s1: ["ブラックラッシュ", 275, "dark"], s2: ["闇金バースト弾", 215, "metal"], d2: "闇の金塊を撃ち出す遠距離攻撃" });
}
export var MONEYGOD_NAMES = ["御金神", "おかねがみ", "マネーゴッド", "Money God"];
export function moneygodCard(name) {
  return extraFixedCard(name, { epithet: "お金の神様", classId: "hero", elementId: "light", subElementId: "metal", hp: 200, atk: 37, spd: 26, form: "humanoid", species: "moneygod", skin: "#f4c92f", hair: "#ffffff", primary: "#f4c92f", secondary: "#ffffff", accent: "#d92b3a", s1: ["神の裁きコイン", 285, "light"], s2: ["ご利益回復", 150, "light"], d1: "神の金貨を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var PIRATESGOLD_NAMES = ["パイレーツ・ゴールド", "パイレーツゴールド", "Pirates Gold"];
export function piratesgoldCard(name) {
  return extraFixedCard(name, { epithet: "海賊ヒーロー", classId: "hero", elementId: "water", subElementId: "metal", hp: 175, atk: 31, spd: 27, form: "humanoid", species: "piratesgold", skin: "#f2c79b", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["財宝サーベル", 245, "water"], s2: ["大砲斉射", 90, "metal"], d2: "大砲を一斉に撃ち込む全体攻撃" });
}
export var WESTERNKID_NAMES = ["ウエスタン・キッド", "ウエスタンキッド", "Western Kid"];
export function westernkidCard(name) {
  return extraFixedCard(name, { epithet: "西部のガンマン", classId: "ranger", elementId: "earth", subElementId: "flame", hp: 160, atk: 30, spd: 33, form: "humanoid", species: "westernkid", skin: "#f2c79b", hair: "#6d4c41", primary: "#6d4c41", secondary: "#e8c85a", accent: "#d92b3a", s1: ["早撃ちショット", 235, "earth"], s2: ["投げ縄", 180, "normal"], d1: "銃で撃つ遠距離攻撃" });
}
export var MAGICSTAR_NAMES = ["マジック・スター", "マジックスター", "Magic Star"];
export function magicstarCard(name) {
  return extraFixedCard(name, { epithet: "魔法のヒーロー", classId: "mage", elementId: "faker", subElementId: "light", hp: 150, atk: 29, spd: 30, form: "humanoid", species: "magicstar", skin: "#ffe0d0", hair: "#9a7bff", primary: "#5a3a8a", secondary: "#ffffff", accent: "#f4c92f", s1: ["スターマジック弾", 240, "faker"], s2: ["イリュージョン", 160, "faker"], d1: "星の魔法を放つ遠距離攻撃", d2: "幻で相手を惑わす遠距離攻撃" });
}
export var DOCTORMONEY_NAMES = ["ドクター・マネー", "ドクターマネー", "Doctor Money"];
export function doctormoneyCard(name) {
  return extraFixedCard(name, { epithet: "治療のヒーロー", classId: "priest", elementId: "light", subElementId: "metal", hp: 155, atk: 26, spd: 27, form: "humanoid", species: "doctormoney", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#ffffff", secondary: "#2f9df4", accent: "#d92b3a", s1: ["注射ショット", 210, "light"], s2: ["万能薬回復", 170, "light"], d1: "注射器を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var CHEFGOLD_NAMES = ["シェフ・ゴールド", "シェフゴールド", "Chef Gold"];
export function chefgoldCard(name) {
  return extraFixedCard(name, { epithet: "料理のヒーロー", classId: "hero", elementId: "flame", subElementId: "metal", hp: 168, atk: 29, spd: 26, form: "humanoid", species: "chefgold", skin: "#f2c79b", hair: "#6d4c41", primary: "#ffffff", secondary: "#d92b3a", accent: "#f4c92f", s1: ["フライパンアタック", 240, "flame"], s2: ["フルコース回復", 140, "lovely"], d2: "味方1人のHPを回復する" });
}
export var SPACEHERO_NAMES = ["スペースヒーロー", "宇宙ヒーロー", "Space Hero"];
export function spaceheroCard(name) {
  return extraFixedCard(name, { epithet: "宇宙のヒーロー", classId: "robot", elementId: "metal", subElementId: "thunder", hp: 178, atk: 32, spd: 31, form: "robot", species: "spacehero", skin: "#dfe6f5", hair: "#9aa5b8", primary: "#2a4d9b", secondary: "#dfe6f5", accent: "#f4532a", s1: ["コズミックビーム", 255, "metal"], s2: ["ロケットパンチ", 225, "thunder"], d1: "宇宙光線を放つ遠距離攻撃" });
}
export var TIGERHERO_NAMES = ["タイガーヒーロー", "虎ヒーロー", "Tiger Hero"];
export function tigerheroCard(name) {
  return extraFixedCard(name, { epithet: "虎のヒーロー", classId: "hero", elementId: "battle", subElementId: "earth", hp: 182, atk: 34, spd: 29, form: "beast", species: "tigerhero", skin: "#e8862a", hair: "#1a1a22", primary: "#e8862a", secondary: "#1a1a22", accent: "#ffffff", s1: ["タイガークロー", 260, "battle"], s2: ["野獣の咆哮", 75, "battle"], d2: "咆哮で衝撃波を放つ全体攻撃" });
}
export var QUEENROSE_NAMES = ["クイーン・ローズ", "クイーンローズ", "Queen Rose"];
export function queenroseCard(name) {
  return extraFixedCard(name, { epithet: "薔薇の女王ヒーロー", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 162, atk: 29, spd: 30, form: "humanoid", species: "queenrose", skin: "#ffe0d0", hair: "#c03a2a", primary: "#d92b3a", secondary: "#2e7d5b", accent: "#f2a0b5", s1: ["ローズウィップ", 235, "lovely"], s2: ["花びらシャワー", 85, "wind"], d2: "花びらを降らせる全体攻撃" });
}
export var DRAGONBANKER_NAMES = ["ドラゴン・バンカー", "ドラゴンバンカー", "Dragon Banker"];
export function dragonbankerCard(name) {
  return extraFixedCard(name, { epithet: "竜の銀行員ヒーロー", classId: "monster", elementId: "dragon", subElementId: "metal", hp: 195, atk: 35, spd: 25, form: "dragon", species: "dragonbanker", skin: "#2e7d5b", hair: "#f4c92f", primary: "#2e7d5b", secondary: "#f4c92f", accent: "#d92b3a", s1: ["ドラゴンブレス", 110, "dragon"], s2: ["金庫ガード回復", 120, "metal"], d1: "炎のブレスを吐く全体攻撃", d2: "味方1人のHPを回復する" });
}
export var EMMA_PN_NAMES = ["エマ（約ネバ）", "エマ・ネバーランド", "Emma (Neverland)"];
export function emmaPnCard(name) {
  return extraFixedCard(name, { epithet: "楽園を夢見る少女", classId: "hero", elementId: "brave", subElementId: "lovely", hp: 160, atk: 28, spd: 34, form: "humanoid", species: "emmapn", skin: "#ffe0d0", hair: "#e8862a", primary: "#ffffff", secondary: "#2e7d5b", accent: "#e8862a", s1: ["全力疾走タックル", 230, "brave"], s2: ["みんなへの声援", 70, "lovely"], d2: "味方全体を鼓舞する全体攻撃" });
}
export var NORMAN_NAMES = ["ノーマン", "ノーマン（約ネバ）", "ノーマン・ネバーランド", "Norman (Neverland)"];
export function normanCard(name) {
  return extraFixedCard(name, { epithet: "天才の策士", classId: "mage", elementId: "faker", subElementId: "light", hp: 155, atk: 29, spd: 30, form: "humanoid", species: "norman", skin: "#ffe0d0", hair: "#dfe6f5", primary: "#ffffff", secondary: "#26355e", accent: "#5a7fd9", s1: ["完璧な作戦弾", 250, "faker"], s2: ["鬼ごっこの罠", 200, "faker"], d1: "計算し尽くした一撃を放つ遠距離攻撃" });
}
export var RAY_NAMES = ["レイ（約ネバ）", "レイ・ネバーランド", "Ray (Neverland)"];
export function rayCard(name) {
  return extraFixedCard(name, { epithet: "図書室の策士", classId: "mage", elementId: "dark", subElementId: "normal", hp: 152, atk: 28, spd: 31, form: "humanoid", species: "ray", skin: "#ffe0d0", hair: "#23232e", primary: "#3a3f4a", secondary: "#ffffff", accent: "#23232e", s1: ["読書家の洞察弾", 240, "dark"], s2: ["焚き火の罠", 210, "flame"], d1: "相手の隙を突く遠距離攻撃" });
}
export var DONPN_NAMES = ["ドン（約ネバ）", "Don (Neverland)"];
export function donPnCard(name) {
  return extraFixedCard(name, { epithet: "熱血リーダー", classId: "hero", elementId: "battle", subElementId: "earth", hp: 170, atk: 30, spd: 28, form: "humanoid", species: "don", skin: "#8a5a3a", hair: "#1a1a22", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ドンの鉄拳", 245, "battle"], s2: ["投石スリング", 200, "earth"], d2: "石を投げつける遠距離攻撃" });
}
export var GILDA_NAMES = ["ギルダ", "Gilda"];
export function gildaCard(name) {
  return extraFixedCard(name, { epithet: "みんなの姉貴分", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 150, atk: 25, spd: 27, form: "humanoid", species: "gilda", skin: "#ffe0d0", hair: "#5a7a4a", primary: "#f4c92f", secondary: "#ffffff", accent: "#5a7a4a", s1: ["ギルダの平手", 215, "normal"], s2: ["お姉ちゃんの回復", 130, "lovely"], d2: "味方1人のHPを回復する" });
}
export var PHIL_PN_NAMES = ["フィル（約ネバ）", "Phil"];
export function philPnCard(name) {
  return extraFixedCard(name, { epithet: "最年少の天才", classId: "mage", elementId: "lovely", subElementId: "light", hp: 120, atk: 22, spd: 30, form: "humanoid", species: "philpn", skin: "#8a5a3a", hair: "#1a1a22", primary: "#2f9df4", secondary: "#ffffff", accent: "#f4c92f", s1: ["フィルの閃き弾", 200, "lovely"], s2: ["かくれんぼ", 150, "wind"], d1: "閃きの光を放つ遠距離攻撃" });
}
export var CONNIE_NAMES = ["コニー", "Connie"];
export function connieCard(name) {
  return extraFixedCard(name, { epithet: "リトルバーニーを抱いた少女", classId: "hero", elementId: "lovely", subElementId: "horror", hp: 125, atk: 21, spd: 25, form: "humanoid", species: "connie", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["バーニーアタック", 200, "lovely"], s2: ["お別れの花束", 180, "horror"] });
}
export var ANNAPN_NAMES = ["アンナ（約ネバ）", "Anna (Neverland)"];
export function annaPnCard(name) {
  return extraFixedCard(name, { epithet: "医術を学ぶ少女", classId: "priest", elementId: "light", subElementId: "normal", hp: 140, atk: 24, spd: 28, form: "humanoid", species: "annapn", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#d92b3a", accent: "#d92b3a", s1: ["救急処置アタック", 200, "light"], s2: ["薬草回復", 160, "light"], d2: "味方1人のHPを回復する" });
}
export var NAT_NAMES = ["ナット（約ネバ）", "ナット", "Nat"];
export function natCard(name) {
  return extraFixedCard(name, { epithet: "臆病な秀才", classId: "mage", elementId: "faker", subElementId: "normal", hp: 138, atk: 24, spd: 29, form: "humanoid", species: "nat", skin: "#f2c79b", hair: "#6d4c41", primary: "#2e7d5b", secondary: "#ffffff", accent: "#6d4c41", s1: ["ナットの計算弾", 210, "faker"], s2: ["震え声の作戦", 170, "normal"], d1: "計算で狙う遠距離攻撃" });
}
export var THOMA_NAMES = ["トーマ（約ネバ）", "Thoma"];
export function thomaCard(name) {
  return extraFixedCard(name, { epithet: "元気な弟分", classId: "hero", elementId: "wind", subElementId: "battle", hp: 135, atk: 25, spd: 32, form: "humanoid", species: "thoma", skin: "#8a5a3a", hair: "#1a1a22", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["トーマダッシュ", 215, "wind"], s2: ["木登りアタック", 190, "battle"] });
}
export var LANNION_NAMES = ["ラニオン", "Lannion"];
export function lannionCard(name) {
  return extraFixedCard(name, { epithet: "やんちゃな弟分", classId: "hero", elementId: "earth", subElementId: "battle", hp: 138, atk: 26, spd: 30, form: "humanoid", species: "lannion", skin: "#ffe0d0", hair: "#6d4c41", primary: "#2f9df4", secondary: "#ffffff", accent: "#6d4c41", s1: ["ラニオンキック", 220, "earth"], s2: ["泥んこアタック", 185, "earth"] });
}
export var ISABELLA_NAMES = ["イザベラ", "ママ・イザベラ", "Isabella"];
export function isabellaCard(name) {
  return extraFixedCard(name, { epithet: "GFハウスのママ", classId: "mage", elementId: "dark", subElementId: "faker", hp: 175, atk: 31, spd: 32, form: "humanoid", species: "isabella", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#9a5cf0", s1: ["ママの鉄の抱擁", 260, "dark"], s2: ["子守唄の幻惑", 190, "faker"], d2: "子守唄で惑わす遠距離攻撃" });
}
export var KRONE_NAMES = ["クローネ", "シスター・クローネ", "Krone"];
export function kroneCard(name) {
  return extraFixedCard(name, { epithet: "鬼ごっこの鬼", classId: "hero", elementId: "horror", subElementId: "battle", hp: 180, atk: 32, spd: 33, form: "humanoid", species: "krone", skin: "#8a5a3a", hair: "#1a1a22", primary: "#5a3a8a", secondary: "#ffffff", accent: "#9a5cf0", s1: ["クローネの怪力", 265, "horror"], s2: ["人形劇の罠", 200, "faker"] });
}
export var SARAH_NAMES = ["グランマ・サラ", "サラ（約ネバ）", "Sarah (Neverland)"];
export function sarahCard(name) {
  return extraFixedCard(name, { epithet: "ハウスの頂点", classId: "mage", elementId: "dark", subElementId: "horror", hp: 170, atk: 30, spd: 26, form: "humanoid", species: "sarah", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["グランマの威圧", 250, "dark"], s2: ["飼育の鞭", 220, "horror"] });
}
export var JEMIMA_NAMES = ["ジェミマ", "Jemima"];
export function jemimaCard(name) {
  return extraFixedCard(name, { epithet: "しっかり者の末っ子", classId: "hero", elementId: "lovely", subElementId: "normal", hp: 118, atk: 20, spd: 27, form: "humanoid", species: "jemima", skin: "#8a5a3a", hair: "#1a1a22", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ジェミマタックル", 190, "lovely"], s2: ["お手伝い回復", 110, "normal"], d2: "味方1人のHPを回復する" });
}
export var DOMINIC_NAMES = ["ドミニク", "Dominic"];
export function dominicCard(name) {
  return extraFixedCard(name, { epithet: "地図読みの少年", classId: "ranger", elementId: "normal", subElementId: "wind", hp: 132, atk: 24, spd: 29, form: "humanoid", species: "dominic", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["ドミニクの投石", 205, "normal"], s2: ["地形読み弾", 185, "wind"], d1: "石を投げる遠距離攻撃", d2: "地形を読んだ遠距離攻撃" });
}
export var ALICIA_NAMES = ["アリシア", "Alicia"];
export function aliciaCard(name) {
  return extraFixedCard(name, { epithet: "おてんば少女", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 122, atk: 22, spd: 31, form: "humanoid", species: "alicia", skin: "#ffe0d0", hair: "#e8862a", primary: "#f4c92f", secondary: "#ffffff", accent: "#e8862a", s1: ["アリシアキック", 200, "lovely"], s2: ["追いかけっこ", 175, "wind"] });
}
export var YVETTE_NAMES = ["イヴェット", "Yvette"];
export function yvetteCard(name) {
  return extraFixedCard(name, { epithet: "物知りな少女", classId: "mage", elementId: "faker", subElementId: "light", hp: 128, atk: 23, spd: 26, form: "humanoid", species: "yvette", skin: "#f2c79b", hair: "#23232e", primary: "#5a7fd9", secondary: "#ffffff", accent: "#5a7fd9", s1: ["イヴェットの知識弾", 205, "faker"], s2: ["百科の光", 180, "light"], d1: "知識の光を放つ遠距離攻撃" });
}
export var MARK_NAMES = ["マルク", "Mark (Neverland)"];
export function markPnCard(name) {
  return extraFixedCard(name, { epithet: "食いしん坊の少年", classId: "hero", elementId: "normal", subElementId: "earth", hp: 140, atk: 24, spd: 24, form: "humanoid", species: "mark", skin: "#ffe0d0", hair: "#6d4c41", primary: "#2f9df4", secondary: "#ffffff", accent: "#6d4c41", s1: ["マルクパンチ", 205, "normal"], s2: ["おかわりアタック", 180, "earth"] });
}
export var ROSSI_NAMES = ["ロッシー", "Rossi"];
export function rossiCard(name) {
  return extraFixedCard(name, { epithet: "眠たがりの少年", classId: "hero", elementId: "normal", subElementId: "dark", hp: 136, atk: 23, spd: 23, form: "humanoid", species: "rossi", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#5a6890", secondary: "#ffffff", accent: "#8a5a3a", s1: ["ロッシーの寝ぼけ頭突き", 210, "normal"], s2: ["夢うつつ", 170, "dark"] });
}
export var SHELLY_NAMES = ["シェリー", "Shelly"];
export function shellyCard(name) {
  return extraFixedCard(name, { epithet: "おしゃれな少女", classId: "hero", elementId: "lovely", subElementId: "light", hp: 124, atk: 21, spd: 28, form: "humanoid", species: "shelly", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#ffd7ec", s1: ["シェリーのビンタ", 195, "lovely"], s2: ["キラキラ弾", 175, "light"], d2: "きらめきを放つ遠距離攻撃" });
}
export var YUUGO_NAMES = ["ユウゴ", "Yuugo"];
export function yuugoCard(name) {
  return extraFixedCard(name, { epithet: "シェルターの生き残り", classId: "ranger", elementId: "battle", subElementId: "dark", hp: 178, atk: 33, spd: 29, form: "humanoid", species: "yuugo", skin: "#f2c79b", hair: "#3a3f4a", primary: "#3a3f4a", secondary: "#23232e", accent: "#d92b3a", s1: ["ユウゴの狙撃", 265, "battle"], s2: ["荒くれ者の鉄拳", 240, "battle"], d1: "銃で狙撃する遠距離攻撃" });
}
export var LUCAS_NAMES = ["ルーカス（約ネバ）", "Lucas (Neverland)"];
export function lucasCard(name) {
  return extraFixedCard(name, { epithet: "ゴールディ・ポンドの指導者", classId: "hero", elementId: "brave", subElementId: "battle", hp: 176, atk: 32, spd: 27, form: "humanoid", species: "lucas", skin: "#f2c79b", hair: "#6d4c41", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["ルーカスの指揮弾", 250, "brave"], s2: ["守護の構え回復", 130, "normal"], d1: "指揮とともに放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var SONJU_NAMES = ["ソンジュ", "Sonju"];
export function sonjuCard(name) {
  return extraFixedCard(name, { epithet: "鬼の王族", classId: "monster", elementId: "horror", subElementId: "dragon", hp: 195, atk: 35, spd: 31, form: "humanoid", species: "sonju", skin: "#c8b8a8", hair: "#23232e", primary: "#3a3f4a", secondary: "#8a2a2a", accent: "#d92b3a", s1: ["ソンジュの槍", 270, "horror"], s2: ["王族の狩り", 240, "dragon"] });
}
export var MUJIKA_NAMES = ["ムジカ", "Mujika"];
export function mujikaCard(name) {
  return extraFixedCard(name, { epithet: "邪血の少女", classId: "priest", elementId: "light", subElementId: "horror", hp: 150, atk: 26, spd: 30, form: "humanoid", species: "mujika", skin: "#dfe6f5", hair: "#b39ddb", primary: "#ffffff", secondary: "#b39ddb", accent: "#ffd7ec", s1: ["邪血の祈り弾", 220, "light"], s2: ["救済の回復", 170, "light"], d1: "祈りの光を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var LEWIS_NAMES = ["レウウィス", "レウウィス大公", "Lewis"];
export function lewisCard(name) {
  return extraFixedCard(name, { epithet: "最強の鬼貴族", classId: "monster", elementId: "horror", subElementId: "dark", hp: 200, atk: 37, spd: 33, form: "humanoid", species: "lewis", skin: "#3a3f4a", hair: "#23232e", primary: "#23232e", secondary: "#f4c92f", accent: "#f4c92f", s1: ["大公の爪撃", 290, "horror"], s2: ["狩りの愉悦", 250, "dark"] });
}
export var BAYON_NAMES = ["バイヨン", "バイヨン卿", "Bayon"];
export function bayonCard(name) {
  return extraFixedCard(name, { epithet: "ゴールディ・ポンドの主", classId: "monster", elementId: "horror", subElementId: "earth", hp: 196, atk: 34, spd: 24, form: "humanoid", species: "bayon", skin: "#5d4037", hair: "#23232e", primary: "#23232e", secondary: "#5d4037", accent: "#f4c92f", s1: ["バイヨンの巨拳", 275, "horror"], s2: ["狩猟場の支配", 220, "earth"] });
}
export var NOUS_NAMES = ["ノウス", "Nous"];
export function nousCard(name) {
  return extraFixedCard(name, { epithet: "双子の鬼・兄", classId: "monster", elementId: "horror", subElementId: "battle", hp: 180, atk: 32, spd: 28, form: "humanoid", species: "nous", skin: "#9aa5b8", hair: "#23232e", primary: "#3a3f4a", secondary: "#23232e", accent: "#d92b3a", s1: ["ノウスの双爪", 255, "horror"], s2: ["兄弟連携", 230, "battle"] });
}
export var NOUMA_NAMES = ["ノウマ", "Nouma"];
export function noumaCard(name) {
  return extraFixedCard(name, { epithet: "双子の鬼・妹", classId: "monster", elementId: "horror", subElementId: "wind", hp: 175, atk: 31, spd: 32, form: "humanoid", species: "nouma", skin: "#b39ddb", hair: "#23232e", primary: "#5a3a8a", secondary: "#23232e", accent: "#d92b3a", s1: ["ノウマの双爪", 250, "horror"], s2: ["疾風の狩り", 225, "wind"] });
}
export var LUCE_NAMES = ["ルーチェ", "Luce"];
export function lucePnCard(name) {
  return extraFixedCard(name, { epithet: "狩りを嗤う鬼", classId: "monster", elementId: "horror", subElementId: "faker", hp: 172, atk: 30, spd: 29, form: "humanoid", species: "luce", skin: "#c8b8a8", hair: "#8a2a2a", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["ルーチェの牙", 245, "horror"], s2: ["嗤う幻惑", 195, "faker"], d2: "幻惑を放つ遠距離攻撃" });
}
export var DAMDIN_NAMES = ["ダムディム", "Damdin"];
export function damdinCard(name) {
  return extraFixedCard(name, { epithet: "狩猟場の鬼", classId: "monster", elementId: "horror", subElementId: "earth", hp: 178, atk: 31, spd: 26, form: "humanoid", species: "damdin", skin: "#5a7a4a", hair: "#23232e", primary: "#3a3f4a", secondary: "#23232e", accent: "#e8862a", s1: ["ダムディムの剛腕", 255, "horror"], s2: ["地響き踏みつけ", 215, "earth"] });
}
export var PALVUS_NAMES = ["パルバス", "Palvus"];
export function palvusCard(name) {
  return extraFixedCard(name, { epithet: "貴族に仕える鬼", classId: "monster", elementId: "horror", subElementId: "metal", hp: 176, atk: 30, spd: 27, form: "humanoid", species: "palvus", skin: "#9aa5b8", hair: "#23232e", primary: "#26355e", secondary: "#23232e", accent: "#f4c92f", s1: ["パルバスの槍撃", 250, "horror"], s2: ["鉄壁の従者", 210, "metal"] });
}
export var PUPO_NAMES = ["プポ", "Pupo"];
export function pupoCard(name) {
  return extraFixedCard(name, { epithet: "小柄な鬼", classId: "monster", elementId: "horror", subElementId: "wind", hp: 150, atk: 27, spd: 35, form: "humanoid", species: "pupo", skin: "#e8c85a", hair: "#23232e", primary: "#2e7d5b", secondary: "#23232e", accent: "#d92b3a", s1: ["プポのちょっかい", 225, "horror"], s2: ["すばしっこい狩り", 200, "wind"] });
}
export var DOZZA_NAMES = ["ドッザ", "Dozza"];
export function dozzaCard(name) {
  return extraFixedCard(name, { epithet: "巨躯の鬼", classId: "monster", elementId: "horror", subElementId: "earth", hp: 194, atk: 34, spd: 21, form: "humanoid", species: "dozza", skin: "#8a5a3a", hair: "#23232e", primary: "#5d4037", secondary: "#23232e", accent: "#f4c92f", s1: ["ドッザの圧殺", 270, "horror"], s2: ["巨体の突進", 235, "earth"] });
}
export var LEGRAVALIMA_NAMES = ["レグラヴァリマ", "女王レグラヴァリマ", "Legravalima"];
export function legravalimaCard(name) {
  return extraFixedCard(name, { epithet: "鬼の女王", classId: "monster", elementId: "horror", subElementId: "dark", hp: 198, atk: 36, spd: 28, form: "humanoid", species: "legravalima", skin: "#dfe6f5", hair: "#23232e", primary: "#23232e", secondary: "#9a5cf0", accent: "#f4c92f", s1: ["女王の触手撃", 285, "horror"], s2: ["王都の威圧", 100, "dark"], d2: "威圧を放つ全体攻撃" });
}
export var GIRAN_NAMES = ["ギーラン", "ギーラン卿", "Giran"];
export function giranCard(name) {
  return extraFixedCard(name, { epithet: "反逆の貴族", classId: "monster", elementId: "horror", subElementId: "faker", hp: 185, atk: 33, spd: 27, form: "humanoid", species: "giran", skin: "#c8b8a8", hair: "#3a3f4a", primary: "#3a3f4a", secondary: "#8a2a2a", accent: "#f4c92f", s1: ["ギーランの復讐撃", 265, "horror"], s2: ["謀反の策謀", 210, "faker"], d2: "策謀の弾を放つ遠距離攻撃" });
}
export var PETER_NAMES = ["ピーター・ラートリー", "ピーター", "Peter Ratri"];
export function peterCard(name) {
  return extraFixedCard(name, { epithet: "ラートリー家当主", classId: "mage", elementId: "dark", subElementId: "faker", hp: 172, atk: 30, spd: 28, form: "humanoid", species: "peter", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#9a5cf0", s1: ["当主の制裁弾", 255, "dark"], s2: ["千年の策謀", 215, "faker"], d1: "制裁の弾を放つ遠距離攻撃" });
}
export var JAMES_NAMES = ["ジェームズ・ラートリー", "ウィリアム・ミネルヴァ", "ミネルヴァ", "James Ratri"];
export function jamesCard(name) {
  return extraFixedCard(name, { epithet: "約束の案内人", classId: "mage", elementId: "faker", subElementId: "light", hp: 160, atk: 27, spd: 27, form: "humanoid", species: "james", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["ミネルヴァの暗号弾", 235, "faker"], s2: ["希望のペン", 200, "light"], d1: "暗号の光を放つ遠距離攻撃" });
}
export var ANDREW_NAMES = ["アンドリュー", "Andrew"];
export function andrewCard(name) {
  return extraFixedCard(name, { epithet: "ラートリーの刺客", classId: "assassin", elementId: "dark", subElementId: "battle", hp: 174, atk: 32, spd: 30, form: "humanoid", species: "andrew", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["刺客の急所撃", 260, "dark"], s2: ["掃討の銃撃", 225, "battle"], d2: "銃で撃つ遠距離攻撃" });
}
export var SMEE_NAMES = ["スミー", "Smee"];
export function smeeCard(name) {
  return extraFixedCard(name, { epithet: "ミネルヴァの協力者", classId: "ranger", elementId: "normal", subElementId: "faker", hp: 158, atk: 27, spd: 28, form: "humanoid", species: "smee", skin: "#ffe0d0", hair: "#c0c8d4", primary: "#3a3f4a", secondary: "#ffffff", accent: "#5a7fd9", s1: ["スミーの援護射撃", 235, "normal"], s2: ["潜入工作", 195, "faker"], d1: "銃で撃つ遠距離攻撃" });
}
export var VINCENT_NAMES = ["ヴィンセント（約ネバ）", "Vincent (Neverland)"];
export function vincentCard(name) {
  return extraFixedCard(name, { epithet: "ノーマンの参謀", classId: "mage", elementId: "faker", subElementId: "dark", hp: 156, atk: 28, spd: 27, form: "humanoid", species: "vincent", skin: "#8a5a3a", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#5a7fd9", s1: ["参謀の分析弾", 240, "faker"], s2: ["冷静な指揮", 200, "dark"], d1: "分析の一弾を放つ遠距離攻撃" });
}
export var CISLO_NAMES = ["シスロ", "Cislo"];
export function cisloCard(name) {
  return extraFixedCard(name, { epithet: "ラムダの戦士", classId: "hero", elementId: "battle", subElementId: "earth", hp: 176, atk: 32, spd: 28, form: "humanoid", species: "cislo", skin: "#f2c79b", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#23232e", accent: "#d92b3a", s1: ["シスロの剛拳", 260, "battle"], s2: ["戦士の突撃", 230, "earth"] });
}
export var BARBARA_NAMES = ["バーバラ（約ネバ）", "Barbara (Neverland)"];
export function barbaraCard(name) {
  return extraFixedCard(name, { epithet: "ラムダの女戦士", classId: "hero", elementId: "battle", subElementId: "flame", hp: 172, atk: 31, spd: 29, form: "humanoid", species: "barbara", skin: "#ffe0d0", hair: "#c03a2a", primary: "#3a3f4a", secondary: "#23232e", accent: "#f4532a", s1: ["バーバラの棍棒", 255, "battle"], s2: ["怒りの一撃", 235, "flame"] });
}
export var ZAZIE_NAMES = ["ザジ", "Zazie"];
export function zazieCard(name) {
  return extraFixedCard(name, { epithet: "ラムダの怪物", classId: "monster", elementId: "horror", subElementId: "battle", hp: 186, atk: 34, spd: 34, form: "humanoid", species: "zazie", skin: "#dfe6f5", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["ザジの暴走撃", 270, "horror"], s2: ["紙袋の怪腕", 240, "battle"] });
}
export var HAYATO_NAMES = ["ハヤト（約ネバ）", "Hayato (Neverland)"];
export function hayatoPnCard(name) {
  return extraFixedCard(name, { epithet: "パラダイスの使者", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 158, atk: 28, spd: 35, form: "humanoid", species: "hayato", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#f4c92f", s1: ["ハヤトの速射", 235, "wind"], s2: ["俊足の伝令", 195, "wind"], d1: "素早く撃つ遠距離攻撃" });
}
export var JIN_NAMES = ["ジン（約ネバ）", "Jin (Neverland)"];
export function jinCard(name) {
  return extraFixedCard(name, { epithet: "パラダイスの狙撃手", classId: "ranger", elementId: "wind", subElementId: "dark", hp: 160, atk: 29, spd: 30, form: "humanoid", species: "jin", skin: "#f2c79b", hair: "#23232e", primary: "#3a3f4a", secondary: "#23232e", accent: "#2e7d5b", s1: ["ジンの狙撃", 245, "wind"], s2: ["静寂の一弾", 215, "dark"], d1: "銃で狙撃する遠距離攻撃" });
}
export var AYSHE_NAMES = ["アイシェ", "Ayshe"];
export function aysheCard(name) {
  return extraFixedCard(name, { epithet: "鬼と暮らす少女", classId: "ranger", elementId: "normal", subElementId: "horror", hp: 162, atk: 30, spd: 31, form: "humanoid", species: "ayshe", skin: "#f2c79b", hair: "#23232e", primary: "#5d4037", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["アイシェの狙撃", 255, "normal"], s2: ["猟犬との連携", 220, "horror"], d1: "銃で狙撃する遠距離攻撃" });
}
export var OLIVER_NAMES = ["オリバー（約ネバ）", "Oliver (Neverland)"];
export function oliverCard(name) {
  return extraFixedCard(name, { epithet: "ゴールディ・ポンドの少年兵", classId: "hero", elementId: "brave", subElementId: "battle", hp: 168, atk: 30, spd: 29, form: "humanoid", species: "oliver", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#26355e", secondary: "#ffffff", accent: "#d92b3a", s1: ["オリバーの銃撃", 245, "brave"], s2: ["仲間を守る盾", 210, "battle"], d1: "銃で撃つ遠距離攻撃" });
}
export var ZACKPN_NAMES = ["ザック（約ネバ）", "Zack (Neverland)"];
export function zackPnCard(name) {
  return extraFixedCard(name, { epithet: "頼れる衛生兵", classId: "priest", elementId: "normal", subElementId: "light", hp: 165, atk: 27, spd: 27, form: "humanoid", species: "zackpn", skin: "#8a5a3a", hair: "#1a1a22", primary: "#ffffff", secondary: "#d92b3a", accent: "#d92b3a", s1: ["ザックの救護アタック", 220, "normal"], s2: ["衛生兵の回復", 175, "light"], d2: "味方1人のHPを回復する" });
}
export var GILLIAN_NAMES = ["ジリアン", "Gillian"];
export function gillianCard(name) {
  return extraFixedCard(name, { epithet: "狙撃の少女", classId: "ranger", elementId: "wind", subElementId: "lovely", hp: 155, atk: 29, spd: 30, form: "humanoid", species: "gillian", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#2e7d5b", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ジリアンの狙撃", 250, "wind"], s2: ["おしゃべり連射", 205, "lovely"], d1: "銃で狙撃する遠距離攻撃" });
}
export var NIGEL_NAMES = ["ナイジェル", "Nigel"];
export function nigelCard(name) {
  return extraFixedCard(name, { epithet: "機械好きの少年", classId: "alchemist", elementId: "metal", subElementId: "thunder", hp: 158, atk: 28, spd: 26, form: "humanoid", species: "nigel", skin: "#ffe0d0", hair: "#6d4c41", primary: "#5a6890", secondary: "#ffffff", accent: "#f4c92f", s1: ["ナイジェルの電磁砲", 245, "metal"], s2: ["自作トラップ弾", 210, "thunder"], d1: "電磁砲を撃つ遠距離攻撃" });
}
export var VIOLET_NAMES = ["バイオレット（約ネバ）", "Violet (Neverland)"];
export function violetCard(name) {
  return extraFixedCard(name, { epithet: "潜入の少女", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 156, atk: 30, spd: 33, form: "humanoid", species: "violet", skin: "#ffe0d0", hair: "#5a3a8a", primary: "#3a3f4a", secondary: "#23232e", accent: "#9a5cf0", s1: ["バイオレットの潜入撃", 250, "dark"], s2: ["影の短剣", 220, "wind"] });
}
export var SONYA_NAMES = ["ソーニャ", "Sonya"];
export function sonyaCard(name) {
  return extraFixedCard(name, { epithet: "ゴールディ・ポンドの副リーダー", classId: "swordsman", elementId: "battle", subElementId: "brave", hp: 166, atk: 31, spd: 30, form: "humanoid", species: "sonya", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#ffffff", accent: "#5a7fd9", s1: ["ソーニャの剣撃", 255, "battle"], s2: ["副リーダーの指揮", 205, "brave"] });
}
export var THEO_NAMES = ["テオ", "Theo"];
export function theoCard(name) {
  return extraFixedCard(name, { epithet: "兄妹思いの少年", classId: "hero", elementId: "normal", subElementId: "earth", hp: 150, atk: 26, spd: 28, form: "humanoid", species: "theo", skin: "#f2c79b", hair: "#6d4c41", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["テオのパンチ", 225, "normal"], s2: ["守る勇気", 195, "earth"] });
}
export var ADAM_NAMES = ["アダム（約ネバ）", "Adam (Neverland)"];
export function adamCard(name) {
  return extraFixedCard(name, { epithet: "巨大な少年", classId: "hero", elementId: "battle", subElementId: "earth", hp: 190, atk: 33, spd: 22, form: "humanoid", species: "adam", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#3a3f4a", secondary: "#23232e", accent: "#f6e3c0", s1: ["アダムの怪力", 265, "battle"], s2: ["数字の歌", 180, "faker"], d2: "不思議な歌を歌う遠距離攻撃" });
}
export var SANDY_NAMES = ["サンディ", "Sandy"];
export function sandyCard(name) {
  return extraFixedCard(name, { epithet: "ゴールディ・ポンドの少年", classId: "hero", elementId: "normal", subElementId: "wind", hp: 152, atk: 26, spd: 29, form: "humanoid", species: "sandy", skin: "#8a5a3a", hair: "#1a1a22", primary: "#2f9df4", secondary: "#ffffff", accent: "#2f9df4", s1: ["サンディの銃撃", 230, "normal"], s2: ["連携アタック", 200, "wind"], d1: "銃で撃つ遠距離攻撃" });
}
export var PAULA_NAMES = ["ポーラ", "Paula"];
export function paulaCard(name) {
  return extraFixedCard(name, { epithet: "ゴールディ・ポンドの狙撃手", classId: "ranger", elementId: "wind", subElementId: "normal", hp: 150, atk: 28, spd: 29, form: "humanoid", species: "paula", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#3a3f4a", secondary: "#23232e", accent: "#d92b3a", s1: ["ポーラの狙撃", 245, "wind"], s2: ["冷静な一弾", 215, "normal"], d1: "銃で狙撃する遠距離攻撃" });
}
export var HELENA_NAMES = ["ヘレナ（約束のネバーランド）", "ヘレナ", "Helena"];
export function helenaCard(name) {
  return extraFixedCard(name, { epithet: "ゴールディ・ポンドの少女", classId: "priest", elementId: "light", subElementId: "normal", hp: 146, atk: 25, spd: 27, form: "humanoid", species: "helena", skin: "#ffe0d0", hair: "#b39ddb", primary: "#ffffff", secondary: "#f2a0b5", accent: "#b39ddb", s1: ["ヘレナの手当てアタック", 210, "light"], s2: ["看護の回復", 155, "light"], d2: "味方1人のHPを回復する" });
}
export var YVERK_NAMES = ["イヴェルク", "Yverk"];
export function yverkCard(name) {
  return extraFixedCard(name, { epithet: "王都の鬼貴族", classId: "monster", elementId: "horror", subElementId: "dark", hp: 188, atk: 33, spd: 29, form: "humanoid", species: "yverk", skin: "#9aa5b8", hair: "#23232e", primary: "#23232e", secondary: "#26355e", accent: "#f4c92f", s1: ["イヴェルクの爪撃", 265, "horror"], s2: ["貴族の狩り", 230, "dark"] });
}
export var ANONOKATA_NAMES = ["あのお方", "約束の神"];
export function anonokataCard(name) {
  return extraFixedCard(name, { epithet: "約束を司る神", classId: "monster", elementId: "horror", subElementId: "dark", hp: 200, atk: 36, spd: 30, form: "humanoid", species: "anonokata", skin: "#23232e", hair: "#23232e", primary: "#23232e", secondary: "#9a5cf0", accent: "#f4c92f", s1: ["約束の代償", 290, "horror"], s2: ["千年の孤独弾", 240, "dark"], d2: "孤独の力を放つ遠距離攻撃" });
}
export var RUDEUS_NAMES = ["ルーデウス・グレイラット", "ルーデウス", "ルディ", "Rudeus Greyrat"];
export function rudeusCard(name) {
  return extraFixedCard(name, { epithet: "本気で生きる転生者", classId: "mage", elementId: "water", subElementId: "earth", hp: 175, atk: 34, spd: 29, form: "humanoid", species: "rudeus", skin: "#ffe0d0", hair: "#6d4c41", primary: "#26355e", secondary: "#ffffff", accent: "#2f9df4", s1: ["岩砲弾", 270, "earth"], s2: ["泥沼", 190, "water"], d1: "岩の砲弾を撃ち出す遠距離攻撃", d2: "足元を泥沼に変える遠距離攻撃" });
}
export var ROXY_NAMES = ["ロキシー・ミグルディア", "ロキシー", "Roxy Migurdia"];
export function roxyCard(name) {
  return extraFixedCard(name, { epithet: "水王級魔術師の師匠", classId: "mage", elementId: "water", subElementId: "ice", hp: 150, atk: 31, spd: 27, form: "humanoid", species: "roxy", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7fd4e8", s1: ["水蒸爆弾", 250, "water"], s2: ["氷結領域", 90, "ice"], d1: "高圧の水を放つ遠距離攻撃", d2: "氷の領域を広げる全体攻撃" });
}
export var SYLPHY_NAMES = ["シルフィエット", "シルフィ", "フィッツ", "Sylphiette"];
export function sylphyCard(name) {
  return extraFixedCard(name, { epithet: "無詠唱の守護魔術師", classId: "mage", elementId: "wind", subElementId: "water", hp: 152, atk: 30, spd: 31, form: "humanoid", species: "sylphy", skin: "#ffe0d0", hair: "#a5d6a7", primary: "#ffffff", secondary: "#2e7d5b", accent: "#5ad2c8", s1: ["旋風斬", 240, "wind"], s2: ["治癒の雨回復", 160, "water"], d1: "風の刃を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var ERIS_NAMES = ["エリス・ボレアス・グレイラット", "Eris Boreas Greyrat"];
export function erisCard(name) {
  return extraFixedCard(name, { epithet: "狂剣王", classId: "swordsman", elementId: "battle", subElementId: "flame", hp: 178, atk: 35, spd: 33, form: "humanoid", species: "eris", skin: "#ffe0d0", hair: "#c03a2a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#f4532a", s1: ["光の太刀", 280, "battle"], s2: ["獣の猛攻", 240, "battle"] });
}
export var PAUL_NAMES = ["パウロ・グレイラット", "パウロ", "Paul Greyrat"];
export function paulCard(name) {
  return extraFixedCard(name, { epithet: "三流派の剣士", classId: "swordsman", elementId: "battle", subElementId: "normal", hp: 172, atk: 32, spd: 30, form: "humanoid", species: "paul", skin: "#f2c79b", hair: "#6d4c41", primary: "#3a3f4a", secondary: "#ffffff", accent: "#6d4c41", s1: ["三流派斬撃", 255, "battle"], s2: ["父の背中", 210, "normal"] });
}
export var ZENITH_NAMES = ["ゼニス・グレイラット", "ゼニス", "Zenith Greyrat"];
export function zenithCard(name) {
  return extraFixedCard(name, { epithet: "治癒の母", classId: "priest", elementId: "light", subElementId: "water", hp: 148, atk: 26, spd: 26, form: "humanoid", species: "zenith", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#f2a0b5", accent: "#ffd7ec", s1: ["ゼニスの聖光弾", 215, "light"], s2: ["母の治癒回復", 175, "light"], d1: "聖なる光を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var LILIA_NAMES = ["リーリャ・グレイラット", "リーリャ", "Lilia Greyrat"];
export function liliaCard(name) {
  return extraFixedCard(name, { epithet: "忠実なメイド剣士", classId: "swordsman", elementId: "battle", subElementId: "normal", hp: 158, atk: 29, spd: 28, form: "humanoid", species: "lilia", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#23232e", secondary: "#ffffff", accent: "#8a2a2a", s1: ["メイドの剣撃", 235, "battle"], s2: ["護衛の構え", 195, "normal"] });
}
export var NORN_NAMES = ["ノルン・グレイラット", "ノルン", "Norn Greyrat"];
export function nornCard(name) {
  return extraFixedCard(name, { epithet: "努力家の妹", classId: "swordsman", elementId: "battle", subElementId: "light", hp: 150, atk: 27, spd: 27, form: "humanoid", species: "norn", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["ノルンの剣撃", 230, "battle"], s2: ["生徒会長の号令", 90, "light"], d2: "号令を放つ全体攻撃" });
}
export var AISHA_NAMES = ["アイシャ・グレイラット", "アイシャ", "Aisha Greyrat"];
export function aishaCard(name) {
  return extraFixedCard(name, { epithet: "天才メイドの妹", classId: "mage", elementId: "earth", subElementId: "faker", hp: 146, atk: 28, spd: 29, form: "humanoid", species: "aisha", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#8a5a3a", s1: ["土槍弾", 235, "earth"], s2: ["完璧メイドの罠", 195, "faker"], d1: "土の槍を放つ遠距離攻撃" });
}
export var RUIJERD_NAMES = ["ルイジェルド・スペルディア", "ルイジェルド", "Ruijerd Superdia"];
export function ruijerdCard(name) {
  return extraFixedCard(name, { epithet: "義のスペルド族戦士", classId: "hero", elementId: "battle", subElementId: "wind", hp: 190, atk: 35, spd: 31, form: "humanoid", species: "ruijerd", skin: "#c8e6c9", hair: "#2e7d32", primary: "#3a3f4a", secondary: "#23232e", accent: "#d92b3a", s1: ["三叉槍の一撃", 275, "battle"], s2: ["子供を守る盾撃", 225, "battle"] });
}
export var GHISLAINE_NAMES = ["ギレーヌ・デドルディア", "ギレーヌ", "Ghislaine Dedoldia"];
export function ghislaineCard(name) {
  return extraFixedCard(name, { epithet: "剣王の獣族剣士", classId: "swordsman", elementId: "battle", subElementId: "earth", hp: 185, atk: 36, spd: 32, form: "humanoid", species: "ghislaine", skin: "#8a5a3a", hair: "#3a3f4a", primary: "#23232e", secondary: "#5d4037", accent: "#f4c92f", s1: ["剣王の斬撃", 285, "battle"], s2: ["獣の咆哮斬", 240, "earth"] });
}
export var ORSTED_NAMES = ["オルステッド", "龍神オルステッド", "Orsted"];
export function orstedCard(name) {
  return extraFixedCard(name, { epithet: "最強の龍神", classId: "hero", elementId: "dragon", subElementId: "dark", hp: 200, atk: 38, spd: 34, form: "humanoid", species: "orsted", skin: "#ffe0d0", hair: "#dfe6f5", primary: "#23232e", secondary: "#dfe6f5", accent: "#f4c92f", s1: ["龍神の闘気撃", 295, "dragon"], s2: ["龍門の衝撃弾", 250, "dark"], d2: "衝撃を放つ遠距離攻撃" });
}
export var HITOGAMI_NAMES = ["ヒトガミ", "人の神", "Hitogami"];
export function hitogamiCard(name) {
  return extraFixedCard(name, { epithet: "夢に囁く人の神", classId: "mage", elementId: "faker", subElementId: "light", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "hitogami", skin: "#ffffff", hair: "#ffffff", primary: "#ffffff", secondary: "#f4c92f", accent: "#f4c92f", s1: ["神の助言弾", 260, "faker"], s2: ["夢の幻惑", 100, "faker"], d1: "助言の光を放つ遠距離攻撃", d2: "夢で惑わす全体攻撃" });
}
export var PERUGIUS_NAMES = ["ペルギウス・ドーラ", "ペルギウス", "甲龍王ペルギウス", "Perugius Dola"];
export function perugiusCard(name) {
  return extraFixedCard(name, { epithet: "甲龍王", classId: "mage", elementId: "dragon", subElementId: "light", hp: 192, atk: 35, spd: 27, form: "humanoid", species: "perugius", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["甲龍王の召喚弾", 270, "dragon"], s2: ["空中要塞の砲撃", 95, "light"], d1: "精霊を召喚する遠距離攻撃", d2: "要塞の砲撃を放つ全体攻撃" });
}
export var BADIGADI_NAMES = ["バーディガーディ", "闘神バーディガーディ", "Badigadi"];
export function badigadiCard(name) {
  return extraFixedCard(name, { epithet: "笑う闘神", classId: "monster", elementId: "battle", subElementId: "dark", hp: 198, atk: 37, spd: 28, form: "humanoid", species: "badigadi", skin: "#5a3a8a", hair: "#23232e", primary: "#23232e", secondary: "#5a3a8a", accent: "#f4c92f", s1: ["闘神の六腕乱打", 290, "battle"], s2: ["豪快な笑撃", 230, "dark"] });
}
export var ATOFE_NAMES = ["アトーフェラトーフェ", "アトーフェ", "Atoferatofe"];
export function atofeCard(name) {
  return extraFixedCard(name, { epithet: "不死魔王", classId: "monster", elementId: "dark", subElementId: "battle", hp: 194, atk: 35, spd: 29, form: "humanoid", species: "atofe", skin: "#dfe6f5", hair: "#9a5cf0", primary: "#5a3a8a", secondary: "#23232e", accent: "#9a5cf0", s1: ["魔王の剛拳", 280, "dark"], s2: ["不死の再生回復", 150, "dark"], d2: "味方1人のHPを回復する" });
}
export var KISHIRIKA_NAMES = ["キシリカ・キシリス", "キシリカ", "魔界大帝キシリカ", "Kishirika Kishirisu"];
export function kishirikaCard(name) {
  return extraFixedCard(name, { epithet: "魔界大帝", classId: "mage", elementId: "dark", subElementId: "faker", hp: 165, atk: 31, spd: 32, form: "humanoid", species: "kishirika", skin: "#ffe0d0", hair: "#9a5cf0", primary: "#5a3a8a", secondary: "#23232e", accent: "#f2a0b5", s1: ["魔眼の魔力弾", 255, "dark"], s2: ["大帝の気まぐれ", 200, "faker"], d1: "魔力の弾を放つ遠距離攻撃" });
}
export var ZANOBA_NAMES = ["ザノバ・シーローン", "ザノバ", "Zanoba Shirone"];
export function zanobaCard(name) {
  return extraFixedCard(name, { epithet: "人形愛好家の神子", classId: "hero", elementId: "earth", subElementId: "battle", hp: 180, atk: 33, spd: 24, form: "humanoid", species: "zanoba", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["神子の怪力", 260, "earth"], s2: ["人形投げ弾", 215, "battle"], d2: "人形を投げる遠距離攻撃" });
}
export var CLIFF_NAMES = ["クリフ・グリモル", "クリフ", "Cliff Grimoire"];
export function cliffCard(name) {
  return extraFixedCard(name, { epithet: "法王の孫の神官", classId: "priest", elementId: "light", subElementId: "flame", hp: 158, atk: 29, spd: 27, form: "humanoid", species: "cliff", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#f4c92f", accent: "#f4c92f", s1: ["聖なる炎弾", 240, "light"], s2: ["神官の治癒回復", 155, "light"], d1: "聖なる炎を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var LINIA_NAMES = ["リニア・デドルディア", "リニア", "Linia Dedoldia"];
export function liniaCard(name) {
  return extraFixedCard(name, { epithet: "獣族の女王候補", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 168, atk: 30, spd: 32, form: "humanoid", species: "linia", skin: "#f2c79b", hair: "#e8c85a", primary: "#d92b3a", secondary: "#ffffff", accent: "#e8c85a", s1: ["リニアの猫パンチ", 245, "battle"], s2: ["女王の威嚇", 100, "lovely"], d2: "威嚇を放つ全体攻撃" });
}
export var PURSENA_NAMES = ["プルセナ・アドルディア", "プルセナ", "Pursena Adoldia"];
export function pursenaCard(name) {
  return extraFixedCard(name, { epithet: "食いしん坊な犬族姫", classId: "hero", elementId: "battle", subElementId: "earth", hp: 170, atk: 30, spd: 30, form: "humanoid", species: "pursena", skin: "#f2c79b", hair: "#8a5a3a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#8a5a3a", s1: ["プルセナの犬パンチ", 245, "battle"], s2: ["肉の匂いダッシュ", 205, "earth"] });
}
export var NANAHOSHI_NAMES = ["ナナホシ", "七星静香", "Nanahoshi Shizuka"];
export function nanahoshiCard(name) {
  return extraFixedCard(name, { epithet: "静かなる七星", classId: "mage", elementId: "faker", subElementId: "normal", hp: 130, atk: 24, spd: 25, form: "humanoid", species: "nanahoshi", skin: "#ffe0d0", hair: "#23232e", primary: "#ffffff", secondary: "#26355e", accent: "#5a7fd9", s1: ["魔道具の光弾", 220, "faker"], s2: ["帰還の研究", 180, "normal"], d1: "魔道具の光を放つ遠距離攻撃" });
}
export var ARIEL_NAMES = ["アリエル・アネモイ・アスラ", "アリエル", "Ariel Anemoi Asura"];
export function arielCard(name) {
  return extraFixedCard(name, { epithet: "アスラ第二王女", classId: "hero", elementId: "light", subElementId: "lovely", hp: 155, atk: 27, spd: 28, form: "humanoid", species: "ariel", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#f2a0b5", accent: "#f4c92f", s1: ["王女の気品弾", 230, "light"], s2: ["魅了の微笑み", 185, "lovely"], d1: "気品の光を放つ遠距離攻撃", d2: "微笑みで惑わす遠距離攻撃" });
}
export var LUKE_NAMES = ["ルーク・ノトス・グレイラット", "ルーク", "Luke Notos Greyrat"];
export function lukeCard(name) {
  return extraFixedCard(name, { epithet: "王女の騎士", classId: "knight", elementId: "battle", subElementId: "light", hp: 165, atk: 30, spd: 29, form: "humanoid", species: "luke", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["騎士の剣撃", 245, "battle"], s2: ["貴族の決闘", 215, "light"] });
}
export var ELINALISE_NAMES = ["エリナリーゼ・ドラゴンロード", "エリナリーゼ", "Elinalise Dragonroad"];
export function elinaliseCard(name) {
  return extraFixedCard(name, { epithet: "呪いのエルフ剣士", classId: "swordsman", elementId: "battle", subElementId: "lovely", hp: 168, atk: 31, spd: 31, form: "humanoid", species: "elinalise", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#d92b3a", secondary: "#ffffff", accent: "#ffd7ec", s1: ["エルフの剣舞", 250, "battle"], s2: ["魅惑の斬撃", 215, "lovely"] });
}
export var TALHAND_NAMES = ["タルハンド", "Talhand"];
export function talhandCard(name) {
  return extraFixedCard(name, { epithet: "岩のドワーフ戦士", classId: "hero", elementId: "earth", subElementId: "battle", hp: 182, atk: 31, spd: 22, form: "humanoid", species: "talhand", skin: "#f2c79b", hair: "#8a5a3a", primary: "#5d4037", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["ドワーフの斧撃", 255, "earth"], s2: ["岩壁の守り", 200, "earth"] });
}
export var SARAMT_NAMES = ["サラ（無職転生）", "Sara (Mushoku)"];
export function saraMtCard(name) {
  return extraFixedCard(name, { epithet: "カウンターアローの弓使い", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 155, atk: 29, spd: 31, form: "humanoid", species: "saramt", skin: "#ffe0d0", hair: "#e8862a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#e8862a", s1: ["サラの弓撃", 240, "wind"], s2: ["怒りの一矢", 215, "battle"], d1: "弓で撃つ遠距離攻撃" });
}
export var SUZANNE_NAMES = ["シュザンヌ", "Suzanne"];
export function suzanneCard(name) {
  return extraFixedCard(name, { epithet: "カウンターアローの副長", classId: "swordsman", elementId: "battle", subElementId: "normal", hp: 162, atk: 30, spd: 28, form: "humanoid", species: "suzanne", skin: "#f2c79b", hair: "#6d4c41", primary: "#3a3f4a", secondary: "#ffffff", accent: "#d92b3a", s1: ["シュザンヌの剣撃", 240, "battle"], s2: ["副長の指揮", 190, "normal"] });
}
export var PATRICE_NAMES = ["パトリス", "Patrice"];
export function patriceCard(name) {
  return extraFixedCard(name, { epithet: "カウンターアローの盾役", classId: "knight", elementId: "earth", subElementId: "battle", hp: 176, atk: 29, spd: 23, form: "humanoid", species: "patrice", skin: "#f2c79b", hair: "#23232e", primary: "#5a6890", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["盾バッシュ", 235, "earth"], s2: ["守りの壁", 195, "battle"] });
}
export var MIMIR_NAMES = ["ミミル", "Mimir"];
export function mimirCard(name) {
  return extraFixedCard(name, { epithet: "カウンターアローの治癒術師", classId: "priest", elementId: "light", subElementId: "water", hp: 145, atk: 25, spd: 26, form: "humanoid", species: "mimir", skin: "#ffe0d0", hair: "#b39ddb", primary: "#ffffff", secondary: "#b39ddb", accent: "#ffd7ec", s1: ["ミミルの聖光弾", 210, "light"], s2: ["治癒回復", 165, "light"], d1: "聖なる光を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var TIMOTHY_NAMES = ["ティモシー", "Timothy"];
export function timothyCard(name) {
  return extraFixedCard(name, { epithet: "カウンターアローの魔術師", classId: "mage", elementId: "flame", subElementId: "wind", hp: 150, atk: 29, spd: 27, form: "humanoid", species: "timothy", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#f4532a", s1: ["炎弾", 240, "flame"], s2: ["旋風弾", 210, "wind"], d1: "炎の弾を放つ遠距離攻撃", d2: "風の弾を放つ遠距離攻撃" });
}
export var JULIE_NAMES = ["ジュリエット", "ジュリ", "Juliette"];
export function julieCard(name) {
  return extraFixedCard(name, { epithet: "人形作りの弟子", classId: "alchemist", elementId: "earth", subElementId: "normal", hp: 128, atk: 23, spd: 25, form: "humanoid", species: "julie", skin: "#8a5a3a", hair: "#23232e", primary: "#5d4037", secondary: "#ffffff", accent: "#f4c92f", s1: ["ジュリの土弾", 205, "earth"], s2: ["人形の応援", 170, "normal"], d1: "土の弾を放つ遠距離攻撃" });
}
export var LAPLACE_NAMES = ["魔神ラプラス", "技神ラプラス", "Laplace"];
export function laplaceCard(name) {
  return extraFixedCard(name, { epithet: "魔神にして技神", classId: "monster", elementId: "dark", subElementId: "dragon", hp: 200, atk: 37, spd: 32, form: "humanoid", species: "laplace", skin: "#c8e6c9", hair: "#2e7d32", primary: "#23232e", secondary: "#2e7d32", accent: "#d92b3a", s1: ["魔神の魔力弾", 290, "dark"], s2: ["技神の武芸", 255, "dragon"], d1: "魔力の弾を放つ遠距離攻撃" });
}
export var GAL_NAMES = ["ガル・ファリオン", "剣神ガル・ファリオン", "Gal Farion"];
export function galCard(name) {
  return extraFixedCard(name, { epithet: "剣神", classId: "swordsman", elementId: "battle", subElementId: "light", hp: 190, atk: 36, spd: 35, form: "humanoid", species: "gal", skin: "#f2c79b", hair: "#c0c8d4", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["剣神の光の太刀", 290, "battle"], s2: ["無音の太刀", 250, "light"] });
}
export var ISOLTE_NAMES = ["イゾルテ・マックロード", "イゾルテ", "Isolte Maclod"];
export function isolteCard(name) {
  return extraFixedCard(name, { epithet: "水神流の剣士", classId: "swordsman", elementId: "water", subElementId: "battle", hp: 168, atk: 31, spd: 32, form: "humanoid", species: "isolte", skin: "#ffe0d0", hair: "#26355e", primary: "#2f9df4", secondary: "#ffffff", accent: "#7fd4e8", s1: ["水神流・反撃斬", 255, "water"], s2: ["流れる剣舞", 220, "water"] });
}
export var REIDA_NAMES = ["レイダ・リィア", "水神レイダ", "Reida Ryia"];
export function reidaCard(name) {
  return extraFixedCard(name, { epithet: "水神", classId: "swordsman", elementId: "water", subElementId: "light", hp: 180, atk: 33, spd: 33, form: "humanoid", species: "reida", skin: "#ffe0d0", hair: "#dfe6f5", primary: "#2f9df4", secondary: "#ffffff", accent: "#7fd4e8", s1: ["水神の太刀", 275, "water"], s2: ["剥奪剣界", 240, "water"] });
}
export var ALEK_NAMES = ["アレクサンダー・ライバック", "カルマン3世", "北神カルマン3世", "Alexander Rybak"];
export function alekCard(name) {
  return extraFixedCard(name, { epithet: "北神三代目", classId: "swordsman", elementId: "battle", subElementId: "dark", hp: 188, atk: 35, spd: 33, form: "humanoid", species: "alek", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#8a2a2a", accent: "#f4c92f", s1: ["北神流・奥義斬", 285, "battle"], s2: ["龍王剣の一閃", 250, "dark"] });
}
export var NINA_NAMES = ["ニーナ・ファリオン", "Nina Farion"];
export function ninaCard(name) {
  return extraFixedCard(name, { epithet: "剣神の娘", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 162, atk: 30, spd: 32, form: "humanoid", species: "nina", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#2a4d9b", secondary: "#ffffff", accent: "#5a7fd9", s1: ["ニーナの剣撃", 245, "battle"], s2: ["疾風の太刀", 215, "wind"] });
}
export var JINO_NAMES = ["ジーノ・ブリッツ", "Jino Britts"];
export function jinoCard(name) {
  return extraFixedCard(name, { epithet: "剣聖の若き剣士", classId: "swordsman", elementId: "battle", subElementId: "light", hp: 166, atk: 31, spd: 31, form: "humanoid", species: "jino", skin: "#f2c79b", hair: "#6d4c41", primary: "#3a3f4a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ジーノの光の太刀", 255, "battle"], s2: ["若き剣聖の一閃", 225, "light"] });
}
export var SAUROS_NAMES = ["サウロス・ボレアス・グレイラット", "サウロス", "Sauros Boreas Greyrat"];
export function saurosCard(name) {
  return extraFixedCard(name, { epithet: "フィットア領の領主", classId: "hero", elementId: "earth", subElementId: "battle", hp: 176, atk: 31, spd: 25, form: "humanoid", species: "sauros", skin: "#f2c79b", hair: "#c0c8d4", primary: "#5d4037", secondary: "#ffffff", accent: "#f4c92f", s1: ["領主の鉄拳", 250, "earth"], s2: ["豪放な叱咤", 100, "battle"], d2: "叱咤を放つ全体攻撃" });
}
export var PHILIP_NAMES = ["フィリップ・ボレアス・グレイラット", "フィリップ", "Philip Boreas Greyrat"];
export function philipCard(name) {
  return extraFixedCard(name, { epithet: "ボレアス家の当主", classId: "hero", elementId: "normal", subElementId: "faker", hp: 160, atk: 27, spd: 26, form: "humanoid", species: "philip", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["当主の剣撃", 230, "normal"], s2: ["政略の駆け引き", 195, "faker"], d2: "駆け引きで惑わす遠距離攻撃" });
}
export var HILDA_NAMES = ["ヒルダ・ボレアス・グレイラット", "ヒルダ", "Hilda Boreas Greyrat"];
export function hildaCard(name) {
  return extraFixedCard(name, { epithet: "ボレアス家の母", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 148, atk: 25, spd: 26, form: "humanoid", species: "hilda", skin: "#ffe0d0", hair: "#c03a2a", primary: "#5a3a8a", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ヒルダの平手", 220, "normal"], s2: ["母の心配", 180, "lovely"] });
}
export var PAX_NAMES = ["パックス・シーローン", "パックス", "Pax Shirone"];
export function paxCard(name) {
  return extraFixedCard(name, { epithet: "シーローンの王子", classId: "hero", elementId: "faker", subElementId: "dark", hp: 156, atk: 28, spd: 27, form: "humanoid", species: "pax", skin: "#ffe0d0", hair: "#23232e", primary: "#5a3a8a", secondary: "#ffffff", accent: "#9a5cf0", s1: ["王子の我儘弾", 235, "faker"], s2: ["歪んだ愛情", 205, "dark"], d1: "我儘な一弾を放つ遠距離攻撃" });
}
export var BENEDIKTE_NAMES = ["ベネディクト・シーローン", "ベネディクト", "Benedikte Shirone"];
export function benedikteCard(name) {
  return extraFixedCard(name, { epithet: "シーローンの王女", classId: "priest", elementId: "light", subElementId: "lovely", hp: 146, atk: 25, spd: 26, form: "humanoid", species: "benedikte", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#ffffff", secondary: "#f2a0b5", accent: "#ffd7ec", s1: ["王女の聖光弾", 215, "light"], s2: ["癒しの祈り回復", 155, "light"], d1: "聖なる光を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var ALMANFI_NAMES = ["アルマンフィ", "Arumanfi"];
export function alumanfiCard(name) {
  return extraFixedCard(name, { epithet: "光の精霊", classId: "monster", elementId: "light", subElementId: "thunder", hp: 160, atk: 30, spd: 36, form: "humanoid", species: "alumanfi", skin: "#ffe9a8", hair: "#ffe9a8", primary: "#ffe9a8", secondary: "#ffffff", accent: "#f4c92f", s1: ["光速の斬撃", 255, "light"], s2: ["稲妻弾", 220, "thunder"], d2: "稲妻を放つ遠距離攻撃" });
}
export var SYLVARIL_NAMES = ["シルヴァリル", "Sylvaril"];
export function sylvarilCard(name) {
  return extraFixedCard(name, { epithet: "風の精霊", classId: "monster", elementId: "wind", subElementId: "light", hp: 155, atk: 29, spd: 35, form: "humanoid", species: "sylvaril", skin: "#dfe6f5", hair: "#5ad2c8", primary: "#5ad2c8", secondary: "#ffffff", accent: "#7fd4e8", s1: ["旋風弾", 240, "wind"], s2: ["風の加護", 195, "light"], d1: "旋風を放つ遠距離攻撃" });
}
export var DARIUS_NAMES = ["ダリウス・シルバ・ガニウス", "ダリウス", "Darius Silva Ganius"];
export function dariusCard(name) {
  return extraFixedCard(name, { epithet: "アスラの上級大臣", classId: "mage", elementId: "dark", subElementId: "faker", hp: 162, atk: 28, spd: 24, form: "humanoid", species: "darius", skin: "#f2c79b", hair: "#c0c8d4", primary: "#23232e", secondary: "#5a3a8a", accent: "#9a5cf0", s1: ["大臣の策謀弾", 240, "dark"], s2: ["権力の圧力", 200, "faker"], d1: "策謀の弾を放つ遠距離攻撃" });
}
export var GRAVEL_NAMES = ["グラヴェル", "Grabel"];
export function gravelCard(name) {
  return extraFixedCard(name, { epithet: "アスラ第一王子", classId: "hero", elementId: "faker", subElementId: "normal", hp: 150, atk: 26, spd: 25, form: "humanoid", species: "gravel", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#5a3a8a", secondary: "#ffffff", accent: "#f4c92f", s1: ["王子の剣撃", 225, "faker"], s2: ["虚栄の一撃", 195, "normal"] });
}
export var PILEMON_NAMES = ["ピレモン・ノトス・グレイラット", "ピレモン", "Pilemon Notos Greyrat"];
export function pilemonCard(name) {
  return extraFixedCard(name, { epithet: "ノトス家の当主", classId: "hero", elementId: "faker", subElementId: "dark", hp: 158, atk: 27, spd: 26, form: "humanoid", species: "pilemon", skin: "#ffe0d0", hair: "#6d4c41", primary: "#23232e", secondary: "#ffffff", accent: "#9a5cf0", s1: ["ピレモンの剣撃", 230, "faker"], s2: ["裏切りの策", 200, "dark"], d2: "策を放つ遠距離攻撃" });
}
export var LUCY_MT_NAMES = ["ルーシー・グレイラット", "ルーシー", "Lucy Greyrat"];
export function lucyMtCard(name) {
  return extraFixedCard(name, { epithet: "グレイラットの長女", classId: "mage", elementId: "water", subElementId: "light", hp: 140, atk: 26, spd: 28, form: "humanoid", species: "lucymt", skin: "#ffe0d0", hair: "#6d4c41", primary: "#f2a0b5", secondary: "#ffffff", accent: "#ffd7ec", s1: ["ルーシーの水弾", 225, "water"], s2: ["長女の応援回復", 130, "light"], d1: "水の弾を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var LARA_NAMES = ["ララ・グレイラット", "ララ", "Lara Greyrat"];
export function laraCard(name) {
  return extraFixedCard(name, { epithet: "静かなる次女", classId: "mage", elementId: "wind", subElementId: "faker", hp: 138, atk: 26, spd: 29, form: "humanoid", species: "lara", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7fd4e8", s1: ["ララの風弾", 225, "wind"], s2: ["不思議な直感", 190, "faker"], d1: "風の弾を放つ遠距離攻撃" });
}
export var ARS_NAMES = ["アルス・グレイラット", "アルス", "Ars Greyrat"];
export function arsCard(name) {
  return extraFixedCard(name, { epithet: "グレイラットの長男", classId: "swordsman", elementId: "battle", subElementId: "flame", hp: 152, atk: 28, spd: 29, form: "humanoid", species: "ars", skin: "#ffe0d0", hair: "#c03a2a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#f4532a", s1: ["アルスの剣撃", 235, "battle"], s2: ["若き猛攻", 205, "flame"] });
}
export var ZENZEN_NAMES = ["前世の男", "ルーデウスの前世"];
export function zenzenCard(name) {
  return extraFixedCard(name, { epithet: "前世の無職", classId: "hero", elementId: "normal", subElementId: "dark", hp: 135, atk: 20, spd: 20, form: "humanoid", species: "zenzen", skin: "#f2c79b", hair: "#23232e", primary: "#3a3f4a", secondary: "#23232e", accent: "#5a6890", s1: ["後悔の一撃", 190, "normal"], s2: ["本気の決意", 230, "brave"] });
}
export var MINITONA_NAMES = ["ミニトーナ", "Minitona"];
export function minitonaCard(name) {
  return extraFixedCard(name, { epithet: "ドルディア村の少女", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 130, atk: 23, spd: 30, form: "humanoid", species: "minitona", skin: "#f2c79b", hair: "#e8c85a", primary: "#f2a0b5", secondary: "#ffffff", accent: "#e8c85a", s1: ["ミニトーナの爪撃", 210, "lovely"], s2: ["村の応援", 90, "wind"], d2: "応援を放つ全体攻撃" });
}
export var ROX_NAMES = ["ロクス・ミグルディア", "ロクス", "Rox Migurdia"];
export function roxCard(name) {
  return extraFixedCard(name, { epithet: "ミグルド族の父", classId: "ranger", elementId: "water", subElementId: "normal", hp: 158, atk: 28, spd: 28, form: "humanoid", species: "rox", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#3a3f4a", accent: "#7fd4e8", s1: ["ロクスの槍撃", 235, "water"], s2: ["父の見守り", 190, "normal"] });
}
export var ROKARI_NAMES = ["ロカリー・ミグルディア", "ロカリー", "Rokari Migurdia"];
export function rokariCard(name) {
  return extraFixedCard(name, { epithet: "ミグルド族の母", classId: "priest", elementId: "water", subElementId: "light", hp: 144, atk: 24, spd: 26, form: "humanoid", species: "rokari", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#ffffff", secondary: "#2a4d9b", accent: "#7fd4e8", s1: ["ロカリーの水弾", 210, "water"], s2: ["母の癒し回復", 150, "light"], d1: "水の弾を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var NAOFUMI_NAMES = ["岩谷尚文", "尚文", "盾の勇者", "Naofumi Iwatani"];
export function naofumiCard(name) {
  return extraFixedCard(name, { epithet: "盾の勇者", classId: "knight", elementId: "normal", subElementId: "dark", hp: 195, atk: 18, spd: 26, form: "humanoid", species: "naofumi", skin: "#ffe0d0", hair: "#23232e", primary: "#2e7d5b", secondary: "#3a3f4a", accent: "#2e7d5b", s1: ["エアストシールド", 190, "normal"], s2: ["レイジシールド", 110, "dark"], d2: "憤怒の炎で反撃する全体攻撃" });
}
export var RAPHTALIA_NAMES = ["ラフタリア", "Raphtalia"];
export function raphtaliaCard(name) {
  return extraFixedCard(name, { epithet: "尚文の剣", classId: "swordsman", elementId: "battle", subElementId: "light", hp: 168, atk: 32, spd: 34, form: "humanoid", species: "raphtalia", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a5a3a", s1: ["ラフタリアの剣撃", 260, "battle"], s2: ["幻影剣", 220, "light"], d2: "幻影とともに斬る遠距離攻撃" });
}
export var FILO_NAMES = ["フィーロ", "Filo"];
export function filoCard(name) {
  return extraFixedCard(name, { epithet: "フィロリアルクイーン候補", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 172, atk: 33, spd: 36, form: "humanoid", species: "filo", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#f2a0b5", accent: "#f2a0b5", s1: ["フィーロの蹴り", 265, "wind"], s2: ["ツバメ返し", 230, "wind"] });
}
export var MELTY_NAMES = ["メルティ・Q・メルロマルク", "メルティ", "Melty Q Melromarc"];
export function meltyCard(name) {
  return extraFixedCard(name, { epithet: "メルロマルク第二王女", classId: "mage", elementId: "water", subElementId: "light", hp: 148, atk: 27, spd: 28, form: "humanoid", species: "melty", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7fd4e8", s1: ["メルティの水弾", 235, "water"], s2: ["王女の治癒回復", 140, "light"], d1: "水の弾を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var MOTOYASU_NAMES = ["北村元康", "元康", "槍の勇者", "Motoyasu Kitamura"];
export function motoyasuCard(name) {
  return extraFixedCard(name, { epithet: "槍の勇者", classId: "dragoon", elementId: "battle", subElementId: "flame", hp: 175, atk: 33, spd: 29, form: "humanoid", species: "motoyasu", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4532a", s1: ["槍の勇者の突撃", 265, "battle"], s2: ["炎の槍弾", 230, "flame"], d2: "炎の槍を放つ遠距離攻撃" });
}
export var ITSUKI_NAMES = ["川澄樹", "樹", "弓の勇者", "Itsuki Kawasumi"];
export function itsukiCard(name) {
  return extraFixedCard(name, { epithet: "弓の勇者", classId: "ranger", elementId: "wind", subElementId: "faker", hp: 160, atk: 31, spd: 30, form: "humanoid", species: "itsuki", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#5ad2c8", s1: ["弓の勇者の一矢", 255, "wind"], s2: ["正義の裁き矢", 220, "faker"], d1: "弓で撃つ遠距離攻撃", d2: "裁きの矢を放つ遠距離攻撃" });
}
export var REN_NAMES = ["天木錬", "錬", "剣の勇者", "Ren Amaki"];
export function renCard(name) {
  return extraFixedCard(name, { epithet: "剣の勇者", classId: "swordsman", elementId: "battle", subElementId: "thunder", hp: 168, atk: 33, spd: 32, form: "humanoid", species: "ren", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["剣の勇者の斬撃", 260, "battle"], s2: ["雷鳴剣弾", 225, "thunder"], d2: "雷の剣を放つ遠距離攻撃" });
}
export var MALTY_NAMES = ["マルティ・S・メルロマルク", "マイン（盾の勇者）", "ビッチ", "Malty S Melromarc"];
export function maltyCard(name) {
  return extraFixedCard(name, { epithet: "悪意の第一王女", classId: "mage", elementId: "faker", subElementId: "flame", hp: 152, atk: 28, spd: 27, form: "humanoid", species: "malty", skin: "#ffe0d0", hair: "#c03a2a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#f4532a", s1: ["マルティの炎弾", 240, "faker"], s2: ["冤罪の罠", 100, "faker"], d1: "炎の弾を放つ遠距離攻撃", d2: "罠で惑わす全体攻撃" });
}
export var AULTCRAY_NAMES = ["オルトレイ・メルロマルク32世", "国王オルトレイ", "Aultcray Melromarc"];
export function aultcrayCard(name) {
  return extraFixedCard(name, { epithet: "メルロマルク国王", classId: "hero", elementId: "faker", subElementId: "dark", hp: 165, atk: 28, spd: 24, form: "humanoid", species: "aultcray", skin: "#f2c79b", hair: "#c0c8d4", primary: "#5a3a8a", secondary: "#f4c92f", accent: "#f4c92f", s1: ["国王の権杖撃", 235, "faker"], s2: ["理不尽な断罪", 100, "dark"], d2: "断罪を放つ全体攻撃" });
}
export var MIRELLIA_NAMES = ["ミレリア・Q・メルロマルク", "ミレリア", "女王ミレリア", "Mirellia Q Melromarc"];
export function mirelliaCard(name) {
  return extraFixedCard(name, { epithet: "メルロマルク女王", classId: "mage", elementId: "ice", subElementId: "light", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "mirellia", skin: "#ffe0d0", hair: "#b39ddb", primary: "#5a3a8a", secondary: "#ffffff", accent: "#7fd4e8", s1: ["女王の氷弾", 250, "ice"], s2: ["影の報告弾", 210, "dark"], d1: "氷の弾を放つ遠距離攻撃", d2: "影の情報を放つ遠距離攻撃" });
}
export var ERHARD_NAMES = ["エルハルト", "武器屋エルハルト", "Erhard"];
export function erhardCard(name) {
  return extraFixedCard(name, { epithet: "気前のいい武器屋", classId: "hero", elementId: "earth", subElementId: "battle", hp: 172, atk: 30, spd: 25, form: "humanoid", species: "erhard", skin: "#f2c79b", hair: "#6d4c41", primary: "#5d4037", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["鍛冶屋の鉄槌", 245, "earth"], s2: ["武器の試し斬り", 215, "battle"] });
}
export var LARC_NAMES = ["ラルクベルク", "ラルク", "L'Arc Berg"];
export function larcCard(name) {
  return extraFixedCard(name, { epithet: "鎌の勇者", classId: "hero", elementId: "battle", subElementId: "wind", hp: 178, atk: 34, spd: 30, form: "humanoid", species: "larc", skin: "#f2c79b", hair: "#c03a2a", primary: "#8a2a2a", secondary: "#23232e", accent: "#d92b3a", s1: ["ラルクの大鎌斬", 270, "battle"], s2: ["旋風鎌弾", 230, "wind"], d2: "旋風を放つ遠距離攻撃" });
}
export var GLASS_NAMES = ["グラス（盾の勇者）", "Glass (Shield Hero)"];
export function glassCard(name) {
  return extraFixedCard(name, { epithet: "扇の眷属器使い", classId: "hero", elementId: "wind", subElementId: "dark", hp: 170, atk: 32, spd: 33, form: "humanoid", species: "glass", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#f2a0b5", s1: ["グラスの扇撃", 255, "wind"], s2: ["逆式・雪月花", 235, "dark"] });
}
export var THERIS_NAMES = ["テリス・アレキサンドライト", "テリス", "Therese Alexanderite"];
export function therisCard(name) {
  return extraFixedCard(name, { epithet: "宝石を愛する魔術師", classId: "mage", elementId: "flame", subElementId: "light", hp: 156, atk: 29, spd: 28, form: "humanoid", species: "theris", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#ffd7ec", s1: ["テリスの炎弾", 245, "flame"], s2: ["宝石の輝き弾", 215, "light"], d1: "炎の弾を放つ遠距離攻撃", d2: "宝石の光を放つ遠距離攻撃" });
}
export var KIZUNA_NAMES = ["風山絆奈", "キズナ", "狩猟具の勇者", "Kazayama Kizuna"];
export function kizunaCard(name) {
  return extraFixedCard(name, { epithet: "狩猟具の勇者", classId: "ranger", elementId: "water", subElementId: "battle", hp: 165, atk: 31, spd: 31, form: "humanoid", species: "kizuna", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#2f9df4", secondary: "#ffffff", accent: "#f4c92f", s1: ["キズナの釣り上げ", 250, "water"], s2: ["大物狙いの一投", 220, "battle"], d1: "釣り竿を放つ遠距離攻撃" });
}
export var RISHIA_NAMES = ["リーシア・アイヴィーレッド", "リーシア", "Rishia Ivyred"];
export function rishiaCard(name) {
  return extraFixedCard(name, { epithet: "努力家の侍女剣士", classId: "swordsman", elementId: "battle", subElementId: "light", hp: 150, atk: 27, spd: 29, form: "humanoid", species: "rishia", skin: "#ffe0d0", hair: "#a5d6a7", primary: "#2e7d5b", secondary: "#ffffff", accent: "#5ad2c8", s1: ["リーシアの剣撃", 230, "battle"], s2: ["気の爆発弾", 240, "light"], d2: "気を放つ遠距離攻撃" });
}
export var ETHNOBALT_NAMES = ["エスノバルト", "Ethnobalt"];
export function ethnobaltCard(name) {
  return extraFixedCard(name, { epithet: "船の眷属器使い", classId: "hero", elementId: "water", subElementId: "wind", hp: 162, atk: 29, spd: 27, form: "beast", species: "ethnobalt", skin: "#dfe6f5", hair: "#dfe6f5", primary: "#26355e", secondary: "#ffffff", accent: "#7fd4e8", s1: ["エスノバルトの船撃", 240, "water"], s2: ["航海の嵐弾", 210, "wind"], d2: "嵐を呼ぶ遠距離攻撃" });
}
export var SAIN_NAMES = ["セイン・ロック", "セイン", "裁縫具の勇者", "Sain Locke"];
export function sainCard(name) {
  return extraFixedCard(name, { epithet: "裁縫具の勇者", classId: "assassin", elementId: "dark", subElementId: "wind", hp: 158, atk: 30, spd: 33, form: "humanoid", species: "sain", skin: "#ffe0d0", hair: "#b39ddb", primary: "#5a3a8a", secondary: "#23232e", accent: "#9a5cf0", s1: ["セインの鋏撃", 250, "dark"], s2: ["糸の縫合", 120, "wind"], d2: "味方1人のHPを回復する" });
}
export var RATO_NAMES = ["ラトティル・アンスレイア", "ラト", "Ratotille Anthreya"];
export function ratoCard(name) {
  return extraFixedCard(name, { epithet: "魔物を愛する錬金術師", classId: "alchemist", elementId: "earth", subElementId: "faker", hp: 154, atk: 28, spd: 28, form: "humanoid", species: "rato", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#f4c92f", s1: ["ラトの薬品弾", 235, "earth"], s2: ["魔物改造ビーム", 205, "faker"], d1: "薬品を放つ遠距離攻撃", d2: "改造光線を放つ遠距離攻撃" });
}
export var ECLAIR_NAMES = ["エクレール・シーエット", "エクレール", "Eclair Seaetto"];
export function eclairCard(name) {
  return extraFixedCard(name, { epithet: "真っ直ぐな女騎士", classId: "knight", elementId: "battle", subElementId: "light", hp: 166, atk: 30, spd: 29, form: "humanoid", species: "eclair", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["エクレールの剣撃", 245, "battle"], s2: ["騎士の突撃", 215, "light"] });
}
export var SADINA_NAMES = ["サディナ", "Sahadina"];
export function sadinaCard(name) {
  return extraFixedCard(name, { epithet: "酒豪のシャチ族剣士", classId: "swordsman", elementId: "water", subElementId: "thunder", hp: 176, atk: 32, spd: 30, form: "humanoid", species: "sadina", skin: "#dfe6f5", hair: "#23232e", primary: "#23232e", secondary: "#dfe6f5", accent: "#f4c92f", s1: ["サディナの雷剣", 260, "water"], s2: ["酒豪の宴撃", 215, "thunder"], d2: "雷を放つ遠距離攻撃" });
}
export var ATLASH_NAMES = ["アトラ・フェイオン", "アトラ", "Atla Fayon"];
export function atlaCard(name) {
  return extraFixedCard(name, { epithet: "盲目の白虎族少女", classId: "hero", elementId: "battle", subElementId: "light", hp: 158, atk: 31, spd: 31, form: "humanoid", species: "atlash", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#f2a0b5", accent: "#ffd7ec", s1: ["アトラの拳撃", 250, "battle"], s2: ["心眼の一撃", 230, "light"] });
}
export var FOHL_NAMES = ["フォウル・フェイオン", "フォウル", "Fohl Fayon"];
export function fohlCard(name) {
  return extraFixedCard(name, { epithet: "妹思いの白虎族少年", classId: "hero", elementId: "battle", subElementId: "earth", hp: 170, atk: 31, spd: 29, form: "humanoid", species: "fohl", skin: "#f2c79b", hair: "#ffffff", primary: "#3a3f4a", secondary: "#ffffff", accent: "#f4c92f", s1: ["フォウルの拳撃", 250, "battle"], s2: ["守護の猛攻", 220, "earth"] });
}
export var FITORIA_NAMES = ["フィトリア", "Fitoria"];
export function fitoriaCard(name) {
  return extraFixedCard(name, { epithet: "フィロリアルクイーン", classId: "monster", elementId: "wind", subElementId: "light", hp: 192, atk: 34, spd: 32, form: "bird", species: "fitoria", skin: "#ffffff", hair: "#f2a0b5", primary: "#ffffff", secondary: "#f2a0b5", accent: "#f4c92f", s1: ["フィトリアの蹴撃", 270, "wind"], s2: ["女王の旋風弾", 235, "light"], d2: "旋風を放つ遠距離攻撃" });
}
export var GAELION_NAMES = ["ガエリオン", "Gaelion"];
export function gaelionCard(name) {
  return extraFixedCard(name, { epithet: "竜帝の欠片を持つ竜", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 190, atk: 34, spd: 28, form: "dragon", species: "gaelion", skin: "#5a3a8a", hair: "#23232e", primary: "#5a3a8a", secondary: "#23232e", accent: "#9a5cf0", s1: ["ガエリオンのブレス", 110, "dragon"], s2: ["竜帝の咆哮", 85, "dark"], d1: "ブレスを吐く全体攻撃", d2: "咆哮を放つ全体攻撃" });
}
export var WYNDIA_NAMES = ["ウィンディア", "Wyndia"];
export function wyndiaCard(name) {
  return extraFixedCard(name, { epithet: "竜を愛する少女", classId: "hero", elementId: "dragon", subElementId: "lovely", hp: 146, atk: 25, spd: 28, form: "humanoid", species: "wyndia", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#ffd7ec", s1: ["ウィンディアの鞭", 215, "dragon"], s2: ["竜への愛情回復", 135, "lovely"], d2: "味方1人のHPを回復する" });
}
export var KEEL_NAMES = ["キール", "Keel"];
export function keelCard(name) {
  return extraFixedCard(name, { epithet: "ルロロナ村の少年", classId: "hero", elementId: "battle", subElementId: "normal", hp: 148, atk: 27, spd: 30, form: "humanoid", species: "keel", skin: "#f2c79b", hair: "#6d4c41", primary: "#2e7d5b", secondary: "#ffffff", accent: "#e8862a", s1: ["キールの剣撃", 230, "battle"], s2: ["村を守る盾", 200, "normal"] });
}
export var IMIYA_NAMES = ["イミヤ", "Imiya"];
export function imiyaCard(name) {
  return extraFixedCard(name, { epithet: "ルロロナ村の少女", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 138, atk: 24, spd: 27, form: "humanoid", species: "imiya", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#f4c92f", secondary: "#ffffff", accent: "#f2a0b5", s1: ["イミヤのアタック", 210, "normal"], s2: ["お手伝い回復", 120, "lovely"], d2: "味方1人のHPを回復する" });
}
export var KYO_NAMES = ["キョウ・エスニナ", "キョウ", "Kyo Ethnina"];
export function kyoCard(name) {
  return extraFixedCard(name, { epithet: "霊亀を操る眷属器使い", classId: "mage", elementId: "dark", subElementId: "faker", hp: 168, atk: 31, spd: 28, form: "humanoid", species: "kyo", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#9a5cf0", s1: ["キョウの本撃", 255, "dark"], s2: ["霊亀の使役弾", 220, "faker"], d1: "本の力を放つ遠距離攻撃" });
}
export var OST_NAMES = ["オスト・ホライ", "オスト", "Ost Hourai"];
export function ostCard(name) {
  return extraFixedCard(name, { epithet: "霊亀の心核", classId: "mage", elementId: "earth", subElementId: "light", hp: 160, atk: 28, spd: 26, form: "humanoid", species: "ost", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#f4c92f", s1: ["オストの重力弾", 245, "earth"], s2: ["心核の祈り回復", 140, "light"], d1: "重力の弾を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var REIKI_NAMES = ["霊亀", "霊亀（盾の勇者）"];
export function reikiCard(name) {
  return extraFixedCard(name, { epithet: "国を喰らう霊獣", classId: "monster", elementId: "earth", subElementId: "dark", hp: 200, atk: 34, spd: 20, form: "beast", species: "reiki", skin: "#2e7d5b", hair: "#23232e", primary: "#2e7d5b", secondary: "#5d4037", accent: "#f4c92f", s1: ["霊亀の重力砲", 270, "earth"], s2: ["背中の砲台斉射", 90, "dark"], d1: "重力砲を放つ遠距離攻撃", d2: "砲台を一斉に撃つ全体攻撃" });
}
export var TAKT_NAMES = ["タクト・アルサホルン・フォーブレイ", "タクト", "Takt Alsaholn Faubrey"];
export function taktCard(name) {
  return extraFixedCard(name, { epithet: "フォーブレイの簒奪者", classId: "hero", elementId: "faker", subElementId: "dark", hp: 172, atk: 31, spd: 28, form: "humanoid", species: "takt", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#5a3a8a", secondary: "#ffffff", accent: "#f4c92f", s1: ["タクトの鞭撃", 250, "faker"], s2: ["簒奪の号令", 100, "dark"], d2: "号令を放つ全体攻撃" });
}
export var MEDIA_NAMES = ["メディア・シルエット", "女神メディア"];
export function mediaShCard(name) {
  return extraFixedCard(name, { epithet: "波を操る女神", classId: "monster", elementId: "dark", subElementId: "horror", hp: 196, atk: 35, spd: 30, form: "humanoid", species: "mediash", skin: "#dfe6f5", hair: "#9a5cf0", primary: "#23232e", secondary: "#9a5cf0", accent: "#f4c92f", s1: ["女神の波動弾", 285, "dark"], s2: ["世界の書き換え", 230, "horror"], d1: "波動を放つ遠距離攻撃" });
}
export var ELENA_SH_NAMES = ["エレナ（盾の勇者）", "元康の仲間エレナ"];
export function elenaShCard(name) {
  return extraFixedCard(name, { epithet: "元康の仲間の魔術師", classId: "mage", elementId: "flame", subElementId: "faker", hp: 146, atk: 26, spd: 27, form: "humanoid", species: "elenash", skin: "#ffe0d0", hair: "#e8862a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#f4532a", s1: ["エレナの炎弾", 230, "flame"], s2: ["打算の一撃", 195, "faker"], d1: "炎の弾を放つ遠距離攻撃" });
}
export var WITSU_NAMES = ["イツキの仲間ウェルト", "ウェルト"];
export function weltoCard(name) {
  return extraFixedCard(name, { epithet: "樹の仲間の戦士", classId: "hero", elementId: "battle", subElementId: "normal", hp: 156, atk: 28, spd: 27, form: "humanoid", species: "welto", skin: "#f2c79b", hair: "#6d4c41", primary: "#3a3f4a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ウェルトの剣撃", 235, "battle"], s2: ["仲間の援護", 200, "normal"] });
}
export var ROMINA_NAMES = ["ロミナ", "Romina"];
export function rominaCard(name) {
  return extraFixedCard(name, { epithet: "絆の世界の鍛冶師", classId: "alchemist", elementId: "earth", subElementId: "flame", hp: 150, atk: 27, spd: 26, form: "humanoid", species: "romina", skin: "#f2c79b", hair: "#c03a2a", primary: "#5d4037", secondary: "#ffffff", accent: "#f4532a", s1: ["ロミナの鉄槌", 230, "earth"], s2: ["鍛冶の炎弾", 205, "flame"], d2: "炎の弾を放つ遠距離攻撃" });
}
export var CHRIS_NAMES = ["クリス（盾の勇者）", "Chris (Shield Hero)"];
export function chrisCard(name) {
  return extraFixedCard(name, { epithet: "キズナのペンギン", classId: "monster", elementId: "water", subElementId: "ice", hp: 130, atk: 24, spd: 29, form: "bird", species: "chris", skin: "#23232e", hair: "#ffffff", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["クリスのくちばし", 215, "water"], s2: ["氷のつらら弾", 195, "ice"], d2: "つららを放つ遠距離攻撃" });
}
export var ALBERT_NAMES = ["アルバート（盾の勇者）", "Albert (Shield Hero)"];
export function albertCard(name) {
  return extraFixedCard(name, { epithet: "絆の世界の貴族", classId: "mage", elementId: "faker", subElementId: "dark", hp: 154, atk: 27, spd: 26, form: "humanoid", species: "albert", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#ffffff", accent: "#5a7fd9", s1: ["アルバートの魔力弾", 230, "faker"], s2: ["貴族の策謀", 200, "dark"], d1: "魔力の弾を放つ遠距離攻撃" });
}
export var YOMOGI_NAMES = ["ヨモギ", "Yomogi"];
export function yomogiCard(name) {
  return extraFixedCard(name, { epithet: "キョウに仕えた少女", classId: "hero", elementId: "wind", subElementId: "normal", hp: 144, atk: 25, spd: 29, form: "humanoid", species: "yomogi", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#5ad2c8", s1: ["ヨモギのアタック", 220, "wind"], s2: ["仕える覚悟", 190, "normal"] });
}
export var KAZUKO_NAMES = ["風子", "絆の世界の風子"];
export function kazukoCard(name) {
  return extraFixedCard(name, { epithet: "風を操る少女", classId: "mage", elementId: "wind", subElementId: "light", hp: 142, atk: 26, spd: 30, form: "humanoid", species: "kazuko", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#2f9df4", secondary: "#ffffff", accent: "#7fd4e8", s1: ["風子の旋風弾", 230, "wind"], s2: ["風の加護回復", 130, "light"], d1: "旋風を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var MURAMASA_NAMES = ["村正", "刀の村正"];
export function muramasaCard(name) {
  return extraFixedCard(name, { epithet: "生ける名刀", classId: "swordsman", elementId: "metal", subElementId: "dark", hp: 158, atk: 30, spd: 28, form: "humanoid", species: "muramasa", skin: "#dfe6f5", hair: "#23232e", primary: "#23232e", secondary: "#9aa5b8", accent: "#d92b3a", s1: ["村正の妖刀斬", 255, "metal"], s2: ["呪いの刃弾", 215, "dark"], d2: "呪いの刃を放つ遠距離攻撃" });
}
export var SLAVE_NAMES = ["奴隷商人ベルーキャス", "ベルーキャス"];
export function slaveCard(name) {
  return extraFixedCard(name, { epithet: "城下町の奴隷商人", classId: "hero", elementId: "faker", subElementId: "metal", hp: 150, atk: 24, spd: 25, form: "humanoid", species: "berukasu", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#f4c92f", accent: "#f4c92f", s1: ["商人の鞭", 210, "faker"], s2: ["金貨の買収弾", 195, "metal"], d2: "金貨を放つ遠距離攻撃" });
}
for (const list of [KAITO_NAMES, ENTERGOLD_NAMES, NAGARE_NAMES, DOMINATOR_NAMES, DOMINIONDOLLAR_NAMES, SENHB_NAMES, JUSTICEHB_NAMES, FUKUTA_NAMES, ROKUTA_NAMES, SAKURAHB_NAMES, MONEYGHOST_NAMES, BISONHB_NAMES, SAMURAIBLUE_NAMES, SHINOBIHB_NAMES, DARKGOLD_NAMES, MONEYGOD_NAMES, PIRATESGOLD_NAMES, WESTERNKID_NAMES, MAGICSTAR_NAMES, DOCTORMONEY_NAMES, CHEFGOLD_NAMES, SPACEHERO_NAMES, TIGERHERO_NAMES, QUEENROSE_NAMES, DRAGONBANKER_NAMES, EMMA_PN_NAMES, NORMAN_NAMES, RAY_NAMES, DONPN_NAMES, GILDA_NAMES, PHIL_PN_NAMES, CONNIE_NAMES, ANNAPN_NAMES, NAT_NAMES, THOMA_NAMES, LANNION_NAMES, ISABELLA_NAMES, KRONE_NAMES, SARAH_NAMES, JEMIMA_NAMES, DOMINIC_NAMES, ALICIA_NAMES, YVETTE_NAMES, MARK_NAMES, ROSSI_NAMES, SHELLY_NAMES, YUUGO_NAMES, LUCAS_NAMES, SONJU_NAMES, MUJIKA_NAMES, LEWIS_NAMES, BAYON_NAMES, NOUS_NAMES, NOUMA_NAMES, LUCE_NAMES, DAMDIN_NAMES, PALVUS_NAMES, PUPO_NAMES, DOZZA_NAMES, LEGRAVALIMA_NAMES, GIRAN_NAMES, PETER_NAMES, JAMES_NAMES, ANDREW_NAMES, SMEE_NAMES, VINCENT_NAMES, CISLO_NAMES, BARBARA_NAMES, ZAZIE_NAMES, HAYATO_NAMES, JIN_NAMES, AYSHE_NAMES, OLIVER_NAMES, ZACKPN_NAMES, GILLIAN_NAMES, NIGEL_NAMES, VIOLET_NAMES, SONYA_NAMES, THEO_NAMES, ADAM_NAMES, SANDY_NAMES, PAULA_NAMES, HELENA_NAMES, YVERK_NAMES, ANONOKATA_NAMES, RUDEUS_NAMES, ROXY_NAMES, SYLPHY_NAMES, ERIS_NAMES, PAUL_NAMES, ZENITH_NAMES, LILIA_NAMES, NORN_NAMES, AISHA_NAMES, RUIJERD_NAMES, GHISLAINE_NAMES, ORSTED_NAMES, HITOGAMI_NAMES, PERUGIUS_NAMES, BADIGADI_NAMES, ATOFE_NAMES, KISHIRIKA_NAMES, ZANOBA_NAMES, CLIFF_NAMES, LINIA_NAMES, PURSENA_NAMES, NANAHOSHI_NAMES, ARIEL_NAMES, LUKE_NAMES, ELINALISE_NAMES, TALHAND_NAMES, SARAMT_NAMES, SUZANNE_NAMES, PATRICE_NAMES, MIMIR_NAMES, TIMOTHY_NAMES, JULIE_NAMES, LAPLACE_NAMES, GAL_NAMES, ISOLTE_NAMES, REIDA_NAMES, ALEK_NAMES, NINA_NAMES, JINO_NAMES, SAUROS_NAMES, PHILIP_NAMES, HILDA_NAMES, PAX_NAMES, BENEDIKTE_NAMES, ALMANFI_NAMES, SYLVARIL_NAMES, DARIUS_NAMES, GRAVEL_NAMES, PILEMON_NAMES, LUCY_MT_NAMES, LARA_NAMES, ARS_NAMES, ZENZEN_NAMES, MINITONA_NAMES, ROX_NAMES, ROKARI_NAMES, NAOFUMI_NAMES, RAPHTALIA_NAMES, FILO_NAMES, MELTY_NAMES, MOTOYASU_NAMES, ITSUKI_NAMES, REN_NAMES, MALTY_NAMES, AULTCRAY_NAMES, MIRELLIA_NAMES, ERHARD_NAMES, LARC_NAMES, GLASS_NAMES, THERIS_NAMES, KIZUNA_NAMES, RISHIA_NAMES, ETHNOBALT_NAMES, SAIN_NAMES, RATO_NAMES, ECLAIR_NAMES, SADINA_NAMES, ATLASH_NAMES, FOHL_NAMES, FITORIA_NAMES, GAELION_NAMES, WYNDIA_NAMES, KEEL_NAMES, IMIYA_NAMES, KYO_NAMES, OST_NAMES, REIKI_NAMES, TAKT_NAMES, MEDIA_NAMES, ELENA_SH_NAMES, WITSU_NAMES, ROMINA_NAMES, CHRIS_NAMES, ALBERT_NAMES, YOMOGI_NAMES, KAZUKO_NAMES, MURAMASA_NAMES, SLAVE_NAMES]) {
  const canonical = list[0];
  if (!canonical)
    continue;
  for (const alias of list)
    ALIAS_CANONICAL[alias] = canonical;
}
export var NATSU_NAMES = ["ナツ・ドラグニル", "ナツ", "Natsu Dragneel"];
export function natsuCard(name) {
  return extraFixedCard(name, { epithet: "火竜の滅竜魔導士", classId: "mage", elementId: "flame", subElementId: "dragon", hp: 180, atk: 35, spd: 32, form: "humanoid", species: "natsu", skin: "#f2c79b", hair: "#f2a0b5", primary: "#23232e", secondary: "#ffffff", accent: "#f4532a", s1: ["火竜の咆哮", 110, "flame"], s2: ["火竜王の崩拳", 285, "flame"], d1: "炎のブレスを吐く全体攻撃" });
}
export var LUCY_FT_NAMES = ["ルーシィ・ハートフィリア", "ルーシィ", "Lucy Heartfilia"];
export function lucyFtCard(name) {
  return extraFixedCard(name, { epithet: "星霊魔導士", classId: "mage", elementId: "light", subElementId: "lovely", hp: 155, atk: 28, spd: 29, form: "humanoid", species: "lucyft", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["ルーシィキック", 225, "light"], s2: ["星霊召喚弾", 240, "light"], d2: "星霊の力を放つ遠距離攻撃" });
}
export var HAPPY_NAMES = ["ハッピー（フェアリーテイル）", "Happy (Fairy Tail)"];
export function happyCard(name) {
  return extraFixedCard(name, { epithet: "青いエクシード", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 125, atk: 22, spd: 36, form: "cat", species: "happyft", skin: "#2f9df4", hair: "#2f9df4", primary: "#2f9df4", secondary: "#ffffff", accent: "#2e7d5b", s1: ["魚アタック", 200, "wind"], s2: ["マックススピード", 215, "wind"] });
}
export var GRAY_NAMES = ["グレイ・フルバスター", "グレイ", "Gray Fullbuster"];
export function grayCard(name) {
  return extraFixedCard(name, { epithet: "氷の造形魔導士", classId: "mage", elementId: "ice", subElementId: "battle", hp: 170, atk: 32, spd: 31, form: "humanoid", species: "gray", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#ffffff", accent: "#7fd4e8", s1: ["氷の槍弾", 255, "ice"], s2: ["アイスキャノン", 90, "ice"], d1: "氷の槍を放つ遠距離攻撃", d2: "氷の大砲を撃つ全体攻撃" });
}
export var ERZA_NAMES = ["エルザ・スカーレット", "エルザ", "Erza Scarlet"];
export function erzaCard(name) {
  return extraFixedCard(name, { epithet: "妖精女王", classId: "knight", elementId: "battle", subElementId: "metal", hp: 185, atk: 35, spd: 30, form: "humanoid", species: "erza", skin: "#ffe0d0", hair: "#c03a2a", primary: "#9aa5b8", secondary: "#2a4d9b", accent: "#d92b3a", s1: ["換装・天輪の剣", 270, "battle"], s2: ["黒羽の鎧斬", 240, "metal"] });
}
export var WENDY_NAMES = ["ウェンディ・マーベル", "ウェンディ", "Wendy Marvell"];
export function wendyCard(name) {
  return extraFixedCard(name, { epithet: "天空の滅竜魔導士", classId: "mage", elementId: "wind", subElementId: "light", hp: 148, atk: 28, spd: 31, form: "humanoid", species: "wendy", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#5ad2c8", s1: ["天竜の咆哮", 100, "wind"], s2: ["治癒の天空回復", 165, "light"], d1: "空気のブレスを放つ全体攻撃", d2: "味方1人のHPを回復する" });
}
export var CHARLE_NAMES = ["シャルル（フェアリーテイル）", "Charle (Fairy Tail)"];
export function charleCard(name) {
  return extraFixedCard(name, { epithet: "白いエクシード", classId: "monster", elementId: "wind", subElementId: "light", hp: 118, atk: 20, spd: 34, form: "cat", species: "charle", skin: "#ffffff", hair: "#ffffff", primary: "#ffffff", secondary: "#f2a0b5", accent: "#f2a0b5", s1: ["シャルルの小言弾", 185, "wind"], s2: ["予知の光", 175, "light"], d1: "小言を放つ遠距離攻撃" });
}
export var GAJEEL_NAMES = ["ガジル・レッドフォックス", "ガジル", "Gajeel Redfox"];
export function gajeelCard(name) {
  return extraFixedCard(name, { epithet: "鉄竜の滅竜魔導士", classId: "mage", elementId: "metal", subElementId: "dragon", hp: 182, atk: 34, spd: 28, form: "humanoid", species: "gajeel", skin: "#f2c79b", hair: "#23232e", primary: "#3a3f4a", secondary: "#23232e", accent: "#9aa5b8", s1: ["鉄竜の咆哮", 110, "metal"], s2: ["鉄竜槍・鬼薪", 270, "metal"], d1: "鉄のブレスを吐く全体攻撃" });
}
export var LILY_NAMES = ["パンサーリリー", "リリー", "Panther Lily"];
export function lilyCard(name) {
  return extraFixedCard(name, { epithet: "黒きエクシード戦士", classId: "swordsman", elementId: "battle", subElementId: "metal", hp: 150, atk: 29, spd: 30, form: "cat", species: "lilyft", skin: "#23232e", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["リリーの大剣斬", 245, "battle"], s2: ["ムジカの剣弾", 215, "metal"], d2: "剣の衝撃を放つ遠距離攻撃" });
}
export var JUVIA_NAMES = ["ジュビア・ロクサー", "ジュビア", "Juvia Lockser"];
export function juviaCard(name) {
  return extraFixedCard(name, { epithet: "大海の水魔導士", classId: "mage", elementId: "water", subElementId: "lovely", hp: 165, atk: 30, spd: 29, form: "humanoid", species: "juvia", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7fd4e8", s1: ["ウォータースライサー", 250, "water"], s2: ["ウォータードーム", 85, "water"], d1: "水の刃を放つ遠距離攻撃", d2: "水の渦を広げる全体攻撃" });
}
export var LAXUS_NAMES = ["ラクサス・ドレアー", "ラクサス", "Laxus Dreyar"];
export function laxusCard(name) {
  return extraFixedCard(name, { epithet: "雷竜の滅竜魔導士", classId: "mage", elementId: "thunder", subElementId: "dragon", hp: 188, atk: 36, spd: 31, form: "humanoid", species: "laxus", skin: "#f2c79b", hair: "#f6e3c0", primary: "#23232e", secondary: "#5a3a8a", accent: "#f4c92f", s1: ["雷竜の咆哮", 110, "thunder"], s2: ["雷竜の顎", 255, "thunder"], d1: "雷のブレスを吐く全体攻撃" });
}
export var MIRAJANE_NAMES = ["ミラジェーン・ストラウス", "ミラジェーン", "ミラ", "Mirajane Strauss"];
export function mirajaneCard(name) {
  return extraFixedCard(name, { epithet: "魔人ミラジェーン", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 172, atk: 33, spd: 30, form: "humanoid", species: "mirajane", skin: "#ffe0d0", hair: "#ffffff", primary: "#5a3a8a", secondary: "#ffffff", accent: "#9a5cf0", s1: ["サタンソウルの魔弾", 265, "dark"], s2: ["悪魔の咆哮弾", 230, "dark"], d2: "魔の咆哮を放つ遠距離攻撃" });
}
export var ELFMAN_NAMES = ["エルフマン・ストラウス", "エルフマン", "Elfman Strauss"];
export function elfmanCard(name) {
  return extraFixedCard(name, { epithet: "ビーストソウルの男", classId: "hero", elementId: "battle", subElementId: "earth", hp: 186, atk: 33, spd: 25, form: "humanoid", species: "elfman", skin: "#f2c79b", hair: "#ffffff", primary: "#3a3f4a", secondary: "#23232e", accent: "#f4c92f", s1: ["獣王の剛拳", 265, "battle"], s2: ["男の咆哮", 80, "earth"], d2: "咆哮を放つ全体攻撃" });
}
export var LISANNA_NAMES = ["リサーナ・ストラウス", "リサーナ", "Lisanna Strauss"];
export function lisannaCard(name) {
  return extraFixedCard(name, { epithet: "アニマルソウルの少女", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 150, atk: 27, spd: 31, form: "humanoid", species: "lisanna", skin: "#ffe0d0", hair: "#ffffff", primary: "#2f9df4", secondary: "#ffffff", accent: "#7fd4e8", s1: ["鳥ソウルの突撃", 230, "wind"], s2: ["猫ソウルの爪", 205, "lovely"] });
}
export var CANA_NAMES = ["カナ・アルベローナ", "カナ", "Cana Alberona"];
export function canaCard(name) {
  return extraFixedCard(name, { epithet: "カード魔導士", classId: "mage", elementId: "faker", subElementId: "light", hp: 158, atk: 29, spd: 28, form: "humanoid", species: "cana", skin: "#f2c79b", hair: "#6d4c41", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4c92f", s1: ["カード弾", 240, "faker"], s2: ["フェアリーグリッター", 280, "light"], d1: "カードを投げる遠距離攻撃", d2: "妖精の光を放つ遠距離攻撃" });
}
export var MAKAROV_NAMES = ["マカロフ・ドレアー", "マカロフ", "Makarov Dreyar"];
export function makarovCard(name) {
  return extraFixedCard(name, { epithet: "フェアリーテイル三代目", classId: "mage", elementId: "light", subElementId: "battle", hp: 178, atk: 33, spd: 26, form: "humanoid", species: "makarov", skin: "#f2c79b", hair: "#ffffff", primary: "#ffffff", secondary: "#e8862a", accent: "#f4c92f", s1: ["巨大化の拳", 265, "light"], s2: ["フェアリーロウ", 110, "light"], d2: "裁きの光を放つ全体攻撃" });
}
export var GILDARTS_NAMES = ["ギルダーツ・クライヴ", "ギルダーツ", "Gildarts Clive"];
export function gildartsCard(name) {
  return extraFixedCard(name, { epithet: "最強のS級魔導士", classId: "mage", elementId: "battle", subElementId: "earth", hp: 192, atk: 36, spd: 29, form: "humanoid", species: "gildarts", skin: "#f2c79b", hair: "#e8862a", primary: "#3a3f4a", secondary: "#23232e", accent: "#e8862a", s1: ["クラッシュの拳", 285, "battle"], s2: ["全方位崩壊", 95, "earth"], d2: "崩壊の衝撃を広げる全体攻撃" });
}
export var LEVY_NAMES = ["レビィ・マクガーデン", "レビィ", "Levy McGarden"];
export function levyCard(name) {
  return extraFixedCard(name, { epithet: "立体文字の魔導士", classId: "mage", elementId: "faker", subElementId: "metal", hp: 146, atk: 27, spd: 29, form: "humanoid", species: "levy", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#f4c92f", secondary: "#ffffff", accent: "#5a7fd9", s1: ["ソリッドスクリプト弾", 235, "faker"], s2: ["文字の鉄壁", 200, "metal"], d1: "文字の力を放つ遠距離攻撃" });
}
export var LOKE_NAMES = ["ロキ（フェアリーテイル）", "レオ（星霊）", "Loke (Fairy Tail)"];
export function lokeCard(name) {
  return extraFixedCard(name, { epithet: "獅子宮の星霊レオ", classId: "mage", elementId: "light", subElementId: "battle", hp: 165, atk: 31, spd: 31, form: "humanoid", species: "loke", skin: "#ffe0d0", hair: "#e8862a", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["獅子の光弾", 250, "light"], s2: ["レグルスインパクト", 235, "battle"], d1: "獅子の光を放つ遠距離攻撃" });
}
export var AQUARIUS_NAMES = ["アクエリアス", "Aquarius"];
export function aquariusCard(name) {
  return extraFixedCard(name, { epithet: "宝瓶宮の星霊", classId: "mage", elementId: "water", subElementId: "faker", hp: 160, atk: 30, spd: 28, form: "humanoid", species: "aquarius", skin: "#ffe0d0", hair: "#7fd4e8", primary: "#2f9df4", secondary: "#ffffff", accent: "#7fd4e8", s1: ["アクエリアスの大波", 110, "water"], s2: ["水瓶の怒り", 85, "water"], d1: "大波を放つ全体攻撃", d2: "怒りの波を広げる全体攻撃" });
}
export var VIRGO_NAMES = ["バルゴ", "Virgo"];
export function virgoCard(name) {
  return extraFixedCard(name, { epithet: "処女宮の星霊メイド", classId: "mage", elementId: "earth", subElementId: "normal", hp: 156, atk: 28, spd: 29, form: "humanoid", species: "virgo", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#23232e", secondary: "#ffffff", accent: "#f2a0b5", s1: ["バルゴの穴掘り撃", 235, "earth"], s2: ["メイドの鎖撃", 210, "normal"] });
}
export var TAURUS_NAMES = ["タウロス（フェアリーテイル）", "Taurus (Fairy Tail)"];
export function taurusFtCard(name) {
  return extraFixedCard(name, { epithet: "金牛宮の星霊", classId: "hero", elementId: "earth", subElementId: "battle", hp: 180, atk: 32, spd: 26, form: "beast", species: "taurusft", skin: "#3a3f4a", hair: "#23232e", primary: "#3a3f4a", secondary: "#ffffff", accent: "#f4c92f", s1: ["タウロスの斧撃", 255, "earth"], s2: ["猛牛の突進", 230, "battle"] });
}
export var JELLAL_NAMES = ["ジェラール・フェルナンデス", "ジェラール", "Jellal Fernandes"];
export function jellalCard(name) {
  return extraFixedCard(name, { epithet: "天体魔法の魔導士", classId: "mage", elementId: "light", subElementId: "dark", hp: 175, atk: 33, spd: 32, form: "humanoid", species: "jellal", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#26355e", secondary: "#ffffff", accent: "#f4c92f", s1: ["グランドチャリオット", 270, "light"], s2: ["真天形・セーマ", 95, "dark"], d1: "星の力を放つ遠距離攻撃", d2: "隕石を落とす全体攻撃" });
}
export var MYSTOGAN_NAMES = ["ミストガン", "Mystogan"];
export function mystoganCard(name) {
  return extraFixedCard(name, { epithet: "謎のS級魔導士", classId: "mage", elementId: "faker", subElementId: "wind", hp: 170, atk: 31, spd: 30, form: "humanoid", species: "mystogan", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2e7d5b", secondary: "#23232e", accent: "#5ad2c8", s1: ["ミストガンの杖弾", 250, "faker"], s2: ["五重魔法陣の幻惑", 100, "faker"], d1: "杖の力を放つ遠距離攻撃", d2: "幻惑を広げる全体攻撃" });
}
export var ULTEAR_NAMES = ["ウルティア・ミルコビッチ", "ウルティア", "Ultear Milkovich"];
export function ultearCard(name) {
  return extraFixedCard(name, { epithet: "時のアークの魔導士", classId: "mage", elementId: "ice", subElementId: "faker", hp: 168, atk: 31, spd: 30, form: "humanoid", species: "ultear", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#7fd4e8", s1: ["ウルティアの氷弾", 250, "ice"], s2: ["時のアーク弾", 230, "faker"], d1: "氷の弾を放つ遠距離攻撃", d2: "時間を操る遠距離攻撃" });
}
export var MEREDY_NAMES = ["メルディ", "Meredy"];
export function meredyCard(name) {
  return extraFixedCard(name, { epithet: "感覚連結の魔導士", classId: "mage", elementId: "faker", subElementId: "dark", hp: 152, atk: 28, spd: 29, form: "humanoid", species: "meredy", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#8a2a2a", secondary: "#ffffff", accent: "#f2a0b5", s1: ["メルディの感覚剣", 235, "faker"], s2: ["マグティルト弾", 215, "dark"], d2: "感覚の刃を放つ遠距離攻撃" });
}
export var LYON_NAMES = ["リオン・バスティア", "リオン", "Lyon Vastia"];
export function lyonCard(name) {
  return extraFixedCard(name, { epithet: "氷の造形の兄弟子", classId: "mage", elementId: "ice", subElementId: "wind", hp: 166, atk: 31, spd: 30, form: "humanoid", species: "lyon", skin: "#ffe0d0", hair: "#dfe6f5", primary: "#ffffff", secondary: "#2a4d9b", accent: "#7fd4e8", s1: ["氷の鷹弾", 245, "ice"], s2: ["アイスゲイザー", 225, "ice"], d1: "氷の鷹を放つ遠距離攻撃" });
}
export var CHERIA_NAMES = ["シェリア・ブレンディ", "シェリア", "Sherria Blendy"];
export function cheriaCard(name) {
  return extraFixedCard(name, { epithet: "天の滅神魔導士", classId: "mage", elementId: "wind", subElementId: "light", hp: 156, atk: 29, spd: 30, form: "humanoid", species: "cheria", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#ffd7ec", s1: ["天神の北叡", 110, "wind"], s2: ["癒しの天空回復", 150, "light"], d1: "黒い風を放つ全体攻撃", d2: "味方1人のHPを回復する" });
}
export var STING_NAMES = ["スティング・ユークリフ", "スティング", "Sting Eucliffe"];
export function stingCard(name) {
  return extraFixedCard(name, { epithet: "白竜の滅竜魔導士", classId: "mage", elementId: "light", subElementId: "dragon", hp: 172, atk: 32, spd: 31, form: "humanoid", species: "sting", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#2a4d9b", accent: "#ffe9a8", s1: ["白竜の咆哮", 110, "light"], s2: ["ホーリーレイ弾", 230, "light"], d1: "白光のブレスを吐く全体攻撃", d2: "聖なる光を放つ遠距離攻撃" });
}
export var ROGUE_NAMES = ["ローグ・チェーニ", "ローグ", "Rogue Cheney"];
export function rogueCard(name) {
  return extraFixedCard(name, { epithet: "影竜の滅竜魔導士", classId: "mage", elementId: "dark", subElementId: "dragon", hp: 170, atk: 32, spd: 32, form: "humanoid", species: "rogue", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#9a5cf0", s1: ["影竜の咆哮", 110, "dark"], s2: ["影竜の連撃", 230, "dark"], d1: "影のブレスを吐く全体攻撃" });
}
export var MINERVA_FT_NAMES = ["ミネルバ・オーランド", "ミネルバ（フェアリーテイル）", "Minerva Orland"];
export function minervaFtCard(name) {
  return extraFixedCard(name, { epithet: "セイバートゥース最強の女", classId: "mage", elementId: "faker", subElementId: "dark", hp: 168, atk: 31, spd: 29, form: "humanoid", species: "minervaft", skin: "#ffe0d0", hair: "#23232e", primary: "#5a3a8a", secondary: "#ffffff", accent: "#9a5cf0", s1: ["ミネルバの空間弾", 250, "faker"], s2: ["絶対領土の爆発", 90, "dark"], d1: "空間を操る遠距離攻撃", d2: "空間爆発を広げる全体攻撃" });
}
export var YUKINO_NAMES = ["ユキノ・アグリア", "ユキノ", "Yukino Agria"];
export function yukinoCard(name) {
  return extraFixedCard(name, { epithet: "星霊魔導士の少女", classId: "mage", elementId: "light", subElementId: "water", hp: 150, atk: 27, spd: 28, form: "humanoid", species: "yukino", skin: "#ffe0d0", hair: "#dfe6f5", primary: "#ffffff", secondary: "#2a4d9b", accent: "#7fd4e8", s1: ["ユキノの星霊弾", 230, "light"], s2: ["双魚の波弾", 210, "water"], d1: "星霊の力を放つ遠距離攻撃", d2: "波の弾を放つ遠距離攻撃" });
}
export var LECTOR_NAMES = ["レクター", "Lector"];
export function lectorCard(name) {
  return extraFixedCard(name, { epithet: "赤いエクシード", classId: "monster", elementId: "wind", subElementId: "normal", hp: 120, atk: 21, spd: 33, form: "cat", species: "lector", skin: "#c03a2a", hair: "#c03a2a", primary: "#c03a2a", secondary: "#ffffff", accent: "#f4c92f", s1: ["レクターの応援弾", 190, "wind"], s2: ["自慢話", 170, "normal"], d1: "応援を放つ遠距離攻撃" });
}
export var FROSCH_NAMES = ["フロッシュ", "Frosch"];
export function froschCard(name) {
  return extraFixedCard(name, { epithet: "カエル衣装のエクシード", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 118, atk: 20, spd: 32, form: "cat", species: "frosch", skin: "#f2a0b5", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#f2a0b5", accent: "#f2a0b5", s1: ["フロッシュのアタック", 185, "wind"], s2: ["フロもそう思う", 90, "lovely"], d2: "愛嬌を放つ全体攻撃" });
}
export var ZEREF_NAMES = ["ゼレフ・ドラグニル", "ゼレフ", "黒魔導士ゼレフ", "Zeref Dragneel"];
export function zerefCard(name) {
  return extraFixedCard(name, { epithet: "黒魔導士", classId: "mage", elementId: "dark", subElementId: "horror", hp: 195, atk: 36, spd: 31, form: "humanoid", species: "zeref", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#d92b3a", s1: ["ゼレフの死の捕食", 285, "dark"], s2: ["黒魔術の波動弾", 250, "dark"], d2: "黒魔術の波動を放つ遠距離攻撃" });
}
export var MAVIS_NAMES = ["メイビス・ヴァーミリオン", "メイビス", "妖精軍師メイビス", "Mavis Vermillion"];
export function mavisCard(name) {
  return extraFixedCard(name, { epithet: "妖精軍師・初代マスター", classId: "mage", elementId: "light", subElementId: "faker", hp: 158, atk: 30, spd: 29, form: "humanoid", species: "mavis", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#f2a0b5", accent: "#ffe9a8", s1: ["メイビスの幻影弾", 245, "light"], s2: ["軍師の策謀", 210, "faker"], d1: "幻影の光を放つ遠距離攻撃" });
}
export var ACNOLOGIA_NAMES = ["アクノロギア", "Acnologia"];
export function acnologiaCard(name) {
  return extraFixedCard(name, { epithet: "黒竜・終焉の黒羽", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 200, atk: 38, spd: 33, form: "dragon", species: "acnologia", skin: "#23232e", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#5a7fd9", s1: ["黒竜の咆哮", 110, "dragon"], s2: ["終焉の翼撃", 260, "dark"], d1: "黒きブレスを吐く全体攻撃" });
}
export var IGNEEL_NAMES = ["イグニール", "Igneel"];
export function igneelCard(name) {
  return extraFixedCard(name, { epithet: "火竜王", classId: "monster", elementId: "flame", subElementId: "dragon", hp: 198, atk: 37, spd: 30, form: "dragon", species: "igneel", skin: "#c03a2a", hair: "#f4532a", primary: "#c03a2a", secondary: "#f6e3c0", accent: "#f4c92f", s1: ["火竜王の咆哮", 110, "flame"], s2: ["竜王の炎弾", 250, "flame"], d1: "炎のブレスを吐く全体攻撃", d2: "炎の弾を放つ遠距離攻撃" });
}
export var GRANDEENEY_NAMES = ["グランディーネ", "Grandeeney"];
export function grandeeneyCard(name) {
  return extraFixedCard(name, { epithet: "天竜", classId: "monster", elementId: "wind", subElementId: "light", hp: 190, atk: 34, spd: 32, form: "dragon", species: "grandeeney", skin: "#ffffff", hair: "#dfe6f5", primary: "#ffffff", secondary: "#7fd4e8", accent: "#ffe9a8", s1: ["天竜の咆哮", 110, "wind"], s2: ["癒しの天空回復", 160, "light"], d1: "空気のブレスを吐く全体攻撃", d2: "味方1人のHPを回復する" });
}
export var METALLICANA_NAMES = ["メタリカーナ", "Metallicana"];
export function metallicanaCard(name) {
  return extraFixedCard(name, { epithet: "鉄竜", classId: "monster", elementId: "metal", subElementId: "dragon", hp: 194, atk: 35, spd: 27, form: "dragon", species: "metallicana", skin: "#9aa5b8", hair: "#3a3f4a", primary: "#9aa5b8", secondary: "#3a3f4a", accent: "#dfe6f5", s1: ["鉄竜の咆哮", 110, "metal"], s2: ["鋼鉄の翼撃", 245, "metal"], d1: "鉄のブレスを吐く全体攻撃" });
}
export var HADES_FT_NAMES = ["ハデス（フェアリーテイル）", "プレヒト", "Hades (Fairy Tail)"];
export function hadesFtCard(name) {
  return extraFixedCard(name, { epithet: "悪魔の心臓のマスター", classId: "mage", elementId: "dark", subElementId: "horror", hp: 186, atk: 34, spd: 28, form: "humanoid", species: "hadesft", skin: "#f2c79b", hair: "#ffffff", primary: "#23232e", secondary: "#5a3a8a", accent: "#9a5cf0", s1: ["ハデスの魔弾", 270, "dark"], s2: ["悪魔の法律", 250, "horror"], d1: "魔の弾を放つ遠距離攻撃" });
}
export var UL_NAMES = ["ウル（フェアリーテイル）", "Ur (Fairy Tail)"];
export function ulCard(name) {
  return extraFixedCard(name, { epithet: "氷の師匠", classId: "mage", elementId: "ice", subElementId: "light", hp: 170, atk: 31, spd: 29, form: "humanoid", species: "ulft", skin: "#ffe0d0", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7fd4e8", s1: ["ウルの氷弾", 250, "ice"], s2: ["アイスド・シェル", 280, "ice"], d1: "氷の弾を放つ遠距離攻撃" });
}
export var COBRA_NAMES = ["コブラ（フェアリーテイル）", "エリック", "Cobra (Fairy Tail)"];
export function cobraFtCard(name) {
  return extraFixedCard(name, { epithet: "毒の滅竜魔導士", classId: "mage", elementId: "dark", subElementId: "dragon", hp: 172, atk: 32, spd: 31, form: "humanoid", species: "cobraft", skin: "#f2c79b", hair: "#8a2a2a", primary: "#5a3a8a", secondary: "#23232e", accent: "#9a5cf0", s1: ["毒竜の咆哮", 110, "dark"], s2: ["心を読む毒牙", 225, "dark"], d1: "毒のブレスを吐く全体攻撃" });
}
export var SORANO_NAMES = ["エンジェル（フェアリーテイル）", "ソラノ・アグリア", "Sorano Agria"];
export function soranoCard(name) {
  return extraFixedCard(name, { epithet: "天使の星霊魔導士", classId: "mage", elementId: "light", subElementId: "faker", hp: 160, atk: 29, spd: 29, form: "humanoid", species: "sorano", skin: "#ffe0d0", hair: "#ffffff", primary: "#ffffff", secondary: "#f2a0b5", accent: "#ffe9a8", s1: ["ソラノの星霊弾", 245, "light"], s2: ["天使の羽撃", 215, "light"], d1: "星霊の力を放つ遠距離攻撃" });
}
export var MIDNIGHT_NAMES = ["ミッドナイト（フェアリーテイル）", "マクベス", "Midnight (Fairy Tail)"];
export function midnightCard(name) {
  return extraFixedCard(name, { epithet: "屈折の魔導士", classId: "mage", elementId: "dark", subElementId: "faker", hp: 166, atk: 31, spd: 30, form: "humanoid", species: "midnightft", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#9a5cf0", s1: ["ミッドナイトの屈折弾", 250, "dark"], s2: ["悪夢の幻惑", 100, "faker"], d1: "屈折の力を放つ遠距離攻撃", d2: "悪夢で惑わす全体攻撃" });
}
export var IRENE_NAMES = ["アイリーン・ベルセリオン", "アイリーン", "Irene Belserion"];
export function ireneCard(name) {
  return extraFixedCard(name, { epithet: "緋色の絶望", classId: "mage", elementId: "dragon", subElementId: "dark", hp: 194, atk: 36, spd: 30, form: "humanoid", species: "irene", skin: "#ffe0d0", hair: "#c03a2a", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["アイリーンの付加弾", 280, "dragon"], s2: ["緋色の絶望", 250, "dark"], d1: "付加の力を放つ遠距離攻撃" });
}
export var AUGUST_NAMES = ["オーガスト（フェアリーテイル）", "August (Fairy Tail)"];
export function augustCard(name) {
  return extraFixedCard(name, { epithet: "魔導王", classId: "mage", elementId: "light", subElementId: "dark", hp: 192, atk: 36, spd: 29, form: "humanoid", species: "augustft", skin: "#f2c79b", hair: "#ffffff", primary: "#ffffff", secondary: "#f4c92f", accent: "#f4c92f", s1: ["魔導王のコピー弾", 280, "light"], s2: ["全魔法の模倣", 245, "dark"], d1: "模倣の力を放つ遠距離攻撃" });
}
export var LARCADE_NAMES = ["ラーケイド・ドラグニル", "ラーケイド", "Larcade Dragneel"];
export function larcadeCard(name) {
  return extraFixedCard(name, { epithet: "白き滅竜魔導士", classId: "mage", elementId: "light", subElementId: "faker", hp: 180, atk: 33, spd: 30, form: "humanoid", species: "larcade", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#ffffff", secondary: "#f4c92f", accent: "#ffe9a8", s1: ["ラーケイドの快楽弾", 260, "light"], s2: ["白き滅竜の光", 235, "light"], d1: "光の弾を放つ遠距離攻撃" });
}
export var BRANDISH_NAMES = ["ブランディッシュ・ミュー", "ブランディッシュ", "Brandish Mu"];
export function brandishCard(name) {
  return extraFixedCard(name, { epithet: "国崩しの女", classId: "mage", elementId: "earth", subElementId: "faker", hp: 172, atk: 32, spd: 28, form: "humanoid", species: "brandish", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#f4c92f", s1: ["ブランディッシュの質量操作", 260, "earth"], s2: ["巨大化の一撃", 240, "earth"] });
}
export var DIMARIA_NAMES = ["ディマリア・イエスタ", "ディマリア", "Dimaria Yesta"];
export function dimariaCard(name) {
  return extraFixedCard(name, { epithet: "戦乙女・時の女神", classId: "mage", elementId: "faker", subElementId: "dark", hp: 174, atk: 32, spd: 31, form: "humanoid", species: "dimaria", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#8a2a2a", secondary: "#ffffff", accent: "#f4c92f", s1: ["ディマリアの時止め斬", 265, "faker"], s2: ["女神の剣撃", 235, "dark"] });
}
export var GODSERENA_NAMES = ["ゴッドセレナ", "God Serena"];
export function godserenaCard(name) {
  return extraFixedCard(name, { epithet: "八竜の滅竜魔導士", classId: "mage", elementId: "dragon", subElementId: "earth", hp: 186, atk: 34, spd: 30, form: "humanoid", species: "godserena", skin: "#f2c79b", hair: "#e8862a", primary: "#5a3a8a", secondary: "#ffffff", accent: "#f4c92f", s1: ["八竜の咆哮", 110, "dragon"], s2: ["煉獄竜の炎弾", 240, "flame"], d1: "八竜のブレスを吐く全体攻撃", d2: "炎の弾を放つ遠距離攻撃" });
}
export var INVEL_NAMES = ["インベル・ユラ", "インベル", "Invel Yura"];
export function invelCard(name) {
  return extraFixedCard(name, { epithet: "冬将軍", classId: "mage", elementId: "ice", subElementId: "dark", hp: 174, atk: 32, spd: 29, form: "humanoid", species: "invel", skin: "#ffe0d0", hair: "#dfe6f5", primary: "#26355e", secondary: "#ffffff", accent: "#7fd4e8", s1: ["インベルの氷結弾", 260, "ice"], s2: ["真冬の氷嵐", 90, "ice"], d1: "氷結の弾を放つ遠距離攻撃", d2: "氷の嵐を広げる全体攻撃" });
}
export var AZEAL_NAMES = ["アジィール・ラムル", "アジィール", "Ajeel Ramal"];
export function azealCard(name) {
  return extraFixedCard(name, { epithet: "砂漠王", classId: "mage", elementId: "earth", subElementId: "wind", hp: 176, atk: 32, spd: 29, form: "humanoid", species: "azeal", skin: "#8a5a3a", hair: "#23232e", primary: "#e8c85a", secondary: "#5d4037", accent: "#f4c92f", s1: ["アジィールの砂弾", 255, "earth"], s2: ["砂の世界", 90, "earth"], d1: "砂の弾を放つ遠距離攻撃", d2: "砂嵐を広げる全体攻撃" });
}
export var MARDE_NAMES = ["マルド・ギール・タルタロス", "マルド・ギール", "Mard Geer Tartaros"];
export function mardeCard(name) {
  return extraFixedCard(name, { epithet: "冥王", classId: "monster", elementId: "dark", subElementId: "horror", hp: 188, atk: 34, spd: 30, form: "humanoid", species: "marde", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#2e7d5b", accent: "#9a5cf0", s1: ["マルドの荊弾", 265, "dark"], s2: ["冥王の薔薇園", 90, "horror"], d1: "荊を放つ遠距離攻撃", d2: "薔薇の園を広げる全体攻撃" });
}
export var KYOKA_NAMES = ["キョウカ（フェアリーテイル）", "Kyouka (Fairy Tail)"];
export function kyokaCard(name) {
  return extraFixedCard(name, { epithet: "九鬼門の悪魔", classId: "monster", elementId: "dark", subElementId: "battle", hp: 178, atk: 33, spd: 31, form: "humanoid", species: "kyokaft", skin: "#c8e6c9", hair: "#2e7d32", primary: "#23232e", secondary: "#2e7d32", accent: "#f4c92f", s1: ["キョウカの爪撃", 260, "dark"], s2: ["強化の呪法", 225, "battle"] });
}
export var SILVER_NAMES = ["シルバー・フルバスター", "シルバー", "Silver Fullbuster"];
export function silverCard(name) {
  return extraFixedCard(name, { epithet: "氷の滅悪魔導士", classId: "mage", elementId: "ice", subElementId: "dark", hp: 180, atk: 33, spd: 30, form: "humanoid", species: "silverft", skin: "#f2c79b", hair: "#3a3f4a", primary: "#26355e", secondary: "#23232e", accent: "#7fd4e8", s1: ["シルバーの氷魔弾", 265, "ice"], s2: ["滅悪の氷嵐", 235, "ice"], d1: "氷魔の弾を放つ遠距離攻撃" });
}
export var JACKAL_NAMES = ["ジャッカル（フェアリーテイル）", "Jackal (Fairy Tail)"];
export function jackalFtCard(name) {
  return extraFixedCard(name, { epithet: "爆発の悪魔", classId: "monster", elementId: "flame", subElementId: "dark", hp: 172, atk: 32, spd: 32, form: "humanoid", species: "jackalft", skin: "#f2c79b", hair: "#e8c85a", primary: "#3a3f4a", secondary: "#23232e", accent: "#f4532a", s1: ["ジャッカルの爆発撃", 255, "flame"], s2: ["爆弾の呪法", 90, "dark"], d2: "爆発を広げる全体攻撃" });
}
export var ICHIYA_NAMES = ["一夜・ヴァンダレイ・寿", "イチヤ", "Ichiya Vandalay Kotobuki"];
export function ichiyaCard(name) {
  return extraFixedCard(name, { epithet: "青い天馬のエース", classId: "mage", elementId: "faker", subElementId: "lovely", hp: 158, atk: 28, spd: 28, form: "humanoid", species: "ichiya", skin: "#f2c79b", hair: "#e8862a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f2a0b5", s1: ["イチヤの香り弾", 235, "faker"], s2: ["メェーンの一撃", 215, "lovely"], d1: "香りの力を放つ遠距離攻撃" });
}
export var PORLYUSICA_NAMES = ["ポーリュシカ", "Porlyusica"];
export function porlyusicaCard(name) {
  return extraFixedCard(name, { epithet: "東の森の薬師", classId: "priest", elementId: "light", subElementId: "earth", hp: 152, atk: 27, spd: 27, form: "humanoid", species: "porlyusica", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#2e7d5b", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ポーリュシカの薬弾", 225, "light"], s2: ["薬師の治癒回復", 170, "light"], d1: "薬の力を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var KRIS_NAMES = ["クリス（Deltarune）", "クリス・ドリーマー", "Kris Dreemurr"];
export function krisCard(name) {
  return extraFixedCard(name, { epithet: "青い騎士の少年", classId: "knight", elementId: "dark", subElementId: "battle", hp: 170, atk: 31, spd: 29, form: "humanoid", species: "kris", skin: "#ffe0d0", hair: "#3a2a4a", primary: "#2a4d9b", secondary: "#9aa5b8", accent: "#d92b3a", s1: ["クリスの剣撃", 250, "dark"], s2: ["ACT・勇気の号令", 100, "battle"], d2: "号令を放つ全体攻撃" });
}
export var SUSIE_NAMES = ["スージィ", "スージー", "Susie (Deltarune)"];
export function susieCard(name) {
  return extraFixedCard(name, { epithet: "暴れん坊の斧使い", classId: "hero", elementId: "battle", subElementId: "dark", hp: 185, atk: 35, spd: 28, form: "humanoid", species: "susie", skin: "#b39ddb", hair: "#5a3a8a", primary: "#23232e", secondary: "#5a3a8a", accent: "#f2a0b5", s1: ["スージィの斧撃", 275, "battle"], s2: ["ルードバスター", 260, "dark"] });
}
export var RALSEI_NAMES = ["ラルセイ", "Ralsei"];
export function ralseiCard(name) {
  return extraFixedCard(name, { epithet: "闇の国の王子", classId: "priest", elementId: "light", subElementId: "lovely", hp: 155, atk: 27, spd: 30, form: "humanoid", species: "ralsei", skin: "#ffffff", hair: "#ffffff", primary: "#2e7d5b", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ラルセイの炎弾", 225, "light"], s2: ["ヒールプレアー回復", 175, "light"], d1: "炎の弾を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var NOELLE_DR_NAMES = ["ノエル・ホリデー", "Noelle Holiday"];
export function noelleDrCard(name) {
  return extraFixedCard(name, { epithet: "氷魔法の鹿の少女", classId: "mage", elementId: "ice", subElementId: "light", hp: 150, atk: 29, spd: 29, form: "humanoid", species: "noelledr", skin: "#f6e3c0", hair: "#f6e3c0", primary: "#d92b3a", secondary: "#ffffff", accent: "#7fd4e8", s1: ["アイスショック弾", 245, "ice"], s2: ["スノーグレイブ", 110, "ice"], d1: "氷の弾を放つ遠距離攻撃", d2: "全てを凍らせる全体攻撃" });
}
export var BERDLY_NAMES = ["バードリー", "Berdly"];
export function berdlyCard(name) {
  return extraFixedCard(name, { epithet: "自称天才の鳥", classId: "mage", elementId: "wind", subElementId: "thunder", hp: 152, atk: 28, spd: 28, form: "bird", species: "berdly", skin: "#2f9df4", hair: "#2f9df4", primary: "#2f9df4", secondary: "#ffffff", accent: "#f4c92f", s1: ["バードリーの旋風弾", 240, "wind"], s2: ["天才の竜巻", 85, "wind"], d1: "旋風を放つ遠距離攻撃", d2: "竜巻を広げる全体攻撃" });
}
export var LANCER_NAMES = ["ランサー（Deltarune）", "Lancer (Deltarune)"];
export function lancerCard(name) {
  return extraFixedCard(name, { epithet: "スペードの王子", classId: "hero", elementId: "dark", subElementId: "battle", hp: 160, atk: 29, spd: 32, form: "humanoid", species: "lancerdr", skin: "#2a4d9b", hair: "#23232e", primary: "#2a4d9b", secondary: "#ffffff", accent: "#5a7fd9", s1: ["ランサーのバイク突撃", 245, "dark"], s2: ["スペード弾", 215, "dark"], d2: "スペードを放つ遠距離攻撃" });
}
export var KINGDR_NAMES = ["キング（Deltarune）", "スペードのキング", "King (Deltarune)"];
export function kingDrCard(name) {
  return extraFixedCard(name, { epithet: "スペードの王", classId: "monster", elementId: "dark", subElementId: "battle", hp: 192, atk: 34, spd: 24, form: "humanoid", species: "kingdr", skin: "#2a4d9b", hair: "#23232e", primary: "#23232e", secondary: "#2a4d9b", accent: "#f4c92f", s1: ["キングのスペード撃", 270, "dark"], s2: ["王の鎖弾", 230, "battle"], d2: "鎖を放つ遠距離攻撃" });
}
export var QUEENDR_NAMES = ["クイーン（Deltarune）", "Queen (Deltarune)"];
export function queenDrCard(name) {
  return extraFixedCard(name, { epithet: "サイバーワールドの女王", classId: "robot", elementId: "thunder", subElementId: "faker", hp: 178, atk: 32, spd: 30, form: "robot", species: "queendr", skin: "#dfe6f5", hair: "#2f9df4", primary: "#2f9df4", secondary: "#23232e", accent: "#f2a0b5", s1: ["クイーンの電撃弾", 260, "thunder"], s2: ["ワイングラス爆弾", 90, "faker"], d1: "電撃を放つ遠距離攻撃", d2: "爆発を広げる全体攻撃" });
}
export var JEVIL_NAMES = ["ジェビル", "Jevil"];
export function jevilCard(name) {
  return extraFixedCard(name, { epithet: "混沌の道化師", classId: "monster", elementId: "dark", subElementId: "faker", hp: 180, atk: 34, spd: 35, form: "humanoid", species: "jevil", skin: "#b39ddb", hair: "#23232e", primary: "#5a3a8a", secondary: "#23232e", accent: "#f4c92f", s1: ["ジェビルの大鎌", 110, "dark"], s2: ["カオスボム弾", 95, "faker"], d1: "大鎌を振るう全体攻撃", d2: "混沌の爆弾を広げる全体攻撃" });
}
export var SEAM_NAMES = ["シーム", "Seam"];
export function seamCard(name) {
  return extraFixedCard(name, { epithet: "古びた縫いぐるみの店主", classId: "mage", elementId: "dark", subElementId: "faker", hp: 158, atk: 28, spd: 27, form: "humanoid", species: "seam", skin: "#5a3a8a", hair: "#3a3f4a", primary: "#5a3a8a", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["シームの魔力弾", 240, "dark"], s2: ["店主の助言", 195, "faker"], d1: "魔力の弾を放つ遠距離攻撃" });
}
export var ROUXLS_NAMES = ["ルールノー・カァドー", "ルールノー", "Rouxls Kaard"];
export function rouxlsCard(name) {
  return extraFixedCard(name, { epithet: "パズルの公爵", classId: "mage", elementId: "faker", subElementId: "water", hp: 160, atk: 28, spd: 28, form: "humanoid", species: "rouxls", skin: "#dfe6f5", hair: "#dfe6f5", primary: "#26355e", secondary: "#ffffff", accent: "#7fd4e8", s1: ["ルールノーのパズル弾", 240, "faker"], s2: ["公爵の逃げ足", 200, "water"], d1: "パズルの力を放つ遠距離攻撃" });
}
export var SPAMTON_NAMES = ["スパムトン", "Spamton"];
export function spamtonCard(name) {
  return extraFixedCard(name, { epithet: "ビッグショットなセールスマン", classId: "robot", elementId: "dark", subElementId: "faker", hp: 172, atk: 32, spd: 31, form: "humanoid", species: "spamton", skin: "#ffffff", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#f2a0b5", s1: ["スパムトンの弾幕", 255, "dark"], s2: ["ビッグショット弾", 240, "faker"], d1: "弾幕を放つ遠距離攻撃", d2: "大きな一弾を放つ遠距離攻撃" });
}
export var TENNA_NAMES = ["テナ", "Mr.テナ", "アンテナ", "Tenna"];
export function tennaCard(name) {
  return extraFixedCard(name, { epithet: "TVワールドの司会者", classId: "robot", elementId: "thunder", subElementId: "faker", hp: 176, atk: 31, spd: 29, form: "robot", species: "tenna", skin: "#dfe6f5", hair: "#23232e", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["テナの電波弾", 255, "thunder"], s2: ["視聴率アップの号令", 100, "faker"], d1: "電波を放つ遠距離攻撃", d2: "号令を放つ全体攻撃" });
}
export var GERSON_NAMES = ["ゲルソン・ブーム", "ゲルソン", "ハンマーおじさん", "Gerson Boom", "ガーソン", "がーそん", "ガーソン・ブーム", "がーそん・ぶーむ", "Gerson"];
export function gersonCard(name) {
  return extraFixedCard(name, { epithet: "正義のハンマー", classId: "hero", elementId: "light", subElementId: "battle", hp: 182, atk: 33, spd: 27, form: "humanoid", species: "gerson", skin: "#2e7d5b", hair: "#ffffff", primary: "#3a3f4a", secondary: "#23232e", accent: "#f4c92f", s1: ["ゲルソンのハンマー", 265, "light"], s2: ["老兵の教え回復", 140, "light"], d2: "味方1人のHPを回復する" });
}
export var RUDY_NAMES = ["ルドルフ・ホリデー", "ルーディ", "Rudolph Holiday"];
export function rudyCard(name) {
  return extraFixedCard(name, { epithet: "ノエルの父", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 150, atk: 26, spd: 25, form: "humanoid", species: "rudy", skin: "#f6e3c0", hair: "#8a5a3a", primary: "#d92b3a", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ルーディのパンチ", 225, "normal"], s2: ["父の冗談", 100, "lovely"], d2: "冗談を放つ全体攻撃" });
}
export var DESS_NAMES = ["デセンバー・ホリデー", "デス", "December Holiday"];
export function dessCard(name) {
  return extraFixedCard(name, { epithet: "行方不明の姉", classId: "mage", elementId: "ice", subElementId: "dark", hp: 162, atk: 30, spd: 30, form: "humanoid", species: "dess", skin: "#f6e3c0", hair: "#23232e", primary: "#23232e", secondary: "#ffffff", accent: "#7fd4e8", s1: ["デスの氷弾", 250, "ice"], s2: ["ギターの旋律弾", 215, "dark"], d1: "氷の弾を放つ遠距離攻撃", d2: "旋律を放つ遠距離攻撃" });
}
export var CAROL_NAMES = ["キャロル・ホリデー", "キャロル", "Carol Holiday"];
export function carolCard(name) {
  return extraFixedCard(name, { epithet: "ホリデー家の母・町長", classId: "mage", elementId: "ice", subElementId: "faker", hp: 158, atk: 28, spd: 27, form: "humanoid", species: "carol", skin: "#f6e3c0", hair: "#8a2a2a", primary: "#26355e", secondary: "#ffffff", accent: "#7fd4e8", s1: ["キャロルの氷弾", 240, "ice"], s2: ["町長の威厳", 100, "faker"], d1: "氷の弾を放つ遠距離攻撃", d2: "威厳を放つ全体攻撃" });
}
export var TORIELDR_NAMES = ["トリエル（Deltarune）", "Toriel (Deltarune)"];
export function torielDrCard(name) {
  return extraFixedCard(name, { epithet: "クリスの母", classId: "priest", elementId: "flame", subElementId: "light", hp: 155, atk: 27, spd: 26, form: "humanoid", species: "torieldr", skin: "#ffffff", hair: "#ffffff", primary: "#5a3a8a", secondary: "#ffffff", accent: "#f4532a", s1: ["トリエルの炎弾", 235, "flame"], s2: ["母の癒し回復", 160, "light"], d1: "炎の弾を放つ遠距離攻撃", d2: "味方1人のHPを回復する" });
}
export var SANSDR_NAMES = ["サンズ（Deltarune）", "Sans (Deltarune)"];
export function sansDrCard(name) {
  return extraFixedCard(name, { epithet: "食料品店の店員スケルトン", classId: "monster", elementId: "dark", subElementId: "faker", hp: 130, atk: 30, spd: 33, form: "humanoid", species: "sansdr", skin: "#ffffff", hair: "#ffffff", primary: "#2f9df4", secondary: "#23232e", accent: "#7fd4e8", s1: ["サンズの骨弾", 245, "dark"], s2: ["なまけ者の瞬間移動", 205, "faker"], d1: "骨を放つ遠距離攻撃" });
}
export var PAPYDR_NAMES = ["パピルス（Deltarune）", "Papyrus (Deltarune)"];
export function papyDrCard(name) {
  return extraFixedCard(name, { epithet: "サンズの弟", classId: "hero", elementId: "battle", subElementId: "normal", hp: 160, atk: 29, spd: 28, form: "humanoid", species: "papydr", skin: "#ffffff", hair: "#ffffff", primary: "#d92b3a", secondary: "#ffffff", accent: "#f4c92f", s1: ["パピルスの骨撃", 240, "battle"], s2: ["ニェヘヘの号令", 100, "normal"], d2: "号令を放つ全体攻撃" });
}
export var UNDYDR_NAMES = ["アンダイン（Deltarune）", "Undyne (Deltarune)"];
export function undyDrCard(name) {
  return extraFixedCard(name, { epithet: "町の警察官", classId: "hero", elementId: "water", subElementId: "battle", hp: 175, atk: 32, spd: 29, form: "humanoid", species: "undydr", skin: "#2f9df4", hair: "#c03a2a", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["アンダインの槍弾", 255, "water"], s2: ["警察官の取り締まり", 220, "battle"], d1: "槍を放つ遠距離攻撃" });
}
export var ALPHYSDR_NAMES = ["アルフィス（Deltarune）", "Alphys (Deltarune)"];
export function alphysDrCard(name) {
  return extraFixedCard(name, { epithet: "学校の先生", classId: "mage", elementId: "thunder", subElementId: "faker", hp: 145, atk: 26, spd: 26, form: "humanoid", species: "alphysdr", skin: "#f4c92f", hair: "#f4c92f", primary: "#ffffff", secondary: "#23232e", accent: "#f2a0b5", s1: ["アルフィスの電撃弾", 230, "thunder"], s2: ["先生の小言", 190, "faker"], d1: "電撃を放つ遠距離攻撃" });
}
export var ASGOREDR_NAMES = ["アズゴア（Deltarune）", "Asgore (Deltarune)"];
export function asgoreDrCard(name) {
  return extraFixedCard(name, { epithet: "花屋の店主", classId: "hero", elementId: "flame", subElementId: "earth", hp: 180, atk: 32, spd: 25, form: "humanoid", species: "asgoredr", skin: "#ffffff", hair: "#f6e3c0", primary: "#2e7d5b", secondary: "#ffffff", accent: "#f4532a", s1: ["アズゴアの三叉槍", 260, "flame"], s2: ["花屋の水やり弾", 200, "earth"], d2: "水を放つ遠距離攻撃" });
}
export var TEMMIE_NAMES = ["テミー（Deltarune）", "Temmie (Deltarune)"];
export function temmieCard(name) {
  return extraFixedCard(name, { epithet: "クラスメイトのテミー", classId: "monster", elementId: "lovely", subElementId: "normal", hp: 135, atk: 24, spd: 31, form: "cat", species: "temmie", skin: "#ffffff", hair: "#c0c8d4", primary: "#2f9df4", secondary: "#ffffff", accent: "#f2a0b5", s1: ["テミーの卵アタック", 215, "lovely"], s2: ["テミーフレーク弾", 190, "normal"], d2: "フレークを放つ遠距離攻撃" });
}
export var TASQUE_NAMES = ["タスクマネージャー", "Tasque Manager"];
export function tasqueCard(name) {
  return extraFixedCard(name, { epithet: "秩序の猫マネージャー", classId: "monster", elementId: "thunder", subElementId: "faker", hp: 158, atk: 29, spd: 31, form: "cat", species: "tasque", skin: "#ffffff", hair: "#2f9df4", primary: "#2f9df4", secondary: "#ffffff", accent: "#f4c92f", s1: ["タスクの鞭撃", 240, "thunder"], s2: ["秩序の号令", 100, "faker"], d2: "号令を放つ全体攻撃" });
}
export var SWATCH_NAMES = ["スウォッチ", "Swatch"];
export function swatchCard(name) {
  return extraFixedCard(name, { epithet: "女王の執事長", classId: "hero", elementId: "normal", subElementId: "faker", hp: 160, atk: 28, spd: 29, form: "bird", species: "swatch", skin: "#23232e", hair: "#ffffff", primary: "#23232e", secondary: "#ffffff", accent: "#f4c92f", s1: ["スウォッチの執事撃", 235, "normal"], s2: ["色彩の弾幕", 85, "faker"], d2: "色彩の弾を広げる全体攻撃" });
}
export var RUDINN_NAMES = ["ルディン", "Rudinn"];
export function rudinnCard(name) {
  return extraFixedCard(name, { epithet: "ダイヤの兵士", classId: "monster", elementId: "dark", subElementId: "metal", hp: 150, atk: 27, spd: 27, form: "serpent", species: "rudinn", skin: "#dfe6f5", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#ffffff", accent: "#7fd4e8", s1: ["ルディンのダイヤ弾", 230, "dark"], s2: ["蛇の体当たり", 205, "metal"], d1: "ダイヤを放つ遠距離攻撃" });
}
export var HATHY_NAMES = ["ハーティ", "Hathy"];
export function hathyCard(name) {
  return extraFixedCard(name, { epithet: "ハートの兵士", classId: "monster", elementId: "dark", subElementId: "lovely", hp: 148, atk: 26, spd: 28, form: "humanoid", species: "hathy", skin: "#c03a2a", hair: "#8a2a2a", primary: "#c03a2a", secondary: "#ffffff", accent: "#f2a0b5", s1: ["ハーティのハート弾", 225, "dark"], s2: ["フラート", 90, "lovely"], d1: "ハートを放つ遠距離攻撃", d2: "誘惑を放つ全体攻撃" });
}
export var JIGSAW_NAMES = ["ジグソー・ジョー", "Jigsaw Joe"];
export function jigsawCard(name) {
  return extraFixedCard(name, { epithet: "ジグソーの男", classId: "monster", elementId: "normal", subElementId: "earth", hp: 152, atk: 27, spd: 26, form: "humanoid", species: "jigsaw", skin: "#e8c85a", hair: "#6d4c41", primary: "#6d4c41", secondary: "#ffffff", accent: "#f4c92f", s1: ["ジョーのパズル撃", 230, "normal"], s2: ["命の欠片弾", 200, "earth"], d2: "欠片を放つ遠距離攻撃" });
}
export var LANINO_NAMES = ["ランバ", "ラニーノ", "Lanino"];
export function laninoCard(name) {
  return extraFixedCard(name, { epithet: "月の天気キャスター", classId: "mage", elementId: "wind", subElementId: "light", hp: 152, atk: 28, spd: 29, form: "humanoid", species: "lanino", skin: "#dfe6f5", hair: "#26355e", primary: "#26355e", secondary: "#ffffff", accent: "#ffe9a8", s1: ["ランバの月光弾", 240, "wind"], s2: ["天気予報の嵐", 85, "wind"], d1: "月光を放つ遠距離攻撃", d2: "嵐を広げる全体攻撃" });
}
export var ELNINA_NAMES = ["エルニーナ", "Elnina"];
export function elninaCard(name) {
  return extraFixedCard(name, { epithet: "太陽の天気キャスター", classId: "mage", elementId: "flame", subElementId: "light", hp: 152, atk: 28, spd: 29, form: "humanoid", species: "elnina", skin: "#ffe0d0", hair: "#f4532a", primary: "#f4532a", secondary: "#ffffff", accent: "#f4c92f", s1: ["エルニーナの日光弾", 240, "flame"], s2: ["晴天のシャワー", 85, "light"], d1: "日光を放つ遠距離攻撃", d2: "光のシャワーを広げる全体攻撃" });
}
export var KNIGHTDR_NAMES = ["咆哮の騎士", "ローリングナイト", "Roaring Knight"];
export function knightDrCard(name) {
  return extraFixedCard(name, { epithet: "咆哮の騎士", classId: "knight", elementId: "dark", subElementId: "horror", hp: 196, atk: 36, spd: 32, form: "humanoid", species: "knightdr", skin: "#23232e", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#dfe6f5", s1: ["騎士の黒剣撃", 285, "dark"], s2: ["剣の弾幕", 95, "dark"], d2: "剣の弾幕を広げる全体攻撃" });
}
export var NK_RAPI_NAMES = ["ラピ（NIKKE）", "ラピ", "Rapi"];
export function nkrapiCard(name) {
  return extraFixedCard(name, { epithet: "カウンターズのリーダー", classId: "ranger", elementId: "fire", subElementId: "battle", hp: 172, atk: 31, spd: 30, form: "humanoid", species: "nkrapi", skin: "#ffe0d0", hair: "#e8c85a", primary: "#3a3f4a", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ラピのフルバースト", 255, "fire"], s2: ["ミサイルランチャー斉射", 100, "fire"], d1: "ライフルで撃ち抜く遠距離攻撃", d2: "ミサイルを広げる全体攻撃" });
}
export var NK_ANIS_NAMES = ["アニス（NIKKE）", "アニス", "Anis"];
export function nkanisCard(name) {
  return extraFixedCard(name, { epithet: "カウンターズのムードメーカー", classId: "ranger", elementId: "thunder", subElementId: "lovely", hp: 165, atk: 29, spd: 28, form: "humanoid", species: "nkanis", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#f2f2f2", secondary: "#23232e", accent: "#7cc7ff", s1: ["アニスのグレネード", 240, "thunder"], s2: ["ツッコミラリアット", 190, "battle"], d1: "グレネードを放つ遠距離攻撃", d2: "勢いよく突っ込む近距離攻撃" });
}
export var NK_NEON_NAMES = ["ネオン（NIKKE）", "ネオン", "Neon"];
export function nkneonCard(name) {
  return extraFixedCard(name, { epithet: "火力こそ正義", classId: "ranger", elementId: "fire", subElementId: "thunder", hp: 160, atk: 30, spd: 27, form: "humanoid", species: "nkneon", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#2a4d9b", secondary: "#ffffff", accent: "#f4532a", s1: ["ネオンのショットガン", 245, "fire"], s2: ["火力自慢の猛連射", 210, "fire"], d1: "ショットガンを放つ遠距離攻撃", d2: "連射で攻める遠距離攻撃" });
}
export var NK_MODERNIA_NAMES = ["モダニア", "マリアン", "Modernia", "Marian"];
export function nkmoderniaCard(name) {
  return extraFixedCard(name, { epithet: "ヘレティックの女王", classId: "mage", elementId: "dark", subElementId: "metal", hp: 185, atk: 33, spd: 29, form: "humanoid", species: "nkmodernia", skin: "#ffe0d0", hair: "#e8e4da", primary: "#23232e", secondary: "#5a2a6e", accent: "#d92b3a", s1: ["モダニアの粒子砲", 270, "dark"], s2: ["ヘレティックの翼", 230, "metal"], d1: "粒子砲で撃つ遠距離攻撃", d2: "翼で斬りつける近距離攻撃" });
}
export var NK_LITER_NAMES = ["リター", "Liter"];
export function nkliterCard(name) {
  return extraFixedCard(name, { epithet: "天才整備士のおばあちゃん", classId: "mage", elementId: "earth", subElementId: "metal", hp: 150, atk: 26, spd: 24, form: "humanoid", species: "nkliter", skin: "#ffe0d0", hair: "#c9ced6", primary: "#e8862a", secondary: "#3a3f4a", accent: "#7cc7ff", s1: ["リターのスパナ投げ", 225, "earth"], s2: ["緊急修理ブースト", 170, "metal"], d1: "スパナを投げる遠距離攻撃", d2: "修理で立て直す遠距離攻撃" });
}
export var NK_CENTI_NAMES = ["センチ", "Centi"];
export function nkcentiCard(name) {
  return extraFixedCard(name, { epithet: "マイティーツールズの職人", classId: "knight", elementId: "earth", subElementId: "metal", hp: 180, atk: 28, spd: 22, form: "humanoid", species: "nkcenti", skin: "#f2c79b", hair: "#2e7d5b", primary: "#e8c85a", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["センチのクレーン撃", 240, "earth"], s2: ["即席バリケード", 180, "metal"], d1: "クレーンで叩く近距離攻撃", d2: "バリケードで守る近距離攻撃" });
}
export var NK_RAPUNZEL_NAMES = ["ラプンツェル（NIKKE）", "Rapunzel (NIKKE)"];
export function nkrapunzelCard(name) {
  return extraFixedCard(name, { epithet: "パイオニアの聖女", classId: "mage", elementId: "light", subElementId: "wind", hp: 168, atk: 28, spd: 26, form: "humanoid", species: "nkrapunzel", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2f2f2", secondary: "#f4c92f", accent: "#ffd7ec", s1: ["ラプンツェルの聖杖", 235, "light"], s2: ["祈りの加護", 175, "light"], d1: "聖なる光を放つ遠距離攻撃", d2: "祈りで守る遠距離攻撃" });
}
export var NK_SNOWWHITE_NAMES = ["スノーホワイト（NIKKE）", "Snow White (NIKKE)"];
export function nksnowwhiteCard(name) {
  return extraFixedCard(name, { epithet: "パイオニアの重火器", classId: "ranger", elementId: "metal", subElementId: "ice", hp: 178, atk: 32, spd: 25, form: "humanoid", species: "nksnowwhite", skin: "#ffe0d0", hair: "#e8e4da", primary: "#3a3f4a", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["セブンドワーフス", 265, "metal"], s2: ["対ラプチャー徹甲弾", 235, "metal"], d1: "重火器で撃つ遠距離攻撃", d2: "徹甲弾で撃ち抜く遠距離攻撃" });
}
export var NK_SCARLET_NAMES = ["スカーレット（NIKKE）", "Scarlet (NIKKE)"];
export function nkscarletCard(name) {
  return extraFixedCard(name, { epithet: "流れの剣士", classId: "assassin", elementId: "thunder", subElementId: "wind", hp: 170, atk: 33, spd: 34, form: "humanoid", species: "nkscarlet", skin: "#ffe0d0", hair: "#e8e4da", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["スカーレットの居合", 270, "thunder"], s2: ["雷切りの連撃", 225, "wind"], d1: "居合で斬る近距離攻撃", d2: "風の連撃で斬る近距離攻撃" });
}
export var NK_HARRAN_NAMES = ["ハラン", "Harran"];
export function nkharranCard(name) {
  return extraFixedCard(name, { epithet: "魔女の毒使い", classId: "mage", elementId: "dark", subElementId: "horror", hp: 162, atk: 29, spd: 27, form: "humanoid", species: "nkharran", skin: "#e8d8f0", hair: "#5a2a6e", primary: "#23232e", secondary: "#2e7d5b", accent: "#b39ddb", s1: ["ハランの毒霧", 100, "dark"], s2: ["カラスの急襲", 215, "horror"], d1: "毒霧を広げる全体攻撃", d2: "カラスが襲う遠距離攻撃" });
}
export var NK_ISABEL_NAMES = ["イザベル（NIKKE）", "Isabel (NIKKE)"];
export function nkisabelCard(name) {
  return extraFixedCard(name, { epithet: "愛に飢えた花嫁", classId: "assassin", elementId: "dark", subElementId: "lovely", hp: 166, atk: 30, spd: 31, form: "humanoid", species: "nkisabel", skin: "#ffe0d0", hair: "#b03a5b", primary: "#f2f2f2", secondary: "#b03a5b", accent: "#23232e", s1: ["イザベルの愛の爪", 250, "dark"], s2: ["束縛のベール", 200, "lovely"], d1: "爪で斬る近距離攻撃", d2: "ベールで絡める遠距離攻撃" });
}
export var NK_NOAH_NAMES = ["ノア（NIKKE）", "Noah (NIKKE)"];
export function nknoahCard(name) {
  return extraFixedCard(name, { epithet: "インヘルトの盾", classId: "knight", elementId: "earth", subElementId: "metal", hp: 182, atk: 27, spd: 23, form: "humanoid", species: "nknoah", skin: "#f2c79b", hair: "#f06292", primary: "#e8c85a", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["ノアのシールドバッシュ", 235, "earth"], s2: ["絶対防御の構え", 185, "metal"], d1: "盾で殴る近距離攻撃", d2: "構えで守る近距離攻撃" });
}
export var NK_PRIVATY_NAMES = ["プリバティ", "Privaty"];
export function nkprivatyCard(name) {
  return extraFixedCard(name, { epithet: "トライアングルのエース", classId: "ranger", elementId: "water", subElementId: "battle", hp: 168, atk: 30, spd: 29, form: "humanoid", species: "nkprivaty", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["プリバティの制圧射撃", 250, "water"], s2: ["ツンデレボルト", 205, "thunder"], d1: "制圧射撃の遠距離攻撃", d2: "電撃を放つ遠距離攻撃" });
}
export var NK_ADMI_NAMES = ["アドミ", "Admi"];
export function nkadmiCard(name) {
  return extraFixedCard(name, { epithet: "トライアングルの狙撃手", classId: "ranger", elementId: "wind", subElementId: "normal", hp: 158, atk: 29, spd: 28, form: "humanoid", species: "nkadmi", skin: "#ffe0d0", hair: "#c9a86a", primary: "#26355e", secondary: "#f2f2f2", accent: "#f06292", s1: ["アドミの静寂射撃", 245, "wind"], s2: ["猫パンチ", 175, "battle"], d1: "静かに狙撃する遠距離攻撃", d2: "猫パンチの近距離攻撃" });
}
export var NK_JULIA_NAMES = ["ジュリア（NIKKE）", "Julia (NIKKE)"];
export function nkjuliaCard(name) {
  return extraFixedCard(name, { epithet: "バイオリンの調べ", classId: "mage", elementId: "wind", subElementId: "light", hp: 156, atk: 27, spd: 27, form: "humanoid", species: "nkjulia", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#5d4037", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ジュリアの旋律", 230, "wind"], s2: ["弦の斬撃", 200, "wind"], d1: "旋律を放つ遠距離攻撃", d2: "弦で斬る遠距離攻撃" });
}
export var NK_SIGNAL_NAMES = ["シグナル", "Signal"];
export function nksignalCard(name) {
  return extraFixedCard(name, { epithet: "通信のエキスパート", classId: "mage", elementId: "thunder", subElementId: "wind", hp: 154, atk: 26, spd: 28, form: "humanoid", species: "nksignal", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#2a4d9b", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["シグナルの電波妨害", 220, "thunder"], s2: ["ドローンアタック", 195, "metal"], d1: "電波で妨害する遠距離攻撃", d2: "ドローンで攻める遠距離攻撃" });
}
export var NK_DELTA_NAMES = ["デルタ", "Delta"];
export function nkdeltaCard(name) {
  return extraFixedCard(name, { epithet: "スクラップの軍人", classId: "ranger", elementId: "battle", subElementId: "earth", hp: 170, atk: 29, spd: 26, form: "humanoid", species: "nkdelta", skin: "#f2c79b", hair: "#3a3f4a", primary: "#2e7d5b", secondary: "#3a3f4a", accent: "#e8c85a", s1: ["デルタの突撃銃", 240, "battle"], s2: ["軍用ナイフ", 205, "battle"], d1: "突撃銃で撃つ遠距離攻撃", d2: "ナイフで斬る近距離攻撃" });
}
export var NK_MIHARA_NAMES = ["ミハラ", "Mihara"];
export function nkmiharaCard(name) {
  return extraFixedCard(name, { epithet: "ワードレスの隊長", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 164, atk: 29, spd: 30, form: "humanoid", species: "nkmihara", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#8a2a2a", accent: "#b39ddb", s1: ["ミハラの感覚共有", 235, "dark"], s2: ["痛覚の鞭", 210, "dark"], d1: "感覚を共有させる遠距離攻撃", d2: "鞭で打つ近距離攻撃" });
}
export var NK_YUNI_NAMES = ["ユニ", "Yuni"];
export function nkyuniCard(name) {
  return extraFixedCard(name, { epithet: "ワードレスの問題児", classId: "mage", elementId: "dark", subElementId: "horror", hp: 158, atk: 28, spd: 29, form: "humanoid", species: "nkyuni", skin: "#ffe0d0", hair: "#f06292", primary: "#23232e", secondary: "#f06292", accent: "#f4c92f", s1: ["ユニのお仕置き", 240, "dark"], s2: ["拘束チェーン", 195, "horror"], d1: "お仕置きする近距離攻撃", d2: "チェーンで縛る遠距離攻撃" });
}
export var NK_POLI_NAMES = ["ポリ", "Poli"];
export function nkpoliCard(name) {
  return extraFixedCard(name, { epithet: "アーク警察の犬", classId: "knight", elementId: "earth", subElementId: "lovely", hp: 160, atk: 27, spd: 27, form: "humanoid", species: "nkpoli", skin: "#ffe0d0", hair: "#e8c85a", primary: "#26355e", secondary: "#f2f2f2", accent: "#f06292", s1: ["ポリの警棒アタック", 230, "earth"], s2: ["追跡ダッシュ", 200, "wind"], d1: "警棒で叩く近距離攻撃", d2: "追跡して噛みつく近距離攻撃" });
}
export var NK_MIRANDA_NAMES = ["ミランダ（勝利の女神：NIKKE）", "ミランダ", "Miranda"];
export function nkmirandaCard(name) {
  return extraFixedCard(name, { epithet: "自称名探偵", classId: "mage", elementId: "faker", subElementId: "wind", hp: 152, atk: 25, spd: 28, form: "humanoid", species: "nkmiranda", skin: "#ffe0d0", hair: "#b03a5b", primary: "#f2f2f2", secondary: "#26355e", accent: "#f4c92f", s1: ["ミランダの名推理", 215, "faker"], s2: ["証拠品スロー", 180, "normal"], d1: "推理で追い詰める遠距離攻撃", d2: "証拠品を投げる遠距離攻撃" });
}
export var NK_BRID_NAMES = ["ブリッド", "Brid"];
export function nkbridCard(name) {
  return extraFixedCard(name, { epithet: "アズールの車掌", classId: "ranger", elementId: "water", subElementId: "metal", hp: 166, atk: 28, spd: 27, form: "humanoid", species: "nkbrid", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#7cc7ff", accent: "#d92b3a", s1: ["ブリッドの車載砲", 240, "water"], s2: ["発車オーライ", 195, "metal"], d1: "車載砲で撃つ遠距離攻撃", d2: "突進する近距離攻撃" });
}
export var NK_SOLIN_NAMES = ["ソリン", "Soline"];
export function nksolinCard(name) {
  return extraFixedCard(name, { epithet: "アズールの新人", classId: "ranger", elementId: "fire", subElementId: "lovely", hp: 155, atk: 27, spd: 29, form: "humanoid", species: "nksolin", skin: "#ffe0d0", hair: "#f6c177", primary: "#f06292", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["ソリンの元気玉", 225, "fire"], s2: ["どじっ子ダイブ", 190, "battle"], d1: "元気玉を放つ遠距離攻撃", d2: "飛び込む近距離攻撃" });
}
export var NK_EMA_NAMES = ["エマ（NIKKE）", "Ema (NIKKE)"];
export function nkemaCard(name) {
  return extraFixedCard(name, { epithet: "アブソルートの母", classId: "mage", elementId: "light", subElementId: "lovely", hp: 164, atk: 27, spd: 25, form: "humanoid", species: "nkema", skin: "#ffe0d0", hair: "#f6c177", primary: "#f2f2f2", secondary: "#f06292", accent: "#f4c92f", s1: ["エマの癒し弾", 215, "light"], s2: ["お母さんの説教", 180, "faker"], d1: "癒しの弾を放つ遠距離攻撃", d2: "説教で怯ませる遠距離攻撃" });
}
export var NK_EUNHWA_NAMES = ["ウンファ", "Eunhwa"];
