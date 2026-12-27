// nda-yveltal-v2 イベルタル効果表（デスウイング遠単CTなし・与ダメ30%回復はbattle側、ぼうふう遠全CT2・各10%混乱、ダークオーラは自身ダークネス威力15%上昇＋状態異常相手クリティカル率上昇をbattle側で処理）
export const YVELTAL_EFFECTS: Record<string, any> = {
  "yveltal": { kind: "yveltalDarkAura", abilityName: "ダークオーラ", s1: "デスウイング", s1Status: null, s1Chance: 0, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "ぼうふう", s2Status: "混乱", s2Chance: 10, s2Range: "遠", s2Scope: "全", s2Ct: 2 },
};
