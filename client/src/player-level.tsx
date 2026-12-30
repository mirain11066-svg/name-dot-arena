// プレイヤーレベル・称号 (nda-player-level-v1, 2026-12-19)
// レベル1〜100、称号は5レベルごとに解放。称号枠は
// 称号ごとに生成した画像 (embedded-art/title-lv*.webp)。
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import { avatarById } from "./avatars";
import { CopyCodeButton } from "./copy-code"; // nda-copy-code-v1
import { parseWorkTitleId, workTitleId, workTitleName, workTitleProgress } from "../../server/src/work-titles";
import titleLv1 from "./assets/title-lv1.webp";
import titleLv5 from "./assets/title-lv5.webp";
import titleLv10 from "./assets/title-lv10.webp";
import titleLv15 from "./assets/title-lv15.webp";
import titleLv20 from "./assets/title-lv20.webp";
import titleLv25 from "./assets/title-lv25.webp";
import titleLv30 from "./assets/title-lv30.webp";
import titleLv35 from "./assets/title-lv35.webp";
import titleLv40 from "./assets/title-lv40.webp";
import titleLv45 from "./assets/title-lv45.webp";
import titleLv50 from "./assets/title-lv50.webp";
import titleLv55 from "./assets/title-lv55.webp";
import titleLv60 from "./assets/title-lv60.webp";
import titleLv65 from "./assets/title-lv65.webp";
import titleLv70 from "./assets/title-lv70.webp";
import titleLv75 from "./assets/title-lv75.webp";
import titleLv80 from "./assets/title-lv80.webp";
import titleLv85 from "./assets/title-lv85.webp";
import titleLv90 from "./assets/title-lv90.webp";
import titleLv95 from "./assets/title-lv95.webp";
import titleLv100 from "./assets/title-lv100.webp";

export type PlayerTitleView = { id: string; level: number; name: string; frame: string };

export const PLAYER_TITLE_VIEWS: PlayerTitleView[] = [
  { id: "lv1", level: 1, name: "はじめの一歩", frame: titleLv1 },
  { id: "lv5", level: 5, name: "ガチャ見習い", frame: titleLv5 },
  { id: "lv10", level: 10, name: "カードコレクター", frame: titleLv10 },
  { id: "lv15", level: 15, name: "バトルルーキー", frame: titleLv15 },
  { id: "lv20", level: 20, name: "勝利の星", frame: titleLv20 },
  { id: "lv25", level: 25, name: "ドット職人", frame: titleLv25 },
  { id: "lv30", level: 30, name: "アリーナの常連", frame: titleLv30 },
  { id: "lv35", level: 35, name: "虹色の召喚士", frame: titleLv35 },
  { id: "lv40", level: 40, name: "金色の覇者", frame: titleLv40 },
  { id: "lv45", level: 45, name: "伝説の決闘者", frame: titleLv45 },
  { id: "lv50", level: 50, name: "王冠の勇者", frame: titleLv50 },
  { id: "lv55", level: 55, name: "龍を従える者", frame: titleLv55 },
  { id: "lv60", level: 60, name: "星屑の王者", frame: titleLv60 },
  { id: "lv65", level: 65, name: "幻のマスター", frame: titleLv65 },
  { id: "lv70", level: 70, name: "天空の覇王", frame: titleLv70 },
  { id: "lv75", level: 75, name: "時の支配者", frame: titleLv75 },
  { id: "lv80", level: 80, name: "神話の英雄", frame: titleLv80 },
  { id: "lv85", level: 85, name: "宇宙の皇帝", frame: titleLv85 },
  { id: "lv90", level: 90, name: "創造神の加護", frame: titleLv90 },
  { id: "lv95", level: 95, name: "究極のレジェンド", frame: titleLv95 },
  { id: "lv100", level: 100, name: "ネームドットアリーナの神", frame: titleLv100 },
  { id: "lucky", level: 1, name: "ラッキーマン", frame: titleLv25 },
  { id: "sandbag", level: 1, name: "サンドバック", frame: titleLv10 },
  { id: "takada-god", level: 1, name: "神を召喚せし者", frame: titleLv100 },
  { id: "yaju-inmu", level: 1, name: "淫夢厨", frame: titleLv100 }, // nda-yaju-inmu-v1
];

export function titleViewById(id: string | null | undefined): PlayerTitleView {
  const found = PLAYER_TITLE_VIEWS.find((t) => t.id === id);
  if (found) return found;
  // 作品称号 (2026-12-19): 枠は段階ごとの生成枠を流用。
  const wt = parseWorkTitleId(id);
  if (wt) {
    const frame = wt.tier >= 50 ? titleLv50 : wt.tier >= 30 ? titleLv30 : titleLv10;
    return { id: id!, level: 0, name: wt.name, frame };
  }
  return PLAYER_TITLE_VIEWS[0]!;
}

/** 称号枠つき表示。枠絵の中央に称号名を載せる。 */
export function TitleBadge({
  titleId,
  level,
  width = 168,
  fit = false,
}: {
  titleId: string | null | undefined;
  level?: number | null;
  width?: number;
  /** 称号名の長さに枠の長さを合わせる（スマホ上部用）。
      width は上限。短い称号で枠だけ長くならず、長い称号は
      文字を縮めて枠内に収める。 */
  fit?: boolean;
}) {
  const title = titleViewById(titleId);
  const len = [...title.name].length;
  const actualWidth = fit ? Math.min(width, Math.max(72, len * 13 + 30)) : width;
  return (
    <span
      className="nda-title-badge relative inline-block shrink-0 align-middle"
      style={{ width: actualWidth, maxWidth: "100%", aspectRatio: "4 / 1" }}
      role="img"
      aria-label={level != null ? `Lv${level} 称号 ${title.name}` : `称号 ${title.name}`}
    >
      <img
        src={title.frame}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="absolute inset-0 h-full w-full object-fill"
      />
      <span
        className="font-dot absolute inset-0 flex items-center justify-center px-[14%] text-center font-bold leading-none text-[#4a3200]"
        style={{
          whiteSpace: "nowrap",
          fontSize: fit
            ? Math.max(7.5, Math.min(12, (actualWidth * 0.68) / len))
            : Math.max(9, Math.min(17, Math.min(width / 11, (width * 0.7) / len))),
          textShadow: "0 1px 0 #fff6dd, 0 0 6px rgba(255,246,221,0.9)",
        }}
      >
        {title.name}
      </span>
      {level != null && (
        <span
          className="font-dot absolute -left-1 -top-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none text-white"
          style={{
            background: "linear-gradient(180deg,#38bdf8,#1d6fa5)",
            border: "1.5px solid #fff6dd",
            boxShadow: "0 2px 6px rgba(0,0,0,0.45)",
          }}
        >
          Lv{level}
        </span>
      )}
    </span>
  );
}

export type ProfileLevelInfo = {
  playerName: string | null;
  avatarId: string | null;
  userId: string;
  playerLevel: number;
  expInLevel: number;
  expToNext: number | null;
  titleId: string;
};

/** 左上マイプロフィール: レベル・経験値・称号の確認と変更。 */
export function MyProfileModal({
  profile,
  speciesList,
  onEditNameAvatar,
  onClose,
}: {
  profile: ProfileLevelInfo;
  speciesList?: (string | null | undefined)[];
  onEditNameAvatar: () => void;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const avatar = avatarById(profile.avatarId);
  const setTitle = useMutation({
    mutationFn: (titleId: string) => api.setPlayerTitle({ titleId }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
      void queryClient.invalidateQueries({ queryKey: ["friends"] });
    },
  });
  const pct =
    profile.expToNext == null
      ? 100
      : Math.min(100, Math.round((profile.expInLevel / profile.expToNext) * 100));
  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto px-3 py-6"
      role="dialog"
      aria-modal="true"
      aria-label="マイプロフィール"
      style={{ background: "rgba(43,28,4,0.55)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl px-4 py-4 sm:px-6"
        style={{
          background:
            "radial-gradient(rgba(138,106,36,0.10) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(180deg,#fffaf0,#f7ead0 58%,#ecd9a8)",
          border: "2.5px solid #a87b14",
          boxShadow: "0 4px 0 #6e4f08, 0 18px 40px rgba(43,28,4,0.5), inset 0 1.5px 0 #fff",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          {avatar ? (
            <img
              src={avatar.src}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="h-[86px] w-[64px] shrink-0 object-contain object-bottom"
              style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.45))" }}
            />
          ) : (
            <span aria-hidden="true" className="font-dot flex h-[86px] w-[64px] shrink-0 items-center justify-center text-[30px] text-[#8a6a24]">？</span>
          )}
          <div className="min-w-0 flex-1">
            <p className="font-dot truncate text-[26px] font-bold leading-tight text-[#4a3200]">
              {profile.playerName ?? "名前を決める"}
            </p>
            <p className="flex flex-wrap items-center gap-2 text-[12px] font-bold tracking-wider text-[#8a6a24]"><span>{profile.userId}</span>{profile.userId && <CopyCodeButton text={profile.userId} label="IDコピー" ariaLabel="自分のIDをコピーする" />}</p>
            <div className="mt-1.5">
              <TitleBadge titleId={profile.titleId} level={profile.playerLevel} width={196} />
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="マイプロフィールを閉じる"
            className="font-dot shrink-0 rounded-full px-3 py-1.5 text-[13px] font-bold text-[#5a3d05]"
            style={{ background: "linear-gradient(180deg,#fffdf2,#ecd9a8)", border: "2px solid #b98d2f", boxShadow: "0 2px 0 rgba(110,79,8,.8)" }}
          >
            ✕
          </button>
        </div>

        <div className="mt-3">
          <div className="flex items-baseline justify-between">
            <span className="font-dot text-[17px] font-bold text-[#4a3200]">Lv{profile.playerLevel}</span>
            <span className="text-[12.5px] font-bold text-[#8a6a24]">
              {profile.expToNext == null
                ? "最大レベル！"
                : `次のレベルまで あと${profile.expToNext - profile.expInLevel} EXP`}
            </span>
          </div>
          <div
            className="mt-1 h-[14px] overflow-hidden rounded-full"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`レベル${profile.playerLevel}の経験値`}
            style={{ background: "#3a2a10", border: "2px solid #a87b14", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.6)" }}
          >
            <div
              className="h-full rounded-full transition-[width] duration-500"
              style={{
                width: `${pct}%`,
                background: "repeating-linear-gradient(90deg,#7ee787 0 10px,#3fb950 10px 12px)",
                boxShadow: "inset 0 2px 0 rgba(255,255,255,0.55)",
              }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onEditNameAvatar}
          className="font-dot mt-3 w-full rounded-full border-2 border-[#a87b14] bg-gradient-to-b from-[#ffe9a8] to-[#e8b93e] px-4 py-2 text-[15px] font-bold text-[#5a3d00] shadow-[0_2px_0_#6e4f08]"
        >
          名前とアバターを変更
        </button>

        <h3 className="font-dot mt-4 text-[17px] font-bold text-[#4a3200]">称号</h3>
        <div className="mt-2 grid grid-cols-1 gap-2 min-[480px]:grid-cols-2">
          {PLAYER_TITLE_VIEWS.map((t) => {
            const unlocked = profile.playerLevel >= t.level;
            const selected = profile.titleId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                disabled={!unlocked || setTitle.isPending}
                aria-pressed={selected}
                aria-label={
                  unlocked
                    ? `称号 ${t.name} を使う`
                    : `称号 ${t.name} はLv${t.level}で解放`
                }
                onClick={() => setTitle.mutate(t.id)}
                className="flex flex-col items-center gap-1 rounded-2xl px-2 py-2"
                style={{
                  background: selected
                    ? "linear-gradient(180deg,#fff3b0,#ffd76a)"
                    : "linear-gradient(180deg,rgba(255,253,242,0.9),rgba(246,231,194,0.9))",
                  border: selected ? "2.5px solid #b96f06" : "1.5px solid #d8b45a",
                  boxShadow: selected ? "0 0 14px rgba(255,215,106,0.8)" : "none",
                  opacity: unlocked ? 1 : 0.55,
                  filter: unlocked ? "none" : "grayscale(0.85)",
                }}
              >
                <TitleBadge titleId={t.id} width={190} />
                <span className="text-[12px] font-bold text-[#6b4d12]">
                  {selected ? "使用中" : unlocked ? `Lv${t.level}解放` : `Lv${t.level}で解放`}
                </span>
              </button>
            );
          })}
        </div>
        <h3 className="font-dot mt-4 text-[17px] font-bold text-[#4a3200]">シークレット称号</h3>
        <div className="mt-2 grid grid-cols-1 gap-2 min-[480px]:grid-cols-2">
          {workTitleProgress(speciesList ?? []).flatMap((w) =>
            w.tiers.map((tier) => {
              const id = workTitleId(w.workKey, tier);
              const selected = profile.titleId === id;
              return (
                <button
                  key={id}
                  type="button"
                  disabled={setTitle.isPending}
                  aria-pressed={selected}
                  aria-label={`称号 ${workTitleName(w.work, tier)} を使う`}
                  onClick={() => setTitle.mutate(id)}
                  className="flex flex-col items-center gap-1 rounded-2xl px-2 py-2"
                  style={{
                    background: selected
                      ? "linear-gradient(180deg,#fff3b0,#ffd76a)"
                      : "linear-gradient(180deg,rgba(255,253,242,0.9),rgba(246,231,194,0.9))",
                    border: selected ? "2.5px solid #b96f06" : "1.5px solid #d8b45a",
                    boxShadow: selected ? "0 0 14px rgba(255,215,106,0.8)" : "none",
                  }}
                >
                  <TitleBadge titleId={id} width={190} />
                  <span className="text-[12px] font-bold text-[#6b4d12]">{selected ? "使用中" : "解放済み"}</span>
                </button>
              );
            }),
          )}
          {/* 未入手はシークレット: 名前も入手ヒントも出さない */}
          <div
            aria-label="シークレット称号"
            className="flex flex-col items-center gap-1 rounded-2xl px-2 py-2"
            style={{
              background: "linear-gradient(180deg,rgba(58,42,16,0.92),rgba(43,28,4,0.92))",
              border: "1.5px solid #6e4f08",
            }}
          >
            <span className="font-dot flex h-[47px] items-center text-[20px] font-bold tracking-[0.3em] text-[#ffd76a]">？？？</span>
            <span className="text-[12px] font-bold text-[#c9a44a]">シークレット</span>
          </div>
        </div>
        {setTitle.isError && (
          <p className="mt-2 text-[13px] font-bold text-[#b3261e]">
            {setTitle.error instanceof Error ? setTitle.error.message : "変更できなかった"}
          </p>
        )}
      </div>
    </div>
  );
}
