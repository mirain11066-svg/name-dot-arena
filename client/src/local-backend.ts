// Browser-local backend for the GitHub Pages build when no
// free server is connected yet (config.js apiBase is empty).
//
// Single-player works fully and saves in localStorage:
// summoning (fixed characters resolve exactly as on the
// server; original names use the same deterministic generator
// the server falls back to — the AI name-reading / AI design
// are Muse-only, while the illustration is a real generated
// picture the browser makes through the free Pollinations
// image service and keeps in IndexedDB, awaited to
// completion before the card is output — never a stand-in),
// collection, decks, quests, the その他 hub （メール /
// あいことば / キャンペーン), CPU battles and the rank
// ladder numbers. Online versus （だれかと) needs the
// standalone server: connect one by setting apiBase in
// config.js (see README.md).
//
// This file only exists in the GitHub export; inside Muse the
// real server actions answer every call.

import {
  applySushiDesign,
  canonicalNameFor,
  generateFromName,
  normalizeRarity,
  normalizeOriginalSkills,
  stripCardTextFields,
  remapOriginalStoredHp,
  randomEnemyName,
  spRarityForCard,
  SPECIAL_ENEMY_NAMES,
  type GeneratedCard,
} from "../../server/src/generate";
import { SUMMON_NAME_COLLISIONS } from "../../server/src/collisions";
import { DATA_STATS } from "../../server/src/data-stats";
import { CHECK_SUMMARY } from "../../server/src/check-summary";
import {
  CAMPAIGN_DEFS,
  LIMITED_CARD,
  MAIL_DEFS,
  MISSION_DEFS,
  allMissionDefs, nameMissionProgress, // nda-name-mission-v1
  missionClaimKey,
  missionCountPrefix,
  missionDayKey,
  STORY_REWARDS,
  storyRewardKey,
  findPassword,
  isLimitedCardName,
  mailPresentKey,
  mailReadKey,
  passwordKey,
} from "../../server/src/extras";
import { sorcerer20261228Card } from "../../server/src/cards/sorcerer-20261228"; // nda-sorcerer-mission-v1
import { nemurin20261230Card } from "../../server/src/cards/nemurin-20261230"; // nda-nemurin-mission-v1
import {
  ART_BOX,
  artBoxRemaining,
  pickArtBoxEntry,
  pickArtBoxEntryRelaxed, // nda-orica-art-reliable-v1
} from "../../server/src/art-box";
import { BOX_ART } from "../../client/src/art/art-box";
import {
  expAward, levelFromExp, levelProgress, titleById, PLAYER_TITLES,
} from "../../server/src/player-level";
import { parseWorkTitleId, workTitleProgress, WORK_BY_SPECIES } from "../../server/src/work-titles";
import { getNetConsent } from "./net-consent"; // nda-net-consent-v1

interface StoredCard extends GeneratedCard {
  id: number;
  serial: number;
  certCode: string;
  wins: number;
  losses: number;
  createdAt: string;
  artUrl: string | null;
  // オリジナルイラスト箱から取り出した絵のID (box001…)。割り当ては
  // Store.boxClaims に名前キーで残り、同じ名前は同じ絵に固定される。
  boxArtId?: string | null;
  premium?: boolean;
  effectSleeve?: "heart" | "star" | "sound" | null; // nda-effect-sleeve-v1 / nda-sound-sleeve-v1
  atkBoost?: number;
  defBoost?: number;
  spdBoost?: number;
}

interface StoredDeck {
  id: number;
  name: string;
  cardIds: number[];
  itemIds: number[];
  updatedAt: string;
}

interface Store {
  cards: StoredCard[];
  decks: StoredDeck[];
  claimedQuests: string[];
  coins: number;
  userId: string;
  playerName: string | null;
  avatarId: string | null;
  rankRate: number;
  rankWins: number;
  rankLosses: number;
  rankStreak: number;
  nextId: number;
  // オリジナルイラスト箱の割り当て記録: カード名 -> boxID。
  // 一度割り当てた絵は未使用箱に戻らず、別の名前に流用されない。
  // 完全初期化では消える。
  boxClaims?: Record<string, string>;
  // ガチャチケット枚数と最後に毎日付与した日のJST 0時ms。
  tickets?: number;
  ticketsDay?: number;
  premiumSeals?: number;
  powerFruits?: number;
  resetFruits?: number;
  defFruits?: number;
  spdFruits?: number;
  eireiDrops?: number; // nda-eirei-shizuku-v1
  rainbowCrystals?: number; // nda-rainbow-crystal-v1
  heartSleeves?: number; // nda-effect-sleeve-v1
  starSleeves?: number;
  soundSleeves?: number; // nda-sound-sleeve-v1
  // プレイヤーレベル・称号 (nda-player-level-v1)
  playerExp?: number;
  titleId?: string | null;
  // ローカル保存時の週間ランキングスコア。完全初期化でも残す。
  scoreAttack?: Record<string, { name: string; score: number }>;
  // マイコレ (nda-mycolle-v1) ローカル保存。
  myColle?: {
    visibility: "private" | "friend" | "public";
    unlockedBgs: string[];
    nextId: number;
    collections: {
      id: number; name: string; bgId: string;
      visibility: "private" | "friend" | "public";
      cards: StoredCard[]; updatedAt: number;
      likes: string[]; saves: string[];
      comments: { id: number; userId: string; name: string; text: string; createdAt: number }[];
    }[];
  };
}

const KEY = "nda:local-store:v1";
const CP_BY_RARITY: Record<string, number> = {
  normal: 10, rare: 20, sr: 40, ultra: 80, legend: 150, lr: 500,
};

const QUEST_DEFS = [
  { key: "collect10", title: "カードを10枚集める", kind: "cards", target: 10, rewardCoins: 0, rewardLabel: "SPサモンの解放" },
  { key: "wins5", title: "バトルで5勝する", kind: "wins", target: 5, rewardCoins: 500, rewardLabel: "500ジュエル" },
  { key: "collect30", title: "カードを30枚集める", kind: "cards", target: 30, rewardCoins: 1000, rewardLabel: "1000ジュエル" },
  { key: "wins20", title: "バトルで20勝する", kind: "wins", target: 20, rewardCoins: 2000, rewardLabel: "2000ジュエル" },
  { key: "collect60", title: "カードを60枚集める", kind: "cards", target: 60, rewardCoins: 3000, rewardLabel: "3000ジュエル" },
] as const;

function newUserId(): string {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  const chars = [...bytes].map((b) => alphabet[b % alphabet.length]).join("");
  return `NDA-${chars.slice(0, 4)}-${chars.slice(4)}`;
}

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = { ...fresh(), ...(JSON.parse(raw) as Store) };
      // nda-sp-abolish-v1: owned legacy SP/SPLR/super -> SSR/LR/SR.
      for (const c of s.cards ?? []) c.rarity = normalizeRarity(c.rarity);
      for (const col of s.myColle?.collections ?? [])
        for (const c of col.cards ?? []) c.rarity = normalizeRarity(c.rarity);
      // nda-ex-jane-formal-v1: 暫定仕様でEX化済みの所持カードを
      // 乃木憂助正式仕様へ寄せる（Lv・ドーピング値は保持）。
      const fixJaneEx = (c: StoredCard) => {
        if (c.appearance?.species !== "zzjane-ex") return;
        Object.assign(c, {
          epithet: "パッションの舞踏者", hp: 1045, atk: 48, def: 38, spd: 50,
          elementId: "brave", subElementId: "dark",
          skill1Name: "サルコウジャンプ", skill1Power: 288, skill1Element: "brave",
          skill1Desc: "サルコウジャンプで相手1体へ近距離から跳びかかる。30%の確率で相手をひるみ状態にする。",
          skill2Name: "ファイナルカーテン", skill2Power: 140, skill2Element: "dark",
          skill2Desc: "ファイナルカーテンで敵全体へ遠距離から斬り込み、それぞれ10%の確率で混乱状態にする。使った後は2ターン使えない。",
          abilityName: "パッション",
          abilityDesc: "自分の攻撃がヒットした時、30%の確率で自分のこうげきとすばやさが1段階上がる。",
        });
      };
      for (const c of s.cards ?? []) fixJaneEx(c);
      for (const col of s.myColle?.collections ?? [])
        for (const c of col.cards ?? []) fixJaneEx(c);
      return s;
    }
  } catch {
    // Corrupt / unavailable storage: start fresh in memory.
  }
  return fresh();
}

function fresh(): Store {
  return {
    cards: [], decks: [], claimedQuests: [], coins: 0,
    userId: newUserId(), playerName: null, avatarId: null,
    rankRate: 1000, rankWins: 0, rankLosses: 0, rankStreak: 0,
    nextId: 1, boxClaims: {},
  };
}

let store: Store | null = null;
function db(): Store {
  if (!store) store = load();
  return store;
}
function save(): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(db()));
  } catch {
    // Storage full/blocked: keep playing in memory.
  }
}

function makeCertCode(id: number, name: string): string {
  let h = 0x811c9dc5;
  const s = `${id}:${name}`;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  const code = (h >>> 0).toString(36).toUpperCase().padStart(7, "0").slice(0, 6);
  return `NC-${code}-${String(id).padStart(4, "0")}`;
}

const RANK_TIERS = [
  { min: 1000, name: "ビギナー級" }, { min: 1200, name: "ルーキー級" },
  { min: 1400, name: "ブロンズ級" },
  { min: 1550, name: "シルバー級" }, { min: 1700, name: "ゴールド級" },
  { min: 1850, name: "プラチナ級" }, { min: 2000, name: "ダイヤモンド級" },
  { min: 2150, name: "マスター級" }, { min: 2300, name: "グランドマスター級" },
];

function rankStanding(rate: number) {
  let idx = 0;
  for (let i = 0; i < RANK_TIERS.length; i++) if (rate >= RANK_TIERS[i]!.min) idx = i;
  const tier = RANK_TIERS[idx]!;
  const next = RANK_TIERS[idx + 1];
  let subRank = "V";
  if (next) {
    const p = (rate - tier.min) / (next.min - tier.min);
    subRank = p >= 4 / 5 ? "I" : p >= 3 / 5 ? "II" : p >= 2 / 5 ? "III" : p >= 1 / 5 ? "IV" : "V";
  }
  return {
    tier: tier.name,
    subRank,
    position: rate >= 2150 ? Math.max(1, Math.round(30000 * Math.exp(-(rate - 1000) / 450))) : 0,
  };
}

// nda-ex-rare-v1 / nda-next-original-v1 (2026-12-30 未來指示):
// EX化可能なカードが稀(2%)に出る。あいことば「へんしん/変身」
// 「EX」で次に引くオリジナルカードが確定する。EXイラストは
// exArt フラグで同時に適用され、EX化時に絵へEX演出が乗る。
export const NEXT_TRANSFORM_KEY = "next-original-transform-v1";
export const NEXT_EX_KEY = "next-original-ex-v1";
export const EX_RARE_RATE = 0.02;
export function applyExRareAndNextFlags(s: Store, card: any, isOriginal: boolean, isNew: boolean): void {
  if (!card || card.classId === "item") return;
  const app = { ...(card.appearance ?? {}) } as any;
  let changed = false;
  // nda-transform-new-only-v1: 所持済み再召喚では消費せず既存
  // アビリティ（EX化済み含む）を上書きしない。新規入手時だけ。
  if (isOriginal && isNew && s.claimedQuests.includes(NEXT_TRANSFORM_KEY)) {
    s.claimedQuests = s.claimedQuests.filter((k) => k !== NEXT_TRANSFORM_KEY);
    card.abilityName = "覚醒";
    card.abilityDesc = "HPが半分以下になると変身し、別のイラスト・ステータス・アビリティ・わざを持つ覚醒カードになる。残りHPは引き継ぐ。";
    changed = true;
  }
  if (isOriginal && s.claimedQuests.includes(NEXT_EX_KEY)) {
    s.claimedQuests = s.claimedQuests.filter((k) => k !== NEXT_EX_KEY);
    app.exPossible = true; app.exArt = true; changed = true;
  } else if (isNew && !app.exPossible && Math.random() < EX_RARE_RATE) {
    app.exPossible = true; app.exArt = true; changed = true;
  }
  if (changed) card.appearance = app;
}
export function genericExBoost(card: any): any {
  const base = {
    epithet: card.epithet, hp: card.hp, atk: card.atk, def: card.def, spd: card.spd,
    skill1Name: card.skill1Name, skill1Power: card.skill1Power, skill1Desc: card.skill1Desc,
    skill2Name: card.skill2Name, skill2Power: card.skill2Power, skill2Desc: card.skill2Desc,
    abilityName: card.abilityName, abilityDesc: card.abilityDesc,
  };
  // nda-ex-no-weaken-v1: 上限で例外ステータスを下げない。
  // 固定カード（speciesあり）は固有判定維持のため技名不変。
  const isFixed = !!(card.appearance as any)?.species;
  return {
    ...card,
    epithet: `EX・${card.epithet}`,
    hp: Math.max(card.hp, Math.min(card.rarity === "lr" ? 1400 : 1300, card.hp + 60)),
    atk: Math.max(card.atk, Math.min(60, card.atk + 4)),
    def: Math.max(card.def ?? 30, Math.min(60, (card.def ?? 30) + 4)),
    spd: Math.max(card.spd, Math.min(70, card.spd + 4)),
    skill1Name: isFixed ? card.skill1Name : `EX・${card.skill1Name}`,
    skill1Power: card.skill1Power > 0 ? Math.max(card.skill1Power, Math.min(300, card.skill1Power + 20)) : card.skill1Power,
    skill2Name: card.skill2Name && !isFixed ? `EX・${card.skill2Name}` : card.skill2Name,
    skill2Power: card.skill2Power > 0 ? Math.max(card.skill2Power, Math.min(300, card.skill2Power + 15)) : card.skill2Power,
    abilityDesc: `${card.abilityDesc ?? ""}毎ターン終了時、HPが40回復する。`,
    appearance: { ...(card.appearance ?? {}), exPossible: true, exArt: true, exForm: true, exUnlocked: true, exBase: base },
  };
}
function insertCard(gen0: GeneratedCard): StoredCard {
  const gen = stripCardTextFields(gen0); // nda-internal-text-strip-v1 保存前に落とす
  const s = db();
  const id = s.nextId++;
  const card: StoredCard = {
    ...gen, id, serial: id, certCode: makeCertCode(id, gen.name),
    wins: 0, losses: 0, createdAt: new Date().toISOString(), artUrl: null,
  };
  s.cards.push(card);
  return card;
}

// ---- オリジナルイラスト箱 ----
// Original summons first take the best-matching unused
// pre-made illustration out of the box (server/src/art-box.ts)
// instead of generating a new picture through the free image
// service; generation is only for names the box cannot cover.
function withBoxArt(card: StoredCard): StoredCard {
  // nda-ceruledge-art-v2: 固定絵 (speciesあり) のカードに
  // 箱絵をartUrlとして被せない。所持ソウブレイズの旧絵が
  // boxArtId経由で残るのを防ぎ、新絵を表示する。
  if (card.appearance.species || card.appearance.customArtInstruction) return card; // nda-orica-custom-art-v1
  const src = card.boxArtId ? BOX_ART[card.boxArtId]?.src : undefined;
  return src ? { ...card, artUrl: src } : card;
}

function ensureBoxArt(card: StoredCard, relaxed = false): StoredCard {
  // nda-orica-art-reliable-v1: relaxedは全生成枯渇後の最終手段。
  if (card.classId === "item" || card.appearance.species || (!relaxed && card.appearance.customArtInstruction)) return card; // nda-orica-custom-art-v1
  if (card.boxArtId) return card;
  const s = db();
  s.boxClaims ??= {};
  const prior = s.boxClaims[card.name];
  if (prior) {
    card.boxArtId = prior;
    save();
    return card;
  }
  if (card.artUrl) return card;
  const entry = (relaxed ? pickArtBoxEntryRelaxed : pickArtBoxEntry)(
    {
      name: card.name,
      epithet: card.epithet,
      classId: card.classId,
      elementId: card.elementId,
      subElementId: card.subElementId,
      skill1Element: card.skill1Element,
      skill2Element: card.skill2Element,
      form: card.appearance.form ?? "humanoid",
      primaryColor: card.appearance.primary,
    },
    new Set(Object.values(s.boxClaims)),
  );
  if (!entry) return card;
  s.boxClaims[card.name] = entry.id;
  card.boxArtId = entry.id;
  save();
  return card;
}

function questProgress() {
  const s = db();
  return { cards: s.cards.length, wins: s.cards.reduce((a, c) => a + c.wins, 0) };
}

const ONLINE_ERROR =
  "オンライン対戦にはサーバーが必要です。config.js の apiBase に無料サーバーのURLを設定してください";

// nda-net-consent-v1: 外部通信を拒否して端末内で遊ぶ形では、
// 世界唯一所有の確認はできない代わりに、端末内だけの所有
// として新規カードを確定できる（サーバー側の所有権・台帳
// には一切触れない）。通信ONへ切り替えるとサーバー側
// セーブで遊ぶ形になり、端末内カードは移らない。
function offlineLocalOnly(): boolean {
  return getNetConsent() === "no";
}

// ガチャチケット: 毎日ログイン（JST日付変更後の初アクセス）
// で100枚付与、新規ガチャ1回で1枚消費（所持済み無料）。
function jstDayStartLocal(now = Date.now()): number {
  const DAY = 24 * 60 * 60 * 1000;
  return now - (((now - 15 * 60 * 60 * 1000) % DAY) + DAY) % DAY;
}
function settleTickets(s: Store): number {
  const today = jstDayStartLocal();
  if (s.ticketsDay !== today) {
    s.tickets = Math.max(0, s.tickets ?? 0) + 100;
    s.ticketsDay = today;
    save();
  }
  return s.tickets ?? 0;
}

// ミッション進捗（nda-mission-v1、サーバーと同じ算出）
function missionProgressLocal(s: Store): Record<string, number> {
  const dayStart = jstDayStartLocal();
  const countPrefix = (prefix: string) => s.claimedQuests.filter((k) => k.startsWith(prefix)).length;
  return {
    login: 1,
    cardsToday: s.cards.filter((c) => Date.parse(c.createdAt) >= dayStart).length,
    battlesToday: countPrefix(missionCountPrefix("battlesToday")),
    winsToday: countPrefix(missionCountPrefix("winsToday")),
    cards: s.cards.length,
    cardWins: s.cards.reduce((a, c) => a + c.wins, 0),
    rankWins: s.rankWins,
    decks: s.decks.length,
    premium: s.cards.filter((c: any) => c.premium).length,
    scorePlays: countPrefix("mission-count:scorePlays:all:"),
    movesUsed: s.claimedQuests.filter((k) => k.startsWith("mission-count:movesUsed:all:")).reduce((a, k) => a + (Number(k.split(":").pop()) || 0), 0), // nda-sorcerer-mission-v1
    ...nameMissionProgress(s.cards.map((c) => ({ name: c.name, rarity: c.rarity, createdAtMs: Date.parse(c.createdAt) || 0 })), dayStart), // nda-name-mission-v1
    tutorial: s.claimedQuests.includes("tutorial-complete-v1") || s.claimedQuests.includes(storyRewardKey(1)) || (s.decks.length >= 1 && s.cards.some((c) => c.wins > 0)) ? 1 : 0, // nda-nemurin-mission-v1
  };
}
function missionViewLocal(def: (typeof MISSION_DEFS)[number], s: Store) {
  const progress = missionProgressLocal(s);
  const raw = progress[def.metric] ?? 0;
  const claimed = s.claimedQuests.includes(missionClaimKey(def));
  return {
    id: def.id, kind: def.kind, title: def.title,
    value: Math.min(raw, def.target), target: def.target,
    rewardLabel: def.rewardLabel, done: raw >= def.target,
    // nda-mission-reward-icon-v1
    rewardKind: def.rewardGachaSkin ? "gachaSkin" : def.rewardCardName || def.limitedCard ? "card" : def.tickets > 0 ? "tickets" : "cp", // nda-gacha-skin-ozora-v1
    rewardAmount: def.tickets > 0 ? def.tickets : def.cp,
    rewardCardName: def.rewardCardName ?? (def.limitedCard ? LIMITED_CARD.name : null),
    rewardCardSpecies: def.rewardCardSpecies ?? null,
    claimed, claimable: raw >= def.target && !claimed,
  };
}


// ---- マイコレ (nda-mycolle-v1) ローカル ----
const MYCOLLE_DEFAULT_BGS_LOCAL = [
  "castle", "library", "sakura", "aurora", "beach",
  "autumn", "sunset", "rainbow", "ruins", "sky",
];
const MYCOLLE_CHEST_BGS_LOCAL: Record<string, string> = {
  deepsea: "深海宮殿", volcano: "溶岩火山", prism: "虹プリズム",
  treasure: "宝物庫", moonforest: "月夜の森", space: "宇宙",
};
function myColleLocal(s: Store) {
  if (!s.myColle) {
    s.myColle = { visibility: "friend", unlockedBgs: [], nextId: 1, collections: [] };
  }
  return s.myColle;
}
function myColleLocalUnlocked(s: Store): string[] {
  return [...MYCOLLE_DEFAULT_BGS_LOCAL, ...myColleLocal(s).unlockedBgs];
}
function myColleLocalState() {
  const s = db();
  const m = myColleLocal(s);
  // nda-mycolle-bg-lock-v1: 未入手の宝箱背景が設定済みでも
  // 絵・名前を出さないよう bgId を "locked" に伏せる。
  const unlocked = new Set(myColleLocalUnlocked(s));
  return {
    likeTicketInbox: 0,
    mine: m.collections.map((c) => ({
      id: c.id, ownerId: s.userId,
      ownerName: s.playerName ?? "プレイヤー",
      ownerAvatarId: s.avatarId,
      ownerLevel: levelFromExp(s.playerExp ?? 0),
      ownerTitleId: titleById(s.titleId).id,
      ownerTitleName: titleById(s.titleId).name,
      name: c.name,
      bgId: unlocked.has(c.bgId) ? c.bgId : "locked",
      visibility: c.visibility,
      cards: c.cards,
      likeCount: c.likes.length, commentCount: c.comments.length,
      saveCount: c.saves.length,
      liked: c.likes.includes(s.userId),
      saved: c.saves.includes(s.userId),
      mine: true, updatedAt: c.updatedAt,
    })),
    unlockedBgs: myColleLocalUnlocked(s),
    profileVisibility: m.visibility,
    myName: s.playerName ?? "プレイヤー",
    myAvatarId: s.avatarId,
    myId: s.userId,
    maxCollections: 20, maxCards: 90,
  };
}
function rollMyColleChestLocal(force = false): { bgId: string; bgName: string } | null {
  const s = db();
  const m = myColleLocal(s);
  const locked = Object.keys(MYCOLLE_CHEST_BGS_LOCAL)
    .filter((id) => !m.unlockedBgs.includes(id));
  if (locked.length === 0 || (!force && Math.random() >= 0.2)) return null;
  const bgId = locked[Math.floor(Math.random() * locked.length)]!;
  m.unlockedBgs.push(bgId);
  return { bgId, bgName: MYCOLLE_CHEST_BGS_LOCAL[bgId]! };
}


// nda-victory-chest-v1 (local mirror)
function rollVictoryChestLocal() {
  // nda-victory-chest-v2: 勝利時は最低でも木の宝箱が毎回出る
  const s = db();
  const tiers = [
    { kind: "wood", label: "木の宝箱", w: 40, cpMin: 30, cpMax: 50, tickets: 3, rare: 0 },
    { kind: "copper", label: "銅の宝箱", w: 25, cpMin: 30, cpMax: 80, tickets: 5, rare: 1 },
    { kind: "silver", label: "銀の宝箱", w: 15, cpMin: 60, cpMax: 120, tickets: 10, rare: 2 },
    { kind: "gold", label: "金の宝箱", w: 10, cpMin: 100, cpMax: 200, tickets: 20, rare: 3 },
    { kind: "purple", label: "紫の宝箱", w: 6, cpMin: 350, cpMax: 430, tickets: 30, rare: 4 },
    { kind: "gradient", label: "ミスリルの宝箱", w: 4, cpMin: 800, cpMax: 1200, tickets: 50, rare: 5 },
  ];
  let roll = Math.random() * 100;
  const firstTier = tiers.find((t) => (roll -= t.w) < 0) ?? tiers[0]!;
  // nda-chest-kakuen-v1: 10%で確変（3回目のタップで演出）。
  // まず1ランクアップ、2ランク以上アップする確率は元の
  // レアリティが高いほど低い。中身はアップ後のレアリティで確定。
  let tier = firstTier;
  if (firstTier.rare < 5 && Math.random() < 0.1) {
    tier = tiers[firstTier.rare + 1]!;
    const extraP = [0.45, 0.35, 0.25, 0.16, 0.08][firstTier.rare] ?? 0;
    while (tier.rare < 5 && Math.random() < extraP) tier = tiers[tier.rare + 1]!;
  }
  const kakuen = tier.rare > firstTier.rare ? { kakuenKind: tier.kind, kakuenLabel: tier.label } : {};
  const r = tier.rare;
  const rewards = [
    { k: "cp", w: 46 - r * 6 }, { k: "item", w: 12 + r }, { k: "monster", w: 10 + r * 2 },
    { k: "ticket", w: 14 }, { k: "title", w: 1 + r * 2 }, { k: "homeBg", w: 2 + r * 2 },
    { k: "homeBgm", w: 2 + r * 2 }, { k: "battleBgm", w: 2 + r * 2 }, { k: "mycolle", w: 4 + r * 2 }, { k: "gachaSkin", w: 2 + r * 2 }, // nda-gacha-skin-yumehyou-v1 nda-obtain-popup-v1
  ];
  roll = Math.random() * rewards.reduce((a, x) => a + x.w, 0);
  const rewardKind = (rewards.find((r) => (roll -= r.w) < 0) ?? rewards[0]!).k;
  const base = { kind: firstTier.kind, label: firstTier.label, ...kakuen }; // nda-chest-kakuen-v1
  if (rewardKind === "ticket") {
    settleTickets(s); s.tickets = (s.tickets ?? 0) + tier.tickets;
    return { ...base, rewardKind, rewardLabel: `ガチャチケット×${tier.tickets}`, rewardValue: String(tier.tickets) };
  }
  if (rewardKind === "title" && !s.claimedQuests.includes("chest-title-lucky")) {
    s.claimedQuests.push("chest-title-lucky"); s.titleId = "lucky";
    return { ...base, rewardKind, rewardLabel: "称号「ラッキーマン」", rewardValue: "lucky" };
  }
  // nda-chest-owned-bg-bgm-v1: 所持済み背景・BGMは再抽選しない
  if (rewardKind === "homeBg") {
    const opts = [{ v: "bright", n: "明るい城下町" }, { v: "castle", n: "城下町" }, { v: "none", n: "白" }, { v: "moonlight", n: "ムーンライトヒル" }]; // nda-home-bg-moonlight-hill-v1
    const unowned = opts.filter((o) => !s.claimedQuests.includes(`chest-homebg-${o.v}`));
    if (unowned.length) {
      const o = unowned[Math.floor(Math.random() * unowned.length)]!;
      s.claimedQuests.push(`chest-homebg-${o.v}`);
      return { ...base, rewardKind, rewardLabel: `ホーム背景「${o.n}」`, rewardValue: o.v };
    }
  }
  if (rewardKind === "homeBgm") {
    const names = ["いつもの曲","Forget-Me-Not","Spell And Hearth","コンビニコーヒー","Midnight BGM","Firefly Stream","ChillLofi"];
    const unowned = names.map((n, i) => ({ n, i })).filter((x) => !s.claimedQuests.includes(`chest-homebgm-${x.i}`));
    if (unowned.length) {
      const x = unowned[Math.floor(Math.random() * unowned.length)]!;
      s.claimedQuests.push(`chest-homebgm-${x.i}`);
      return { ...base, rewardKind, rewardLabel: `ホームBGM「${x.n}」`, rewardValue: String(x.i) };
    }
  }
  if (rewardKind === "battleBgm") { // nda-obtain-popup-v1: バトルBGMも宝箱から入手（未所持だけ・設定へ反映）
    const names = ["バトルBGM1","バトルBGM2","Battle Theme I","Retro Game Music Level 1","a_song","Peritune RetroRPG Battle"];
    const unowned = names.map((n, i) => ({ n, i })).filter((x) => !s.claimedQuests.includes(`chest-battlebgm-${x.i}`));
    if (unowned.length) {
      const x = unowned[Math.floor(Math.random() * unowned.length)]!;
      s.claimedQuests.push(`chest-battlebgm-${x.i}`);
      return { ...base, rewardKind, rewardLabel: `バトルBGM「${x.n}」`, rewardValue: String(x.i) };
    }
  }
  if (rewardKind === "gachaSkin") { // nda-gacha-skin-yumehyou-v1
    const opts = [{ v: "yumehyou", n: "夢氷のガチャ" }, { v: "yuumon", n: "幽紋のガチャ" }]; // nda-gacha-skin-yuumon-v1
    const unowned = opts.filter((o) => !s.claimedQuests.includes(`chest-gachaskin-${o.v}`));
    if (unowned.length) {
      const o = unowned[Math.floor(Math.random() * unowned.length)]!;
      s.claimedQuests.push(`chest-gachaskin-${o.v}`);
      return { ...base, rewardKind, rewardLabel: `ガチャスキン「${o.n}」`, rewardValue: o.v };
    }
  }
  if (rewardKind === "mycolle") {
    const bg = rollMyColleChestLocal(true);
    if (bg) return { ...base, rewardKind, rewardLabel: `マイコレ背景「${bg.bgName}」`, rewardValue: bg.bgId };
  }
  if (rewardKind === "monster" || rewardKind === "item") {
    const owned = new Set(s.cards.filter((c) => rewardKind === "item" ? c.classId === "item" : c.classId !== "item").map((c) => c.name)); // nda-sp-same-name-v1
    const pool = rewardKind === "monster" ? SPECIAL_ENEMY_NAMES : ["回復ポーション","きずぐすり","毒薬","解毒剤","蘇生の羽根","爆弾","鉄の盾","疾風の羽根","力の指輪","守りのお守り"];
    for (let t = 0; t < 40; t++) {
      const name = pool[Math.floor(Math.random() * pool.length)]!;
      const gen0 = generateFromName(name);
      if (owned.has(gen0.name)) continue;
      if (rewardKind === "monster" && !gen0.appearance.species) continue;
      const gen = rewardKind === "item" ? { ...gen0, classId: "item", rarity: spRarityForCard(gen0), appearance: { ...gen0.appearance, species: "" } } : gen0; // nda-sp-rarity-lr-v1
      s.cards.push({ ...gen, id: s.nextId, serial: s.nextId, certCode: "", wins: 0, losses: 0, createdAt: new Date().toISOString() } as StoredCard);
      s.nextId++;
      return { ...base, rewardKind, rewardLabel: `${rewardKind === "item" ? "SP" : "モンスター"}「${gen.name}」`, rewardValue: gen.name };
    }
  }
  const cpAmt = tier.cpMin + Math.floor(Math.random() * (tier.cpMax - tier.cpMin + 1));
  s.coins += cpAmt;
  return { ...base, rewardKind: "cp", rewardLabel: `${cpAmt}ジュエル`, rewardValue: String(cpAmt) };
}
function awardExpLocal(gained: number) {
  const s = db();
  const award = expAward(s.playerExp ?? 0, gained);
  s.playerExp = (s.playerExp ?? 0) + award.expGained;
  s.coins += award.cpGained;
  settleTickets(s);
  s.tickets = (s.tickets ?? 0) + award.ticketsGained;
  return award;
}


// nda-admin-password-v1: same owner-only gate as the
// server (hash comparison only, no plaintext stored).
const ADMIN_PASSWORD_SHA256 = "a4910fc3288daa3420b49252180b02134a08e2380e840c0850e6cd8f93288c80";
async function requireAdminPasswordLocal(password) {
  if (!password) throw new Error("パスワードが必要です");
  const digest = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(password));
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
  if (hex !== ADMIN_PASSWORD_SHA256) throw new Error("パスワードが違います");
}

export const localActions: Record<string, (args: any) => Promise<any>> = {
  async getProfile() {
    const s = db();
    const loginKey = `level-login:${jstDayStartLocal()}`;
    if (!s.claimedQuests.includes(loginKey)) {
      s.claimedQuests.push(loginKey);
      awardExpLocal(20);
      save();
    }
    const standing = rankStanding(s.rankRate);
    const prog = levelProgress(s.playerExp ?? 0);
    return {
      coins: s.coins, cardCount: s.cards.length, userId: s.userId,
      rankRate: s.rankRate, rankWins: s.rankWins, rankLosses: s.rankLosses,
      rankStreak: s.rankStreak, rankTier: standing.tier,
      rankSubRank: standing.subRank, rankPosition: standing.position,
      playerName: s.playerName, avatarId: s.avatarId,
      summonEnergy: settleTickets(s), summonEnergyMax: 100,
      summonEnergyCost: 1, summonEnergyNextAt: jstDayStartLocal() + 24 * 60 * 60 * 1000,
      premiumSeals: s.premiumSeals ?? 0, premiumSealPrice: 5000,
      powerFruits: s.powerFruits ?? 0, powerFruitPrice: 1500,
      resetFruits: s.resetFruits ?? 0, resetFruitPrice: 100,
      defFruits: s.defFruits ?? 0, defFruitPrice: 1500,
      spdFruits: s.spdFruits ?? 0, spdFruitPrice: 1500,
      eireiDrops: s.eireiDrops ?? 0, eireiDropPrice: 10000,
      rainbowCrystals: s.rainbowCrystals ?? 0, // nda-rainbow-crystal-v1
      heartSleeves: s.heartSleeves ?? 0, starSleeves: s.starSleeves ?? 0, soundSleeves: s.soundSleeves ?? 0, effectSleevePrice: 3000,
      playerLevel: prog.level, playerExp: prog.exp,
      expInLevel: prog.expInLevel, expToNext: prog.expToNext,
      titleId: titleById(s.titleId).id, titleName: titleById(s.titleId).name,
      likeTicketInbox: 0,
    };
  },

  async setPlayerProfile(args) {
    const s = db();
    s.playerName = String(args.name).trim().slice(0, 12);
    s.avatarId = String(args.avatarId);
    save();
    return { playerName: s.playerName, avatarId: s.avatarId };
  },

  async setPlayerTitle(args) {
    const s = db();
    const wt = parseWorkTitleId(String(args.titleId));
    if (wt) {
      const species = s.cards.map((c) => c.appearance?.species);
      const ok = workTitleProgress(species).some((w) => w.workKey === wt.workKey && w.tiers.includes(wt.tier));
      if (!ok) throw new Error("その称号はまだ解放されていないよ");
      s.titleId = String(args.titleId);
      save();
      return { titleId: s.titleId, titleName: wt.name };
    }
    const title = PLAYER_TITLES.find((t) => t.id === String(args.titleId));
    if (title?.id === "lucky" && !db().claimedQuests.includes("chest-title-lucky")) throw new Error("その称号はまだ解放されていないよ");
    if (title?.id === "takada-god" && !db().cards.some((c) => c.appearance?.species === "takada")) throw new Error("その称号はまだ解放されていないよ");
    if (title?.id === "yaju-inmu" && !db().cards.some((c) => c.appearance?.species === "yaju")) throw new Error("その称号はまだ解放されていないよ"); // nda-yaju-inmu-v1
    if (title?.id === "sandbag" && !db().claimedQuests.includes("title-sandbag")) throw new Error("その称号はまだ解放されていないよ");
    if (!title) throw new Error("その称号はないよ");
    if (levelFromExp(s.playerExp ?? 0) < title.level) {
      throw new Error(`Lv${title.level}で解放される称号だよ`);
    }
    s.titleId = title.id;
    save();
    return { titleId: title.id, titleName: title.name };
  },

  // nda-ex-evolve-v1: 5000ジュエルでEX化、レアリティ不変（nda-ex-jane-formal-v1 乃木憂助正式仕様）
  async exEvolveCard(args) {
    const s = db();
    const card = s.cards.find((c) => c.id === args.cardId);
    if (!card) throw new Error("カードが見つかりません");
    if (card.appearance?.species !== "zzjane") {
      // nda-ex-rare-v1: 稀に出たEX化可能カードの汎用EX化。
      const app0 = card.appearance as any;
      if (app0?.exForm) throw new Error(`「${card.name}」はもうEX化済みだよ`);
      if (!app0?.exPossible) throw new Error(`「${card.name}」はEX化できないカードだよ`);
      const cost0 = app0?.exUnlocked ? 0 : 5000;
      if (s.coins < cost0) throw new Error(`ジュエルが足りないよ。EX化は5,000ジュエル（今 ${s.coins.toLocaleString()}ジュエル）`);
      s.coins -= cost0;
      Object.assign(card, genericExBoost(card));
      save();
      return { ok: true as const, coins: s.coins, cardName: card.name };
    }
    const cost = (card.appearance as { exUnlocked?: boolean })?.exUnlocked ? 0 : 5000;
    if (s.coins < cost) throw new Error(`ジュエルが足りないよ。EX化は5,000ジュエル（今 ${s.coins.toLocaleString()}ジュエル）`);
    s.coins -= cost;
    Object.assign(card, {
      epithet: "パッションの舞踏者", hp: 1045, atk: 48, def: 38, spd: 50,
      elementId: "brave", subElementId: "dark",
      skill1Name: "サルコウジャンプ", skill1Power: 288, skill1Element: "brave",
      skill1Desc: "サルコウジャンプで相手1体へ近距離から跳びかかる。30%の確率で相手をひるみ状態にする。",
      skill2Name: "ファイナルカーテン", skill2Power: 140, skill2Element: "dark",
      skill2Desc: "ファイナルカーテンで敵全体へ遠距離から斬り込み、それぞれ10%の確率で混乱状態にする。使った後は2ターン使えない。",
      abilityName: "パッション",
      abilityDesc: "自分の攻撃がヒットした時、30%の確率で自分のこうげきとすばやさが1段階上がる。",
    });
    card.appearance = { ...card.appearance, species: "zzjane-ex", exUnlocked: true } as typeof card.appearance;
    delete card.artUrl;
    save();
    return { ok: true as const, coins: s.coins, cardName: card.name };
  },
  async exRevertCard(args) {
    const s = db();
    const card = s.cards.find((c) => c.id === args.cardId);
    if (!card) throw new Error("カードが見つかりません");
    if (card.appearance?.species !== "zzjane-ex") {
      const app0 = card.appearance as any;
      if (!app0?.exForm || !app0?.exBase) throw new Error(`「${card.name}」はEX化していないよ`);
      Object.assign(card, app0.exBase);
      card.appearance = { ...card.appearance, exForm: false, exPossible: true, exArt: true, exUnlocked: true } as typeof card.appearance;
      save();
      return { ok: true as const, cardName: card.name };
    }
    Object.assign(card, {
      epithet: "潜入捜査官", hp: 1005, atk: 44, def: 35, spd: 47,
      skill1Name: "刃の舞踏", skill1Power: 272,
      skill1Desc: "刃を舞うように振るって相手1体へ近距離から斬りかかる。30%の確率で相手をひるみ状態にする。",
      skill2Name: "終幕のカーテンコール", skill2Power: 128,
      skill2Desc: "終幕のカーテンコールで敵全体へ近距離から斬り込む。それぞれ10%の確率で相手を混乱状態にする。",
      abilityName: "洞察",
      abilityDesc: "状態異常の相手へのクリティカル率が上がる。攻撃された時、30%の確率で回避する（1ターンに1回まで）。",
    });
    card.appearance = { ...card.appearance, species: "zzjane", exUnlocked: true } as typeof card.appearance;
    delete card.artUrl;
    save();
    return { ok: true as const, cardName: card.name };
  },
  async buyPremiumSeal() {
    const s = db();
    if (s.coins < 5000) throw new Error(`ジュエルが足りないよ。プレミアムスリーブは5,000ジュエル（今 ${s.coins.toLocaleString()}ジュエル）`);
    s.coins -= 5000; s.premiumSeals = (s.premiumSeals ?? 0) + 1; save();
    return { ok: true as const, coins: s.coins, premiumSeals: s.premiumSeals };
  },
  async applyPremiumSeal(args) {
    const s = db();
    if ((s.premiumSeals ?? 0) < 1) throw new Error("プレミアムスリーブを持っていないよ。ショップで買ってね");
    const card = s.cards.find((c) => c.id === args.cardId);
    if (!card) throw new Error("カードが見つかりません");
    if (card.premium) throw new Error(`「${card.name}」はもうプレミアム化済みだよ`);
    card.premium = true; s.premiumSeals = (s.premiumSeals ?? 0) - 1; save();
    return { ok: true as const, premiumSeals: s.premiumSeals, cardName: card.name };
  },
  // nda-effect-sleeve-v1 / nda-sound-sleeve-v1: ハート/スター/サウンド各3000ジュエル
  async buyEffectSleeve(args) {
    const s = db();
    const kind = args.kind === "star" ? "star" : args.kind === "sound" ? "sound" : "heart";
    const label = kind === "heart" ? "ハートエフェクトスリーブ" : kind === "star" ? "スターエフェクトスリーブ" : "サウンドエフェクトスリーブ";
    if (s.coins < 3000) throw new Error(`ジュエルが足りないよ。${label}は3,000ジュエル（今 ${s.coins.toLocaleString()}ジュエル）`);
    s.coins -= 3000;
    if (kind === "heart") s.heartSleeves = (s.heartSleeves ?? 0) + 1;
    else if (kind === "star") s.starSleeves = (s.starSleeves ?? 0) + 1;
    else s.soundSleeves = (s.soundSleeves ?? 0) + 1;
    save();
    return { ok: true as const, coins: s.coins, heartSleeves: s.heartSleeves ?? 0, starSleeves: s.starSleeves ?? 0, soundSleeves: s.soundSleeves ?? 0 };
  },
  async applyEffectSleeve(args) {
    const s = db();
    const kind = args.kind === "star" ? "star" : args.kind === "sound" ? "sound" : "heart";
    const label = kind === "heart" ? "ハートエフェクトスリーブ" : kind === "star" ? "スターエフェクトスリーブ" : "サウンドエフェクトスリーブ";
    const owned = kind === "heart" ? (s.heartSleeves ?? 0) : kind === "star" ? (s.starSleeves ?? 0) : (s.soundSleeves ?? 0);
    if (owned < 1) throw new Error(`${label}を持っていないよ。ショップで買ってね`);
    const card = s.cards.find((c) => c.id === args.cardId);
    if (!card) throw new Error("カードが見つかりません");
    if (card.classId === "item") throw new Error("SPカードには装着できないよ");
    if (card.effectSleeve === kind) throw new Error(`「${card.name}」はもう${label}を装着してるよ`);
    card.effectSleeve = kind;
    if (kind === "heart") s.heartSleeves = (s.heartSleeves ?? 0) - 1;
    else if (kind === "star") s.starSleeves = (s.starSleeves ?? 0) - 1;
    else s.soundSleeves = (s.soundSleeves ?? 0) - 1;
    save();
    return { ok: true as const, heartSleeves: s.heartSleeves ?? 0, starSleeves: s.starSleeves ?? 0, soundSleeves: s.soundSleeves ?? 0, cardName: card.name, effectSleeve: kind };
  },
  async buyPowerFruit() {
    const s = db();
    if (s.coins < 1500) throw new Error(`ジュエルが足りないよ。パワーベリーは1,500ジュエル（今 ${s.coins.toLocaleString()}ジュエル）`);
    s.coins -= 1500; s.powerFruits = (s.powerFruits ?? 0) + 1; save();
    return { ok: true as const, coins: s.coins, powerFruits: s.powerFruits };
  },
  // nda-story-chest-once-v1: 宝箱は1回だけ（森はパワーベリー2つ）
  async claimStoryChest(args) {
    const s = db();
    const key = `story-chest:${args.areaId}`;
    if (s.claimedQuests.includes(key)) return { ok: true as const, already: true, label: "宝箱はもう開いている。中は空っぽだ。" };
    s.claimedQuests.push(key);
    const rewards: Record<string, { label: string; field: "powerFruits" | "defFruits" | "spdFruits" }> = {
      forest: { label: "宝箱を開けた！ パワーベリーを2個手に入れた！", field: "powerFruits" },
      nidia: { label: "宝箱を開けた！ スピードグレープを2個手に入れた！", field: "spdFruits" },
      gloria: { label: "宝箱を開けた！ カチコチメロンを2個手に入れた！", field: "defFruits" },
      gari: { label: "宝箱を開けた！ カチコチメロンを2個手に入れた！", field: "defFruits" },
      "rugaria-mt": { label: "宝箱を開けた！ パワーベリーを2個手に入れた！", field: "powerFruits" },
      "ice-cave": { label: "宝箱を開けた！ カチコチメロンを2個手に入れた！", field: "defFruits" },
      volcano: { label: "宝箱を開けた！ パワーベリーを2個手に入れた！", field: "powerFruits" },
    };
    const reward = rewards[args.areaId] ?? rewards.forest;
    s[reward.field] = (s[reward.field] ?? 0) + 2;
    save();
    return { ok: true as const, already: false, label: reward.label };
  },
  async applyPowerFruit(args) {
    const s = db();
    if ((s.powerFruits ?? 0) < 1) throw new Error("パワーベリーを持っていないよ。ショップで買ってね");
    const card = s.cards.find((c) => c.id === args.cardId);
    if (!card) throw new Error("カードが見つかりません");
    const total = (card.atkBoost ?? 0) + (card.defBoost ?? 0) + (card.spdBoost ?? 0);
    if (total >= 10) throw new Error(`「${card.name}」はステータス強化が合計+10で上限だよ`);
    card.atkBoost = (card.atkBoost ?? 0) + 1;
    s.powerFruits = (s.powerFruits ?? 0) - 1; save();
    return { ok: true as const, powerFruits: s.powerFruits, cardName: card.name, atkBoost: card.atkBoost, totalBoost: total + 1 };
  },

  async buyResetFruit() {
    const s = db();
    if (s.coins < 100) throw new Error(`ジュエルが足りないよ。マッサラサラダは100ジュエル（今 ${s.coins.toLocaleString()}ジュエル）`);
    s.coins -= 100; s.resetFruits = (s.resetFruits ?? 0) + 1; save();
    return { ok: true as const, coins: s.coins, resetFruits: s.resetFruits };
  },
  async applyResetFruit(args) {
    const s = db();
    if ((s.resetFruits ?? 0) < 1) throw new Error("マッサラサラダを持っていないよ。ショップで買ってね");
    const card = s.cards.find((c) => c.id === args.cardId);
    if (!card) throw new Error("カードが見つかりません");
    const total = (card.atkBoost ?? 0) + (card.defBoost ?? 0) + (card.spdBoost ?? 0);
    if (total < 1) throw new Error(`「${card.name}」はまだ強化されていないよ`);
    card.atkBoost = 0; card.defBoost = 0; card.spdBoost = 0;
    s.resetFruits = (s.resetFruits ?? 0) - 1; save();
    return { ok: true as const, resetFruits: s.resetFruits, cardName: card.name };
  },

  async buyDefFruit() {
    const s = db();
    if (s.coins < 1500) throw new Error(`ジュエルが足りないよ。カチコチメロンは1,500ジュエル（今 ${s.coins.toLocaleString()}ジュエル）`);
    s.coins -= 1500; s.defFruits = (s.defFruits ?? 0) + 1; save();
    return { ok: true as const, coins: s.coins, defFruits: s.defFruits };
  },
  async applyDefFruit(args) {
    const s = db();
    if ((s.defFruits ?? 0) < 1) throw new Error("カチコチメロンを持っていないよ。ショップで買ってね");
    const card = s.cards.find((c) => c.id === args.cardId);
    if (!card) throw new Error("カードが見つかりません");
    const total = (card.atkBoost ?? 0) + (card.defBoost ?? 0) + (card.spdBoost ?? 0);
    if (total >= 10) throw new Error(`「${card.name}」はステータス強化が合計+10で上限だよ`);
    card.defBoost = (card.defBoost ?? 0) + 1; s.defFruits = (s.defFruits ?? 0) - 1; save();
    return { ok: true as const, defFruits: s.defFruits, cardName: card.name, defBoost: card.defBoost, totalBoost: total + 1 };
  },

  async buyEireiDrop() {
    const s = db();
    if (s.coins < 10000) throw new Error(`ジュエルが足りないよ。英霊のしずくは10,000ジュエル（今 ${s.coins.toLocaleString()}ジュエル）`);
    s.coins -= 10000; s.eireiDrops = (s.eireiDrops ?? 0) + 1; save();
    return { ok: true as const, coins: s.coins, eireiDrops: s.eireiDrops };
  },
  async applyEireiDrop(args) {
    const s = db();
    if ((s.eireiDrops ?? 0) < 1) throw new Error("英霊のしずくを持っていないよ。ショップで買ってね");
    const card = s.cards.find((c) => c.id === args.cardId);
    if (!card) throw new Error("カードが見つかりません");
    if (card.classId === "item") throw new Error("SPカードには使えないよ");
    s.eireiDrops = (s.eireiDrops ?? 0) - 1; save();
    return { ok: true as const, eireiDrops: s.eireiDrops, cardName: card.name };
  },
  async applyRainbowCrystal(args) {
    const s = db();
    if ((s.rainbowCrystals ?? 0) < 1) throw new Error("虹色の大結晶を持っていないよ。あいことばで手に入れてね");
    const card = s.cards.find((c) => c.id === args.cardId);
    if (!card) throw new Error("カードが見つかりません");
    if (card.classId === "item") throw new Error("SPカードには使えないよ");
    s.rainbowCrystals = (s.rainbowCrystals ?? 0) - 1; save();
    return { ok: true as const, rainbowCrystals: s.rainbowCrystals, cardName: card.name };
  },
  async buySpdFruit() {
    const s = db();
    if (s.coins < 1500) throw new Error(`ジュエルが足りないよ。スピードグレープは1,500ジュエル（今 ${s.coins.toLocaleString()}ジュエル）`);
    s.coins -= 1500; s.spdFruits = (s.spdFruits ?? 0) + 1; save();
    return { ok: true as const, coins: s.coins, spdFruits: s.spdFruits };
  },
  async applySpdFruit(args) {
    const s = db();
    if ((s.spdFruits ?? 0) < 1) throw new Error("スピードグレープを持っていないよ。ショップで買ってね");
    const card = s.cards.find((c) => c.id === args.cardId);
    if (!card) throw new Error("カードが見つかりません");
    const total = (card.atkBoost ?? 0) + (card.defBoost ?? 0) + (card.spdBoost ?? 0);
    if (total >= 10) throw new Error(`「${card.name}」はステータス強化が合計+10で上限だよ`);
    card.spdBoost = (card.spdBoost ?? 0) + 1; s.spdFruits = (s.spdFruits ?? 0) - 1; save();
    return { ok: true as const, spdFruits: s.spdFruits, cardName: card.name, spdBoost: card.spdBoost, totalBoost: total + 1 };
  },

  async listQuests() {
    const s = db();
    const progress = questProgress();
    const claimed = new Set(s.claimedQuests);
    return {
      quests: QUEST_DEFS.map((q) => {
        const value = q.kind === "cards" ? progress.cards : progress.wins;
        return {
          key: q.key, title: q.title, target: q.target,
          progress: Math.min(value, q.target),
          completed: value >= q.target, claimed: claimed.has(q.key),
          rewardLabel: q.rewardLabel,
        };
      }),
      itemSummonUnlocked: true,
    };
  },

  async claimQuest(args) {
    const s = db();
    const def = QUEST_DEFS.find((q) => q.key === args.questKey);
    if (!def) throw new Error("そのお題はない");
    if (s.claimedQuests.includes(def.key)) throw new Error("もう受け取っている");
    const progress = questProgress();
    const value = def.kind === "cards" ? progress.cards : progress.wins;
    if (value < def.target) throw new Error("お題がまだ達成できていない");
    s.claimedQuests.push(def.key);
    s.coins += def.rewardCoins;
    save();
    return {
      ok: true as const, coins: s.coins,
      itemSummonUnlocked: true,
    };
  },

  async summonCandidates(args) {
    // nda-world-unique-owner-v1: ローカルでは所有権を確認できない。
    // 候補表示はサーバーと同じ形にし、実際の取得は generateCard
    // 側でサーバー未確認として止める。
    const typed = String(args.name).trim();
    const group = SUMMON_NAME_COLLISIONS[typed];
    let base: { name: string; work: string }[] = [];
    if (group) {
      const seenSpecies = new Set<string>();
      base = group.filter((c) => { const sp = generateFromName(c.name).appearance.species; if (!sp || seenSpecies.has(sp)) return false; seenSpecies.add(sp); return true; }); // nda-candidate-dedupe-v1 同じ実体を別作品として出さない
      if (base.length < 2) base = [];
    }
    if (base.length === 0) {
      const fixed = generateFromName(typed);
      if (fixed.appearance.species) base = [{ name: fixed.name, work: WORK_BY_SPECIES[fixed.appearance.species] ?? fixed.name.match(/[（(]([^）)]+)[）)]/)?.[1] ?? fixed.epithet ?? fixed.name }]; // nda-candidate-work-v2
    }
    return {
      candidates: base.map((c) => ({ ...c, ownedByOther: false })),
      originalOwnedByOther: false,
    };
  },

  async generateCard(args) {
    const s = db();
    const mode = args.mode ?? "monster";
    // SPガチャは常時解放 (nda-tutorial-act-v1: 旧collect10条件を撤廃)
    const name = canonicalNameFor(String(args.name).trim());
    if (isLimitedCardName(name) || isLimitedCardName(String(args.name))) {
      throw new Error("そのカードはあいことば限定だよ。その他→あいことばから入力してね");
    }
    const existing = s.cards.find((c) => c.name === name && (mode === "item" ? c.classId === "item" : c.classId !== "item")); // nda-sp-same-name-v1 モンスターとSPは同名共存
    if (existing) {
      // nda-fixed-names-0354-v1: 所持済み固定カードは召喚時も
      // 現在の固定仕様へ更新 (ジラーチ仕様が変わらない対策)。
      const gen0 = existing.appearance?.species === "serena-awakened" ? generateFromName("セーニャ（覚醒）") : existing.appearance?.species === "pkhikari" ? generateFromName("ヒカリ（ポケットモンスター）") : generateFromName(existing.name); // nda-senya-v1 // nda-hikari-v2
      // nda-fixed-ex-preserve-v1: EX化済み（汎用/ジェーンEX）は
      // 通常仕様へ巻き戻さない。EX化可能フラグも同期で消さない。
      const exApp0 = existing.appearance as any;
      const exFormOwned = !!exApp0?.exForm || exApp0?.species === "zzjane-ex";
      if (!exFormOwned && gen0.appearance.species && (existing.hp !== gen0.hp || existing.skill1Name !== gen0.skill1Name || existing.skill2Name !== gen0.skill2Name || existing.abilityName !== gen0.abilityName || existing.epithet !== gen0.epithet || existing.atk !== gen0.atk || existing.spd !== gen0.spd)) {
        const exKeep: any = {};
        for (const k of ["exPossible", "exArt", "exForm", "exUnlocked", "exBase"]) if (exApp0?.[k] !== undefined) exKeep[k] = exApp0[k];
        Object.assign(existing, gen0, { id: existing.id, serial: existing.serial, certCode: existing.certCode, wins: existing.wins, losses: existing.losses, createdAt: existing.createdAt, artUrl: null, boxArtId: existing.boxArtId, appearance: { ...gen0.appearance, ...exKeep } });
        save();
      }
      if (!exFormOwned && !gen0.appearance.species && existing.classId !== "item") Object.assign(existing, normalizeOriginalSkills(existing)); // nda-original-skill-fix-v1 所持旧オリジナルも直す
      if (mode === "monster") { applyExRareAndNextFlags(s, existing, !gen0.appearance.species, false); save(); } // nda-next-original-v1
      return { card: withBoxArt(ensureBoxArt(existing)), alreadyOwned: true, cpGained: 0, summonEnergy: settleTickets(s), levelUp: null };
    }
    // nda-world-unique-owner-v1: サーバーで所有権を確認できない
    // ローカル生成では、新規カードを確定させない（所持済みの
    // 再召喚だけ上を通る）。ただし外部通信を拒否した端末内
    // モード（nda-net-consent-v1）では端末内だけの所有として
    // 確定する。拒否しても核のガチャが止まらないため。
    if (!offlineLocalOnly()) {
      throw new Error("サーバーで所有権を確認できなかったよ。通信環境を確認してもう一度試してね");
    }
    // nda-tutorial-act-v1: チュートリアル不足時は1回だけ2枚付与
    if (settleTickets(s) < 1 && args.tutorialGrant && !s.claimedQuests.includes("tutorial-grant-v1")) {
      s.claimedQuests.push("tutorial-grant-v1");
      s.tickets = (s.tickets ?? 0) + 2;
    }
    if (settleTickets(s) < 1) throw new Error("ガチャチケットが足りないよ。毎日ログインで100枚もらえるよ");
    s.tickets = (s.tickets ?? 0) - 1;
    let gen = applySushiDesign(generateFromName(name));
    // nda-first-gender-v1: 最初の1体の性別を appearance に固定
    if (args.firstGender && mode === "monster" && !gen.appearance.species) {
      gen = { ...gen, appearance: { ...gen.appearance, gender: args.firstGender } };
    }
    if (args.customArtInstruction && mode === "monster" && !gen.appearance.species) { // nda-orica-layer-v1 通常オリカも設定カスタム可
      gen = { ...gen, appearance: { ...gen.appearance, customArtInstruction: String(args.customArtInstruction).slice(0, 160) } }; // nda-orica-custom-art-v1
    }
    if (mode === "item") {
      gen = {
        ...gen, classId: "item",
        rarity: spRarityForCard(gen), // nda-sp-rarity-lr-v1: N〜LR・高レア極低率・強い名前ほど出やすい
        appearance: { ...gen.appearance, species: "" },
      };
    }
    const card = ensureBoxArt(insertCard(gen));
    if (mode === "monster") applyExRareAndNextFlags(s, card, !gen.appearance.species, true); // nda-ex-rare-v1
    const cpGained = CP_BY_RARITY[card.rarity] ?? 10;
    s.coins += cpGained;
    const levelUp = awardExpLocal(15);
    save();
    return { card: withBoxArt(card), alreadyOwned: false, cpGained, summonEnergy: s.tickets ?? 0, levelUp };
  },

  async ensureFixedCards() {
    const s = db();
    const registered: string[] = [];
    // 進化の秘宝 (2026-12-18): 旧SPカード名を新名へ。
    if (
      s.cards.some((c) => c.name === "進化の秘法") &&
      !s.cards.some((c) => c.name === "進化の秘宝")
    ) {
      for (const c of s.cards)
        if (c.name === "進化の秘法") {
          c.name = "進化の秘宝";
          registered.push(c.name);
        }
    }
    for (const card of s.cards) {
      const gen = card.appearance?.species === "serena-awakened" ? generateFromName("セーニャ（覚醒）") : card.appearance?.species === "pkhikari" ? generateFromName("ヒカリ（ポケットモンスター）") : generateFromName(card.name); // nda-senya-v1 // nda-hikari-v2
      if (card.classId === "item") {
        // nda-sp-rarity-lr-v1: 所持済みSPも新分布（N〜LR）へ自動更新。
        // 固定モンスター仕様へは寄せない（効果・絵はそのまま）。
        const base = gen.appearance.species ? gen : card;
        const rarity = spRarityForCard({ name: card.name, hp: base.hp, atk: base.atk, spd: base.spd, skill1Power: base.skill1Power, skill2Power: base.skill2Power, abilityDesc: base.abilityDesc });
        if (card.rarity !== rarity) { card.rarity = rarity; registered.push(card.name); }
        continue;
      }
      if (!gen.appearance.species) {
        // nda-original-hp-band-v1: 所持オリジナルもHPだけ新帯へ
        // （nda-fixed-ex-preserve-v1: EX化済みは弱体化させない）
        if (card.classId !== "item" && !(card.appearance as any)?.exForm) {
          const hp = remapOriginalStoredHp(card.hp, card.rarity);
          if (hp !== card.hp) { card.hp = hp; registered.push(card.name); }
          const fixedSkills = normalizeOriginalSkills(card); // nda-original-skill-fix-v1
          if (fixedSkills.skill1Name !== card.skill1Name || fixedSkills.skill1Power !== card.skill1Power || fixedSkills.skill1Desc !== card.skill1Desc || fixedSkills.skill2Name !== card.skill2Name || fixedSkills.skill2Power !== card.skill2Power || fixedSkills.skill2Desc !== card.skill2Desc) {
            Object.assign(card, fixedSkills);
            if (!registered.includes(card.name)) registered.push(card.name);
          }
        }
        continue;
      }
      // nda-fixed-ex-preserve-v1: EX化済み（汎用/ジェーンEX）は
      // 通常仕様へ巻き戻さず、EX化可能フラグも同期で消さない。
      const exApp = card.appearance as any;
      if (exApp?.exForm || exApp?.species === "zzjane-ex") continue;
      if (card.hp === gen.hp && card.skill1Name === gen.skill1Name && card.skill2Name === gen.skill2Name && card.skill1Power === gen.skill1Power && card.skill2Power === gen.skill2Power && card.abilityName === gen.abilityName && card.atk === gen.atk && card.spd === gen.spd && card.epithet === gen.epithet) continue; // nda-fixed-names-0354-v1
      const exKeep: any = {};
      for (const k of ["exPossible", "exArt", "exForm", "exUnlocked", "exBase"]) if (exApp?.[k] !== undefined) exKeep[k] = exApp[k];
      Object.assign(card, gen, { id: card.id, serial: card.serial, certCode: card.certCode, wins: card.wins, losses: card.losses, createdAt: card.createdAt, artUrl: null, appearance: { ...gen.appearance, ...exKeep } });
      registered.push(card.name);
    }
    if (registered.length) save();
    return { registered };
  },

  async generateCardArt(args) {
    // オリジナルイラスト箱 first: claim a matching unused
    // pre-made illustration for this name if the box has one.
    // Only when it returns no picture does the browser
    // generate the real illustration itself (free Pollinations
    // image service, kept in IndexedDB — see
    // client/src/real-art.ts), awaited to completion.
    const found = db().cards.find((c) => c.id === args.id);
    const relaxed = (args as { stage?: string }).stage === "box"; // nda-orica-art-reliable-v1
    const card = found ? ensureBoxArt(found, relaxed) : undefined;
    return {
      artUrl: card ? ((relaxed && card.boxArtId ? BOX_ART[card.boxArtId]?.src : withBoxArt(card).artUrl) ?? null) : null,
      needsDot: false,
      // No server here: the device already calls the first
      // free generator itself (real-art.ts), per-player IP.
      clientGenerate: false,
    };
  },

  async submitScoreAttack(args) {
    const weekKey = scoreWeekKeyLocal(new Date());
    const s = db();
    s.scoreAttack = s.scoreAttack ?? {};
    const prev = s.scoreAttack[weekKey];
    const prevBest = prev ? prev.score : null;
    // nda-surume-server-v1: 未同意ではランキングへ登録しない
    if (args.rankingOptIn !== false && (!prev || args.score > prev.score)) {
      s.scoreAttack[weekKey] = { name: args.playerName, score: args.score, deck: args.deck ?? [] };
    }
    // 降臨リザルト報酬ジュエル: スコア100につき1ジュエル、上限300ジュエル。
    const cpGained = Math.min(300, Math.floor(args.score / 100));
    s.coins += cpGained;
    s.claimedQuests.push(`mission-count:scorePlays:all:${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
    if ((args.movesUsed ?? 0) > 0) s.claimedQuests.push(`mission-count:movesUsed:all:${Date.now()}-${Math.random().toString(36).slice(2, 8)}:${Math.min(999, args.movesUsed)}`); // nda-sorcerer-mission-v1
    save();
    const row = s.scoreAttack[weekKey];
    const best = Math.max(row?.score ?? 0, args.score);
    return { weekKey, best, prevBest, cpGained, rank: row ? 1 : 0, total: row ? 1 : 0, top: row ? [{ rank: 1, name: row.name, score: row.score, deck: row.deck ?? [] }] : [] };
  },
  async scoreAttackRanking() {
    const weekKey = scoreWeekKeyLocal(new Date());
    const row = db().scoreAttack?.[weekKey];
    return {
      weekKey, best: row?.score ?? null, rank: row ? 1 : null, total: row ? 1 : 0,
      top: row ? [{ rank: 1, name: row.name, score: row.score, deck: row.deck ?? [] }] : [],
    };
  },
  async claimScoreAttackReward() {
    return { claimed: false, rank: null, cards: [], title: null };
  },

  async artBoxStatus() {
    const used = new Set(Object.values(db().boxClaims ?? {}));
    return {
      total: ART_BOX.length,
      used: ART_BOX.length - artBoxRemaining(used),
      remaining: artBoxRemaining(used),
    };
  },

  async cancelSummon(args) {
    // Browser-local: energy is spent only on success, so a
    // cancelled art-less summon is removed and refunded.
    const s = db();
    const idx = s.cards.findIndex((c) => c.id === args.id);
    const card = idx >= 0 ? s.cards[idx] : null;
    if (!card || card.artUrl || card.boxArtId) {
      return { cancelled: false, summonEnergy: settleTickets(s) };
    }
    s.cards.splice(idx, 1);
    settleTickets(s);
    s.tickets = (s.tickets ?? 0) + 1;
    save();
    return { cancelled: true, summonEnergy: s.tickets };
  },

  async saveCardArt(args) {
    // Browser-local build: dotified pictures live in
    // IndexedDB (real-art.ts); nothing to store here.
    const card = db().cards.find((c) => c.id === args.id);
    return { artUrl: card?.artUrl ?? null };
  },

  async importCard(args) {
    const s = db();
    const f = args.card;
    const name = String(f?.name ?? "").trim();
    if (!name) throw new Error("コードが正しくありません");
    if (isLimitedCardName(name)) {
      throw new Error("そのカードはあいことば限定だよ");
    }
    const existing = s.cards.find((c) => c.name === name && (String(f?.classId ?? "") === "item" ? c.classId === "item" : c.classId !== "item")); // nda-sp-same-name-v1
    if (existing) return { card: existing, alreadyOwned: true, cpGained: 0 };
    // nda-world-unique-owner-v1: QR取込もサーバー確認なしでは確定しない。
    // 端末内モード（nda-net-consent-v1）では端末内だけの所有として確定する。
    if (!offlineLocalOnly()) {
      throw new Error("サーバーで所有権を確認できなかったよ。通信環境を確認してもう一度試してね");
    }
    const clamp = (v: unknown, lo: number, hi: number) =>
      Math.max(lo, Math.min(hi, Math.round(Number(v) || lo)));
    const gen = generateFromName(name);
    const card = insertCard(normalizeOriginalSkills({ // nda-original-skill-fix-v1
      ...gen,
      epithet: String(f.epithet ?? gen.epithet).slice(0, 24),
      classId: String(f.classId ?? gen.classId),
      elementId: String(f.elementId ?? gen.elementId),
      rarity: normalizeRarity(f.rarity ?? gen.rarity),
      hp: clamp(f.hp, 1, 3000), atk: clamp(f.atk, 1, 40), spd: clamp(f.spd, 1, 99),
      skill1Name: String(f.skill1Name ?? gen.skill1Name),
      skill1Power: clamp(f.skill1Power, 0, 300),
      skill1Desc: f.skill1Desc ?? gen.skill1Desc,
      skill1Element: String(f.skill1Element ?? gen.skill1Element),
      skill2Name: String(f.skill2Name ?? gen.skill2Name),
      skill2Power: clamp(f.skill2Power, 0, 300),
      skill2Desc: f.skill2Desc ?? gen.skill2Desc,
      skill2Element: String(f.skill2Element ?? gen.skill2Element),
      abilityName: f.abilityName ?? gen.abilityName,
      abilityDesc: f.abilityDesc ?? gen.abilityDesc,
      subElementId: f.subElementId ?? gen.subElementId,
      appearance: f.appearance ?? gen.appearance,
      scene: f.scene ?? gen.scene,
    }));
    const cpGained = CP_BY_RARITY[card.rarity] ?? 10;
    s.coins += cpGained;
    save();
    return { card, alreadyOwned: false, cpGained };
  },

  async listCards() {
    // Owned rows from old definitions (デク/メリオダス/
    // ゼルドリス/ガルーラ, player specs 2026-12-18) upgrade
    // to the current fixed spec/art on listing.
    const UPGRADE = new Set(["緑谷出久", "デク", "メリオダス", "ゼルドリス", "ガルーラ", "ホウエンのダイゴ", "ツワブキダイゴ", "ダイゴ（ポケットモンスター）", "ユメコ", "モモンガ", "モモンガ（ちいかわ）", "邪蒼鎧デルメゼ", "デルメゼ", "相澤消太", "イレイザーヘッド", "魔神王", "マエル", "まえる", "最高神", "翠将鬼ジェルザーク", "ジェルザーク", "羅刹王バラシュナ", "バラシュナ", "佐藤和真", "冥骸魔レギルラッゾ＆獣魔ローガスト", "レギルラッゾ", "ローガスト", "ネビル・ロングボトム", "ネビル", "人造人間17号", "17号", "ソウブレイズ", "ゲッコウガ", "マフォクシー", "東山コベニ", "コベニ", "人造人間18号", "18号", "アベンガネ", "人造人間16号", "16号", "セルマックス", "トルネコ", "ライアン＆ホイミン", "ライアン", "ホイミン", "ヒードラン", "メガヒードラン", "ライザリン・シュタウト", "ジラーチ", "じらーち", "レジエレキ", "れじえれき", "レジドラゴ", "れじどらご", "ドラパルト", "どらぱると", "メタ・グラードン", "メタグラードン", "めたぐらーどん", "惣流・アスカ・ラングレー", "式波・アスカ・ラングレー", "アスカ", "オーガポン", "おーがぽん", "オーガポン（いどのめん）", "オーガポン（かまどのめん）", "オーガポン（いしずえのめん）", "フランキー", "フランキー将軍（フランキーしょうぐん）", "エヴァンゲリオン初号機（しょごうき）", "エヴァ初号機", "初号機", "ダストダス", "ミルホッグ", "ヴァルキリー（パズル＆ドラゴンズ）", "パズドラのヴァルキリー", "アロエ", "オーガポン（みどりのめん）", "USAピョン", "USAピョン（ベイダーモード）", "USAピョン（エンペラーモード）", "クラピカ", "クラピカ（絶対時間）", "ウヴォーギン", "かまどのめん", "いしずえのめん", "ダークライ", "マスキッパ", "ミミッキュ", "ミミッキュ（ばれたすがた）", "ゴン＝フリークス", "ゴン", "ゴンさん", "レイザー", "ウボォーギン", "ウボォー", "れいざー", "江戸川コナン", "コナン", "えどがわこなん", "こなん","中島敦","中島敦（月下獣・虎化）","太宰治","国木田独歩","江戸川乱歩","宮沢賢治","与謝野晶子","谷崎潤一郎","谷崎ナオミ","福沢諭吉","泉鏡花","泉鏡花（夜叉白雪）","田山花袋","春野綺羅子","芥川龍之介","芥川龍之介（天魔纏鎧）","中原中也","中原中也（汚濁）","森鴎外","尾崎紅葉","樋口一葉","夢野久作","梶井基次郎","広津柳浪","立原道造","芥川銀","織田作之助","坂口安吾","フランシス・スコット・キー・フィッツジェラルド","ルーシー・モード・モンゴメリ","マーク・トウェイン","ジョン・スタインベック","ハワード・フィリップス・ラヴクラフト","ハワード（旧支配者化）","エドガー・アラン・ポオ","マーガレット・ミッチェル","ハーマン・メルヴィル","ナサニエル・ホーソーン","フョードル・ドストエフスキー","ニコライ・ゴーゴリ","シグマ（文豪ストレイドッグス）","ブラム・ストーカー","福地桜痴","大倉燁子","条野採菊","末広鉄腸","アガサ・クリスティ","イワン・ゴンチャロフ","アレクサンドル・プーシキン","綾辻行人","鉄刃","峰さやか","鬼丸猛","宮本武蔵（YAIBA）","カゲトラ","庄之助","鉄剣十郎","峰雷蔵","峰静香","佐々木小次郎（YAIBA）","柳生十兵衛（YAIBA）","ゲロ田ゲロ左衛門","ナマコ男","クモ男","ヘビ男","ヒトデ男","カマキリ男","ナメクジ男","バットガイ","やきとりくん","カメレオン・ボナパルト","ドライドライ","金棒博士","風魔小太郎（YAIBA）","天草四郎時貞","石川五右衛門（YAIBA）","武蔵坊弁慶（YAIBA）","かぐや（YAIBA）","ツキカゲ（YAIBA）","龍神（YAIBA）","中島敦", "中島敦（月下獣）", "太宰治", "国木田独歩", "江戸川乱歩", "与謝野晶子", "宮沢賢治", "谷崎潤一郎", "谷崎ナオミ", "福沢諭吉", "泉鏡花", "夜叉白雪", "田山花袋", "春野綺羅子", "芥川龍之介", "芥川龍之介（天魔纏鎧）", "中原中也", "中原中也（汚濁）", "森鴎外", "尾崎紅葉", "樋口一葉", "広津柳浪", "芥川銀", "立原道造", "梶井基次郎", "エリス（文豪ストレイドッグス）", "夢野久作", "ポール・ヴェルレーヌ", "フランシス・スコット・キー・フィッツジェラルド", "ルーシー・モード・モンゴメリ", "ルイーザ・メイ・オルコット", "エドガー・アラン・ポオ", "ハワード・フィリップス・ラヴクラフト", "ハワード・フィリップス・ラヴクラフト（旧支配者）", "ジョン・スタインベック", "マーク・トウェイン", "マーガレット・ミッチェル", "ナサニエル・ホーソーン", "ハーマン・メルヴィル", "フョードル・ドストエフスキー", "ニコライ・ゴーゴリ", "シグマ（文豪ストレイドッグス）", "ブラム・ストーカー", "福地桜痴", "大倉燁子", "条野採菊", "末広鉄腸", "坂口安吾", "織田作之助", "澁澤龍彦", "エリス", "シグマ", "毛利蘭", "もうりらん", "蘭", "らん", "工藤新一", "くどうしんいち", "ガウェイン（七つの大罪）", "ガウェイン（黙示録の四騎士）","カストロ","かすとろ","水篠旬","みずしのしゅん","ソン・ジヌ","リムル＝テンペスト","リムル・テンペスト","リムル","りむる","マチ＝コマチネ","マチ・コマチネ","マチ","まち","ウェーニバル","うぇーにばる","ダイケンキ（ヒスイのすがた）","ヒスイダイケンキ","ダイケンキ","ワッカ（FFX）","ワッカ（FINAL FANTASY X）","FFXのワッカ","レオリオ＝パラディナイト","レオリオ・パラディナイト","レオリオ","れおりお","エドワード・ニューゲート","白ひげ","しろひげ","ツンデツンデ","つんでつんで","ズガドーン","ずがどーん","ラウドボーン","らうどぼーん","カミツルギ","かみつるぎ","ジヘッド","じへっど","メガオーダイル","めがおーだいる","スグリ","すぎり","ゼイユ","ぜいゆ","サザレ","さざれ","スグリ（青の円盤）","スグリ青の円盤","すぎり（あおのえんばん）","カスミ","かすみ"]); // nda-cardsA-20261219 nda-six-20261219f nda-all-20261219g
    let dirty = false;
    for (const c of db().cards) {
      // nda-internal-text-strip-v1: 所持旧カードに残った内部
      // 文字列は読み込み時に消して保存し直す。
      if (c.abilityName === "覚醒変身") { c.abilityName = "覚醒"; dirty = true; } // nda-awaken-name-v1
      const cleaned = stripCardTextFields(c);
      if (cleaned.name !== c.name || cleaned.epithet !== c.epithet || cleaned.skill1Name !== c.skill1Name || cleaned.skill2Name !== c.skill2Name || cleaned.skill1Desc !== c.skill1Desc || cleaned.skill2Desc !== c.skill2Desc || cleaned.abilityName !== c.abilityName || cleaned.abilityDesc !== c.abilityDesc) {
        Object.assign(c, cleaned);
        dirty = true;
      }
      if (!UPGRADE.has(c.name)) continue;
      const gen = generateFromName(c.name);
      if (!gen.appearance.species) continue;
      if (c.name !== gen.name || c.elementId !== gen.elementId || (c.subElementId ?? null) !== (gen.subElementId ?? null) || c.rarity !== gen.rarity || c.classId !== gen.classId || c.skill1Element !== gen.skill1Element || c.skill2Element !== gen.skill2Element || c.skill1Desc !== gen.skill1Desc || c.skill2Desc !== gen.skill2Desc || c.abilityDesc !== gen.abilityDesc || c.def !== gen.def || c.intel !== gen.intel || c.appearance.species !== gen.appearance.species || c.skill1Name !== gen.skill1Name || c.skill2Name !== gen.skill2Name || c.skill1Power !== gen.skill1Power || c.skill2Power !== gen.skill2Power || c.abilityName !== gen.abilityName || c.epithet !== gen.epithet || c.atk !== gen.atk || c.spd !== gen.spd || c.hp !== gen.hp) { // nda-daikenki-normal-v2 名前・属性だけ違う訂正 (ヒスイ→通常) も更新対象
        Object.assign(c, gen, { id: c.id, serial: c.serial, certCode: c.certCode, wins: c.wins, losses: c.losses, createdAt: c.createdAt, artUrl: null, boxArtId: c.boxArtId, premium: c.premium, effectSleeve: c.effectSleeve ?? null, atkBoost: c.atkBoost, defBoost: c.defBoost, spdBoost: c.spdBoost });
        dirty = true;
      } else if (c.artUrl) { c.artUrl = null; dirty = true; }
    }
    if (dirty) save();
    return {
      cards: [...db().cards].sort((a, b) => b.id - a.id).map((c) => {
        const w = withBoxArt(c.classId !== "item" && !c.appearance?.species ? normalizeOriginalSkills(c) : c); // nda-original-skill-fix-v1
        return { ...w, premium: !!c.premium, effectSleeve: c.effectSleeve ?? null, atk: Math.min(255, c.atk + (c.atkBoost ?? 0)), def: Math.min(255, (c.def ?? 0) + (c.defBoost ?? 0)), spd: Math.min(255, c.spd + (c.spdBoost ?? 0)) /* nda-abs-stat-max-255-v1 */, atkBoost: c.atkBoost ?? 0, defBoost: c.defBoost ?? 0, spdBoost: c.spdBoost ?? 0 };
      }),
    };
  },

  async listDecks() {
    const s = db();
    const owned = new Map(s.cards.map((c) => [c.id, c.classId] as const));
    const clean = (ids: number[], wantItem: boolean) =>
      ids.filter((id) => owned.has(id) && (owned.get(id) === "item") === wantItem).slice(0, 3);
    return {
      decks: [...s.decks].sort((a, b) => b.id - a.id).map((d) => ({
        ...d, cardIds: clean(d.cardIds, false), itemIds: clean(d.itemIds, true),
      })),
    };
  },

  async saveDeck(args) {
    const s = db();
    const owned = new Map(s.cards.map((c) => [c.id, c.classId] as const));
    const clean = (ids: number[], wantItem: boolean) =>
      [...new Set(ids)].filter((id) => owned.has(id) && (owned.get(id) === "item") === wantItem).slice(0, 3);
    const values = {
      name: String(args.name).trim().slice(0, 40),
      cardIds: clean(args.cardIds ?? [], false),
      itemIds: clean(args.itemIds ?? [], true),
      updatedAt: new Date().toISOString(),
    };
    if (args.id != null) {
      const deck = s.decks.find((d) => d.id === args.id);
      if (!deck) throw new Error("そのデッキはない");
      Object.assign(deck, values);
      save();
      return { id: deck.id };
    }
    const deck: StoredDeck = { id: s.nextId++, ...values };
    s.decks.push(deck);
    save();
    return { id: deck.id };
  },

  async deleteDeck(args) {
    const s = db();
    s.decks = s.decks.filter((d) => d.id !== args.id);
    save();
    return { ok: true as const };
  },

  async deleteCard(args) {
    const s = db();
    s.cards = s.cards.filter((c) => c.id !== args.id);
    save();
    return { ok: true as const };
  },

  async createEnemy(args) {
    const s = db();
    const party = (args.cardIds as number[]).map((id) => {
      const card = s.cards.find((c) => c.id === id);
      if (!card) throw new Error("カードが見つかりません");
      return card;
    });
    if (party.filter((c) => c.rarity === "lr").length > 1) {
      throw new Error("LRカードはデッキに1枚まで");
    }
    const power = (c: { hp: number; atk: number; spd: number }) => c.hp / 4 + c.atk + c.spd;
    const partyPower = party.reduce((a, c) => a + power(c), 0);
    const mode = args.mode ?? "cpu";
    const enemies: GeneratedCard[] = [];
    let lrUsed = false;
    const usedNames = new Set<string>();
    for (let i = 0; i < 3; i++) {
      // Every mode fields illustrated fixed characters only
      // (real built-in art; never an art-less original),
      // LR at most one. CPU対戦 never fields SP / LR
      // rarity: LR names are skipped and the pick is
      // presented as ultra, exactly like the server.
      let gen: GeneratedCard | null = null;
      for (let t = 0; t < SPECIAL_ENEMY_NAMES.length && !gen; t++) {
        const name = SPECIAL_ENEMY_NAMES[(args.seed + i * 131 + t * 17) % SPECIAL_ENEMY_NAMES.length]!;
        if (usedNames.has(name)) continue;
        const cand = generateFromName(name);
        if (!cand.appearance.species) continue;
        if (mode === "cpu" && cand.rarity === "lr") continue;
        if (cand.rarity === "lr" && lrUsed) continue;
        gen = mode === "cpu" ? { ...cand, rarity: "ultra" } : cand;
        usedNames.add(name);
      }
      if (!gen) {
        // Defensive fallback; the illustrated pool is never
        // empty in practice.
        gen = generateFromName(randomEnemyName((args.seed >>> 0) + i * 7919));
        if (gen.rarity === "lr") gen = { ...gen, rarity: "legend" };
      }
      if (gen.rarity === "lr") lrUsed = true;
      // Scale toward the party's strength, like the server.
      const target = (partyPower / Math.max(1, party.length)) * (0.85 + i * 0.12);
      const ratio = Math.max(0.5, Math.min(1.8, target / Math.max(1, power(gen))));
      enemies.push({
        ...gen,
        hp: Math.max(100, Math.round(gen.hp * ratio)),
        artUrl: null,
      } as GeneratedCard);
    }
    return { enemies };
  },

  async recordBattle(args) {
    const s = db();
    const coinsGained = args.won ? 30 : 5;
    const cards: StoredCard[] = [];
    for (const id of args.cardIds as number[]) {
      const card = s.cards.find((c) => c.id === id);
      if (!card) throw new Error("カードが見つかりません");
      if (args.won) card.wins++;
      else card.losses++;
      cards.push(card);
    }
    s.coins += coinsGained;
    const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    s.claimedQuests.push(`${missionCountPrefix("battlesToday")}${stamp}`);
    if ((args.movesUsed ?? 0) > 0) s.claimedQuests.push(`mission-count:movesUsed:all:${stamp}:${Math.min(999, args.movesUsed)}`); // nda-sorcerer-mission-v1
    if (args.won) s.claimedQuests.push(`${missionCountPrefix("winsToday")}${stamp}`);
    else {
      // nda-sandbag-title-v1: 10回敗北で称号「サンドバック」
      s.claimedQuests.push(`title-sandbag-loss:${stamp}`);
      const losses = s.claimedQuests.filter((k) => k.startsWith("title-sandbag-loss:")).length;
      if (losses >= 10 && !s.claimedQuests.includes("title-sandbag")) {
        s.claimedQuests.push("title-sandbag"); s.titleId = "sandbag";
      }
    }
    let rank = null;
    if (args.mode === "league") {
      const rateBefore = s.rankRate;
      const delta = args.won ? 24 + Math.min(10, Math.max(0, s.rankStreak) * 2) : -18;
      s.rankRate = Math.max(1000, rateBefore + delta);
      s.rankStreak = args.won ? s.rankStreak + 1 : 0;
      if (args.won) s.rankWins++;
      else s.rankLosses++;
      const standing = rankStanding(s.rankRate);
      rank = {
        rateBefore, rateAfter: s.rankRate, rateDelta: s.rankRate - rateBefore,
        positionBefore: rankStanding(rateBefore).position,
        positionAfter: standing.position, tier: standing.tier,
        subRank: standing.subRank, wins: s.rankWins,
        losses: s.rankLosses, streak: s.rankStreak,
      };
    }
    const chest = args.won ? rollVictoryChestLocal() : null;
    const chestBg = chest?.rewardKind === "mycolle" ? { bgId: chest.rewardValue, bgName: chest.rewardLabel } : null;
    const levelUp = awardExpLocal(args.won ? 30 : 10);
    save();
    return { cards, coins: s.coins, coinsGained, chestBg, chest, levelUp, rank };
  },

  async resetAllData(args) {
    // nda-data-erase-password-v1
    const erase = String(args?.erasePassword ?? "").replace(/[\s　]/g, "");
    if (!["データしょうきょ", "でーたしょうきょ", "データ消去"].includes(erase)) {
      await requireAdminPasswordLocal(args?.adminPassword);
    }
    // nda-debug-full-reset-v1: ランキングスコア以外は完全消去。
    // 名前・アバター・ID・カード・デッキ・ジュエル・チケット・受取記録・
    // 箱絵割り当てまで初期状態へ戻し、名前入力からやり直す。
    const scoreAttack = db().scoreAttack ?? {};
    store = { ...fresh(), scoreAttack };
    save();
    return { ok: true as const };
  },

  // ---- その他 hub: メール / あいことば / キャンペーン ----
  // Same definitions as the server (server/src/extras.ts);
  // read / claimed / redeemed state rides claimedQuests keys.
  async listMail() {
    const claimed = new Set(db().claimedQuests);
    return {
      mails: MAIL_DEFS.map((mail) => ({
        id: mail.id,
        title: mail.title,
        body: mail.body,
        presentCp: mail.presentCp,
        dateLabel: mail.dateLabel,
        read: claimed.has(mailReadKey(mail.id)),
        presentClaimed: claimed.has(mailPresentKey(mail.id)),
      })),
      campaigns: CAMPAIGN_DEFS.map((campaign) => ({
        id: campaign.id,
        title: campaign.title,
        body: campaign.body,
        periodLabel: campaign.periodLabel,
        passwordId: campaign.passwordId,
        redeemed: campaign.passwordId
          ? claimed.has(passwordKey(campaign.passwordId))
          : false,
      })),
    };
  },

  async markMailRead(args) {
    const s = db();
    if (!MAIL_DEFS.some((m) => m.id === args.mailId)) {
      throw new Error("そのメールはない");
    }
    const key = mailReadKey(String(args.mailId));
    if (!s.claimedQuests.includes(key)) s.claimedQuests.push(key);
    save();
    return { ok: true as const };
  },

  async claimMailPresent(args) {
    const s = db();
    const mail = MAIL_DEFS.find((m) => m.id === args.mailId);
    if (!mail || mail.presentCp <= 0) throw new Error("そのメールにプレゼントはない");
    if (s.claimedQuests.includes(mailPresentKey(mail.id))) {
      throw new Error("もう受け取っている");
    }
    s.claimedQuests.push(mailPresentKey(mail.id));
    if (!s.claimedQuests.includes(mailReadKey(mail.id))) {
      s.claimedQuests.push(mailReadKey(mail.id));
    }
    s.coins += mail.presentCp;
    save();
    return { ok: true as const, cpGained: mail.presentCp };
  },

  async redeemPassword(args) {
    const s = db();
    const def = findPassword(String(args.password ?? ""));
    if (!def) throw new Error("あいことばが合わなかった");
    if (def.limitedCard) {
      const existing = s.cards.find((c) => c.name === LIMITED_CARD.name && c.classId !== "item"); // nda-same-name-reward-v1
      if (existing) {
        return {
          rewardLabel: def.rewardLabel,
          cpGained: 0,
          alreadyOwned: true,
          card: existing,
        };
      }
      // nda-world-unique-owner-v1: 限定カードもサーバー確認なしでは渡さない。
      // 端末内モード（nda-net-consent-v1）では端末内だけの所有として渡す。
      if (!offlineLocalOnly()) {
        throw new Error("サーバーで所有権を確認できなかったよ。通信環境を確認してもう一度試してね");
      }
      const card = insertCard(LIMITED_CARD);
      if (!s.claimedQuests.includes(passwordKey(def.id))) {
        s.claimedQuests.push(passwordKey(def.id));
      }
      save();
      return {
        rewardLabel: def.rewardLabel,
        cpGained: 0,
        alreadyOwned: false,
        card,
      };
    }
    // nda-next-original-v1: 「へんしん/変身」「EX」は何回でも。
    if (def.nextTransform || def.nextEx) {
      const key = def.nextTransform ? NEXT_TRANSFORM_KEY : NEXT_EX_KEY;
      if (!s.claimedQuests.includes(key)) s.claimedQuests.push(key);
      save();
      return { rewardLabel: def.rewardLabel, cpGained: 0, alreadyOwned: false, card: null };
    }
    // nda-rainbow-crystal-v1: 「レベルマックス」は何度でも1個。
    if (def.rainbowCrystal) {
      s.rainbowCrystals = (s.rainbowCrystals ?? 0) + 1;
      save();
      return { rewardLabel: def.rewardLabel, cpGained: 0, alreadyOwned: false, card: null };
    }
    if (s.claimedQuests.includes(passwordKey(def.id))) {
      return {
        rewardLabel: def.rewardLabel,
        cpGained: 0,
        alreadyOwned: true,
        card: null,
      };
    }
    s.claimedQuests.push(passwordKey(def.id));
    let cpGained = def.cp;
    if (def.cpMax) {
      cpGained = Math.max(0, 99999 - s.coins);
      s.coins = 99999;
    } else if (def.energyMax) {
      settleTickets(s);
      s.tickets = (s.tickets ?? 0) + 100;
    } else {
      s.coins += def.cp;
    }
    save();
    return {
      rewardLabel: def.rewardLabel,
      cpGained,
      alreadyOwned: false,
      card: null,
    };
  },

  async listMissions(args) {
    const s = db();
    if (args?.tutorialDone && !s.claimedQuests.includes("tutorial-complete-v1")) { s.claimedQuests.push("tutorial-complete-v1"); save(); } // nda-nemurin-mission-v1
    return { missions: allMissionDefs().map((d) => missionViewLocal(d, s)), dayKey: missionDayKey() };
  },

  async claimMission(args) {
    const s = db();
    if (args?.tutorialDone && !s.claimedQuests.includes("tutorial-complete-v1")) s.claimedQuests.push("tutorial-complete-v1"); // nda-nemurin-mission-v1
    const def = allMissionDefs().find((d) => d.id === args.missionId);
    if (!def) throw new Error("そのミッションはない");
    if (s.claimedQuests.includes(missionClaimKey(def))) throw new Error("もう受け取っている");
    if ((missionProgressLocal(s)[def.metric] ?? 0) < def.target) throw new Error("まだ達成していない");
    s.claimedQuests.push(missionClaimKey(def));
    let cpGained = 0;
    let card = null;
    let alreadyOwned = false;
    if (def.tickets > 0) { settleTickets(s); s.tickets = (s.tickets ?? 0) + def.tickets; }
    if (def.cp > 0) { s.coins += def.cp; cpGained = def.cp; }
    if (def.limitedCard || def.rewardCardName) {
      const rewardCard = def.rewardCardName ? (nemurin20261230Card(def.rewardCardName) ?? sorcerer20261228Card(def.rewardCardName)) : LIMITED_CARD; // nda-nemurin-mission-v1
      const existing = s.cards.find((c) => c.name === rewardCard.name && c.classId !== "item"); // nda-same-name-reward-v1
      if (existing) { alreadyOwned = true; card = existing; s.coins += 1000; cpGained = 1000; }
      // nda-mission-unique-exempt-v1: ミッション入手は誰でも所持可。
      else { card = ensureBoxArt(insertCard(rewardCard as never)); }
    }
    save();
    return { rewardLabel: def.rewardLabel, ticketsGained: def.tickets, cpGained, card, alreadyOwned, gachaSkin: def.rewardGachaSkin ?? null }; // nda-gacha-skin-ozora-v1
  },

  // nda-story-adv-v1: ストーリー初回クリア報酬（サーバーと同仕様）
  async claimStoryReward(args) {
    const s = db();
    const def = STORY_REWARDS[args.episode];
    if (!def) throw new Error("その話はない");
    if (s.claimedQuests.includes(storyRewardKey(args.episode))) throw new Error("もう受け取っている");
    s.claimedQuests.push(storyRewardKey(args.episode));
    settleTickets(s); s.tickets = (s.tickets ?? 0) + def.tickets;
    s.coins += def.cp;
    save();
    return {
      rewardLabel: def.tickets > 0
        ? `初回クリア報酬 ${def.cp.toLocaleString()}ジュエル・チケット${def.tickets}枚`
        : `宝箱から${def.cp.toLocaleString()}ジュエル`,
      ticketsGained: def.tickets, cpGained: def.cp,
    };
  },


  // ---- マイコレ (nda-mycolle-v1) ローカル保存版 ----
  // サーバー未接続時は自分のマイコレだけ端末に保存する。
  // みんなのマイコレはサーバー接続時のみ。
  async getMyColle() {
    return myColleLocalState();
  },
  async saveMyColle(args) {
    const s = db();
    const m = myColleLocal(s);
    if (!myColleLocalUnlocked(s).includes(args.bgId)) {
      throw new Error("その背景はまだ手に入っていないよ");
    }
    const ids = [...new Set(args.cardIds as number[])].slice(0, 90);
    const snapshots = ids.map((id) => {
      const card = s.cards.find((c) => c.id === id);
      if (!card) throw new Error("カードが見つかりません");
      return { ...card };
    });
    const visibility = args.visibility ?? m.visibility;
    if (args.id) {
      const row = m.collections.find((c) => c.id === args.id);
      if (!row) throw new Error("マイコレが見つかりません");
      row.name = args.name; row.bgId = args.bgId;
      row.visibility = visibility; row.cards = snapshots;
      row.updatedAt = Date.now();
    } else {
      if (m.collections.length >= 20) throw new Error("マイコレは最大20個までだよ");
      m.collections.push({
        id: m.nextId++, name: args.name, bgId: args.bgId,
        visibility, cards: snapshots, updatedAt: Date.now(),
        likes: [], saves: [], comments: [],
      });
    }
    save();
    return myColleLocalState();
  },
  async deleteMyColle(args) {
    const s = db();
    const m = myColleLocal(s);
    m.collections = m.collections.filter((c) => c.id !== args.id);
    save();
    return myColleLocalState();
  },
  async setMyColleVisibility(args) {
    const s = db();
    const m = myColleLocal(s);
    m.visibility = args.visibility;
    for (const c of m.collections) c.visibility = args.visibility;
    save();
    return myColleLocalState();
  },
  async listPublicMyColle() {
    return { collections: [] };
  },
  async toggleMyColleLike(args) {
    const s = db();
    const row = myColleLocal(s).collections.find((c) => c.id === args.id);
    if (!row) throw new Error("マイコレが見つかりません");
    const i = row.likes.indexOf(s.userId);
    if (i >= 0) row.likes.splice(i, 1); else row.likes.push(s.userId);
    save();
    return { liked: i < 0, likeCount: row.likes.length };
  },
  async claimMyColleLikeTickets() {
    // ローカル保存では他人のいいねは発生しない。
    return { claimed: 0, ticketsGained: 0, summonEnergy: settleTickets(db()) };
  },
  async toggleMyColleSave(args) {
    const s = db();
    const row = myColleLocal(s).collections.find((c) => c.id === args.id);
    if (!row) throw new Error("マイコレが見つかりません");
    const i = row.saves.indexOf(s.userId);
    if (i >= 0) row.saves.splice(i, 1); else row.saves.push(s.userId);
    save();
    return { saved: i < 0, saveCount: row.saves.length };
  },
  async listMyColleComments(args) {
    const row = myColleLocal(db()).collections.find((c) => c.id === args.id);
    if (!row) throw new Error("マイコレが見つかりません");
    return { comments: [...row.comments].reverse().slice(0, 100) };
  },
  async addMyColleComment(args) {
    const s = db();
    const row = myColleLocal(s).collections.find((c) => c.id === args.id);
    if (!row) throw new Error("マイコレが見つかりません");
    row.comments.push({
      id: row.comments.length + 1, userId: s.userId,
      name: s.playerName ?? "プレイヤー",
      text: String(args.text).slice(0, 120), createdAt: Date.now(),
    });
    save();
    return { commentCount: row.comments.length };
  },

  async dataStats(args) {
    await requireAdminPasswordLocal(args?.adminPassword);
    return { ...DATA_STATS, check: CHECK_SUMMARY };
  },
};

// Online versus needs the standalone server.
for (const name of [
  "onlineProfile", "onlineJoin", "onlineMatch", "onlineCancel",
  "onlinePublishState", "onlineSubmitRound", "onlinePublishRound",
  "onlinePublishStream", "onlinePublishEvent",
  "onlineSurrender", "onlineClaimTimeout",
  "listFriends", "searchFriend", "requestFriend",
  "respondFriend", "sendFriendGift", "claimFriendGifts",
  "challengeFriend", "pollFriendChallenge", "respondFriendChallenge",
]) {
  localActions[name] = async () => {
    throw new Error(ONLINE_ERROR);
  };
}

function scoreWeekKeyLocal(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}
