// 新チュートリアル (nda-tutorial-v2, 2026-12-18):
// 旧チュートリアル（別画面の練習用UI）は完全削除。
// 実際のガチャ画面・バトル画面の上にガイドを重ね、
// 光っている対象だけ操作できる（対象以外は全面ブロック）。
// ガチャ: 名前入力 → チケット投入 → ダイヤル → 入手確認。
// バトル: CPU対戦 → デッキ → 開始 → わざ選択 → 1ラウンド見守る。

import { useEffect, useRef, useState } from "react";
import guideSprite from "./assets/slime-sprite.webp";
import { playTypeBlip } from "./audio";

export type TutorialKind = "summon" | "battle";
type TutorialMark = "done" | "skipped";
type TutorialState = {
  welcomed?: boolean;
  summon?: TutorialMark;
  battle?: TutorialMark;
};

// 旧チュートリアルの記録 (nda-tutorial-v1) は使わない。
const STORAGE_KEY = "nda-tutorial-v2";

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
  saveTutorialState({ welcomed: true, [kind]: mark });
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
    id: "name",
    title: "名前を入れよう",
    text: () => "チケットに、カードにしたい名前を入力してね。好きな名前でOK！",
    targets: () => findAll(["#summon-name"]),
    manual: "入れた！",
    manualReady: () =>
      ((document.getElementById("summon-name") as HTMLInputElement | null)?.value ?? "").trim().length > 0,
  },
  {
    id: "ticket",
    title: "チケットを入れよう",
    text: () => "チケットをつかんで、ガチャの上の段（モンスター）へドラッグ！ Enterキーでも入るよ。",
    targets: () => findAll(["#platinum-ticket"]),
    doneWhen: () =>
      exists([".gacha-dial-closeup", ".ticket-cut", ".gacha-status", ".gacha-wait", ".summon-reveal"]) ||
      exists(['button[aria-label$="をガチャする"]']),
  },
  {
    id: "dial",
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
    id: "wait",
    title: "ガチャ中…",
    text: () => "カードが生まれてるよ。ちょっと待ってね。",
    targets: () => findAll([".gacha-wait"]),
    doneWhen: () => exists([".summon-reveal"]),
  },
  {
    id: "reveal",
    title: "カード入手！",
    text: () => "名前のカードが手に入った！ HP・こうげき・わざを見てみよう。",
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
    id: "deck",
    title: "デッキを選ぼう",
    text: () =>
      exists(['button[aria-label^="デッキ「"]'])
        ? "使うデッキをタップしてね。"
        : "「おまかせ編成」を押すと、すぐデッキができるよ。",
    targets: () => {
      const deck = findAll(['button[aria-label^="デッキ「"][aria-label$="を出撃させる"]:not(:disabled)']);
      if (deck.length) return [deck[0]];
      return findAll(['button[aria-label="おまかせ編成でデッキを作る"]:not(:disabled)']);
    },
    doneWhen: () => {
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
    id: "skill",
    title: "わざを選ぼう",
    text: () => "味方1枚ずつ、使うわざを選んでね。全部選ぶとラウンドが始まるよ。",
    targets: () => {
      const grid = findAll([".skill-grid"]);
      if (grid.length) return grid;
      // 回復先・アイテム先の選択中はコマンド欄全体が対象。
      return findAll([".command-deck"]);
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
  if (kind === "summon") {
    if (exists([".summon-reveal"])) return 4;
    if (exists([".gacha-status", ".gacha-wait"])) return 3;
    if (exists([".gacha-dial-closeup"])) return 2;
    return 0;
  }
  if (exists([".skill-grid"])) return 3;
  if (exists([".foe-row"])) return 4;
  if (exists([".deck-select-screen"])) {
    const start = document.querySelector(".deck-start-btn") as HTMLButtonElement | null;
    return start && !start.disabled ? 2 : 1;
  }
  return 0;
}

// ---- Guide overlay ----------------------------------------

function GuideBubble({ text }: { text: string }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text.length);
      return;
    }
    setShown(0);
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setShown(n);
      const ch = text[n - 1];
      if (ch && ch !== " " && ch !== "　") playTypeBlip();
      if (n >= text.length) window.clearInterval(id);
    }, 36);
    return () => window.clearInterval(id);
  }, [text]);
  return (
    <div className="nda-guide-bubble" role="status" aria-live="polite" aria-label={text}>
      <img src={guideSprite} alt="" aria-hidden="true" draggable={false} className="nda-guide-char" />
      <p className="font-dot nda-guide-text">
        {text.slice(0, shown)}
        {shown < text.length && <span aria-hidden="true" className="nda-guide-caret">▌</span>}
      </p>
    </div>
  );
}

export function TutorialWelcome({
  onStart,
  onSkip,
}: {
  onStart: (kind: TutorialKind) => void;
  onSkip: () => void;
}) {
  return (
    <div className="nda-guide-welcome" role="dialog" aria-modal="true" aria-label="チュートリアルの案内">
      <div className="nda-guide-welcome-card">
        <p className="font-dot nda-guide-kicker">ようこそ</p>
        <h2 className="font-dot nda-guide-welcome-title">ネームドットアリーナへ！</h2>
        <GuideBubble text="実際の画面で、光る場所だけ触って覚えよう。まずはガチャから！" />
        <button
          type="button"
          className="font-dot nda-guide-main-btn"
          aria-label="ガチャチュートリアルをはじめる"
          onClick={() => onStart("summon")}
        >
          1. ガチャチュートリアル
        </button>
        <button
          type="button"
          className="font-dot nda-guide-sub-btn"
          aria-label="戦闘チュートリアルをはじめる"
          onClick={() => onStart("battle")}
        >
          2. 戦闘チュートリアル
        </button>
        <button
          type="button"
          className="font-dot nda-guide-skip-btn"
          aria-label="チュートリアルをスキップしてゲームをはじめる"
          onClick={onSkip}
        >
          スキップしてはじめる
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
    if (step.id === "name") {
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
      onClose();
    }
  };

  const skip = () => {
    markTutorial(kind, "skipped");
    onClose();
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
          <button type="button" className="font-dot nda-guide-close" aria-label="チュートリアルをやめる" onClick={skip}>
            やめる
          </button>
        </div>
        <GuideBubble text={step.text()} />
        {step.manual && (
          <button
            type="button"
            className="font-dot nda-guide-main-btn"
            disabled={!manualReady}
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
