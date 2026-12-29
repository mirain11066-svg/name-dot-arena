// nda-jane-doe-v2 ジェーン・ドゥ効果表（刃の舞踏近単CTなし・30%ひるみ、終幕のカーテンコール近全CT2・各10%混乱、洞察は状態異常の相手へクリティカル率上昇＋攻撃された時30%回避1ターン1回をbattle側で処理）
export const JANE_DOE_EFFECTS: Record<string, any> = {
  "zzjane": { kind: "janeInsight", abilityName: "洞察", s1: "刃の舞踏", s1Status: "ひるみ", s1Chance: 30, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "終幕のカーテンコール", s2Status: "混乱", s2Chance: 10, s2Range: "近", s2Scope: "全", s2Ct: 2 },
  "zzjane-ex": { kind: "janeExPassion", abilityName: "パッション", s1: "サルコウジャンプ", s1Status: "ひるみ", s1Chance: 30, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "ファイナルカーテン", s2Status: "混乱", s2Chance: 10, s2Range: "遠", s2Scope: "全", s2Ct: 2 }, // nda-ex-jane-formal-v1 乃木憂助正式仕様（パッションはbattle側でヒット時30%こうげき・すばやさ1段階上昇）
};
