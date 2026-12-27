// nda-chunk-recover-v2 (2026-12-28): バトル／降臨を押すと
// 「読み込みに失敗する」が前回修正 (v1) でも直らなかった対策。
//
// v1 が効かなかった経路:
// 1. 公開前に開いていた旧タブには v1 自体が入っていない。
//    そのタブの自動更新ガードは、読み込み失敗画面・バトル
//    読み込み中 (下部ナビもタイトルも無い) を「バトル中」と
//    誤判定して新版への読み直しを永久に止めていた。
//    → index / main 側ガードを直し (v7 / dataset 判定)、
//      さらに公開時に前世代 chunk を dist へ残して、旧タブの
//      import 先そのものが 404 にならないようにした
//      (scripts/build-pages.mjs の chunk archive)。
// 2. 先読み import("./battle") の失敗を握りつぶしていた。
//    失敗した dynamic import は module map に残り、同じタブでは
//    再試行してもネットワークへ行かず即失敗する。押した時に
//    初めて回復が走るため、失敗画面を見せる形になっていた。
//    → 先読みも withChunkRecovery 経由にし、失敗した時点で
//      (ナビのある画面のうちに) 最新 build へ読み直す。
// 3. version.json の取得が1回失敗すると回復を諦めていた。
//    → 数回リトライし、それでも取れずオンラインなら、
//      chunk 404 自体が「古い」証拠なので cache-busting で
//      読み直す。オフラインの時だけ読み直さない。
// 4. 回復回数の上限が build をまたいで残り、新しい公開でも
//    「もう3回やった」と諦めることがあった。
//    → 回数は build ごとに数え直す。
// 5. sessionStorage が使えない環境 (アプリ内ブラウザ等) では
//    戻り先も回数も消え、タイトルへ戻る／ループし得た。
//    → 戻り先と回数を URL パラメータにも載せる。

const ATTEMPT_KEY = "nda-chunk-recover-v2";
const RESUME_KEY = "nda-chunk-resume-v1";
const MAX_ATTEMPTS = 3;
const WINDOW_MS = 10 * 60 * 1000;

type Attempt = { count: number; at: number; label: string; build: string };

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
    const v = sessionStorage.getItem(RESUME_KEY);
    if (v) return v;
  } catch { /* fall through to URL */ }
  try {
    return new URLSearchParams(location.search).get("nda-resume");
  } catch {
    return null;
  }
}

export function clearChunkResume() {
  try {
    sessionStorage.removeItem(RESUME_KEY);
  } catch { /* ignore */ }
  try {
    const u = new URL(location.href);
    if (u.searchParams.has("nda-resume") || u.searchParams.has("nda-try")) {
      u.searchParams.delete("nda-resume");
      u.searchParams.delete("nda-try");
      history.replaceState(null, "", u.toString());
    }
  } catch { /* ignore */ }
}

export function currentBuild(): string | null {
  const w = (window as unknown as { __NDA_BUILD__?: string }).__NDA_BUILD__;
  if (w) return w;
  try {
    return document.querySelector('meta[name="nda-build"]')?.getAttribute("content") ?? null;
  } catch {
    return null;
  }
}

export function isChunkLoadError(e: unknown): boolean {
  const msg = String((e as { message?: unknown } | null)?.message ?? e ?? "");
  return /dynamically imported module|importing a module script failed|failed to load module script|error loading dynamically imported|loading chunk|chunk-[a-z0-9]+\.js|does not provide an export|mime type.*text\/html|failed to fetch.*\.js/i.test(msg);
}

let recovering = false;

async function fetchLatestBuild(): Promise<string | null> {
  for (let i = 0; i < 3; i++) {
    try {
      const ctrl = new AbortController();
      const timer = window.setTimeout(() => ctrl.abort(), 3000);
      const r = await fetch(`./version.json?t=${Date.now()}`, { cache: "no-store", signal: ctrl.signal });
      window.clearTimeout(timer);
      if (r.ok) {
        const v = (await r.json()) as { build?: string };
        if (v?.build) return v.build;
      }
    } catch { /* retry below */ }
    if (i < 2) await new Promise((res) => window.setTimeout(res, i === 0 ? 600 : 1500));
  }
  return null;
}

// 古い SW / Cache Storage が古い index や chunk を返し続ける
// 経路を断ってから読み直す (上限付きで待つ)。
async function clearStaleCaches(): Promise<void> {
  const jobs: Promise<unknown>[] = [];
  try {
    if ("serviceWorker" in navigator) {
      jobs.push(
        navigator.serviceWorker.getRegistrations()
          .then((rs) => Promise.all(rs.map((r) => r.unregister().catch(() => false))))
          .catch(() => {}),
      );
    }
  } catch { /* ignore */ }
  try {
    if (window.caches) {
      jobs.push(
        caches.keys()
          .then((ks) => Promise.all(ks.map((k) => caches.delete(k).catch(() => false))))
          .catch(() => {}),
      );
    }
  } catch { /* ignore */ }
  if (jobs.length) {
    await Promise.race([
      Promise.all(jobs),
      new Promise((res) => window.setTimeout(res, 1500)),
    ]);
  }
}

// 最新 build へ読み直せたら true (呼び出し側は遷移待ちで
// 永久 pending にして Suspense の「読み込み中…」を保つ)。
export async function recoverFromChunkFailure(label: string): Promise<boolean> {
  if (recovering || typeof window === "undefined") return false;
  const build = currentBuild();
  if (!build) return false; // Pages 以外 (Muse 内等) は従来表示
  recovering = true;
  const latest = (await fetchLatestBuild()) ?? build;
  // version.json が取れなくても、オンラインで chunk が読めない
  // のは古いタブ／切替直後が濃厚。読み直しが唯一の回復手段。
  // オフラインだけは読み直しても直らないので止める。
  if (latest === build && typeof navigator !== "undefined" && navigator.onLine === false) {
    recovering = false;
    return false;
  }
  const now = Date.now();
  const prev = readAttempt();
  // 回数は build ごとに数える。新しい公開は新しい試行。
  const fresh = prev && prev.label === label && prev.build === latest && now - prev.at < WINDOW_MS ? prev : null;
  let count = (fresh?.count ?? 0) + 1;
  // sessionStorage が使えない環境向けに URL の回数も見る。
  try {
    const urlTry = Number(new URLSearchParams(location.search).get("nda-try") ?? 0);
    if (Number.isFinite(urlTry) && urlTry >= count) count = urlTry + 1;
  } catch { /* ignore */ }
  if (count > MAX_ATTEMPTS) { recovering = false; return false; }
  try {
    sessionStorage.setItem(ATTEMPT_KEY, JSON.stringify({ count, at: now, label, build: latest } satisfies Attempt));
    if (currentIntent) sessionStorage.setItem(RESUME_KEY, currentIntent);
    else sessionStorage.removeItem(RESUME_KEY);
  } catch { /* URL fallback below */ }
  await clearStaleCaches();
  // 公開切替直後は CDN 側で chunk がまだ行き渡っていない
  // ことがあるため、少し置いてから読み直す。
  await new Promise((res) => window.setTimeout(res, 600));
  const u = new URL(location.href);
  u.searchParams.set("v", latest);
  u.searchParams.set("t", String(Date.now()));
  u.searchParams.set("nda-try", String(count));
  if (currentIntent) u.searchParams.set("nda-resume", currentIntent);
  else u.searchParams.delete("nda-resume");
  location.replace(u.toString());
  return true;
}

// 失敗画面のタップ用: 回数上限を消して、最新 build へ
// cache-busting で読み直す (素の location.reload() は
// max-age=600 の古い index を掴み直して同じ失敗を繰り返す)。
export async function reloadToLatest(intent?: string | null): Promise<void> {
  if (intent !== undefined) currentIntent = intent;
  try {
    sessionStorage.removeItem(ATTEMPT_KEY);
    sessionStorage.removeItem("nda-cache-guard-v6");
    sessionStorage.removeItem("nda-build-reload");
    sessionStorage.removeItem("nda-error-recover-v4");
    if (currentIntent) sessionStorage.setItem(RESUME_KEY, currentIntent);
  } catch { /* ignore */ }
  const build = currentBuild();
  const latest = (await fetchLatestBuild()) ?? build ?? "";
  await clearStaleCaches();
  const u = new URL(location.href);
  if (latest) u.searchParams.set("v", latest);
  u.searchParams.set("t", String(Date.now()));
  u.searchParams.delete("nda-try");
  if (currentIntent) u.searchParams.set("nda-resume", currentIntent);
  location.replace(u.toString());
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

// nda-306-videl-v1 (2026-12-28): chunk は取れたのに export が
// undefined だと React #306 (element type invalid) になり、
// 読み込み失敗として回復も走らなかった。lazy の default を
// 渡す前に実在を検証し、無ければ chunk 読み込み失敗として
// 自動回復 (最新 build へ読み直し) に回す。
export function viewModule(
  label: string,
  load: Promise<Record<string, unknown>>,
  name: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<{ default: any }> {
  return withChunkRecovery(
    label,
    load.then((m) => {
      const v = m?.[name];
      if (v == null || (typeof v !== "function" && typeof v !== "object")) {
        throw new Error(`chunk ${label} does not provide an export named ${name}`);
      }
      return { default: v };
    }),
  );
}
