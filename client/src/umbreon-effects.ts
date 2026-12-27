// nda-umbreon-v2 ブラッキー効果表（イカサマ近単CTなし・相手こうげきで威力上昇はbattle側、つきのひかり遠自身CT2・最大HP50%回復＋状態異常1つ回復はbattle側、せいしんりょくはひるみ無効をbattle側で処理）
export const UMBREON_EFFECTS: Record<string, any> = {
  "umbreon": { kind: "umbreonInnerFocus", abilityName: "せいしんりょく", s1: "イカサマ", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "つきのひかり", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "自身", s2Ct: 2 },
};
