// nda-serperior-v2 ジャローダ効果表（へびにらみは遠単・必ず麻痺、リーフストームは遠単CT1で自己こうげき2段階ダウン→あまのじゃく反転はbattle側）
export const SERPERIOR_EFFECTS: Record<string, any> = {
  "serperior": { kind: "serperiorContrary", abilityName: "あまのじゃく", s1: "へびにらみ", s1Status: "麻痺", s1Chance: 100, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "リーフストーム", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "単", s2Ct: 1 },
};
