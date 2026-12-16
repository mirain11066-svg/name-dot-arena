// チュートリアル (player request 2026-12-16): a hands-on
// summon tutorial (name input -> summon -> card obtained,
// using the real summon so the card really joins the
// collection) and a hands-on battle tutorial (deck select
// -> move select -> target -> attack / HP / rounds /
// victory in a guaranteed-winnable practice battle that
// never touches the player's cards, decks or record).
// Shown once on first launch (after name/avatar setup),
// skippable at any point, and replayable any time from
// その他 / 設定. Progress lives on this device only, so
// existing players' data is never touched: a player who
// already owns cards is never auto-shown the welcome.

import { useEffect, useMemo, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { api, type ApiResponse } from "./api";
import { CardView, MagicCircle } from "./card";
import { FULL_CARD_ART, type Appearance } from "./sprite";
import { ensureIllustration } from "./real-art";
import {
ELEMENT_COLORS,
ELEMENT_NAMES,
RARITY_LABEL,
isHealSkill,
skillPowerLabel,
type Card,
} from "./game";
import guideSprite from "./assets/slime-sprite.png";
import practiceSlimeArt from "./assets/slime-art.webp";
import practiceJibanyanArt from "./assets/jibanyan-art.webp";
import practiceKirbyArt from "./assets/kirby-art.webp";

const FIELDS = actionFields<typeof Actions>();

export type TutorialKind = "summon" | "battle";
type TutorialMark = "done" | "skipped";
type TutorialState = {
  welcomed?: boolean;
  summon?: TutorialMark;
  battle?: TutorialMark;
};

const STORAGE_KEY = "nda-tutorial-v1";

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
  // A completed tutorial stays completed even if a replay
  // is skipped halfway.
  if (current[kind] === "done" && mark === "skipped") return;
  saveTutorialState({ welcomed: true, [kind]: mark });
}

const panelStyle = {
  background:
    "linear-gradient(180deg, rgba(18,24,54,0.97) 0%, rgba(8,11,28,0.97) 100%)",
  border: "1px solid #3a4a8f",
  boxShadow:
    "0 12px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(160,190,255,0.25)",
} as const;

function GuideBubble({ text }: { text: string }) {
  return (
    <div className="flex items-end gap-2" role="status" aria-live="polite">
      <img
        src={guideSprite}
        alt=""
        aria-hidden="true"
        className="h-[52px] w-[52px] shrink-0 object-contain sm:h-[64px] sm:w-[64px]"
        style={{
          imageRendering: "pixelated",
          filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.55))",
          animation: "floaty 2.2s ease-in-out infinite",
        }}
      />
      <div
        className="relative min-w-0 flex-1 rounded-2xl px-3.5 py-2.5"
        style={{
          background: "linear-gradient(180deg,#fff8e1,#ffeec2)",
          border: "2px solid #b8860b",
          boxShadow: "0 6px 18px rgba(0,0,0,0.45)",
        }}
      >
        <span
          aria-hidden="true"
          className="absolute -left-[9px] bottom-3 h-4 w-4 rotate-45"
          style={{
            background: "#ffeec2",
            borderLeft: "2px solid #b8860b",
            borderBottom: "2px solid #b8860b",
          }}
        />
        <p className="font-dot text-[14px] leading-relaxed text-[#3a2a00] sm:text-[15px]">
          {text}
        </p>
      </div>
    </div>
  );
}

function StepDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className="h-[8px] rounded-full transition-all duration-300"
          style={{
            width: i === current ? 34 : 14,
            background: i <= current ? "#38bdf8" : "#26336b",
            boxShadow: i <= current ? "0 0 10px rgba(56,189,248,0.8)" : "none",
          }}
        />
      ))}
    </div>
  );
}

function Shell({
  title,
  step,
  steps,
  guide,
  onSkip,
  skipLabel,
  children,
}: {
  title: string;
  step: number;
  steps: number;
  guide: string;
  onSkip: () => void;
  skipLabel: string;
  children: React.ReactNode;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [title, step]);
  return (
    <div
      ref={scrollRef}
      className="fixed inset-0 z-[70] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={{
        background:
          "radial-gradient(ellipse 90% 55% at 50% 0%, rgba(56,189,248,0.22), transparent 65%), linear-gradient(180deg, #0b1230 0%, #070b1a 70%)",
        paddingTop: "calc(var(--shell-top, 0px) + 14px)",
        paddingBottom: "calc(var(--shell-bottom, 0px) + 20px)",
        touchAction: "pan-y",
      }}
    >
      <div className="mx-auto w-full max-w-3xl px-4 lg:max-w-5xl">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-dot text-[11px] tracking-[0.3em] text-[#7dd3fc]">
              チュートリアル {step + 1} / {steps}
            </p>
            <h2
              className="font-dot truncate text-[22px] leading-tight text-white sm:text-[28px]"
              style={{ textShadow: "0 3px 0 rgba(0,0,0,0.55), 0 0 18px rgba(56,189,248,0.55)" }}
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onSkip}
            aria-label={`${title}を${skipLabel}`}
            className="font-dot shrink-0 rounded-full px-4 py-2 text-[13px] text-[#cfe0ff]"
            style={{ background: "rgba(10,15,34,0.88)", border: "1px solid #26336b" }}
          >
            {skipLabel}
          </button>
        </div>
        <div className="mt-2.5">
          <StepDots total={steps} current={step} />
        </div>
        <div className="mt-3">
          <GuideBubble text={guide} />
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

// ---- First-launch welcome --------------------------------

export function TutorialWelcome({
  onStart,
  onSkip,
}: {
  onStart: (kind: TutorialKind) => void;
  onSkip: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[70] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="チュートリアルの案内"
      style={{
        background:
          "radial-gradient(ellipse 90% 55% at 50% 0%, rgba(56,189,248,0.25), transparent 65%), linear-gradient(180deg, #0b1230 0%, #070b1a 70%)",
        paddingTop: "calc(var(--shell-top, 0px) + 22px)",
        paddingBottom: "calc(var(--shell-bottom, 0px) + 22px)",
        touchAction: "pan-y",
      }}
    >
      <div className="mx-auto w-full max-w-xl px-4">
        <p className="font-dot text-center text-[12px] tracking-[0.35em] text-[#7dd3fc]">
          ようこそ
        </p>
        <h2
          className="font-dot mt-1 text-center text-[28px] leading-tight text-white sm:text-[34px]"
          style={{ textShadow: "0 3px 0 rgba(0,0,0,0.55), 0 0 20px rgba(56,189,248,0.6)" }}
        >
          ネームドットアリーナへ！
        </h2>
        <div className="mt-5">
          <GuideBubble text="はじめまして！ 名前を呼んでカードを召喚して、3枚のデッキで戦うゲームだよ。まずは実際に操作しながら覚えよう！" />
        </div>
        <div className="mt-5 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onStart("summon")}
            aria-label="召喚チュートリアルをはじめる"
            className="w-full rounded-2xl px-4 py-4 text-left"
            style={{
              ...panelStyle,
              border: "1.5px solid #38bdf8",
              boxShadow: "0 0 22px rgba(56,189,248,0.4), inset 0 1px 0 rgba(160,190,255,0.3)",
            }}
          >
            <span className="font-dot block text-[19px] text-white">
              1. 召喚チュートリアル
            </span>
            <span className="mt-1 block text-[13px] leading-relaxed text-[#9fb2d8]">
              名前を入力して、本当に1枚召喚してカードを手に入れるよ。
            </span>
          </button>
          <button
            type="button"
            onClick={() => onStart("battle")}
            aria-label="戦闘チュートリアルをはじめる"
            className="w-full rounded-2xl px-4 py-4 text-left"
            style={panelStyle}
          >
            <span className="font-dot block text-[19px] text-white">
              2. 戦闘チュートリアル
            </span>
            <span className="mt-1 block text-[13px] leading-relaxed text-[#9fb2d8]">
              デッキ選択から、わざ・狙い・攻撃・勝利まで練習バトルで覚えるよ。
            </span>
          </button>
          <button
            type="button"
            onClick={onSkip}
            aria-label="チュートリアルをスキップしてゲームをはじめる"
            className="font-dot min-h-[48px] w-full rounded-xl text-[15px] text-[#9fb2d8]"
            style={{ background: "rgba(16,23,54,0.85)", border: "1px solid #26336b" }}
          >
            スキップしてはじめる
          </button>
          <p className="text-center text-[12px] text-[#7d8db0]">
            あとから「その他」や「設定」でも見直せるよ。
          </p>
        </div>
      </div>
    </div>
  );
}

// ---- Summon tutorial -------------------------------------

type SummonResult = ApiResponse<typeof api, "generateCard">;

const NAME_SUGGESTIONS = ["すし", "ドラゴン", "たろう", "ねこ", "ロボット"];

function SummonTutorial({
  playerName,
  summonEnergy,
  onClose,
  onNextBattle,
  onGoSummon,
}: {
  playerName: string | null;
  summonEnergy: number;
  onClose: () => void;
  onNextBattle: () => void;
  onGoSummon: () => void;
}) {
  const queryClient = useQueryClient();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [choices, setChoices] = useState<{ name: string; work: string }[] | null>(null);
  const [summoning, setSummoning] = useState(false);
  const [result, setResult] = useState<SummonResult | null>(null);
  const [practice, setPractice] = useState(false);
  const [summonError, setSummonError] = useState<string | null>(null);
  const aliveRef = useRef(true);
  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  const guide =
    step === 0
      ? "まずは名前を入力してみよう！ 人の名前でも、食べ物でも、なんでもOK。同じ名前からは、いつも同じカードが生まれるよ。"
      : step === 1
        ? choices
          ? "同じ名前のキャラが複数の作品にいるみたい。どちらの作品の子を召喚するか選んでね。"
          : `「${name.trim()}」だね！ 魔法陣に向かって「召喚する！」を押してみよう。サモンエナジーを1使って、本当にカードが手に入るよ。`
        : step === 2
          ? result?.alreadyOwned
            ? "その名前のカードはもう持っていたみたい。同じ名前のカードは1枚だけだよ。カードの見方を覚えよう！"
            : "やった！ カードを入手したよ！ カードの見方を覚えよう。"
          : "召喚はこれでバッチリ！ 入手したカードは「カード」画面のコレクションに入っているよ。次は戦い方を覚えよう！";

  function toSummonStep() {
    if (!name.trim()) {
      setNameError("名前を入力してください");
      return;
    }
    setNameError(null);
    setChoices(null);
    setSummonError(null);
    setStep(1);
  }

  async function doSummon(summonName: string) {
    setSummoning(true);
    setSummonError(null);
    setChoices(null);
    try {
      // Same-work name collisions float their work titles
      // first, exactly like the real summon screen.
      try {
        const res = await api.summonCandidates({ name: summonName });
        if (res.candidates.length >= 2 && summonName === name.trim()) {
          if (aliveRef.current) {
            setChoices(res.candidates);
            setSummoning(false);
          }
          return;
        }
      } catch {
        // If the check itself fails, summon as before.
      }
      const started = Date.now();
      const data = await api.generateCard({ name: summonName, mode: "monster" });
      // Never show the card before its real illustration is
      // completely ready (the game's standing rule).
      const card = await ensureIllustration(data.card);
      const wait = Math.max(0, 1500 - (Date.now() - started));
      if (wait) await new Promise((r) => window.setTimeout(r, wait));
      if (!aliveRef.current) return;
      setResult({ ...data, card });
      setPractice(false);
      setStep(2);
      markTutorial("summon", "done");
      void queryClient.invalidateQueries();
    } catch (e) {
      if (!aliveRef.current) return;
      setSummonError(
        e instanceof Error && e.message.includes("サモンエナジー")
          ? e.message
          : "召喚に失敗しちゃった。もう一度試すか、練習カードで進めることもできるよ。",
      );
    } finally {
      if (aliveRef.current) setSummoning(false);
    }
  }

  function doPractice() {
    setPractice(true);
    setResult(null);
    setStep(2);
    markTutorial("summon", "done");
  }

  const practiceStats = useMemo(() => {
    let hash = 0;
    for (const ch of name.trim() || "なまえ") hash = (hash * 31 + ch.codePointAt(0)!) % 9973;
    return {
      hp: 820 + (hash % 240),
      atk: 24 + (hash % 14),
      spd: 22 + ((hash >> 3) % 22),
      power1: 140 + (hash % 70),
      power2: 90 + ((hash >> 4) % 60),
    };
  }, [name]);

  return (
    <Shell
      title="召喚チュートリアル"
      step={step}
      steps={4}
      guide={guide}
      skipLabel={step >= 2 ? "閉じる" : "スキップ"}
      onSkip={() => {
        if (step < 2) markTutorial("summon", "skipped");
        onClose();
      }}
    >
      {step === 0 && (
        <div className="mx-auto w-full max-w-md">
          <div className="flex justify-center py-1" aria-hidden="true">
            <div style={{ transform: "perspective(340px) rotateX(58deg)" }}>
              <MagicCircle size={190} />
            </div>
          </div>
          <label
            htmlFor="tutorial-summon-name"
            className="font-dot flex items-center gap-2 text-[14px] tracking-[0.25em] text-[#9adcff]"
          >
            <span aria-hidden="true" style={{ width: 7, height: 7, background: "#f4c92f", boxShadow: "2px 2px 0 #b8860b" }} />
            召喚する名前
            <span aria-hidden="true" style={{ width: 7, height: 7, background: "#38bdf8", boxShadow: "2px 2px 0 #1d6fa5" }} />
          </label>
          <div className="dot-name-field tut-highlight mt-2">
            <span aria-hidden="true" className="dot-name-arrow">▶</span>
            <input
              id="tutorial-summon-name"
              {...FIELDS.generateCard.name}
              value={name}
              autoFocus
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") toSummonStep();
              }}
              placeholder="例：たろう、ドラゴン、すし"
              aria-label="召喚する名前を入力"
              className="font-dot min-w-0 flex-1 bg-transparent text-[19px] tracking-[0.08em] text-white outline-none placeholder:text-[#5f7fb8]"
              style={{ caretColor: "#38bdf8" }}
            />
          </div>
          {nameError && (
            <p className="mt-2 text-[13px] font-bold text-[#f28a8a]" role="alert">
              {nameError}
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-1.5" aria-label="名前の例">
            {[...(playerName ? [playerName] : []), ...NAME_SUGGESTIONS].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setName(s);
                  setNameError(null);
                }}
                aria-label={`名前の例「${s}」を入力する`}
                className="font-dot min-h-[38px] rounded-full px-3.5 text-[13px] text-[#cfe0ff]"
                style={{
                  background: name === s ? "rgba(56,189,248,0.3)" : "rgba(16,23,54,0.9)",
                  border: `1px solid ${name === s ? "#38bdf8" : "#26336b"}`,
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toSummonStep}
            className="dot-summon-btn mt-5"
            aria-label="入力した名前で召喚ステップへ進む"
          >
            <span aria-hidden="true" className="dot-summon-spark" />
            <span>この名前で進む</span>
            <span aria-hidden="true" className="dot-summon-spark dot-summon-spark--gold" />
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="mx-auto w-full max-w-md">
          <p
            className="font-dot text-center text-[30px] leading-tight text-white"
            style={{ textShadow: "0 3px 0 rgba(0,0,0,0.55), 0 0 18px rgba(56,189,248,0.65)" }}
          >
            「{name.trim()}」
          </p>
          <div className="relative flex justify-center py-2" aria-hidden="true">
            <div
              style={{
                transform: "perspective(340px) rotateX(58deg)",
                filter: summoning ? "brightness(1.7)" : undefined,
                transition: "filter 0.4s",
              }}
            >
              <MagicCircle size={230} color={summoning ? "#ffd76a" : "#38bdf8"} />
            </div>
            {summoning &&
              Array.from({ length: 14 }, (_, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="summon-particle absolute bottom-4 rounded-[2px] bg-[#9adcff]"
                  style={{
                    left: `${14 + ((i * 53) % 72)}%`,
                    width: 4 + (i % 3) * 2,
                    height: 4 + (i % 3) * 2,
                    animationDelay: `${(i % 7) * 0.12}s`,
                  }}
                />
              ))}
          </div>
          {choices ? (
            <div className="flex flex-col gap-2">
              {choices.map((c) => (
                <button
                  key={`${c.work}-${c.name}`}
                  type="button"
                  disabled={summoning}
                  onClick={() => void doSummon(c.name)}
                  aria-label={`${c.work}の${c.name}を召喚する`}
                  className="font-dot min-h-[52px] w-full rounded-xl px-4 text-[16px] text-white"
                  style={panelStyle}
                >
                  {c.work}の{c.name}
                </button>
              ))}
            </div>
          ) : (
            <>
              <p className="text-center text-[13px] text-[#9fb2d8]">
                サモンエナジー {summonEnergy} / 50（新しいカードの召喚に1使う・10分で1回復）
              </p>
              {summonError && (
                <p className="mt-2 text-center text-[13px] font-bold leading-relaxed text-[#f28a8a]" role="alert">
                  {summonError}
                </p>
              )}
              <button
                type="button"
                disabled={summoning}
                onClick={() => void doSummon(name.trim())}
                className="dot-summon-btn tut-highlight mt-3"
                aria-label={summoning ? "召喚中" : `「${name.trim()}」を召喚する（サモンエナジー1）`}
              >
                <span aria-hidden="true" className="dot-summon-spark" />
                <span>{summoning ? "召喚中…" : "召喚する！"}</span>
                <span aria-hidden="true" className="dot-summon-spark dot-summon-spark--gold" />
              </button>
              {(summonError || summonEnergy <= 0) && !summoning && (
                <button
                  type="button"
                  onClick={doPractice}
                  aria-label="練習カードでチュートリアルを進める"
                  className="font-dot mt-2.5 min-h-[48px] w-full rounded-xl text-[15px] text-[#cfe0ff]"
                  style={{ background: "rgba(16,23,54,0.9)", border: "1px solid #26336b" }}
                >
                  練習カードで進める（コレクションには入らない）
                </button>
              )}
              <button
                type="button"
                disabled={summoning}
                onClick={() => setStep(0)}
                aria-label="名前入力に戻る"
                className="font-dot mt-2 min-h-[42px] w-full rounded-xl text-[14px] text-[#9fb2d8]"
              >
                ← 名前を変える
              </button>
            </>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="mx-auto w-full max-w-2xl">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-center">
            <div className="w-[min(64vw,300px)] shrink-0 sm:w-[300px]" style={{ animation: "reveal-card-in 0.7s ease-out" }}>
              {result ? (
                <CardView tight fighter={result.card} wins={result.card.wins} losses={result.card.losses} />
              ) : (
                <div
                  className="overflow-hidden rounded-2xl"
                  style={{ ...panelStyle, border: "2px solid #f4c92f" }}
                  aria-label={`練習カード ${name.trim()}`}
                >
                  <img src={practiceSlimeArt} alt="" aria-hidden="true" className="aspect-[5/4] w-full object-cover" />
                  <div className="px-4 py-3 text-center">
                    <p className="font-dot text-[12px] tracking-[0.25em] text-[#ffd76a]">練習カード</p>
                    <p className="font-dot mt-0.5 truncate text-[22px] text-white">{name.trim()}</p>
                    <p className="font-dot mt-1 text-[13px] text-[#cfe0ff]">
                      HP {practiceStats.hp} ／ こうげき {practiceStats.atk} ／ すばやさ {practiceStats.spd}
                    </p>
                    <p className="mt-1 text-[12px] text-[#9fb2d8]">
                      わざ1 威力{practiceStats.power1} ／ わざ2 威力{practiceStats.power2}
                    </p>
                  </div>
                </div>
              )}
            </div>
            <div className="w-full min-w-0 max-w-md rounded-2xl px-4 py-3" style={panelStyle}>
              <p className="font-dot text-[17px] font-bold" style={{ color: result?.alreadyOwned ? "#9fb2d8" : "#3ecf5a" }}>
                {practice
                  ? "練習カードが現れた！"
                  : result?.alreadyOwned
                    ? "その名前のカードはもう持っている"
                    : `カードを入手した！ CP +${result?.cpGained ?? 0}`}
              </p>
              <ul className="mt-2 flex flex-col gap-1.5 text-[13.5px] leading-relaxed text-[#e8f2d8]">
                <li><b className="text-[#ffe9a8]">二つ名と名前</b>：カードの顔。名前が同じなら中身も同じだよ。</li>
                <li><b className="text-[#8affc9]">HP</b>：体力。0になると倒れる。</li>
                <li><b className="text-[#ffb26b]">こうげき</b>：わざの威力にかかる力。</li>
                <li><b className="text-[#7ac7ff]">すばやさ</b>：大きいほど先に動ける。</li>
                <li><b className="text-[#ffd76a]">わざ</b>：2つある。数字は威力、近/遠・単/全は届く範囲だよ。</li>
                <li><b style={{ color: "#b5e048" }}>アビリティ</b>：黄緑の文字がそのカードだけの特別な力。</li>
              </ul>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="dot-summon-btn dot-summon-btn--compact tut-highlight mt-3.5"
                aria-label="召喚チュートリアルのまとめへ進む"
              >
                <span aria-hidden="true" className="dot-summon-spark" />
                <span>わかった！</span>
                <span aria-hidden="true" className="dot-summon-spark dot-summon-spark--gold" />
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mx-auto w-full max-w-md rounded-2xl px-5 py-5 text-center" style={panelStyle}>
          <p className="font-dot text-[24px] text-[#ffd76a]" style={{ textShadow: "0 2px 0 rgba(0,0,0,0.55)" }}>
            召喚チュートリアル完了！
          </p>
          <p className="mt-2 text-[14px] leading-relaxed text-[#e8f2d8]">
            名前を入力して「召喚する」を押すだけ。
            好きな名前をどんどん呼んで、カードを集めよう。
            集めたカード3枚でデッキを組めば、バトルができるよ。
          </p>
          <button
            type="button"
            onClick={onNextBattle}
            className="dot-summon-btn tut-highlight mt-4"
            aria-label="戦闘チュートリアルへ進む"
          >
            <span aria-hidden="true" className="dot-summon-spark" />
            <span>戦闘チュートリアルへ</span>
            <span aria-hidden="true" className="dot-summon-spark dot-summon-spark--gold" />
          </button>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onGoSummon}
              aria-label="召喚画面へ行く"
              className="font-dot min-h-[48px] rounded-xl bg-[#1d2c5c] text-[15px] font-bold text-white"
            >
              召喚画面へ
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="チュートリアルを閉じる"
              className="font-dot min-h-[48px] rounded-xl text-[15px] text-[#cfe0ff]"
              style={{ background: "rgba(16,23,54,0.9)", border: "1px solid #26336b" }}
            >
              閉じる
            </button>
          </div>
        </div>
      )}
    </Shell>
  );
}

// ---- Battle tutorial -------------------------------------

type Unit = {
  key: string;
  name: string;
  epithet: string;
  rarity: string;
  elementId: string;
  art: string | null;
  hp: number;
  maxHp: number;
  atk: number;
  spd: number;
  skills: { name: string; power: number; elementId: string | null }[];
  practice: boolean;
};

const PRACTICE_ALLIES: Unit[] = [
  {
    key: "practice-ally-1", name: "れんしゅうスライム", epithet: "練習の相棒", rarity: "rare",
    elementId: "water", art: practiceSlimeArt, hp: 900, maxHp: 900, atk: 32, spd: 30,
    skills: [
      { name: "ぷるぷるタックル", power: 170, elementId: "water" },
      { name: "スプラッシュ", power: 120, elementId: "water" },
    ],
    practice: true,
  },
  {
    key: "practice-ally-2", name: "れんしゅうジバニャン", epithet: "練習の相棒", rarity: "rare",
    elementId: "flame", art: practiceJibanyanArt, hp: 880, maxHp: 880, atk: 34, spd: 38,
    skills: [
      { name: "ひゃくれつ肉球", power: 180, elementId: "flame" },
      { name: "ねこパンチ", power: 130, elementId: "normal" },
    ],
    practice: true,
  },
  {
    key: "practice-ally-3", name: "れんしゅうカービィ", epithet: "練習の相棒", rarity: "rare",
    elementId: "lovely", art: practiceKirbyArt, hp: 920, maxHp: 920, atk: 31, spd: 34,
    skills: [
      { name: "すいこみアタック", power: 165, elementId: "lovely" },
      { name: "ほしだし", power: 125, elementId: "light" },
    ],
    practice: true,
  },
];

function practiceEnemies(): Unit[] {
  return [
    {
      key: "enemy-1", name: "まてきスライム", epithet: "練習相手", rarity: "normal",
      elementId: "leaf", art: practiceSlimeArt, hp: 300, maxHp: 300, atk: 12, spd: 18,
      skills: [{ name: "たいあたり", power: 40, elementId: "normal" }, { name: "たいあたり", power: 40, elementId: "normal" }],
      practice: true,
    },
    {
      key: "enemy-2", name: "まてきジバニャン", epithet: "練習相手", rarity: "normal",
      elementId: "flame", art: practiceJibanyanArt, hp: 340, maxHp: 340, atk: 13, spd: 22,
      skills: [{ name: "ひっかく", power: 45, elementId: "normal" }, { name: "ひっかく", power: 45, elementId: "normal" }],
      practice: true,
    },
    {
      key: "enemy-3", name: "まてきカービィ", epithet: "練習相手", rarity: "normal",
      elementId: "lovely", art: practiceKirbyArt, hp: 380, maxHp: 380, atk: 14, spd: 20,
      skills: [{ name: "たいあたり", power: 50, elementId: "normal" }, { name: "たいあたり", power: 50, elementId: "normal" }],
      practice: true,
    },
  ];
}

function unitFromCard(card: Card): Unit {
  const species = (card.appearance as Appearance | undefined)?.species ?? "";
  const art = (species ? FULL_CARD_ART[species]?.src : undefined) ?? card.artUrl ?? null;
  // Practice HP is floored so the tutorial cannot be lost
  // with a fragile fixed card; the real battle uses the
  // card's own HP.
  const maxHp = Math.min(1200, Math.max(600, card.hp));
  return {
    key: `card-${card.id}`,
    name: card.name,
    epithet: card.epithet,
    rarity: card.rarity,
    elementId: card.elementId,
    art,
    hp: maxHp,
    maxHp,
    atk: card.atk,
    spd: card.spd,
    skills: [
      { name: card.skill1Name, power: card.skill1Power, elementId: card.skill1Element },
      { name: card.skill2Name, power: card.skill2Power, elementId: card.skill2Element },
    ],
    practice: false,
  };
}

function HpBar({ unit, enemy }: { unit: Unit; enemy?: boolean }) {
  const ratio = unit.maxHp > 0 ? Math.max(0, unit.hp / unit.maxHp) : 0;
  const color = ratio > 0.5 ? "#3ecf5a" : ratio > 0.25 ? "#f4c92f" : "#e60033";
  return (
    <div>
      <div
        className="h-[10px] w-full overflow-hidden rounded-full"
        style={{ background: "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.25)" }}
        role="meter"
        aria-label={`${unit.name}のHP ${unit.hp} / ${unit.maxHp}`}
        aria-valuenow={unit.hp}
        aria-valuemin={0}
        aria-valuemax={unit.maxHp}
      >
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${ratio * 100}%`, background: `linear-gradient(180deg, ${color}, ${color}bb)` }}
        />
      </div>
      <p className="font-dot mt-0.5 text-center text-[11px] leading-none" style={{ color: enemy ? "#ffa08a" : "#8affc9" }}>
        HP {unit.hp}<span className="text-[#7d8db0]">/{unit.maxHp}</span>
      </p>
    </div>
  );
}

function UnitTile({
  unit,
  enemy,
  selectable,
  selected,
  acting,
  fx,
  onPick,
}: {
  unit: Unit;
  enemy?: boolean;
  selectable?: boolean;
  selected?: boolean;
  acting?: boolean;
  fx?: { amount: number; kind: "damage" | "heal" } | null;
  onPick?: () => void;
}) {
  const dead = unit.hp <= 0;
  const color = ELEMENT_COLORS[unit.elementId] ?? "#38bdf8";
  return (
    <button
      type="button"
      disabled={!selectable || dead}
      onClick={onPick}
      aria-label={
        dead
          ? `${unit.name}（倒れている）`
          : selectable
            ? `${unit.name}を狙う（HP ${unit.hp} / ${unit.maxHp}）`
            : `${unit.name}（HP ${unit.hp} / ${unit.maxHp}）`
      }
      className={`relative min-w-0 rounded-2xl p-1.5 text-left ${selectable && !dead ? "tut-highlight cursor-pointer" : ""}`}
      style={{
        background: `linear-gradient(180deg, ${color}30, rgba(10,15,34,0.94) 62%)`,
        border: `2px solid ${selected ? "#ffd76a" : selectable && !dead ? "#e60033" : "#26336b"}`,
        boxShadow: selected
          ? "0 0 18px rgba(255,215,106,0.65)"
          : selectable && !dead
            ? "0 0 16px rgba(230,0,51,0.55)"
            : "0 6px 16px rgba(0,0,0,0.4)",
        opacity: dead ? 0.38 : 1,
        filter: dead ? "grayscale(0.9)" : undefined,
        animation: acting ? `${enemy ? "lunge-down" : "lunge-up"} 0.65s ease-in-out` : fx?.kind === "damage" ? "hit-shake 0.5s ease-in-out" : undefined,
      }}
    >
      {selectable && !dead && (
        <span
          aria-hidden="true"
          className="font-dot absolute -right-1.5 -top-1.5 z-10 flex h-7 w-7 items-center justify-center rounded-full text-[15px] font-bold text-white"
          style={{ background: "#e60033", boxShadow: "0 0 12px rgba(230,0,51,0.8)", animation: "twinkle 0.9s ease-in-out infinite" }}
        >
          ◎
        </span>
      )}
      {fx && (
        <span
          aria-hidden="true"
          className="font-dot pointer-events-none absolute left-1/2 top-6 z-20 text-[26px] font-bold"
          style={{
            color: fx.kind === "heal" ? "#7dff9a" : "#ffd76a",
            textShadow: "0 2px 0 rgba(0,0,0,0.75), 0 0 14px rgba(0,0,0,0.6)",
            animation: "dmg-float 0.95s ease-out forwards",
          }}
        >
          {fx.kind === "heal" ? `+${fx.amount}` : fx.amount}
        </span>
      )}
      <span className="block overflow-hidden rounded-xl" style={{ background: "rgba(0,0,0,0.35)" }}>
        {unit.art ? (
          <img src={unit.art} alt="" aria-hidden="true" className="aspect-[5/3] w-full object-cover object-top sm:aspect-[5/4]" />
        ) : (
          <span className="font-dot flex aspect-[5/3] w-full items-center justify-center text-[26px] sm:aspect-[5/4]" style={{ color }}>
            {unit.name.slice(0, 1)}
          </span>
        )}
      </span>
      <span className="font-dot mt-1 block truncate text-center text-[12.5px] leading-tight text-white sm:text-[14px]">
        {unit.name}
      </span>
      <span className="mt-1 block px-0.5 pb-0.5">
        <HpBar unit={unit} enemy={enemy} />
      </span>
      {dead && (
        <span className="font-dot absolute inset-x-0 top-[38%] text-center text-[15px] font-bold text-white" style={{ textShadow: "0 2px 0 rgba(0,0,0,0.8)" }}>
          たおれた！
        </span>
      )}
    </button>
  );
}

type QueuedAction = { allyKey: string; skillIdx: number; targetKey: string };

function BattleTutorial({
  cards,
  onClose,
  onGoBattle,
}: {
  cards: Card[];
  onClose: () => void;
  onGoBattle: () => void;
}) {
  const pool = useMemo<Unit[]>(() => {
    const own = cards
      .filter((c) => c.classId !== "item")
      .slice()
      .sort((a, b) => b.hp + b.atk * 12 - (a.hp + a.atk * 12))
      .slice(0, 12)
      .map(unitFromCard);
    const fill = PRACTICE_ALLIES.filter((p) => !own.some((o) => o.name === p.name));
    return [...own, ...fill].slice(0, Math.max(3, own.length));
  }, [cards]);

  const [phase, setPhase] = useState<"deck" | "battle" | "victory">("deck");
  const [deckKeys, setDeckKeys] = useState<string[]>([]);
  const [deckMsg, setDeckMsg] = useState<string | null>(null);
  const [allies, setAllies] = useState<Unit[]>([]);
  const [enemies, setEnemies] = useState<Unit[]>([]);
  const [round, setRound] = useState(1);
  const [queue, setQueue] = useState<QueuedAction[]>([]);
  const [skillIdx, setSkillIdx] = useState<number | null>(null);
  const [resolving, setResolving] = useState(false);
  const [actingKey, setActingKey] = useState<string | null>(null);
  const [fx, setFx] = useState<{ key: string; amount: number; kind: "damage" | "heal" } | null>(null);
  const [log, setLog] = useState("まずはデッキを選ぼう。");
  const aliveRef = useRef(true);
  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);
  const sleep = (ms: number) => new Promise((r) => window.setTimeout(r, ms));

  const currentAlly = allies.find((a) => a.hp > 0 && !queue.some((q) => q.allyKey === a.key)) ?? null;
  const currentSkill =
    currentAlly && skillIdx != null ? currentAlly.skills[skillIdx] ?? null : null;
  const targetingHeal = currentSkill ? isHealSkill(currentSkill.name) : false;
  const allChosen = phase === "battle" && !resolving && allies.length > 0 && currentAlly == null;

  const guide =
    phase === "deck"
      ? "バトルは3枚のデッキで戦うよ。出撃させるカードを3枚タップして選んでみよう。SPLRは1デッキに1枚までだよ。"
      : phase === "victory"
        ? "勝利！ これがバトルの流れだよ。本番では相手も強くなるから、属性の相性やアビリティも使ってみてね。"
        : resolving
          ? "すばやさの高い順に攻撃するよ。ダメージで相手のHPが減っていくのが見えるかな？"
          : allChosen
            ? "全員分を選べたね！ 「攻撃開始！」を押すと、ラウンドが進むよ。"
            : currentSkill
              ? targetingHeal
                ? `「${currentSkill.name}」は回復わざ。赤い照準が出ている味方をタップして、回復する相手を決めよう。`
                : `「${currentSkill.name}」だね。赤い照準が出ている相手をタップして、狙いを決めよう。`
              : currentAlly
                ? `ラウンド${round}：${currentAlly.name}のわざを選ぼう。数字が大きいほど威力が高いよ。`
                : "わざを選ぼう。";

  const step = phase === "deck" ? 0 : phase === "victory" ? 3 : skillIdx != null || allChosen || resolving ? 2 : 1;

  function toggleDeck(unit: Unit) {
    setDeckMsg(null);
    if (deckKeys.includes(unit.key)) {
      setDeckKeys(deckKeys.filter((k) => k !== unit.key));
      return;
    }
    if (deckKeys.length >= 3) {
      setDeckMsg("デッキは3枚までだよ。入れ替えたいときは、選んだカードをタップして外してね。");
      return;
    }
    if (
      unit.rarity === "splr" &&
      deckKeys.some((k) => pool.find((p) => p.key === k)?.rarity === "splr")
    ) {
      setDeckMsg("SPLRは1デッキに1枚までだよ。");
      return;
    }
    setDeckKeys([...deckKeys, unit.key]);
  }

  function startBattle() {
    const chosen = deckKeys
      .map((k) => pool.find((p) => p.key === k))
      .filter((u): u is Unit => !!u)
      .map((u) => ({ ...u, hp: u.maxHp }));
    if (chosen.length === 0) return;
    setAllies(chosen);
    setEnemies(practiceEnemies());
    setRound(1);
    setQueue([]);
    setSkillIdx(null);
    setLog("練習バトル開始！ 相手のHPを全部0にすれば勝利だよ。");
    setPhase("battle");
  }

  function pickTarget(target: Unit) {
    if (!currentAlly || skillIdx == null || resolving) return;
    setQueue([...queue, { allyKey: currentAlly.key, skillIdx, targetKey: target.key }]);
    setSkillIdx(null);
    setLog(`${currentAlly.name}は「${currentAlly.skills[skillIdx]?.name}」で${target.name}を狙う！`);
  }

  async function resolveRound() {
    if (resolving || queue.length === 0) return;
    setResolving(true);
    let nextAllies = allies.map((u) => ({ ...u }));
    let nextEnemies = enemies.map((u) => ({ ...u }));
    const actions = queue
      .map((q) => ({ ...q, spd: nextAllies.find((a) => a.key === q.allyKey)?.spd ?? 0 }))
      .sort((a, b) => b.spd - a.spd);

    for (const action of actions) {
      if (!aliveRef.current) return;
      const ally = nextAllies.find((a) => a.key === action.allyKey);
      if (!ally || ally.hp <= 0) continue;
      const skill = ally.skills[action.skillIdx] ?? ally.skills[0]!;
      setActingKey(ally.key);
      if (isHealSkill(skill.name)) {
        const target =
          nextAllies.find((a) => a.key === action.targetKey && a.hp > 0) ??
          nextAllies.filter((a) => a.hp > 0).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
        if (!target) continue;
        const amount = Math.min(target.maxHp - target.hp, Math.max(80, skill.power));
        target.hp += amount;
        setLog(`${ally.name}の「${skill.name}」！ ${target.name}のHPが${amount}回復した！`);
        setFx({ key: target.key, amount, kind: "heal" });
      } else {
        // A target that already fell is re-aimed at a living
        // enemy, exactly like the real battle.
        const target =
          nextEnemies.find((e) => e.key === action.targetKey && e.hp > 0) ??
          nextEnemies.find((e) => e.hp > 0);
        if (!target) break;
        const damage = Math.max(70, Math.round(skill.power * 1.05 + ally.atk * 2));
        target.hp = Math.max(0, target.hp - damage);
        setLog(
          `${ally.name}の「${skill.name}」！ ${target.name}に${damage}ダメージ！${target.hp <= 0 ? " たおした！" : ""}`,
        );
        setFx({ key: target.key, amount: damage, kind: "damage" });
      }
      setAllies([...nextAllies]);
      setEnemies([...nextEnemies]);
      await sleep(950);
      setFx(null);
      setActingKey(null);
      if (nextEnemies.every((e) => e.hp <= 0)) break;
      await sleep(180);
    }

    if (!aliveRef.current) return;
    if (nextEnemies.every((e) => e.hp <= 0)) {
      setQueue([]);
      setResolving(false);
      setLog("相手を全員たおした！");
      markTutorial("battle", "done");
      setPhase("victory");
      return;
    }

    // Enemy counterattack: weak on purpose, so the practice
    // battle is always winnable while HP loss still shows.
    setLog("相手の攻撃！ HPバーが減るのを見てみよう。");
    await sleep(650);
    for (const enemy of nextEnemies) {
      if (!aliveRef.current) return;
      if (enemy.hp <= 0) continue;
      const living = nextAllies.filter((a) => a.hp > 0);
      const target = living[Math.floor(Math.random() * living.length)];
      if (!target) break;
      const damage = 18 + Math.floor(Math.random() * 18);
      target.hp = Math.max(0, target.hp - damage);
      setActingKey(enemy.key);
      setFx({ key: target.key, amount: damage, kind: "damage" });
      setLog(`${enemy.name}の攻撃！ ${target.name}に${damage}ダメージ！`);
      setAllies([...nextAllies]);
      await sleep(800);
      setFx(null);
      setActingKey(null);
      await sleep(150);
    }
    if (!aliveRef.current) return;
    setRound((r) => r + 1);
    setQueue([]);
    setSkillIdx(null);
    setResolving(false);
    setLog(`ラウンド${round + 1}！ また全員のわざと狙いを選ぼう。`);
  }

  return (
    <Shell
      title="戦闘チュートリアル"
      step={step}
      steps={4}
      guide={guide}
      skipLabel={phase === "victory" ? "閉じる" : "スキップ"}
      onSkip={() => {
        if (phase !== "victory") markTutorial("battle", "skipped");
        onClose();
      }}
    >
      {phase === "deck" && (
        <div className="mx-auto w-full max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-dot text-[16px] text-white">
              デッキ選択 <span className="text-[#7dd3fc]">{deckKeys.length} / 3枚</span>
            </p>
            <button
              type="button"
              aria-label="おまかせで3枚選ぶ"
              onClick={() => {
                const picked: string[] = [];
                for (const unit of pool) {
                  if (picked.length >= 3) break;
                  if (
                    unit.rarity === "splr" &&
                    picked.some((k) => pool.find((p) => p.key === k)?.rarity === "splr")
                  ) continue;
                  picked.push(unit.key);
                }
                setDeckKeys(picked);
                setDeckMsg(null);
              }}
              className="font-dot min-h-[40px] rounded-full px-4 text-[13px] text-[#cfe0ff]"
              style={{ background: "rgba(16,23,54,0.9)", border: "1px solid #26336b" }}
            >
              おまかせで3枚
            </button>
          </div>
          {pool.some((u) => u.practice) && (
            <p className="mt-1.5 text-[12.5px] text-[#9fb2d8]">
              カードが足りない分は「れんしゅう」カードで補うよ。練習バトルでは所持カードや戦績は変わらないよ。
            </p>
          )}
          {deckMsg && (
            <p className="mt-2 text-[13px] font-bold text-[#ffd76a]" role="alert">
              {deckMsg}
            </p>
          )}
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
            {pool.map((unit) => {
              const order = deckKeys.indexOf(unit.key);
              const chosen = order >= 0;
              return (
                <button
                  key={unit.key}
                  type="button"
                  onClick={() => toggleDeck(unit)}
                  aria-pressed={chosen}
                  aria-label={`${unit.name}を${chosen ? "デッキから外す" : "デッキに入れる"}（HP ${unit.maxHp}、こうげき ${unit.atk}、すばやさ ${unit.spd}）`}
                  className="relative min-w-0 rounded-2xl p-1.5 text-left"
                  style={{
                    background: chosen
                      ? "linear-gradient(180deg, rgba(56,189,248,0.35), rgba(16,23,54,0.95) 65%)"
                      : "rgba(16,23,54,0.82)",
                    border: `2px solid ${chosen ? "#ffd76a" : "#26336b"}`,
                    boxShadow: chosen ? "0 0 16px rgba(255,215,106,0.5)" : "0 6px 16px rgba(0,0,0,0.35)",
                    transform: chosen ? "translateY(-3px)" : "none",
                    transition: "transform 0.15s, box-shadow 0.15s",
                  }}
                >
                  {chosen && (
                    <span
                      aria-hidden="true"
                      className="font-dot absolute -right-1.5 -top-1.5 z-10 flex h-7 w-7 items-center justify-center rounded-full text-[14px] font-bold text-[#2a1c00]"
                      style={{ background: "#ffd76a", boxShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
                    >
                      {order + 1}
                    </span>
                  )}
                  <span className="block overflow-hidden rounded-xl" style={{ background: "rgba(0,0,0,0.35)" }}>
                    {unit.art ? (
                      <img src={unit.art} alt="" aria-hidden="true" loading="lazy" className="aspect-[5/3] w-full object-cover object-top sm:aspect-[5/4]" />
                    ) : (
                      <span className="font-dot flex aspect-[5/4] w-full items-center justify-center text-[24px] text-[#7dd3fc]">
                        {unit.name.slice(0, 1)}
                      </span>
                    )}
                  </span>
                  <span className="font-dot mt-1 block truncate text-center text-[12px] leading-tight text-white">
                    {unit.name}
                  </span>
                  <span className="mt-0.5 block truncate text-center text-[10.5px] text-[#9fb2d8]">
                    {RARITY_LABEL[unit.rarity] ?? unit.rarity}・{ELEMENT_NAMES[unit.elementId] ?? unit.elementId}
                  </span>
                  <span className="font-dot block text-center text-[10.5px] text-[#cfe0ff]">
                    HP{unit.maxHp} 攻{unit.atk} 速{unit.spd}
                  </span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            disabled={deckKeys.length < 3}
            onClick={startBattle}
            className={`dot-summon-btn sticky bottom-3 z-10 mt-4 ${deckKeys.length === 3 ? "tut-highlight" : ""}`}
            aria-label={deckKeys.length === 3 ? "このデッキで練習バトルを開始する" : `あと${3 - deckKeys.length}枚選んでください`}
          >
            <span aria-hidden="true" className="dot-summon-spark" />
            <span>{deckKeys.length === 3 ? "このデッキで出撃！" : `あと${3 - deckKeys.length}枚選んでね`}</span>
            <span aria-hidden="true" className="dot-summon-spark dot-summon-spark--gold" />
          </button>
        </div>
      )}

      {phase !== "deck" && (
        <div className="mx-auto w-full max-w-3xl">
          <div className="flex items-center justify-between gap-2">
            <p
              className="font-dot rounded-full px-4 py-1.5 text-[16px] text-white"
              style={{ background: "linear-gradient(90deg,#e60033,#f4532a)", boxShadow: "0 0 16px rgba(230,0,51,0.5)" }}
              aria-label={`ラウンド${round}`}
            >
              ラウンド {round}
            </p>
            <p className="font-dot text-[12.5px] text-[#9fb2d8]">
              相手のHPを全部0にすれば勝利！
            </p>
          </div>

          <p className="font-dot mt-3 text-[13px] tracking-[0.2em] text-[#ffa08a]">相手チーム</p>
          <div className="mt-1.5 grid grid-cols-3 gap-2 sm:gap-3">
            {enemies.map((unit) => (
              <UnitTile
                key={unit.key}
                unit={unit}
                enemy
                selectable={phase === "battle" && !resolving && !!currentSkill && !targetingHeal}
                acting={actingKey === unit.key}
                fx={fx?.key === unit.key ? fx : null}
                onPick={() => pickTarget(unit)}
              />
            ))}
          </div>

          <p className="font-dot mt-3 text-[13px] tracking-[0.2em] text-[#7dd3fc]">自分のチーム</p>
          <div className="mt-1.5 grid grid-cols-3 gap-2 sm:gap-3">
            {allies.map((unit) => (
              <UnitTile
                key={unit.key}
                unit={unit}
                selectable={phase === "battle" && !resolving && !!currentSkill && targetingHeal}
                selected={currentAlly?.key === unit.key && phase === "battle"}
                acting={actingKey === unit.key}
                fx={fx?.key === unit.key ? fx : null}
                onPick={() => pickTarget(unit)}
              />
            ))}
          </div>

          <div
            className="mt-3 rounded-2xl px-4 py-2.5 text-center"
            style={panelStyle}
            role="status"
            aria-live="polite"
          >
            <p className="font-dot text-[14.5px] leading-relaxed text-[#e8f2d8]">{log}</p>
            {queue.length > 0 && phase === "battle" && (
              <p className="mt-1 text-[12px] text-[#9fb2d8]">
                選択済み：
                {queue
                  .map((q) => {
                    const ally = allies.find((a) => a.key === q.allyKey);
                    const target =
                      enemies.find((e) => e.key === q.targetKey) ??
                      allies.find((a) => a.key === q.targetKey);
                    return `${ally?.name}「${ally?.skills[q.skillIdx]?.name}」→${target?.name}`;
                  })
                  .join(" ／ ")}
              </p>
            )}
          </div>

          {phase === "battle" && !resolving && currentAlly && skillIdx == null && (
            <div className="mt-3">
              <p className="font-dot text-center text-[15px] text-white">
                {currentAlly.name}のわざを選ぼう
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {currentAlly.skills.map((skill, i) => {
                  const heal = isHealSkill(skill.name);
                  const color = ELEMENT_COLORS[skill.elementId ?? currentAlly.elementId] ?? "#38bdf8";
                  return (
                    <button
                      key={`${skill.name}-${i}`}
                      type="button"
                      onClick={() => setSkillIdx(i)}
                      aria-label={`${currentAlly.name}のわざ「${skill.name}」を選ぶ（${heal ? "回復" : "威力"} ${skillPowerLabel(skill.name, skill.power)}）`}
                      className="tut-highlight min-h-[64px] rounded-2xl px-4 py-2.5 text-left"
                      style={{
                        background: `linear-gradient(90deg, ${color}38, rgba(16,23,54,0.95) 70%)`,
                        border: `1.5px solid ${color}`,
                        boxShadow: `0 0 14px ${color}55`,
                      }}
                    >
                      <span className="font-dot block truncate text-[17px] text-white">
                        {skill.name}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] font-bold" style={{ color: heal ? "#b5e048" : "#ffb26b" }}>
                        {heal ? "回復" : "威力"} {skillPowerLabel(skill.name, skill.power)}
                        <span className="ml-2 text-[#9fb2d8]">
                          {ELEMENT_NAMES[skill.elementId ?? currentAlly.elementId] ?? ""}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              {queue.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQueue([])}
                  aria-label="このラウンドの選択をやり直す"
                  className="font-dot mt-2 min-h-[42px] w-full rounded-xl text-[14px] text-[#9fb2d8]"
                >
                  選択をやり直す
                </button>
              )}
            </div>
          )}

          {phase === "battle" && !resolving && currentAlly && skillIdx != null && (
            <button
              type="button"
              onClick={() => setSkillIdx(null)}
              aria-label="わざ選択に戻る"
              className="font-dot mt-3 min-h-[46px] w-full rounded-xl text-[15px] text-[#cfe0ff]"
              style={{ background: "rgba(16,23,54,0.9)", border: "1px solid #26336b" }}
            >
              ← わざを選び直す
            </button>
          )}

          {phase === "battle" && allChosen && (
            <button
              type="button"
              onClick={() => void resolveRound()}
              className="dot-summon-btn tut-highlight mt-3"
              aria-label={`ラウンド${round}の攻撃を開始する`}
            >
              <span aria-hidden="true" className="dot-summon-spark" />
              <span>攻撃開始！</span>
              <span aria-hidden="true" className="dot-summon-spark dot-summon-spark--gold" />
            </button>
          )}

          {phase === "battle" && resolving && (
            <p className="font-dot mt-3 text-center text-[15px] text-[#ffd76a]" role="status">
              バトル中…
            </p>
          )}

          {phase === "victory" && (
            <div className="mt-4 rounded-2xl px-5 py-5 text-center" style={{ ...panelStyle, border: "1.5px solid #f4c92f", boxShadow: "0 0 26px rgba(244,201,47,0.4)" }}>
              <p
                className="font-dot text-[34px] leading-tight text-[#ffd76a]"
                style={{ textShadow: "0 3px 0 rgba(0,0,0,0.55), 0 0 22px rgba(244,201,47,0.7)" }}
              >
                勝利！！
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#e8f2d8]">
                {round}ラウンドで相手を全員たおしたよ。
                デッキ選択 → わざ選択 → 狙い → 攻撃開始、のくり返しがバトルの基本だよ。
                HPが0になったカードは倒れて、相手全員を倒せば勝利！
              </p>
              <button
                type="button"
                onClick={onGoBattle}
                className="dot-summon-btn tut-highlight mt-4"
                aria-label="本番のバトル画面へ行く"
              >
                <span aria-hidden="true" className="dot-summon-spark" />
                <span>本番バトルへ</span>
                <span aria-hidden="true" className="dot-summon-spark dot-summon-spark--gold" />
              </button>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPhase("deck");
                    setDeckKeys([]);
                    setQueue([]);
                    setSkillIdx(null);
                    setLog("まずはデッキを選ぼう。");
                  }}
                  aria-label="戦闘チュートリアルをもう一度やる"
                  className="font-dot min-h-[48px] rounded-xl bg-[#1d2c5c] text-[15px] font-bold text-white"
                >
                  もう一度
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="チュートリアルを閉じる"
                  className="font-dot min-h-[48px] rounded-xl text-[15px] text-[#cfe0ff]"
                  style={{ background: "rgba(16,23,54,0.9)", border: "1px solid #26336b" }}
                >
                  閉じる
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </Shell>
  );
}

export function TutorialOverlay({
  kind,
  cards,
  playerName,
  summonEnergy,
  onClose,
  onStart,
  onGoSummon,
  onGoBattle,
}: {
  kind: TutorialKind;
  cards: Card[];
  playerName: string | null;
  summonEnergy: number;
  onClose: () => void;
  onStart: (kind: TutorialKind) => void;
  onGoSummon: () => void;
  onGoBattle: () => void;
}) {
  if (kind === "summon") {
    return (
      <SummonTutorial
        playerName={playerName}
        summonEnergy={summonEnergy}
        onClose={onClose}
        onNextBattle={() => onStart("battle")}
        onGoSummon={onGoSummon}
      />
    );
  }
  return <BattleTutorial cards={cards} onClose={onClose} onGoBattle={onGoBattle} />;
}
