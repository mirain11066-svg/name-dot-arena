// nda-yvonne-v1 イヴォンヌ効果表（ひえひえビーム・β型遠単CTなし・30%凍結、アイスシューター遠全CT2・各10%凍結、氷点は凍結相手へクリティカル率大きく上昇＋ターン終了時30%で相手1体凍結をbattle側で処理）
export const YVONNE_EFFECTS: Record<string, any> = {
  "efyvonne": { kind: "yvonneFreezing", abilityName: "氷点", s1: "ひえひえビーム・β型", s1Status: "凍結", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "アイスシューター", s2Status: "凍結", s2Chance: 10, s2Range: "遠", s2Scope: "全", s2Ct: 2 },
};
