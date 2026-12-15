// @ts-nocheck
// Re:ゼロから始める異世界生活
// カードデータ（作品別ファイル。旧 generate.ts L7813-L7950）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard, sceneForElement } from "../card-core";
import type { GeneratedCard } from "../card-core";

// ---- Re:ゼロから始める異世界生活 -------------------------------------------
// Fixed SP cards with generated full-card art in sprite.tsx FULL_CARD_ART.
export const SUBARU_NAMES = ["ナツキ・スバル", "スバル", "Subaru Natsuki", "Natsuki Subaru"];
// スバル: 二つ名「参上！！」. His old 死に戻り move is now the
// yin-magic シャマク (70, 近・全): it obstructs every enemy's
// recognition and can leave them 幻状態 for 3 turns at a low
// chance (battle.tsx). 死に戻り itself is his ability: once per
// battle, dying rewinds the fight to the previous turn.
export function subaruCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "参上！！",
    classId: "hero",
    elementId: "faker",
    rarity: "sp",
    hp: 160,
    atk: 26,
    intel: 22,
    def: 18,
    spd: 27,
    skill1Name: "シャマク",
    skill1Power: 70,
    skill1Desc: "初めて使えた陰魔法で敵全体の認識を阻害する。低確率で3ターンの間幻状態にする",
    skill1Element: "dark",
    skill2Name: "インビジブル・プロヴィデンス",
    skill2Power: 220,
    skill2Desc: null,
    skill2Element: "dark",
    abilityName: "死に戻り",
    abilityDesc: "1度だけ、死ぬと前のターンに戻る",
    subElementId: "dark",
    appearance: {
      species: "subaru",
      form: "humanoid",
      skin: "#ffe0d0",
      hairStyle: 0,
      hair: "#2a2018",
      primary: "#23232e",
      secondary: "#ffffff",
      accent: "#23232e",
      headgear: "none",
      weapon: "none",
      back: "none",
      eye: "#20242e",
    },
    scene: sceneForElement("faker"),
  };
}
export const EMILIA_NAMES = ["エミリア", "Emilia"];
export function emiliaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "銀髪のハーフエルフ", classId: "mage", elementId: "ice", subElementId: "light", hp: 160, atk: 30, spd: 26, form: "humanoid", species: "emilia", skin: "#ffe0d0", hair: "#2a2018", primary: "#bcd2e8", secondary: "#ffffff", accent: "#bcd2e8", s1: ["氷結魔法", 250, "ice"], s2: ["精霊術師の加護", 220, "light"] });
}
export const REM_NAMES = ["レム", "Rem"];
export function remCard(name: string): GeneratedCard {
  return {
    ...extraFixedCard(name, { epithet: "鬼のメイド", classId: "hero", elementId: "battle", subElementId: "water", hp: 155, atk: 30, spd: 28, form: "humanoid", species: "rem", skin: "#ffe0d0", hair: "#2a2018", primary: "#7cc7ff", secondary: "#ffffff", accent: "#7cc7ff", s1: ["モーニングスター", 250, "battle"], s2: ["鬼化", 240, "dark"] }),
    abilityName: "いいえ、ゼロから",
    abilityDesc: "死に戻り後のナツキ・スバルが致命傷を受けても、1度だけHP1で耐える",
  };
}
export const RAM_NAMES = ["ラム", "Ram"];
export function ramCard(name: string): GeneratedCard {
  return {
    ...extraFixedCard(name, { epithet: "毒舌メイド", classId: "mage", elementId: "wind", subElementId: "battle", hp: 150, atk: 28, spd: 27, form: "humanoid", species: "ram", skin: "#ffe0d0", hair: "#2a2018", primary: "#f49ac1", secondary: "#ffffff", accent: "#f49ac1", s1: ["風魔法・エル・フーラ", 240, "wind"], s2: ["千里眼", 0, "faker"] }),
    skill2Desc: "生き物の眼を借りて、このターン中、遠距離攻撃を回避する",
  };
}
export const BEATRICE_NAMES = ["ベアトリス", "Beatrice"];
export function beatriceCard(name: string): GeneratedCard {
  return { ...extraFixedCard(name, { epithet: "禁書庫の司書", classId: "mage", elementId: "faker", subElementId: "dark", hp: 145, atk: 29, spd: 24, form: "humanoid", species: "beatrice", skin: "#ffe0d0", hair: "#2a2018", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["シャマク", 70, "dark"], s2: ["陰魔法・ミーニャ", 230, "dark"] }), abilityName: "E・M・T", abilityDesc: "パーティにスバルがいると、1度だけ2人にかかる状態異常を無効化する" };
}
export const ROSWAAL_NAMES = ["ロズワール・L・メイザース", "ロズワール", "Roswaal"];
export function roswaalCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "辺境伯の魔法使い", classId: "mage", elementId: "flame", subElementId: "faker", hp: 175, atk: 33, spd: 25, form: "humanoid", species: "roswaal", skin: "#ffe0d0", hair: "#2a2018", primary: "#5e2a8a", secondary: "#ffffff", accent: "#5e2a8a", s1: ["火炎魔法", 250, "flame"], s2: ["道化の策謀", 230, "faker"] });
}
export const PUCK_NAMES = ["パック", "Puck"];
export function puckCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "終焉の獣", classId: "monster", elementId: "ice", subElementId: "lovely", hp: 140, atk: 28, spd: 30, form: "beast", species: "puck", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["氷の精霊術", 240, "ice"], s2: ["終焉の咆哮", 230, "ice"] });
}
export const ECHIDNA_NAMES = ["エキドナ", "Echidna"];
export function echidnaCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "強欲の魔女", classId: "mage", elementId: "dark", subElementId: "faker", hp: 165, atk: 32, spd: 26, form: "humanoid", species: "echidna", skin: "#ffe0d0", hair: "#2a2018", primary: "#e8ecf2", secondary: "#ffffff", accent: "#e8ecf2", s1: ["知識の渇望", 250, "dark"], s2: ["お茶会の誘い", 220, "faker"] });
}
export const REINHART_NAMES = ["ラインハルト・ヴァン・アストレア", "ラインハルト", "Reinhard"];
// ラインハルト is SPLR: HP 270 (above the usual 200 cap, as SPLR
// allows), こうげき 40, すばやさ 49, ブレイブ・ホーリー.
// 剣聖の一撃 (240, 近・単) and 授かった — a random blessing:
// こうげき or すばやさ +3 stages for 3 turns, a guard that
// nullifies status ailments, or a blessing that heals 1/3 of
// max HP at every round's end (battle.tsx's useBlessing).
// His ability 不死鳥の加護 revives him once at 1 HP and is
// then replaced by 続・不死鳥の加護, which revives him once
// more (battle.tsx's tryPhoenixRevive).
export function reinhartCard(name: string): GeneratedCard {
  return {
    name,
    epithet: "剣聖",
    classId: "swordsman",
    elementId: "brave",
    rarity: "splr",
    hp: 270,
    atk: 40,
    intel: 30,
    def: 24,
    spd: 49,
    skill1Name: "剣聖の一撃",
    skill1Power: 240,
    skill1Desc: "剣聖の渾身の一撃",
    skill1Element: "brave",
    skill2Name: "授かった",
    skill2Power: 0,
    skill2Desc: "ランダムに、こうげきかすばやさが3ターンの間3段階上がるか、状態異常を無効にする加護か、毎ターンHPが1/3回復する加護のいずれかを得る",
    skill2Element: "light",
    abilityName: "不死鳥の加護",
    abilityDesc: "1度死ぬとHP1で復活する。復活すると「続・不死鳥の加護」を得る",
    subElementId: "light",
    appearance: {
      species: "reinhart",
      form: "humanoid",
      skin: "#ffe0d0",
      hairStyle: 0,
      hair: "#d92b3a",
      primary: "#ffffff",
      secondary: "#26355e",
      accent: "#d92b3a",
      headgear: "none",
      weapon: "sword",
      back: "none",
      eye: "#3a6ac4",
    },
    scene: sceneForElement("brave"),
  };
}
export const FELT_NAMES = ["フェルト", "Felt"];
export function feltCard(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "盗賊の少女", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 145, atk: 27, spd: 35, form: "humanoid", species: "felt", skin: "#ffe0d0", hair: "#2a2018", primary: "#f6e3a1", secondary: "#ffffff", accent: "#f6e3a1", s1: ["風の疾走", 230, "wind"], s2: ["盗賊の短剣", 210, "battle"] });
}
