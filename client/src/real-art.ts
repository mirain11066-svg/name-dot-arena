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
// Original cards first take a matching unused illustration
// from the pre-made original art box (server/src/art-box.ts,
// claimed per name and never reused); only names the box
// cannot cover are generated below.
//
// Dot-art guarantee (2026-12-15, 「生成される画像がいつもの
// ドットじゃない」): the free service's anonymous model is
// Sana, which ignores "pixel art" in the prompt and returns
// a painterly / photo-like picture (verified by generating
// with the exact production prompt — model=flux is ignored,
// the EXIF still says sana). Prompt wording alone therefore
// cannot make it dot art, so every picture that comes from
// that service is finished on a canvas here: frame border
// and signature strip cropped away, downscaled to a
// 160-dot grid, colours posterised and saturated, then
// upscaled with nearest-neighbour so each dot is a crisp
// square — the same ultra-detailed dot look as the fixed
// cards, whatever the model drew. Muse's own generation
// already returns real dot art and is never re-processed.

import { api } from "./api";
import type { Card } from "./game";
import { artFallbackUrl, ndaConfig } from "./nda-config";
import { FULL_CARD_ART, ITEM_ART, type Appearance } from "./sprite";
import { netAllowed } from "./net-consent"; // nda-net-consent-v1
import { generateOfflineArt } from "./offline-art"; // nda-offline-orica-art-v1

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

// nda-gen-stuck-v2 (2027-01-01 未來指摘「カード生成中・
// レアリティアップ表示のまま出てこない」): 生成まわりの
// fetch・decode・IndexedDB待ちは全部上限つき。無限待ち禁止、
// 仮イラストは出さない（読み込み完了までカードは出さない）。
async function fetchTimed<T>(
  ms: number,
  run: (signal: AbortSignal) => Promise<T>,
): Promise<T> {
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), ms);
  try {
    return await run(ctrl.signal);
  } finally {
    window.clearTimeout(timer);
  }
}

// Rate-limit waiting is surfaced to the summon screen
// (「召喚中…」のまま、目安表示つきで自動継続。キャンセル可).
// Energy is spent only on success: cancelling refunds it
// through the cancelSummon action.
export function announceArtWait(seconds: number): void {
  window.dispatchEvent(
    new CustomEvent("nda-art-wait", { detail: { seconds } }),
  );
}

// Waits until an illustration has fully loaded AND decoded,
// so a card is never output with a half-loaded picture.
// nda-gen-stuck-v2: 全体に上限（既定45秒）。onloadでタイマーを
// 消してdecode()を無限待ちしていたのが止まりの一因だったので、
// decode待ちは8秒で打ち切り、読み込み済み（naturalWidth>0）
// ならそのまま出す。駄目ならfalseで再試行側へ回す。
export function preloadArt(src: string, timeoutMs = 45_000): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;
    let decodeTimer = 0;
    const done = (ok: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      window.clearTimeout(decodeTimer);
      resolve(ok);
    };
    const timer = window.setTimeout(() => done(img.naturalWidth > 0), timeoutMs);
    img.onload = () => {
      if (typeof img.decode === "function") {
        decodeTimer = window.setTimeout(() => done(img.naturalWidth > 0), 8_000);
        img.decode().then(
          () => done(img.naturalWidth > 0),
          () => done(img.naturalWidth > 0),
        );
      } else {
        done(img.naturalWidth > 0);
      }
    };
    img.onerror = () => {
      // A jsDelivr 403 on one art file must not block the
      // summon: retry the same file from the GitHub-raw
      // mirror once before giving up (box014/box019,
      // 2026-12-16). The displayed <img> does the same via
      // installArtFallback in nda-config.ts.
      const fallback = artFallbackUrl(src);
      if (fallback !== src && img.src !== fallback) {
        img.src = fallback;
        return;
      }
      done(false);
    };
    img.src = src;
  });
}

async function loadWithRetry(src: string, attempts = 3): Promise<boolean> {
  // nda-gen-stuck-v2: 1回20秒×3回まで。戻らない読み込みで
  // 何分も止まらず、失敗したら再試行UIへ回す。
  for (let attempt = 0; attempt < attempts; attempt++) {
    if (await preloadArt(src, 20_000)) return true;
    if (attempt < attempts - 1) await wait(700 * (attempt + 1));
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
  battle: "brave hero",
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

// Pixel-art wording leads the prompt and "trading card" is
// gone (it invited a drawn card frame). The canvas dotify
// below is what guarantees the dot look; this wording just
// steers the subject and palette.
const DOT_LEAD =
  "Ultra-detailed 16-bit retro JRPG pixel art with a very high dot density, visible square pixels, limited color palette, fine dithering shading, crisp dot art like a classic monster-collecting RPG illustration, not photorealistic, not a photograph, not painterly, not 3D render, not smooth vector art.";
const DOT_COMPOSITION =
  "Composition: one single character, large and centered in a vertical portrait scene, whole body visible, the entire head and face fully inside the picture with clear margin above the head, face clearly visible and looking toward the viewer, nothing cropped by any edge.";
const DOT_TAIL =
  "One single full-bleed vertical scene filling the whole picture edge to edge, fully opaque, vibrant colors, no text, no letters, no numbers, no logos, no watermark, no border, no frame, no empty margins.";
// nda-monster-art-style-v1: monster forms only, never humanoids.
const MONSTER_STYLE =
  "Monster design direction: a true non-human creature, never a person in costume and never an anime human; compact readable silhouette like an evolution-stage monster sprite, bold dark pixel outline, chunky pixel clusters instead of smooth gradients, limited palette with two-to-three-tone cel shading and small bright highlights, simple expressive creature face, and one oversized signature elemental feature such as a sweeping fin, crescent tail, crest, wing, horn or shell that makes the species readable at a glance; dynamic creature pose suited to its body plan.";

// nda-orica-art-reliable-v1: 再試行ごとにseedと文面を変える。
// 同じseed・同じ文面だと、名前や指示が生成先に弾かれる系の
// 失敗を何回押しても繰り返す。variant1は構図変更、variant2+は
// 名前・二つ名・カスタム指示を伏せた安全な文面（属性・姿・色だけ）。
function artPrompt(card: Card, variant = 0): string {
  const a = card.appearance as Appearance;
  if (variant >= 2) {
    const form = card.classId === "item" ? "a magical glowing item" : (FORM_WORDS[a.form ?? "humanoid"] ?? "a humanoid character");
    const element = ELEMENT_WORDS[card.elementId] ?? card.elementId;
    return [
      DOT_LEAD,
      `The subject is ${form} with ${element} power, shown large and centered in a rich fantasy place that fits it. Exactly one subject, appearing once only.`,
      ...(card.classId !== "item" && (a.form ?? "humanoid") !== "humanoid" ? [MONSTER_STYLE] : []),
      `Body and costume colors: main ${a.primary}, secondary ${a.secondary}, accent ${a.accent}, hair or mane ${a.hair}, skin or body highlight ${a.skin}.`,
      DOT_COMPOSITION,
      DOT_TAIL,
    ].join(" ");
  }
  if (card.classId === "item") {
    return [
      DOT_LEAD,
      `The subject is a magical item called "${card.name}" (${card.epithet}), shown large and glowing in the center of a rich fantasy place that fits the item.`,
      "Read the meaning of that Japanese name and let the scene express it: a place as its landscape, a concept as a symbolic scene, an event as the moment it happens, a phenomenon as it occurring, magic as its spell effect, an attack technique or finishing move as the unleashed move effect itself (no item, no weapon held still), an item as the object. Exactly one subject, appearing once only.", // nda-sp-broad-v1+v2
      DOT_TAIL,
    ].join(" ");
  }
  const form = FORM_WORDS[a.form ?? "humanoid"] ?? "a humanoid character";
  const element = ELEMENT_WORDS[card.elementId] ?? card.elementId;
  // nda-awaken-consistency-v1: 覚醒・変身後は別キャラではなく元カードの
  // 同一個体の強化形態。名前・二つ名は元のものに戻して意味の手がかりを
  // 揃え、性別・年齢感・種族・顔・髪・目・肌・服装・装備・象徴モチーフは
  // 元のまま、変わるのはオーラ・発光模様・装飾の進化・属性演出だけに絞る。
  const awakened = a.species === "generic-awakened" || /（覚醒）$/.test(card.name);
  const baseName = card.name.replace(/（覚醒）$/, "");
  const baseEpithet = card.epithet.replace(/^覚醒・/, "");
  return [
    DOT_LEAD,
    `The character is ${form}${a.gender ? `, clearly ${a.gender === "female" ? "female" : "male"} in appearance` : ""}, the one and only being summoned by the Japanese name "${baseName}" (title: ${baseEpithet}), with ${element} power, standing in a rich place that fits the character.`, // nda-first-gender-v1
    ...(awakened ? [`AWAKENED FORM of that exact same character "${baseName}": this is the same individual in a powered-up form, NOT a new or different character. Keep the exact same gender, age impression, species and body plan, face, hairstyle and hair color, eye color, skin or body color, outfit design and its colors, weapon and headgear, and the signature motif that expresses the meaning of the name "${baseName}". Never change the gender, never turn into a different person or a different creature, and do not invent unrelated motifs. The ONLY changes allowed are a stronger ${element} aura, glowing patterns on the same outfit, evolved trim and ornaments, and more dramatic elemental effects around the same character. Correct anatomy: exactly two arms and two legs for a humanoid (or the natural limbs of its species), natural hands and face, no extra limbs, no merged or distorted body parts.`] : []),
    "Read the meaning, sound and mood of that name and let the character's design express it.",
    // nda-orica-custom-art-v1: 指示はイラストの見た目だけに反映する。
    ...(a.customArtInstruction ? [`Player illustration direction (visual appearance only; do not change the character's name, title, abilities, stats, or add any text): ${a.customArtInstruction}`] : []),
    (a.form ?? "humanoid") === "humanoid" ? "" : MONSTER_STYLE,
    `Body and costume colors: main ${a.primary}, secondary ${a.secondary}, accent ${a.accent}, hair or mane ${a.hair}, skin or body highlight ${a.skin}.`,
    DOT_COMPOSITION,
    "Draw exactly one character, appearing once only: no mirrored copies, no tiled or repeated patterns, no stacked panels, no split screens, and no reflection of the character above or below.",
    DOT_TAIL,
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

async function generateOnce(card: Card, variant = 0): Promise<string> {
  const prompt = encodeURIComponent(artPrompt(card, variant) + (variant === 1 ? " Different dynamic pose and camera angle from a plain standing portrait, still one single character with the whole head and face visible." : ""));
  const url =
    `https://image.pollinations.ai/prompt/${prompt}` +
    // nda-awaken-consistency-v1: 覚醒後は元カードと同じseedで生成し、構図と見た目を元に寄せる。
    `?width=640&height=896&seed=${seedForName(card.name.replace(/（覚醒）$/, "") + ((card.appearance as Appearance).gender ?? "") + ((card.appearance as Appearance).customArtInstruction ?? "")) + variant * 7919}&nologo=true`; // nda-orica-custom-art-v1 nda-orica-art-reliable-v1
  const { res, blob } = await fetchTimed(60_000, async (signal) => { // nda-orica-art-reliable-v1
    const r = await fetch(url, { signal });
    return { res: r, blob: r.ok ? await r.blob() : null };
  });
  if (res.status === 429 || res.status === 402) {
    const retryAfter = Number(res.headers.get("retry-after"));
    throw new ArtWaitError(
      Number.isFinite(retryAfter) && retryAfter > 0
        ? Math.min(90, Math.ceil(retryAfter) + 2)
        : 47,
    );
  }
  if (!res.ok || !blob) throw new ArtWaitError(10);
  if (!blob.type.startsWith("image/") || blob.size < 8_000) {
    throw new ArtWaitError(10);
  }
  const dataUrl = await dotifyBlob(blob);
  if (!(await preloadArt(dataUrl))) throw new ArtWaitError(5);
  return dataUrl;
}

// Turns a free-service picture into real dot art: trim the
// drawn frame border, crop to the card's 5:7 portrait
// (never squash a square picture into a portrait grid —
// that stretched every character), shrink to a 256×358
// dot grid, posterise + saturate the colours, then upscale
// nearest-neighbour ×3 to 768×1074 so every dot stays a
// crisp square at the same fine density as the Muse
// generation. WebP, because JPEG would blur the dots back
// into a photograph.
const DOT_GRID_W = 256;
const DOT_GRID_H = 358;

export async function dotifyBlob(blob: Blob): Promise<string> {
  const bitmap = await Promise.race([
    createImageBitmap(blob),
    wait(15_000).then(() => { throw new ArtWaitError(5); }),
  ]); // nda-gen-stuck-v2
  // Quality floor on every route: a below-standard picture
  // (tiny or thumbnail-sized) is rejected and the fallback
  // chain moves on — never adopted, never faked.
  if (bitmap.width < 320 || bitmap.height < 448) {
    bitmap.close();
    throw new ArtWaitError(10);
  }
  try {
    // Gentle border trim first (the prompt asks for margin
    // above the head, so a heavy crop would cut faces),
    // then centre-crop to the card aspect: horizontally
    // centred, vertically biased toward the top third
    // where the face sits.
    let sx = Math.floor(bitmap.width * 0.02);
    let sy = Math.floor(bitmap.height * 0.015);
    let sw = Math.floor(bitmap.width * 0.96);
    let sh = Math.floor(bitmap.height * 0.96);
    const targetAspect = DOT_GRID_W / DOT_GRID_H;
    if (sw / sh > targetAspect) {
      const w = Math.floor(sh * targetAspect);
      sx += Math.floor((sw - w) / 2);
      sw = w;
    } else if (sw / sh < targetAspect) {
      const h = Math.floor(sw / targetAspect);
      sy += Math.floor((sh - h) * 0.22);
      sh = h;
    }
    const small = document.createElement("canvas");
    small.width = DOT_GRID_W;
    small.height = DOT_GRID_H;
    const sg = small.getContext("2d");
    if (!sg) throw new ArtWaitError(5);
    sg.imageSmoothingEnabled = true;
    sg.imageSmoothingQuality = "high";
    sg.drawImage(bitmap, sx, sy, sw, sh, 0, 0, DOT_GRID_W, DOT_GRID_H);
    const pixels = sg.getImageData(0, 0, DOT_GRID_W, DOT_GRID_H);
    const d = pixels.data;
    for (let i = 0; i < d.length; i += 4) {
      let r = d[i] ?? 0;
      let g = d[i + 1] ?? 0;
      let b = d[i + 2] ?? 0;
      // Saturation + contrast lift, then posterise to
      // 32 levels per channel (5 bits) for a game palette.
      const avg = (r + g + b) / 3;
      r = avg + (r - avg) * 1.3;
      g = avg + (g - avg) * 1.3;
      b = avg + (b - avg) * 1.3;
      const lift = (v: number) => {
        const c = Math.max(0, Math.min(255, (v - 128) * 1.1 + 128));
        return (Math.round(c) >> 3) << 3 | (Math.round(c) >> 5);
      };
      d[i] = lift(r);
      d[i + 1] = lift(g);
      d[i + 2] = lift(b);
      d[i + 3] = 255;
    }
    sg.putImageData(pixels, 0, 0);
    const out = document.createElement("canvas");
    out.width = DOT_GRID_W * 3;
    out.height = DOT_GRID_H * 3;
    const og = out.getContext("2d");
    if (!og) throw new ArtWaitError(5);
    og.imageSmoothingEnabled = false;
    og.drawImage(small, 0, 0, out.width, out.height);
    // Storage: WebP at the card's proper size (768x1074)
    // instead of a multi-MB PNG; PNG only where WebP
    // encoding is unavailable. One canonical copy per name
    // is kept server-side, deduped by hash.
    const webp = out.toDataURL("image/webp", 0.85);
    return webp.startsWith("data:image/webp")
      ? webp
      : out.toDataURL("image/png");
  } finally {
    bitmap.close();
  }
}

// Third generator for the browser-local build: AI Horde
// (community GPUs, anonymous key — no secret ever reaches
// the client; the second generator, Cloudflare Workers AI,
// needs a server-side token so it only runs on the
// standalone server). Queueing can take a while, so the
// wait is capped; the finished picture is dotified exactly
// like a Pollinations one.
async function generateViaAiHorde(card: Card, variant = 2): Promise<string> { // nda-orica-art-reliable-v1
  const headers = {
    apikey: "0000000000",
    "content-type": "application/json",
    "client-agent": "name-dot-arena:1.0:unknown",
  };
  const submit = await fetchTimed(30_000, (signal) => fetch("https://aihorde.net/api/v2/generate/async", {
    method: "POST",
    headers,
    signal,
    body: JSON.stringify({
      prompt: artPrompt(card, variant).slice(0, 1024),
      params: { width: 640, height: 896, steps: 20, cfg_scale: 7, n: 1 },
      nsfw: false,
      censor_nsfw: true,
      r2: true,
    }),
  }));
  if (!submit.ok) throw new ArtWaitError(10);
  const { id } = (await submit.json().catch(() => ({}))) as { id?: string };
  if (!id) throw new ArtWaitError(10);
  for (let poll = 0; poll < 12; poll++) { // nda-orica-art-reliable-v1 最大約60秒
    await wait(5_000);
    const statusRes = await fetchTimed(20_000, (signal) => fetch(
      `https://aihorde.net/api/v2/generate/status/${encodeURIComponent(id)}`,
      { headers, signal },
    )).catch(() => null);
    if (!statusRes) continue;
    if (!statusRes.ok) continue;
    const status = (await statusRes.json().catch(() => null)) as {
      done?: boolean;
      faulted?: boolean;
      generations?: { img?: string; censored?: boolean }[];
    } | null;
    if (!status || status.faulted) throw new ArtWaitError(10);
    if (!status.done) continue;
    const img = status.generations?.find((g) => g.img && !g.censored)?.img;
    if (!img) throw new ArtWaitError(10);
    const blob = /^https?:\/\//.test(img)
      ? await fetchTimed(30_000, async (signal) => (await fetch(img, { signal })).blob())
      : await (await fetch(`data:image/jpeg;base64,${img}`)).blob();
    if (blob.size < 8_000) throw new ArtWaitError(10);
    const dataUrl = await dotifyBlob(blob);
    if (!(await preloadArt(dataUrl))) throw new ArtWaitError(5);
    return dataUrl;
  }
  throw new ArtWaitError(10);
}

// Generates until the real picture is complete. Priority:
// the usual free service first (rate-limit waits honoured),
// then AI Horde, then the free service again. Gives up only
// after all of that so the summon screen can offer a manual
// retry instead of waiting forever on dead services —
// still never showing a fake picture.
// The first free generator, called directly from this
// device: its anonymous per-IP limit is spread across
// players instead of concentrating on one server IP. (No
// IP rotation or multi-account tricks — just the normal
// client-side call from the player's own connection.)
async function generateViaDeviceFree(card: Card): Promise<string> {
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      return await generateOnce(card, attempt); // nda-orica-art-reliable-v1
    } catch (e) {
      lastError = e;
      const waitSeconds = e instanceof ArtWaitError ? e.waitSeconds : 8;
      // Two long rate-limit waits in a row mean this
      // device's free quota is spent for now: fall through
      // to the next generator instead of sitting it out.
      if (attempt >= 1 && waitSeconds > 20) break;
      if (attempt < 5) {
        announceArtWait(waitSeconds);
        await wait(waitSeconds * 1000);
      }
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("イラスト生成に失敗しました");
}

async function generateRealArt(card: Card): Promise<string> {
  // nda-net-consent-v1: イラスト生成サービスへ名前・見た目の
  // 指示を送るのは外部通信の同意がある時だけ。
  // nda-offline-orica-art-v1: 拒否時は通信を一切使わず、端末内
  // Canvasで名前・属性・姿・色からドット絵を生成する。同じ
  // 名前は同じ絵になる。チュートリアル初回で詰まらせない。
  if (!netAllowed()) {
    return generateOfflineArt(card);
  }
  let lastError: unknown = null;
  try {
    return await generateViaDeviceFree(card);
  } catch (e) {
    lastError = e;
  }
  try {
    return await generateViaAiHorde(card);
  } catch (e) {
    lastError = e;
  }
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      return await generateOnce(card, 3 + attempt); // nda-orica-art-reliable-v1 安全文面+seed変更
    } catch (e) {
      lastError = e;
      const waitSeconds = e instanceof ArtWaitError ? e.waitSeconds : 8;
      if (attempt < 3) await wait(waitSeconds * 1000);
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("イラスト生成に失敗しました");
}

// True when a card still needs ensureIllustration to run:
// no real picture yet, or a raw free-service picture that
// has not been finished into dot art. Fixed characters and
// catalog items wear built-in art and never need it. The
// app root queues these one at a time so a card left at
// 「イラスト生成中…」 in the collection always finishes.
export function cardNeedsArt(card: Card): boolean {
  if (card.artNeedsDot) return true;
  if (card.artUrl) return false;
  if (card.classId === "item") return !ITEM_ART[card.name];
  const species = (card.appearance as Appearance).species ?? "";
  return !(species && FULL_CARD_ART[species]);
}

// ---- Keeping browser-generated pictures on this device ----
// IndexedDB, keyed by card name: the same name always shows
// the same generated picture, across reloads, without
// bloating the localStorage save.

// v2: v1 stored the free service's raw painterly pictures;
// those are not dot art, so they are abandoned and every
// such card regenerates through the dotify pipeline.
const IDB_NAME = "nda-real-art-v2";
const IDB_STORE = "art";

function openArtDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => resolve(null), 5_000); // nda-gen-stuck-v2
    const done = (db: IDBDatabase | null) => { window.clearTimeout(timer); resolve(db); };
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => done(req.result);
      req.onerror = () => done(null);
      req.onblocked = () => done(null);
    } catch {
      done(null);
    }
  });
}

export async function loadStoredArt(name: string): Promise<string | null> {
  const db = await openArtDb();
  if (!db) return null;
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => resolve(null), 5_000); // nda-gen-stuck-v2
    const done = (v: string | null) => { window.clearTimeout(timer); resolve(v); };
    try {
      const req = db.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE).get(name);
      req.onsuccess = () =>
        done(typeof req.result === "string" ? req.result : null);
      req.onerror = () => done(null);
    } catch {
      done(null);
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

// 変身先イラスト (nda-generic-transform-v1): オリジナル変身の
// 覚醒カードは変身前と別の絵を持つ。絵は変身先の名前
// 「〇〇（覚醒）」で生成し端末に保存する（同じ名前は同じ絵）。
// 変身前のカード行（id）には保存しないので元の絵は上書き
// されない。生成が終わるまで仮絵は出さず、カード表示は
// イラスト生成中のまま待つ。
const transformArtInFlight = new Map<string, Promise<string>>();
// nda-awaken-consistency-v1: 旧キーで保存された別人に見える覚醒絵は
// 使わず、新しい同一人物制約＋元seedで作り直す。
export function transformArtKey(name: string): string {
  return `${name}#awaken-v2`;
}
export function ensureTransformArt(form: Card): Promise<string> {
  const key = transformArtKey(form.name);
  const existing = transformArtInFlight.get(key);
  if (existing) return existing;
  const job = (async () => {
    const stored = await loadStoredArt(key);
    if (stored && (await preloadArt(stored))) return stored;
    const dataUrl = await generateRealArt(form);
    await storeArt(key, dataUrl);
    return dataUrl;
  })();
  transformArtInFlight.set(key, job);
  job.catch(() => transformArtInFlight.delete(key));
  return job;
}

// ---- The gate every reveal passes through ----

// Resolves with a card whose real illustration is complete
// and decoded, ready to output. Throws when generation
// cannot complete after repeated attempts; callers keep
// the card hidden and offer a retry. There is deliberately
// no fallback picture of any kind.
// nda-orica-art-reliable-v1: 生成の二重起動防止。同じカードへの
// 呼び出し（90秒表示後の「もう一度生成する」連打・コレクション
// 側の自動生成・10連など）は新しい生成を増やさず、走っている
// 生成に合流する。並行増殖で無料枠を食い合うのを止める。
const illustrationInFlight = new Map<string, Promise<Card>>();
export function ensureIllustration(card: Card): Promise<Card> {
  const a = card.appearance as Appearance;
  const key = `${card.id}|${card.name}|${a.customArtInstruction ?? ""}|${card.artUrl ?? ""}|${card.artNeedsDot ? 1 : 0}`;
  const existing = illustrationInFlight.get(key);
  if (existing) return existing;
  const job = ensureIllustrationInner(card);
  illustrationInFlight.set(key, job);
  const clear = () => { if (illustrationInFlight.get(key) === job) illustrationInFlight.delete(key); };
  job.then(clear, clear);
  return job;
}

async function ensureIllustrationInner(card: Card): Promise<Card> {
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
      for (let attempt = 0; attempt < 3; attempt++) {
        await wait(2000);
        if (await preloadArt(builtIn, 15_000)) return card;
      }
      throw new Error("イラストを読み込めませんでした");
    }
  }

  // A stored generated picture from an earlier summon.
  // artNeedsDot marks a raw free-service picture stored by
  // the standalone server before dotify existed: finish it
  // into dot art here and store the finished picture back.
  if (card.artUrl && card.artNeedsDot) {
    try {
      const res = await fetchTimed(30_000, (signal) => fetch(card.artUrl!, { signal }));
      if (res.ok) {
        const dataUrl = await dotifyBlob(await res.blob());
        if (await preloadArt(dataUrl)) {
          try {
            const saved = await api.saveCardArt({ id: card.id, dataUrl });
            if (saved.artUrl && (await loadWithRetry(saved.artUrl))) {
              return { ...card, artUrl: saved.artUrl, artNeedsDot: false };
            }
          } catch {
            // Keeping the dotified picture for this session
            // still beats showing the raw one.
          }
          return { ...card, artUrl: dataUrl, artNeedsDot: false };
        }
      }
    } catch {
      // Fall through to the stored picture below.
    }
  }
  if (card.artUrl && (await loadWithRetry(card.artUrl))) return card;

  if (!netAllowed()) {
    // nda-offline-orica-art-v1: 端末内モード。まず箱絵（名前と
    // 合う実絵）と保存済み絵を使い、無ければ端末内Canvasで
    // 生成して保存する。通信は使わず、失敗で止めない。
    try {
      const boxed = await api.generateCardArt({ id: card.id });
      if (boxed.artUrl && (await loadWithRetry(boxed.artUrl))) {
        return { ...card, artUrl: boxed.artUrl };
      }
    } catch {
      /* 箱が使えなければ保存済み絵・端末内生成へ */
    }
    const stored = await loadStoredArt(card.name);
    if (stored && (await preloadArt(stored))) {
      return { ...card, artUrl: stored };
    }
    const dataUrl = await generateOfflineArt(card);
    if (!(await preloadArt(dataUrl))) {
      throw new Error("端末内イラスト生成に失敗しました");
    }
    await storeArt(card.name, dataUrl);
    return { ...card, artUrl: dataUrl };
  }

  // nda-orica-art-reliable-v1: 箱絵最終手段。全生成が枯れた時だけ、
  // 条件を緩めた箱絵（実絵）で進める。仮絵は出さない。旧Workerは
  // stage:"box" を知らずエラーになるので、その場合は元の失敗へ。
  const tryBoxFallback = async (): Promise<Card | null> => {
    try {
      const boxed = await api.generateCardArt({ id: card.id, stage: "box" });
      if (boxed.artUrl && (await loadWithRetry(boxed.artUrl))) {
        return { ...card, artUrl: boxed.artUrl, artNeedsDot: boxed.needsDot };
      }
    } catch { /* 旧Worker・箱なし */ }
    return null;
  };

  if (browserGeneratesArt()) {
    // オリジナルイラスト箱 first: the browser-local backend
    // claims a matching unused pre-made illustration for this
    // name when the box has one, so no new picture is
    // generated (and no generation limit is spent) at all.
    // Only a name the box cannot cover falls through to the
    // free image service below.
    try {
      const boxed = await api.generateCardArt({ id: card.id });
      if (boxed.artUrl && (await loadWithRetry(boxed.artUrl))) {
        return { ...card, artUrl: boxed.artUrl };
      }
    } catch {
      // Box unavailable: generate as before.
    }
    const stored = await loadStoredArt(card.name);
    if (stored && (await preloadArt(stored))) {
      return { ...card, artUrl: stored };
    }
    try {
      const dataUrl = await generateRealArt(card);
      await storeArt(card.name, dataUrl);
      return { ...card, artUrl: dataUrl };
    } catch (e) {
      const boxed = await tryBoxFallback(); // nda-orica-art-reliable-v1
      if (boxed) return boxed;
      throw e;
    }
  }

  // Server generation (Muse, or the standalone server):
  // ask, wait for the finished picture, and only then
  // output the card. The server stores the picture under
  // the card, so a retry after a lost response returns the
  // same picture.
  //
  // Standalone server priority after the art box:
  //   1. Cloudflare Workers AI FLUX on the server (stage
  //      "cloudflare") — same portrait prompt and quality
  //      as the Muse generation.
  //   2. Pollinations called directly from this device
  //      (clientGenerate) — per-player IP, not the server's.
  //   3. AI Horde from this device, then the server's last
  //      stage (AI Horde, then server-side Pollinations).
  // Exhausted everywhere = throw and let the summon wait /
  // retry; never a placeholder.
  const finishServerArt = async (
    data: { artUrl: string | null; needsDot: boolean },
  ): Promise<Card | null> => {
    if (!data.artUrl) return null;
    if (data.needsDot) {
      // Raw free-service picture: finish it into dot art
      // and store it back.
      return ensureIllustration({
        ...card,
        artUrl: data.artUrl,
        artNeedsDot: true,
      });
    }
    if (await loadWithRetry(data.artUrl)) {
      return { ...card, artUrl: data.artUrl };
    }
    return null;
  };
  const storeDeviceArt = async (dataUrl: string): Promise<Card> => {
    try {
      const saved = await api.saveCardArt({ id: card.id, dataUrl });
      if (saved.artUrl && (await loadWithRetry(saved.artUrl))) {
        return { ...card, artUrl: saved.artUrl };
      }
    } catch {
      // Keeping the finished picture for this session still
      // beats failing the summon.
    }
    return { ...card, artUrl: dataUrl };
  };

  let lastError: unknown = null;
  for (let attempt = 0; attempt < 3; attempt++) { // nda-gen-stuck-v2 段階生成を何周も回さない
    try {
      const data = await api.generateCardArt({ id: card.id });
      const finished = await finishServerArt(data);
      if (finished) return finished;
      if (data.clientGenerate) {
        // Workers AI FLUX on the server first: it answers
        // the same portrait prompt as the Muse generation,
        // so Pages art matches the space's quality and
        // framing. The device free service (painterly model
        // + dotify) is the fallback when the Workers AI
        // daily quota is spent, then AI Horde, then the
        // server's last stage.
        const cf = await finishServerArt(
          await api.generateCardArt({ id: card.id, stage: "cloudflare", variant: attempt }),
        );
        if (cf) return cf;
        try {
          return await storeDeviceArt(await generateViaDeviceFree(card));
        } catch (e) {
          lastError = e;
        }
        try {
          return await storeDeviceArt(await generateViaAiHorde(card));
        } catch (e) {
          lastError = e;
        }
        const last = await finishServerArt(
          await api.generateCardArt({ id: card.id, stage: "last", variant: 2 + attempt }),
        );
        if (last) return last;
        throw lastError instanceof Error
          ? lastError
          : new Error("イラスト生成に失敗しました");
      }
      lastError = new Error("イラスト生成に失敗しました");
    } catch (e) {
      lastError = e;
      // The staged fallback above already exhausted every
      // generator; retrying the whole chain immediately
      // would just burn the same quotas.
      if (attempt >= 1) break;
    }
    if (attempt < 2) await wait(2000 * (attempt + 1));
  }
  const boxed = await tryBoxFallback(); // nda-orica-art-reliable-v1
  if (boxed) return boxed;
  throw lastError instanceof Error
    ? lastError
    : new Error("イラスト生成に失敗しました");
}
