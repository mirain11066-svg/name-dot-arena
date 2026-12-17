// nda-pwa-v2 (2026-12-18): タイトル画面が出ず何も表示されない
// 事故の修正。旧SWは index / main.js / main.css までキャッシュし、
// fetch失敗時は全リクエストに index を返していたため、古い
// index と新しい資産の組み合わせや HTML を JS として読む形で
// 白画面になりえた。SWはアプリ化(standalone)のためだけに残し、
// ゲーム本体は一切キャッシュしない。旧キャッシュは全削除。
const CACHE = "nda-pwa-v2";
self.addEventListener("install", (e) => {
  e.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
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
