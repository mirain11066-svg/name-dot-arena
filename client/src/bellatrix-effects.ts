// nda-bellatrix-v1 ベラトリックス・レストレンジ効果表（クルーシオ遠単CTなし・30%恐怖、アバダ・ケダブラ遠単CT1・30%封印、闇の帝王への忠誠はHP半分以下でこうげき2段階上昇＋クリティカル率上昇をbattle側で処理）
export const BELLATRIX_EFFECTS: Record<string, any> = {
  "bellatrix": { kind: "bellatrixLoyalty", abilityName: "闇の帝王への忠誠", s1: "クルーシオ", s1Status: "恐怖", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "アバダ・ケダブラ", s2Status: "封印", s2Chance: 30, s2Range: "遠", s2Scope: "単", s2Ct: 1 },
};
