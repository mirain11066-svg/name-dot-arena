// nda-scorpiad-v1 紅殻魔スコルパイド効果表（デス・スコルピオ近単CTなし・30%恐怖、死毒の旋風近全CT2・各10%毒、ザオトーンはHP半分以下で状態異常全回復＋こうげき2段階上昇・1試合1回をbattle側で処理）
export const SCORPIAD_EFFECTS: Record<string, any> = {
  "dqscorpiad": { kind: "scorpiadZaotone", abilityName: "ザオトーン", s1: "デス・スコルピオ", s1Status: "恐怖", s1Chance: 30, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "死毒の旋風", s2Status: "毒", s2Chance: 10, s2Range: "近", s2Scope: "全", s2Ct: 2 },
};
