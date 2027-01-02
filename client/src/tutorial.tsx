// nda-story-name-color-v1 (2026-12-29 未來指示): チュートリアル会話も地名・固有の場所は赤文字、人名は緑文字（conv-highlight.tsx、ネームドガチャ赤は維持し全出現に適用）。
// nda-tutorial-act-v1 (2026-12-25): 説明だけでなく実際に引かせる。
// ガチャ（モンスター→SPカード）を名前入力→チケット投入→ダイヤル→
// カード入手まで実操作し、デッキ編成も新規作成→モンスター追加→
// SPカードタブ→SPカード追加→保存まで実操作する。会話は羊皮紙窓＋
// チュリア画像＋1文字ずつ＋ピコピコ音（ネームドガチャは赤文字）。
// 操作待ちでは窓は上部の小さい帯（pointer-events:none）になり、
// 操作すべき所だけ光って反応し、それ以外のUIは全面ロックする。
// 進行はlocalStorageに保存し、再読み込みで続きから再開する。
// nda-tutorial-story-handoff-v1 (2026-12-25): バトル終了後は、
// 近頃各地でカードからモンスターが飛び出して暴れ回っている
// 現象を伝えて、そのままストーリーモードへ入る。
// nda-tutorial-battle-guide-v1 (2026-12-25): バトル中の案内は
// わざ選択中だけ出し、全員分選び終わったら消す。2ターン目の
// SPチャンスでは袋を光らせて使い方を案内する。案内帯は
// カード・わざ・SPカードUIに被らない空き（主に敵と味方の間）へ
// 動的に置き、タップは透過のまま。
// nda-first-easy-v1 (2027-01-02 未來指示): 感想対応。初回は
// 「今やること」を1つだけゲーム風ドットの大きなプレートで出し、
// 説明文は短く後ろへ。初回バトル後に核3つと次の一手を提示。
// nda-tutorial-battle-text-after-transition-v1 (2027-01-01 未來指示):
// チュリアのバトルチュートリアル説明は、敵タップ前の広場では出さず、
// バトル画面へ遷移してTips／VS演出が終わってから出す。再挑戦時も同じ。

import { useEffect, useRef, useState } from "react";
import guideSprite from "./assets/churia-guide-v3.webp"; // 案内役チュリア（カードの妖精）
import tutorialSlimeArt from "./assets/tutorial-slime-original.webp"; // nda-tutorial-slime-original-v1 オリジナルスライム（透過・カード枠なし）
import kingdomPlazaBg from "./assets/kingdom-plaza-bg-v3.webp"; // nda-plaza-no-small-gacha-v1 王国の広場（小さいガチャなし）
import monsterBeetleArt from "./assets/monster-beetle-art.webp"; // nda-tutorial-foes-v1
import barbarianArt from "./assets/barbarian-art.webp"; // nda-tutorial-foes-v1
import { playTypeBlip } from "./audio";
import type { Card } from "./game";
import { renderConvText } from "./conv-highlight";
import { grantRental200 } from "./rental-cards"; // nda-rental-200-v1 // nda-story-name-color-v1

export type TutorialKind = "summon" | "deck" | "battle";
type TutorialMark = "done" | "skipped";
type TutorialState = {
  welcomed?: boolean; summon?: TutorialMark; deck?: TutorialMark; battle?: TutorialMark;
  step?: string; monsterName?: string; itemName?: string;
  monsterDone?: boolean; itemDone?: boolean; deckSaved?: boolean;
  battleRetry?: boolean;
};
const STORAGE_KEY = "nda-tutorial-v6";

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
export function markTutorialWelcomed() { saveTutorialState({ welcomed: true, step: undefined }); }
export function skipTutorial() { saveTutorialState({ welcomed: true, summon: "skipped", deck: "skipped", battle: "skipped", step: undefined }); }
// nda-aikotoba-subete-skip-v1 (2027-01-01 未來指示): あいことば
// 「すべてスキップ」でチュートリアルを完全に終了する。
// ガチャ・デッキ編成・バトルのどの途中でもその場で終わらせ、
// レンタル200枚を付与して再読み込みで通常画面へ戻る。
// 既にチュートリアル終了済みなら印だけ付けて再読み込みしない。
export function skipAllTutorial(): void {
  const s = loadTutorialState();
  saveTutorialState({
    welcomed: true, summon: "skipped", deck: "skipped", battle: "skipped",
    step: undefined, monsterDone: undefined, itemDone: undefined,
    deckSaved: undefined, battleRetry: undefined,
  });
  grantRental200();
  if (!s.welcomed) window.setTimeout(() => window.location.reload(), 600);
}
export function battleTutorialSkipped(): boolean {
  return loadTutorialState().battle === "skipped";
}
// nda-rurihime-recovery-v1 (2027-01-02 未來指示): チュートリアル
// 初回ガチャのイラスト生成失敗で詰まったルリヒメさんを、次に
// STARTしたときカード名を入れる手前（ガチャ会話の最初）へ
// 一度だけ戻す。プレイヤー名・アバター・所持カード・設定は
// 消さず、チュートリアルの途中状態（入力済みの名前・完了印）
// だけを捨てる。同じ名前の別プレイヤーを巻き込まないよう、
// ガチャチュートリアルの途中ステップで止まっている場合だけ
// 適用し、適用後は印を付けて二度と戻さない。
const RURIHIME_RECOVERY_KEY = "nda-rurihime-tutorial-recovery-v1";
export function recoverRurihimeTutorial(playerName: string | null | undefined): boolean {
  if (playerName !== "ルリヒメ") return false;
  try {
    if (window.localStorage.getItem(RURIHIME_RECOVERY_KEY) === "1") return false;
    const s = loadTutorialState();
    const step = s.step ?? "";
    const inSummonTutorial =
      step.startsWith("monster-") || step.startsWith("item-") ||
      step === "summon-talk" || step === "summon-retry-talk";
    if (s.welcomed || !inSummonTutorial) return false;
    // 名前入力の手前へ: 会話からやり直し、入力欄は空の状態で出る。
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ step: "summon-talk" }));
    // オープニングへ引き戻されず、そのままガチャチュートリアルへ
    // 入れるよう到着済みの形にそろえる（話の進行・報酬は保持）。
    try {
      const raw = JSON.parse(window.localStorage.getItem("nda-story-v2") || "null");
      const story = raw && typeof raw === "object" ? raw : {};
      window.localStorage.setItem("nda-story-v2", JSON.stringify({
        ...story, opening: "done", openingDone: true, introDone: true,
      }));
    } catch { /* ignore */ }
    try { window.localStorage.setItem(HOME_ARRIVAL_KEY, "1"); } catch { /* ignore */ }
    window.localStorage.setItem(RURIHIME_RECOVERY_KEY, "1");
    return true;
  } catch { return false; }
}
function markTutorial(kind: TutorialKind, mark: TutorialMark) {
  const current = loadTutorialState();
  if (current[kind] === "done" && mark === "skipped") return;
  saveTutorialState({ [kind]: mark });
}
// 再読み込みで続きから: 保存済みステップが属するチュートリアル種別
export function tutorialResumeKind(): TutorialKind | null {
  const s = loadTutorialState();
  if (s.welcomed || !s.step) return null;
  if (s.step.startsWith("battle-")) return "battle";
  if (s.step.startsWith("deck-")) return "deck";
  if (s.step.startsWith("monster-") || s.step.startsWith("item-") || s.step.startsWith("summon-")) return "summon";
  return null;
}
// ガチャ段固定: モンスター手順では上の段だけ、SPカード手順では下の段だけ
export type TutorialSlotLock = "monster" | "item" | null;
export function tutorialSlotLock(): TutorialSlotLock {
  const step = loadTutorialState().step ?? "";
  if (step.startsWith("monster-")) return "monster";
  if (step.startsWith("item-")) return "item";
  return null;
}
export function tutorialStepId(): string | null { return loadTutorialState().step ?? null; }
// チュートリアルガチャ中か（チケット不足でも進めるための付与判定）
export function isTutorialSummonStep(): boolean {
  const s = loadTutorialState();
  return !s.welcomed && !!s.step && (s.step.startsWith("monster-") || s.step.startsWith("item-"));
}

// nda-tutorial-battle-v1: バトルチュートリアル用パーティ。
// 保存デッキの先頭モンスター（なければ最初に引いた子）1枚に
// レンタルカード2枚を貸して3枚で戦う。SPカードは保存デッキ
// （なければ最初に引いたSPカード）をそのまま持ち込む。
export async function buildTutorialParty(
  cards: Card[],
  deck?: { cardIds: number[]; itemIds: number[] } | null,
): Promise<{
  rentals: Card[];
  cardIds: number[];
  itemIds: number[];
}> {
  const { generateFromName } = await import("../../server/src/generate");
  const byId = new Map(cards.map((c) => [c.id, c]));
  const lead =
    (deck?.cardIds ?? []).map((id) => byId.get(id)).find((c) => c && c.classId !== "item") ??
    cards.filter((c) => c.classId !== "item").sort((a, b) => a.id - b.id)[0];
  const deckItems = (deck?.itemIds ?? [])
    .map((id) => byId.get(id))
    .filter((c): c is Card => !!c && c.classId === "item")
    .slice(0, 3);
  const firstItem =
    deckItems[0] ?? cards.filter((c) => c.classId === "item").sort((a, b) => a.id - b.id)[0];
  // nda-tutorial-rentals-v1 (2026-12-25): レンタルはピカチュウ／
  // ヒトカゲではなくオリジナルのエレキビー（SR・エレキ）と
  // サラマンド（R・ヒート／ドラゴン）。効果の配線はbattle.tsx
  // tutorialRentalOnHit／calcDamage（火耐性）、距離・範囲は
  // game.tsのspecies上書き、絵はart/tutorial-rentals.ts。
  const rentalDefs = [
    {
      name: "エレキビー", epithet: "レンタル・雷針のハチ", rarity: "sr",
      elementId: "thunder", subElementId: null, hp: 950, atk: 38, def: 28, spd: 46,
      skill1Name: "サンダーニードル", skill1Power: 220, skill1Element: "thunder",
      skill1Desc: "電気を帯びた針で敵1体に近距離から突き刺す。",
      skill2Name: "いかく", skill2Power: 0, skill2Element: "normal",
      skill2Desc: "羽音と威圧で敵全体のこうげきを1段階下げる。10%の確率ですくみ状態にする。",
      abilityName: "麻痺針", abilityDesc: "攻撃した敵を25%の確率で麻痺状態にする。",
      species: "elekibee", skin: "#f6cf2e", primary: "#f6cf2e", secondary: "#20242e", accent: "#ffe95e",
      bgTop: "#2c5a8a", bgBottom: "#7fb069", effectColor: "#ffe95e",
    },
    {
      name: "サラマンド", epithet: "レンタル・炎のサラマンダー", rarity: "rare",
      elementId: "flame", subElementId: "dragon", hp: 850, atk: 36, def: 30, spd: 34,
      skill1Name: "火炎ブレス", skill1Power: 130, skill1Element: "flame",
      skill1Desc: "炎の息を敵全体に遠距離から吹きつける。25%の確率でやけど状態にする。",
      skill2Name: "噛みつき", skill2Power: 230, skill2Element: "dark",
      skill2Desc: "鋭い牙で敵1体に近距離から噛みつく。30%の確率で拘束状態にする。",
      abilityName: "火耐性", abilityDesc: "ヒート属性のわざで受けるダメージが50%軽減される。",
      species: "salamand", skin: "#d94f2a", primary: "#d94f2a", secondary: "#f49a3c", accent: "#ffb703",
      bgTop: "#3a1408", bgBottom: "#7a2408", effectColor: "#fb8500",
    },
  ] as const;
  const rentals: Card[] = rentalDefs.map((d, i) => {
    const gen = generateFromName(d.name);
    return {
      ...gen,
      id: -101 - i,
      name: d.name, epithet: d.epithet, classId: "monster",
      elementId: d.elementId, subElementId: d.subElementId, rarity: d.rarity,
      hp: d.hp, atk: d.atk, def: d.def, spd: d.spd,
      skill1Name: d.skill1Name, skill1Power: d.skill1Power, skill1Desc: d.skill1Desc, skill1Element: d.skill1Element,
      skill2Name: d.skill2Name, skill2Power: d.skill2Power, skill2Desc: d.skill2Desc, skill2Element: d.skill2Element,
      abilityName: d.abilityName, abilityDesc: d.abilityDesc,
      appearance: { ...gen.appearance, species: d.species, form: "beast", skin: d.skin, hair: d.primary, primary: d.primary, secondary: d.secondary, accent: d.accent, headgear: "none", weapon: "none", back: "none" },
      scene: { ...gen.scene, bgTop: d.bgTop, bgBottom: d.bgBottom, effectColor: d.effectColor },
      serial: 0, certCode: "", wins: 0, losses: 0, createdAt: "", artUrl: null,
    } as Card;
  });
  return {
    rentals,
    cardIds: [...(lead ? [lead.id] : []), ...rentals.map((r) => r.id)],
    itemIds: deckItems.length ? deckItems.map((c) => c.id) : firstItem ? [firstItem.id] : [],
  };
}

// nda-first-flow-no-home-v1: 王国到着のセリフはホーム画面では
// なく、到着直後の広場のガチャ会話の先頭で出す。ストーリー側が
// 到着時にこの印を付け、ガチャ会話の先頭で読む（キーは再読み込み
// 互換のため従来のまま）。
export const HOME_ARRIVAL_KEY = "nda-home-arrival-v1";
export const HOME_ARRIVAL_LINE =
  "着いたわね、マスター♡　ここがアリーナ王国の中心、ネームドガチャのある広場よ。約束どおり、まずはガチャとデッキ編成を教えてあげる"; // nda-opening-polish-v1 到着と場所を一続きに

// ---- 会話ウィンドウ（ストーリーのテキストウィンドウと同じ見た目） ----
function useConvReserve(wait: boolean) {
  useEffect(() => {
    document.body.classList.add("nda-conv-tutorial");
    document.body.classList.toggle("nda-conv-wait", wait);
    return () => {
      document.body.classList.remove("nda-conv-tutorial");
      document.body.classList.remove("nda-conv-wait");
    };
  }, [wait]);
}

function useTypeText(text: string) {
  const [shown, setShown] = useState(0);
  const fullRef = useRef(false);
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
  const shownText = text.slice(0, shown);
  return {
    typing,
    complete: () => { fullRef.current = true; setShown(text.length); },
    node: (
      <span className="font-dot nda-conv-text" aria-live="polite">
        {renderConvText(shownText)}
        {typing && <span aria-hidden="true">▌</span>}
      </span>
    ),
  };
}

function ConversationWindow({ lines, onFinish, finishLabel }: {
  lines: string[]; onFinish: () => void; finishLabel?: string;
}) {
  const [idx, setIdx] = useState(0);
  const text = lines[Math.min(idx, lines.length - 1)] ?? "";
  const { typing, complete, node } = useTypeText(text);
  const advanceRef = useRef<() => void>(() => {});
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "Enter" || e.key === " ") advanceRef.current();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);
  const advance = () => {
    if (typing) { complete(); return; }
    if (idx + 1 < lines.length) setIdx(idx + 1);
    else onFinish();
  };
  advanceRef.current = advance;
  return (
    <div className="nda-conv-root" role="dialog" aria-modal="true" aria-label="チュリアの案内"
      onPointerDown={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); e.stopPropagation(); } }}
      onWheel={(e) => { e.preventDefault(); e.stopPropagation(); }}
      onTouchMove={(e) => { e.preventDefault(); e.stopPropagation(); }}>
      <button type="button" className="nda-conv-window" onClick={advance}
        aria-label={typing ? "全文を表示する" : idx + 1 < lines.length ? "次の会話へ" : (finishLabel ?? "会話を終える")}>
        <img src={guideSprite} alt="" aria-hidden="true" draggable={false} className="nda-conv-char" />
        <span className="nda-conv-main">
          <span className="font-dot nda-conv-speaker">チュリア</span>
          {node}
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

// 操作待ちの小さい帯: 上部に置き、タップは一切邪魔しない
// nda-tutorial-battle-guide-v1: バトル中は top を空き位置へ動かし、
// 帯自体も小さくしてカード・操作対象に被らないようにする。
const FIRST_ACTION: Record<string, string> = {
  "monster-name": "① 名前を書く",
  "monster-ticket": "② チケットを入れる",
  "monster-dial": "③ ダイヤルを回す",
  "monster-wait": "カードが出てくるよ",
  "monster-close": "もう一度ガチャ",
  "item-name": "① SPの名前を書く",
  "item-ticket": "② チケットを入れる",
  "item-dial": "③ ダイヤルを回す",
  "item-wait": "SPカードが出てくるよ",
  "deck-new": "① 新規作成を押す",
  "deck-monster": "② カードを入れる",
  "deck-item-tab": "③ SPタブを押す",
  "deck-item": "④ SPカードを入れる",
  "deck-save": "⑤ デッキを保存",
  "battle-fight": "味方をタップ → わざを選ぶ",
};
function WaitWindow({ text, top, battle, action }: { text: string; top?: number; battle?: boolean; action?: string }) {
  const { node } = useTypeText(text);
  return (
    <div className="nda-conv-root nda-conv-root--wait" role="status" aria-label="チュリアの案内"
      style={battle && top != null ? { top } : undefined}>
      {battle && (
        <style>{`
          body[data-nda-tut-step="battle-fight"] .nda-conv-root--wait{transition:top .25s ease}
          body[data-nda-tut-step="battle-fight"] .nda-conv-window--wait{width:min(540px,calc(100vw - 16px));padding:5px 10px 6px}
          body[data-nda-tut-step="battle-fight"] .nda-conv-window--wait .nda-conv-char{width:40px;max-height:48px}
          body[data-nda-tut-step="battle-fight"] .nda-conv-window--wait .nda-conv-speaker{font-size:11px}
          body[data-nda-tut-step="battle-fight"] .nda-conv-window--wait .nda-conv-text{font-size:13.5px;line-height:1.35}
        `}</style>
      )}
      <div className="nda-conv-window nda-conv-window--wait">
        <img src={guideSprite} alt="" aria-hidden="true" draggable={false} className="nda-conv-char" />
        <span className="nda-conv-main">
          <span className="font-dot nda-conv-speaker">チュリア</span>
          {action && <span className="font-dot nda-first-action" data-nda-first-easy="action-v1">{action}<span aria-hidden="true" className="nda-first-action-arrow">▼</span></span>}
          {node}
        </span>
      </div>
    </div>
  );
}

// nda-first-flow-no-home-v1: バトルチュートリアルの敵出現・
// 再挑戦・終了会話は、ホーム画面の上ではなく王国の広場の
// 場面の中で出す。全面を覆う不透明な背景で、下の画面
// （デッキ／バトル結果等）が見えないようにする。
function KingdomPlazaScene() {
  // nda-plaza-gacha-natural-v2 (2026-12-29 未來スクショ指摘
  // 「ガチャの位置とサイズおかしい」): 根本は元絵で、機械が
  // 右下に巨大に貼られ右端で見切れていた。元絵を縦長(1:2)に
  // 描き直し、機械は噴水そばの中距離に建物と釣り合う大きさ
  // (高さ約12%)で画面内に余白を持って立たせた。表示は通常の
  // 単一cover・中央で、位置寄せやcontain等の小手先はしない。
  return (
    <div aria-hidden="true" data-nda-plaza-bg="no-small-gacha-v3" style={{
      position: "fixed", inset: 0, zIndex: 90, pointerEvents: "none",
      overflow: "hidden",
      backgroundImage: `linear-gradient(180deg, rgba(255,246,221,0.08), rgba(90,55,10,0.22)), url(${kingdomPlazaBg})`,
      backgroundSize: "cover", backgroundPosition: "50% 42%",
      backgroundRepeat: "no-repeat",
    }} />
  );
}
const PLAZA_SCENE_STEPS = new Set([
  "battle-enemy", "battle-done-talk",
]);

export function TutorialWelcome({ onStart, onSkip }: {
  onStart: (kind: TutorialKind) => void; onSkip?: () => void;
}) {
  useConvReserve(false);
  void onSkip;
  return (
    <>
      <KingdomPlazaScene />
      <ConversationWindow
      lines={["アタシはチュリア、カードの妖精よ♡　説明だけじゃつまらないから、実際にガチャを引いて、デッキまで組んでもらうわ"]}
        finishLabel="ガチャからはじめる ▼"
        onFinish={() => onStart("summon")}
      />
    </>
  );
}

// ---- 実操作ステップ定義 ----
type StepDef = {
  talk?: string[];
  wait?: string;
  lockOnly?: boolean; // 案内文を出さず操作ロックだけする
  allow?: string; // 操作を許可する要素のセレクタ
  glow?: string; // 光らせる要素（省略時はallowと同じ）
};
const STEPS: Record<string, StepDef> = {
  "summon-talk": { talk: [
    "さあマスター、約束のガチャよ♡　目の前にあるのがネームドガチャ",
    "チケットに好きな名前を書いて、上の段へ入れて、ダイヤルを回すの。実際にやってみてちょうだい",
  ] },
  "monster-name": {
    wait: "好きな名前でOK。「決定」を押してね", // nda-orica-prompt-after-dial-v1 オート／カスタム説明はダイヤル後のオリカ判定で初めて
    allow: "#platinum-ticket",
    glow: "#summon-name, .platinum-ticket-confirm",
  },
  "monster-ticket": {
    wait: "「上の段へ」を押してね",
    allow: "#platinum-ticket, .gacha-dropzone--monster",
    glow: "#platinum-ticket, .gacha-dropzone--monster",
  },
  "monster-dial": {
    wait: "ダイヤルを円を描いて時計回りにぐるっと回してちょうだい♡",
    allow: ".gacha-dial-closeup",
    glow: ".gacha-dial-big",
  },
  "monster-wait": {
    wait: "出てくるわよ…同じ名前なら、いつでも同じ子なの♡",
    allow: ".nda-candidate-frame, [data-nda-tut='candidate-cancel'], .gacha-wait button",
    glow: ".nda-candidate-frame", // nda-gacha-wait-lux-v1 キャンセルに点線UIを出さない（初見が押してしまうため）
  },
  "monster-done-talk": { talk: [
    "引けたわね♡　アビリティと、わざが2つあるの。数字は上からHP・こうげき・ぼうぎょ・すばやさよ", // nda-tutorial-abs-label-v1 カード表示に合わせる
    "わざのオレンジ数字が威力よ。大きいほど強いわ♡",
    "次はSPカードよ。「もう一度ガチャ」を押してちょうだい",
  ] },
  "monster-close": {
    wait: "「もう一度ガチャ」を押して、SPカードを引きにいきましょ♡",
    allow: "[data-nda-tut='gacha-again']",
  },
  "item-talk": { talk: [
    "SPカードは下の段よ。効果は名前の通り。「回復ポーション」は回復、「毒薬」は毒ね",
    "SPカードの名前を書いて、下の段へ入れて、ダイヤルを回してちょうだい",
  ] },
  "item-name": {
    wait: "例は「回復ポーション」。「決定」を押してね",
    allow: "#platinum-ticket",
    glow: "#summon-name, .platinum-ticket-confirm",
  },
  "item-ticket": {
    wait: "「下の段へ」を押してね",
    allow: "#platinum-ticket, .gacha-dropzone--item",
    glow: "#platinum-ticket, .gacha-dropzone--item",
  },
  "item-dial": {
    wait: "ダイヤルを円を描いて時計回りにぐるっと回してちょうだい♡",
    allow: ".gacha-dial-closeup",
    glow: ".gacha-dial-big",
  },
  "item-wait": {
    wait: "出てくるわよ…SPカードはバトル中のSPチャンスで使えるの♡",
    allow: ".nda-candidate-frame, [data-nda-tut='candidate-cancel'], .gacha-wait button",
    glow: ".nda-candidate-frame", // nda-gacha-wait-lux-v1 キャンセルに点線UIを出さない（初見が押してしまうため）
  },
  "item-done-talk": { talk: [
    "SPカードも引けたわね♡　チケットは毎日100枚もらえるから、好きなだけ引いてちょうだい",
    "ガチャはこれでおしまい。次はデッキ編成よ。実際に組んで保存までしてもらうわ",
  ] },
  "summon-retry-talk": { talk: [
    "あら、その名前は引けなかったみたい。別の名前で試してちょうだい",
  ] },
  "deck-talk": { talk: [
    "ここがデッキ編成よ、マスター♡　引いた子たちを戦うチームに組む場所ね",
    "「新規作成」を押して、実際にデッキを作ってちょうだい",
  ] },
  "deck-new": {
    wait: "「新規作成」を押してちょうだい♡",
    allow: "[data-nda-tut='deck-new']",
  },
  "deck-monster": {
    wait: "＋を押して入れてね。3枚までよ♡",
    allow: "[data-nda-tut='deck-add-monster'], [data-nda-tut='deck-card'], [data-nda-tut='deck-detail-close'], .collection-detail-overlay",
    glow: "[data-nda-tut='deck-add-monster']",
  },
  "deck-item-tab": {
    wait: "「SP」タブを押してね♡",
    allow: "[data-nda-tut='deck-tab-item'], [data-nda-tut='deck-detail-close'], .collection-detail-overlay",
    glow: "[data-nda-tut='deck-tab-item']",
  },
  "deck-item": {
    wait: "＋を押して入れてね。3枚までよ♡",
    allow: "[data-nda-tut='deck-add-item'], [data-nda-tut='deck-card'], [data-nda-tut='deck-detail-close'], .collection-detail-overlay",
    glow: "[data-nda-tut='deck-add-item']",
  },
  "deck-save": {
    wait: "「デッキを保存」を押してね",
    allow: "[data-nda-tut='deck-save'], [data-nda-tut='deck-detail-close'], .collection-detail-overlay",
    glow: "[data-nda-tut='deck-save']",
  },
  "deck-done-talk": { talk: [
    "保存できたわね♡　保存したデッキはバトルでそのまま使えるの",
    "…あら、マスター。広場の方で、カードから飛び出したモンスターが暴れてるわね", // nda-opening-polish-v1 予兆だけ、現象説明は繰り返さない
  ] },
  // nda-first-flow-no-home-v1: 敵はアリーナ王国の広場の場面に
  // 現れ、タップすると既存バトル仕様で実操作バトルに入る。
  // nda-tutorial-battle-text-after-transition-v1: 広場ではチュリアの
  // バトル説明を出さず、敵ボタンだけにする。説明は遷移後の
  // battle-intro-talk で出す。ここは案内文なしで操作ロックだけする。
  "battle-enemy": {
    lockOnly: true,
    allow: "[data-nda-tut='battle-enemy']",
  },
  "battle-intro-talk": { talk: [
    "最後にバトルも実際にやってみましょ。引いた子に、レンタルカードを2枚貸してあげるわ♡",
    "引いた子1枚とレンタル2枚、合わせて3枚で戦うのよ♡",
    "相手を倒せば勝ち。まずは味方カードをタップして、わざを選んでちょうだい",
  ] },
  "battle-retry-intro-talk": { talk: [
    "あらら、負けちゃったわね。でも大丈夫、レンタルカードはまた貸してあげる",
    "もう一度挑みましょ。味方カードをタップして、わざを選んでちょうだい♡",
  ] },
  "battle-fight": {
    wait: "単体わざは、ねらう敵もタップ。全員決まると戦うわ♡", // nda-pokepoke-cmd-v1
    // nda-pc-battle-command-tap-v1: 登場演出の全面スキップボタンも許可する。
    // 許可外だとチュートリアルのロックがクリックを止め、演出中は画面の
    // どこを押しても進まず「わざを選べない」ように見える。
    allow: ".command-deck, .foe-row, .ally-row, .nda-item-bag-wrap, .nda-item-tray-v1, .nda-item-preview-v1, .nda-victory-chest, button[aria-label='登場演出をスキップ'], button[aria-label^='リザルト'], button[aria-label='つぎへ'], button[aria-label='閉じる'], [aria-label='技の詳細'], [aria-label$='の詳細']",
    // nda-tutorial-battle-guide-v1: SPチャンス中は袋と
    // SPカード一覧も光らせ、どこを押すか分かるようにする。
    glow: ".nda-cmd-ready, .battle-skill-btn, .nda-cmd-targetable, .nda-item-bag--chance, .nda-item-tray-v1 button, .nda-item-preview-v1 button", // nda-pokepoke-cmd-v1
  },
  // nda-tutorial-story-bridge-v1: バトルチュートリアル終了後は、
  // そのまま森へ放り出さず、チュリアが現象・目的・調査の道筋を
  // 会話でつないでからストーリーモードへ持っていく。
  "battle-done-talk": { talk: [
    "やったわね、マスター♡　広場の3体を倒したわ",
    "覚えるのは3つだけよ。名前を入れる → カードになる → 戦う。それだけ♡",
    "次の一手は、ストーリーを進めること。困ったら光ってる所を押せば大丈夫よ",
    "SPカードは「SPチャンス！」の時に使えるの。1試合に最大3枚までよ",
    "……ねえ、マスター。今の3体、見た？　あれが石像の前で話した騒ぎそのものよ",
    "カードからモンスターが飛び出して、人を襲う。アリーナ王国の中まで来るなんて、騒ぎは広がってるわ",
    "放っておいたら、王国のガチャから生まれた子たちまで巻き込まれちゃう。だから、原因を止めに行くの",
    "王国の人たちの話では、騒ぎが最初に起きたのは氷山の国ルーガリアらしいの。ガチャそのものが邪霊化した、って噂よ",
    "アタシたちの目的は、その邪霊化したガチャを確かめて、騒ぎを止めること。まずはルーガリアを目指しましょ",
    "道筋はね、デミラの森を抜けてニディア草原、グロリア山、ガリ雪原、ルーガリア山地を越えるの。長い旅になるわよ♡",
    "旅は場所ごとに進んでいくわ。会話のあとにウェーブ戦があって、全部突破すればそこはクリアよ",
    "戦う時は組んだデッキのカードを使うの。ウェーブ間は減ったHPが残るけど、クリアすれば全回復するわ。無理はしないでね",
    "アタシはずっとそばについて行くわ。つぎはデミラの森を進むところからよ。チュートリアルはここまで、ここからは本当の冒険よ、マスター♡",
  ] },
};
const TALK_NEXT: Record<string, string> = {
  "summon-talk": "monster-name",
  "monster-done-talk": "monster-close",
  "item-talk": "item-name",
  // nda-tutorial-deck-stuck-v1: deck-talk の次が未定義で、
  // 会話をタップしても deck-new へ進めなかった。
  "deck-talk": "deck-new",
  "battle-intro-talk": "battle-fight",
  "battle-retry-intro-talk": "battle-fight",
  "summon-retry-talk": "", // 失敗した段の名前入力へ戻る（動的に決める）
};


function initialStep(kind: TutorialKind): string {
  const s = loadTutorialState();
  const step = s.step ?? "";
  if (kind === "summon") {
    if (s.itemDone && (step.startsWith("item-") || step === "summon-retry-talk")) return "item-done-talk";
    if (s.monsterDone && step.startsWith("monster-")) return "item-talk";
    if (step.startsWith("monster-") || step.startsWith("item-") || step === "summon-talk" || step === "summon-retry-talk") {
      // 再読み込み時は演出の途中状態が消えているので名前入力から
      if (step.endsWith("-dial") || step.endsWith("-wait") || step.endsWith("-close") || step.endsWith("-ticket")) {
        return step.startsWith("item-") ? "item-name" : "monster-name";
      }
      return step;
    }
    return "summon-talk";
  }
  if (kind === "deck") {
    if (s.deckSaved) return "deck-done-talk";
    if (step.startsWith("deck-")) {
      // 編集途中の内容は再読み込みで消えるので新規作成から
      return step === "deck-talk" ? "deck-talk" : "deck-new";
    }
    return "deck-talk";
  }
  // バトル途中の再読み込みは敵が現れる所からやり直す
  // （バトル状態自体は再読み込みで消えているため）。
  // 旧保存の battle-enemy-talk／battle-retry-talk も、説明を
  // バトル前に出さないよう敵タップから再開する。
  if (step === "battle-done-talk") return "battle-done-talk";
  return "battle-enemy";
}

export function TutorialOverlay({ kind, cards, onClose, onStart, onGoSummon, onGoStory, onStartBattle }: {
  kind: TutorialKind;
  cards?: Card[]; playerName?: string | null; summonEnergy?: number;
  onClose: () => void;
  onStart: (kind: TutorialKind) => void;
  onGoSummon: () => void; onGoBattle: () => void;
  onGoStory?: () => void;
  onStartBattle?: () => void;
}) {
  const [step, setStepState] = useState<string>(() => initialStep(kind));
  // nda-tutorial-deck-stuck-v1: 同じ実体のまま kind だけ
  // summon→deck に変わっても step を新しい kind の初期段へ
  // 同期する（App 側 key={kind} と二重の保険）。これがないと
  // item-done-talk が残り、タップのたびに同じ終了処理を
  // 繰り返してデッキ編成へ進めなかった。
  const kindRef = useRef(kind);
  if (kindRef.current !== kind) {
    kindRef.current = kind;
    const next = initialStep(kind);
    if (next !== step) setStepState(next);
  }
  const stepRef = useRef(step);
  stepRef.current = step;
  const def = STEPS[step];
  const isWait = !!def?.wait || !!def?.lockOnly;
  useConvReserve(isWait);
  // nda-tutorial-chrome-hide-v1: 段ごとの配置調整用に現在段をbodyへ
  useEffect(() => {
    document.body.dataset.ndaTutStep = step;
    return () => { delete document.body.dataset.ndaTutStep; };
  }, [step]);
  // nda-tutorial-battle-text-after-transition-v1: 敵タップ直後は
  // パーティ準備・バトルchunk読み込み・Tips・VS演出が残ることが
  // ある。実際のバトル画面が出て、それらが終わるまでチュリアの
  // 説明文を描画しない（文字送りもその後に始める）。
  const isBattleIntroTalk = step === "battle-intro-talk" || step === "battle-retry-intro-talk";
  const [battleIntroReady, setBattleIntroReady] = useState(false);
  useEffect(() => {
    if (!isBattleIntroTalk) { setBattleIntroReady(false); return; }
    const started = Date.now();
    const tick = () => {
      const elapsed = Date.now() - started;
      const battleStage = document.querySelector(".battle-stage.fixed");
      const transitionOverlay = document.querySelector(".nda-battle-tips, .nda-vs-intro");
      // 再挑戦時は旧バトル画面が残っているため、新しいTips／VSが
      // 現れるまで少し待ってから判定する。
      if ((elapsed >= 700 && battleStage && !transitionOverlay) || elapsed > 8000) {
        setBattleIntroReady(true);
      }
    };
    tick();
    const id = window.setInterval(tick, 180);
    return () => window.clearInterval(id);
  }, [isBattleIntroTalk, step]);
  // nda-tutorial-battle-guide-v1: バトル中の案内帯の出し分け。
  // 「わざを選んでちょうだい」は選択前・選択中だけ見せ、全員分
  // 選び終わって戦闘が始まったら消す（以降のターンでは出さない）。
  // SPチャンス（通常・チュートリアルとも2ターン目に
  // プレイヤー側へ確定で来る）では、チャンスの間だけ使い方を案内し、
  // 終わったら消す。帯の位置はカード・わざ・SPカードUI等の矩形を
  // 避けた空き（主に敵カードと味方カードの間）へ毎回計算する。
  const [battleGuide, setBattleGuide] = useState<{ mode: "skill" | "item"; text: string; top: number } | null>(null);
  useEffect(() => {
    if (step !== "battle-fight") { setBattleGuide(null); return; }
    let skillDone = false;
    let itemDone = false;
    let wasSelecting = false;
    let noSelectSince: number | null = null;
    let itemSeen = false;
    let itemGoneSince: number | null = null;
    const visibleEl = (el: Element | null): el is HTMLElement => {
      if (!(el instanceof HTMLElement)) return false;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return false;
      const cs = window.getComputedStyle(el);
      return cs.display !== "none" && cs.visibility !== "hidden" && cs.opacity !== "0";
    };
    const anyVisible = (sel: string) =>
      Array.from(document.querySelectorAll(sel)).some(visibleEl);
    const guideTop = (): number => {
      const vh = window.innerHeight;
      const H = 78; // 小さくした案内帯のおおよその高さ
      const obstacles: Array<[number, number]> = [];
      const sels = [
        ".foe-row", ".ally-row", ".command-deck",
        ".nda-item-bag-wrap", ".nda-item-tray-v1", ".nda-item-preview-v1",
        ".nda-item-chance-band", ".battle-turn-pill", ".battle-speed-btn",
        ".surrender-btn", ".nda-victory-chest",
      ];
      for (const sel of sels) {
        document.querySelectorAll(sel).forEach((el) => {
          if (!visibleEl(el)) return;
          const r = el.getBoundingClientRect();
          obstacles.push([Math.max(0, r.top), Math.min(vh, r.bottom)]);
        });
      }
      obstacles.sort((a, b) => a[0] - b[0]);
      const gaps: Array<[number, number]> = [];
      let cursor = 6;
      for (const [top, bottom] of obstacles) {
        if (top > cursor) gaps.push([cursor, top]);
        cursor = Math.max(cursor, bottom);
      }
      if (cursor < vh - 6) gaps.push([cursor, vh - 6]);
      const fitting = gaps.filter(([a, b]) => b - a >= H + 8);
      const pool = fitting.length ? fitting : gaps;
      if (!pool.length) return 6;
      // 敵と味方の間（画面の少し上寄り）に近い空きを優先する
      const target = vh * 0.42;
      const best = pool.reduce((acc, g) =>
        Math.abs((g[0] + g[1]) / 2 - target) < Math.abs((acc[0] + acc[1]) / 2 - target) ? g : acc,
      );
      const centered = (best[0] + best[1]) / 2 - H / 2;
      return Math.round(Math.max(6, Math.min(vh - H - 6, centered)));
    };
    const tick = () => {
      const now = Date.now();
      const skillBtns = Array.from(
        document.querySelectorAll(".command-deck .battle-skill-btn, .skill-grid .battle-skill-btn"),
      ).filter((el) => visibleEl(el) && !(el as HTMLButtonElement).disabled);
      const selecting = skillBtns.length > 0;
      if (selecting) {
        wasSelecting = true;
        noSelectSince = null;
      } else if (wasSelecting && !skillDone) {
        // 回復先・狙い等の対象選択中はコマンド欄に押せるボタンが
        // 残るので、まだ全員分選び終わったとはみなさない。
        const cmdEnabled = Array.from(document.querySelectorAll(".command-deck button"))
          .filter((el) => visibleEl(el) && !(el as HTMLButtonElement).disabled
            && !el.closest(".nda-item-bag-wrap, .nda-item-tray-v1, .nda-item-preview-v1"));
        if (cmdEnabled.length === 0) {
          if (noSelectSince == null) noSelectSince = now;
          else if (now - noSelectSince >= 700) skillDone = true;
        } else {
          noSelectSince = null;
        }
      }
      const trayOpen = anyVisible(".nda-item-tray-v1, .nda-item-preview-v1");
      const chanceNow = anyVisible(".nda-item-bag--chance")
        || anyVisible(".nda-item-chance-band:not(.nda-item-chance-band--foe)");
      // チャンス前に袋を覗いて一覧を開いただけでは説明を消費しない。
      // 一覧はチャンスが来た後（itemSeen）だけ案内対象にする。
      if (chanceNow) itemSeen = true;
      const itemActive = chanceNow || (trayOpen && itemSeen);
      if (itemActive) {
        itemGoneSince = null;
      } else if (itemSeen && !itemDone) {
        // カットイン終了と袋の点滅開始の隙間で消えないよう少し待つ
        if (itemGoneSince == null) itemGoneSince = now;
        else if (now - itemGoneSince >= 900) itemDone = true;
      }
      let next: { mode: "skill" | "item"; text: string; top: number } | null = null;
      if (itemActive && !itemDone) {
        next = {
          mode: "item",
          text: trayOpen
            ? "SPカードをタップ。使わなくてもOKよ♡"
            : "光ってる袋をタップしてね♡",
          top: guideTop(),
        };
      } else if (!skillDone) {
        next = { mode: "skill", text: STEPS["battle-fight"].wait ?? "", top: guideTop() };
      }
      setBattleGuide((prev) => {
        if (!prev && !next) return prev;
        if (prev && next && prev.mode === next.mode && prev.text === next.text
          && Math.abs(prev.top - next.top) <= 4) return prev;
        return next;
      });
    };
    tick();
    const id = window.setInterval(tick, 180);
    window.addEventListener("resize", tick);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("resize", tick);
    };
  }, [step]);
  // 操作待ちの対象が画面外なら見える所まで寄せる（デッキ保存等）
  useEffect(() => {
    if (!isWait || !def?.allow) return;
    const sel = def.glow ?? def.allow;
    const t = window.setTimeout(() => {
      const el = document.querySelector(sel);
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top < 110 || r.bottom > window.innerHeight - 8) {
        el.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    }, 450);
    return () => window.clearTimeout(t);
  }, [isWait, def, step]);
  const retryKindRef = useRef<"monster" | "item">("monster");

  const setStep = (next: string, patch: Partial<TutorialState> = {}) => {
    saveTutorialState({ step: next, ...patch });
    setStepState(next);
  };

  // 初期ステップを保存（再読み込み再開用）。
  // nda-tutorial-deck-stuck-v1: kind 変更直後に古い kind の
  // step（例: deck へ移ったのに item-done-talk）を保存し直して
  // deck-talk を上書きしないよう、step が今の kind に属する
  // ときだけ保存する。
  useEffect(() => {
    const cur = stepRef.current;
    const belongs = kind === "battle"
      ? cur.startsWith("battle-")
      : kind === "deck"
        ? cur.startsWith("deck-")
        : cur.startsWith("monster-") || cur.startsWith("item-") || cur.startsWith("summon-");
    if (belongs) saveTutorialState({ step: cur });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind]);

  // 実操作イベントで進める
  useEffect(() => {
    const onTut = (e: Event) => {
      const d = (e as CustomEvent<{ type?: string; kind?: string; name?: string }>).detail ?? {};
      const cur = stepRef.current;
      const side = cur.startsWith("item-") ? "item" : "monster";
      switch (d.type) {
        case "name-confirmed":
          if (cur === `${side}-name`) {
            setStep(`${side}-ticket`, side === "monster" ? { monsterName: d.name } : { itemName: d.name });
          }
          break;
        case "ticket-inserted":
          // nda-tutorial-cancel-ticket-v1: 旧保存で名前ステップのまま
          // 投入できてもダイヤルへ進める（詰み防止）。
          if ((cur === `${side}-ticket` || cur === `${side}-name`) && d.kind === side) setStep(`${side}-dial`);
          break;
        case "dial-done":
        case "candidates":
          if (cur === `${side}-dial`) setStep(`${side}-wait`);
          break;
        case "revealed":
          if (cur === `${side}-wait` || cur === `${side}-dial`) {
            setStep(`${side}-done-talk`, side === "monster" ? { monsterDone: true } : { itemDone: true });
          }
          break;
        case "summon-error":
          if (cur === `${side}-wait` || cur === `${side}-dial`) {
            retryKindRef.current = side;
            setStep("summon-retry-talk");
          }
          break;
        case "candidate-cancel":
          if (cur === `${side}-wait`) setStep(`${side}-ticket`);
          break;
        case "eject":
          if (cur === `${side}-dial`) setStep(`${side}-ticket`);
          break;
        case "cancel":
        case "reset":
          // nda-tutorial-cancel-ticket-v1: 生成キャンセル時は名前確定済み
          // なので名前入力へ戻さない。戻すとボタンが「上の段へ」のまま
          // 投入が名前ステップ判定で止まり、操作が効かなくなる。
          if (cur === "monster-close") setStep("item-talk");
          else if (cur === `${side}-wait`) setStep(`${side}-ticket`);
          break;
        case "deck-new":
          if (cur === "deck-new") setStep("deck-monster");
          break;
        case "deck-monster-added":
          if (cur === "deck-monster") setStep("deck-item-tab");
          break;
        case "deck-tab":
          if (cur === "deck-item-tab" && d.kind === "item") {
            const hasItem = (cards ?? []).some((c) => c.classId === "item");
            setStep(hasItem ? "deck-item" : "deck-save");
          }
          break;
        case "deck-item-added":
          if (cur === "deck-item") setStep("deck-save");
          break;
        case "deck-saved":
          if (cur === "deck-save") setStep("deck-done-talk", { deckSaved: true });
          break;
        case "battle-end":
          if (cur === "battle-fight" || cur === "battle-intro-talk" || cur === "battle-retry-intro-talk") {
            const won = !!(d as { won?: boolean }).won;
            // 敗北時は広場で説明を出さず敵だけに戻し、再挑戦の
            // 説明は次のバトル画面へ遷移してから出す。
            setStep(won ? "battle-done-talk" : "battle-enemy", { battleRetry: !won });
          }
          break;
      }
    };
    window.addEventListener("nda-tut", onTut);
    window.addEventListener("nda-name-confirmed", onTut);
    return () => {
      window.removeEventListener("nda-tut", onTut);
      window.removeEventListener("nda-name-confirmed", onTut);
    };
  }, [kind, cards]);

  // 操作待ち: 許可した所だけ反応・光る。それ以外は全面ロック。
  useEffect(() => {
    if (!isWait || !def?.allow) return;
    // nda-aikotoba-tutorial-v1 (2027-01-01 未來指示): チュートリアル中でも
    // 「データしょうきょ」の完全消去確認ダイアログは押せるようにする。
    // ダイアログは許可セレクタ（チケット等）の外にあるため、ここで
    // 常に許可へ足さないと capture のロックが「完全に消す／やめる」を止める。
    const allowSel = `${def.allow}, [data-nda-aikotoba-monster], [data-nda-orica-custom-prompt]`; // nda-orica-custom-after-v1
    const glowSel = def.glow ?? def.allow;
    const allowed = (t: EventTarget | null) =>
      t instanceof Element && !!t.closest(allowSel);
    const blockPointer = (e: Event) => {
      if (allowed(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
    };
    const blockKey = (e: KeyboardEvent) => {
      const t = e.target;
      if (t instanceof HTMLInputElement && allowed(t)) return; // 名前入力
      if (e.key === "Tab") return; // フォーカス移動だけ許可（反応は下で止める）
      if (allowed(t) && (e.key === "Enter" || e.key === " " || e.key.startsWith("Arrow"))) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
    };
    const blockScroll = (e: Event) => {
      // スクロール自体は許可（デッキ一覧）。上部・下部UI上だけ止める
      if (e.target instanceof Element && e.target.closest(".rivals-nav, .topbar")) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener("pointerdown", blockPointer, true);
    window.addEventListener("click", blockPointer, true);
    window.addEventListener("keydown", blockKey, true);
    window.addEventListener("wheel", blockScroll, { capture: true, passive: false });
    window.addEventListener("touchmove", blockScroll, { capture: true, passive: false });

    // 光る表示（対象が後から現れても付くよう監視）
    const applyGlow = () => {
      // nda-gacha-wait-lux-v1: 生成中キャンセルには点線UIを
      // 絶対に付けない（セレクタに混ざっても除外する）。
      const noGlow = (el: Element) => !!el.closest(".gacha-wait-cancel");
      document.querySelectorAll(".nda-tut-glow").forEach((el) => {
        if (!el.matches(glowSel) || noGlow(el)) el.classList.remove("nda-tut-glow");
      });
      document.querySelectorAll(glowSel).forEach((el, i) => {
        if (i < 12 && !noGlow(el)) el.classList.add("nda-tut-glow");
      });
    };
    applyGlow();
    const mo = new MutationObserver(applyGlow);
    mo.observe(document.body, { childList: true, subtree: true });
    const timer = window.setInterval(applyGlow, 600);

    // 名前入力ステップでは入力欄へフォーカス
    if (step.endsWith("-name")) {
      const t = window.setTimeout(() => {
        document.getElementById("summon-name")?.focus({ preventScroll: true });
      }, 350);
      return () => {
        window.clearTimeout(t);
        cleanup();
      };
    }
    function cleanup() {
      window.removeEventListener("pointerdown", blockPointer, true);
      window.removeEventListener("click", blockPointer, true);
      window.removeEventListener("keydown", blockKey, true);
      window.removeEventListener("wheel", blockScroll, true);
      window.removeEventListener("touchmove", blockScroll, true);
      mo.disconnect();
      window.clearInterval(timer);
      document.querySelectorAll(".nda-tut-glow").forEach((el) => el.classList.remove("nda-tut-glow"));
    }
    return cleanup;
  }, [isWait, def, step]);

  // デッキ画面の実状態とステップを合わせる（再読み込み・保存失敗対策）
  useEffect(() => {
    if (kind !== "deck") return;
    const id = window.setInterval(() => {
      const cur = stepRef.current;
      const editing = !!document.querySelector(".deck-editing-screen");
      const listing = !!document.querySelector(".deck-edit-screen");
      if (cur === "deck-new" && editing) setStep("deck-monster");
      else if ((cur === "deck-monster" || cur === "deck-item-tab" || cur === "deck-item" || cur === "deck-save") && listing && !editing) {
        setStep("deck-new");
      }
    }, 500);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind]);

  void onClose;
  const finishTalk = () => {
    if (step === "item-done-talk") {
      markTutorial("summon", "done");
      // 保存だけでなく自分の step も deck-talk へ進める。
      // 同じ実体が残っても会話が item-done-talk に戻らない。
      setStep("deck-talk");
      onStart("deck");
      return;
    }
    if (step === "deck-done-talk") {
      markTutorial("summon", "done");
      markTutorial("deck", "done");
      // 旧「バトルスキップ」済み保存の互換: バトルチュートリアルに
      // 入らず、終了扱いでストーリーへ。
      if (battleTutorialSkipped()) {
        markTutorialWelcomed();
        grantRental200();
        if (onGoStory) onGoStory();
        else onGoSummon();
        return;
      }
      setStep("battle-enemy", { battleRetry: false });
      onStart("battle");
      return;
    }
    if (step === "battle-done-talk") {
      markTutorial("summon", "done");
      markTutorial("deck", "done");
      markTutorial("battle", "done");
      markTutorialWelcomed();
      grantRental200(); // nda-rental-200-v1 チュートリアル終了でレンタル200枚付与
      // nda-tutorial-story-handoff-v1: 現象を伝えたらそのまま
      // ストーリーモードへ入る（ホームへは戻らない）。
      if (onGoStory) onGoStory();
      else onGoSummon();
      return;
    }
    if (step === "summon-retry-talk") {
      setStep(`${retryKindRef.current}-name`);
      return;
    }
    if (step === "summon-talk") {
      try { window.localStorage.removeItem(HOME_ARRIVAL_KEY); } catch { /* ignore */ }
    }
    const next = TALK_NEXT[step];
    if (next) setStep(next);
  };

  if (def?.talk) {
    if (isBattleIntroTalk && !battleIntroReady) return <KingdomPlazaScene />;
    // 王国到着直後だけ、到着セリフを広場のガチャ会話先頭に出す
    let arrival = false;
    if (step === "summon-talk") {
      try { arrival = window.localStorage.getItem(HOME_ARRIVAL_KEY) === "1"; } catch { arrival = false; }
    }
    return (
      <>
        {PLAZA_SCENE_STEPS.has(step) && <KingdomPlazaScene />}
        <ConversationWindow
          key={step}
          lines={arrival ? [HOME_ARRIVAL_LINE, ...def.talk] : def.talk}
          finishLabel={step === "item-done-talk" ? "デッキ編成へ ▼" : step === "deck-done-talk" ? "広場へ ▼" : step === "battle-done-talk" ? "ストーリーモードへ ▼" : "タップで進む ▼"}
          onFinish={finishTalk}
        />
      </>
    );
  }
  if (step === "battle-enemy") {
    // 敵は王国の広場の場面の真ん中に現れる（ホーム画面ではない）。
    // 操作できるのは敵だけ（他UIはロック効果が止める）。
    return (
      <>
        <KingdomPlazaScene />
        <div style={{ position: "fixed", inset: 0, zIndex: 94, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
          <button
            type="button"
            data-nda-tut="battle-enemy"
            aria-label="スライムたちとバトルする"
            onClick={() => {
              setStep(loadTutorialState().battleRetry ? "battle-retry-intro-talk" : "battle-intro-talk");
              onStartBattle?.();
            }}
            className="font-dot"
            style={{
              // nda-tutorial-foes-transparent-v2: カード／パネル表示に
              // せず、カードから飛び出した透過モンスターそのまま。
              pointerEvents: "auto", cursor: "pointer", border: "none",
              borderRadius: 24, padding: "18px 34px 14px", color: "#fff",
              background: "radial-gradient(circle at 50% 42%, rgba(147,51,234,0.42), rgba(30,5,55,0) 72%)",
              animation: "nda-tut-enemy-bob 1.1s ease-in-out infinite",
            }}
          >
            <style>{`@keyframes nda-tut-enemy-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}`}</style>
            <span aria-hidden="true" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 4 }}>
              <img src={monsterBeetleArt} alt="" draggable={false} style={{ width: 96, height: 120, objectFit: "contain", filter: "drop-shadow(0 0 14px rgba(220,120,255,0.85))" }} />
              <img src={tutorialSlimeArt} alt="" draggable={false} style={{ width: 130, height: 130, objectFit: "contain", filter: "drop-shadow(0 0 16px rgba(220,120,255,0.95))" }} />
              <img src={barbarianArt} alt="" draggable={false} style={{ width: 96, height: 120, objectFit: "contain", filter: "drop-shadow(0 0 14px rgba(220,120,255,0.85))" }} />
            </span>
            <span style={{ display: "block", marginTop: 6, fontSize: 20, fontWeight: 900, textShadow: "0 2px 0 #3a005c" }}>
              スライムたち
            </span>
            <span style={{ display: "block", marginTop: 2, fontSize: 14, fontWeight: 900, color: "#ffd9ff" }}>
              タップしてバトル！
            </span>
          </button>
        </div>
      </>
    );
  }
  if (step === "battle-fight") {
    // nda-tutorial-battle-guide-v1: 全員分選び終わった後と
    // SPチャンス終了後は案内帯を出さない。
    if (!battleGuide) return null;
    return (
      <WaitWindow
        key={`${battleGuide.mode}:${battleGuide.text}`}
        text={battleGuide.text}
        top={battleGuide.top}
        action={battleGuide.mode === "item" ? "SPチャンス！" : FIRST_ACTION["battle-fight"]}
        battle
      />
    );
  }
  return <WaitWindow key={step} text={def?.wait ?? ""} action={FIRST_ACTION[step]} />;
}
