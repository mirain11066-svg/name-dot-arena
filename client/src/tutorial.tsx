// nda-tutorial-conv-v1 (2026-12-25): ガチャ／デッキ編成チュートリアルは
// 完全会話方式。ストーリーと同じテキストウィンドウで、1文字ずつ＋
// ピコピコ音、タップで進む会話だけで進む。旧チュートリアルUI
// （黒い覆い・黄色枠・吹き出しパネル・ステップ表示）は残さない。
// 窓は下部ナビの上に置き、表示中はガチャ画面の下部余白を広げて
// ガチャ本体・チケットと被らないようにする（theme.css参照）。

import { useEffect, useRef, useState } from "react";
import guideSprite from "./assets/churia-guide-v3.webp"; // 案内役チュリア（カードの妖精）
import { playTypeBlip } from "./audio";
import type { Card } from "./game";

export type TutorialKind = "summon" | "battle";
type TutorialMark = "done" | "skipped";
type TutorialState = { welcomed?: boolean; summon?: TutorialMark; battle?: TutorialMark };
const STORAGE_KEY = "nda-tutorial-v5";

export function isDesktopTutorial(): boolean {
  try { return window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)").matches; }
  catch { return false; }
}
export function loadTutorialState(): TutorialState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as TutorialState;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch { return {}; }
}
function saveTutorialState(patch: Partial<TutorialState>): TutorialState {
  const next = { ...loadTutorialState(), ...patch };
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  return next;
}
export function markTutorialWelcomed() { saveTutorialState({ welcomed: true }); }
export function skipTutorial() { saveTutorialState({ welcomed: true, summon: "skipped", battle: "skipped" }); }
function markTutorial(kind: TutorialKind, mark: TutorialMark) {
  const current = loadTutorialState();
  if (current[kind] === "done" && mark === "skipped") return;
  saveTutorialState({ [kind]: mark });
}
// 旧API互換: 会話方式では段固定・段IDはない（App側の判定は通常ガチャに戻る）
export type TutorialSlotLock = "monster" | "item" | null;
export function tutorialSlotLock(): TutorialSlotLock { return null; }
export function tutorialStepId(): string | null { return null; }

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

// ---- 会話ウィンドウ（ストーリーのテキストウィンドウと同じ見た目） ----
const SUMMON_LINES = [
  "さあマスター、ここが本番よ♡　これはネームドガチャ",
  "チケットに好きな名前を書いて、上の段へ入れてちょうだい。モンスターは上の段よ",
  "入れたらダイヤルを時計回りにぐるっと回すの。気持ちを込めるのよ♡",
  "同じ名前なら、いつでも同じ子。チケットは毎日100枚もらえるわ",
  "アイテムは下の段よ。効果は名前の通り。「回復ポーション」は回復、「毒薬」は毒ね",
  "引いたカードにはアビリティと、わざが2つあるの。Aはこうげき、Bはぼうぎょ、Sはすばやさよ",
  "レアリティはNからLRまで6段階。LRはめったに会えないレアな子よ♡",
  "デッキ編成はモンスター3枚まで、アイテムも3枚まで持ち込めるの。LRは1枚までよ",
  "編成が決まったらバトルへ。相手全員を倒せば勝ち、シンプルでしょ♡",
  "わざのオレンジ数字が威力よ。CTが付いたわざは、次に使えるまで待つの",
  "さあ、好きな名前を書いて回してみてちょうだい♡　アタシが見守ってるからね",
];
const BATTLE_LINES = [
  "バトルのおさらいよ、マスター♡　相手全員を倒せば勝ちよ",
  "デッキ編成はモンスター3枚、アイテム3枚まで。誰を連れて行くかはマスター次第ね♡",
  "赤い照準が狙いの印よ。倒したい相手をタップしてロックオンしてちょうだい",
  "カードの下の緑がHPよ。0になると倒れちゃうから気をつけて",
  "Aこうげき、Bぼうぎょ、Sすばやさ。速い子から動くの",
  "黄緑の星がアビリティよ。わざのオレンジ数字が威力、CT中は待つの",
  "アイテムは「アイテム使用チャンス！」の時に使えるわ。1試合に最大3枚までよ♡",
  "さあマスター、腕の見せどころね。アタシが見守ってるからね♡",
];

function useConvReserve() {
  // 窓とガチャ本体・チケットが被らないよう、表示中だけ画面下部を空ける
  useEffect(() => {
    document.body.classList.add("nda-conv-tutorial");
    return () => document.body.classList.remove("nda-conv-tutorial");
  }, []);
}

function ConversationWindow({ lines, onFinish, finishLabel }: {
  lines: string[]; onFinish: () => void; finishLabel?: string;
}) {
  const [idx, setIdx] = useState(0);
  const [shown, setShown] = useState(0);
  const fullRef = useRef(false);
  const text = lines[Math.min(idx, lines.length - 1)] ?? "";
  const typing = shown < text.length;
  useEffect(() => {
    setShown(0); fullRef.current = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(text.length); return; }
    let n = 0;
    const id = window.setInterval(() => {
      if (fullRef.current) { window.clearInterval(id); return; }
      n = Math.min(text.length, n + 1);
      setShown(n);
      const ch = text[n - 1];
      if (ch && ch !== " " && ch !== "　") { try { playTypeBlip(); } catch { /* ignore */ } }
      if (n >= text.length) window.clearInterval(id);
    }, 28);
    return () => window.clearInterval(id);
  }, [text]);
  const advance = () => {
    if (typing) { fullRef.current = true; setShown(text.length); return; }
    if (idx + 1 < lines.length) setIdx(idx + 1);
    else onFinish();
  };
  const shownText = text.slice(0, shown);
  const hi = shownText.indexOf("ネームドガチャ");
  return (
    <div className="nda-conv-root" role="dialog" aria-modal="true" aria-label="チュリアの案内">
      <button type="button" className="nda-conv-window" onClick={advance}
        aria-label={typing ? "全文を表示する" : idx + 1 < lines.length ? "次の会話へ" : (finishLabel ?? "会話を終える")}>
        <img src={guideSprite} alt="" aria-hidden="true" draggable={false} className="nda-conv-char" />
        <span className="nda-conv-main">
          <span className="font-dot nda-conv-speaker">チュリア</span>
          <span className="font-dot nda-conv-text" aria-live="polite">
            {hi < 0 ? shownText : <>{shownText.slice(0, hi)}<span style={{ color: "#e11d48" }}>ネームドガチャ</span>{shownText.slice(hi + 7)}</>}
            {typing && <span aria-hidden="true">▌</span>}
          </span>
          <span className="font-dot nda-conv-next">
            {typing ? (isDesktopTutorial() ? "クリックで全文" : "タップで全文")
              : idx + 1 < lines.length ? (isDesktopTutorial() ? "クリックで進む ▼" : "タップで進む ▼")
              : (finishLabel ?? "タップで進む ▼")}
          </span>
        </span>
      </button>
    </div>
  );
}

export function TutorialWelcome({ onStart, onSkip }: {
  onStart: (kind: TutorialKind) => void; onSkip?: () => void;
}) {
  useConvReserve();
  return (
    <ConversationWindow
      lines={["アタシはチュリア、カードの妖精よ♡　名前を入れてカードを作って、その子たちと戦うの。ガチャとデッキ編成を教えてあげるわ"]}
      finishLabel="ガチャからはじめる ▼"
      onFinish={() => onStart("summon")}
    />
  );
}

export function TutorialOverlay({ kind, onClose }: {
  kind: TutorialKind;
  cards?: unknown; playerName?: string | null; summonEnergy?: number;
  onClose: () => void;
  onStart: (kind: TutorialKind) => void;
  onGoSummon: () => void; onGoBattle: () => void;
}) {
  useConvReserve();
  const finish = () => {
    // 会話だけで完結。ガチャ・デッキ編成・バトルの基本まで話したら完了扱い。
    markTutorial("summon", "done");
    markTutorial("battle", "done");
    markTutorialWelcomed();
    onClose();
  };
  return (
    <ConversationWindow
      key={kind}
      lines={kind === "summon" ? SUMMON_LINES : BATTLE_LINES}
      finishLabel={kind === "summon" ? "ガチャを回してみる ▼" : "わかった ▼"}
      onFinish={finish}
    />
  );
}
