// nda-battle-start-3d-dopa-v1 (2027-01-02 未來指示):
// バトル開始時、カードが1枚ずつ3Dで回転してバツン！と
// 勢いよく迫力満点にドパッと出て、ドパ音も鳴る演出。
//
// 既存の登場演出 (entrance-in-me / entrance-in-foe、
// fighter-slot--entrance-waiting で待機) の配線はそのまま使い、
// キーフレームを battle-start-3d.css で3D回転に差し替える。
// ここでは (1) 回転中に見えるカード裏面を各カードへ足し、
// (2) 待機が解けた瞬間を検知して着地タイミングでドパ音・
// 衝撃波・画面の小さな揺れ・振動を出す。
// transform / opacity だけの演出で、filter は使わない
// (処理落ち対策)。仮絵は出さない (裏面は正式な裏面素材)。
import { loadAudioBuffer, playFileSe } from "./audio";
import cardBackArt from "./assets/card-back-3d-v1.webp"; // nda-card-back-3d-v1
import dopaHitSe from "./assets/gacha-heavy-tap.mp3";

const MARKER = "nda-battle-start-3d-dopa-v1";
let installed = false;
let hitCount = 0;
let lastHitAt = 0;

function ensureBackFace(slot: HTMLElement): void {
  const box = slot.querySelector<HTMLElement>(".fighter-card-box");
  if (!box || box.querySelector(":scope > .nda-battle-start-back")) return;
  const back = document.createElement("div");
  back.className = "nda-battle-start-back";
  back.setAttribute("aria-hidden", "true");
  back.style.backgroundImage = `url(${cardBackArt as string})`;
  box.appendChild(back);
}

function dopaHit(slot: HTMLElement): void {
  const now = performance.now();
  // 同じ登場の二重検知を避ける。1枚ごとの間隔は空く前提。
  if (now - lastHitAt < 90) return;
  lastHitAt = now;
  hitCount += 1;
  // 着地 (キーフレーム62%付近) に合わせてドパ音。枚数が
  // 進むほど少しずつ高くして勢いを付ける。
  const rate = 0.92 + Math.min(hitCount - 1, 5) * 0.07;
  window.setTimeout(() => {
    playFileSe(dopaHitSe as string, 0.98, 0, rate);
    try { navigator.vibrate?.(28); } catch { /* ignore */ }
    slot.classList.remove("nda-battle-start-hit");
    void slot.offsetWidth;
    slot.classList.add("nda-battle-start-hit");
    const arena = slot.closest<HTMLElement>(".battle-arena");
    if (arena) {
      arena.classList.remove("nda-battle-start-shake");
      void arena.offsetWidth;
      arena.classList.add("nda-battle-start-shake");
    }
    window.setTimeout(() => {
      slot.classList.remove("nda-battle-start-hit");
      arena?.classList.remove("nda-battle-start-shake");
    }, 520);
  }, 300);
}

export function installBattleStart3d(): void {
  if (installed || typeof document === "undefined") return;
  installed = true;
  document.documentElement.dataset.battleStart3d = MARKER;
  void loadAudioBuffer(dopaHitSe as string);

  const seenWaiting = new WeakSet<HTMLElement>();
  const scan = () => {
    document
      .querySelectorAll<HTMLElement>(".battle-arena .fighter-slot")
      .forEach((slot) => {
        ensureBackFace(slot);
        if (slot.classList.contains("fighter-slot--entrance-waiting")) {
          seenWaiting.add(slot);
        }
      });
  };

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "attributes") {
        const slot = record.target as HTMLElement;
        if (
          slot.classList?.contains("fighter-slot") &&
          seenWaiting.has(slot) &&
          !slot.classList.contains("fighter-slot--entrance-waiting")
        ) {
          seenWaiting.delete(slot);
          ensureBackFace(slot);
          dopaHit(slot);
        }
      } else if (record.addedNodes.length > 0) {
        scan();
      }
    }
  });
  const start = () => {
    scan();
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["class"],
    });
  };
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start, { once: true });
}
