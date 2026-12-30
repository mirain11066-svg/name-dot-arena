// 世界で1枚だけ所有 (nda-world-unique-owner-v1, 2026-12-31 未來指示):
// 生成オリジナルも固定カードも、各カードにつき世界で1プレイヤー
// だけが所持できる。共有テーブル card_owners が所有権の正で、
// カード同一性は「モンスター/SP区分 + species(固定) または正規化
// 名前(オリジナル)」で決まる。同名候補は species が違うので別
// カード、同じ名前のオリジナルと固定も別カードとして扱う。
// 既存の重複所持は削除しない: 先着を所有者として記録し、既存
// 所持者はそのまま持ち続けられる（新規取得だけが止まる）。

import { and, eq } from "drizzle-orm";
import type { Ctx } from "@hatch/space-sdk";
import * as schema from "./schema";
import { canonicalNameKey } from "./canonical";

export const OWNED_BY_OTHER_MESSAGE = "既に他のプレイヤーが所持しているみたいネ。";

export class OwnedByOtherError extends Error {
  constructor() {
    super(OWNED_BY_OTHER_MESSAGE);
    this.name = "OwnedByOtherError";
  }
}

export function isOwnedByOtherError(e: unknown): boolean {
  return e instanceof OwnedByOtherError ||
    (e instanceof Error && e.message === OWNED_BY_OTHER_MESSAGE);
}

/** カード同一性キー。appearance は object / JSON文字列どちらでも可。 */
export function cardOwnerKey(card: {
  name: string;
  classId?: string | null;
  appearance?: unknown;
}): string {
  let species = "";
  let originalForced = false;
  try {
    const app = typeof card.appearance === "string"
      ? JSON.parse(card.appearance)
      : card.appearance;
    species = String(app?.species ?? "");
    originalForced = !!app?.originalForced;
  } catch { /* speciesなし扱い */ }
  const mode = card.classId === "item" ? "sp" : "monster";
  if (mode === "monster" && species && !originalForced) {
    // EX化済み（zzjane-ex等）は通常版と同じ1枚として扱う。
    const base = species === "zzjane-ex" ? "jane-doe" : species.replace(/-ex$/, "");
    return `${mode}:species:${base}`;
  }
  return `${mode}:name:${canonicalNameKey(card.name)}`;
}

/**
 * このセーブ（端末）の所有者キー。Worker は device prefix の
 * ハッシュを ctx.ownerKey で渡す。Muse space 等で無い場合は
 * プロフィールの userId、それも無ければ固定キー（単一セーブ前提）。
 */
export async function ownerKeyOf(ctx: Ctx): Promise<string> {
  const direct = (ctx as unknown as { ownerKey?: string }).ownerKey;
  if (direct) return direct;
  try {
    const db = ctx.db<typeof schema>();
    const rows = await db.select().from(schema.profile).limit(1);
    if (rows[0]?.userId) return `user:${rows[0].userId}`;
  } catch { /* fall through */ }
  return "space-owner";
}

export type OwnerRow = typeof schema.cardOwners.$inferSelect;

export async function getCardOwner(ctx: Ctx, key: string): Promise<OwnerRow | null> {
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.cardOwners)
    .where(eq(schema.cardOwners.cardKey, key)).limit(1);
  return rows[0] ?? null;
}

/** 他プレイヤー所持か（候補表示の暗転判定）。自分の所有・未所有は false。 */
export async function isOwnedByOther(
  ctx: Ctx,
  card: { name: string; classId?: string | null; appearance?: unknown },
): Promise<boolean> {
  const [me, owner] = await Promise.all([
    ownerKeyOf(ctx),
    getCardOwner(ctx, cardOwnerKey(card)),
  ]);
  return !!owner && owner.ownerKey !== me;
}

/**
 * 新規取得の所有権確保。未所有なら自分を記録して true、既に自分
 * なら true（再召喚・合体用）、他プレイヤーなら OwnedByOtherError。
 * 預け中（トレードescrow）の自分のカードを再取得で複製しないよう、
 * escrow 中は自分でも新規取得を止める。
 */
export async function claimCardOwnership(
  ctx: Ctx,
  card: { name: string; classId?: string | null; appearance?: unknown },
  source: string,
): Promise<boolean> {
  const db = ctx.db<typeof schema>();
  const me = await ownerKeyOf(ctx);
  const key = cardOwnerKey(card);
  const inserted = await db.insert(schema.cardOwners).values({
    cardKey: key,
    ownerKey: me,
    cardName: card.name,
    status: "owned",
    source,
  }).onConflictDoNothing().returning();
  if (inserted[0]) return true;
  const owner = await getCardOwner(ctx, key);
  if (!owner) throw new Error("所有権の確認に失敗しました。もう一度お試しください");
  if (owner.ownerKey !== me) throw new OwnedByOtherError();
  if (owner.status === "escrow") {
    throw new Error("そのカードはトレードに預けているよ。受け取ってからにしてね");
  }
  return false;
}

/** 取得に失敗した時の巻き戻し（自分が新規確保した分だけ消す）。 */
export async function releaseCardOwnershipIfMine(
  ctx: Ctx,
  card: { name: string; classId?: string | null; appearance?: unknown },
): Promise<void> {
  const db = ctx.db<typeof schema>();
  const me = await ownerKeyOf(ctx);
  await db.delete(schema.cardOwners).where(and(
    eq(schema.cardOwners.cardKey, cardOwnerKey(card)),
    eq(schema.cardOwners.ownerKey, me),
    eq(schema.cardOwners.status, "owned"),
  )).catch(() => undefined);
}

/** カード削除・初期化・キャンセル: 世界の1枚が消えるので所有権も解放。 */
export async function releaseOwnedCard(
  ctx: Ctx,
  card: { name: string; classId?: string | null; appearance?: unknown },
): Promise<void> {
  const db = ctx.db<typeof schema>();
  const me = await ownerKeyOf(ctx);
  await db.delete(schema.cardOwners).where(and(
    eq(schema.cardOwners.cardKey, cardOwnerKey(card)),
    eq(schema.cardOwners.ownerKey, me),
  )).catch(() => undefined);
}

export async function releaseAllOwnedCards(ctx: Ctx): Promise<void> {
  const db = ctx.db<typeof schema>();
  const me = await ownerKeyOf(ctx);
  await db.delete(schema.cardOwners)
    .where(eq(schema.cardOwners.ownerKey, me))
    .catch(() => undefined);
}

/** トレード預け: 所有権は預けた人のまま escrow 状態にする。 */
export async function escrowCardOwnership(
  ctx: Ctx,
  card: { name: string; classId?: string | null; appearance?: unknown },
): Promise<void> {
  const db = ctx.db<typeof schema>();
  const me = await ownerKeyOf(ctx);
  const key = cardOwnerKey(card);
  // 既存重複の持ち主（記録上の所有者でない）や未記録の旧カードは
  // ここで初めて記録する（先着が正。記録が他人の場合は触らない）。
  await db.insert(schema.cardOwners).values({
    cardKey: key, ownerKey: me, cardName: card.name,
    status: "escrow", source: "trade-deposit",
  }).onConflictDoNothing().catch(() => undefined);
  await db.update(schema.cardOwners)
    .set({ status: "escrow", updatedAt: new Date() })
    .where(and(
      eq(schema.cardOwners.cardKey, key),
      eq(schema.cardOwners.ownerKey, me),
    )).catch(() => undefined);
}

/**
 * トレード受取: 所有権を受け取った人へ移す。記録が無い旧カードは
 * 受け取った人を所有者として記録する。記録が第三者（既存重複の
 * 先着）の場合は、その人の所有権を奪わず現状維持（既存重複は
 * 削除しない方針）。
 */
export async function transferCardOwnershipToMe(
  ctx: Ctx,
  card: { name: string; classId?: string | null; appearance?: unknown },
  source: string,
): Promise<void> {
  const db = ctx.db<typeof schema>();
  const me = await ownerKeyOf(ctx);
  const key = cardOwnerKey(card);
  const owner = await getCardOwner(ctx, key).catch(() => null);
  if (!owner) {
    await db.insert(schema.cardOwners).values({
      cardKey: key, ownerKey: me, cardName: card.name,
      status: "owned", source,
    }).onConflictDoNothing().catch(() => undefined);
    return;
  }
  if (owner.status === "escrow") {
    // 預けられていた1枚の受け取り: 記録上の所有者が誰でも、
    // 実物を受け取った人へ所有権を移す（トレード成立・返却とも）。
    await db.update(schema.cardOwners)
      .set({ ownerKey: me, status: "owned", source, updatedAt: new Date() })
      .where(eq(schema.cardOwners.cardKey, key))
      .catch(() => undefined);
    return;
  }
  if (owner.ownerKey === me) {
    await db.update(schema.cardOwners)
      .set({ status: "owned", updatedAt: new Date() })
      .where(eq(schema.cardOwners.cardKey, key))
      .catch(() => undefined);
  }
  // owner が第三者で owned 状態 = 既存重複の先着。奪わない。
}
