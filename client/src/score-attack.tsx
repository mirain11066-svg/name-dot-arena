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
  const [tab, setTab] = useState<"pick" | "ranking">("pick");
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

  return (
    <div
      className="relative mx-auto w-full max-w-3xl overflow-y-auto px-4 pb-6 pt-5 lg:max-w-5xl"
      style={{ height: "calc(100dvh - 138px)", touchAction: "pan-y" }}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-dot text-[11px] tracking-[0.35em] text-[#7a5200]">
            KOURIN / SCORE ATTACK
          </p>
          <h2
            className="font-dot text-[26px] leading-tight text-[#4a3200] sm:text-[32px]"
            style={{ textShadow: "0 2px 0 #fff, 0 0 18px rgba(255,215,106,0.8)" }}
          >
            降臨
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="スコアアタックを閉じてモード選択に戻る"
          className="font-dot min-h-[44px] shrink-0 rounded-full px-4 text-[14px] font-bold text-[#6b4d12]"
          style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }}
        >
          もどる
        </button>
      </div>

      <div className="mt-3 rounded-2xl px-4 py-3.5" style={panelStyle}>
        <div className="score-rule-row" aria-hidden="true"><span><b>3枚まで</b>味方3体・LR1枚まで</span><span><b>ボス</b>倒れない</span><span><b>3分</b>ダメージ＝スコア</span><span><b>+1分</b>ミッション達成</span></div>
        <ul className="flex flex-col gap-1.5 text-[14px] leading-relaxed text-[#4a3a14]">
          <li>
            ・味方<b className="text-[#4a3200]">3枚まで</b>（LRは<b className="text-[#4a3200]">1枚まで</b>）で、倒れないボス1体に挑むよ。与えたダメージがそのままスコアになるんだ。
          </li>
          <li>
            ・制限時間は<b className="text-[#4a3200]">3分</b>。3ラウンドごとにミッション（回復する／指定ダメージ／弱点を突く／場を変える）が出て、そのラウンドで達成すると<b className="text-[#1e7d32]">1分延長</b>！
          </li>
          <li>・味方のHPが0になるか、時間切れで終了。スコアは週間ランキングに登録されるよ。</li>
          <li>・今週のボーナス：アイテムを<b className="text-[#1e7d32]">3つまで</b>持ち込んで、3回まで使えるよ。敵はアイテムを使ってこないよ。</li>
          <li>・ボスは<b className="text-[#4a3200]">2回行動</b>して、わざはランダム。でも<b className="text-[#b45309]">ブレイブ属性</b>がとても効きやすくて、ブレイブわざのダメージは<b className="text-[#b45309]">スコア2倍</b>（ブレイブボーナス）になるよ！</li>
        </ul>
        <div
          className="relative mt-3 overflow-hidden rounded-2xl"
          style={{ background: "radial-gradient(ellipse at 50% 40%, #2a1450 0%, #0a0618 70%)", border: "1.5px solid #7c3aed", boxShadow: "0 0 28px rgba(124,58,237,0.45)" }}
          role="img"
          aria-label="今週のボス 邪神アジュロザーク。ダークネス・ホラー、こうげき48、すばやさ38"
        >
          <img
            src={ajurozakArt}
            alt=""
            aria-hidden="true"
            className="mx-auto block w-full max-w-[520px] object-contain"
            style={{ imageRendering: "pixelated", filter: "drop-shadow(0 10px 24px rgba(0,0,0,0.8))" }}
          />
          <div className="absolute inset-x-0 bottom-0 px-4 pb-3 pt-10 text-center" style={{ background: "linear-gradient(180deg, transparent, rgba(5,2,16,0.92))" }}>
            <p className="font-dot text-[11px] tracking-[0.35em] text-[#c4b5fd]">今週のボス</p>
            <p className="font-dot text-[24px] leading-tight text-white" style={{ textShadow: "0 3px 0 rgba(0,0,0,0.7), 0 0 18px rgba(167,139,250,0.8)" }}>
              邪神アジュロザーク
            </p>
            <p className="font-dot mt-1 text-[13px] text-[#ddd6fe]">
              ダークネス・ホラー ／ こうげき 48 ／ すばやさ 38
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span
            className="font-dot rounded-full px-3 py-1 text-[13px] font-bold text-[#5a3d05]"
            style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f" }}
            role="status"
          >
            {ranking.isPending
              ? "今週の順位を確認中…"
              : myRank !== null
                ? `今週 ${myRank.toLocaleString()}位（ベスト ${(myBest ?? 0).toLocaleString()}）`
                : "今週はまだ未参加"}
          </span>
          <button
            type="button"
            onClick={() => claim.mutate()}
            disabled={claim.isPending}
            aria-label="先週のスコアアタック報酬を受け取る"
            className="font-dot min-h-[40px] rounded-full px-4 text-[13px] text-[#2a1c00] disabled:opacity-50"
            style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)" }}
          >
            {claim.isPending ? "受け取り中…" : "先週の報酬を受け取る"}
          </button>
        </div>
        {claimMsg && (
          <p className="mt-2 text-[13.5px] font-bold leading-relaxed text-[#1e7d32]" role="status" aria-live="polite">
            {claimMsg}
          </p>
        )}
        <p className="mt-2 text-[12px] leading-relaxed text-[#6b4d12]">
          報酬：参加者全員に特別カード、上位100位に追加の特別カード、1〜3位には特別称号が贈られるよ（週の終わりに集計）。
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2" role="tablist" aria-label="スコアアタックの表示切り替え">
        {(
          [
            { key: "pick", label: "カードを選ぶ" },
            { key: "ranking", label: "週間ランキング" },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            aria-label={`${t.label}を表示する`}
            className="font-dot min-h-[48px] rounded-xl text-[15px]"
            style={
              tab === t.key
                ? { background: "linear-gradient(180deg,#ffe98a,#f4b92f)", color: "#2a1c00", border: "1px solid #ffd76a" }
                : { background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#6b4d12", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "ranking" ? (
        <div className="mt-3 rounded-2xl px-4 py-3.5" style={panelStyle}>
          <h3 className="font-dot text-[17px] text-[#7a5200]">今週のランキング（上位100位）</h3>
          {ranking.isPending ? (
            <p className="mt-3 text-[14px] text-[#6b4d12]" role="status">読み込み中…</p>
          ) : ranking.isError ? (
            <div className="mt-3">
              <p className="text-[14px] font-bold text-[#b3261e]" role="alert">
                ランキングを読み込めなかったよ。
              </p>
              <button
                type="button"
                onClick={() => void ranking.refetch()}
                aria-label="ランキングをもう一度読み込む"
                className="font-dot mt-2 min-h-[44px] rounded-xl px-5 text-[14px] font-bold text-[#6b4d12]"
                style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }}
              >
                もう一度読み込む
              </button>
            </div>
          ) : (ranking.data?.top.length ?? 0) === 0 ? (
            <p className="mt-3 text-[14px] leading-relaxed text-[#6b4d12]">
              今週はまだ誰も挑戦していないよ。最初の1位を狙おう！
            </p>
          ) : (
            <ol className="mt-2 flex flex-col">
              {ranking.data!.top.map((row) => {
                const mine = myRank === row.rank && myBest === row.score;
                return (
                  <li
                    key={row.rank}
                    className="flex items-center gap-3 border-b border-[#d8b45a] py-2 last:border-b-0"
                    style={mine ? { background: "rgba(255,215,106,0.35)", borderRadius: 8 } : undefined}
                  >
                    <span
                      className="font-dot w-12 shrink-0 text-center text-[15px] font-bold"
                      style={{
                        color:
                          row.rank === 1
                            ? "#b8860b"
                            : row.rank === 2
                              ? "#64748b"
                              : row.rank === 3
                                ? "#b45309"
                                : "#8a6d2f",
                      }}
                    >
                      {row.rank}位
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[14.5px] font-bold text-[#4a3200]">
                      {row.name}
                      {mine ? "（あなた）" : ""}
                    </span>
                    <span className="font-dot shrink-0 text-[15px] font-bold text-[#8a5f08]">
                      {row.score.toLocaleString()}
                    </span>
                  </li>
                );
              })}
            </ol>
          )}
          {myRank !== null && myRank > 100 && (
            <p
              className="font-dot mt-3 rounded-xl px-3.5 py-2.5 text-[14px] font-bold text-[#4a3200]"
              style={{ background: "linear-gradient(180deg,#ffe98a,#f4c92f)", border: "2px solid #a87b14" }}
              role="status"
            >
              あなたの順位：{myRank.toLocaleString()}位（ベスト {(myBest ?? 0).toLocaleString()}）
            </p>
          )}
        </div>
      ) : (
        <div className="mt-3">
          {cards.filter((c) => c.classId !== "item").length === 0 ? (
            <div className="rounded-2xl px-4 py-5 text-center" style={panelStyle}>
              <p className="font-dot text-[16px] text-[#7a5200]">まだカードを持っていないよ</p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#6b4d12]">
                まずはサモンでカードを手に入れてから挑戦しよう。
              </p>
            </div>
          ) : (
            <>
              <div className="mb-3 rounded-2xl px-4 py-3.5" style={panelStyle}>
                <p className="font-dot text-[15px] font-bold text-[#4a3200]">
                  デッキで出撃
                  <span className="ml-2 text-[12px] font-normal text-[#6b4d12]">
                    保存したデッキをそのまま持ち込めるよ（3枚・LR1枚まで・アイテム3つまで）
                  </span>
                </p>
                {decksQuery.isPending ? (
                  <p className="mt-2 text-[13.5px] text-[#6b4d12]" role="status">デッキを読み込み中…</p>
                ) : savedDecks.length === 0 ? (
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#6b4d12]">
                    まだデッキがないよ。「カード」タブのデッキ編成で作ると、ここから選べるようになるよ。下から1枚ずつ選んでもOK！
                  </p>
                ) : (
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {savedDecks.map((deck) => {
                      const byId = new Map(cards.map((c) => [c.id, c] as const));
                      const members = deck.cardIds
                        .map((id) => byId.get(id))
                        .filter((c): c is Card => c != null && c.classId !== "item");
                      const lrCount = members.filter((c) => c.rarity === "splr").length;
                      const usable = members.length > 0;
                      const on = pickedDeckId === deck.id;
                      return (
                        <button
                          key={deck.id}
                          type="button"
                          disabled={!usable}
                          onClick={() => applyDeck(deck)}
                          aria-pressed={on}
                          aria-label={
                            usable
                              ? `デッキ「${deck.name}」で出撃する。${members.map((c) => c.name).join("、")}`
                              : `デッキ「${deck.name}」は出撃できるカードがない`
                          }
                          className="font-dot min-h-[52px] rounded-xl px-3.5 py-2 text-left disabled:opacity-50"
                          style={
                            on
                              ? { background: "linear-gradient(180deg,#ffe98a,#f4b92f)", color: "#2a1c00", border: "2px solid #8a5f08", boxShadow: "0 2.5px 0 #6e4f08, 0 0 18px rgba(255,215,106,0.7), inset 0 1.5px 0 #fff" }
                              : { background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#6b4d12", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }
                          }
                        >
                          <span className="block truncate text-[15px] font-bold">
                            {deck.name}
                            <span className="ml-2 text-[12px] font-normal">
                              {members.length}/3枚
                              {deck.itemIds.length > 0 ? `・アイテム${Math.min(deck.itemIds.length, 3)}` : ""}
                            </span>
                          </span>
                          <span className="block truncate text-[12px] leading-relaxed opacity-90">
                            {usable
                              ? members.map((c) => c.name).join("・")
                              : "カードが入っていないよ"}
                            {lrCount > 1 ? "（LR2枚以上：選ぶと1枚に調整）" : ""}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
                {deckMsg && (
                  <p className="mt-2 text-[13.5px] font-bold leading-relaxed text-[#1e7d32]" role="status" aria-live="polite">
                    {deckMsg}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label className="sr-only" htmlFor="score-card-search">
                  カード名で検索
                </label>
                <input
                  id="score-card-search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="名前で検索"
                  aria-label="カード名で検索"
                  className="font-dot min-h-[46px] min-w-0 flex-1 rounded-xl px-3.5 text-[15px] text-[#3a2c08] outline-none placeholder:text-[#9a7b3a]"
                  style={{ background: "linear-gradient(180deg,#fffdf2,#fff6dd)", border: "2px solid #b98d2f", boxShadow: "inset 0 2px 6px rgba(138,106,36,0.22)", caretColor: "#b96f06" }}
                />
                <div className="flex gap-1.5" role="group" aria-label="並び替え">
                  {(
                    [
                      { key: "power", label: "威力順" },
                      { key: "atk", label: "攻順" },
                      { key: "hp", label: "HP順" },
                      { key: "spd", label: "速順" },
                    ] as const
                  ).map((o) => (
                    <button
                      key={o.key}
                      type="button"
                      onClick={() => setSort(o.key)}
                      aria-label={`${o.label}に並び替える`}
                      aria-pressed={sort === o.key}
                      className="font-dot min-h-[46px] rounded-xl px-3 text-[13px]"
                      style={
                        sort === o.key
                          ? { background: "linear-gradient(180deg,#ffe98a,#f4c92f 58%,#e8a91c)", color: "#4a3200", border: "2px solid #8a5f08", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }
                          : { background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#6b4d12", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }
                      }
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              {picked && (
                <div
                  className="mt-3 rounded-2xl px-4 py-3.5"
                  style={{
                    ...panelStyle,
                    border: "2.5px solid #e8a91c",
                    boxShadow: "0 3px 0 #6e4f08, 0 0 22px rgba(255,215,106,0.65), inset 0 1.5px 0 #fff",
                  }}
                >
                  <p className="font-dot text-[16px] text-[#4a3200]">
                    出撃（{pickedCards.length}/3・LRは1枚まで）：
                    {pickedCards.map((c) => (
                      <span key={c.id} className="ml-2">
                        {c.epithet} {c.name}
                        <span className="ml-1 text-[13px] font-bold text-[#b8860b]">
                          {RARITY_LABEL[c.rarity] ?? c.rarity}
                        </span>
                      </span>
                    ))}
                  </p>
                  {pickedCards.map((c) => (
                    <p key={c.id} className="mt-1 text-[13px] leading-relaxed text-[#6b4d12]">
                      {c.name}：HP{c.hp}・こうげき{c.atk}・すばやさ{c.spd}／
                      {c.skill1Name} {skillPowerLabel(c.skill1Name, c.skill1Power, c.appearance.species ?? undefined)}・
                      {c.skill2Name} {skillPowerLabel(c.skill2Name, c.skill2Power, c.appearance.species ?? undefined)}
                    </p>
                  ))}
                  {cards.some((c) => c.classId === "item") ? (
                    <div className="mt-3">
                      <p className="font-dot text-[13.5px] font-bold text-[#7a5200]">
                        ボーナス：アイテムを3つまで持ち込めるよ（{pickedItemIds.length}/3）
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {cards
                          .filter((c) => c.classId === "item")
                          .map((c) => {
                            const on = pickedItemIds.includes(c.id);
                            return (
                              <button
                                key={c.id}
                                type="button"
                                aria-pressed={on}
                                aria-label={`アイテム「${c.name}」を${on ? "外す" : "持ち込む"}`}
                                onClick={() =>
                                  setPickedItemIds((prev) =>
                                    on ? prev.filter((id) => id !== c.id) : prev.length >= 3 ? prev : [...prev, c.id],
                                  )
                                }
                                className="font-dot min-h-[40px] rounded-lg px-3 text-[12.5px] font-bold"
                                style={
                                  on
                                    ? { background: "linear-gradient(180deg,#ffe98a,#f4b92f)", color: "#2a1c00", border: "1px solid #ffd76a" }
                                    : { background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#6b4d12", border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff" }
                                }
                              >
                                {c.name}
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-[13px] text-[#6b4d12]">
                      ボーナスでアイテムを3つまで持ち込めるけど、まだアイテムを持っていないよ。
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => onStart(pickedCards, pickedItemIds)}
                    aria-label={`選んだ${pickedCards.length}枚でスコアアタックを開始する`}
                    className="tut-highlight font-dot mt-3 min-h-[56px] w-full rounded-2xl text-[19px] text-[#2a1c00]"
                    style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)" }}
                  >
                    スコアアタック開始！
                  </button>
                </div>
              )}

              {monsters.length === 0 ? (
                <p className="mt-4 text-center text-[14px] text-[#6b4d12]">
                  「{search}」に合うカードはないよ。
                </p>
              ) : (
                <div className="mt-3 grid grid-cols-3 gap-2.5 pb-2 sm:grid-cols-4 lg:grid-cols-6">
                  {monsters.map((card) => {
                    const selected = pickedIds.includes(card.id);
                    const color = ELEMENT_COLORS[card.elementId] ?? "#94a3b8";
                    const species = card.appearance.species ?? undefined;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => togglePicked(card)}
                        aria-label={`${card.name}を選ぶ。HP${card.hp}、こうげき${card.atk}、すばやさ${card.spd}`}
                        aria-pressed={selected}
                        className="block w-full rounded-2xl text-left"
                        style={
                          selected
                            ? { boxShadow: "0 0 0 3px #ffd76a, 0 0 22px rgba(255,215,106,0.75)" }
                            : undefined
                        }
                      >
                        <span
                          className="relative block w-full overflow-hidden rounded-2xl"
                          style={{
                            aspectRatio: "5 / 7",
                            background: `linear-gradient(180deg, ${color}55, #f7ead0)`,
                            border: `2px solid ${selected ? "#e8a91c" : "#b98d2f"}`,
                          }}
                        >
                          {card.artUrl ? (
                            <img
                              src={card.artUrl}
                              alt=""
                              aria-hidden="true"
                              className="absolute inset-0 h-full w-full object-cover"
                              style={{ imageRendering: "pixelated" }}
                              loading="lazy"
                            />
                          ) : (
                            <span aria-hidden="true" className="font-dot absolute inset-0 flex items-center justify-center text-[30px] text-[#8a6d2f]">
                              {card.name.slice(0, 1)}
                            </span>
                          )}
                          <span
                            className="font-dot absolute right-1 top-1 rounded px-1.5 py-0.5 text-[10.5px] font-bold text-white"
                            style={{ background: "rgba(0,0,0,0.65)" }}
                          >
                            {RARITY_LABEL[card.rarity] ?? card.rarity}
                          </span>
                          <span
                            className="font-dot absolute inset-x-0 bottom-0 truncate px-1.5 py-1 text-center text-[12px] text-white"
                            style={{
                              background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.88))",
                              textShadow: "0 2px 0 rgba(0,0,0,0.8)",
                            }}
                          >
                            {card.name}
                          </span>
                        </span>
                        <span className="mt-1 block rounded-lg bg-[#fff6dd]/85 px-1 py-1 text-center text-[11px] leading-snug text-[#4a3a14]">
                          <span
                            className="font-dot inline-block rounded-full px-1.5 py-px text-[10.5px] font-bold text-[#3a2c08]"
                            style={{ background: `${color}40`, border: `1px solid ${color}` }}
                          >
                            {ELEMENT_NAMES[card.elementId] ?? card.elementId}
                          </span>{" "}
                          HP{card.hp}・攻{card.atk}・速{card.spd}
                          <br />
                          <span style={{ color: isHealSkill(card.skill1Name) ? "#4d7c0f" : "#c2410c" }}>
                            {card.skill1Name} {skillPowerLabel(card.skill1Name, card.skill1Power, species)} {skillMarkTextFor(card.skill1Name, species)}
                          </span>
                          <br />
                          <span style={{ color: isHealSkill(card.skill2Name) ? "#4d7c0f" : "#c2410c" }}>
                            {card.skill2Name} {skillPowerLabel(card.skill2Name, card.skill2Power, species)} {skillMarkTextFor(card.skill2Name, species)}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
