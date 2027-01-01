// トレード (nda-trade-v1, 2026-12-29 未來指示):
// マイコレとペイント（アート）の真ん中の入口から入る
// オンライン自由トレード。3導線:
//   ①トレード相手を探す（ランダムマッチ）
//   ②ルームを作って探す（コード合流）
//   ③カードを公開して募集（GTS風）
// UIはゲーム風シンプルドット（白＋空色＋金、角・枠・硬い影、
// 短いラベルのみ、絵文字なし）。提示カードはサーバーで
// 預かり（エスクロー）、双方提示＋双方合意で成立する。

import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type ApiResponse } from "./api";
import { CardTile } from "./card";
import { playCoinFanfare } from "./audio"; // nda-trade-fx-v1
import { ELEMENT_NAMES, RARITY_LABEL, type Card, type Fighter } from "./game";

type Session = NonNullable<ApiResponse<typeof api, "tradeState">["session"]>;
type Listing = ApiResponse<typeof api, "tradeState">["listings"][number];
type TradeCard = NonNullable<Session["yourCard"]>;

function tradeToken(): string {
  try {
    let token = window.localStorage.getItem("nda-online-token");
    if (!token) {
      token = `tok-${crypto.randomUUID()}`;
      window.localStorage.setItem("nda-online-token", token);
    }
    return token;
  } catch {
    return `ephemeral-${Math.random().toString(36).slice(2)}-${Date.now()}`;
  }
}

const RARITIES = ["normal", "rare", "sr", "ultra", "legend", "lr"] as const;
type Rarity = (typeof RARITIES)[number];

function asFighter(c: TradeCard): Fighter {
  return {
    ...c,
    appearance: c.appearance as Fighter["appearance"],
    scene: c.scene as Fighter["scene"],
  } as Fighter;
}

function CardBox({ card, label }: { card: TradeCard | null; label: string }) {
  return (
    <div className="nda-trade-cardbox">
      <p className="nda-trade-cardbox-label">{label}</p>
      {card ? (
        <>
          <div className="mx-auto w-[128px]"><CardTile fighter={asFighter(card)} /></div>
          <p className="nda-trade-cardmeta">
            {card.name} Lv{card.level}
            {card.atkBoost || card.defBoost || card.spdBoost
              ? ` 強化+${card.atkBoost + card.defBoost + card.spdBoost}` : ""}
            {card.premium ? " プレミアム" : ""}
          </p>
        </>
      ) : (
        <div className="nda-trade-empty">まだ出してない</div>
      )}
    </div>
  );
}


// nda-trade-fx-v1 (2027-01-01 未來指示「トレードは全て
// トレード演出出るように、めちゃくちゃ凝ったやつクソドパに」):
// 全トレード成立共通の演出。紫の？カード裏が飛び込んで
// 交差スワップ→閃光・放射光→表返って公開、紙吹雪と
// 金ドパ文字。ミステリーは相手カードが？から公開される。
const FX_SEEN_KEY = "nda-trade-fx-seen-v1";
const MYSTERY_POPUP_SEEN_KEY = "nda-mystery-trade-popup-seen-v1";
function loadSeen(key: string): Set<string> {
  try { return new Set(JSON.parse(window.localStorage.getItem(key) || "[]") as string[]); }
  catch { return new Set(); }
}
function markSeen(key: string, id: string): void {
  try {
    const s = loadSeen(key); s.add(id);
    window.localStorage.setItem(key, JSON.stringify([...s].slice(-200)));
  } catch { /* ignore */ }
}
export type TradeFxData = {
  key: string; given: TradeCard; received: TradeCard;
  mystery: boolean; listingId?: number;
};
const FX_PARTICLES = Array.from({ length: 42 }, (_, i) => ({
  left: (i * 37) % 100, delay: ((i * 13) % 10) / 10,
  size: 6 + ((i * 7) % 8), hue: [46, 275, 200, 330, 120][i % 5],
  drift: ((i * 29) % 81) - 40,
}));
function TradeFx({ fx, onClose }: { fx: TradeFxData; onClose: () => void }) {
  useEffect(() => {
    const t1 = window.setTimeout(() => playCoinFanfare(), 1500);
    try { navigator.vibrate?.([40, 60, 40, 60, 120]); } catch { /* ignore */ }
    return () => window.clearTimeout(t1);
  }, []);
  const slot = (card: TradeCard, side: "left" | "right", label: string) => (
    <div className={`nda-tradefx-slot nda-tradefx-slot--${side}`}>
      <div className="nda-tradefx-flip">
        <div className="nda-tradefx-back" aria-hidden="true">
          <span>?</span><span>?</span><span>?</span><span>?</span><span>?</span>
        </div>
        <div className="nda-tradefx-front"><CardTile fighter={asFighter(card)} /></div>
      </div>
      <p className="nda-tradefx-label">{label}</p>
    </div>
  );
  return (
    <div className="nda-tradefx font-dot" role="dialog" aria-label="トレード成立演出"
      onClick={onClose}>
      <div className="nda-tradefx-rays" aria-hidden="true" />
      <div className="nda-tradefx-flash" aria-hidden="true" />
      {FX_PARTICLES.map((pt, i) => (
        <span key={i} className="nda-tradefx-confetti" aria-hidden="true"
          style={{
            left: `${pt.left}%`, width: pt.size, height: pt.size * 1.6,
            background: `hsl(${pt.hue} 95% 62%)`,
            animationDelay: `${1.45 + pt.delay}s`,
            ["--drift" as string]: `${pt.drift}px`,
          }} />
      ))}
      <p className="nda-tradefx-title">
        {fx.mystery ? "ミステリートレード成立！" : "トレード成立！"}
      </p>
      <div className="nda-tradefx-stage">
        {slot(fx.given, "left", "出したカード")}
        <span className="nda-tradefx-swap" aria-hidden="true">⇄</span>
        {slot(fx.received, "right", "もらったカード")}
      </div>
      <p className="nda-tradefx-get">「{fx.received.name}」ゲット！</p>
      <p className="nda-tradefx-tap">タップで閉じる</p>
    </div>
  );
}

type PickPurpose =
  | { kind: "match" }
  | { kind: "offer"; sessionId: number }
  | { kind: "list" }
  | { kind: "mystery" } // nda-mystery-trade-v1
  | { kind: "fulfill"; listing: Listing };

export function TradeView({ cards, initialResultListingId = null }:
  { cards: Card[]; initialResultListingId?: number | null }) {
  const queryClient = useQueryClient();
  const tokenRef = useRef("");
  if (!tokenRef.current) tokenRef.current = tradeToken();
  const token = tokenRef.current;
  const [screen, setScreen] = useState<"home" | "room" | "browse" | "session" | "mystery" | "result">(
    initialResultListingId ? "result" : "home"); // nda-mystery-trade-v1
  const [fx, setFx] = useState<TradeFxData | null>(null); // nda-trade-fx-v1
  const [resultSnap, setResultSnap] = useState<Listing | null>(null);
  const [pick, setPick] = useState<PickPurpose | null>(null);
  const [pickQuery, setPickQuery] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [newRoomCode, setNewRoomCode] = useState(""); // nda-trade-room-code-set-v1
  const [copied, setCopied] = useState(false); // nda-trade-code-copy-v1
  const [browseQuery, setBrowseQuery] = useState("");
  const [browseRarity, setBrowseRarity] = useState<Rarity | "">("");
  const [wantName, setWantName] = useState("");
  const [wantRarity, setWantRarity] = useState<Rarity | "">("");
  const [wantElement, setWantElement] = useState("");
  const [wantMinLevel, setWantMinLevel] = useState(1);
  const [listCardId, setListCardId] = useState<number | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const claimedRef = useRef(new Set<string>());

  const profile = useQuery({ queryKey: ["profile"], queryFn: () => api.getProfile({}) });
  const myName = (profile.data?.playerName || "プレイヤー").slice(0, 16);

  const state = useQuery({
    queryKey: ["tradeState", token],
    queryFn: () => api.tradeState({ token, name: myName }),
    refetchInterval: screen === "session" ? 2500 : 8000,
  });
  const session = state.data?.session ?? null;
  const myListings = state.data?.listings ?? [];
  const myGts = myListings.filter((l) => l.kind !== "mystery");
  const myMystery = myListings.filter((l) => l.kind === "mystery");

  const browse = useQuery({
    queryKey: ["tradeBrowse", token, browseQuery, browseRarity],
    queryFn: () => api.tradeListBrowse({
      token,
      ...(browseQuery.trim() ? { query: browseQuery.trim() } : {}),
      ...(browseRarity ? { rarity: browseRarity } : {}),
    }),
    enabled: screen === "browse",
    refetchInterval: screen === "browse" ? 8000 : false,
  });

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: ["tradeState"] });
    void queryClient.invalidateQueries({ queryKey: ["tradeBrowse"] });
    void queryClient.invalidateQueries({ queryKey: ["cards"] });
  };
  const fail = (e: unknown) => setMsg(e instanceof Error ? e.message : "うまくいかなかった");

  // 成立・中止・期限切れの受け取りは自動で一度だけ。
  useEffect(() => {
    const jobs: { key: string; run: () => Promise<{ claimed: boolean; cardName: string | null }> }[] = [];
    if (session && session.status !== "waiting" && session.status !== "active" &&
        !session.yourClaimed && session.yourCard) {
      jobs.push({
        key: `s${session.id}`,
        run: () => api.tradeClaim({ token, sessionId: session.id }),
      });
    }
    for (const l of myListings) {
      if (l.status !== "open" && !l.yourClaimed) {
        jobs.push({ key: `l${l.id}`, run: () => api.tradeClaim({ token, listingId: l.id }) });
      }
    }
    for (const job of jobs) {
      if (claimedRef.current.has(job.key)) continue;
      claimedRef.current.add(job.key);
      void job.run().then((r) => {
        if (r.claimed && r.cardName) setMsg(`「${r.cardName}」を受け取った！`);
        refresh();
      }).catch(() => { claimedRef.current.delete(job.key); });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.id, session?.status, session?.yourClaimed, myListings.map((l) => `${l.id}:${l.status}:${l.yourClaimed}`).join(",")]);


  // nda-trade-fx-v1: 全トレード成立で演出を一度だけ出す。
  // セッション成立・募集成立・ミステリー成立（待機中に相手が
  // 登録して成立した分もポーリングで拾う）。
  useEffect(() => {
    if (fx) return;
    const seen = loadSeen(FX_SEEN_KEY);
    if (session?.status === "completed" && session.yourCard && session.opponentCard &&
        !seen.has(`s${session.id}`)) {
      markSeen(FX_SEEN_KEY, `s${session.id}`);
      setFx({ key: `s${session.id}`, given: session.yourCard,
        received: session.opponentCard, mystery: false });
      return;
    }
    for (const l of myListings) {
      if (l.status !== "completed" || !l.fulfillerCard || seen.has(`l${l.id}`)) continue;
      markSeen(FX_SEEN_KEY, `l${l.id}`);
      if (l.kind === "mystery") markSeen(MYSTERY_POPUP_SEEN_KEY, `l${l.id}`);
      setResultSnap(l);
      setFx({
        key: `l${l.id}`, mystery: l.kind === "mystery", listingId: l.id,
        given: l.mine ? l.card : l.fulfillerCard,
        received: l.mine ? l.fulfillerCard : l.card,
      });
      break;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.id, session?.status, myListings.map((l) => `${l.id}:${l.status}`).join(","), !!fx]);

  // 左ポップアップから来たら成立画面へ（nda-mystery-trade-v1）。
  useEffect(() => {
    if (!initialResultListingId) return;
    const l = myListings.find((x) => x.id === initialResultListingId);
    if (l) { setResultSnap(l); setScreen("result"); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialResultListingId, myListings.map((l) => l.id).join(",")]);

  const matchMut = useMutation({
    mutationFn: (cardId: number) => api.tradeMatch({ token, name: myName, cardId }),
    onSuccess: () => { setPick(null); setScreen("session"); refresh(); },
    onError: fail,
  });
  const roomCreateMut = useMutation({
    mutationFn: () => api.tradeRoomCreate({ token, name: myName, code: newRoomCode.trim().toUpperCase() }),
    onSuccess: () => { setScreen("session"); refresh(); },
    onError: fail,
  });
  const roomJoinMut = useMutation({
    mutationFn: () => api.tradeRoomJoin({ token, name: myName, code: roomCode.trim().toUpperCase() }),
    onSuccess: () => { setScreen("session"); refresh(); },
    onError: fail,
  });
  const offerMut = useMutation({
    mutationFn: (v: { sessionId: number; cardId: number | null }) =>
      api.tradeOffer({ token, sessionId: v.sessionId, cardId: v.cardId }),
    onSuccess: () => { setPick(null); refresh(); },
    onError: fail,
  });
  const confirmMut = useMutation({
    mutationFn: (v: { sessionId: number; confirm: boolean }) =>
      api.tradeConfirm({ token, sessionId: v.sessionId, confirm: v.confirm }),
    onSuccess: () => refresh(),
    onError: fail,
  });
  const cancelMut = useMutation({
    mutationFn: (sessionId: number) => api.tradeCancel({ token, sessionId }),
    onSuccess: () => refresh(),
    onError: fail,
  });
  const listCreateMut = useMutation({
    mutationFn: () => api.tradeListCreate({
      token, name: myName, cardId: listCardId!,
      ...(wantName.trim() ? { wantName: wantName.trim() } : {}),
      ...(wantRarity ? { wantRarity } : {}),
      ...(wantElement ? { wantElement } : {}),
      wantMinLevel,
    }),
    onSuccess: () => {
      setListCardId(null); setWantName(""); setWantRarity(""); setWantElement(""); setWantMinLevel(1);
      setMsg("募集を公開した！"); refresh();
    },
    onError: fail,
  });
  const listCancelMut = useMutation({
    mutationFn: (listingId: number) => api.tradeListCancel({ token, listingId }),
    onSuccess: () => refresh(),
    onError: fail,
  });
  const fulfillMut = useMutation({
    mutationFn: (v: { listingId: number; cardId: number }) =>
      api.tradeListFulfill({ token, name: myName, listingId: v.listingId, cardId: v.cardId }),
    onSuccess: (l) => {
      setPick(null); refresh();
      if (l.fulfillerCard) {
        markSeen(FX_SEEN_KEY, `l${l.id}`); setResultSnap(l);
        setFx({ key: `l${l.id}`, mystery: false, listingId: l.id,
          given: l.fulfillerCard, received: l.card });
      }
    },
    onError: fail,
  });
  const mysteryMut = useMutation({
    mutationFn: (cardId: number) => api.tradeMysteryRegister({ token, name: myName, cardId }),
    onSuccess: (l) => {
      setPick(null); refresh();
      if (l.status === "completed" && l.fulfillerCard) {
        markSeen(FX_SEEN_KEY, `l${l.id}`);
        markSeen(MYSTERY_POPUP_SEEN_KEY, `l${l.id}`);
        setResultSnap(l); setScreen("result");
        setFx({ key: `l${l.id}`, mystery: true, listingId: l.id,
          given: l.fulfillerCard, received: l.card });
      } else {
        setScreen("mystery");
        setMsg("登録した！相手が登録したら勝手に成立するよ");
      }
    },
    onError: fail,
  });
  const busy = mysteryMut.isPending || matchMut.isPending || roomCreateMut.isPending || roomJoinMut.isPending ||
    offerMut.isPending || confirmMut.isPending || cancelMut.isPending ||
    listCreateMut.isPending || fulfillMut.isPending;

  const elementOptions = useMemo(() => {
    const seen = new Map<string, string>();
    for (const [id, label] of Object.entries(ELEMENT_NAMES)) {
      if (!seen.has(label)) seen.set(label, id);
    }
    return [...seen.entries()].map(([label, id]) => ({ id, label }));
  }, []);

  const pickCards = useMemo(() => {
    let list = cards;
    if (pick?.kind === "fulfill") {
      const l = pick.listing;
      list = list.filter((c) =>
        (!l.wantName || c.name === l.wantName) &&
        (!l.wantRarity || c.rarity === l.wantRarity) &&
        (!l.wantElement || c.elementId === l.wantElement || c.subElementId === l.wantElement));
    }
    const q = pickQuery.trim();
    if (q) list = list.filter((c) => c.name.includes(q));
    return list.slice(0, 120);
  }, [cards, pick, pickQuery]);

  const wantText = (l: Listing) => [
    l.wantName ? `「${l.wantName}」` : null,
    l.wantRarity ? RARITY_LABEL[l.wantRarity] ?? l.wantRarity : null,
    l.wantElement ? ELEMENT_NAMES[l.wantElement] ?? l.wantElement : null,
    l.wantMinLevel > 1 ? `Lv${l.wantMinLevel}以上` : null,
  ].filter(Boolean).join("・") || "なんでもOK";

  const fxEl = fx ? (
    <TradeFx fx={fx} onClose={() => {
      const done = fx; setFx(null);
      if (done.listingId) setScreen("result");
    }} />
  ) : null;

  if (pick) {
    return (
      <div className="nda-trade font-dot">
        {fxEl}
        <div className="nda-trade-head">
          <button type="button" className="nda-trade-back" onClick={() => setPick(null)}>← 戻る</button>
          <h2>出すカード</h2><span className="w-[76px]" />
        </div>
        <input className="nda-trade-input" value={pickQuery} onChange={(e) => setPickQuery(e.target.value)}
          placeholder="名前で探す" aria-label="カードを名前で探す" />
        {msg && <p className="nda-trade-msg" role="alert">{msg}</p>}
        {pickCards.length === 0 && <p className="nda-trade-note">出せるカードがない</p>}
        <div className="nda-trade-grid">
          {pickCards.map((c) => (
            <button key={c.id} type="button" disabled={busy}
              aria-label={`${c.name}を出す`}
              onClick={() => {
                setMsg(null);
                if (pick.kind === "match") matchMut.mutate(c.id);
                else if (pick.kind === "offer") offerMut.mutate({ sessionId: pick.sessionId, cardId: c.id });
                else if (pick.kind === "list") { setListCardId(c.id); setPick(null); }
                else if (pick.kind === "mystery") mysteryMut.mutate(c.id);
                else fulfillMut.mutate({ listingId: pick.listing.id, cardId: c.id });
              }}>
              <CardTile fighter={c} />
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (screen === "session" && session) {
    const done = session.status === "completed";
    const ended = done || session.status === "cancelled" || session.status === "expired";
    return (
      <div className="nda-trade font-dot">
        {fxEl}
        <div className="nda-trade-head">
          <button type="button" className="nda-trade-back" onClick={() => setScreen("home")}>← 戻る</button>
          <h2>トレード</h2><span className="w-[76px]" />
        </div>
        {session.code && session.status === "waiting" && (
          <button type="button" className="nda-trade-code nda-trade-code-copy"
            aria-label={`ルームコード${session.code}をコピーする`}
            onClick={() => {
              const code = session.code!;
              const done = () => { setCopied(true); window.setTimeout(() => setCopied(false), 2000); };
              if (navigator.clipboard?.writeText) void navigator.clipboard.writeText(code).then(done).catch(() => setMsg("コピーできなかった"));
              else {
                const ta = document.createElement("textarea");
                ta.value = code; document.body.appendChild(ta); ta.select();
                try { document.execCommand("copy"); done(); } catch { setMsg("コピーできなかった"); }
                ta.remove();
              }
            }}>
            ルームコード<span>{session.code}</span>
            <span className="nda-trade-copy-label">{copied ? "コピー完了！" : "タップでコピー"}</span>
          </button>
        )}
        <p className="nda-trade-note" role="status">
          {session.status === "waiting" ? "相手を待ってる…"
            : session.status === "active"
              ? session.opponentName ? `${session.opponentName} とトレード中` : "相手を待ってる…"
              : done ? "トレード成立！"
                : session.status === "expired" ? "時間切れ。カードは戻るよ" : "トレードをやめた。カードは戻るよ"}
        </p>
        <div className="nda-trade-versus">
          <CardBox card={session.yourCard} label="あなたのカード" />
          <span className="nda-trade-arrow" aria-hidden="true">⇄</span>
          <CardBox card={session.opponentCard} label={session.opponentName ?? "相手"} />
        </div>
        {msg && <p className="nda-trade-msg" role="alert">{msg}</p>}
        {!ended && (
          <div className="nda-trade-actions">
            <button type="button" className="nda-trade-btn nda-trade-btn--sky" disabled={busy}
              onClick={() => { setMsg(null); setPick({ kind: "offer", sessionId: session.id }); }}>
              {session.yourCard ? "カードを変える" : "カードを出す"}
            </button>
            {session.yourCard && (
              <button type="button" className="nda-trade-btn" disabled={busy}
                onClick={() => offerMut.mutate({ sessionId: session.id, cardId: null })}>
                カードを下げる
              </button>
            )}
            <button type="button" className="nda-trade-btn nda-trade-btn--gold" disabled={busy ||
              session.status !== "active" || !session.yourCard || !session.opponentCard}
              aria-pressed={session.yourConfirm}
              onClick={() => confirmMut.mutate({ sessionId: session.id, confirm: !session.yourConfirm })}>
              {session.yourConfirm ? "合意済み（取り消す）" : "これで合意"}
            </button>
            <p className="nda-trade-note">
              {session.opponentConfirm ? "相手は合意済み" : "相手はまだ合意してない"}
            </p>
            <button type="button" className="nda-trade-btn nda-trade-btn--plain" disabled={busy}
              onClick={() => cancelMut.mutate(session.id)}>
              やめる
            </button>
          </div>
        )}
        {ended && (
          <button type="button" className="nda-trade-btn nda-trade-btn--gold" onClick={() => setScreen("home")}>
            トレードへ戻る
          </button>
        )}
      </div>
    );
  }

  if (screen === "room") {
    return (
      <div className="nda-trade font-dot">
        {fxEl}
        <div className="nda-trade-head">
          <button type="button" className="nda-trade-back" onClick={() => setScreen("home")}>← 戻る</button>
          <h2>ルーム</h2><span className="w-[76px]" />
        </div>
        {msg && <p className="nda-trade-msg" role="alert">{msg}</p>}
        <div className="nda-trade-panel">
          <label className="nda-trade-label" htmlFor="nda-trade-new-room-code">ルームコードを設定</label>
          <input id="nda-trade-new-room-code" className="nda-trade-input" value={newRoomCode}
            onChange={(e) => setNewRoomCode(e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, ""))}
            placeholder="ABC123" maxLength={12} autoCapitalize="characters" />
          <button type="button" className="nda-trade-big nda-trade-btn--gold"
            disabled={busy || newRoomCode.trim().length < 4}
            onClick={() => { setMsg(null); roomCreateMut.mutate(); }}>
            このコードでルームを作る
          </button>
        </div>
        <div className="nda-trade-panel">
          <label className="nda-trade-label" htmlFor="nda-trade-room-code">コードで入る</label>
          <input id="nda-trade-room-code" className="nda-trade-input" value={roomCode}
            onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
            placeholder="ABC123" maxLength={12} autoCapitalize="characters" />
          <button type="button" className="nda-trade-btn nda-trade-btn--sky" disabled={busy || roomCode.trim().length < 4}
            onClick={() => { setMsg(null); roomJoinMut.mutate(); }}>
            入る
          </button>
        </div>
      </div>
    );
  }

  if (screen === "browse") {
    const listCard = listCardId ? cards.find((c) => c.id === listCardId) : null;
    return (
      <div className="nda-trade font-dot">
        {fxEl}
        <div className="nda-trade-head">
          <button type="button" className="nda-trade-back" onClick={() => setScreen("home")}>← 戻る</button>
          <h2>募集</h2><span className="w-[76px]" />
        </div>
        {msg && <p className="nda-trade-msg" role="alert">{msg}</p>}
        <section className="nda-trade-panel nda-boshu-sheet" aria-label="カードを公開して募集">
          <h3>カードを公開して募集</h3>
          {listCard ? (
            <div className="mx-auto w-[128px]"><CardTile fighter={listCard} /></div>
          ) : (
            <button type="button" className="nda-trade-btn nda-trade-btn--sky"
              onClick={() => setPick({ kind: "list" })}>出すカードを選ぶ</button>
          )}
          {listCard && (
            <button type="button" className="nda-trade-btn" onClick={() => setPick({ kind: "list" })}>
              カードを変える
            </button>
          )}
          <label className="nda-trade-label">欲しいカードの名前（空でOK）
            <input className="nda-trade-input" value={wantName} maxLength={40}
              onChange={(e) => setWantName(e.target.value)} placeholder="名前" />
          </label>
          <div className="nda-trade-formrow">
            <label className="nda-trade-label">レアリティ
              <select className="nda-trade-input" value={wantRarity}
                onChange={(e) => setWantRarity(e.target.value as Rarity | "")}>
                <option value="">指定なし</option>
                {RARITIES.map((r) => <option key={r} value={r}>{RARITY_LABEL[r]}</option>)}
              </select>
            </label>
            <label className="nda-trade-label">属性
              <select className="nda-trade-input" value={wantElement}
                onChange={(e) => setWantElement(e.target.value)}>
                <option value="">指定なし</option>
                {elementOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
              </select>
            </label>
            <label className="nda-trade-label">Lv以上
              <input className="nda-trade-input" type="number" min={1} max={100} value={wantMinLevel}
                onChange={(e) => setWantMinLevel(Math.min(100, Math.max(1, Number(e.target.value) || 1)))} />
            </label>
          </div>
          <button type="button" className="nda-trade-btn nda-trade-btn--gold" disabled={busy || !listCardId}
            onClick={() => { setMsg(null); listCreateMut.mutate(); }}>
            公開する
          </button>
        </section>

        {myGts.length > 0 && (
          <section aria-label="自分の募集">
            <h3 className="nda-trade-subhead">自分の募集</h3>
            <div className="nda-trade-list">
              {myGts.map((l) => (
                <article key={l.id} className="nda-trade-row">
                  <div className="w-[84px] shrink-0"><CardTile fighter={asFighter(l.card)} /></div>
                  <div className="min-w-0 flex-1">
                    <p className="nda-trade-rowname">{l.card.name} Lv{l.card.level}</p>
                    <p className="nda-trade-note">欲しい：{wantText(l)}</p>
                    <p className="nda-trade-note">
                      {l.status === "open" ? "募集中"
                        : l.status === "completed" ? `${l.fulfillerName ?? "相手"} と成立！`
                          : l.status === "expired" ? "期限切れ" : "取り消し済み"}
                    </p>
                    {l.status === "open" && (
                      <button type="button" className="nda-trade-btn nda-trade-btn--plain" disabled={busy}
                        onClick={() => listCancelMut.mutate(l.id)}>取り消す</button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section aria-label="みんなの募集">
          <h3 className="nda-trade-subhead">みんなの募集</h3>
          <div className="nda-trade-formrow">
            <input className="nda-trade-input" value={browseQuery}
              onChange={(e) => setBrowseQuery(e.target.value)}
              placeholder="名前で探す" aria-label="募集を名前で探す" />
            <select className="nda-trade-input" value={browseRarity} aria-label="レアリティで絞る"
              onChange={(e) => setBrowseRarity(e.target.value as Rarity | "")}>
              <option value="">全部</option>
              {RARITIES.map((r) => <option key={r} value={r}>{RARITY_LABEL[r]}</option>)}
            </select>
          </div>
          {browse.isLoading && <p className="nda-trade-note">読み込み中…</p>}
          {browse.data && browse.data.listings.length === 0 && (
            <p className="nda-trade-note">募集はまだない</p>
          )}
          <div className="nda-trade-list">
            {(browse.data?.listings ?? []).map((l) => (
              <article key={l.id} className="nda-trade-row">
                <div className="w-[84px] shrink-0"><CardTile fighter={asFighter(l.card)} /></div>
                <div className="min-w-0 flex-1">
                  <p className="nda-trade-rowname">{l.card.name} Lv{l.card.level}</p>
                  <p className="nda-trade-note">{l.ownerName}</p>
                  <p className="nda-trade-note">欲しい：{wantText(l)}</p>
                  <button type="button" className="nda-trade-btn nda-trade-btn--gold" disabled={busy}
                    onClick={() => { setMsg(null); setPick({ kind: "fulfill", listing: l }); }}>
                    条件のカードを出す
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }


  if (screen === "result") {
    const l = resultSnap;
    const given = l ? (l.mine ? l.card : l.fulfillerCard) : null;
    const received = l ? (l.mine ? l.fulfillerCard : l.card) : null;
    const partner = l ? (l.mine ? l.fulfillerName : l.ownerName) : null;
    return (
      <div className="nda-trade font-dot">
        {fxEl}
        <div className="nda-trade-head">
          <button type="button" className="nda-trade-back" onClick={() => setScreen("home")}>← 戻る</button>
          <h2>{l?.kind === "mystery" ? "ミステリートレード成立！" : "トレード成立！"}</h2>
          <span className="w-[76px]" />
        </div>
        {l && given && received ? (
          <>
            <p className="nda-trade-note" role="status">
              {partner ? `${partner} と成立！` : "成立！"}
            </p>
            <div className="nda-trade-versus">
              <CardBox card={given} label="出したカード" />
              <span className="nda-trade-arrow" aria-hidden="true">⇄</span>
              <CardBox card={received} label="もらったカード" />
            </div>
            <p className="nda-trade-msg">「{received.name}」を受け取った！</p>
          </>
        ) : (
          <p className="nda-trade-note">成立したトレードは受け取り済みだよ</p>
        )}
        <button type="button" className="nda-trade-btn nda-trade-btn--gold"
          onClick={() => setScreen("home")}>トレードへ戻る</button>
      </div>
    );
  }

  if (screen === "mystery") {
    return (
      <div className="nda-trade font-dot">
        {fxEl}
        <div className="nda-trade-head">
          <button type="button" className="nda-trade-back" onClick={() => setScreen("home")}>← 戻る</button>
          <h2>ミステリートレード</h2><span className="w-[76px]" />
        </div>
        <div className="nda-mystery-bar" aria-hidden="true">
          <span className="nda-mystery-q">?</span><span className="nda-mystery-q">?</span><span className="nda-mystery-q">?</span><span className="nda-mystery-q">?</span><span className="nda-mystery-q">?</span><span className="nda-mystery-q">?</span><span className="nda-mystery-q">?</span>
        </div>
        {msg && <p className="nda-trade-msg" role="alert">{msg}</p>}
        <button type="button" className="nda-trade-big nda-mystery-btn" disabled={busy}
          onClick={() => { setMsg(null); setPick({ kind: "mystery" }); }}>
          <span aria-hidden="true">? ? ?</span> カードを登録する <span aria-hidden="true">? ? ?</span>
        </button>
        <p className="nda-trade-note">登録同士で勝手に成立。相手のカードは成立まで？のまま。</p>
        {myMystery.length === 0 && <p className="nda-trade-note">登録はまだない</p>}
        <div className="nda-trade-list">
          {myMystery.map((l) => (
            <article key={l.id} className="nda-trade-row nda-mystery-row">
              <div className="w-[84px] shrink-0"><CardTile fighter={asFighter(l.card)} /></div>
              <div className="min-w-0 flex-1">
                <p className="nda-trade-rowname">{l.card.name} Lv{l.card.level}</p>
                <p className="nda-trade-note">
                  {l.status === "open" ? "相手を待ってる… ？？？"
                    : l.status === "completed" ? `${l.fulfillerName ?? "相手"} と成立！`
                      : l.status === "expired" ? "期限切れ" : "取り消し済み"}
                </p>
                {l.status === "open" && (
                  <button type="button" className="nda-trade-btn nda-trade-btn--plain" disabled={busy}
                    onClick={() => listCancelMut.mutate(l.id)}>登録を取り消す</button>
                )}
                {l.status === "completed" && (
                  <button type="button" className="nda-trade-btn nda-mystery-btn" disabled={busy}
                    onClick={() => { setResultSnap(l); setScreen("result"); }}>成立画面を見る</button>
                )}
              </div>
              <span className="nda-mystery-q" aria-hidden="true">?</span>
            </article>
          ))}
        </div>
      </div>
    );
  }

  const mysteryOpen = myMystery.filter((l) => l.status === "open").length;
  const mysteryDoneCount = myMystery.filter((l) => l.status === "completed" && !l.yourClaimed).length;
  const mysteryDone = mysteryDoneCount > 0;
  const boshuDoneCount = myGts.filter((l) => l.status === "completed" && !l.yourClaimed).length; // nda-trade-badge-v1
  return (
    <div className="nda-trade font-dot">
      {fxEl}
      <div className="nda-trade-head"><span className="w-[76px]" /><h2>トレード</h2><span className="w-[76px]" /></div>
      {msg && <p className="nda-trade-msg" role="alert">{msg}</p>}
      {session && (session.status === "waiting" || session.status === "active") && (
        <button type="button" className="nda-trade-big nda-trade-btn--gold" onClick={() => setScreen("session")}>
          トレード中（続きへ）
        </button>
      )}
      <button type="button" className="nda-trade-big nda-trade-btn--gold" disabled={busy}
        onClick={() => { setMsg(null); setPick({ kind: "match" }); }}>
        トレード相手を探す
      </button>
      <button type="button" className="nda-trade-big nda-trade-btn--sky" disabled={busy}
        onClick={() => { setMsg(null); setScreen("room"); }}>
        ルームを作って探す
      </button>
      <button type="button" className="nda-trade-big nda-boshu-bar" disabled={busy}
        aria-label={boshuDoneCount ? `カードを公開して募集。成立${boshuDoneCount}件` : "カードを公開して募集"}
        onClick={() => { setMsg(null); setScreen("browse"); }}>
        カードを公開して募集
        {boshuDoneCount > 0 && <span className="nda-trade-badge" aria-hidden="true">{Math.min(boshuDoneCount, 9)}</span>}
      </button>
      <button type="button" className="nda-trade-big nda-mystery-btn nda-mystery-bar-btn" disabled={busy}
        aria-label={mysteryDoneCount ? `ミステリートレード。成立${mysteryDoneCount}件` : "ミステリートレード"}
        onClick={() => { setMsg(null); setScreen("mystery"); }}>
        <span className="nda-mystery-q" aria-hidden="true">?</span> ミステリートレード <span className="nda-mystery-q" aria-hidden="true">?</span>
        {mysteryDone ? " 成立！" : mysteryOpen ? ` 登録${mysteryOpen}件` : ""}
        {mysteryDoneCount > 0 && <span className="nda-trade-badge" aria-hidden="true">{Math.min(mysteryDoneCount, 9)}</span>}
      </button>
      <p className="nda-trade-note">出したカードは預かりになる。双方合意で成立。</p>
    </div>
  );
}
