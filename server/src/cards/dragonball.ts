// @ts-nocheck
// ドラゴンボール
// カードデータ（作品別ファイル。旧 generate.ts L8502-L8980）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard, sceneForElement } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- ドラゴンボール -----------------------------------------------------------
// Fixed SP cards with generated full-card art in sprite.tsx FULL_CARD_ART.
export const GOHAN_NAMES = ["孫悟飯", "悟飯", "Son Gohan", "Gohan"];
export function gohanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の学者戦士", classId: "hero", elementId: "battle", subElementId: "light", hp: 175, atk: 34, spd: 30, form: "humanoid", species: "gohan", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["魔閃光", 250, "battle"], s2: ["かめはめ波", 260, "light"] });
}
export const GOTEN_NAMES = ["孫悟天", "悟天", "Son Goten", "Goten"];
export function gotenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天真爛漫な少年", classId: "hero", elementId: "battle", subElementId: "wind", hp: 150, atk: 28, spd: 32, form: "humanoid", species: "goten", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["かめかめ波", 230, "battle"], s2: ["元気な突撃", 210, "wind"] });
}
export const TRUNKS_NAMES = ["トランクス", "Trunks"];
export function trunksCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "未来の戦士", classId: "swordsman", elementId: "battle", subElementId: "light", hp: 168, atk: 32, spd: 31, form: "humanoid", species: "trunks", skin: "#ffe0d0", hair: "#2a2018", primary: "#9a7bff", secondary: "#ffffff", accent: "#9a7bff", s1: ["バーニングアタック", 250, "battle"], s2: ["剣の一閃", 240, "battle"] });
}
export const VEGETA_NAMES = ["ベジータ", "べじーた", "Vegeta"];
export function vegetaCard(name: string): GeneratedCard {
  // ベジータ (fixed SP, player spec 2026-12-09): バトル/
  // ブレイブ, HP 360, こうげき 36, すばやさ 35. Ability
  // サイヤ人の誇り: at HP 1/2 or below he transforms into
  // 超サイヤ人ベジータ (battle-only form, client game.ts).
  return extraFixedCard(name, { epithet: "サイヤ人の王子", classId: "hero", elementId: "battle", subElementId: "brave", hp: 360, atk: 36, spd: 35, form: "humanoid", species: "vegeta", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["ギャリック砲", 200, "battle"], d1: "両手から放つ強力なエネルギー波で敵1体を遠距離から撃つ。", s2: ["連続エネルギー弾", 100, "battle"], d2: "エネルギー弾を連射して敵全体を遠距離から撃つ。", ab: ["サイヤ人の誇り", "HPが1/2以下になったとき、超サイヤ人ベジータに変身する。"] });
}
export const PICCOLO_NAMES = ["ピッコロ", "ぴっころ", "ピッコロ（ドラゴンボール）", "Piccolo"];
export function piccoloCard(name: string): GeneratedCard {
  // ピッコロ (fixed SP, player spec 2026-12-11): 二つ名
  // 誇り高きナメック星人, ドラゴン, HP 950 (exact, pinned
  // in remapHpForBalance), こうげき 42, すばやさ 38. Ability
  // ナメック星人の再生力 heals a quarter of his max HP
  // once when he first falls to half HP or below
  // (battle.tsx beginRound, piccoloRegenUsed). 魔貫光殺砲
  // (ドラゴン, 遠・単, 威力 280) rests a turn (CT1 in
  // game.ts); 爆力魔波 (ドラゴン, 遠・全体, 威力 130).
  // Art regenerated 2026-12-11 from the player's reference
  // image (white turban and cape, arms crossed, yellow-
  // green sky) as high-detail dot art.
  return extraFixedCard(name, { epithet: "誇り高きナメック星人", classId: "mage", elementId: "dragon", subElementId: null, hp: 950, atk: 42, spd: 38, form: "humanoid", species: "piccolo", skin: "#3ecf5a", hair: "#ffffff", primary: "#ffffff", secondary: "#3a2a5e", accent: "#2a4d9b", s1: ["魔貫光殺砲", 280, "dragon"], d1: "発射まで力を溜めて貫通攻撃する。敵1体を遠距離から撃ち抜く。", s2: ["爆力魔波", 130, "dragon"], d2: "広範囲にエネルギー波を放つ。敵全体を遠距離から攻撃する。", ab: ["ナメック星人の再生力", "自分のHPが最大HPの1/2以下になったとき、一度だけ最大HPの1/4を回復する。"] });
}
export const KRILLIN_NAMES = ["クリリン", "Krillin"];
export function krillinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地球人最強クラス", classId: "hero", elementId: "battle", subElementId: "light", hp: 160, atk: 29, spd: 29, form: "humanoid", species: "krillin", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["気円斬", 250, "battle"], s2: ["太陽拳", 220, "light"] });
}
export const YAMCHA_NAMES = ["ヤムチャ", "Yamcha"];
export function yamchaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "砂漠の盗賊", classId: "hero", elementId: "battle", subElementId: "wind", hp: 162, atk: 28, spd: 29, form: "humanoid", species: "yamcha", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["狼牙風風拳", 240, "battle"], s2: ["繰気弾", 220, "wind"] });
}
export const TENSHINHAN_NAMES = ["天津飯", "Tien Shinhan", "Tenshinhan"];
export function tenshinhanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "三つ目の武道家", classId: "hero", elementId: "battle", subElementId: "light", hp: 170, atk: 31, spd: 27, form: "humanoid", species: "tenshinhan", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["気功砲", 260, "battle"], s2: ["太陽拳", 220, "light"] });
}
export const CHIAOTZU_NAMES = ["餃子", "Chiaotzu"];
export function chiaotzuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小さな超能力者", classId: "mage", elementId: "faker", subElementId: "wind", hp: 135, atk: 25, spd: 28, form: "humanoid", species: "chiaotzu", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["どどん波", 230, "faker"], s2: ["超能力拘束", 210, "faker"] });
}
export const BULMA_NAMES = ["ブルマ", "Bulma"];
export function bulmaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才科学者", classId: "mage", elementId: "metal", subElementId: "light", hp: 145, atk: 24, spd: 24, form: "humanoid", species: "bulma", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["カプセル発明", 230, "metal"], s2: ["ドラゴンレーダー", 200, "light"] });
}
export const CHICHI_NAMES = ["チチ", "Chi-Chi", "Chichi"];
export function chichiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "牛魔王の娘", classId: "hero", elementId: "battle", subElementId: "flame", hp: 150, atk: 27, spd: 26, form: "humanoid", species: "chichi", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["チチの怒り", 230, "battle"], s2: ["主婦の包丁", 210, "battle"] });
}
export const ROSHI_NAMES = ["亀仙人", "武天老師", "Kame Sennin", "Master Roshi"];
export function roshiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "武天老師", classId: "hero", elementId: "battle", subElementId: "water", hp: 160, atk: 30, spd: 24, form: "humanoid", species: "roshi", skin: "#ffe0d0", hair: "#2a2018", primary: "#f06292", secondary: "#ffffff", accent: "#f06292", s1: ["かめはめ波", 250, "battle"], s2: ["万国驚天掌", 240, "thunder"] });
}
export const LUNCH_NAMES = ["ランチ", "Lunch", "Launch"];
export function lunchCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "二重人格の少女", classId: "hero", elementId: "faker", subElementId: "battle", hp: 148, atk: 26, spd: 27, form: "humanoid", species: "lunch", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["くしゃみ変身", 230, "faker"], s2: ["マシンガン連射", 220, "battle"] });
}
export const OOLONG_NAMES = ["ウーロン", "Oolong"];
export function oolongCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "変身パンツ泥棒", classId: "monster", elementId: "faker", subElementId: "normal", hp: 130, atk: 20, spd: 24, form: "beast", species: "oolong", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["変身アタック", 200, "faker"], s2: ["パンツ作戦", 180, "normal"] });
}
export const PUAR_NAMES = ["プーアル", "Puar"];
export function puarCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "空飛ぶ相棒", classId: "monster", elementId: "wind", subElementId: "lovely", hp: 120, atk: 19, spd: 30, form: "beast", species: "puar", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["変身ハサミ", 200, "wind"], s2: ["空飛ぶ応援", 180, "lovely"] });
}
export const GYUMAO_NAMES = ["牛魔王", "Gyumao", "Ox King"];
export function gyumaoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フライパン山の王", classId: "hero", elementId: "flame", subElementId: "battle", hp: 185, atk: 32, spd: 18, form: "humanoid", species: "gyumao", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["斧の一撃", 240, "battle"], s2: ["王の威圧", 210, "flame"] });
}
export const VIDEL_NAMES = ["ビーデル", "Videl"];
export function videlCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "正義の高校生", classId: "hero", elementId: "battle", subElementId: "wind", hp: 152, atk: 27, spd: 30, form: "humanoid", species: "videl", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["舞空術ダッシュ", 230, "wind"], s2: ["正義のパンチ", 210, "battle"] });
}
export const PAN_NAMES = ["パン", "Pan"];
export function panCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "悟空の孫娘", classId: "hero", elementId: "battle", subElementId: "flame", hp: 140, atk: 26, spd: 31, form: "humanoid", species: "pan", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["元気なキック", 230, "battle"], s2: ["孫娘のパワー", 210, "flame"] });
}
export const BRA_NAMES = ["ブラ", "Bulla", "Bra"];
export function braCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベジータの娘", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 138, atk: 24, spd: 27, form: "humanoid", species: "bra", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["お嬢様キック", 220, "lovely"], s2: ["ショッピング作戦", 200, "normal"] });
}
export const UUB_NAMES = ["ウーブ", "Uub"];
export function uubCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブウの生まれ変わり", classId: "hero", elementId: "battle", subElementId: "dark", hp: 155, atk: 29, spd: 30, form: "humanoid", species: "uub", skin: "#ffe0d0", hair: "#2a2018", primary: "#6b4a2a", secondary: "#ffffff", accent: "#6b4a2a", s1: ["怒りの一撃", 240, "battle"], s2: ["村の勇気", 210, "battle"] });
}
export const SATAN_NAMES = ["ミスター・サタン", "サタン", "Mr. Satan", "Satan"];
export function satanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "世界のチャンピオン", classId: "hero", elementId: "battle", subElementId: "normal", hp: 160, atk: 25, spd: 22, form: "humanoid", species: "satan", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["ダイナマイトキック", 220, "battle"], s2: ["チャンピオンベルト", 200, "normal"] });
}
export const BUU_NAMES = ["魔人ブウ", "ブウ", "Majin Buu", "Buu"];
export function buuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "無邪気な魔人", classId: "monster", elementId: "faker", subElementId: "lovely", hp: 180, atk: 34, spd: 26, form: "beast", species: "buu", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["お菓子ビーム", 250, "faker"], s2: ["ブウの怒り", 240, "battle"] });
}
export const DENDE_NAMES = ["デンデ", "Dende"];
export function dendeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地球の神", classId: "mage", elementId: "light", subElementId: "water", hp: 140, atk: 24, spd: 25, form: "humanoid", species: "dende", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["回復の力", 230, "light"], s2: ["神の加護", 210, "light"] });
}
export const POPO_NAMES = ["ミスター・ポポ", "ポポ", "Mr. Popo"];
export function popoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神の付き人", classId: "mage", elementId: "dark", subElementId: "faker", hp: 155, atk: 26, spd: 22, form: "humanoid", species: "popo", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["魔法の絨毯", 220, "faker"], s2: ["付き人の力", 200, "dark"] });
}
export const KARIN_NAMES = ["カリン", "Karin"];
export function karinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "仙猫カリン", classId: "monster", elementId: "light", subElementId: "battle", hp: 135, atk: 25, spd: 28, form: "beast", species: "karin", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["仙豆の恵み", 220, "light"], s2: ["猫の爪", 200, "battle"] });
}
export const KAMI_NAMES = ["神様", "Kami"];
export function kamiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地球の神（先代）", classId: "mage", elementId: "light", subElementId: "dark", hp: 165, atk: 29, spd: 24, form: "humanoid", species: "kami", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["魔封波", 240, "light"], s2: ["神の杖", 220, "light"] });
}
export const ENMADB_NAMES = ["閻魔大王", "Enma DB"];
export function enmadbCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "あの世の裁判官", classId: "mage", elementId: "dark", subElementId: "battle", hp: 180, atk: 32, spd: 20, form: "humanoid", species: "enmadb", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["閻魔の裁き", 250, "dark"], s2: ["大王のデスク", 220, "battle"] });
}
export const KAIOU_NAMES = ["界王", "King Kai", "Kaiou"];
export function kaiouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "北の界王", classId: "mage", elementId: "light", subElementId: "battle", hp: 155, atk: 28, spd: 26, form: "humanoid", species: "kaiou", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["界王拳の指導", 240, "light"], s2: ["重力の星", 220, "earth"] });
}
export const ROUKAIOU_NAMES = ["老界王神", "Elder Kai"];
export function roukaiouCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "15代前の界王神", classId: "mage", elementId: "light", subElementId: "faker", hp: 150, atk: 27, spd: 22, form: "humanoid", species: "roukaiou", skin: "#ffe0d0", hair: "#2a2018", primary: "#9a7bff", secondary: "#ffffff", accent: "#9a7bff", s1: ["潜在能力解放", 240, "light"], s2: ["老神の知識", 210, "faker"] });
}
export const KAIOSHIN_NAMES = ["界王神", "Supreme Kai"];
export function kaioshinCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "東の界王神", classId: "mage", elementId: "light", subElementId: "dark", hp: 158, atk: 28, spd: 25, form: "humanoid", species: "kaioshin", skin: "#ffe0d0", hair: "#2a2018", primary: "#9a7bff", secondary: "#ffffff", accent: "#9a7bff", s1: ["神の衝撃波", 240, "light"], s2: ["界王神の剣", 220, "battle"] });
}
export const VEGETTO_NAMES = ["ベジット", "Vegito", "Vegetto"];
export function vegettoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の合体戦士", classId: "hero", elementId: "battle", subElementId: "light", hp: 185, atk: 37, spd: 34, form: "humanoid", species: "vegetto", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["ファイナルかめはめ波", 280, "battle"], s2: ["スピリッツソード", 260, "light"] });
}
// 【SP】ゴジータ（超サイヤ人） (player spec 2026-12-13,
// strict): 二つ名 究極のフュージョン戦士, バトル, HP1050
// (pinned in remapHpForBalance), こうげき46, すばやさ45.
// Summoned only by 「ゴジータ」 and 「貴様を倒すもの」.
// 超サイヤ人ブルーへの覚醒 transforms him once per battle
// on his own action into ゴジータ（超サイヤ人ブルー）
// (game.ts gogetaBlueForm, battle.tsx transformGogeta /
// CPU auto-transform), healing 10% of max HP; he cannot
// revert until the battle ends. スターダストブレイカー
// 230 is 遠・単 and strips one of the target's buffs
// (battle.tsx gogetaOnHit); ソウルパニッシャー 180 is
// 近・単 and hits 1.3x harder against a foe under a
// status ailment (battle.tsx gogetaSoulLift). Art
// generated from the player's attached reference
// (金髪・碧眼・オレンジの肩当てベスト) as ultra-dense
// dot art with an original sunset wasteland background,
// face visible, whole head in frame, owned in sprite.tsx.
export const GOGETA_NAMES = ["ゴジータ", "貴様を倒すもの"];
export function gogetaCard(_name: string): GeneratedCard {
  return extraFixedCard("ゴジータ（超サイヤ人）", { epithet: "究極のフュージョン戦士", classId: "hero", elementId: "battle", subElementId: null, hp: 300, atk: 46, spd: 45, form: "humanoid", species: "gogeta", skin: "#ffe0d0", hair: "#f4c92f", primary: "#e8862a", secondary: "#14424a", accent: "#2a4d9b", s1: ["スターダストブレイカー", 230, "battle"], d1: "浄化の光球を敵1体へ遠距離から放つ。相手の強化効果を1つ解除する。", s2: ["ソウルパニッシャー", 180, "battle"], d2: "魂を砕く一撃を敵1体に近距離から叩き込む。相手が状態異常の場合、威力が1.3倍になる。", ab: ["超サイヤ人ブルーへの覚醒", "バトル中1回、自分の行動時に発動できる。超サイヤ人ブルーに変身し、HPを最大HPの10％回復する。変身後は能力値・属性・わざが変化し、バトル終了まで元の姿に戻れない。"] });
}
export const GOTENKS_NAMES = ["ゴテンクス", "Gotenks"];
export function gotenksCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天才合体戦士", classId: "hero", elementId: "battle", subElementId: "faker", hp: 155, atk: 30, spd: 33, form: "humanoid", species: "gotenks", skin: "#ffe0d0", hair: "#2a2018", primary: "#9a7bff", secondary: "#ffffff", accent: "#9a7bff", s1: ["スーパーゴーストカミカゼアタック", 250, "faker"], s2: ["ギャラクティカドーナツ", 230, "battle"] });
}
export const BROLY_NAMES = ["ブロリー", "Broly"];
export function brolyCard(name: string): GeneratedCard {
  return {
    ...extraFixedCard(name, { epithet: "伝説の超サイヤ人", classId: "monster", elementId: "battle", subElementId: "dark", hp: 190, atk: 38, spd: 30, form: "humanoid", species: "broly", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["ギガンティックミーティア", 280, "battle"], s2: ["伝説の咆哮", 260, "battle"] }),
    abilityName: "暴走",
    abilityDesc: "1/4の確率で攻撃対象がランダムな味方になり、ダメージを与えてしまう（自分も含む）",
  };
}
export const PARAGUS_NAMES = ["パラガス", "Paragus"];
export function paragusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ブロリーの父", classId: "hero", elementId: "dark", subElementId: "battle", hp: 160, atk: 26, spd: 22, form: "humanoid", species: "paragus", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["制御装置", 220, "dark"], s2: ["父の野望", 200, "dark"] });
}
export const COOLER_NAMES = ["クウラ", "Cooler"];
export function coolerCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フリーザの兄", classId: "monster", elementId: "dark", subElementId: "ice", hp: 178, atk: 34, spd: 29, form: "humanoid", species: "cooler", skin: "#ffe0d0", hair: "#2a2018", primary: "#9a7bff", secondary: "#ffffff", accent: "#9a7bff", s1: ["デスビーム", 260, "dark"], s2: ["最終形態", 250, "dark"] });
}
export const TURLES_NAMES = ["ターレス", "Turles"];
export function turlesCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "神精樹の戦士", classId: "hero", elementId: "dark", subElementId: "battle", hp: 170, atk: 32, spd: 28, form: "humanoid", species: "turles", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["キリングボール", 250, "dark"], s2: ["神精樹の実", 230, "dark"] });
}
export const SLUGDB_NAMES = ["スラッグ", "Lord Slug", "Slug"];
export function slugdbCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "超ナメック星人", classId: "monster", elementId: "dark", subElementId: "earth", hp: 180, atk: 33, spd: 24, form: "humanoid", species: "slugdb", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["巨大化パンチ", 250, "dark"], s2: ["魔族の力", 230, "dark"] });
}
export const JANEMBA_NAMES = ["ジャネンバ", "Janemba"];
export function janembaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "地獄の悪魔", classId: "monster", elementId: "horror", subElementId: "dark", hp: 175, atk: 34, spd: 30, form: "beast", species: "janemba", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["異次元斬", 260, "horror"], s2: ["地獄の咆哮", 240, "dark"] });
}
export const BOJACK_NAMES = ["ボージャック", "Bojack"];
export function bojackCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "銀河戦士の頭領", classId: "hero", elementId: "dark", subElementId: "battle", hp: 178, atk: 33, spd: 27, form: "humanoid", species: "bojack", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["グランドスマッシャー", 250, "dark"], s2: ["銀河の支配", 230, "dark"] });
}
export const ANDROID8_NAMES = ["人造人間8号", "8号", "Android 8"];
export function android8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "心優しい人造人間", classId: "monster", elementId: "metal", subElementId: "battle", hp: 180, atk: 30, spd: 20, form: "humanoid", species: "android8", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["優しいパンチ", 230, "battle"], s2: ["平和の心", 200, "lovely"] });
}
export const ANDROID16_NAMES = ["人造人間16号", "16号", "Android 16"];
export function android16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "自然を愛する人造人間", classId: "monster", elementId: "metal", subElementId: "lovely", hp: 185, atk: 33, spd: 22, form: "humanoid", species: "android16", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8542a", secondary: "#ffffff", accent: "#e8542a", s1: ["ヘルズフラッシュ", 250, "metal"], s2: ["自然の愛", 210, "lovely"] });
}
export const ANDROID17_NAMES = ["人造人間17号", "17号", "Android 17"];
export function android17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "パークレンジャー", classId: "hero", elementId: "metal", subElementId: "battle", hp: 170, atk: 32, spd: 31, form: "humanoid", species: "android17", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["バリアパンチ", 250, "metal"], s2: ["レンジャーの射撃", 230, "battle"] });
}
export const ANDROID18_NAMES = ["人造人間18号", "18号", "Android 18"];
export function android18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の女性戦士", classId: "hero", elementId: "metal", subElementId: "battle", hp: 168, atk: 32, spd: 30, form: "humanoid", species: "android18", skin: "#ffe0d0", hair: "#2a2018", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["気円斬", 250, "metal"], s2: ["18号のキック", 240, "battle"] });
}
export const ANDROID19_NAMES = ["人造人間19号", "19号", "Android 19"];
export function android19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エネルギー吸収型", classId: "monster", elementId: "metal", subElementId: "dark", hp: 170, atk: 30, spd: 24, form: "humanoid", species: "android19", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["エネルギー吸収", 240, "dark"], s2: ["19号のパンチ", 220, "metal"] });
}
export const GERO_NAMES = ["ドクター・ゲロ", "ゲロ", "Dr. Gero", "Gero"];
export function geroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レッドリボン軍の科学者", classId: "mage", elementId: "metal", subElementId: "dark", hp: 165, atk: 29, spd: 23, form: "humanoid", species: "gero", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["エネルギー吸収", 240, "dark"], s2: ["科学の執念", 220, "metal"] });
}
export const ANDROID21_NAMES = ["人造人間21号", "21号", "Android 21"];
export function android21Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "魔人細胞の科学者", classId: "mage", elementId: "faker", subElementId: "dark", hp: 168, atk: 33, spd: 29, form: "humanoid", species: "android21", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["お菓子ビーム", 260, "faker"], s2: ["21号の知識", 230, "metal"] });
}
export const CELL_NAMES = ["セル", "Cell"];
export function cellCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "究極の人造人間", classId: "monster", elementId: "faker", subElementId: "dark", hp: 180, atk: 35, spd: 30, form: "beast", species: "cell", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["かめはめ波", 260, "battle"], s2: ["太陽拳", 230, "light"] });
}
export const PILAF_NAMES = ["ピラフ", "Pilaf"];
export function pilafCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピラフ大王", classId: "mage", elementId: "faker", subElementId: "normal", hp: 130, atk: 20, spd: 22, form: "humanoid", species: "pilaf", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["世界征服作戦", 200, "faker"], s2: ["ピラフマシン", 210, "metal"] });
}
export const SHU_NAMES = ["シュウ", "Shu"];
export function shuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピラフの部下・犬", classId: "monster", elementId: "normal", subElementId: "battle", hp: 135, atk: 22, spd: 26, form: "beast", species: "shu", skin: "#ffe0d0", hair: "#2a2018", primary: "#c89a62", secondary: "#ffffff", accent: "#c89a62", s1: ["忍者アタック", 210, "normal"], s2: ["剣の舞", 200, "battle"] });
}
export const MAIDB_NAMES = ["マイ", "Mai"];
export function maidbCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ピラフの部下", classId: "assassin", elementId: "battle", subElementId: "normal", hp: 150, atk: 24, spd: 27, form: "humanoid", species: "maidb", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ライフル射撃", 220, "battle"], s2: ["作戦行動", 200, "normal"] });
}
export const TAOPAIPAI_NAMES = ["桃白白", "タオパイパイ", "Tao Pai Pai", "Taopaipai"];
export function taopaipaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "殺し屋桃白白", classId: "assassin", elementId: "battle", subElementId: "dark", hp: 170, atk: 32, spd: 30, form: "humanoid", species: "taopaipai", skin: "#ffe0d0", hair: "#2a2018", primary: "#f06292", secondary: "#ffffff", accent: "#f06292", s1: ["どどん波", 250, "battle"], s2: ["舌の突き", 230, "dark"] });
}
export const TSURUSENNIN_NAMES = ["鶴仙人", "Tsurusennin", "Master Shen"];
export function tsurusenninCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鶴仙流の祖", classId: "mage", elementId: "battle", subElementId: "dark", hp: 160, atk: 29, spd: 25, form: "humanoid", species: "tsurusennin", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["どどん波", 240, "battle"], s2: ["舞空術", 220, "wind"] });
}
export const BLACKDB_NAMES = ["ブラック参謀", "参謀ブラック", "Staff Officer Black"];
export function blackdbCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レッドリボン軍参謀", classId: "hero", elementId: "metal", subElementId: "dark", hp: 168, atk: 28, spd: 24, form: "humanoid", species: "blackdb", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["バトルジャケット", 240, "metal"], s2: ["参謀の策", 210, "dark"] });
}
export const REDDB_NAMES = ["レッド総帥", "総帥レッド", "Commander Red"];
export function reddbCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レッドリボン軍総帥", classId: "hero", elementId: "dark", subElementId: "normal", hp: 150, atk: 24, spd: 20, form: "humanoid", species: "reddb", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["総帥の命令", 210, "dark"], s2: ["野望の銃", 200, "normal"] });
}
export const BLUEDB_NAMES = ["ブルー将軍", "将軍ブルー", "General Blue"];
export function bluedbCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "レッドリボン軍将軍", classId: "hero", elementId: "faker", subElementId: "battle", hp: 168, atk: 29, spd: 27, form: "humanoid", species: "bluedb", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["超能力の眼", 240, "faker"], s2: ["将軍のパンチ", 220, "battle"] });
}
export const MURASAKI_NAMES = ["ムラサキ曹長", "曹長ムラサキ", "Sergeant Major Murasaki"];
export function murasakiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "忍者曹長", classId: "assassin", elementId: "wind", subElementId: "dark", hp: 165, atk: 28, spd: 30, form: "humanoid", species: "murasaki", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["忍法分身", 240, "wind"], s2: ["手裏剣連投", 220, "dark"] });
}
export const METALLIC_NAMES = ["メタリック軍曹", "軍曹メタリック", "Sergeant Metallic"];
export function metallicCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鋼鉄の軍曹", classId: "monster", elementId: "metal", subElementId: "battle", hp: 180, atk: 31, spd: 20, form: "humanoid", species: "metallic", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["鋼鉄パンチ", 240, "metal"], s2: ["ミサイルヘッド", 230, "metal"] });
}
export const RADITZ_NAMES = ["ラディッツ", "Raditz"];
export function raditzCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "下級戦士ラディッツ", classId: "hero", elementId: "battle", subElementId: "dark", hp: 175, atk: 31, spd: 28, form: "humanoid", species: "raditz", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["ダブルサンデー", 240, "battle"], s2: ["サイヤ人の尾", 220, "battle"] });
}
export const NAPPA_NAMES = ["ナッパ", "Nappa"];
export function nappaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "エリート戦士ナッパ", classId: "hero", elementId: "battle", subElementId: "flame", hp: 185, atk: 33, spd: 24, form: "humanoid", species: "nappa", skin: "#ffe0d0", hair: "#2a2018", primary: "#5d4037", secondary: "#ffffff", accent: "#5d4037", s1: ["ジャイアントストーム", 250, "flame"], s2: ["エリートの破壊", 240, "battle"] });
}
export const ZARBON_NAMES = ["ザーボン", "Zarbon"];
export function zarbonCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フリーザの側近", classId: "hero", elementId: "battle", subElementId: "faker", hp: 172, atk: 31, spd: 29, form: "humanoid", species: "zarbon", skin: "#ffe0d0", hair: "#2a2018", primary: "#3ecf5a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["エレガントブラスター", 240, "battle"], s2: ["変身の美学", 220, "faker"] });
}
export const DODORIA_NAMES = ["ドドリア", "Dodoria"];
export function dodoriaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フリーザの側近・力", classId: "monster", elementId: "battle", subElementId: "flame", hp: 175, atk: 32, spd: 23, form: "humanoid", species: "dodoria", skin: "#ffe0d0", hair: "#2a2018", primary: "#f06292", secondary: "#ffffff", accent: "#f06292", s1: ["スーパーマウスキヤノン", 240, "flame"], s2: ["側近の暴力", 230, "battle"] });
}
export const GINYU_NAMES = ["ギニュー", "Ginyu"];
export function ginyuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特戦隊隊長", classId: "hero", elementId: "battle", subElementId: "faker", hp: 178, atk: 33, spd: 28, form: "humanoid", species: "ginyu", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["ボディチェンジ", 250, "faker"], s2: ["特戦隊ポーズ", 230, "battle"] });
}
export const RECOOME_NAMES = ["リクーム", "Recoome"];
export function recoomeCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特戦隊の力自慢", classId: "hero", elementId: "battle", subElementId: "flame", hp: 182, atk: 33, spd: 24, form: "humanoid", species: "recoome", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8542a", secondary: "#ffffff", accent: "#e8542a", s1: ["イレイザーガン", 250, "flame"], s2: ["リクームキック", 230, "battle"] });
}
export const BURTER_NAMES = ["バータ", "Burter"];
export function burterCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙一のスピード", classId: "hero", elementId: "wind", subElementId: "battle", hp: 180, atk: 32, spd: 35, form: "humanoid", species: "burter", skin: "#ffe0d0", hair: "#2a2018", primary: "#2a4d9b", secondary: "#ffffff", accent: "#2a4d9b", s1: ["スピードアタック", 250, "wind"], s2: ["宇宙一の疾風", 230, "wind"] });
}
export const JEICE_NAMES = ["ジース", "Jeice"];
export function jeiceCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "特戦隊の参謀", classId: "hero", elementId: "flame", subElementId: "battle", hp: 170, atk: 31, spd: 31, form: "humanoid", species: "jeice", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["クラッシャーボール", 240, "flame"], s2: ["特戦隊コンビ", 230, "battle"] });
}
export const GULDO_NAMES = ["グルド", "Guldo"];
export function guldoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "時間停止の使い手", classId: "mage", elementId: "faker", subElementId: "dark", hp: 145, atk: 26, spd: 24, form: "humanoid", species: "guldo", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["タイムストップ", 240, "faker"], s2: ["金縛り", 220, "dark"] });
}
export const CUI_NAMES = ["キュイ", "Cui"];
export function cuiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フリーザ軍の戦士", classId: "hero", elementId: "battle", subElementId: "dark", hp: 168, atk: 29, spd: 27, form: "humanoid", species: "cui", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["爆発波", 230, "battle"], s2: ["軍の銃撃", 210, "dark"] });
}
export const COLDDB_NAMES = ["コルド大王", "King Cold", "Cold"];
export function colddbCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フリーザの父", classId: "monster", elementId: "dark", subElementId: "battle", hp: 185, atk: 34, spd: 24, form: "humanoid", species: "colddb", skin: "#ffe0d0", hair: "#2a2018", primary: "#9a7bff", secondary: "#ffffff", accent: "#9a7bff", s1: ["大王の剣", 250, "dark"], s2: ["父の威圧", 230, "dark"] });
}
export const FREEZA_NAMES = ["フリーザ", "Freeza", "Frieza"];
export function freezaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "宇宙の帝王", classId: "monster", elementId: "dark", subElementId: "faker", hp: 175, atk: 36, spd: 32, form: "humanoid", species: "freeza", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["デスビーム", 270, "dark"], s2: ["スーパーノヴァ", 110, "dark"] });
}
export const BARDOCK_NAMES = ["バーダック", "Bardock"];
export function bardockCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "下級戦士バーダック", classId: "hero", elementId: "battle", subElementId: "dark", hp: 172, atk: 31, spd: 29, form: "humanoid", species: "bardock", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["ファイナルスピリッツキャノン", 250, "battle"], s2: ["未来視の怒り", 240, "dark"] });
}
export const GINE_NAMES = ["ギネ", "Gine"];
export function gineCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バーダックの妻", classId: "hero", elementId: "lovely", subElementId: "battle", hp: 155, atk: 25, spd: 26, form: "humanoid", species: "gine", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["ギネの応援", 210, "lovely"], s2: ["肉屋の力", 200, "battle"] });
}
export const SERIPA_NAMES = ["セリパ", "Seripa"];
export function seripaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バーダックチームの戦士", classId: "hero", elementId: "battle", subElementId: "flame", hp: 165, atk: 29, spd: 28, form: "humanoid", species: "seripa", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["セリパの連撃", 240, "battle"], s2: ["チームの絆", 220, "battle"] });
}
export const TOMA_NAMES = ["トーマ", "Toma"];
export function tomaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "バーダックチームのリーダー格", classId: "hero", elementId: "battle", subElementId: "dark", hp: 175, atk: 31, spd: 27, form: "humanoid", species: "toma", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["トーマのパンチ", 240, "battle"], s2: ["チーム連携", 220, "battle"] });
}
export const BEERUS_NAMES = ["ビルス", "Beerus"];
export function beerusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破壊神ビルス", classId: "monster", elementId: "dark", subElementId: "battle", hp: 175, atk: 37, spd: 33, form: "beast", species: "beerus", skin: "#ffe0d0", hair: "#2a2018", primary: "#9a7bff", secondary: "#ffffff", accent: "#9a7bff", s1: ["破壊", 280, "dark"], s2: ["破壊神の怒り", 260, "dark"] });
}
export const WHIS_NAMES = ["ウイス", "Whis"];
export function whisCard(name: string): GeneratedCard {
  // ウイス: HP 150, 天使の杖 200, and 時間巻き戻し (power -)
  // rewinds the whole battle to the first turn, once only
  // (battle.tsx's useTimeRewind).
  return {
    name,
    epithet: "天使ウイス",
    classId: "mage",
    elementId: "light",
    rarity: "sp",
    hp: 150,
    atk: 36,
    intel: 32,
    def: 18,
    spd: 34,
    skill1Name: "天使の杖",
    skill1Power: 200,
    skill1Desc: null,
    skill1Element: "light",
    skill2Name: "時間巻き戻し",
    skill2Power: 0,
    skill2Desc: "1度だけ、最初のターンに戻る",
    skill2Element: "faker",
    abilityName: null,
    abilityDesc: null,
    subElementId: "battle",
    appearance: {
      species: "whis",
      form: "humanoid",
      skin: "#ffe0d0",
      hairStyle: 0,
      hair: "#2a2018",
      primary: "#7cc7ff",
      secondary: "#ffffff",
      accent: "#7cc7ff",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: sceneForElement("light"),
  };
}
export const CHAMPA_NAMES = ["シャンパ", "Champa"];
export function champaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破壊神シャンパ", classId: "monster", elementId: "dark", subElementId: "battle", hp: 170, atk: 35, spd: 30, form: "beast", species: "champa", skin: "#ffe0d0", hair: "#2a2018", primary: "#9a7bff", secondary: "#ffffff", accent: "#9a7bff", s1: ["破壊玉", 270, "dark"], s2: ["兄弟喧嘩", 240, "battle"] });
}
export const VADOS_NAMES = ["ヴァドス", "Vados"];
export function vadosCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天使ヴァドス", classId: "mage", elementId: "light", subElementId: "battle", hp: 175, atk: 35, spd: 33, form: "humanoid", species: "vados", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["天使の一撃", 270, "light"], s2: ["ヴァドスの杖", 250, "light"] });
}
export const ZENO_NAMES = ["全王", "Zeno"];
export function zenoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "全ての王", classId: "mage", elementId: "light", subElementId: "dark", hp: 140, atk: 38, spd: 28, form: "humanoid", species: "zeno", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["消去", 290, "light"], s2: ["全王の笑顔", 240, "lovely"] });
}
export const DAISHINKAN_NAMES = ["大神官", "Grand Priest", "Daishinkan"];
export function daishinkanCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "天使の父", classId: "mage", elementId: "light", subElementId: "faker", hp: 170, atk: 37, spd: 34, form: "humanoid", species: "daishinkan", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["大神官の力", 280, "light"], s2: ["天使の威厳", 250, "light"] });
}
export const HIT_NAMES = ["ヒット", "Hit"];
export function hitCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説の殺し屋", classId: "assassin", elementId: "faker", subElementId: "battle", hp: 175, atk: 34, spd: 35, form: "humanoid", species: "hit", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["時とばし", 270, "faker"], s2: ["殺し屋の一撃", 250, "battle"] });
}
export const CABBA_NAMES = ["キャベ", "Cabba"];
export function cabbaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第6宇宙のサイヤ人", classId: "hero", elementId: "battle", subElementId: "light", hp: 160, atk: 29, spd: 30, form: "humanoid", species: "cabba", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["ギャリック砲", 240, "battle"], s2: ["キャベの勇気", 220, "battle"] });
}
export const CAULIFLA_NAMES = ["カリフラ", "Caulifla"];
export function cauliflaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "女サイヤ人のリーダー", classId: "hero", elementId: "battle", subElementId: "flame", hp: 162, atk: 31, spd: 32, form: "humanoid", species: "caulifla", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["クラッシュキャノン", 250, "flame"], s2: ["リーダーの連撃", 240, "battle"] });
}
export const KALE_NAMES = ["ケール", "Kale"];
export function kaleCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "伝説の女サイヤ人", classId: "monster", elementId: "battle", subElementId: "dark", hp: 165, atk: 33, spd: 29, form: "humanoid", species: "kale", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["暴走パワー", 260, "battle"], s2: ["ケールの咆哮", 240, "dark"] });
}
export const FROST_NAMES = ["フロスト", "Frost"];
export function frostCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第6宇宙の帝王（表）", classId: "monster", elementId: "dark", subElementId: "faker", hp: 168, atk: 30, spd: 29, form: "humanoid", species: "frost", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["毒針", 240, "dark"], s2: ["偽善の笑顔", 220, "faker"] });
}
export const BOTAMO_NAMES = ["ボタモ", "Botamo"];
export function botamoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "鋼鉄ボディ", classId: "monster", elementId: "metal", subElementId: "battle", hp: 175, atk: 30, spd: 20, form: "beast", species: "botamo", skin: "#ffe0d0", hair: "#2a2018", primary: "#f4c92f", secondary: "#ffffff", accent: "#f4c92f", s1: ["ボタモバリア", 230, "metal"], s2: ["鋼鉄ボディ", 220, "earth"] });
}
export const MAGETTA_NAMES = ["マゲッタ", "Magetta"];
export function magettaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "メタルマンの戦士", classId: "monster", elementId: "metal", subElementId: "flame", hp: 180, atk: 32, spd: 21, form: "beast", species: "magetta", skin: "#ffe0d0", hair: "#2a2018", primary: "#c0c8d4", secondary: "#ffffff", accent: "#c0c8d4", s1: ["溶岩噴出", 250, "flame"], s2: ["メタルボディ", 230, "metal"] });
}
export const JIREN_NAMES = ["ジレン", "Jiren"];
export function jirenCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "最強の戦士ジレン", classId: "hero", elementId: "battle", subElementId: "flame", hp: 185, atk: 38, spd: 33, form: "humanoid", species: "jiren", skin: "#ffe0d0", hair: "#2a2018", primary: "#d92b3a", secondary: "#ffffff", accent: "#d92b3a", s1: ["パワーインパクト", 280, "battle"], s2: ["ジレンの瞑想", 250, "flame"] });
}
export const TOPPO_NAMES = ["トッポ", "Toppo"];
export function toppoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "破壊神候補トッポ", classId: "hero", elementId: "battle", subElementId: "dark", hp: 180, atk: 35, spd: 28, form: "humanoid", species: "toppo", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8542a", secondary: "#ffffff", accent: "#e8542a", s1: ["ジャスティスフラッシュ", 260, "battle"], s2: ["破壊の力", 250, "dark"] });
}
export const DYSPO_NAMES = ["ディスポ", "Dyspo"];
export function dyspoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "音速の戦士ディスポ", classId: "hero", elementId: "wind", subElementId: "battle", hp: 168, atk: 32, spd: 37, form: "humanoid", species: "dyspo", skin: "#ffe0d0", hair: "#2a2018", primary: "#9a7bff", secondary: "#ffffff", accent: "#9a7bff", s1: ["超音速キック", 260, "wind"], s2: ["正義の疾走", 240, "battle"] });
}
export const GOWASU_NAMES = ["ゴワス", "Gowasu"];
export function gowasuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "第10宇宙の界王神", classId: "mage", elementId: "light", subElementId: "faker", hp: 160, atk: 27, spd: 23, form: "humanoid", species: "gowasu", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["神の教え", 230, "light"], s2: ["神チューブ", 210, "faker"] });
}
export const ZAMASU_NAMES = ["ザマス", "Zamasu"];
export function zamasuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "北の界王ザマス", classId: "mage", elementId: "dark", subElementId: "light", hp: 168, atk: 32, spd: 30, form: "humanoid", species: "zamasu", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["神烈斬", 260, "dark"], s2: ["人間ゼロ計画", 240, "dark"] });
}
export const GOKUBLACK_NAMES = ["ゴクウブラック", "ブラック", "Goku Black"];
export function gokublackCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "薔薇の超サイヤ人", classId: "hero", elementId: "dark", subElementId: "battle", hp: 175, atk: 35, spd: 32, form: "humanoid", species: "gokublack", skin: "#ffe0d0", hair: "#2a2018", primary: "#23232e", secondary: "#ffffff", accent: "#23232e", s1: ["神烈斬・薔薇", 270, "dark"], s2: ["ブラックかめはめ波", 260, "dark"] });
}
export const FUSEDZAMASU_NAMES = ["合体ザマス", "Fused Zamasu"];
export function fusedzamasuCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "合体した神", classId: "mage", elementId: "dark", subElementId: "light", hp: 178, atk: 36, spd: 31, form: "humanoid", species: "fusedzamasu", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["絶対の雷", 270, "dark"], s2: ["神の裁き", 110, "light"] });
}
export const MORO_NAMES = ["モロ", "Moro"];
export function moroCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "星喰いのモロ", classId: "mage", elementId: "dark", subElementId: "faker", hp: 180, atk: 35, spd: 27, form: "humanoid", species: "moro", skin: "#ffe0d0", hair: "#2a2018", primary: "#26355e", secondary: "#ffffff", accent: "#26355e", s1: ["星のエネルギー吸収", 270, "dark"], s2: ["モロの魔法", 250, "dark"] });
}
export const MEERUS_NAMES = ["メルス", "Merus", "Meeru"];
export function meerusCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "銀河パトロール", classId: "hero", elementId: "light", subElementId: "battle", hp: 168, atk: 33, spd: 34, form: "humanoid", species: "meerus", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["パトロール射撃", 250, "light"], s2: ["見習い天使の力", 240, "light"] });
}
export const GRANOLAH_NAMES = ["グラノラ", "Granolah"];
export function granolahCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "復讐の狙撃手", classId: "assassin", elementId: "battle", subElementId: "dark", hp: 172, atk: 33, spd: 33, form: "humanoid", species: "granolah", skin: "#ffe0d0", hair: "#2a2018", primary: "#2e7d32", secondary: "#ffffff", accent: "#2e7d32", s1: ["狙撃の一発", 260, "battle"], s2: ["復讐の力", 240, "dark"] });
}
export const ELEC_NAMES = ["エレク", "Elec"];
export function elecCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ヒータの首領", classId: "mage", elementId: "dark", subElementId: "faker", hp: 170, atk: 31, spd: 28, form: "humanoid", species: "elec", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["首領の策謀", 250, "dark"], s2: ["ヒータの野望", 230, "dark"] });
}
export const CHEELAI_NAMES = ["チライ", "Cheelai"];
export function cheelaiCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "フリーザ軍の女性兵士", classId: "hero", elementId: "wind", subElementId: "battle", hp: 158, atk: 26, spd: 29, form: "humanoid", species: "cheelai", skin: "#ffe0d0", hair: "#2a2018", primary: "#3ecf5a", secondary: "#ffffff", accent: "#3ecf5a", s1: ["チライの機転", 220, "wind"], s2: ["兵士の銃", 210, "battle"] });
}
export const LEMO_NAMES = ["レモ", "Lemo"];
export function lemoCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ベテラン兵士レモ", classId: "hero", elementId: "normal", subElementId: "battle", hp: 160, atk: 25, spd: 24, form: "humanoid", species: "lemo", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8862a", secondary: "#ffffff", accent: "#e8862a", s1: ["ベテランの経験", 220, "normal"], s2: ["兵士の支援", 200, "battle"] });
}
