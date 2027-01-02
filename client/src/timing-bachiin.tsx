// nda-timing-bachiin-v2 (2027-01-02 未來指示):
// バトル常設の技術ギミック「タイミングバチィン」。
// 味方の攻撃わざカットインの直前、わざごとに決まった指示
// (タップ / 上下左右スワイプ) を、縮むリングが金の輪に
// 重なる瞬間に出すとクリティカル確定・威力上昇。
// 指示は近距離/遠距離では分けず、わざ名ごとに固定する
// (同じわざはいつも同じ指示なので覚えられる)。
// 失敗しても威力は下がらない (下振れなし)。
import { useEffect, useRef, useState } from "react";
import { playFileSe } from "./audio";
import bachiinSe from "./assets/battle-start-bachiin.mp3"; // nda-battle-start-bachiin-v1 未來選択「1 王道バチィン」実録素材を流用

export type TimingGesture = "tap" | "right" | "left" | "up" | "down";
export type TimingGrade = "perfect" | "good" | "hit" | "miss";
export type TimingResult = {
  grade: TimingGrade;
  mult: number;
  crit: boolean;
  label: string;
};

const GESTURES: TimingGesture[] = ["tap", "right", "left", "up", "down"];

export function timingGestureForSkill(skillName: string): TimingGesture {
  let h = 0;
  for (let i = 0; i < skillName.length; i++) {
    h = (h * 31 + skillName.charCodeAt(i)) >>> 0;
  }
  return GESTURES[h % GESTURES.length]!;
}

export const TIMING_GESTURE_LABEL: Record<TimingGesture, string> = {
  tap: "バチィン！タップ！",
  right: "→ スワイプ！",
  left: "← スワイプ！",
  up: "↑ スワイプ！",
  down: "↓ スワイプ！",
};

// リングが金の輪に重なる時刻 (表示開始から)。
// nda-timing-bachiin-v2: カットイン前へ移したぶん全体を短くし、
// バトルが間延びしない尺にする。判定窓はスマホの指でも
// 狙える幅を残す (PERFECT ±160ms / GOOD ±340ms)。
const TARGET_MS = 950;
const END_MS = 1500;

export function TimingBachiinOverlay(props: {
  actorName: string;
  skillName: string;
  gesture: TimingGesture;
  onDone: (result: TimingResult) => void;
}) {
  const [result, setResult] = useState<TimingResult | null>(null);
  const startRef = useRef(performance.now());
  const doneRef = useRef(false);
  const pointerRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const onDoneRef = useRef(props.onDone);
  onDoneRef.current = props.onDone;

  function finish(r: TimingResult) {
    if (doneRef.current) return;
    doneRef.current = true;
    setResult(r);
    if (r.grade === "perfect" || r.grade === "good") {
      playFileSe(bachiinSe as string, r.grade === "perfect" ? 1 : 0.9, 0, 1);
      try {
        navigator.vibrate?.(r.grade === "perfect" ? [45, 30, 90] : 40);
      } catch { /* ignore */ }
    }
    const elapsed = performance.now() - startRef.current;
    const flash = r.grade === "miss" ? 240 : Math.min(420, Math.max(240, END_MS - elapsed));
    window.setTimeout(() => onDoneRef.current(r), flash);
  }

  function judge(got: TimingGesture) {
    if (doneRef.current) return;
    const dt = performance.now() - startRef.current - TARGET_MS;
    if (got !== props.gesture) {
      finish({ grade: "miss", mult: 1, crit: false, label: "ちがう！" });
      return;
    }
    const adt = Math.abs(dt);
    if (adt > 520) {
      finish({ grade: "miss", mult: 1, crit: false, label: dt < 0 ? "はやい！" : "おそい！" });
    } else if (adt <= 160) {
      finish({ grade: "perfect", mult: 1, crit: true, label: "バチィン！！" });
    } else if (adt <= 340) {
      finish({ grade: "good", mult: 1.25, crit: false, label: "バチィン！" });
    } else {
      finish({ grade: "hit", mult: 1.1, crit: false, label: "バチッ！" });
    }
  }

  useEffect(() => {
    startRef.current = performance.now();
    const timer = window.setTimeout(() => {
      finish({ grade: "miss", mult: 1, crit: false, label: "" });
    }, END_MS);
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, TimingGesture> = {
        ArrowRight: "right",
        ArrowLeft: "left",
        ArrowUp: "up",
        ArrowDown: "down",
        " ": "tap",
        Enter: "tap",
      };
      const g = map[e.key];
      if (g) {
        e.preventDefault();
        judge(g);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="nda-timing-bachiin"
      role="alertdialog"
      aria-label={`${props.actorName}の${props.skillName} ${TIMING_GESTURE_LABEL[props.gesture]}`}
      data-nda-timing-bachiin="v2"
      onPointerDown={(e) => {
        if (props.gesture === "tap") { judge("tap"); return; }
        pointerRef.current = { x: e.clientX, y: e.clientY, t: performance.now() };
      }}
      onPointerMove={(e) => {
        const p = pointerRef.current;
        if (!p || doneRef.current) return;
        const dx = e.clientX - p.x; const dy = e.clientY - p.y;
        const adx = Math.abs(dx); const ady = Math.abs(dy);
        if (Math.max(adx, ady) >= 36) {
          pointerRef.current = null;
          judge(adx >= ady ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up");
        }
      }}
      onPointerUp={(e) => {
        const p = pointerRef.current;
        pointerRef.current = null;
        if (!p || doneRef.current) return;
        const dx = e.clientX - p.x; const dy = e.clientY - p.y;
        const adx = Math.abs(dx); const ady = Math.abs(dy);
        if (Math.max(adx, ady) >= 36) {
          judge(adx >= ady ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up");
        } else if (performance.now() - p.t <= 400) { judge("tap"); }
      }}
      onPointerCancel={() => {
        pointerRef.current = null;
      }}
    >
      {!result && (
        <>
          <div className="nda-timing-bachiin-banner font-dot" aria-hidden="true">
            <span className="nda-timing-bachiin-skill">{props.actorName}の{props.skillName}</span>
            <span className="nda-timing-bachiin-order">{TIMING_GESTURE_LABEL[props.gesture]}</span>
            <span className="nda-timing-bachiin-sub">リングが重なった瞬間！</span>
          </div>
          <div className="nda-timing-bachiin-rings" aria-hidden="true">
            <span className="nda-timing-bachiin-ring-target" />
            <span className="nda-timing-bachiin-ring-shrink" />
            <span className={`nda-timing-bachiin-arrow nda-timing-bachiin-arrow--${props.gesture}`} />
            <span className="nda-timing-bachiin-ring-core" />
          </div>
        </>
      )}
      {result && result.label && (
        <div
          className={`nda-timing-bachiin-result nda-timing-bachiin-result--${result.grade} font-dot`}
          aria-hidden="true"
        >
          <span className="nda-timing-bachiin-rays" />
          {Array.from({ length: 14 }, (_, i) => (
            <span
              key={i}
              className="nda-timing-bachiin-confetti"
              style={{ ["--i" as string]: i } as React.CSSProperties}
            />
          ))}
          <span className="nda-timing-bachiin-result-text">{result.label}</span>
          {result.grade === "perfect" && (
            <span className="nda-timing-bachiin-result-sub">クリティカル確定！</span>
          )}
          {result.grade === "good" && (
            <span className="nda-timing-bachiin-result-sub">威力アップ！</span>
          )}
        </div>
      )}
    </div>
  );
}
