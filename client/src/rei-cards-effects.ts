// nda-rei-cards-v1 レイの3枚＋エレキビー／サラマンド効果表（距離・範囲・CT）
export const REI_CARDS_EFFECTS: Record<string, any> = {
  "moguraneko": { kind: "moguranekoDig", abilityName: "あなほり上手", s1: "どろんこひっかき", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "土かぶせ", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 1 },
  "tsuyotsuyo-dragon": { kind: "tsuyotsuyoFlame", abilityName: "つよつよの炎", s1: "つよつよフレイム", s1Status: null, s1Chance: 0, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "ドラゴンダイブ", s2Status: null, s2Chance: 0, s2Range: "近", s2Scope: "全", s2Ct: 2 },
  "saikyo-penguin": { kind: "saikyoStance", abilityName: "さいきょーの構え", s1: "さいきょーパンチ", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "こおりのいかく", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 1 },
  "elekibee": { kind: "elekibeeNeedle", abilityName: "麻痺針", s1: "サンダーニードル", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "いかく", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 0 },
  "salamand": { kind: "salamandFireResist", abilityName: "火耐性", s1: "火炎ブレス", s1Status: null, s1Chance: 0, s1Range: "遠", s1Scope: "全", s1Ct: 0, s2: "噛みつき", s2Status: null, s2Chance: 0, s2Range: "近", s2Scope: "単", s2Ct: 0 },

  "turtle-king": { kind: "turtleKingWisdom", abilityName: "年の功", s1: "キングスピン", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "ウォーターブレス", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 0 },
  "omatsuri-man": { kind: "omatsuriFestival", abilityName: "祭り囃子", s1: "神輿アタック", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "提灯投げ", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 1 },
  "ultra-bird": { kind: "ultraBirdRainbow", abilityName: "虹の羽衣", s1: "ウルトラダイブ", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "虹色の羽根", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 1 },
  "monster-beetle": { kind: "monsterBeetleShell", abilityName: "硬い甲殻", s1: "角突進", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "甲殻震動", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 1 }, // nda-tutorial-foes-v1
  "barbarian": { kind: "barbarianBlood", abilityName: "荒野の血", s1: "大斧振り下ろし", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "雄叫び", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 1 }, // nda-tutorial-foes-v1
}; // nda-ep2-wave2-v1 nda-tutorial-foes-v1
