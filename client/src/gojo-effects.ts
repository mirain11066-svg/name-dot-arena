// nda-gojo-v2 五条悟効果表（虚式・茈遠単CT1・30%封印、領域展開・無量空処遠全CT2・各10%恐怖、無下限呪術・六眼は攻撃を受けた時30%でダメージ無効をbattle側 rkEvadeChance で処理）
export const GOJO_EFFECTS: Record<string, any> = {
  "jjkgojo": { kind: "gojoMukagen", abilityName: "無下限呪術・六眼", s1: "虚式・茈（きょしき・むらさき）", s1Status: "封印", s1Chance: 30, s1Range: "遠", s1Scope: "単", s1Ct: 1, s2: "領域展開・無量空処（りょういきてんかい・むりょうくうしょ）", s2Status: "恐怖", s2Chance: 10, s2Range: "遠", s2Scope: "全", s2Ct: 2 },
};
