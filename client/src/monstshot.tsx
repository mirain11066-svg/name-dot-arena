// モンスト引っ張りショット (player spec 2026-12-11): when a
// モンスターストライク character first attacks in a round,
// a Monster-Strike-style pull shot starts for that side —
// once per side per round (at most two shots a round, the
// same cadence as the パズドラ puzzle). Pull the attacker's
// icon back and release: it flies, bounces off the walls,
// and every icon it touches (ally or enemy) raises that
// side's モンスト attackers' power for the round by x1.04
// per hit. The opponent's icons are on the field too, so
// both sides' boards are visible in one field.

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

export interface MonstIcon {
  name: string;
  src: string | null;
  color: string;
  side: "me" | "foe";
  actor?: boolean;
}

export interface MonstShotResult {
  mult: number;
  hits: number;
}

const FIELD_W = 340;
const FIELD_H = 440;
const R = 30; // icon radius
const HIT_MULT = 1.04;
const AIM_SECONDS = 12; // nda-monst-aim-timeout-v1

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

interface Placed extends MonstIcon {
  x: number;
  y: number;
}

// Deterministic-ish layout: actor low-center, allies beside
// it, enemies across the upper field, so a good angle can
// chain several hits off the walls.
function layout(icons: MonstIcon[], side: "me" | "foe"): Placed[] {
  const allies = icons.filter((i) => i.side === side && !i.actor);
  const foes = icons.filter((i) => i.side !== side);
  const actor = icons.find((i) => i.actor);
  const placed: Placed[] = [];
  if (actor) placed.push({ ...actor, x: FIELD_W / 2, y: FIELD_H - 90 });
  const allySpots: [number, number][] = [
    [70, FIELD_H - 170],
    [FIELD_W - 70, FIELD_H - 170],
    [FIELD_W / 2, FIELD_H - 230],
  ];
  allies.forEach((a, i) => {
    const spot = allySpots[i % allySpots.length] ?? [70, 200];
    placed.push({ ...a, x: spot[0], y: spot[1] });
  });
  const foeSpots: [number, number][] = [
    [70, 90],
    [FIELD_W / 2, 70],
    [FIELD_W - 70, 90],
    [120, 180],
    [FIELD_W - 120, 180],
  ];
  foes.forEach((f, i) => {
    const spot = foeSpots[i % foeSpots.length] ?? [170, 90];
    placed.push({ ...f, x: spot[0], y: spot[1] });
  });
  return placed;
}

function IconBadge({ icon, x, y, flash, dim }: { icon: Placed; x: number; y: number; flash?: boolean; dim?: boolean }) {
  return (
    <div
      className="absolute flex flex-col items-center"
      style={{
        left: x - R,
        top: y - R,
        width: R * 2,
        pointerEvents: "none",
        opacity: dim ? 0.55 : 1,
        zIndex: icon.actor ? 3 : 2,
      }}
    >
      <div
        className="overflow-hidden rounded-full"
        style={{
          width: R * 2,
          height: R * 2,
          border: `3px solid ${flash ? "#f4c92f" : icon.side === "me" ? "#3ecf5a" : "#e83e3e"}`,
          boxShadow: flash
            ? "0 0 22px rgba(244,201,47,1)"
            : icon.actor
              ? "0 0 16px rgba(124,199,255,0.9)"
              : "0 2px 6px rgba(0,0,0,0.6)",
          background: icon.color,
          transform: flash ? "scale(1.15)" : undefined,
          transition: "transform 0.12s, box-shadow 0.12s",
        }}
      >
        {icon.src ? (
          <img src={icon.src} alt={icon.name} draggable={false} className="h-full w-full select-none object-cover" style={{ objectPosition: "50% 18%" }} />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[22px] font-black text-white">
            {icon.name.slice(0, 1)}
          </div>
        )}
      </div>
      <p
        className="mt-[1px] max-w-[84px] truncate text-center text-[10px] font-bold text-white"
        style={{ textShadow: "0 1px 3px rgba(0,0,0,0.9)" }}
      >
        {icon.name}
      </p>
    </div>
  );
}

export function MonstShotOverlay({
  side,
  actorName,
  icons,
  onDone,
}: {
  side: "me" | "foe";
  actorName: string;
  icons: MonstIcon[];
  onDone: (result: MonstShotResult) => void;
}) {
  const [placed] = useState<Placed[]>(() => layout(icons, side));
  const actorStart = placed.find((p) => p.actor) ?? { x: FIELD_W / 2, y: FIELD_H - 90 };
  const [pos, setPos] = useState({ x: actorStart.x, y: actorStart.y });
  const [pull, setPull] = useState<{ dx: number; dy: number } | null>(null);
  const [phase, setPhase] = useState<"aim" | "fly" | "done">("aim");
  const [hits, setHits] = useState(0);
  const [flashIdx, setFlashIdx] = useState<number | null>(null);
  const [aimLeft, setAimLeft] = useState(AIM_SECONDS);
  const fieldRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const doneRef = useRef(false);
  const posRef = useRef(pos);
  posRef.current = pos;
  const pullRef = useRef(pull);
  pullRef.current = pull;

  function finish(finalHits: number) {
    if (doneRef.current) return;
    doneRef.current = true;
    setPhase("done");
    const mult = Math.pow(HIT_MULT, finalHits);
    void sleep(1150).then(() => onDone({ mult, hits: finalHits }));
  }

  // Flight physics: constant friction, wall bounces, and a
  // hit counted each time the flying icon touches another
  // icon (per-icon cooldown so one graze counts once, but a
  // later re-touch after bouncing away counts again).
  function launch(vx0: number, vy0: number) {
    if (phaseRef.current !== "aim") return;
    setPhase("fly");
    setPull(null);
    let { x, y } = posRef.current;
    let vx = vx0;
    let vy = vy0;
    let hitCount = 0;
    const lastHitAt = new Map<number, number>();
    const startedAt = performance.now();
    let last = startedAt;
    const step = (now: number) => {
      const dt = Math.min(32, now - last) / 16.7;
      last = now;
      x += vx * dt;
      y += vy * dt;
      if (x < R) { x = R; vx = Math.abs(vx) * 0.92; }
      if (x > FIELD_W - R) { x = FIELD_W - R; vx = -Math.abs(vx) * 0.92; }
      if (y < R) { y = R; vy = Math.abs(vy) * 0.92; }
      if (y > FIELD_H - R) { y = FIELD_H - R; vy = -Math.abs(vy) * 0.92; }
      placed.forEach((icon, i) => {
        if (icon.actor) return;
        const dx = x - icon.x;
        const dy = y - icon.y;
        const dist = Math.hypot(dx, dy);
        if (dist < R * 2 && now - (lastHitAt.get(i) ?? -9999) > 450) {
          lastHitAt.set(i, now);
          hitCount++;
          setHits(hitCount);
          setFlashIdx(i);
          setTimeout(() => setFlashIdx((cur) => (cur === i ? null : cur)), 260);
          // Bounce off the touched icon.
          const nx = dist > 0.01 ? dx / dist : 0;
          const ny = dist > 0.01 ? dy / dist : -1;
          const dot = vx * nx + vy * ny;
          if (dot < 0) {
            vx -= 2 * dot * nx;
            vy -= 2 * dot * ny;
            vx *= 0.94;
            vy *= 0.94;
          }
          x = icon.x + nx * R * 2;
          y = icon.y + ny * R * 2;
        }
      });
      const friction = Math.pow(0.985, dt);
      vx *= friction;
      vy *= friction;
      setPos({ x, y });
      const speed = Math.hypot(vx, vy);
      if (speed < 0.55 || now - startedAt > 7000) {
        finish(hitCount);
        return;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // CPU shot: a visible pull-back, then a random strong
  // launch angled toward the enemy side of the field.
  useEffect(() => {
    if (side !== "foe") return;
    let cancelled = false;
    void (async () => {
      await sleep(700);
      if (cancelled) return;
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
      const power = 13 + Math.random() * 5;
      setPull({ dx: -Math.cos(angle) * 70, dy: -Math.sin(angle) * 70 });
      await sleep(650);
      if (cancelled) return;
      launch(Math.cos(angle) * power, Math.sin(angle) * power);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [side]);

  // Player aim limit: never leave the battle waiting forever.
  // At zero, launch with the current pull (or straight up).
  useEffect(() => {
    if (side !== "me") return;
    const startedAt = performance.now();
    const id = window.setInterval(() => {
      if (phaseRef.current !== "aim") { window.clearInterval(id); return; }
      const left = AIM_SECONDS - (performance.now() - startedAt) / 1000;
      setAimLeft(Math.max(0, left));
      if (left <= 0) {
        window.clearInterval(id);
        const cur = pullRef.current;
        const len = cur ? Math.hypot(cur.dx, cur.dy) : 0;
        if (cur && len >= 18) launch((-cur.dx / len) * (6 + (len / 130) * 13), (-cur.dy / len) * (6 + (len / 130) * 13));
        else launch(0, -13);
      }
    }, 100);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [side]);

  function fieldPoint(e: ReactPointerEvent): { x: number; y: number } {
    const el = fieldRef.current;
    if (!el) return { x: actorStart.x, y: actorStart.y };
    const rect = el.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * FIELD_W,
      y: ((e.clientY - rect.top) / rect.height) * FIELD_H,
    };
  }

  function onPointerDown(e: ReactPointerEvent) {
    if (side !== "me" || phaseRef.current !== "aim") return;
    const p = fieldPoint(e);
    if (Math.hypot(p.x - actorStart.x, p.y - actorStart.y) > R * 2.2) return;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    setPull({ dx: p.x - actorStart.x, dy: p.y - actorStart.y });
  }

  function onPointerMove(e: ReactPointerEvent) {
    if (side !== "me" || phaseRef.current !== "aim" || !pull) return;
    const p = fieldPoint(e);
    let dx = p.x - actorStart.x;
    let dy = p.y - actorStart.y;
    const len = Math.hypot(dx, dy);
    const maxPull = 130;
    if (len > maxPull) {
      dx = (dx / len) * maxPull;
      dy = (dy / len) * maxPull;
    }
    setPull({ dx, dy });
  }

  function onPointerUp() {
    if (side !== "me" || phaseRef.current !== "aim" || !pull) return;
    const len = Math.hypot(pull.dx, pull.dy);
    if (len < 18) {
      setPull(null);
      return;
    }
    // Slingshot: launch opposite the pull, power by distance.
    const power = 6 + (len / 130) * 13;
    launch((-pull.dx / len) * power, (-pull.dy / len) * power);
  }

  const mult = Math.pow(HIT_MULT, hits);
  const actorIcon = placed.find((p) => p.actor);
  return (
    <div
      className="fixed inset-0 z-[96] flex flex-col items-center justify-center gap-2 bg-black/80 px-3 py-3 shell-pb-3"
      role="alertdialog"
      aria-label={`モンストショット ${actorName}`}
    >
      <p className="font-dot text-[22px] text-[#7cc7ff]" style={{ textShadow: "0 0 14px rgba(124,199,255,0.85)" }}>
        モンストショット！
      </p>
      <p className="text-[12px] font-bold text-white">
        {side === "me" ? "あなた" : "相手"}の{actorName}の攻撃！当たった数だけ威力1.04倍ずつアップ
      </p>
      {side === "me" && phase === "aim" && (
        <div className="nda-monst-aim-timeout-v1 flex w-[340px] max-w-[92vw] items-center gap-2" aria-label={`残り${Math.ceil(aimLeft)}秒`}>
          <div className="h-[10px] flex-1 overflow-hidden rounded-full border border-[#b8860b] bg-[#fff3d6]">
            <div className="h-full rounded-full" style={{ width: `${(aimLeft / AIM_SECONDS) * 100}%`, background: aimLeft < 3 ? "#d43a2a" : "linear-gradient(90deg,#e8b93c,#f7d774)", transition: "width 0.1s linear" }} />
          </div>
          <span className="min-w-[34px] text-[13px] font-black" style={{ color: aimLeft < 3 ? "#ff8a7a" : "#ffe27a" }}>{aimLeft.toFixed(1)}秒</span>
        </div>
      )}
      <div
        ref={fieldRef}
        className="relative touch-none overflow-hidden rounded-xl"
        style={{
          width: FIELD_W,
          maxWidth: "92vw",
          aspectRatio: `${FIELD_W} / ${FIELD_H}`,
          background: "linear-gradient(180deg,#123a6b,#0a1e3d 60%,#123a2a)",
          border: "3px solid #7cc7ff",
          boxShadow: "0 0 30px rgba(124,199,255,0.45)",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => setPull(null)}
      >
        {/* Aim guide: dotted line opposite the pull. */}
        {pull && phase === "aim" && (
          <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${FIELD_W} ${FIELD_H}`} aria-hidden="true">
            <line
              x1={actorStart.x}
              y1={actorStart.y}
              x2={actorStart.x - pull.dx * 1.9}
              y2={actorStart.y - pull.dy * 1.9}
              stroke="#f4c92f"
              strokeWidth="4"
              strokeDasharray="2 10"
              strokeLinecap="round"
            />
            <line
              x1={actorStart.x}
              y1={actorStart.y}
              x2={actorStart.x + pull.dx}
              y2={actorStart.y + pull.dy}
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="3"
            />
            {/* Gold arrowhead + power ring: grows as the pull nears max. */}
            {(() => {
              const ratio = Math.min(1, Math.hypot(pull.dx, pull.dy) / 130);
              const gx = actorStart.x - pull.dx * 1.9;
              const gy = actorStart.y - pull.dy * 1.9;
              return (
                <g className="nda-monst-aim-power">
                  <circle cx={gx} cy={gy} r={6 + ratio * 7} fill="none" stroke="#f4c92f" strokeWidth={2 + ratio * 2} opacity={0.55 + ratio * 0.45} />
                  <circle cx={gx} cy={gy} r={3 + ratio * 2} fill="#ffe27a" />
                  <text x={gx} y={gy - 16 - ratio * 6} textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffe27a" stroke="rgba(0,0,0,0.65)" strokeWidth="3" paintOrder="stroke">
                    {`パワー${Math.round(ratio * 100)}%`}
                  </text>
                </g>
              );
            })()}
          </svg>
        )}
        {placed.map((icon, i) =>
          icon.actor ? null : (
            <IconBadge key={`${icon.name}-${i}`} icon={icon} x={icon.x} y={icon.y} flash={flashIdx === i} />
          ),
        )}
        {actorIcon && (
          <IconBadge
            icon={actorIcon}
            x={phase === "aim" && pull ? actorStart.x + pull.dx * 0.35 : pos.x}
            y={phase === "aim" && pull ? actorStart.y + pull.dy * 0.35 : pos.y}
          />
        )}
      </div>
      <p className="min-h-[22px] text-[14px] font-bold text-white">
        {phase === "aim"
          ? side === "me"
            ? "アイコンを引っぱって離そう！"
            : "相手が狙い中…"
          : `${hits}ヒット！モンストキャラの威力${mult.toFixed(2)}倍！`}
      </p>
    </div>
  );
}
