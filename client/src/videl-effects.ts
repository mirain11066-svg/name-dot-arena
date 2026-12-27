// nda-videl-v1 ビーデル効果表（グレートサイヤマン2号キック近単CTなし・30%ひるみ、舞空術は威力なし遠味方全体CT1ですばやさ1段階上昇＋状態異常1つ回復をbattle側 useVidelSupport、正義感は登場時味方全体すばやさ1段階上昇＋30%回避1ターン1回をbattle側で処理）
export const VIDEL_EFFECTS: Record<string, any> = {
  "videl": { kind: "videlJustice", abilityName: "正義感", s1: "グレートサイヤマン2号キック", s1Status: "ひるみ", s1Chance: 30, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "舞空術", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 1 },
};
