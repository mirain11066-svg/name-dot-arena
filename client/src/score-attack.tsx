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

const panelStyle = {
  background:
    "linear-gradient(180deg, rgba(18,24,54,0.97) 0%, rgba(8,11,28,0.97) 100%)",
  border: "1px solid #3a4a8f",
  boxShadow:
    "0 12px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(160,190,255,0.25)",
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
  const togglePicked = (card: Card) => {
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
          <p className="font-dot text-[11px] tracking-[0.35em] text-[#ffd76a]">
            SCORE ATTACK
          </p>
          <h2
            className="font-dot text-[26px] leading-tight text-white sm:text-[32px]"
            style={{ textShadow: "0 3px 0 rgba(0,0,0,0.55), 0 0 20px rgba(255,215,106,0.55)" }}
          >
            スコアアタック
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="スコアアタックを閉じてモード選択に戻る"
          className="font-dot min-h-[44px] shrink-0 rounded-full px-4 text-[14px] text-[#cfe0ff]"
          style={{ background: "rgba(10,15,34,0.92)", border: "1px solid #26336b" }}
        >
          もどる
        </button>
      </div>

      <div className="mt-3 rounded-2xl px-4 py-3.5" style={panelStyle}>
        <div className="score-rule-row" aria-hidden="true"><span><b>3枚まで</b>味方3体・LR1枚まで</span><span><b>敵HP ∞</b>倒れない</span><span><b>3分</b>ダメージ＝スコア</span><span><b>+1分</b>ミッション達成</span></div>
        <ul className="flex flex-col gap-1.5 text-[14px] leading-relaxed text-[#dbe7ff]">
          <li>
            ・味方<b className="text-white">3枚まで</b>（LRは<b className="text-white">1枚まで</b>）で、HPが<b className="text-[#ffd76a]">無限（∞）</b>の敵1体に挑むよ。敵は倒れないから、与えたダメージがそのままスコアになるんだ。
          </li>
          <li>
            ・制限時間は<b className="text-white">3分</b>。3ラウンドごとにミッション（回復する／指定ダメージ／弱点を突く／場を変える）が出て、そのラウンドで達成すると<b className="text-[#8df5a8]">1分延長</b>！
          </li>
          <li>・味方のHPが0になるか、時間切れで終了。スコアは週間ランキングに登録されるよ。</li>
          <li>・今週のボーナス：アイテムを<b className="text-[#8df5a8]">3つまで</b>持ち込んで、3回まで使えるよ。敵はアイテムを使ってこないよ。</li>
          <li>・ボスは<b className="text-white">2回行動</b>して、わざはランダム。でも<b className="text-[#ffb066]">ブレイブ属性</b>がとても効きやすくて、ブレイブわざのダメージは<b className="text-[#ffb066]">スコア2倍</b>（ブレイブボーナス）になるよ！</li>
        </ul>
        <div
          className="relative mt-3 overflow-hidden rounded-2xl"
          style={{ background: "radial-gradient(ellipse at 50% 40%, #2a1450 0%, #0a0618 70%)", border: "1.5px solid #7c3aed", boxShadow: "0 0 28px rgba(124,58,237,0.45)" }}
          role="img"
          aria-label="今週のボス 邪神アジュロザーク。レアリティ？？？、ダークネス・ホラー、HP無限"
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
              レアリティ ？？？ ／ ダークネス・ホラー ／ HP ∞
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span
            className="font-dot rounded-full px-3 py-1 text-[13px] text-white"
            style={{ background: "rgba(56,189,248,0.18)", border: "1px solid #38bdf8" }}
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
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#ffe9a8]" role="status" aria-live="polite">
            {claimMsg}
          </p>
        )}
        <p className="mt-2 text-[12px] leading-relaxed text-[#7d8db0]">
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
                : { background: "rgba(16,23,54,0.9)", color: "#cfe0ff", border: "1px solid #26336b" }
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "ranking" ? (
        <div className="mt-3 rounded-2xl px-4 py-3.5" style={panelStyle}>
          <h3 className="font-dot text-[17px] text-white">今週のランキング（上位100位）</h3>
          {ranking.isPending ? (
            <p className="mt-3 text-[14px] text-[#9fb2d8]" role="status">読み込み中…</p>
          ) : ranking.isError ? (
            <div className="mt-3">
              <p className="text-[14px] text-[#ffb4b4]" role="alert">
                ランキングを読み込めなかったよ。
              </p>
              <button
                type="button"
                onClick={() => void ranking.refetch()}
                aria-label="ランキングをもう一度読み込む"
                className="font-dot mt-2 min-h-[44px] rounded-xl px-5 text-[14px] text-[#dbe7ff]"
                style={{ background: "rgba(16,23,54,0.9)", border: "1px solid #3a4a8f" }}
              >
                もう一度読み込む
              </button>
            </div>
          ) : (ranking.data?.top.length ?? 0) === 0 ? (
            <p className="mt-3 text-[14px] leading-relaxed text-[#9fb2d8]">
              今週はまだ誰も挑戦していないよ。最初の1位を狙おう！
            </p>
          ) : (
            <ol className="mt-2 flex flex-col">
              {ranking.data!.top.map((row) => {
                const mine = myRank === row.rank && myBest === row.score;
                return (
                  <li
                    key={row.rank}
                    className="flex items-center gap-3 border-b border-[#1c2750] py-2 last:border-b-0"
                    style={mine ? { background: "rgba(255,215,106,0.1)", borderRadius: 8 } : undefined}
                  >
                    <span
                      className="font-dot w-12 shrink-0 text-center text-[15px] font-bold"
                      style={{
                        color:
                          row.rank === 1
                            ? "#ffd76a"
                            : row.rank === 2
                              ? "#e2e8f0"
                              : row.rank === 3
                                ? "#f0b27a"
                                : "#9fb2d8",
                      }}
                    >
                      {row.rank}位
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[14.5px] text-white">
                      {row.name}
                      {mine ? "（あなた）" : ""}
                    </span>
                    <span className="font-dot shrink-0 text-[15px] font-bold text-[#ffd76a]">
                      {row.score.toLocaleString()}
                    </span>
                  </li>
                );
              })}
            </ol>
          )}
          {myRank !== null && myRank > 100 && (
            <p
              className="font-dot mt-3 rounded-xl px-3.5 py-2.5 text-[14px] text-white"
              style={{ background: "rgba(255,215,106,0.12)", border: "1px solid #ffd76a" }}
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
              <p className="font-dot text-[16px] text-white">まだカードを持っていないよ</p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#9fb2d8]">
                まずは召喚でカードを手に入れてから挑戦しよう。
              </p>
            </div>
          ) : (
            <>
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
                  className="font-dot min-h-[46px] min-w-0 flex-1 rounded-xl px-3.5 text-[15px] text-white outline-none placeholder:text-[#5f6f96]"
                  style={{ background: "rgba(8,12,30,0.92)", border: "1px solid #3a4a8f" }}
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
                          ? { background: "linear-gradient(180deg,#7dd3fc,#0284c7)", color: "#fff", border: "1px solid #7dd3fc" }
                          : { background: "rgba(16,23,54,0.9)", color: "#cfe0ff", border: "1px solid #26336b" }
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
                    border: "1.5px solid #ffd76a",
                    boxShadow: "0 0 22px rgba(255,215,106,0.35)",
                  }}
                >
                  <p className="font-dot text-[16px] text-white">
                    出撃（{pickedCards.length}/3・LRは1枚まで）：
                    {pickedCards.map((c) => (
                      <span key={c.id} className="ml-2">
                        {c.epithet} {c.name}
                        <span className="ml-1 text-[13px] text-[#ffd76a]">
                          {RARITY_LABEL[c.rarity] ?? c.rarity}
                        </span>
                      </span>
                    ))}
                  </p>
                  {pickedCards.map((c) => (
                    <p key={c.id} className="mt-1 text-[13px] leading-relaxed text-[#9fb2d8]">
                      {c.name}：HP{c.hp}・こうげき{c.atk}・すばやさ{c.spd}／
                      {c.skill1Name} {skillPowerLabel(c.skill1Name, c.skill1Power, c.appearance.species ?? undefined)}・
                      {c.skill2Name} {skillPowerLabel(c.skill2Name, c.skill2Power, c.appearance.species ?? undefined)}
                    </p>
                  ))}
                  {cards.some((c) => c.classId === "item") ? (
                    <div className="mt-3">
                      <p className="font-dot text-[13.5px] text-[#ffe9a8]">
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
                                    : { background: "rgba(16,23,54,0.9)", color: "#cfe0ff", border: "1px solid #3a4a8f" }
                                }
                              >
                                {c.name}
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-[13px] text-[#9fb2d8]">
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
                <p className="mt-4 text-center text-[14px] text-[#9fb2d8]">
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
                            background: `linear-gradient(180deg, ${color}55, rgba(8,12,30,0.95))`,
                            border: `1.5px solid ${selected ? "#ffd76a" : "#26336b"}`,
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
                            <span aria-hidden="true" className="font-dot absolute inset-0 flex items-center justify-center text-[30px] text-white/70">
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
                        <span className="mt-1 block text-center text-[11px] leading-snug text-[#9fb2d8]">
                          <span
                            className="font-dot inline-block rounded-full px-1.5 py-px text-[10.5px] font-bold text-white"
                            style={{ background: `${color}33`, border: `1px solid ${color}` }}
                          >
                            {ELEMENT_NAMES[card.elementId] ?? card.elementId}
                          </span>{" "}
                          HP{card.hp}・攻{card.atk}・速{card.spd}
                          <br />
                          <span style={{ color: isHealSkill(card.skill1Name) ? "#a3e635" : "#fb923c" }}>
                            {card.skill1Name} {skillPowerLabel(card.skill1Name, card.skill1Power, species)} {skillMarkTextFor(card.skill1Name, species)}
                          </span>
                          <br />
                          <span style={{ color: isHealSkill(card.skill2Name) ? "#a3e635" : "#fb923c" }}>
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
