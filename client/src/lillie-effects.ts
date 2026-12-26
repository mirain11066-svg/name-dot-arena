// nda-lillie-v1 リーリエ効果表（半減・ターン終了回復・全体回復・こうげきダウンはbattle側）
// わざ2は全体回復のため近/遠表示なし（isHealSkillで全体のみ表示）。s2Rangeは内部用。
export const LILLIE_EFFECTS: Record<string, any> = {
  pkhuririe: { kind: "lillieProtectHoshigumo", abilityName: "ほしぐもちゃんを守る", s1: "ムーンフォース", s1Status: null, s1Chance: 0, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "ほしぐもちゃんのテレポート", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 4 },
};
