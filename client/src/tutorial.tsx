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

// nda-tutorial-thorough-v1: 初めての人が迷わないよう、
// 各段で「何をするか・どこを押すか・何が起きるか」を
// 1文ずつ丁寧に案内する。
const summonSteps: Step[] = [
  {
    id: "monster-name",
    title: "モンスターの名前を入れよう",
    text: () =>
      "まずはガチャから！ このゲームは、名前を入れるとその名前のカードが生まれるよ。好きなモンスターの名前を、チケットに入力してね。ひらがなで入れても大丈夫だよ。同じ名前は、いつも同じカードになるよ。チケットは毎日100枚もらえるよ。新しいカードで1枚使って、持ってるカードは無料だよ。",
    targets: () => findAll(["#summon-name"]),
    manual: "入れた！",
    manualReady: () =>
      ((document.getElementById("summon-name") as HTMLInputElement | null)?.value ?? "").trim().length > 0,
  },
  {
    id: "monster-ticket",
    title: "上の段へ入れよう",
    text: () =>
      "名前を書いたチケットを、指でつかんでね。そのままガチャの上の段、モンスターの口までドラッグして離そう。チケットが切れて吸い込まれたら、次はダイヤルだよ。",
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
        ? "同じ名前のカードが2つあるみたい。作品名を見て、ほしい方を選んでね。"
        : "ダイヤルに指を置いて、円を描いて時計回りに回そう。ぐるっと回すと、ガチャが始まるよ。",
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
      "モンスターが生まれてるよ。絵ができるまで、ちょっと待ってね。この間はキャンセル以外、押せないよ。",
    targets: () => findAll([".gacha-wait"]),
    doneWhen: () => exists([".summon-reveal"]),
  },
  {
    id: "monster-reveal",
    title: "モンスター入手！",
    text: () =>
      "やった、モンスターを手に入れた！ この1枚が、このあとのバトルの確定枠になるよ。カードの上にある色と文字がレアリティで、NからLRまで6段階あるよ。",
    targets: () => findAll([".summon-reveal-cardcol"]),
    manual: "次へ",
  },
  {
    id: "card-detail",
    title: "カードの見方",
    text: () =>
      "カードにはHP、こうげき、ぼうぎょ、すばやさの4つの力があるよ。黄色い文字がアビリティで、バトル中に自動で発動する特別な力だよ。わざは2つあって、数字が威力だよ。あとでカードをタップすると、くわしい説明が見られるよ。わざの名前をタップすると、わざの説明が見られるよ。",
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
      "次はアイテムを引くよ。アイテムは、ガチャの下の段に入れるよ。上の段はモンスターだから、間違えないようにね。もし間違えても、「取り出す」で戻せるから大丈夫だよ。まずは「もう一度ガチャ」を押して、名前入力に戻ってね。",
    targets: () => findAll(['button[aria-label="もう一度ガチャする"]']),
    gateRead: true,
    doneWhen: () => exists(["#summon-name"]),
  },
  {
    id: "item-name",
    title: "アイテムの名前を入れよう",
    text: () =>
      "今度はアイテムの名前を、チケットに入力してね。アイテムの効果は、名前から決まるよ。たとえば「回復ポーション」なら、HPを回復するアイテムになるよ。「毒薬」なら毒、「鉄の盾」なら守りが強くなるよ。武器や防具、食べ物の名前でも大丈夫だよ。ひらがなで入れても大丈夫だよ。名前が空っぽだと進めないから、必ず何か入れてね。入れ終わったら、下の「入れた！」を押してね。",
    targets: () => findAll(["#summon-name"]),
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
      "名前を書いたチケットを、指でつかんでね。光ってる緑の枠が、入れる先だよ。ガチャの下の段、「アイテム」と書いてある口までドラッグして離そう。上の段に入れるとモンスターになっちゃうから、下の段だよ。口に近づくと音がするから、それが合図だよ。途中で離しても大丈夫だよ。もう一度つかんで運んでね。名前が消えちゃったら、書き直してから運んでね。",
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
        ? "あれ、上の段に入っちゃったね。大丈夫だよ。「取り出す」を押してね。チケットが戻ってくるから、今度は下の段へ入れ直そう。"
        : exists(['button[aria-label$="をガチャする"]'])
          ? "同じ名前のカードが2つあるみたい。作品名を見て、ほしい方を選んでね。やめたらチケットに戻るから、もう一度下の段へ入れ直してね。"
          : "下の段に入ったね。ダイヤルに指を置いて、円を描いて時計回りに回そう。中心じゃなく、外側を大きく回すと進むよ。逆向きに回しても進まないよ。途中で指を離しても、回した分は戻らないよ。続きから回せば大丈夫だよ。ぐるっと回し切ると、アイテムガチャが始まるよ。",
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
      "アイテムが生まれてるよ。絵ができるまで、ちょっと待ってね。この間はキャンセル以外、押せないよ。もし失敗の表示が出たら、「もう一度生成する」を押してね。「やめる」を押したら、名前入力に戻って最初からやり直せるよ。",
    targets: () => findAll([".gacha-wait"]),
    doneWhen: () => exists([".summon-reveal"]),
  },
  {
    id: "item-reveal",
    title: "アイテム入手！",
    text: () =>
      "アイテムも手に入れた！ 効果が名前の通りになっているか、見てみてね。モンスターとアイテム、両方そろったね。このアイテムもバトルの確定枠になるよ。次は実際にバトルしてみよう。",
    targets: () => findAll([".summon-reveal-cardcol"]),
    manual: "次へ",
  },
  {
    // nda-tutorial-item-transform-v1: アイテムによる変身の案内。
    id: "item-transform",
    title: "変身するアイテムもあるよ",
    text: () =>
      "アイテムの中には、モンスターを変身させるものもあるよ。たとえば「リザードナイト」のようなメガストーンは、対応するモンスターをメガシンカさせるよ。「進化の秘宝」は、対応するモンスターを進化させるよ。どのモンスターに対応するかは、アイテムの説明に書いてあるよ。カードの詳細を開くと、変身後の姿を先に見られるボタンが出ることもあるよ。バトルでは、アイテムチャンスが来たラウンドに変身アイテムを選んでね。次に、変身させたい味方モンスターを選ぶよ。選ぶとそのモンスターが変身して、姿も力もわざも変わるよ。対応していないモンスターには使えないから、説明をよく見て選んでね。変身はそのバトルの間だけだよ。終わったら元の姿に戻るよ。",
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
      "次はバトルだよ。画面の下に並んでいるボタンの中から、「バトル」を押してね。光っているのが「バトル」だよ。ほかのボタンは今は押せないよ。",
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
      "バトル画面に来たね。バトルには、コンピュータと戦うCPU対戦と、ほかの人と戦うオンライン対戦があるよ。まずは練習に、光っている「CPU対戦」を押してね。ほかのボタンは今は押せないよ。",
    targets: () => findAll(['button[aria-label="CPU対戦を選ぶ"]']),
    gateRead: true,
    doneWhen: () => exists([".deck-select-screen", ".foe-row"]),
  },
  {
    id: "party",
    title: "出撃チーム",
    text: () =>
      "チームはモンスター3枚と、アイテム3つで戦うよ。最初に手に入れたモンスターとアイテムが確定枠で、残りはレンタルだよ。レンタルはこのバトルだけ借りるカードだよ。あとでデッキ画面で、好きな組み合わせに変えられるよ。",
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
    text: () =>
      "準備ができたね。開始ボタンを押すと、相手のチームが登場するよ。",
    targets: () => findAll([".deck-start-btn:not(:disabled)"]),
    gateRead: true,
    doneWhen: () => exists([".foe-row", ".skill-grid"]),
  },
  {
    id: "screen",
    title: "バトル画面の見方",
    text: () =>
      "上が相手のチーム、下が自分のチームだよ。左上の数字がラウンド数だよ。勝利条件は、相手チーム全員を倒すことだよ。自分のチームが全員倒れたら負けだよ。1枚でも残っていれば、まだ戦えるよ。",
    targets: () => findAll([".foe-row", ".ally-row"]),
    manual: "わかった！",
  },
  {
    // nda-tutorial-battle-detail-v1: HPバー・ステータス・
    // アビリティ・属性相性を1文ずつ丁寧に案内する。
    id: "hpbar",
    title: "HPバーの見方",
    text: () =>
      "HPバーは、各カードの下にある横長のバーだよ。バーが長いほど元気で、攻撃を受けると短くなるよ。バーの数字が今のHPで、右側が最大HPだよ。ダメージの数字が出たあと、HPバーが減っていくよ。HPが0になると、そのカードは倒れて戦えなくなるよ。回復すると緑の数字が出て、HPバーが伸びるよ。",
    targets: () => findAll([".foe-row", ".ally-row"]),
    manual: "わかった！",
  },
  {
    id: "status",
    title: "ステータスの見方",
    text: () =>
      "カードの力は4つあるよ。HPは体力、こうげきは与えるダメージの大きさだよ。ぼうぎょは受けるダメージを減らす力だよ。すばやさは行動する順番で、大きいほど先に動くよ。バトル中は、こうげきがA、ぼうぎょがB、すばやさがSと出るよ。赤い三角が付いたら能力アップ、青い三角は能力ダウンだよ。三角の数が多いほど、変化が大きいよ。",
    targets: () => findAll([".ally-row", ".foe-row"]),
    manual: "わかった！",
  },
  {
    id: "ability-element",
    title: "アビリティと属性",
    text: () =>
      "アビリティは、カードごとに決まった特別な力だよ。黄色い文字で書いてあって、星のマークが目印だよ。条件を満たすと自動で発動して、カットインで名前が出るよ。カットインが終わってから、攻撃やダメージになるよ。カードとわざには、ファイアやウォータなどの属性があるよ。わざの属性が自分のカードの属性と同じだと、タイプ一致でダメージが1.2倍になるよ。相手の弱点の属性で攻めると、ダメージが大きくなるよ。狙いを選ぶときに出る印で、相性の良さが分かるよ。",
    targets: () => findAll([".ally-row", ".foe-row"]),
    manual: "わかった！",
  },
  {
    id: "item",
    title: "アイテムを使おう",
    text: () =>
      "バトルではアイテムも使えるよ。ただしアイテムが使えるのは、アイテムチャンスが来たラウンドだけだよ。アイテムチャンスは、毎ラウンド30パーセントの確率で来るよ。来たときは「アイテムチャンス！」のカットインが出るよ。相手にも同じ確率で来るから、相手が使うこともあるよ。アイテムは1試合に1回だけ使えるよ。チャンスが来ていたら「アイテム」を押して、確定枠のアイテムを選んでね。使う相手を選ぶアイテムもあるよ。メガストーンや進化の秘宝のような変身アイテムは、対応する味方を選ぶと、そのモンスターが変身するよ。チャンスが来ていないラウンドは、内容を見るだけだよ。そのときは、そのままわざ選びに進んでね。降臨では例外で、アイテムを全部使えるよ。",
    targets: () =>
      findAll([
        'button[aria-label="アイテム"]:not(:disabled)',
        'button[aria-label^="アイテム「"][aria-label$="を使う"]:not(:disabled)',
        ".ally-row",
        ".command-deck",
      ]),
    gateRead: true,
    doneWhen: () => {
      const btn = document.querySelector('button[aria-label="アイテム"]') as HTMLButtonElement | null;
      return (!!btn && btn.disabled) || exists(['[aria-label="勝利"]', '[aria-label="敗北"]']);
    },
  },
  {
    // nda-tutorial-lockon-v1: わざ選びの前に、赤い照準で
    // 狙う相手を実際にタップして決めさせる。
    id: "lockon",
    title: "ロックオンしよう",
    text: () =>
      "わざを選ぶ前に、狙う相手を決めるよ。赤い照準が出ている相手が、今ロックオンしている相手だよ。狙いたい相手のカードをタップすると、照準がその相手へ移るよ。単体の攻撃わざは、ロックオンした相手に当たるよ。矢印は、自分のカードから狙いへ伸びるよ。左の味方は赤、真ん中の味方は青、右の味方は緑の矢印だよ。全体わざを選ぶと、矢印が敵全員へ分かれるよ。回復や味方を助けるわざは、矢印が味方へ向くよ。わざボタンに出る「とても効く」「効く」「ふつう」「効かない」「全く効かない」は、ロックオン中の相手との相性だよ。相手を変えると、相性の印も変わるよ。狙い直したいときは、わざを選ぶ前に別の相手をタップしてね。では、狙いたい相手をタップしてみてね。",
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
    id: "skill",
    title: "わざを選ぼう",
    text: () =>
      "味方1枚ずつ、使うわざを選んでね。わざのオレンジの数字が威力だよ。威力が大きいほど、ダメージも大きいよ。ダメージは、威力と自分のこうげき、相手のぼうぎょで決まるよ。威力が「-」のわざは、回復や能力変化などの効果わざだよ。「近」は近くの攻撃、「遠」は遠くの攻撃だよ。「単」は相手1枚、「全」は相手全員に当たるよ。全体わざは威力が低めだけど、全員に当たるよ。CTはクールタイムのことだよ。CT1と書いてあるわざは、使ったあと1ラウンド待たないと使えないよ。待っている間は、そのわざは選べないよ。単体のわざは、赤い照準でロックオンした相手に当たるよ。狙い直したいときは、わざを選ぶ前に別の相手をタップしてね。矢印が出たら、狙いが合ってる合図だよ。わざ名の横の印を押すと、わざの説明が見られるよ。全部選ぶとラウンドが始まるよ。",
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
    title: "ラウンド開始！",
    text: () =>
      "すばやい順に攻撃するよ。アビリティが発動するときは、カットインで名前が出てから攻撃になるよ。黄色い星型の中のオレンジ数字がダメージだよ。緑の数字は回復だよ。ダメージのあと、相手のHPバーが減るのを見守ろう。",
    targets: () => [],
    doneWhen: () =>
      exists([".skill-grid"]) ||
      exists(['[aria-label="勝利"]', '[aria-label="敗北"]']),
  },
  {
    id: "finish",
    title: "チュートリアル完了！",
    text: () =>
      "あとは同じ繰り返しで、相手を全員倒したら勝ちだよ。集めたカードは、下の「カード」からいつでも見られるよ。デッキは「カード」の中から作って、好きな3枚で戦えるよ。下のボタンは、降臨、ガチャ、ソロプレイ、バトル、カード、ショップ、共有だよ。降臨は、強いボスに挑むスコアアタックだよ。バトルでは、ほかの人とオンライン対戦もできるよ。チケットは毎日100枚もらえるから、名前を入れてどんどん集めよう。",
    targets: () => findAll([".skill-grid"]),
    manual: "終わる",
  },
];

function initialStep(kind: TutorialKind): number {
  if (kind === "summon") return 0;
  if (exists([".skill-grid"])) return battleSteps.findIndex((s) => s.id === "item");
  if (exists([".foe-row"])) return battleSteps.findIndex((s) => s.id === "watch");
  if (exists([".deck-select-screen"])) return battleSteps.findIndex((s) => s.id === "party");
  if (exists(['button[aria-label="CPU対戦を選ぶ"]']))
    return battleSteps.findIndex((s) => s.id === "cpu");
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
    }, 28);
    return () => window.clearInterval(id);
  }, [sentence]);

  // 最後の一文以外は、表示し終わって少し読む間を置いてから
  // 自動で次へ。操作段は最後の一文まで表示されてから
  // 対象が押せる（gateRead）形を維持する。
  useEffect(() => {
    if (typing || isLast) return;
    const wait = Math.min(1900, Math.max(950, 850 + sentence.length * 30));
    const id = window.setTimeout(() => setIdx((i) => i + 1), wait);
    return () => window.clearTimeout(id);
  }, [typing, isLast, sentence]);

  return (
    <div
      className="nda-guide-bubble"
      role="status"
      aria-live="polite"
      aria-label={sentence}
      style={{ width: "100%", textAlign: "left" }}
    >
      <img src={guideSprite} alt="" aria-hidden="true" draggable={false} className="nda-guide-char" />
      <span className="font-dot nda-guide-text">
        {sentence.slice(0, shown)}
        {typing && <span aria-hidden="true" className="nda-guide-caret">▌</span>}
      </span>
    </div>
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
          text="ようこそ、ネームドットアリーナへ！ このゲームは、名前を入れるとその名前のカードが生まれるよ。モンスターとアイテムを引いて、そのままバトルまで案内するね。説明は1文ずつ、自動で進むよ。"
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
  const [extraRect, setExtraRect] = useState<Rect | null>(null);
  const [manualReady, setManualReady] = useState(false);
  const [readDone, setReadDone] = useState(false);
  const readDoneRef = useRef(false);
  const targetClickedRef = useRef(false);
  const step = steps[Math.min(stepIdx, steps.length - 1)];
  const stepRef = useRef(step);
  stepRef.current = step;
  const kindRef = useRef(kind);
  kindRef.current = kind;
  const guideRef = useRef<HTMLDivElement>(null);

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
    readDoneRef.current = false;
    targetClickedRef.current = false;
    setReadDone(false);
  }, [kind, stepIdx]);

  // 対象の位置を追跡し、画面状態で自動で次へ進む
  useEffect(() => {
    let alive = true;
    const tick = () => {
      if (!alive) return;
      const s = stepRef.current;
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
      setExtraRect(s.extraRing ? unionRect(s.extraRing()) : null);
      if (s.backWhen?.() && s.backTo) {
        const backIdx = steps.findIndex((x) => x.id === s.backTo);
        if (backIdx >= 0 && backIdx !== stepIdx) {
          setStepIdx(backIdx);
          return;
        }
      }
      // nda-tutorial-thorough-v1: 操作段は最後の一文まで
      // 読んでから対象が光る。読み飛ばし防止。
      if (s.gateRead && !readDoneRef.current) {
        setRect(null);
        setManualReady(false);
        return;
      }
      if (s.advanceOnClickSelector && targetClickedRef.current) {
        setStepIdx((i) => Math.min(i + 1, steps.length - 1));
        return;
      }
      if (s.doneWhen?.()) {
        setStepIdx((i) => Math.min(i + 1, steps.length - 1));
        return;
      }
      const targets = s.ringTargets ? s.ringTargets() : s.targets();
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

  // nda-tutorial-order-only-v1: チュートリアルの順序で今
  // 押すべきUI以外は、タップ・クリック・キー・ホイール
  // どれでも反応させない。読むだけの段（manual）では
  // ガイド以外すべて止める。名前入力の段だけ入力欄を通す。
  useEffect(() => {
    const canInteract = (t: HTMLElement | null): boolean => {
      if (!t) return false;
      if (guideRef.current?.contains(t)) return true;
      const s = stepRef.current;
      if (s.gateRead && !readDoneRef.current) return false;
      if (s.manual && !s.id.endsWith("-name")) return false;
      const targets = s.targets();
      return targets.some((el) => el === t || el.contains(t));
    };
    const block = (e: Event) => {
      const t = e.target as HTMLElement | null;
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
        ((sid === "item-name" && e.key === "Enter") ||
          (sid === "item-ticket" && (e.key === "Enter" || e.key === "ArrowUp")) ||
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

      {extraRect && step.extraLabel && (
        <div
          className="nda-guide-ring nda-guide-ring--dest"
          aria-hidden="true"
          style={{ left: extraRect.left, top: extraRect.top, width: extraRect.right - extraRect.left, height: extraRect.bottom - extraRect.top }}
        >
          <span className="nda-guide-dest-label font-dot">{step.extraLabel}</span>
        </div>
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
        <GuideBubble
          key={`${kind}-${step.id}`}
          text={step.text()}
          onAllShown={(d) => {
            readDoneRef.current = d;
            setReadDone(d);
          }}
        />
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
