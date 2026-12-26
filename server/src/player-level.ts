// プレイヤーレベル・称号 (nda-player-level-v1, 2026-12-19)
// レベル1〜100。経験値はバトル・ガチャ新規入手・毎日
// ログインで入手し、レベルアップでCP・ガチャチケット、
// 5レベルごとに称号がもらえる。称号枠の絵はクライアント
// (client/src/player-level.tsx) が同じIDで持つ。

import { parseWorkTitleId } from "./work-titles";

export const PLAYER_LEVEL_MAX = 100;

export type PlayerTitle = { id: string; level: number; name: string };

export const PLAYER_TITLES: PlayerTitle[] = [
  { id: "lv1", level: 1, name: "はじめの一歩" },
  { id: "lv5", level: 5, name: "ガチャ見習い" },
  { id: "lv10", level: 10, name: "カードコレクター" },
  { id: "lv15", level: 15, name: "バトルルーキー" },
  { id: "lv20", level: 20, name: "勝利の星" },
  { id: "lv25", level: 25, name: "ドット職人" },
  { id: "lv30", level: 30, name: "アリーナの常連" },
  { id: "lv35", level: 35, name: "虹色の召喚士" },
  { id: "lv40", level: 40, name: "金色の覇者" },
  { id: "lv45", level: 45, name: "伝説の決闘者" },
  { id: "lv50", level: 50, name: "王冠の勇者" },
  { id: "lv55", level: 55, name: "龍を従える者" },
  { id: "lv60", level: 60, name: "星屑の王者" },
  { id: "lv65", level: 65, name: "幻のマスター" },
  { id: "lv70", level: 70, name: "天空の覇王" },
  { id: "lv75", level: 75, name: "時の支配者" },
  { id: "lv80", level: 80, name: "神話の英雄" },
  { id: "lv85", level: 85, name: "宇宙の皇帝" },
  { id: "lv90", level: 90, name: "創造神の加護" },
  { id: "lv95", level: 95, name: "究極のレジェンド" },
  { id: "lv100", level: 100, name: "ネームドットアリーナの神" },
  { id: "lucky", level: 1, name: "ラッキーマン" }, // nda-victory-chest-v1 宝箱限定
  { id: "sandbag", level: 1, name: "サンドバック" }, // nda-sandbag-title-v1 10回敗北
  { id: "takada-god", level: 1, name: "神を召喚せし者" }, // nda-takada-title-v1 高田健志初入手
  { id: "yaju-inmu", level: 1, name: "淫夢厨" }, // nda-yaju-inmu-v1 野獣先輩初入手
];

export function titleById(id: string | null | undefined): PlayerTitle {
  const found = PLAYER_TITLES.find((t) => t.id === id);
  if (found) return found;
  const wt = parseWorkTitleId(id);
  if (wt) return { id: id!, level: 0, name: wt.name };
  return PLAYER_TITLES[0]!;
}

/** そのレベルに上がるまでの累計経験値。 */
export function expForLevel(level: number): number {
  const n = Math.max(1, Math.min(PLAYER_LEVEL_MAX, level)) - 1;
  // 次のレベルまで 30 + 10*(lv-1)。Lv100まで累計約52,000。
  return 30 * n + 5 * n * (n - 1);
}

export function levelFromExp(exp: number): number {
  let level = 1;
  while (level < PLAYER_LEVEL_MAX && exp >= expForLevel(level + 1)) level++;
  return level;
}

export type LevelProgress = {
  level: number;
  exp: number;
  expInLevel: number;
  expToNext: number | null;
};

export function levelProgress(expRaw: number): LevelProgress {
  const exp = Math.max(0, Math.floor(expRaw || 0));
  const level = levelFromExp(exp);
  const base = expForLevel(level);
  return {
    level,
    exp,
    expInLevel: exp - base,
    expToNext: level >= PLAYER_LEVEL_MAX ? null : expForLevel(level + 1) - base,
  };
}

/** レベルアップ1回分の報酬。 */
export function levelUpReward(level: number): { cp: number; tickets: number } {
  return {
    cp: 50 + level * 10,
    tickets: level % 5 === 0 ? 5 : 1,
  };
}

export type ExpAward = {
  expGained: number;
  levelBefore: number;
  levelAfter: number;
  cpGained: number;
  ticketsGained: number;
  newTitleIds: string[];
};

export function expAward(expBefore: number, gained: number): ExpAward {
  const before = levelFromExp(Math.max(0, expBefore));
  const after = levelFromExp(Math.max(0, expBefore) + Math.max(0, gained));
  let cp = 0;
  let tickets = 0;
  for (let lv = before + 1; lv <= after; lv++) {
    const r = levelUpReward(lv);
    cp += r.cp;
    tickets += r.tickets;
  }
  return {
    expGained: Math.max(0, gained),
    levelBefore: before,
    levelAfter: after,
    cpGained: cp,
    ticketsGained: tickets,
    newTitleIds: PLAYER_TITLES.filter(
      (t) => t.level > before && t.level <= after,
    ).map((t) => t.id),
  };
}
