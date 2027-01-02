// nda-net-consent-v1: 情報収集条件の厳密読み対策。
// ゲーム開始前に外部通信の目的・内容を明示し、許可／拒否を
// 任意選択してもらう。未選択の間は収集目的の外部通信
// （ゲーム用サーバー・イラスト生成サービス）を一切始めず、
// api 呼び出しは選択が済むまで待つ。拒否した場合は端末内
// バックエンド（local-backend）で遊ぶ形になり、オンライン
// 対戦・トレード・フレンド・世界唯一所有のように通信その
// ものが要る機能だけ使えない。オリカ絵は端末内生成
// (offline-art.ts) で作る。設定から
// いつでも切り替えられる（切替時は再読み込み）。
const KEY = "nda-net-consent-v1";

export type NetConsent = "yes" | "no";

// 端末保存が使えない環境（埋め込み等）ではこのセッション
// だけ保持する。再読み込みでまた聞く形になる。
let sessionValue: NetConsent | null = null;
const waiters = new Set<(v: NetConsent) => void>();

export function getNetConsent(): NetConsent | null {
  if (sessionValue) return sessionValue;
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "yes" || v === "no" ? v : null;
  } catch {
    return null;
  }
}

export function setNetConsent(v: NetConsent): NetConsent {
  sessionValue = v;
  try {
    window.localStorage.setItem(KEY, v);
  } catch {
    /* storage unavailable: this session only */
  }
  for (const resolve of waiters) resolve(v);
  waiters.clear();
  try {
    window.dispatchEvent(new CustomEvent("nda-net-consent", { detail: v }));
  } catch {
    /* ignore */
  }
  return v;
}

// 未選択なら選択が済むまで待つ。同意画面が必ず出るので、
// ここで待ち続けるのは選択前だけ。
export function waitForNetConsent(): Promise<NetConsent> {
  const current = getNetConsent();
  if (current) return Promise.resolve(current);
  return new Promise((resolve) => waiters.add(resolve));
}

export function netAllowed(): boolean {
  return getNetConsent() === "yes";
}
