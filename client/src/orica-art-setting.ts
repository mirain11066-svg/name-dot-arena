// nda-orica-art-settings-v1 (2027-01-01 未來指示): 初回オリカの
// オート／カスタムはチケット下ではなく設定で変更する。
// 初期表示は案内だけ。指示はイラストだけに反映し、仕様は自動。
export type OricaArtMode = "auto" | "custom";
export const ORICA_ART_SETTING_EVENT = "nda-orica-art-setting";
const MODE_KEY = "nda-orica-art-mode";
const INSTRUCTION_KEY = "nda-orica-custom-art";

export function getOricaArtSetting(): { mode: OricaArtMode; instruction: string } {
  try {
    return {
      mode: localStorage.getItem(MODE_KEY) === "custom" ? "custom" : "auto",
      instruction: (localStorage.getItem(INSTRUCTION_KEY) ?? "").slice(0, 160),
    };
  } catch {
    return { mode: "auto", instruction: "" };
  }
}

export function setOricaArtSetting(mode: OricaArtMode, instruction: string) {
  const next = { mode, instruction: instruction.slice(0, 160) };
  try {
    localStorage.setItem(MODE_KEY, next.mode);
    localStorage.setItem(INSTRUCTION_KEY, next.instruction);
  } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent(ORICA_ART_SETTING_EVENT, { detail: next }));
  return next;
}
