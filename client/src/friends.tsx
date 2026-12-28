// フレンド (nda-friend-v1, 2026-12-18): バトル画面上部の
// フレンドアイコンから。フレンド確認、ID/QR検索で申請、
// 毎日1回ギフト（ガチャチケ1枚+100ジュエル）。
import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import jsQR from "jsqr";
import QRCode from "react-qr-code";
import { api } from "./api";
import { avatarById } from "./avatars";
import { TitleBadge } from "./player-level";

const panel = {
  background:
    "radial-gradient(rgba(138,106,36,0.10) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(180deg, #fffaf0 0%, #f7ead0 58%, #ecd9a8 100%)",
  border: "2px solid #a87b14",
  boxShadow: "0 3px 0 #6e4f08, 0 12px 28px rgba(74,48,8,0.35), inset 0 1.5px 0 #fff",
} as const;
const btn =
  "font-dot shrink-0 rounded-full border-2 border-[#a87b14] bg-gradient-to-b from-[#ffe9a8] to-[#e8b93e] px-4 py-1.5 text-[14px] font-bold text-[#5a3d00] shadow-[0_2px_0_#6e4f08] disabled:opacity-45";

type Friend = { userId: string; name: string; avatarId: string | null; giftSentToday: boolean; level: number; titleId: string; titleName: string };

// nda-polish-friend-id-input-v1: ID入力は小文字・空白・
// ハイフンなし・NDAなしの8文字でも受け付け、入力中から
// NDA-XXXX-XXXX の形に整える。貼り付けでも崩れない。
export function formatFriendId(raw: string): string {
  const alnum = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const body = alnum.startsWith("NDA") || "NDA".startsWith(alnum)
    ? alnum.slice(0, 11)
    : `NDA${alnum}`.slice(0, 11);
  return [body.slice(0, 3), body.slice(3, 7), body.slice(7, 11)]
    .filter(Boolean)
    .join("-");
}

function Row({ f, children }: { f: Friend; children?: React.ReactNode }) {
  const av = avatarById(f.avatarId);
  return (
    <div className="flex items-center gap-2.5 rounded-2xl px-3 py-2" style={panel}>
      {av ? (
        <img src={av.src} alt="" aria-hidden="true" draggable={false} className="h-[44px] w-[34px] shrink-0 object-contain object-bottom" />
      ) : (
        <span aria-hidden="true" className="font-dot flex h-[44px] w-[34px] shrink-0 items-center justify-center text-[20px] text-[#8a6a24]">？</span>
      )}
      <span className="min-w-0 flex-1">
        <span className="font-dot block truncate text-[16px] font-bold text-[#4a3200]">{f.name}</span>
        <span className="mt-0.5 block"><TitleBadge titleId={f.titleId} level={f.level} width={140} /></span>
        <span className="block text-[11px] tracking-wider text-[#8a6a24]">{f.userId}</span>
      </span>
      {children}
    </div>
  );
}

export function FriendsView({ onChallenge }: {
  // フレンド対戦申し込み (nda-friend-challenge-v1)
  onChallenge?: (f: { userId: string; name: string }) => void;
} = {}) {
  const queryClient = useQueryClient();
  const [notice, setNotice] = useState<string | null>(null);
  const [idText, setIdText] = useState("");
  const [found, setFound] = useState<Friend | null>(null);
  const [showQr, setShowQr] = useState(false);
  const [scanning, setScanning] = useState(false);
  // nda-polish-friend-scan-guard-v1: カメラ起動中の二重タップと
  // 起動完了前に画面を離れた場合のストリーム残りを防ぐ。
  const [scanStarting, setScanStarting] = useState(false);
  const aliveRef = useRef(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);

  const query = useQuery({ queryKey: ["friends"], queryFn: () => api.listFriends({}) });
  const data = query.data;

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: ["friends"] });
    void queryClient.invalidateQueries({ queryKey: ["profile"] });
  };
  const fail = (e: unknown) => setNotice(e instanceof Error ? e.message : "できなかった");

  const search = useMutation({
    mutationFn: (userId: string) => api.searchFriend({ userId }),
    onSuccess: (res) => {
      setFound(res.player);
      setNotice(res.found ? null : "そのIDのプレイヤーが見つからない");
    },
    onError: fail,
  });
  const request = useMutation({
    mutationFn: (userId: string) => api.requestFriend({ userId }),
    onSuccess: () => { setNotice("申請した！"); setFound(null); setIdText(""); refresh(); },
    onError: fail,
  });
  const respond = useMutation({
    mutationFn: (a: { userId: string; accept: boolean }) => api.respondFriend(a),
    onSuccess: (_r, a) => { setNotice(a.accept ? "フレンドになった！" : "拒否した"); refresh(); },
    onError: fail,
  });
  const gift = useMutation({
    mutationFn: (userId: string) => api.sendFriendGift({ userId }),
    onSuccess: () => { setNotice("ギフトを送った！チケット1枚＋100ジュエル"); refresh(); },
    onError: fail,
  });
  const claim = useMutation({
    mutationFn: () => api.claimFriendGifts({}),
    onSuccess: (res) => {
      setNotice(res.claimed ? `ギフト${res.claimed}件！チケット${res.ticketsGained}枚＋${res.cpGained}ジュエル` : "ギフトはないよ");
      refresh();
    },
    onError: fail,
  });

  function stopScan() {
    if (timerRef.current != null) window.clearInterval(timerRef.current);
    timerRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setScanning(false);
  }
  useEffect(() => {
    aliveRef.current = true;
    return () => { aliveRef.current = false; stopScan(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function startScan() {
    if (scanning || scanStarting) return;
    setNotice(null);
    setScanStarting(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      if (!aliveRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      streamRef.current = stream;
      setScanning(true);
      requestAnimationFrame(() => {
        const video = videoRef.current;
        if (!video) return;
        video.srcObject = stream;
        void video.play().catch(() => {});
        timerRef.current = window.setInterval(() => {
          const v = videoRef.current;
          if (!v || v.readyState < 2 || v.videoWidth === 0) return;
          const canvas = document.createElement("canvas");
          canvas.width = v.videoWidth;
          canvas.height = v.videoHeight;
          const g = canvas.getContext("2d");
          if (!g) return;
          g.drawImage(v, 0, 0);
          const img = g.getImageData(0, 0, canvas.width, canvas.height);
          const hit = jsQR(img.data, img.width, img.height);
          if (hit?.data) {
            const text = hit.data;
            stopScan();
            const m = text.toUpperCase().match(/NDA-[A-Z0-9]{4}-[A-Z0-9]{4}/);
            if (m) { setIdText(m[0]); search.mutate(m[0]); }
            else setNotice("フレンドのQRじゃないみたい");
          }
        }, 300);
      });
    } catch {
      if (aliveRef.current) setNotice("カメラを使えなかった。ID入力で探してね");
    } finally {
      if (aliveRef.current) setScanStarting(false);
    }
  }

  const submitSearch = () => {
    const userId = formatFriendId(idText);
    if (!/^NDA-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(userId)) {
      setNotice("IDはNDA-XXXX-XXXX");
      return;
    }
    setIdText(userId);
    setFound(null);
    search.mutate(userId);
  };

  return (
    <div className="nda-friend-v1 nda-polish-friend-id-input-v1 nda-polish-friend-scan-guard-v1 mx-auto w-full max-w-2xl px-4 pb-6 pt-2">
      <h2 className="font-dot other-heading">フレンド</h2>
      {notice && (
        <p role="status" className="font-dot mt-2 rounded-full px-4 py-1.5 text-center text-[14px] font-bold text-[#5a3d00]" style={panel}>
          {notice}
        </p>
      )}

      {/* 自分のID・QR */}
      <section className="mt-3 rounded-3xl p-4 text-center" style={panel} aria-label="自分のID">
        <p className="font-dot text-[13px] font-bold tracking-[0.2em] text-[#8a6a24]">自分のID</p>
        <p className="font-dot mt-0.5 text-[22px] font-bold tracking-wider text-[#4a3200]">
          {data?.myId ?? "…"}
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <button type="button" className={btn} onClick={() => setShowQr((v) => !v)}>
            {showQr ? "QRを閉じる" : "QRを見せる"}
          </button>
          <button
            type="button"
            className={btn}
            disabled={!data?.myId}
            onClick={() => {
              if (!data?.myId) return;
              void Promise.resolve().then(() => navigator.clipboard.writeText(data.myId))
                .then(() => setNotice("IDをコピーした！"))
                .catch(() => setNotice("コピーできなかった"));
            }}
          >
            IDコピー
          </button>
          {!!data?.giftInbox && (
            <button type="button" className={btn} disabled={claim.isPending} onClick={() => claim.mutate()}>
              ギフト{data.giftInbox}件を受け取る
            </button>
          )}
        </div>
        {showQr && data?.myId && (
          <div className="mx-auto mt-3 w-fit rounded-2xl bg-white p-3 shadow">
            <QRCode value={`NDA-FRIEND:${data.myId}`} size={196} />
          </div>
        )}
      </section>

      {/* ID / QR検索で申請 */}
      <section className="mt-3 rounded-3xl p-4" style={panel} aria-label="フレンドを探す">
        <h3 className="font-dot text-[16px] font-bold text-[#4a3200]">フレンドを探す</h3>
        <div className="mt-2 flex gap-2">
          <input
            value={idText}
            onChange={(e) => { setIdText(formatFriendId(e.target.value)); setFound(null); }}
            onKeyDown={(e) => { if (e.key === "Enter" && !search.isPending) submitSearch(); }}
            placeholder="NDA-XXXX-XXXX"
            aria-label="相手のID"
            autoComplete="off"
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            maxLength={13}
            className="font-dot min-w-0 flex-1 rounded-full border-2 border-[#a87b14] bg-[#fffaf0] px-4 py-2 text-[15px] font-bold tracking-wider text-[#4a3200] outline-none placeholder:text-[#c2a15c]"
          />
          <button type="button" className={btn} disabled={!idText.trim() || search.isPending}
            aria-busy={search.isPending}
            onClick={submitSearch}>
            {search.isPending ? "検索中…" : "検索"}
          </button>
          <button type="button" className={btn} disabled={scanStarting}
            aria-busy={scanStarting}
            onClick={() => (scanning ? stopScan() : void startScan())}>
            {scanning ? "やめる" : scanStarting ? "カメラ起動中…" : "QR読取"}
          </button>
        </div>
        {scanning && (
          <video ref={videoRef} playsInline muted aria-label="QRコード読み取りカメラ"
            className="mt-3 w-full rounded-2xl border-2 border-[#a87b14]" />
        )}
        {found && (
          <div className="mt-3">
            <Row f={found}>
              <button type="button" className={btn} disabled={request.isPending}
                onClick={() => request.mutate(found.userId)}>
                申請する
              </button>
            </Row>
          </div>
        )}
      </section>

      {/* 受信申請 */}
      {!!data?.incoming.length && (
        <section className="mt-3" aria-label="届いた申請">
          <h3 className="font-dot text-[16px] font-bold text-[#4a3200]">届いた申請</h3>
          <div className="mt-2 grid gap-2">
            {data.incoming.map((f) => (
              <Row key={f.userId} f={f}>
                <button type="button" className={btn} disabled={respond.isPending}
                  onClick={() => respond.mutate({ userId: f.userId, accept: true })}>承認</button>
                <button type="button" className={btn} disabled={respond.isPending}
                  onClick={() => respond.mutate({ userId: f.userId, accept: false })}>拒否</button>
              </Row>
            ))}
          </div>
        </section>
      )}

      {/* フレンド一覧＋ギフト */}
      <section className="mt-3" aria-label="フレンド一覧">
        <h3 className="font-dot text-[16px] font-bold text-[#4a3200]">
          フレンド{data ? ` ${data.friends.length}人` : ""}
        </h3>
        <div className="mt-2 grid gap-2">
          {data?.friends.map((f) => (
            <Row key={f.userId} f={f}>
              {onChallenge && (
                <button type="button" className={btn}
                  aria-label={`${f.name}に対戦を申し込む`}
                  onClick={() => onChallenge({ userId: f.userId, name: f.name })}>
                  対戦
                </button>
              )}
              <button type="button" className={btn}
                disabled={f.giftSentToday || gift.isPending}
                aria-label={`${f.name}にギフトを送る`}
                onClick={() => gift.mutate(f.userId)}>
                {f.giftSentToday ? "送信済み" : "ギフト"}
              </button>
            </Row>
          ))}
          {data && data.friends.length === 0 && (
            <p className="font-dot rounded-2xl px-4 py-3 text-center text-[14px] text-[#8a6a24]" style={panel}>
              まだいない。IDかQRで探そう
            </p>
          )}
          {query.isPending && (
            <p className="font-dot py-3 text-center text-[14px] text-[#8a6a24]">読み込み中…</p>
          )}
          {query.isError && (
            <p className="font-dot rounded-2xl px-4 py-3 text-center text-[14px] text-[#8a6a24]" style={panel}>
              読み込めなかった
              <button type="button" className={`${btn} ml-2`} onClick={() => void query.refetch()}>再読み込み</button>
            </p>
          )}
        </div>
      </section>

      {!!data?.outgoing.length && (
        <section className="mt-3" aria-label="申請中">
          <h3 className="font-dot text-[16px] font-bold text-[#4a3200]">申請中</h3>
          <div className="mt-2 grid gap-2">
            {data.outgoing.map((f) => <Row key={f.userId} f={f} />)}
          </div>
        </section>
      )}
    </div>
  );
}
