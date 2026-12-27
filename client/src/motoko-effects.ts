// nda-motoko-v1 草薙素子効果表（乃木憂助仕様、熱光学迷彩の回避・クリティカル上昇はbattle側、封印・ひるみはs1/s2Status）
export const MOTOKO_EFFECTS: Record<string, any> = {
  "motoko-kusanagi": { kind: "motokoThermoOptic", abilityName: "熱光学迷彩", s1: "ゴーストハック", s1Status: "封印", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "義体の格闘", s2Status: "ひるみ", s2Chance: 30, s2Range: "近", s2Scope: "単", s2Ct: 3 },
};
