// ミッション (player request 2026-12-17): 上部巻物
// アイコンは「その他」ではなくミッション。デイリー／
// メインに分け、達成でガチャチケット・ジュエル・特別な
// カードがもらえる。nda-mission-v1
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import { CardView } from "./card";
import { AcquisitionCelebration } from "./acquisition"; // nda-mission-card-get-v1
import type { Card } from "./game";
import { FULL_CARD_ART } from "./art/index"; // nda-mission-reward-icon-v1
import gachaTicketArt from "./assets/ui-gacha-ticket.webp"; // nda-mission-reward-icon-v1
import cpCoinArt from "./assets/ui-cp-coin.webp"; // nda-mission-reward-icon-v1
import gachaSkinOzoraArt from "./assets/gacha-skin-ozora-v2.webp"; // nda-gacha-skin-ozora-mission-v2
import { loadTutorialState } from "./tutorial"; // nda-nemurin-mission-v1
import { unlockWithObtainPopup } from "./obtain-popup"; // nda-obtain-popup-v1

const panelStyle = {
  background:
    "radial-gradient(rgba(138,106,36,0.10) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(180deg, #fffaf0 0%, #f7ead0 58%, #ecd9a8 100%)",
  border: "2px solid #a87b14",
  boxShadow:
    "0 3px 0 #6e4f08, 0 12px 28px rgba(74,48,8,0.35), inset 0 1.5px 0 #fff",
} as const;

// nda-mission-reward-icon-v1 (2026-12-28): 報酬は名前だけでなく
// 小さなアイコンでも確認できるようにする。カード報酬はその
// カード絵（あれば）、チケット／ジュエルは専用アイコン＋量バッジ。
function MissionRewardIcon({ m }: { m: { rewardKind?: string; rewardAmount?: number; rewardCardName?: string | null; rewardCardSpecies?: string | null; rewardLabel: string } }) {
  const cardArt = m.rewardCardSpecies ? FULL_CARD_ART[m.rewardCardSpecies] : undefined;
  const src = m.rewardKind === "gachaSkin" ? gachaSkinOzoraArt : m.rewardKind === "card" ? cardArt?.src : m.rewardKind === "tickets" ? gachaTicketArt : cpCoinArt; // nda-gacha-skin-ozora-mission-v2
  const badge = m.rewardKind === "card" || m.rewardKind === "gachaSkin" ? null : m.rewardKind === "tickets" ? `×${m.rewardAmount ?? 0}` : `${m.rewardAmount ?? 0}`;
  return (
    <span
      className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl align-middle"
      style={{ border: "2px solid #a87b14", background: "linear-gradient(180deg,#fffaf0,#f7ead0)", boxShadow: "0 2px 0 #6e4f08" }}
      role="img"
      aria-label={`報酬 ${m.rewardLabel}`}
      title={`報酬：${m.rewardLabel}`}
    >
      {src ? (
        <img src={src} alt="" className="h-full w-full object-cover" style={cardArt ? { objectPosition: cardArt.objectPosition } : undefined} draggable={false} />
      ) : (
        <span className="font-dot text-[11px] leading-tight text-[#7a4a00]">カード</span>
      )}
      {badge && (
        <span className="font-dot absolute bottom-0 right-0 rounded-tl-md px-1 text-[10px] leading-tight text-white" style={{ background: "rgba(90,58,0,0.85)" }}>
          {badge}
        </span>
      )}
    </span>
  );
}

export function MissionsView() {
  const [kind, setKind] = useState<"daily" | "main">("daily");
  const [notice, setNotice] = useState<string | null>(null);
  // nda-mission-card-get-v1 (2026-12-29 未來指示): ミッションで
  // カードGETした時もガチャ入手ルート（お祝い演出＋大カード）
  // を通す。「もう一度ガチャ」は出さず「閉じる」だけ。まとめて
  // 受け取りで複数枚なら閉じるたびに次のカードを順に出す。
  const [gotQueue, setGotQueue] = useState<Card[]>([]);
  const gotCard = gotQueue[0] ?? null;
  const [bulkBusy, setBulkBusy] = useState(false);
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ["missions"],
    queryFn: () => api.listMissions({ tutorialDone: !!loadTutorialState().welcomed }), // nda-nemurin-mission-v1 既存完了者もメインミッションで一度だけ
  });
  const claim = useMutation({
    mutationFn: (missionId: string) => api.claimMission({ missionId, tutorialDone: !!loadTutorialState().welcomed }), // nda-nemurin-mission-v1
    onSuccess: (res) => {
      setNotice(
        res.alreadyOwned && res.cpGained > 0
          ? `${res.rewardLabel}は所持済み。代わりに${res.cpGained}ジュエル！`
          : `${res.rewardLabel}をゲット！`,
      );
      if (res.card && !res.alreadyOwned) setGotQueue((q) => [...q, res.card as Card]);
      // nda-gacha-skin-ozora-v1: ミッションでガチャスキン入手したら解放してその場で切替
      if ((res as { gachaSkin?: string | null }).gachaSkin) { const skin = (res as { gachaSkin?: string }).gachaSkin!; unlockWithObtainPopup("gachaSkin", `ガチャスキン「${skin === "ozora" ? "大空のガチャ" : skin === "yumehyou" ? "夢氷のガチャ" : skin === "yuumon" ? "幽紋のガチャ" : skin}」`, `nda-gacha-skin-${skin}-unlocked`); try { localStorage.setItem("nda-gacha-skin-choice", skin); } catch { /* ignore */ } } // nda-obtain-popup-v1
      void queryClient.invalidateQueries({ queryKey: ["missions"] });
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
      void queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
    onError: (e) => setNotice(e instanceof Error ? e.message : "受け取れなかった"),
  });
  // nda-mission-sort-v1 (2026-12-18): 受け取れるミッションを
  // 先頭に、受取済みを末尾に寄せる（同順位は進捗率の高い順）。
  const rank = (m: { claimed: boolean; claimable: boolean }) =>
    m.claimable && !m.claimed ? 0 : m.claimed ? 2 : 1;
  const missions = (query.data?.missions ?? [])
    .filter((m) => m.kind === kind)
    .slice()
    .sort(
      (a, b) =>
        // nda-gacha-skin-ozora-mission-v2: 大空のガチャは未受取の間
        // メイン先頭に固定し、同名チュートリアルに埋もれさせない。
        (a.id === "m-tutorial-ozora" && !a.claimed ? 0 : 1) -
          (b.id === "m-tutorial-ozora" && !b.claimed ? 0 : 1) ||
        rank(a) - rank(b) ||
        b.value / Math.max(1, b.target) - a.value / Math.max(1, a.target),
    );
  const claimable = (k: "daily" | "main") =>
    (query.data?.missions ?? []).filter((m) => m.kind === k && m.claimable).length;
  // nda-mission-remaining-v1 (2026-12-18): 未達成は「あとn」表示、
  // タブ切替で前タブの報酬表示を消す、進捗バーは視差軽減配慮。
  // nda-mission-bulk-claim-v1 (2026-12-18): 受け取れる分が
  // 2件以上あるとき「まとめて受け取る」で1タップ一括受取。
  const bulkList = missions.filter((m) => m.claimable && !m.claimed);
  // nda-name-mission-v1: 今日の名前ミッションはデイリー先頭に分けて出す
  const nameMissions = kind === "daily" ? missions.filter((m) => m.id.startsWith("dn-")) : [];
  const restMissions = missions.filter((m) => !nameMissions.includes(m));
  const bulkClaim = async () => {
    if (bulkBusy || claim.isPending || bulkList.length < 2) return;
    setBulkBusy(true);
    let done = 0;
    let cp = 0;
    const gotCards: Card[] = [];
    try {
      for (const m of bulkList) {
        const res = await api.claimMission({ missionId: m.id, tutorialDone: !!loadTutorialState().welcomed });
        done += 1;
        cp += res.cpGained ?? 0;
        if (res.card && !res.alreadyOwned) gotCards.push(res.card as Card);
        if ((res as { gachaSkin?: string | null }).gachaSkin) { const skin = (res as { gachaSkin?: string }).gachaSkin!; unlockWithObtainPopup("gachaSkin", `ガチャスキン「${skin === "ozora" ? "大空のガチャ" : skin === "yumehyou" ? "夢氷のガチャ" : skin === "yuumon" ? "幽紋のガチャ" : skin}」`, `nda-gacha-skin-${skin}-unlocked`); try { localStorage.setItem("nda-gacha-skin-choice", skin); } catch { /* ignore */ } } // nda-obtain-popup-v1 // nda-gacha-skin-ozora-v1
      }
      if (gotCards.length) setGotQueue((q) => [...q, ...gotCards]);
      setNotice(
        cp > 0
          ? `${done}件まとめてゲット！${cp}ジュエルもゲット！`
          : `${done}件まとめてゲット！`,
      );
    } catch (e) {
      setNotice(
        done > 0
          ? `${done}件受け取った。残りは受け取れなかった`
          : e instanceof Error
            ? e.message
            : "受け取れなかった",
      );
    } finally {
      setBulkBusy(false);
      void queryClient.invalidateQueries({ queryKey: ["missions"] });
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
      void queryClient.invalidateQueries({ queryKey: ["cards"] });
    }
  };

  const renderMission = (m: (typeof missions)[number]) => (

        <div
          key={m.id}
          className="flex items-center gap-3 rounded-2xl px-4 py-3"
          style={{
            ...panelStyle,
            opacity: m.claimed ? 0.62 : 1,
            // nda-mission-claim-glow-v1: 受け取れる行そのものを
            // 金色に光らせて、開いた瞬間に目に入るようにする。
            ...(m.claimable && !m.claimed
              ? {
                  outline: "3px solid #f5b81e",
                  outlineOffset: -3,
                  boxShadow:
                    "0 3px 0 #6e4f08, 0 0 18px rgba(245,184,30,0.75), inset 0 1.5px 0 #fff",
                }
              : null),
          }}
        >
          <div className="min-w-0 flex-1">
            <p className="font-dot text-[16px] leading-snug text-[#4a3200]">{m.id === "m-tutorial-ozora" ? "チュートリアルを完了する（大空のガチャ）" : m.title}</p> {/* nda-gacha-skin-ozora-mission-v2 サーバー旧題名でも分けて表示 */}
            <div
              className="mt-1.5 h-[10px] overflow-hidden rounded-full"
              style={{ background: "#e3d3a8", border: "1.5px solid #a87b14" }}
              role="progressbar"
              aria-valuenow={Math.min(m.value, m.target)}
              aria-valuemax={m.target}
              aria-label={`${m.title} ${m.value}/${m.target}`}
            >
              <div
                className="h-full rounded-full motion-safe:transition-[width] motion-safe:duration-500"
                style={{
                  width: `${Math.min(100, Math.round((m.value / Math.max(1, m.target)) * 100))}%`,
                  background: "linear-gradient(180deg,#ffd94d,#e8a91c)",
                }}
              />
            </div>
            <p className="font-dot mt-1 flex items-center gap-2 text-[12.5px] text-[#6b4d12]">
              <MissionRewardIcon m={m} />
              <span>{m.value}/{m.target}　報酬：{m.rewardLabel}</span>
            </p>
          </div>
          {m.claimed ? (
            <span className="font-dot shrink-0 rounded-xl px-3 py-2 text-[14px] text-[#8a6a2a]" style={{ border: "2px solid #c9a84c" }}>
              受取済み
            </span>
          ) : (
            <button
              type="button"
              disabled={!m.claimable || claim.isPending || bulkBusy}
              aria-busy={claim.isPending && claim.variables === m.id}
              onClick={() => claim.mutate(m.id)}
              className={`font-dot min-h-[44px] shrink-0 rounded-xl px-4 py-2.5 text-[15px] transition-transform duration-100 active:translate-y-[2px] disabled:opacity-45${m.claimable ? " motion-safe:animate-pulse" : ""}`}
              style={{
                background: m.claimable
                  ? "linear-gradient(180deg,#ffe27a,#f5b81e)"
                  : "linear-gradient(180deg,#f3e6c2,#e3d3a8)",
                border: "2px solid #a87b14",
                boxShadow: m.claimable
                  ? "0 3px 0 #6e4f08, 0 0 14px rgba(245,184,30,0.85)"
                  : "0 3px 0 #6e4f08",
                color: "#5a3a00",
              }}
            >
              {claim.isPending && claim.variables === m.id
                ? "受け取り中…"
                : m.claimable
                  ? "受け取る"
                  : `あと${Math.max(0, m.target - m.value)}`}
            </button>
          )}
        </div>
  );

  return (
    <div className="nda-mission-v1 nda-mission-sort-v1 nda-mission-claim-glow-v1 nda-mission-bulk-claim-v1 nda-mission-remaining-v1 mx-auto w-full max-w-2xl px-4 pb-6 pt-2">
      <h2 className="font-dot other-heading">ミッション</h2>
      <div className="mt-3 grid grid-cols-2 gap-2" role="tablist" aria-label="ミッションの種類">
        {(
          [
            { id: "daily", label: "デイリー" },
            { id: "main", label: "メイン" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={kind === t.id}
            onClick={() => { setKind(t.id); setNotice(null); }}
            className="font-dot relative min-h-[48px] rounded-2xl text-[17px] transition-transform duration-100 active:translate-y-[2px]"
            style={
              kind === t.id
                ? { ...panelStyle, color: "#7a4a00", outline: "3px solid #e8a91c", outlineOffset: -3 }
                : { ...panelStyle, color: "#8a6a2a", opacity: 0.75 }
            }
          >
            {t.label}
            {claimable(t.id) > 0 && (
              <span
                aria-hidden="true"
                className="absolute -right-1.5 -top-1.5 flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-[12px] font-bold text-white motion-safe:animate-pulse"
                style={{ background: "#e60033", boxShadow: "0 0 10px rgba(230,0,51,0.7)" }}
              >
                {claimable(t.id)}
              </span>
            )}
          </button>
        ))}
      </div>

      {notice && (
        <p className="font-dot mt-3 rounded-2xl px-4 py-3 text-center text-[15px] text-[#4a3200]" style={panelStyle} role="status">
          {notice}
        </p>
      )}
      {gotCard && (
        <div
          className="nda-mission-card-get-v1 fixed inset-0 z-[130] overflow-y-auto px-3 pb-[calc(var(--shell-bottom,0px)+96px)] pt-[max(1rem,env(safe-area-inset-top))]"
          style={{ background: "rgba(10,8,24,0.62)" }}
          role="dialog"
          aria-modal="true"
          aria-label={`${gotCard.name}を入手した`}
        >
          <div className="summon-reveal summon-reveal--detail relative mx-auto w-full">
            <AcquisitionCelebration key={gotCard.id ?? gotCard.name} card={gotCard} alreadyOwned={false} />
            <div className="reveal-card-in relative" key={`card-${gotCard.id ?? gotCard.name}`}>
              <CardView tight fighter={gotCard} wins={gotCard.wins} losses={gotCard.losses} />
            </div>
            <p className="font-dot mt-3 text-center text-[16px] font-bold text-white" style={{ textShadow: "0 2px 0 rgba(0,0,0,0.65)" }}>
              カードを入手した！
            </p>
            <div className="sticky bottom-[calc(var(--shell-bottom,0px)+76px)] z-30 mx-auto mt-3 w-full max-w-md">
              <button
                type="button"
                autoFocus
                onClick={() => setGotQueue((q) => q.slice(1))}
                className="font-dot min-h-[54px] w-full rounded-xl text-[17px] font-bold"
                style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#5a3d05", border: "2px solid #b98d2f", boxShadow: "0 3px 0 rgba(110,79,8,.8), inset 0 1px 0 #fff" }}
              >
                閉じる{gotQueue.length > 1 ? `（あと${gotQueue.length - 1}枚）` : ""}
              </button>
            </div>
          </div>
        </div>
      )}

      {bulkList.length >= 2 && (
        <button
          type="button"
          disabled={bulkBusy || claim.isPending}
          aria-busy={bulkBusy}
          onClick={() => void bulkClaim()}
          className="font-dot mt-3 min-h-[52px] w-full rounded-2xl text-[18px] text-[#5a3a00] transition-transform duration-100 active:translate-y-[2px] disabled:opacity-60 motion-safe:animate-pulse"
          style={{
            background: "linear-gradient(180deg,#ffe27a,#f5b81e)",
            border: "2.5px solid #a87b14",
            boxShadow: "0 4px 0 #6e4f08, 0 0 20px rgba(245,184,30,0.85), inset 0 1.5px 0 #fff",
          }}
        >
          {bulkBusy ? "受け取り中…" : `まとめて受け取る（${bulkList.length}件）`}
        </button>
      )}

      <div className="mt-3 flex flex-col gap-2">
        {query.isPending && (
          <p className="font-dot py-6 text-center text-[15px] text-[#6b4d12]">読み込み中…</p>
        )}
        {query.isError && (
          <div className="flex flex-col items-center gap-2 py-6">
            <p className="font-dot text-center text-[15px] text-[#6b4d12]">読み込めなかった</p>
            <button
              type="button"
              onClick={() => void query.refetch()}
              className="font-dot min-h-[44px] rounded-xl px-5 py-2.5 text-[15px] text-[#5a3a00] transition-transform duration-100 active:translate-y-[2px]"
              style={{
                background: "linear-gradient(180deg,#ffe27a,#f5b81e)",
                border: "2px solid #a87b14",
                boxShadow: "0 3px 0 #6e4f08",
              }}
            >
              もう一度
            </button>
          </div>
        )}
        {!query.isPending && !query.isError && missions.length === 0 && (
          <p className="font-dot py-6 text-center text-[15px] text-[#6b4d12]">ミッションなし</p>
        )}
        {nameMissions.length > 0 && (
          <>
            <div
              className="nda-name-mission-v1 px-4 py-3"
              style={{
                background: "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1.4px) 0 0 / 8px 8px, linear-gradient(180deg,#7ec8f7,#3a9be0)",
                border: "3px solid #14507e",
                boxShadow: "0 4px 0 #0d3a5e, inset 0 2px 0 rgba(255,255,255,0.7)",
                clipPath: "polygon(8px 0, calc(100% - 8px) 0, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0 calc(100% - 8px), 0 8px)",
              }}
            >
              <p className="font-dot text-center text-[19px] font-bold text-white" style={{ textShadow: "2px 2px 0 #14507e" }}>
                今日の名前ミッション
              </p>
              <p className="font-dot mt-0.5 text-center text-[13px] text-white" style={{ textShadow: "1px 1px 0 #14507e" }}>
                名前を考えてガチャを引こう
              </p>
            </div>
            {nameMissions.map(renderMission)}
            <p className="font-dot mt-2 text-[15px] font-bold text-[#6b4d12]">デイリー</p>
          </>
        )}
        {restMissions.map(renderMission)}
      </div>

    </div>
  );
}
