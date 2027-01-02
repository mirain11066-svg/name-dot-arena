// Standalone (GitHub Pages) replacement for client/src/api.ts,
// swapped in by the export script. Same typed surface:
//   - config.js apiBase set  -> POST {action, args} to the
//     free server's /actions (save + online versus live there)
//   - apiBase empty          -> browser-local backend
//     (localStorage save, single-player; see local-backend.ts)

import type { Actions } from "../../server/src/actions";
import { ndaConfig } from "./nda-config";
import { stripCardTextFields } from "../../server/src/card-core";
import { clearRentalDeckOverlay, isRentalId, loadRentalDeckOverlay, saveRentalDeckOverlay } from "./rental-cards"; // nda-rental-200-v1
import { getRankingOptIn } from "./ranking-optin"; // nda-surume-server-v1
import { waitForNetConsent } from "./net-consent"; // nda-net-consent-v1

type Api = {
  [K in keyof Actions]: Actions[K] extends {
    handler: (ctx: never, args: infer A) => Promise<infer R>;
  }
    ? (args: A) => Promise<R>
    : (args?: Record<string, never>) => Promise<unknown>;
};

const { apiBase, apiToken } = ndaConfig();

// Personal data is per device (2026-12-16): collection,
// decks, profile, energy, name, avatar, rank and CP live in
// a save keyed by this device id on the server (standalone
// Bun server and Cloudflare Worker alike). Only canonical
// original-card data, the art box, online matches and score
// rankings are shared. Same localStorage key as the Muse
// client's api.ts so one browser keeps one save.
function deviceId(): string {
  try {
    // nda-debug-full-reset-v1: 個人データ用IDとランキング用キーを分ける。
    // 旧 nda-device-id-v1 はスコアアタックの playerKey としてだけ残し、
    // 個人セーブは nda-personal-device-id-v1 で引く。既存端末は初回だけ
    // 旧IDを個人IDへ引き継ぐので、今のセーブはそのまま使える。完全初期化
    // では個人IDだけ消え、ランキングスコアとの連携は残る。
    const key = "nda-personal-device-id-v1";
    let id = window.localStorage.getItem(key);
    if (!id) {
      id =
        window.localStorage.getItem("nda-device-id-v1") ??
        `dev-${crypto.randomUUID()}`;
      window.localStorage.setItem(key, id);
    }
    return id;
  } catch {
    return "dev-unknown";
  }
}

async function callRemote(action: string, args: unknown): Promise<unknown> {
  // nda-api-timeout-v1: 電波の悪い場所で通信が止まっても画面が
  // 無限に固まらないよう打ち切る。生成系だけ長めに待つ。
  // nda-gen-stuck-v2: 生成系も無限に待たない。絵生成100秒、
  // カード生成45秒、その他30秒で打ち切って再試行へ回す。
  // nda-orica-art-reliable-v1: 最終段はサーバー側の待ちを70秒以内に
  // 収めたので90秒、cloudflare段は60秒。成功しかけを捨てない。
  const artStage = action === "generateCardArt" ? (args as { stage?: string } | undefined)?.stage : undefined;
  const timeoutMs = action === "generateCardArt" ? (artStage === "last" ? 90_000 : artStage === "cloudflare" ? 60_000 : artStage === "box" ? 30_000 : 100_000)
    : action === "generateCard" ? 45_000 : 30_000;
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), timeoutMs);
  let res: Response;
  let data: { ok: true; result: unknown } | { ok: false; error?: string } | null;
  try {
    res = await fetch(`${apiBase}/actions`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(apiToken ? { "x-nda-token": apiToken } : {}),
        "x-nda-device": deviceId(),
      },
      body: JSON.stringify({ action, args: args ?? {} }),
      signal: ctrl.signal,
    });
    data = (await res.json().catch(() => null)) as typeof data;
  } catch (e) {
    if (e instanceof DOMException && e.name === "AbortError") {
      throw new Error("サーバーへの接続がタイムアウトしました。電波の良い場所でもう一度お試しください");
    }
    throw new Error("サーバーに接続できませんでした。通信環境を確認してください");
  } finally {
    window.clearTimeout(timer);
  }
  if (!res.ok || !data || data.ok !== true) {
    throw new Error(
      (data && data.ok === false && data.error) ||
        `サーバーに接続できませんでした (${res.status})`,
    );
  }
  return stripCardTextDeep(data.result);
}

// nda-internal-text-strip-v1: サーバー応答・ローカル応答の
// どこにカードが入っていても、内部マーカー・コメント断片を
// 画面へ渡す前に落とす（所持旧カード・オンライン相手含む）。
function stripCardTextDeep(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(stripCardTextDeep);
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const [k, val] of Object.entries(o)) out[k] = stripCardTextDeep(val);
    return "skill1Name" in out || "skill1Desc" in out || "abilityDesc" in out
      ? stripCardTextFields(out)
      : out;
  }
  return v;
}

export const api = new Proxy(
  {},
  {
    get(_target, prop) {
      if (typeof prop !== "string") return undefined;
      return async (args?: unknown) => {
        // nda-tutorial-v3: レンタルカードは負ID。敵生成・戦績には
        // 所持カード（正ID）だけを渡す。
        if (
          (prop === "createEnemy" || prop === "recordBattle") &&
          args && typeof args === "object" && "cardIds" in args
        ) {
          const a = args as { cardIds: number[] };
          args = { ...a, cardIds: a.cardIds.filter((id) => id > 0) };
        }
        // nda-rental-200-v1: レンタル（負ID）はサーバーへ送らない。
        // デッキ保存時は所持分だけ送り、レンタル枠は端末内に残して
        // 一覧取得時に合流させる（所持・唯一所有・トレード対象外）。
        // nda-surume-server-v1: ランキング任意登録。同意ONの時だけ
        // 名前・スコア・デッキをサーバーへ登録する（OFFでも報酬は出る）。
        if (prop === "submitScoreAttack" && args && typeof args === "object") {
          args = { ...(args as Record<string, unknown>), rankingOptIn: getRankingOptIn() };
        }
        let rentalDeckIds: number[] | null = null;
        if (prop === "saveDeck" && args && typeof args === "object" && "cardIds" in args) {
          const a = args as { cardIds: number[] };
          rentalDeckIds = [...a.cardIds].slice(0, 3);
          const rentalCount = rentalDeckIds.filter((id) => isRentalId(id)).length;
          args = { ...a, cardIds: a.cardIds.filter((id) => id > 0).slice(0, 3 - rentalCount) };
        }
        // nda-net-consent-v1: 外部通信の同意が未選択の間は
        // サーバーへ一切送らず、開始前の選択が済むまで待つ。
        // 拒否（no）の場合は端末内バックエンドで遊ぶ形にし、
        // オンライン系は分かりやすい文言で止める。
        const consent = await waitForNetConsent();
        const useRemote = !!apiBase && consent === "yes";
        if (!useRemote && /^(online|trade|listFriends|searchFriend|requestFriend|respondFriend|sendFriendGift|claimFriendGifts|challengeFriend|pollFriendChallenge|respondFriendChallenge)/.test(prop)) {
          throw new Error("通信OFFだよ。設定で外部通信をONにするとオンライン機能が使えるよ");
        }
        const result = useRemote
          ? await callRemote(prop, stripCardTextDeep(args))
          : await (async () => {
              // nda-iframe-boot-v2: ローカルバックエンドは全カード定義
              // 約17MBを含む。apiBase有り(通常公開)では一切読まず、
              // 起動をiframe/iPhoneでも止めない。空の時だけ後読み。
              const { localActions } = await import("./local-backend");
              const fn = localActions[prop];
              if (!fn) throw new Error("通信OFFだよ。設定で外部通信をONにするとこの機能が使えるよ"); // nda-net-consent-v1
              return stripCardTextDeep(await fn(stripCardTextDeep(args ?? {})));
            })();
        if (prop === "saveDeck" && rentalDeckIds && result && typeof result === "object" && "id" in result) {
          saveRentalDeckOverlay((result as { id: number }).id, rentalDeckIds);
        }
        if (prop === "deleteDeck" && args && typeof args === "object" && "id" in args) {
          clearRentalDeckOverlay((args as { id: number }).id);
        }
        if (prop === "listDecks" && result && typeof result === "object" && "decks" in result) {
          const overlay = loadRentalDeckOverlay();
          const r = result as { decks: { id: number; cardIds: number[] }[] };
          for (const d of r.decks) {
            const order = overlay[String(d.id)] ?? [];
            if (order.length) {
              const owned = new Set(d.cardIds);
              const merged = order.filter((id) => isRentalId(id) || owned.has(id));
              d.cardIds = [...merged, ...d.cardIds.filter((id) => !merged.includes(id))].slice(0, 3);
            }
          }
        }
        return result;
      };
    },
  },
) as Api;

export type ApiRequest<TActions, TName extends keyof TActions> =
  TActions[TName] extends { handler: (ctx: never, args: infer A) => unknown }
    ? A
    : Record<string, never>;

export type ApiResponse<TApi, TName extends keyof TApi> =
  TApi[TName] extends (...args: never[]) => Promise<infer R> ? R : never;
