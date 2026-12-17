// その他 hub (player request 2026-12-15): the bottom-nav
// tab right of バトル, holding 設定 (sound volumes), メール
// (operator notices and presents), あいことば (passwords for
// limited cards and presents that name summoning cannot
// produce) and キャンペーン. Mail / campaign / password
// state lives on the server (or the browser-local backend
// on GitHub Pages) via the listMail / claimMailPresent /
// markMailRead / redeemPassword actions; sound settings
// live on this device (audio.ts) and govern every BGM and
// SE through the master / music / SE buses.

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { api, type ApiResponse } from "./api";
import {
getSoundSettings,
setSoundSettings,
type SoundSettings,
} from "./audio";
import { CardView } from "./card";
import type { Card } from "./game";
import { ensureIllustration } from "./real-art";
import { loadTutorialState, type TutorialKind } from "./tutorial";

const FIELDS = actionFields<typeof Actions>();
type MailHub = ApiResponse<typeof api, "listMail">;
type OtherSection = "menu" | "settings" | "mail" | "password" | "campaign" | "tutorial";

// Parchment + gold shop signs, matching the bright
// castle-town / ガチャ screens (was navy panels).
const panelStyle = {
  background:
    "radial-gradient(rgba(138,106,36,0.10) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(180deg, #fffaf0 0%, #f7ead0 58%, #ecd9a8 100%)",
  border: "2px solid #a87b14",
  boxShadow:
    "0 3px 0 #6e4f08, 0 12px 28px rgba(74,48,8,0.35), inset 0 1.5px 0 #fff",
} as const;

function SectionButton({
  label,
  sub,
  badge,
  onClick,
}: {
  label: string;
  sub: string;
  badge?: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={badge ? `${label}（未読・未受取 ${badge}件）` : label}
      className="other-section-btn-v1 group relative flex min-h-[72px] w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-transform duration-100 active:translate-y-[3px] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#e8a91c]"
      style={panelStyle}
    >
      <span className="min-w-0 flex-1">
        <span className="font-dot block text-[18px] text-[#4a3200]">{label}</span>
        <span className="mt-0.5 block text-[12px] leading-snug text-[#6b4d12]">
          {sub}
        </span>
      </span>
      {badge ? (
        <span
          aria-hidden="true"
          className="font-dot flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full px-1 text-[12px] font-bold text-white motion-safe:animate-pulse"
          style={{ background: "#e60033", boxShadow: "0 0 10px rgba(230,0,51,0.7)" }}
        >
          {badge}
        </span>
      ) : null}
      <span
        aria-hidden="true"
        className="shrink-0 text-[18px] text-[#b96f06] transition-transform duration-100 group-active:translate-x-1"
      >
        ▶
      </span>
    </button>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="dot-chip-btn min-h-[40px] rounded-xl bg-[#fff6dd] px-4 text-[14px] font-bold text-[#6b4d12] transition-transform duration-100 active:translate-y-[2px] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#e8a91c]"
      style={{ border: "2px solid #b98d2f", boxShadow: "0 2.5px 0 #6e4f08" }}
    >
      ◀ その他へ戻る
    </button>
  );
}

function VolumeSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  const percent = Math.round(value * 100);
  return (
    <div className="py-2">
      <div className="flex items-baseline justify-between">
        <label htmlFor={`volume-${label}`} className="font-dot text-[15px] text-[#4a3200]">
          {label}
        </label>
        <span className="font-dot text-[14px] text-[#8a5f08]">{percent}</span>
      </div>
      <input
        id={`volume-${label}`}
        type="range"
        min={0}
        max={100}
        step={1}
        value={percent}
        aria-label={`${label}の音量`}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        className="mt-1 w-full accent-[#e8a91c]"
        style={{ minHeight: 36 }}
      />
    </div>
  );
}

function SettingsView({
  onBack,
  onTutorial,
}: {
  onBack: () => void;
  onTutorial: (kind: TutorialKind) => void;
}) {
  const [settings, setSettings] = useState<SoundSettings>(() =>
    getSoundSettings(),
  );
  const update = (patch: Partial<SoundSettings>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    setSoundSettings(next);
  };
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-6 pt-2">
      <BackButton onClick={onBack} />
      <h2 className="font-dot other-heading mt-3">設定</h2>
      <section
        aria-label="サウンド設定"
        className="mt-3 rounded-2xl px-4 py-3"
        style={panelStyle}
      >
        <h3 className="font-dot text-[16px] text-[#7a5200]">サウンド</h3>
        <VolumeSlider
          label="マスター音量"
          value={settings.master}
          onChange={(master) => update({ master })}
        />
        <VolumeSlider
          label="音楽"
          value={settings.music}
          onChange={(music) => update({ music })}
        />
        <VolumeSlider
          label="効果音"
          value={settings.se}
          onChange={(se) => update({ se })}
        />
        <p className="mt-1 text-[12px] leading-relaxed text-[#6b4d12]">
          マスター音量は全体、音楽はBGM、効果音はガチャやバトルの音にかかるよ。この端末に保存されるよ。
        </p>
      </section>
      <section
        aria-label="チュートリアル設定"
        className="mt-3 rounded-2xl px-4 py-3"
        style={panelStyle}
      >
        <h3 className="font-dot text-[16px] text-[#7a5200]">チュートリアル</h3>
        <p className="mt-1 text-[12px] leading-relaxed text-[#6b4d12]">
          実際の画面で、ガイドつきで見直せるよ。光る場所だけ触れるよ。
        </p>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onTutorial("summon")}
            aria-label="ガチャチュートリアルをもう一度やる"
            className="font-dot min-h-[48px] rounded-xl bg-[#f4c92f] text-[15px] font-bold text-[#4a3200]"
          >
            ガチャチュートリアル
          </button>
          <button
            type="button"
            onClick={() => onTutorial("battle")}
            aria-label="戦闘チュートリアルをもう一度やる"
            className="font-dot min-h-[48px] rounded-xl bg-[#f4c92f] text-[15px] font-bold text-[#4a3200]"
          >
            戦闘チュートリアル
          </button>
        </div>
      </section>
    </div>
  );
}

function MailView({
  hub,
  onBack,
}: {
  hub: MailHub | undefined;
  onBack: () => void;
}) {
  const queryClient = useQueryClient();
  const [openId, setOpenId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const refresh = () => void queryClient.invalidateQueries();

  const markRead = useMutation({
    mutationFn: async (mailId: string) => await api.markMailRead({ mailId }),
    onSuccess: refresh,
  });
  const claim = useMutation({
    mutationFn: async (mailId: string) =>
      await api.claimMailPresent({ mailId }),
    onSuccess: (data) => {
      setMessage(`プレゼントを受け取った！ CP +${data.cpGained}`);
      refresh();
    },
    onError: () => setMessage("受け取れなかった。もう一度試してね。"),
  });

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-6 pt-2">
      <BackButton onClick={onBack} />
      <h2 className="font-dot other-heading mt-3">メール</h2>
      <p className="mt-1 text-[13px] text-[#6b4d12]">
        運営からのお知らせやプレゼントが届くよ。
      </p>
      {message && (
        <p className="mt-2 text-[14px] font-bold text-[#1e7d32]" role="status">
          {message}
        </p>
      )}
      <div className="mt-3 flex flex-col gap-2">
        {(hub?.mails ?? []).map((mail) => {
          const open = openId === mail.id;
          return (
            <article
              key={mail.id}
              className="rounded-2xl px-4 py-3"
              style={panelStyle}
            >
              <button
                type="button"
                aria-expanded={open}
                aria-label={`メール「${mail.title}」${mail.read ? "" : "（未読）"}`}
                className="flex w-full items-start gap-2 text-left"
                onClick={() => {
                  setOpenId(open ? null : mail.id);
                  if (!mail.read) markRead.mutate(mail.id);
                }}
              >
                <span className="min-w-0 flex-1">
                  <span className="font-dot block text-[15px] leading-snug text-[#4a3200]">
                    {!mail.read && (
                      <span className="mr-1.5 rounded bg-[#e60033] px-1 text-[10px] font-bold text-white">
                        NEW
                      </span>
                    )}
                    {mail.title}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-[#8a6d2f]">
                    運営 ・ {mail.dateLabel}
                    {mail.presentCp > 0 &&
                      (mail.presentClaimed
                        ? " ・ プレゼント受取済み"
                        : ` ・ プレゼント CP${mail.presentCp}`)}
                  </span>
                </span>
                <span aria-hidden="true" className="shrink-0 text-[#b96f06]">
                  {open ? "▴" : "▾"}
                </span>
              </button>
              {open && (
                <div className="mt-2">
                  <p className="text-[14px] leading-relaxed text-[#4a3a14]">
                    {mail.body}
                  </p>
                  {mail.presentCp > 0 && !mail.presentClaimed && (
                    <button
                      type="button"
                      disabled={claim.isPending}
                      onClick={() => claim.mutate(mail.id)}
                      className="dot-summon-btn dot-summon-btn--compact mt-3"
                    >
                      <span aria-hidden="true" className="dot-summon-spark" />
                      <span>
                        {claim.isPending
                          ? "受け取り中…"
                          : `プレゼントを受け取る（CP${mail.presentCp}）`}
                      </span>
                      <span
                        aria-hidden="true"
                        className="dot-summon-spark dot-summon-spark--gold"
                      />
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}
        {hub && hub.mails.length === 0 && (
          <p className="py-8 text-center text-[14px] text-[#6b4d12]">
            メールはまだ届いていないよ。
          </p>
        )}
      </div>
    </div>
  );
}

function PasswordView({
  hub,
  onBack,
  onMail,
}: {
  hub: MailHub | undefined;
  onBack: () => void;
  onMail: () => void;
}) {
  const queryClient = useQueryClient();
  const [word, setWord] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [waitingArt, setWaitingArt] = useState(false);
  const [obtained, setObtained] = useState<Card | null>(null);
  const [pendingCard, setPendingCard] = useState<Card | null>(null);

  // The limited card is output only after its real
  // illustration is completely generated and loaded — the
  // same gate as a name summon, never a stand-in picture.
  async function revealCard(card: Card) {
    setWaitingArt(true);
    setError(null);
    try {
      const ready = await ensureIllustration(card);
      setPendingCard(null);
      setObtained(ready);
      setMessage("限定カードを手に入れた！");
      void queryClient.invalidateQueries();
    } catch {
      setPendingCard(card);
      setError(
        "イラスト生成が完了しなかった。カードはまだ出ていないよ。もう一度生成してね。",
      );
    } finally {
      setWaitingArt(false);
    }
  }

  const redeem = useMutation({
    mutationFn: async (password: string) =>
      await api.redeemPassword({ password }),
    onSuccess: (data) => {
      setError(null);
      if (data.card) {
        if (data.alreadyOwned) {
          setMessage("その限定カードはもう持っているよ。");
        }
        void revealCard(data.card);
      } else {
        setMessage(
          !data.alreadyOwned
            ? `${data.rewardLabel}を受け取った！`
            : "そのあいことばはもう使っているよ。",
        );
        void queryClient.invalidateQueries();
      }
    },
    onError: (e) =>
      setError(
        e instanceof Error && e.message
          ? e.message
          : "あいことばが合わなかった。",
      ),
  });

  const busy = redeem.isPending || waitingArt;
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-6 pt-2">
      <BackButton onClick={onBack} />
      <h2 className="font-dot other-heading mt-3">あいことば</h2>
      <p className="mt-1 text-[13px] leading-relaxed text-[#6b4d12]">
        特定のあいことばを入力すると、名前入力によるガチャでは手に入らない限定カードなどがもらえるよ。あいことばはメールやキャンペーンでお知らせするよ。
      </p>
      <label
        htmlFor="password-word"
        className="font-dot mt-4 block text-[14px] tracking-[0.25em] text-[#8a5f08]"
      >
        あいことば
      </label>
      <div className="dot-name-field mt-1">
        <span aria-hidden="true" className="dot-name-arrow">
          ▶
        </span>
        <input
          id="password-word"
          {...(FIELDS.redeemPassword?.password ?? { maxLength: 48 })}
          value={word}
          onChange={(e) => setWord(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && word.trim() && !busy) {
              redeem.mutate(word.trim());
            }
          }}
          placeholder="あいことばを入力"
          className="font-dot min-w-0 flex-1 bg-transparent text-[18px] tracking-[0.08em] text-[#4a3200] outline-none placeholder:text-[#9a7b3a]"
          style={{ caretColor: "#38bdf8" }}
        />
      </div>
      {error && (
        <p className="mt-2 text-[13px] text-[#b3261e]" role="alert">
          {error}
        </p>
      )}
      {message && !error && (
        <p className="mt-2 text-[14px] font-bold text-[#1e7d32]" role="status">
          {message}
        </p>
      )}
      {pendingCard && !waitingArt && (
        <button
          type="button"
          onClick={() => void revealCard(pendingCard)}
          className="dot-chip-btn mt-2 min-h-[44px] w-full rounded-xl bg-[#f4c92f] text-[15px] font-bold text-[#4a3200]"
        >
          イラストをもう一度生成する
        </button>
      )}
      <button
        type="button"
        disabled={busy || !word.trim()}
        onClick={() => redeem.mutate(word.trim())}
        className="dot-summon-btn mt-3"
        aria-label={waitingArt ? "イラスト生成中" : "あいことばを送る"}
      >
        <span aria-hidden="true" className="dot-summon-spark" />
        <span>
          {waitingArt
            ? "イラスト生成中…"
            : redeem.isPending
              ? "確認中…"
              : "あいことばを送る"}
        </span>
        <span
          aria-hidden="true"
          className="dot-summon-spark dot-summon-spark--gold"
        />
      </button>
      {obtained && (
        <div className="mx-auto mt-4 w-full max-w-[min(88vw,360px)]">
          <CardView tight fighter={obtained} wins={obtained.wins} losses={obtained.losses} />
        </div>
      )}

      {/* What the passwords give, and whether each is
          already redeemed — the screen is a reward board,
          not an empty input box (「虚空」 2026-12-15). */}
      <h3 className="font-dot mt-6 text-[16px] text-[#7a5200]">
        もらえるもの
      </h3>
      <div className="mt-2 flex flex-col gap-2">
        {(hub?.campaigns ?? [])
          .filter((campaign) => campaign.passwordId)
          .map((campaign) => (
            <article
              key={campaign.id}
              className="rounded-2xl px-4 py-3"
              style={panelStyle}
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-dot min-w-0 text-[15px] leading-snug text-[#4a3200]">
                  {campaign.title}
                </p>
                <span
                  className="font-dot shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                  style={
                    campaign.redeemed
                      ? { background: "#14532d", color: "#8affa1" }
                      : { background: "#7a3ab0", color: "#f3e8ff" }
                  }
                >
                  {campaign.redeemed ? "受取済み" : campaign.periodLabel}
                </span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#4a3a14]">
                {campaign.body}
              </p>
            </article>
          ))}
        {hub && hub.campaigns.every((c) => !c.passwordId) && (
          <p className="py-4 text-center text-[13px] text-[#6b4d12]">
            今もらえるあいことば報酬はないよ。
          </p>
        )}
        {!hub && (
          <p className="py-4 text-center text-[13px] text-[#6b4d12]">
            報酬を読み込み中…
          </p>
        )}
      </div>

      <section
        aria-label="あいことばの入手方法"
        className="mt-4 rounded-2xl px-4 py-3"
        style={panelStyle}
      >
        <h3 className="font-dot text-[15px] text-[#7a5200]">
          あいことばはどこで分かる？
        </h3>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[13px] leading-relaxed text-[#4a3a14]">
          <li>運営メールにあいことばが書いてあるよ。</li>
          <li>キャンペーンでも開催中の報酬をお知らせするよ。</li>
          <li>ひらがな・カタカナどちらでもOK。スペースも無視されるよ。</li>
          <li>同じあいことばの報酬は1回だけもらえるよ。</li>
        </ol>
        <button
          type="button"
          onClick={onMail}
          className="dot-chip-btn mt-3 min-h-[44px] w-full rounded-xl bg-[#f4c92f] text-[14px] font-bold text-[#4a3200]"
        >
          メールであいことばを見る
        </button>
      </section>
    </div>
  );
}

function CampaignView({
  hub,
  onBack,
  onPassword,
  onMail,
}: {
  hub: MailHub | undefined;
  onBack: () => void;
  onPassword: () => void;
  onMail: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-6 pt-2">
      <BackButton onClick={onBack} />
      <h2 className="font-dot other-heading mt-3">キャンペーン</h2>
      <div className="mt-3 flex flex-col gap-2">
        {(hub?.campaigns ?? []).map((campaign) => (
          <article
            key={campaign.id}
            className="rounded-2xl px-4 py-3"
            style={panelStyle}
          >
            <p className="font-dot text-[16px] leading-snug text-[#7a5200]">
              {campaign.title}
            </p>
            <p className="mt-0.5 text-[11px] font-bold text-[#1e7d32]">
              {campaign.periodLabel}
              {campaign.redeemed ? " ・ 受取済み" : ""}
            </p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a3a14]">
              {campaign.body}
            </p>
            {campaign.passwordId ? (
              <button
                type="button"
                onClick={onPassword}
                aria-label={`${campaign.title}のあいことばを入力する`}
                className="dot-chip-btn mt-3 min-h-[42px] w-full rounded-xl bg-[#f4c92f] text-[14px] font-bold text-[#4a3200]"
              >
                あいことばを入力する
              </button>
            ) : (
              <button
                type="button"
                onClick={onMail}
                className="dot-chip-btn mt-3 min-h-[42px] w-full rounded-xl bg-[#f4c92f] text-[14px] font-bold text-[#4a3200]"
              >
                メールを見る
              </button>
            )}
          </article>
        ))}
        {hub && hub.campaigns.length === 0 && (
          <p className="py-8 text-center text-[14px] text-[#6b4d12]">
            開催中のキャンペーンはないよ。
          </p>
        )}
      </div>
    </div>
  );
}

function TutorialView({
  onBack,
  onTutorial,
}: {
  onBack: () => void;
  onTutorial: (kind: TutorialKind) => void;
}) {
  const state = loadTutorialState();
  const markLabel = (mark?: "done" | "skipped") =>
    mark === "done" ? "完了済み" : mark === "skipped" ? "スキップ済み" : "まだ";
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-6 pt-2">
      <BackButton onClick={onBack} />
      <h2 className="font-dot other-heading mt-3">チュートリアル</h2>
      <p className="mt-1 text-[13px] leading-relaxed text-[#6b4d12]">
        実際のガチャ・バトル画面で、ガイドつきで覚えられるよ。何度でも見直せるよ。
      </p>
      <div className="mt-3 flex flex-col gap-2">
        <SectionButton
          label={`ガチャチュートリアル（${markLabel(state.summon)}）`}
          sub="実画面で名前入力 → チケット → ダイヤル → 入手"
          onClick={() => onTutorial("summon")}
        />
        <SectionButton
          label={`戦闘チュートリアル（${markLabel(state.battle)}）`}
          sub="実画面でCPU対戦 → デッキ → わざ選択 → 1ラウンド"
          onClick={() => onTutorial("battle")}
        />
      </div>
    </div>
  );
}

export function OtherView({
  onTutorial,
  onMission,
  initialSection,
}: {
  onTutorial: (kind: TutorialKind) => void;
  onMission?: () => void;
  // nda-present-password-v1: プレゼントアイコン→あいことば、
  // メールアイコン→メールへ直接開くための初期セクション。
  initialSection?: OtherSection;
}) {
  const [section, setSection] = useState<OtherSection>(initialSection ?? "menu");
  const hubQuery = useQuery({
    queryKey: ["mail-hub"],
    queryFn: () => api.listMail({}),
  });
  const hub = hubQuery.data;
  const mailBadge = (hub?.mails ?? []).filter(
    (m) => !m.read || (m.presentCp > 0 && !m.presentClaimed),
  ).length;

  if (section === "settings") {
    return (
      <SettingsView onBack={() => setSection("menu")} onTutorial={onTutorial} />
    );
  }
  if (section === "tutorial") {
    return (
      <TutorialView onBack={() => setSection("menu")} onTutorial={onTutorial} />
    );
  }
  if (section === "mail") {
    return <MailView hub={hub} onBack={() => setSection("menu")} />;
  }
  if (section === "password") {
    return (
      <PasswordView
        hub={hub}
        onBack={() => setSection("menu")}
        onMail={() => setSection("mail")}
      />
    );
  }
  if (section === "campaign") {
    return (
      <CampaignView
        hub={hub}
        onBack={() => setSection("menu")}
        onPassword={() => setSection("password")}
        onMail={() => setSection("mail")}
      />
    );
  }
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-6 pt-2">
      <h2 className="font-dot other-heading">その他</h2>
      <div className="mt-3 flex flex-col gap-2">
        {onMission && (
          <SectionButton
            label="ミッション"
            sub="デイリー／メイン。達成でチケット・CP・特別なカード"
            onClick={onMission}
          />
        )}
        <SectionButton
          label="チュートリアル"
          sub="ガチャと戦闘のやり方を実際に操作して覚える"
          onClick={() => setSection("tutorial")}
        />
        <SectionButton
          label="設定"
          sub="サウンド（マスター音量・音楽・効果音）"
          onClick={() => setSection("settings")}
        />
        <SectionButton
          label="メール"
          sub="運営からのお知らせやプレゼント"
          badge={mailBadge}
          onClick={() => setSection("mail")}
        />
        <SectionButton
          label="あいことば"
          sub="限定カードなどがもらえるあいことば入力"
          onClick={() => setSection("password")}
        />
        <SectionButton
          label="キャンペーン"
          sub="開催中のキャンペーン"
          onClick={() => setSection("campaign")}
        />
      </div>
    </div>
  );
}
