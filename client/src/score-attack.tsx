// スコアアタック lobby (rebuilt 2026-12-16): pick up to
// THREE cards (LR at most one, player spec 2026-12-17)
// and fight on the real CPU battle screen (battle.tsx) —
// against one enemy with infinite HP, 3 minutes
// on the clock, damage dealt is score, and a mission every
// 3 rounds extends the clock by 1 minute. This file is the
// lobby only: rules, card pick, the weekly top-100 ranking
// with your own rank, and last week's rewards.

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import { CardTile } from "./card";
import ajurozakArt from "./assets/ajurozak-art.webp";
import {
  ELEMENT_COLORS,
  ELEMENT_NAMES,
  RARITY_LABEL,
  isHealSkill,
  skillMarkTextFor,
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
  const [tab, setTab] = useState<"deck" | "pick" | "ranking">("deck");
  const [claimMsg, setClaimMsg] = useState<string | null>(null);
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
    const key = (c: Card) =>
      sort === "atk"
        ? c.atk
        : sort === "hp"
          ? c.hp
          : sort === "spd"
            ? c.spd
            : Math.max(c.skill1Power, c.skill2Power);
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
      if (c.rarity === "splr" && lrUsed) {
        notes.push(`LRは1枚までだから「${c.name}」は外したよ`);
        continue;
      }
      if (c.rarity === "splr") lrUsed = true;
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
      notes.push("持ち込めないアイテムは外したよ");
    setPickedIds(chosen.map((c) => c.id));
    setPickedItemIds(items.map((c) => c.id));
    setPickedDeckId(deck.id);
    setDeckMsg(
      `「${deck.name}」で出撃準備OK！${notes.length ? `（${notes.join("／")}）` : ""}下でカードやアイテムを足したり外したりもできるよ。`,
    );
  };
  const togglePicked = (card: Card) => {
    setPickedDeckId(null);
    setPickedIds((prev) => {
      if (prev.includes(card.id)) return prev.filter((id) => id !== card.id);
      if (prev.length >= 3) return prev;
      // LR (splr) は1枚まで.
      if (
        card.rarity === "splr" &&
        prev.some((id) => cards.find((c) => c.id === id)?.rarity === "splr")
      )
        return prev;
      return [...prev, card.id];
    });
  };
  const myRank = ranking.data?.rank ?? null;
  const myBest = ranking.data?.best ?? null;


  const pickedDeck = savedDecks.find((d) => d.id === pickedDeckId);
  const itemCards = cards.filter((c) => c.classId === "item");
  const itemPicker = (
    <div className="kourin-items rounded-2xl px-4 py-3" style={panelStyle}>
      <p className="font-dot text-[13.5px] font-bold text-[#7a5200]">
        ボーナス：アイテムを3つまで持ち込めるよ（{pickedItemIds.length}/3）
      </p>
      {itemCards.length === 0 ? (
        <p className="mt-1.5 text-[13px] text-[#6b4d12]">まだアイテムを持っていないよ。</p>
      ) : (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {itemCards.map((c) => {
            const on = pickedItemIds.includes(c.id);
            return (
              <button key={c.id} type="button" aria-pressed={on}
                aria-label={`アイテム「${c.name}」を${on ? "外す" : "持ち込む"}`}
                onClick={() => { setPickedDeckId(null); setPickedItemIds((prev) => on ? prev.filter((id) => id !== c.id) : prev.length >= 3 ? prev : [...prev, c.id]); }}
                className="font-dot min-h-[40px] rounded-lg px-3 text-[12.5px] font-bold"
                style={on ? { background: "linear-gradient(180deg,#ffe98a,#f4b92f)", color: "#2a1c00", border: "2px solid #8a5f08" } : { background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#6b4d12", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }}>
                {c.name}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
  return (
    <div className="kourin-screen deck-select-screen relative mx-auto flex w-full max-w-3xl flex-col px-4 lg:max-w-[1440px] lg:px-8"
      onContextMenu={(e) => e.preventDefault()}>
      <div className="flex shrink-0 items-center justify-between pt-1">
        <button type="button" onClick={onClose} aria-label="降臨を閉じてモード選択に戻る"
          className="kourin-back font-dot min-h-[40px] rounded-xl px-4 text-[14px]">← モード選択</button>
        <span className="font-dot rounded-full px-4 py-2 text-[14px]"
          style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)", color: "#231a02", border: "2px solid #a87b14", boxShadow: "0 0 16px rgba(244,201,47,0.55)" }}>降臨</span>
      </div>
      <h2 className="kourin-title font-dot mt-1 shrink-0 text-center">デッキを選んで出撃！</h2>

      {/* Boss strip: compact so the deck select fits one screen */}
      <div className="kourin-boss mx-auto mt-1.5 flex w-full max-w-[720px] shrink-0 items-center gap-3 rounded-2xl px-3 py-2"
        role="img" aria-label="今週のボス 邪神アジュロザーク。ダークネス・ホラー、こうげき48、すばやさ38。3枚まで、LR1枚まで、制限時間3分、ミッション達成で1分延長、アイテム3つまで、ブレイブわざはスコア2倍">
        <img src={ajurozakArt} alt="" aria-hidden="true" className="kourin-boss-art" />
        <div className="min-w-0 flex-1">
          <p className="font-dot truncate text-[15px] leading-tight text-white">今週のボス　邪神アジュロザーク</p>
          <p className="truncate text-[11.5px] font-bold text-[#ddd6fe]">ダークネス・ホラー／こうげき48／すばやさ38／2回行動</p>
          <p className="mt-0.5 flex flex-wrap gap-1 text-[10.5px] font-bold" aria-hidden="true">
            {["3枚・LR1枚まで","3分","ミッションで+1分","アイテム3つ","ブレイブ2倍"].map((t) => (
              <span key={t} className="rounded-full px-2 py-px" style={{ background: "rgba(255,233,168,0.92)", color: "#4a3200" }}>{t}</span>
            ))}
          </p>
        </div>
        <span className="font-dot shrink-0 rounded-full px-2.5 py-1 text-[11.5px] font-bold text-[#5a3d05]"
          style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f" }} role="status">
          {ranking.isPending ? "順位確認中…" : myRank !== null ? `今週${myRank.toLocaleString()}位` : "今週未参加"}
        </span>
      </div>

      {/* Chosen party, same as CPU deck select */}
      <div className="prebattle-panel kourin-team mx-auto mt-2 w-full max-w-[430px] shrink-0 lg:max-w-[400px]">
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
          <p className="mt-1.5 truncate text-center font-dot text-[12.5px] text-[#5a3d05]" role="status">
            {pickedCards.length > 0
              ? `${pickedDeck ? `「${pickedDeck.name}」` : "選んだカード"}で出撃準備OK！${pickedItemIds.length > 0 ? ` アイテム${pickedItemIds.length}枚持ち込み` : ""}`
              : "下のデッキをタップして選ぼう"}
          </p>
        </div>
      </div>
      {deckMsg && <p className="mx-auto mt-1 w-full max-w-[720px] shrink-0 text-center text-[12px] font-bold leading-snug text-[#1e7d32]" role="status" aria-live="polite">{deckMsg}</p>}

      <div className="mx-auto mt-2 grid w-full max-w-[720px] shrink-0 grid-cols-3 gap-2" role="tablist" aria-label="降臨の表示切り替え">
        {([{ key: "deck", label: "デッキを選ぶ" }, { key: "pick", label: "1枚ずつ選ぶ" }, { key: "ranking", label: "ランキング" }] as const).map((t) => (
          <button key={t.key} type="button" role="tab" aria-selected={tab === t.key} onClick={() => setTab(t.key)}
            aria-label={`${t.label}を表示する`} className="font-dot min-h-[44px] rounded-xl text-[14px] font-bold transition-transform duration-150 active:scale-95"
            style={tab === t.key
              ? { background: "linear-gradient(180deg,#ffe98a,#f4b92f)", color: "#2a1c00", border: "2px solid #8a5f08", boxShadow: "0 2.5px 0 #6e4f08, 0 0 16px rgba(255,215,106,0.65), inset 0 1.5px 0 #fff" }
              : { background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#6b4d12", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="deck-scroll-list kourin-scroll mt-2.5 min-h-0 flex-1 pb-2" aria-label="降臨の選択一覧">
        {tab === "ranking" ? (
          <div className="mx-auto w-full max-w-[720px] rounded-2xl px-4 py-3.5" style={panelStyle}>
            <h3 className="font-dot text-[17px] text-[#7a5200]">今週のランキング（上位100位）</h3>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="font-dot rounded-full px-3 py-1 text-[13px] font-bold text-[#5a3d05]" style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f" }} role="status">
                {ranking.isPending ? "今週の順位を確認中…" : myRank !== null ? `今週 ${myRank.toLocaleString()}位（ベスト ${(myBest ?? 0).toLocaleString()}）` : "今週はまだ未参加"}
              </span>
              <button type="button" onClick={() => claim.mutate()} disabled={claim.isPending} aria-label="先週のスコアアタック報酬を受け取る"
                className="font-dot min-h-[40px] rounded-full px-4 text-[13px] text-[#2a1c00] disabled:opacity-50" style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)", border: "2px solid #8a5f08" }}>
                {claim.isPending ? "受け取り中…" : "先週の報酬を受け取る"}
              </button>
            </div>
            {claimMsg && <p className="mt-2 text-[13.5px] font-bold leading-relaxed text-[#1e7d32]" role="status" aria-live="polite">{claimMsg}</p>}
            <p className="mt-2 text-[12px] leading-relaxed text-[#6b4d12]">報酬：参加者全員に特別カード、上位100位に追加の特別カード、1〜3位には特別称号が贈られるよ（週の終わりに集計）。倒れないボスに与えたダメージがスコア。3ラウンドごとのミッション達成で1分延長、敵はアイテムを使わないよ。</p>
            {ranking.isPending ? (
              <p className="mt-3 text-[14px] text-[#6b4d12]" role="status">読み込み中…</p>
            ) : ranking.isError ? (
              <div className="mt-3">
                <p className="text-[14px] font-bold text-[#b3261e]" role="alert">ランキングを読み込めなかったよ。</p>
                <button type="button" onClick={() => void ranking.refetch()} aria-label="ランキングをもう一度読み込む"
                  className="font-dot mt-2 min-h-[44px] rounded-xl px-5 text-[14px] font-bold text-[#6b4d12]"
                  style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }}>もう一度読み込む</button>
              </div>
            ) : (ranking.data?.top.length ?? 0) === 0 ? (
              <p className="mt-3 text-[14px] leading-relaxed text-[#6b4d12]">今週はまだ誰も挑戦していないよ。最初の1位を狙おう！</p>
            ) : (
              <ol className="mt-2 flex flex-col">
                {ranking.data!.top.map((row) => {
                  const mine = myRank === row.rank && myBest === row.score;
                  return (
                    <li key={row.rank} className="flex items-center gap-3 border-b border-[#d8b45a] py-2 last:border-b-0"
                      style={mine ? { background: "rgba(255,215,106,0.35)", borderRadius: 8 } : undefined}>
                      <span className="font-dot w-12 shrink-0 text-center text-[15px] font-bold"
                        style={{ color: row.rank === 1 ? "#b8860b" : row.rank === 2 ? "#64748b" : row.rank === 3 ? "#b45309" : "#8a6d2f" }}>{row.rank}位</span>
                      <span className="min-w-0 flex-1 truncate text-[14.5px] font-bold text-[#4a3200]">{row.name}{mine ? "（あなた）" : ""}</span>
                      <span className="font-dot shrink-0 text-[15px] font-bold text-[#8a5f08]">{row.score.toLocaleString()}</span>
                    </li>
                  );
                })}
              </ol>
            )}
            {myRank !== null && myRank > 100 && (
              <p className="font-dot mt-3 rounded-xl px-3.5 py-2.5 text-[14px] font-bold text-[#4a3200]"
                style={{ background: "linear-gradient(180deg,#ffe98a,#f4c92f)", border: "2px solid #a87b14" }} role="status">
                あなたの順位：{myRank.toLocaleString()}位（ベスト {(myBest ?? 0).toLocaleString()}）
              </p>
            )}
          </div>
        ) : tab === "deck" ? (
          <>
            {decksQuery.isPending && <p className="py-6 text-center text-[13px] font-bold text-[#6b4d12]" role="status">デッキ読み込み中…</p>}
            {!decksQuery.isPending && savedDecks.length === 0 && (
              <div className="mx-auto w-full max-w-[720px] rounded-2xl px-4 py-5 text-center" style={panelStyle}>
                <p className="font-dot text-[15px] font-bold text-[#4a3200]">まだデッキがないよ</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#6b4d12]">「カード」タブのデッキ編成で組むか、「1枚ずつ選ぶ」から選ぼう。</p>
              </div>
            )}
            <div className="deck-list-grid grid gap-2.5 lg:grid-cols-2">
              {savedDecks.map((deck) => {
                const byId = new Map(cards.map((c) => [c.id, c] as const));
                const members = deck.cardIds.map((id) => byId.get(id)).filter((c): c is Card => c != null && c.classId !== "item");
                const items = deck.itemIds.map((id) => byId.get(id)).filter((c): c is Card => c != null && c.classId === "item");
                const chosen = pickedDeckId === deck.id;
                const lrCount = members.filter((c) => c.rarity === "splr").length;
                const totalHp = members.reduce((a, c) => a + c.hp, 0);
                return (
                  <button key={deck.id} type="button" disabled={members.length === 0} onClick={() => applyDeck(deck)} aria-pressed={chosen}
                    aria-label={members.length > 0 ? `デッキ「${deck.name}」を出撃させる。${members.map((c) => c.name).join("、")}` : `デッキ「${deck.name}」は出撃できるカードがない`}
                    className="kourin-deck-panel w-full min-w-0 overflow-hidden rounded-2xl p-3 text-left transition-all duration-200 active:scale-[0.98] disabled:opacity-50"
                    data-chosen={chosen || undefined}>
                    <span className="flex min-w-0 items-baseline justify-between gap-2">
                      <span className="font-dot min-w-0 truncate text-[16px] font-bold text-[#4a3200]">{chosen ? "★ " : ""}{deck.name}</span>
                      <span className="font-dot shrink-0 text-[11px] text-[#8a6d2f]">{members.length}枚・合計HP{totalHp}{items.length > 0 ? `・アイテム${Math.min(items.length, 3)}` : ""}</span>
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
                            <span className="min-w-0 flex-1 truncate">{c.name}</span>
                            <span className="font-dot shrink-0 text-[10px] text-[#8a6d2f]">HP{c.hp}</span>
                          </span>
                        ))}
                        {members.length === 0 && <span className="text-[11.5px] font-bold text-[#8a6d2f]">カードが入っていないよ</span>}
                        {lrCount > 1 && <span className="mt-1 block text-[10.5px] font-bold text-[#b45309]">LR2枚以上：選ぶと1枚に調整</span>}
                        {items.length > 0 && <span className="mt-1 block truncate text-[10.5px] font-bold text-[#8a5f08]">アイテム: {items.slice(0, 3).map((c) => c.name).join(" / ")}</span>}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mx-auto mt-2.5 w-full max-w-[720px]">{itemPicker}</div>
          </>
        ) : (
          <div className="mx-auto w-full max-w-[960px]">
            <div className="flex flex-wrap items-center gap-2">
              <label className="sr-only" htmlFor="score-card-search">カード名で検索</label>
              <input id="score-card-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="名前で検索" aria-label="カード名で検索"
                className="font-dot min-h-[46px] min-w-0 flex-1 rounded-xl px-3.5 text-[15px] text-[#3a2c08] outline-none placeholder:text-[#9a7b3a]"
                style={{ background: "linear-gradient(180deg,#fffdf2,#fff6dd)", border: "2px solid #b98d2f", boxShadow: "inset 0 2px 6px rgba(138,106,36,0.22)", caretColor: "#b96f06" }} />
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
            <div className="mt-2.5">{itemPicker}</div>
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
                      aria-label={`${card.name}を選ぶ。HP${card.hp}、こうげき${card.atk}、すばやさ${card.spd}`}
                      className="block w-full rounded-2xl text-left"
                      style={selected ? { boxShadow: "0 0 0 3px #ffd76a, 0 0 22px rgba(255,215,106,0.75)" } : undefined}>
                      <span className="block w-full"><CardTile fighter={card} selected={selected} /></span>
                      <span className="mt-1 block rounded-lg bg-[#fff6dd]/90 px-1 py-1 text-center text-[11px] leading-snug text-[#4a3a14]">
                        <span className="font-dot inline-block rounded-full px-1.5 py-px text-[10.5px] font-bold text-[#3a2c08]" style={{ background: `${color}40`, border: `1px solid ${color}` }}>{ELEMENT_NAMES[card.elementId] ?? card.elementId}</span>{" "}
                        HP{card.hp}・攻{card.atk}・速{card.spd}
                        <br />
                        <span style={{ color: isHealSkill(card.skill1Name) ? "#4d7c0f" : "#c2410c" }}>{card.skill1Name} {skillPowerLabel(card.skill1Name, card.skill1Power, species)} {skillMarkTextFor(card.skill1Name, species)}</span>
                        <br />
                        <span style={{ color: isHealSkill(card.skill2Name) ? "#4d7c0f" : "#c2410c" }}>{card.skill2Name} {skillPowerLabel(card.skill2Name, card.skill2Power, species)} {skillMarkTextFor(card.skill2Name, species)}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <button type="button" disabled={pickedCards.length === 0}
        onClick={() => onStart(pickedCards, pickedItemIds)}
        aria-label={pickedCards.length > 0 ? `選んだ${pickedCards.length}枚で降臨を開始する` : "デッキを選んで降臨開始"}
        className={`font-dot deck-start-btn kourin-start z-20 mx-auto mt-2 min-h-[56px] w-full max-w-xl shrink-0 rounded-2xl text-[19px] text-white ${pickedCards.length > 0 ? "battle-start-ready" : ""}`}
        style={{
          background: pickedCards.length > 0 ? "linear-gradient(180deg,#fda04b,#f4532a 55%,#c22e0c)" : "linear-gradient(180deg,#cbb27a,#a8894a)",
          border: "2px solid rgba(255,233,168,0.85)",
          textShadow: "0 2px 0 rgba(0,0,0,0.45)",
        }}>
        {pickedCards.length === 0 ? "デッキを選んで降臨開始" : `降臨開始！（${pickedCards.length}枚）`}
      </button>
    </div>
  );
}
