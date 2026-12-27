// nda-subete-ubaune-v1 スベテ・ウバウネ効果表（タマシイスイトルネ遠単・30%恐怖・与ダメ30%回復はbattle側、スベテホロビルネ遠全・各10%恐怖・CT5、ナニカウバウネはターン終了時battle側subeteUbauneSteal）
export const SUBETE_UBAUNE_EFFECTS: Record<string, any> = {
  "subete-ubaune": { kind: "subeteUbauneSteal", abilityName: "ナニカウバウネ", s1: "タマシイスイトルネ", s1Status: "恐怖", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "スベテホロビルネ", s2Status: "恐怖", s2Chance: 10, s2Range: "遠", s2Scope: "全", s2Ct: 5 },
};
