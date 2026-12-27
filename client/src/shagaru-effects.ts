// nda-shagaru-v2 シャガルマガラ効果表（狂竜ブレス遠単・30%混乱、翼脚の叩きつけ近全・各10%ひるみCT2）
// 状態異常の相手へのクリティカル率上昇・ターン終了時30%混乱はbattle側。
export const SHAGARU_EFFECTS: Record<string, any> = {
  "mh2shagaru": { kind: "shagaruFrenzy", abilityName: "狂竜ウイルス", s1: "狂竜ブレス", s1Status: "混乱", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "翼脚の叩きつけ", s2Status: "ひるみ", s2Chance: 10, s2Range: "近", s2Scope: "全", s2Ct: 2 },
};
