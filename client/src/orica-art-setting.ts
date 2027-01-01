// nda-orica-fresh-prompt-v1 (2027-01-02 未來指示): オリカの
// プロンプトは保存して毎回適用ではなく、毎回新規入力。
// 設定に残すのは通常オリカのオート／カスタム切替だけ。
// 指示文は保存しない（旧保存分も消す）。
export type OricaArtMode = "auto" | "custom";
export const ORICA_ART_SETTING_EVENT = "nda-orica-art-setting";
const MODE_KEY = "nda-orica-art-mode";
const OLD_INSTRUCTION_KEY = "nda-orica-custom-art";

export function getOricaArtSetting(): { mode: OricaArtMode } {
  try {
    localStorage.removeItem(OLD_INSTRUCTION_KEY); // nda-orica-fresh-prompt-v1 旧保存指示は使わない
    return { mode: localStorage.getItem(MODE_KEY) === "custom" ? "custom" : "auto" };
  } catch {
    return { mode: "auto" };
  }
}

export function setOricaArtSetting(mode: OricaArtMode) {
  const next = { mode };
  try {
    localStorage.setItem(MODE_KEY, next.mode);
    localStorage.removeItem(OLD_INSTRUCTION_KEY);
  } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent(ORICA_ART_SETTING_EVENT, { detail: next }));
  return next;
}
