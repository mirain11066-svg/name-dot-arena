// チュートリアル (player request 2026-12-16, rebuilt the
// same day after 「適当すぎる」): a hands-on summon tutorial
// (name input -> summon -> how to read the card, part by
// part with the real card highlighted) and a hands-on
// battle tutorial (deck building -> screen layout -> move
// choice -> targeting -> rounds -> win/lose in a
// guaranteed-winnable practice battle that never touches
// the player's cards, decks or record).
//
// Every step says what to do now and why, the control to
// tap breathes with a gold ring and a bouncing arrow, and
// the guide stays pinned at the top so the instruction is
// never scrolled away on a phone. Skippable at any point,
// replayable any time from その他 / 設定. Progress lives
// on this device only; a player who already owns cards is
// never auto-shown the welcome.

import { useEffect, useMemo, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { api } from "./api";
import { CardView, MagicCircle } from "./card";
import type { Appearance } from "./sprite";
import { ensureIllustration } from "./real-art";
import {
  ELEMENT_COLORS,
  ELEMENT_NAMES,
  RARITY_LABEL,
  elementMultiplierVs,
  isFighterTypeMatch,
  isHealSkill,
  isReviveSkill,
  skillCooldownTurnsFor,
  skillMarkTextFor,
  skillPowerLabel,
  skillRangeMarkFor,
  skillScopeMarkFor,
  type Card,
} from "./game";
import guideSprite from "./assets/slime-sprite.webp";
import { playTypeBlip } from "./audio";
import practiceSlimeArt from "./assets/slime-art.webp";
import practiceJibanyanArt from "./assets/jibanyan-art.webp";
import practiceKirbyArt from "./assets/kirby-art.webp";
import castleTownBg from "./assets/castle-town-bg.webp";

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
    "radial-gradient(rgba(138,106,36,0.10) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(180deg, rgba(255,253,244,0.98) 0%, rgba(247,234,208,0.98) 70%, rgba(238,220,174,0.98) 100%)",
  border: "3px solid #b98d2f",
  boxShadow:
    "0 12px 32px rgba(80,55,0,0.35), inset 0 0 0 2px rgba(255,255,255,0.8), inset 0 -8px 16px rgba(140,100,20,0.18)",
} as const;

const tutScreenStyle = {
  backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,246,221,0.28) 55%, rgba(243,229,189,0.72)), url(${castleTownBg})`,
  backgroundSize: "cover",
  backgroundPosition: "center 38%",
  imageRendering: "pixelated",
} as const;

// The bouncing arrow that points at the control to tap
// next. `dir="down"` sits above the target pointing down
// at it; `dir="up"` sits below pointing up.
function TapArrow({
  label = "ここをタップ",
  dir = "down",
}: {
  label?: string;
  dir?: "down" | "up";
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none flex flex-col items-center"
      style={{ animation: "tut-arrow-bounce 0.9s ease-in-out infinite" }}
    >
      {dir === "up" && (
        <span
          className="font-dot block text-[26px] leading-none text-[#ffd76a]"
          style={{ textShadow: "0 2px 0 rgba(0,0,0,0.7), 0 0 12px rgba(255,215,106,0.8)" }}
        >
          ▲
        </span>
      )}
      <span
        className="font-dot rounded-full px-3 py-1 text-[12.5px] font-bold text-[#2a1c00]"
        style={{
          background: "linear-gradient(180deg,#ffe98a,#f4b92f)",
          boxShadow: "0 4px 14px rgba(0,0,0,0.5), 0 0 16px rgba(255,215,106,0.55)",
        }}
      >
        {label}
      </span>
      {dir === "down" && (
        <span
          className="font-dot block text-[26px] leading-none text-[#ffd76a]"
          style={{ textShadow: "0 2px 0 rgba(0,0,0,0.7), 0 0 12px rgba(255,215,106,0.8)" }}
        >
          ▼
        </span>
      )}
    </div>
  );
}

function GuideBubble({ text }: { text: string }) {
  // Retro RPG message window (player request 2026-12-16):
  // the guide speaks in a dot-game speech bubble, text
  // types out one character at a time with a ポコポコ blip
  // per character. Tap the bubble to show it all at once.
  const [shown, setShown] = useState(0);
  const done = shown >= text.length;
  useEffect(() => {
    // tut-reduced-motion-instant: 動きを減らす設定では
    // 1文字ずつ出さず、最初から全文を見せる（音も出さない）。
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
    }, 42);
    return () => window.clearInterval(id);
  }, [text]);
  return (
    <div className="flex items-end gap-2" role="status" aria-live="polite" aria-label={text}>
      <img
        src={guideSprite}
        alt=""
        aria-hidden="true"
        className="tut-guide-char h-[56px] w-[56px] shrink-0 rounded-full object-cover sm:h-[68px] sm:w-[68px]"
        style={{ imageRendering: "pixelated" }}
      />
      <button
        type="button"
        onClick={() => setShown(text.length)}
        aria-label={done ? undefined : "説明を最後まで表示する"}
        className="tut-speech relative min-w-0 flex-1 px-4 py-3 text-left"
      >
        <span aria-hidden="true" className="tut-speech-tail" />
        <span className="font-dot block min-h-[44px] text-[14.5px] leading-relaxed text-[#3a2c08] sm:text-[15.5px]">
          {text.slice(0, shown)}
          {!done && <span aria-hidden="true" className="tut-caret">▌</span>}
        </span>
        {done && <span aria-hidden="true" className="tut-speech-next">▼</span>}
      </button>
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
            background: i <= current ? "linear-gradient(90deg,#f4b92f,#ffd76a)" : "rgba(255,253,244,0.75)",
            boxShadow: i <= current ? "0 0 10px rgba(244,185,47,0.85), inset 0 1px 0 #fff" : "inset 0 0 0 1px #b98d2f",
          }}
        />
      ))}
    </div>
  );
}

// The tutorial frame: title + step dots + guide pinned to
// the top of the scroll area, so on a phone the "what to
// do now" never scrolls away while the player reaches for
// the highlighted control below.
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
      className="tut-screen fixed inset-0 z-[70] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={{
        ...tutScreenStyle,
        paddingTop: "calc(var(--shell-top, 0px) + 10px)",
        paddingBottom: "calc(var(--shell-bottom, 0px) + 20px)",
        touchAction: "pan-y",
      }}
    >
      <div className="mx-auto w-full max-w-3xl px-4 lg:max-w-5xl">
        <div
          className="sticky top-0 z-30 -mx-1 px-1 pb-2 pt-1"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,246,221,0.96) 78%, rgba(255,246,221,0))",
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-dot text-[11px] font-bold tracking-[0.3em] text-[#8a5a00]">
                チュートリアル {step + 1} / {steps}
              </p>
              <h2
                className="font-dot truncate text-[21px] leading-tight text-[#3a2c08] sm:text-[27px]"
                style={{ textShadow: "0 2px 0 #fff, 0 4px 10px rgba(80,55,0,0.35)" }}
              >
                {title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onSkip}
              aria-label={`${title}を${skipLabel}`}
              className="font-dot min-h-[42px] shrink-0 rounded-full px-4 text-[13px] text-[#4a3a14]"
              style={{ background: "rgba(255,253,244,0.94)", border: "1px solid #b98d2f" }}
            >
              {skipLabel}
            </button>
          </div>
          <div className="mt-2">
            <StepDots total={steps} current={step} />
          </div>
          <div className="mt-2.5">
            <GuideBubble text={guide} />
          </div>
        </div>
        <div className="mt-3">{children}</div>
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
      className="tut-screen fixed inset-0 z-[70] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="チュートリアルの案内"
      style={{
        ...tutScreenStyle,
        paddingTop: "calc(var(--shell-top, 0px) + 22px)",
        paddingBottom: "calc(var(--shell-bottom, 0px) + 22px)",
        touchAction: "pan-y",
      }}
    >
      <div className="mx-auto w-full max-w-xl px-4">
        <p className="font-dot text-center text-[12px] font-bold tracking-[0.35em] text-[#8a5a00]">
          ようこそ
        </p>
        <h2
          className="font-dot mt-1 text-center text-[28px] leading-tight text-[#3a2c08] sm:text-[34px]"
          style={{ textShadow: "0 2px 0 #fff, 0 4px 12px rgba(80,55,0,0.4)" }}
        >
          ネームドットアリーナへ！
        </h2>
        <div className="mt-5">
          <GuideBubble text="はじめまして！ 読むより、触って覚えよう。光る場所を押すだけだよ！" />
          <div className="tut-visual-row" aria-hidden="true"><span>名前を入れる</span><b>→</b><span>ガチャ！</span><b>→</b><span>3枚でバトル</span></div>
        </div>
        <div className="mt-5 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onStart("summon")}
            aria-label="ガチャチュートリアルをはじめる"
            className="tut-highlight w-full rounded-2xl px-4 py-4 text-left"
            style={{
              ...panelStyle,
              border: "3px solid #e8a91c",
            }}
          >
            <span className="font-dot block text-[19px] text-[#3a2c08]">
              1. ガチャチュートリアル
            </span>
            <span className="mt-1 block text-[13px] leading-relaxed text-[#6b5a35]">
              名前を入力して本当に1枚ガチャし、カードの見方（HP・わざ・属性など）を1つずつ覚えるよ。
            </span>
          </button>
          <button
            type="button"
            onClick={() => onStart("battle")}
            aria-label="戦闘チュートリアルをはじめる"
            className="w-full rounded-2xl px-4 py-4 text-left"
            style={panelStyle}
          >
            <span className="font-dot block text-[19px] text-[#3a2c08]">
              2. 戦闘チュートリアル
            </span>
            <span className="mt-1 block text-[13px] leading-relaxed text-[#6b5a35]">
              デッキ編成から、わざ選択・狙い・ラウンド・勝敗まで練習バトルで覚えるよ。
            </span>
          </button>
          <button
            type="button"
            onClick={onSkip}
            aria-label="チュートリアルをスキップしてゲームをはじめる"
            className="font-dot min-h-[48px] w-full rounded-xl text-[15px] text-[#6b5a35]"
            style={{ background: "rgba(255,253,244,0.92)", border: "1px solid #b98d2f" }}
          >
            スキップしてはじめる
          </button>
          <p className="text-center text-[12px] text-[#6b5a35]">
            あとからフレンド→「チュートリアル」でいつでも見直せるよ。
          </p>
        </div>
      </div>
    </div>
  );
}

// ---- Card reading ----------------------------------------
// The card is shown with CardView (still, so it never
// tilts or flips) and each part is highlighted ON the card
// itself: the DOM is measured for the part's own text and
// a gold box is drawn over it. The panel beside / below
// lists every part and can be tapped to jump.

type CardPart = {
  key: string;
  label: string;
  value: string;
  text: string;
  find?: (card: Card) => string[];
  box?: "top-right" | "bottom-right";
};

function skillLine(card: Card, which: 1 | 2): string {
  const name = which === 1 ? card.skill1Name : card.skill2Name;
  const power = which === 1 ? card.skill1Power : card.skill2Power;
  const element = which === 1 ? card.skill1Element : card.skill2Element;
  const species = card.appearance.species ?? undefined;
  const ct = skillCooldownTurnsFor(name, species);
  const el = element ? ELEMENT_NAMES[element] ?? element : "";
  return `${name} ${skillPowerLabel(name, power, species)}${el ? `・${el}` : ""}・${skillMarkTextFor(name, species)}${ct > 0 ? `・CT${ct}` : ""}`;
}

function cardParts(card: Card): CardPart[] {
  const elementName = ELEMENT_NAMES[card.elementId] ?? card.elementId;
  const subName = card.subElementId
    ? ELEMENT_NAMES[card.subElementId] ?? card.subElementId
    : null;
  const species = card.appearance.species ?? undefined;
  const marks = [
    skillMarkTextFor(card.skill1Name, species),
    skillMarkTextFor(card.skill2Name, species),
  ].join(" / ");
  const hasCt =
    skillCooldownTurnsFor(card.skill1Name, species) > 0 ||
    skillCooldownTurnsFor(card.skill2Name, species) > 0;
  const heal =
    isHealSkill(card.skill1Name) || isHealSkill(card.skill2Name) ||
    isReviveSkill(card.skill1Name) || isReviveSkill(card.skill2Name);
  return [
    {
      key: "name",
      label: "二つ名と名前",
      value: `${card.epithet} ${card.name}`,
      text: `「${card.epithet}」が二つ名、縦書きが名前だよ。名前が種になってカードが生まれるから、同じ名前からは誰が呼んでも同じカードになるんだ。`,
      find: (c) => [c.epithet, c.name],
    },
    {
      key: "rarity",
      label: "レアリティ",
      value: RARITY_LABEL[card.rarity] ?? card.rarity,
      text: "右下の文字がレアリティ。N → R → SR → SSR → UR → LR の順に珍しくて強いよ。最高のLR（SPLR）は強すぎるから、デッキに1枚までしか入れられないんだ。",
      box: "bottom-right",
    },
    {
      key: "element",
      label: "属性",
      value: subName ? `${elementName}・${subName}` : elementName,
      text: `このカードの属性は${elementName}${subName ? `と${subName}` : ""}。属性には相性があって、弱点を突くとダメージ1.25倍、耐性のある相手には0.8倍になるよ。自分の属性と同じわざは威力1.2倍！ 相性表はガチャ画面で確認できるよ。`,
      find: () => [elementName],
    },
    {
      key: "hp",
      label: "HP",
      value: String(card.hp),
      text: `大きい数字がHP（体力）。攻撃を受けて減っていき、0になると倒れるよ。味方全員のHPが0になったら負け、相手全員を0にしたら勝ちだよ。`,
      find: (c) => [String(c.hp)],
    },
    {
      key: "stats",
      label: "こうげき・すばやさ",
      value: `こうげき${card.atk} / すばやさ${card.spd}`,
      text: `こうげき${card.atk}が高いほど与えるダメージが大きく、すばやさ${card.spd}が高いほど先に動けるよ。バトルでは全員分のわざを選んでから、すばやい順に行動するんだ。`,
    },
    {
      key: "ability",
      label: "アビリティ",
      value: card.abilityName ?? "なし",
      text: card.abilityName
        ? `黄緑色の「${card.abilityName}」がアビリティ。条件を満たすと自動で発動して、カットインで教えてくれるよ。${card.abilityDesc ? `効果は「${card.abilityDesc}」だよ。` : ""}`
        : "アビリティはカードごとに違う自動発動の効果で、黄緑色で書かれるよ。このカードには付いていないんだ。",
      find: (c) => (c.abilityName ? [c.abilityName] : []),
    },
    {
      key: "skills",
      label: "わざ",
      value: `${skillLine(card, 1)} ／ ${skillLine(card, 2)}`,
      text: `わざは2つ覚えているよ。オレンジの数字が威力で、大きいほど強いんだ。「近」は近距離、「遠」は遠距離、「単」は相手1体、「全」は相手全員が対象だよ（このカードは ${marks}）。${hasCt ? "「CTn」は使うとnターン休む強力なわざの印だよ。" : ""}${heal ? "黄緑色の数字は回復わざで、味方を狙って使うよ。" : ""}`,
      find: (c) => [c.skill1Name, c.skill2Name],
    },
    {
      key: "qr",
      label: "QRコード",
      value: "右上のコード",
      text: "右上のQRコードは「コードガチャ」用。友達に読み取ってもらうと、同じカードを渡せるよ。ただし、もう持っているカードは二重にはもらえないんだ。",
      box: "top-right",
    },
  ];
}

function CardReading({
  card,
  practice,
}: {
  card: Card;
  practice: boolean;
}) {
  const parts = useMemo(() => cardParts(card), [card]);
  const [index, setIndex] = useState(0);
  const [box, setBox] = useState<
    { left: number; top: number; width: number; height: number } | null
  >(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const part = parts[Math.min(index, parts.length - 1)] as CardPart;

  useEffect(() => {
    const measure = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const wrapRect = wrap.getBoundingClientRect();
      if (wrapRect.width === 0) return;
      if (part.box) {
        const size = wrapRect.width * 0.2;
        setBox(
          part.box === "top-right"
            ? { left: wrapRect.width - size - 4, top: 4, width: size, height: size }
            : {
                left: wrapRect.width - size - 4,
                top: wrapRect.height - size - 4,
                width: size,
                height: size,
              },
        );
        return;
      }
      const needles = (part.find?.(card) ?? []).filter(Boolean);
      if (needles.length === 0) {
        setBox(null);
        return;
      }
      // Smallest element whose text contains a needle.
      let best: HTMLElement | null = null;
      let bestScore = Infinity;
      wrap.querySelectorAll<HTMLElement>("*").forEach((el) => {
        if (el.children.length > 2) return;
        const text = (el.textContent ?? "").trim();
        if (!needles.some((n) => text.includes(n))) return;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        // The tightest label wins: shortest text first,
        // then smallest box (so 二つ名 highlights its own
        // strip, not the whole card face).
        const score = text.length * 1_000_000 + r.width * r.height;
        if (score < bestScore) {
          bestScore = score;
          best = el;
        }
      });
      if (!best) {
        setBox(null);
        return;
      }
      const r = (best as HTMLElement).getBoundingClientRect();
      setBox({
        left: r.left - wrapRect.left - 5,
        top: r.top - wrapRect.top - 5,
        width: r.width + 10,
        height: r.height + 10,
      });
    };
    measure();
    const t1 = window.setTimeout(measure, 350);
    const t2 = window.setTimeout(measure, 900);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", measure);
    };
  }, [part, card]);

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      <div className="mx-auto w-full max-w-[330px] lg:sticky lg:top-[210px]">
        {practice && (
          <p className="font-dot mb-2 text-center text-[13px] text-[#ffd76a]">
            練習カード（コレクションには入らないよ）
          </p>
        )}
        <div
          ref={wrapRef}
          className="relative"
          style={{ animation: "reveal-card-in 0.7s cubic-bezier(0.22,1.2,0.36,1) both" }}
        >
          <CardView fighter={card} tight still />
          {box && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-20 rounded-xl"
              style={{
                left: box.left,
                top: box.top,
                width: box.width,
                height: box.height,
                border: "3px solid #ffd76a",
                boxShadow:
                  "0 0 0 2px rgba(0,0,0,0.65), 0 0 22px rgba(255,215,106,0.95), inset 0 0 18px rgba(255,215,106,0.35)",
                animation: "tut-highlight-pulse 1.1s ease-in-out infinite",
                transition: "left 0.35s ease, top 0.35s ease, width 0.35s ease, height 0.35s ease",
              }}
            />
          )}
        </div>
      </div>
      <div className="min-w-0">
        <div className="rounded-2xl px-4 py-3.5" style={panelStyle}>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-dot text-[19px] text-[#3a2c08]">
              {index + 1}. {part.label}
            </h3>
            <span className="font-dot shrink-0 text-[13px] text-[#7dd3fc]">
              {index + 1} / {parts.length}
            </span>
          </div>
          <p className="font-dot mt-1 break-words text-[15px] text-[#ffd76a]">
            {part.value}
          </p>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#4a3a14]">
            {part.text}
          </p>
          <div className="mt-3.5 flex gap-2.5">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              aria-label="前の説明へもどる"
              className="font-dot min-h-[46px] flex-1 rounded-xl text-[15px] text-[#4a3a14] disabled:opacity-35"
              style={{ background: "rgba(255,253,244,0.94)", border: "1px solid #b98d2f" }}
            >
              もどる
            </button>
            {index < parts.length - 1 ? (
              <button
                type="button"
                onClick={() => setIndex((i) => Math.min(parts.length - 1, i + 1))}
                aria-label="次の説明へ進む"
                className="tut-highlight font-dot min-h-[46px] flex-[2] rounded-xl text-[16px] text-[#2a1c00]"
                style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)" }}
              >
                つぎへ
              </button>
            ) : (
              <p className="font-dot flex min-h-[46px] flex-[2] items-center justify-center rounded-xl text-center text-[14px] text-[#8df5a8]"
                style={{ background: "rgba(10,40,24,0.75)", border: "1px solid #1f6b3a" }}
              >
                カードの見方はこれで全部！
              </p>
            )}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {parts.map((p, i) => (
            <button
              key={p.key}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${p.label}の説明を見る`}
              aria-current={i === index ? "step" : undefined}
              className="font-dot min-h-[42px] rounded-xl px-2 text-[13px]"
              style={
                i === index
                  ? {
                      background: "linear-gradient(180deg,#ffe98a,#f4b92f)",
                      color: "#2a1c00",
                      border: "1px solid #ffd76a",
                    }
                  : {
                      background: "rgba(255,253,244,0.94)",
                      color: "#4a3a14",
                      border: "1px solid #b98d2f",
                    }
              }
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Practice card shown only when the real summon cannot run
// (no energy / connection): a real CardView with bundled
// art, so the reading step looks exactly like the real one.
function practiceCard(): Card {
  const appearance: Appearance = {
    species: "slime",
    form: "slime",
    skin: "#8fd0ff",
    hairStyle: 0,
    hair: "#8fd0ff",
    primary: "#38bdf8",
    secondary: "#dbeafe",
    accent: "#ffd76a",
    headgear: "none",
    weapon: "none",
    back: "none",
    eye: "#123",
  };
  return {
    id: -1,
    name: "スライム",
    epithet: "ぷるぷるの練習相手",
    classId: "monster",
    elementId: "water",
    rarity: "normal",
    hp: 900,
    atk: 24,
    spd: 30,
    skill1Name: "たいあたり",
    skill1Power: 120,
    skill1Desc: null,
    skill1Element: "normal",
    skill2Name: "ヒール",
    skill2Power: 150,
    skill2Desc: null,
    skill2Element: "holy",
    abilityName: "ぷるぷるボディ",
    abilityDesc: "受けるダメージを少しやわらげる",
    subElementId: null,
    appearance: appearance as unknown as Card["appearance"],
    scene: { bgTop: "#123a6b", bgBottom: "#071a33", pattern: "waves", effect: "bubbles", effectColor: "#7dd3fc" } as Card["scene"],
    artUrl: practiceSlimeArt,
    premium: false,
    serial: 0,
    certCode: "TUTORIAL",
    wins: 0,
    losses: 0,
    createdAt: new Date().toISOString(),
  };
}

// ---- Summon tutorial -------------------------------------

type SummonCandidate = { name: string; work: string };

const SUMMON_SUGGESTIONS = ["ピカチュウ", "ルフィ", "スライム", "自分の名前"];

function SummonTutorial({
  playerName,
  onFinish,
  onGoBattle,
  onSkip,
}: {
  playerName: string | null;
  onFinish: () => void;
  onGoBattle: () => void;
  onSkip: () => void;
}) {
  const queryClient = useQueryClient();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [summoning, setSummoning] = useState(false);
  const [candidates, setCandidates] = useState<SummonCandidate[] | null>(null);
  const [result, setResult] = useState<Card | null>(null);
  const [alreadyOwned, setAlreadyOwned] = useState(false);
  const [practice, setPractice] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const trimmed = name.trim();
  const titles = ["名前を入れよう", "ガチャしよう", "カードの見方", "ガチャチュートリアル完了"];
  const guides = [
    "呼びたい名前を入れてみて。キャラでも自分の名前でもOK！",
    candidates
      ? "同じ名前が複数いるみたい。呼びたい方をタップ！"
      : `「${trimmed}」をガチャするよ。新しいカードのガチャはガチャエナジーを1つ使うけど、10分ごとに1つ回復して最大50まで溜まるよ。もう持っているカードならエナジーは減らないんだ。`,
    practice
      ? "練習カードだよ。光る場所を見て「つぎへ」！"
      : alreadyOwned
        ? "持っていたカードだね。光る場所を見て「つぎへ」！"
        : "ガチャ成功！ 光る場所を見て「つぎへ」！",
    "完璧！ 次は3枚で戦う練習だよ。",
  ];

  const summon = async (chosenName: string) => {
    if (!chosenName || summoning) return;
    setSummoning(true);
    setError(null);
    setCandidates(null);
    try {
      const res = await api.generateCard({ name: chosenName, mode: "monster" });
      const card = res.card as unknown as Card;
      // Never show the card before its real illustration is
      // completely ready (no placeholder art, ever).
      const ready = await ensureIllustration(card);
      setResult(ready);
      setAlreadyOwned(res.alreadyOwned);
      setPractice(false);
      await queryClient.invalidateQueries();
      setStep(2);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "ガチャに失敗しちゃった。通信を確認してもう一度試してね。",
      );
    } finally {
      setSummoning(false);
    }
  };

  const startSummon = async () => {
    if (!trimmed || summoning) return;
    setStep(1);
    setError(null);
    setSummoning(true);
    try {
      const found = await api.summonCandidates({ name: trimmed });
      const list = (found.candidates ?? []) as SummonCandidate[];
      if (list.length > 1) {
        setCandidates(list);
        setSummoning(false);
        return;
      }
    } catch {
      // Candidate lookup is a nicety; summon directly.
    }
    setSummoning(false);
    void summon(trimmed);
  };

  const usePractice = () => {
    setResult(practiceCard());
    setPractice(true);
    setError(null);
    setStep(2);
  };

  return (
    <Shell
      title={titles[step] ?? ""}
      step={step}
      steps={titles.length}
      guide={guides[step] ?? ""}
      onSkip={onSkip}
      skipLabel="スキップ"
    >
      {step === 0 && (
        <div className="mx-auto max-w-xl">
          <div className="relative mx-auto mb-1 h-[150px] w-[150px] sm:h-[190px] sm:w-[190px]">
            <MagicCircle spinning={trimmed.length > 0} size={190} />
            <img
              src={guideSprite}
              alt=""
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[74px] w-[74px] -translate-x-1/2 -translate-y-1/2 object-contain"
              style={{
                imageRendering: "pixelated",
                animation: "floaty 2.2s ease-in-out infinite",
                filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.6))",
              }}
            />
          </div>
          <div className="flex justify-center">
            <TapArrow label="名前を入力" />
          </div>
          <label className="sr-only" htmlFor="tutorial-summon-name">
            ガチャしたい名前
          </label>
          <input
            ref={inputRef}
            id="tutorial-summon-name"
            {...FIELDS.generateCard.name}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && trimmed) void startSummon();
            }}
            placeholder="例：ピカチュウ"
            aria-label="ガチャしたい名前を入力"
            className={`font-dot min-h-[58px] w-full rounded-2xl px-4 text-center text-[22px] text-[#3a2c08] outline-none placeholder:text-[#a08c5a] ${trimmed ? "" : "tut-highlight"}`}
            style={{
              background: "linear-gradient(180deg,#fffdf4,#f7ead0)",
              border: "3px solid #e8a91c",
              caretColor: "#8a5a00",
              boxShadow: "inset 0 3px 8px rgba(138,106,36,0.25), 0 6px 16px rgba(80,55,0,0.25)",
            }}
          />
          <p className="mt-2.5 text-center text-[12.5px] leading-relaxed text-[#6b5a35]">
            有名なキャラクターはその姿で、知らない名前は名前の意味から
            オリジナルカードとして生まれるよ。
          </p>
          <div className="mt-3.5 flex flex-wrap justify-center gap-2">
            {SUMMON_SUGGESTIONS.map((s) => {
              const value = s === "自分の名前" ? playerName ?? "" : s;
              if (!value) return null;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setName(value);
                    inputRef.current?.focus();
                  }}
                  aria-label={`名前の例「${s}」を入力する`}
                  className="font-dot min-h-[44px] rounded-full px-4 text-[14px] text-[#4a3a14]"
                  style={{ background: "rgba(255,253,244,0.94)", border: "1px solid #b98d2f" }}
                >
                  {s}
                </button>
              );
            })}
          </div>
          {trimmed && (
            <div className="mt-5">
              <div className="flex justify-center">
                <TapArrow label="次はここ" />
              </div>
              <button
                type="button"
                onClick={() => void startSummon()}
                aria-label={`「${trimmed}」のガチャに進む`}
                className="tut-highlight font-dot min-h-[56px] w-full rounded-2xl text-[19px] text-[#2a1c00]"
                style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)" }}
              >
                「{trimmed}」をガチャする
              </button>
            </div>
          )}
        </div>
      )}

      {step === 1 && (
        <div className="mx-auto max-w-xl">
          {candidates ? (
            <div className="flex flex-col gap-2.5">
              <div className="flex justify-center">
                <TapArrow label="呼びたい方を選ぶ" />
              </div>
              {candidates.map((c) => (
                <button
                  key={`${c.work}-${c.name}`}
                  type="button"
                  onClick={() => void summon(c.name)}
                  aria-label={`${c.work}の${c.name}をガチャする`}
                  className="tut-highlight w-full rounded-2xl px-4 py-3.5 text-left"
                  style={panelStyle}
                >
                  <span className="font-dot block text-[17px] text-[#3a2c08]">{c.name}</span>
                  <span className="mt-0.5 block text-[13px] text-[#6b5a35]">{c.work}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setCandidates(null);
                  setStep(0);
                }}
                aria-label="名前入力にもどる"
                className="font-dot min-h-[46px] w-full rounded-xl text-[14px] text-[#4a3a14]"
                style={{ background: "rgba(255,253,244,0.94)", border: "1px solid #b98d2f" }}
              >
                名前を入れ直す
              </button>
            </div>
          ) : summoning ? (
            <div className="py-4 text-center" role="status" aria-live="polite">
              <div className="relative mx-auto h-[210px] w-[210px] sm:h-[260px] sm:w-[260px]">
                <MagicCircle spinning size={260} />
              </div>
              <p
                className="font-dot mt-2 text-[20px] text-[#3a2c08]"
                style={{ textShadow: "0 0 16px rgba(56,189,248,0.8)" }}
              >
                「{trimmed}」をガチャ中…
              </p>
              <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-[#6b5a35]">
                カードの設計とイラストを作っているよ。
                イラストが完成するまでカードは出てこないから、少し待ってね。
              </p>
            </div>
          ) : error ? (
            <div className="rounded-2xl px-4 py-4" style={panelStyle}>
              <p className="font-dot text-[16px] text-[#ffb4b4]">ガチャできなかった…</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a3a14]">{error}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#6b5a35]">
                ガチャエナジーが足りない場合は10分ごとに1つ回復するよ。
                練習カードでもカードの見方は覚えられるよ。
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => void summon(trimmed)}
                  aria-label="もう一度ガチャする"
                  className="tut-highlight font-dot min-h-[52px] w-full rounded-xl text-[16px] text-[#2a1c00]"
                  style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)" }}
                >
                  もう一度ガチャする
                </button>
                <button
                  type="button"
                  onClick={usePractice}
                  aria-label="練習カードでカードの見方を覚える"
                  className="font-dot min-h-[52px] w-full rounded-xl text-[15px] text-[#4a3a14]"
                  style={{ background: "rgba(255,253,244,0.94)", border: "1px solid #b98d2f" }}
                >
                  練習カードで見方を覚える
                </button>
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  aria-label="名前入力にもどる"
                  className="font-dot min-h-[46px] w-full rounded-xl text-[14px] text-[#4a3a14]"
                  style={{ background: "rgba(255,253,244,0.94)", border: "1px solid #b98d2f" }}
                >
                  名前を入れ直す
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {step === 2 && result && (
        <div>
          <CardReading card={result} practice={practice} />
          <div className="mx-auto mt-5 max-w-xl">
            <div className="flex justify-center">
              <TapArrow label="読み終わったらここ" />
            </div>
            <button
              type="button"
              onClick={() => setStep(3)}
              aria-label="カードの見方を覚えたので次へ進む"
              className="tut-highlight font-dot min-h-[56px] w-full rounded-2xl text-[18px] text-[#2a1c00]"
              style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)" }}
            >
              カードの見方を覚えた！
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mx-auto max-w-xl">
          <div className="rounded-2xl px-4 py-4" style={panelStyle}>
            <h3 className="font-dot text-[18px] text-[#3a2c08]">覚えたこと</h3>
            <ul className="mt-2.5 flex flex-col gap-2 text-[14.5px] leading-relaxed text-[#4a3a14]">
              <li>・名前を入れるとカードがガチャされる（同じ名前＝同じカード）</li>
              <li>・新しいガチャはガチャエナジー1つ（10分で1回復、最大50）</li>
              <li>・カードは二つ名・レアリティ・属性・HP・こうげき・すばやさ・アビリティ・わざで読む</li>
              <li>・弱点を突くと1.25倍、自分の属性のわざは1.2倍</li>
              <li>・カードをタップすると詳しい説明が見られる</li>
            </ul>
          </div>
          <div className="mt-4 flex flex-col gap-2.5">
            <div className="flex justify-center">
              <TapArrow label="おすすめ" />
            </div>
            <button
              type="button"
              onClick={onGoBattle}
              aria-label="戦闘チュートリアルへ進む"
              className="tut-highlight font-dot min-h-[56px] w-full rounded-2xl text-[18px] text-[#2a1c00]"
              style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)" }}
            >
              戦闘チュートリアルへ
            </button>
            <button
              type="button"
              onClick={onFinish}
              aria-label="ガチャチュートリアルを終えてゲームにもどる"
              className="font-dot min-h-[52px] w-full rounded-xl text-[15px] text-[#4a3a14]"
              style={{ background: "rgba(255,253,244,0.94)", border: "1px solid #b98d2f" }}
            >
              ゲームにもどる
            </button>
          </div>
        </div>
      )}
    </Shell>
  );
}

// ---- Battle tutorial -------------------------------------
// A practice battle with the real rules that matter for a
// first fight (3-card deck, SPLR limit, element matchup,
// STAB, range/scope marks, CT, heal targeting, speed
// order, rounds, win/lose) against weak practice enemies,
// so it is always winnable and never touches the player's
// cards, decks or record.

type PracticeSkill = {
  name: string;
  power: number;
  element: string;
  heal: boolean;
  range: "近" | "遠" | null;
  scope: "単" | "全";
  ct: number;
};

type PracticeUnit = {
  key: string;
  name: string;
  epithet: string;
  elementId: string;
  subElementId: string | null;
  rarity: string;
  hp: number;
  maxHp: number;
  atk: number;
  spd: number;
  artUrl: string | null;
  skills: [PracticeSkill, PracticeSkill];
};

function unitFromCard(card: Card): PracticeUnit {
  const species = card.appearance.species ?? undefined;
  const mk = (which: 1 | 2): PracticeSkill => {
    const name = which === 1 ? card.skill1Name : card.skill2Name;
    const heal = isHealSkill(name) || isReviveSkill(name);
    return {
      name,
      power: which === 1 ? card.skill1Power : card.skill2Power,
      element:
        (which === 1 ? card.skill1Element : card.skill2Element) ??
        card.elementId,
      heal,
      range: heal ? null : skillRangeMarkFor(name, species),
      scope: skillScopeMarkFor(name, species),
      ct: skillCooldownTurnsFor(name, species),
    };
  };
  return {
    key: `card-${card.id}`,
    name: card.name,
    epithet: card.epithet,
    elementId: card.elementId,
    subElementId: card.subElementId ?? null,
    rarity: card.rarity,
    hp: card.hp,
    maxHp: card.hp,
    atk: card.atk,
    spd: card.spd,
    artUrl: card.artUrl ?? null,
    skills: [mk(1), mk(2)],
  };
}

const PRACTICE_POOL: PracticeUnit[] = [
  {
    key: "practice-slime",
    name: "スライム",
    epithet: "ぷるぷるの練習相手",
    elementId: "water",
    subElementId: null,
    rarity: "normal",
    hp: 900,
    maxHp: 900,
    atk: 24,
    spd: 30,
    artUrl: practiceSlimeArt,
    skills: [
      { name: "たいあたり", power: 120, element: "normal", heal: false, range: "近", scope: "単", ct: 0 },
      { name: "ヒール", power: 150, element: "holy", heal: true, range: null, scope: "単", ct: 0 },
    ],
  },
  {
    key: "practice-jibanyan",
    name: "ジバニャン",
    epithet: "練習の地縛霊",
    elementId: "fire",
    subElementId: null,
    rarity: "rare",
    hp: 950,
    maxHp: 950,
    atk: 28,
    spd: 34,
    artUrl: practiceJibanyanArt,
    skills: [
      { name: "ひゃくれつ肉球", power: 140, element: "battle", heal: false, range: "近", scope: "単", ct: 0 },
      { name: "火炎の術", power: 110, element: "fire", heal: false, range: "遠", scope: "全", ct: 0 },
    ],
  },
  {
    key: "practice-kirby",
    name: "カービィ",
    epithet: "練習の星の戦士",
    elementId: "holy",
    subElementId: null,
    rarity: "rare",
    hp: 920,
    maxHp: 920,
    atk: 26,
    spd: 32,
    artUrl: practiceKirbyArt,
    skills: [
      { name: "すいこみ", power: 130, element: "wind", heal: false, range: "近", scope: "単", ct: 0 },
      { name: "スターショット", power: 170, element: "holy", heal: false, range: "遠", scope: "単", ct: 1 },
    ],
  },
];

// Weak on purpose: the tutorial must be winnable in about
// two rounds with any deck the player picks.
const PRACTICE_FOES: PracticeUnit[] = [
  {
    key: "foe-1",
    name: "練習ゴブリン",
    epithet: "弱い",
    elementId: "creepy",
    subElementId: null,
    rarity: "normal",
    hp: 420,
    maxHp: 420,
    atk: 14,
    spd: 18,
    artUrl: null,
    skills: [
      { name: "こんぼう", power: 60, element: "normal", heal: false, range: "近", scope: "単", ct: 0 },
      { name: "こんぼう", power: 60, element: "normal", heal: false, range: "近", scope: "単", ct: 0 },
    ],
  },
  {
    key: "foe-2",
    name: "練習スライム",
    epithet: "弱い",
    elementId: "water",
    subElementId: null,
    rarity: "normal",
    hp: 460,
    maxHp: 460,
    atk: 14,
    spd: 20,
    artUrl: practiceSlimeArt,
    skills: [
      { name: "たいあたり", power: 60, element: "normal", heal: false, range: "近", scope: "単", ct: 0 },
      { name: "たいあたり", power: 60, element: "normal", heal: false, range: "近", scope: "単", ct: 0 },
    ],
  },
  {
    key: "foe-3",
    name: "練習コウモリ",
    epithet: "弱い",
    elementId: "darkness",
    subElementId: null,
    rarity: "normal",
    hp: 400,
    maxHp: 400,
    atk: 15,
    spd: 24,
    artUrl: null,
    skills: [
      { name: "かみつき", power: 65, element: "darkness", heal: false, range: "近", scope: "単", ct: 0 },
      { name: "かみつき", power: 65, element: "darkness", heal: false, range: "近", scope: "単", ct: 0 },
    ],
  },
];

type Choice = { skillIndex: 0 | 1 | null; targetKey: string | null };

const ELEMENT_ALIASES: Record<string, string> = {
  darkness: "ダークネス",
  dark: "ダークネス",
  holy: "ホーリー",
  light: "ホーリー",
  flame: "ファイア",
  fire: "ヒート",
  forest: "リーフ",
};

function ElementChip({ elementId }: { elementId: string }) {
  const color = ELEMENT_COLORS[elementId] ?? "#94a3b8";
  return (
    <span
      className="font-dot inline-block rounded-full px-2 py-0.5 text-[11px] font-bold"
      style={{ background: `${color}33`, border: `1px solid ${color}`, color: "#fff" }}
    >
      {ELEMENT_NAMES[elementId] ?? ELEMENT_ALIASES[elementId] ?? elementId}
    </span>
  );
}

function UnitTile({
  unit,
  side,
  targetable,
  chosen,
  order,
  floatText,
  onTap,
}: {
  unit: PracticeUnit;
  side: "ally" | "foe";
  targetable: boolean;
  chosen: boolean;
  order?: number;
  floatText?: string | null;
  onTap?: () => void;
}) {
  const dead = unit.hp <= 0;
  const hpPct = Math.max(0, Math.min(100, (unit.hp / unit.maxHp) * 100));
  const body = (
    <>
      {targetable && !dead && (
        <span
          aria-hidden="true"
          className="font-dot absolute -top-3 left-1/2 z-20 -translate-x-1/2 text-[24px] leading-none text-[#ff5252]"
          style={{
            textShadow: "0 2px 0 rgba(0,0,0,0.8), 0 0 14px rgba(255,82,82,0.95)",
            animation: "tut-arrow-bounce 0.9s ease-in-out infinite",
          }}
        >
          ▼
        </span>
      )}
      {order !== undefined && (
        <span
          className="font-dot absolute -left-1.5 -top-1.5 z-20 flex h-7 w-7 items-center justify-center rounded-full text-[14px] font-bold text-[#2a1c00]"
          style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)", boxShadow: "0 3px 8px rgba(0,0,0,0.5)" }}
        >
          {order}
        </span>
      )}
      {floatText && (
        <span
          aria-hidden="true"
          className="font-dot pointer-events-none absolute left-1/2 top-[16%] z-30 -translate-x-1/2 whitespace-nowrap text-[24px] font-bold"
          style={{
            color: floatText.startsWith("+") ? "#8df5a8" : "#ffd76a",
            textShadow: "0 3px 0 rgba(0,0,0,0.8), 0 0 16px rgba(0,0,0,0.6)",
            animation: "tut-float-rise 1.1s ease-out both",
          }}
        >
          {floatText}
        </span>
      )}
      <div
        className="relative w-full overflow-hidden rounded-xl"
        style={{
          aspectRatio: "5 / 7",
          background: `linear-gradient(180deg, ${ELEMENT_COLORS[unit.elementId] ?? "#334155"}55, rgba(8,12,30,0.95))`,
          border: `1.5px solid ${side === "foe" ? "#7f1d2d" : "#1f6b3a"}`,
          opacity: dead ? 0.35 : 1,
          filter: dead ? "grayscale(1)" : undefined,
        }}
      >
        {unit.artUrl ? (
          <img
            src={unit.artUrl}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ imageRendering: "pixelated" }}
          />
        ) : (
          <span
            aria-hidden="true"
            className="font-dot absolute inset-0 flex items-center justify-center text-[34px] text-white/70"
          >
            {unit.name.slice(0, 1)}
          </span>
        )}
        <span
          className="font-dot absolute right-1 top-1 rounded px-1.5 py-0.5 text-[10.5px] font-bold text-white"
          style={{ background: "rgba(0,0,0,0.65)" }}
        >
          {RARITY_LABEL[unit.rarity] ?? unit.rarity}
        </span>
        <span
          className="font-dot absolute inset-x-0 bottom-0 truncate px-1.5 py-1 text-center text-[12.5px] text-white"
          style={{ background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.85))", textShadow: "0 2px 0 rgba(0,0,0,0.8)" }}
        >
          {unit.name}
        </span>
        {dead && (
          <span className="font-dot absolute inset-0 flex items-center justify-center text-[17px] text-white"
            style={{ textShadow: "0 3px 0 rgba(0,0,0,0.85)" }}
          >
            たおれた
          </span>
        )}
      </div>
      <div className="mt-1.5">
        <div
          className="h-[10px] w-full overflow-hidden rounded-full"
          style={{ background: "rgba(0,0,0,0.65)", border: "1px solid rgba(255,255,255,0.25)" }}
          role="img"
          aria-label={`${unit.name}のHP ${unit.hp} / ${unit.maxHp}`}
        >
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${hpPct}%`,
              background:
                hpPct > 50
                  ? "linear-gradient(90deg,#22c55e,#8df5a8)"
                  : hpPct > 25
                    ? "linear-gradient(90deg,#f59e0b,#ffd76a)"
                    : "linear-gradient(90deg,#dc2626,#ff8a8a)",
            }}
          />
        </div>
        <p className="font-dot mt-0.5 text-center text-[12px] text-[#4a3a14]">
          HP {unit.hp} / {unit.maxHp}
        </p>
        <p className="text-center">
          <ElementChip elementId={unit.elementId} />
          {unit.subElementId && (
            <>
              {" "}
              <ElementChip elementId={unit.subElementId} />
            </>
          )}
        </p>
      </div>
    </>
  );
  const className = `relative block w-full text-left ${targetable && !dead ? "tut-highlight rounded-2xl" : ""} ${chosen ? "rounded-2xl" : ""}`;
  const style = chosen
    ? { boxShadow: "0 0 0 3px #38bdf8, 0 0 22px rgba(56,189,248,0.8)" }
    : undefined;
  if (onTap) {
    return (
      <button
        type="button"
        onClick={onTap}
        disabled={dead}
        aria-label={
          targetable
            ? `${unit.name}を狙う（HP ${unit.hp}）`
            : `${unit.name}（HP ${unit.hp}）`
        }
        className={className}
        style={style}
      >
        {body}
      </button>
    );
  }
  return (
    <div className={className} style={style}>
      {body}
    </div>
  );
}

function BattleTutorial({
  cards,
  onFinish,
  onSkip,
}: {
  cards: Card[];
  onFinish: () => void;
  onSkip: () => void;
}) {
  // Deck pool: the player's own monster cards first, then
  // practice cards so there are always at least 3 choices.
  const pool = useMemo<PracticeUnit[]>(() => {
    const own = cards
      .filter((c) => c.classId !== "item")
      .slice(0, 12)
      .map(unitFromCard);
    const seen = new Set(own.map((u) => u.name));
    return [...own, ...PRACTICE_POOL.filter((u) => !seen.has(u.name))];
  }, [cards]);

  const [phase, setPhase] = useState<"deck" | "intro" | "battle" | "victory">("deck");
  const [picked, setPicked] = useState<string[]>([]);
  const [allies, setAllies] = useState<PracticeUnit[]>([]);
  const [foes, setFoes] = useState<PracticeUnit[]>([]);
  const [round, setRound] = useState(1);
  const [choices, setChoices] = useState<Record<string, Choice>>({});
  const [currentKey, setCurrentKey] = useState<string | null>(null);
  const [pendingSkill, setPendingSkill] = useState<0 | 1 | null>(null);
  const [cooldowns, setCooldowns] = useState<Record<string, number>>({});
  const [resolving, setResolving] = useState<string | null>(null);
  const [log, setLog] = useState<string[]>([]);
  const [floats, setFloats] = useState<Record<string, string>>({});
  const foeRowRef = useRef<HTMLDivElement>(null);
  const allyRowRef = useRef<HTMLDivElement>(null);
  const moveRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);

  const pickedUnits = picked
    .map((k) => pool.find((u) => u.key === k))
    .filter((u): u is PracticeUnit => !!u);
  const splrCount = pickedUnits.filter((u) => u.rarity === "splr").length;
  const current = allies.find((u) => u.key === currentKey && u.hp > 0) ?? null;
  const livingAllies = allies.filter((u) => u.hp > 0);
  const allChosen =
    livingAllies.length > 0 && livingAllies.every((u) => choices[u.key]);

  const stepIndex =
    phase === "deck" ? 0 : phase === "intro" ? 1 : phase === "battle" ? 2 : 3;
  const titles = ["デッキを組もう", "バトル画面の見方", "練習バトル", "戦闘チュートリアル完了"];

  const guide = (() => {
    if (phase === "deck") {
      if (picked.length < 3)
        return `あと${3 - picked.length}枚選んでね。属性はバラバラが強いよ！`;
      return "3枚そろった！「このデッキで出撃」を押そう。";
    }
    if (phase === "intro")
      return "上が相手、下が自分。相手全員のHPを0にしたら勝ち！";
    if (phase === "victory")
      return "勝利！ 本番はアイテムや合体もあって、もっと熱いよ。";
    if (resolving) return resolving;
    if (allChosen)
      return "全員決まった！「攻撃開始」を押そう。";
    if (current && pendingSkill !== null) {
      const skill = current.skills[pendingSkill];
      if (skill.heal)
        return `「${skill.name}」は回復。味方をタップ！`;
      if (skill.scope === "全")
        return `「${skill.name}」は全員に当たる。相手をタップ！`;
      return `狙う相手をタップ！ 弱点なら大ダメージだよ。`;
    }
    if (current) {
      const first = round === 1 && Object.keys(choices).length === 0;
      return first
        ? `「${current.name}」のわざを選ぼう。数字が威力だよ。`
        : `次は「${current.name}」のわざを選ぼう。`;
    }
    return "わざを選ぼう。";
  })();

  const togglePick = (unit: PracticeUnit) => {
    setPicked((prev) => {
      if (prev.includes(unit.key)) return prev.filter((k) => k !== unit.key);
      if (prev.length >= 3) return prev;
      if (unit.rarity === "splr" && splrCount >= 1) return prev;
      return [...prev, unit.key];
    });
  };

  const startPractice = () => {
    const deck = pickedUnits.map((u) => ({ ...u, hp: u.maxHp }));
    setAllies(deck);
    setFoes(PRACTICE_FOES.map((u) => ({ ...u, hp: u.maxHp })));
    setRound(1);
    setChoices({});
    setCooldowns({});
    setLog([]);
    setFloats({});
    setPendingSkill(null);
    setCurrentKey(deck[0]?.key ?? null);
    setPhase("intro");
  };

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    window.setTimeout(
      () => ref.current?.scrollIntoView({ behavior: "smooth", block: "center" }),
      60,
    );
  };

  const chooseSkill = (index: 0 | 1) => {
    if (!current || resolving) return;
    setPendingSkill(index);
    const skill = current.skills[index];
    scrollTo(skill.heal ? allyRowRef : foeRowRef);
  };

  const chooseTarget = (target: PracticeUnit) => {
    if (!current || pendingSkill === null || resolving) return;
    const next = {
      ...choices,
      [current.key]: { skillIndex: pendingSkill, targetKey: target.key },
    };
    setChoices(next);
    setPendingSkill(null);
    const nextAlly = livingAllies.find((u) => !next[u.key]);
    setCurrentKey(nextAlly?.key ?? null);
    if (nextAlly) scrollTo(moveRef);
  };

  const chooseNothing = () => {
    if (!current || resolving) return;
    const next = {
      ...choices,
      [current.key]: { skillIndex: null, targetKey: null },
    };
    setChoices(next);
    setPendingSkill(null);
    const nextAlly = livingAllies.find((u) => !next[u.key]);
    setCurrentKey(nextAlly?.key ?? null);
    if (nextAlly) scrollTo(moveRef);
  };

  const redoChoices = () => {
    if (resolving) return;
    setChoices({});
    setPendingSkill(null);
    setCurrentKey(livingAllies[0]?.key ?? null);
    scrollTo(moveRef);
  };

  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  const damageFor = (
    attacker: PracticeUnit,
    skill: PracticeSkill,
    defender: PracticeUnit,
  ): { amount: number; note: string } => {
    const match = elementMultiplierVs(skill.element, defender);
    const stab = isFighterTypeMatch(skill.element, attacker)
      ? 1.2
      : 1;
    const amount = Math.max(
      1,
      Math.round(skill.power * (0.55 + attacker.atk / 60) * match * stab),
    );
    const note =
      match > 1 ? "弱点を突いた！" : match < 1 ? "いまひとつ…" : "";
    return { amount, note };
  };

  const resolveRound = async () => {
    if (busyRef.current || !allChosen) return;
    busyRef.current = true;
    let allyState = allies.map((u) => ({ ...u }));
    let foeState = foes.map((u) => ({ ...u }));
    const lines: string[] = [];
    const pushLog = (line: string) => {
      lines.push(line);
      setLog([...lines].slice(-4));
    };
    const showFloat = (key: string, text: string) =>
      setFloats((prev) => ({ ...prev, [key]: text }));

    // Speed order across both sides, like the real battle.
    const actors = [
      ...allyState.filter((u) => u.hp > 0).map((u) => ({ u, side: "ally" as const })),
      ...foeState.filter((u) => u.hp > 0).map((u) => ({ u, side: "foe" as const })),
    ].sort((a, b) => b.u.spd - a.u.spd);

    let announcedCounter = false;
    for (const { u: actor, side } of actors) {
      const live =
        side === "ally"
          ? allyState.find((x) => x.key === actor.key)
          : foeState.find((x) => x.key === actor.key);
      if (!live || live.hp <= 0) continue;
      if (foeState.every((f) => f.hp <= 0)) break;
      if (allyState.every((a) => a.hp <= 0)) break;

      if (side === "foe") {
        if (!announcedCounter) {
          announcedCounter = true;
          setResolving(
            "相手の番だよ。相手も毎ラウンド反撃してくるから、HPが減りすぎたら回復わざで立て直そう。",
          );
          await sleep(650);
        }
        const targets = allyState.filter((a) => a.hp > 0);
        const target = targets[Math.floor(Math.random() * targets.length)];
        if (!target) break;
        const skill = live.skills[0];
        const { amount } = damageFor(live, skill, target);
        target.hp = Math.max(0, target.hp - amount);
        setResolving(`${live.name}の「${skill.name}」！ ${target.name}に${amount}ダメージ。`);
        pushLog(`${live.name}の${skill.name} → ${target.name}に${amount}ダメージ`);
        showFloat(target.key, `-${amount}`);
        setAllies([...allyState]);
        await sleep(950);
        continue;
      }

      const choice = choices[live.key];
      if (!choice || choice.skillIndex === null) {
        setResolving(`${live.name}は様子を見ている。`);
        pushLog(`${live.name}は何もしなかった`);
        await sleep(600);
        continue;
      }
      const skill = live.skills[choice.skillIndex];
      if (skill.ct > 0) {
        setCooldowns((prev) => ({
          ...prev,
          [`${live.key}-${choice.skillIndex}`]: round + skill.ct,
        }));
      }
      if (skill.heal) {
        const targets =
          skill.scope === "全"
            ? allyState.filter((a) => a.hp > 0)
            : allyState.filter((a) => a.key === choice.targetKey && a.hp > 0);
        const healed = targets.length
          ? targets
          : allyState.filter((a) => a.hp > 0).slice(0, 1);
        for (const t of healed) {
          const amount = Math.min(skill.power, t.maxHp - t.hp);
          t.hp += amount;
          showFloat(t.key, `+${amount}`);
        }
        setResolving(
          `${live.name}の「${skill.name}」！ ${healed.map((t) => t.name).join("・")}のHPが回復したよ。`,
        );
        pushLog(`${live.name}の${skill.name} → 回復`);
        setAllies([...allyState]);
        await sleep(950);
        continue;
      }
      let targets =
        skill.scope === "全"
          ? foeState.filter((f) => f.hp > 0)
          : foeState.filter((f) => f.key === choice.targetKey && f.hp > 0);
      if (targets.length === 0) {
        // The aimed foe already fell: retarget a living one,
        // exactly like the real battle.
        targets = foeState.filter((f) => f.hp > 0).slice(0, 1);
        if (targets.length === 0) break;
        pushLog(`狙った相手は倒れていたので、${targets[0]?.name ?? ""}に狙い直した`);
      }
      const notes: string[] = [];
      for (const t of targets) {
        const { amount, note } = damageFor(live, skill, t);
        t.hp = Math.max(0, t.hp - amount);
        showFloat(t.key, `-${amount}`);
        if (note) notes.push(note);
        pushLog(
          `${live.name}の${skill.name} → ${t.name}に${amount}ダメージ${note ? `（${note}）` : ""}`,
        );
      }
      setResolving(
        `${live.name}の「${skill.name}」！ ${targets.map((t) => t.name).join("・")}にダメージ${notes[0] ? `。${notes[0]}` : "。"}`,
      );
      setFoes([...foeState]);
      await sleep(1000);
    }

    setFloats({});
    if (foeState.every((f) => f.hp <= 0)) {
      setResolving(null);
      setPhase("victory");
      busyRef.current = false;
      return;
    }
    if (allyState.every((a) => a.hp <= 0)) {
      // Practice foes are weak, but never let the tutorial
      // soft-lock: revive and keep teaching.
      allyState = allyState.map((u) => ({ ...u, hp: Math.ceil(u.maxHp / 2) }));
      setAllies(allyState);
      pushLog("味方が全滅しそうになったので、練習用に立て直したよ");
    }
    const nextRound = round + 1;
    setRound(nextRound);
    setChoices({});
    setPendingSkill(null);
    setCurrentKey(allyState.find((a) => a.hp > 0)?.key ?? null);
    setResolving(
      `ラウンド${nextRound}だよ。同じ流れで、わざを選んで狙いを決めよう。相手のHPバーが減っているのを確認してね。`,
    );
    busyRef.current = false;
    scrollTo(moveRef);
    window.setTimeout(() => setResolving(null), 2600);
  };

  const pending = current && pendingSkill !== null ? current.skills[pendingSkill] : null;

  return (
    <Shell
      title={titles[stepIndex] ?? ""}
      step={stepIndex}
      steps={titles.length}
      guide={guide}
      onSkip={onSkip}
      skipLabel="スキップ"
    >
      {phase === "deck" && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-dot text-[15px] text-[#3a2c08]">
              選択中 {picked.length} / 3
              {splrCount > 0 && (
                <span className="ml-2 text-[12.5px] text-[#ffd76a]">LR（SPLR）{splrCount} / 1</span>
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                const auto: string[] = [];
                let splr = 0;
                for (const u of pool) {
                  if (auto.length >= 3) break;
                  if (u.rarity === "splr" && splr >= 1) continue;
                  if (u.rarity === "splr") splr += 1;
                  auto.push(u.key);
                }
                setPicked(auto);
              }}
              aria-label="おすすめの3枚を自動で選ぶ"
              className="font-dot min-h-[42px] rounded-full px-4 text-[13px] text-[#4a3a14]"
              style={{ background: "rgba(255,253,244,0.94)", border: "1px solid #b98d2f" }}
            >
              おまかせで選ぶ
            </button>
          </div>
          {picked.length < 3 && (
            <div className="mt-2 flex justify-center">
              <TapArrow label={`あと${3 - picked.length}枚選ぶ`} />
            </div>
          )}
          <div className="mt-2 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
            {pool.map((unit) => {
              const order = picked.indexOf(unit.key);
              const blocked =
                order < 0 &&
                (picked.length >= 3 ||
                  (unit.rarity === "splr" && splrCount >= 1));
              return (
                <div key={unit.key} className={blocked ? "opacity-45" : ""}>
                  <UnitTile
                    unit={unit}
                    side="ally"
                    targetable={false}
                    chosen={order >= 0}
                    order={order >= 0 ? order + 1 : undefined}
                    onTap={() => togglePick(unit)}
                  />
                  <p className="mt-1 text-center text-[11px] leading-snug text-[#6b5a35]">
                    攻{unit.atk}・速{unit.spd}
                    <br />
                    {unit.skills.map((s) => `${s.name} ${s.power}`).join(" / ")}
                  </p>
                </div>
              );
            })}
          </div>
          {picked.length === 3 && (
            <div className="mx-auto mt-5 max-w-xl">
              <div className="flex justify-center">
                <TapArrow label="次はここ" />
              </div>
              <button
                type="button"
                onClick={startPractice}
                aria-label="選んだ3枚のデッキで出撃する"
                className="tut-highlight font-dot min-h-[56px] w-full rounded-2xl text-[18px] text-[#2a1c00]"
                style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)" }}
              >
                このデッキで出撃！
              </button>
            </div>
          )}
        </div>
      )}

      {(phase === "intro" || phase === "battle") && (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="font-dot text-[15px] text-[#3a2c08]">
              ラウンド {round}
            </p>
            <p className="text-[12.5px] text-[#6b5a35]">
              相手全員のHPを0にしたら勝ち
            </p>
          </div>
          <p className="font-dot mb-1.5 text-[13px] text-[#ff9d9d]">相手のチーム</p>
          <div ref={foeRowRef} className="grid grid-cols-3 gap-2.5 sm:gap-4">
            {foes.map((foe) => (
              <UnitTile
                key={foe.key}
                unit={foe}
                side="foe"
                targetable={!!pending && !pending.heal && !resolving}
                chosen={false}
                floatText={floats[foe.key]}
                onTap={
                  pending && !pending.heal
                    ? () => chooseTarget(foe)
                    : undefined
                }
              />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="my-3 flex items-center gap-3 text-[#5f6f96]"
          >
            <span className="h-px flex-1" style={{ background: "#b98d2f" }} />
            <span className="font-dot text-[12px] tracking-[0.3em]">VS</span>
            <span className="h-px flex-1" style={{ background: "#b98d2f" }} />
          </div>
          <p className="font-dot mb-1.5 text-[13px] text-[#8df5a8]">自分のチーム</p>
          <div ref={allyRowRef} className="grid grid-cols-3 gap-2.5 sm:gap-4">
            {allies.map((ally) => (
              <UnitTile
                key={ally.key}
                unit={ally}
                side="ally"
                targetable={!!pending?.heal && !resolving}
                chosen={currentKey === ally.key && !resolving && phase === "battle"}
                floatText={floats[ally.key]}
                onTap={pending?.heal ? () => chooseTarget(ally) : undefined}
              />
            ))}
          </div>

          {phase === "intro" && (
            <div className="mx-auto mt-5 max-w-xl">
              <div className="rounded-2xl px-4 py-3.5" style={panelStyle}>
                <ul className="flex flex-col gap-1.5 text-[14px] leading-relaxed text-[#4a3a14]">
                  <li>・カードの下のバーと数字がHP。0で倒れるよ</li>
                  <li>・味方3人分のわざと狙いを先に全部選ぶよ</li>
                  <li>・「攻撃開始」で、すばやさの高い順に行動するよ</li>
                  <li>・相手も反撃してくる。ラウンドを繰り返して全員倒そう</li>
                </ul>
              </div>
              <div className="mt-4 flex justify-center">
                <TapArrow label="準備OKならここ" />
              </div>
              <button
                type="button"
                onClick={() => {
                  setPhase("battle");
                  scrollTo(moveRef);
                }}
                aria-label="わざ選択をはじめる"
                className="tut-highlight font-dot min-h-[56px] w-full rounded-2xl text-[18px] text-[#2a1c00]"
                style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)" }}
              >
                わかった、わざを選ぶ！
              </button>
            </div>
          )}

          {phase === "battle" && (
            <div ref={moveRef} className="mt-4">
              {log.length > 0 && (
                <div
                  className="mb-3 rounded-xl px-3.5 py-2.5"
                  style={{ background: "rgba(255,253,244,0.94)", border: "2px solid #b98d2f" }}
                  aria-live="polite"
                >
                  {log.map((line, i) => (
                    <p key={i} className="text-[13px] leading-relaxed text-[#4a3a14]">
                      {line}
                    </p>
                  ))}
                </div>
              )}

              {!resolving && current && pendingSkill === null && (
                <div>
                  <p className="font-dot text-center text-[15px] text-[#3a2c08]">
                    「{current.name}」のわざを選ぼう
                  </p>
                  <div className="mt-1 flex justify-center">
                    <TapArrow label="わざをタップ" />
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {current.skills.map((skill, i) => {
                      const readyAt = cooldowns[`${current.key}-${i}`] ?? 0;
                      const onCt = readyAt > round;
                      const color = ELEMENT_COLORS[skill.element] ?? "#94a3b8";
                      return (
                        <button
                          key={skill.name + i}
                          type="button"
                          disabled={onCt}
                          onClick={() => chooseSkill(i as 0 | 1)}
                          aria-label={`わざ「${skill.name}」を選ぶ。${skill.heal ? "回復" : "威力"}${skill.power}、${ELEMENT_NAMES[skill.element] ?? skill.element}属性、${skill.range ?? ""}${skill.scope}${onCt ? `、あと${readyAt - round}ターン使えない` : ""}`}
                          className={`rounded-2xl px-4 py-3 text-left disabled:opacity-45 ${onCt ? "" : "tut-highlight"}`}
                          style={{
                            background: `linear-gradient(135deg, ${color}33, rgba(255,253,244,0.97) 65%)`,
                            border: `2.5px solid ${color}`,
                          }}
                        >
                          <span className="flex items-baseline justify-between gap-2">
                            <span className="font-dot min-w-0 truncate text-[17px] text-[#3a2c08]">
                              {skill.name}
                            </span>
                            <span
                              className="font-dot shrink-0 text-[22px] font-bold"
                              style={{
                                color: skill.heal ? "#a3e635" : "#fb923c",
                                textShadow: "0 2px 0 rgba(0,0,0,0.7)",
                              }}
                            >
                              {skill.power}
                            </span>
                          </span>
                          <span className="mt-1 flex flex-wrap items-center gap-1.5 text-[12px] text-[#4a3a14]">
                            <ElementChip elementId={skill.element} />
                            <span className="font-dot rounded px-1.5 py-0.5" style={{ background: "rgba(0,0,0,0.5)" }}>
                              {skill.heal ? `回復・${skill.scope}` : `${skill.range}・${skill.scope}`}
                            </span>
                            {skill.ct > 0 && (
                              <span className="font-dot rounded px-1.5 py-0.5 text-[#ffd76a]" style={{ background: "rgba(0,0,0,0.5)" }}>
                                CT{skill.ct}
                              </span>
                            )}
                            {onCt && (
                              <span className="text-[#ffb4b4]">
                                あと{readyAt - round}ターン使えない
                              </span>
                            )}
                          </span>
                          <span className="mt-1 block text-[12px] text-[#6b5a35]">
                            {skill.heal
                              ? skill.scope === "全"
                                ? "味方全員のHPを回復する"
                                : "味方1体のHPを回復する"
                              : skill.scope === "全"
                                ? "相手全員にダメージ"
                                : "相手1体にダメージ"}
                            {skill.ct > 0 && !onCt
                              ? `／使うと${skill.ct}ターン休む`
                              : ""}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={chooseNothing}
                    aria-label={`${current.name}は何もしない`}
                    className="font-dot mt-2.5 min-h-[44px] w-full rounded-xl text-[13.5px] text-[#6b5a35]"
                    style={{ background: "rgba(255,253,244,0.92)", border: "1px solid #b98d2f" }}
                  >
                    何もしない（本番にもあるよ）
                  </button>
                </div>
              )}

              {!resolving && current && pending && (
                <div className="text-center">
                  <p className="font-dot text-[15.5px] text-[#3a2c08]">
                    「{pending.name}」の狙いをタップしてね
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPendingSkill(null);
                      scrollTo(moveRef);
                    }}
                    aria-label="わざ選択にもどる"
                    className="font-dot mt-2.5 min-h-[46px] rounded-xl px-6 text-[14px] text-[#4a3a14]"
                    style={{ background: "rgba(255,253,244,0.94)", border: "1px solid #b98d2f" }}
                  >
                    わざを選び直す
                  </button>
                </div>
              )}

              {!resolving && allChosen && (
                <div className="mx-auto max-w-xl">
                  <div className="rounded-2xl px-4 py-3" style={panelStyle}>
                    {livingAllies.map((ally) => {
                      const choice = choices[ally.key];
                      const skill =
                        choice?.skillIndex !== null && choice?.skillIndex !== undefined
                          ? ally.skills[choice.skillIndex]
                          : null;
                      const target = [...foes, ...allies].find(
                        (u) => u.key === choice?.targetKey,
                      );
                      return (
                        <p key={ally.key} className="text-[14px] leading-relaxed text-[#4a3a14]">
                          {ally.name} →{" "}
                          {skill
                            ? `${skill.name}${target ? `（${target.name}）` : ""}`
                            : "何もしない"}
                        </p>
                      );
                    })}
                  </div>
                  <div className="mt-4 flex justify-center">
                    <TapArrow label="準備OK！" />
                  </div>
                  <button
                    type="button"
                    onClick={() => void resolveRound()}
                    aria-label="攻撃開始。選んだわざをすばやさ順に実行する"
                    className="tut-highlight font-dot min-h-[58px] w-full rounded-2xl text-[20px] text-[#2a1c00]"
                    style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)" }}
                  >
                    攻撃開始！
                  </button>
                  <button
                    type="button"
                    onClick={redoChoices}
                    aria-label="わざ選択を最初からやり直す"
                    className="font-dot mt-2.5 min-h-[46px] w-full rounded-xl text-[14px] text-[#4a3a14]"
                    style={{ background: "rgba(255,253,244,0.94)", border: "1px solid #b98d2f" }}
                  >
                    選び直す
                  </button>
                </div>
              )}

              {resolving && (
                <p
                  className="font-dot py-2 text-center text-[16px] text-[#3a2c08]"
                  role="status"
                  aria-live="polite"
                  style={{ textShadow: "0 0 14px rgba(56,189,248,0.7)" }}
                >
                  {resolving}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {phase === "victory" && (
        <div className="mx-auto max-w-xl">
          <p
            className="font-dot text-center text-[34px] text-[#ffd76a]"
            style={{ textShadow: "0 4px 0 rgba(0,0,0,0.6), 0 0 26px rgba(255,215,106,0.8)" }}
          >
            勝利！
          </p>
          <div className="mt-4 rounded-2xl px-4 py-4" style={panelStyle}>
            <h3 className="font-dot text-[18px] text-[#3a2c08]">覚えたこと</h3>
            <ul className="mt-2.5 flex flex-col gap-2 text-[14.5px] leading-relaxed text-[#4a3a14]">
              <li>・デッキは3枚。LR（SPLR）は1枚まで、属性を散らすと弱点を突きやすい</li>
              <li>・全員分のわざと狙いを選んでから「攻撃開始」</li>
              <li>・行動はすばやさ順。相手も毎ラウンド反撃してくる</li>
              <li>・回復わざは味方を狙う。「全」は全員が対象</li>
              <li>・相手全員のHPを0にしたら勝ち、自分の全員が0になったら負け</li>
              <li>・本番ではアイテム・アビリティ・メガ進化／合体・状態異常・場の効果も加わるよ</li>
            </ul>
          </div>
          <div className="mt-4 flex flex-col gap-2.5">
            <div className="flex justify-center">
              <TapArrow label="本番へ！" />
            </div>
            <button
              type="button"
              onClick={onFinish}
              aria-label="戦闘チュートリアルを終えてゲームにもどる"
              className="tut-highlight font-dot min-h-[56px] w-full rounded-2xl text-[18px] text-[#2a1c00]"
              style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)" }}
            >
              ゲームにもどる
            </button>
            <button
              type="button"
              onClick={() => {
                setPhase("deck");
                setPicked([]);
                setAllies([]);
                setFoes([]);
                setChoices({});
                setLog([]);
              }}
              aria-label="戦闘チュートリアルをもう一度やる"
              className="font-dot min-h-[52px] w-full rounded-xl text-[15px] text-[#4a3a14]"
              style={{ background: "rgba(255,253,244,0.94)", border: "1px solid #b98d2f" }}
            >
              もう一度練習する
            </button>
          </div>
        </div>
      )}
    </Shell>
  );
}

// ---- Overlay entry point ---------------------------------

export function TutorialOverlay({
  kind,
  cards,
  playerName,
  onClose,
  onStart,
  onGoBattle,
}: {
  kind: TutorialKind;
  cards: Card[];
  playerName: string | null;
  summonEnergy?: number;
  onClose: () => void;
  onStart: (kind: TutorialKind) => void;
  onGoSummon?: () => void;
  onGoBattle?: () => void;
}) {
  if (kind === "summon") {
    return (
      <SummonTutorial
        playerName={playerName}
        onFinish={() => {
          markTutorial("summon", "done");
          onClose();
        }}
        onGoBattle={() => {
          markTutorial("summon", "done");
          onStart("battle");
        }}
        onSkip={() => {
          markTutorial("summon", "skipped");
          onClose();
        }}
      />
    );
  }
  return (
    <BattleTutorial
      cards={cards}
      onFinish={() => {
        markTutorial("battle", "done");
        if (onGoBattle) onGoBattle();
        else onClose();
      }}
      onSkip={() => {
        markTutorial("battle", "skipped");
        onClose();
      }}
    />
  );
}
