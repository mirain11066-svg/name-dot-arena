// nda-lindverne-v1 リンドヴェルヌ・サンブリンガー効果表（焼ける夜近単CTなし・30%やけど、焼ける夜・永夜の終焉近全CT2・各10%やけど、燼痕はやけど相手へクリティカル率上昇＋ターン終了時30%で相手1体やけどをbattle側で処理）
export const LINDVERNE_EFFECTS: Record<string, any> = {
  "zzlindverne": { kind: "lindverneEmber", abilityName: "燼痕", s1: "焼ける夜", s1Status: "やけど", s1Chance: 30, s1Range: "近", s1Scope: "単", s1Ct: 0, s2: "焼ける夜・永夜の終焉", s2Status: "やけど", s2Chance: 10, s2Range: "近", s2Scope: "全", s2Ct: 2 },
};
