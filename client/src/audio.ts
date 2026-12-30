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

// ---- Player sound settings （その他 → 設定 → サウンド) ----
// Master / music / SE volumes, 0..1, persisted on this device.
// Every sound in the game routes through one of two buses on
// the shared context — musicBus for BGM and themes, seBus for
// synthesized and file SEs — and both buses feed masterBus,
// so the three sliders govern everything that can sound.
// (The <audio>-element fallback in LoopPlayer cannot route
// through WebAudio, so its element volume is scaled by
// master × music directly and kept live below.)
export interface SoundSettings {
  master: number;
  music: number;
  se: number;
}

const SOUND_KEY = "nda-sound-settings-v1";
let soundSettings: SoundSettings = { master: 1, music: 1, se: 1 };
try {
  const raw = window.localStorage.getItem(SOUND_KEY);
  if (raw) {
    const parsed = JSON.parse(raw) as Partial<SoundSettings>;
    const clamp01 = (v: unknown, fallback: number) =>
      typeof v === "number" && Number.isFinite(v)
        ? Math.min(1, Math.max(0, v))
        : fallback;
    soundSettings = {
      master: clamp01(parsed.master, 1),
      music: clamp01(parsed.music, 1),
      se: clamp01(parsed.se, 1),
    };
  }
} catch {
  // Storage unavailable: defaults for this session.
}

export function getSoundSettings(): SoundSettings {
  return { ...soundSettings };
}

let masterBus: GainNode | null = null;
let spectrumNode: AnalyserNode | null = null;
let musicBus: GainNode | null = null;
let seBusNode: GainNode | null = null;

function ensureBuses(ctx: AudioContext): void {
  if (masterBus && musicBus && seBusNode) return;
  masterBus = ctx.createGain();
  masterBus.gain.value = soundSettings.master;
  masterBus.connect(ctx.destination);
  musicBus = ctx.createGain();
  musicBus.gain.value = soundSettings.music;
  musicBus.connect(masterBus);
  seBusNode = ctx.createGain();
  seBusNode.gain.value = soundSettings.se;
  seBusNode.connect(masterBus);
}

// The node every SE connects to instead of ctx.destination.
export function seBus(ctx: AudioContext): GainNode {
  ensureBuses(ctx);
  return seBusNode ?? ctx.destination as unknown as GainNode;
}

// Tap on the master bus for the PC-only battle spectrum
// visualizer （音の縦グラフ, player request 2026-12-16:
// PC版のみ、スマホには入れない). The analyser only
// listens — it is never connected to the destination, so
// it cannot colour or double the sound.
export function spectrumAnalyser(): AnalyserNode | null {
  const ctx = audioCtx();
  if (!ctx || !masterBus) return null;
  if (!spectrumNode) {
    spectrumNode = ctx.createAnalyser();
    spectrumNode.fftSize = 256;
    spectrumNode.smoothingTimeConstant = 0.78;
    masterBus.connect(spectrumNode);
  }
  return spectrumNode;
}

// Effective SE level for element-played file SEs, which
// cannot route through the buses.
export function seElementVolume(volume: number): number {
  return Math.min(1, Math.max(0, volume * soundSettings.master * soundSettings.se));
}

const livePlayers = new Set<LoopPlayer>();

// nda-futonchan-theme-v1: テーマ曲が鳴っている間、他のBGM
// （ホーム／バトル／ランク等）を止めずに大きく下げて、
// テーマ曲がしっかり聞こえるようにするダッキング。
// except のプレイヤーだけ通常音量、他は factor 倍。
// 新しく作られた／再生を始めたプレイヤーにも効くよう、
// 音量計算のたびにこの状態を見る。
let musicDuck: { except: LoopPlayer; factor: number } | null = null;
export function duckMusicExcept(except: LoopPlayer, factor = 0.1): void {
  musicDuck = { except, factor: Math.min(1, Math.max(0, factor)) };
  for (const player of livePlayers) player.applyDuck();
}
export function clearMusicDuck(): void {
  if (!musicDuck) return;
  musicDuck = null;
  for (const player of livePlayers) player.applyDuck();
}

export function setSoundSettings(next: SoundSettings): void {
  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
  soundSettings = {
    master: clamp01(next.master),
    music: clamp01(next.music),
    se: clamp01(next.se),
  };
  try {
    window.localStorage.setItem(SOUND_KEY, JSON.stringify(soundSettings));
  } catch {
    // Keep playing with the in-memory values.
  }
  if (sharedCtx && masterBus && musicBus && seBusNode) {
    const t = sharedCtx.currentTime;
    masterBus.gain.setTargetAtTime(soundSettings.master, t, 0.03);
    musicBus.gain.setTargetAtTime(soundSettings.music, t, 0.03);
    seBusNode.gain.setTargetAtTime(soundSettings.se, t, 0.03);
  }
  for (const player of livePlayers) player.applyElementVolume();
}

// nda-mobile-bgm-stable-v1: スマホでBGMが途中で切れたり
// 勝手に音量が大きく下がったりする対策。
// iOS Safariは通知・着信・他アプリの音・画面ロックで
// AudioContextを "interrupted"（suspendedではない）にする。
// 従来はsuspendedしかresumeしなかったので、割り込み後は
// 曲が止まったまま／再開してもフェードインで小さく聞こえた。
// interruptedも含めて自動でresumeし、再生カテゴリを
// playbackにして他音によるダッキング（音量低下）を防ぐ。
function ctxNeedsResume(ctx: AudioContext): boolean {
  return ctx.state !== "running" && ctx.state !== "closed";
}

// nda-background-audio-stop-v1: アプリを閉じる／裏に回したら
// 音楽を止める。playbackセッション＋自動resumeのままだと
// iOSのホーム画面アプリでも裏で鳴り続けていた。
// 隠れている間はresumeを一切せず、共有ctxをsuspendし、
// <audio>フォールバックもpauseする。戻ったらwantedな曲だけ再開。
let appHidden = false;
function audioHidden(): boolean {
  return appHidden || (typeof document !== "undefined" && document.visibilityState === "hidden");
}

function resumeCtx(ctx: AudioContext): void {
  if (audioHidden()) return;
  if (ctxNeedsResume(ctx)) void ctx.resume().catch(() => {});
}

let audioSessionSet = false;
function setPlaybackAudioSession(): void {
  if (audioSessionSet) return;
  audioSessionSet = true;
  try {
    const session = (navigator as unknown as {
      audioSession?: { type: string };
    }).audioSession;
    if (session) session.type = "playback";
  } catch {
    // Older Safari: no audioSession API.
  }
}

export function audioCtx(): AudioContext | null {
  try {
    if (!sharedCtx || sharedCtx.state === "closed") {
      const AC =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return null;
      setPlaybackAudioSession();
      // balanced: interactiveの小さいバッファはスマホの重い
      // 描画で音が途切れやすい。playbackほど遅らせず安定側へ。
      try {
        sharedCtx = new AC({ latencyHint: "balanced" });
      } catch {
        sharedCtx = new AC();
      }
      masterBus = null;
      musicBus = null;
      seBusNode = null;
      spectrumNode = null;
      // 割り込み（interrupted/suspended）から戻ったら即resume。
      sharedCtx.addEventListener("statechange", () => {
        if (sharedCtx) resumeCtx(sharedCtx);
      });
    }
    ensureBuses(sharedCtx);
    resumeCtx(sharedCtx);
    return sharedCtx;
  } catch {
    return null;
  }
}

// Players that wanted to sound but could not yet (context
// still locked / buffer still decoding): the unlock gesture
// retries them all.
const pendingPlayers = new Set<LoopPlayer>();

let unlockBufferPlayed = false;
// nda-boot-audio-recursion-v1 (2026-12-18): play() が unlockAudio()
// を呼び、unlockAudio() が wanted だが未再生の全プレイヤーに
// retry()→play() を呼ぶため、バッファ読込中／ロック中は
// 同期無限再帰で RangeError になり起動が固まっていた。
// 再入を止めて1回だけ処理する。
let unlocking = false;
export function unlockAudio(): void {
  if (unlocking) return;
  unlocking = true;
  try {
    unlockAudioInner();
  } finally {
    unlocking = false;
  }
}
function unlockAudioInner(): void {
  if (audioHidden()) return;
  const ctx = audioCtx();
  if (!ctx) return;
  // 無音バッファは最初の解錠時だけ。タップのたびに鳴らすと
  // iOS側で音声セッションが揺れて音量が下がることがある。
  if (!unlockBufferPlayed) {
    unlockBufferPlayed = true;
    try {
      const src = ctx.createBufferSource();
      src.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
      src.connect(ctx.destination);
      src.start();
    } catch {
      // Unlock is best-effort.
    }
  }
  resumeCtx(ctx);
  for (const player of [...pendingPlayers]) player.retry();
  for (const player of [...livePlayers]) player.retry();
}

let unlockInstalled = false;
export function installAudioUnlock(): void {
  if (unlockInstalled || typeof window === "undefined") return;
  unlockInstalled = true;
  document.documentElement.dataset.ndaMobileBgmStable = "v1";
  document.documentElement.dataset.ndaBackgroundAudioStop = "v1";
  for (const ev of ["pointerdown", "touchend", "click", "keydown"] as const) {
    window.addEventListener(ev, unlockAudio, { passive: true, capture: true });
  }
  // 画面復帰・フォーカス復帰でも割り込みから復旧させる。
  const revive = () => {
    if (document.visibilityState === "hidden") return;
    appHidden = false;
    unlockAudio();
  };
  const silence = () => {
    appHidden = true;
    for (const player of [...livePlayers]) player.pauseForBackground();
    if (sharedCtx && sharedCtx.state === "running") {
      void sharedCtx.suspend().catch(() => {});
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") silence();
    else revive();
  });
  window.addEventListener("pagehide", silence);
  window.addEventListener("pageshow", revive);
  window.addEventListener("focus", revive);
  // 見張り: 鳴っているはずのBGMが割り込みで止まっていたら
  // 2秒以内にresume／再開する（途中で切れたままにしない）。
  window.setInterval(() => {
    if (document.visibilityState === "hidden") return;
    let anyWanted = false;
    for (const player of livePlayers) {
      if (player.wanted) { anyWanted = true; break; }
    }
    if (!anyWanted) return;
    const ctx = audioCtx();
    if (ctx) resumeCtx(ctx);
    for (const player of [...livePlayers]) player.retry();
  }, 2000);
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
  private gainNode: GainNode | null = null;
  private element: HTMLAudioElement | null = null;
  private elementFade: number | null = null;
  private offset = 0;
  private startedAt = 0;
  // フェードアウト中のソース。すぐ再生に戻ったら止めずに
  // 音量だけ戻す（画面切替のたびに曲が切れて小さくなる防止）。
  private fading: { source: AudioBufferSourceNode; gain: GainNode } | null = null;
  private generation = 0;
  wanted = false;
  playing = false;
  private pendingFadeIn = 0; // nda-home-bgm-crossfade-v1
  onEnded: (() => void) | null = null;

  constructor(
    private url: string,
    private volume: number,
    private loop: boolean,
  ) {
    livePlayers.add(this);
  }

  // The element fallback cannot route through the music bus,
  // so master × music is folded into its volume directly and
  // refreshed whenever the player moves a slider.
  applyElementVolume(): void {
    if (this.element) {
      this.element.volume = Math.min(
        1,
        Math.max(0, this.effectiveVolume() * soundSettings.master * soundSettings.music),
      );
    }
  }

  // nda-futonchan-theme-v1: ダッキング込みの実効音量。
  effectiveVolume(): number {
    if (musicDuck && musicDuck.except !== this) {
      return this.volume * musicDuck.factor;
    }
    return this.volume;
  }

  // ダッキング開始／解除を鳴っている最中の音へ即反映する。
  applyDuck(): void {
    if (this.gainNode && sharedCtx) {
      const t = sharedCtx.currentTime;
      try {
        this.gainNode.gain.cancelScheduledValues(t);
        this.gainNode.gain.setValueAtTime(this.gainNode.gain.value, t);
        this.gainNode.gain.linearRampToValueAtTime(this.effectiveVolume(), t + 0.25);
      } catch {
        // Gain node already gone; next start uses effectiveVolume.
      }
    }
    if (this.element && this.elementFade === null) this.applyElementVolume();
  }

  play(fadeInSeconds = 0): void {
    if (fadeInSeconds > 0) this.pendingFadeIn = fadeInSeconds;
    this.wanted = true;
    if (audioHidden()) {
      pendingPlayers.add(this);
      return;
    }
    unlockAudio();
    if (this.playing) return;
    if (this.fading && sharedCtx) {
      const { source, gain } = this.fading;
      this.fading = null;
      const t = sharedCtx.currentTime;
      try {
        gain.gain.cancelScheduledValues(t);
        gain.gain.setValueAtTime(gain.gain.value, t);
        gain.gain.linearRampToValueAtTime(this.effectiveVolume(), t + 0.12);
        source.onended = () => {
          if (this.source !== source) return;
          this.source = null;
          this.gainNode = null;
          this.playing = false;
          this.offset = 0;
          if (!this.loop) {
            this.wanted = false;
            pendingPlayers.delete(this);
            this.onEnded?.();
          }
        };
        this.source = source;
        this.gainNode = gain;
        this.playing = true;
        pendingPlayers.delete(this);
        return;
      } catch {
        this.fading = null;
      }
    }
    if (this.element && this.elementFade !== null) {
      window.clearInterval(this.elementFade);
      this.elementFade = null;
      this.applyElementVolume();
      if (!this.element.paused) {
        this.playing = true;
        pendingPlayers.delete(this);
        return;
      }
    }
    const gen = ++this.generation;
    // nda-tutorial-gacha-bg-bgm-v1: 先読み済みならPromise待ちせず
    // その場で同期開始する（王国到着直後にすぐ鳴らす）。
    const ready = peekAudioBuffer(this.url);
    if (ready) { this.startBuffer(ready); return; }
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

  pause(fadeSeconds = 0.28): void {
    this.wanted = false;
    this.generation += 1;
    pendingPlayers.delete(this);
    if (this.source && sharedCtx) {
      // startedAtは開始オフセット分だけ過去にずらしてあるので、
      // 現在位置は差分そのもの（足すと再開位置が跳ぶ）。
      this.offset = sharedCtx.currentTime - this.startedAt;
      // BGMフェードアウト: 画面切替で曲がブツッと切れる
      // 違和感を消す。古いソースは短くフェードして止め、
      // すぐ次の曲が始まれば自然なクロスフェードになる。
      const source = this.source;
      const gain = this.gainNode;
      this.source = null;
      this.gainNode = null;
      if (gain) this.fading = { source, gain };
      source.onended = () => {
        if (this.fading?.source === source) this.fading = null;
      };
      const t = sharedCtx.currentTime;
      try {
        if (gain) {
          gain.gain.cancelScheduledValues(t);
          gain.gain.setValueAtTime(gain.gain.value, t);
          gain.gain.linearRampToValueAtTime(0, t + fadeSeconds); // nda-home-bgm-crossfade-v1
        }
        source.stop(t + fadeSeconds + 0.02);
      } catch {
        // Already stopped.
      }
    } else {
      this.stopSource();
    }
    if (this.element && !this.element.paused) {
      const element = this.element;
      if (this.elementFade !== null) window.clearInterval(this.elementFade);
      const startVolume = element.volume;
      let step = 0;
      this.elementFade = window.setInterval(() => {
        step += 1;
        element.volume = Math.max(0, startVolume * (1 - step / 6));
        if (step >= 6) {
          if (this.elementFade !== null) window.clearInterval(this.elementFade);
          this.elementFade = null;
          if (!this.wanted) element.pause();
          this.applyElementVolume();
        }
      }, 45);
    }
    this.playing = false;
  }

  // Called by the unlock gesture for players that were
  // waiting on a locked context.
  // 裏に回ったとき: <audio>フォールバックを止める
  // （WebAudio側は共有ctxのsuspendで止まる）。wantedは
  // 残すので、戻ってきたらretryで再開する。
  pauseForBackground(): void {
    if (this.elementFade !== null) {
      window.clearInterval(this.elementFade);
      this.elementFade = null;
    }
    if (this.element && !this.element.paused) this.element.pause();
  }

  retry(): void {
    // nda-dial-realdevice-v3: 鳴っている最中のプレイヤーには触らない。
    // ラチェット音のたびに全プレイヤーをretryしていたため、実機で
    // BGMが止まったり再開フェードで消えたように聞こえる経路があった。
    if (this.playing && this.source) return;
    if (!this.wanted || audioHidden()) return;
    if (sharedCtx) resumeCtx(sharedCtx);
    if (this.element && this.element.paused && !this.source) {
      this.applyElementVolume();
      void this.element.play().then(() => {
        this.playing = true;
        pendingPlayers.delete(this);
      }).catch(() => {
        this.playing = false;
        if (this.wanted) pendingPlayers.add(this);
      });
      return;
    }
    if (!this.playing) this.play();
  }

  private startBuffer(buffer: AudioBuffer): void {
    if (audioHidden()) { pendingPlayers.add(this); return; }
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
    // BGMフェードインは短く。長く0から上げると、再開の
    // たびに「勝手に音量が下がった」ように聞こえる。
    const fadeStart = ctx.currentTime;
    // nda-home-bgm-crossfade-v1: 曲切替時は長めにフェードイン。
    const fadeIn = this.pendingFadeIn;
    this.pendingFadeIn = 0;
    const from = fadeIn > 0 ? 0 : this.offset > 0 ? this.effectiveVolume() * 0.85 : this.effectiveVolume() * 0.4;
    gain.gain.setValueAtTime(from, fadeStart);
    gain.gain.linearRampToValueAtTime(this.effectiveVolume(), fadeStart + (fadeIn > 0 ? fadeIn : 0.18));
    this.gainNode = gain;
    source.connect(gain);
    // Through the music bus: 設定のマスター／音楽音量が効く。
    ensureBuses(ctx);
    gain.connect(musicBus ?? ctx.destination);
    source.onended = () => {
      if (this.source !== source) return;
      this.source = null;
      this.gainNode = null;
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
    if (ctxNeedsResume(ctx)) {
      // Still locked/interrupted: unlock + watchdog retry.
      pendingPlayers.add(this);
    } else {
      pendingPlayers.delete(this);
    }
  }

  private startElement(): void {
    if (audioHidden()) { pendingPlayers.add(this); return; }
    try {
      if (!this.element) {
        this.element = new Audio(this.url);
        this.element.loop = this.loop;
        this.applyElementVolume();
        this.element.preload = "auto";
        this.element.addEventListener("ended", () => {
          this.playing = false;
          if (!this.loop) {
            this.wanted = false;
            this.onEnded?.();
          }
        });
      }
      if (this.elementFade !== null) {
        window.clearInterval(this.elementFade);
        this.elementFade = null;
      }
      this.element.muted = false;
      // 再開時は音量を0に戻さない（音量低下に聞こえるため）。
      if (this.element.currentTime === 0) this.element.volume = 0;
      else this.applyElementVolume();
      void this.element
        .play()
        .then(() => {
          this.playing = true;
          pendingPlayers.delete(this);
          const element = this.element;
          if (!element) return;
          const target = Math.min(
            1,
            Math.max(0, this.effectiveVolume() * soundSettings.master * soundSettings.music),
          );
          let step = 0;
          if (this.elementFade !== null) window.clearInterval(this.elementFade);
          this.elementFade = window.setInterval(() => {
            step += 1;
            if (this.wanted) element.volume = target * Math.min(1, step / 12);
            if (step >= 12) {
              if (this.elementFade !== null) window.clearInterval(this.elementFade);
              this.elementFade = null;
              this.applyElementVolume();
            }
          }, 50);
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
    if (this.fading) {
      const fading = this.fading;
      this.fading = null;
      fading.source.onended = null;
      try { fading.source.stop(); } catch { /* already stopped */ }
    }
    if (this.source) {
      const source = this.source;
      this.source = null;
      this.gainNode = null;
      source.onended = null;
      try {
        source.stop();
      } catch {
        // Already stopped.
      }
    }
  }
}

// Retro blips (player request 2026-12-16): tutorial text
// types out one character at a time with a ポコポコ blip,
// and CP gains count up with rising coin ticks. Square /
// triangle waves only — dot-game sound, no files needed.
function blip(freq: number, dur: number, type: OscillatorType, peak: number, glideTo?: number) {
  if (audioHidden()) return;
  const ctx = audioCtx();
  if (!ctx || ctx.state !== "running") return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
  g.gain.setValueAtTime(peak, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g);
  g.connect(seBus(ctx));
  osc.start(t);
  osc.stop(t + dur + 0.02);
}
let blipStep = 0;
export function playTypeBlip() {
  blipStep = (blipStep + 1) % 4;
  blip(660 + blipStep * 60, 0.045, "square", 0.035, 440 + blipStep * 40);
}
export function playCoinTick(progress: number) {
  const f = 880 * Math.pow(2, Math.min(1, Math.max(0, progress)) * 1.5);
  blip(f, 0.07, "triangle", 0.09, f * 1.5);
}
// nda-gacha-tap-instant-v1: ファイル効果音（MP3）をSEバスで鳴らす。
// 設定のマスター／効果音音量が効き、裏に回っている間は鳴らさない。
// 同じ音の連打では前の再生を止めてから鳴らし直し、重ねない。
// 先読み済みならPromiseを待たず押した瞬間に同期で鳴らす（0秒反応）。
const activeFileSe = new Map<string, AudioBufferSourceNode>();
export function playFileSe(url: string, volume = 0.9, maxSeconds = 0, playbackRate = 1): void { // nda-dial-heavy-feel-v1
  if (audioHidden()) return;
  const ctx = audioCtx();
  if (!ctx) return;
  // nda-dial-realdevice-v3: 鳴っている間は解錠処理を繰り返さない。
  // unlockAudioは全プレイヤーのretryを伴うので、ダイヤルの
  // ラチェット音（高頻度）で毎回呼ぶとBGM再生を揺らしていた。
  // 割り込みで止まっている時だけ解錠・再開する。
  if (ctx.state !== "running") unlockAudio();
  const start = (buffer: AudioBuffer) => {
    if (audioHidden()) return;
    const c = audioCtx();
    if (!c) return;
    try {
      const prev = activeFileSe.get(url);
      if (prev) {
        try { prev.stop(); } catch { /* already stopped */ }
        activeFileSe.delete(url);
      }
      const src = c.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.value = Math.min(1.5, Math.max(0.5, playbackRate)); // nda-dial-heavy-feel-v1
      activeFileSe.set(url, src);
      src.onended = () => {
        if (activeFileSe.get(url) === src) activeFileSe.delete(url);
      };
      const gain = c.createGain();
      const v = Math.min(1, Math.max(0, volume));
      gain.gain.value = v;
      src.connect(gain);
      gain.connect(seBus(c));
      if (maxSeconds > 0 && buffer.duration > maxSeconds) {
        const t0 = c.currentTime;
        const fade = Math.min(0.06, maxSeconds / 3);
        gain.gain.setValueAtTime(v, t0 + maxSeconds - fade);
        gain.gain.linearRampToValueAtTime(0, t0 + maxSeconds);
        src.start(t0, 0, maxSeconds + 0.02);
      } else {
        src.start(c.currentTime);
      }
    } catch {
      // SE is best-effort.
    }
  };
  const ready = peekAudioBuffer(url);
  if (ready) { start(ready); return; }
  void loadAudioBuffer(url).then((buffer) => { if (buffer) start(buffer); });
}
export function playCoinFanfare() {
  const ctx = audioCtx();
  if (!ctx || ctx.state !== "running") return;
  [1318.5, 1567.98, 2093, 2637].forEach((f, i) => {
    window.setTimeout(() => blip(f, 0.28, "triangle", 0.11), i * 70);
  });
}
