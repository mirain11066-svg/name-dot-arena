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

import { useEffect, useState } from "react";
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
import { getFpsMode, setFpsMode, type FpsMode } from "./fps"; // nda-fps-setting-v1
import { LANGUAGES, t, useLanguage } from "./i18n"; // nda-i18n-18-v1
import type { Card } from "./game";
import { ensureIllustration } from "./real-art";
import { unlockWithObtainPopup } from "./obtain-popup"; // nda-gacha-skin-kaihou-v1
import { skipAllTutorial, type TutorialKind } from "./tutorial"; // nda-aikotoba-subete-skip-v1
import { isAllSkipWord, isDataEraseWord, performDataErase } from "./password-words"; // nda-aikotoba-subete-skip-v1
import { getOricaArtSetting, setOricaArtSetting, type OricaArtMode } from "./orica-art-setting"; // nda-orica-art-settings-v1
import { getRankingOptIn, setRankingOptIn, storageAvailable, isEmbedded } from "./ranking-optin"; // nda-surume-server-v1
import { getNetConsent, setNetConsent } from "./net-consent"; // nda-net-consent-v1

const FIELDS = actionFields<typeof Actions>();
type MailHub = ApiResponse<typeof api, "listMail">;
type OtherSection = "settings" | "mail" | "password"; // nda-other-remove-v1

// Parchment + gold shop signs, matching the bright
// castle-town / ガチャ screens (was navy panels).
const panelStyle = {
  background:
    "radial-gradient(rgba(138,106,36,0.10) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(180deg, #fffaf0 0%, #f7ead0 58%, #ecd9a8 100%)",
  border: "2px solid #a87b14",
  boxShadow:
    "0 3px 0 #6e4f08, 0 12px 28px rgba(74,48,8,0.35), inset 0 1.5px 0 #fff",
} as const;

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
        <span className="font-dot text-[14px] text-[#8a5f08]">{percent}%</span>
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

function SettingsView({ onTutorial }: { onTutorial: (kind: TutorialKind) => void }) {
  const [lang, setLang] = useLanguage(); // nda-i18n-18-v1
  const [settings, setSettings] = useState<SoundSettings>(() =>
    getSoundSettings(),
  );
  const [fps, setFps] = useState<FpsMode>(() => getFpsMode());
  void onTutorial; // nda-settings-no-tutorial-v1: 設定からチュートリアル削除
  const [homeBg, setHomeBg] = useState(() => { try { return localStorage.getItem("nda-home-bg-choice") ?? "bright"; } catch { return "bright"; } });
  const [homeBgm, setHomeBgm] = useState(() => { try { return localStorage.getItem("nda-home-bgm-choice") ?? "10"; } catch { return "random"; } });
  const [battleBgm, setBattleBgm] = useState(() => { try { return localStorage.getItem("nda-battle-bgm-choice") ?? "random"; } catch { return "random"; } }); // nda-battle-bgm-choice-v1
  const [gachaSkin, setGachaSkin] = useState(() => { try { return localStorage.getItem("nda-gacha-skin-choice") ?? "default"; } catch { return "default"; } }); // nda-gacha-skin-yumehyou-v1
  const [oricaArt, setOricaArt] = useState(getOricaArtSetting); // nda-orica-art-settings-v1
  const chooseOricaArt = (mode: OricaArtMode) => setOricaArt(setOricaArtSetting(mode)); // nda-orica-fresh-prompt-v1 設定は切替だけ
  const [rankingOptIn, setRankingOptInState] = useState(getRankingOptIn); // nda-surume-server-v1
  const [netConsent, setNetConsentState] = useState(getNetConsent); // nda-net-consent-v1
  const [saveOk] = useState(storageAvailable); // nda-surume-server-v1
  const [embedded] = useState(isEmbedded); // nda-surume-server-v1
  const chooseHome = (key: string, value: string, set: (v: string) => void) => {
    set(value);
    try { localStorage.setItem(key, value); } catch { /* ignore */ }
    window.dispatchEvent(new Event("nda-home-appearance"));
  };
  const update = (patch: Partial<SoundSettings>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    setSoundSettings(next);
  };
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-6 pt-2">
      <h2 className="font-dot other-heading">{t(lang, "settings")}</h2>
      <section aria-label={t(lang, "language")} className="mt-3 rounded-2xl px-4 py-3" style={panelStyle}>
        <h3 className="font-dot text-[16px] text-[#7a5200]">{t(lang, "language")}</h3>
        <div className="nda-lang-v2__grid nda-lang-v2__grid--settings" role="radiogroup" aria-label={t(lang, "language")}>
          {LANGUAGES.map((l) => {
            const selected = lang === l.code;
            return (
              <button key={l.code} type="button" role="radio" aria-checked={selected} aria-label={l.label}
                onClick={() => setLang(l.code)}
                className={`nda-lang-v2__btn font-dot${selected ? " is-selected" : ""}`}>
                {selected && <span className="nda-lang-v2__check" aria-hidden="true">✓</span>}
                <span className="nda-lang-v2__label">{l.label}</span>
                <span className="nda-lang-v2__code" aria-hidden="true">{l.code.toUpperCase()}</span>
              </button>
            );
          })}
        </div>
      </section>
      <section aria-label="通常オリカのイラスト設定" data-nda-orica-settings="v3-fresh" className="mt-3 rounded-2xl px-4 py-3" style={panelStyle}>
        <h3 className="font-dot text-[16px] text-[#7a5200]">通常オリカのイラスト</h3>
        <div className="nda-orica-art-mode nda-orica-art-mode--settings font-dot" role="radiogroup" aria-label="通常オリカのイラストを選ぶ">
          <div className="nda-orica-art-mode-row">
            {([["auto", "オート"], ["custom", "カスタム"]] as const).map(([v, label]) => (
              <button key={v} type="button" role="radio" aria-checked={oricaArt.mode === v}
                className={`nda-orica-art-mode-btn${oricaArt.mode === v ? " nda-orica-art-mode-btn--on" : ""}`}
                onClick={() => chooseOricaArt(v)}>{label}</button>
            ))}
          </div>
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-[#6b4d12]">2枚目以降のオリジナルカード用だよ。カスタムの指示は保存されず、ダイヤル後のオリカ判定で毎回新規入力するよ。最初のオリジナルはダイヤル後にその場で選ぶよ。固定カードとSPでは出ないよ。仕様は自動のまま。</p>
      </section>
      <section aria-label="外部通信とランキング登録" data-nda-external-comms="v1" className="mt-3 rounded-2xl px-4 py-3" style={panelStyle}>
        <h3 className="font-dot text-[16px] text-[#7a5200]">外部通信について</h3>
        <p className="mt-1 text-[12px] leading-relaxed text-[#6b4d12]">
          外部通信がONの時は、セーブ・オンライン対戦・トレード・フレンド・カード生成のためにゲーム用サーバーと通信するよ。送るのは端末ごとのID、プレイヤー名、所持カードやデッキ、入力した名前など、遊ぶために必要な分だけだよ。オリジナルカードの絵を作る時は、名前と見た目の指示をイラスト生成サービスへ送る場合があるよ。アクセス解析や広告のための送信はしていないよ。OFFの時はこの端末の中だけで遊ぶ形になり、オリジナルカードの絵は端末の中で作るため、生成されるカードの絵のクオリティは下がるよ。オンライン対戦・トレード・フレンド・「世界で1枚だけ」の所有は使えないよ。セーブはON側とOFF側で別になるよ。
        </p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="font-dot text-[14px] font-black text-[#6b4d12]">外部通信</span>
          <button type="button" role="switch" aria-checked={netConsent === "yes"}
            aria-label="外部通信のオンオフ" data-nda-net-consent="settings"
            onClick={() => {
              const next = netConsent === "yes" ? "no" : "yes";
              setNetConsentState(setNetConsent(next));
              window.location.reload(); // nda-net-consent-v1 セーブ側を切り替えるため読み直す
            }}
            className="font-dot min-h-[40px] min-w-[92px] rounded-xl text-[14px] font-black active:scale-95"
            style={netConsent === "yes"
              ? { background: "linear-gradient(180deg,#9fe8b0,#3ecf5a)", color: "#123d1a", border: "2px solid #1e7d32" }
              : { background: "#fffdf4", color: "#7a6a45", border: "2px solid #c9b078" }}>
            {netConsent === "yes" ? "ON 通信する" : "OFF 通信しない"}
          </button>
        </div>
        <p className="mt-1 text-[12px] leading-relaxed text-[#6b4d12]">
          切り替えると画面を読み直すよ。今までのセーブはON側にあるよ。
        </p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="font-dot text-[14px] font-black text-[#6b4d12]">降臨ランキング登録（任意）</span>
          <button type="button" role="switch" aria-checked={rankingOptIn}
            aria-label="降臨ランキング登録のオンオフ"
            onClick={() => setRankingOptInState(setRankingOptIn(!rankingOptIn))}
            className="font-dot min-h-[40px] min-w-[92px] rounded-xl text-[14px] font-black active:scale-95"
            style={rankingOptIn
              ? { background: "linear-gradient(180deg,#9fe8b0,#3ecf5a)", color: "#123d1a", border: "2px solid #1e7d32" }
              : { background: "#fffdf4", color: "#7a6a45", border: "2px solid #c9b078" }}>
            {rankingOptIn ? "ON 登録する" : "OFF 登録しない"}
          </button>
        </div>
        <p className="mt-1 text-[12px] leading-relaxed text-[#6b4d12]">
          外部通信とランキング登録の両方がONの時だけ、プレイヤー名・スコア・使ったカード名3枚を送ってランキングに公開するよ。どちらかOFFの間は送らないよ（報酬ジュエルはもらえるよ）。
        </p>
        {embedded && (
          <p className="mt-1 text-[12px] leading-relaxed text-[#6b4d12]">
            埋め込み表示で遊んでいるよ。セーブはこの表示場所用に分かれるので、直接開いた時とは別になるよ。
          </p>
        )}
        {!saveOk && (
          <p className="mt-1 text-[12px] font-bold leading-relaxed text-[#b3261e]" role="alert">
            この環境では端末保存が使えないみたい。再読み込みでセーブが続かない場合があるよ。ブラウザのプライベートモードを切るか、ゲームを直接開いて遊んでね。
          </p>
        )}
      </section>
      <section
        aria-label="サウンド設定"
        className="mt-3 rounded-2xl px-4 py-3"
        style={panelStyle}
      >
        <h3 className="font-dot text-[16px] text-[#7a5200]">{t(lang, "sound")}</h3>
        <VolumeSlider
          label={t(lang, "master")}
          value={settings.master}
          onChange={(master) => update({ master })}
        />
        <VolumeSlider
          label={t(lang, "music")}
          value={settings.music}
          onChange={(music) => update({ music })}
        />
        <VolumeSlider
          label={t(lang, "se")}
          value={settings.se}
          onChange={(se) => update({ se })}
        />
        <p className="mt-1 text-[12px] leading-relaxed text-[#6b4d12]">
          マスター音量は全体、音楽はBGM、効果音はガチャやバトルの音にかかるよ。この端末に保存されるよ。音が出ないときは端末の消音スイッチも見てね。
        </p>
        {/* nda-surume-deep-v3: 一発で消音/復帰。元の音量は覚えておく */}
        <button type="button" className="font-dot mt-2 min-h-[48px] w-full rounded-xl text-[15px] font-black"
          style={{ background: "linear-gradient(180deg,#fffdf4,#e3efff)", border: "2.5px solid #a87b14", color: "#4a3200" }}
          onClick={() => {
            if (settings.master > 0) {
              try { localStorage.setItem("nda-master-before-mute", String(settings.master)); } catch { /* ignore */ }
              update({ master: 0 });
            } else {
              let prev = 0.8;
              try { prev = Number(localStorage.getItem("nda-master-before-mute")) || 0.8; } catch { /* ignore */ }
              update({ master: prev });
            }
          }}>
          {settings.master > 0 ? "音を全部消す" : "音を戻す"}
        </button>
      </section>
      <section
        aria-label="FPS設定"
        className="mt-3 rounded-2xl px-4 py-3"
        style={panelStyle}
      >
        <h3 className="font-dot text-[16px] text-[#7a5200]">FPS（動きのなめらかさ）</h3>
        <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-label="FPSを選ぶ">
          {([
            { v: 30 as FpsMode, label: "30", sub: "軽い", on: "linear-gradient(180deg,#9fe8b0,#3ecf5a)", edge: "#1e7d32" },
            { v: 60 as FpsMode, label: "60", sub: "標準", on: "linear-gradient(180deg,#ffe27a,#e8b81e)", edge: "#a87b14" },
            { v: 120 as FpsMode, label: "120", sub: "なめらか", on: "linear-gradient(180deg,#a8dcff,#38bdf8)", edge: "#0369a1" },
          ]).map((o) => {
            const selected = fps === o.v;
            return (
              <button
                key={o.v}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={`FPS ${o.label} ${o.sub}${selected ? "（選択中）" : ""}`}
                onClick={() => setFps(setFpsMode(o.v))}
                className="font-dot min-h-[56px] rounded-xl px-2 py-1.5 active:translate-y-[1px]"
                style={{
                  background: selected ? o.on : "linear-gradient(180deg,#fffdf4,#e3efff)",
                  border: `2.5px solid ${selected ? o.edge : "#c9b078"}`,
                  boxShadow: selected
                    ? `0 3px 0 ${o.edge}, 0 0 14px ${o.edge}66, inset 0 1px 0 #fff`
                    : "0 2px 0 rgba(110,79,8,0.55), inset 0 1px 0 #fff",
                  color: selected ? "#1d2c05" : "#7a6a45",
                }}
              >
                <span className="block text-[19px] font-black leading-none">
                  {selected ? "● " : ""}{o.label}
                </span>
                <span className="mt-1 block text-[11.5px] font-bold leading-none">{o.sub}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-[#6b4d12]">
          30はスマホの重さ・発熱を抑える軽い設定、60は標準、120は動きがなめらかになる代わりに重くなるよ。この端末に保存されるよ。
        </p>
      </section>
      <section
        aria-label="ホーム背景とBGM設定"
        className="mt-3 rounded-2xl px-4 py-3"
        style={panelStyle}
      >
        <h3 className="font-dot text-[16px] text-[#7a5200]">{t(lang, "homeBg")}</h3>
        <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-label="ホーム背景を選ぶ">
          {[
            { v: "bright", label: "明るい城下町" },
            { v: "castle", label: "城下町" },
            { v: "none", label: "白" },
            // nda-hiun-city-bg-v1: SPカード「ヒウンシティ」入手で解放。
            // 解放前は選択肢に出さない（BGM解放済みの既存所持者も解放扱い）。
            ...((() => { try { return localStorage.getItem("nda-hiun-city-bg-unlocked") === "1" || localStorage.getItem("nda-hiun-city-bgm-unlocked") === "1"; } catch { return false; } })() ? [{ v: "hiun", label: "ヒウンシティ" }] : []),
            // nda-hailink-bgm-bg-v1: SPカード「ハイリンク」入手で解放。解放前は出さない。
            ...((() => { try { return localStorage.getItem("nda-hailink-bg-unlocked") === "1" || localStorage.getItem("nda-hailink-bgm-unlocked") === "1"; } catch { return false; } })() ? [{ v: "hailink", label: "ハイリンク" }] : []),
            // nda-home-bg-moonlight-hill-v1: 宝箱から排出。入手前は選択肢に出さない
            ...((() => { try { return localStorage.getItem("nda-home-bg-moonlight-unlocked") === "1" || localStorage.getItem("nda-home-bg-choice") === "moonlight"; } catch { return false; } })() ? [{ v: "moonlight", label: "ムーンライトヒル" }] : []),
          ].map((o) => {
            const selected = homeBg === o.v;
            return (
              <button key={o.v} type="button" role="radio" aria-checked={selected}
                aria-label={`ホーム背景 ${o.label}${selected ? "（選択中）" : ""}`}
                onClick={() => chooseHome("nda-home-bg-choice", o.v, setHomeBg)}
                className="font-dot min-h-[48px] rounded-xl px-2 py-1.5 text-[13px] font-bold active:translate-y-[1px]"
                style={{
                  background: selected ? "linear-gradient(180deg,#ffe27a,#e8b81e)" : "linear-gradient(180deg,#fffdf4,#e3efff)",
                  border: `2.5px solid ${selected ? "#a87b14" : "#c9b078"}`,
                  color: selected ? "#4a3200" : "#7a6a45",
                }}>
                {selected ? "● " : ""}{o.label}
              </button>
            );
          })}
        </div>
        <h3 className="font-dot mt-4 text-[16px] text-[#7a5200]">ガチャスキン</h3>
        <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-label="ガチャスキンを選ぶ">
          {[
            { v: "default", label: "いつものガチャ" },
            ...((() => { try { return (localStorage.getItem("nda-gacha-skin-yumehyou-unlocked") === "1" || localStorage.getItem("nda-gacha-skin-all-unlocked") === "1"); } catch { return false; } })() ? [{ v: "yumehyou", label: "夢氷のガチャ" }] : []),
            ...((() => { try { return (localStorage.getItem("nda-gacha-skin-ozora-unlocked") === "1" || localStorage.getItem("nda-gacha-skin-all-unlocked") === "1"); } catch { return false; } })() ? [{ v: "ozora", label: "大空のガチャ" }] : []), // nda-gacha-skin-ozora-v1
            ...((() => { try { return (localStorage.getItem("nda-gacha-skin-yuumon-unlocked") === "1" || localStorage.getItem("nda-gacha-skin-all-unlocked") === "1"); } catch { return false; } })() ? [{ v: "yuumon", label: "幽紋のガチャ" }] : []), // nda-gacha-skin-yuumon-v1
          ].map((o) => {
            const selected = gachaSkin === o.v;
            return (
              <button key={o.v} type="button" role="radio" aria-checked={selected}
                aria-label={`ガチャスキン ${o.label}${selected ? "（選択中）" : ""}`}
                onClick={() => chooseHome("nda-gacha-skin-choice", o.v, setGachaSkin)}
                className="font-dot min-h-[48px] rounded-xl px-2 py-1.5 text-[13px] font-bold active:translate-y-[1px]"
                style={{
                  background: selected ? "linear-gradient(180deg,#ffe27a,#e8b81e)" : "linear-gradient(180deg,#fffdf4,#e3efff)",
                  border: `2.5px solid ${selected ? "#a87b14" : "#c9b078"}`,
                  color: selected ? "#4a3200" : "#7a6a45",
                }}>
                {selected ? "● " : ""}{o.label}
              </button>
            );
          })}
        </div>
        <h3 className="font-dot mt-4 text-[16px] text-[#7a5200]">{t(lang, "homeBgm")}</h3>
        <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label="ホームBGMを選ぶ">
          {[
            { v: "random", label: "ランダム" },
            { v: "10", label: "城下町の早かご（王国）" },
            { v: "0", label: "アリーナ王国（いつもの曲）" }, // nda-kingdom-bgm-choice-v1 最初から選択可・設定でいつでも変更可
            { v: "1", label: "Forget-Me-Not" },
            { v: "2", label: "Spell And Hearth" },
            { v: "3", label: "コンビニコーヒー" },
            { v: "4", label: "Midnight BGM" },
            { v: "5", label: "Firefly Stream" },
            { v: "6", label: "ChillLofi" },
            ...((() => { try { return localStorage.getItem("nda-takada-bgm-unlocked") === "1"; } catch { return false; } })() ? [{ v: "7", label: "てーん" }] : []),
            ...((() => { try { return localStorage.getItem("nda-yaju-bgm-unlocked") === "1"; } catch { return false; } })() ? [{ v: "8", label: "INMU KING" }] : []),
            ...((() => { try { return localStorage.getItem("nda-hiun-city-bgm-unlocked") === "1"; } catch { return false; } })() ? [{ v: "9", label: "ヒウンシティ" }] : []),
            ...((() => { try { return localStorage.getItem("nda-hailink-bgm-unlocked") === "1"; } catch { return false; } })() ? [{ v: "11", label: "ハイリンク" }] : []),
          ].map((o) => {
            const selected = homeBgm === o.v;
            return (
              <button key={o.v} type="button" role="radio" aria-checked={selected}
                aria-label={`ホームBGM ${o.label}${selected ? "（選択中）" : ""}`}
                onClick={() => chooseHome("nda-home-bgm-choice", o.v, setHomeBgm)}
                className="font-dot min-h-[44px] rounded-xl px-2 py-1.5 text-[13px] font-bold active:translate-y-[1px]"
                style={{
                  background: selected ? "linear-gradient(180deg,#ffe27a,#e8b81e)" : "linear-gradient(180deg,#fffdf4,#e3efff)",
                  border: `2.5px solid ${selected ? "#a87b14" : "#c9b078"}`,
                  color: selected ? "#4a3200" : "#7a6a45",
                }}>
                {selected ? "● " : ""}{o.label}
              </button>
            );
          })}
        </div>
        <h3 className="font-dot mt-4 text-[16px] text-[#7a5200]">バトルBGM</h3>
        <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label="バトルBGMを選ぶ">
          {[
            { v: "random", label: "ランダム" },
            { v: "0", label: "バトルBGM1" },
            { v: "1", label: "バトルBGM2" },
            { v: "2", label: "Battle Theme I" },
            { v: "3", label: "Retro Game Music Level 1" },
            { v: "4", label: "a_song" },
            { v: "5", label: "Peritune RetroRPG Battle" },
          ].map((o) => {
            const selected = battleBgm === o.v;
            return (
              <button key={o.v} type="button" role="radio" aria-checked={selected}
                aria-label={`バトルBGM ${o.label}${selected ? "（選択中）" : ""}`}
                onClick={() => chooseHome("nda-battle-bgm-choice", o.v, setBattleBgm)}
                className="font-dot min-h-[44px] rounded-xl px-2 py-1.5 text-[13px] font-bold active:translate-y-[1px]"
                style={{
                  background: selected ? "linear-gradient(180deg,#ffe27a,#e8b81e)" : "linear-gradient(180deg,#fffdf4,#e3efff)",
                  border: `2.5px solid ${selected ? "#a87b14" : "#c9b078"}`,
                  color: selected ? "#4a3200" : "#7a6a45",
                }}>
                {selected ? "● " : ""}{o.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-[#6b4d12]">降臨以外のバトルに適用されるよ。降臨は専用BGMのまま。</p>
      </section>
      {/* nda-fx-credits-v1 (2026-12-31): 属性演出素材のクレジット。
          サイコ=Frakassets (CC BY 4.0・表記必須)、数字=Jersey 10
          (SIL OFL 1.1)。他は表記任意・不要分もまとめて記載。 */}
      <section aria-label="素材クレジット" className="mt-3 rounded-2xl px-4 py-3" style={panelStyle}>
        <h3 className="font-dot text-[16px] text-[#7a5200]">素材クレジット</h3>
        <ul className="mt-1.5 list-none space-y-1 text-[12px] leading-relaxed text-[#6b4d12]">
          <li>サイコ演出「Teleport」: Frakassets（CC BY 4.0）https://frakassets.itch.io/free-magic-effects</li>
          <li>ダメージ数字フォント「Jersey 10」: SIL Open Font License 1.1</li>
          <li>属性演出の一部: PVFX Foundry（CC0）/ PixelSpark（CC0）/ ParticleFX Studio / CipriEnt / SpritePilot（CC0）/ BernTL / HoaKit（CC0）</li>
          <li>音楽の一部: Otomusu https://otomusu.com/</li>
        </ul>
      </section>
    </div>
  );
}

function MailView({ hub }: { hub: MailHub | undefined }) {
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
      setMessage(`プレゼントを受け取った！ +${data.cpGained}ジュエル`);
      refresh();
    },
    onError: () => setMessage("受け取れなかった。もう一度試してね。"),
  });

  // nda-mail-bulk-claim-v1: 未受取プレゼントを1タップで全部受取。
  // 1件ずつ順に受け取り、途中で失敗しても受取済み分は確定させる。
  const unclaimed = (hub?.mails ?? []).filter(
    (mail) => mail.presentCp > 0 && !mail.presentClaimed,
  );
  const unclaimedCp = unclaimed.reduce(
    (sum, mail) => sum + mail.presentCp,
    0,
  );
  const bulkClaim = useMutation({
    mutationFn: async (ids: string[]) => {
      let total = 0;
      let done = 0;
      for (const mailId of ids) {
        try {
          const data = await api.claimMailPresent({ mailId });
          total += data.cpGained;
          done += 1;
        } catch {
          if (done === 0) throw new Error("bulk claim failed");
          break;
        }
      }
      return { total, done, count: ids.length };
    },
    onSuccess: ({ total, done, count }) => {
      setMessage(
        done < count
          ? `${done}件受け取った！ +${total}ジュエル（残りはもう一度試してね）`
          : `まとめて受け取った！ ${done}件 +${total}ジュエル`,
      );
      refresh();
    },
    onError: () => setMessage("受け取れなかった。もう一度試してね。"),
  });

  return (
    <div className="nda-mail-screen mx-auto w-full max-w-2xl px-4 pb-6 pt-2">
      <h2 className="font-dot other-heading">メール</h2>
      {message && (
        <p className="mt-2 text-[14px] font-bold text-[#1e7d32]" role="status">
          {message}
        </p>
      )}
      {unclaimed.length > 0 && (
        <button
          type="button"
          disabled={bulkClaim.isPending || claim.isPending}
          onClick={() => bulkClaim.mutate(unclaimed.map((mail) => mail.id))}
          aria-label={`未受取プレゼント${unclaimed.length}件、合計${unclaimedCp}ジュエルをまとめて受け取る`}
          className="font-dot mt-3 min-h-[52px] w-full rounded-2xl text-[16px] font-bold text-[#4a3200] transition-transform duration-100 active:translate-y-[3px] disabled:opacity-60 motion-safe:animate-pulse"
          style={{
            background:
              "linear-gradient(180deg, #ffe98a 0%, #f4c92f 55%, #e8a91c 100%)",
            border: "2px solid #a87b14",
            boxShadow:
              "0 3px 0 #6e4f08, 0 0 18px rgba(244,201,47,0.65), inset 0 1.5px 0 #fff",
          }}
        >
          {bulkClaim.isPending
            ? "受け取り中…"
            : `まとめて受け取る（${unclaimed.length}件・${unclaimedCp}ジュエル）`}
        </button>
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
                        : ` ・ プレゼント ${mail.presentCp}ジュエル`)}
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
                      disabled={claim.isPending || bulkClaim.isPending}
                      onClick={() => claim.mutate(mail.id)}
                      className="dot-summon-btn dot-summon-btn--compact mt-3"
                    >
                      <span aria-hidden="true" className="dot-summon-spark" />
                      <span>
                        {claim.isPending
                          ? "受け取り中…"
                          : `プレゼントを受け取る（${mail.presentCp}ジュエル）`}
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

function PasswordView() {
  const queryClient = useQueryClient();
  const [word, setWord] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [waitingArt, setWaitingArt] = useState(false);
  const [obtained, setObtained] = useState<Card | null>(null);
  const [pendingCard, setPendingCard] = useState<Card | null>(null);
  const [confirmErase, setConfirmErase] = useState(false); // nda-data-erase-password-v1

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
  // nda-data-erase-password-v1: あいことば「データしょうきょ」で
  // 完全消去。確認ダイアログを挟み、サーバー＋端末内を消して
  // 初回オープニングから再開する。ランキングスコアだけ残る。
  const eraseAll = useMutation({
    // nda-aikotoba-monster-v1: 消去本体は password-words.ts 共用
    // （モンスター名前入力の「データしょうきょ」と同じ処理）。
    mutationFn: async () => { await performDataErase(); return { ok: true as const }; },
    onError: (e) => {
      setConfirmErase(false);
      setError(e instanceof Error ? e.message : "消去に失敗しました");
    },
  });
  const submitWord = () => {
    const w = word.trim();
    if (!w || busy || eraseAll.isPending) return;
    const norm = w.replace(/[\s　]/g, "");
    // nda-story-unlock-password-v1: あいことば「ストーリーかいほう」で
    // ストーリー全24話を解放する（nda-story-grandprix-v1 新話含む）（クリア扱い・報酬には触れない）。
    if (["ストーリーかいほう", "すとーりーかいほう", "ストーリー解放"].includes(norm)) {
      try {
        const raw = JSON.parse(window.localStorage.getItem("nda-story-v2") || "null");
        const save = raw && typeof raw === "object" ? raw : {};
        save.storyUnlockAll = true;
        window.localStorage.setItem("nda-story-v2", JSON.stringify(save));
      } catch { /* ignore */ }
      setError(null);
      setMessage("ストーリーが全部解放された！　マップの全ての場所へ行けるよ。");
      setWord("");
      return;
    }
    // nda-gacha-skin-kaihou-v1 (2027-01-01 未來指示): あいことば
    // 「ガチャかいほう」で全ガチャスキン（夢氷・大空・幽紋）を解放。
    // 設定の「ガチャスキン」に全部出て選べる。初めて解放された分だけ
    // 左ポップアップ。既に全部解放済みでも成功メッセージを出す。
    if (["ガチャかいほう", "がちゃかいほう", "ガチャ解放"].includes(norm)) {
      try { window.localStorage.setItem("nda-gacha-skin-all-unlocked", "1"); } catch { /* ignore */ }
      for (const [skin, label] of [["yumehyou", "夢氷のガチャ"], ["ozora", "大空のガチャ"], ["yuumon", "幽紋のガチャ"]] as const) {
        unlockWithObtainPopup("gachaSkin", `ガチャスキン「${label}」`, `nda-gacha-skin-${skin}-unlocked`);
      }
      setError(null);
      setMessage("ガチャスキンが全部解放された！　設定の「ガチャスキン」から選べるよ。");
      setWord("");
      return;
    }
    if (isDataEraseWord(w)) {
      setError(null); setMessage(null); setConfirmErase(true); return;
    }
    // nda-aikotoba-subete-skip-v1 (2027-01-01 未來指示): あいことば
    // 「すべてスキップ」でチュートリアルを完全に終了する。
    if (isAllSkipWord(w)) {
      skipAllTutorial();
      setError(null);
      setMessage("チュートリアルをすべてスキップしたよ");
      setWord("");
      return;
    }
    redeem.mutate(w);
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-6 pt-2">
      <h2 className="font-dot other-heading">あいことば</h2>
      <p className="mt-1 text-[13px] leading-relaxed text-[#6b4d12]">
        特定のあいことばを入力すると、名前入力によるガチャでは手に入らない限定カードなどがもらえるよ。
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
            if (e.key === "Enter") submitWord();
          }}
          placeholder="あいことばを入力"
          className="font-dot min-w-0 flex-1 bg-transparent text-[18px] tracking-[0.08em] text-[#4a3200] outline-none placeholder:text-[#9a7b3a]"
          style={{ caretColor: "#b96f06" }}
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
        disabled={busy || eraseAll.isPending || !word.trim()}
        onClick={submitWord}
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
      {confirmErase && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center px-5" style={{ background: "rgba(10,8,24,0.62)" }} role="dialog" aria-modal="true" aria-label="データ完全消去の確認" data-nda-aikotoba-monster="v1">
          <div className="w-full max-w-[420px] rounded-2xl p-5" style={panelStyle}>
            <p className="font-dot text-center text-[19px] font-black text-[#b3261e]">データを完全に消す？</p>
            <p className="mt-2 text-center text-[13.5px] leading-relaxed text-[#6b4d12]">
              カード・ジュエル・チケット・デッキ・Lv・ストーリー進行・名前・アバターが全部消えて、最初からやり直しになるよ。戻せないよ。
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" disabled={eraseAll.isPending} onClick={() => setConfirmErase(false)} className="font-dot min-h-[48px] rounded-xl text-[15px] font-black text-[#5a3d05]" style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f" }}>やめる</button>
              <button type="button" disabled={eraseAll.isPending} onClick={() => eraseAll.mutate()} className="font-dot min-h-[48px] rounded-xl text-[15px] font-black text-white disabled:opacity-50" style={{ background: "linear-gradient(180deg,#e05545,#b3261e)", border: "1.5px solid #7c1d10" }}>
                {eraseAll.isPending ? "消してる…" : "完全に消す"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export function OtherView({
  onTutorial,
  initialSection,
}: {
  onTutorial: (kind: TutorialKind) => void;
  // nda-other-remove-v1: 「その他」メニューは廃止。設定・
  // メール・あいことばはアイコンから直接開く。
  initialSection?: OtherSection;
}) {
  const hubQuery = useQuery({
    queryKey: ["mail-hub"],
    queryFn: () => api.listMail({}),
  });
  const section = initialSection ?? "settings";
  return (
    <div className="nda-other-remove-v1">
      {section === "mail" ? (
        <MailView hub={hubQuery.data} />
      ) : section === "password" ? (
        <PasswordView />
      ) : (
        <SettingsView onTutorial={onTutorial} />
      )}
    </div>
  );
}
