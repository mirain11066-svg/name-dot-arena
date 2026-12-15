// Shared WebAudio playback for every supplied mp3 (menu BGM,
// battle BGM, 高田健志's summon theme, file SEs).
//
// Why not <audio> elements (player report 2026-12-13: mp3s
// silent in the browser version while the app webview sang):
// a browser blocks element playback that is not started
// inside a user gesture, the muted-autoplay-then-unmute
// trick gets paused by Chrome, an element whose source
// errors (MIME sniffing / nosniff on the asset route) stays
// dead, and the old error fallback swapped permanently onto
// the OGG copy that iOS cannot decode at all. Fetching the
// mp3 bytes and decoding them into an AudioBuffer avoids
// all of that: fetch ignores media MIME rules, decode
// ignores the served content type, and once the shared
// AudioContext is unlocked by the first tap, buffer sources
// can start at any later moment (summon reveal, battle
// start, ability cut-in) without a fresh gesture. An
// <audio> element remains only as a last-resort fallback
// when fetch/decode itself fails.

let sharedCtx: AudioContext | null = null;

export function audioCtx(): AudioContext | null {
  try {
    if (!sharedCtx || sharedCtx.state === "closed") {
      const AC =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return null;
      sharedCtx = new AC();
    }
    if (sharedCtx.state === "suspended") {
      void sharedCtx.resume().catch(() => {});
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

// Players that wanted to sound but could not yet (context
// still locked / buffer still decoding): the unlock gesture
// retries them all.
const pendingPlayers = new Set<LoopPlayer>();

export function unlockAudio(): void {
  const ctx = audioCtx();
  if (!ctx) return;
  try {
    const src = ctx.createBufferSource();
    src.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
    src.connect(ctx.destination);
    src.start();
  } catch {
    // Unlock is best-effort.
  }
  if (ctx.state === "suspended") void ctx.resume().catch(() => {});
  for (const player of [...pendingPlayers]) player.retry();
}

let unlockInstalled = false;
export function installAudioUnlock(): void {
  if (unlockInstalled || typeof window === "undefined") return;
  unlockInstalled = true;
  for (const ev of ["pointerdown", "touchend", "click", "keydown"] as const) {
    window.addEventListener(ev, unlockAudio, { passive: true, capture: true });
  }
}

// Decoded-buffer cache. BGM buffers are large, so callers
// evict a track's buffer when it stops for good (battle end,
// theme end) to keep at most one BGM decoded at a time.
const bufferPromises = new Map<string, Promise<AudioBuffer | null>>();
const resolvedBuffers = new Map<string, AudioBuffer>();

export function loadAudioBuffer(url: string): Promise<AudioBuffer | null> {
  const existing = bufferPromises.get(url);
  if (existing) return existing;
  const promise = (async (): Promise<AudioBuffer | null> => {
    const ctx = audioCtx();
    if (!ctx) return null;
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const bytes = await res.arrayBuffer();
      const decoded = await ctx.decodeAudioData(bytes);
      resolvedBuffers.set(url, decoded);
      return decoded;
    } catch {
      return null;
    }
  })();
  bufferPromises.set(url, promise);
  // A failed load must not poison the cache forever: drop it
  // so the next attempt re-fetches.
  void promise.then((buf) => {
    if (!buf && bufferPromises.get(url) === promise) {
      bufferPromises.delete(url);
    }
  });
  return promise;
}

export function peekAudioBuffer(url: string): AudioBuffer | null {
  return resolvedBuffers.get(url) ?? null;
}

export function evictAudioBuffer(url: string): void {
  bufferPromises.delete(url);
  resolvedBuffers.delete(url);
}

// One mp3 track played through WebAudio: looped BGM or a
// one-shot theme. Pause/resume keeps the playback offset
// (buffer sources cannot pause, so resume restarts a source
// at the saved offset).
export class LoopPlayer {
  private source: AudioBufferSourceNode | null = null;
  private element: HTMLAudioElement | null = null;
  private offset = 0;
  private startedAt = 0;
  private generation = 0;
  wanted = false;
  playing = false;
  onEnded: (() => void) | null = null;

  constructor(
    private url: string,
    private volume: number,
    private loop: boolean,
  ) {}

  play(): void {
    this.wanted = true;
    unlockAudio();
    if (this.playing) return;
    const gen = ++this.generation;
    void loadAudioBuffer(this.url).then((buffer) => {
      if (gen !== this.generation || !this.wanted || this.playing) return;
      if (buffer) this.startBuffer(buffer);
      else this.startElement();
    });
  }

  playFromStart(): void {
    this.stopSource();
    this.offset = 0;
    this.playing = false;
    if (this.element) {
      try {
        this.element.currentTime = 0;
      } catch {
        // Seeking before metadata loads can throw; ignore.
      }
    }
    this.play();
  }

  pause(): void {
    this.wanted = false;
    this.generation += 1;
    pendingPlayers.delete(this);
    if (this.source && sharedCtx) {
      this.offset += sharedCtx.currentTime - this.startedAt;
    }
    this.stopSource();
    this.element?.pause();
    this.playing = false;
  }

  // Called by the unlock gesture for players that were
  // waiting on a locked context.
  retry(): void {
    if (this.wanted && !this.playing) this.play();
  }

  private startBuffer(buffer: AudioBuffer): void {
    const ctx = audioCtx();
    if (!ctx) {
      this.startElement();
      return;
    }
    this.stopSource();
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = this.loop;
    const gain = ctx.createGain();
    gain.gain.value = this.volume;
    source.connect(gain);
    gain.connect(ctx.destination);
    source.onended = () => {
      if (this.source !== source) return;
      this.source = null;
      this.playing = false;
      this.offset = 0;
      if (!this.loop) {
        this.wanted = false;
        pendingPlayers.delete(this);
        this.onEnded?.();
      }
    };
    const at = this.loop ? this.offset % buffer.duration : Math.min(this.offset, buffer.duration);
    this.startedAt = ctx.currentTime - at;
    this.offset = at;
    source.start(0, at);
    this.source = source;
    this.playing = true;
    if (ctx.state === "suspended") {
      // Still locked: the first tap retries via unlockAudio.
      pendingPlayers.add(this);
    } else {
      pendingPlayers.delete(this);
    }
  }

  private startElement(): void {
    try {
      if (!this.element) {
        this.element = new Audio(this.url);
        this.element.loop = this.loop;
        this.element.volume = this.volume;
        this.element.preload = "auto";
        this.element.addEventListener("ended", () => {
          this.playing = false;
          if (!this.loop) {
            this.wanted = false;
            this.onEnded?.();
          }
        });
      }
      this.element.muted = false;
      void this.element
        .play()
        .then(() => {
          this.playing = true;
          pendingPlayers.delete(this);
        })
        .catch(() => {
          this.playing = false;
          if (this.wanted) pendingPlayers.add(this);
        });
    } catch {
      this.playing = false;
    }
  }

  private stopSource(): void {
    if (this.source) {
      const source = this.source;
      this.source = null;
      source.onended = null;
      try {
        source.stop();
      } catch {
        // Already stopped.
      }
    }
  }
}
