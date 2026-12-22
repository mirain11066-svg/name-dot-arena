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

// nda-fresh-isolated-v1: ?fresh=1 は完全初見。localStorageを
// 別名前空間にし、端末IDも新規になるのでサーバー側も新規。
// 通常データは一切消さない・触らない。
try {
  if (new URLSearchParams(location.search).has("fresh")) {
    const real = window.localStorage;
    const prefix = "nda-fresh1:";
    const wrapped: Storage = {
      get length() { let n=0; for(let i=0;i<real.length;i++){const k=real.key(i); if(k&&k.startsWith(prefix))n++;} return n; },
      clear: () => { const ks:string[]=[]; for(let i=0;i<real.length;i++){const k=real.key(i); if(k&&k.startsWith(prefix))ks.push(k);} ks.forEach(k=>real.removeItem(k)); },
      getItem: (k) => real.getItem(prefix+k),
      key: (i) => { const ks:string[]=[]; for(let j=0;j<real.length;j++){const k=real.key(j); if(k&&k.startsWith(prefix))ks.push(k.slice(prefix.length));} return ks[i] ?? null; },
      removeItem: (k) => real.removeItem(prefix+k),
      setItem: (k,v) => real.setItem(prefix+k,String(v)),
    } as Storage;
    Object.defineProperty(window,"localStorage",{value:wrapped,configurable:true});
    document.documentElement.classList.add("nda-fresh");
  }
} catch {}
