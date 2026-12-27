// nda-shisa-v2 シーサー効果表（郎のラーメン近・味方全体回復CT2、締めのステーキ近単・30%興奮、魔除けの守りはbattle側）
// わざ1は全体回復のため近/遠表示なし（isHealSkillで全体のみ表示）。s1Rangeは内部用。
export const SHISA_EFFECTS: Record<string, any> = {
  "shisa": { kind: "shisaMayoke", abilityName: "魔除けの守り", s1: "郎のラーメン", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "全", s1Ct: 2, s2: "締めのステーキ", s2Status: "興奮", s2Chance: 30, s2Range: "近", s2Scope: "単", s2Ct: 0 },
};
