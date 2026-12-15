// Standalone (GitHub Pages) replacement for client/src/api.ts,
// swapped in by the export script. Same typed surface:
//   - config.js apiBase set  -> POST {action, args} to the
//     free server's /actions (save + online versus live there)
//   - apiBase empty          -> browser-local backend
//     (localStorage save, single-player; see local-backend.ts)

import type { Actions } from "../../server/src/actions";
import { ndaConfig } from "./nda-config";
import { localActions } from "./local-backend";

type Api = {
  [K in keyof Actions]: Actions[K] extends {
    handler: (ctx: never, args: infer A) => Promise<infer R>;
  }
    ? (args: A) => Promise<R>
    : (args?: Record<string, never>) => Promise<unknown>;
};

const { apiBase, apiToken } = ndaConfig();

async function callRemote(action: string, args: unknown): Promise<unknown> {
  const res = await fetch(`${apiBase}/actions`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(apiToken ? { "x-nda-token": apiToken } : {}),
    },
    body: JSON.stringify({ action, args: args ?? {} }),
  });
  const data = (await res.json().catch(() => null)) as
    | { ok: true; result: unknown }
    | { ok: false; error?: string }
    | null;
  if (!res.ok || !data || data.ok !== true) {
    throw new Error(
      (data && data.ok === false && data.error) ||
        `サーバーに接続できませんでした (${res.status})`,
    );
  }
  return data.result;
}

export const api = new Proxy(
  {},
  {
    get(_target, prop) {
      if (typeof prop !== "string") return undefined;
      return async (args?: unknown) => {
        if (apiBase) return callRemote(prop, args);
        const fn = localActions[prop];
        if (!fn) throw new Error(`未対応の操作です: ${prop}`);
        return fn(args ?? {});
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
