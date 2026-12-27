// nda-motsuaki-gaki-v1 もつあきのガキ効果表（これ僕のぉおおお！近単CTなし・20%で相手の能力上昇をすべて奪う、ヘコヘコ近単CTなし・30%拘束、剥き出しの欲望は相手の能力上昇に合わせて自分も同じ能力上昇＋その度に最大HP2%ダメージをbattle側で処理）
export const MOTSUAKI_GAKI_EFFECTS: Record<string, any> = {
  "motsugaki": { kind: "motsuDesire", abilityName: "剥き出しの欲望", s1: "これ僕のぉおおお！", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "ヘコヘコ", s2Status: "拘束", s2Chance: 30, s2Range: "近", s2Scope: "単", s2Ct: 0 },
};
