// nda-cofagrigus-v2 デスカーン効果表（たたりめは遠単CT1・状態異常相手へ威力2倍はbattle側cofagrigusHexLift、おにびは遠単・必ずやけど、ミイラ35%もbattle側）
export const COFAGRIGUS_EFFECTS: Record<string, any> = {
  "cofagrigus": { kind: "cofagrigusMummy", abilityName: "ミイラ", s1: "たたりめ", s1Status: null, s1Chance: 0, s1Range: "遠", s1Scope: "単", s1Ct: 1, s2: "おにび", s2Status: "やけど", s2Chance: 100, s2Range: "遠", s2Scope: "単", s2Ct: 0 },
};
