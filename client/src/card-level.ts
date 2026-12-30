// nda-card-level-v1: カードLv方式（2026-12-25）
// 全カードLv1〜100。敵と戦うとEXPが入り、出撃したデッキの
// カードが育つ。Lvはどのモードのバトルでも適用される。
//
// 保存: 端末localStorage（nda-card-level-v1）にカードIDごとに
// {lv, exp} を保存する。既存所持カードは記録がなければLv1・
// EXP0から開始し、移行でカードが消えたり壊れたりしない。
// 同じカードを重複入手しても所持は1枚にまとまる既存仕様の
// まま、その1枚のLv・EXPが維持される（重複でLvは下がらない）。
// 保存に失敗してもカード自体には一切触れない。
//
// 必要EXP（次Lvまで）: 30 + Lv×12（Lv1→2は42、Lv99→100は1218）
// EXP量はバトル側で決める（勝利55+敵Lv×3、敗北・逃走18+敵Lv、
// オンライン勝利70+敵Lv×3、降臨はスコア連動）。
//
// Lv適用後のステータス（基準値から）:
//   HP       ×(1 + 0.004×(Lv-1))   Lv100で約+40%
//   こうげき ×(1 + 0.003×(Lv-1))   Lv100で約+30%（上限60、
//                                    サイタマ等の99はそのまま）
//   ぼうぎょ +floor((Lv-1)/8)       Lv100で+12（defenseOf側）
//   すばやさ ×(1 + 0.0015×(Lv-1))  Lv100で約+15%
// ステータス上限もLv方式に合わせて再設計（2026-12-25追加指示）:
//   HP上限2000（旧1300はLv1基準値の上限。LR Lv100で約1820）
//   こうげき上限60 / ぼうぎょ上限60（基準48+Lv12）/ すばやさ上限70
// サイタマ（99）や合体形態（HP2015）等の個別指定例外はそのまま。
// 敵も同じLv倍率で伸びるので、同Lv同士では一方的にならない。

export type CardLevelInfo = { lv: number; exp: number };
export type CardExpResult = {
  id: number;
  name: string;
  gained: number;
  lvBefore: number;
  lvAfter: number;
  expBefore: number;
  needBefore: number | null;
  expAfter: number;
  needNext: number | null;
};

const KEY = "nda-card-level-v1";
export const CARD_LV_MAX = 100;

let cache: Record<string, CardLevelInfo> | null = null;
// nda-card-level-unify-v1: Lv/EXPの単一の正はこの記録。
// 保存済みEXPが次Lv分を超えていたらLvへ繰り上げて直し、
// 全画面（サムネ・詳細・デッキ合計HP・バトル）が同じ値を読む。
let levelVersion = 0;
export function cardLevelVersion(): number { return levelVersion; }
export function subscribeCardLevel(fn: () => void): () => void {
  const on = () => fn();
  try { window.addEventListener("nda-card-level", on); } catch { /* ignore */ }
  return () => { try { window.removeEventListener("nda-card-level", on); } catch { /* ignore */ } };
}
function normalizeInfo(rec: CardLevelInfo): CardLevelInfo {
  let lv = clampLv(rec.lv);
  let exp = Math.max(0, Math.floor(rec.exp || 0));
  let need = expNeedForNext(lv);
  while (need != null && exp >= need) { exp -= need; lv += 1; need = expNeedForNext(lv); }
  if (lv >= CARD_LV_MAX) exp = 0;
  return { lv, exp };
}

function loadAll(): Record<string, CardLevelInfo> {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    cache = v && typeof v === "object" ? (v as Record<string, CardLevelInfo>) : {};
  } catch {
    cache = {};
  }
  return cache;
}

function saveAll(): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(cache ?? {}));
  } catch {
    /* 保存失敗でもカードは消えない（Lvだけ次回に持ち越せない） */
  }
  levelVersion += 1;
  try {
    window.dispatchEvent(new Event("nda-card-level"));
  } catch {
    /* ignore */
  }
}

export function clampLv(lv: number): number {
  if (!Number.isFinite(lv)) return 1;
  return Math.max(1, Math.min(CARD_LV_MAX, Math.floor(lv)));
}

/** 次のLvまでに必要なEXP。Lv100はnull（カンスト）。 */
export function expNeedForNext(lv: number): number | null {
  const l = clampLv(lv);
  if (l >= CARD_LV_MAX) return null;
  return 30 + l * 12;
}

export function getCardLevel(id: number): CardLevelInfo {
  if (!id || id <= 0) return { lv: 1, exp: 0 };
  const all = loadAll();
  const rec = all[String(id)];
  if (!rec) return { lv: 1, exp: 0 };
  const norm = normalizeInfo(rec);
  if (norm.lv !== rec.lv || norm.exp !== rec.exp) {
    all[String(id)] = norm;
    saveAll();
  }
  return norm;
}

/** Lv適用後のHP（デッキ合計・一覧表示の単一の正）。 */
export function leveledHp(card: { id?: number; hp: number; atk: number; spd: number }): number {
  const lv = card.id && card.id > 0 ? getCardLevel(card.id).lv : 1;
  return scaledStats(card, lv).hp;
}

/** 記録があるか（所持カードのLv表示判定用）。 */
export function hasCardLevelRecord(id: number): boolean {
  return !!id && id > 0 && !!loadAll()[String(id)];
}

/**
 * 出撃カードへEXPを配る。同じIDが重複しても1回だけ。
 * Lv100はカンストでEXPはたまらない。
 */
export function awardCardExp(
  cards: { id: number; name: string }[],
  gained: number,
): CardExpResult[] {
  const amount = Math.max(0, Math.floor(gained));
  const all = loadAll();
  const seen = new Set<number>();
  const results: CardExpResult[] = [];
  for (const c of cards) {
    if (!c || !c.id || c.id <= 0 || seen.has(c.id)) continue;
    seen.add(c.id);
    const before = getCardLevel(c.id);
    let lv = before.lv;
    let exp = before.exp + amount;
    let need = expNeedForNext(lv);
    while (need != null && exp >= need) {
      exp -= need;
      lv += 1;
      need = expNeedForNext(lv);
    }
    if (lv >= CARD_LV_MAX) exp = 0;
    all[String(c.id)] = { lv, exp };
    results.push({
      id: c.id,
      name: c.name,
      gained: amount,
      lvBefore: before.lv,
      lvAfter: lv,
      expBefore: before.exp,
      needBefore: expNeedForNext(before.lv),
      expAfter: exp,
      needNext: expNeedForNext(lv),
    });
  }
  if (results.length) saveAll();
  return results;
}

/**
 * 虹色の大結晶 (nda-rainbow-crystal-v1): カードを一気にLv100にする。
 * EXPは0（カンスト表示）。戻り値は使用前後のLv。
 */
export function setCardLevelMax(card: { id: number; name: string }): CardExpResult | null {
  if (!card || !card.id || card.id <= 0) return null;
  const before = getCardLevel(card.id);
  const all = loadAll();
  all[String(card.id)] = { lv: CARD_LV_MAX, exp: 0 };
  saveAll();
  return {
    id: card.id, name: card.name, gained: 0,
    lvBefore: before.lv, lvAfter: CARD_LV_MAX,
    expBefore: before.exp, needBefore: expNeedForNext(before.lv),
    expAfter: 0, needNext: null,
  };
}

/** Lvによるぼうぎょ加算（defenseOfから参照）。 */
export function defBonusForLv(lv: number): number {
  return Math.floor((clampLv(lv) - 1) / 8);
}

type StatLike = { hp: number; atk: number; spd: number };

/** Lv適用後のHP・こうげき・すばやさ（ぼうぎょはdefenseOf側）。 */
export function scaledStats<T extends StatLike>(base: T, lv: number): StatLike {
  const l = clampLv(lv);
  const d = l - 1;
  const hp =
    base.hp > 2000
      ? base.hp
      : Math.min(2000, Math.round(base.hp * (1 + 0.004 * d)));
  const atk =
    base.atk >= 90
      ? base.atk
      : Math.min(60, Math.round(base.atk * (1 + 0.003 * d)));
  const spd = base.spd >= 90 ? base.spd : Math.min(70, Math.round(base.spd * (1 + 0.0015 * d)));
  // nda-abs-stat-max-255-v1: ABS上限255（HP対象外）
  return { hp: Math.max(1, hp), atk: Math.max(1, Math.min(255, atk)), spd: Math.max(1, Math.min(255, spd)) };
}

export type LeveledFighter<T extends StatLike> = T & {
  cardLv: number;
  cardLvApplied: boolean;
};

/**
 * ファイターへLvを適用したコピーを返す。すでに適用済みなら
 * そのまま返す（二重適用防止）。cardLvは表示・ぼうぎょ計算用。
 */
export function applyCardLevel<T extends StatLike>(
  fighter: T,
  lv: number,
): LeveledFighter<T> {
  const cur = fighter as T & { cardLv?: number; cardLvApplied?: boolean };
  if (cur.cardLvApplied) return fighter as LeveledFighter<T>;
  const l = clampLv(lv);
  const s = scaledStats(fighter, l);
  return { ...fighter, ...s, cardLv: l, cardLvApplied: true };
}

/** ファイターに付いているLv（なければ所持記録、それもなければ1）。 */
export function fighterLv(fighter: {
  id?: number;
  cardLv?: number;
  cardLvApplied?: boolean;
}): number {
  // バトル適用済み（敵Lv・オンライン相手Lv含む）だけ cardLv を正とし、
  // 所持カード表示は保存記録を正とする（古いスナップショットの
  // cardLvでサムネと詳細が食い違わないように）。
  if (fighter.cardLvApplied && fighter.cardLv != null) return clampLv(fighter.cardLv);
  if (fighter.id && fighter.id > 0) return getCardLevel(fighter.id).lv;
  if (fighter.cardLv != null) return clampLv(fighter.cardLv);
  return 1;
}
