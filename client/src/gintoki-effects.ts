// nda-gintoki-v1 坂田銀時効果表（乃木憂助仕様、護るべきもの・反撃・糖分補給・critはbattle側）
// わざ2は全体回復のため近/遠表示なし（isHealSkillで全体のみ表示）。s2Rangeは内部用。
export const GINTOKI_EFFECTS: Record<string, any> = {
  gtgintoki: { kind: "gintokiProtect", abilityName: "護るべきもの", s1: "洞爺湖の一閃", s1Status: "ひるみ", s1Chance: 30, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "糖分補給", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 4 },
};
