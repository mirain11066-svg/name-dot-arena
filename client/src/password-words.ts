// nda-aikotoba-monster-v1 (2027-01-01 未來指示):
// あいことば「データしょうきょ」はモンスターカードの名前入力に
// 入れてもリセット（完全消去の確認）になる。
// あいことば「すべてスキップ」でチュートリアルを完全に
// 終了できる（あいことば画面・モンスター名前入力の両方）。
// nda-aikotoba-subete-skip-v1 (2027-01-01 未來指示):
// 「バトルスキップ」ではなく「すべてスキップ」に変更。
import { api } from "./api";

/** 空白を除き、カタカナをひらがなに畳んで比べる。 */
export function normalizePasswordWord(raw: string): string {
  return raw
    .trim()
    .replace(/[\s　]/g, "")
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

export function isDataEraseWord(raw: string): boolean {
  const w = normalizePasswordWord(raw);
  return w === "でーたしょうきょ" || w === "でーた消去";
}

export function isAllSkipWord(raw: string): boolean {
  const w = normalizePasswordWord(raw);
  return w === "すべてすきっぷ" || w === "全てすきっぷ" || w === "全部すきっぷ";
}

// nda-data-erase-password-v1: サーバー＋端末内を消して
// 初回オープニングから再開する。ランキングスコアだけ残る。
// あいことば画面（other.tsx）とモンスター名前入力（App.tsx）で共用。
export async function performDataErase(): Promise<void> {
  let onlineToken: string | undefined;
  try { onlineToken = window.localStorage.getItem("nda-online-token") ?? undefined; } catch { /* ignore */ }
  await api.resetAllData({ ...(onlineToken ? { onlineToken } : {}), erasePassword: "データしょうきょ" });
  const keep = new Map<string, string>();
  try {
    for (const key of ["nda-device-id-v1", "nda-score-best-alltime"]) {
      const v = window.localStorage.getItem(key);
      if (v != null) keep.set(key, v);
    }
    window.localStorage.clear();
    for (const [k, v] of keep) window.localStorage.setItem(k, v);
  } catch { /* ignore */ }
  try { window.sessionStorage.clear(); } catch { /* ignore */ }
  try { window.indexedDB.deleteDatabase("nda-paint-v1"); } catch { /* ignore */ }
  const url = new URL(window.location.href);
  url.search = ""; url.hash = "";
  url.searchParams.set("reset", String(Date.now()));
  window.location.replace(url.toString());
}
