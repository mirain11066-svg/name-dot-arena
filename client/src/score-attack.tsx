// スコアアタック lobby (rebuilt 2026-12-16): pick up to
// THREE cards (LR at most one, player spec 2026-12-17)
// and fight on the real CPU battle screen (battle.tsx) —
// against one enemy with infinite HP, 3 minutes
// on the clock, damage dealt is score, and a mission every
// 3 rounds extends the clock by 1 minute. This file is the
// lobby only: rules, card pick, the weekly top-100 ranking
// with your own rank, and last week's rewards.

import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import { shareRanking } from "./share-rank";
import { CardTile, SkillRubyName, StatusText } from "./card";
import ajurozakArt from "./assets/ajurozak-art.webp";
import { getCardLevel, leveledHp, scaledStats } from "./card-level"; // nda-card-level-unify-v1
import { getRankingOptIn, setRankingOptIn } from "./ranking-optin"; // nda-surume-server-v1

// nda-kourin-boss-fixed-v1 (2026-12-20): 降臨ボスは週替わりで
// 変えない。来週も邪神アジュロザークがそのまま出る。
// ランキングだけが週ごとに切り替わる。
export const KOURIN_BOSS_SPECIES = "ajurozak";
import {
  ELEMENT_COLORS,
  ELEMENT_NAMES,
  RARITY_LABEL,
  isHealSkill,
  skillMarkTextForDesc,
  skillPowerLabel,
  type Card,
} from "./game";

function playerKey(): string {
  try {
    const key = "nda-device-id-v1";
    let id = window.localStorage.getItem(key);
    if (!id) {
      id = `dev-${crypto.randomUUID()}`;
      window.localStorage.setItem(key, id);
    }
    return id;
  } catch {
    return "dev-unknown";
  }
}


// 週の残り時間 (ISO週: 月曜0時に切り替え、サーバーの
// scoreWeekKey と同じ区切り)
function weekRemainingText(now: Date): string {
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = end.getDay() || 7;
  end.setDate(end.getDate() + (8 - day));
  const ms = Math.max(0, end.getTime() - now.getTime());
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  return `${d}日 ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function TrophyMark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0, filter: "drop-shadow(0 3px 4px rgba(74,48,8,0.45))" }}>
      <path d="M14 6h20v6c0 7-4 12-10 12S14 19 14 12V6z" fill="#f4c92f" stroke="#8a5f08" strokeWidth="2.4" />
      <path d="M14 9H7c0 7 3 11 8 12M34 9h7c0 7-3 11-8 12" fill="none" stroke="#d9a441" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M24 10l1.8 3.8 4.2.5-3.1 2.9.8 4.1-3.7-2-3.7 2 .8-4.1-3.1-2.9 4.2-.5z" fill="#fff3c4" stroke="#8a5f08" strokeWidth="1.2" />
      <path d="M21 24h6l1 7h-8z" fill="#d9a441" stroke="#8a5f08" strokeWidth="2" />
      <rect x="15" y="31" width="18" height="6" rx="2" fill="#8a5f08" />
      <rect x="17" y="33" width="14" height="2" rx="1" fill="#ffe98a" />
    </svg>
  );
}

// Parchment + gold shop signs, matching the bright
// castle-town / サモン / その他 screens (was navy panels).
const panelStyle = {
  background:
    "radial-gradient(rgba(138,106,36,0.10) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(180deg, #fffaf0 0%, #f7ead0 58%, #ecd9a8 100%)",
  border: "2px solid #a87b14",
  boxShadow:
    "0 3px 0 #6e4f08, 0 12px 28px rgba(74,48,8,0.35), inset 0 1.5px 0 #fff",
} as const;

type SortKey = "power" | "atk" | "hp" | "spd";

// Fixed ember layout around the boss art (deterministic so
// it never reshuffles on re-render).
const BOSS_EMBERS = [
  { left: 6, bottom: 8, size: 7, gold: false, drift: -10, dur: 2.6, delay: 0 },
  { left: 22, bottom: 2, size: 5, gold: true, drift: 8, dur: 3.1, delay: 0.7 },
  { left: 40, bottom: 12, size: 8, gold: false, drift: -6, dur: 2.9, delay: 1.3 },
  { left: 58, bottom: 4, size: 5, gold: false, drift: 12, dur: 2.4, delay: 0.4 },
  { left: 74, bottom: 10, size: 7, gold: true, drift: -12, dur: 3.3, delay: 1.8 },
  { left: 90, bottom: 6, size: 6, gold: false, drift: 6, dur: 2.7, delay: 1.0 },
  { left: 14, bottom: 26, size: 4, gold: true, drift: -8, dur: 3.0, delay: 2.2 },
  { left: 84, bottom: 30, size: 4, gold: false, drift: 10, dur: 2.5, delay: 1.6 },
] as const;

export function ScoreAttackView({
  cards,
  playerName,
  onClose,
  onStart,
}: {
  cards: Card[];
  playerName: string;
  onClose: () => void;
  onStart: (cards: Card[], itemIds: number[]) => void;
}) {
  const queryClient = useQueryClient();
  const [pickedIds, setPickedIds] = useState<number[]>([]);
  const [pickedItemIds, setPickedItemIds] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortKey>("power");
  // 降臨のデッキ選びは専用画面 (2026-12-17): lobby から
  // 「デッキを選ぶ」「1枚ずつ選ぶ」で全画面の選択画面を開く。
  const [screen, setScreen] = useState<"lobby" | "deck" | "pick" | "ranking">("lobby");
  const [claimMsg, setClaimMsg] = useState<string | null>(null);
  const [bossMovesOpen, setBossMovesOpen] = useState(false);
  const [openDeckRank, setOpenDeckRank] = useState<number | null>(null); // nda-kourin-ranking-deck-v1
  const [now, setNow] = useState(() => new Date());
  const [rankingOptIn, setRankingOptInState] = useState(getRankingOptIn); // nda-surume-server-v1
  const [reduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(t);
  }, []);
  // 降臨でもデッキを選べる (2026-12-17): picking a saved
  // deck fills the 3-card + item slots below; manual card
  // taps afterwards clear the deck highlight.
  const [pickedDeckId, setPickedDeckId] = useState<number | null>(null);
  const [deckMsg, setDeckMsg] = useState<string | null>(null);
  const decksQuery = useQuery({
    queryKey: ["decks"],
    queryFn: () => api.listDecks({}),
  });
  const savedDecks = decksQuery.data?.decks ?? [];

  const ranking = useQuery({
    queryKey: ["scoreAttack", playerKey()],
    queryFn: () => api.scoreAttackRanking({ playerKey: playerKey() }),
  });

  const claim = useMutation({
    mutationFn: async () =>
      await api.claimScoreAttackReward({
        playerKey: playerKey(),
        playerName: playerName.slice(0, 16),
      }),
    onSuccess: (res) => {
      if (res.claimed) {
        setClaimMsg(
          `先週${res.rank}位の報酬を受け取ったよ！ ${res.cards.join("・")}${res.title ? `／称号「${res.title}」` : ""}`,
        );
        void queryClient.invalidateQueries();
      } else if (res.rank !== null) {
        setClaimMsg(`先週の報酬は受け取り済みだよ（先週${res.rank}位）`);
      } else {
        setClaimMsg("先週は参加していないから、受け取る報酬はないよ。今週がんばろう！");
      }
    },
    onError: (e) =>
      setClaimMsg(
        e instanceof Error ? `報酬の受け取りに失敗したよ（${e.message}）` : "報酬の受け取りに失敗したよ",
      ),
  });

  const monsters = useMemo(() => {
    const list = cards.filter((c) => c.classId !== "item");
    const q = search.trim();
    const filtered = q
      ? list.filter((c) => c.name.includes(q) || c.epithet.includes(q))
      : list;
    const key = (c: Card) => {
      const st = scaledStats(c, getCardLevel(c.id).lv); // nda-card-level-unify-v1
      return sort === "atk" ? st.atk : sort === "hp" ? st.hp : sort === "spd" ? st.spd : Math.max(c.skill1Power, c.skill2Power);
    };
    return [...filtered].sort((a, b) => key(b) - key(a));
  }, [cards, search, sort]);

  const pickedCards = pickedIds
    .map((id) => cards.find((c) => c.id === id))
    .filter((c): c is Card => c != null);
  const picked = pickedCards[0] ?? null;
  // Apply a saved deck under 降臨 rules: up to 3 monsters,
  // LR (splr) at most one, bonus items up to 3. Anything
  // that does not fit is trimmed and explained, never
  // silently dropped; an unusable deck changes nothing.
  const applyDeck = (deck: (typeof savedDecks)[number]) => {
    const byId = new Map(cards.map((c) => [c.id, c] as const));
    const notes: string[] = [];
    const members = deck.cardIds
      .map((id) => byId.get(id))
      .filter((c): c is Card => c != null && c.classId !== "item");
    if (members.length < deck.cardIds.length)
      notes.push("持っていないカードは外したよ");
    const chosen: Card[] = [];
    let lrUsed = false;
    for (const c of members) {
      if (chosen.length >= 3) {
        notes.push("降臨は3枚までだから、4枚目以降は外したよ");
        break;
      }
      if (c.rarity === "lr" && lrUsed) {
        notes.push(`LRは1枚までだから「${c.name}」は外したよ`);
        continue;
      }
      if (c.rarity === "lr") lrUsed = true;
      chosen.push(c);
    }
    if (chosen.length === 0) {
      setDeckMsg(`「${deck.name}」は出撃できるカードがないから使えないよ。デッキ編成でカードを入れてね。`);
      return;
    }
    const items = deck.itemIds
      .map((id) => byId.get(id))
      .filter((c): c is Card => c != null && c.classId === "item")
      .slice(0, 3);
    if (items.length < deck.itemIds.length)
      notes.push("持ち込めないSPカードは外したよ");
    setPickedIds(chosen.map((c) => c.id));
    setPickedItemIds(items.map((c) => c.id));
    setPickedDeckId(deck.id);
    setDeckMsg(
      `「${deck.name}」で出撃準備OK！${notes.length ? `（${notes.join("／")}）` : ""}`,
    );
  };
  const togglePicked = (card: Card) => {
    setPickedDeckId(null);
    setPickedIds((prev) => {
      if (prev.includes(card.id)) return prev.filter((id) => id !== card.id);
      if (prev.length >= 3) return prev;
      // LR (splr) は1枚まで.
      if (
        card.rarity === "lr" &&
        prev.some((id) => cards.find((c) => c.id === id)?.rarity === "lr")
      )
        return prev;
      return [...prev, card.id];
    });
  };
  const myRank = ranking.data?.rank ?? null;
  const myBest = ranking.data?.best ?? null;
  // 降臨ランキング共有 (nda-rank-share-v1)
  const [shareMsg, setShareMsg] = useState<string | null>(null);
  const shareKourinRanking = async () => {
    const top = ranking.data?.top ?? [];
    const lines = [
      ...top.slice(0, 3).map((r) => `${r.rank}位 ${r.name}　${r.score.toLocaleString()}`),
      myRank !== null
        ? `★ ${playerName}　${myRank.toLocaleString()}位・${(myBest ?? 0).toLocaleString()}`
        : `★ ${playerName}　今週未参加`,
    ];
    const text = `【ネームドットアリーナ】降臨ランキング${myRank !== null ? `、${playerName}は${myRank.toLocaleString()}位（スコア${(myBest ?? 0).toLocaleString()}）！` : "に挑戦中！"}${top[0] ? ` 1位は${top[0].name}（${top[0].score.toLocaleString()}）` : ""}`;
    const res = await shareRanking({ title: "降臨ランキング", lines, text });
    setShareMsg(res === "copied" ? "ランキングをコピーしたよ！" : res === "failed" ? "共有できなかったよ" : null);
  };


  const pickedDeck = savedDecks.find((d) => d.id === pickedDeckId);
  // 降臨ボーナス (2026-12-17): items come from the chosen deck
  // and are all usable in battle, so there is no item picker
  // here -- only the bonus banner plus the brought item names.
  const broughtItems = pickedItemIds
    .map((id) => cards.find((c) => c.id === id))
    .filter((c): c is Card => c != null && c.classId === "item");
  const itemBonus = (
    <div className="kourin-items rounded-2xl px-3.5 py-2"
      role="note"
      aria-label={`降臨ボーナス：SPカードすべて使用可能${broughtItems.length ? `。持ち込みSPカードは${broughtItems.map((c) => c.name).join("、")}` : ""}`}>
      <p className="font-dot text-[15px] font-black leading-tight text-[#7a2d00]">
        ★ 降臨ボーナス：SPカードすべて使用可能
      </p>
      {broughtItems.length > 0 ? (
        <div className="kourin-item-row mt-1.5 flex gap-1.5 overflow-x-auto pb-0.5" aria-hidden="true">
          {broughtItems.map((c) => (
            <span key={c.id}
              className="font-dot flex min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-lg px-3 text-[12.5px] font-bold"
              style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)", color: "#2a1c00", border: "2px solid #8a5f08" }}>
              {c.name}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
  return (
    <div className={`kourin-screen deck-select-screen relative mx-auto flex w-full max-w-3xl flex-col px-4 lg:max-w-[1440px] lg:px-8 ${screen === "lobby" ? "kourin-lobby" : "kourin-select-screen"}`} data-kourin-screen={screen}
      style={{ height: "calc(var(--app-h, 100dvh) - 156px - var(--shell-bottom, 0px))", minHeight: 0, overflow: "hidden", paddingBottom: 6 }}
      onContextMenu={(e) => e.preventDefault()}>
      <div className="kourin-backrow flex shrink-0 items-center justify-between pt-1">
        <button type="button" onClick={screen === "lobby" ? onClose : () => setScreen("lobby")} aria-label={screen === "lobby" ? "降臨を閉じてモード選択に戻る" : "選択を終えて降臨画面に戻る"}
          className="kourin-back font-dot min-h-[38px] rounded-xl px-4 text-[14px] font-bold text-[#6b4d12] transition-transform duration-150 active:scale-95"
          style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }}>{screen === "lobby" ? "← モード選択" : "← 降臨に戻る"}</button>
        {<span className="font-dot rounded-full px-4 py-2 text-[14px]"
          style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)", color: "#231a02", border: "2px solid #a87b14", boxShadow: "0 0 16px rgba(244,201,47,0.55)" }}>{screen === "deck" ? "デッキ選択" : screen === "pick" ? "カード選択" : screen === "ranking" ? "ランキング" : "降臨"}</span>}
      </div>
      {screen === "lobby" && <h2 className="kourin-title font-dot mt-1 shrink-0 text-center">今週のスコアアタック</h2>}
      {screen === "lobby" && <p className="kourin-desc mx-auto mt-1 w-full max-w-[720px] shrink-0 text-center text-[13px] font-bold leading-snug text-[#fff3c8]" role="note">3分間でボスに与えたダメージがスコアだよ。3ラウンドごとのミッションを達成すると残り時間が1分延びるよ。SPカードは全部使えるよ。</p>}

      {/* Boss panel: name + card details only (2026-12-17).
          Rule chips and rank live elsewhere; the boss art is
          as large as the panel allows without hiding the UI. */}
      {screen === "lobby" && <div className="kourin-boss mx-auto mt-1.5 flex w-full max-w-[720px] shrink-0 items-center gap-3 rounded-2xl px-3 py-2"
        data-kourin-boss={KOURIN_BOSS_SPECIES} role="img" aria-label="今週のボス 邪神アジュロザーク。来週も同じボスが出る。HPは無限でHP？？？表示。属性ダークネス・ホラー、こうげき48、すばやさ38。アビリティ邪神のオーラで1ラウンドに2回行動し、ブレイブ属性がとても効きやすい。わざはアジュロラッシュ、たぎる、邪神のおたけび、邪眼">
        <span className="relative shrink-0" aria-hidden="true">
          <img src={ajurozakArt} alt="" aria-hidden="true" className="kourin-boss-art"
            style={{ width: "clamp(118px, 30vw, 248px)", height: "clamp(92px, calc(var(--app-h, 100dvh) * 0.17), 196px)" }} />
          {/* 邪気の火の粉: purple/gold embers drifting up off
              the boss so the panel feels alive (2026-12-17).
              Skipped entirely under prefers-reduced-motion. */}
          {!reduceMotion && BOSS_EMBERS.map((e, i) => (
            <span key={i} className="kourin-boss-ember pointer-events-none absolute rounded-full"
              style={{
                left: `${e.left}%`, bottom: `${e.bottom}%`,
                width: e.size, height: e.size,
                background: e.gold
                  ? "radial-gradient(circle,#fff3c4 0%,#f4c92f 55%,rgba(244,201,47,0) 100%)"
                  : "radial-gradient(circle,#e9d5ff 0%,#a855f7 55%,rgba(168,85,247,0) 100%)",
                ["--ko-drift" as string]: `${e.drift}px`,
                animation: `ko-spark-rise ${e.dur}s ease-out ${e.delay}s infinite`,
              }} />
          ))}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-dot text-[19px] font-black leading-tight text-white sm:text-[23px]">邪神アジュロザーク</p>
          <p className="mt-1 text-[12.5px] font-bold leading-snug text-[#ddd6fe] sm:text-[13.5px]">
            ダークネス・ホラー<br />
            HP？？？（無限）／こうげき48／すばやさ38
          </p>
          <p className="mt-1 text-[11.5px] font-bold leading-snug text-[#f3e8ff] sm:text-[12.5px]">
            邪神のオーラ：2回行動
          </p>
          <p className="mt-1.5">
            <span className="font-dot inline-block rounded-full px-2.5 py-0.5 text-[11.5px] font-black text-[#2a1c00] sm:text-[12.5px]"
              style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)", border: "1.5px solid #8a5f08", boxShadow: "0 0 12px rgba(244,201,47,0.55), inset 0 1.5px 0 #fff" }}>
              弱点：ブレイブ属性がとても効く
            </span>
          </p>
          <p className="mt-1 hidden text-[11.5px] font-bold leading-snug text-[#c4b5fd] sm:block">
            アジュロラッシュ50×5全体／たぎる／邪神のおたけび100全体／邪眼250
          </p>
          <button type="button" onClick={() => setBossMovesOpen(true)} aria-label="邪神アジュロザークのわざ1から4の詳細を見る"
            className="font-dot mt-1.5 rounded-full px-3 py-1 text-[12px] font-black text-white"
            style={{ background: "linear-gradient(180deg,#7e22ce,#581c87)", border: "1.5px solid #d8b4fe", boxShadow: "0 0 12px rgba(168,85,247,0.55), inset 0 1.5px 0 rgba(255,255,255,0.35)" }}>
            わざ詳細
          </button>
        </div>
      </div>}

      {bossMovesOpen && (
        <div className="nda-boss-moves-v1 fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4" role="dialog" aria-label="邪神アジュロザークのわざ詳細" onClick={() => setBossMovesOpen(false)}>
          <div className="relative max-h-[calc(var(--app-h,_100dvh)_*_0.88)] w-full max-w-md overflow-y-auto rounded-3xl px-5 py-4" style={{ background: "linear-gradient(180deg,#2e1065,#120826)", border: "2px solid #a855f7", boxShadow: "0 0 34px rgba(168,85,247,0.55)" }} onClick={(e) => e.stopPropagation()}>
            <button type="button" aria-label="詳細を閉じる" onClick={() => setBossMovesOpen(false)} className="nda-detail-redx-v1" style={{ position: "absolute", top: 8, right: 8, zIndex: 7, width: 36, height: 36, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(180deg,#ff7a6b,#e0231a 55%,#a8120c)", border: "2px solid #5c0a06", boxShadow: "0 3px 0 #5c0a06, inset 0 2px 0 rgba(255,255,255,0.55)", color: "#fff", fontSize: 18, fontWeight: 900, lineHeight: 1, cursor: "pointer" }}>✕</button>
            <img src={ajurozakArt} alt="" aria-hidden="true" className="mx-auto max-h-[calc(var(--app-h,_100dvh)_*_0.24)] w-auto object-contain" style={{ filter: "drop-shadow(0 10px 22px rgba(0,0,0,0.85)) drop-shadow(0 0 26px rgba(147,51,234,0.6))" }} />
            <p className="font-dot mt-1 text-center text-[20px] font-black text-white">邪神アジュロザーク</p>
            <p className="mt-1 text-center text-[12.5px] font-bold text-[#ddd6fe]">ダークネス・ホラー／HP？？？（無限）／こうげき48／すばやさ38</p>
            <div className="mt-3">
              <p className="text-[12px] font-bold text-[#c4b5fd]">アビリティ</p>
              <p className="font-dot text-[16px] font-black" style={{ color: "#b5e048" }}>★邪神のオーラ</p>
              <p className="text-[13.5px] leading-relaxed text-[#ede9fe]">1ラウンドに2回行動する。各行動でわざをランダムに選ぶ。ブレイブ属性のわざがとても効きやすい。</p>
            </div>
            {[
              { name: "アジュロラッシュ", power: "50×5", element: "ダークネス", desc: "相手全体へランダムに合計5回攻撃する。1ヒットにつき10%の確率で恐怖状態にする。" },
              { name: "たぎる", power: "-", element: "ダークネス", desc: "邪神の力がたぎり、こうげきが1段階アップする。" },
              { name: "邪神のおたけび", power: "100", element: "ホラー・全体", desc: "邪神の咆哮で敵全体を打つ。25%の確率ですくみ状態にする。" },
              { name: "邪眼", power: "250", element: "ホラー・単体", desc: "三つの邪眼で敵1体を打つ。40%の確率で石化状態にする。" },
            ].map((sk, i) => (
              <div key={sk.name} className="mt-3.5">
                <p className="text-[12px] font-bold text-[#c4b5fd]">わざ{i + 1}</p>
                <p className="text-[15px] font-bold text-white"><SkillRubyName name={sk.name} /><span className="font-dot ml-2 font-black text-[#ff9a3d]">{sk.power}</span><span className="ml-2 text-[12px] font-bold text-[#ddd6fe]">{sk.element}</span></p>
                <p className="text-[13.5px] leading-relaxed text-[#ede9fe]"><StatusText text={sk.desc} /></p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Chosen party, same as CPU deck select */}
      {screen !== "ranking" && <div className="prebattle-panel kourin-team mx-auto mt-2 w-full max-w-[430px] shrink-0 lg:max-w-[400px]">
        <div className="prebattle-panel-head text-[14px]">参加バトルチーム</div>
        <div className="px-3 py-2.5">
          <div className="deck-party-row mx-auto grid w-full max-w-[318px] grid-cols-3 gap-2 sm:max-w-[430px] lg:max-w-[400px]" aria-label="出撃パーティ">
            {[0, 1, 2].map((slot) => {
              const c = pickedCards[slot];
              if (!c) return (
                <div key={slot} className="kourin-empty-slot flex flex-col items-center justify-center rounded-2xl text-[11px] font-bold" aria-hidden="true">
                  <span className="font-dot text-[20px] leading-none">{slot + 1}</span>空き枠
                </div>
              );
              return (
                <div key={`${slot}-${c.id}`} className="party-slot party-slot--filled relative block" style={{ filter: "drop-shadow(0 6px 16px rgba(74,48,8,0.45))" }}>
                  <span aria-hidden="true" className="font-dot absolute -left-1 -top-1 z-10 flex h-6 w-6 items-center justify-center rounded-full text-[13px]"
                    style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)", color: "#2a1c00", boxShadow: "0 0 10px rgba(244,201,47,0.8), 0 2px 5px rgba(0,0,0,0.5)" }}>{slot + 1}</span>
                  <CardTile fighter={c} selected />
                </div>
              );
            })}
          </div>
          <div className="kourin-item-slots" aria-label="持ち込みSPカード枠">
            {[0, 1, 2].map((slot) => {
              const it = broughtItems[slot];
              return (
                <span key={slot} className={it ? "kourin-item-slot kourin-item-slot--filled" : "kourin-item-slot"}>
                  <b>{slot + 1}</b>{it ? it.name : "SP空き枠"}
                </span>
              );
            })}
          </div>
          <p className="mt-1.5 truncate text-center font-dot text-[12.5px] text-[#5a3d05]" role="status">
            {pickedCards.length > 0
              ? `${pickedDeck ? `「${pickedDeck.name}」` : "選んだカード"}で出撃準備OK！${pickedItemIds.length > 0 ? ` SPカード${pickedItemIds.length}枚持ち込み` : ""}`
              : screen === "lobby" ? "デッキを選んで出撃しよう" : "下から選ぼう"}
          </p>
        </div>
      </div>}
      {deckMsg && <p className="kourin-deckmsg mx-auto mt-1 w-full max-w-[720px] shrink-0 text-center text-[12px] font-bold leading-snug text-[#1e7d32]" role="status" aria-live="polite">{deckMsg}</p>}

      {screen === "lobby" && <div className="kourin-tabs kourin-entry mx-auto mt-2 grid w-full max-w-[720px] shrink-0 grid-cols-3 gap-2" aria-label="降臨の選択画面を開く">
        {([{ key: "deck", label: "デッキを選ぶ" }, { key: "pick", label: "1枚ずつ選ぶ" }, { key: "ranking", label: "ランキング" }] as const).map((t) => (
          <button key={t.key} type="button" onClick={() => setScreen(t.key)}
            aria-label={`${t.label}の専用画面を開く`} className="font-dot min-h-[44px] rounded-xl text-[14px] font-bold transition-transform duration-150 active:scale-95"
            style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#6b4d12", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }}>
            {t.label}
          </button>
        ))}
      </div>}

      {screen === "lobby" && (
        <div className="mx-auto mt-2 w-full max-w-[720px] shrink-0 rounded-2xl px-3 py-2" data-nda-ranking-optin="v1"
          style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", border: "2px solid #b98d2f" }}>
          <div className="flex items-center justify-between gap-2">
            <span className="font-dot text-[14px] font-black text-[#6b4d12]">ランキング登録（任意）</span>
            <button type="button" role="switch" aria-checked={rankingOptIn}
              aria-label="ランキング登録のオンオフ"
              onClick={() => setRankingOptInState(setRankingOptIn(!rankingOptIn))}
              className="font-dot min-h-[40px] min-w-[92px] rounded-xl text-[14px] font-black active:scale-95"
              style={rankingOptIn
                ? { background: "linear-gradient(180deg,#9fe8b0,#3ecf5a)", color: "#123d1a", border: "2px solid #1e7d32" }
                : { background: "#fffdf4", color: "#7a6a45", border: "2px solid #c9b078" }}>
              {rankingOptIn ? "ON 登録する" : "OFF 登録しない"}
            </button>
          </div>
          <p className="mt-1 text-[12px] leading-relaxed text-[#6b4d12]">
            ONの時だけ、プレイヤー名・スコア・使ったカード名3枚をサーバーへ送ってランキングに公開するよ。OFFでも降臨の報酬ジュエルはもらえるよ。
          </p>
        </div>
      )}

      {(screen === "lobby" || screen === "deck") && <div className="kourin-items-wrap mx-auto mt-2 w-full max-w-[720px] shrink-0">{itemBonus}</div>}

      {/* ハイスコア (2026-12-18, nda-kourin-highscore-v1):
          スマホは降臨ボーナスと降臨開始の間、PCは右カラムの
          空き位置に今週の自己ベストをドパに表示。 */}
      {screen === "lobby" && (
        <div className="kourin-highscore mx-auto mt-2 w-full max-w-[720px] shrink-0" role="status"
          aria-label={ranking.isPending ? "ハイスコア確認中" : myRank !== null ? `今週のハイスコア ${(myBest ?? 0).toLocaleString()}、${myRank.toLocaleString()}位` : "今週のハイスコアはまだない"}>
          <span className="kourin-highscore-trophy" aria-hidden="true"><TrophyMark size={40} /></span>
          <span className="kourin-highscore-main">
            <span className="kourin-highscore-label font-dot">★ ハイスコア ★</span>
            <span className="kourin-highscore-score font-dot">
              {ranking.isPending ? "確認中…" : myRank !== null ? (myBest ?? 0).toLocaleString() : "まだ未参加"}
            </span>
          </span>
          {myRank !== null && !ranking.isPending ? (
            <span className="kourin-highscore-rank font-dot">{myRank.toLocaleString()}位</span>
          ) : null}
        </div>
      )}

      {screen !== "lobby" && <div className="deck-scroll-list kourin-scroll mt-2 min-h-0 flex-1 pb-2" aria-label="降臨の選択一覧"
        style={screen === "ranking" ? { overflow: "hidden", display: "flex", flexDirection: "column" } : undefined}>
        {screen === "ranking" ? (
          <div className="rank-board mx-auto flex min-h-0 w-full max-w-[760px] flex-1 flex-col overflow-hidden rounded-[22px]"
            style={{ background: "linear-gradient(180deg,#bfe6ff 0%,#e8f6ff 34%,#fff6dd 100%)", border: "3px solid #a87b14", boxShadow: "0 4px 0 #6e4f08, 0 16px 36px rgba(74,48,8,0.4), inset 0 2px 0 #fff" }}>
            {/* 巻物看板 */}
            <div className="rank-sign relative shrink-0 px-3 pb-1 pt-1.5 sm:px-5">
              <div className="relative flex items-center justify-center gap-1 rounded-2xl px-2 py-1 sm:gap-3"
                style={{ background: "radial-gradient(rgba(138,106,36,0.12) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(180deg,#fffaf0,#f7ead0 60%,#ecd9a8)", border: "2.5px solid #a87b14", boxShadow: "0 3px 0 #6e4f08, inset 0 2px 0 #fff" }}>
                <span aria-hidden="true" className="absolute -left-1.5 top-1/2 h-[86%] w-3 -translate-y-1/2 rounded-full" style={{ background: "linear-gradient(90deg,#8a1f1f,#c22e0c 45%,#7a1503)", border: "1.5px solid #5a0f02" }} />
                <span aria-hidden="true" className="absolute -right-1.5 top-1/2 h-[86%] w-3 -translate-y-1/2 rounded-full" style={{ background: "linear-gradient(90deg,#7a1503,#c22e0c 55%,#8a1f1f)", border: "1.5px solid #5a0f02" }} />
                <TrophyMark size={26} />
                <h3 className="font-dot text-center leading-[1.05]" aria-label="スコアアタック ランキング、今週の降臨、上位100位">
                  <span className="text-[19px] font-black tracking-wide sm:text-[23px]"
                    style={{ color: "#f4b92f", WebkitTextStroke: "2px #4a3200", textShadow: "0 3px 0 #8a5f08, 0 5px 10px rgba(74,48,8,0.45)" }}>スコアアタック</span>
                  <span className="ml-2 text-[19px] font-black tracking-[0.12em] sm:text-[23px]"
                    style={{ color: "#f4b92f", WebkitTextStroke: "2px #4a3200", textShadow: "0 3px 0 #8a5f08, 0 5px 10px rgba(74,48,8,0.45)" }}>ランキング</span>
                </h3>
                <TrophyMark size={26} />
              </div>
              <p aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-0 flex justify-between text-[15px] text-[#f4b92f]" style={{ textShadow: "0 1.5px 0 #8a5f08" }}>
                <span>★ ★</span><span>★ ★</span>
              </p>
            </div>

            {/* 紫のリーグ帯 */}
            <div className="flex shrink-0 flex-wrap items-center gap-x-2.5 gap-y-0.5 px-3 py-1 sm:px-5"
              style={{ background: "repeating-linear-gradient(45deg, rgba(255,255,255,0.14) 0 10px, transparent 10px 20px), linear-gradient(90deg,#6d28d9,#a855f7 55%,#7c3aed)", borderTop: "2px solid #4c1d95", borderBottom: "2px solid #4c1d95" }}>
              <span className="font-dot text-[15px] font-black tracking-wide text-white sm:text-[16px]" style={{ textShadow: "0 2px 0 #4c1d95, 0 3px 6px rgba(0,0,0,0.4)" }}>
                ★ 今週の降臨リーグ
              </span>
              <span className="font-dot rounded-full px-3 py-0.5 text-[12px] font-bold text-[#4a3200]" role="status"
                style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #8a5f08" }}>
                {ranking.isPending ? "確認中…" : `参加 ${(ranking.data?.total ?? 0).toLocaleString()}人・上位100位`}
              </span>
              <button type="button" onClick={() => void shareKourinRanking()} aria-label="降臨ランキングを共有する"
                className="font-dot ml-auto min-h-[32px] rounded-full px-3.5 text-[12px] font-bold text-white transition-transform duration-150 active:scale-95"
                style={{ background: "linear-gradient(180deg,#f06292,#c2185b)", border: "2px solid #880e4f", boxShadow: "0 2.5px 0 #5e0936, inset 0 1.5px 0 rgba(255,255,255,0.55)", textShadow: "0 1.5px 0 rgba(0,0,0,0.4)" }}>
                共有
              </button>
              <button type="button" onClick={() => claim.mutate()} disabled={claim.isPending} aria-label="先週のスコアアタック報酬を受け取る"
                className="font-dot min-h-[32px] rounded-full px-3.5 text-[12px] font-bold text-[#2a1c00] transition-transform duration-150 active:scale-95 disabled:opacity-50"
                style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)", border: "2px solid #8a5f08", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }}>
                {claim.isPending ? "受け取り中…" : "先週の報酬"}
              </button>
            </div>
            {claimMsg && <p className="shrink-0 px-4 pt-2 text-center text-[13px] font-bold leading-snug text-[#1e7d32]" role="status" aria-live="polite">{claimMsg}</p>}
            {shareMsg && <p className="shrink-0 px-4 pt-2 text-center text-[13px] font-bold leading-snug text-[#c2185b]" role="status" aria-live="polite">{shareMsg}</p>}

            {/* 一覧（内スクロール） */}
            <div className="rank-list min-h-0 flex-1 overflow-y-auto px-3 py-2 sm:px-5" style={{ overscrollBehavior: "contain", touchAction: "pan-y" }} aria-label="今週のランキング一覧">
              {ranking.isPending ? (
                <p className="py-8 text-center text-[15px] font-bold text-[#6b4d12]" role="status">読み込み中…</p>
              ) : ranking.isError ? (
                <div className="py-8 text-center">
                  <p className="text-[15px] font-bold text-[#b3261e]" role="alert">ランキングを読み込めなかったよ。</p>
                  <button type="button" onClick={() => void ranking.refetch()} aria-label="ランキングをもう一度読み込む"
                    className="font-dot mt-3 min-h-[46px] rounded-xl px-6 text-[15px] font-bold text-[#6b4d12]"
                    style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }}>もう一度読み込む</button>
                </div>
              ) : (ranking.data?.top.length ?? 0) === 0 ? (
                <p className="py-8 text-center text-[15px] font-bold leading-relaxed text-[#6b4d12]">今週はまだ誰も挑戦していないよ。<br />最初の1位を狙おう！</p>
              ) : (
                <ol className="flex flex-col gap-1.5 pt-1">
                  {ranking.data!.top.map((row) => {
                    const mine = myRank === row.rank && myBest === row.score;
                    const medal = row.rank === 1
                      ? { bg: "linear-gradient(180deg,#fff3c4,#ffd76a 55%,#f4b92f)", edge: "#b8860b", badge: "linear-gradient(180deg,#ffe98a,#e8a91c)", label: "1位" }
                      : row.rank === 2
                        ? { bg: "linear-gradient(180deg,#ffffff,#e2e8f0 55%,#cbd5e1)", edge: "#64748b", badge: "linear-gradient(180deg,#f8fafc,#94a3b8)", label: "2位" }
                        : row.rank === 3
                          ? { bg: "linear-gradient(180deg,#ffe4c4,#f0b27a 55%,#d9822b)", edge: "#9a3412", badge: "linear-gradient(180deg,#fdba74,#c2410c)", label: "3位" }
                          : null;
                    return (
                      <li key={row.rank} aria-current={mine ? "true" : undefined}
                        className="rank-row relative flex items-center gap-2.5 rounded-2xl py-1.5 pl-3 pr-3.5 sm:gap-3 sm:pl-4"
                        style={{
                          background: mine
                            ? "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(180deg,#ffd9a0,#ffb35c 58%,#f58a2a)"
                            : medal ? medal.bg : "linear-gradient(180deg,#fffdf6,#fff3d9)",
                          border: `2.5px solid ${mine ? "#c2410c" : medal ? medal.edge : "#d8b45a"}`,
                          boxShadow: mine
                            ? "0 3px 0 #9a3412, 0 0 22px rgba(245,138,42,0.65), inset 0 2px 0 #fff"
                            : `0 3px 0 ${medal ? medal.edge : "#b98d2f"}, inset 0 2px 0 #fff`,
                        }}>
                        <span className="font-dot absolute -top-2 left-3 rounded-full px-2.5 py-px text-[12.5px] font-black text-white"
                          style={{ background: medal ? medal.badge : "linear-gradient(180deg,#3b82f6,#1d4ed8)", border: `1.5px solid ${medal ? medal.edge : "#1e3a8a"}`, textShadow: "0 1.5px 0 rgba(0,0,0,0.45)", boxShadow: "0 2px 5px rgba(0,0,0,0.3)" }}>
                          {row.rank}位
                        </span>
                        <span aria-hidden="true" className="rank-icon font-dot mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[16px] font-black text-white sm:h-10 sm:w-10"
                          style={{
                            background: medal ? medal.badge : "linear-gradient(180deg,#7dd3fc,#0284c7)",
                            border: `2px solid ${medal ? medal.edge : "#075985"}`,
                            textShadow: "0 2px 0 rgba(0,0,0,0.4)", boxShadow: "inset 0 2px 0 rgba(255,255,255,0.7), 0 3px 6px rgba(74,48,8,0.35)",
                          }}>
                          {row.rank <= 3 ? "★" : (row.name.trim().charAt(0) || "?")}
                        </span>
                        <span className="min-w-0 flex-1 pt-1">
                          <span className="rank-name block truncate text-[14px] font-black leading-tight text-[#3a2c08] sm:text-[15px]">
                            {row.name}{mine ? <span className="font-dot ml-1.5 rounded-full bg-[#c2410c] px-2 py-px align-middle text-[10.5px] font-bold text-white">あなた</span> : null}
                          </span>
                          <span className="rank-score font-dot block truncate text-[20px] font-black leading-[1.05] tracking-wide sm:text-[23px]"
                            style={{ color: "#f59e0b", WebkitTextStroke: "1.4px #7a3c00", textShadow: "0 2.5px 0 #8a5f08, 0 4px 8px rgba(122,60,0,0.35)" }}>
                            {row.score.toLocaleString()}
                          </span>
                          <button type="button" aria-label={`${row.rank}位のデッキを見る`} aria-expanded={openDeckRank === row.rank}
                            onClick={() => setOpenDeckRank(openDeckRank === row.rank ? null : row.rank)}
                            className="font-dot mt-1 rounded-full px-2.5 py-0.5 text-[11px] font-black text-white"
                            style={{ background: "linear-gradient(180deg,#38bdf8,#0369a1)", border: "1.5px solid #075985", textShadow: "0 1px 0 rgba(0,0,0,0.4)" }}>
                            デッキ{openDeckRank === row.rank ? "▲" : "▼"}
                          </button>
                          {openDeckRank === row.rank && (
                            <span className="mt-1 block text-[12.5px] font-bold leading-snug text-[#5b4306]">
                              {(row.deck?.length ? row.deck.join("／") : "デッキ未記録")}
                            </span>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>

            {/* 下部固定バー: 残り時間＋自分のスコア/順位 */}
            <div className="rank-selfbar flex shrink-0 items-center gap-2 px-3 py-1.5 sm:px-5"
              style={{ background: "repeating-linear-gradient(45deg, rgba(255,255,255,0.16) 0 12px, transparent 12px 24px), linear-gradient(180deg,#ffd76a,#f4a92f)", borderTop: "2.5px solid #a87b14", boxShadow: "inset 0 2px 0 #fff3c4" }}>
              <div className="flex min-w-0 flex-col justify-center" role="timer" aria-label={`今週の残り時間 ${weekRemainingText(now)}`}>
                <span className="font-dot text-[11px] font-black leading-none text-[#7a3c00]">のこり</span>
                <span className="font-dot whitespace-nowrap text-[19px] font-black leading-[1.05] text-white sm:text-[22px]"
                  style={{ WebkitTextStroke: "1.6px #4a3200", textShadow: "0 3px 0 #8a5f08" }}>{weekRemainingText(now)}</span>
              </div>
              <div className="ml-auto flex min-w-0 flex-1 flex-wrap items-center gap-x-2.5 gap-y-0 rounded-xl px-3 py-1 sm:max-w-[420px]"
                style={{ background: "linear-gradient(180deg,#fffdf6,#fff3d9)", border: "2px solid #a87b14", boxShadow: "inset 0 2px 0 #fff" }} role="status"
                aria-label={myRank !== null ? `あなた、${playerName}、スコア ${(myBest ?? 0).toLocaleString()}、${myRank.toLocaleString()}位` : "あなたは今週まだ未参加"}>
                <p className="max-w-[110px] truncate text-[12.5px] font-black leading-tight text-[#3a2c08]">{playerName}</p>
                <p className="flex items-baseline gap-1.5 leading-tight">
                  <span className="font-dot shrink-0 rounded-full px-2 py-px text-[10.5px] font-bold text-white" style={{ background: "linear-gradient(180deg,#38bdf8,#0284c7)" }}>スコア</span>
                  <span className="font-dot truncate text-[15px] font-black text-[#4a3200] sm:text-[17px]">{ranking.isPending ? "確認中…" : myRank !== null ? (myBest ?? 0).toLocaleString() : "未参加"}</span>
                </p>
                <p className="flex items-baseline gap-1.5 leading-tight">
                  <span className="font-dot shrink-0 rounded-full px-2 py-px text-[10.5px] font-bold text-white" style={{ background: "linear-gradient(180deg,#818cf8,#4f46e5)" }}>じゅんい</span>
                  <span className="font-dot text-[14px] font-black text-[#4a3200]">{ranking.isPending ? "…" : myRank !== null ? `${myRank.toLocaleString()}位` : "—"}</span>
                </p>
              </div>
            </div>
          </div>
        ) : screen === "deck" ? (
          <>
            {decksQuery.isPending && <p className="py-6 text-center text-[13px] font-bold text-[#6b4d12]" role="status">デッキ読み込み中…</p>}
            {!decksQuery.isPending && savedDecks.length === 0 && (
              <div className="mx-auto w-full max-w-[720px] rounded-2xl px-4 py-5 text-center" style={panelStyle}>
                <p className="font-dot text-[15px] font-bold text-[#4a3200]">ないよ</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#6b4d12]">「カード」タブのデッキ編成で組むか、「1枚ずつ選ぶ」から選ぼう。</p>
              </div>
            )}
            <div className="deck-list-grid grid gap-2.5 lg:grid-cols-2">
              {savedDecks.map((deck) => {
                const byId = new Map(cards.map((c) => [c.id, c] as const));
                const members = deck.cardIds.map((id) => byId.get(id)).filter((c): c is Card => c != null && c.classId !== "item");
                const items = deck.itemIds.map((id) => byId.get(id)).filter((c): c is Card => c != null && c.classId === "item");
                const chosen = pickedDeckId === deck.id;
                const lrCount = members.filter((c) => c.rarity === "lr").length;
                const totalHp = members.reduce((a, c) => a + leveledHp(c), 0); // nda-card-level-unify-v1
                return (
                  <button key={deck.id} type="button" disabled={members.length === 0} onClick={() => applyDeck(deck)} aria-pressed={chosen}
                    aria-label={members.length > 0 ? `デッキ「${deck.name}」を出撃させる。${members.map((c) => c.name).join("、")}` : `デッキ「${deck.name}」は出撃できるカードがない`}
                    className="kourin-deck-panel w-full min-w-0 overflow-hidden rounded-2xl p-3 text-left transition-all duration-200 active:scale-[0.98] disabled:opacity-50"
                    style={chosen
                      ? { background: "linear-gradient(180deg,#fff6d8,#ffe98a 60%,#f4c92f)", border: "3px solid #a87b14", boxShadow: "0 0 0 2px #fff3b0, 0 4px 0 #6e4f08, 0 12px 26px rgba(74,48,8,0.40), inset 0 1.5px 0 #fff" }
                      : { background: "linear-gradient(180deg,#fffaf0,#f7ead0 60%,#ecd9a8)", border: "2px solid #a87b14", boxShadow: "0 3px 0 #6e4f08, 0 10px 24px rgba(74,48,8,0.32), inset 0 1.5px 0 #fff" }}
                    data-chosen={chosen || undefined}>
                    <span className="flex min-w-0 items-baseline justify-between gap-2">
                      <span className="font-dot min-w-0 truncate text-[16px] font-bold text-[#4a3200]">{chosen ? "★ " : ""}{deck.name}</span>
                      <span className="font-dot shrink-0 text-[11px] text-[#8a6d2f]">{members.length}枚・合計HP{totalHp}{items.length > 0 ? `・SPカード${Math.min(items.length, 3)}` : ""}</span>
                    </span>
                    <span className="mt-2 flex min-w-0 items-start gap-2">
                      {[0, 1, 2].map((i) => {
                        const member = members[i];
                        return member ? (
                          <span key={i} className="block w-[64px] shrink-0"><CardTile fighter={member} selected={chosen} /></span>
                        ) : (
                          <span key={i} aria-hidden="true" className="kourin-empty-thumb flex w-[64px] shrink-0 items-center justify-center rounded-lg font-dot text-[16px]">＋</span>
                        );
                      })}
                      <span className="min-w-0 flex-1 pt-0.5">
                        {members.map((c) => (
                          <span key={c.id} className="flex items-baseline gap-1 text-[11.5px] font-bold leading-snug text-[#4a3a14]">
                            <span className="min-w-0 flex-1 truncate pt-0.5 leading-normal"><SkillRubyName name={c.name} cardName /></span>
                            <span className="font-dot shrink-0 text-[10px] text-[#8a6d2f]">HP{leveledHp(c)}</span>
                          </span>
                        ))}
                        {members.length === 0 && <span className="text-[11.5px] font-bold text-[#8a6d2f]">カードが入っていないよ</span>}
                        {lrCount > 1 && <span className="mt-1 block text-[10.5px] font-bold text-[#b45309]">LR2枚以上：選ぶと1枚に調整</span>}
                        {items.length > 0 && <span className="mt-1 block truncate text-[10.5px] font-bold text-[#8a5f08]">SP: {items.slice(0, 3).map((c, i) => <span key={c.id}>{i > 0 ? " / " : ""}<SkillRubyName name={c.name} cardName /></span>)}</span>}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="mx-auto w-full max-w-[960px]">
            <div className="flex flex-wrap items-center gap-2">
              <label className="sr-only" htmlFor="score-card-search">カード名で検索</label>
              {/* nda-polish-kourin-search-clear-v1: 検索語を1タップ/Escで消せるように */}
              <span className="relative min-w-0 flex-1">
                <input id="score-card-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="名前で検索" aria-label="カード名で検索"
                  autoComplete="off" autoCapitalize="off" autoCorrect="off" enterKeyHint="search"
                  onKeyDown={(e) => { if (e.key === "Escape" && search) { e.preventDefault(); setSearch(""); } }}
                  className={`font-dot min-h-[46px] w-full min-w-0 rounded-xl pl-3.5 text-[15px] text-[#3a2c08] outline-none placeholder:text-[#9a7b3a] ${search ? "pr-11" : "pr-3.5"}`}
                  style={{ background: "linear-gradient(180deg,#fffdf2,#fff6dd)", border: "2px solid #b98d2f", boxShadow: "inset 0 2px 6px rgba(138,106,36,0.22)", caretColor: "#b96f06" }} />
                {search && (
                  <button type="button" onClick={() => setSearch("")} aria-label="検索をクリア"
                    className="font-dot absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[15px] font-black text-[#6b4d12] transition-transform duration-150 active:scale-90"
                    style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", border: "1.5px solid #b98d2f", boxShadow: "0 1.5px 0 #6e4f08" }}>×</button>
                )}
              </span>
              <span className="sr-only" role="status" aria-live="polite">{search ? `${monsters.length}枚` : ""}</span>
              <div className="flex gap-1.5" role="group" aria-label="並び替え">
                {([{ key: "power", label: "威力順" }, { key: "atk", label: "攻順" }, { key: "hp", label: "HP順" }, { key: "spd", label: "速順" }] as const).map((o) => (
                  <button key={o.key} type="button" onClick={() => setSort(o.key)} aria-label={`${o.label}に並び替える`} aria-pressed={sort === o.key}
                    className="font-dot min-h-[46px] rounded-xl px-3 text-[13px]"
                    style={sort === o.key
                      ? { background: "linear-gradient(180deg,#ffe98a,#f4c92f 58%,#e8a91c)", color: "#4a3200", border: "2px solid #8a5f08", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }
                      : { background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#6b4d12", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }}>{o.label}</button>
                ))}
              </div>
            </div>
            {monsters.length === 0 ? (
              <p className="mt-4 text-center text-[14px] font-bold text-[#6b4d12]">「{search}」に合うカードはないよ。</p>
            ) : (
              <div className="mt-3 grid grid-cols-3 gap-2.5 pb-2 sm:grid-cols-4 lg:grid-cols-6">
                {monsters.map((card) => {
                  const selected = pickedIds.includes(card.id);
                  const color = ELEMENT_COLORS[card.elementId] ?? "#94a3b8";
                  const species = card.appearance.species ?? undefined;
                  return (
                    <button key={card.id} type="button" onClick={() => togglePicked(card)} aria-pressed={selected}
                      aria-label={`${card.name}を選ぶ。HP${leveledHp(card)}、こうげき${scaledStats(card, getCardLevel(card.id).lv).atk}、すばやさ${scaledStats(card, getCardLevel(card.id).lv).spd}`}
                      className="block w-full rounded-2xl text-left"
                      style={selected ? { boxShadow: "0 0 0 3px #ffd76a, 0 0 22px rgba(255,215,106,0.75)" } : undefined}>
                      <span className="block w-full"><CardTile fighter={card} selected={selected} /></span>
                      <span className="mt-1 block rounded-lg bg-[#fff6dd]/90 px-1 py-1 text-center text-[11px] leading-snug text-[#4a3a14]">
                        <span className="font-dot inline-block rounded-full px-1.5 py-px text-[10.5px] font-bold text-[#3a2c08]" style={{ background: `${color}40`, border: `1px solid ${color}` }}>{ELEMENT_NAMES[card.elementId] ?? card.elementId}</span>{" "}
                        HP{leveledHp(card)}・攻{scaledStats(card, getCardLevel(card.id).lv).atk}・速{scaledStats(card, getCardLevel(card.id).lv).spd}
                        <br />
                        <span style={{ color: isHealSkill(card.skill1Name) ? "#4d7c0f" : "#c2410c" }}><SkillRubyName name={card.skill1Name} /> {skillPowerLabel(card.skill1Name, card.skill1Power, species)} {skillMarkTextForDesc(card.skill1Name, species, 1, card.skill1Desc, card.skill1Power)}</span>
                        <br />
                        <span style={{ color: isHealSkill(card.skill2Name) ? "#4d7c0f" : "#c2410c" }}><SkillRubyName name={card.skill2Name} /> {skillPowerLabel(card.skill2Name, card.skill2Power, species)} {skillMarkTextForDesc(card.skill2Name, species, 2, card.skill2Desc, card.skill2Power)}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>}

      {screen === "deck" || screen === "pick" ? (
      <button type="button" onClick={() => setScreen("lobby")}
        aria-label={pickedCards.length > 0 ? `選んだ${pickedCards.length}枚で決定して降臨画面に戻る` : "選ばずに降臨画面に戻る"}
        className={`font-dot deck-start-btn kourin-start kourin-decide z-20 mx-auto mt-2 min-h-[56px] w-full max-w-xl shrink-0 rounded-2xl text-[19px] text-white ${pickedCards.length > 0 ? "battle-start-ready" : ""}`}
        style={{
          background: pickedCards.length > 0 ? "linear-gradient(180deg,#fda04b,#f4532a 55%,#c22e0c)" : "linear-gradient(180deg,#cbb27a,#a8894a)",
          border: "2px solid rgba(255,233,168,0.85)",
          textShadow: "0 2px 0 rgba(0,0,0,0.45)",
        }}>
        {pickedCards.length === 0 ? "選ばずに戻る" : `この${pickedCards.length}枚で決定！`}
      </button>
      ) : (
      <button type="button" disabled={pickedCards.length === 0}
        onClick={() => onStart(pickedCards, pickedItemIds)}
        aria-label={pickedCards.length > 0 ? `選んだ${pickedCards.length}枚で降臨を開始する` : "デッキを選んで降臨開始"}
        className={`font-dot deck-start-btn kourin-start z-20 mx-auto mt-2 min-h-[56px] w-full shrink-0 rounded-2xl text-[19px] text-white ${screen === "ranking" ? "kourin-start--ranking max-w-[760px]" : "max-w-xl"} ${pickedCards.length > 0 ? "battle-start-ready" : ""}`}
        style={{
          background: pickedCards.length > 0 ? "linear-gradient(180deg,#fda04b,#f4532a 55%,#c22e0c)" : "linear-gradient(180deg,#cbb27a,#a8894a)",
          border: "2px solid rgba(255,233,168,0.85)",
          textShadow: "0 2px 0 rgba(0,0,0,0.45)",
        }}>
        {pickedCards.length === 0 ? "デッキを選んで降臨開始" : `降臨開始！（${pickedCards.length}枚・SPカード${pickedItemIds.length}つ）`}
      </button>
      )}
    </div>
  );
}
