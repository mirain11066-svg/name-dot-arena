// nda-zenitsu-v1 我妻善逸効果表（乃木憂助仕様、覚醒変身・こうげき+15%・クリティカル・回避・必中・神速後すばやさダウンはbattle側。覚醒後はわざ2が火雷神に変わり、わざ3はない）
export const ZENITSU_EFFECTS: Record<string, any> = {
  kimetsu002: { kind: "zenitsuSleepAwaken", abilityName: "眠りの集中・覚醒", s1: "雷の呼吸 壱ノ型・霹靂一閃", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "霹靂一閃・神速", s2Status: "麻痺", s2Chance: 30, s2Range: "近", s2Scope: "単", s2Ct: 4 },
  "zenitsu-awakened": { kind: "zenitsuAwakenedFocus", abilityName: "覚醒の集中", s1: "雷の呼吸 壱ノ型・霹靂一閃", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "雷の呼吸 漆ノ型・火雷神", s2Status: "麻痺", s2Chance: 30, s2Range: "近", s2Scope: "単", s2Ct: 5 },
};
