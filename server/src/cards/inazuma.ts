// @ts-nocheck
// イナズマイレブン
// カードデータ（作品別ファイル。旧 generate.ts L7951-L8200）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard, sceneForElement } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- イナズマイレブン -------------------------------------------------------
// Fixed SP cards with generated full-card art in sprite.tsx FULL_CARD_ART.
export const ENDO_NAMES = ["円堂守", "守", "Mamoru Endo", "Endo Mamoru"];
// 円堂守: ゴッドハンド is a power-less counter skill — it fires
// in response regardless of speed and catches a ranged attack,
// nullifying its damage (cooldown 1 turn). マジンザハンド is
// also power-less: it nullifies one ranged attack aimed at
// another ally (cooldown 2 turns). His ability じいちゃんの
// ノート trains his side every round: the skill power of allied
// Inazuma Eleven characters rises by 10 per turn (all of this is
// implemented in battle.tsx).
export function endoCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "雷門のキャプテン",
    classId: "hero",
    elementId: "earth",
    rarity: "sp",
    hp: 170,
    atk: 30,
    intel: 26,
    def: 18,
    spd: 28,
    skill1Name: "ゴッドハンド",
    skill1Power: 0,
    skill1Desc: "反撃技。すばやさに関係なく発動し、遠距離攻撃を受け止めてダメージを無効化する（クールタイム1ターン）",
    skill1Element: "earth",
    skill2Name: "マジンザハンド",
    skill2Power: 0,
    skill2Desc: "他の味方が受ける遠距離攻撃を1度だけ無効化する（クールタイム2ターン）",
    skill2Element: "battle",
    abilityName: "じいちゃんのノート",
    abilityDesc: "定期的に特訓をし、味方のイナズマイレブンキャラの技の威力が1ターンにつき10上がる",
    subElementId: "battle",
    appearance: {
      species: "endo",
      form: "humanoid",
      skin: "#ffe0d0",
      hairStyle: 0,
      hair: "#2a2018",
      primary: "#e8862a",
      secondary: "#ffffff",
      accent: "#e8862a",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: sceneForElement("earth"),
  };
}
export const GOENJI_NAMES = ["豪炎寺修也", "豪炎寺", "Shuya Goenji", "Goenji"];
export function goenjiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎のストライカー", classId: "hero", elementId: "flame", subElementId: "battle", hp: 170, atk: 34, spd: 32, form: "humanoid", species: "goenji", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["ファイアトルネード", 260, "flame"], s2: ["爆熱ストーム", 250, "flame"] });
}
export const KIDO_NAMES = ["鬼道有人", "鬼道", "Yuto Kido", "Kido"];
export function kidoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才ゲームメーカー", classId: "mage", elementId: "faker", subElementId: "battle", hp: 165, atk: 31, spd: 30, form: "humanoid", species: "kido", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["イリュージョンボール", 240, "faker"], s2: ["ツインブースト", 230, "battle"] });
}
export const KAZEMARU_NAMES = ["風丸一郎太", "風丸", "Ichirota Kazemaru", "Kazemaru"];
export function kazemaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "風のディフェンダー", classId: "hero", elementId: "wind", subElementId: "battle", hp: 160, atk: 29, spd: 36, form: "humanoid", species: "kazemaru", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["疾風ダッシュ", 240, "wind"], s2: ["風神の舞", 230, "wind"] });
}
export const SOMEOKA_NAMES = ["染岡竜吾", "染岡", "Ryugo Someoka", "Someoka"];
export function someokaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "情熱のフォワード", classId: "hero", elementId: "flame", subElementId: "battle", hp: 168, atk: 32, spd: 27, form: "humanoid", species: "someoka", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["ドラゴンクラッシュ", 240, "flame"], s2: ["ワイバーンクラッシュ", 250, "dragon"] });
}
export const KABEYAMA_NAMES = ["壁山塀吾郎", "壁山", "Heigoro Kabeyama", "Kabeyama"];
export function kabeyamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鉄壁の巨漢", classId: "hero", elementId: "earth", subElementId: "battle", hp: 185, atk: 31, spd: 18, form: "humanoid", species: "kabeyama", skin: "#ffe0d0", hair: "#2a2018", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["ザ・ウォール", 250, "earth"], s2: ["鉄壁ブロック", 220, "earth"] });
}
export const KURIMATSU_NAMES = ["栗松鉄平", "栗松", "Teppei Kurimatsu", "Kurimatsu"];
export function kurimatsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さなディフェンダー", classId: "hero", elementId: "earth", subElementId: "wind", hp: 150, atk: 26, spd: 30, form: "humanoid", species: "kurimatsu", skin: "#ffe0d0", hair: "#2a2018", primary: "#c89a62", secondary: "#ffffff", accent: "#c89a62", s1: ["ダッシュトレイン", 220, "earth"], s2: ["スピニングカット", 200, "wind"] });
}
export const HANDA_NAMES = ["半田真市", "半田", "Shinichi Handa", "Handa"];
export function handaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雷門のムードメーカー", classId: "hero", elementId: "normal", subElementId: "battle", hp: 158, atk: 27, spd: 28, form: "humanoid", species: "handa", skin: "#ffe0d0", hair: "#2a2018", primary: "#8a5a2a", secondary: "#ffffff", accent: "#8a5a2a", s1: ["ローリングキック", 220, "normal"], s2: ["ムードメーカー", 190, "lovely"] });
}
export const SHORINJI_NAMES = ["少林寺歩", "少林", "Ayumu Shorinji", "Shorinji"];
export function shorinjiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カンフーの使い手", classId: "hero", elementId: "battle", subElementId: "wind", hp: 155, atk: 28, spd: 31, form: "humanoid", species: "shorinji", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["功夫ヘッド", 230, "battle"], s2: ["少林の型", 210, "wind"] });
}
export const DOMON_NAMES = ["土門飛鳥", "土門", "Asuka Domon", "Domon"];
export function domonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "アメリカ帰りのディフェンダー", classId: "hero", elementId: "battle", subElementId: "normal", hp: 162, atk: 28, spd: 27, form: "humanoid", species: "domon", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["キラースライド", 230, "battle"], s2: ["アメリカ仕込み", 210, "normal"] });
}
export const ICHINOSE_NAMES = ["一之瀬一哉", "一之瀬", "Kazuya Ichinose", "Ichinose"];
export function ichinoseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才ミッドフィルダー", classId: "mage", elementId: "light", subElementId: "battle", hp: 160, atk: 29, spd: 29, form: "humanoid", species: "ichinose", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["フレイムダンス", 230, "flame"], s2: ["天才のパス", 210, "light"] });
}
export const MEGANE_NAMES = ["目金欠流", "目金", "Kakeru Megane", "Megane"];
export function meganeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "情報通のフォワード", classId: "hero", elementId: "faker", subElementId: "normal", hp: 155, atk: 25, spd: 26, form: "humanoid", species: "megane", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["メガネクラッシュ", 220, "faker"], s2: ["必殺技命名", 200, "normal"] });
}
export const FUBUKIIE_NAMES = ["吹雪士郎", "士郎", "Shiro Fubuki", "Fubuki Shiro"];
export function fubukiieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雪原のプリンス", classId: "hero", elementId: "ice", subElementId: "battle", hp: 165, atk: 32, spd: 30, form: "humanoid", species: "fubukiie", skin: "#ffe0d0", hair: "#2a2018", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["エターナルブリザード", 260, "ice"], s2: ["ウルフレジェンド", 250, "ice"] });
}
export const ATSUYA_NAMES = ["吹雪アツヤ", "アツヤ", "Atsuya Fubuki", "Fubuki Atsuya"];
export function atsuyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説のベアキラー", classId: "hero", elementId: "ice", subElementId: "flame", hp: 160, atk: 31, spd: 31, form: "humanoid", species: "atsuya", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["ベアキラーシュート", 250, "ice"], s2: ["雪原の牙", 220, "battle"] });
}
export const HIROTO_NAMES = ["基山ヒロト", "ヒロト", "Hiroto Kiyama", "Kiyama"];
export function hirotoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙のストライカー", classId: "hero", elementId: "flame", subElementId: "light", hp: 168, atk: 33, spd: 30, form: "humanoid", species: "hiroto", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["流星ブレード", 260, "flame"], s2: ["天空落とし", 240, "light"] });
}
export const MIDORIKAWA_NAMES = ["緑川リュウジ", "緑川", "Ryuji Midorikawa", "Midorikawa"];
export function midorikawaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エイリアの参謀", classId: "mage", elementId: "wind", subElementId: "faker", hp: 160, atk: 29, spd: 29, form: "humanoid", species: "midorikawa", skin: "#ffe0d0", hair: "#2a2018", primary: "#3ecf5a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["アストロブレイク", 240, "wind"], s2: ["参謀の采配", 210, "faker"] });
}
export const BURN_NAMES = ["南雲晴矢", "南雲", "バーン", "Haruya Nagumo", "Burn"];
export function burnCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "炎のキャプテン", classId: "hero", elementId: "flame", subElementId: "battle", hp: 168, atk: 32, spd: 29, form: "humanoid", species: "burn", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8542a", secondary: "#ffffff", accent: "#e8542a", s1: ["アトミックフレア", 250, "flame"], s2: ["炎の統率", 220, "flame"] });
}
export const GAZELLE_NAMES = ["涼野風介", "涼野", "ガゼル", "Fusuke Suzuno", "Gazelle"];
export function gazelleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "氷の貴公子", classId: "hero", elementId: "ice", subElementId: "wind", hp: 165, atk: 31, spd: 30, form: "humanoid", species: "gazelle", skin: "#ffe0d0", hair: "#2a2018", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["ノーザンインパクト", 250, "ice"], s2: ["氷の貴公子", 220, "ice"] });
}
export const TORAMARU_NAMES = ["宇都宮虎丸", "虎丸", "Toramaru Utsunomiya", "Utsunomiya"];
export function toramaruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "タイガードライブの使い手", classId: "hero", elementId: "battle", subElementId: "flame", hp: 150, atk: 28, spd: 32, form: "humanoid", species: "toramaru", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["タイガードライブ", 240, "battle"], s2: ["タイガーストーム", 250, "flame"] });
}
export const TOBITAKA_NAMES = ["飛鷹征矢", "飛鷹", "Seiya Tobitaka", "Tobitaka"];
export function tobitakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "不良のディフェンダー", classId: "hero", elementId: "dark", subElementId: "battle", hp: 170, atk: 30, spd: 27, form: "humanoid", species: "tobitaka", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["真空魔", 240, "dark"], s2: ["不良の意地", 210, "battle"] });
}
export const SAKUMA_NAMES = ["佐久間次郎", "佐久間", "Jiro Sakuma", "Sakuma"];
export function sakumaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "帝国学園の参謀", classId: "mage", elementId: "faker", subElementId: "battle", hp: 163, atk: 29, spd: 28, form: "humanoid", species: "sakuma", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["皇帝ペンギン2号", 240, "faker"], s2: ["帝国の采配", 210, "battle"] });
}
export const GENDA_NAMES = ["源田幸次郎", "源田", "Kojiro Genda", "Genda"];
export function gendaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強のゴールキーパー", classId: "hero", elementId: "earth", subElementId: "battle", hp: 180, atk: 32, spd: 22, form: "humanoid", species: "genda", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["パワーシールド", 250, "earth"], s2: ["帝国の鉄壁", 230, "earth"] });
}
export const FUDO_NAMES = ["不動明王", "不動", "Akio Fudo", "Fudo"];
export function fudoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "反逆のプレイメーカー", classId: "mage", elementId: "dark", subElementId: "battle", hp: 166, atk: 30, spd: 29, form: "humanoid", species: "fudo", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["キラーフィールズ", 240, "dark"], s2: ["反逆のパス", 220, "battle"] });
}
export const APHRODI_NAMES = ["亜風炉照美", "アフロディ", "Terumi Afuro", "Aphrodi"];
export function aphrodiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神のアクア", classId: "mage", elementId: "light", subElementId: "wind", hp: 168, atk: 31, spd: 28, form: "humanoid", species: "aphrodi", skin: "#ffe0d0", hair: "#2a2018", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["ゴッドノウズ", 250, "light"], s2: ["ヘブンズタイム", 240, "light"] });
}
export const TSUNAMIIE_NAMES = ["綱海条介", "綱海", "Josuke Tsunami", "Tsunami"];
export function tsunamiieCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "波乗りのディフェンダー", classId: "hero", elementId: "water", subElementId: "battle", hp: 172, atk: 30, spd: 26, form: "humanoid", species: "tsunamiie", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["ツナミブースト", 240, "water"], s2: ["波乗りブロック", 220, "water"] });
}
export const TACHIMUKAI_NAMES = ["立向居勇気", "立向居", "Yuki Tachimukai", "Tachimukai"];
export function tachimukaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ムゲン・ザ・ハンドの継承者", classId: "hero", elementId: "earth", subElementId: "light", hp: 165, atk: 29, spd: 27, form: "humanoid", species: "tachimukai", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["ムゲン・ザ・ハンド", 250, "earth"], s2: ["正義のセーブ", 220, "light"] });
}
export const DESARM_NAMES = ["砂木沼治", "砂木沼", "Har治", "Osamu Saginuma", "Desarm"];
export function desarmCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "砂漠のエイリアン", classId: "hero", elementId: "earth", subElementId: "dark", hp: 175, atk: 32, spd: 26, form: "humanoid", species: "desarm", skin: "#ffe0d0", hair: "#2a2018", primary: "#c89a62", secondary: "#ffffff", accent: "#c89a62", s1: ["ドリルスマッシャー", 250, "earth"], s2: ["砂漠の支配者", 220, "dark"] });
}
export const KAGEYAMA_NAMES = ["影山零治", "零治", "Reiji Kageyama", "Kageyama"];
export function kageyamaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影の総帥", classId: "mage", elementId: "dark", subElementId: "faker", hp: 175, atk: 30, spd: 24, form: "humanoid", species: "kageyama", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["影の采配", 250, "dark"], s2: ["皇帝ペンギン1号", 240, "dark"] });
}
export const DAISUKE_NAMES = ["円堂大介", "大介", "Daisuke Endo", "Endo Daisuke"];
export function daisukeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説のゴールキーパー", classId: "hero", elementId: "earth", subElementId: "light", hp: 180, atk: 33, spd: 25, form: "humanoid", species: "daisuke", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["ゴッドハンドの伝説", 260, "earth"], s2: ["伝説のノート", 220, "light"] });
}
export const TENMA_NAMES = ["松風天馬", "まつかぜてんま", "まつかぜ天馬", "天馬", "Tenma Matsukaze", "Matsukaze"];
export function tenmaCard(name: string): GeneratedCard {
  // 松風天馬 (fixed SP, player spec 2026-12-11): HP996 /
  // こうげき38 / すばやさ48, ウィンド alone. なんとかなるさ！
  // and the そよかぜステップ すくみ rider live in battle.tsx.
  return extraFixedCard(name, { epithet: "風を巻き起こすサッカー少年", classId: "hero", elementId: "wind", subElementId: null, hp: 996, atk: 38, spd: 48, form: "humanoid", species: "tenma", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#f4b92f", secondary: "#1d4e9e", accent: "#38bdf8", s1: ["そよかぜステップ", 180, "wind"], d1: "風のような身のこなしで相手を抜き去る。30%の確率で相手をすくみ状態にする。", s2: ["嵐・竜巻・ハリケーン", 280, "wind"], d2: "巨大な竜巻を巻き起こし、ボールとともに相手ゴールへ叩き込む。", ab: ["なんとかなるさ！", "自分のHPが半分以下になったとき、すばやさが1段階アップする。また、すばやさが2段階以上アップしていると、こうげきが1段階アップする。"] });
}
export const SHINDO_NAMES = ["神童拓人", "神童", "Takuto Shindo", "Shindo"];
export function shindoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神の指揮者", classId: "mage", elementId: "light", subElementId: "battle", hp: 165, atk: 31, spd: 29, form: "humanoid", species: "shindo", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["神のタクト", 250, "light"], s2: ["ハーモニクス", 230, "light"] });
}
export const TSURUGI_NAMES = ["剣城京介", "剣城", "Kyosuke Tsurugi", "Tsurugi"];
export function tsurugiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "孤高のストライカー", classId: "swordsman", elementId: "dark", subElementId: "battle", hp: 168, atk: 33, spd: 30, form: "humanoid", species: "tsurugi", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["デスソード", 260, "dark"], s2: ["ロストエンジェル", 240, "dark"] });
}
export const NISHIZONO_NAMES = ["西園信助", "信助", "Shinsuke Nishizono", "Nishizono"];
export function nishizonoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さなゴールキーパー", classId: "hero", elementId: "earth", subElementId: "lovely", hp: 145, atk: 26, spd: 32, form: "humanoid", species: "nishizono", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["三国タイチ直伝", 230, "earth"], s2: ["小さな巨人", 210, "lovely"] });
}
export const KURAMA_NAMES = ["倉間典人", "倉間", "Norito Kurama", "Kurama"];
export function kuramaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "毒舌フォワード", classId: "hero", elementId: "wind", subElementId: "battle", hp: 158, atk: 28, spd: 30, form: "humanoid", species: "kurama", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["サイドワインダー", 230, "wind"], s2: ["毒舌アタック", 200, "faker"] });
}
export const HAMANO_NAMES = ["浜野海士", "浜野", "Kaiji Hamano", "Hamano"];
export function hamanoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海のミッドフィルダー", classId: "hero", elementId: "water", subElementId: "wind", hp: 162, atk: 27, spd: 28, form: "humanoid", species: "hamano", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["波乗りのパス", 220, "water"], s2: ["海士のドリブル", 210, "wind"] });
}
export const KARIYA_NAMES = ["狩屋マサキ", "狩屋", "Masaki Kariya", "Kariya"];
export function kariyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小悪魔ディフェンダー", classId: "assassin", elementId: "faker", subElementId: "battle", hp: 155, atk: 27, spd: 31, form: "humanoid", species: "kariya", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["ハンターズネット", 230, "faker"], s2: ["小悪魔スマイル", 200, "dark"] });
}
export const SANGOKU_NAMES = ["三国太一", "三国", "Taichi Sangoku", "Sangoku"];
export function sangokuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雷門の副キャプテン", classId: "hero", elementId: "earth", subElementId: "battle", hp: 175, atk: 31, spd: 24, form: "humanoid", species: "sangoku", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["武蔵の剣", 240, "earth"], s2: ["副将の鉄壁", 230, "earth"] });
}
export const KIRINO_NAMES = ["霧野蘭丸", "霧野", "Ranmaru Kirino", "Kirino"];
export function kirinoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美しきディフェンダー", classId: "hero", elementId: "wind", subElementId: "lovely", hp: 163, atk: 28, spd: 30, form: "humanoid", species: "kirino", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["ザ・ミスト", 230, "wind"], s2: ["美しき守備", 210, "wind"] });
}
export const FEI_NAMES = ["フェイ・ルーン", "フェイ", "Fei Rune", "Fei"];
export function feiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "時をかける少年", classId: "mage", elementId: "faker", subElementId: "light", hp: 155, atk: 28, spd: 31, form: "humanoid", species: "fei", skin: "#ffe0d0", hair: "#2a2018", primary: "#3ecf5a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["バウンサーラビット", 240, "faker"], s2: ["時空のドリブル", 220, "light"] });
}
export const HAKURYU_NAMES = ["白竜", "Hakuryu"];
export function hakuryuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "白き竜のストライカー", classId: "hero", elementId: "light", subElementId: "dragon", hp: 170, atk: 33, spd: 30, form: "humanoid", species: "hakuryu", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["ホワイトハリケーン", 260, "light"], s2: ["白竜の咆哮", 100, "dragon"] });
}
export const AMEMIYA_NAMES = ["雨宮太陽", "太陽", "Taiyo Amemiya", "Amemiya"];
export function amemiyaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "太陽のストライカー", classId: "hero", elementId: "flame", subElementId: "light", hp: 165, atk: 31, spd: 29, form: "humanoid", species: "amemiya", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["サンシャイン・フォース", 250, "flame"], s2: ["太陽の笑顔", 210, "light"] });
}
export const IBUKI_NAMES = ["井吹宗正", "井吹", "Munemasa Ibuki", "Ibuki"];
export function ibukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バスケ出身キーパー", classId: "hero", elementId: "earth", subElementId: "battle", hp: 172, atk: 30, spd: 26, form: "humanoid", species: "ibuki", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["ワイルドダンク", 240, "battle"], s2: ["巨漢のセーブ", 220, "earth"] });
}
export const NANOBANA_NAMES = ["菜花黄名子", "黄名子", "Kinako Nanobana", "Nanobana"];
export function nanobanaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元気なディフェンダー", classId: "hero", elementId: "lovely", subElementId: "wind", hp: 150, atk: 26, spd: 30, form: "humanoid", species: "nanobana", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["もちもち鬼ごっこ", 220, "lovely"], s2: ["元気ダッシュ", 210, "wind"] });
}
export const MATATAGI_NAMES = ["瞬木隼人", "瞬木", "Hayato Matatagi", "Matatagi"];
export function matatagiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最速のフォワード", classId: "hero", elementId: "wind", subElementId: "dark", hp: 160, atk: 29, spd: 35, form: "humanoid", species: "matatagi", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["パークアール", 240, "wind"], s2: ["最速の影", 220, "dark"] });
}
export const MANABE_NAMES = ["真名部陣一郎", "真名部", "Jinichiro Manabe", "Manabe"];
export function manabeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "計算のディフェンダー", classId: "mage", elementId: "faker", subElementId: "earth", hp: 158, atk: 27, spd: 27, form: "humanoid", species: "manabe", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["計算サッカー", 230, "faker"], s2: ["データブロック", 210, "earth"] });
}
export const TETSUKADO_NAMES = ["鉄角真", "鉄角", "Shin Tetsukado", "Tetsukado"];
export function tetsukadoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "柔道ディフェンダー", classId: "hero", elementId: "earth", subElementId: "battle", hp: 178, atk: 31, spd: 20, form: "humanoid", species: "tetsukado", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["柔道投げ", 240, "earth"], s2: ["鉄の体", 220, "earth"] });
}
export const MINAHO_NAMES = ["皆帆和人", "皆帆", "Kazuto Minaho", "Minaho"];
export function minahoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "観察のミッドフィルダー", classId: "mage", elementId: "faker", subElementId: "wind", hp: 160, atk: 28, spd: 29, form: "humanoid", species: "minaho", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["観察眼", 230, "faker"], s2: ["皆帆のパス", 210, "wind"] });
}
export const YUKIMURA_NAMES = ["雪村豹牙", "雪村", "Hyoga Yukimura", "Yukimura"];
export function yukimuraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "雪豹のストライカー", classId: "hero", elementId: "ice", subElementId: "battle", hp: 168, atk: 32, spd: 31, form: "humanoid", species: "yukimura", skin: "#ffe0d0", hair: "#2a2018", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["パンサー・ブリザード", 250, "ice"], s2: ["雪豹の牙", 230, "ice"] });
}
export const KUSAKA_NAMES = ["九坂隆二", "九坂", "Ryuji Kusaka", "Kusaka"];
export function kusakaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "荒くれミッドフィルダー", classId: "hero", elementId: "battle", subElementId: "dark", hp: 172, atk: 31, spd: 26, form: "humanoid", species: "kusaka", skin: "#ffe0d0", hair: "#2a2018", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["荒くれタックル", 240, "battle"], s2: ["不良の根性", 220, "dark"] });
}
export const KANON_NAMES = ["円堂カノン", "カノン", "Kanon Endo", "Kanon"];
export function kanonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未来の子孫", classId: "hero", elementId: "earth", subElementId: "light", hp: 158, atk: 28, spd: 29, form: "humanoid", species: "kanon", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["ゴッドハンド", 240, "earth"], s2: ["未来のキック", 220, "light"] });
}
