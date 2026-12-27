// nda-linnay-v1 リンネー効果表（登場時全体こうげき上昇・常時クリティカル・わざ2味方バフはbattle側、混乱・幻はs1/s2Status）
export const LINNAY_EFFECTS: Record<string, any> = {
  linnay: { kind: "linnayPrismatic", abilityName: "プリズマティック・カラー", s1: "リンネー流イマジネーション", s1Status: "混乱", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "ダイナマイト・スプレー", s2Status: "幻", s2Chance: 10, s2Range: "遠", s2Scope: "全", s2Ct: 2 },
};
