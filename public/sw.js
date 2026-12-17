// nda-pwa-v1: ホーム画面に追加してアプリ化（standalone）するための
// Service Worker。更新が止まらないよう常にネットワーク優先で、
// キャッシュはオフライン時のフォールバックだけに使う。
const CACHE = "nda-pwa-v1";
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      c.addAll(["./", "./manifest.webmanifest", "./embedded-art/app-icon-192.png", "./embedded-art/app-icon-512.png"]).catch(() => {}),
    ).then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  // version.json は自動更新判定用。絶対にキャッシュしない。
  if (url.pathname.endsWith("/version.json")) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request).then((hit) => hit || caches.match("./"))),
  );
});
