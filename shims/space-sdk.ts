// Stand-in for @hatch/space-sdk when the game runs outside
// Muse (GitHub Pages client build / standalone free server).
// Only the surface this game actually uses is provided:
// defineAction is an identity wrapper (the standalone server
// dispatches to handler directly), z is plain zod, and Ctx is
// the shape server-standalone/main.ts constructs.

import { z } from "zod";

export { z };

export interface Ctx {
  db<T = unknown>(): any;
  blobs: {
    put(key: string, bytes: Uint8Array, opts?: { contentType?: string }): Promise<void>;
    getUrl(key: string): Promise<string>;
  };
  inference: {
    complete(prompt: string, opts: { schema: unknown; timeout_secs?: number }): Promise<never>;
  };
  tool: {
    generate_media(prompt: string, opts?: unknown): Promise<never>;
  };
  executePrivileged(contract: unknown, args: unknown): Promise<never>;
  invalidateQueries(): void;
  spaceDir: string;
}

export interface ActionDef {
  description?: string;
  request: { parse(value: unknown): unknown };
  response?: unknown;
  privileged?: unknown[];
  handler(ctx: Ctx, args: any): Promise<unknown>;
}

export function defineAction(def: ActionDef): ActionDef {
  return def;
}

export type ActionsModule = Record<string, ActionDef>;

export function definePrivilegedContracts<T>(contracts: T): T {
  return contracts;
}

export function definePrivilegedHandlers<T>(_contracts: unknown, handlers: T): T {
  return handlers;
}
