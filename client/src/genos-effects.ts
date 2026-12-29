// nda-genos-v2 ジェノス効果表（焼却砲遠単CTなし・30%やけど、超螺旋焼却砲遠全CT2・各10%やけど、バトルモードはターン開始時30%でこうげき・すばやさ1段階上昇をbattle側 beginRound で処理）
export const GENOS_EFFECTS: Record<string, any> = {
  "genos": { kind: "genosBattleMode", abilityName: "バトルモード", s1: "焼却砲", s1Status: "やけど", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "超螺旋焼却砲", s2Status: "やけど", s2Chance: 10, s2Range: "遠", s2Scope: "全", s2Ct: 2 },
};
