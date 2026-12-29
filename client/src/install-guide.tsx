import { useEffect, useState } from "react";

// nda-install-guide-v1: 初めて開いたスマホの人に、iPhoneか
// Androidかを聞いて、その機種に合わせたアプリ化(ホーム画面に
// 追加/インストール)の案内を進める。すでにアプリ化済み
// (standalone)なら出さない。案内を見終えたら二度と出さない。

const SEEN_KEY = "nda-install-guide-v1";

type Os = "iphone" | "android";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function isStandalone(): boolean {
  if (typeof window === "undefined") return true;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia?.("(display-mode: standalone)").matches === true ||
    nav.standalone === true
  );
}

function isSmartphone(): boolean {
  if (typeof window === "undefined") return false;
  // スマホ版レイアウトの幅。タブレット/PCには出さない。
  return window.matchMedia?.("(max-width: 820px)").matches === true;
}

function detectedOs(): Os | null {
  // nda-install-os-v1: Android/iPhone以外（PC等）はどちらでもないのでバッジを出さない
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua)) return "iphone";
  return null;
}

/** 初回スマホ・未アプリ化・未案内なら true。 */
export function shouldShowInstallGuide(): boolean {
  try {
    if (localStorage.getItem(SEEN_KEY)) return false;
  } catch {
    return false;
  }
  return isSmartphone() && !isStandalone();
}

export function markInstallGuideSeen() {
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* private mode etc. */
  }
}

const STEPS: Record<Os, { title: string; steps: string[]; note: string }> = {
  iphone: {
    title: "iPhoneのアプリ化",
    steps: [
      "Safariでこのページを開く",
      "下の共有ボタン（四角に上矢印）をタップ",
      "「ホーム画面に追加」をタップ",
      "右上の「追加」をタップ",
    ],
    note: "ホーム画面のNDAアイコンから、アドレスバーなしで開けるよ。",
  },
  android: {
    title: "Androidのアプリ化",
    steps: [
      "Chromeでこのページを開く",
      "右上の「⋮」メニューをタップ",
      "「アプリをインストール」か「ホーム画面に追加」をタップ",
      "「インストール」をタップ",
    ],
    note: "ホーム画面のNDAアイコンから、アドレスバーなしで開けるよ。",
  },
};

export function InstallGuide({ onDone }: { onDone: () => void }) {
  const [os, setOs] = useState<Os | null>(null);
  const [installPrompt, setInstallPrompt] =
    useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [copied, setCopied] = useState(false);

  // Android Chromeはインストール可能なときにこのイベントを出す。
  // 捕まえておけば、案内の中のボタンから直接インストールできる。
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as InstallPromptEvent);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const finish = () => {
    markInstallGuideSeen();
    onDone();
  };

  const runInstall = async () => {
    if (!installPrompt) return;
    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
    } catch {
      /* 手順案内が残る */
    }
    setInstallPrompt(null);
  };

  // nda-browser-recommend-v1: X等のアプリ内ブラウザだと下部UIが
  // 被って操作しづらいので、ホーム画面追加の前にSafari/Chrome等の
  // ブラウザでの操作を推奨し、URLをコピーできるようにする。
  const copyUrl = async () => {
    const url = "https://mirain11066-svg.github.io/name-dot-arena/";
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch { /* noop */ }
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const guide = os ? STEPS[os] : null;

  return (
    <div
      className="install-guide"
      role="dialog"
      aria-modal="true"
      aria-label="アプリ化の案内"
    >
      <div className="install-guide-card">
        <p className="install-guide-kicker font-dot">はじめに</p>
        <h2 className="install-guide-title font-dot">
          {guide ? guide.title : "アプリみたいに開けるよ"}
        </h2>

        <div className="install-guide-browser">
          <p className="install-guide-browser-text font-dot">
            SafariやChromeなどのブラウザでの操作がおすすめ！
          </p>
          <p className="install-guide-browser-sub">
            Xなどのアプリの中で開くと、下のボタンが隠れて押しづらいことがあるよ。URLをコピーしてブラウザに貼ってね。
          </p>
          <button
            type="button"
            className="install-guide-copy font-dot"
            onClick={() => void copyUrl()}
          >
            {copied ? "コピーした！" : "URLをコピー"}
            <small>mirain11066-svg.github.io/name-dot-arena</small>
          </button>
        </div>

        {!guide && (
          <>
            <p className="install-guide-lead">
              ホーム画面に追加すると、アドレスバーなしで
              アプリみたいに遊べる。きみのスマホはどっち？
            </p>
            <div className="install-guide-osrow">
              <button
                type="button"
                className="install-guide-osbtn font-dot"
                onClick={() => setOs("iphone")}
              >
                iPhone
                {detectedOs() === "iphone" && (
                  <small>この端末はこっちかも</small>
                )}
              </button>
              <button
                type="button"
                className="install-guide-osbtn font-dot"
                onClick={() => setOs("android")}
              >
                Android
                {detectedOs() === "android" && (
                  <small>この端末はこっちかも</small>
                )}
              </button>
            </div>
          </>
        )}

        {guide && (
          <>
            <ol className="install-guide-steps">
              {guide.steps.map((step, i) => (
                <li key={step}>
                  <span className="install-guide-num font-dot">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="install-guide-note">{guide.note}</p>
            {os === "android" && installPrompt && !installed && (
              <button
                type="button"
                className="install-guide-install font-dot"
                onClick={() => void runInstall()}
              >
                ここからインストールする
              </button>
            )}
            {installed && (
              <p className="install-guide-done font-dot">
                インストールできた！ホーム画面から開いてね
              </p>
            )}
            <button
              type="button"
              className="install-guide-back"
              onClick={() => setOs(null)}
            >
              機種を選び直す
            </button>
          </>
        )}

        <button
          type="button"
          className="install-guide-play font-dot"
          onClick={finish}
        >
          {guide ? "わかった、遊ぶ！" : "あとで、このまま遊ぶ"}
        </button>
      </div>
    </div>
  );
}
