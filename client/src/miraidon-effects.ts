// nda-miraidon-v2 ミライドン効果表（イナズマドライブ遠単・30%麻痺、りゅうのはどう遠単CT1）
// 弱点で威力30%上昇・エレキ威力15%上昇・クリティカル率上昇・登場時こうげき上昇はbattle側。
export const MIRAIDON_EFFECTS: Record<string, any> = {
  "miraidon": { kind: "miraidonHadron", abilityName: "ハドロンエンジン", s1: "イナズマドライブ", s1Status: "麻痺", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "りゅうのはどう", s2Range: "遠", s2Scope: "単", s2Ct: 1 },
};
