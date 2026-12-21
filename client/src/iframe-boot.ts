// nda-iframe-boot-v3: cross-origin / sandboxed iframe では
// localStorage・sessionStorage へのアクセス自体が例外を投げる
// 環境がある（直接開くと起動、iframeだと起動画面のまま）。
// App本体より先に読み込み、使えない場合はメモリ内Storageへ
// 差し替えて起動を止めない。保存はその表示中だけになる。
function memoryStorage(): Storage {
  const m = new Map<string, string>();
  return {
    get length() { return m.size; },
    clear: () => m.clear(),
    getItem: (k: string) => (m.has(k) ? m.get(k)! : null),
    key: (i: number) => [...m.keys()][i] ?? null,
    removeItem: (k: string) => { m.delete(k); },
    setItem: (k: string, v: string) => { m.set(k, String(v)); },
  } as Storage;
}
for (const name of ["localStorage", "sessionStorage"] as const) {
  try {
    const s = window[name];
    const probe = "__nda_probe__";
    s.setItem(probe, "1"); s.removeItem(probe);
  } catch {
    try { Object.defineProperty(window, name, { value: memoryStorage(), configurable: true }); } catch { /* ignore */ }
  }
}
try {
  if (window.self !== window.top) document.documentElement.classList.add("nda-iframed");
} catch { document.documentElement.classList.add("nda-iframed"); }
