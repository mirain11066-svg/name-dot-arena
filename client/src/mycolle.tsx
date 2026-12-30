// マイコレ (nda-mycolle-v1, 2026-12-18)
// 見やすさ・編集しやすさ (nda-mycolle-edit-v3, 2026-12-19):
// 生成素材2枚追加 (白ラベンダー真珠パネル / 空きスリーブ、
// 文字なし・軽量化済み)。背景名をスマホでも常時表示、空き
// スロットで3列の行を埋める、編集はプレビュー選択→前へ/外す/
// 次へ、保存・戻るは上部固定＋下部にも同配置、追加候補は
// ページスクロールのみ (入れ子スクロール廃止)＋60枚ずつ表示、
// タップ領域44px以上。
// 展示ボード化 (nda-mycolle-vibe-v2, 2026-12-19): 参考写真の
// 雰囲気だけ取り入れ。白ラベンダーの丸い操作パネル＋虹の細線、
// ウォールナット木目＋真鍮リベットの展示フレーム＋スタンド脚、
// マスタード金のコイン星パターンの題字帯、スリーブ入りカードの
// 3列展示。キャラ・ロゴ・文字・公式素材は不使用。素材は生成
// ドット質感タイル2枚 (embedded-art/mycolle-board-wood.webp /
// mycolle-mat-gold.webp、文字なし)。
// カード内タブ「マイコレ」: 好きなカードを3×30=90枚まで
// 並べるマイコレクションを最大20個。背景は生成ドット絵
// デフォルト10種＋勝利宝箱で増える6種。左上の
// マイプロフィールから公開設定（非公開/フレンド/みんな）。
// 「みんなのマイコレ」で公開・フレンドのものを閲覧し、
// いいね・コメント・保存ができる。
// 未入手の宝箱背景は絵も名前も出さない (nda-mycolle-bg-lock-v1):
// 背景一覧・プレビュー・みんなのマイコレとも「？？？／宝箱で入手」
// のロック表示だけにし、絵ファイルも読み込まない。入手済みと
// デフォルト10種だけ表示・選択できる。宝箱入手時の開示は維持。

import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type ApiResponse } from "./api";
import { CardTile } from "./card";
import { avatarById } from "./avatars";
import { TitleBadge } from "./player-level";
import type { Card, Fighter } from "./game";

import bgCastle from "./assets/mycolle-bg-castle.webp";
import bgLibrary from "./assets/mycolle-bg-library.webp";
import bgSakura from "./assets/mycolle-bg-sakura.webp";
import bgAurora from "./assets/mycolle-bg-aurora.webp";
import bgBeach from "./assets/mycolle-bg-beach.webp";
import bgAutumn from "./assets/mycolle-bg-autumn.webp";
import bgSunset from "./assets/mycolle-bg-sunset.webp";
import bgRainbow from "./assets/mycolle-bg-rainbow.webp";
import bgRuins from "./assets/mycolle-bg-ruins.webp";
import bgSky from "./assets/mycolle-bg-sky.webp";
import bgDeepsea from "./assets/mycolle-bg-deepsea.webp";
import bgVolcano from "./assets/mycolle-bg-volcano.webp";
import bgPrism from "./assets/mycolle-bg-prism.webp";
import bgTreasure from "./assets/mycolle-bg-treasure.webp";
import bgMoonforest from "./assets/mycolle-bg-moonforest.webp";
import bgSpace from "./assets/mycolle-bg-space.webp";
import boardWood from "./assets/mycolle-board-wood.webp";
import matGold from "./assets/mycolle-mat-gold.webp";
import panelLavender from "./assets/mycolle-panel-lavender.webp";
import slotEmpty from "./assets/mycolle-slot-empty.webp";

export const MYCOLLE_BGS: { id: string; name: string; src: string; chest?: boolean }[] = [
  { id: "castle", name: "城下町", src: bgCastle },
  { id: "library", name: "王宮図書館", src: bgLibrary },
  { id: "sakura", name: "桜庭園", src: bgSakura },
  { id: "aurora", name: "オーロラ雪山", src: bgAurora },
  { id: "beach", name: "南国の海", src: bgBeach },
  { id: "autumn", name: "紅葉の森", src: bgAutumn },
  { id: "sunset", name: "夕焼け草原", src: bgSunset },
  { id: "rainbow", name: "虹の花畑", src: bgRainbow },
  { id: "ruins", name: "古代遺跡", src: bgRuins },
  { id: "sky", name: "天空城", src: bgSky },
  { id: "deepsea", name: "深海宮殿", src: bgDeepsea, chest: true },
  { id: "volcano", name: "溶岩火山", src: bgVolcano, chest: true },
  { id: "prism", name: "虹プリズム", src: bgPrism, chest: true },
  { id: "treasure", name: "宝物庫", src: bgTreasure, chest: true },
  { id: "moonforest", name: "月夜の森", src: bgMoonforest, chest: true },
  { id: "space", name: "宇宙", src: bgSpace, chest: true },
];
// nda-mycolle-bg-lock-v1: 宝箱背景は入手済みのときだけ絵・名前を
// 出す。未入手（サーバーが伏せた "locked" 含む）は絵ファイルへ
// 一切触れず、名前も返さない。デフォルト10種は常時表示可。
const bgEntry = (id: string) => MYCOLLE_BGS.find((b) => b.id === id);
const bgVisible = (id: string, unlockedBgs?: string[]) => {
  const bg = bgEntry(id);
  return !!bg && (!bg.chest || (unlockedBgs?.includes(bg.id) ?? false));
};
const bgSrc = (id: string, unlockedBgs?: string[]) =>
  bgVisible(id, unlockedBgs) ? bgEntry(id)!.src : null;
const bgName = (id: string, unlockedBgs?: string[]) =>
  bgVisible(id, unlockedBgs) ? bgEntry(id)!.name : "？？？";

type Visibility = "private" | "friend" | "public";
const VIS_LABEL: Record<Visibility, string> = {
  private: "非公開",
  friend: "フレンド公開",
  public: "みんなに公開",
};
// 公開設定の色分け (nda-mycolle-vis-color-v1)
const VIS_COLOR: Record<Visibility, { on: string; edge: string; off: string; ink: string }> = {
  private: { on: "linear-gradient(180deg,#b9a8e8,#7c5cd6)", edge: "#4c2a9e", off: "linear-gradient(180deg,#f4f0ff,#e2d9fb)", ink: "#4c2a9e" },
  friend: { on: "linear-gradient(180deg,#a8dcff,#2f9be8)", edge: "#0369a1", off: "linear-gradient(180deg,#f0f9ff,#d6ecfd)", ink: "#0369a1" },
  public: { on: "linear-gradient(180deg,#b6f0c2,#2fbf5a)", edge: "#1e7d32", off: "linear-gradient(180deg,#f2fff5,#d9f7e0)", ink: "#1e7d32" },
};
type Colle = ApiResponse<typeof api, "getMyColle">["mine"][number];

const goldBtn =
  "font-dot min-h-[44px] rounded-full px-4 text-[13.5px] font-black text-[#2a1c00] active:translate-y-[1px] disabled:opacity-50";
const goldStyle = {
  background: "linear-gradient(180deg,#ffe27a,#e8b81e)",
  border: "2px solid #a87b14",
  boxShadow: "0 3px 0 #6e4f08, inset 0 1px 0 #fff",
} as const;
const paleBtn =
  "font-dot min-h-[44px] rounded-full px-4 text-[13.5px] font-bold text-[#5a3d05] active:translate-y-[1px] disabled:opacity-50";
// 写真1の白ラベンダー操作パネル
const panelStyle = {
  backgroundImage: `linear-gradient(160deg,rgb(255,255,255) 0%,rgb(244,241,253) 55%,rgb(231,226,247) 100%), url(${panelLavender})`,
  backgroundSize: "auto, 300px 300px",
  border: "2px solid #d9d2ef",
  boxShadow: "0 4px 14px rgba(90,70,160,0.16), inset 0 1px 0 #fff",
} as const;
const segStyle = {
  background: "linear-gradient(180deg,#ece8fa,#ddd6f2)",
  border: "2px solid #cfc6ea",
  boxShadow: "inset 0 2px 5px rgba(90,70,160,0.18)",
} as const;
const paleStyle = {
  background: "linear-gradient(180deg,#fffdf4,#f3e5bd)",
  border: "2px solid #b98d2f",
  boxShadow: "0 2px 0 rgba(110,79,8,0.7), inset 0 1px 0 #fff",
} as const;

const rivetStyle = {
  background:
    "radial-gradient(circle at 35% 30%,#fff6d8 0%,#f4d67a 38%,#c79a2e 72%,#7a5a10 100%)",
  border: "1.5px solid #5a3f08",
  boxShadow: "0 1px 3px rgba(0,0,0,0.55), inset 0 -2px 3px rgba(90,60,0,0.55)",
} as const;

function ColleBoard({
  colle,
  onCard,
  editIndex,
  onEditSelect,
  unlockedBgs,
}: {
  colle: Colle;
  onCard?: (id: number) => void;
  editIndex?: number | null;
  onEditSelect?: (index: number) => void;
  // 見る側の入手済み背景。未入手の宝箱背景はロック表示にする
  // (nda-mycolle-bg-lock-v1)。未取得の間も伏せる側に倒す。
  unlockedBgs?: string[];
}) {
  const shownBgSrc = bgSrc(colle.bgId, unlockedBgs);
  const bgLocked = shownBgSrc === null;
  const count = colle.cards.length;
  // 空きスロットで最後の行を埋める。編集中は次の行も見せる。
  const empties =
    count === 0
      ? 3
      : count % 3 !== 0
        ? 3 - (count % 3)
        : onEditSelect && count < 90
          ? 3
          : 0;
  return (
    <div>
      <div
        className="relative rounded-[20px] p-[7px] sm:p-[11px]"
        style={{
          backgroundImage: `linear-gradient(165deg,rgba(255,214,140,0.20),rgba(0,0,0,0.28) 78%), url(${boardWood})`,
          backgroundSize: "auto, 340px 340px",
          border: "2.5px solid #4a2c0c",
          boxShadow:
            "0 10px 22px rgba(40,22,2,0.45), inset 0 1px 0 rgba(255,230,170,0.55), inset 0 0 0 2px rgba(244,201,47,0.35)",
        }}
      >
        {/* 真鍮リベット（展示フレームの四隅） */}
        {["left-[5px] top-[5px]", "right-[5px] top-[5px]", "bottom-[5px] left-[5px]", "bottom-[5px] right-[5px]"].map(
          (pos) => (
            <span key={pos} aria-hidden className={`absolute z-20 h-[13px] w-[13px] rounded-full ${pos}`} style={rivetStyle} />
          ),
        )}
        {/* 題字帯: マスタード金パターンに名前を左寄せ */}
        <div
          className="mb-[9px] flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl px-3 py-[8px]"
          style={{
            backgroundImage: `linear-gradient(180deg,rgba(255,252,230,0.35),rgba(146,96,0,0.16)), url(${matGold})`,
            backgroundSize: "auto, 230px 230px",
            border: "2px solid #9a6d10",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7), 0 2px 5px rgba(40,22,2,0.35)",
          }}
        >
          <span className="font-dot min-w-[46%] flex-1 truncate text-[17px] font-black leading-tight text-[#3d2703]">
            {colle.name}
          </span>
          <span className="font-dot shrink-0 rounded-full bg-[#2b1d05]/85 px-2 py-0.5 text-[11.5px] font-bold text-[#ffe9a8]">
            {colle.cards.length} / 90枚
          </span>
          <span className="font-dot shrink-0 rounded-full bg-white/85 px-2 py-0.5 text-[11.5px] font-bold text-[#5a3d05]">
            {bgName(colle.bgId, unlockedBgs)}
          </span>
        </div>
        {/* 展示マット: 選んだ背景の上にスリーブ入り3列。
            未入手の宝箱背景は絵を読まずロック模様だけ
            (nda-mycolle-bg-lock-v1)。 */}
        <div
          className="relative rounded-xl p-1.5 sm:p-2"
          style={{
            backgroundImage: bgLocked
              ? "repeating-linear-gradient(45deg,rgba(255,233,168,0.10) 0 14px,rgba(0,0,0,0.10) 14px 28px), linear-gradient(160deg,#4a4266 0%,#2e2a45 58%,#1d1a30 100%)"
              : `linear-gradient(180deg,rgba(255,255,255,0.20),rgba(255,255,255,0) 42%,rgba(20,12,2,0.26)), url(${shownBgSrc})`,
            backgroundSize: bgLocked ? "auto" : "cover",
            backgroundPosition: "center",
            border: "2px solid rgba(255,232,170,0.75)",
            boxShadow: "inset 0 3px 14px rgba(0,0,0,0.38), inset 0 0 0 1px rgba(90,60,8,0.5)",
          }}
        >
          {bgLocked && (
            <span className="font-dot pointer-events-none absolute right-2 top-2 z-10 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-black text-[#ffe9a8]">
              ？？？・宝箱で入手
            </span>
          )}
          <div className="grid grid-cols-3 gap-[5px] sm:gap-[7px]">
            {colle.cards.map((card, i) => {
              const selected = onEditSelect != null && editIndex === i;
              return (
                <button
                  key={`${card.id}-${i}`}
                  type="button"
                  disabled={!onCard && !onEditSelect}
                  onClick={() => (onEditSelect ? onEditSelect(i) : onCard?.(card.id))}
                  aria-label={onEditSelect ? `${i + 1}番目 ${card.name}を選択` : `${card.name}の詳細`}
                  aria-pressed={onEditSelect ? selected : undefined}
                  className="relative block w-full rounded-[10px] bg-white p-[3px] text-left"
                  style={{
                    boxShadow: selected
                      ? "0 0 0 3px #f4c92f, 0 0 16px rgba(244,201,47,0.95), 0 4px 10px rgba(20,10,0,0.5)"
                      : "0 3px 8px rgba(20,10,0,0.45), inset 0 0 0 1px rgba(180,160,120,0.5)",
                  }}
                >
                  <CardTile fighter={card as unknown as Fighter} />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-[10px]"
                    style={{
                      background:
                        "linear-gradient(115deg,rgba(255,255,255,0.30) 0%,rgba(255,255,255,0.05) 34%,rgba(255,255,255,0) 52%,rgba(255,255,255,0.14) 100%)",
                    }}
                  />
                  {onEditSelect && (
                    <span
                      aria-hidden
                      className="font-dot absolute left-1 top-1 z-20 flex h-7 min-w-7 items-center justify-center rounded-full px-1 text-[13px] font-black text-[#2a1c00]"
                      style={{
                        background: selected
                          ? "radial-gradient(circle at 35% 30%,#fffbe0,#f4c92f 70%)"
                          : "rgba(255,255,255,0.88)",
                        border: "2px solid #a87b14",
                      }}
                    >
                      {i + 1}
                    </span>
                  )}
                </button>
              );
            })}
            {Array.from({ length: empties }, (_, i) => (
              <span
                key={`empty-${i}`}
                aria-label="空きスロット"
                className="relative block aspect-[5/7] overflow-hidden rounded-[10px]"
                style={{
                  backgroundImage: `url(${slotEmpty})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  border: "2.5px dashed rgba(255,255,255,0.85)",
                  boxShadow: "inset 0 0 0 1px rgba(122,90,30,0.45)",
                  opacity: 0.92,
                }}
              >
                <span className="font-dot absolute inset-x-0 bottom-1 text-center text-[11px] font-black text-[#6a5312]">
                  {onEditSelect && i === 0 && count < 90 ? "＋ 空き" : "空き"}
                </span>
              </span>
            ))}
          </div>
          {count === 0 && (
            <p className="font-dot py-2.5 text-center text-[13px] font-bold text-white" style={{ textShadow: "0 1px 3px #000" }}>
              まだカードがない
            </p>
          )}
        </div>
      </div>
      {/* スタンド脚 */}
      <div className="relative mx-[13%] flex justify-between" aria-hidden>
        {[0, 1].map((i) => (
          <span
            key={i}
            className="block h-[15px] w-[62px]"
            style={{
              background: "linear-gradient(180deg,#f7dc8a,#c79a2e 62%,#8a6410)",
              clipPath: "polygon(18% 0,82% 0,100% 100%,0 100%)",
              filter: "drop-shadow(0 3px 3px rgba(40,22,2,0.4))",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function SocialBar({ colle }: { colle: Colle }) {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [local, setLocal] = useState<{
    liked: boolean; likeCount: number; saved: boolean; saveCount: number; commentCount: number;
  } | null>(null);
  const cur = local ?? {
    liked: colle.liked, likeCount: colle.likeCount,
    saved: colle.saved, saveCount: colle.saveCount,
    commentCount: colle.commentCount,
  };
  const comments = useQuery({
    queryKey: ["mycolle-comments", colle.id],
    queryFn: () => api.listMyColleComments({ id: colle.id }),
    enabled: open,
  });
  const like = useMutation({
    mutationFn: () => api.toggleMyColleLike({ id: colle.id }),
    onSuccess: (r) => setLocal({ ...cur, liked: r.liked, likeCount: r.likeCount }),
  });
  const save = useMutation({
    mutationFn: () => api.toggleMyColleSave({ id: colle.id }),
    onSuccess: (r) => {
      setLocal({ ...cur, saved: r.saved, saveCount: r.saveCount });
      void queryClient.invalidateQueries({ queryKey: ["mycolle-public"] });
    },
  });
  const comment = useMutation({
    mutationFn: () => api.addMyColleComment({ id: colle.id, text: text.trim() }),
    onSuccess: (r) => {
      setText("");
      setLocal({ ...cur, commentCount: r.commentCount });
      void queryClient.invalidateQueries({ queryKey: ["mycolle-comments", colle.id] });
    },
  });
  return (
    <div className="mt-2 rounded-[20px] p-2" style={panelStyle}>
      <div className="flex flex-wrap gap-1.5">
        <button type="button" className={cur.liked ? goldBtn : paleBtn} style={cur.liked ? goldStyle : paleStyle}
          aria-pressed={cur.liked} disabled={like.isPending} onClick={() => like.mutate()}>
          いいね {cur.likeCount}
        </button>
        <button type="button" className={paleBtn} style={paleStyle} aria-expanded={open}
          onClick={() => setOpen((o) => !o)}>
          コメント {cur.commentCount}
        </button>
        <button type="button" className={cur.saved ? goldBtn : paleBtn} style={cur.saved ? goldStyle : paleStyle}
          aria-pressed={cur.saved} disabled={save.isPending} onClick={() => save.mutate()}>
          {cur.saved ? "保存済み" : "保存"} {cur.saveCount}
        </button>
      </div>
      {open && (
        <div className="mt-2 rounded-2xl p-3" style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", border: "2px solid #b98d2f" }}>
          <div className="flex gap-1.5">
            <input
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, 120))}
              placeholder="コメント"
              aria-label="コメント"
              className="font-dot min-h-[44px] min-w-0 flex-1 rounded-full px-3 text-[13px] text-[#3a2a05]"
              style={{ background: "#fffdf4", border: "2px solid #b98d2f" }}
            />
            <button type="button" className={goldBtn} style={goldStyle}
              disabled={!text.trim() || comment.isPending} onClick={() => comment.mutate()}>
              送る
            </button>
          </div>
          <ul className="mt-2 space-y-1.5">
            {(comments.data?.comments ?? []).map((c) => (
              <li key={c.id} className="rounded-xl bg-white/70 px-3 py-1.5">
                <span className="font-dot text-[12px] font-black text-[#7a5a1e]">{c.name}</span>
                <span className="font-dot ml-2 text-[13px] text-[#3a2a05]">{c.text}</span>
              </li>
            ))}
            {comments.isSuccess && comments.data.comments.length === 0 && (
              <li className="font-dot py-2 text-center text-[12px] text-[#8a6d3a]">まだコメントがない</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export function MyColleView({
  cards,
  onOpenCard,
}: {
  cards: Card[];
  onOpenCard?: (id: number) => void;
}) {
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<"mine" | "public">("mine");
  const [scope, setScope] = useState<"all" | "public" | "friend" | "saved">("all");
  const [profileOpen, setProfileOpen] = useState(false);
  const [editing, setEditing] = useState<Colle | "new" | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  // nda-mycolle-vis-color-v1: 公開設定はタップした瞬間に色が
  // 変わって反応が分かるよう楽観表示する。
  const [visOverride, setVisOverride] = useState<Visibility | null>(null);

  const state = useQuery({
    queryKey: ["mycolle"],
    queryFn: () => api.getMyColle({}),
  });
  const pub = useQuery({
    queryKey: ["mycolle-public", scope],
    queryFn: () => api.listPublicMyColle({ scope }),
    enabled: mode === "public",
  });
  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: ["mycolle"] });
    void queryClient.invalidateQueries({ queryKey: ["mycolle-public"] });
  };
  const setVis = useMutation({
    mutationFn: (visibility: Visibility) => api.setMyColleVisibility({ visibility }),
    onSuccess: () => { invalidate(); setNotice("公開設定を変えた"); },
    onError: (e) => { setVisOverride(null); setNotice(e instanceof Error ? e.message : "失敗した"); },
  });
  // いいねチケット受け取り (nda-mycolle-like-ticket-v1)
  const claimLike = useMutation({
    mutationFn: () => api.claimMyColleLikeTickets({}),
    onSuccess: (r) => {
      invalidate();
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
      setNotice(r.ticketsGained > 0 ? `いいねチケット +${r.ticketsGained}枚！` : "受け取るチケットはない");
    },
    onError: (e) => setNotice(e instanceof Error ? e.message : "失敗した"),
  });
  // 他人のマイコレからフレンド申請 (nda-mycolle-friend-v1)
  const friends = useQuery({
    queryKey: ["friends"],
    queryFn: () => api.listFriends({}),
    enabled: mode === "public",
  });
  const requestFriend = useMutation({
    mutationFn: (userId: string) => api.requestFriend({ userId }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["friends"] });
      setNotice("フレンド申請した！");
    },
    onError: (e) => setNotice(e instanceof Error ? e.message : "申請できなかった"),
  });
  const friendStatus = (ownerId: string): "friend" | "outgoing" | "incoming" | "none" => {
    const f = friends.data;
    if (!f) return "none";
    if (f.friends.some((x) => x.userId === ownerId)) return "friend";
    if (f.outgoing.some((x) => x.userId === ownerId)) return "outgoing";
    if (f.incoming.some((x) => x.userId === ownerId)) return "incoming";
    return "none";
  };
  const del = useMutation({
    mutationFn: (id: number) => api.deleteMyColle({ id }),
    onSuccess: () => { invalidate(); setNotice("マイコレを消した"); },
    onError: (e) => setNotice(e instanceof Error ? e.message : "失敗した"),
  });

  const data = state.data;
  const avatar = avatarById(data?.myAvatarId);

  return (
    <div className="nda-mycolle-vibe mx-auto w-full max-w-4xl px-2 pb-6 sm:px-4">
      {/* 左上マイプロフィール → フレンド公開設定（白ラベンダーの操作パネル） */}
      <div className="mb-1.5 flex flex-wrap items-center gap-2 rounded-[26px] p-2.5" style={panelStyle}>
        <button
          type="button"
          aria-expanded={profileOpen}
          aria-label="マイプロフィールと公開設定"
          onClick={() => setProfileOpen((o) => !o)}
          className="flex min-h-[52px] items-center gap-2 rounded-full py-1 pl-1 pr-3 text-left active:translate-y-[1px]"
          style={{ background: "linear-gradient(180deg,#ffffff,#efeafd)", border: "2px solid #cfc6ea", boxShadow: "0 2px 6px rgba(90,70,160,0.18), inset 0 1px 0 #fff" }}
        >
          {avatar ? (
            <img src={avatar.src} alt="" className="h-11 w-9 object-contain" draggable={false} />
          ) : (
            <span className="font-dot flex h-11 w-9 items-center justify-center rounded-xl bg-[#f4c92f] text-[16px] font-black text-[#2a1c00]">私</span>
          )}
          <span>
            <span className="font-dot block max-w-[150px] truncate text-[14px] font-black leading-tight text-[#2a1c00]">
              {data?.myName ?? "マイプロフィール"}
            </span>
            <span className="font-dot block text-[11px] font-bold leading-tight text-[#7a5a1e]">
              {data ? VIS_LABEL[visOverride ?? data.profileVisibility] : "公開設定"}
            </span>
          </span>
        </button>
        <div className="ml-auto flex rounded-full p-[3px]" style={segStyle} role="tablist" aria-label="マイコレの切り替え">
          {([["mine", "マイコレ"], ["public", "みんなのマイコレ"]] as const).map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={mode === id}
              aria-label={`${label}${mode === id ? "（選択中）" : ""}`}
              className={`font-dot min-h-[48px] rounded-full px-3.5 text-[13.5px] font-black active:translate-y-[1px] ${mode === id ? "text-[#2a1c00]" : "text-[#6a6396]"}`}
              style={mode === id
                ? { background: id === "mine" ? "linear-gradient(180deg,#ffe27a,#e8b81e)" : "linear-gradient(180deg,#ffc2d9,#ff7aab)", border: `2.5px solid ${id === "mine" ? "#a87b14" : "#c2185b"}`, boxShadow: `0 3px 0 ${id === "mine" ? "#6e4f08" : "#8e0f45"}, 0 0 12px ${id === "mine" ? "rgba(232,184,30,0.55)" : "rgba(255,122,171,0.55)"}, inset 0 1px 0 #fff` }
                : { background: "rgba(255,255,255,0.55)", border: "2.5px solid transparent" }}
              onClick={() => setMode(id)}>
              {mode === id ? "● " : ""}{label}
            </button>
          ))}
        </div>
      </div>
      {/* 虹の細線 */}
      <div aria-hidden className="mb-3 h-[3px] rounded-full" style={{ background: "linear-gradient(90deg,#ff8fb2,#ffc46b,#fff3a0,#9fe8b0,#8fd0ff,#c3a6ff)" }} />

      {profileOpen && data && (
        <section aria-label="公開設定" className="mb-3 rounded-[22px] p-3" style={panelStyle}>
          <p className="font-dot text-[13px] font-black text-[#2a1c00]">マイコレの公開設定</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(Object.keys(VIS_LABEL) as Visibility[]).map((v) => {
              const selected = (visOverride ?? data.profileVisibility) === v;
              const c = VIS_COLOR[v];
              return (
                <button key={v} type="button" aria-pressed={selected}
                  aria-label={`公開設定 ${VIS_LABEL[v]}${selected ? "（選択中）" : ""}`}
                  className="font-dot relative z-10 min-h-[52px] flex-1 rounded-2xl px-3 text-[14px] font-black active:translate-y-[1px]"
                  style={{
                    background: selected ? c.on : c.off,
                    border: `2.5px solid ${selected ? c.edge : "#cfc6ea"}`,
                    boxShadow: selected
                      ? `0 3px 0 ${c.edge}, 0 0 14px ${c.edge}55, inset 0 1px 0 #fff`
                      : "0 2px 0 rgba(110,90,160,0.35), inset 0 1px 0 #fff",
                    color: selected ? "#ffffff" : c.ink,
                    textShadow: selected ? "0 1px 2px rgba(0,0,0,0.45)" : "none",
                    touchAction: "manipulation",
                  }}
                  onClick={() => { setVisOverride(v); setVis.mutate(v); }}>
                  {selected ? "● " : ""}{VIS_LABEL[v]}
                </button>
              );
            })}
          </div>
          <p className="font-dot mt-2 text-[11.5px] font-bold text-[#7a5a1e]">
            背景 {data.unlockedBgs.length} / {MYCOLLE_BGS.length}種
          </p>
        </section>
      )}

      {notice && (
        <p role="status" className="font-dot mb-3 rounded-full px-3 py-1.5 text-center text-[12.5px] font-bold text-[#2a1c00]"
          style={{ background: "linear-gradient(180deg,#ffe27a,#e8b81e)", border: "2px solid #a87b14" }}>
          {notice}
        </p>
      )}

      {(data?.likeTicketInbox ?? 0) > 0 && (
        <button type="button" disabled={claimLike.isPending}
          onClick={() => claimLike.mutate()}
          aria-label={`いいねチケット${data?.likeTicketInbox}枚を受け取る`}
          className="font-dot mb-3 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-4 text-[15px] font-black text-white active:translate-y-[1px]"
          style={{ background: "linear-gradient(180deg,#ff8fb2,#e0245e)", border: "2.5px solid #a3133f", boxShadow: "0 3px 0 #7a0d2e, 0 0 16px rgba(224,36,94,0.5), inset 0 1px 0 #fff", textShadow: "0 1px 2px rgba(0,0,0,0.4)" }}>
          いいねチケット +{data?.likeTicketInbox}枚　受け取る
        </button>
      )}

      {editing && data ? (
        <MyColleEditor
          cards={cards}
          colle={editing === "new" ? null : editing}
          unlockedBgs={data.unlockedBgs}
          defaultVisibility={data.profileVisibility}
          onClose={() => setEditing(null)}
          onSaved={() => { setEditing(null); invalidate(); setNotice("マイコレを保存した"); }}
        />
      ) : mode === "mine" ? (
        <>
          <div className="mb-3 flex items-center gap-2 rounded-full py-1.5 pl-4 pr-1.5" style={panelStyle}>
            <span className="font-dot text-[13px] font-black text-[#5a3d05]">
              {data ? `${data.mine.length} / 20個` : "読み込み中"}
            </span>
            <button type="button" className={`${goldBtn} ml-auto`} style={goldStyle}
              disabled={!data || data.mine.length >= 20}
              onClick={() => setEditing("new")}>
              ＋ 新しいマイコレ
            </button>
          </div>
          {state.isError && (
            <p className="font-dot py-8 text-center text-[13px] font-bold text-[#8a3a2a]">
              読み込めなかった。もう一度開いてみて
            </p>
          )}
          <div className="space-y-5">
            {(data?.mine ?? []).map((colle) => (
              <section key={colle.id} aria-label={colle.name}>
                <ColleBoard colle={colle} onCard={onOpenCard} unlockedBgs={data?.unlockedBgs} />
                <div className="mt-2 flex flex-wrap items-center gap-1.5 rounded-[20px] p-2" style={panelStyle}>
                  <span className="font-dot rounded-full bg-black/45 px-2.5 py-1 text-[11.5px] font-bold text-[#ffe9a8]">
                    {VIS_LABEL[colle.visibility]}
                  </span>
                  <button type="button" className={goldBtn} style={goldStyle}
                    onClick={() => setEditing(colle)}>編集</button>
                  <button type="button" className={paleBtn} style={paleStyle}
                    disabled={del.isPending}
                    onClick={() => { if (window.confirm(`「${colle.name}」を消す？`)) del.mutate(colle.id); }}>
                    削除
                  </button>
                </div>
                <SocialBar colle={colle} />
              </section>
            ))}
            {data && data.mine.length === 0 && (
              <p className="font-dot py-10 text-center text-[13px] font-bold text-[#7a5a1e]">
                まだマイコレがない
              </p>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="mb-3 flex w-fit max-w-full flex-wrap rounded-full p-[3px]" style={segStyle} role="tablist" aria-label="みんなのマイコレの絞り込み">
            {([["all", "ぜんぶ"], ["public", "公開"], ["friend", "フレンド"], ["saved", "保存済み"]] as const).map(([id, label]) => (
              <button key={id} type="button" role="tab" aria-selected={scope === id}
                aria-label={`${label}${scope === id ? "（選択中）" : ""}`}
                className={`font-dot min-h-[48px] rounded-full px-3.5 text-[13.5px] font-black active:translate-y-[1px] ${scope === id ? "text-[#2a1c00]" : "text-[#6a6396]"}`}
                style={scope === id
                  ? { ...goldStyle, border: "2.5px solid #a87b14", boxShadow: "0 3px 0 #6e4f08, 0 0 12px rgba(232,184,30,0.55), inset 0 1px 0 #fff" }
                  : { background: "rgba(255,255,255,0.55)", border: "2.5px solid transparent" }}
                onClick={() => setScope(id)}>
                {scope === id ? "● " : ""}{label}
              </button>
            ))}
          </div>
          {pub.isError && (
            <p className="font-dot py-8 text-center text-[13px] font-bold text-[#8a3a2a]">
              読み込めなかった。もう一度開いてみて
            </p>
          )}
          <div className="space-y-5">
            {(pub.data?.collections ?? []).map((colle) => {
              const ownerAvatar = avatarById(colle.ownerAvatarId);
              return (
                <section key={colle.id} aria-label={`${colle.ownerName}の${colle.name}`}>
                  <div className="mb-1.5 flex items-center gap-2">
                    {ownerAvatar && (
                      <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white" style={{ border: "2px solid #e8b81e", boxShadow: "0 2px 5px rgba(90,60,8,0.3)" }}>
                        <img src={ownerAvatar.src} alt="" className="h-9 w-7 object-contain" draggable={false} />
                      </span>
                    )}
                    <span className="font-dot text-[13px] font-black text-[#2a1c00]">{colle.ownerName}</span>
                    <TitleBadge titleId={colle.ownerTitleId} level={colle.ownerLevel} width={128} />
                    <span className="font-dot rounded-full bg-black/45 px-2 py-0.5 text-[11px] font-bold text-[#ffe9a8]">
                      {VIS_LABEL[colle.visibility]}
                    </span>
                    {data && colle.ownerId !== data.myId && (() => {
                      const st = friendStatus(colle.ownerId);
                      return (
                        <button type="button"
                          disabled={st === "friend" || st === "outgoing" || requestFriend.isPending}
                          onClick={() => requestFriend.mutate(colle.ownerId)}
                          aria-label={st === "friend" ? `${colle.ownerName}とはフレンド` : st === "outgoing" ? `${colle.ownerName}へ申請中` : `${colle.ownerName}にフレンド申請`}
                          className="font-dot ml-auto min-h-[44px] shrink-0 rounded-full px-3.5 text-[12.5px] font-black active:translate-y-[1px] disabled:opacity-70"
                          style={st === "friend" || st === "outgoing"
                            ? { background: "linear-gradient(180deg,#e6f7e9,#c8ecd0)", border: "2px solid #7fc98f", color: "#1e7d32" }
                            : { background: "linear-gradient(180deg,#a8dcff,#2f9be8)", border: "2px solid #0369a1", boxShadow: "0 3px 0 #024a73, inset 0 1px 0 #fff", color: "#fff", textShadow: "0 1px 2px rgba(0,0,0,0.4)" }}>
                          {st === "friend" ? "フレンド" : st === "outgoing" ? "申請中" : st === "incoming" ? "申請を承諾" : "フレンド申請"}
                        </button>
                      );
                    })()}
                  </div>
                  <ColleBoard colle={colle} unlockedBgs={data?.unlockedBgs} />
                  <SocialBar colle={colle} />
                </section>
              );
            })}
            {pub.isSuccess && pub.data.collections.length === 0 && (
              <p className="font-dot py-10 text-center text-[13px] font-bold text-[#7a5a1e]">
                まだ公開マイコレがない
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function MyColleEditor({
  cards,
  colle,
  unlockedBgs,
  defaultVisibility,
  onClose,
  onSaved,
}: {
  cards: Card[];
  colle: Colle | null;
  unlockedBgs: string[];
  defaultVisibility: Visibility;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [name, setName] = useState(colle?.name ?? "マイコレ");
  // 未入手背景が設定済みの既存マイコレは、編集を開いた時点で
  // デフォルト背景へ戻す (nda-mycolle-bg-lock-v1)。
  const [bgId, setBgId] = useState(() =>
    colle && bgVisible(colle.bgId, unlockedBgs) ? colle.bgId : "castle",
  );
  const [visibility, setVisibility] = useState<Visibility>(colle?.visibility ?? defaultVisibility);
  const [picked, setPicked] = useState<number[]>(() => colle?.cards.map((c) => c.id) ?? []);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [pickedOnly, setPickedOnly] = useState(false);
  const [showCount, setShowCount] = useState(60);
  // nda-edit-nav-hide-v1: 編集中は下部ナビを隠す（誤タップ防止）
  useEffect(() => {
    document.body.dataset.ndaEditing = "1";
    return () => { delete document.body.dataset.ndaEditing; };
  }, []);
  const pickedSet = useMemo(() => new Set(picked), [picked]);
  const byId = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);
  const filtered = useMemo(() => {
    const q = query.trim();
    let list = q ? cards.filter((c) => c.name.includes(q) || c.epithet.includes(q)) : cards;
    if (pickedOnly) list = list.filter((c) => pickedSet.has(c.id));
    return list;
  }, [cards, query, pickedOnly, pickedSet]);
  const shown = filtered.slice(0, showCount);

  const save = useMutation({
    mutationFn: () => api.saveMyColle({
      id: colle?.id ?? null, name: name.trim(), bgId, visibility, cardIds: picked,
    }),
    onSuccess: onSaved,
    onError: (e) => setError(e instanceof Error ? e.message : "保存できなかった"),
  });

  const toggle = (id: number) => {
    setPicked((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 90) return prev;
      return [...prev, id];
    });
    setEditIndex(null);
  };
  const move = (dir: -1 | 1) => {
    if (editIndex == null) return;
    const next = editIndex + dir;
    if (next < 0 || next >= picked.length) return;
    setPicked((prev) => {
      const copy = [...prev];
      [copy[editIndex], copy[next]] = [copy[next], copy[editIndex]];
      return copy;
    });
    setEditIndex(next);
  };
  const removeSelected = () => {
    if (editIndex == null) return;
    setPicked((prev) => prev.filter((_, i) => i !== editIndex));
    setEditIndex(null);
  };
  const selectedCard = editIndex != null ? byId.get(picked[editIndex]) : undefined;

  const preview: Colle = {
    id: colle?.id ?? 0,
    ownerId: colle?.ownerId ?? "",
    ownerName: colle?.ownerName ?? "",
    ownerAvatarId: colle?.ownerAvatarId ?? null,
    name: name.trim() || "マイコレ",
    bgId,
    visibility,
    cards: picked
      .map((id) => byId.get(id))
      .filter((c): c is Card => !!c) as unknown as Colle["cards"],
    likeCount: colle?.likeCount ?? 0,
    commentCount: colle?.commentCount ?? 0,
    saveCount: colle?.saveCount ?? 0,
    liked: false, saved: false, mine: true,
    updatedAt: colle?.updatedAt ?? 0,
  };

  const saveBar = (sticky: boolean) => (
    <div
      className={`${sticky ? "sticky top-2 z-30 shadow-lg" : ""} flex items-center gap-2 rounded-[22px] p-2`}
      style={panelStyle}
    >
      <button type="button" className={paleBtn} style={paleStyle} onClick={onClose}>戻る</button>
      <span className="font-dot min-w-0 flex-1 truncate text-center text-[13px] font-black text-[#5a3d05]">
        {picked.length} / 90枚
      </span>
      <button type="button" className={goldBtn} style={goldStyle}
        disabled={!name.trim() || save.isPending} onClick={() => save.mutate()}>
        保存
      </button>
    </div>
  );

  return (
    <section aria-label="マイコレ編集" className="rounded-[24px] p-3 pb-[calc(var(--shell-bottom,0px)+28px)]" style={panelStyle}>
      {saveBar(true)}
      <input
        value={name}
        onChange={(e) => setName(e.target.value.slice(0, 24))}
        aria-label="マイコレ名"
        placeholder="マイコレ名"
        className="font-dot mt-2.5 min-h-[48px] w-full rounded-full px-4 text-[16px] font-black text-[#2a1c00]"
        style={{ background: "#ffffff", border: "2px solid #cfc6ea", boxShadow: "inset 0 2px 5px rgba(90,70,160,0.12)" }}
      />
      {error && <p role="alert" className="font-dot mt-2 text-[12.5px] font-bold text-[#8a3a2a]">{error}</p>}

      <div className="mt-3">
        <ColleBoard
          colle={preview}
          unlockedBgs={unlockedBgs}
          editIndex={editIndex}
          onEditSelect={(i) => setEditIndex((cur) => (cur === i ? null : i))}
        />
      </div>
      {/* 選択中カードの操作（並び替え・外す） */}
      <div className="mt-2 flex flex-wrap items-center gap-1.5 rounded-[20px] p-2" style={panelStyle}>
        <span className="font-dot min-w-0 flex-1 truncate px-1 text-[13px] font-black text-[#2a1c00]">
          {selectedCard ? `${(editIndex ?? 0) + 1}番目 ${selectedCard.name}` : "カードを選ぶ"}
        </span>
        <button type="button" className={paleBtn} style={paleStyle}
          disabled={editIndex == null || editIndex === 0} onClick={() => move(-1)}>
          ◀ 前へ
        </button>
        <button type="button" className={paleBtn} style={paleStyle}
          disabled={editIndex == null || editIndex >= picked.length - 1} onClick={() => move(1)}>
          次へ ▶
        </button>
        <button type="button" className={paleBtn} style={paleStyle}
          disabled={editIndex == null} onClick={removeSelected}>
          外す
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <p className="font-dot text-[14px] font-black text-[#5a3d05]">
          カード追加 {picked.length} / 90枚
        </p>
        <button type="button" aria-pressed={pickedOnly}
          className={`${pickedOnly ? goldBtn : paleBtn} ml-auto`}
          style={pickedOnly ? goldStyle : paleStyle}
          onClick={() => { setPickedOnly((v) => !v); setShowCount(60); }}>
          入れてるカード
        </button>
      </div>
      <input
        value={query}
        onChange={(e) => { setQuery(e.target.value); setShowCount(60); }}
        placeholder="カード検索"
        aria-label="カード検索"
        className="font-dot mt-2 min-h-[48px] w-full rounded-full px-4 text-[15px] text-[#3a2a05]"
        style={{ background: "#ffffff", border: "2px solid #cfc6ea", boxShadow: "inset 0 2px 5px rgba(90,70,160,0.12)" }}
      />
      <div className="mt-2 grid grid-cols-2 gap-2 min-[480px]:grid-cols-3 sm:grid-cols-5">
        {shown.map((card) => {
          const on = pickedSet.has(card.id);
          return (
            <button key={card.id} type="button" aria-pressed={on}
              aria-label={`${card.name}を${on ? "外す" : "入れる"}`}
              onClick={() => toggle(card.id)}
              className="relative block w-full rounded-[10px] bg-white p-[3px] text-left"
              style={{
                opacity: on || picked.length < 90 ? 1 : 0.45,
                boxShadow: on
                  ? "0 0 0 3px #f4c92f, 0 0 14px rgba(244,201,47,0.9)"
                  : "0 3px 8px rgba(60,45,120,0.22)",
              }}>
              <CardTile fighter={card as unknown as Fighter} selected={on} />
              {on && (
                <span className="font-dot absolute right-1 top-1 z-20 flex h-7 min-w-7 items-center justify-center rounded-full px-1 text-[13px] font-black text-[#2a1c00]"
                  style={{ background: "radial-gradient(circle at 35% 30%,#fffbe0,#f4c92f 70%)", border: "2px solid #a87b14" }}>
                  {picked.indexOf(card.id) + 1}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {shown.length === 0 && (
        <p className="font-dot py-6 text-center text-[12.5px] font-bold text-[#7a5a1e]">カードがない</p>
      )}
      {filtered.length > shown.length && (
        <button type="button" className={`${goldBtn} mt-3 min-h-[52px] w-full text-[15px]`} style={goldStyle}
          onClick={() => setShowCount((n) => n + 60)}>
          もっと見る（残り{filtered.length - shown.length}枚）
        </button>
      )}

      <p className="font-dot mt-4 text-[14px] font-black text-[#5a3d05]">
        背景 <span className="text-[#7a5a1e]">{bgName(bgId, unlockedBgs)}</span>
      </p>
      <div className="mt-1.5 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
        {MYCOLLE_BGS.map((bg) => {
          // デフォルト10種は常時可。宝箱6種は入手済みだけ絵・名前を
          // 出し、未入手は絵を読まずロック表示のみ
          // (nda-mycolle-bg-lock-v1)。
          const unlocked = !bg.chest || unlockedBgs.includes(bg.id);
          const on = unlocked && bgId === bg.id;
          return (
            <button key={bg.id} type="button" disabled={!unlocked} aria-pressed={on}
              aria-label={unlocked ? `背景 ${bg.name}${on ? "（選択中）" : ""}` : "未入手の背景（宝箱で入手）"}
              onClick={() => setBgId(bg.id)}
              className="relative min-h-[52px] overflow-hidden rounded-xl"
              style={{
                border: on ? "3px solid #f4c92f" : "2px solid #b98d2f",
                boxShadow: on ? "0 0 12px rgba(244,201,47,0.9)" : undefined,
                background: unlocked
                  ? undefined
                  : "repeating-linear-gradient(45deg,rgba(255,233,168,0.12) 0 10px,rgba(0,0,0,0.12) 10px 20px), linear-gradient(160deg,#4a4266,#241f3d)",
              }}>
              {unlocked ? (
                <img src={bg.src} alt="" className="block aspect-[8/5] w-full object-cover" draggable={false} loading="lazy" />
              ) : (
                <span aria-hidden className="font-dot flex aspect-[8/5] w-full items-center justify-center text-[17px] font-black tracking-[0.18em] text-[#ffe9a8]">
                  ？？？
                </span>
              )}
              <span className="font-dot absolute inset-x-0 bottom-0 bg-black/60 px-0.5 py-[2px] text-center text-[10.5px] font-bold leading-tight text-white">
                {unlocked ? bg.name : "宝箱で入手"}
              </span>
              {on && (
                <span className="font-dot absolute right-0.5 top-0.5 rounded-full px-1.5 py-px text-[10px] font-black text-[#2a1c00]"
                  style={{ background: "#f4c92f", border: "1.5px solid #a87b14" }}>
                  選択中
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p className="font-dot mt-4 text-[14px] font-black text-[#5a3d05]">公開設定</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {(Object.keys(VIS_LABEL) as Visibility[]).map((v) => (
          <button key={v} type="button" aria-pressed={visibility === v}
            className={visibility === v ? goldBtn : paleBtn}
            style={visibility === v ? goldStyle : paleStyle}
            onClick={() => setVisibility(v)}>
            {VIS_LABEL[v]}
          </button>
        ))}
      </div>

      <div className="mt-4">{saveBar(false)}</div>
    </section>
  );
}
