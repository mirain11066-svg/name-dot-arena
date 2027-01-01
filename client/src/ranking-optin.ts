// nda-surume-server-v1: 降臨ランキングは任意登録。
// ONの時だけプレイヤー名・スコア・デッキ（カード名3枚）を
// サーバーへ送って公開する。初期値はOFF（未同意では送らない）。
const KEY = "nda-ranking-optin-v1";

export function getRankingOptIn(): boolean {
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function setRankingOptIn(on: boolean): boolean {
  try {
    window.localStorage.setItem(KEY, on ? "1" : "0");
  } catch {
    /* storage unavailable: this session only */
  }
  return on;
}

// 埋め込み（iframe）等で端末保存が使えない環境の検知。
// 使えないと再読み込みでセーブが続かない場合がある。
export function storageAvailable(): boolean {
  try {
    const probe = "nda-storage-probe-v1";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

export function isEmbedded(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}
