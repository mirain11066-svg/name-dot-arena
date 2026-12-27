// nda-koraidon-v2 コライドン効果表（アクセルブレイク近単・30%ひるみ、フレアドライブ近単・30%やけどCT1）
// 弱点で威力30%上昇・ファイア威力15%上昇・反動・登場時こうげき上昇はbattle側。
export const KORAIDON_EFFECTS: Record<string, any> = {
  "koraidon": { kind: "koraidonOrichalcum", abilityName: "ひひいろのこどう", s1: "アクセルブレイク", s1Status: "ひるみ", s1Chance: 30, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "フレアドライブ", s2Status: "やけど", s2Chance: 30, s2Range: "近", s2Scope: "単", s2Ct: 1 },
};
