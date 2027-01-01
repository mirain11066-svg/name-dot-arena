// nda-battle-start-3d-dopa-v1 (2027-01-02 未來指示):
// バトル開始時、カードが1枚ずつ3Dで回転してバツン！と
// 勢いよく迫力満点にドパッと出て、回転音→バチィン着地音が鳴る演出。
//
// 既存の登場演出 (entrance-in-me / entrance-in-foe、
// fighter-slot--entrance-waiting で待機) の配線はそのまま使い、
// キーフレームを battle-start-3d.css で3D回転に差し替える。
// ここでは (1) 回転中に見えるカード裏面を各カードへ足し、
// (2) 待機が解けた瞬間を検知して回転開始で回転音、着地でバチィン・
// 衝撃波・画面の小さな揺れ・振動を出す。
// transform / opacity だけの演出で、filter は使わない
// (処理落ち対策)。仮絵は出さない (裏面は正式な裏面素材)。
import { loadAudioBuffer, playFileSe } from "./audio";
import cardBackArt from "./assets/card-back-3d-v1.webp"; // nda-card-back-3d-v1
import bachiinSe from "./assets/battle-start-bachiin.mp3"; // nda-battle-start-bachiin-v1 未來選択「1 王道バチィン」(2027-01-02)。実録whoosh+カード扇の回転音→520msで実録thwackのバチィン着地。全部CC0素材、合成・ピッチ加工なし

const MARKER = "nda-battle-start-3d-dopa-v1";
let installed = false;
let hitCount = 0;
let lastHitAt = 0;

function ensureBackFace(slot: HTMLElement): void {
  const box = slot.querySelector<HTMLElement>(".fighter-card-box");
  // nda-battle-card-3d-v1: 通常カードは3Dモデル自身が裏面を
  // 持つので足さない。カード枠なしのストーリーモンスター/
  // ボスだけ、回転中に裏面を出すためにここで足す。
  if (!box || box.querySelector(":scope > .nda-battle-start-back")) return;
  if (box.querySelector(".nda-battle-card-3d")) return;
  const back = document.createElement("div");
  back.className = "nda-battle-start-back";
  back.setAttribute("aria-hidden", "true");
  back.style.backgroundImage = `url(${cardBackArt as string})`;
  box.appendChild(back);
}

let entranceLiveTimer = 0;
function dopaHit(slot: HTMLElement): void {
  // nda-3d-backfix-v1: :has() 廃止。登場回転中だけアリーナに
  // クラスを付け、他カードの待機傾きを止める (CSS側)。
  const liveArena = slot.closest<HTMLElement>(".battle-arena");
  if (liveArena) {
    liveArena.classList.add("nda-entrance-live");
    window.clearTimeout(entranceLiveTimer);
    entranceLiveTimer = window.setTimeout(() => {
      liveArena.classList.remove("nda-entrance-live");
    }, 980);
  }
  // nda-entrance-visible-v1: 回転を専用クラスで0.85s保証する。
  // FPS30/reduced-motionの全体アニメ潰しと、reduced時の短い
  // 登場間隔(130ms)で回転が途中で外れる問題への対策。
  // 方向は行で判定し、終わったら外す。
  const spinClass = slot.closest(".foe-row")
    ? "nda-entrance-spin-foe"
    : "nda-entrance-spin-me";
  slot.classList.remove("nda-entrance-spin-me", "nda-entrance-spin-foe");
  slot.classList.add(spinClass);
  // React の再描画で className が書き戻されても回転を守る印。
  // watchSlot 側が消えたら付け直す (reduced-motion の短い
  // 登場間隔でも最後まで回る)。
  slot.dataset.ndaSpin = spinClass;
  slot.dataset.ndaSpinStart = String(performance.now());
  window.setTimeout(() => {
    delete slot.dataset.ndaSpin;
    delete slot.dataset.ndaSpinStart;
    slot.style.animationDelay = "";
    slot.classList.remove(spinClass);
  }, 920);
  const now = performance.now();
  // 同じ登場の二重検知を避ける。1枚ごとの間隔は空く前提。
  if (now - lastHitAt < 90) return;
  lastHitAt = now;
  hitCount += 1;
  // nda-battle-start-bachiin-v1: 回転開始と同時に鳴らす。
  // 音源自体が回転whoosh→520msでバチィン着地の形なので、
  // 衝撃波・揺れ・振動は着地の520msに合わせる。ピッチは
  // 変えない (AI味・加工感を出さないため)。
  playFileSe(bachiinSe as string, 0.98, 0, 1);
  window.setTimeout(() => {
    try { navigator.vibrate?.(28); } catch { /* ignore */ }
    // nda-3d-perf-v3: offsetWidth 読みによる強制同期レイアウトを
    // やめ、次フレームでクラスを付け直す。登場回転の最中に
    // メインスレッドを止めない。見た目・タイミングは同じ。
    const arena = slot.closest<HTMLElement>(".battle-arena");
    slot.classList.remove("nda-battle-start-hit");
    arena?.classList.remove("nda-battle-start-shake");
    requestAnimationFrame(() => {
      slot.classList.add("nda-battle-start-hit");
      arena?.classList.add("nda-battle-start-shake");
    });
    window.setTimeout(() => {
      slot.classList.remove("nda-battle-start-hit");
      arena?.classList.remove("nda-battle-start-shake");
    }, 520);
  }, 515);
}

export function installBattleStart3d(): void {
  if (installed || typeof document === "undefined") return;
  installed = true;
  document.documentElement.dataset.battleStart3d = MARKER;
  document.documentElement.dataset.battleStartSound = "nda-battle-start-bachiin-v1";
  document.documentElement.dataset.nda3dPerf = "nda-3d-perf-v3";
  document.documentElement.dataset.battleStartBackfix = "nda-3d-backfix-v1";
  document.documentElement.dataset.entranceVisible = "nda-fps60-120-entrance-v1";
  void loadAudioBuffer(bachiinSe as string);

  const seenWaiting = new WeakSet<HTMLElement>();
  const scanRoot = (root: ParentNode) => {
    root
      .querySelectorAll<HTMLElement>(".battle-arena .fighter-slot, .fighter-slot")
      .forEach((slot) => {
        if (!slot.closest(".battle-arena")) return;
        ensureBackFace(slot);
        watchSlot(slot);
        if (slot.classList.contains("fighter-slot--entrance-waiting")) {
          seenWaiting.add(slot);
        } else if (
          slot.classList.contains("fighter-slot--entrance-entering") &&
          !slot.dataset.ndaSpin
        ) {
          // nda-fps60-120-entrance-v1: 待機を見逃して登場中から
          // 発見した1枚目も回転・音を出す。
          dopaHit(slot);
        }
      });
  };

  // nda-3d-perf-v2: 以前は body 全体の class 変更と追加を
  // 常時監視し、追加のたび全スロットを走査していた。React の
  // 再描画が多いバトル中はこれ自体がメインスレッドを食う。
  // 監視はバトル画面の中だけに閉じ込め、画面外では
  // アリーナの出現だけを childList で見る。見た目・音・
  // タイミングは不変。
  let arenaObserver: MutationObserver | null = null;
  let watchedArena: HTMLElement | null = null;
  // nda-3d-perf-v3: class 監視はアリーナ全体の subtree では
  // なく、スロット1枚ずつに閉じる。HP表示や演出クラスの
  // 変更のたびに全子孫分のレコードが飛ぶのを止める。
  const slotObservers = new Map<HTMLElement, MutationObserver>();
  const watchSlot = (slot: HTMLElement) => {
    if (slotObservers.has(slot)) return;
    const obs = new MutationObserver(() => {
      const spin = slot.dataset.ndaSpin;
      if (spin && !slot.classList.contains(spin)) {
        // 付け直しで回転が最初からにならないよう経過分だけ
        // 負の delay で途中から再開する。
        const start = Number(slot.dataset.ndaSpinStart || 0);
        if (start) {
          slot.style.animationDelay = `-${Math.round(performance.now() - start)}ms`;
        }
        slot.classList.add(spin);
      }
      if (
        slot.classList.contains("fighter-slot--entrance-entering") &&
        !slot.dataset.ndaSpin &&
        !seenWaiting.has(slot)
      ) {
        ensureBackFace(slot);
        dopaHit(slot);
      }
      if (
        seenWaiting.has(slot) &&
        !slot.classList.contains("fighter-slot--entrance-waiting")
      ) {
        seenWaiting.delete(slot);
        ensureBackFace(slot);
        dopaHit(slot);
      }
    });
    obs.observe(slot, { attributes: true, attributeFilter: ["class"] });
    slotObservers.set(slot, obs);
  };
  const unwatchAllSlots = () => {
    slotObservers.forEach((obs) => obs.disconnect());
    slotObservers.clear();
  };
  // nda-3d-perf-v3: アリーナが画面外/タブ非表示の間は
  // 待機傾き等の合成を止める印を html に付ける。
  let arenaVisible = true;
  const syncArenaLive = () => {
    document.documentElement.dataset.ndaArenaLive =
      arenaVisible && !document.hidden ? "1" : "0";
  };
  document.addEventListener("visibilitychange", syncArenaLive);
  const arenaIo = typeof IntersectionObserver !== "undefined"
    ? new IntersectionObserver((entries) => {
        arenaVisible = entries.some((e) => e.isIntersecting);
        syncArenaLive();
      })
    : null;
  const watchArena = (arena: HTMLElement) => {
    if (watchedArena === arena) return;
    arenaObserver?.disconnect();
    watchedArena = arena;
    scanRoot(arena);
    arenaIo?.disconnect();
    arenaIo?.observe(arena);
    arenaVisible = true;
    syncArenaLive();
    // nda-3d-perf-v3: アリーナ側は新規スロット発見のための
    // childList だけを見る。class はスロット個別監視。
    arenaObserver = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) scanRoot(node);
        });
        record.removedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          slotObservers.forEach((obs, slot) => {
            if (node === slot || node.contains(slot)) {
              obs.disconnect();
              slotObservers.delete(slot);
            }
          });
        });
      }
    });
    arenaObserver.observe(arena, { subtree: true, childList: true });
  };
  const findArena = (root: ParentNode): HTMLElement | null =>
    root instanceof HTMLElement && root.classList.contains("battle-arena")
      ? root
      : root.querySelector<HTMLElement>(".battle-arena");
  const bodyObserver = new MutationObserver((records) => {
    for (const record of records) {
      record.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return;
        const arena = findArena(node);
        if (arena) watchArena(arena);
      });
      record.removedNodes.forEach((node) => {
        if (
          watchedArena &&
          node instanceof HTMLElement &&
          (node === watchedArena || node.contains(watchedArena))
        ) {
          arenaObserver?.disconnect();
          arenaObserver = null;
          unwatchAllSlots();
          arenaIo?.disconnect();
          arenaVisible = false;
          syncArenaLive();
          watchedArena = null;
        }
      });
    }
  });
  const start = () => {
    const arena = findArena(document);
    if (arena) watchArena(arena);
    bodyObserver.observe(document.body, { subtree: true, childList: true });
  };
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start, { once: true });
}
