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
  /** CP present attached to the mail (0 = notice only). */
  presentCp: number;
  dateLabel: string;
}

export const MAIL_DEFS: MailDef[] = [
  {
    id: "welcome-20261215",
    title: "ネームドットアリーナへようこそ！",
    body: "運営からのお知らせだよ。名前を入力して召喚すると、その名前だけのカードが生まれる。まずは10枚集めてアイテム召喚を解放しよう。ささやかなプレゼントを同封したよ。",
    presentCp: 300,
    dateLabel: "2026/12/15",
  },
  {
    id: "other-hub-20261215",
    title: "「その他」が追加されたよ",
    body: "下部メニューのバトルの右に「その他」を追加したよ。中身は設定（サウンドの音量調節）、メール、あいことば、キャンペーンだよ。戦闘BGMも大きくしたよ。",
    presentCp: 0,
    dateLabel: "2026/12/15",
  },
  {
    id: "password-campaign-20261215",
    title: "開幕記念あいことばキャンペーン",
    body: "あいことば「ドットアリーナかいまく」を入力すると、名前召喚では手に入らない限定カード「アリーナの守護者ドッ太」がもらえるよ。あいことば「ありがとうCP」ではCP500がもらえるよ。その他→あいことばから入力してね。",
    presentCp: 0,
    dateLabel: "2026/12/15",
  },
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
    title: "CPプレゼントあいことば",
    body: "あいことばを入力するとCP500がもらえるよ。あいことばはメールでお知らせしているよ。",
    periodLabel: "開催中",
    passwordId: "cp500",
  },
  {
    id: "energy-max-password",
    title: "エナジー全回復あいことば",
    body: "あいことばを入力すると、サモンエナジーが最大まで全回復するよ。",
    periodLabel: "開催中",
    passwordId: "energy-max",
  },
  {
    id: "cp-max-password",
    title: "CPマックスあいことば",
    body: "あいことばを入力すると、CPが99999になるよ。",
    periodLabel: "開催中",
    passwordId: "cp-max",
  },
  {
    id: "welcome-present",
    title: "ウェルカムプレゼント",
    body: "メールにCPのプレゼントが届いているよ。その他→メールから受け取ってね。",
    periodLabel: "開催中",
    passwordId: null,
  },
];

// The password-only limited card. HP sits in the ordinary
// 800-1100 band; rarity SP (rainbow) marks it as special
// without taking the party's single SPLR slot.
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
  /** CP paid out (0 when the reward is the limited card). */
  cp: number;
  /** True when the reward is LIMITED_CARD. */
  limitedCard: boolean;
  /** True when the reward refills summon energy to max. */
  energyMax?: boolean;
  /** True when the reward sets CP to 99999. */
  cpMax?: boolean;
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
    rewardLabel: "CP500",
    cp: 500,
    limitedCard: false,
  },
  {
    id: "energy-max",
    words: ["えなじーまっくす", "energymax"],
    rewardLabel: "サモンエナジー全回復",
    cp: 0,
    limitedCard: false,
    energyMax: true,
  },
  {
    id: "cp-max",
    words: ["cpまっくす", "cpmax"],
    rewardLabel: "CP99999",
    cp: 0,
    limitedCard: false,
    cpMax: true,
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
