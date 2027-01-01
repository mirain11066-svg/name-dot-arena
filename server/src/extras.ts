// その他 hub definitions (player request 2026-12-15): the
// operator mail （メール), the password rewards （あいことば)
// and the campaigns （キャンペーン) shown under the new
// bottom-nav その他 tab.
//
// This module is shared verbatim by the Muse server actions
// (server/src/actions.ts) and the GitHub Pages browser-local
// backend (github/standalone/local-backend.ts, copied into
// the export), so both builds hand out exactly the same
// mail, presents and limited cards. Read / claimed /
// redeemed state is stored by each backend under the keys
// below (quest_claims rows on the server, the claimedQuests
// list in localStorage) — no new table needed.
//
// Password-only cards are deliberately NOT registered as
// fixed characters: name summoning must never produce them
// (generateCard / importCard refuse their names), and their
// illustration is a real generated picture made at redeem
// time and awaited before the card is output, exactly like
// an original summon.

import { sceneForElement, type GeneratedCard } from "./card-core";

export interface MailDef {
  id: string;
  title: string;
  body: string;
  /** ジュエル present attached to the mail (0 = notice only). */
  presentCp: number;
  dateLabel: string;
}

export const MAIL_DEFS: MailDef[] = [
  {
    id: "welcome-20261215",
    title: "ネームドットアリーナへようこそ！",
    body: "運営からのお知らせだよ。名前を入力して召喚すると、その名前だけのカードが生まれる。まずは10枚集めてSP召喚を解放しよう。ささやかなプレゼントを同封したよ。",
    presentCp: 300,
    dateLabel: "2026/12/15",
  },
  // nda-mail-remove-v1: 「その他」追加と開幕記念あいことば
  // キャンペーンのメール2件は削除（2026-12-18）。
  {
    id: "illustration-20261215",
    title: "イラストは完全に生成されてから出るよ",
    body: "召喚したカードは、本物の生成イラストが完全にできて読み込み終わるまで出てこないようになったよ。仮イラストはもう出ないよ。生成に時間がかかっても、魔法陣の前で待っていてね。",
    presentCp: 100,
    dateLabel: "2026/12/15",
  },
];

export interface CampaignDef {
  id: string;
  title: string;
  body: string;
  periodLabel: string;
  /** Password reward this campaign points at, if any. */
  passwordId: string | null;
}

export const CAMPAIGN_DEFS: CampaignDef[] = [
  {
    id: "kaimaku-password",
    title: "開幕記念あいことばキャンペーン",
    body: "あいことばを入力して、名前召喚では手に入らない限定カード「アリーナの守護者ドッ太」を手に入れよう。あいことばはメールでお知らせしているよ。",
    periodLabel: "開催中",
    passwordId: "kaimaku",
  },
  {
    id: "cp-password",
    title: "ジュエルプレゼントあいことば",
    body: "あいことばを入力すると500ジュエルがもらえるよ。あいことばはメールでお知らせしているよ。",
    periodLabel: "開催中",
    passwordId: "cp500",
  },
  {
    id: "energy-max-password",
    title: "チケットあいことば",
    body: "あいことばを入力すると、ガチャチケットが100枚もらえるよ。",
    periodLabel: "開催中",
    passwordId: "energy-max",
  },
  {
    id: "cp-max-password",
    title: "ジュエルマックスあいことば",
    body: "あいことばを入力すると、ジュエルが99999になるよ。",
    periodLabel: "開催中",
    passwordId: "cp-max",
  },
  {
    id: "welcome-present",
    title: "ウェルカムプレゼント",
    body: "メールにジュエルのプレゼントが届いているよ。その他→メールから受け取ってね。",
    periodLabel: "開催中",
    passwordId: null,
  },
];

// The password-only limited card. HP sits in the ordinary
// 800-1100 band; rarity SP (rainbow) marks it as special
// without taking the party's single LR slot.
export const LIMITED_CARD: GeneratedCard = {
  name: "アリーナの守護者ドッ太",
  epithet: "開幕記念限定",
  classId: "warrior",
  elementId: "light",
  rarity: "legend",
  hp: 1000,
  atk: 40,
  intel: 30,
  def: 30,
  spd: 42,
  skill1Name: "ドットブレイク",
  skill1Power: 240,
  skill1Desc: "ドットの光を束ねて敵1体を打つ。30%で相手のこうげきを1段階ダウンさせる。",
  skill1Element: "light",
  skill2Name: "アリーナの喝采",
  skill2Power: 130,
  skill2Desc: "観客の喝采を力に変えて敵全体を打つ。味方全体のすばやさが1段階アップする。",
  skill2Element: "brave",
  abilityName: "限定の輝き",
  abilityDesc: "場に出たとき、味方全体のこうげきが1段階アップする。",
  subElementId: "brave",
  appearance: {
    form: "humanoid",
    skin: "#ffd9b3",
    hairStyle: 1,
    hair: "#f4c92f",
    primary: "#2456c8",
    secondary: "#f4f6fb",
    accent: "#e60033",
    headgear: "crown",
    weapon: "sword",
    back: "cape",
    eye: "#2456c8",
  },
  scene: sceneForElement("light"),
};

export interface PasswordDef {
  id: string;
  /** Accepted spellings, already normalized (see normalizePassword). */
  words: string[];
  rewardLabel: string;
  /** ジュエル paid out (0 when the reward is the limited card). */
  cp: number;
  /** True when the reward is LIMITED_CARD. */
  limitedCard: boolean;
  /** True when the reward refills summon energy to max. */
  energyMax?: boolean;
  /** True when the reward sets ジュエル to 99999. */
  cpMax?: boolean;
  /** True when the reward is one 虹色の大結晶 (nda-rainbow-crystal-v1). Repeatable: pays out every time. */
  rainbowCrystal?: boolean;
  /** nda-next-original-v1: 次に引くオリジナルカードを変身UIありで確定させる。何回でも使用可。 */
  nextTransform?: boolean;
  /** nda-next-original-v1: 次に引くオリジナルカードをEX化可能で確定させる。何回でも使用可。 */
  nextEx?: boolean;
}

export const PASSWORD_DEFS: PasswordDef[] = [
  {
    id: "kaimaku",
    words: ["どっとありーなかいまく"],
    rewardLabel: "限定カード「アリーナの守護者ドッ太」",
    cp: 0,
    limitedCard: true,
  },
  {
    id: "cp500",
    words: ["ありがとうcp"],
    rewardLabel: "500ジュエル",
    cp: 500,
    limitedCard: false,
  },
  {
    id: "energy-max",
    words: ["えなじーまっくす", "energymax"],
    rewardLabel: "ガチャチケット100枚",
    cp: 0,
    limitedCard: false,
    energyMax: true,
  },
  {
    id: "cp-max",
    words: ["cpまっくす", "cpmax", "じゅえるまっくす", "jewelmax"], // nda-jewel-v1 旧あいことばも有効
    rewardLabel: "99999ジュエル",
    cp: 0,
    limitedCard: false,
    cpMax: true,
  },
  {
    // nda-rainbow-crystal-v1 (2026-12-30 未來指示): あいことば
    // 「レベルマックス」で虹色の大結晶が何度でも手に入る。
    // normalizePassword がカタカナ→ひらがなに畳むので
    // 「レベルマックス」「れべるまっくす」どちらでも一致。
    id: "level-max-crystal",
    words: ["れべるまっくす"],
    rewardLabel: "虹色の大結晶",
    cp: 0,
    limitedCard: false,
    rainbowCrystal: true,
  },
  {
    // nda-next-original-v1 (2026-12-30 未來指示): 「へんしん」
    // 「変身」で次に引くオリジナルカードが変身・覚醒UIありで
    // 確定。何回でも使用可能。
    id: "next-transform",
    words: ["へんしん", "変身"],
    rewardLabel: "次に引くオリジナルカードが覚醒UIありで確定！",
    cp: 0,
    limitedCard: false,
    nextTransform: true,
  },
  {
    // nda-next-original-v1: 「EX」で次に引くオリジナルカードが
    // EX化可能（EXイラスト同時適用）で確定。何回でも使用可能。
    id: "next-ex",
    words: ["ex"],
    rewardLabel: "次に引くオリジナルカードがEX化可能で確定！",
    cp: 0,
    limitedCard: false,
    nextEx: true,
  },
  {
    // Release celebration passcode (player request 2026-12-18):
    // 「リリースサンクス」で5000ジュエル (nda-release-thanks-v1).
    id: "release-thanks",
    words: ["りりーすさんくす"],
    rewardLabel: "5000ジュエル",
    cp: 5000,
    limitedCard: false,
  },
];

// Names that name summoning (and code summoning) must never
// produce: the password-only limited card and its short forms.
export const LIMITED_CARD_NAMES: ReadonlySet<string> = new Set([
  LIMITED_CARD.name,
  "ドッ太",
  "アリーナの守護者",
]);

export function isLimitedCardName(name: string): boolean {
  return LIMITED_CARD_NAMES.has(name.trim());
}

// Passwords are forgiving to type: spaces and punctuation
// are ignored, full-width ASCII folds to half-width, and
// katakana folds to hiragana, so 「ドットアリーナかいまく」
// and 「どっとありーな かいまく」 are the same word.
export function normalizePassword(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[！-～]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[\s　・、。!！?？「」『』]/g, "")
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

export function findPassword(raw: string): PasswordDef | null {
  const word = normalizePassword(raw);
  if (!word) return null;
  return PASSWORD_DEFS.find((def) => def.words.includes(word)) ?? null;
}

// Storage keys for read / claimed / redeemed state.
export const mailReadKey = (mailId: string) => `mail-read:${mailId}`;
export const mailPresentKey = (mailId: string) => `mail-present:${mailId}`;
export const passwordKey = (passwordId: string) => `password:${passwordId}`;

// ---- ストーリー報酬 (nda-story-adv-v1, 2026-12-28) ----
// 第1話はデミラの森の宝箱300ジュエル（nda-story-churia-faces-chest-v1、
// 襲われる前・1回だけ）。第2〜14話は初回クリアで1回だけ
// 受け取れる（第11〜14話は nda-story-single-v4 で追加）。
// 話クリア自体はクライアント進行（localStorage）で、
// ここは二重受け取り防止。
export const STORY_REWARDS: Record<number, { cp: number; tickets: number }> = {
  1: { cp: 300, tickets: 0 },
  2: { cp: 700, tickets: 10 }, 3: { cp: 900, tickets: 12 },
  4: { cp: 1100, tickets: 14 }, 5: { cp: 1400, tickets: 16 },
  6: { cp: 1700, tickets: 18 }, 7: { cp: 2000, tickets: 20 },
  8: { cp: 2400, tickets: 22 }, 9: { cp: 2800, tickets: 25 },
  10: { cp: 4000, tickets: 30 }, 11: { cp: 3200, tickets: 32 },
  12: { cp: 3600, tickets: 35 }, 13: { cp: 4200, tickets: 38 },
  14: { cp: 6000, tickets: 50 },
  // nda-story-hadi-v1 第15話は戦闘なし話（会話のみで初回報酬）
  15: { cp: 3000, tickets: 30 }, 16: { cp: 4800, tickets: 42 },
  // nda-story-hadi-oasis-v1 第18話「隊商宿のオアシス」挿入、
  // ピラミッドは第19話へ繰り下げ(報酬額は旧第18話のまま)。
  17: { cp: 5400, tickets: 45 }, 18: { cp: 6400, tickets: 52 },
  19: { cp: 8000, tickets: 60 },
  // nda-story-grandprix-v1 第20〜24話アリーナバトルグランプリ編
  20: { cp: 8500, tickets: 62 }, 21: { cp: 9000, tickets: 65 },
  22: { cp: 9500, tickets: 68 }, 23: { cp: 10500, tickets: 72 },
  24: { cp: 12000, tickets: 80 },
};
// nda-story-hadi-oasis-v1: 第19話ピラミッドは旧第18話の報酬キー
// story-ep18-v1を継承する(受取済みが二重受取にならない)。
// 新第18話隊商宿のオアシスは新キーで、旧ピラミッド受取済みでも
// 受け取れる。
export const storyRewardKey = (episode: number) =>
  episode === 19 ? "story-ep18-v1"
  : episode === 18 ? "story-ep18-oasis-v1"
  : `story-ep${episode}-v1`;

// ---- ミッション (player request 2026-12-17) ----
// 上部巻物アイコンは「その他」ではなくミッション。
// デイリー（JST日替わり）とメイン（恒常）に分け、
// 達成でガチャチケット・ジュエル・特別なカードがもらえる。
// nda-mission-v1
export type MissionMetric =
  | "login" | "cardsToday" | "battlesToday" | "winsToday"
  | "cards" | "cardWins" | "rankWins" | "decks" | "premium" | "scorePlays" | "movesUsed" | "tutorial" // nda-sorcerer-mission-v1 わざ使用回数 // nda-nemurin-mission-v1 チュートリアル完了
  | `name:${string}`; // nda-name-mission-v1 今日の名前ミッション
export interface MissionDef {
  id: string;
  kind: "daily" | "main";
  title: string;
  metric: MissionMetric;
  target: number;
  tickets: number;
  cp: number;
  limitedCard?: boolean;
  /** nda-sorcerer-mission-v1: 報酬カード名（固定カード）と絵のspecies */
  rewardCardName?: string;
  rewardCardSpecies?: string;
  /** nda-gacha-skin-ozora-v1: 報酬ガチャスキンID */
  rewardGachaSkin?: string;
  rewardLabel: string;
}
export const MISSION_DEFS: MissionDef[] = [
  { id: "d-login", kind: "daily", title: "ログインする", metric: "login", target: 1, tickets: 10, cp: 0, rewardLabel: "ガチャチケット10枚" },
  { id: "d-cards3", kind: "daily", title: "今日カードを3枚入手する", metric: "cardsToday", target: 3, tickets: 0, cp: 300, rewardLabel: "300ジュエル" },
  { id: "d-cards10", kind: "daily", title: "今日カードを10枚入手する", metric: "cardsToday", target: 10, tickets: 20, cp: 0, rewardLabel: "ガチャチケット20枚" },
  { id: "d-battle1", kind: "daily", title: "今日バトルを1回する", metric: "battlesToday", target: 1, tickets: 0, cp: 200, rewardLabel: "200ジュエル" },
  { id: "d-battle3", kind: "daily", title: "今日バトルを3回する", metric: "battlesToday", target: 3, tickets: 10, cp: 0, rewardLabel: "ガチャチケット10枚" },
  { id: "d-win1", kind: "daily", title: "今日バトルで1勝する", metric: "winsToday", target: 1, tickets: 0, cp: 500, rewardLabel: "500ジュエル" },
  { id: "m-tutorial-ozora", kind: "main", title: "チュートリアルを完了する（大空のガチャ）", metric: "tutorial", target: 1, tickets: 0, cp: 0, rewardGachaSkin: "ozora", rewardLabel: "ガチャスキン「大空のガチャ」" }, // nda-gacha-skin-ozora-mission-v2 メイン先頭・ネムリンと同名にしない
  { id: "m-cards10", kind: "main", title: "カードを10枚集める", metric: "cards", target: 10, tickets: 0, cp: 500, rewardLabel: "500ジュエル" },
  { id: "m-cards30", kind: "main", title: "カードを30枚集める", metric: "cards", target: 30, tickets: 30, cp: 0, rewardLabel: "ガチャチケット30枚" },
  { id: "m-cards50-card", kind: "main", title: "カードを50枚集める", metric: "cards", target: 50, tickets: 0, cp: 0, limitedCard: true, rewardLabel: "特別なカード「アリーナの守護者ドッ太」" },
  { id: "m-cards100", kind: "main", title: "カードを100枚集める", metric: "cards", target: 100, tickets: 0, cp: 2000, rewardLabel: "2000ジュエル" },
  { id: "m-cards300", kind: "main", title: "カードを300枚集める", metric: "cards", target: 300, tickets: 100, cp: 0, rewardLabel: "ガチャチケット100枚" },
  { id: "m-wins5", kind: "main", title: "バトルで通算5勝する", metric: "cardWins", target: 5, tickets: 0, cp: 500, rewardLabel: "500ジュエル" },
  { id: "m-wins20", kind: "main", title: "バトルで通算20勝する", metric: "cardWins", target: 20, tickets: 30, cp: 0, rewardLabel: "ガチャチケット30枚" },
  { id: "m-rank1", kind: "main", title: "ランクマッチで1勝する", metric: "rankWins", target: 1, tickets: 0, cp: 1000, rewardLabel: "1000ジュエル" },
  { id: "m-rank10", kind: "main", title: "ランクマッチで10勝する", metric: "rankWins", target: 10, tickets: 50, cp: 0, rewardLabel: "ガチャチケット50枚" },
  { id: "m-deck1", kind: "main", title: "デッキを作る", metric: "decks", target: 1, tickets: 0, cp: 300, rewardLabel: "300ジュエル" },
  { id: "m-score1", kind: "main", title: "降臨に挑戦する", metric: "scorePlays", target: 1, tickets: 0, cp: 500, rewardLabel: "500ジュエル" },
  { id: "m-premium1", kind: "main", title: "カードをプレミアム化する", metric: "premium", target: 1, tickets: 30, cp: 0, rewardLabel: "ガチャチケット30枚" },
  { id: "m-tutorial-nemurin", kind: "main", title: "チュートリアルを完了する", metric: "tutorial", target: 1, tickets: 0, cp: 0, rewardCardName: "ネムリン", rewardCardSpecies: "nemurin-mission", rewardLabel: "SSRカード「ネムリン」" }, // nda-nemurin-mission-v1 アイコンの子
  { id: "m-moves30-sorcerer", kind: "main", title: "わざを30回使ってみよう！", metric: "movesUsed", target: 30, tickets: 0, cp: 0, rewardCardName: "ソーサラー", rewardCardSpecies: "sorcerer-mission", rewardLabel: "SSRカード「ソーサラー」" }, // nda-sorcerer-mission-v1
];

// ---- 今日の名前ミッション (nda-name-mission-v1, 2027-01-01 未來指示) ----
// 単調さ改善の1つ目。名前条件プールから日替わりで3件だけ出す。
// 今日入手したカードの名前・レアリティだけで判定するので、
// ガチャの名前選びそのものが目的になる。報酬はチケット／ジュエル。
interface NameMissionPool {
  id: string; title: string; target: number; tickets: number; cp: number;
  test: (name: string, rarity: string) => boolean;
}
const has = (...words: string[]) => (name: string) => words.some((w) => name.includes(w));
const RARITY_RANK: Record<string, number> = { normal: 0, rare: 1, sr: 2, ultra: 3, legend: 4, lr: 5 };
export const NAME_MISSION_POOL: NameMissionPool[] = [
  { id: "ice", title: "「氷」の名前のカードを今日入手する", target: 1, tickets: 0, cp: 500, test: has("氷", "こおり", "コオリ") },
  { id: "star", title: "「星」の名前のカードを今日入手する", target: 1, tickets: 0, cp: 500, test: has("星", "ほし", "ホシ") },
  { id: "moon", title: "「月」の名前のカードを今日入手する", target: 1, tickets: 10, cp: 0, test: has("月", "つき", "ツキ") },
  { id: "dragon", title: "「龍」の名前のカードを今日入手する", target: 1, tickets: 10, cp: 0, test: has("龍", "竜", "ドラゴン") },
  { id: "len3", title: "3文字の名前のカードを今日入手する", target: 1, tickets: 0, cp: 300, test: (n) => [...n].length === 3 },
  { id: "len2", title: "2文字の名前のカードを今日入手する", target: 1, tickets: 0, cp: 300, test: (n) => [...n].length === 2 },
  { id: "len5", title: "5文字以上の名前のカードを今日入手する", target: 1, tickets: 0, cp: 300, test: (n) => [...n].length >= 5 },
  { id: "hiragana", title: "ひらがなだけの名前のカードを今日入手する", target: 1, tickets: 10, cp: 0, test: (n) => /^[ぁ-んー]+$/.test(n) },
  { id: "katakana", title: "カタカナだけの名前のカードを今日入手する", target: 1, tickets: 10, cp: 0, test: (n) => /^[ァ-ヶー]+$/.test(n) },
  { id: "sr2", title: "SR以上のカードを今日2枚入手する", target: 2, tickets: 0, cp: 500, test: (_n, r) => (RARITY_RANK[r] ?? 0) >= 2 },
  { id: "ssr", title: "SSR以上のカードを今日入手する", target: 1, tickets: 0, cp: 1000, test: (_n, r) => (RARITY_RANK[r] ?? 0) >= 3 },
  { id: "ur", title: "UR以上のカードを今日入手する", target: 1, tickets: 30, cp: 0, test: (_n, r) => (RARITY_RANK[r] ?? 0) >= 4 },
];
export function todaysNameMissionDefs(day = missionDayKey()): MissionDef[] {
  const seed = [...day].reduce((a, c) => a * 31 + c.charCodeAt(0), 7);
  const picked: NameMissionPool[] = [];
  for (let i = 0; picked.length < 3 && i < NAME_MISSION_POOL.length * 2; i++) {
    const cand = NAME_MISSION_POOL[(seed + i * 5) % NAME_MISSION_POOL.length];
    if (!picked.includes(cand)) picked.push(cand);
  }
  return picked.map((m) => ({
    id: `dn-${m.id}`, kind: "daily" as const, title: m.title,
    metric: `name:${m.id}` as MissionMetric, target: m.target,
    tickets: m.tickets, cp: m.cp,
    rewardLabel: m.tickets > 0 ? `ガチャチケット${m.tickets}枚` : `${m.cp}ジュエル`,
  }));
}
export const allMissionDefs = (day = missionDayKey()): MissionDef[] =>
  [...todaysNameMissionDefs(day), ...MISSION_DEFS];
export function nameMissionProgress(
  cards: { name: string; rarity: string; createdAtMs: number }[],
  dayStartMs: number,
): Record<string, number> {
  const today = cards.filter((c) => c.createdAtMs >= dayStartMs);
  const out: Record<string, number> = {};
  for (const m of NAME_MISSION_POOL) {
    out[`name:${m.id}`] = today.filter((c) => m.test(c.name, c.rarity)).length;
  }
  return out;
}

// JSTの日付キー（デイリー受取・当日カウンタ用）。
export function missionDayKey(now = Date.now()): string {
  const jst = new Date(now + 9 * 60 * 60 * 1000);
  return jst.toISOString().slice(0, 10);
}
export const missionClaimKey = (def: MissionDef, day = missionDayKey()) =>
  def.kind === "daily" ? `mission:${def.id}:${day}` : `mission:${def.id}`;
export const missionCountPrefix = (metric: string, day = missionDayKey()) =>
  `mission-count:${metric}:${day}:`;

