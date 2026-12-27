// nda-steelix-v2 ハガネール効果表（がんじょうはbattle側の汎用判定、アイアンテール30%ぼうぎょ1段階ダウン・すなじごく各10%すばやさ1段階ダウンはbattle側 zetsuOnHit、わざ2は近全で表示・実効とも全体。species steelixのままメガルート維持、メガ側species megasteelixとは別）
export const STEELIX_EFFECTS: Record<string, any> = {
  "steelix": { kind: "steelixSturdy", abilityName: "がんじょう", s1: "アイアンテール", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "すなじごく", s2Status: null, s2Chance: 0, s2Range: "近", s2Scope: "全", s2Ct: 5 },
};
