// nda-anarchy-stocking-v1 アナーキー・ストッキング効果表（クリティカルはbattle側 anarchyCritChance、ターン終了回復はgenericTurnEndRegen、ひるみ・やけどはs1/s2Status）
export const ANARCHY_STOCKING_EFFECTS: Record<string, any> = {
  "anarchy-stocking": { kind: "anarchySweetAngel", abilityName: "甘党の天使", s1: "ストライプI & II", s1Status: "ひるみ", s1Chance: 30, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "ホネコネコの火炎", s2Status: "やけど", s2Chance: 10, s2Range: "遠", s2Scope: "全", s2Ct: 5 },
};
