// nda-drum-vivant-v2 ドラム（VIVANT）効果表（翻訳アプリの声遠単CTなし・30%混乱、暴走運転近単CT1・30%ひるみ、SNSの情報網は登場時味方全体すばやさ1段階上昇＋味方の状態異常30%回復をbattle側で処理）
export const DRUM_EFFECTS: Record<string, any> = {
  "drum": { kind: "drumSnsNetwork", abilityName: "SNSの情報網", s1: "翻訳アプリの声", s1Status: "混乱", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 0, s2: "暴走運転", s2Status: "ひるみ", s2Chance: 30, s2Range: "近", s2Scope: "単", s2Ct: 1 },
};
