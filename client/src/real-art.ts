// Real generated illustrations, awaited to completion.
//
// Player rule (2026-12-15, after a 仮イラスト slipped out):
// a summoned card is output ONLY after its real generated
// illustration has been completely generated AND loaded /
// decoded. There is no placeholder, no procedural sprite
// scene, and no locally painted stand-in anywhere in this
// file — if generation keeps failing, ensureIllustration
// throws and the summon screen stays on the magic circle
// with a retry button instead of ever showing a fake.
//
// Where the real picture comes from, by build:
//   - Inside Muse: the server's AI illustration
//     (api.generateCardArt → ctx.tool.generate_media),
//     stored under the card so the same name always shows
//     the same picture.
//   - GitHub Pages with a standalone server connected
//     (config.js apiBase): the same action on that server,
//     which generates the picture with the free Pollinations
//     image service and stores the bytes (see
//     generateAndStoreArt in server/src/actions.ts).
//   - GitHub Pages with no server (browser-local save):
//     the browser itself calls the same free Pollinations
//     image service (no key, CORS-open), waits for the
//     finished JPEG, and keeps the bytes in IndexedDB on
//     this device, keyed by card name. The anonymous tier
//     allows roughly one new image per 45 seconds per IP,
//     so a rate-limited answer is waited out (Retry-After)
//     and retried — the card simply takes longer to appear,
//     it never appears with a fake picture.
// Fixed characters and catalog items wear their built-in
// illustrations (FULL_CARD_ART / ITEM_ART, served from the
// art CDN on Pages); those are awaited until decoded too.

import { api } from "./api";
import type { Card } from "./game";
import { ndaConfig } from "./nda-config";
import { FULL_CARD_ART, ITEM_ART, type Appearance } from "./sprite";

// The hosted (GitHub Pages) build is recognised by its
// owner-committed config.js art host; inside Muse artBase
// is never set.
export function isHostedBuild(): boolean {
  return !!ndaConfig().artBase;
}

// True when this build has no server to generate art on:
// the Pages build saving in the browser. Only then does
// the browser generate the picture itself.
function browserGeneratesArt(): boolean {
  return isHostedBuild() && !ndaConfig().apiBase;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Waits until an illustration has fully loaded AND decoded,
// so a card is never output with a half-loaded picture.
// Resolves false when the picture cannot be loaded (or does
// not finish within two minutes).
export function preloadArt(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;
    const done = (ok: boolean) => {
      if (settled) return;
      settled = true;
      resolve(ok);
    };
    const timer = window.setTimeout(() => done(false), 120_000);
    img.onload = () => {
      window.clearTimeout(timer);
      if (typeof img.decode === "function") {
        img.decode().then(
          () => done(img.naturalWidth > 0),
          () => done(img.naturalWidth > 0),
        );
      } else {
        done(img.naturalWidth > 0);
      }
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      done(false);
    };
    img.src = src;
  });
}

async function loadWithRetry(src: string, attempts = 4): Promise<boolean> {
  for (let attempt = 0; attempt < attempts; attempt++) {
    if (await preloadArt(src)) return true;
    if (attempt < attempts - 1) await wait(900 * (attempt + 1));
  }
  return false;
}

// ---- Browser-side real generation (Pages, no server) ----

const ELEMENT_WORDS: Record<string, string> = {
  normal: "neutral",
  flame: "fire",
  fire: "fire",
  water: "water",
  wind: "wind",
  leaf: "forest and leaves",
  thunder: "lightning",
  light: "holy light",
  holy: "holy light",
  psycho: "psychic",
  dark: "darkness",
  metal: "steel and metal",
  lovely: "lovely pink",
  horror: "horror",
  brave: "brave hero",
  battle: "battle",
  faker: "trickster",
  creepy: "creepy",
  dragon: "dragon",
  earth: "earth and rock",
  ice: "ice",
};

const FORM_WORDS: Record<string, string> = {
  humanoid: "a humanoid character",
  slime: "a slime creature",
  dragon: "a dragon",
  beast: "a four-legged beast",
  bird: "a bird creature",
  serpent: "a great serpent",
  golem: "a stone golem",
  ghost: "a ghost",
  fish: "a fish creature",
  octopus: "an octopus creature",
  plant: "a plant creature",
  robot: "a robot",
  cat: "a cat creature",
  sushi_nigiri: "a nigiri-sushi character",
  sushi_maki: "a maki-sushi-roll character",
  shrimp: "a shrimp-sushi character",
};

function artPrompt(card: Card): string {
  const a = card.appearance as Appearance;
  if (card.classId === "item") {
    return [
      "Ultra-detailed pixel art (dot art) trading-card illustration, one single full-bleed vertical scene.",
      `The subject is a magical item called "${card.name}" (${card.epithet}), shown large and glowing in the center.`,
      "Read the meaning of that Japanese name and let the item's design express it.",
      "The background is a rich fantasy place that fits the item and fills the entire frame edge to edge.",
      "Exactly one item, appearing once only, fully opaque, no transparency, no empty margins, no text, no letters, no numbers, no logos, no watermark, no card frame, no border.",
      "High resolution, crisp detailed dot art, vibrant colors.",
    ].join(" ");
  }
  const form = FORM_WORDS[a.form ?? "humanoid"] ?? "a humanoid character";
  const element = ELEMENT_WORDS[card.elementId] ?? card.elementId;
  return [
    "Ultra-detailed pixel art (dot art) trading-card illustration, one single full-bleed vertical scene.",
    `The character is ${form}, the one and only being summoned by the Japanese name "${card.name}" (title: ${card.epithet}), with ${element} power.`,
    "Read the meaning, sound and mood of that name and let the character's design express it.",
    "The character stands in a rich place that fits the character, and the background fills the entire frame edge to edge.",
    `Body and costume colors: main ${a.primary}, secondary ${a.secondary}, accent ${a.accent}, hair or mane ${a.hair}, skin or body highlight ${a.skin}.`,
    "Draw exactly one character, appearing once only: no mirrored copies, no tiled or repeated patterns, no stacked panels, no split screens, no black divider lines, and no reflection of the character above or below.",
    "The picture is fully opaque — no transparency, no empty margins, no text, no letters, no numbers, no logos, no watermark, no card frame, no border.",
    "High resolution, crisp detailed dot art, vibrant colors.",
  ].join(" ");
}

function seedForName(name: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < name.length; i++) {
    h ^= name.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) % 1_000_000;
}

// One generation attempt against the free image service.
// Returns the finished picture as a data URL, or throws
// with the seconds to wait before retrying when the
// service rate-limits (its anonymous tier is about one new
// image per 45 seconds per IP; already-generated pictures
// still load from its cache).
class ArtWaitError extends Error {
  constructor(public waitSeconds: number) {
    super(`illustration service busy, retry in ${waitSeconds}s`);
  }
}

async function generateOnce(card: Card): Promise<string> {
  const prompt = encodeURIComponent(artPrompt(card));
  const url =
    `https://image.pollinations.ai/prompt/${prompt}` +
    `?width=640&height=896&seed=${seedForName(card.name)}&nologo=true`;
  const res = await fetch(url);
  if (res.status === 429 || res.status === 402) {
    const retryAfter = Number(res.headers.get("retry-after"));
    throw new ArtWaitError(
      Number.isFinite(retryAfter) && retryAfter > 0
        ? Math.min(90, Math.ceil(retryAfter) + 2)
        : 47,
    );
  }
  if (!res.ok) throw new ArtWaitError(10);
  const blob = await res.blob();
  if (!blob.type.startsWith("image/") || blob.size < 8_000) {
    throw new ArtWaitError(10);
  }
  // Re-encode through a canvas: crops the service's small
  // bottom-right signature strip and normalises the picture
  // to a compact JPEG the device can keep.
  const bitmap = await createImageBitmap(blob);
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 896;
  const g = canvas.getContext("2d");
  if (!g) throw new ArtWaitError(5);
  const cropH = Math.floor(bitmap.height * 0.93);
  g.drawImage(bitmap, 0, 0, bitmap.width, cropH, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const dataUrl = canvas.toDataURL("image/jpeg", 0.86);
  if (!(await preloadArt(dataUrl))) throw new ArtWaitError(5);
  return dataUrl;
}

// Generates until the real picture is complete. Rate-limit
// waits are honoured in full; other failures back off.
// Gives up only after many attempts so the summon screen
// can offer a manual retry instead of waiting forever on
// a dead service — still never showing a fake picture.
async function generateRealArt(card: Card): Promise<string> {
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 12; attempt++) {
    try {
      return await generateOnce(card);
    } catch (e) {
      lastError = e;
      const waitSeconds = e instanceof ArtWaitError ? e.waitSeconds : 8;
      if (attempt < 11) await wait(waitSeconds * 1000);
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("イラスト生成に失敗しました");
}

// ---- Keeping browser-generated pictures on this device ----
// IndexedDB, keyed by card name: the same name always shows
// the same generated picture, across reloads, without
// bloating the localStorage save.

const IDB_NAME = "nda-real-art-v1";
const IDB_STORE = "art";

function openArtDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function loadStoredArt(name: string): Promise<string | null> {
  const db = await openArtDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const req = db.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE).get(name);
      req.onsuccess = () =>
        resolve(typeof req.result === "string" ? req.result : null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function loadAllStoredArt(): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  const db = await openArtDb();
  if (!db) return out;
  return new Promise((resolve) => {
    try {
      const store = db.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE);
      const keysReq = store.getAllKeys();
      const valsReq = store.getAll();
      let keys: IDBValidKey[] | null = null;
      let vals: unknown[] | null = null;
      const finish = () => {
        if (!keys || !vals) return;
        keys.forEach((key, i) => {
          const value = vals?.[i];
          if (typeof key === "string" && typeof value === "string") {
            out.set(key, value);
          }
        });
        resolve(out);
      };
      keysReq.onsuccess = () => {
        keys = keysReq.result;
        finish();
      };
      valsReq.onsuccess = () => {
        vals = valsReq.result;
        finish();
      };
      keysReq.onerror = () => resolve(out);
      valsReq.onerror = () => resolve(out);
    } catch {
      resolve(out);
    }
  });
}

async function storeArt(name: string, dataUrl: string): Promise<void> {
  const db = await openArtDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(dataUrl, name);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
  // Let the app root hydrate this card everywhere at once.
  window.dispatchEvent(
    new CustomEvent("nda-art-ready", { detail: { name, artUrl: dataUrl } }),
  );
}

// ---- The gate every reveal passes through ----

// Resolves with a card whose real illustration is complete
// and decoded, ready to output. Throws when generation
// cannot complete after repeated attempts; callers keep
// the card hidden and offer a retry. There is deliberately
// no fallback picture of any kind.
export async function ensureIllustration(card: Card): Promise<Card> {
  // Catalog item art / fixed-character art: built-in real
  // illustrations, awaited until decoded (retried, since
  // the hosted build loads them from a CDN).
  if (card.classId === "item") {
    const builtIn = ITEM_ART[card.name]?.src;
    if (builtIn && (await loadWithRetry(builtIn))) return card;
  } else {
    const species = (card.appearance as Appearance).species ?? "";
    const builtIn = species ? FULL_CARD_ART[species]?.src : undefined;
    if (builtIn && (await loadWithRetry(builtIn))) return card;
    if (builtIn) {
      // The built-in picture exists but will not load right
      // now: keep waiting on it rather than generating a
      // different face for a fixed character.
      for (let attempt = 0; attempt < 8; attempt++) {
        await wait(3000);
        if (await preloadArt(builtIn)) return card;
      }
      throw new Error("イラストを読み込めませんでした");
    }
  }

  // A stored generated picture from an earlier summon.
  if (card.artUrl && (await loadWithRetry(card.artUrl))) return card;

  if (browserGeneratesArt()) {
    const stored = await loadStoredArt(card.name);
    if (stored && (await preloadArt(stored))) {
      return { ...card, artUrl: stored };
    }
    const dataUrl = await generateRealArt(card);
    await storeArt(card.name, dataUrl);
    return { ...card, artUrl: dataUrl };
  }

  // Server generation (Muse, or the standalone server):
  // ask, wait for the finished picture, and only then
  // output the card. Repeated attempts with backoff; the
  // server stores the picture under the card, so a retry
  // after a lost response returns the same picture.
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 8; attempt++) {
    try {
      const data = await api.generateCardArt({ id: card.id });
      if (data.artUrl && (await loadWithRetry(data.artUrl))) {
        return { ...card, artUrl: data.artUrl };
      }
      lastError = new Error("イラスト生成に失敗しました");
    } catch (e) {
      lastError = e;
    }
    if (attempt < 7) await wait(2500 * (attempt + 1));
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("イラスト生成に失敗しました");
}
