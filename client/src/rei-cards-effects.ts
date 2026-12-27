// nda-rei-cards-v1 レイの3枚＋エレキビー／サラマンド効果表（距離・範囲・CT）
export const REI_CARDS_EFFECTS: Record<string, any> = {
  "moguraneko": { kind: "moguranekoDig", abilityName: "あなほり上手", s1: "どろんこひっかき", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "土かぶせ", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 1 },
  "tsuyotsuyo-dragon": { kind: "tsuyotsuyoFlame", abilityName: "つよつよの炎", s1: "つよつよフレイム", s1Status: null, s1Chance: 0, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "ドラゴンダイブ", s2Status: null, s2Chance: 0, s2Range: "近", s2Scope: "全", s2Ct: 2 },
  "saikyo-penguin": { kind: "saikyoStance", abilityName: "さいきょーの構え", s1: "さいきょーパンチ", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "こおりのいかく", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 1 },
  "elekibee": { kind: "elekibeeNeedle", abilityName: "麻痺針", s1: "サンダーニードル", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "いかく", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 0 },
  "salamand": { kind: "salamandFireResist", abilityName: "火耐性", s1: "火炎ブレス", s1Status: null, s1Chance: 0, s1Range: "遠", s1Scope: "全", s1Ct: 0, s2: "噛みつき", s2Status: null, s2Chance: 0, s2Range: "近", s2Scope: "単", s2Ct: 0 },
};
