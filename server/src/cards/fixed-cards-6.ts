// @ts-nocheck
// 固定カード（ヒーローバンクほか）（続き）
// カードデータ（作品別ファイル。旧 generate.ts L72816-L74015）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import { ALIAS_CANONICAL } from "./alias-register";
import { NK_ADMI_NAMES, NK_ANIS_NAMES, NK_BRID_NAMES, NK_CENTI_NAMES, NK_DELTA_NAMES, NK_EMA_NAMES,
  NK_EUNHWA_NAMES, NK_HARRAN_NAMES, NK_ISABEL_NAMES, NK_JULIA_NAMES, NK_LITER_NAMES,
  NK_MIHARA_NAMES, NK_MIRANDA_NAMES, NK_MODERNIA_NAMES, NK_NEON_NAMES, NK_NOAH_NAMES,
  NK_POLI_NAMES, NK_PRIVATY_NAMES, NK_RAPI_NAMES, NK_RAPUNZEL_NAMES, NK_SCARLET_NAMES,
  NK_SIGNAL_NAMES, NK_SNOWWHITE_NAMES, NK_SOLIN_NAMES, NK_YUNI_NAMES, nkadmiCard, nkanisCard,
  nkbridCard, nkcentiCard, nkdeltaCard, nkemaCard, nkharranCard, nkisabelCard, nkjuliaCard,
  nkliterCard, nkmiharaCard, nkmirandaCard, nkmoderniaCard, nkneonCard, nknoahCard, nkpoliCard,
  nkprivatyCard, nkrapiCard, nkrapunzelCard, nkscarletCard, nksignalCard, nksnowwhiteCard,
  nksolinCard, nkyuniCard } from "./fixed-cards-5";

export function nkeunhwaCard(name) {
  return extraFixedCard(name, { epithet: "アブソルートの鬼教官", classId: "ranger", elementId: "ice", subElementId: "battle", hp: 168, atk: 30, spd: 28, form: "humanoid", species: "nkeunhwa", skin: "#ffe0d0", hair: "#e8e4da", primary: "#23232e", secondary: "#8a2a2a", accent: "#7cc7ff", s1: ["ウンファの冷徹射撃", 250, "ice"], s2: ["規律の平手打ち", 195, "battle"], d1: "冷徹に狙撃する遠距離攻撃", d2: "平手打ちの近距離攻撃" });
}
export var NK_DIESEL_NAMES = ["ディーゼル", "Diesel"];
export function nkdieselCard(name) {
  return extraFixedCard(name, { epithet: "インフィニティレールの歌姫", classId: "ranger", elementId: "fire", subElementId: "lovely", hp: 166, atk: 28, spd: 26, form: "humanoid", species: "nkdiesel", skin: "#ffe0d0", hair: "#f06292", primary: "#26355e", secondary: "#f2f2f2", accent: "#ffd7ec", s1: ["ディーゼルの機関銃", 240, "fire"], s2: ["いちごキャンディ", 175, "lovely"], d1: "機関銃で撃つ遠距離攻撃", d2: "キャンディを投げる遠距離攻撃" });
}
export var NK_GUILLOTINE_NAMES = ["ギロチン", "Guillotine"];
export function nkguillotineCard(name) {
  return extraFixedCard(name, { epithet: "中二病の執行者", classId: "assassin", elementId: "dark", subElementId: "thunder", hp: 160, atk: 29, spd: 30, form: "humanoid", species: "nkguillotine", skin: "#ffe0d0", hair: "#26355e", primary: "#23232e", secondary: "#5a2a6e", accent: "#7cc7ff", s1: ["ギロチンの断罪剣", 245, "dark"], s2: ["封印されし右腕", 215, "thunder"], d1: "断罪剣で斬る近距離攻撃", d2: "右腕の力を放つ遠距離攻撃" });
}
export var NK_MAIDEN_NAMES = ["メイデン", "Maiden"];
export function nkmaidenCard(name) {
  return extraFixedCard(name, { epithet: "言葉で殺す女", classId: "mage", elementId: "ice", subElementId: "dark", hp: 168, atk: 29, spd: 27, form: "humanoid", species: "nkmaiden", skin: "#ffe0d0", hair: "#e8e4da", primary: "#23232e", secondary: "#26355e", accent: "#b39ddb", s1: ["メイデンの言霊", 240, "ice"], s2: ["凍結の命言", 205, "ice"], d1: "言霊で縛る遠距離攻撃", d2: "凍らせる遠距離攻撃" });
}
export var NK_PEPPER_NAMES = ["ペッパー", "Pepper"];
export function nkpepperCard(name) {
  return extraFixedCard(name, { epithet: "セラフィムの医師", classId: "mage", elementId: "water", subElementId: "light", hp: 162, atk: 27, spd: 26, form: "humanoid", species: "nkpepper", skin: "#ffe0d0", hair: "#f06292", primary: "#f2f2f2", secondary: "#7cc7ff", accent: "#d92b3a", s1: ["ペッパーの注射アタック", 225, "water"], s2: ["緊急治療ショット", 180, "light"], d1: "注射で攻める遠距離攻撃", d2: "治療ショットの遠距離攻撃" });
}
export var NK_JACKAL_NAMES = ["ジャッカル", "Jackal"];
export function nkjackalCard(name) {
  return extraFixedCard(name, { epithet: "バイパーの忠犬", classId: "assassin", elementId: "battle", subElementId: "dark", hp: 158, atk: 29, spd: 32, form: "humanoid", species: "nkjackal", skin: "#f2c79b", hair: "#e8862a", primary: "#3a3f4a", secondary: "#23232e", accent: "#f4c92f", s1: ["ジャッカルの噛みつき", 240, "battle"], s2: ["爆弾おもちゃ", 205, "fire"], d1: "噛みつく近距離攻撃", d2: "爆弾を投げる遠距離攻撃" });
}
export var NK_VIPER_NAMES = ["バイパー", "Viper"];
export function nkviperCard(name) {
  return extraFixedCard(name, { epithet: "エクスターナーの毒蛇", classId: "mage", elementId: "faker", subElementId: "dark", hp: 166, atk: 29, spd: 29, form: "humanoid", species: "nkviper", skin: "#ffe0d0", hair: "#f06292", primary: "#23232e", secondary: "#f06292", accent: "#2e7d5b", s1: ["バイパーの毒牙", 245, "faker"], s2: ["甘い嘘", 200, "dark"], d1: "毒牙で噛む近距離攻撃", d2: "嘘で惑わす遠距離攻撃" });
}
export var NK_RUPEE_NAMES = ["ルピー（NIKKE）", "Rupee (NIKKE)"];
export function nkrupeeCard(name) {
  return extraFixedCard(name, { epithet: "タレントショップの看板娘", classId: "ranger", elementId: "light", subElementId: "lovely", hp: 164, atk: 28, spd: 27, form: "humanoid", species: "nkrupee", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f06292", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ルピーのショッピング弾", 235, "light"], s2: ["セールのお知らせ", 90, "lovely"], d1: "買い物袋で撃つ遠距離攻撃", d2: "セールの声を広げる全体攻撃" });
}
export var NK_ALICE_NAMES = ["アリス（NIKKE）", "Alice (NIKKE)"];
export function nkaliceCard(name) {
  return extraFixedCard(name, { epithet: "アンリミテッドの夢見少女", classId: "ranger", elementId: "ice", subElementId: "lovely", hp: 158, atk: 28, spd: 28, form: "humanoid", species: "nkalice", skin: "#ffe0d0", hair: "#ffd7ec", primary: "#f06292", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["アリスの不思議弾", 240, "ice"], s2: ["うさぎさんダッシュ", 200, "wind"], d1: "不思議な弾を放つ遠距離攻撃", d2: "駆け回る近距離攻撃" });
}
export var NK_SUGAR_NAMES = ["シュガー（NIKKE）", "Sugar (NIKKE)"];
export function nksugarCard(name) {
  return extraFixedCard(name, { epithet: "カフェスウィーティーの配達屋", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 166, atk: 29, spd: 30, form: "humanoid", species: "nksugar", skin: "#f2c79b", hair: "#23232e", primary: "#23232e", secondary: "#e8c85a", accent: "#d92b3a", s1: ["シュガーの速射", 245, "wind"], s2: ["バイク突撃", 215, "battle"], d1: "速射で撃つ遠距離攻撃", d2: "バイクで突っ込む近距離攻撃" });
}
export var NK_FRIMA_NAMES = ["フリマ", "Frima"];
export function nkfrimaCard(name) {
  return extraFixedCard(name, { epithet: "カフェスウィーティーの眠り姫", classId: "mage", elementId: "faker", subElementId: "normal", hp: 156, atk: 26, spd: 22, form: "humanoid", species: "nkfrima", skin: "#ffe0d0", hair: "#c9a86a", primary: "#f2f2f2", secondary: "#ffd7ec", accent: "#b39ddb", s1: ["フリマの眠気弾", 220, "faker"], s2: ["お昼寝バリア", 170, "normal"], d1: "眠気を放つ遠距離攻撃", d2: "バリアで守る近距離攻撃" });
}
export var NK_MILK_NAMES = ["ミルク（NIKKE）", "Milk (NIKKE)"];
export function nkmilkCard(name) {
  return extraFixedCard(name, { epithet: "カフェスウィーティーの毒舌", classId: "assassin", elementId: "battle", subElementId: "faker", hp: 160, atk: 28, spd: 29, form: "humanoid", species: "nkmilk", skin: "#ffe0d0", hair: "#e8e4da", primary: "#23232e", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["ミルクの拳", 240, "battle"], s2: ["毒舌の一撃", 195, "faker"], d1: "拳で殴る近距離攻撃", d2: "毒舌で怯ませる遠距離攻撃" });
}
export var NK_LUDMILLA_NAMES = ["ルドミラ", "Ludmilla"];
export function nkludmillaCard(name) {
  return extraFixedCard(name, { epithet: "アンリミテッドの女王", classId: "knight", elementId: "ice", subElementId: "light", hp: 170, atk: 29, spd: 26, form: "humanoid", species: "nkludmilla", skin: "#ffe0d0", hair: "#e8e4da", primary: "#26355e", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ルドミラの氷槍", 245, "ice"], s2: ["女王の威厳", 195, "light"], d1: "氷槍で突く近距離攻撃", d2: "威厳で圧する遠距離攻撃" });
}
export var NK_YAN_NAMES = ["ヤン（NIKKE）", "ヤン", "Yan"];
export function nkyanCard(name) {
  return extraFixedCard(name, { epithet: "タレントショップの策士", classId: "mage", elementId: "faker", subElementId: "light", hp: 162, atk: 27, spd: 27, form: "humanoid", species: "nkyan", skin: "#ffe0d0", hair: "#23232e", primary: "#8a2a2a", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ヤンの商談術", 225, "faker"], s2: ["値引き交渉", 175, "normal"], d1: "商談で追い詰める遠距離攻撃", d2: "交渉で惑わす遠距離攻撃" });
}
export var NK_NOVEL_NAMES = ["ノベル", "Novel"];
export function nknovelCard(name) {
  return extraFixedCard(name, { epithet: "自称名探偵二世", classId: "mage", elementId: "faker", subElementId: "wind", hp: 158, atk: 26, spd: 28, form: "humanoid", species: "nknovel", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#5d4037", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["ノベルの推理ショー", 220, "faker"], s2: ["虫眼鏡ビーム", 185, "light"], d1: "推理を披露する遠距離攻撃", d2: "虫眼鏡で照らす遠距離攻撃" });
}
export var NK_EXIA_NAMES = ["エクシア", "Exia"];
export function nkexiaCard(name) {
  return extraFixedCard(name, { epithet: "プロトコルのハッカー", classId: "mage", elementId: "thunder", subElementId: "metal", hp: 156, atk: 27, spd: 29, form: "humanoid", species: "nkexia", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#23232e", secondary: "#3a3f4a", accent: "#2e7d5b", s1: ["エクシアのハッキング", 230, "thunder"], s2: ["ゲームキャラ召喚", 200, "metal"], d1: "ハッキングで攻める遠距離攻撃", d2: "キャラを召喚する遠距離攻撃" });
}
export var NK_SODA_NAMES = ["ソーダ", "Soda"];
export function nksodaCard(name) {
  return extraFixedCard(name, { epithet: "メイド・フォー・ユーの癒し", classId: "mage", elementId: "lovely", subElementId: "water", hp: 162, atk: 26, spd: 26, form: "humanoid", species: "nksoda", skin: "#ffe0d0", hair: "#f6c177", primary: "#f2f2f2", secondary: "#f06292", accent: "#7cc7ff", s1: ["ソーダのお掃除アタック", 215, "lovely"], s2: ["ご主人様パワー", 180, "light"], d1: "お掃除で攻める近距離攻撃", d2: "元気を分ける遠距離攻撃" });
}
export var NK_COCOA_NAMES = ["ココア（勝利の女神：NIKKE）", "ココア", "Cocoa"];
export function nkcocoaCard(name) {
  return extraFixedCard(name, { epithet: "メイド・フォー・ユーのしっかり者", classId: "ranger", elementId: "normal", subElementId: "lovely", hp: 160, atk: 27, spd: 27, form: "humanoid", species: "nkcocoa", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#f2f2f2", secondary: "#8a2a2a", accent: "#f4c92f", s1: ["ココアのケチャップ弾", 225, "normal"], s2: ["完璧な接客", 180, "lovely"], d1: "ケチャップで撃つ遠距離攻撃", d2: "接客で惑わす遠距離攻撃" });
}
export var NK_MARY_NAMES = ["メアリー（NIKKE）", "Mary (NIKKE)"];
export function nkmaryCard(name) {
  return extraFixedCard(name, { epithet: "セラフィムの夜勤医師", classId: "mage", elementId: "dark", subElementId: "water", hp: 168, atk: 28, spd: 26, form: "humanoid", species: "nkmary", skin: "#ffe0d0", hair: "#26355e", primary: "#23232e", secondary: "#26355e", accent: "#d92b3a", s1: ["メアリーの深夜診療", 235, "dark"], s2: ["安眠注射", 195, "water"], d1: "診療で攻める遠距離攻撃", d2: "注射で眠らせる遠距離攻撃" });
}
export var MT_SAMUS_NAMES = ["サムス・アラン", "サムス", "Samus Aran", "Samus"];
export function mtsamusCard(name) {
  return extraFixedCard(name, { epithet: "銀河最強のバウンティハンター", classId: "ranger", elementId: "metal", subElementId: "thunder", hp: 185, atk: 33, spd: 32, form: "humanoid", species: "mtsamus", skin: "#ffe0d0", hair: "#e8c85a", primary: "#e8862a", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["チャージビーム", 265, "thunder"], s2: ["ミサイル", 220, "fire"], d1: "溜めたビームを放つ遠距離攻撃", d2: "ミサイルを撃つ遠距離攻撃" });
}
export var MT_ZERO_NAMES = ["ゼロスーツサムス", "Zero Suit Samus"];
export function mtzeroCard(name) {
  return extraFixedCard(name, { epithet: "素顔の戦士", classId: "assassin", elementId: "thunder", subElementId: "battle", hp: 165, atk: 30, spd: 36, form: "humanoid", species: "mtzero", skin: "#ffe0d0", hair: "#e8c85a", primary: "#2a4d9b", secondary: "#7cc7ff", accent: "#d92b3a", s1: ["パラライザー", 230, "thunder"], s2: ["プラズマウィップ", 215, "thunder"], d1: "麻痺弾を放つ遠距離攻撃", d2: "ウィップで打つ近距離攻撃" });
}
export var MT_RIDLEY_NAMES = ["リドリー", "Ridley"];
export function mtridleyCard(name) {
  return extraFixedCard(name, { epithet: "宇宙海賊の最高幹部", classId: "monster", elementId: "dragon", subElementId: "flame", hp: 195, atk: 35, spd: 30, form: "dragon", species: "mtridley", skin: "#5a2a6e", hair: "#3a1a4a", primary: "#5a2a6e", secondary: "#23232e", accent: "#f4532a", s1: ["リドリーの火炎弾", 260, "flame"], s2: ["テイルスピア", 240, "dragon"], d1: "火炎弾を放つ遠距離攻撃", d2: "尻尾で突く近距離攻撃" });
}
export var MT_METARIDLEY_NAMES = ["メタリドリー", "Meta Ridley"];
export function mtmetaridleyCard(name) {
  return extraFixedCard(name, { epithet: "機械化された翼竜", classId: "monster", elementId: "metal", subElementId: "dragon", hp: 198, atk: 35, spd: 29, form: "dragon", species: "mtmetaridley", skin: "#3a3f4a", hair: "#23232e", primary: "#3a3f4a", secondary: "#5a2a6e", accent: "#d92b3a", s1: ["メタリドリーの爆撃", 105, "metal"], s2: ["メタルクロー", 245, "metal"], d1: "爆撃を広げる全体攻撃", d2: "金属の爪で斬る近距離攻撃" });
}
export var MT_KRAID_NAMES = ["クレイド", "Kraid"];
export function mtkraidCard(name) {
  return extraFixedCard(name, { epithet: "巨大要塞", classId: "monster", elementId: "earth", subElementId: "horror", hp: 200, atk: 34, spd: 16, form: "golem", species: "mtkraid", skin: "#2e7d5b", hair: "#1a4a2a", primary: "#2e7d5b", secondary: "#e8c85a", accent: "#d92b3a", s1: ["クレイドの腹爪", 255, "earth"], s2: ["トゲ発射", 230, "earth"], d1: "腹の爪を飛ばす遠距離攻撃", d2: "トゲを放つ遠距離攻撃" });
}
export var MT_MOTHERBRAIN_NAMES = ["マザーブレイン", "Mother Brain"];
export function mtmotherbrainCard(name) {
  return extraFixedCard(name, { epithet: "ゼーベスの支配脳", classId: "mage", elementId: "horror", subElementId: "thunder", hp: 190, atk: 33, spd: 20, form: "golem", species: "mtmotherbrain", skin: "#b03a5b", hair: "#7a2040", primary: "#3a3f4a", secondary: "#b03a5b", accent: "#7cc7ff", s1: ["マザーブレインの眼光", 265, "horror"], s2: ["ハイパービーム", 280, "thunder"], d1: "眼光を放つ遠距離攻撃", d2: "極太ビームを放つ遠距離攻撃" });
}
export var MT_DARKSAMUS_NAMES = ["ダークサムス", "Dark Samus"];
export function mtdarksamusCard(name) {
  return extraFixedCard(name, { epithet: "フェイゾンの化身", classId: "ranger", elementId: "dark", subElementId: "ice", hp: 180, atk: 33, spd: 31, form: "humanoid", species: "mtdarksamus", skin: "#26355e", hair: "#1a2a4a", primary: "#26355e", secondary: "#101736", accent: "#7cc7ff", s1: ["フェイゾンビーム", 260, "dark"], s2: ["フェイゾン拡散", 100, "ice"], d1: "フェイゾンを放つ遠距離攻撃", d2: "フェイゾンを広げる全体攻撃" });
}
export var MT_METROID_NAMES = ["メトロイド", "Metroid"];
export function mtmetroidCard(name) {
  return extraFixedCard(name, { epithet: "浮遊する生命吸収体", classId: "monster", elementId: "ice", subElementId: "horror", hp: 170, atk: 30, spd: 28, form: "ghost", species: "mtmetroid", skin: "#7fd8b8", hair: "#2e7d5b", primary: "#c03a2a", secondary: "#7fd8b8", accent: "#f4c92f", s1: ["メトロイドの吸着", 245, "ice"], s2: ["エネルギー吸収", 210, "horror"], d1: "吸着して吸い取る近距離攻撃", d2: "生命力を吸う近距離攻撃" });
}
export var MT_BABY_NAMES = ["ベビーメトロイド", "ベビー", "Baby Metroid"];
export function mtbabyCard(name) {
  return extraFixedCard(name, { epithet: "サムスを慕う幼生体", classId: "monster", elementId: "lovely", subElementId: "ice", hp: 150, atk: 26, spd: 28, form: "ghost", species: "mtbaby", skin: "#7fd8b8", hair: "#2e7d5b", primary: "#c03a2a", secondary: "#7fd8b8", accent: "#ffd7ec", s1: ["ベビーの吸着", 215, "lovely"], s2: ["恩返しの献身", 190, "ice"], d1: "吸着する近距離攻撃", d2: "身を挺して守る近距離攻撃" });
}
export var MT_ALPHA_NAMES = ["アルファメトロイド", "Alpha Metroid"];
export function mtalphaCard(name) {
  return extraFixedCard(name, { epithet: "成長した捕食者", classId: "monster", elementId: "thunder", subElementId: "horror", hp: 175, atk: 31, spd: 29, form: "ghost", species: "mtalpha", skin: "#7fd8b8", hair: "#2e7d5b", primary: "#3a3f4a", secondary: "#e8c85a", accent: "#f4532a", s1: ["アルファの電撃体当たり", 250, "thunder"], s2: ["高速吸着", 220, "horror"], d1: "電撃を纏い突っ込む近距離攻撃", d2: "素早く吸着する近距離攻撃" });
}
export var MT_GAMMA_NAMES = ["ガンマメトロイド", "Gamma Metroid"];
export function mtgammaCard(name) {
  return extraFixedCard(name, { epithet: "電撃の大型種", classId: "monster", elementId: "thunder", subElementId: "dark", hp: 182, atk: 32, spd: 27, form: "ghost", species: "mtgamma", skin: "#7fd8b8", hair: "#2e7d5b", primary: "#26355e", secondary: "#e8c85a", accent: "#7cc7ff", s1: ["ガンマの放電", 105, "thunder"], s2: ["巨顎の噛みつき", 245, "dark"], d1: "放電を広げる全体攻撃", d2: "噛みつく近距離攻撃" });
}
export var MT_ZETA_NAMES = ["ゼータメトロイド", "Zeta Metroid"];
export function mtzetaCard(name) {
  return extraFixedCard(name, { epithet: "恐竜型の進化体", classId: "monster", elementId: "earth", subElementId: "flame", hp: 190, atk: 33, spd: 26, form: "beast", species: "mtzeta", skin: "#5d7a4a", hair: "#2e7d5b", primary: "#5d7a4a", secondary: "#e8c85a", accent: "#d92b3a", s1: ["ゼータの火球", 255, "flame"], s2: ["巨爪の一撃", 240, "earth"], d1: "火球を吐く遠距離攻撃", d2: "巨爪で薙ぐ近距離攻撃" });
}
export var MT_OMEGA_NAMES = ["オメガメトロイド", "Omega Metroid"];
export function mtomegaCard(name) {
  return extraFixedCard(name, { epithet: "最終進化形態", classId: "monster", elementId: "dragon", subElementId: "earth", hp: 198, atk: 35, spd: 25, form: "beast", species: "mtomega", skin: "#5d7a4a", hair: "#2e7d5b", primary: "#3a3f4a", secondary: "#e8c85a", accent: "#d92b3a", s1: ["オメガの咆哮弾", 265, "dragon"], s2: ["甲殻タックル", 250, "earth"], d1: "咆哮弾を放つ遠距離攻撃", d2: "甲殻で突っ込む近距離攻撃" });
}
export var MT_QUEEN_NAMES = ["クイーンメトロイド", "Queen Metroid"];
export function mtqueenCard(name) {
  return extraFixedCard(name, { epithet: "メトロイドの女王", classId: "monster", elementId: "horror", subElementId: "earth", hp: 200, atk: 35, spd: 20, form: "serpent", species: "mtqueen", skin: "#5d7a4a", hair: "#2e7d5b", primary: "#23232e", secondary: "#e8c85a", accent: "#c03a2a", s1: ["クイーンの酸弾", 260, "horror"], s2: ["産卵室の圧殺", 245, "earth"], d1: "酸弾を放つ遠距離攻撃", d2: "巨体で圧殺する近距離攻撃" });
}
export var MT_SAX_NAMES = ["SA-X", "エスエーエックス"];
export function mtsaxCard(name) {
  return extraFixedCard(name, { epithet: "サムスの複製体", classId: "ranger", elementId: "ice", subElementId: "dark", hp: 182, atk: 33, spd: 31, form: "humanoid", species: "mtsax", skin: "#7cc7ff", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#101736", accent: "#d92b3a", s1: ["SA-Xのアイスビーム", 260, "ice"], s2: ["スクリューアタック", 245, "dark"], d1: "氷のビームを放つ遠距離攻撃", d2: "回転して体当たりする近距離攻撃" });
}
export var MT_RAVEN_NAMES = ["レイヴンビーク", "Raven Beak"];
export function mtravenCard(name) {
  return extraFixedCard(name, { epithet: "鳥人族の戦士長", classId: "knight", elementId: "battle", subElementId: "dark", hp: 196, atk: 35, spd: 30, form: "humanoid", species: "mtravenbeak", skin: "#3a3f4a", hair: "#23232e", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["レイヴンビークの波動弾", 265, "battle"], s2: ["鳥人族の剣戟", 250, "dark"], d1: "波動弾を放つ遠距離攻撃", d2: "剣戟で斬る近距離攻撃" });
}
export var MT_ADAM_NAMES = ["アダム・マルコビッチ", "アダム", "Adam Malkovich"];
export function mtadamCard(name) {
  return extraFixedCard(name, { epithet: "銀河連邦の司令官", classId: "knight", elementId: "normal", subElementId: "metal", hp: 175, atk: 29, spd: 26, form: "humanoid", species: "mtadam", skin: "#f2c79b", hair: "#23232e", primary: "#2e7d5b", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["アダムの指揮射撃", 240, "normal"], s2: ["許可なき行動は認めん", 195, "faker"], d1: "指揮下で撃つ遠距離攻撃", d2: "命令で縛る遠距離攻撃" });
}
export var MT_ANTHONY_NAMES = ["アンソニー・ヒッグス", "アンソニー", "Anthony Higgs"];
export function mtanthonyCard(name) {
  return extraFixedCard(name, { epithet: "連邦の頼れる兄貴", classId: "ranger", elementId: "fire", subElementId: "battle", hp: 180, atk: 30, spd: 25, form: "humanoid", species: "mtanthony", skin: "#8a5a3a", hair: "#23232e", primary: "#2e7d5b", secondary: "#3a3f4a", accent: "#f4532a", s1: ["アンソニーのプラズマ砲", 250, "fire"], s2: ["兄貴のタックル", 215, "battle"], d1: "プラズマ砲で撃つ遠距離攻撃", d2: "タックルする近距離攻撃" });
}
export var MT_NIGHTMARE_NAMES = ["ナイトメア（メトロイド）", "Nightmare (Metroid)"];
export function mtnightmareCard(name) {
  return extraFixedCard(name, { epithet: "重力を操る悪夢", classId: "monster", elementId: "horror", subElementId: "dark", hp: 188, atk: 32, spd: 24, form: "ghost", species: "mtnightmare", skin: "#3a3f4a", hair: "#23232e", primary: "#3a3f4a", secondary: "#101736", accent: "#7cc7ff", s1: ["ナイトメアの重力弾", 255, "horror"], s2: ["悪夢の急降下", 235, "dark"], d1: "重力弾を放つ遠距離攻撃", d2: "急降下で襲う近距離攻撃" });
}
export var MT_PHANTOON_NAMES = ["ファントゥーン", "Phantoon"];
export function mtphantoonCard(name) {
  return extraFixedCard(name, { epithet: "幽霊船の怨念", classId: "monster", elementId: "horror", subElementId: "fire", hp: 180, atk: 31, spd: 26, form: "ghost", species: "mtphantoon", skin: "#7cc7ff", hair: "#2a4d9b", primary: "#26355e", secondary: "#101736", accent: "#f4532a", s1: ["ファントゥーンの青火", 250, "horror"], s2: ["怨念の眼光", 220, "dark"], d1: "青火を放つ遠距離攻撃", d2: "眼光で睨む遠距離攻撃" });
}
export var MT_DRAYGON_NAMES = ["ドレイゴーン", "Draygon"];
export function mtdraygonCard(name) {
  return extraFixedCard(name, { epithet: "深海の巨獣", classId: "monster", elementId: "water", subElementId: "thunder", hp: 190, atk: 32, spd: 22, form: "beast", species: "mtdraygon", skin: "#2f7fa8", hair: "#1a4a6e", primary: "#2f7fa8", secondary: "#7fd8b8", accent: "#f4c92f", s1: ["ドレイゴーンの粘液弾", 245, "water"], s2: ["水中タックル", 235, "thunder"], d1: "粘液を吐く遠距離攻撃", d2: "水中で突っ込む近距離攻撃" });
}
export var MT_CROCOMIRE_NAMES = ["クロコマイアー", "Crocomire"];
export function mtcrocomireCard(name) {
  return extraFixedCard(name, { epithet: "溶岩湖の巨体", classId: "monster", elementId: "flame", subElementId: "earth", hp: 192, atk: 33, spd: 18, form: "beast", species: "mtcrocomire", skin: "#c03a2a", hair: "#7a2040", primary: "#c03a2a", secondary: "#5d4037", accent: "#f4c92f", s1: ["クロコマイアーの火球", 250, "flame"], s2: ["巨体の押し出し", 230, "earth"], d1: "火球を吐く遠距離攻撃", d2: "巨体で押す近距離攻撃" });
}
export var MT_BOTWOON_NAMES = ["ボットゥーン", "Botwoon"];
export function mtbotwoonCard(name) {
  return extraFixedCard(name, { epithet: "水中の大蛇", classId: "monster", elementId: "water", subElementId: "earth", hp: 185, atk: 31, spd: 24, form: "serpent", species: "mtbotwoon", skin: "#2e7d5b", hair: "#1a4a2a", primary: "#2e7d5b", secondary: "#e8c85a", accent: "#7cc7ff", s1: ["ボットゥーンの酸ブレス", 250, "water"], s2: ["巻きつき", 225, "earth"], d1: "酸を吐く遠距離攻撃", d2: "巻きつく近距離攻撃" });
}
export var MT_KIHUNTER_NAMES = ["キハンター", "KiHunter"];
export function mtkihunterCard(name) {
  return extraFixedCard(name, { epithet: "宇宙海賊の飛行兵", classId: "monster", elementId: "wind", subElementId: "earth", hp: 165, atk: 29, spd: 30, form: "bird", species: "mtkihunter", skin: "#e8c85a", hair: "#8a6a1a", primary: "#e8c85a", secondary: "#5d4037", accent: "#d92b3a", s1: ["キハンターの針撃", 235, "wind"], s2: ["急降下アタック", 215, "battle"], d1: "針を放つ遠距離攻撃", d2: "急降下で襲う近距離攻撃" });
}
export var MT_PIRATE_NAMES = ["スペースパイレーツ", "Space Pirate"];
export function mtpirateCard(name) {
  return extraFixedCard(name, { epithet: "銀河の略奪者", classId: "assassin", elementId: "metal", subElementId: "battle", hp: 170, atk: 30, spd: 28, form: "humanoid", species: "mtpirate", skin: "#3a3f4a", hair: "#23232e", primary: "#3a3f4a", secondary: "#5a2a6e", accent: "#d92b3a", s1: ["パイレーツの鎌撃", 245, "metal"], s2: ["略奪の奇襲", 220, "battle"], d1: "鎌で斬る近距離攻撃", d2: "奇襲する近距離攻撃" });
}
export var MT_QUIETROBE_NAMES = ["クワイエットローブ", "Quiet Robe"];
export function mtquietrobeCard(name) {
  return extraFixedCard(name, { epithet: "鳥人族の賢者", classId: "mage", elementId: "light", subElementId: "faker", hp: 160, atk: 26, spd: 24, form: "humanoid", species: "mtquietrobe", skin: "#e8e4da", hair: "#c9ced6", primary: "#f2f2f2", secondary: "#7cc7ff", accent: "#f4c92f", s1: ["賢者の啓示", 215, "light"], s2: ["静寂の祈り", 175, "faker"], d1: "啓示の光を放つ遠距離攻撃", d2: "祈りで守る遠距離攻撃" });
}
export var MT_ETECOON_NAMES = ["エテコーン", "Etecoon"];
export function mtetecoonCard(name) {
  return extraFixedCard(name, { epithet: "サムスに技を教えた小動物", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 140, atk: 24, spd: 32, form: "beast", species: "mtetecoon", skin: "#7fd8b8", hair: "#2e7d5b", primary: "#7fd8b8", secondary: "#f2f2f2", accent: "#f06292", s1: ["エテコーンの壁跳び", 205, "lovely"], s2: ["お手本ジャンプ", 180, "wind"], d1: "壁を跳ぶ近距離攻撃", d2: "跳ね回る近距離攻撃" });
}
export var MT_DACHORA_NAMES = ["ダチョラ", "Dachora"];
export function mtdachoraCard(name) {
  return extraFixedCard(name, { epithet: "俊足の大型鳥", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 155, atk: 26, spd: 34, form: "bird", species: "mtdachora", skin: "#e8c85a", hair: "#8a6a1a", primary: "#e8c85a", secondary: "#f2f2f2", accent: "#2e7d5b", s1: ["ダチョラのシャインスパーク", 240, "wind"], s2: ["高速ダッシュ", 205, "wind"], d1: "加速して突っ込む近距離攻撃", d2: "駆け抜ける近距離攻撃" });
}
export var SR_KITTY_NAMES = ["ハローキティ", "キティ", "Hello Kitty"];
export function srkittyCard(name) {
  return extraFixedCard(name, { epithet: "みんななかよく", classId: "mage", elementId: "lovely", subElementId: "light", hp: 160, atk: 27, spd: 27, form: "humanoid", species: "srkitty", skin: "#ffffff", hair: "#ffffff", primary: "#f06292", secondary: "#d92b3a", accent: "#f4c92f", s1: ["キティのリボン弾", 230, "lovely"], s2: ["アップルパイの香り", 185, "light"], d1: "リボンを放つ遠距離攻撃", d2: "香りで包む遠距離攻撃" });
}
export var SR_MYMELO_NAMES = ["マイメロディ", "マイメロ", "My Melody"];
export function srmymeloCard(name) {
  return extraFixedCard(name, { epithet: "メロディの妖精", classId: "mage", elementId: "lovely", subElementId: "light", hp: 156, atk: 26, spd: 26, form: "humanoid", species: "srmymelo", skin: "#ffffff", hair: "#ffd7ec", primary: "#f06292", secondary: "#ffd7ec", accent: "#f4c92f", s1: ["マイメロのメロディ弾", 225, "lovely"], s2: ["おねがいマイメロディ", 190, "light"], d1: "メロディを放つ遠距離攻撃", d2: "お願いする遠距離攻撃" });
}
export var SR_KUROMI_NAMES = ["クロミ", "Kuromi"];
export function srkuromiCard(name) {
  return extraFixedCard(name, { epithet: "自称マイメロのライバル", classId: "mage", elementId: "dark", subElementId: "lovely", hp: 158, atk: 28, spd: 28, form: "humanoid", species: "srkuromi", skin: "#ffffff", hair: "#23232e", primary: "#23232e", secondary: "#f06292", accent: "#b39ddb", s1: ["クロミの悪戯弾", 240, "dark"], s2: ["クロミノート", 200, "faker"], d1: "悪戯を放つ遠距離攻撃", d2: "ノートで惑わす遠距離攻撃" });
}
export var SR_CINNAMON_NAMES = ["シナモロール", "シナモン", "Cinnamoroll"];
export function srcinnamonCard(name) {
  return extraFixedCard(name, { epithet: "空飛ぶ子犬", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 152, atk: 25, spd: 29, form: "beast", species: "srcinnamon", skin: "#ffffff", hair: "#ffffff", primary: "#7cc7ff", secondary: "#f2f2f2", accent: "#f06292", s1: ["シナモンの空中スピン", 220, "wind"], s2: ["シナモンロール弾", 190, "lovely"], d1: "回転して襲う近距離攻撃", d2: "ロールを投げる遠距離攻撃" });
}
export var SR_PUDDING_NAMES = ["ポムポムプリン", "プリン", "Pompompurin"];
export function srpuddingCard(name) {
  return extraFixedCard(name, { epithet: "プリンの子犬", classId: "monster", elementId: "earth", subElementId: "lovely", hp: 158, atk: 26, spd: 24, form: "beast", species: "srpudding", skin: "#f6e3c0", hair: "#e8c85a", primary: "#5d4037", secondary: "#f6e3c0", accent: "#f06292", s1: ["プリンのおしりアタック", 225, "earth"], s2: ["カラメル弾", 190, "lovely"], d1: "おしりで攻める近距離攻撃", d2: "カラメルを放つ遠距離攻撃" });
}
export var SR_POCHACCO_NAMES = ["ポチャッコ", "Pochacco"];
export function srpochaccoCard(name) {
  return extraFixedCard(name, { epithet: "スポーツ万能の子犬", classId: "monster", elementId: "battle", subElementId: "wind", hp: 156, atk: 27, spd: 30, form: "beast", species: "srpochacco", skin: "#ffffff", hair: "#23232e", primary: "#d92b3a", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["ポチャッコのサッカーシュート", 235, "battle"], s2: ["スケボーダッシュ", 205, "wind"], d1: "シュートを放つ遠距離攻撃", d2: "駆け抜ける近距離攻撃" });
}
export var SR_KEROPPI_NAMES = ["けろけろけろっぴ", "けろっぴ", "Keroppi"];
export function srkeroppiCard(name) {
  return extraFixedCard(name, { epithet: "ドーナツ池の人気者", classId: "monster", elementId: "water", subElementId: "lovely", hp: 150, atk: 25, spd: 28, form: "beast", species: "srkeroppi", skin: "#2e7d5b", hair: "#2e7d5b", primary: "#f2f2f2", secondary: "#f06292", accent: "#f4c92f", s1: ["けろっぴの水鉄砲", 220, "water"], s2: ["ケロケロジャンプ", 190, "wind"], d1: "水を放つ遠距離攻撃", d2: "跳んで攻める近距離攻撃" });
}
export var SR_BADTZ_NAMES = ["バッドばつ丸", "ばつ丸", "Badtz-maru"];
export function srbadtzCard(name) {
  return extraFixedCard(name, { epithet: "いたずらペンギン", classId: "monster", elementId: "dark", subElementId: "water", hp: 154, atk: 27, spd: 28, form: "bird", species: "srbadtz", skin: "#23232e", hair: "#23232e", primary: "#23232e", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ばつ丸のいたずら弾", 230, "dark"], s2: ["ペンペンスライド", 200, "ice"], d1: "いたずらを放つ遠距離攻撃", d2: "滑って突っ込む近距離攻撃" });
}
export var SR_HANGYODON_NAMES = ["ハンギョドン", "Hangyodon"];
export function srhangyodonCard(name) {
  return extraFixedCard(name, { epithet: "半魚人のロマンチスト", classId: "monster", elementId: "water", subElementId: "faker", hp: 158, atk: 27, spd: 26, form: "humanoid", species: "srhangyodon", skin: "#7cc7ff", hair: "#2a4d9b", primary: "#7cc7ff", secondary: "#f06292", accent: "#f4c92f", s1: ["ハンギョドンの水弾", 230, "water"], s2: ["ロマンスの瞳", 195, "faker"], d1: "水弾を放つ遠距離攻撃", d2: "瞳で惑わす遠距離攻撃" });
}
export var SR_PEKKLE_NAMES = ["あひるのペックル", "ペックル", "Pekkle"];
export function srpekkleCard(name) {
  return extraFixedCard(name, { epithet: "歌って踊れるアヒル", classId: "monster", elementId: "water", subElementId: "wind", hp: 150, atk: 25, spd: 27, form: "bird", species: "srpekkle", skin: "#ffffff", hair: "#ffffff", primary: "#7cc7ff", secondary: "#f4c92f", accent: "#f06292", s1: ["ペックルのタップダンス", 215, "water"], s2: ["くちばしアタック", 185, "battle"], d1: "踊って攻める近距離攻撃", d2: "くちばしで突く近距離攻撃" });
}
export var SR_TUXEDO_NAMES = ["タキシードサム", "Tuxedosam"];
export function srtuxedoCard(name) {
  return extraFixedCard(name, { epithet: "食いしん坊ペンギン", classId: "monster", elementId: "ice", subElementId: "lovely", hp: 156, atk: 26, spd: 25, form: "bird", species: "srtuxedo", skin: "#26355e", hair: "#26355e", primary: "#26355e", secondary: "#f06292", accent: "#f4c92f", s1: ["サムのアイスクリーム弾", 225, "ice"], s2: ["蝶ネクタイスピン", 190, "lovely"], d1: "アイスを放つ遠距離攻撃", d2: "回転して攻める近距離攻撃" });
}
export var SR_KIKI_NAMES = ["キキ（サンリオ）", "キキ", "Kiki (Sanrio)"];
export function srkikiCard(name) {
  return extraFixedCard(name, { epithet: "リトルツインスターズの弟", classId: "mage", elementId: "light", subElementId: "wind", hp: 148, atk: 25, spd: 28, form: "humanoid", species: "srkiki", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#7cc7ff", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["キキの星弾", 220, "light"], s2: ["流れ星ダッシュ", 190, "wind"], d1: "星を放つ遠距離攻撃", d2: "駆け抜ける近距離攻撃" });
}
export var SR_LALA_NAMES = ["ララ（サンリオ）", "ララ", "Lala (Sanrio)"];
export function srlalaCard(name) {
  return extraFixedCard(name, { epithet: "リトルツインスターズの姉", classId: "mage", elementId: "light", subElementId: "lovely", hp: 148, atk: 25, spd: 28, form: "humanoid", species: "srlala", skin: "#ffe0d0", hair: "#ffd7ec", primary: "#f06292", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ララの星弾", 220, "light"], s2: ["夢の子守唄", 185, "lovely"], d1: "星を放つ遠距離攻撃", d2: "子守唄で惑わす遠距離攻撃" });
}
export var SR_GUDETAMA_NAMES = ["ぐでたま", "Gudetama"];
export function srgudetamaCard(name) {
  return extraFixedCard(name, { epithet: "やる気のない卵", classId: "monster", elementId: "faker", subElementId: "normal", hp: 145, atk: 24, spd: 18, form: "humanoid", species: "srgudetama", skin: "#f4c92f", hair: "#f4c92f", primary: "#f2f2f2", secondary: "#f4c92f", accent: "#e8862a", s1: ["ぐでたまのだるさ弾", 205, "faker"], s2: ["ベーコン布団", 165, "normal"], d1: "だるさを放つ遠距離攻撃", d2: "布団で包む近距離攻撃" });
}
export var SR_KURIRIN_NAMES = ["コロコロクリリン", "クリリン", "Corocorokuririn"];
export function srkuririnCard(name) {
  return extraFixedCard(name, { epithet: "ハムスターの人気者", classId: "monster", elementId: "earth", subElementId: "lovely", hp: 142, atk: 23, spd: 29, form: "beast", species: "srkuririn", skin: "#f6e3c0", hair: "#e8c85a", primary: "#f6e3c0", secondary: "#f06292", accent: "#2e7d5b", s1: ["クリリンのひまわり種弾", 205, "earth"], s2: ["コロコロダッシュ", 180, "wind"], d1: "種を放つ遠距離攻撃", d2: "転がって攻める近距離攻撃" });
}
export var SR_TABO_NAMES = ["みんなのたあ坊", "たあ坊", "Minna no Tabo"];
export function srtaboCard(name) {
  return extraFixedCard(name, { epithet: "元気いっぱいの男の子", classId: "monster", elementId: "battle", subElementId: "lovely", hp: 152, atk: 26, spd: 28, form: "humanoid", species: "srtabo", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["たあ坊の元気パンチ", 220, "battle"], s2: ["みんなで応援", 85, "lovely"], d1: "パンチする近距離攻撃", d2: "応援を広げる全体攻撃" });
}
export var SR_MONKICHI_NAMES = ["おさるのもんきち", "もんきち", "Osaru no Monkichi"];
export function srmonkichiCard(name) {
  return extraFixedCard(name, { epithet: "お笑い好きのサル", classId: "monster", elementId: "faker", subElementId: "earth", hp: 150, atk: 25, spd: 29, form: "beast", species: "srmonkichi", skin: "#8a5a3a", hair: "#5d4037", primary: "#e8c85a", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["もんきちのバナナ弾", 215, "faker"], s2: ["お笑いギャグ", 180, "faker"], d1: "バナナを投げる遠距離攻撃", d2: "ギャグで笑わせる遠距離攻撃" });
}
export var SR_MARRON_NAMES = ["マロンクリーム", "Marroncream"];
export function srmarronCard(name) {
  return extraFixedCard(name, { epithet: "パリジェンヌなウサギ", classId: "monster", elementId: "lovely", subElementId: "light", hp: 150, atk: 25, spd: 26, form: "beast", species: "srmarron", skin: "#f6e3c0", hair: "#e8c85a", primary: "#f06292", secondary: "#f2f2f2", accent: "#b03a5b", s1: ["マロンのおしゃれ弾", 215, "lovely"], s2: ["パリの香水", 180, "light"], d1: "おしゃれを放つ遠距離攻撃", d2: "香水を放つ遠距離攻撃" });
}
export var SR_MELL_NAMES = ["ウィッシュミーメル", "メル", "Wish Me Mell"];
export function srmellCard(name) {
  return extraFixedCard(name, { epithet: "気持ちを届けるウサギ", classId: "monster", elementId: "lovely", subElementId: "wind", hp: 148, atk: 24, spd: 27, form: "beast", species: "srmell", skin: "#ffd7ec", hair: "#f06292", primary: "#ffd7ec", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["メルのお手紙弾", 210, "lovely"], s2: ["気持ちの虹", 180, "light"], d1: "手紙を放つ遠距離攻撃", d2: "虹を放つ遠距離攻撃" });
}
export var SR_RETSUKO_NAMES = ["アグレッシブ烈子", "烈子", "Aggretsuko"];
export function srretsukoCard(name) {
  return extraFixedCard(name, { epithet: "デスボイスのOL", classId: "mage", elementId: "battle", subElementId: "dark", hp: 156, atk: 27, spd: 26, form: "humanoid", species: "srretsuko", skin: "#e8862a", hair: "#c05a1a", primary: "#26355e", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["烈子のデスボイス", 100, "battle"], s2: ["カラオケマイク撃", 205, "dark"], d1: "デスボイスを広げる全体攻撃", d2: "マイクで殴る近距離攻撃" });
}
export var SR_DANIEL_NAMES = ["ディアダニエル", "ダニエル", "Dear Daniel"];
export function srdanielCard(name) {
  return extraFixedCard(name, { epithet: "キティの幼なじみ", classId: "monster", elementId: "light", subElementId: "lovely", hp: 156, atk: 26, spd: 27, form: "humanoid", species: "srdaniel", skin: "#ffffff", hair: "#ffffff", primary: "#26355e", secondary: "#7cc7ff", accent: "#f4c92f", s1: ["ダニエルのカメラフラッシュ", 220, "light"], s2: ["幼なじみの絆", 185, "lovely"], d1: "フラッシュを放つ遠距離攻撃", d2: "絆で守る遠距離攻撃" });
}
export var SR_CHARMMY_NAMES = ["チャーミーキティ", "Charmmy Kitty"];
export function srcharmmyCard(name) {
  return extraFixedCard(name, { epithet: "キティのペルシャ猫", classId: "monster", elementId: "lovely", subElementId: "light", hp: 146, atk: 24, spd: 28, form: "beast", species: "srcharmmy", skin: "#ffffff", hair: "#ffffff", primary: "#f06292", secondary: "#ffd7ec", accent: "#f4c92f", s1: ["チャーミーの肉球アタック", 210, "lovely"], s2: ["気品のオーラ", 175, "light"], d1: "肉球で攻める近距離攻撃", d2: "オーラを放つ遠距離攻撃" });
}
export var SR_RUBY_NAMES = ["ルビー（ジュエルペット）", "Ruby (Jewelpet)"];
export function srrubyCard(name) {
  return extraFixedCard(name, { epithet: "ジュエルペットのウサギ", classId: "monster", elementId: "lovely", subElementId: "faker", hp: 148, atk: 25, spd: 27, form: "beast", species: "srruby", skin: "#ffffff", hair: "#ffffff", primary: "#d92b3a", secondary: "#f06292", accent: "#f4c92f", s1: ["ルビーのジュエルフラッシュ", 220, "lovely"], s2: ["魔法の失敗作", 180, "faker"], d1: "宝石の光を放つ遠距離攻撃", d2: "魔法で惑わす遠距離攻撃" });
}
export var ON_AI_NAMES = ["星野アイ", "アイ", "Ai Hoshino"];
export function onaiCard(name) {
  return extraFixedCard(name, { epithet: "天才アイドル", classId: "mage", elementId: "lovely", subElementId: "light", hp: 165, atk: 28, spd: 29, form: "humanoid", species: "onai", skin: "#ffe0d0", hair: "#5a2a6e", primary: "#f06292", secondary: "#23232e", accent: "#f4c92f", s1: ["アイのスターアイズ", 250, "lovely"], s2: ["嘘のラブコール", 205, "faker"], d1: "星の瞳で魅せる遠距離攻撃", d2: "嘘で魅せる遠距離攻撃" });
}
export var ON_AQUA_NAMES = ["星野アクア", "アクア", "Aqua Hoshino"];
export function onaquaCard(name) {
  return extraFixedCard(name, { epithet: "復讐を誓う俳優", classId: "assassin", elementId: "dark", subElementId: "faker", hp: 168, atk: 29, spd: 28, form: "humanoid", species: "onaqua", skin: "#ffe0d0", hair: "#e8c85a", primary: "#23232e", secondary: "#3a3f4a", accent: "#5a2a6e", s1: ["アクアの演技", 240, "dark"], s2: ["黒い星の瞳", 215, "dark"], d1: "演技で追い詰める遠距離攻撃", d2: "瞳で圧する遠距離攻撃" });
}
export var ON_RUBY_NAMES = ["星野ルビー", "ルビー", "Ruby Hoshino"];
export function onrubyCard(name) {
  return extraFixedCard(name, { epithet: "夢を追うアイドル", classId: "mage", elementId: "lovely", subElementId: "light", hp: 160, atk: 27, spd: 29, form: "humanoid", species: "onruby", skin: "#ffe0d0", hair: "#e8c85a", primary: "#f06292", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ルビーのキラキラステージ", 235, "lovely"], s2: ["純粋な瞳", 195, "light"], d1: "ステージの光を放つ遠距離攻撃", d2: "瞳で魅せる遠距離攻撃" });
}
export var ON_KANA_NAMES = ["有馬かな", "かな", "Kana Arima"];
export function onkanaCard(name) {
  return extraFixedCard(name, { epithet: "天才子役", classId: "mage", elementId: "fire", subElementId: "lovely", hp: 158, atk: 27, spd: 28, form: "humanoid", species: "onkana", skin: "#ffe0d0", hair: "#c03a2a", primary: "#f2f2f2", secondary: "#d92b3a", accent: "#f4c92f", s1: ["かなのピーマン体操", 225, "fire"], s2: ["主役の演技", 210, "lovely"], d1: "体操で攻める近距離攻撃", d2: "演技で圧倒する遠距離攻撃" });
}
export var ON_AKANE_NAMES = ["黒川あかね", "あかね（推しの子）", "Akane Kurokawa"];
export function onakaneCard(name) {
  return extraFixedCard(name, { epithet: "憑依型の女優", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 162, atk: 28, spd: 29, form: "humanoid", species: "onakane", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["あかねの役作り", 240, "faker"], s2: ["プロファイリング", 200, "dark"], d1: "役になりきる遠距離攻撃", d2: "読み切る遠距離攻撃" });
}
export var ON_MEMCHO_NAMES = ["MEMちょ", "MEM", "Memcho"];
export function onmemchoCard(name) {
  return extraFixedCard(name, { epithet: "元地下アイドルの配信者", classId: "mage", elementId: "thunder", subElementId: "lovely", hp: 156, atk: 26, spd: 28, form: "humanoid", species: "onmemcho", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#f06292", accent: "#f4c92f", s1: ["MEMちょのバズらせ弾", 225, "thunder"], s2: ["年齢詐称の笑顔", 185, "faker"], d1: "バズを放つ遠距離攻撃", d2: "笑顔で惑わす遠距離攻撃" });
}
export var ON_HIMEKAWA_NAMES = ["姫川大輝", "大輝", "Taiki Himekawa"];
export function onhimekawaCard(name) {
  return extraFixedCard(name, { epithet: "劇団の若きエース", classId: "knight", elementId: "battle", subElementId: "dark", hp: 172, atk: 30, spd: 27, form: "humanoid", species: "onhimekawa", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#f2f2f2", accent: "#8a2a2a", s1: ["大輝の舞台剣戟", 250, "battle"], s2: ["重圧の演技", 210, "dark"], d1: "舞台で斬る近距離攻撃", d2: "演技で圧する遠距離攻撃" });
}
export var ON_MELT_NAMES = ["鳴嶋メルト", "メルト", "Melt Narushima"];
export function onmeltCard(name) {
  return extraFixedCard(name, { epithet: "成長するイケメン俳優", classId: "assassin", elementId: "battle", subElementId: "fire", hp: 168, atk: 28, spd: 28, form: "humanoid", species: "onmelt", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#f2f2f2", secondary: "#26355e", accent: "#f4532a", s1: ["メルトの本気の剣", 240, "battle"], s2: ["努力の結晶", 200, "fire"], d1: "本気で斬る近距離攻撃", d2: "努力を放つ遠距離攻撃" });
}
export var ON_FRILL_NAMES = ["不知火フリル", "フリル", "Frill Shiranui"];
export function onfrillCard(name) {
  return extraFixedCard(name, { epithet: "国民的女優", classId: "mage", elementId: "light", subElementId: "lovely", hp: 164, atk: 27, spd: 27, form: "humanoid", species: "onfrill", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#f2f2f2", secondary: "#2e7d5b", accent: "#f4c92f", s1: ["フリルの存在感", 235, "light"], s2: ["大女優のオーラ", 195, "lovely"], d1: "存在感で圧する遠距離攻撃", d2: "オーラを放つ遠距離攻撃" });
}
export var ON_MINAMI_NAMES = ["寿美波", "美波", "Minami Kotobuki"];
export function onminamiCard(name) {
  return extraFixedCard(name, { epithet: "グラビアの新星", classId: "mage", elementId: "lovely", subElementId: "water", hp: 160, atk: 26, spd: 27, form: "humanoid", species: "onminami", skin: "#ffe0d0", hair: "#f6c177", primary: "#f06292", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["美波の笑顔弾", 220, "lovely"], s2: ["方言の癒し", 180, "water"], d1: "笑顔を放つ遠距離攻撃", d2: "癒しを放つ遠距離攻撃" });
}
export var ON_GORO_NAMES = ["雨宮吾郎", "吾郎", "Goro Amamiya"];
export function ongoroCard(name) {
  return extraFixedCard(name, { epithet: "産婦人科医", classId: "mage", elementId: "light", subElementId: "normal", hp: 170, atk: 27, spd: 25, form: "humanoid", species: "ongoro", skin: "#ffe0d0", hair: "#23232e", primary: "#f2f2f2", secondary: "#26355e", accent: "#7cc7ff", s1: ["吾郎の診察", 215, "light"], s2: ["オタクの情熱", 185, "faker"], d1: "診察で攻める遠距離攻撃", d2: "情熱を放つ遠距離攻撃" });
}
export var ON_SARINA_NAMES = ["天童寺さりな", "さりな", "Sarina Tendoji"];
export function onsarinaCard(name) {
  return extraFixedCard(name, { epithet: "星を愛した少女", classId: "mage", elementId: "light", subElementId: "lovely", hp: 148, atk: 24, spd: 26, form: "humanoid", species: "onsarina", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#f2f2f2", secondary: "#f06292", accent: "#f4c92f", s1: ["さりなの星への願い", 210, "light"], s2: ["アイドルへの憧れ", 175, "lovely"], d1: "願いを放つ遠距離攻撃", d2: "憧れを放つ遠距離攻撃" });
}
export var KG_KAGUYA_NAMES = ["四宮かぐや", "かぐや", "Kaguya Shinomiya"];
export function kgkaguyaCard(name) {
  return extraFixedCard(name, { epithet: "四宮家の令嬢", classId: "mage", elementId: "ice", subElementId: "faker", hp: 166, atk: 28, spd: 27, form: "humanoid", species: "kgkaguya", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#8a2a2a", accent: "#d92b3a", s1: ["かぐやの頭脳戦", 245, "ice"], s2: ["お可愛いこと", 200, "faker"], d1: "頭脳戦で追い詰める遠距離攻撃", d2: "煽る遠距離攻撃" });
}
export var KG_MIYUKI_NAMES = ["白銀御行", "御行", "Miyuki Shirogane"];
export function kgmiyukiCard(name) {
  return extraFixedCard(name, { epithet: "生徒会長", classId: "knight", elementId: "light", subElementId: "battle", hp: 172, atk: 29, spd: 27, form: "humanoid", species: "kgmiyuki", skin: "#ffe0d0", hair: "#e8c85a", primary: "#23232e", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["御行のリーダーシップ", 240, "light"], s2: ["努力の勉強撃", 205, "battle"], d1: "統率で攻める遠距離攻撃", d2: "努力で攻める近距離攻撃" });
}
export var KG_CHIKA_NAMES = ["藤原千花", "千花", "Chika Fujiwara"];
export function kgchikaCard(name) {
  return extraFixedCard(name, { epithet: "恋愛探偵", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 160, atk: 26, spd: 29, form: "humanoid", species: "kgchika", skin: "#ffe0d0", hair: "#ffd7ec", primary: "#f06292", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["千花のラブ探偵", 225, "lovely"], s2: ["混沌のダンス", 195, "faker"], d1: "探偵で暴く遠距離攻撃", d2: "踊って惑わす近距離攻撃" });
}
export var KG_ISHIGAMI_NAMES = ["石上優", "石上", "Yu Ishigami"];
export function kgishigamiCard(name) {
  return extraFixedCard(name, { epithet: "経理の闇の住人", classId: "mage", elementId: "dark", subElementId: "faker", hp: 166, atk: 27, spd: 26, form: "humanoid", species: "kgishigami", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#b39ddb", s1: ["石上の真実の言葉", 230, "dark"], s2: ["ヘッドホンシールド", 185, "normal"], d1: "言葉で刺す遠距離攻撃", d2: "守る近距離攻撃" });
}
export var KG_MIKO_NAMES = ["伊井野ミコ", "ミコ", "Miko Iino"];
export function kgmikoCard(name) {
  return extraFixedCard(name, { epithet: "風紀の番人", classId: "knight", elementId: "light", subElementId: "battle", hp: 152, atk: 26, spd: 27, form: "humanoid", species: "kgmiko", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#23232e", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["ミコの風紀指導", 220, "light"], s2: ["正義の指摘", 185, "battle"], d1: "指導で攻める遠距離攻撃", d2: "指摘する遠距離攻撃" });
}
export var KG_HAYASAKA_NAMES = ["早坂愛", "早坂", "Ai Hayasaka"];
export function kghayasakaCard(name) {
  return extraFixedCard(name, { epithet: "万能の近侍", classId: "assassin", elementId: "faker", subElementId: "battle", hp: 164, atk: 29, spd: 31, form: "humanoid", species: "kghayasaka", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["早坂の変装術", 240, "faker"], s2: ["ギャルの笑顔", 195, "lovely"], d1: "変装で惑わす遠距離攻撃", d2: "笑顔で惑わす遠距離攻撃" });
}
export var KG_KEI_NAMES = ["白銀圭", "圭", "Kei Shirogane"];
export function kgkeiCard(name) {
  return extraFixedCard(name, { epithet: "しっかり者の妹", classId: "mage", elementId: "normal", subElementId: "ice", hp: 156, atk: 26, spd: 27, form: "humanoid", species: "kgkei", skin: "#ffe0d0", hair: "#e8e4da", primary: "#f2f2f2", secondary: "#26355e", accent: "#7cc7ff", s1: ["圭の家計簿アタック", 215, "normal"], s2: ["反抗期の睨み", 180, "ice"], d1: "家計簿で攻める遠距離攻撃", d2: "睨む遠距離攻撃" });
}
export var KG_TSUBAME_NAMES = ["子安つばめ", "つばめ", "Tsubame Koyasu"];
export function kgtsubameCard(name) {
  return extraFixedCard(name, { epithet: "憧れの先輩", classId: "mage", elementId: "lovely", subElementId: "wind", hp: 162, atk: 26, spd: 28, form: "humanoid", species: "kgtsubame", skin: "#ffe0d0", hair: "#f6c177", primary: "#f06292", secondary: "#f2f2f2", accent: "#ffd7ec", s1: ["つばめの応援弾", 220, "lovely"], s2: ["体育祭の輝き", 185, "wind"], d1: "応援を放つ遠距離攻撃", d2: "輝きを放つ遠距離攻撃" });
}
export var KG_KASHIWAGI_NAMES = ["柏木渚", "渚", "Nagisa Kashiwagi"];
export function kgkashiwagiCard(name) {
  return extraFixedCard(name, { epithet: "恋する乙女", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 160, atk: 25, spd: 27, form: "humanoid", species: "kgkashiwagi", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#f06292", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["渚の恋の相談", 210, "lovely"], s2: ["嫉妬の炎", 185, "fire"], d1: "相談で惑わす遠距離攻撃", d2: "炎を放つ遠距離攻撃" });
}
export var KG_OBUTSU_NAMES = ["大仏こばち", "こばち", "Kobachi Osaragi"];
export function kgobutsuCard(name) {
  return extraFixedCard(name, { epithet: "ミコの親友", classId: "mage", elementId: "faker", subElementId: "dark", hp: 158, atk: 25, spd: 26, form: "humanoid", species: "kgobutsu", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#f2f2f2", accent: "#b39ddb", s1: ["こばちの観察眼", 215, "faker"], s2: ["静かな指摘", 180, "dark"], d1: "観察で暴く遠距離攻撃", d2: "指摘する遠距離攻撃" });
}
export var KJ_KAFKA_NAMES = ["日比野カフカ", "カフカ", "Kafka Hibino"];
export function kjkafkaCard(name) {
  return extraFixedCard(name, { epithet: "怪獣になった男", classId: "knight", elementId: "battle", subElementId: "earth", hp: 178, atk: 31, spd: 28, form: "humanoid", species: "kjkafka", skin: "#f2c79b", hair: "#23232e", primary: "#26355e", secondary: "#3a3f4a", accent: "#7cc7ff", s1: ["カフカの本気パンチ", 250, "battle"], s2: ["解体屋の知識", 200, "earth"], d1: "本気で殴る近距離攻撃", d2: "知識で攻める遠距離攻撃" });
}
export var KJ_NO8_NAMES = ["怪獣8号", "Kaiju No. 8"];
export function kjno8Card(name) {
  return extraFixedCard(name, { epithet: "フォルティチュード9.8", classId: "monster", elementId: "battle", subElementId: "thunder", hp: 190, atk: 34, spd: 29, form: "humanoid", species: "kjno8", skin: "#26355e", hair: "#101736", primary: "#26355e", secondary: "#101736", accent: "#7cc7ff", s1: ["8号の核撃パンチ", 280, "battle"], s2: ["怪獣の咆哮", 95, "thunder"], d1: "核を撃ち抜く近距離攻撃", d2: "咆哮を広げる全体攻撃" });
}
export var KJ_RENO_NAMES = ["市川レノ", "レノ", "Reno Ichikawa"];
export function kjrenoCard(name) {
  return extraFixedCard(name, { epithet: "カフカの相棒", classId: "ranger", elementId: "ice", subElementId: "battle", hp: 170, atk: 29, spd: 29, form: "humanoid", species: "kjreno", skin: "#ffe0d0", hair: "#e8e4da", primary: "#26355e", secondary: "#3a3f4a", accent: "#7cc7ff", s1: ["レノの冷凍弾", 245, "ice"], s2: ["相棒の援護射撃", 205, "battle"], d1: "冷凍弾を放つ遠距離攻撃", d2: "援護で撃つ遠距離攻撃" });
}
export var KJ_MINA_NAMES = ["亜白ミナ", "ミナ", "Mina Ashiro"];
export function kjminaCard(name) {
  return extraFixedCard(name, { epithet: "第三部隊の隊長", classId: "ranger", elementId: "thunder", subElementId: "battle", hp: 172, atk: 31, spd: 28, form: "humanoid", species: "kjmina", skin: "#ffe0d0", hair: "#23232e", primary: "#26355e", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["ミナの超長距離射撃", 270, "thunder"], s2: ["虎の相棒タックル", 200, "battle"], d1: "長距離で撃ち抜く遠距離攻撃", d2: "虎が襲う近距離攻撃" });
}
export var KJ_HOSHINA_NAMES = ["保科宗四郎", "保科", "Soshiro Hoshina"];
export function kjhoshinaCard(name) {
  return extraFixedCard(name, { epithet: "刀の副隊長", classId: "assassin", elementId: "battle", subElementId: "wind", hp: 174, atk: 32, spd: 33, form: "humanoid", species: "kjhoshina", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#23232e", accent: "#f4c92f", s1: ["保科の双刀斬", 265, "battle"], s2: ["小隊式の連撃", 225, "wind"], d1: "双刀で斬る近距離攻撃", d2: "連撃で斬る近距離攻撃" });
}
export var KJ_KIKORU_NAMES = ["四ノ宮キコル", "キコル", "Kikoru Shinomiya"];
export function kjkikoruCard(name) {
  return extraFixedCard(name, { epithet: "天才新人", classId: "assassin", elementId: "battle", subElementId: "fire", hp: 168, atk: 31, spd: 31, form: "humanoid", species: "kjkikoru", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#26355e", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["キコルの戦斧", 260, "battle"], s2: ["解放戦力95%", 220, "fire"], d1: "戦斧で斬る近距離攻撃", d2: "全力で斬る近距離攻撃" });
}
export var KJ_IHARU_NAMES = ["古橋伊春", "伊春", "Iharu Furuhashi"];
export function kjiharuCard(name) {
  return extraFixedCard(name, { epithet: "負けず嫌いの秀才", classId: "ranger", elementId: "battle", subElementId: "wind", hp: 172, atk: 29, spd: 29, form: "humanoid", species: "kjiharu", skin: "#ffe0d0", hair: "#c03a2a", primary: "#26355e", secondary: "#3a3f4a", accent: "#f4532a", s1: ["伊春の突撃射撃", 240, "battle"], s2: ["意地の一撃", 205, "battle"], d1: "突撃して撃つ遠距離攻撃", d2: "意地で殴る近距離攻撃" });
}
export var KJ_HARUICHI_NAMES = ["出雲ハルイチ", "ハルイチ", "Haruichi Izumo"];
export function kjharuichiCard(name) {
  return extraFixedCard(name, { epithet: "名家の御曹司", classId: "ranger", elementId: "battle", subElementId: "faker", hp: 174, atk: 29, spd: 28, form: "humanoid", species: "kjharuichi", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ハルイチの精密射撃", 245, "battle"], s2: ["御曹司の余裕", 195, "faker"], d1: "精密に撃つ遠距離攻撃", d2: "余裕で惑わす遠距離攻撃" });
}
export var KJ_AOI_NAMES = ["神楽木葵", "葵", "Aoi Kaguragi"];
export function kjaoiCard(name) {
  return extraFixedCard(name, { epithet: "陸自のエリート", classId: "knight", elementId: "battle", subElementId: "earth", hp: 176, atk: 30, spd: 27, form: "humanoid", species: "kjaoi", skin: "#f2c79b", hair: "#23232e", primary: "#26355e", secondary: "#3a3f4a", accent: "#e8c85a", s1: ["葵の重装アタック", 250, "battle"], s2: ["軍人の規律", 200, "earth"], d1: "重装で攻める近距離攻撃", d2: "規律で圧する遠距離攻撃" });
}
export var KJ_ISAO_NAMES = ["四ノ宮功", "功", "Isao Shinomiya"];
export function kjisaoCard(name) {
  return extraFixedCard(name, { epithet: "防衛隊長官", classId: "knight", elementId: "battle", subElementId: "thunder", hp: 185, atk: 33, spd: 27, form: "humanoid", species: "kjisao", skin: "#f2c79b", hair: "#c9ced6", primary: "#23232e", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["功の怪獣兵器撃", 270, "battle"], s2: ["長官の威圧", 210, "thunder"], d1: "兵器で撃つ遠距離攻撃", d2: "威圧で圧する遠距離攻撃" });
}
export var KJ_GEN_NAMES = ["鳴海弦", "鳴海", "Gen Narumi"];
export function kjgenCard(name) {
  return extraFixedCard(name, { epithet: "第一部隊隊長", classId: "assassin", elementId: "battle", subElementId: "thunder", hp: 176, atk: 32, spd: 30, form: "humanoid", species: "kjgen", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["鳴海の銃剣斬", 265, "battle"], s2: ["未来視の先読み", 220, "faker"], d1: "銃剣で斬る近距離攻撃", d2: "先読みで攻める遠距離攻撃" });
}
export var KJ_NO9_NAMES = ["怪獣9号", "Kaiju No. 9"];
export function kjno9Card(name) {
  return extraFixedCard(name, { epithet: "人語を話す怪獣", classId: "monster", elementId: "horror", subElementId: "dark", hp: 186, atk: 32, spd: 28, form: "humanoid", species: "kjno9", skin: "#e8e4da", hair: "#c9ced6", primary: "#e8e4da", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["9号の肉弾", 255, "horror"], s2: ["学習する知性", 215, "dark"], d1: "肉弾を放つ遠距離攻撃", d2: "学習して攻める遠距離攻撃" });
}
export var KJ_NO10_NAMES = ["怪獣10号", "Kaiju No. 10"];
export function kjno10Card(name) {
  return extraFixedCard(name, { epithet: "戦闘狂の怪獣", classId: "monster", elementId: "battle", subElementId: "horror", hp: 192, atk: 34, spd: 27, form: "humanoid", species: "kjno10", skin: "#c03a2a", hair: "#7a2040", primary: "#c03a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["10号の猛攻", 265, "battle"], s2: ["戦闘の高揚", 220, "horror"], d1: "猛攻する近距離攻撃", d2: "高揚で攻める近距離攻撃" });
}
export var KJ_EIJI_NAMES = ["長谷川エイジ", "エイジ", "Eiji Hasegawa"];
export function kjeijiCard(name) {
  return extraFixedCard(name, { epithet: "保科の理解者", classId: "knight", elementId: "battle", subElementId: "normal", hp: 176, atk: 29, spd: 26, form: "humanoid", species: "kjeiji", skin: "#f2c79b", hair: "#3a3f4a", primary: "#26355e", secondary: "#3a3f4a", accent: "#7cc7ff", s1: ["エイジの堅実射撃", 235, "battle"], s2: ["副隊長の支え", 190, "normal"], d1: "堅実に撃つ遠距離攻撃", d2: "支える遠距離攻撃" });
}
export var DQ_MIREYU_NAMES = ["ミレーユ", "Mireille"];
export function dqmireyuCard(name) {
  return extraFixedCard(name, { epithet: "夢占いの踊り子", classId: "mage", elementId: "light", subElementId: "wind", hp: 160, atk: 26, spd: 28, form: "humanoid", species: "dqmireyu", skin: "#ffe0d0", hair: "#b03a5b", primary: "#b03a5b", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ミレーユの夢占い", 225, "light"], s2: ["踊り子の舞", 190, "wind"], d1: "占いで攻める遠距離攻撃", d2: "舞って惑わす近距離攻撃" });
}
export var DQ_GABO_NAMES = ["ガボ", "Gabo"];
export function dqgaboCard(name) {
  return extraFixedCard(name, { epithet: "狼に育てられた少年", classId: "monster", elementId: "earth", subElementId: "battle", hp: 152, atk: 28, spd: 30, form: "humanoid", species: "dqgabo", skin: "#f2c79b", hair: "#8a5a3a", primary: "#e8a12a", secondary: "#5d4037", accent: "#f4c92f", s1: ["ガボの遠吠え", 225, "earth"], s2: ["噛みつき連撃", 205, "battle"], d1: "遠吠えを放つ遠距離攻撃", d2: "噛みつく近距離攻撃" });
}
export var DQ_MELVIN_NAMES = ["メルビン", "Melvin"];
export function dqmelvinCard(name) {
  return extraFixedCard(name, { epithet: "伝説の英雄", classId: "knight", elementId: "light", subElementId: "battle", hp: 176, atk: 30, spd: 24, form: "humanoid", species: "dqmelvin", skin: "#f2c79b", hair: "#c9ced6", primary: "#8a2a2a", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["メルビンの英雄剣", 250, "light"], s2: ["老練の構え", 195, "battle"], d1: "英雄剣で斬る近距離攻撃", d2: "構えで守る近距離攻撃" });
}
export var DQ_AIRA_NAMES = ["アイラ（ドラクエ）", "Aira (DQ)"];
export function dqairaCard(name) {
  return extraFixedCard(name, { epithet: "剣の舞の巫女", classId: "assassin", elementId: "wind", subElementId: "light", hp: 164, atk: 29, spd: 31, form: "humanoid", species: "dqaira", skin: "#ffe0d0", hair: "#c03a2a", primary: "#f2f2f2", secondary: "#d92b3a", accent: "#f4c92f", s1: ["アイラの剣の舞", 250, "wind"], s2: ["巫女の祈り", 190, "light"], d1: "舞って斬る近距離攻撃", d2: "祈りを放つ遠距離攻撃" });
}
export var DQ_MARIBEL_NAMES = ["マリベル", "まりべる", "Maribel"];
export function dqmaribelCard(name) {
  return extraFixedCard(name, { epithet: "ツンデレの教科書", classId: "mage", elementId: "psycho", subElementId: "flame", hp: 300, atk: 33, spd: 40, form: "humanoid", species: "dqmaribel", skin: "#ffe0d0", hair: "#b45a28", primary: "#2e7d5b", secondary: "#c23a6e", accent: "#e8862a", s1: ["メラゾーマ", 220, "flame"], d1: "巨大な火球を敵1体に遠距離から放つ。10%の確率で相手をやけど状態にする。", s2: ["ベホマズン", 130, "light"], d2: "聖なる光で味方全体のHPを130回復する。", ab: ["先手の魔力", "自分のすばやさが相手より高いとき、わざの威力が\xD71.2になる。"] });
}
export var DQ_KIEFER_NAMES = ["キーファ", "Kiefer"];
export function dqkieferCard(name) {
  return extraFixedCard(name, { epithet: "レブレサックの王子", classId: "knight", elementId: "battle", subElementId: "earth", hp: 172, atk: 29, spd: 27, form: "humanoid", species: "dqkiefer", skin: "#f2c79b", hair: "#8a5a3a", primary: "#8a2a2a", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["キーファの王子剣", 245, "battle"], s2: ["石版の探求", 195, "earth"], d1: "王子剣で斬る近距離攻撃", d2: "探求で攻める遠距離攻撃" });
}
export var DQ_WARUBOU_NAMES = ["ワルぼう", "Warubou"];
export function dqwarubouCard(name) {
  return extraFixedCard(name, { epithet: "いたずら好きの妖精", classId: "monster", elementId: "faker", subElementId: "dark", hp: 140, atk: 24, spd: 30, form: "ghost", species: "dqwarubou", skin: "#7cc7ff", hair: "#2a4d9b", primary: "#26355e", secondary: "#f2f2f2", accent: "#f06292", s1: ["ワルぼうのいたずら", 210, "faker"], s2: ["妖精の悪戯弾", 185, "dark"], d1: "いたずらする遠距離攻撃", d2: "悪戯を放つ遠距離攻撃" });
}
export var DQ_BEHOMAZUN_NAMES = ["ベホマズン", "Behomazun"];
export function dqbehomazunCard(name) {
  return extraFixedCard(name, { epithet: "究極回復のスライム", classId: "monster", elementId: "light", subElementId: "water", hp: 165, atk: 25, spd: 24, form: "slime", species: "dqbehomazun", skin: "#f6e3c0", hair: "#e8c85a", primary: "#f6e3c0", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["ベホマズンの全回復光", 200, "light"], s2: ["スライムタックル", 185, "water"], d1: "回復光を放つ遠距離攻撃", d2: "体当たりする近距離攻撃" });
}
export var DQ_METALKING_NAMES = ["メタルキング", "Metal King Slime"];
export function dqmetalkingCard(name) {
  return extraFixedCard(name, { epithet: "金属の王", classId: "monster", elementId: "metal", subElementId: "earth", hp: 185, atk: 28, spd: 22, form: "slime", species: "dqmetalking", skin: "#c9ced6", hair: "#8a8f9a", primary: "#c9ced6", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["メタルキングの体当たり", 235, "metal"], s2: ["王の威圧", 190, "earth"], d1: "体当たりする近距離攻撃", d2: "威圧で圧する遠距離攻撃" });
}
export var DQ_HAGURE_NAMES = ["はぐれメタル", "Liquid Metal Slime"];
export function dqhagureCard(name) {
  return extraFixedCard(name, { epithet: "逃げ足最速の経験値", classId: "monster", elementId: "metal", subElementId: "wind", hp: 150, atk: 24, spd: 40, form: "slime", species: "dqhagure", skin: "#c9ced6", hair: "#8a8f9a", primary: "#c9ced6", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["はぐれメタルの体当たり", 200, "metal"], s2: ["高速エスケープ", 165, "wind"], d1: "体当たりする近距離攻撃", d2: "素早く逃げ回る近距離攻撃" });
}
export var DQ_KINGSLIME_NAMES = ["キングスライム", "King Slime", "きんぐすらいむ"];
export function dqkingslimeCard(name) {
  return extraFixedCard(name, { epithet: "合体スライムの王", classId: "monster", elementId: "water", subElementId: "earth", hp: 180, atk: 27, spd: 20, form: "slime", species: "dqkingslime", skin: "#7cc7ff", hair: "#2a4d9b", primary: "#7cc7ff", secondary: "#f4c92f", accent: "#d92b3a", s1: ["キングスライムの圧殺", 235, "water"], s2: ["合体の号令", 90, "earth"], d1: "圧殺する近距離攻撃", d2: "号令を広げる全体攻撃" });
}
export var DQ_GOLDENSLIME_NAMES = ["ゴールデンスライム", "Golden Slime"];
export function dqgoldenslimeCard(name) {
  return extraFixedCard(name, { epithet: "黄金に輝く富豪", classId: "monster", elementId: "metal", subElementId: "light", hp: 175, atk: 26, spd: 22, form: "slime", species: "dqgoldenslime", skin: "#f4c92f", hair: "#c9a227", primary: "#f4c92f", secondary: "#f2f2f2", accent: "#ffffff", s1: ["ゴールデンタックル", 230, "metal"], s2: ["黄金の輝き", 190, "light"], d1: "体当たりする近距離攻撃", d2: "輝きを放つ遠距離攻撃" });
}
export var DQ_DARKDREAM_NAMES = ["ダークドレアム", "Dark Dream"];
export function dqdarkdreamCard(name) {
  return extraFixedCard(name, { epithet: "大魔王を超える悪魔", classId: "monster", elementId: "dark", subElementId: "battle", hp: 350, atk: 50, spd: 45, form: "humanoid", species: "dqdarkdream", skin: "#3a3f4a", hair: "#23232e", primary: "#23232e", secondary: "#5a2a6e", accent: "#d92b3a", s1: ["目にも留まらぬ早業", 150, "battle"], s2: ["はげしいほのお", 120, "flame"], d1: "目にも留まらぬ早業で敵1体を2回連続で攻撃する。クールタイム2。", d2: "はげしいほのおで敵全体を遠距離から焼く。", ab: ["魔王を超える者", "状態異常を受けない。ターン終了時に20%の確率でバイキルトを使い、こうげき段階が1上がる。"] });
}
export var DQ_PSYCHOPIZARO_NAMES = ["サイコピサロ", "Psycho Pizaro"];
export function dqpsychopizaroCard(name) {
  return extraFixedCard(name, { epithet: "魔族の王の暴走", classId: "monster", elementId: "dark", subElementId: "thunder", hp: 195, atk: 34, spd: 29, form: "humanoid", species: "dqpsychopizaro", skin: "#5a2a6e", hair: "#3a1a4a", primary: "#5a2a6e", secondary: "#23232e", accent: "#b39ddb", s1: ["サイコピサロの暴走撃", 275, "dark"], s2: ["進化の秘法", 225, "thunder"], d1: "暴走して斬る近距離攻撃", d2: "秘法を放つ遠距離攻撃" });
}
export var DQ_SLIMEKNIGHT_NAMES = ["スライムナイト", "Slime Knight"];
export function dqslimeknightCard(name) {
  return extraFixedCard(name, { epithet: "スライムに乗る騎士", classId: "knight", elementId: "battle", subElementId: "water", hp: 165, atk: 28, spd: 26, form: "humanoid", species: "dqslimeknight", skin: "#2e7d5b", hair: "#1a4a2a", primary: "#c9ced6", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["スライムナイトの騎士剣", 235, "battle"], s2: ["相棒ダッシュ", 195, "water"], d1: "騎士剣で斬る近距離攻撃", d2: "駆け抜ける近距離攻撃" });
}
export var DQ_GOLEM_NAMES = ["ゴーレム（ドラクエ）", "Golem (DQ)"];
export function dqgolem2Card(name) {
  return extraFixedCard(name, { epithet: "レンガの巨人", classId: "monster", elementId: "earth", subElementId: "battle", hp: 190, atk: 31, spd: 16, form: "golem", species: "dqgolem2", skin: "#c9a86a", hair: "#8a6a3a", primary: "#c9a86a", secondary: "#5d4037", accent: "#d92b3a", s1: ["ゴーレムの拳", 250, "earth"], s2: ["レンガの壁", 190, "earth"], d1: "拳で殴る近距離攻撃", d2: "壁で守る近距離攻撃" });
}
export var DQ_HEALSLIME_NAMES = ["ホイミスライム", "Healslime"];
export function dqhealslimeCard(name) {
  return extraFixedCard(name, { epithet: "回復の触手スライム", classId: "monster", elementId: "water", subElementId: "light", hp: 150, atk: 23, spd: 25, form: "slime", species: "dqhealslime", skin: "#7cc7ff", hair: "#2a4d9b", primary: "#7cc7ff", secondary: "#f2f2f2", accent: "#f06292", s1: ["ホイミスライムの回復光", 185, "light"], s2: ["触手アタック", 170, "water"], d1: "回復光を放つ遠距離攻撃", d2: "触手で攻める近距離攻撃" });
}
export var DQ_BUBBLESLIME_NAMES = ["バブルスライム", "Bubble Slime"];
export function dqbubbleslimeCard(name) {
  return extraFixedCard(name, { epithet: "毒泡のスライム", classId: "monster", elementId: "water", subElementId: "dark", hp: 148, atk: 24, spd: 24, form: "slime", species: "dqbubbleslime", skin: "#2e7d5b", hair: "#1a4a2a", primary: "#2e7d5b", secondary: "#f2f2f2", accent: "#b39ddb", s1: ["バブルスライムの毒泡", 205, "dark"], s2: ["泡タックル", 180, "water"], d1: "毒泡を放つ遠距離攻撃", d2: "体当たりする近距離攻撃" });
}
export var MC_STEVE_NAMES = ["スティーブ（Minecraft）", "スティーブ", "Steve"];
export function mcsteveCard(name) {
  return extraFixedCard(name, { epithet: "全ての始まりの男", classId: "knight", elementId: "earth", subElementId: "battle", hp: 175, atk: 30, spd: 26, form: "humanoid", species: "mcsteve", skin: "#c98a5a", hair: "#5d4037", primary: "#2a9db8", secondary: "#26355e", accent: "#f4c92f", s1: ["スティーブのダイヤ剣", 255, "battle"], s2: ["ブロック設置", 195, "earth"], d1: "剣で斬る近距離攻撃", d2: "ブロックで守る近距離攻撃" });
}
export var MC_ALEX_NAMES = ["アレックス", "Alex"];
export function mcalexCard(name) {
  return extraFixedCard(name, { epithet: "冒険好きの少女", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 168, atk: 29, spd: 29, form: "humanoid", species: "mcalex", skin: "#ffe0d0", hair: "#e8862a", primary: "#2e7d5b", secondary: "#5d4037", accent: "#f4c92f", s1: ["アレックスの弓矢", 245, "wind"], s2: ["俊足の探索", 200, "wind"], d1: "弓で撃つ遠距離攻撃", d2: "駆け回る近距離攻撃" });
}
export var MC_CREEPER_NAMES = ["クリーパー", "Creeper"];
export function mccreeperCard(name) {
  return extraFixedCard(name, { epithet: "爆発する恐怖", classId: "monster", elementId: "flame", subElementId: "horror", hp: 165, atk: 30, spd: 24, form: "humanoid", species: "mccreeper", skin: "#2e7d5b", hair: "#1a4a2a", primary: "#2e7d5b", secondary: "#23232e", accent: "#f4c92f", s1: ["クリーパーの大爆発", 105, "flame"], s2: ["シューという音", 190, "horror"], d1: "爆発を広げる全体攻撃", d2: "音で怯ませる遠距離攻撃" });
}
export var MC_ENDERMAN_NAMES = ["エンダーマン", "Enderman"];
export function mcendermanCard(name) {
  return extraFixedCard(name, { epithet: "瞬間移動する長身", classId: "monster", elementId: "dark", subElementId: "horror", hp: 180, atk: 31, spd: 32, form: "humanoid", species: "mcenderman", skin: "#23232e", hair: "#101010", primary: "#23232e", secondary: "#101010", accent: "#b39ddb", s1: ["エンダーマンの瞬間移動撃", 250, "dark"], s2: ["ブロック強奪", 205, "horror"], d1: "瞬間移動して殴る近距離攻撃", d2: "ブロックを奪う近距離攻撃" });
}
export var MC_ZOMBIE_NAMES = ["ゾンビ（マイクラ）", "Zombie (Minecraft)"];
export function mczombieCard(name) {
  return extraFixedCard(name, { epithet: "夜に現れる亡者", classId: "monster", elementId: "dark", subElementId: "earth", hp: 170, atk: 27, spd: 18, form: "humanoid", species: "mczombie", skin: "#2e7d5b", hair: "#1a4a2a", primary: "#2a9db8", secondary: "#26355e", accent: "#23232e", s1: ["ゾンビの腕伸ばし", 220, "dark"], s2: ["群れの襲撃", 95, "earth"], d1: "腕で殴る近距離攻撃", d2: "群れで襲う全体攻撃" });
}
export var MC_SKELETON_NAMES = ["スケルトン（マイクラ）", "Skeleton (Minecraft)"];
export function mcskeletonCard(name) {
  return extraFixedCard(name, { epithet: "骨の弓兵", classId: "monster", elementId: "dark", subElementId: "wind", hp: 165, atk: 28, spd: 25, form: "humanoid", species: "mcskeleton", skin: "#e8e4da", hair: "#c9ced6", primary: "#e8e4da", secondary: "#3a3f4a", accent: "#23232e", s1: ["スケルトンの弓矢", 240, "dark"], s2: ["骨の連射", 205, "wind"], d1: "弓で撃つ遠距離攻撃", d2: "連射で撃つ遠距離攻撃" });
}
export var MC_SPIDER_NAMES = ["クモ（マイクラ）", "Spider (Minecraft)"];
export function mcspiderCard(name) {
  return extraFixedCard(name, { epithet: "壁を登る八本脚", classId: "monster", elementId: "dark", subElementId: "earth", hp: 160, atk: 28, spd: 30, form: "beast", species: "mcspider", skin: "#3a3f4a", hair: "#23232e", primary: "#3a3f4a", secondary: "#23232e", accent: "#d92b3a", s1: ["クモの噛みつき", 230, "dark"], s2: ["壁登り奇襲", 205, "earth"], d1: "噛みつく近距離攻撃", d2: "奇襲する近距離攻撃" });
}
export var MC_ENDERDRAGON2_NAMES = ["ジ・エンドのドラゴン", "Ender Dragon (Boss)"];
export function mcenderdragon2Card(name) {
  return extraFixedCard(name, { epithet: "ジ・エンドの支配者", classId: "monster", elementId: "dragon", subElementId: "dark", hp: 200, atk: 34, spd: 27, form: "dragon", species: "mcenderdragon", skin: "#23232e", hair: "#101010", primary: "#23232e", secondary: "#101010", accent: "#b39ddb", s1: ["ドラゴンの息吹", 105, "dragon"], s2: ["急降下アタック", 260, "dark"], d1: "息吹を広げる全体攻撃", d2: "急降下で襲う近距離攻撃" });
}
export var MC_WITHER_NAMES = ["ウィザー", "Wither"];
export function mcwitherCard(name) {
  return extraFixedCard(name, { epithet: "三つ首の破壊者", classId: "monster", elementId: "dark", subElementId: "horror", hp: 196, atk: 34, spd: 26, form: "ghost", species: "mcwither", skin: "#23232e", hair: "#101010", primary: "#23232e", secondary: "#3a3f4a", accent: "#7cc7ff", s1: ["ウィザーの頭蓋弾", 260, "dark"], s2: ["破壊の爆発", 105, "horror"], d1: "頭蓋を放つ遠距離攻撃", d2: "爆発を広げる全体攻撃" });
}
export var MC_WARDEN_NAMES = ["ウォーデン", "Warden"];
export function mcwardenCard(name) {
  return extraFixedCard(name, { epithet: "深層の番人", classId: "monster", elementId: "dark", subElementId: "horror", hp: 198, atk: 35, spd: 22, form: "golem", species: "mcwarden", skin: "#1a2a3a", hair: "#0d1a26", primary: "#1a2a3a", secondary: "#0d1a26", accent: "#7cc7ff", s1: ["ウォーデンのソニックブーム", 270, "dark"], s2: ["盲目の猛攻", 240, "horror"], d1: "音波を放つ遠距離攻撃", d2: "猛攻する近距離攻撃" });
}
export var MC_PIGLIN_NAMES = ["ピグリン", "Piglin"];
export function mcpiglinCard(name) {
  return extraFixedCard(name, { epithet: "金の商人戦士", classId: "monster", elementId: "fire", subElementId: "earth", hp: 168, atk: 28, spd: 26, form: "humanoid", species: "mcpiglin", skin: "#e8a0a0", hair: "#b06a6a", primary: "#8a5a3a", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["ピグリンの金の剣", 235, "fire"], s2: ["物々交換", 185, "faker"], d1: "金の剣で斬る近距離攻撃", d2: "交換で惑わす遠距離攻撃" });
}
export var MC_BLAZE_NAMES = ["ブレイズ", "Blaze"];
export function mcblazeCard(name) {
  return extraFixedCard(name, { epithet: "炎の浮遊砲台", classId: "monster", elementId: "flame", subElementId: "fire", hp: 170, atk: 29, spd: 26, form: "ghost", species: "mcblaze", skin: "#f4c92f", hair: "#c9a227", primary: "#f4c92f", secondary: "#e8862a", accent: "#d92b3a", s1: ["ブレイズの火球連射", 245, "flame"], s2: ["炎の渦", 100, "fire"], d1: "火球を放つ遠距離攻撃", d2: "炎を広げる全体攻撃" });
}
export var MC_GHAST_NAMES = ["ガスト", "Ghast"];
export function mcghastCard(name) {
  return extraFixedCard(name, { epithet: "空飛ぶ巨大な泣き虫", classId: "monster", elementId: "flame", subElementId: "horror", hp: 175, atk: 29, spd: 24, form: "ghost", species: "mcghast", skin: "#e8e4da", hair: "#c9ced6", primary: "#e8e4da", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["ガストの火球", 250, "flame"], s2: ["悲鳴の音波", 200, "horror"], d1: "火球を放つ遠距離攻撃", d2: "悲鳴を放つ遠距離攻撃" });
}
export var MC_SLIME_MC_NAMES = ["スライム（マイクラ）", "Slime (Minecraft)"];
export function mcslimemcCard(name) {
  return extraFixedCard(name, { epithet: "跳ねる緑の塊", classId: "monster", elementId: "wind", subElementId: "earth", hp: 160, atk: 26, spd: 26, form: "slime", species: "mcslime", skin: "#2e7d5b", hair: "#1a4a2a", primary: "#2e7d5b", secondary: "#7fd8b8", accent: "#f4c92f", s1: ["スライムの跳ねタックル", 220, "wind"], s2: ["分裂アタック", 190, "earth"], d1: "跳ねて体当たりする近距離攻撃", d2: "分裂して攻める近距離攻撃" });
}
export var MC_VILLAGER_NAMES = ["村人（マイクラ）", "Villager (Minecraft)"];
export function mcvillagerCard(name) {
  return extraFixedCard(name, { epithet: "交易の民", classId: "mage", elementId: "faker", subElementId: "earth", hp: 162, atk: 24, spd: 24, form: "humanoid", species: "mcvillager", skin: "#c98a5a", hair: "#8a5a3a", primary: "#2e7d5b", secondary: "#5d4037", accent: "#f4c92f", s1: ["村人のエメラルド交渉", 205, "faker"], s2: ["アイアンゴーレム召喚", 230, "earth"], d1: "交渉で惑わす遠距離攻撃", d2: "ゴーレムを呼ぶ遠距離攻撃" });
}
export var MC_IRONGOLEM_NAMES = ["アイアンゴーレム", "Iron Golem"];
export function mcirongolemCard(name) {
  return extraFixedCard(name, { epithet: "村の守護者", classId: "monster", elementId: "metal", subElementId: "earth", hp: 195, atk: 33, spd: 18, form: "golem", species: "mcirongolem", skin: "#c9ced6", hair: "#8a8f9a", primary: "#c9ced6", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["アイアンゴーレムの腕振り", 260, "metal"], s2: ["守護の構え", 195, "earth"], d1: "腕を振る近距離攻撃", d2: "構えで守る近距離攻撃" });
}
export var MC_WITCH_NAMES = ["ウィッチ（マイクラ）", "Witch (Minecraft)"];
export function mcwitchCard(name) {
  return extraFixedCard(name, { epithet: "ポーションの投擲手", classId: "mage", elementId: "dark", subElementId: "faker", hp: 166, atk: 27, spd: 25, form: "humanoid", species: "mcwitch", skin: "#c98a5a", hair: "#5a2a6e", primary: "#5a2a6e", secondary: "#23232e", accent: "#2e7d5b", s1: ["ウィッチのポーション投げ", 235, "dark"], s2: ["回復ポーション", 180, "light"], d1: "ポーションを投げる遠距離攻撃", d2: "回復する遠距離攻撃" });
}
export var MC_PHANTOM_NAMES = ["ファントム（マイクラ）", "Phantom (Minecraft)"];
export function mcphantomCard(name) {
  return extraFixedCard(name, { epithet: "不眠の空の怪物", classId: "monster", elementId: "dark", subElementId: "wind", hp: 165, atk: 28, spd: 32, form: "bird", species: "mcphantom", skin: "#26355e", hair: "#1a2a4a", primary: "#26355e", secondary: "#101736", accent: "#7fd8b8", s1: ["ファントムの急降下", 240, "dark"], s2: ["夜空の奇襲", 210, "wind"], d1: "急降下で襲う近距離攻撃", d2: "奇襲する近距離攻撃" });
}
export var MC_AXOLOTL_NAMES = ["ウーパールーパー（マイクラ）", "Axolotl (Minecraft)"];
export function mcaxolotlCard(name) {
  return extraFixedCard(name, { epithet: "水中の人気者", classId: "monster", elementId: "water", subElementId: "lovely", hp: 145, atk: 24, spd: 27, form: "beast", species: "mcaxolotl", skin: "#f06292", hair: "#b03a5b", primary: "#f06292", secondary: "#ffd7ec", accent: "#f4c92f", s1: ["ウーパールーパーの噛みつき", 205, "water"], s2: ["死んだふり", 165, "faker"], d1: "噛みつく近距離攻撃", d2: "ふりをして惑わす近距離攻撃" });
}
export var MC_BEE_NAMES = ["ミツバチ（マイクラ）", "Bee (Minecraft)"];
export function mcbeeCard(name) {
  return extraFixedCard(name, { epithet: "花粉を運ぶ働き者", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 142, atk: 23, spd: 30, form: "bird", species: "mcbee", skin: "#f4c92f", hair: "#c9a227", primary: "#f4c92f", secondary: "#23232e", accent: "#f06292", s1: ["ミツバチの針撃", 200, "wind"], s2: ["受粉ダンス", 170, "lovely"], d1: "針で刺す近距離攻撃", d2: "踊る近距離攻撃" });
}
export var MC_ALLAY_NAMES = ["アレイ", "Allay"];
export function mcallayCard(name) {
  return extraFixedCard(name, { epithet: "アイテムを運ぶ妖精", classId: "monster", elementId: "light", subElementId: "wind", hp: 144, atk: 23, spd: 30, form: "ghost", species: "mcallay", skin: "#7cc7ff", hair: "#2a4d9b", primary: "#7cc7ff", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["アレイのお届けアタック", 200, "light"], s2: ["音楽ダンス", 175, "lovely"], d1: "届け物で攻める遠距離攻撃", d2: "踊る近距離攻撃" });
}
for (const list of [NK_RAPI_NAMES, NK_ANIS_NAMES, NK_NEON_NAMES, NK_MODERNIA_NAMES, NK_LITER_NAMES, NK_CENTI_NAMES, NK_RAPUNZEL_NAMES, NK_SNOWWHITE_NAMES, NK_SCARLET_NAMES, NK_HARRAN_NAMES, NK_ISABEL_NAMES, NK_NOAH_NAMES, NK_PRIVATY_NAMES, NK_ADMI_NAMES, NK_JULIA_NAMES, NK_SIGNAL_NAMES, NK_DELTA_NAMES, NK_MIHARA_NAMES, NK_YUNI_NAMES, NK_POLI_NAMES, NK_MIRANDA_NAMES, NK_BRID_NAMES, NK_SOLIN_NAMES, NK_EMA_NAMES, NK_EUNHWA_NAMES, NK_DIESEL_NAMES, NK_GUILLOTINE_NAMES, NK_MAIDEN_NAMES, NK_PEPPER_NAMES, NK_JACKAL_NAMES, NK_VIPER_NAMES, NK_RUPEE_NAMES, NK_ALICE_NAMES, NK_SUGAR_NAMES, NK_FRIMA_NAMES, NK_MILK_NAMES, NK_LUDMILLA_NAMES, NK_YAN_NAMES, NK_NOVEL_NAMES, NK_EXIA_NAMES, NK_SODA_NAMES, NK_COCOA_NAMES, NK_MARY_NAMES, MT_SAMUS_NAMES, MT_ZERO_NAMES, MT_RIDLEY_NAMES, MT_METARIDLEY_NAMES, MT_KRAID_NAMES, MT_MOTHERBRAIN_NAMES, MT_DARKSAMUS_NAMES, MT_METROID_NAMES, MT_BABY_NAMES, MT_ALPHA_NAMES, MT_GAMMA_NAMES, MT_ZETA_NAMES, MT_OMEGA_NAMES, MT_QUEEN_NAMES, MT_SAX_NAMES, MT_RAVEN_NAMES, MT_ADAM_NAMES, MT_ANTHONY_NAMES, MT_NIGHTMARE_NAMES, MT_PHANTOON_NAMES, MT_DRAYGON_NAMES, MT_CROCOMIRE_NAMES, MT_BOTWOON_NAMES, MT_KIHUNTER_NAMES, MT_PIRATE_NAMES, MT_QUIETROBE_NAMES, MT_ETECOON_NAMES, MT_DACHORA_NAMES, SR_KITTY_NAMES, SR_MYMELO_NAMES, SR_KUROMI_NAMES, SR_CINNAMON_NAMES, SR_PUDDING_NAMES, SR_POCHACCO_NAMES, SR_KEROPPI_NAMES, SR_BADTZ_NAMES, SR_HANGYODON_NAMES, SR_PEKKLE_NAMES, SR_TUXEDO_NAMES, SR_KIKI_NAMES, SR_LALA_NAMES, SR_GUDETAMA_NAMES, SR_KURIRIN_NAMES, SR_TABO_NAMES, SR_MONKICHI_NAMES, SR_MARRON_NAMES, SR_MELL_NAMES, SR_RETSUKO_NAMES, SR_DANIEL_NAMES, SR_CHARMMY_NAMES, SR_RUBY_NAMES, ON_AI_NAMES, ON_AQUA_NAMES, ON_RUBY_NAMES, ON_KANA_NAMES, ON_AKANE_NAMES, ON_MEMCHO_NAMES, ON_HIMEKAWA_NAMES, ON_MELT_NAMES, ON_FRILL_NAMES, ON_MINAMI_NAMES, ON_GORO_NAMES, ON_SARINA_NAMES, KG_KAGUYA_NAMES, KG_MIYUKI_NAMES, KG_CHIKA_NAMES, KG_ISHIGAMI_NAMES, KG_MIKO_NAMES, KG_HAYASAKA_NAMES, KG_KEI_NAMES, KG_TSUBAME_NAMES, KG_KASHIWAGI_NAMES, KG_OBUTSU_NAMES, KJ_KAFKA_NAMES, KJ_NO8_NAMES, KJ_RENO_NAMES, KJ_MINA_NAMES, KJ_HOSHINA_NAMES, KJ_KIKORU_NAMES, KJ_IHARU_NAMES, KJ_HARUICHI_NAMES, KJ_AOI_NAMES, KJ_ISAO_NAMES, KJ_GEN_NAMES, KJ_NO9_NAMES, KJ_NO10_NAMES, KJ_EIJI_NAMES, DQ_MIREYU_NAMES, DQ_GABO_NAMES, DQ_MELVIN_NAMES, DQ_AIRA_NAMES, DQ_MARIBEL_NAMES, DQ_KIEFER_NAMES, DQ_WARUBOU_NAMES, DQ_BEHOMAZUN_NAMES, DQ_METALKING_NAMES, DQ_HAGURE_NAMES, DQ_KINGSLIME_NAMES, DQ_GOLDENSLIME_NAMES, DQ_DARKDREAM_NAMES, DQ_PSYCHOPIZARO_NAMES, DQ_SLIMEKNIGHT_NAMES, DQ_GOLEM_NAMES, DQ_HEALSLIME_NAMES, DQ_BUBBLESLIME_NAMES, MC_STEVE_NAMES, MC_ALEX_NAMES, MC_CREEPER_NAMES, MC_ENDERMAN_NAMES, MC_ZOMBIE_NAMES, MC_SKELETON_NAMES, MC_SPIDER_NAMES, MC_ENDERDRAGON2_NAMES, MC_WITHER_NAMES, MC_WARDEN_NAMES, MC_PIGLIN_NAMES, MC_BLAZE_NAMES, MC_GHAST_NAMES, MC_SLIME_MC_NAMES, MC_VILLAGER_NAMES, MC_IRONGOLEM_NAMES, MC_WITCH_NAMES, MC_PHANTOM_NAMES, MC_AXOLOTL_NAMES, MC_BEE_NAMES, MC_ALLAY_NAMES]) {
  const canonical = list[0];
  if (!canonical)
    continue;
  for (const alias of list)
    ALIAS_CANONICAL[alias] = canonical;
}
export function generateNewBatchCard(name) {
  if (NK_RAPI_NAMES.includes(name))
    return nkrapiCard(name);
  if (NK_ANIS_NAMES.includes(name))
    return nkanisCard(name);
  if (NK_NEON_NAMES.includes(name))
    return nkneonCard(name);
  if (NK_MODERNIA_NAMES.includes(name))
    return nkmoderniaCard(name);
  if (NK_LITER_NAMES.includes(name))
    return nkliterCard(name);
  if (NK_CENTI_NAMES.includes(name))
    return nkcentiCard(name);
  if (NK_RAPUNZEL_NAMES.includes(name))
    return nkrapunzelCard(name);
  if (NK_SNOWWHITE_NAMES.includes(name))
    return nksnowwhiteCard(name);
  if (NK_SCARLET_NAMES.includes(name))
    return nkscarletCard(name);
  if (NK_HARRAN_NAMES.includes(name))
    return nkharranCard(name);
  if (NK_ISABEL_NAMES.includes(name))
    return nkisabelCard(name);
  if (NK_NOAH_NAMES.includes(name))
    return nknoahCard(name);
  if (NK_PRIVATY_NAMES.includes(name))
    return nkprivatyCard(name);
  if (NK_ADMI_NAMES.includes(name))
    return nkadmiCard(name);
  if (NK_JULIA_NAMES.includes(name))
    return nkjuliaCard(name);
  if (NK_SIGNAL_NAMES.includes(name))
    return nksignalCard(name);
  if (NK_DELTA_NAMES.includes(name))
    return nkdeltaCard(name);
  if (NK_MIHARA_NAMES.includes(name))
    return nkmiharaCard(name);
  if (NK_YUNI_NAMES.includes(name))
    return nkyuniCard(name);
  if (NK_POLI_NAMES.includes(name))
    return nkpoliCard(name);
  if (NK_MIRANDA_NAMES.includes(name))
    return nkmirandaCard(name);
  if (NK_BRID_NAMES.includes(name))
    return nkbridCard(name);
  if (NK_SOLIN_NAMES.includes(name))
    return nksolinCard(name);
  if (NK_EMA_NAMES.includes(name))
    return nkemaCard(name);
  if (NK_EUNHWA_NAMES.includes(name))
    return nkeunhwaCard(name);
  if (NK_DIESEL_NAMES.includes(name))
    return nkdieselCard(name);
  if (NK_GUILLOTINE_NAMES.includes(name))
    return nkguillotineCard(name);
  if (NK_MAIDEN_NAMES.includes(name))
    return nkmaidenCard(name);
  if (NK_PEPPER_NAMES.includes(name))
    return nkpepperCard(name);
  if (NK_JACKAL_NAMES.includes(name))
    return nkjackalCard(name);
  if (NK_VIPER_NAMES.includes(name))
    return nkviperCard(name);
  if (NK_RUPEE_NAMES.includes(name))
    return nkrupeeCard(name);
  if (NK_ALICE_NAMES.includes(name))
    return nkaliceCard(name);
  if (NK_SUGAR_NAMES.includes(name))
    return nksugarCard(name);
  if (NK_FRIMA_NAMES.includes(name))
    return nkfrimaCard(name);
  if (NK_MILK_NAMES.includes(name))
    return nkmilkCard(name);
  if (NK_LUDMILLA_NAMES.includes(name))
    return nkludmillaCard(name);
  if (NK_YAN_NAMES.includes(name))
    return nkyanCard(name);
  if (NK_NOVEL_NAMES.includes(name))
    return nknovelCard(name);
  if (NK_EXIA_NAMES.includes(name))
    return nkexiaCard(name);
  if (NK_SODA_NAMES.includes(name))
    return nksodaCard(name);
  if (NK_COCOA_NAMES.includes(name))
    return nkcocoaCard(name);
  if (NK_MARY_NAMES.includes(name))
    return nkmaryCard(name);
  if (MT_SAMUS_NAMES.includes(name))
    return mtsamusCard(name);
  if (MT_ZERO_NAMES.includes(name))
    return mtzeroCard(name);
  if (MT_RIDLEY_NAMES.includes(name))
    return mtridleyCard(name);
  if (MT_METARIDLEY_NAMES.includes(name))
    return mtmetaridleyCard(name);
  if (MT_KRAID_NAMES.includes(name))
    return mtkraidCard(name);
  if (MT_MOTHERBRAIN_NAMES.includes(name))
    return mtmotherbrainCard(name);
  if (MT_DARKSAMUS_NAMES.includes(name))
    return mtdarksamusCard(name);
  if (MT_METROID_NAMES.includes(name))
    return mtmetroidCard(name);
  if (MT_BABY_NAMES.includes(name))
    return mtbabyCard(name);
  if (MT_ALPHA_NAMES.includes(name))
    return mtalphaCard(name);
  if (MT_GAMMA_NAMES.includes(name))
    return mtgammaCard(name);
  if (MT_ZETA_NAMES.includes(name))
    return mtzetaCard(name);
  if (MT_OMEGA_NAMES.includes(name))
    return mtomegaCard(name);
  if (MT_QUEEN_NAMES.includes(name))
    return mtqueenCard(name);
  if (MT_SAX_NAMES.includes(name))
    return mtsaxCard(name);
  if (MT_RAVEN_NAMES.includes(name))
    return mtravenCard(name);
  if (MT_ADAM_NAMES.includes(name))
    return mtadamCard(name);
  if (MT_ANTHONY_NAMES.includes(name))
    return mtanthonyCard(name);
  if (MT_NIGHTMARE_NAMES.includes(name))
    return mtnightmareCard(name);
  if (MT_PHANTOON_NAMES.includes(name))
    return mtphantoonCard(name);
  if (MT_DRAYGON_NAMES.includes(name))
    return mtdraygonCard(name);
  if (MT_CROCOMIRE_NAMES.includes(name))
    return mtcrocomireCard(name);
  if (MT_BOTWOON_NAMES.includes(name))
    return mtbotwoonCard(name);
  if (MT_KIHUNTER_NAMES.includes(name))
    return mtkihunterCard(name);
  if (MT_PIRATE_NAMES.includes(name))
    return mtpirateCard(name);
  if (MT_QUIETROBE_NAMES.includes(name))
    return mtquietrobeCard(name);
  if (MT_ETECOON_NAMES.includes(name))
    return mtetecoonCard(name);
  if (MT_DACHORA_NAMES.includes(name))
    return mtdachoraCard(name);
  if (SR_KITTY_NAMES.includes(name))
    return srkittyCard(name);
  if (SR_MYMELO_NAMES.includes(name))
    return srmymeloCard(name);
  if (SR_KUROMI_NAMES.includes(name))
    return srkuromiCard(name);
  if (SR_CINNAMON_NAMES.includes(name))
    return srcinnamonCard(name);
  if (SR_PUDDING_NAMES.includes(name))
    return srpuddingCard(name);
  if (SR_POCHACCO_NAMES.includes(name))
    return srpochaccoCard(name);
  if (SR_KEROPPI_NAMES.includes(name))
    return srkeroppiCard(name);
  if (SR_BADTZ_NAMES.includes(name))
    return srbadtzCard(name);
  if (SR_HANGYODON_NAMES.includes(name))
    return srhangyodonCard(name);
  if (SR_PEKKLE_NAMES.includes(name))
    return srpekkleCard(name);
  if (SR_TUXEDO_NAMES.includes(name))
    return srtuxedoCard(name);
  if (SR_KIKI_NAMES.includes(name))
    return srkikiCard(name);
  if (SR_LALA_NAMES.includes(name))
    return srlalaCard(name);
  if (SR_GUDETAMA_NAMES.includes(name))
    return srgudetamaCard(name);
  if (SR_KURIRIN_NAMES.includes(name))
    return srkuririnCard(name);
  if (SR_TABO_NAMES.includes(name))
    return srtaboCard(name);
  if (SR_MONKICHI_NAMES.includes(name))
    return srmonkichiCard(name);
  if (SR_MARRON_NAMES.includes(name))
    return srmarronCard(name);
  if (SR_MELL_NAMES.includes(name))
    return srmellCard(name);
  if (SR_RETSUKO_NAMES.includes(name))
    return srretsukoCard(name);
  if (SR_DANIEL_NAMES.includes(name))
    return srdanielCard(name);
  if (SR_CHARMMY_NAMES.includes(name))
    return srcharmmyCard(name);
  if (SR_RUBY_NAMES.includes(name))
    return srrubyCard(name);
  if (ON_AI_NAMES.includes(name))
    return onaiCard(name);
  if (ON_AQUA_NAMES.includes(name))
    return onaquaCard(name);
  if (ON_RUBY_NAMES.includes(name))
    return onrubyCard(name);
  if (ON_KANA_NAMES.includes(name))
    return onkanaCard(name);
  if (ON_AKANE_NAMES.includes(name))
    return onakaneCard(name);
  if (ON_MEMCHO_NAMES.includes(name))
    return onmemchoCard(name);
  if (ON_HIMEKAWA_NAMES.includes(name))
    return onhimekawaCard(name);
  if (ON_MELT_NAMES.includes(name))
    return onmeltCard(name);
  if (ON_FRILL_NAMES.includes(name))
    return onfrillCard(name);
  if (ON_MINAMI_NAMES.includes(name))
    return onminamiCard(name);
  if (ON_GORO_NAMES.includes(name))
    return ongoroCard(name);
  if (ON_SARINA_NAMES.includes(name))
    return onsarinaCard(name);
  if (KG_KAGUYA_NAMES.includes(name))
    return kgkaguyaCard(name);
  if (KG_MIYUKI_NAMES.includes(name))
    return kgmiyukiCard(name);
  if (KG_CHIKA_NAMES.includes(name))
    return kgchikaCard(name);
  if (KG_ISHIGAMI_NAMES.includes(name))
    return kgishigamiCard(name);
  if (KG_MIKO_NAMES.includes(name))
    return kgmikoCard(name);
  if (KG_HAYASAKA_NAMES.includes(name))
    return kghayasakaCard(name);
  if (KG_KEI_NAMES.includes(name))
    return kgkeiCard(name);
  if (KG_TSUBAME_NAMES.includes(name))
    return kgtsubameCard(name);
  if (KG_KASHIWAGI_NAMES.includes(name))
    return kgkashiwagiCard(name);
  if (KG_OBUTSU_NAMES.includes(name))
    return kgobutsuCard(name);
  if (KJ_KAFKA_NAMES.includes(name))
    return kjkafkaCard(name);
  if (KJ_NO8_NAMES.includes(name))
    return kjno8Card(name);
  if (KJ_RENO_NAMES.includes(name))
    return kjrenoCard(name);
  if (KJ_MINA_NAMES.includes(name))
    return kjminaCard(name);
  if (KJ_HOSHINA_NAMES.includes(name))
    return kjhoshinaCard(name);
  if (KJ_KIKORU_NAMES.includes(name))
    return kjkikoruCard(name);
  if (KJ_IHARU_NAMES.includes(name))
    return kjiharuCard(name);
  if (KJ_HARUICHI_NAMES.includes(name))
    return kjharuichiCard(name);
  if (KJ_AOI_NAMES.includes(name))
    return kjaoiCard(name);
  if (KJ_ISAO_NAMES.includes(name))
    return kjisaoCard(name);
  if (KJ_GEN_NAMES.includes(name))
    return kjgenCard(name);
  if (KJ_NO9_NAMES.includes(name))
    return kjno9Card(name);
  if (KJ_NO10_NAMES.includes(name))
    return kjno10Card(name);
  if (KJ_EIJI_NAMES.includes(name))
    return kjeijiCard(name);
  if (DQ_MIREYU_NAMES.includes(name))
    return dqmireyuCard(name);
  if (DQ_GABO_NAMES.includes(name))
    return dqgaboCard(name);
  if (DQ_MELVIN_NAMES.includes(name))
    return dqmelvinCard(name);
  if (DQ_AIRA_NAMES.includes(name))
    return dqairaCard(name);
  if (DQ_MARIBEL_NAMES.includes(name))
    return dqmaribelCard(name);
  if (DQ_KIEFER_NAMES.includes(name))
    return dqkieferCard(name);
  if (DQ_WARUBOU_NAMES.includes(name))
    return dqwarubouCard(name);
  if (DQ_BEHOMAZUN_NAMES.includes(name))
    return dqbehomazunCard(name);
  if (DQ_METALKING_NAMES.includes(name))
    return dqmetalkingCard(name);
  if (DQ_HAGURE_NAMES.includes(name))
    return dqhagureCard(name);
  if (DQ_KINGSLIME_NAMES.includes(name))
    return dqkingslimeCard(name);
  if (DQ_GOLDENSLIME_NAMES.includes(name))
    return dqgoldenslimeCard(name);
  if (DQ_DARKDREAM_NAMES.includes(name))
    return dqdarkdreamCard(name);
  if (DQ_PSYCHOPIZARO_NAMES.includes(name))
    return dqpsychopizaroCard(name);
  if (DQ_SLIMEKNIGHT_NAMES.includes(name))
    return dqslimeknightCard(name);
  if (DQ_GOLEM_NAMES.includes(name))
    return dqgolem2Card(name);
  if (DQ_HEALSLIME_NAMES.includes(name))
    return dqhealslimeCard(name);
  if (DQ_BUBBLESLIME_NAMES.includes(name))
    return dqbubbleslimeCard(name);
  if (MC_STEVE_NAMES.includes(name))
    return mcsteveCard(name);
  if (MC_ALEX_NAMES.includes(name))
    return mcalexCard(name);
  if (MC_CREEPER_NAMES.includes(name))
    return mccreeperCard(name);
  if (MC_ENDERMAN_NAMES.includes(name))
    return mcendermanCard(name);
  if (MC_ZOMBIE_NAMES.includes(name))
    return mczombieCard(name);
  if (MC_SKELETON_NAMES.includes(name))
    return mcskeletonCard(name);
  if (MC_SPIDER_NAMES.includes(name))
    return mcspiderCard(name);
  if (MC_ENDERDRAGON2_NAMES.includes(name))
    return mcenderdragon2Card(name);
  if (MC_WITHER_NAMES.includes(name))
    return mcwitherCard(name);
  if (MC_WARDEN_NAMES.includes(name))
    return mcwardenCard(name);
  if (MC_PIGLIN_NAMES.includes(name))
    return mcpiglinCard(name);
  if (MC_BLAZE_NAMES.includes(name))
    return mcblazeCard(name);
  if (MC_GHAST_NAMES.includes(name))
    return mcghastCard(name);
  if (MC_SLIME_MC_NAMES.includes(name))
    return mcslimemcCard(name);
  if (MC_VILLAGER_NAMES.includes(name))
    return mcvillagerCard(name);
  if (MC_IRONGOLEM_NAMES.includes(name))
    return mcirongolemCard(name);
  if (MC_WITCH_NAMES.includes(name))
    return mcwitchCard(name);
  if (MC_PHANTOM_NAMES.includes(name))
    return mcphantomCard(name);
  if (MC_AXOLOTL_NAMES.includes(name))
    return mcaxolotlCard(name);
  if (MC_BEE_NAMES.includes(name))
    return mcbeeCard(name);
  if (MC_ALLAY_NAMES.includes(name))
    return mcallayCard(name);
  return null;
}
export var FE_MARTH_NAMES = ["マルス", "Marth"];
export function femarthCard(name) {
  return extraFixedCard(name, { epithet: "英雄王", classId: "knight", elementId: "light", subElementId: "battle", hp: 176, atk: 31, spd: 30, form: "humanoid", species: "femarth", skin: "#ffe0d0", hair: "#2a4d9b", primary: "#2a4d9b", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ファルシオン", 260, "light"], s2: ["ドルフィン斬", 220, "battle"], d1: "神剣で斬る近距離攻撃", d2: "跳んで斬る近距離攻撃" });
}
export var FE_ROY_NAMES = ["ロイ", "Roy"];
export function feroyCard(name) {
  return extraFixedCard(name, { epithet: "若き獅子", classId: "knight", elementId: "flame", subElementId: "battle", hp: 172, atk: 30, spd: 29, form: "humanoid", species: "feroy", skin: "#ffe0d0", hair: "#c03a2a", primary: "#2a4d9b", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["封印の剣", 255, "flame"], s2: ["フレイムソード", 215, "flame"], d1: "炎の剣で斬る近距離攻撃", d2: "炎を纏って斬る近距離攻撃" });
}
export var FE_IKE_NAMES = ["アイク", "Ike"];
export function feikeCard(name) {
  return extraFixedCard(name, { epithet: "蒼炎の勇者", classId: "knight", elementId: "battle", subElementId: "earth", hp: 185, atk: 33, spd: 27, form: "humanoid", species: "feike", skin: "#f2c79b", hair: "#26355e", primary: "#26355e", secondary: "#8a2a2a", accent: "#f4c92f", s1: ["ラグネル", 265, "battle"], s2: ["天空", 250, "battle"], d1: "大剣で斬る近距離攻撃", d2: "投げた剣と共に斬る近距離攻撃" });
}
export var FE_CHROM_NAMES = ["クロム（FE）", "クロム", "Chrom"];
export function fechromCard(name) {
  return extraFixedCard(name, { epithet: "聖王国の王子", classId: "knight", elementId: "light", subElementId: "battle", hp: 178, atk: 31, spd: 28, form: "humanoid", species: "fechrom", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["クロムのファルシオン", 255, "light"], s2: ["絆の剣", 215, "battle"], d1: "神剣で斬る近距離攻撃", d2: "絆の剣で斬る近距離攻撃" });
}
export var FE_LUCINA_NAMES = ["ルキナ", "Lucina"];
export function felucinaCard(name) {
  return extraFixedCard(name, { epithet: "未来の聖王女", classId: "knight", elementId: "light", subElementId: "wind", hp: 170, atk: 30, spd: 32, form: "humanoid", species: "felucina", skin: "#ffe0d0", hair: "#26355e", primary: "#26355e", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["ルキナの裏剣", 250, "light"], s2: ["未来を変える一太刀", 220, "wind"], d1: "裏剣で斬る近距離攻撃", d2: "素早く斬る近距離攻撃" });
}
export var FE_LYN_NAMES = ["リン（FE）", "リンディス", "Lyn (FE)"];
export function felynCard(name) {
  return extraFixedCard(name, { epithet: "草原の剣士", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 166, atk: 30, spd: 34, form: "humanoid", species: "felyn", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2a4d9b", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["マーニ・カティ", 255, "wind"], s2: ["草原の疾風", 215, "wind"], d1: "疾風のように斬る近距離攻撃", d2: "風を纏って斬る近距離攻撃" });
}
export var FE_HECTOR_NAMES = ["ヘクトル", "Hector"];
export function fehectorCard(name) {
  return extraFixedCard(name, { epithet: "オスティアの重騎士", classId: "knight", elementId: "thunder", subElementId: "earth", hp: 190, atk: 33, spd: 22, form: "humanoid", species: "fehector", skin: "#f2c79b", hair: "#26355e", primary: "#26355e", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["アルマーズ", 265, "thunder"], s2: ["豪腕の斧撃", 235, "earth"], d1: "雷斧で斬る近距離攻撃", d2: "豪腕で振る近距離攻撃" });
}
export var FE_ELIWOOD_NAMES = ["エリウッド", "Eliwood"];
export function feeliwoodCard(name) {
  return extraFixedCard(name, { epithet: "フェレの騎士", classId: "knight", elementId: "flame", subElementId: "battle", hp: 174, atk: 30, spd: 28, form: "humanoid", species: "feeliwood", skin: "#ffe0d0", hair: "#c03a2a", primary: "#2a4d9b", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["デュランダル", 255, "flame"], s2: ["騎士の突撃", 215, "battle"], d1: "烈剣で斬る近距離攻撃", d2: "突撃して斬る近距離攻撃" });
}
export var FE_EIRIKA_NAMES = ["エイリーク", "Eirika"];
export function feeirikaCard(name) {
  return extraFixedCard(name, { epithet: "ルネスの王女", classId: "knight", elementId: "light", subElementId: "wind", hp: 166, atk: 29, spd: 30, form: "humanoid", species: "feeirika", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#f2f2f2", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ジークリンデ", 245, "light"], s2: ["王女の剣舞", 205, "wind"], d1: "聖剣で斬る近距離攻撃", d2: "舞って斬る近距離攻撃" });
}
export var FE_EPHRAIM_NAMES = ["エフラム", "Ephraim"];
export function feephraimCard(name) {
  return extraFixedCard(name, { epithet: "ルネスの王子", classId: "knight", elementId: "battle", subElementId: "earth", hp: 178, atk: 31, spd: 27, form: "humanoid", species: "feephraim", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#26355e", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ジークムント", 255, "battle"], s2: ["槍の突撃", 220, "earth"], d1: "聖槍で突く近距離攻撃", d2: "突撃して突く近距離攻撃" });
}
export var FE_CELICA_NAMES = ["セリカ（FE）", "セリカ", "Celica"];
export function fecelicaCard(name) {
  return extraFixedCard(name, { epithet: "ソフィアの巫女王女", classId: "mage", elementId: "light", subElementId: "flame", hp: 164, atk: 28, spd: 27, form: "humanoid", species: "fecelica", skin: "#ffe0d0", hair: "#c03a2a", primary: "#f2f2f2", secondary: "#d92b3a", accent: "#f4c92f", s1: ["セリカのラグナロク", 255, "light"], s2: ["エンジェル", 215, "flame"], d1: "聖魔法を放つ遠距離攻撃", d2: "天使の魔法を放つ遠距離攻撃" });
}
export var FE_ALM_NAMES = ["アルム", "Alm"];
export function fealmCard(name) {
  return extraFixedCard(name, { epithet: "リゲルの英雄", classId: "knight", elementId: "battle", subElementId: "light", hp: 176, atk: 30, spd: 28, form: "humanoid", species: "fealm", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["アルムのファルシオン", 250, "battle"], s2: ["英雄の突撃", 210, "light"], d1: "神剣で斬る近距離攻撃", d2: "突撃して斬る近距離攻撃" });
}
export var FE_BYLETH_NAMES = ["ベレト", "Byleth"];
export function febylethCard(name) {
  return extraFixedCard(name, { epithet: "灰色の悪魔", classId: "knight", elementId: "dark", subElementId: "battle", hp: 176, atk: 31, spd: 28, form: "humanoid", species: "febyleth", skin: "#f2c79b", hair: "#2a6e5a", primary: "#23232e", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["天帝の剣", 260, "dark"], s2: ["先生の指導剣", 210, "battle"], d1: "覇剣で斬る近距離攻撃", d2: "指導して斬る近距離攻撃" });
}
export var FE_BYLESS_NAMES = ["ベレス", "Byleth (Female)"];
export function febylessCard(name) {
  return extraFixedCard(name, { epithet: "灰色の悪魔（女）", classId: "knight", elementId: "dark", subElementId: "battle", hp: 172, atk: 30, spd: 28, form: "humanoid", species: "febyless", skin: "#ffe0d0", hair: "#2a6e5a", primary: "#23232e", secondary: "#3a3f4a", accent: "#d92b3a", s1: ["ベレスの天帝剣", 255, "dark"], s2: ["鞭剣の連撃", 215, "battle"], d1: "覇剣で斬る近距離攻撃", d2: "鞭のように振る近距離攻撃" });
}
export var FE_DIMITRI_NAMES = ["ディミトリ", "Dimitri"];
export function fedimitriCard(name) {
  return extraFixedCard(name, { epithet: "ファーガスの王子", classId: "knight", elementId: "thunder", subElementId: "battle", hp: 182, atk: 32, spd: 27, form: "humanoid", species: "fedimitri", skin: "#f2c79b", hair: "#e8c85a", primary: "#26355e", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["アラドヴァル", 260, "thunder"], s2: ["王の槍撃", 220, "battle"], d1: "英雄の槍で突く近距離攻撃", d2: "槍で突く近距離攻撃" });
}
export var FE_EDELGARD_NAMES = ["エーデルガルト", "Edelgard"];
export function feedelgardCard(name) {
  return extraFixedCard(name, { epithet: "アドラステアの皇女", classId: "knight", elementId: "flame", subElementId: "battle", hp: 176, atk: 31, spd: 26, form: "humanoid", species: "feedelgard", skin: "#ffe0d0", hair: "#e8e4da", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["アイムール", 260, "flame"], s2: ["皇帝の斧撃", 225, "battle"], d1: "英雄の斧で斬る近距離攻撃", d2: "斧で斬る近距離攻撃" });
}
export var FE_CLAUDE_NAMES = ["クロード（FE）", "Claude (FE)"];
export function feclaudeCard(name) {
  return extraFixedCard(name, { epithet: "レスターの盟主", classId: "ranger", elementId: "wind", subElementId: "faker", hp: 174, atk: 30, spd: 30, form: "humanoid", species: "feclaude", skin: "#f2c79b", hair: "#5d4037", primary: "#e8c85a", secondary: "#2e7d5b", accent: "#f4c92f", s1: ["フェイルノート", 250, "wind"], s2: ["策士の奇襲矢", 210, "faker"], d1: "英雄の弓で撃つ遠距離攻撃", d2: "奇襲の矢を放つ遠距離攻撃" });
}
export var FE_CORRIN_NAMES = ["カムイ（FE）", "Corrin (FE)"];
export function fecorrinCard(name) {
  return extraFixedCard(name, { epithet: "竜の血を引く王族", classId: "knight", elementId: "dragon", subElementId: "water", hp: 172, atk: 30, spd: 29, form: "humanoid", species: "fecorrin", skin: "#ffe0d0", hair: "#e8e4da", primary: "#f2f2f2", secondary: "#26355e", accent: "#d92b3a", s1: ["夜刀神・終夜", 250, "dragon"], s2: ["竜穿", 220, "water"], d1: "神剣で斬る近距離攻撃", d2: "竜化して突く近距離攻撃" });
}
export var FE_AZURA_NAMES = ["アクア（FE）", "Azura (FE)"];
export function feazuraCard(name) {
  return extraFixedCard(name, { epithet: "湖の歌姫", classId: "mage", elementId: "water", subElementId: "light", hp: 162, atk: 27, spd: 29, form: "humanoid", species: "feazura", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#f2f2f2", secondary: "#7cc7ff", accent: "#f4c92f", s1: ["アクアの歌", 90, "water"], s2: ["蒼い薙刀", 205, "water"], d1: "歌を広げる全体攻撃", d2: "薙刀で斬る近距離攻撃" });
}
export var FE_RYOMA_NAMES = ["リョウマ", "Ryoma"];
export function feryomaCard(name) {
  return extraFixedCard(name, { epithet: "白夜の王子", classId: "assassin", elementId: "thunder", subElementId: "battle", hp: 178, atk: 31, spd: 31, form: "humanoid", species: "feryoma", skin: "#f2c79b", hair: "#8a5a3a", primary: "#8a2a2a", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["雷神刀", 255, "thunder"], s2: ["武士の太刀", 215, "battle"], d1: "雷刀で斬る近距離攻撃", d2: "太刀で斬る近距離攻撃" });
}
export var FE_TAKUMI_NAMES = ["タクミ", "Takumi"];
export function fetakumiCard(name) {
  return extraFixedCard(name, { epithet: "白夜の弓王子", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 170, atk: 30, spd: 29, form: "humanoid", species: "fetakumi", skin: "#ffe0d0", hair: "#c9ced6", primary: "#f2f2f2", secondary: "#8a2a2a", accent: "#7cc7ff", s1: ["風神弓", 250, "wind"], s2: ["意地の一矢", 210, "battle"], d1: "神弓で撃つ遠距離攻撃", d2: "矢を放つ遠距離攻撃" });
}
export var FE_LEO_NAMES = ["レオン（FE）", "Leo (FE)"];
export function feleoCard(name) {
  return extraFixedCard(name, { epithet: "暗夜の魔法王子", classId: "mage", elementId: "dark", subElementId: "earth", hp: 172, atk: 29, spd: 27, form: "humanoid", species: "feleo", skin: "#ffe0d0", hair: "#e8c85a", primary: "#23232e", secondary: "#5a2a6e", accent: "#b39ddb", s1: ["ブリュンヒルデ", 250, "dark"], s2: ["重力の魔法", 210, "earth"], d1: "魔道書を放つ遠距離攻撃", d2: "重力を放つ遠距離攻撃" });
}
export var FE_XANDER_NAMES = ["マークス", "Xander"];
export function fexanderCard(name) {
  return extraFixedCard(name, { epithet: "暗夜の騎士王子", classId: "knight", elementId: "dark", subElementId: "battle", hp: 182, atk: 31, spd: 26, form: "humanoid", species: "fexander", skin: "#f2c79b", hair: "#e8c85a", primary: "#23232e", secondary: "#3a3f4a", accent: "#b39ddb", s1: ["ジークフリート", 255, "dark"], s2: ["騎士の突撃剣", 215, "battle"], d1: "魔剣で斬る近距離攻撃", d2: "突撃して斬る近距離攻撃" });
}
export var FE_TIKI_NAMES = ["チキ", "Tiki"];
export function fetikiCard(name) {
  return extraFixedCard(name, { epithet: "神竜族の巫女", classId: "monster", elementId: "dragon", subElementId: "light", hp: 160, atk: 28, spd: 27, form: "humanoid", species: "fetiki", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#f2f2f2", accent: "#f06292", s1: ["チキの竜ブレス", 245, "dragon"], s2: ["神竜の加護", 195, "light"], d1: "ブレスを吐く遠距離攻撃", d2: "加護を放つ遠距離攻撃" });
}
export var FE_SIGURD_NAMES = ["シグルド", "Sigurd"];
export function fesigurdCard(name) {
  return extraFixedCard(name, { epithet: "聖戦の騎士", classId: "knight", elementId: "light", subElementId: "battle", hp: 180, atk: 31, spd: 28, form: "humanoid", species: "fesigurd", skin: "#f2c79b", hair: "#7cc7ff", primary: "#26355e", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ティルフィング", 255, "light"], s2: ["聖騎士の突撃", 215, "battle"], d1: "聖剣で斬る近距離攻撃", d2: "突撃して斬る近距離攻撃" });
}
export var FE_SELIPH_NAMES = ["セリス（FE）", "Seliph"];
export function feseliphCard(name) {
  return extraFixedCard(name, { epithet: "光の皇子", classId: "knight", elementId: "light", subElementId: "battle", hp: 172, atk: 30, spd: 29, form: "humanoid", species: "feseliph", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#26355e", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["セリスのティルフィング", 250, "light"], s2: ["解放軍の剣", 210, "battle"], d1: "聖剣で斬る近距離攻撃", d2: "剣で斬る近距離攻撃" });
}
export var FE_LEIF_NAMES = ["リーフ", "Leif"];
export function feleifCard(name) {
  return extraFixedCard(name, { epithet: "トラキアの王子", classId: "knight", elementId: "light", subElementId: "wind", hp: 170, atk: 29, spd: 29, form: "humanoid", species: "feleif", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#f2f2f2", secondary: "#2e7d5b", accent: "#f4c92f", s1: ["ライトソード", 245, "light"], s2: ["王子の剣撃", 205, "wind"], d1: "光の剣で斬る近距離攻撃", d2: "剣で斬る近距離攻撃" });
}
export var FE_MICAIAH_NAMES = ["ミカヤ", "Micaiah"];
export function femicaiahCard(name) {
  return extraFixedCard(name, { epithet: "暁の巫女", classId: "mage", elementId: "light", subElementId: "dark", hp: 162, atk: 28, spd: 26, form: "humanoid", species: "femicaiah", skin: "#ffe0d0", hair: "#e8e4da", primary: "#f2f2f2", secondary: "#26355e", accent: "#f4c92f", s1: ["ミカヤのサーニー", 250, "light"], s2: ["予知の瞳", 195, "dark"], d1: "光魔法を放つ遠距離攻撃", d2: "瞳で読む遠距離攻撃" });
}
export var FE_BLACKKNIGHT_NAMES = ["漆黒の騎士", "Black Knight"];
export function feblackknightCard(name) {
  return extraFixedCard(name, { epithet: "謎の黒騎士", classId: "knight", elementId: "dark", subElementId: "battle", hp: 192, atk: 34, spd: 24, form: "humanoid", species: "feblackknight", skin: "#23232e", hair: "#101010", primary: "#101010", secondary: "#23232e", accent: "#d92b3a", s1: ["エタルド", 270, "dark"], s2: ["月光", 240, "battle"], d1: "魔剣で斬る近距離攻撃", d2: "月光を放つ近距離攻撃" });
}
export var FE_GHARNEF_NAMES = ["ガーネフ", "Gharnef"];
export function fegharnefCard(name) {
  return extraFixedCard(name, { epithet: "暗黒司祭", classId: "mage", elementId: "dark", subElementId: "horror", hp: 170, atk: 29, spd: 24, form: "humanoid", species: "fegharnef", skin: "#c9b8a0", hair: "#3a3f4a", primary: "#23232e", secondary: "#101010", accent: "#b39ddb", s1: ["マフー", 250, "dark"], s2: ["暗黒の呪い", 210, "horror"], d1: "暗黒魔法を放つ遠距離攻撃", d2: "呪いを放つ遠距離攻撃" });
}
export var FE_ZEPHIEL_NAMES = ["ゼフィール", "Zephiel"];
export function fezephielCard(name) {
  return extraFixedCard(name, { epithet: "ベルンの王", classId: "knight", elementId: "battle", subElementId: "dark", hp: 186, atk: 32, spd: 24, form: "humanoid", species: "fezephiel", skin: "#f2c79b", hair: "#e8c85a", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["エッケザックス", 260, "battle"], s2: ["王の回転剣", 220, "dark"], d1: "大剣で斬る近距離攻撃", d2: "回転して斬る近距離攻撃" });
}
export var FE_VERONICA_NAMES = ["ヴェロニカ（FE）", "Veronica (FE)"];
export function feveronicaCard(name) {
  return extraFixedCard(name, { epithet: "エンブラの皇女", classId: "mage", elementId: "dark", subElementId: "faker", hp: 156, atk: 27, spd: 26, form: "humanoid", species: "feveronica", skin: "#ffe0d0", hair: "#e8e4da", primary: "#23232e", secondary: "#8a2a2a", accent: "#b39ddb", s1: ["ヴェロニカの魔道", 240, "dark"], s2: ["契約の縛り", 195, "faker"], d1: "魔道を放つ遠距離攻撃", d2: "縛る遠距離攻撃" });
}
export var FE_ALFONSE_NAMES = ["アルフォンス", "Alfonse"];
export function fealfonseCard(name) {
  return extraFixedCard(name, { epithet: "アスクの王子", classId: "knight", elementId: "light", subElementId: "battle", hp: 174, atk: 30, spd: 28, form: "humanoid", species: "fealfonse", skin: "#ffe0d0", hair: "#e8c85a", primary: "#f2f2f2", secondary: "#26355e", accent: "#f4c92f", s1: ["フォルクヴァング", 250, "light"], s2: ["王子の剣撃", 210, "battle"], d1: "剣で斬る近距離攻撃", d2: "剣で斬る近距離攻撃" });
}
export var FE_SHARENA_NAMES = ["シャロン", "Sharena"];
export function fesharenaCard(name) {
  return extraFixedCard(name, { epithet: "アスクの王女", classId: "knight", elementId: "light", subElementId: "wind", hp: 166, atk: 29, spd: 29, form: "humanoid", species: "fesharena", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2f2f2", secondary: "#2e7d5b", accent: "#f06292", s1: ["フェンサリル", 245, "light"], s2: ["王女の槍撃", 205, "wind"], d1: "槍で突く近距離攻撃", d2: "槍で突く近距離攻撃" });
}
export var FE_ANNA_NAMES = ["アンナ（FE）", "Anna (FE)"];
export function feannaCard(name) {
  return extraFixedCard(name, { epithet: "秘密の行商人", classId: "assassin", elementId: "faker", subElementId: "battle", hp: 164, atk: 28, spd: 30, form: "humanoid", species: "feanna", skin: "#ffe0d0", hair: "#c03a2a", primary: "#f2f2f2", secondary: "#2e7d5b", accent: "#f4c92f", s1: ["アンナの商売剣", 235, "faker"], s2: ["秘密の値引き", 185, "normal"], d1: "剣で斬る近距離攻撃", d2: "値引きで惑わす遠距離攻撃" });
}
export var TH_REIMU_NAMES = ["博麗霊夢", "霊夢", "Reimu Hakurei"];
export function threimuCard(name) {
  return extraFixedCard(name, { epithet: "楽園の素敵な巫女", classId: "mage", elementId: "light", subElementId: "faker", hp: 168, atk: 29, spd: 29, form: "humanoid", species: "threimu", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["夢想封印", 260, "light"], s2: ["博麗の札弾", 100, "light"], d1: "封印の光を放つ遠距離攻撃", d2: "札を広げる全体攻撃" });
}
export var TH_MARISA_NAMES = ["霧雨魔理沙", "魔理沙", "Marisa Kirisame"];
export function thmarisaCard(name) {
  return extraFixedCard(name, { epithet: "普通の魔法使い", classId: "mage", elementId: "thunder", subElementId: "fire", hp: 168, atk: 30, spd: 29, form: "humanoid", species: "thmarisa", skin: "#ffe0d0", hair: "#e8c85a", primary: "#23232e", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["マスタースパーク", 270, "thunder"], s2: ["ミニ八卦炉", 220, "fire"], d1: "極太レーザーを放つ遠距離攻撃", d2: "八卦炉で撃つ遠距離攻撃" });
}
export var TH_SAKUYA_NAMES = ["十六夜咲夜", "咲夜", "Sakuya Izayoi"];
export function thsakuyaCard(name) {
  return extraFixedCard(name, { epithet: "完全で瀟洒な従者", classId: "assassin", elementId: "metal", subElementId: "faker", hp: 170, atk: 30, spd: 32, form: "humanoid", species: "thsakuya", skin: "#ffe0d0", hair: "#c9ced6", primary: "#26355e", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["咲夜のナイフ投げ", 250, "metal"], s2: ["時止めの世界", 215, "faker"], d1: "ナイフを投げる遠距離攻撃", d2: "時を止める遠距離攻撃" });
}
export var TH_REMILIA_NAMES = ["レミリア・スカーレット", "レミリア", "Remilia Scarlet"];
export function thremiliaCard(name) {
  return extraFixedCard(name, { epithet: "永遠に紅い幼き月", classId: "mage", elementId: "dark", subElementId: "horror", hp: 160, atk: 29, spd: 30, form: "humanoid", species: "thremilia", skin: "#ffe0d0", hair: "#b39ddb", primary: "#f2f2f2", secondary: "#d92b3a", accent: "#8a2a2a", s1: ["グングニル", 255, "dark"], s2: ["運命の糸", 205, "horror"], d1: "神槍を放つ遠距離攻撃", d2: "運命を操る遠距離攻撃" });
}
export var TH_FLANDRE_NAMES = ["フランドール・スカーレット", "フラン", "Flandre Scarlet"];
export function thflandreCard(name) {
  return extraFixedCard(name, { epithet: "悪魔の妹", classId: "mage", elementId: "dark", subElementId: "flame", hp: 162, atk: 31, spd: 29, form: "humanoid", species: "thflandre", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2f2f2", secondary: "#d92b3a", accent: "#f4c92f", s1: ["レーヴァテイン", 265, "dark"], s2: ["そして誰もいなくなるか？", 230, "horror"], d1: "炎剣で斬る近距離攻撃", d2: "破壊する遠距離攻撃" });
}
export var TH_PATCHOULI_NAMES = ["パチュリー・ノーレッジ", "パチュリー", "Patchouli Knowledge"];
export function thpatchouliCard(name) {
  return extraFixedCard(name, { epithet: "知識と日陰の少女", classId: "mage", elementId: "earth", subElementId: "water", hp: 160, atk: 28, spd: 24, form: "humanoid", species: "thpatchouli", skin: "#ffe0d0", hair: "#b39ddb", primary: "#5a2a6e", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["パチュリーの五魔法", 250, "earth"], s2: ["図書館の静寂", 195, "faker"], d1: "魔法を放つ遠距離攻撃", d2: "静寂で縛る遠距離攻撃" });
}
export var TH_YOUMU_NAMES = ["魂魄妖夢", "妖夢", "Youmu Konpaku"];
export function thyoumuCard(name) {
  return extraFixedCard(name, { epithet: "庭師の半霊", classId: "assassin", elementId: "battle", subElementId: "light", hp: 164, atk: 30, spd: 31, form: "humanoid", species: "thyoumu", skin: "#ffe0d0", hair: "#c9ced6", primary: "#2e7d5b", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["楼観剣", 255, "battle"], s2: ["白楼剣", 215, "light"], d1: "太刀で斬る近距離攻撃", d2: "短刀で斬る近距離攻撃" });
}
export var TH_YUYUKO_NAMES = ["西行寺幽々子", "幽々子", "Yuyuko Saigyouji"];
export function thyuyukoCard(name) {
  return extraFixedCard(name, { epithet: "華胥の亡霊", classId: "mage", elementId: "horror", subElementId: "lovely", hp: 168, atk: 29, spd: 27, form: "ghost", species: "thyuyuko", skin: "#ffe0d0", hair: "#ffd7ec", primary: "#ffd7ec", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["幽々子の死蝶", 250, "horror"], s2: ["反魂蝶", 210, "dark"], d1: "蝶を放つ遠距離攻撃", d2: "蝶で惑わす遠距離攻撃" });
}
export var TH_YUKARI_NAMES = ["八雲紫", "紫", "Yukari Yakumo"];
export function thyukariCard(name) {
  return extraFixedCard(name, { epithet: "神隠しの主犯", classId: "mage", elementId: "faker", subElementId: "dark", hp: 172, atk: 30, spd: 28, form: "humanoid", species: "thyukari", skin: "#ffe0d0", hair: "#e8c85a", primary: "#5a2a6e", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["紫の境界弾", 255, "faker"], s2: ["スキマアタック", 215, "dark"], d1: "境界を操る遠距離攻撃", d2: "スキマから襲う近距離攻撃" });
}
export var TH_RAN_NAMES = ["八雲藍", "藍", "Ran Yakumo"];
export function thranCard(name) {
  return extraFixedCard(name, { epithet: "紫の式神", classId: "mage", elementId: "thunder", subElementId: "faker", hp: 170, atk: 29, spd: 29, form: "humanoid", species: "thran", skin: "#ffe0d0", hair: "#e8c85a", primary: "#26355e", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["藍の式神弾", 240, "thunder"], s2: ["九尾の連撃", 205, "battle"], d1: "式の弾を放つ遠距離攻撃", d2: "連撃する近距離攻撃" });
}
export var TH_CHEN_NAMES = ["橙", "Chen"];
export function thchenCard(name) {
  return extraFixedCard(name, { epithet: "凶兆の黒猫", classId: "monster", elementId: "earth", subElementId: "lovely", hp: 150, atk: 26, spd: 32, form: "beast", species: "thchen", skin: "#ffe0d0", hair: "#e8862a", primary: "#2e7d5b", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["橙の猫パンチ", 225, "earth"], s2: ["化け猫ダッシュ", 195, "wind"], d1: "パンチする近距離攻撃", d2: "駆け回る近距離攻撃" });
}
export var TH_ALICE_NAMES = ["アリス・マーガトロイド", "アリス（東方）", "Alice Margatroid"];
export function thaliceCard(name) {
  return extraFixedCard(name, { epithet: "七色の人形遣い", classId: "mage", elementId: "faker", subElementId: "light", hp: 168, atk: 29, spd: 28, form: "humanoid", species: "thalice", skin: "#ffe0d0", hair: "#e8c85a", primary: "#26355e", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["アリスの人形爆撃", 100, "faker"], s2: ["上海人形", 210, "light"], d1: "人形を広げる全体攻撃", d2: "人形で攻める遠距離攻撃" });
}
export var TH_CIRNO_NAMES = ["チルノ", "Cirno"];
export function thcirnoCard(name) {
  return extraFixedCard(name, { epithet: "最強の氷精", classId: "mage", elementId: "ice", subElementId: "lovely", hp: 148, atk: 26, spd: 29, form: "humanoid", species: "thcirno", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#7cc7ff", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["チルノのパーフェクトフリーズ", 100, "ice"], s2: ["アイシクルフォール", 205, "ice"], d1: "凍結を広げる全体攻撃", d2: "氷塊を放つ遠距離攻撃" });
}
export var TH_MEILING_NAMES = ["紅美鈴", "美鈴", "Hong Meiling"];
export function thmeilingCard(name) {
  return extraFixedCard(name, { epithet: "華人小娘", classId: "knight", elementId: "battle", subElementId: "earth", hp: 170, atk: 29, spd: 26, form: "humanoid", species: "thmeiling", skin: "#ffe0d0", hair: "#c03a2a", primary: "#2e7d5b", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["美鈴の気功拳", 245, "battle"], s2: ["虹色の太極拳", 210, "earth"], d1: "気功で殴る近距離攻撃", d2: "太極拳で攻める近距離攻撃" });
}
export var TH_KOAKUMA_NAMES = ["小悪魔", "Koakuma"];
export function thkoakumaCard(name) {
  return extraFixedCard(name, { epithet: "図書館の小悪魔", classId: "mage", elementId: "dark", subElementId: "faker", hp: 156, atk: 26, spd: 28, form: "humanoid", species: "thkoakuma", skin: "#ffe0d0", hair: "#c03a2a", primary: "#23232e", secondary: "#f2f2f2", accent: "#b39ddb", s1: ["小悪魔の魔法弾", 220, "dark"], s2: ["本の角アタック", 185, "battle"], d1: "魔法を放つ遠距離攻撃", d2: "本で殴る近距離攻撃" });
}
export var TH_SUIKA_NAMES = ["伊吹萃香", "萃香", "Suika Ibuki"];
export function thsuikaCard(name) {
  return extraFixedCard(name, { epithet: "小さな百鬼夜行", classId: "monster", elementId: "earth", subElementId: "fire", hp: 156, atk: 30, spd: 27, form: "humanoid", species: "thsuika", skin: "#ffe0d0", hair: "#e8862a", primary: "#f2f2f2", secondary: "#26355e", accent: "#f4c92f", s1: ["萃香の鬼の一撃", 255, "earth"], s2: ["密度の操作", 210, "faker"], d1: "鬼の力で殴る近距離攻撃", d2: "密度を操る遠距離攻撃" });
}
export var TH_REISEN_NAMES = ["鈴仙・優曇華院・イナバ", "鈴仙", "Reisen Udongein Inaba"];
export function threisenCard(name) {
  return extraFixedCard(name, { epithet: "狂気の月兎", classId: "mage", elementId: "faker", subElementId: "dark", hp: 168, atk: 29, spd: 29, form: "humanoid", species: "threisen", skin: "#ffe0d0", hair: "#b39ddb", primary: "#23232e", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["鈴仙の狂気の瞳", 245, "faker"], s2: ["指鉄砲", 210, "dark"], d1: "瞳で狂わせる遠距離攻撃", d2: "指で撃つ遠距離攻撃" });
}
export var TH_EIRIN_NAMES = ["八意永琳", "永琳", "Eirin Yagokoro"];
export function theirinCard(name) {
  return extraFixedCard(name, { epithet: "月の頭脳", classId: "mage", elementId: "light", subElementId: "faker", hp: 172, atk: 29, spd: 27, form: "humanoid", species: "theirin", skin: "#ffe0d0", hair: "#c9ced6", primary: "#26355e", secondary: "#f2f2f2", accent: "#b39ddb", s1: ["永琳の銀の矢", 250, "light"], s2: ["天文密葬法", 215, "faker"], d1: "矢を放つ遠距離攻撃", d2: "秘法を放つ遠距離攻撃" });
}
export var TH_KAGUYA_NAMES = ["蓬莱山輝夜", "輝夜", "Kaguya Houraisan"];
export function thkaguyaCard(name) {
  return extraFixedCard(name, { epithet: "永遠の姫", classId: "mage", elementId: "light", subElementId: "dark", hp: 168, atk: 29, spd: 27, form: "humanoid", species: "thkaguya", skin: "#ffe0d0", hair: "#23232e", primary: "#f2f2f2", secondary: "#f06292", accent: "#f4c92f", s1: ["輝夜の五つの難題", 250, "light"], s2: ["永夜の弾幕", 100, "dark"], d1: "難題を放つ遠距離攻撃", d2: "弾幕を広げる全体攻撃" });
}
export var TH_MOKOU_NAMES = ["藤原妹紅", "妹紅", "Fujiwara no Mokou"];
export function thmokouCard(name) {
  return extraFixedCard(name, { epithet: "蓬莱の人の形", classId: "mage", elementId: "flame", subElementId: "fire", hp: 170, atk: 30, spd: 28, form: "humanoid", species: "thmokou", skin: "#ffe0d0", hair: "#e8e4da", primary: "#f2f2f2", secondary: "#d92b3a", accent: "#f4532a", s1: ["妹紅の不死鳥", 260, "flame"], s2: ["蓬莱の再生", 200, "fire"], d1: "不死鳥を放つ遠距離攻撃", d2: "再生しながら攻める遠距離攻撃" });
}
export var TH_AYA_NAMES = ["射命丸文", "文", "Aya Shameimaru"];
export function thayaCard(name) {
  return extraFixedCard(name, { epithet: "伝統の幻想ブン屋", classId: "ranger", elementId: "wind", subElementId: "faker", hp: 168, atk: 29, spd: 33, form: "humanoid", species: "thaya", skin: "#ffe0d0", hair: "#23232e", primary: "#f2f2f2", secondary: "#d92b3a", accent: "#f4c92f", s1: ["文の疾風弾", 240, "wind"], s2: ["スクープ写真", 195, "faker"], d1: "疾風を放つ遠距離攻撃", d2: "写真で暴く遠距離攻撃" });
}
export var TH_SANAE_NAMES = ["東風谷早苗", "早苗", "Sanae Kochiya"];
export function thsanaeCard(name) {
  return extraFixedCard(name, { epithet: "祀られる風の人間", classId: "mage", elementId: "wind", subElementId: "light", hp: 166, atk: 28, spd: 29, form: "humanoid", species: "thsanae", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#f2f2f2", secondary: "#26355e", accent: "#f4c92f", s1: ["早苗の奇跡弾", 245, "wind"], s2: ["モーゼの奇跡", 210, "light"], d1: "奇跡を放つ遠距離攻撃", d2: "奇跡を起こす遠距離攻撃" });
}
export var TH_KANAKO_NAMES = ["八坂神奈子", "神奈子", "Kanako Yasaka"];
export function thkanakoCard(name) {
  return extraFixedCard(name, { epithet: "山坂と湖の権化", classId: "mage", elementId: "earth", subElementId: "wind", hp: 174, atk: 30, spd: 27, form: "humanoid", species: "thkanako", skin: "#ffe0d0", hair: "#5a2a6e", primary: "#8a2a2a", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["神奈子の御柱", 255, "earth"], s2: ["神の威風", 210, "wind"], d1: "御柱で攻める遠距離攻撃", d2: "威風を放つ遠距離攻撃" });
}
export var TH_SUWAKO_NAMES = ["洩矢諏訪子", "諏訪子", "Suwako Moriya"];
export function thsuwakoCard(name) {
  return extraFixedCard(name, { epithet: "土着神の頂点", classId: "mage", elementId: "earth", subElementId: "water", hp: 152, atk: 27, spd: 28, form: "humanoid", species: "thsuwako", skin: "#ffe0d0", hair: "#e8c85a", primary: "#f2f2f2", secondary: "#2e7d5b", accent: "#d92b3a", s1: ["諏訪子の蛙弾", 235, "earth"], s2: ["ミシャグジ様", 205, "water"], d1: "蛙を放つ遠距離攻撃", d2: "祟りを放つ遠距離攻撃" });
}
export var TH_IKU_NAMES = ["永江衣玖", "衣玖", "Iku Nagae"];
export function thikuCard(name) {
  return extraFixedCard(name, { epithet: "緋想天の使い", classId: "mage", elementId: "thunder", subElementId: "wind", hp: 168, atk: 28, spd: 28, form: "humanoid", species: "thiku", skin: "#ffe0d0", hair: "#26355e", primary: "#f2f2f2", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["衣玖の雷弾", 240, "thunder"], s2: ["羽衣の舞", 200, "wind"], d1: "雷を放つ遠距離攻撃", d2: "舞って攻める近距離攻撃" });
}
export var TH_TENSHI_NAMES = ["比那名居天子", "天子", "Tenshi Hinanawi"];
export function thtenshiCard(name) {
  return extraFixedCard(name, { epithet: "有頂天の緋想", classId: "knight", elementId: "earth", subElementId: "flame", hp: 164, atk: 29, spd: 28, form: "humanoid", species: "thtenshi", skin: "#ffe0d0", hair: "#26355e", primary: "#f2f2f2", secondary: "#26355e", accent: "#f06292", s1: ["天子の要石", 250, "earth"], s2: ["緋想の剣", 215, "flame"], d1: "要石で攻める近距離攻撃", d2: "緋想剣で斬る近距離攻撃" });
}
export var TH_KOISHI_NAMES = ["古明地こいし", "こいし", "Koishi Komeiji"];
export function thkoishiCard(name) {
  return extraFixedCard(name, { epithet: "無意識の少女", classId: "mage", elementId: "faker", subElementId: "dark", hp: 158, atk: 28, spd: 30, form: "humanoid", species: "thkoishi", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#f2f2f2", secondary: "#f06292", accent: "#b39ddb", s1: ["こいしの無意識弾", 245, "faker"], s2: ["本能の薔薇", 205, "dark"], d1: "無意識に放つ遠距離攻撃", d2: "薔薇を放つ遠距離攻撃" });
}
export var TH_SATORI_NAMES = ["古明地さとり", "さとり", "Satori Komeiji"];
export function thsatoriCard(name) {
  return extraFixedCard(name, { epithet: "心を読む妖怪", classId: "mage", elementId: "faker", subElementId: "horror", hp: 162, atk: 28, spd: 27, form: "humanoid", species: "thsatori", skin: "#ffe0d0", hair: "#b39ddb", primary: "#f06292", secondary: "#23232e", accent: "#d92b3a", s1: ["さとりの想起", 240, "faker"], s2: ["トラウマ再演", 210, "horror"], d1: "心を読んで放つ遠距離攻撃", d2: "トラウマを映す遠距離攻撃" });
}
export var TH_ORIN_NAMES = ["火焔猫燐", "お燐", "Rin Kaenbyou"];
export function thorinCard(name) {
  return extraFixedCard(name, { epithet: "地獄の車取り", classId: "monster", elementId: "flame", subElementId: "horror", hp: 160, atk: 28, spd: 30, form: "beast", species: "thorin", skin: "#ffe0d0", hair: "#c03a2a", primary: "#23232e", secondary: "#2e7d5b", accent: "#f4532a", s1: ["お燐の猫車", 235, "flame"], s2: ["怨霊運搬", 200, "horror"], d1: "猫車で突っ込む近距離攻撃", d2: "怨霊を運ぶ遠距離攻撃" });
}
export var TH_UTSUHO_NAMES = ["霊烏路空", "お空", "Utsuho Reiuji"];
export function thutsuhoCard(name) {
  return extraFixedCard(name, { epithet: "地獄の太陽", classId: "mage", elementId: "flame", subElementId: "fire", hp: 168, atk: 31, spd: 27, form: "humanoid", species: "thutsuho", skin: "#ffe0d0", hair: "#23232e", primary: "#2e7d5b", secondary: "#f2f2f2", accent: "#f4532a", s1: ["お空の核熱弾", 265, "flame"], s2: ["人工太陽", 105, "fire"], d1: "核熱を放つ遠距離攻撃", d2: "太陽を広げる全体攻撃" });
}
export var TH_NUE_NAMES = ["封獣ぬえ", "ぬえ", "Nue Houjuu"];
export function thnueCard(name) {
  return extraFixedCard(name, { epithet: "正体不明の妖怪", classId: "mage", elementId: "faker", subElementId: "dark", hp: 164, atk: 29, spd: 29, form: "humanoid", species: "thnue", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["ぬえの正体不明弾", 245, "faker"], s2: ["未確認飛行物体", 210, "dark"], d1: "正体不明を放つ遠距離攻撃", d2: "飛行物体を放つ遠距離攻撃" });
}
export var TH_MAMIZOU_NAMES = ["二ッ岩マミゾウ", "マミゾウ", "Mamizou Futatsuiwa"];
export function thmamizouCard(name) {
  return extraFixedCard(name, { epithet: "化け狸の長", classId: "mage", elementId: "faker", subElementId: "earth", hp: 166, atk: 28, spd: 27, form: "humanoid", species: "thmamizou", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#2e7d5b", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["マミゾウの化かし弾", 240, "faker"], s2: ["狸の葉っぱ", 200, "earth"], d1: "化かして放つ遠距離攻撃", d2: "葉っぱを放つ遠距離攻撃" });
}
export var TH_SEIJA_NAMES = ["鬼人正邪", "正邪", "Seija Kijin"];
export function thseijaCard(name) {
  return extraFixedCard(name, { epithet: "天邪鬼の反逆者", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 156, atk: 28, spd: 30, form: "humanoid", species: "thseija", skin: "#ffe0d0", hair: "#23232e", primary: "#f2f2f2", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["正邪の反転弾", 240, "faker"], s2: ["上下反転", 200, "dark"], d1: "反転して放つ遠距離攻撃", d2: "上下を返す遠距離攻撃" });
}
export var TH_JUNKO_NAMES = ["純狐", "Junko"];
