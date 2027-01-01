// nda-rental-200-v1 (2026-12-31 未來指示): チュートリアル終了後に
// レンタルカード200枚（N30/R60/SR60/SSR30/UR10/LR10）を貸し出す。
// レンタルは所持カードではない: 負IDで端末内だけに存在し、
// サーバー保存・世界唯一所有・トレード・削除・EX化の対象にしない。
// デッキ編成だけは端末内オーバーレイ（api.ts）で保存デッキに載せる。
import type { Card } from "./game";
import { showObtainPopup } from "./obtain-popup"; // nda-rental-popup-v1

export const RENTAL_GRANT_KEY = "nda-rental-200-granted-v1";
export const RENTAL_POPUP_KEY = "nda-rental-200-popup-v1"; // nda-rental-popup-v1 左ポップアップ表示済み
export const RENTAL_DECK_KEY = "nda-rental-deck-overlay-v1";
export const RENTAL_COUNTS: Record<string, number> = {
  normal: 30, // N
  rare: 60, // R
  sr: 60, // SR
  ultra: 30, // SSR
  legend: 10, // UR
  lr: 10, // LR
};

export function isRentalId(id: number): boolean {
  return id <= -10001 && id >= -10200;
}
export function isRentalCard(c: { id: number }): boolean {
  return isRentalId(c.id);
}
export function rentalGranted(): boolean {
  try { return window.localStorage.getItem(RENTAL_GRANT_KEY) === "1"; } catch { return false; }
}
export function grantRental200(): boolean {
  // nda-rental-popup-v1 (2027-01-01 未來指示): チュートリアル終了後の
  // レンタルカード200枚入手でも左ポップアップを出す。既に付与済みの
  // 端末にも、まだ見せていなければ一度だけ出す（再読み込みで繰り返さない）。
  const already = rentalGranted();
  if (!already) {
    try { window.localStorage.setItem(RENTAL_GRANT_KEY, "1"); } catch { /* ignore */ }
  }
  let popupShown = false;
  try { popupShown = window.localStorage.getItem(RENTAL_POPUP_KEY) === "1"; } catch { /* ignore */ }
  if (!popupShown) {
    try { window.localStorage.setItem(RENTAL_POPUP_KEY, "1"); } catch { /* ignore */ }
    // 起動直後はApp側の受信登録より先に付与が走るため少し遅らせる。
    window.setTimeout(() => showObtainPopup("rental", "レンタルカード200枚"), 400);
  }
  if (already) return false;
  try { window.dispatchEvent(new CustomEvent("nda-rental-granted")); } catch { /* ignore */ }
  return true;
}

// デッキ内レンタル枠の端末内保存: { [deckId]: cardIds全体の並び }
export function loadRentalDeckOverlay(): Record<string, number[]> {
  try {
    const v = JSON.parse(window.localStorage.getItem(RENTAL_DECK_KEY) || "{}") as Record<string, unknown>;
    const out: Record<string, number[]> = {};
    for (const [k, ids] of Object.entries(v ?? {})) {
      if (Array.isArray(ids)) out[k] = ids.filter((x): x is number => typeof x === "number" && (x > 0 || isRentalId(x))).slice(0, 3);
    }
    return out;
  } catch { return {}; }
}
export function saveRentalDeckOverlay(deckId: number, cardIds: number[]) {
  const all = loadRentalDeckOverlay();
  if (cardIds.some((id) => isRentalId(id))) all[String(deckId)] = cardIds.slice(0, 3);
  else delete all[String(deckId)];
  try { window.localStorage.setItem(RENTAL_DECK_KEY, JSON.stringify(all)); } catch { /* ignore */ }
}
export function clearRentalDeckOverlay(deckId: number) {
  saveRentalDeckOverlay(deckId, []);
}

const TIER: Record<string, { hp: number; atk: number; def: number; spd: number; s1: number; s2: number }> = {
  normal: { hp: 800, atk: 30, def: 24, spd: 34, s1: 180, s2: 140 },
  rare: { hp: 860, atk: 34, def: 27, spd: 38, s1: 215, s2: 165 },
  sr: { hp: 950, atk: 38, def: 30, spd: 42, s1: 245, s2: 185 },
  ultra: { hp: 1050, atk: 42, def: 34, spd: 46, s1: 270, s2: 205 },
  legend: { hp: 1150, atk: 46, def: 38, spd: 50, s1: 290, s2: 225 },
  lr: { hp: 1250, atk: 50, def: 42, spd: 54, s1: 300, s2: 240 },
};
const EXCLUDE_SPECIES = new Set(["saitama", "ajurozak", "story-evil-spirit"]);

let cache: Card[] | null = null;
let loading: Promise<Card[]> | null = null;

export async function loadRentalCards(): Promise<Card[]> {
  if (cache) return cache;
  if (loading) return loading;
  loading = (async () => {
    const { generateFromName, SPECIAL_ENEMY_NAMES } = await import("../../server/src/generate");
    const { FULL_CARD_ART } = await import("./sprite");
    const quotas = Object.entries(RENTAL_COUNTS);
    const picked: { gen: ReturnType<typeof generateFromName>; rarity: string }[] = [];
    const seenSpecies = new Set<string>();
    const seenName = new Set<string>();
    // 決定的に間引いて候補を集め、レアリティ枠を順に埋める。
    // 絵のある固定キャラだけ（species有り）で、仮絵は出さない。
    let qi = 0;
    let remain = quotas[0]![1];
    const total = SPECIAL_ENEMY_NAMES.length;
    for (let k = 0; k < total && qi < quotas.length; k++) {
      const name = SPECIAL_ENEMY_NAMES[(k * 37 + 11) % total]!;
      if (seenName.has(name)) continue;
      const gen = generateFromName(name);
      const species = (gen.appearance as { species?: string }).species ?? "";
      if (!species || EXCLUDE_SPECIES.has(species) || seenSpecies.has(species)) continue;
      if (!FULL_CARD_ART[species]) continue; // 絵のある固定キャラだけ（仮絵・黒カード禁止）
      if (gen.classId === "item") continue;
      seenName.add(name);
      seenSpecies.add(species);
      picked.push({ gen, rarity: quotas[qi]![0] });
      remain -= 1;
      if (remain <= 0) {
        qi += 1;
        remain = quotas[qi]?.[1] ?? 0;
      }
    }
    const cards = picked.map(({ gen, rarity }, i) => {
      const t = TIER[rarity]!;
      const vary = ((i * 29) % 41) - 20; // HP ±20の個体差
      const cap = (p: number, max: number) => (p > 0 ? Math.min(p, max) : p);
      return {
        ...gen,
        id: -10001 - i,
        epithet: `レンタル・${gen.epithet}`,
        rarity,
        hp: t.hp + vary,
        atk: t.atk + ((i * 7) % 5) - 2,
        def: t.def + ((i * 11) % 5) - 2,
        spd: t.spd + ((i * 13) % 7) - 3,
        skill1Power: cap(gen.skill1Power, t.s1),
        skill2Power: cap(gen.skill2Power, t.s2),
        serial: 0,
        certCode: "",
        wins: 0,
        losses: 0,
        createdAt: "",
        artUrl: null,
        premium: false,
        effectSleeve: null,
        atkBoost: 0,
        defBoost: 0,
        spdBoost: 0,
      } as unknown as Card;
    });
    cache = cards;
    return cards;
  })();
  try {
    return await loading;
  } finally {
    loading = null;
  }
}
