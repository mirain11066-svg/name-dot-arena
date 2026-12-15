// Stand-in for @hatch/space-sdk/client in the standalone
// (GitHub Pages) build. Inside Muse the real SDK provides the
// shared query client, the safe-area scrim and presence; on
// the open web a plain QueryClient is enough, there is no host
// shell to scrim over, and there is no presence list.

import { QueryClient } from "@tanstack/react-query";

export const spaceQueryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1 } },
});

export function SafeAreaTopScrim(_props: { backgroundColor?: string }): null {
  return null;
}

export function useSpaceViewer(): null {
  return null;
}

export type ApiRequest<TActions, TName extends keyof TActions> =
  TActions[TName] extends { handler: (ctx: never, args: infer A) => unknown }
    ? A
    : Record<string, never>;

export type ApiResponse<TApi, TName extends keyof TApi> =
  TApi[TName] extends (...args: never[]) => Promise<infer R> ? R : never;
