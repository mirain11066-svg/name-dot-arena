// ペイント (nda-paint-v1, 2026-12-27)
// マイコレの横の「ペイント」で描いたカードイラストの保存と
// 共通表示経路。絵は端末内の IndexedDB に置く (サーバー保存は
// しない。別端末・オンライン相手には出ない)。キーはカードの
// 同一性そのもの: 固定キャラは species、アイテムは名前、
// オリジナルは名前。同名でも作品が違えば species が違うので
// 取り違えない。CardTile / CardView (コレクション・デッキ・
// 詳細・バトル・マイコレ共通) がここを最優先で読むので、
// 適用した絵はどこでも同じ絵になる。変身姿の専用絵だけは
// ペイントより優先する (card.tsx 側)。
import { useEffect, useState } from "react";
import { FULL_CARD_ART, ITEM_ART, type Appearance } from "./sprite";

export type PaintMode = "dot" | "normal";
export type PaintEntry = { src: string; mode: PaintMode; updatedAt: number };
export type PaintableCard = {
  name: string;
  classId: string;
  appearance?: unknown;
  artUrl?: string | null;
};

export function paintKeyOf(card: PaintableCard): string {
  if (card.classId === "item") return `item:${card.name}`;
  const species = (card.appearance as Appearance | undefined)?.species ?? "";
  return species ? `species:${species}` : `name:${card.name}`;
}

// ペイントを外したときに見える元の絵 (下地読み込みにも使う)。
export function originalArtOf(
  card: PaintableCard,
): { src: string; objectPosition: string } | undefined {
  if (card.classId === "item") {
    return (
      ITEM_ART[card.name] ??
      (card.artUrl ? { src: card.artUrl, objectPosition: "50% 50%" } : undefined)
    );
  }
  const species = (card.appearance as Appearance | undefined)?.species ?? "";
  return (
    FULL_CARD_ART[species] ??
    (card.artUrl ? { src: card.artUrl, objectPosition: "50% 50%" } : undefined)
  );
}

const DB_NAME = "nda-paint-v1";
const STORE = "paint";
const cache = new Map<string, PaintEntry>();
let loadPromise: Promise<void> | null = null;
let loaded = false;

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = window.indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) {
        req.result.createObjectStore(STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function idb<T>(run: (store: IDBObjectStore) => IDBRequest<T>, write = false): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(STORE, write ? "readwrite" : "readonly");
        const req = run(tx.objectStore(STORE));
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
        tx.oncomplete = () => db.close();
        tx.onerror = () => {
          db.close();
          reject(tx.error);
        };
      }),
  );
}

// 全ペイントを一度だけ読み込んでメモリに載せる。以後の表示は
// 同期参照で、適用・削除はイベントで全カードへ即反映する。
export function loadPaintCache(): Promise<void> {
  if (loaded) return Promise.resolve();
  if (loadPromise) return loadPromise;
  loadPromise = (async () => {
    try {
      const keys = await idb<IDBValidKey[]>((s) => s.getAllKeys());
      const values = await idb<unknown[]>((s) => s.getAll());
      keys.forEach((key, i) => {
        const v = values[i] as PaintEntry | undefined;
        if (typeof key === "string" && v && typeof v.src === "string") {
          cache.set(key, {
            src: v.src,
            mode: v.mode === "normal" ? "normal" : "dot",
            updatedAt: typeof v.updatedAt === "number" ? v.updatedAt : 0,
          });
        }
      });
    } catch {
      // IndexedDB が使えない環境ではペイントなしで遊べる。
    }
    loaded = true;
    window.dispatchEvent(new CustomEvent("nda-paint-change"));
  })();
  return loadPromise;
}

export function getPaintEntry(card: PaintableCard): PaintEntry | null {
  void loadPaintCache();
  return cache.get(paintKeyOf(card)) ?? null;
}

export function getPaintArt(card: PaintableCard): string | null {
  return getPaintEntry(card)?.src ?? null;
}

export async function applyPaint(
  card: PaintableCard,
  src: string,
  mode: PaintMode,
): Promise<void> {
  await loadPaintCache();
  const key = paintKeyOf(card);
  const entry: PaintEntry = { src, mode, updatedAt: Date.now() };
  await idb((s) => s.put(entry, key), true);
  cache.set(key, entry);
  window.dispatchEvent(new CustomEvent("nda-paint-change"));
}

export async function clearPaint(card: PaintableCard): Promise<void> {
  await loadPaintCache();
  const key = paintKeyOf(card);
  await idb((s) => s.delete(key), true);
  cache.delete(key);
  window.dispatchEvent(new CustomEvent("nda-paint-change"));
}

// カード表示側の購読。適用・削除・初回読み込みで再描画する。
export function usePaintArt(card: PaintableCard): string | null {
  const [, setTick] = useState(0);
  useEffect(() => {
    void loadPaintCache();
    const on = () => setTick((t) => t + 1);
    window.addEventListener("nda-paint-change", on);
    return () => window.removeEventListener("nda-paint-change", on);
  }, []);
  return getPaintArt(card);
}

export function usePaintTick(): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    void loadPaintCache();
    const on = () => setTick((t) => t + 1);
    window.addEventListener("nda-paint-change", on);
    return () => window.removeEventListener("nda-paint-change", on);
  }, []);
  return tick;
}
