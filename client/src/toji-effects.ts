// nda-toji-v2 伏黒甚爾効果表（釈魂刀近単CTなし・30%ひるみ、天逆鉾・万里ノ鎖遠全CT2・各10%封印、天与呪縛・フィジカルギフテッドはターン開始時30%でこうげき・すばやさ1段階上昇をbattle側 beginRound で処理）
export const TOJI_EFFECTS: Record<string, any> = {
  "jjktoji": { kind: "tojiPhysicalGifted", abilityName: "天与呪縛・フィジカルギフテッド", s1: "釈魂刀（しゃくこんとう）", s1Status: "ひるみ", s1Chance: 30, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "天逆鉾・万里ノ鎖（あまのさかほこ・ばんりのくさり）", s2Status: "封印", s2Chance: 10, s2Range: "遠", s2Scope: "全", s2Ct: 2 },
};
