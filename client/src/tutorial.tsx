// チュートリアル (nda-tutorial-v3, 2026-12-18):
// 最初は必ずガチャから確定。モンスターガチャと
// アイテムガチャの両方を実際に回し、その後バトルへ。
// バトルは最初に手に入れたモンスター1枚・アイテム1枚が
// 確定枠、残りはレンタル。バトル内でアイテムも使う。
// 実際の画面にガイドを重ね、光る対象だけ操作できる。

import { useEffect, useRef, useState } from "react";
import guideSprite from "./assets/slime-sprite.webp";
import { playTypeBlip } from "./audio";
import { generateFromName } from "../../server/src/generate";
import type { Card } from "./game";

export type TutorialKind = "summon" | "battle";
type TutorialMark = "done" | "skipped";
type TutorialState = {
  welcomed?: boolean;
  summon?: TutorialMark;
  battle?: TutorialMark;
};

// 旧チュートリアルの記録 (nda-tutorial-v1) は使わない。
const STORAGE_KEY = "nda-tutorial-v4"; // nda-tutorial-existing-v1: 既存プレイヤーにも新チュートリアルを1回出す

export function loadTutorialState(): TutorialState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as TutorialState;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveTutorialState(patch: Partial<TutorialState>): TutorialState {
  const next = { ...loadTutorialState(), ...patch };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable; the tutorial just shows again.
  }
  return next;
}

export function markTutorialWelcomed() {
  saveTutorialState({ welcomed: true });
}

function markTutorial(kind: TutorialKind, mark: TutorialMark) {
  const current = loadTutorialState();
  if (current[kind] === "done" && mark === "skipped") return;
  // nda-tutorial-noskip-v1: welcomed は最後まで終わった
  // ときだけ立てる。途中で閉じても次回また案内が出て、
  // スキップにはならない。
  saveTutorialState({ [kind]: mark });
}

// ---- DOM helpers (actual game screens) -------------------

function visible(el: Element | null): el is HTMLElement {
  if (!(el instanceof HTMLElement)) return false;
  const r = el.getBoundingClientRect();
  const s = window.getComputedStyle(el);
  return r.width > 0 && r.height > 0 && s.display !== "none" && s.visibility !== "hidden";
}

function findAll(selectors: string[]): HTMLElement[] {
  const out: HTMLElement[] = [];
  for (const sel of selectors) {
    document.querySelectorAll(sel).forEach((el) => {
      if (visible(el) && !out.includes(el)) out.push(el);
    });
  }
  return out;
}

function exists(selectors: string[]): boolean {
  return findAll(selectors).length > 0;
}

type Rect = { left: number; top: number; right: number; bottom: number };

function unionRect(els: HTMLElement[]): Rect | null {
  if (!els.length) return null;
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  for (const el of els) {
    const r = el.getBoundingClientRect();
    left = Math.min(left, r.left); top = Math.min(top, r.top);
    right = Math.max(right, r.right); bottom = Math.max(bottom, r.bottom);
  }
  const pad = 8;
  return {
    left: Math.max(2, left - pad),
    top: Math.max(2, top - pad),
    right: Math.min(window.innerWidth - 2, right + pad),
    bottom: Math.min(window.innerHeight - 2, bottom + pad),
  };
}

// ---- Steps ------------------------------------------------

type Step = {
  id: string;
  title: string;
  text: () => string;
  // Guide target(s): only these elements stay operable.
  targets: () => HTMLElement[];
  // Auto-advance when the actual screen reaches this state.
  doneWhen?: () => boolean;
  // Manual advance button label (typing / reading steps).
  manual?: string;
  manualReady?: () => boolean;
};

const summonSteps: Step[] = [
  {
    id: "monster-name",
    title: "モンスターの名前を入れよう",
    text: () => "まずはガチャから！ チケットに、モンスターにしたい名前を入力してね。",
    targets: () => findAll(["#summon-name"]),
    manual: "入れた！",
    manualReady: () =>
      ((document.getElementById("summon-name") as HTMLInputElement | null)?.value ?? "").trim().length > 0,
  },
  {
    id: "monster-ticket",
    title: "上の段へ入れよう",
    text: () => "チケットをつかんで、ガチャの上の段（モンスター）へドラッグ！",
    targets: () => findAll(["#platinum-ticket"]),
    doneWhen: () =>
      exists([".gacha-dial-closeup", ".nda-feed", ".gacha-status", ".gacha-wait", ".summon-reveal"]) ||
      exists(['button[aria-label$="をガチャする"]']),
  },
  {
    id: "monster-dial",
    title: "回せ！",
    text: () =>
      exists(['button[aria-label$="をガチャする"]'])
        ? "同じ名前が2つあるみたい。どっちか選んでね。"
        : "ダイヤルを円を描いて時計回りに回そう！",
    targets: () =>
      findAll([".gacha-dial-big", 'button[aria-label$="をガチャする"]', ".gacha-wait"]),
    doneWhen: () => exists([".summon-reveal", ".gacha-status", ".gacha-wait"]),
  },
  {
    id: "monster-wait",
    title: "ガチャ中…",
    text: () => "モンスターが生まれてるよ。ちょっと待ってね。",
    targets: () => findAll([".gacha-wait"]),
    doneWhen: () => exists([".summon-reveal"]),
  },
  {
    id: "monster-reveal",
    title: "モンスター入手！",
    text: () => "この1枚がバトルの確定枠になるよ。",
    targets: () => findAll([".summon-reveal-cardcol"]),
    manual: "次へ",
  },
  {
    // nda-tutorial-again-first-v1: アイテムの前に、まず
    // 「もう一度ガチャを押してね」を先に出す。
    id: "monster-again",
    title: "もう一度ガチャ",
    text: () => "「もう一度ガチャ」を押してね。次はアイテムを引くよ。",
    targets: () => findAll(['button[aria-label="もう一度ガチャする"]']),
    doneWhen: () => exists(["#summon-name"]),
  },
  {
    id: "item-name",
    title: "アイテムの名前を入れよう",
    text: () => "今度はアイテムにしたい名前を入力してね。",
    targets: () => findAll(["#summon-name"]),
    manual: "入れた！",
    manualReady: () =>
      ((document.getElementById("summon-name") as HTMLInputElement | null)?.value ?? "").trim().length > 0,
  },
  {
    id: "item-ticket",
    title: "下の段へ入れよう",
    text: () => "チケットをつかんで、ガチャの下の段（アイテム）へドラッグ！",
    targets: () => findAll(["#platinum-ticket"]),
    doneWhen: () =>
      exists([".gacha-dial-closeup", ".nda-feed", ".gacha-status", ".gacha-wait", ".summon-reveal"]) ||
      exists(['button[aria-label$="をガチャする"]']),
  },
  {
    id: "item-dial",
    title: "回せ！",
    text: () =>
      exists(['button[aria-label$="をガチャする"]'])
        ? "同じ名前が2つあるみたい。どっちか選んでね。"
        : "ダイヤルを円を描いて時計回りに回そう！",
    targets: () =>
      findAll([".gacha-dial-big", 'button[aria-label$="をガチャする"]', ".gacha-wait"]),
    doneWhen: () => exists([".summon-reveal", ".gacha-status", ".gacha-wait"]),
  },
  {
    id: "item-wait",
    title: "ガチャ中…",
    text: () => "アイテムが生まれてるよ。ちょっと待ってね。",
    targets: () => findAll([".gacha-wait"]),
    doneWhen: () => exists([".summon-reveal"]),
  },
  {
    id: "item-reveal",
    title: "アイテム入手！",
    text: () => "このアイテムもバトルの確定枠。モンスターとアイテム、両方そろった！",
    targets: () => findAll([".summon-reveal-cardcol"]),
    manual: "バトルへ",
  },
];

const battleSteps: Step[] = [
  {
    id: "cpu",
    title: "CPU対戦を選ぼう",
    text: () => "まずはCPU対戦から。光ってるボタンを押してね。",
    targets: () => findAll(['button[aria-label="CPU対戦を選ぶ"]']),
    doneWhen: () => exists([".deck-select-screen", ".foe-row"]),
  },
  {
    id: "party",
    title: "出撃チーム",
    text: () => "最初に手に入れたモンスターとアイテムが確定枠、残りはレンタルだよ。",
    targets: () => findAll([".deck-sortie-panel"]),
    manual: "いいね！",
    manualReady: () => {
      const start = document.querySelector(".deck-start-btn") as HTMLButtonElement | null;
      return !!start && !start.disabled;
    },
  },
  {
    id: "start",
    title: "バトル開始！",
    text: () => "準備OK。開始ボタンを押そう！",
    targets: () => findAll([".deck-start-btn:not(:disabled)"]),
    doneWhen: () => exists([".foe-row", ".skill-grid"]),
  },
  {
    id: "item",
    title: "アイテムを使おう",
    text: () => "バトルではアイテムも使えるよ。「アイテム」を押して、確定枠のアイテムを選んでね。",
    targets: () =>
      findAll([
        'button[aria-label="アイテム"]:not(:disabled)',
        'button[aria-label^="アイテム「"][aria-label$="を使う"]:not(:disabled)',
        ".ally-row",
        ".command-deck",
      ]),
    doneWhen: () => {
      const btn = document.querySelector('button[aria-label="アイテム"]') as HTMLButtonElement | null;
      return (!!btn && btn.disabled) || exists(['[aria-label="勝利"]', '[aria-label="敗北"]']);
    },
  },
  {
    id: "skill",
    title: "わざを選ぼう",
    text: () => "味方1枚ずつ、使うわざを選んでね。全部選ぶとラウンドが始まるよ。",
    targets: () => {
      const grid = findAll([".skill-grid"]);
      if (grid.length) return grid;
      // 回復先・アイテム先の選択中はコマンド欄全体が対象。
      return findAll([".command-deck", ".ally-row"]);
    },
    doneWhen: () =>
      exists([".foe-row"]) && !exists([".skill-grid"]) && !exists([".command-deck .battle-skill-btn"]),
  },
  {
    id: "watch",
    title: "ラウンド開始！",
    text: () => "すばやい順に攻撃するよ。見守ろう！",
    targets: () => [],
    doneWhen: () =>
      exists([".skill-grid"]) ||
      exists(['[aria-label="勝利"]', '[aria-label="敗北"]']),
  },
  {
    id: "finish",
    title: "チュートリアル完了！",
    text: () => "あとは同じ繰り返し。相手を全員倒したら勝ちだよ！",
    targets: () => findAll([".skill-grid"]),
    manual: "終わる",
  },
];

function initialStep(kind: TutorialKind): number {
  if (kind === "summon") return 0;
  if (exists([".skill-grid"])) return 3;
  if (exists([".foe-row"])) return 5;
  if (exists([".deck-select-screen"])) return 1;
  return 0;
}


// ---- Tutorial party: first cards fixed + rentals --------
// 最初に手に入れたモンスター1枚・アイテム1枚を確定枠にし、
// 残りの枠はレンタル（所持品には入らない負IDのカード）で埋める。
export function buildTutorialParty(cards: Card[]): {
  rentals: Card[];
  cardIds: number[];
  itemIds: number[];
} {
  const firstMonster = cards
    .filter((c) => c.classId !== "item")
    .sort((a, b) => a.id - b.id)[0];
  const firstItem = cards
    .filter((c) => c.classId === "item")
    .sort((a, b) => a.id - b.id)[0];
  const rentals: Card[] = [];
  const rental = (name: string, id: number, item: boolean): Card => {
    const gen = generateFromName(name);
    const card = {
      ...gen,
      id,
      classId: item ? "item" : gen.classId,
      epithet: `レンタル・${gen.epithet}`,
      serial: 0,
      certCode: "",
      wins: 0,
      losses: 0,
      createdAt: "",
      artUrl: null,
    } as Card;
    rentals.push(card);
    return card;
  };
  const monsterNames = ["フシギダネ", "ヒトカゲ", "ゼニガメ", "ピカチュウ"].filter(
    (n) => n !== firstMonster?.name,
  );
  const itemNames = ["回復ポーション", "きずぐすり", "モンスターボール"].filter(
    (n) => n !== firstItem?.name,
  );
  const cardIds: number[] = firstMonster ? [firstMonster.id] : [];
  while (cardIds.length < 3) {
    cardIds.push(rental(monsterNames[cardIds.length - (firstMonster ? 1 : 0)]!, -101 - rentals.length, false).id);
  }
  const itemIds: number[] = firstItem ? [firstItem.id] : [];
  while (itemIds.length < 3) {
    itemIds.push(rental(itemNames[itemIds.length - (firstItem ? 1 : 0)]!, -201 - rentals.length, true).id);
  }
  return { rentals, cardIds, itemIds };
}

// ---- Guide overlay ----------------------------------------

// nda-tutorial-sentence-v1: 説明は1文ずつ。タップで次の一文へ。
function splitSentences(text: string): string[] {
  const parts = text.match(/[^。！？…]+[。！？…]*/g) ?? [text];
  return parts.map((s) => s.trim()).filter(Boolean);
}

function GuideBubble({
  text,
  onAllShown,
}: {
  text: string;
  onAllShown?: (done: boolean) => void;
}) {
  const sentences = splitSentences(text);
  const [idx, setIdx] = useState(0);
  const [shown, setShown] = useState(0);
  const sentence = sentences[Math.min(idx, sentences.length - 1)] ?? "";
  const isLast = idx >= sentences.length - 1;
  const typing = shown < sentence.length;

  useEffect(() => {
    setIdx(0);
  }, [text]);

  useEffect(() => {
    onAllShown?.(isLast && !typing);
  }, [isLast, typing]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(sentence.length);
      return;
    }
    setShown(0);
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setShown(n);
      const ch = sentence[n - 1];
      if (ch && ch !== " " && ch !== "　") playTypeBlip();
      if (n >= sentence.length) window.clearInterval(id);
    }, 36);
    return () => window.clearInterval(id);
  }, [sentence]);

  const advance = () => {
    if (typing) {
      setShown(sentence.length);
    } else if (!isLast) {
      setIdx(idx + 1);
    }
  };

  return (
    <button
      type="button"
      className="nda-guide-bubble"
      role="status"
      aria-live="polite"
      aria-label={sentence}
      onClick={advance}
      style={{ width: "100%", textAlign: "left", cursor: isLast && !typing ? "default" : "pointer" }}
    >
      <img src={guideSprite} alt="" aria-hidden="true" draggable={false} className="nda-guide-char" />
      <span className="font-dot nda-guide-text">
        {sentence.slice(0, shown)}
        {typing && <span aria-hidden="true" className="nda-guide-caret">▌</span>}
        {!isLast && !typing && (
          <span aria-hidden="true" className="nda-guide-caret"> ▼</span>
        )}
      </span>
    </button>
  );
}

export function TutorialWelcome({
  onStart,
}: {
  onStart: (kind: TutorialKind) => void;
}) {
  const [readDone, setReadDone] = useState(false);
  return (
    <div className="nda-guide-welcome" role="dialog" aria-modal="true" aria-label="チュートリアルの案内">
      <div className="nda-guide-welcome-card">
        <p className="font-dot nda-guide-kicker">ようこそ</p>
        <h2 className="font-dot nda-guide-welcome-title">ネームドットアリーナへ！</h2>
        <GuideBubble
          text="まずはガチャから確定！ モンスターとアイテムを引いて、そのままバトルへ行こう。"
          onAllShown={setReadDone}
        />
        <button
          type="button"
          className="font-dot nda-guide-main-btn"
          aria-label="ガチャチュートリアルをはじめる"
          disabled={!readDone}
          onClick={() => onStart("summon")}
        >
          ガチャからはじめる
        </button>
      </div>
    </div>
  );
}

export function TutorialOverlay({
  kind,
  onClose,
  onStart,
  onGoSummon: _onGoSummon,
  onGoBattle: _onGoBattle,
}: {
  kind: TutorialKind;
  // 旧API互換（実画面ガイドでは使わない）
  cards?: unknown;
  playerName?: string | null;
  summonEnergy?: number;
  onClose: () => void;
  onStart: (kind: TutorialKind) => void;
  onGoSummon: () => void;
  onGoBattle: () => void;
}) {
  const steps = kind === "summon" ? summonSteps : battleSteps;
  const [stepIdx, setStepIdx] = useState(() => initialStep(kind));
  const [rect, setRect] = useState<Rect | null>(null);
  const [manualReady, setManualReady] = useState(false);
  const [readDone, setReadDone] = useState(false);
  const step = steps[Math.min(stepIdx, steps.length - 1)];
  const stepRef = useRef(step);
  stepRef.current = step;
  const guideRef = useRef<HTMLDivElement>(null);

  // kind切替（ガチャ→バトル）で先頭へ
  useEffect(() => {
    setStepIdx(initialStep(kind));
  }, [kind]);

  // 対象の位置を追跡し、画面状態で自動で次へ進む
  useEffect(() => {
    let alive = true;
    const tick = () => {
      if (!alive) return;
      const s = stepRef.current;
      // nda-tutorial-noskip-v1: ガチャをキャンセル・失敗で
      // 名前入力へ戻ったら、その段の最初へ戻す。スキップ
      // 不可でも詰まって進めなくならないように。
      if (
        kind === "summon" &&
        /-(ticket|dial|wait)$/.test(s.id) &&
        exists(["#summon-name"]) &&
        !exists([".gacha-wait", ".summon-reveal", ".gacha-dial-closeup"])
      ) {
        const backId = s.id.startsWith("item-") ? "item-name" : "monster-name";
        const backIdx = steps.findIndex((x) => x.id === backId);
        if (backIdx >= 0) {
          setStepIdx(backIdx);
          return;
        }
      }
      if (s.doneWhen?.()) {
        setStepIdx((i) => Math.min(i + 1, steps.length - 1));
        return;
      }
      const targets = s.targets();
      setRect(unionRect(targets));
      setManualReady(s.manual ? (s.manualReady ? s.manualReady() : true) : false);
    };
    tick();
    const id = window.setInterval(tick, 200);
    window.addEventListener("resize", tick);
    window.addEventListener("scroll", tick, true);
    return () => {
      alive = false;
      window.clearInterval(id);
      window.removeEventListener("resize", tick);
      window.removeEventListener("scroll", tick, true);
    };
  }, [kind, stepIdx, steps.length]);

  // 対象が画面外なら見える位置へ寄せる／名前欄へフォーカス
  useEffect(() => {
    const targets = step.targets();
    const el = targets[0];
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) {
      el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    if (step.id.endsWith("-name")) {
      const t = window.setTimeout(() => el.focus({ preventScroll: true }), 250);
      return () => window.clearTimeout(t);
    }
  }, [kind, stepIdx]); // eslint-disable-line react-hooks/exhaustive-deps

  // ガイド対象とガイド自身以外、キー操作も反応させない
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && guideRef.current?.contains(t)) return;
      const targets = stepRef.current.targets();
      if (t && targets.some((el) => el === t || el.contains(t))) return;
      e.preventDefault();
      e.stopPropagation();
    };
    const onWheel = (e: WheelEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && guideRef.current?.contains(t)) return;
      const targets = stepRef.current.targets();
      if (t && targets.some((el) => el === t || el.contains(t))) return;
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("wheel", onWheel, { capture: true, passive: false });
    return () => {
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("wheel", onWheel, true);
    };
  }, []);

  const finish = () => {
    markTutorial(kind, "done");
    if (kind === "summon") {
      onStart("battle");
    } else {
      // 最後まで終わって初めて完了扱い。再表示しない。
      markTutorialWelcomed();
      onClose();
    }
  };

  const manualNext = () => {
    if (stepIdx >= steps.length - 1) finish();
    else setStepIdx(stepIdx + 1);
  };

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const panelAtTop = rect ? (rect.top + rect.bottom) / 2 > vh * 0.52 : false;

  return (
    <div className="nda-guide-root" role="dialog" aria-modal="true" aria-label={`${kind === "summon" ? "ガチャ" : "戦闘"}チュートリアル`}>
      {/* 対象以外を全面ブロック（穴あき） */}
      {rect ? (
        <>
          <div className="nda-guide-block" style={{ left: 0, top: 0, width: vw, height: rect.top }} />
          <div className="nda-guide-block" style={{ left: 0, top: rect.bottom, width: vw, height: Math.max(0, vh - rect.bottom) }} />
          <div className="nda-guide-block" style={{ left: 0, top: rect.top, width: rect.left, height: rect.bottom - rect.top }} />
          <div className="nda-guide-block" style={{ left: rect.right, top: rect.top, width: Math.max(0, vw - rect.right), height: rect.bottom - rect.top }} />
          <div
            className="nda-guide-ring"
            aria-hidden="true"
            style={{ left: rect.left, top: rect.top, width: rect.right - rect.left, height: rect.bottom - rect.top }}
          >
            <span className="nda-guide-arrow font-dot">{panelAtTop ? "▼" : "▲"}</span>
          </div>
        </>
      ) : (
        <div className="nda-guide-block" style={{ left: 0, top: 0, width: vw, height: vh }} />
      )}

      <div
        ref={guideRef}
        className={`nda-guide-panel${panelAtTop ? " nda-guide-panel--top" : ""}`}
      >
        <div className="nda-guide-head">
          <p className="font-dot nda-guide-step">
            {kind === "summon" ? "ガチャ" : "戦闘"} {stepIdx + 1} / {steps.length}
          </p>
          <h2 className="font-dot nda-guide-title">{step.title}</h2>
        </div>
        <GuideBubble key={`${kind}-${step.id}`} text={step.text()} onAllShown={setReadDone} />
        {step.manual && (
          <button
            type="button"
            className="font-dot nda-guide-main-btn"
            disabled={!manualReady || !readDone}
            aria-label={step.manual}
            onClick={manualNext}
          >
            {step.manual}
          </button>
        )}
      </div>
    </div>
  );
}
