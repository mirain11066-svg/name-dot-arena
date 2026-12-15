// @ts-nocheck
// ハンターハンター
// カードデータ（作品別ファイル。旧 generate.ts L26238-L26733）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard, sceneForElement } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ハンターハンター ---------------------------------------------------------
// Fixed SP cards (149 here; with the existing ゴン the series
// totals 150) with generated full-card art in FULL_CARD_ART.
export const KILLUA_NAMES = ["キルア・ゾルディック", "キルア", "Killua Zoldyck", "Killua"];
export function killuaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元暗殺者", classId: "hero", elementId: "thunder", subElementId: "battle", hp: 160, atk: 31, spd: 38, form: "humanoid", species: "killua", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["神速", 280, "thunder"], s2: ["雷掌", 260, "thunder"] });
}
export const KURAPICA_NAMES = ["クラピカ", "Kurapika"];
// クラピカ: エンペラータイム is power 300, usable against
// any enemy. ジャッジメントチェーン is power 200.
export function kurapicaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "緋の眼の復讐者",
    classId: "hero",
    elementId: "brave",
    rarity: "sp",
    hp: 168,
    atk: 30,
    intel: 26,
    def: 18,
    spd: 32,
    skill1Name: "エンペラータイム",
    skill1Power: 300,
    skill1Desc: "制約と誓約の下、念を全開放して敵を制圧する。ダークネスの敵にのみ使える。",
    skill1Element: "faker",
    skill2Name: "ジャッジメントチェーン",
    skill2Power: 200,
    skill2Desc: null,
    skill2Element: "battle",
    abilityName: null,
    abilityDesc: null,
    subElementId: "faker",
    appearance: {
      species: "kurapica",
      form: "humanoid",
      skin: "#ffe0d0",
      hairStyle: 0,
      hair: "#f6e3c0",
      primary: "#2a4d9b",
      secondary: "#ffffff",
      accent: "#2a4d9b",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: sceneForElement("brave"),
  };
}
export const LEORIO_NAMES = ["レオリオ・パラディナイト", "レオリオ", "Leorio"];
export function leorioCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "医者志望", classId: "hero", elementId: "battle", subElementId: "normal", hp: 185, atk: 28, spd: 26, form: "humanoid", species: "leorio", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["遠隔パンチ", 250, "battle"], s2: ["念の聴診", 230, "normal"] });
}
export const HISOKA_NAMES = ["ヒソカ・モロウ", "ヒソカ", "Hisoka"];
// ヒソカ: HP 165. バンジーガム is a counter stance (battle.tsx
// sets it before anyone acts): it has no range of its own —
// whenever an enemy's attack lands on him that round, close or
// ranged, the gum snaps back and deals damage to the attacker.
// トランプアサルト is power 100, ranged, all-target (game.ts
// carries both marks). His ability ドッキリテクスチャー wraps
// the first enemy who lands a hit on him in illusion for 2
// turns, once per battle.
export function hisokaCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "奇術師",
    classId: "monster",
    elementId: "faker",
    rarity: "sp",
    hp: 165,
    atk: 34,
    intel: 30,
    def: 18,
    spd: 33,
    skill1Name: "バンジーガム",
    skill1Power: 270,
    skill1Desc: "ゴムとオーラの性質を持つ念をまとう構え。攻撃を受けると、近・遠を問わずその敵に反撃ダメージを与える",
    skill1Element: "faker",
    skill2Name: "トランプアサルト",
    skill2Power: 100,
    skill2Desc: "念を込めたトランプを敵全体へ投げつける",
    skill2Element: "faker",
    abilityName: "ドッキリテクスチャー",
    abilityDesc: "攻撃してきた敵を1度だけ2ターンの間、幻状態にする",
    subElementId: "dark",
    appearance: {
      species: "hisoka",
      form: "humanoid",
      skin: "#ffe0d0",
      hairStyle: 0,
      hair: "#c03a2a",
      primary: "#ffffff",
      secondary: "#ffffff",
      accent: "#ffffff",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: sceneForElement("faker"),
  };
}
export const ILLUMI_NAMES = ["イルミ・ゾルディック", "イルミ", "Illumi"];
export function illumiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "暗殺者", classId: "monster", elementId: "dark", subElementId: "horror", hp: 182, atk: 33, spd: 31, form: "humanoid", species: "illumi", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["針", 270, "dark"], s2: ["針人間", 260, "horror"] });
}
export const CHROLLO_NAMES = ["クロロ・ルシルフル", "クロロ", "Chrollo"];
export function chrolloCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幻影旅団団長", classId: "monster", elementId: "dark", subElementId: "faker", hp: 178, atk: 34, spd: 30, form: "humanoid", species: "chrollo", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["スキルハンター", 280, "faker"], s2: ["本の栞", 270, "faker"] });
}
export const FEITAN_NAMES = ["フェイタン・ポートオ", "フェイタン", "Feitan"];
export function feitanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旅団員", classId: "monster", elementId: "dark", subElementId: "flame", hp: 160, atk: 31, spd: 34, form: "humanoid", species: "feitan", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ペインパッカー", 280, "flame"], s2: ["傘剣", 250, "battle"] });
}
export const MACHI_NAMES = ["マチ・コマチネ", "マチ", "Machi"];
export function machiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "念糸の使い手", classId: "hero", elementId: "faker", subElementId: "battle", hp: 150, atk: 28, spd: 30, form: "humanoid", species: "machi", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["念糸", 240, "battle"], s2: ["糸の縫合", 220, "faker"], d1: "念糸を操り、敵を絡め取って斬りつける。", d2: "念糸で味方1人の傷を縫い合わせ、HPを回復する。" });
}
export const SHALNARK_NAMES = ["シャルナーク", "Shalnark"];
export function shalnarkCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旅団員", classId: "hero", elementId: "faker", subElementId: "thunder", hp: 175, atk: 27, spd: 29, form: "humanoid", species: "shalnark", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["ブラックボイス", 260, "faker"], s2: ["オートパイロット", 250, "thunder"] });
}
export const PHINKS_NAMES = ["フィンクス・マグカブ", "フィンクス", "Phinks"];
export function phinksCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旅団員", classId: "hero", elementId: "battle", subElementId: "wind", hp: 182, atk: 33, spd: 28, form: "humanoid", species: "phinks", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["リッパーサイクロトロン", 280, "battle"], s2: ["回転パンチ", 260, "battle"] });
}
export const FRANKLIN_NAMES = ["フランクリン・ボルドー", "フランクリン", "Franklin"];
export function franklinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旅団員", classId: "monster", elementId: "metal", subElementId: "battle", hp: 190, atk: 32, spd: 24, form: "humanoid", species: "franklin", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["ダブルマシンガン", 270, "metal"], s2: ["念弾連射", 260, "metal"] });
}
export const SHIZUKU_NAMES = ["シズク・ムラサキ", "しずく・むらさき", "シズク", "Shizuku", "Shizuku Murasaki"];
// シズク・ムラサキ (user spec, 2026-12-09): SP, epithet
// 幻影旅団No.8, フェイカー/バトル, HP 316 (pinned in
// remapHpForBalance), こうげき 28, すばやさ 27. Her
// ability デメちゃん sucks up and cures an ally's poison
// or burn the moment it lands — once per battle — and
// raises her own こうげき a stage (battle.tsx's
// tryDemeAbsorb). デメちゃん吸引 （遠・単・フェイカー,
// 150) vacuums away every こうげき rise on the foe
// (battle.tsx's shizukuOnHit; the 遠 mark rides
// RANGED_SKILL_NAMES in game.ts). デメちゃんフルスイング
// （近・単・バトル, 170) can confuse at 30%
// (STATUS_ON_HIT in battle.tsx).
export function shizukuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "幻影旅団No.8", classId: "hero", elementId: "faker", subElementId: "battle", hp: 316, atk: 28, spd: 27, form: "humanoid", species: "shizuku", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["デメちゃん吸引", 150, "faker"], d1: "デメちゃんが敵1体を遠くから吸い寄せ、相手のこうげきアップの効果をすべて吸い込んで消す。", s2: ["デメちゃんフルスイング", 170, "battle"], d2: "デメちゃんを大きく振り回して敵1体を殴る近距離攻撃。30%で相手を混乱状態にする。", ab: ["デメちゃん", "味方のカードが毒や火傷になったとき、その状態異常を吸い込んで治す（1回だけ）。そしてこのカードのこうげきが1段階アップする。"] });
}
export const PAKUNODA_NAMES = ["パクノダ", "Pakunoda"];
export function pakunodaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旅団員", classId: "hero", elementId: "faker", subElementId: "dark", hp: 172, atk: 27, spd: 28, form: "humanoid", species: "pakunoda", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["メモリーボム", 260, "faker"], s2: ["記憶読み", 250, "faker"] });
}
export const UVOGIN_NAMES = ["ウボォーギン", "ウボォー", "Uvogin"];
export function uvoginCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旅団員", classId: "monster", elementId: "battle", subElementId: "earth", hp: 195, atk: 36, spd: 24, form: "humanoid", species: "uvogin", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["超破壊拳", 290, "battle"], s2: ["ビッグバンインパクト", 280, "battle"] });
}
export const NOBUNAGA_HXH_NAMES = ["ノブナガ・ハザマ", "ノブナガ"];
export function nobunagaHxhCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旅団員", classId: "swordsman", elementId: "battle", subElementId: "wind", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "nobunagahxh", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["居合", 210, "battle"], s2: ["円", 0, "battle"], d1: "円で捉えた敵を、居合の一閃で斬り抜ける。", d2: "円を広げて敵の位置をサーチする。このターン、1/2の確率で受ける攻撃をすべて防ぐ。" });
}
export const BONOLENOV_NAMES = ["ボノレノフ・ンドンゴ", "ボノレノフ", "Bonolenov"];
export function bonolenovCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旅団員", classId: "monster", elementId: "wind", subElementId: "battle", hp: 178, atk: 29, spd: 28, form: "humanoid", species: "bonolenov", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["バト＝レ・カンタービレ", 260, "wind"], s2: ["戦闘演武曲", 250, "wind"] });
}
export const KORTOPI_NAMES = ["コルトピ", "Kortopi"];
export function kortopiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "旅団員", classId: "hero", elementId: "faker", subElementId: "normal", hp: 150, atk: 22, spd: 26, form: "humanoid", species: "kortopi", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["ギャラリーフェイク", 250, "faker"], s2: ["複製", 230, "faker"] });
}
export const MERUEM_NAMES = ["メルエム", "Meruem"];
export function meruemCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キメラアントの王", classId: "monster", elementId: "dark", subElementId: "battle", hp: 188, atk: 38, spd: 34, form: "humanoid", species: "meruem", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["王の拳", 290, "battle"], s2: ["念を喰らう", 280, "dark"] });
}
export const PITOU_NAMES = ["ネフェルピトー", "ピトー", "Neferpitou", "Pitou"];
export function pitouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王直属護衛軍", classId: "monster", elementId: "faker", subElementId: "battle", hp: 172, atk: 35, spd: 36, form: "humanoid", species: "pitou", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["黒子舞想", 280, "battle"], s2: ["玩具修理者", 260, "faker"] });
}
export const POUF_NAMES = ["シャウアプフ", "プフ", "Shaiapouf", "Pouf"];
export function poufCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王直属護衛軍", classId: "monster", elementId: "faker", subElementId: "wind", hp: 178, atk: 32, spd: 32, form: "humanoid", species: "pouf", skin: "#ffe0d0", hair: "#b39ddb", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["鱗粉乃愛泉", 270, "faker"], s2: ["分身", 250, "faker"] });
}
export const YOUPI_NAMES = ["モントゥトゥユピー", "ユピー", "Menthuthuyoupi", "Youpi"];
export function youpiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "王直属護衛軍", classId: "monster", elementId: "battle", subElementId: "flame", hp: 195, atk: 37, spd: 26, form: "humanoid", species: "youpi", skin: "#ffe0d0", hair: "#8a2a2a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["怒りの爆発", 290, "flame"], s2: ["変形", 270, "battle"] });
}
export const KOMUGI_NAMES = ["コムギ", "Komugi"];
export function komugiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "軍儀世界王者", classId: "hero", elementId: "normal", subElementId: "light", hp: 150, atk: 18, spd: 24, form: "humanoid", species: "komugi", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["軍儀", 240, "normal"], s2: ["王の心を動かす", 230, "light"] });
}
export const NETERO_NAMES = ["アイザック・ネテロ", "ネテロ", "Netero"];
export function neteroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハンター協会会長", classId: "hero", elementId: "brave", subElementId: "light", hp: 175, atk: 36, spd: 33, form: "humanoid", species: "netero", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["百式観音", 290, "light"], s2: ["零の掌", 280, "light"] });
}
export const BISCUIT_NAMES = ["ビスケット・クルーガー", "ビスケ", "Biscuit Krueger", "Bisky"];
export function biscuitCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "二ツ星ハンター", classId: "hero", elementId: "battle", subElementId: "lovely", hp: 160, atk: 33, spd: 30, form: "humanoid", species: "biscuit", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["魔法美容師", 250, "lovely"], s2: ["本気パンチ", 280, "battle"] });
}
export const WING_NAMES = ["ウイング", "Wing"];
export function wingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心源流師範代", classId: "hero", elementId: "battle", subElementId: "wind", hp: 172, atk: 27, spd: 27, form: "humanoid", species: "wing", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["念の指導", 240, "battle"], s2: ["発", 250, "battle"] });
}
export const ZUSHI_NAMES = ["ズシ", "Zushi"];
export function zushiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "弟子", classId: "hero", elementId: "battle", subElementId: "normal", hp: 150, atk: 23, spd: 27, form: "humanoid", species: "zushi", skin: "#ffe0d0", hair: "#1a1a22", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["心源流拳法", 240, "battle"], s2: ["練", 230, "battle"] });
}
export const GING_NAMES = ["ジン・フリクス", "Ging Freecss", "Ging"];
export function gingCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゴンの父", classId: "hero", elementId: "brave", subElementId: "faker", hp: 180, atk: 34, spd: 32, form: "humanoid", species: "ging", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["念能力コピー", 280, "faker"], s2: ["放出系の一撃", 270, "battle"] });
}
export const KITE_NAMES = ["カイト", "Kite"];
export function kiteCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一ツ星ハンター", classId: "hero", elementId: "battle", subElementId: "faker", hp: 190, atk: 31, spd: 29, form: "humanoid", species: "kite", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#2a4d5e", secondary: "#ffffff", accent: "#2a4d5e", s1: ["気狂いピエロ", 270, "faker"], s2: ["サイレントワルツ", 280, "battle"] });
}
export const KNOV_NAMES = ["ノヴ", "Knov"];
export function knovCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハンター", classId: "hero", elementId: "dark", subElementId: "faker", hp: 178, atk: 29, spd: 28, form: "humanoid", species: "knov", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["四次元マンション", 260, "dark"], s2: ["窓", 250, "faker"] });
}
export const MORAU_NAMES = ["モラウ・マッカーナーシ", "モラウ", "Morel"];
export function morauCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "一ツ星ハンター", classId: "hero", elementId: "wind", subElementId: "faker", hp: 182, atk: 30, spd: 27, form: "humanoid", species: "morau", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["紫煙機兵隊", 270, "wind"], s2: ["ディープパープル", 260, "faker"] });
}
export const KNUCKLE_NAMES = ["ナックル・バイン", "ナックル", "Knuckle"];
export function knuckleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハンター", classId: "hero", elementId: "battle", subElementId: "faker", hp: 178, atk: 31, spd: 29, form: "humanoid", species: "knuckle", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["天上不知唯我独損", 270, "faker"], s2: ["破産宣告", 260, "faker"] });
}
export const SHOOT_NAMES = ["シュート・マクマホン", "シュート", "Shoot"];
export function shootCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハンター", classId: "hero", elementId: "faker", subElementId: "battle", hp: 175, atk: 28, spd: 31, form: "humanoid", species: "shoot", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["ホテル・ラフレシア", 270, "faker"], s2: ["浮遊手", 250, "battle"] });
}
export const PALM_NAMES = ["パーム・シベリア", "パーム", "Palm"];
export function palmCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハンター", classId: "mage", elementId: "dark", subElementId: "horror", hp: 168, atk: 29, spd: 28, form: "humanoid", species: "palm", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["暗黒の鬼婦神", 270, "dark"], s2: ["千里眼", 250, "faker"] });
}
export const IKALGO_NAMES = ["イカルゴ", "Ikalgo"];
export function ikalgoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キメラアント", classId: "monster", elementId: "water", subElementId: "metal", hp: 140, atk: 25, spd: 29, form: "beast", species: "ikalgo", skin: "#ffe0d0", hair: "#e8862a", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["フリントロック", 250, "metal"], s2: ["死体乗り移り", 260, "dark"] });
}
export const MELEORON_NAMES = ["メレオロン", "Meleoron"];
export function meleoronCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キメラアント", classId: "monster", elementId: "faker", subElementId: "wind", hp: 170, atk: 24, spd: 30, form: "humanoid", species: "meleoron", skin: "#ffe0d0", hair: "#7ed07e", primary: "#7ed07e", secondary: "#ffffff", accent: "#7ed07e", s1: ["神の不在証明", 270, "faker"], s2: ["神の共犯者", 260, "faker"] });
}
export const WELFIN_NAMES = ["ウェルフィン", "Welfin"];
export function welfinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キメラアント", classId: "monster", elementId: "metal", subElementId: "dark", hp: 175, atk: 28, spd: 29, form: "humanoid", species: "welfin", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["ミサイルマン", 260, "metal"], s2: ["嘘発見", 250, "faker"] });
}
export const COLT_NAMES = ["コルト", "Colt"];
export function coltCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キメラアント", classId: "monster", elementId: "wind", subElementId: "battle", hp: 175, atk: 29, spd: 30, form: "humanoid", species: "colt", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["忠誠の翼", 250, "wind"], s2: ["護衛", 240, "battle"] });
}
export const ZAZAN_NAMES = ["ザザン", "Zazan"];
export function zazanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キメラアント師団長", classId: "monster", elementId: "dark", subElementId: "faker", hp: 168, atk: 30, spd: 30, form: "humanoid", species: "zazan", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["女王の息吹", 260, "dark"], s2: ["変身", 270, "battle"] });
}
export const LEOL_NAMES = ["レオル", "Leol"];
export function leolCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キメラアント師団長", classId: "monster", elementId: "water", subElementId: "faker", hp: 180, atk: 30, spd: 27, form: "humanoid", species: "leol", skin: "#ffe0d0", hair: "#e8c85a", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["レンタルポッド", 270, "faker"], s2: ["大波", 260, "water"] });
}
export const CHEETU_NAMES = ["ヂートゥ", "Cheetu"];
export function cheetuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キメラアント師団長", classId: "monster", elementId: "wind", subElementId: "battle", hp: 175, atk: 29, spd: 38, form: "humanoid", species: "cheetu", skin: "#ffe0d0", hair: "#e8c85a", primary: "#e8c85a", secondary: "#ffffff", accent: "#e8c85a", s1: ["神速", 270, "wind"], s2: ["結界", 250, "faker"] });
}
export const QUEEN_NAMES = ["女王アント", "女王", "Ant Queen"];
export function queenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キメラアント女王", classId: "monster", elementId: "dark", subElementId: "normal", hp: 200, atk: 28, spd: 16, form: "beast", species: "antqueen", skin: "#ffe0d0", hair: "#8a6a4a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["摂食交配", 250, "dark"], s2: ["産卵", 240, "normal"] });
}
export const SILVA_NAMES = ["シルバ・ゾルディック", "シルバ", "Silva Zoldyck", "Silva"];
export function silvaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾルディック家当主", classId: "hero", elementId: "battle", subElementId: "dark", hp: 195, atk: 36, spd: 30, form: "humanoid", species: "silva", skin: "#ffe0d0", hair: "#e8ecf2", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["念弾", 280, "battle"], s2: ["暗殺", 270, "dark"] });
}
export const ZENO_HXH_NAMES = ["ゼノ・ゾルディック", "ゼノ", "Zeno Zoldyck"];
export function zenoHxhCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "元当主", classId: "hero", elementId: "dragon", subElementId: "battle", hp: 170, atk: 34, spd: 32, form: "humanoid", species: "zenohxh", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["龍頭戯画", 280, "dragon"], s2: ["ドラゴンダイブ", 270, "dragon"] });
}
export const KIKYO_NAMES = ["キキョウ・ゾルディック", "キキョウ", "Kikyo"];
export function kikyoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾルディック夫人", classId: "hero", elementId: "dark", subElementId: "metal", hp: 172, atk: 28, spd: 28, form: "humanoid", species: "kikyo", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["電子眼", 250, "metal"], s2: ["扇の舞", 240, "battle"] });
}
export const MILLUKI_NAMES = ["ミルキ・ゾルディック", "ミルキ", "Milluki"];
export function millukiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾルディック次男", classId: "hero", elementId: "metal", subElementId: "faker", hp: 175, atk: 26, spd: 24, form: "humanoid", species: "milluki", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["爆弾人形", 250, "metal"], s2: ["ハッキング", 240, "faker"] });
}
export const KALLUTO_NAMES = ["カルト・ゾルディック", "カルト", "Kalluto"];
export function kallutoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾルディック末子", classId: "hero", elementId: "wind", subElementId: "faker", hp: 160, atk: 27, spd: 32, form: "humanoid", species: "kalluto", skin: "#ffe0d0", hair: "#1a1a22", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["蛇咬の舞", 260, "wind"], s2: ["紙吹雪", 250, "faker"] });
}
export const ALLUKA_NAMES = ["アルカ・ゾルディック", "アルカ", "Alluka"];
export function allukaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゾルディック四男", classId: "hero", elementId: "faker", subElementId: "dark", hp: 160, atk: 22, spd: 26, form: "humanoid", species: "alluka", skin: "#ffe0d0", hair: "#1a1a22", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["おねだり", 270, "faker"], s2: ["ナニカ", 280, "dark"] });
}
export const GOTOH_NAMES = ["ゴトー", "Gotoh"];
export function gotohCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "執事長", classId: "hero", elementId: "metal", subElementId: "battle", hp: 185, atk: 30, spd: 27, form: "humanoid", species: "gotoh", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["コイン弾", 260, "metal"], s2: ["執事の矜持", 250, "battle"] });
}
export const CANARY_NAMES = ["カナリア", "Canary"];
export function canaryCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "見習い執事", classId: "hero", elementId: "battle", subElementId: "normal", hp: 165, atk: 27, spd: 30, form: "humanoid", species: "canary", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["杖術", 250, "battle"], s2: ["忠誠", 240, "battle"] });
}
export const TONPA_NAMES = ["トンパ", "Tonpa"];
export function tonpaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "新人潰し", classId: "hero", elementId: "faker", subElementId: "normal", hp: 135, atk: 20, spd: 20, form: "humanoid", species: "tonpa", skin: "#ffe0d0", hair: "#2a2018", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["下剤入りジュース", 200, "faker"], s2: ["カスの降参", 0, "normal"], d1: "下剤入りのジュースを飲ませて、腹を下させる。", d2: "カスらしくあっさり降参して、戦線離脱する。" });
}
export const POKKLE_NAMES = ["ポックル", "Pokkle"];
export function pokkleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハンター", classId: "hero", elementId: "wind", subElementId: "battle", hp: 172, atk: 26, spd: 29, form: "humanoid", species: "pokkle", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["虹色の弓", 260, "wind"], s2: ["七色の矢", 250, "wind"] });
}
export const PONZU_NAMES = ["ポンズ", "Ponzu"];
export function ponzuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハンター", classId: "hero", elementId: "faker", subElementId: "wind", hp: 160, atk: 24, spd: 28, form: "humanoid", species: "ponzu", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["蜂の群れ", 250, "faker"], s2: ["蜂の知らせ", 240, "wind"] });
}
export const HANZO_NAMES = ["ハンゾー"];
export function hanzoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍者ハンター", classId: "hero", elementId: "battle", subElementId: "wind", hp: 178, atk: 29, spd: 31, form: "humanoid", species: "hanzohxh", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["忍術", 260, "battle"], s2: ["分身", 250, "faker"] });
}
export const KURTON_NAMES = ["サトツ", "Satotz"];
export function kurtonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "試験官", classId: "hero", elementId: "wind", subElementId: "normal", hp: 180, atk: 26, spd: 30, form: "humanoid", species: "satotz", skin: "#ffe0d0", hair: "#b39ddb", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["長距離走", 240, "wind"], s2: ["試験官の観察", 230, "normal"] });
}
export const MENCHI_NAMES = ["メンチ", "Menchi"];
export function menchiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食ハンター", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 168, atk: 27, spd: 28, form: "humanoid", species: "menchi", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["包丁捌き", 250, "battle"], s2: ["美食の審査", 240, "lovely"] });
}
export const BUHARA_NAMES = ["ブハラ", "Buhara"];
export function buharaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "美食ハンター", classId: "monster", elementId: "battle", subElementId: "normal", hp: 200, atk: 30, spd: 20, form: "humanoid", species: "buhara", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a6a4a", secondary: "#ffffff", accent: "#8a6a4a", s1: ["大食い", 240, "battle"], s2: ["巨体プレス", 250, "battle"] });
}
export const LIPPO_NAMES = ["リッポー", "Lippo"];
export function lippoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "試験官", classId: "hero", elementId: "faker", subElementId: "normal", hp: 165, atk: 25, spd: 27, form: "humanoid", species: "lippo", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["監視", 240, "faker"], s2: ["囚人指名", 230, "normal"] });
}
export const Kastro_NAMES = ["カストロ", "Kastro"];
export function kastroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天空闘技場の闘士", classId: "hero", elementId: "battle", subElementId: "faker", hp: 178, atk: 29, spd: 29, form: "humanoid", species: "kastrohxh", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["虎咬拳", 260, "battle"], s2: ["分身", 250, "faker"] });
}
export const SADASO_NAMES = ["サダソ", "Sadaso"];
export function sadasoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "新人潰し三人組", classId: "hero", elementId: "faker", subElementId: "battle", hp: 175, atk: 24, spd: 26, form: "humanoid", species: "sadaso", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["念の腕", 250, "faker"], s2: ["脅迫", 230, "dark"] });
}
export const GINGA_NAMES = ["ギド", "Gido"];
export function gingaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "新人潰し三人組", classId: "hero", elementId: "wind", subElementId: "faker", hp: 165, atk: 24, spd: 30, form: "humanoid", species: "gido", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["独楽の舞踏", 260, "wind"], s2: ["回転独楽", 250, "wind"] });
}
export const RIEVELT_NAMES = ["リーベルト", "Rievelt"];
export function rieveltCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "新人潰し三人組", classId: "hero", elementId: "thunder", subElementId: "metal", hp: 170, atk: 24, spd: 26, form: "humanoid", species: "rievelt", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["電光鞭", 250, "thunder"], s2: ["車椅子ダッシュ", 240, "metal"] });
}
export const ZEPILE_NAMES = ["ゼパイル", "Zepile"];
export function zepileCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "贋作師", classId: "hero", elementId: "faker", subElementId: "normal", hp: 175, atk: 24, spd: 27, form: "humanoid", species: "zepile", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["鑑定眼", 240, "faker"], s2: ["贋作", 230, "faker"] });
}
export const SENRITSU_NAMES = ["センリツ", "Senritsu"];
export function senritsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "音楽ハンター", classId: "hero", elementId: "faker", subElementId: "light", hp: 155, atk: 23, spd: 26, form: "humanoid", species: "senritsu", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["心音聴取", 250, "faker"], s2: ["フルート演奏", 240, "light"] });
}
export const BASHO_NAMES = ["バショウ", "Basho"];
export function bashoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ボディーガード", classId: "hero", elementId: "faker", subElementId: "battle", hp: 185, atk: 28, spd: 25, form: "humanoid", species: "basho", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["俳句予言", 260, "faker"], s2: ["炎の俳句", 250, "flame"] });
}
export const BAISE_NAMES = ["ヴェーゼ", "Baise"];
export function baiseCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ボディーガード", classId: "hero", elementId: "faker", subElementId: "lovely", hp: 168, atk: 26, spd: 28, form: "humanoid", species: "baise", skin: "#ffe0d0", hair: "#c03a2a", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["瞬間催眠", 260, "faker"], s2: ["キス", 240, "lovely"] });
}
export const DALZOLLENE_NAMES = ["ダルツォルネ", "Dalzollene"];
export function dalzolleneCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "護衛団リーダー", classId: "hero", elementId: "battle", subElementId: "normal", hp: 180, atk: 28, spd: 26, form: "humanoid", species: "dalzollene", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["剣術", 250, "battle"], s2: ["護衛の誇り", 240, "battle"] });
}
export const NEON_NAMES = ["ネオン・ノストラード", "ネオン", "Neon"];
export function neonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "占い師", classId: "mage", elementId: "faker", subElementId: "lovely", hp: 160, atk: 22, spd: 25, form: "humanoid", species: "neon", skin: "#ffe0d0", hair: "#5a7fd9", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["天使の自動筆記", 260, "faker"], s2: ["占い", 250, "faker"] });
}
export const LIGHT_NAMES = ["ライト・ノストラード", "Light Nostrade"];
export function lightCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ノストラード組長", classId: "hero", elementId: "dark", subElementId: "normal", hp: 175, atk: 26, spd: 25, form: "humanoid", species: "light", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["組長の采配", 240, "normal"], s2: ["野心", 230, "dark"] });
}
export const TSERIEDNICH_NAMES = ["ツェリードニヒ", "Tserriednich"];
export function tseriednichCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第四王子", classId: "monster", elementId: "dark", subElementId: "horror", hp: 182, atk: 33, spd: 30, form: "humanoid", species: "tserriednich", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["守護霊獣", 280, "dark"], s2: ["10秒の未来", 270, "faker"] });
}
export const BENJAMIN_NAMES = ["ベンジャミン・ホイコーロ", "ベンジャミン", "Benjamin"];
export function benjaminCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第一王子", classId: "hero", elementId: "battle", subElementId: "dark", hp: 190, atk: 34, spd: 27, form: "humanoid", species: "benjamin", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["星を継ぐ者", 270, "battle"], s2: ["軍人の拳", 260, "battle"] });
}
export const CAMMILA_NAMES = ["カミーラ", "Camilla"];
export function cammilaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第二王子", classId: "monster", elementId: "dark", subElementId: "horror", hp: 168, atk: 29, spd: 28, form: "humanoid", species: "cammila", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["猫の名は", 270, "dark"], s2: ["不死の呪い", 260, "horror"] });
}
export const HALKENBURG_NAMES = ["ハルケンブルグ", "Halkenburg"];
export function halkenburgCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第九王子", classId: "hero", elementId: "brave", subElementId: "light", hp: 182, atk: 31, spd: 29, form: "humanoid", species: "halkenburg", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["守護霊獣の矢", 270, "light"], s2: ["団結の弓", 260, "brave"] });
}
export const KACHO_NAMES = ["カチョウ", "Kacho"];
export function kachoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第十王子", classId: "hero", elementId: "lovely", subElementId: "faker", hp: 160, atk: 22, spd: 26, form: "humanoid", species: "kacho", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["二人セゾン", 250, "faker"], s2: ["王女の意地", 230, "lovely"] });
}
export const FUGETSU_NAMES = ["フウゲツ", "Fugetsu"];
export function fugetsuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第十一王子", classId: "hero", elementId: "faker", subElementId: "dark", hp: 158, atk: 21, spd: 26, form: "humanoid", species: "fugetsu", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["魔法の抜け穴", 250, "faker"], s2: ["ワームホール", 240, "dark"] });
}
export const MORENA_NAMES = ["モレナ・プルード", "モレナ", "Morena"];
export function morenaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エイ＝イ組長", classId: "monster", elementId: "dark", subElementId: "horror", hp: 168, atk: 30, spd: 28, form: "humanoid", species: "morena", skin: "#ffe0d0", hair: "#1a1a22", primary: "#7a1a3a", secondary: "#ffffff", accent: "#7a1a3a", s1: ["恋のエチュード", 270, "dark"], s2: ["感染", 260, "horror"] });
}
export const HINRICHT_NAMES = ["ヒンリギ・ビガンダフィーノ", "ヒンリギ", "Hinrigh"];
export function hinrichtCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シュウ＝ウ組若頭", classId: "hero", elementId: "battle", subElementId: "faker", hp: 182, atk: 30, spd: 29, form: "humanoid", species: "hinrigh", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["バイオハザード", 260, "faker"], s2: ["手錠変化", 250, "faker"] });
}
export const BILL_NAMES = ["ビル", "Bill"];
export function billCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "護衛ハンター", classId: "hero", elementId: "battle", subElementId: "normal", hp: 178, atk: 27, spd: 27, form: "humanoid", species: "bill", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["強化の拳", 250, "battle"], s2: ["護衛", 240, "battle"] });
}
export const THETA_NAMES = ["テータ", "Theta"];
export function thetaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第四王子護衛", classId: "hero", elementId: "faker", subElementId: "dark", hp: 168, atk: 27, spd: 28, form: "humanoid", species: "theta", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["指導", 250, "faker"], s2: ["銃撃", 240, "metal"] });
}
export const BABIMYNA_NAMES = ["バビマイナ", "Babimyna"];
export function babimynaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第一王子護衛", classId: "hero", elementId: "battle", subElementId: "wind", hp: 185, atk: 29, spd: 27, form: "humanoid", species: "babimyna", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["円", 260, "wind"], s2: ["監視", 250, "battle"] });
}
export const RAZOR_NAMES = ["レイザー", "Razor"];
export function razorCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ゲームマスター", classId: "hero", elementId: "battle", subElementId: "thunder", hp: 190, atk: 33, spd: 28, form: "humanoid", species: "razor", skin: "#ffe0d0", hair: "#1a1a22", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["14人の悪魔", 280, "battle"], s2: ["ドッジボール", 270, "battle"] });
}
export const GENTHRU_NAMES = ["ゲンスルー", "Genthru"];
export function genthruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆弾魔", classId: "monster", elementId: "dark", subElementId: "flame", hp: 178, atk: 31, spd: 29, form: "humanoid", species: "genthru", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["カウントダウン", 280, "flame"], s2: ["リトルフラワー", 260, "flame"] });
}
export const TSUBASA_NAMES = ["ツェズゲラ", "Tsezgerra"];
export function tsubasaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "シングルハンター", classId: "hero", elementId: "battle", subElementId: "normal", hp: 182, atk: 29, spd: 27, form: "humanoid", species: "tsezgerra", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["ジャンプ", 260, "battle"], s2: ["金で解決", 240, "normal"] });
}
export const GORINU_NAMES = ["ゴレイヌ", "Goreinu"];
export function gorinuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ハンター", classId: "hero", elementId: "faker", subElementId: "battle", hp: 180, atk: 28, spd: 27, form: "humanoid", species: "gorinu", skin: "#ffe0d0", hair: "#1a1a22", primary: "#ffffff", secondary: "#ffffff", accent: "#ffffff", s1: ["白い賢人", 260, "faker"], s2: ["黒い賢人", 260, "faker"] });
}
export const ABENGANE_NAMES = ["アベンガネ", "Abengane"];
export function abenganeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "除念師", classId: "hero", elementId: "faker", subElementId: "wind", hp: 175, atk: 26, spd: 27, form: "humanoid", species: "abengane", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["除念", 260, "faker"], s2: ["森の精霊", 250, "wind"] });
}
export const BINOLT_NAMES = ["ビノールト", "Binolt"];
export function binoltCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "殺人鬼", classId: "monster", elementId: "dark", subElementId: "battle", hp: 178, atk: 30, spd: 29, form: "humanoid", species: "binolt", skin: "#ffe0d0", hair: "#1a1a22", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["鋏", 260, "battle"], s2: ["髪喰い鑑定", 250, "faker"] });
}
export const SUB_NAMES = ["サブ", "Sub"];
export function subCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆弾魔一味", classId: "monster", elementId: "flame", subElementId: "battle", hp: 175, atk: 27, spd: 27, form: "humanoid", species: "sub", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["爆弾補助", 250, "flame"], s2: ["念爆弾", 240, "flame"] });
}
export const BARA_NAMES = ["バラ", "Bara"];
export function baraCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "爆弾魔一味", classId: "monster", elementId: "flame", subElementId: "battle", hp: 185, atk: 28, spd: 26, form: "humanoid", species: "bara", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["爆弾補助", 250, "flame"], s2: ["怪力", 250, "battle"] });
}
export const AMORI_NAMES = ["アモリ兄弟", "Amori Brothers"];
export function amoriCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三兄弟", classId: "hero", elementId: "battle", subElementId: "normal", hp: 170, atk: 24, spd: 26, form: "humanoid", species: "amori", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["三人連携", 240, "battle"], s2: ["罠", 230, "faker"] });
}
export const GERU_NAMES = ["ゲル", "Geru"];
export function geruCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十二支ん・巳", classId: "hero", elementId: "dark", subElementId: "battle", hp: 168, atk: 27, spd: 29, form: "humanoid", species: "geru", skin: "#ffe0d0", hair: "#1a1a22", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["蛇使い", 260, "dark"], s2: ["毒蛇", 250, "dark"] });
}
export const PARISTON_NAMES = ["パリストン・ヒル", "パリストン", "Pariston"];
export function paristonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "副会長", classId: "monster", elementId: "faker", subElementId: "light", hp: 178, atk: 29, spd: 29, form: "humanoid", species: "pariston", skin: "#ffe0d0", hair: "#f6e3c0", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["笑顔の策謀", 270, "faker"], s2: ["煽動", 250, "faker"] });
}
export const CHEADLE_NAMES = ["チードル・ヨークシャー", "チードル", "Cheadle"];
export function cheadleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十二支ん・戌", classId: "hero", elementId: "light", subElementId: "normal", hp: 160, atk: 25, spd: 27, form: "humanoid", species: "cheadle", skin: "#ffe0d0", hair: "#6b4a2a", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["診断", 250, "light"], s2: ["会長の采配", 240, "normal"] });
}
export const MIZAISTOM_NAMES = ["ミザイストム・ナナ", "ミザイストム", "Mizaistom"];
export function mizaistomCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十二支ん・丑", classId: "hero", elementId: "faker", subElementId: "battle", hp: 178, atk: 28, spd: 27, form: "humanoid", species: "mizaistom", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["三色裁判", 260, "faker"], s2: ["カード警告", 250, "faker"] });
}
export const KANZAI_NAMES = ["カンザイ", "Kanzai"];
export function kanzaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十二支ん・寅", classId: "hero", elementId: "battle", subElementId: "flame", hp: 175, atk: 29, spd: 29, form: "humanoid", species: "kanzai", skin: "#ffe0d0", hair: "#e8862a", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["虎の怒り", 260, "battle"], s2: ["短気な一撃", 250, "flame"] });
}
export const SACCHO_NAMES = ["サッチョウ・コバヤカワ", "サッチョウ", "Saccho"];
export function sacchoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十二支ん・午", classId: "hero", elementId: "battle", subElementId: "wind", hp: 172, atk: 27, spd: 30, form: "humanoid", species: "saccho", skin: "#ffe0d0", hair: "#1a1a22", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["二刀流", 260, "battle"], s2: ["侍の勘", 250, "wind"] });
}
export const BOTOBAI_NAMES = ["ボトバイ・ギガンテ", "ボトバイ", "Botobai"];
export function botobaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十二支ん・辰", classId: "hero", elementId: "battle", subElementId: "dragon", hp: 185, atk: 31, spd: 27, form: "humanoid", species: "botobai", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#8a2a2a", secondary: "#ffffff", accent: "#8a2a2a", s1: ["検事の威圧", 260, "battle"], s2: ["龍の構え", 250, "dragon"] });
}
export const GINTA_NAMES = ["ギンタ", "Ginta"];
export function gintaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十二支ん・未", classId: "hero", elementId: "earth", subElementId: "battle", hp: 185, atk: 29, spd: 25, form: "humanoid", species: "ginta", skin: "#ffe0d0", hair: "#1a1a22", primary: "#3a4a2a", secondary: "#ffffff", accent: "#3a4a2a", s1: ["羊の怪力", 260, "battle"], s2: ["協会の守り", 250, "earth"] });
}
export const PYON_NAMES = ["ピヨン", "Pyon"];
export function pyonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "十二支ん・卯", classId: "hero", elementId: "faker", subElementId: "wind", hp: 160, atk: 24, spd: 30, form: "humanoid", species: "pyon", skin: "#ffe0d0", hair: "#f2a0b5", primary: "#f2a0b5", secondary: "#ffffff", accent: "#f2a0b5", s1: ["古代文字翻訳", 250, "faker"], s2: ["スマホ", 230, "faker"] });
}
export const RAMMOT_NAMES = ["ラモット", "Rammot"];
export function rammotCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "キメラアント兵隊長", classId: "monster", elementId: "battle", subElementId: "dark", hp: 180, atk: 30, spd: 28, form: "humanoid", species: "rammot", skin: "#ffe0d0", hair: "#e8e2d0", primary: "#3a3f4a", secondary: "#ffffff", accent: "#3a3f4a", s1: ["念の目覚め", 260, "battle"], s2: ["兎の蹴り", 250, "battle"] });
}
export const BEANS_NAMES = ["ビーン", "Beans"];
export function beansCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "会長秘書", classId: "hero", elementId: "normal", subElementId: "lovely", hp: 140, atk: 18, spd: 28, form: "humanoid", species: "beans", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#ffffff", accent: "#2e7d5b", s1: ["試験運営", 230, "normal"], s2: ["バッジ配布", 220, "normal"] });
}
