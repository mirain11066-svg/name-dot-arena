// nda-chunk-recover-v1 (2026-12-28): バトル／降臨を押すと
// 「読み込みに失敗する」対策。
//
// BattleView 等は lazy chunk (chunk-<hash>.js) の後読み。
// 公開 (GitHub Pages) のたびに chunk 名が変わり旧 chunk は
// 消えるため、公開前に開いていたタブ／古い index を
// キャッシュしたタブがバトル・降臨 (どちらも BattleView) を
// 押すと、消えた旧 chunk を取りに行って import が失敗し、
// 全画面の読み込み失敗になっていた (live でも新 main が
// 参照する chunk が一部 404 の切替直後を実測)。
//
// 対策: lazy 読み込みが失敗したら失敗画面にせず、
// version.json で最新 build を確かめて cache-busting 付きで
// 1回読み直し、押していた入口 (バトル／降臨／ストーリー) へ
// 戻す。読み直しは同じ入口で最大3回／10分までで、
// 成功したら回数を消すのでループしない。オフライン等で
// version.json が取れない時は読み直さず、従来の失敗表示に
// 任せる (無駄なリロードで状態を飛ばさない)。

const ATTEMPT_KEY = "nda-chunk-recover-v1";
const RESUME_KEY = "nda-chunk-resume-v1";
const MAX_ATTEMPTS = 3;
const WINDOW_MS = 10 * 60 * 1000;

type Attempt = { count: number; at: number; label: string };

function readAttempt(): Attempt | null {
  try {
    const v = JSON.parse(sessionStorage.getItem(ATTEMPT_KEY) ?? "null") as Attempt | null;
    return v && typeof v.count === "number" ? v : null;
  } catch {
    return null;
  }
}

// 今どの入口にいるか (App が tab 変化で更新する)。
// 読み込み失敗の瞬間に「どこへ戻すか」を決めるためだけに使う。
let currentIntent: string | null = null;
export function setChunkIntent(intent: string | null) {
  currentIntent = intent;
}

export function peekChunkResume(): string | null {
  try {
    return sessionStorage.getItem(RESUME_KEY);
  } catch {
    return null;
  }
}

export function clearChunkResume() {
  try {
    sessionStorage.removeItem(RESUME_KEY);
  } catch { /* ignore */ }
}

export function isChunkLoadError(e: unknown): boolean {
  const msg = String((e as { message?: unknown } | null)?.message ?? e ?? "");
  return /dynamically imported module|importing a module script failed|failed to load module script|loading chunk|chunk-[a-z0-9]+\.js/i.test(msg);
}

let recovering = false;

// 最新 build へ読み直せたら true (呼び出し側は遷移待ちで
// 永久 pending にして Suspense の「読み込み中…」を保つ)。
export async function recoverFromChunkFailure(label: string): Promise<boolean> {
  if (recovering || typeof window === "undefined") return false;
  const build = (window as unknown as { __NDA_BUILD__?: string }).__NDA_BUILD__;
  if (!build) return false; // Pages 以外 (Muse 内等) は従来表示
  const now = Date.now();
  const prev = readAttempt();
  const fresh = prev && prev.label === label && now - prev.at < WINDOW_MS ? prev : null;
  const count = (fresh?.count ?? 0) + 1;
  if (count > MAX_ATTEMPTS) return false;
  recovering = true;
  let latest = build;
  try {
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 3000);
    const r = await fetch(`./version.json?t=${now}`, { cache: "no-store", signal: ctrl.signal });
    window.clearTimeout(timer);
    if (!r.ok) { recovering = false; return false; }
    const v = (await r.json()) as { build?: string };
    if (v?.build) latest = v.build;
  } catch {
    recovering = false;
    return false; // オフライン等: 読み直しても直らない
  }
  try {
    sessionStorage.setItem(ATTEMPT_KEY, JSON.stringify({ count, at: now, label } satisfies Attempt));
    if (currentIntent) sessionStorage.setItem(RESUME_KEY, currentIntent);
    else sessionStorage.removeItem(RESUME_KEY);
  } catch { /* ignore */ }
  // 公開切替直後は CDN 側で chunk がまだ行き渡っていない
  // ことがあるため、少し置いてから読み直す。
  await new Promise((res) => window.setTimeout(res, 600));
  const u = new URL(location.href);
  u.searchParams.set("v", latest);
  u.searchParams.set("t", String(Date.now()));
  location.replace(u.toString());
  return true;
}

// lazy loader を包む。失敗したら自動回復を試み、回復する
// 間は pending のまま (失敗画面を出さない)。回復できない
// 時だけ元のエラーを投げて従来の失敗表示へ。
export function withChunkRecovery<T>(label: string, load: Promise<T>): Promise<T> {
  return load.then(
    (m) => {
      const prev = readAttempt();
      if (prev?.label === label) {
        try { sessionStorage.removeItem(ATTEMPT_KEY); } catch { /* ignore */ }
      }
      return m;
    },
    async (e: unknown) => {
      if (await recoverFromChunkFailure(label)) {
        return new Promise<T>(() => { /* 読み直し遷移待ち */ });
      }
      throw e;
    },
  );
}
