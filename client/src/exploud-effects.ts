// nda-exploud-v2 バクオング効果表（ばくおんぱは遠全CT5でシールド・みがわり貫通、きあいだまは遠単CT4で20%ミス、きもったまのホラー等倍化はbattle側calcDamage）
export const EXPLOUD_EFFECTS: Record<string, any> = {
  "exploud": { kind: "exploudScrappy", abilityName: "きもったま", s1: "ばくおんぱ", s1Status: null, s1Chance: 0, s1Range: "遠", s1Scope: "全", s1Ct: 5, s2: "きあいだま", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "単", s2Ct: 4 },
};
