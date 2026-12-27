// nda-iris-bw2-v2 CTなし（未來指示「アイリスのわざにCTつけないで」）
// nda-iris-bw2-v1 アイリス（ポケモンBW2）効果表（りゅうのまい2段階上昇・オノノクス演出はbattle側 useIrisDragonDance、
// りゅうのはどうのクリティカル・サザンドラ演出はbattle側 irisBw2CritChance／zetsuOnHit、
// チャンピオンの威厳 HP30%以下与ダメ80%アップはbattle側 rikyuDamageMult）
export const IRIS_BW2_EFFECTS: Record<string, any> = {
  "iris-bw2": { kind: "irisBw2Champion", abilityName: "チャンピオンの威厳", s1: "りゅうのまい", s1Status: null, s1Chance: 0, s1Range: "近", s1Scope: "自身", s1Ct: 0, s2: "りゅうのはどう", s2Status: null, s2Chance: 0, s2Range: "遠", s2Scope: "単", s2Ct: 0 },
};
