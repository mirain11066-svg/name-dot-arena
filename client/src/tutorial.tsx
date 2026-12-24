// チュートリアル一新 (nda-tutorial-renew-v1, 2026-12-20):
// 最初は必ずガチャから確定。モンスターガチャと
// アイテムガチャの両方を実際に回し、その後バトルへ。
// バトルは最初に手に入れたモンスター1枚・アイテム1枚が
// 確定枠、残りはレンタル。バトル内でアイテムも使う。
// 実際の画面にガイドを重ね、光る対象だけ操作できる。

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import guideSprite from "./assets/churia-guide-v3.webp"; // nda-tutorial-churia-v3: 案内役チュリア（壺ではなくカード）
import { playTypeBlip } from "./audio";
import type { Card } from "./game";

export type TutorialKind = "summon" | "battle";
type TutorialMark = "done" | "skipped";
type TutorialState = {
  welcomed?: boolean;
  summon?: TutorialMark;
  battle?: TutorialMark;
};

// 旧チュートリアルの記録 (nda-tutorial-v1) は使わない。
const STORAGE_KEY = "nda-tutorial-v5"; // nda-tutorial-renew-v1: 一新版を全員に1回出す

// nda-tutorial-pc-v1 (2026-12-22): パソコン版向けチュートリアル。
// デスクトップ（横幅768px以上＋マウス等の細かいポインタ＋
// ホバー可）の時だけクリック/キー操作の案内にする。スマホ
// （タッチ・細幅）では従来文言のままで、PC向け案内は出さない。
export function isDesktopTutorial(): boolean {
  try {
    return window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)").matches;
  } catch { return false; }
}
function pcifyTutorialText(text: string, stepId?: string): string {
  if (!isDesktopTutorial()) return text;
  let out = text
    .replaceAll("タップしてね", "クリックしてね")
    .replaceAll("タップで", "クリックで")
    .replaceAll("タップ", "クリック")
    .replace("書けたらチケットを上の段へ入れて。タップでもドラッグでもいいのよ♡", "チケットをクリックすれば上の段へ入るよ。ドラッグでも入れられるよ。")
    .replace("今度は下の段へ入れるのよ。間違えても取り出せるから安心して♡", "チケットをクリックすれば下の段へ入るよ。ドラッグでも入れられるよ。")
    .replace("ほしい方を選んで。", "ほしい方をクリックするか、数字キーで選んでね。Escでやめられるよ。");
  if (stepId === "monster-name" || stepId === "item-name")
    out += "キーボードで打って、Enterで決定できるよ。";
  if (stepId === "monster-dial" || stepId === "item-dial")
    out += "ダイヤルはマウスで円を描くか、クリック連打でも回せるよ。";
  return out;
}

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

// nda-tutorial-skip-v1: いつでもスキップできる。完了扱いにして
// 次回は出さない。
export function skipTutorial() {
  saveTutorialState({ welcomed: true, summon: "skipped", battle: "skipped" });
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

// nda-tutorial-light-v1: getComputedStyleは毎tick呼ぶと重い
// (スタイル再計算)。display:noneはrectが0になるので不要。
function visible(el: Element | null): el is HTMLElement {
  if (!(el instanceof HTMLElement)) return false;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0;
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
  // nda-tutorial-light-v1: 全件集めず、1つ見つけたら終わり。
  for (const sel of selectors) {
    const els = document.querySelectorAll(sel);
    for (const el of els) if (visible(el)) return true;
  }
  return false;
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

function sameRect(a: Rect | null, b: Rect | null): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return (
    Math.abs(a.left - b.left) < 1 &&
    Math.abs(a.top - b.top) < 1 &&
    Math.abs(a.right - b.right) < 1 &&
    Math.abs(a.bottom - b.bottom) < 1
  );
}

// ---- Steps ------------------------------------------------

type Step = {
  id: string;
  title: string;
  text: () => string;
  // Guide target(s): only these elements stay operable.
  targets: () => HTMLElement[];
  // 操作できる範囲と、光らせる範囲を分けたい段用。
  ringTargets?: () => HTMLElement[];
  // このセレクタの要素を実際に押したら次へ進む段用。
  advanceOnClickSelector?: string;
  // Auto-advance when the actual screen reaches this state.
  doneWhen?: () => boolean;
  // Manual advance button label (typing / reading steps).
  manual?: string;
  // nda-tutorial-thorough-v1: 最後の一文まで読むまで対象を
  // 操作できない。読み飛ばし防止。
  gateRead?: boolean;
  manualReady?: () => boolean;
  // nda-tutorial-item-guide-v1: 失敗（取り出し・候補やめる等）で
  // 前の段へ戻って再案内する。スキップ不可でも詰まらない。
  backWhen?: () => boolean;
  backTo?: string;
  // 目的地を別枠で光らせる（チケットだけ光ると入れる先が
  // 暗くて分からない、がアイテム誘導の失敗原因だった）。
  extraRing?: () => HTMLElement[];
  extraLabel?: string;
  // nda-tutorial-battle-fast-v1: バトル説明のセクション名。
  // セクションごとに説明を飛ばせる（全体スキップは不可）。
  section?: string;
  // nda-tutorial-attack-free-v1: 吹き出し・黄色枠・黒い覆いを
  // 完全に出さず自由に操作させる段（アイテムチャンスで再表示）。
  hidden?: boolean;
};

// 投入済みの段（機体のダイヤルがready表示）で判定する。
const insertedMonster = () =>
  exists([".gacha-dial-hotspot--monster.gacha-tier-dial--ready"]);
const ticketBack = () =>
  exists(["#platinum-ticket"]) &&
  !exists([".gacha-dial-closeup", ".nda-feed", ".gacha-wait", ".summon-reveal"]) &&
  !exists(['button[aria-label$="をガチャする"]']);
const itemDropzone = () => findAll(['[aria-label="アイテムガチャ（下の段）"]']);
const monsterDropzone = () =>
  findAll(['[aria-label="モンスターガチャ（上の段）"]']);

// nda-tutorial-slot-lock-v1: チュートリアル中は入れる段を
// 段ごとに固定する。モンスター段では上の段だけ、アイテム
// 段では下の段だけ。間違った段へドラッグしても反応せず、
// 入れられない（App側の投入判定がこの値を見る）。
export type TutorialSlotLock = "monster" | "item" | null;
export function tutorialSlotLock(): TutorialSlotLock {
  const v = (window as unknown as { __ndaTutorialSlot?: unknown })
    .__ndaTutorialSlot;
  return v === "monster" || v === "item" ? v : null;
}
function setTutorialSlotLock(v: TutorialSlotLock) {
  (window as unknown as { __ndaTutorialSlot?: TutorialSlotLock })
    .__ndaTutorialSlot = v;
}
// nda-surume-usability-v1: App側が「今は名前段かチケット段か」を
// 知るための現在段ID。名前欄クリックで投入してよいのは
// チケット段だけ（名前段では入力のため）。
export function tutorialStepId(): string | null {
  const v = (window as unknown as { __ndaTutorialStep?: unknown })
    .__ndaTutorialStep;
  return typeof v === "string" ? v : null;
}
function setTutorialStepId(v: string | null) {
  (window as unknown as { __ndaTutorialStep?: string | null })
    .__ndaTutorialStep = v;
}

// nda-tutorial-thorough-v1: 初めての人が迷わないよう、
// 各段で「何をするか・どこを押すか・何が起きるか」を
// 1文ずつ丁寧に案内する。
const summonSteps: Step[] = [
  {
    id: "monster-name",
    title: "モンスターの名前を入れよう",
    text: () =>
      "これはネームドガチャよ♡　好きなモンスターの名前を書いてちょうだい。同じ名前なら、いつでも同じ子が出てくるの。チケットは毎日100枚もらえるわ。",
    targets: () => findAll(["#summon-name", ".platinum-ticket-confirm"]),
    manual: "入れた！",
    manualReady: () =>
      ((document.getElementById("summon-name") as HTMLInputElement | null)?.value ?? "").trim().length > 0,
  },
  {
    id: "monster-ticket",
    title: "上の段へ入れよう",
    text: () =>
      "書けたらチケットを上の段へ入れて。タップでもドラッグでもいいのよ♡",
    targets: () => findAll(["#platinum-ticket"]),
    gateRead: true,
    extraRing: monsterDropzone,
    extraLabel: "ここ！ 上の段",
    doneWhen: () =>
      exists([".gacha-dial-closeup", ".nda-feed", ".gacha-status", ".gacha-wait", ".summon-reveal"]) ||
      exists(['button[aria-label$="をガチャする"]']),
  },
  {
    id: "monster-dial",
    title: "回せ！",
    text: () =>
      exists(['button[aria-label$="をガチャする"]'])
        ? "あら、同名さんが2人いるわね。会いたい方を選んでちょうだい♡"
        : "ダイヤルを時計回りにぐるっと回して。気持ちを込めるのよ♡",
    targets: () =>
      findAll([".gacha-dial-big", 'button[aria-label$="をガチャする"]', ".gacha-wait"]),
    gateRead: true,
    backWhen: ticketBack,
    backTo: "monster-ticket",
    doneWhen: () => exists([".summon-reveal", ".gacha-status", ".gacha-wait"]),
  },
  {
    id: "monster-wait",
    title: "ガチャ中…",
    text: () =>
      "生まれてるわ……どんな子になるかしら、ドキドキするわね♡",
    targets: () => findAll([".gacha-wait"]),
    doneWhen: () => exists([".summon-reveal"]),
  },
  {
    id: "monster-reveal",
    title: "モンスター入手！",
    text: () =>
      "まあ、はじめてのカードね♡　レアリティはNからLRまで6段階。LRはめったに会えないレアな子よ。",
    targets: () => findAll([".summon-reveal-cardcol"]),
    manual: "次へ",
  },
  {
    id: "card-detail",
    title: "カードの見方",
    text: () =>
      "この子にはアビリティと、わざが2つあるの。Aはこうげき、Bはぼうぎょ、Sはすばやさよ。黄緑の星がアビリティの印ね♡",
    targets: () => findAll([".summon-reveal-cardcol"]),
    manual: "わかった！",
  },
  {
    // nda-tutorial-again-first-v1: アイテムの前に、まず
    // 「もう一度ガチャを押してね」を先に出す。
    // nda-tutorial-item-guide-v1: アイテム誘導は特に丁寧に。
    // 下の段であること・間違えても取り出せることを先に言う。
    id: "monster-again",
    title: "次はアイテムを引こう",
    text: () =>
      "次はアイテムよ。アイテムも名前から生まれるの。「もう一度ガチャ」を押してちょうだい♡",
    targets: () => findAll(['button[aria-label="もう一度ガチャする"]']),
    gateRead: true,
    doneWhen: () => exists(["#summon-name"]),
  },
  {
    id: "item-name",
    title: "アイテムの名前を入れよう",
    text: () =>
      "アイテムの効果は名前の通りよ。「回復ポーション」は回復、「毒薬」は毒。好きな名前を書いてみて♡",
    // nda-surume-deep-v1: アイテム名段だけ決定ボタンが対象外で
    // 押せず詰まっていた。モンスター名段と同じく対象に入れる。
    targets: () => findAll(["#summon-name", ".platinum-ticket-confirm"]),
    extraRing: itemDropzone,
    extraLabel: "下の段がアイテム",
    manual: "入れた！",
    manualReady: () =>
      ((document.getElementById("summon-name") as HTMLInputElement | null)?.value ?? "").trim().length > 0,
  },
  {
    id: "item-ticket",
    title: "下の段へ入れよう",
    text: () =>
      "今度は下の段へ入れるのよ。間違えても取り出せるから安心して♡",
    targets: () => findAll(["#platinum-ticket"]),
    gateRead: true,
    extraRing: itemDropzone,
    extraLabel: "ここ！ 下の段",
    doneWhen: () =>
      exists([".gacha-dial-closeup", ".nda-feed", ".gacha-status", ".gacha-wait", ".summon-reveal"]) ||
      exists(['button[aria-label$="をガチャする"]']),
  },
  {
    id: "item-dial",
    title: "回せ！",
    text: () =>
      insertedMonster()
        ? "あら、上の段に入っちゃったわね。「取り出す」を押してちょうだい。"
        : exists(['button[aria-label$="をガチャする"]'])
          ? "あら、同名さんが2人いるわね。会いたい方を選んでちょうだい♡"
          : "ダイヤルを時計回りにぐるっと回して。気持ちを込めるのよ♡",
    targets: () =>
      insertedMonster()
        ? findAll([".gacha-dial-closeup-back"])
        : findAll([".gacha-dial-big", 'button[aria-label$="をガチャする"]', ".gacha-wait"]),
    gateRead: true,
    backWhen: ticketBack,
    backTo: "item-ticket",
    doneWhen: () =>
      !insertedMonster() &&
      exists([".summon-reveal", ".gacha-status", ".gacha-wait"]),
  },
  {
    id: "item-wait",
    title: "ガチャ中…",
    text: () =>
      "生まれてるわ……名前通りの効果になるかしら♡",
    targets: () => findAll([".gacha-wait"]),
    doneWhen: () => exists([".summon-reveal"]),
  },
  {
    id: "item-reveal",
    title: "アイテム入手！",
    text: () =>
      "アイテムもゲットね♡　効果は名前通りになってるかしら。",
    targets: () => findAll([".summon-reveal-cardcol"]),
    manual: "次へ",
  },
  {
    // nda-tutorial-item-transform-v1: アイテムによる変身の案内。
    id: "item-transform",
    title: "変身するアイテムもあるよ",
    text: () =>
      "変身するアイテムもあるのよ。アイテムは3枚まで持ち込めて、1試合に最大3枚まで使えるわ♡",
    targets: () => findAll([".summon-reveal-cardcol"]),
    manual: "バトルへ行こう",
  },
];

const battleSteps: Step[] = [
  {
    // nda-tutorial-nav-battle-v1: バトルへ勝手に飛ばさず、
    // 下部UI「バトル」→CPU対戦の実際の手順で押させる。
    id: "nav-battle",
    title: "下の「バトル」を押そう",
    text: () =>
      "さあ、引いた子たちで戦うわよ。下の「バトル」を押してちょうだい♡",
    targets: () =>
      findAll(['nav[aria-label="画面切り替え"] button[aria-label="バトル"]']),
    gateRead: true,
    doneWhen: () =>
      exists(['button[aria-label="CPU対戦を選ぶ"]', ".deck-select-screen", ".foe-row"]),
  },
  {
    id: "cpu",
    title: "CPU対戦を選ぼう",
    text: () =>
      "まずはCPU対戦からね。無理は禁物よ♡",
    targets: () => findAll(['button[aria-label="CPU対戦を選ぶ"]']),
    gateRead: true,
    doneWhen: () =>
      exists([".nda-cpu-diff-overlay", ".deck-select-screen", ".foe-row"]),
  },
  {
    id: "difficulty",
    title: "難易度を選ぼう",
    text: () =>
      "最初は「よわい」がおすすめ。慣れたら鬼つよにも挑んでみてね♡",
    targets: () => findAll([".nda-cpu-diff-btn"]),
    gateRead: true,
    doneWhen: () => exists([".deck-select-screen", ".foe-row"]),
  },
  {
    id: "party",
    title: "出撃チーム",
    text: () =>
      "デッキ編成よ。モンスター3枚、アイテム3枚まで持ち込めるの。誰を連れて行くかはマスター次第ね♡",
    // nda-surume-deep-v1: デッキが空だと開始できず、読むだけの
    // 段ではおまかせ編成も押せなくて詰まっていた。おまかせを
    // 対象に入れ、空の間はそこを光らせる。
    targets: () =>
      findAll([".deck-sortie-panel", 'button[aria-label="おまかせ編成でデッキを作る"]']),
    ringTargets: () => {
      const start = document.querySelector(".deck-start-btn") as HTMLButtonElement | null;
      if (start?.disabled) {
        const auto = findAll(['button[aria-label="おまかせ編成でデッキを作る"]']);
        if (auto.length) return auto;
      }
      return findAll([".deck-sortie-panel"]);
    },
    manual: "いいね！",
    manualReady: () => {
      const start = document.querySelector(".deck-start-btn") as HTMLButtonElement | null;
      return !!start && !start.disabled;
    },
  },
  {
    id: "start",
    title: "バトル開始！",
    text: () =>
      "さあマスター、バトル開始よ♡　アタシが見守ってるからね。",
    targets: () => findAll([".deck-start-btn:not(:disabled)"]),
    gateRead: true,
    // nda-surume-deep-v1: 開始ボタンが押せない状態なら前の段へ
    // 戻して、おまかせ編成からやり直せるようにする（詰み防止）。
    backWhen: () => {
      const b = document.querySelector(".deck-start-btn") as HTMLButtonElement | null;
      return !!b && b.disabled && exists([".deck-select-screen"]);
    },
    backTo: "party",
    doneWhen: () => exists([".foe-row", ".skill-grid"]),
  },
  {
    // nda-tutorial-lockon-v1: わざ選びの前に、赤い照準で
    // 狙う相手を実際にタップして決めさせる。
    id: "lockon",
    section: "ロックオン",
    title: "ロックオンしよう",
    text: () =>
      "赤い照準が狙いの印よ。倒したい相手をタップしてちょうだい。",
    targets: () =>
      findAll([
        'button[aria-label*="にロックオンする"]:not(:disabled)',
        ".command-deck",
        ".ally-row",
      ]),
    ringTargets: () => {
      const foes = findAll(['button[aria-label*="にロックオンする"]:not(:disabled)']);
      return foes.length ? foes : findAll([".command-deck", ".ally-row"]);
    },
    gateRead: true,
    advanceOnClickSelector: 'button[aria-label*="にロックオンする"]',
    doneWhen: () =>
      exists(['[aria-label="勝利"]', '[aria-label="敗北"]']) ||
      (exists([".foe-row"]) && !exists([".command-deck"])),
  },
  {
    id: "screen",
    section: "勝利条件",
    title: "バトル画面の見方",
    text: () =>
      "相手全員を倒せば勝ちよ。シンプルでしょ♡",
    targets: () => findAll([".foe-row", ".ally-row"]),
    manual: "わかった！",
  },
  {
    // nda-tutorial-battle-detail-v1: HPバー・ステータス・
    // アビリティ・属性相性を1文ずつ丁寧に案内する。
    id: "hpbar",
    section: "HPバー",
    title: "HPバーの見方",
    text: () =>
      "カードの下の緑がHPよ。0になると倒れちゃうから気をつけて。",
    targets: () => findAll([".foe-row", ".ally-row"]),
    manual: "わかった！",
  },
  {
    id: "status",
    section: "ステータス",
    title: "ステータスの見方",
    text: () =>
      "Aこうげき、Bぼうぎょ、Sすばやさ。速い子から動くの。赤い三角はアップ、青い三角はダウンよ。",
    targets: () => findAll([".ally-row", ".foe-row"]),
    manual: "わかった！",
  },
  {
    id: "ability-element",
    section: "アビリティ・属性",
    title: "アビリティと属性",
    text: () =>
      "黄緑の星がアビリティよ。わざの印は効き具合で、◎ほど大ダメージなの♡",
    targets: () => findAll([".ally-row", ".foe-row"]),
    manual: "わかった！",
  },
  {
    id: "skill",
    section: "わざ・威力・CT",
    title: "わざを選ぼう",
    text: () =>
      "オレンジ数字が威力よ。CTが付いたわざは、次に使えるまで待つの。さあ、攻撃してみてちょうだい♡",
    targets: () => {
      const grid = findAll([".skill-grid"]);
      // nda-tutorial-lockon-v1: わざ選びの途中でも、相手を
      // タップしてロックオンを移し替えられる。
      const foes = findAll(['button[aria-label*="にロックオンする"]:not(:disabled)']);
      if (grid.length) return [...grid, ...foes];
      // 回復先・アイテム先の選択中はコマンド欄全体が対象。
      return findAll([".command-deck", ".ally-row"]);
    },
    ringTargets: () => {
      const grid = findAll([".skill-grid"]);
      if (grid.length) return grid;
      return findAll([".command-deck", ".ally-row"]);
    },
    gateRead: true,
    doneWhen: () =>
      exists([".foe-row"]) && !exists([".skill-grid"]) && !exists([".command-deck .battle-skill-btn"]),
  },
  {
    id: "watch",
    hidden: true,
    section: "ラウンド",
    title: "ラウンド開始！",
    text: () =>
      "",
    targets: () => [],
    doneWhen: () =>
      exists([".skill-grid"]) ||
      exists(['[aria-label="勝利"]', '[aria-label="敗北"]']),
  },
  {
    id: "item",
    section: "アイテムチャンス",
    title: "アイテムを使おう",
    // nda-tutorial-item-chance-lines-v1: セリフは未來指定の
    // 1→2→アイテムへ誘導。それ以外は触れない。2ターン目
    // 確定とは言わない（通常は確率で来るものとして案内）。
    text: () =>
      "アイテムチャンスだ！毎ターン確率でアイテムチャンスが来るんだ。アイテムチャンスではアイテムを1枚だけ使うことができるよ、さっそく使ってみよう！",
    targets: () => {
      const items = findAll([
        'button[aria-label="アイテム"]:not(:disabled)',
        'button[aria-label^="アイテム「"][aria-label$="を大きく見て効果を確認する"]:not(:disabled)',
        'button[aria-label^="アイテム「"][aria-label$="を使用する"]:not(:disabled)',
        'button[aria-label="使用しないで戻る"]:not(:disabled)',
      ]);
      // アイテム使用後の対象選択だけ味方カードを許す。
      return items.length ? items : findAll([".ally-row"]);
    },
    gateRead: true,
    doneWhen: () => {
      const btn = document.querySelector('button[aria-label="アイテム"]') as HTMLButtonElement | null;
      return (!!btn && btn.disabled) || exists(['[aria-label="勝利"]', '[aria-label="敗北"]']);
    },
  },
  {
    id: "finish",
    title: "自由に戦ってみよう！",
    text: () =>
      "ここからは自由よ、マスター♡　ランクマッチや降臨にも挑んでみてね。……アタシはいつも見てるわ。",
    targets: () => findAll([".skill-grid"]),
    manual: "終わる",
  },
];

function initialStep(kind: TutorialKind): number {
  if (kind === "summon") return 0;
  if (exists([".skill-grid"])) return battleSteps.findIndex((s) => s.id === "lockon");
  if (exists([".foe-row"])) return battleSteps.findIndex((s) => s.id === "watch");
  if (exists([".deck-select-screen"])) return battleSteps.findIndex((s) => s.id === "party");
  if (exists(['button[aria-label="CPU対戦を選ぶ"]']))
    return battleSteps.findIndex((s) => s.id === "cpu");
  return 0;
}


// ---- Tutorial party: first cards fixed + rentals --------
// 最初に手に入れたモンスター1枚・アイテム1枚を確定枠にし、
// 残りの枠はレンタル（所持品には入らない負IDのカード）で埋める。
export async function buildTutorialParty(cards: Card[]): Promise<{
  rentals: Card[];
  cardIds: number[];
  itemIds: number[];
}> {
  // nda-iframe-boot-v2: generateは全カード定義約17MB。起動時に
  // 読むとiframe/iPhoneで黒画面のまま止まるため、チュートリアル
  // バトル開始時だけ後読みする。
  const { generateFromName } = await import("../../server/src/generate");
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

// nda-tutorial-sentence-v1: 説明は1文ずつ。
// nda-tutorial-auto-sentence-v1: 吹き出しをタップしなくても、
// 読み終わる間隔で自動で次の一文へ進む。
function splitSentences(text: string): string[] {
  const parts = text.match(/[^。！？…]+[。！？…]*/g) ?? [text];
  return parts.map((s) => s.trim()).filter(Boolean);
}

function GuideBubble({
  text,
  onAllShown,
  fast,
  fastForward,
  tapSignal,
}: {
  text: string;
  onAllShown?: (done: boolean) => void;
  // nda-tutorial-battle-fast-v1: バトルは速く、セクション
  // スキップで最後の一文まで一気に進む。
  fast?: boolean;
  fastForward?: boolean;
  // nda-tutorial-tap-advance-v1: 自動送りはやめた。画面の
  // どこをタップしても即次の一文へ（表示中は全文表示）。
  tapSignal?: number;
}) {
  const sentences = splitSentences(text);
  const [idx, setIdx] = useState(0);
  const [shown, setShown] = useState(0);
  const fullRef = useRef(false);
  const sentence = sentences[Math.min(idx, sentences.length - 1)] ?? "";
  const isLast = idx >= sentences.length - 1;
  const typing = shown < sentence.length;

  useEffect(() => {
    setIdx(0);
  }, [text]);

  useEffect(() => {
    if (fastForward) {
      setIdx(sentences.length - 1);
      setShown(sentences[sentences.length - 1]?.length ?? 0);
    }
  }, [fastForward]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    onAllShown?.(isLast && !typing);
  }, [isLast, typing]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(sentence.length);
      return;
    }
    setShown(0);
    fullRef.current = false;
    let n = 0;
    // nda-tutorial-light-v1: 1文字ごとの再描画＋音が重くて
    // 説明表示が遅く感じた。バトルは4文字ずつ進め、音も
    // 4文字に1回だけ。表示自体も速くなる。
    const stepChars = fast ? 4 : 1;
    const id = window.setInterval(() => {
      if (fullRef.current) { window.clearInterval(id); return; }
      n = Math.min(sentence.length, n + stepChars);
      setShown(n);
      const ch = sentence[n - 1];
      if (ch && ch !== " " && ch !== "　") playTypeBlip();
      if (n >= sentence.length) window.clearInterval(id);
    }, fast ? 16 : 28);
    return () => window.clearInterval(id);
  }, [sentence]);

  // nda-tutorial-tap-advance-v1: 自動では進まない。タップで
  // 即次へ。文字表示中なら、まず全文を出す。
  const tapRef = useRef(tapSignal ?? 0);
  useEffect(() => {
    if (tapSignal === undefined || tapSignal === tapRef.current) return;
    tapRef.current = tapSignal;
    if (typing) { fullRef.current = true; setShown(sentence.length); }
    else if (!isLast) setIdx((i) => i + 1);
  }, [tapSignal]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className="nda-guide-bubble"
      role="status"
      aria-live="polite"
      aria-label={sentence}
      style={{ width: "100%", textAlign: "left" }}
    >
      <span className="nda-guide-speaker font-dot">チュリア</span>
      <img src={guideSprite} alt="" aria-hidden="true" draggable={false} className="nda-guide-char" />
      <span className="font-dot nda-guide-text">
        {(() => { const t = sentence.slice(0, shown); const i = t.indexOf("ネームドガチャ"); return i < 0 ? t : <>{t.slice(0, i)}<span style={{ color: "#e11d48" }}>ネームドガチャ</span>{t.slice(i + 7)}</>; })()}
        {typing && <span aria-hidden="true" className="nda-guide-caret">▌</span>}
      </span>
      <span className="font-dot nda-guide-tap-next">{isDesktopTutorial() ? "クリックで次へ" : "タップで次へ"}</span>
    </div>
  );
}

export function TutorialWelcome({
  onStart,
  onSkip,
}: {
  onStart: (kind: TutorialKind) => void;
  onSkip?: () => void;
}) {
  const [readDone, setReadDone] = useState(false);
  const [tapSignal, setTapSignal] = useState(0);
  return (
    <div
      className="nda-guide-welcome"
      role="dialog"
      aria-modal="true"
      aria-label="チュートリアルの案内"
      onPointerDown={(e) => {
        if (!(e.target as HTMLElement).closest("button")) setTapSignal((n) => n + 1);
      }}
    >
      <div className="nda-guide-welcome-card">
        <GuideBubble
          text={isDesktopTutorial() ? "アタシはチュリア、カードの妖精よ♡　名前を入れてカードを作って、その子たちと戦うの。上の段はモンスター、下の段はアイテムよ。パソコンではクリックで進めて、名前はEnterで決定、Escで戻れるよ。" : "アタシはチュリア、カードの妖精よ♡　名前を入れてカードを作って、その子たちと戦うの。上の段はモンスター、下の段はアイテムよ。"}
          tapSignal={tapSignal}
          onAllShown={setReadDone}
        />
        <button
          type="button"
          className="font-dot nda-guide-main-btn"
          aria-label="ガチャチュートリアルをはじめる"
          onClick={() => onStart("summon")}
        >
          ガチャからはじめる
        </button>
        <button
          type="button"
          className="font-dot nda-guide-skip-fixed"
          aria-label="チュートリアルをスキップする"
          onClick={() => { skipTutorial(); onSkip?.(); }}
        >
          スキップ
        </button>
      </div>
    </div>
  );
}

function TutorialOverlayInner({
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
  const [extraRect, setExtraRect] = useState<Rect | null>(null);
  const [manualReady, setManualReady] = useState(false);
  const [readDone, setReadDone] = useState(false);
  const readDoneRef = useRef(false);
  const [sectionSkip, setSectionSkip] = useState(false);
  const [tapSignal, setTapSignal] = useState(0);
  const [hideBubble, setHideBubble] = useState(false);
  const stepStartRef = useRef(Date.now());
  const targetClickedRef = useRef(false);
  const step = steps[Math.min(stepIdx, steps.length - 1)];
  const stepRef = useRef(step);
  stepRef.current = step;
  const kindRef = useRef(kind);
  kindRef.current = kind;
  const guideRef = useRef<HTMLDivElement>(null);
  // nda-tutorial-light-v1: 操作可否判定用に対象をキャッシュ。
  const targetsRef = useRef<HTMLElement[]>([]);

  // kind切替（ガチャ→バトル）で先頭へ
  useEffect(() => {
    setStepIdx(initialStep(kind));
  }, [kind]);

  // nda-tutorial-slot-lock-v1: 今の段で入れられる段を固定。
  // モンスターの名前・チケット段は上の段だけ、アイテムの
  // 名前・チケット段は下の段だけ。それ以外の段・終了後は
  // 固定なし（通常のガチャに戻る）。
  useEffect(() => {
    if (kind !== "summon") {
      setTutorialSlotLock(null);
      return;
    }
    const id = steps[Math.min(stepIdx, steps.length - 1)]?.id ?? "";
    setTutorialSlotLock(
      id === "monster-name" || id === "monster-ticket"
        ? "monster"
        : id === "item-name" || id === "item-ticket"
          ? "item"
          : null,
    );
  }, [kind, stepIdx, steps]);
  useEffect(() => () => setTutorialSlotLock(null), []);
  useEffect(() => {
    setTutorialStepId(steps[Math.min(stepIdx, steps.length - 1)]?.id ?? null);
  }, [kind, stepIdx, steps]);
  useEffect(() => () => setTutorialStepId(null), []);
  // nda-surume-usability-v1: 名前確定ボタン/Enterで名前段を進める。
  useEffect(() => {
    const onConfirmed = () => {
      const s = stepRef.current;
      if (kindRef.current === "summon" && s.id.endsWith("-name")) {
        const v = (document.getElementById("summon-name") as HTMLInputElement | null)?.value ?? "";
        if (v.trim()) setStepIdx((i) => Math.min(i + 1, steps.length - 1));
      }
    };
    window.addEventListener("nda-name-confirmed", onConfirmed);
    return () => window.removeEventListener("nda-name-confirmed", onConfirmed);
  }, [steps.length]);

  useEffect(() => {
    readDoneRef.current = false;
    targetClickedRef.current = false;
    setReadDone(false);
    setSectionSkip(false);
    stepStartRef.current = Date.now();
  }, [kind, stepIdx]);

  // 対象の位置を追跡し、画面状態で自動で次へ進む
  useEffect(() => {
    let alive = true;
    const tick = () => {
      if (!alive) return;
      const s = stepRef.current;
      // nda-tutorial-hide-bubble-v1: ガチャ演出中（チケット
      // 投入・ダイヤル・生成中・カード登場）は吹き出しを
      // 出さない。うるさいから。演出が終わってから出す。
      // nda-tutorial-guide-exception-v1: ここは元々
      // 「const演出中 =」と空白なしで書かれていて、宣言で
      // なく未宣言変数への代入になり、strict modeで毎tick
      // ReferenceError→ガイド例外受け皿の「もう一度
      // はじめる」が無限に出ていた。変数名は英字にする。
      const inCinema =
        exists([".nda-feed", ".gacha-wait"]) ||
        /-(dial|wait)$/.test(s.id) ||
        (/-reveal$/.test(s.id) && Date.now() - stepStartRef.current < 1600);
      // nda-tutorial-start-noload-v1: 値が同じtickでは再描画
      // しない（スマホでガイドが重くなって落ちるのを防ぐ）。
      setHideBubble((prev) => (prev === inCinema ? prev : inCinema));
      if (/-(dial|wait)$/.test(s.id) && !readDoneRef.current) {
        readDoneRef.current = true;
        setReadDone(true);
      }
      // nda-tutorial-noskip-v1: ガチャをキャンセル・失敗で
      // 名前入力へ戻ったら、その段の最初へ戻す。スキップ
      // 不可でも詰まって進めなくならないように。
      // nda-tutorial-loop-fix-v1: チケット段では名前入力欄が
      // 画面に残っているため、それを「名前入力へ戻った」と
      // 誤判定して1段目へ戻し、1/13でループしていた。
      // 戻すのはダイヤル・生成待ちから戻ったときだけ。
      if (
        kind === "summon" &&
        /-(dial|wait)$/.test(s.id) &&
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
      // nda-tutorial-item-guide-v1: 目的地の枠は読んでいる
      // 間も見せる。失敗で戻る判定も読み待ちより先に行う。
      const nextExtra = s.extraRing ? unionRect(s.extraRing()) : null;
      setExtraRect((prev) => (sameRect(prev, nextExtra) ? prev : nextExtra));
      if (s.backWhen?.() && s.backTo) {
        const backIdx = steps.findIndex((x) => x.id === s.backTo);
        if (backIdx >= 0 && backIdx !== stepIdx) {
          setStepIdx(backIdx);
          return;
        }
      }
      // nda-surume-deep-v1: 説明を読んでいる間も「次に押す場所」
      // は光らせて見せる（押せるのは読み終わってから）。
      // するめ指摘「次に押す場所が直感で分かること」対応。
      // 以前は読み終わるまで枠が出ず、どこを押すか分からなかった。
      if (s.advanceOnClickSelector && targetClickedRef.current) {
        setStepIdx((i) => Math.min(i + 1, steps.length - 1));
        return;
      }
      if (s.doneWhen?.()) {
        setStepIdx((i) => Math.min(i + 1, steps.length - 1));
        return;
      }
      targetsRef.current = s.targets();
      const targets = s.ringTargets ? s.ringTargets() : targetsRef.current;
      const nextRect = unionRect(targets);
      setRect((prev) => (sameRect(prev, nextRect) ? prev : nextRect));
      const nextReady = s.manual ? (s.manualReady ? s.manualReady() : true) : false;
      setManualReady((prev) => (prev === nextReady ? prev : nextReady));
    };
    tick();
    const id = window.setInterval(() => {
      if (!document.hidden) tick();
    }, 200);
    // nda-tutorial-light-v1: scrollのたびに全検索しない。
    // 1フレームに1回までに間引く。
    let queued = false;
    const onScrollResize = () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(() => { queued = false; tick(); });
    };
    window.addEventListener("resize", onScrollResize);
    window.addEventListener("scroll", onScrollResize, true);
    return () => {
      alive = false;
      window.clearInterval(id);
      window.removeEventListener("resize", onScrollResize);
      window.removeEventListener("scroll", onScrollResize, true);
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

  // nda-tutorial-order-only-v1: チュートリアルの順序で今
  // 押すべきUI以外は、タップ・クリック・キー・ホイール
  // どれでも反応させない。読むだけの段（manual）では
  // ガイド以外すべて止める。名前入力の段だけ入力欄を通す。
  useEffect(() => {
    const canInteract = (t: HTMLElement | null): boolean => {
      if (!t) return false;
      if (guideRef.current?.contains(t)) return true;
      const s = stepRef.current;
      if (s.hidden || (s.id === "skill" && readDoneRef.current)) return true;
      if (s.gateRead && !readDoneRef.current) return false;
      // nda-surume-deep-v1: 出撃チーム段はおまかせ編成を押せる。
      if (s.manual && !s.id.endsWith("-name") && s.id !== "party") return false;
      const extra = s.extraRing ? s.extraRing() : [];
      return [...targetsRef.current, ...extra].some((el) => el === t || el.contains(t));
    };
    const block = (e: Event) => {
      const t = e.target as HTMLElement | null;
      // nda-tutorial-tap-advance-v1: 読み終わる前は、画面の
      // どこをタップしても次の一文へ。ボタンだけ除く。
      // nda-surume-deep-v1: 以前はボタンを押すと説明が進まず
      // 「説明クリックで進まない」状態だった。ガイド自身の
      // ボタン以外は、対象ボタンでもタップで次の一文へ進める。
      if (
        e.type === "pointerdown" &&
        !readDoneRef.current &&
        !(t && guideRef.current?.contains(t))
      ) {
        setTapSignal((n) => n + 1);
      }
      if (canInteract(t)) {
        const s = stepRef.current;
        if (
          e.type === "click" &&
          s.advanceOnClickSelector &&
          t?.closest(s.advanceOnClickSelector)
        ) {
          targetClickedRef.current = true;
        }
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      // nda-surume-deep-v1: 対象外を押しても無反応だと壊れて
      // 見える。吹き出しを小さく揺らして「こっちだよ」と返す。
      if (e.type === "pointerdown" && guideRef.current) {
        guideRef.current.classList.remove("nda-guide-panel--nudge");
        void guideRef.current.offsetWidth;
        guideRef.current.classList.add("nda-guide-panel--nudge");
      }
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && guideRef.current?.contains(t)) return;
      // nda-tutorial-item-guide-v1: 名前欄のEnterとチケットの
      // ↑/Enterは上の段（モンスター）投入になる。アイテム段
      // では止めて、下の段への誘導を失敗させない。↓は下の
      // 段投入なので通す。モンスター段では↓を止める。
      const sid = stepRef.current.id;
      if (
        kindRef.current === "summon" &&
        ((sid === "item-ticket" && (e.key === "Enter" || e.key === "ArrowUp")) ||
          (sid === "monster-ticket" && e.key === "ArrowDown"))
      ) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      block(e);
    };
    window.addEventListener("pointerdown", block, true);
    window.addEventListener("click", block, true);
    window.addEventListener("touchstart", block, { capture: true, passive: false });
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("wheel", block, { capture: true, passive: false });
    return () => {
      window.removeEventListener("pointerdown", block, true);
      window.removeEventListener("click", block, true);
      window.removeEventListener("touchstart", block, true);
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("wheel", block, true);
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

  // nda-tutorial-battle-fast-v1: セクション単位のスキップ。
  // 読むだけの段は次のセクションへ飛ぶ。操作段は説明だけ
  // 飛ばして、実際の操作はそのままやらせる（全体スキップ
  // 不可は維持）。
  const skipSection = () => {
    if (step.manual) {
      let i = stepIdx + 1;
      while (i < steps.length - 1 && steps[i]?.section === step.section) i += 1;
      setStepIdx(i);
    } else {
      setSectionSkip(true);
    }
  };

  // nda-tutorial-attack-free-v1: CT説明の最後「さあ、実際に
  // 攻撃してみよう！」を読み終わったら、吹き出しも誘導の
  // 黄色枠も黒い覆いも完全に消して自由に攻撃させる。
  // アイテムチャンスの段で吹き出しがまた出る。
  if (step.hidden || (step.id === "skill" && readDone)) {
    return (
      <div className="nda-guide-root" style={{ pointerEvents: "none" }}>
        <button
          type="button"
          className="font-dot nda-guide-skip-fixed"
          style={{ pointerEvents: "auto" }}
          aria-label="チュートリアルをスキップする"
          onClick={() => { skipTutorial(); onClose(); }}
        >
          スキップ
        </button>
      </div>
    );
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const panelAtTop = rect ? (rect.top + rect.bottom) / 2 > vh * 0.52 : false;

  return (
    <div className={`nda-guide-root${isDesktopTutorial() ? " nda-guide--pc" : ""}`} role="dialog" aria-modal="true" aria-label={`${kind === "summon" ? "ガチャ" : "戦闘"}チュートリアル${isDesktopTutorial() ? "（パソコン版）" : ""}`}>
      {/* 対象以外を全面ブロック（穴あき） */}
      {rect ? (
        <>
          <div className="nda-guide-block" style={{ left: 0, top: 0, width: vw, height: rect.top }} />
          <div className="nda-guide-block" style={{ left: 0, top: rect.bottom, width: vw, height: Math.max(0, vh - rect.bottom) }} />
          <div className="nda-guide-block" style={{ left: 0, top: rect.top, width: rect.left, height: rect.bottom - rect.top }} />
          <div className="nda-guide-block" style={{ left: rect.right, top: rect.top, width: Math.max(0, vw - rect.right), height: rect.bottom - rect.top }} />
          <div
            className={`nda-guide-ring${step.gateRead && !readDone ? " nda-guide-ring--reading" : ""}`}
            aria-hidden="true"
            style={{ left: rect.left, top: rect.top, width: rect.right - rect.left, height: rect.bottom - rect.top }}
          >
            <span className="nda-guide-arrow font-dot">{"▲"}</span>
          </div>
        </>
      ) : (
        <div className="nda-guide-block" style={{ left: 0, top: 0, width: vw, height: vh }} />
      )}

      {extraRect && step.extraLabel && (
        <div
          className="nda-guide-ring nda-guide-ring--dest"
          aria-hidden="true"
          style={{ left: extraRect.left, top: extraRect.top, width: extraRect.right - extraRect.left, height: extraRect.bottom - extraRect.top }}
        >
          <span className="nda-guide-dest-label font-dot">{step.extraLabel}</span>
        </div>
      )}

      <button
        type="button"
        className="font-dot nda-guide-skip-fixed"
        aria-label="チュートリアルをスキップする"
        onClick={() => { skipTutorial(); onClose(); }}
      >
        スキップ
      </button>
      <div
        ref={guideRef}
        className={`nda-guide-panel nda-guide-panel--fixed${panelAtTop ? " nda-guide-panel--top" : ""}`}
        style={hideBubble ? { visibility: "hidden" } : undefined}
      >
        <div className="nda-guide-head">
          <p className="font-dot nda-guide-step">
            {kind === "summon" ? "ガチャ" : "戦闘"} {stepIdx + 1} / {steps.length}
          </p>
          <h2 className="font-dot nda-guide-title">{step.title}</h2>
        </div>
        <div onPointerDown={() => { if (!readDoneRef.current) setTapSignal((n) => n + 1); }}>
        <GuideBubble
          key={`${kind}-${step.id}`}
          fast={kind === "battle"}
          fastForward={sectionSkip}
          tapSignal={tapSignal}
          text={pcifyTutorialText(step.text(), step.id)}
          onAllShown={(d) => {
            readDoneRef.current = d;
            setReadDone(d);
          }}
        />
        </div>
        {step.manual && (
          <button
            type="button"
            className="font-dot nda-guide-main-btn"
            disabled={!manualReady}
            aria-label={step.manual}
            onClick={manualNext}
          >
            {/* nda-surume-deep-v1: 押せない理由をボタン自体に出す */}
            {!manualReady && step.id.endsWith("-name")
              ? "名前を入れると進めるよ"
              : !manualReady && step.id === "party"
                ? "おまかせ編成を押してね"
                : step.manual}
          </button>
        )}
        {kind === "battle" && step.section && !readDone && (
          <button
            type="button"
            className="font-dot nda-guide-skip-btn"
            aria-label={`${step.section}の説明を飛ばす`}
            onClick={skipSection}
          >
            {step.section}の説明を飛ばす
          </button>
        )}
      </div>
    </div>
  );
}

// nda-tutorial-start-noload-v1: ガイド描画で例外が出ても、
// アプリ全体の「読み込みに失敗したよ」画面に落とさない。
// 1回だけ自動で作り直し、それでも駄目ならガイド内だけに
// 再試行ボタンを出す（ガチャ画面自体はそのまま生きる）。
class TutorialGuideBoundary extends Component<
  { children: ReactNode },
  { failed: boolean; retries: number }
> {
  state = { failed: false, retries: 0 };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    if (this.state.retries < 1) {
      window.setTimeout(() => {
        this.setState((s) => ({ failed: false, retries: s.retries + 1 }));
      }, 300);
    }
  }
  render() {
    if (!this.state.failed) return this.props.children;
    if (this.state.retries < 1) return null;
    return (
      <div className="nda-guide-root" role="dialog" aria-modal="true" aria-label="チュートリアル">
        <div className="nda-guide-panel">
          <div className="nda-guide-head">
            <h2 className="font-dot nda-guide-title">チュートリアル</h2>
          </div>
          <button
            type="button"
            className="font-dot nda-guide-main-btn"
            aria-label="チュートリアルをもう一度はじめる"
            onClick={() => this.setState({ failed: false, retries: 0 })}
          >
            もう一度はじめる
          </button>
        </div>
      </div>
    );
  }
}

export function TutorialOverlay(
  props: Parameters<typeof TutorialOverlayInner>[0],
) {
  return (
    <TutorialGuideBoundary>
      <TutorialOverlayInner {...props} />
    </TutorialGuideBoundary>
  );
}
