// nda-pwa-kill-v4 (2026-12-18): Service Worker完全無効化。
// 背景だけ表示され固まる不具合がSW v3でも直らなかったため、
// SW自体を廃止する。このファイルは「自殺用SW」: 旧SWの更新として
// 取り込まれた瞬間に全キャッシュ削除＋自分を登録解除し、
// 開いている画面をキャッシュ回避URLへ強制再読み込みする。
// アプリ化(standalone)は manifest + apple-mobile-web-app-capable
// だけで成立するので、SWが無くてもホーム画面アプリ表示は維持。
// main.tsx 側も新規登録をやめ、既存登録を解除する。
self.addEventListener("install", (e) => {
  e.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      } catch {}
      try {
        await self.registration.unregister();
      } catch {}
      try {
        const clients = await self.clients.matchAll({
          type: "window",
          includeUncontrolled: true,
        });
        await Promise.all(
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
        );
      } catch {}
    })(),
  );
});
// fetchハンドラは持たない（一切介入しない）。
