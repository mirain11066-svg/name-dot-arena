// 正規カード台帳 helpers (canonical registry, 2026-12-16).
//
// Original cards generated on a player's own device are
// integrated into the server when they show up through QR
// code summon, online versus, or picture upload. The first
// registration for a normalized name wins and is shared by
// everyone; later duplicates are discarded in favour of
// the canonical card / illustration. Uploads are validated
// (format, dimensions, size), hashed for dedupe, and the
// name is normalized before it becomes an identity.

import { eq } from "drizzle-orm";
import type { Ctx } from "@hatch/space-sdk";
import * as schema from "./schema";
import { stripCardTextFields, stripInternalMarkers } from "./card-core";

export type CanonicalRow = typeof schema.canonicalCards.$inferSelect;

/** Canonical identity of a card name. */
export function canonicalNameKey(name: string): string {
  return name
    .normalize("NFKC")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

export async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest(
    "SHA-256",
    bytes as unknown as ArrayBuffer,
  );
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export interface ValidatedImage {
  format: "png" | "webp" | "jpeg";
  width: number;
  height: number;
}

// Upload validation: real image magic, sane card-art
// dimensions (portrait, at least 320x448, at most
// 1024x1434), and a size window that rejects both error
// payloads and storage-busting uploads.
export function validateArtBytes(bytes: Uint8Array): ValidatedImage | null {
  if (bytes.length < 20_000 || bytes.length > 2_500_000) return null;
  let format: ValidatedImage["format"] | null = null;
  let width = 0;
  let height = 0;
  if (
    bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47
  ) {
    format = "png";
    // IHDR width/height are big-endian at bytes 16..24.
    width = ((bytes[16] ?? 0) << 24) | ((bytes[17] ?? 0) << 16) | ((bytes[18] ?? 0) << 8) | (bytes[19] ?? 0);
    height = ((bytes[20] ?? 0) << 24) | ((bytes[21] ?? 0) << 16) | ((bytes[22] ?? 0) << 8) | (bytes[23] ?? 0);
  } else if (
    bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
    bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
  ) {
    format = "webp";
    // VP8X canvas size (24-bit little-endian, stored -1).
    if (bytes[12] === 0x56 && bytes[13] === 0x50 && bytes[14] === 0x38 && bytes[15] === 0x58) {
      width = 1 + ((bytes[24] ?? 0) | ((bytes[25] ?? 0) << 8) | ((bytes[26] ?? 0) << 16));
      height = 1 + ((bytes[27] ?? 0) | ((bytes[28] ?? 0) << 8) | ((bytes[29] ?? 0) << 16));
    } else {
      // Lossy/lossless WebP without VP8X: accept the format
      // and let the size window be the gate.
      width = 640;
      height = 896;
    }
  } else if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    format = "jpeg";
    width = 640;
    height = 896;
  }
  if (!format) return null;
  if (width < 320 || height < 448 || width > 1024 || height > 1434) return null;
  const ratio = width / height;
  if (ratio < 0.55 || ratio > 0.9) return null;
  return { format, width, height };
}

// nda-internal-text-strip-v1: 台帳へ入る前・台帳から出る時に
// 内部マーカー・コメント断片を落とし、共有先へ広げない。
function cleanCardJson(json: string): string {
  try {
    const parsed = JSON.parse(json) as Record<string, unknown>;
    return JSON.stringify(stripCardTextFields(parsed));
  } catch {
    return json;
  }
}

export async function getCanonical(
  ctx: Ctx,
  name: string,
): Promise<CanonicalRow | null> {
  const db = ctx.db<typeof schema>();
  const rows = await db
    .select()
    .from(schema.canonicalCards)
    .where(eq(schema.canonicalCards.nameKey, canonicalNameKey(name)))
    .limit(1);
  const row = rows[0] ?? null;
  return row ? { ...row, name: stripInternalMarkers(row.name), cardJson: cleanCardJson(row.cardJson) } : null;
}

/**
 * First-wins registration. Returns the canonical row that
 * stands after the call (the pre-existing one when this
 * registration lost the race / arrived later).
 */
export async function registerCanonical(
  ctx: Ctx,
  input: {
    name: string;
    cardJson: string;
    artBlobKey?: string | null;
    artHash?: string | null;
    source: string;
  },
): Promise<CanonicalRow> {
  const db = ctx.db<typeof schema>();
  const nameKey = canonicalNameKey(input.name);
  const existing = await getCanonical(ctx, input.name);
  if (existing) {
    // First card wins; only fill in a missing illustration
    // from a later arrival (still first art wins).
    if (!existing.artBlobKey && input.artBlobKey) {
      const updated = await db
        .update(schema.canonicalCards)
        .set({ artBlobKey: input.artBlobKey, artHash: input.artHash ?? null })
        .where(eq(schema.canonicalCards.nameKey, nameKey))
        .returning();
      return updated[0] ?? existing;
    }
    return existing;
  }
  try {
    const inserted = await db
      .insert(schema.canonicalCards)
      .values({
        nameKey,
        name: stripInternalMarkers(input.name).slice(0, 24),
        cardJson: cleanCardJson(input.cardJson),
        artBlobKey: input.artBlobKey ?? null,
        artHash: input.artHash ?? null,
        source: input.source,
      })
      .returning();
    if (inserted[0]) return inserted[0];
  } catch {
    // Racing first registration won; fall through to it.
  }
  const winner = await getCanonical(ctx, input.name);
  if (!winner) throw new Error("正規カードの登録に失敗しました");
  return winner;
}

/** Resolves a stored art key to a URL ("ext:" = object storage). */
export async function artKeyUrl(ctx: Ctx, key: string): Promise<string> {
  if (key.startsWith("ext:")) return key.slice(4);
  return ctx.blobs.getUrl(key);
}
