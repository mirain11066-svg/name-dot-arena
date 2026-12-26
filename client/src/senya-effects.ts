// nda-senya-v1 セーニャ効果表（最終版、覚醒・ターン終了回復・追加ベホマラーはbattle側）
export const SENYA_EFFECTS: Record<string, any> = {
  serena: { kind: "senyaTwinAwaken", abilityName: "双子の絆・覚醒", s1: "ホーリーライト", s1Status: "封印", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "ベホマラー", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "全", s2Ct: 4 },
  "serena-awakened": { kind: "senyaLambdaPrayer", abilityName: "ラムダの祈り", s1: "メラガイアー", s1Status: "やけど", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "バギムーチョ", s2Status: "出血", s2Chance: 10, s2Range: "遠", s2Scope: "全", s2Ct: 5 },
};
