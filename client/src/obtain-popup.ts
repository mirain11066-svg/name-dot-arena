// nda-obtain-popup-v1 (2027-01-01 未來指示): ホーム背景・
// バトルBGM・ホームBGM・ガチャスキン・レンタルカード200枚を
// 入手したら、フレンド
// 成立と同じ左ポップアップ (nda-popup-left) で知らせる。
// 入手経路（宝箱・ミッション・カード入手解放など）はここへ
// 集約し、App がキューで1件ずつ出す。バトル中は溜めて
// 終わってから出す（App 側）。
export type ObtainKind = "homeBg" | "battleBgm" | "homeBgm" | "gachaSkin" | "rental"; // nda-rental-popup-v1

export const OBTAIN_KIND_LABEL: Record<ObtainKind, string> = {
  homeBg: "ホーム背景",
  battleBgm: "バトルBGM",
  homeBgm: "ホームBGM",
  gachaSkin: "ガチャスキン",
  rental: "レンタルカード", // nda-rental-popup-v1
};

export type ObtainPopupDetail = { kind: ObtainKind; label: string };

// 同じ入手が複数経路から同時に来ても二重に出さない。
const recent = new Map<string, number>();

export function showObtainPopup(kind: ObtainKind, label: string): void {
  const clean = label.replace(/\s+/g, " ").trim();
  if (!clean || typeof window === "undefined") return;
  const key = `${kind}|${clean}`;
  const now = Date.now();
  if (now - (recent.get(key) ?? 0) < 4000) return;
  recent.set(key, now);
  try {
    window.dispatchEvent(
      new CustomEvent<ObtainPopupDetail>("nda-obtain-popup", {
        detail: { kind, label: clean },
      }),
    );
  } catch { /* ignore */ }
}

// 解放キー付き入手: 初めて解放された時だけポップアップを出す。
// 既に解放済み（既存所持者の再入手・再読み込み）では出さない。
export function unlockWithObtainPopup(
  kind: ObtainKind,
  label: string,
  storageKey: string,
): boolean {
  let fresh = false;
  try {
    fresh = localStorage.getItem(storageKey) !== "1";
    localStorage.setItem(storageKey, "1");
  } catch { /* ignore */ }
  if (fresh) showObtainPopup(kind, label);
  return fresh;
}
