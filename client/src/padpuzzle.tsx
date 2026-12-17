// パズドラ攻撃時パズル (player spec 2026-12-11): when a
// パズル&ドラゴンズ character first attacks in a round, a
// PAD-style orb puzzle starts for that side — once per side
// per round (at most two puzzles a round). Drag an orb to
// swap it through the board; on release (or when the timer
// runs out) matched orbs vanish, the rest fall, new orbs
// skyfall in （落ちコン）, and matching repeats until nothing
// connects. Every combo raises the side's PAD attackers'
// power for the round: a combo of the attacking skill's own
// element multiplies by 1.05, any other combo by 1.02.
// The opponent's board shows small above the active one
// only when the other side actually has a パズドラ
// character (player steer 2026-12-11): with none on the
// other side there is no opponent board at all, and when
// only the opponent has one, only their board is shown.
// Each orb is its own generated image.

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import orbFire from "./assets/orb-fire.webp";
import orbWater from "./assets/orb-water.webp";
import orbWood from "./assets/orb-wood.webp";
import orbLight from "./assets/orb-light.webp";
import orbDark from "./assets/orb-dark.webp";
import orbHeal from "./assets/orb-heal.webp";

export const PAD_COLS = 6;
export const PAD_ROWS = 5;
// 0 fire, 1 water, 2 wood, 3 light, 4 dark, 5 heal.
const ORB_SRC = [orbFire, orbWater, orbWood, orbLight, orbDark, orbHeal];
const ORB_NAMES = ["火", "水", "木", "光", "闇", "回復"];

export type PadBoard = number[][];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const randOrb = () => Math.floor(Math.random() * 6);

// A fresh board with no ready-made matches, so every combo
// is earned by the drag (skyfall combos still happen).
export function newPadBoard(): PadBoard {
  const board: PadBoard = [];
  for (let y = 0; y < PAD_ROWS; y++) {
    const row: number[] = [];
    for (let x = 0; x < PAD_COLS; x++) {
      let orb = randOrb();
      while (
        (x >= 2 && row[x - 1] === orb && row[x - 2] === orb) ||
        (y >= 2 && board[y - 1]?.[x] === orb && board[y - 2]?.[x] === orb)
      ) {
        orb = randOrb();
      }
      row.push(orb);
    }
    board.push(row);
  }
  return board;
}

// Game element id -> orb index (null = no orb element, so
// every combo counts as a different-element combo).
export function padOrbForElement(elementId: string): number | null {
  switch (elementId) {
    case "flame":
    case "fire":
      return 0;
    case "water":
    case "ice":
      return 1;
    case "earth":
    case "wind":
      return 2;
    case "light":
    case "holy":
      return 3;
    case "dark":
    case "horror":
      return 4;
    default:
      return null;
  }
}

// Connected groups of 3+ same orbs: each group is one combo.
function findCombos(board: PadBoard): { cells: [number, number][]; orb: number }[] {
  const seen = new Set<string>();
  const combos: { cells: [number, number][]; orb: number }[] = [];
  for (let y = 0; y < PAD_ROWS; y++) {
    for (let x = 0; x < PAD_COLS; x++) {
      const key = `${x},${y}`;
      if (seen.has(key)) continue;
      const orb = board[y]?.[x];
      if (orb == null || orb < 0) continue;
      const cells: [number, number][] = [];
      const stack: [number, number][] = [[x, y]];
      seen.add(key);
      while (stack.length > 0) {
        const cur = stack.pop();
        if (!cur) break;
        cells.push(cur);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
          const nx = cur[0] + dx;
          const ny = cur[1] + dy;
          const nk = `${nx},${ny}`;
          if (nx < 0 || ny < 0 || nx >= PAD_COLS || ny >= PAD_ROWS || seen.has(nk)) continue;
          if (board[ny]?.[nx] !== orb) continue;
          seen.add(nk);
          stack.push([nx, ny]);
        }
      }
      if (cells.length >= 3) combos.push({ cells, orb });
    }
  }
  return combos;
}

function applyGravity(board: PadBoard, cleared: Set<string>): PadBoard {
  const next: PadBoard = Array.from({ length: PAD_ROWS }, () =>
    Array.from({ length: PAD_COLS }, () => -1),
  );
  for (let x = 0; x < PAD_COLS; x++) {
    const kept: number[] = [];
    for (let y = PAD_ROWS - 1; y >= 0; y--) {
      if (!cleared.has(`${x},${y}`)) {
        const orb = board[y]?.[x];
        if (orb != null && orb >= 0) kept.push(orb);
      }
    }
    let writeY = PAD_ROWS - 1;
    for (const orb of kept) {
      const row = next[writeY];
      if (row) row[x] = orb;
      writeY--;
    }
    // 落ちコン: fresh orbs skyfall into the gaps.
    while (writeY >= 0) {
      const row = next[writeY];
      if (row) row[x] = randOrb();
      writeY--;
    }
  }
  return next;
}

function OrbCell({ orb, size, dim, held }: { orb: number; size: number; dim?: boolean; held?: boolean }) {
  return (
    <div
      className="overflow-hidden rounded-full"
      style={{
        width: size,
        height: size,
        opacity: dim ? 0.25 : 1,
        transform: held ? "scale(1.18)" : undefined,
        boxShadow: held ? "0 0 14px rgba(244,201,47,0.95)" : "0 1px 3px rgba(0,0,0,0.55)",
        transition: "opacity 0.18s, transform 0.12s",
      }}
    >
      <img
        src={ORB_SRC[orb] ?? ORB_SRC[0]}
        alt={ORB_NAMES[orb] ?? ""}
        draggable={false}
        className="h-full w-full select-none object-cover"
        style={{ transform: "scale(1.55)" }}
      />
    </div>
  );
}

function MiniBoard({ board, label }: { board: PadBoard; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <p className="rounded-full border border-[#b98d2f] bg-[#fffaf0]/90 px-2 py-px text-[11px] font-black text-[#7a4a10] shadow-[0_2px_0_rgba(110,79,8,.7)]">{label}</p>
      <div
        className="grid gap-[2px] rounded-lg p-1"
        style={{
          gridTemplateColumns: `repeat(${PAD_COLS}, 22px)`,
          background: "linear-gradient(180deg,#8a5a2b,#6b4423 60%,#54331a)",
          border: "2px solid #d8b45a",
          boxShadow: "0 3px 0 rgba(74,48,8,.85), inset 0 2px 0 rgba(255,233,168,.5)",
        }}
      >
        {board.flatMap((row, y) =>
          row.map((orb, x) => <OrbCell key={`${x}-${y}`} orb={orb} size={22} />),
        )}
      </div>
    </div>
  );
}

export interface PadPuzzleResult {
  mult: number;
  combos: number;
  sameCombos: number;
  board: PadBoard;
}

export function PadPuzzleOverlay({
  side,
  actorName,
  skillElement,
  board,
  otherBoard,
  onDone,
}: {
  side: "me" | "foe";
  actorName: string;
  skillElement: string;
  board: PadBoard;
  otherBoard: PadBoard | null;
  onDone: (result: PadPuzzleResult) => void;
}) {
  const [cur, setCur] = useState<PadBoard>(board);
  const [phase, setPhase] = useState<"drag" | "resolve" | "done">("drag");
  const [timeLeft, setTimeLeft] = useState(8);
  const [held, setHeld] = useState<[number, number] | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [comboInfo, setComboInfo] = useState<{ combos: number; same: number; mult: number; wave: number } | null>(null);
  const curRef = useRef(cur);
  curRef.current = cur;
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const boardRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);
  const sameOrb = padOrbForElement(skillElement);

  async function resolve(start: PadBoard) {
    if (phaseRef.current !== "drag") return;
    setPhase("resolve");
    setHeld(null);
    let b = start;
    let combos = 0;
    let same = 0;
    let wave = 0;
    for (;;) {
      const found = findCombos(b);
      if (found.length === 0) break;
      wave += 1;
      combos += found.length;
      same += found.filter((c) => sameOrb != null && c.orb === sameOrb).length;
      const cleared = new Set<string>();
      for (const c of found) for (const [x, y] of c.cells) cleared.add(`${x},${y}`);
      setMatched(cleared);
      setComboInfo({ combos, same, wave, mult: Math.pow(1.05, same) * Math.pow(1.02, combos - same) });
      await sleep(520);
      b = applyGravity(b, cleared);
      setCur(b);
      setMatched(new Set());
      await sleep(420);
    }
    const mult = Math.pow(1.05, same) * Math.pow(1.02, combos - same);
    setComboInfo({ combos, same, wave, mult });
    setPhase("done");
    await sleep(1100);
    if (!doneRef.current) {
      doneRef.current = true;
      onDone({ mult, combos, sameCombos: same, board: b });
    }
  }

  // Player drag timer: 8 seconds from the first touch (the
  // board waits untouched until then, PAD-style thinking
  // time), then the puzzle resolves wherever it stands.
  const timerStartedRef = useRef(false);
  useEffect(() => {
    if (side !== "me") return;
    const iv = setInterval(() => {
      if (!timerStartedRef.current || phaseRef.current !== "drag") return;
      setTimeLeft((t) => {
        const next = Math.max(0, t - 0.1);
        if (next <= 0) void resolve(curRef.current);
        return next;
      });
    }, 100);
    return () => clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [side]);

  // CPU puzzle: a visible random-walk drag, then resolve.
  useEffect(() => {
    if (side !== "foe") return;
    let cancelled = false;
    void (async () => {
      await sleep(650);
      let b = curRef.current.map((row) => [...row]);
      let x = Math.floor(Math.random() * PAD_COLS);
      let y = Math.floor(Math.random() * PAD_ROWS);
      setHeld([x, y]);
      for (let step = 0; step < 14 && !cancelled; step++) {
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(
          ([dx, dy]) => x + (dx ?? 0) >= 0 && x + (dx ?? 0) < PAD_COLS && y + (dy ?? 0) >= 0 && y + (dy ?? 0) < PAD_ROWS,
        );
        const dir = dirs[Math.floor(Math.random() * dirs.length)] ?? [0, 0];
        const nx = x + (dir[0] ?? 0);
        const ny = y + (dir[1] ?? 0);
        const rowA = b[y];
        const rowB = b[ny];
        if (rowA && rowB) {
          const tmp = rowA[x] ?? 0;
          rowA[x] = rowB[nx] ?? 0;
          rowB[nx] = tmp;
        }
        x = nx;
        y = ny;
        b = b.map((row) => [...row]);
        setCur(b);
        setHeld([x, y]);
        await sleep(190);
      }
      if (!cancelled) void resolve(b);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [side]);

  function cellFromEvent(e: ReactPointerEvent): [number, number] | null {
    const el = boardRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * PAD_COLS);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * PAD_ROWS);
    if (x < 0 || y < 0 || x >= PAD_COLS || y >= PAD_ROWS) return null;
    return [x, y];
  }

  // nda-pad-pointer-cancel-v1: 操作中断（通知・ジェスチャー等で
  // pointercancel）や二本目の指で誤って確定しない。掴んでいる
  // 指だけを追い、中断時は離すだけでタイマーは進み続けて
  // 掴み直せる（確定は本人の指を離した時と時間切れだけ）。
  const activePointerRef = useRef<number | null>(null);

  function onPointerDown(e: ReactPointerEvent) {
    if (side !== "me" || phaseRef.current !== "drag") return;
    if (activePointerRef.current != null) return;
    const cell = cellFromEvent(e);
    if (!cell) return;
    activePointerRef.current = e.pointerId;
    timerStartedRef.current = true;
    setHeld(cell);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  }

  function onPointerMove(e: ReactPointerEvent) {
    if (side !== "me" || phaseRef.current !== "drag" || !held) return;
    if (e.pointerId !== activePointerRef.current) return;
    const cell = cellFromEvent(e);
    if (!cell || (cell[0] === held[0] && cell[1] === held[1])) return;
    // Swap step by step toward the pointer cell.
    let [hx, hy] = held;
    const b = curRef.current.map((row) => [...row]);
    while (hx !== cell[0] || hy !== cell[1]) {
      const nx = hx + Math.sign(cell[0] - hx);
      const ny = hy + (hx === cell[0] ? Math.sign(cell[1] - hy) : 0);
      const rowA = b[hy];
      const rowB = b[ny];
      if (rowA && rowB) {
        const tmp = rowA[hx] ?? 0;
        rowA[hx] = rowB[nx] ?? 0;
        rowB[nx] = tmp;
      }
      hx = nx;
      hy = ny;
    }
    setCur(b);
    setHeld([hx, hy]);
  }

  function onPointerUp(e: ReactPointerEvent) {
    if (side !== "me" || phaseRef.current !== "drag" || !held) return;
    if (e.pointerId !== activePointerRef.current) return;
    activePointerRef.current = null;
    void resolve(curRef.current);
  }

  function onPointerCancel(e: ReactPointerEvent) {
    if (e.pointerId !== activePointerRef.current) return;
    activePointerRef.current = null;
    setHeld(null);
  }

  // nda-polish-pad-board-fit-v1: 盤面を画面幅・高さに合わせる。
  // 固定52pxだと小さいスマホ（幅320px等）で盤面がはみ出し、
  // 横向きでは縦が溢れる。回転・リサイズにも追従する。
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== "undefined" ? window.innerWidth : 390,
    h: typeof window !== "undefined" ? window.innerHeight : 844,
  }));
  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);
  const cellSize = Math.max(
    34,
    Math.min(
      52,
      Math.floor((viewport.w - 57) / PAD_COLS),
      Math.floor((viewport.h - 300) / PAD_ROWS),
    ),
  );
  return (
    <div
      className="fixed inset-0 z-[96] flex flex-col items-center justify-center gap-2 px-3 py-3 shell-pb-3"
      role="alertdialog"
      aria-label={`パズドラパズル ${actorName}`}
      style={{
        background:
          "radial-gradient(rgba(138,106,36,.14) 1.2px, transparent 1.6px) 0 0 / 10px 10px, linear-gradient(180deg, rgba(255,253,242,.96), rgba(247,234,208,.96) 58%, rgba(236,217,168,.96))",
        boxShadow: "inset 0 0 0 3px #b98d2f, inset 0 0 0 5px #fffaf0, inset 0 0 90px rgba(185,141,47,.35)",
      }}
    >
      <p className="font-dot text-[24px] font-black text-[#a83226]" style={{ textShadow: "0 2px 0 #fff, 0 0 16px rgba(244,201,47,0.9)" }}>
        パズドラパズル！
      </p>
      <p className="rounded-full border border-[#d8b45a] bg-[#fffaf0]/85 px-3 py-0.5 text-[12px] font-black text-[#4a3200]">
        {side === "me" ? "あなた" : "相手"}の{actorName}の攻撃！
        {sameOrb != null ? ` ${ORB_NAMES[sameOrb]}コンボで威力1.05倍、他属性1.02倍` : " 1コンボで威力1.02倍"}
      </p>
      {otherBoard && (
        <MiniBoard board={otherBoard} label={side === "me" ? "相手のパズル" : "あなたのパズル"} />
      )}
      <style>{`
        @keyframes padComboPop { 0% { transform: scale(.4) rotate(-6deg); opacity: 0; } 55% { transform: scale(1.25) rotate(2deg); opacity: 1; } 100% { transform: scale(1) rotate(0deg); opacity: 1; } }
        @keyframes padTimerPulse { 0%,100% { filter: brightness(1); } 50% { filter: brightness(1.7); } }
        .pad-combo-pop { animation: padComboPop .38s cubic-bezier(.2,1.6,.4,1) both; }
        .pad-timer-low { animation: padTimerPulse .45s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .pad-combo-pop, .pad-timer-low { animation: none; } }
      `}</style>
      <div className="relative">
      <div
        ref={boardRef}
        data-nda="nda-pad-pointer-cancel-v1 nda-polish-pad-board-fit-v1"
        className="grid touch-none gap-[3px] rounded-xl p-[6px]"
        style={{
          gridTemplateColumns: `repeat(${PAD_COLS}, ${cellSize}px)`,
          background:
            "radial-gradient(rgba(255,233,168,.16) 1.2px, transparent 1.6px) 0 0 / 9px 9px, linear-gradient(180deg,#8a5a2b,#6b4423 55%,#4e3016)",
          border: "3px solid #d8b45a",
          boxShadow:
            "0 5px 0 rgba(74,48,8,.9), 0 18px 36px rgba(74,48,8,.45), 0 0 30px rgba(244,201,47,0.55), inset 0 2px 0 rgba(255,233,168,.6)",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        {cur.flatMap((row, y) =>
          row.map((orb, x) => (
            <OrbCell
              key={`${x}-${y}`}
              orb={orb}
              size={cellSize}
              dim={matched.has(`${x},${y}`)}
              held={held != null && held[0] === x && held[1] === y}
            />
          )),
        )}
      </div>
      {phase !== "drag" && comboInfo && comboInfo.combos > 0 && (
        <div key={`${comboInfo.wave}-${comboInfo.combos}`} className="pad-combo-pop pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          {comboInfo.wave >= 2 && (
            <span className="font-dot text-[20px] font-black text-[#fff7d6]" style={{ textShadow: "0 2px 0 #7a4a10, 0 0 14px rgba(244,201,47,.95)" }}>落ちコン！</span>
          )}
          <span
            className="font-dot font-black"
            style={{
              fontSize: Math.min(64, 34 + comboInfo.combos * 5),
              color: comboInfo.same > 0 ? "#ffd23e" : "#ffffff",
              textShadow: "0 3px 0 #7a4a10, 0 0 22px rgba(244,201,47,.95), 0 6px 18px rgba(74,48,8,.6)",
              WebkitTextStroke: "2px #7a4a10",
            }}
          >
            {comboInfo.combos}コンボ！
          </span>
        </div>
      )}
      </div>
      {side === "me" && phase === "drag" && (
        <div className="flex items-center gap-2">
        <div className="h-3 w-[320px] max-w-[78vw] overflow-hidden rounded-full border-2 border-[#b98d2f] bg-[#fffaf0] shadow-[inset_0_2px_4px_rgba(110,79,8,.35)]">
          <div
            className={timeLeft < 2.5 ? "pad-timer-low h-full rounded-full" : "h-full rounded-full"}
            style={{
              width: `${(timeLeft / 8) * 100}%`,
              background: timeLeft < 2.5 ? "#e83e3e" : "#3ecf5a",
              transition: "width 0.1s linear",
            }}
          />
        </div>
        <span className="min-w-[34px] text-[13px] font-black" style={{ color: timeLeft < 2.5 ? "#c62828" : "#4a3200" }}>{timeLeft.toFixed(1)}秒</span>
        </div>
      )}
      <p className="min-h-[22px] text-[14px] font-black text-[#4a3200]" style={{ textShadow: "0 1.5px 0 rgba(255,255,255,.85)" }}>
        {phase === "drag"
          ? side === "me"
            ? "ドロップを引っぱって入れ替えよう！"
            : "相手がパズル中…"
          : comboInfo
            ? `${comboInfo.combos}コンボ！（同属性${comboInfo.same}）威力${comboInfo.mult.toFixed(2)}倍！`
            : "コンボ判定中…"}
      </p>
    </div>
  );
}
