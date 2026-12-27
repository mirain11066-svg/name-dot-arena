// nda-seika-za-v1 セイカ（ポケモンZA）効果表（アクアブレイク近単CTなし・30%ひるみ、MZ団の連携は威力なし遠味方全体CT2でbattle側 useConnieSupport、メガリングはHP半分以下でこうげき・すばやさ1段階上昇＋クリティカル率上昇・1試合1回をbattle側で処理）
export const SEIKA_ZA_EFFECTS: Record<string, any> = {
  "seika-za": { kind: "seikaZaMegaRing", abilityName: "メガリング", s1: "アクアブレイク", s1Status: "ひるみ", s1Chance: 30, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "MZ団の連携", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 2 },
};
