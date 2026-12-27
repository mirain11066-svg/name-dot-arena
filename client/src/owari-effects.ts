// nda-owari-v1 尾張効果表（主砲斉射遠単CTなし・30%ひるみ、副砲弾幕遠全CT2・各10%やけど、重装甲は被弾30%半減＋HP半分以下でぼうぎょ1段階上昇・1試合1回をbattle側で処理）
export const OWARI_EFFECTS: Record<string, any> = {
  "azowari": { kind: "owariHeavyArmor", abilityName: "重装甲", s1: "主砲斉射", s1Status: "ひるみ", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "副砲弾幕", s2Status: "やけど", s2Chance: 10, s2Range: "遠", s2Scope: "全", s2Ct: 2 },
};
