// nda-jotaro-v1 空条承太郎効果表（ひるみは1発ごと10%をbattle側で3回判定、変身はbattle側）
export const JOTARO_EFFECTS: Record<string, any> = {
  jotaro: { kind: "jotaroStarPlatinum", abilityName: "スタープラチナ", s1: "オラオララッシュ", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "スターフィンガー", s2Status: null, s2Chance: 0, s2Range: "近", s2Scope: "単", s2Ct: 1 },
  "jotaro-world": { kind: "jotaroWorld", abilityName: "時を止める", s1: "オラオララッシュ", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "スターフィンガー", s2Status: null, s2Chance: 0, s2Range: "近", s2Scope: "単", s2Ct: 1 },
};
