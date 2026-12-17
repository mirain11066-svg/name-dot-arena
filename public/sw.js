// nda-pwa-v3 (2026-12-18): 背景グラデーションだけで何も出ない
// 事故の脱出路。真因は、旧index（自己回復ガード入りより前）に
// 掴まった画面は新しいガード自体を持たず、旧SWのキャッシュ/
// フォールバックで本体JSが読めないまま無表示で固まること。
// v2はキャッシュを消すだけで開いている画面を読み直させなかった
// ため、固まった画面はそのまま残った。v3は activate 時に
// 全キャッシュ削除＋全ウィンドウをキャッシュ回避URLへ強制
// 再読み込みする（activateは新SW適用時の1回だけなので
// ループしない）。SWはアプリ化(standalone)のためだけに残し、
// ゲーム本体は一切キャッシュしない。
const CACHE = "nda-pwa-v3";
self.addEventListener("install", (e) => {
  e.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: "window", includeUncontrolled: true }))
      .then((clients) =>
        Promise.all(
          clients.map((client) => {
            try {
              const u = new URL(client.url);
              if (u.origin !== self.location.origin) return null;
              u.searchParams.set("t", String(Date.now()));
              return client.navigate(u.toString()).catch(() => null);
            } catch {
              return null;
            }
          }),
        ),
      )
      .catch(() => {}),
  );
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  // アイコンと manifest だけキャッシュ可。それ以外(index /
  // main.js / main.css / config.js / version.json)は素通し。
  const cacheable =
    url.pathname.endsWith("/manifest.webmanifest") ||
    url.pathname.includes("/embedded-art/app-icon-");
  if (!cacheable) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request)),
  );
});
