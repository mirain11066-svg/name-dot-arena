// nda-runerigus-v2 デスバーン効果表（さまようたましいはbattle側 zetsuOnHit、シャドーボール30%ぼうぎょ1段階ダウンも同所、じしん各10%ひるみはs2Status、わざ2は近全で表示・実効とも全体）
export const RUNERIGUS_EFFECTS: Record<string, any> = {
  "runerigus": { kind: "runerigusWanderingSoul", abilityName: "さまようたましい", s1: "シャドーボール", s1Status: null, s1Chance: 0, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "じしん", s2Status: "ひるみ", s2Chance: 10, s2Range: "近", s2Scope: "全", s2Ct: 2 },
};
