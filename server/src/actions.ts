// Actions for the name card game: summon (generate + collect), collection
// management, enemy generation and battle result recording.

import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { privileged } from "@space/privileged";
import { and, desc, eq, inArray, isNull, or, sql } from "drizzle-orm";
import * as schema from "./schema";
import {
canonicalNameFor,
clampAbsStat,
defenseForCard,
applySushiDesign,
applyGenericMechanics,
artPromptForCard,
formForName,
generateFromName,
generateOriginalCard,
fallbackSkillDesc,
isPsychicSpecies,
normalizeOriginalSkills,
stripCardTextFields,
stripInternalMarkers,
remapOriginalRawHp,
remapOriginalStoredHp,
remapStoredHp,
randomEnemyName,
sceneForElement,
SPECIAL_ENEMY_NAMES,
sushiKindForName,
spRarityForCard,
type CardScene,
type GeneratedCard,
} from "./generate";
import { SUMMON_NAME_COLLISIONS } from "./collisions";
import { KAMEN_RIDER_RARITY } from "./cards/kamen-rider";
import { SENTAI_RARITY } from "./cards/sentai";
import { PRECURE_RARITY } from "./cards/precure";
import { BSD_RARITY } from "./cards/bsd"; // nda-bsd50-v1
import { YAIBA_RARITY } from "./cards/yaiba"; // nda-yaiba30-v1
import { FFX_RARITY } from "./cards/ffx"; // nda-ffx-c-v1
import { DQM4_RARITY } from "./cards/dqm4"; // nda-dqm4-580-v1
import { YW3_RARITY } from "./cards/youkaiwatch3-20261223"; // nda-yw3-100-v1
import { BLEACH_RARITY } from "./cards/bleach-20261223"; // nda-bleach-100-v1
import { BLEACH2_RARITY } from "./cards/bleach2-20261223"; // nda-bleach-200-v1
import { HEROACA_RARITY } from "./cards/heroaca-20261223"; // nda-heroaca-99-v1
import { HEROACA2_RARITY } from "./cards/heroaca2-20261223"; // nda-heroaca-200-v1
import { KIMETSU_RARITY } from "./cards/kimetsu-20261223"; // nda-kimetsu-100-v1
import { HAIKYUU_RARITY } from "./cards/haikyuu-20261223"; // nda-haikyuu-99-v1
import { GINTAMA_RARITY } from "./cards/gintama-20261223"; // nda-gintama-100-v1
import { SHINGEKI_RARITY } from "./cards/shingeki-20261224"; // nda-shingeki-100-v1
import { BLACKCLOVER_RARITY } from "./cards/blackclover-20261224"; // nda-blackclover-100-v1
import { TOKYOGHOUL_RARITY } from "./cards/tokyoghoul-20261224"; // nda-tokyoghoul-98-v1
import { ANSATSU_RARITY } from "./cards/ansatsu-20261224"; // nda-ansatsu-99-v1
import { DRSTONE_RARITY } from "./cards/ds-20261224"; // nda-drstone-100-v1
import { ENEN_RARITY } from "./cards/enen-20261224"; // nda-enen-100-v1
import { BLUELOCK_RARITY } from "./cards/bluelock-20261229"; // nda-bluelock-98-v1
import { OPM_RARITY } from "./cards/opm-20261229"; // nda-opm-99-v1
import { IY_RARITY } from "./cards/inuyasha-20261229"; // nda-inuyasha-99-v1
import { RB_RARITY } from "./cards/reborn-20261229"; // nda-reborn-97-v1
import { FT_RARITY } from "./cards/fairytail-20261229"; // nda-fairytail-100-v1
import { TS_RARITY } from "./cards/tensura-20261229"; // nda-tensura-100-v1
import { RZ_RARITY } from "./cards/rezero-20261229"; // nda-rezero-94-v1
import { SAO100_RARITY } from "./cards/sao-20261229"; // nda-sao-92-v1
import { OVL_RARITY } from "./cards/overlord-20261229"; // nda-ovl-98-v1
import { TAI_RARITY } from "./cards/toaru-index-20261229"; // nda-tai-86-v1
import { CN_RARITY } from "./cards/conan-20261229"; // nda-conan-82-v1
import { MHK_RARITY } from "./cards/mahouka-20261229"; // nda-mahouka-78-v1
import { TATE_RARITY } from "./cards/tate-20261230"; // nda-tate-96-v1
import { KORUNI_RARITY } from "./cards/koruni-20261224"; // nda-koruni-v1
import { ROHAN_RARITY } from "./cards/rohan-20261226"; // nda-rohan-v1
import { JOSUKE_RARITY } from "./cards/josuke-20261226"; // nda-josuke-v1
import { JOTARO_RARITY } from "./cards/jotaro-20261226"; // nda-jotaro-v1
import { TETO_RARITY } from "./cards/teto-20261227"; // nda-teto-v1
import { LILLIE_RARITY } from "./cards/lillie-20261227"; // nda-lillie-v1
import { AKAI_RARITY } from "./cards/akai-20261227"; // nda-akai-v1
import { MIKU_RARITY } from "./cards/miku-20261227"; // nda-miku-v1
import { CONNIE_RARITY } from "./cards/connie-20261227"; // nda-connie-v1
import { HIKARI_RARITY } from "./cards/hikari-20261227"; // nda-hikari-v1
import { MIKEY_RARITY } from "./cards/mikey-20261227"; // nda-mikey-v1
import { KIZUNA_RARITY } from "./cards/kizuna-20261227"; // nda-kizuna-v1
import { GINTOKI_RARITY } from "./cards/gintoki-20261227"; // nda-gintoki-v1
import { AKAZA_RARITY } from "./cards/akaza-20261227"; // nda-akaza-v1
import { MITSURI_RARITY } from "./cards/mitsuri-20261227"; // nda-mitsuri-v1
import { ZENITSU_RARITY } from "./cards/zenitsu-20261227"; // nda-zenitsu-v1
import { SENYA_RARITY } from "./cards/senya-20261227"; // nda-senya-v1
import { MARIE_RARITY } from "./cards/marie-20261227"; // nda-marie-v1
import { MOTOKO_RARITY } from "./cards/motoko-20261227"; // nda-motoko-v1
import { KORUNI_ZA_RARITY } from "./cards/koruni-za-20261227"; // nda-koruni-za-v1
import { ANARCHY_STOCKING_RARITY } from "./cards/anarchy-stocking-20261227"; // nda-anarchy-stocking-v1
import { IRIS_BW2_RARITY } from "./cards/iris-bw2-20261227"; // nda-iris-bw2-v1
import { YE_SHUNGUANG_RARITY } from "./cards/ye-shunguang-20261227"; // nda-ye-shunguang-v1
import { STEELIX_RARITY } from "./cards/steelix-20261227"; // nda-steelix-v2
import { RUNERIGUS_RARITY } from "./cards/runerigus-20261227"; // nda-runerigus-v2
import { REMIELLE_DAN_RARITY } from "./cards/remielle-dan-20261227"; // nda-remielle-dan-v1
import { SERPERIOR_RARITY } from "./cards/serperior-20261227"; // nda-serperior-v2
import { COFAGRIGUS_RARITY } from "./cards/cofagrigus-20261227"; // nda-cofagrigus-v2
import { EXPLOUD_RARITY } from "./cards/exploud-20261227"; // nda-exploud-v2
import { MEOWSCARADA_RARITY } from "./cards/meowscarada-20261227"; // nda-meowscarada-v2
import { SUBETE_UBAUNE_RARITY } from "./cards/subete-ubaune-20261227"; // nda-subete-ubaune-v1
import { SHISA_RARITY } from "./cards/shisa-20261227"; // nda-shisa-v2
import { KORAIDON_RARITY } from "./cards/koraidon-20261227"; // nda-koraidon-v2
import { MIRAIDON_RARITY } from "./cards/miraidon-20261227"; // nda-miraidon-v2
import { SHAGARU_RARITY } from "./cards/shagaru-20261227"; // nda-shagaru-v2
import { FLUTTERMANE_RARITY } from "./cards/fluttermane-20261227"; // nda-fluttermane-v2
import { BELLATRIX_RARITY } from "./cards/bellatrix-20261228"; // nda-bellatrix-v1
import { DRUM_RARITY } from "./cards/drum-20261228"; // nda-drum-vivant-v2
import { JANE_DOE_RARITY, janeDoe20261228Card, janeDoeExCard } from "./cards/jane-doe-20261228"; // nda-jane-doe-v2 nda-ex-evolve-v1
import { LINDVERNE_RARITY } from "./cards/lindverne-20261228"; // nda-lindverne-v1
import { MOTSUAKI_GAKI_RARITY } from "./cards/motsuaki-gaki-20261228"; // nda-motsuaki-gaki-v1
import { IRONVALIANT_RARITY } from "./cards/ironvaliant-20261228"; // nda-ironvaliant-v2
import { REI_CARDS_RARITY } from "./cards/rei-cards-20261228"; // nda-rei-cards-v1 固定5枚
import { TUTORIAL_FOES_RARITY } from "./cards/tutorial-foes-20261229"; // nda-tutorial-foes-v1
import { SORCERER_RARITY, sorcerer20261228Card } from "./cards/sorcerer-20261228"; // nda-sorcerer-mission-v1
import { NEMURIN_RARITY, nemurin20261230Card } from "./cards/nemurin-20261230"; // nda-nemurin-mission-v1
import { OWARI_RARITY } from "./cards/owari-20261228"; // nda-owari-v1
import { UMBREON_RARITY } from "./cards/umbreon-20261228"; // nda-umbreon-v2
import { YVONNE_RARITY } from "./cards/yvonne-20261228"; // nda-yvonne-v1
import { SEIKA_ZA_RARITY } from "./cards/seika-za-20261228"; // nda-seika-za-v1
import { SCORPIAD_RARITY } from "./cards/scorpiad-20261228"; // nda-scorpiad-v1
import { VIDEL_RARITY } from "./cards/videl-20261228"; // nda-videl-v1
import { GENOS_RARITY } from "./cards/genos-20261229"; // nda-genos-v2
import { GOJO_RARITY } from "./cards/gojo-20261229"; // nda-gojo-v2
import { TOJI_RARITY } from "./cards/toji-20261229"; // nda-toji-v2
import { YVELTAL_RARITY } from "./cards/yveltal-20261228"; // nda-yveltal-v2
import { LINNAY_RARITY } from "./cards/linnay-20261227"; // nda-linnay-v1
import { VERONICA_RARITY } from "./cards/veronica-20261227"; // nda-veronica-v1
import { DQM3_RARITY } from "./cards/dqm3"; // nda-dqm3-120-v1
import { DQMSL_RARITY } from "./cards/dqmsl"; // nda-dqmsl-910-v1
import { IRURUKA_RARITY } from "./cards/iruruka"; // nda-iruruka-476-v1
import { DATA_STATS } from "./data-stats";
import { CHECK_SUMMARY } from "./check-summary";
import { onlineActions } from "./online";
import {
  claimCardOwnership,
  isOwnedByOther,
  isOwnedByOtherError,
  releaseAllOwnedCards,
  releaseCardOwnershipIfMine,
  releaseOwnedCard,
} from "./ownership"; // nda-world-unique-owner-v1
import { tradeActions } from "./trade"; // nda-trade-v1
import {
expAward,
levelFromExp,
levelProgress,
titleById,
PLAYER_TITLES,
type ExpAward,
} from "./player-level";
import { parseWorkTitleId, workTitleProgress, WORK_BY_SPECIES } from "./work-titles";
import {
artKeyUrl,
canonicalNameKey,
getCanonical,
registerCanonical,
sha256Hex,
validateArtBytes,
} from "./canonical";
import {
ART_BOX,
artBoxFile,
artBoxRemaining,
pickArtBoxEntry,
  pickArtBoxEntryRelaxed,
} from "./art-box";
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
} from "./extras";

const appearanceSchema = z.object({
  species: z.string().optional(),
  form: z.string().optional(),
  skin: z.string(),
  hairStyle: z.number(),
  hair: z.string(),
  primary: z.string(),
  secondary: z.string(),
  accent: z.string(),
  headgear: z.string(),
  weapon: z.string(),
  back: z.string(),
  eye: z.string(),
  gender: z.enum(["male", "female"]).optional(), // nda-first-gender-v1
  exPossible: z.boolean().optional(), // nda-ex-preserve-v1
  exArt: z.boolean().optional(),
  exForm: z.boolean().optional(),
  exUnlocked: z.boolean().optional(),
  exBase: z.record(z.string(), z.unknown()).optional(),
  originalForced: z.boolean().optional(), // nda-world-unique-owner-v1 固定名のオリジナル
});

const sceneSchema = z.object({
  bgTop: z.string(),
  bgBottom: z.string(),
  pattern: z.enum(["rays", "stars", "waves", "flames", "aurora", "vortex", "grid", "rings"]),
  effect: z.enum(["sparkles", "embers", "bubbles", "snow", "leaves", "petals", "bolts", "motes", "none"]),
  effectColor: z.string(),
});

const fighterSchema = z.object({
  name: z.string(),
  epithet: z.string(),
  classId: z.string(),
  elementId: z.string(),
  rarity: z.enum(["normal", "rare", "sr", "ultra", "legend", "lr"]),
  hp: z.number(),
  atk: z.number(),
  // ぼうぎょ (2026-12-17): derived stat, see defenseForCard.
  def: z.number().optional(),
  spd: z.number(),
  skill1Name: z.string(),
  skill1Power: z.number(),
  skill1Desc: z.string().nullable(),
  skill1Element: z.string(),
  skill2Name: z.string(),
  skill2Power: z.number(),
  skill2Desc: z.string().nullable(),
  skill2Element: z.string(),
  abilityName: z.string().nullable().optional(),
  abilityDesc: z.string().nullable().optional(),
  subElementId: z.string().nullable().optional(),
  appearance: appearanceSchema,
  scene: sceneSchema,
  // The card's stored generated illustration (own-origin blob URL),
  // when one has been made for it; fixed characters carry built-in
  // art instead and wild enemies have none.
  artUrl: z.string().nullable().optional(),
  // True when artUrl is a raw free-service picture (the
  // standalone server's Pollinations fallback) that the
  // client still has to finish into dot art and store back
  // via saveCardArt — that model ignores "pixel art".
  artNeedsDot: z.boolean().optional(),
  // プレミアム化済み (プレミアムスリーブ): gold rainbow frame.
  premium: z.boolean().optional(),
  // エフェクトスリーブ装着 (nda-effect-sleeve-v1)
  effectSleeve: z.enum(["heart", "star", "sound"]).nullable().optional(), // nda-sound-sleeve-v1
  atkBoost: z.number().optional(),
  defBoost: z.number().optional(),
  spdBoost: z.number().optional(),
  // 正規カード台帳のID (normalized name) and canonical art
  // hash, carried by QR exchange codes so the importer can
  // resolve the shared canonical card / illustration.
  canonicalId: z.string().optional(),
  artHash: z.string().optional(),
});

const cardSchema = fighterSchema.extend({
  premium: z.boolean(),
  effectSleeve: z.enum(["heart", "star", "sound"]).nullable(),
  atkBoost: z.number(),
  defBoost: z.number(),
  spdBoost: z.number(),
  id: z.number(),
  serial: z.number(),
  certCode: z.string(),
  wins: z.number(),
  losses: z.number(),
  createdAt: z.string(),
});

// Every card is one of a kind: its serial number is its row id and its
// certificate code is a hash of id + name, so no two cards can share one.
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

type CardRow = typeof schema.cards.$inferSelect;

// ポケモン人間キャラ第5弾 (batch 5) ships its dedicated
// illustrations as bundled client assets (client/src/assets/
// pkhu*-art.webp, wired into sprite.tsx FULL_CARD_ART). Those
// pictures must also reach the card response as artUrl — the
// field every other illustrated card carries — so the exact
// bundled bytes are mirrored into blob storage under a
// "builtin-art/<species>" key the first time the card is
// summoned or re-synced, and toCard honours a blob on a fixed
// card only when its key carries that prefix (a stale generated
// picture stored before a character became fixed still never
// shadows its built-in art).
const BUNDLED_ART_FILES: Record<string, string> = {
  pkhuararagi: "pkhuararagi-art.webp",
  pkhubell: "pkhubell-art.webp",
  pkhuwally: "pkhuwally-art.webp",
  pkhuzinnia: "pkhuzinnia-art.webp",
  pkhupryce: "pkhupryce-art.webp",
  pkhublaine: "pkhublaine-art.webp",
  pkhusurge: "pkhusurge-art.webp",
  pkhuerika: "pkhuerika-art.webp",
  pkhusabrina: "pkhusabrina-art.webp",
  pkhukoga: "pkhukoga-art.webp",
  pkhulorelei: "pkhulorelei-art.webp",
  pkhubruno: "pkhubruno-art.webp",
  pkhuskyla: "pkhuskyla-art.webp",
  pkhuelesa: "pkhuelesa-art.webp",
  pkhunanu: "pkhunanu-art.webp",
  pkhumilo: "pkhumilo-art.webp",
  // ポケモン人間キャラ第6弾 (batch 6) — same mechanism as batch 5.
  pkhumagnolia: "pkhumagnolia-art.webp",
  pkhusonia: "pkhusonia-art.webp",
  pkhuagatha: "pkhuagatha-art.webp",
  pkhuphoebe: "pkhuphoebe-art.webp",
  pkhulana: "pkhulana-art.webp",
  pkhukamado: "pkhukamado-art.webp",
  pkhumustard: "pkhumustard-art.webp",
  pkhuhau: "pkhuhau-art.webp",
  pkhugladion: "pkhugladion-art.webp",
  pkhumolayne: "pkhumolayne-art.webp",
  pkhukabu: "pkhukabu-art.webp",
  pkhuallister: "pkhuallister-art.webp",
  pkhubede: "pkhubede-art.webp",
  pkhuavery: "pkhuavery-art.webp",
  pkhuklara: "pkhuklara-art.webp",
  pkhurose: "pkhurose-art.webp",
  // ポケモン人間キャラ第7弾 (batch 7) — same mechanism as batch 6.
  pkhuoleana: "pkhuoleana-art.webp",
  pkhypeony: "pkhypeony-art.webp",
  pkhuhala: "pkhuhala-art.webp",
  pkhuolivia: "pkhuolivia-art.webp",
  pkhuhapu: "pkhuhapu-art.webp",
  pkhugordie: "pkhugordie-art.webp",
  pkhumelony: "pkhumelony-art.webp",
  pkhuadaman: "pkhuadaman-art.webp",
  pkhuirida: "pkhuirida-art.webp",
  pkhubrassius: "pkhubrassius-art.webp",
  pkhuiono: "pkhuiono-art.webp",
  pkhukaty: "pkhukaty-art.webp",
  pkhutulip: "pkhutulip-art.webp",
  pkhuryme: "pkhuryme-art.webp",
  pkhuturo: "pkhuturo-art.webp",
  pkhusada: "pkhusada-art.webp",
  // ポケモン人間キャラ第8弾 (batch 8) — same mechanism as batch 7.
  pkhubarry: "pkhubarry-art.webp",
  pkhucalem: "pkhucalem-art.webp",
  pkhutierno: "pkhutierno-art.webp",
  pkhushauna: "pkhushauna-art.webp",
  pkhutrevor: "pkhutrevor-art.webp",
  pkhucalaba: "pkhucalaba-art.webp",
  pkhukofu: "pkhukofu-art.webp",
  pkhudendra: "pkhudendra-art.webp",
  pkhuacerola: "pkhuacerola-art.webp",
  pkhukahili: "pkhukahili-art.webp",
  pkhupoppy: "pkhupoppy-art.webp",
  pkhulacey: "pkhulacey-art.webp",
  pkhuvolo: "pkhuvolo-art.webp",
  pkhulaventon: "pkhulaventon-art.webp",
  pkhumina: "pkhumina-art.webp",
  pkhucaitlin: "pkhucaitlin-art.webp",
  pkhuvalerie: "pkhuvalerie-art.webp",
  pkhuwinona: "pkhuwinona-art.webp",
  pkhuflannery: "pkhuflannery-art.webp",
  pkhuroxanne: "pkhuroxanne-art.webp",
  pkhuroark: "pkhuroark-art.webp",
  pkhugardenia: "pkhugardenia-art.webp",
  pkhumaylene: "pkhumaylene-art.webp",
  pkhuvolkner: "pkhuvolkner-art.webp",
  pkhufantina: "pkhufantina-art.webp",
  pkhucandice: "pkhucandice-art.webp",
  pkhuaaron: "pkhuaaron-art.webp",
  pkhubertha: "pkhubertha-art.webp",
  pkhuflint: "pkhuflint-art.webp",
  pkhulucian: "pkhulucian-art.webp",
  pkhuelm: "pkhuelm-art.webp",
  pkhuclay: "pkhuclay-art.webp",
  // ポケモン人間キャラ第10弾 (batch 10) — same mechanism as batch 9.
  pkhubrawly: "pkhubrawly-art.webp",
  pkhuwattson: "pkhuwattson-art.webp",
  pkhujuan: "pkhujuan-art.webp",
  pkhusidney: "pkhusidney-art.webp",
  pkhuglacia: "pkhuglacia-art.webp",
  pkhuilima: "pkhuilima-art.webp",
  pkhumallow: "pkhumallow-art.webp",
  pkhusabi: "pkhusabi-art.webp",
  pkhulian: "pkhulian-art.webp",
  pkhumarley: "pkhumarley-art.webp",
  pkhumelli: "pkhumelli-art.webp",
  pkhuarezu: "pkhuarezu-art.webp",
  pkhubeni: "pkhubeni-art.webp",
  pkhuingo: "pkhuingo-art.webp",
  pkhucogita: "pkhucogita-art.webp",
  pkhuraifort: "pkhuraifort-art.webp",
  // ポケモン人間キャラ第11弾 (batch 11) — same mechanism as batch 10.
  pkhutyme: "pkhutyme-art.webp",
  pkhumiriam: "pkhumiriam-art.webp",
  pkhusaguaro: "pkhusaguaro-art.webp",
  pkhubriar: "pkhubriar-art.webp",
  pkhucyrano: "pkhucyrano-art.webp",
  pkhuroxie: "pkhuroxie-art.webp",
  pkhumarlon: "pkhumarlon-art.webp",
  pkhubrycen: "pkhubrycen-art.webp",
  pkhugrimsley: "pkhugrimsley-art.webp",
  pkhumarshal: "pkhumarshal-art.webp",
  pkhushauntal: "pkhushauntal-art.webp",
  pkhuhugh: "pkhuhugh-art.webp",
  pkhudrayden: "pkhudrayden-art.webp",
  // 女神転生・ペルソナ第1弾 (batch 1) — same mechanism.
  smtjoker: "smtjoker-art.webp",
  smtnarukami: "smtnarukami-art.webp",
  smtyuki: "smtyuki-art.webp",
  // 女神転生・ペルソナ第2弾 (batch 2) — same mechanism.
  smtmorgana: "smtmorgana-art.webp",
  smtryuji: "smtryuji-art.webp",
  smtann: "smtann-art.webp",
  smtyusuke: "smtyusuke-art.webp",
  smtmakoto: "smtmakoto-art.webp",
  smtfutaba: "smtfutaba-art.webp",
  smtharu: "smtharu-art.webp",
  smtakechi: "smtakechi-art.webp",
  smtyosuke: "smtyosuke-art.webp",
  smtchie: "smtchie-art.webp",
  smtyukiko: "smtyukiko-art.webp",
  smtnaoto: "smtnaoto-art.webp",
  smtyukari: "smtyukari-art.webp",
  yukari: "yukari-art.webp",
  smtjunpei: "smtjunpei-art.webp",
  junpei: "junpei-art.webp",
  fuuka: "fuuka-art.webp",
  mitsuru: "mitsuru-art.webp",
  akihiko: "akihiko-art.webp",
  shinjiro: "shinjiro-art.webp",
  smtmitsuru: "smtmitsuru-art.webp",
  smtakihiko: "smtakihiko-art.webp",
  // 女神転生・ペルソナ第3弾 (batch 3) — same mechanism.
  smtaigis: "smtaigis-art.webp",
  aigis: "aigis-art.webp",
  "aigis-orgia": "aigis-orgia-art.webp",
  smtkoromaru: "smtkoromaru-art.webp",
  smtshinjiro: "smtshinjiro-art.webp",
  smtfuuka: "smtfuuka-art.webp",
  smtken: "smtken-art.webp",
  ken: "ken-art.webp",
  koromaru: "koromaru-art.webp",
  sunsun: "sunsun-art.webp",
  smtryoji: "smtryoji-art.webp",
  smtadachi: "smtadachi-art.webp",
  smtrise: "smtrise-art.webp",
  smtkanji: "smtkanji-art.webp",
  smtkuma: "smtkuma-art.webp",
  smtnanako: "smtnanako-art.webp",
  smtkasumi: "smtkasumi-art.webp",
  smtmaruki: "smtmaruki-art.webp",
  smtkawakami: "smtkawakami-art.webp",
  smttakemi: "smttakemi-art.webp",
  smtmishima: "smtmishima-art.webp",
  smtohya: "smtohya-art.webp",
  // 女神転生・ペルソナ第4弾 (batch 4) — same mechanism.
  smtikutsuki: "smtikutsuki-art.webp",
  smttakeharu: "smttakeharu-art.webp",
  smtryotaro: "smtryotaro-art.webp",
  smtsaki: "smtsaki-art.webp",
  smtmitsuo: "smtmitsuo-art.webp",
  smtsojiro: "smtsojiro-art.webp",
  smtkunikazu: "smtkunikazu-art.webp",
  smtsae: "smtsae-art.webp",
  smtraidou: "smtraidou-art.webp",
  smtnarumi: "smtnarumi-art.webp",
  smtkaya: "smtkaya-art.webp",
  smtmaki: "smtmaki-art.webp",
  smteriko: "smteriko-art.webp",
  smtmaya: "smtmaya-art.webp",
  smtlavenza: "smtlavenza-art.webp",
  smtkyoji: "smtkyoji-art.webp",
  // 女神転生・ペルソナ第5弾 (batch 5) — same mechanism.
  smttatsuya: "smttatsuya-art.webp",
  smtlisa: "smtlisa-art.webp",
  smtyukino: "smtyukino-art.webp",
  smtreiji: "smtreiji-art.webp",
  smtkei: "smtkei-art.webp",
  smteikichi: "smteikichi-art.webp",
  smthidehiko: "smthidehiko-art.webp",
  smtigor: "smtigor-art.webp",
  smtmargaret: "smtmargaret-art.webp",
  smtelizabeth: "smtelizabeth-art.webp",
  smtwalter: "smtwalter-art.webp",
  smtjonathan: "smtjonathan-art.webp",
  smtisabeau: "smtisabeau-art.webp",
  smtdemifiend: "smtdemifiend-art.webp",
  smtflynn: "smtflynn-art.webp",
  smtsudou: "smtsudou-art.webp",
  // メタファー：リファンタジオ第1弾 — same mechanism.
  mrfwill: "mrfwill-art.webp",
  mrfgallica: "mrfgallica-art.webp",
  mrfstrohl: "mrfstrohl-art.webp",
  mrfhulkenberg: "mrfhulkenberg-art.webp",
  mrfheismay: "mrfheismay-art.webp",
  mrfjunah: "mrfjunah-art.webp",
  mrfbasilio: "mrfbasilio-art.webp",
  mrfcatherina: "mrfcatherina-art.webp",
  mrfneuras: "mrfneuras-art.webp",
  mrflouis: "mrflouis-art.webp",
  mrfzorba: "mrfzorba-art.webp",
  mrfmore: "mrfmore-art.webp",
  mrfeupha: "mrfeupha-art.webp",
  mrffidelio: "mrffidelio-art.webp",
  mrfglodell: "mrfglodell-art.webp",
  mrfjoanna: "mrfjoanna-art.webp",
  // メタファー：リファンタジオ第2弾 — same mechanism.
  mrfrella: "mrfrella-art.webp",
  mrfhector: "mrfhector-art.webp",
  mrfalonzo: "mrfalonzo-art.webp",
  mrfbardon: "mrfbardon-art.webp",
  mrffabienne: "mrffabienne-art.webp",
  mrfforden: "mrfforden-art.webp",
  mrfgrius: "mrfgrius-art.webp",
  mrfmaria: "mrfmaria-art.webp",
  mrfedeni: "mrfedeni-art.webp",
  mrfgideaux: "mrfgideaux-art.webp",
  mrfmilo: "mrfmilo-art.webp",
  mrfloveless: "mrfloveless-art.webp",
  mrfrudolf: "mrfrudolf-art.webp",
  mrflina: "mrflina-art.webp",
  mrfgoddard: "mrfgoddard-art.webp",
  mrfroger: "mrfroger-art.webp",
  // 星のカービィ第1弾 — same mechanism.
  kbdedede: "kbdedede-art.webp",
  kbmetaknight: "kbmetaknight-art.webp",
  kbbandana: "kbbandana-art.webp",
  kbwaddledee: "kbwaddledee-art.webp",
  kbmarx: "kbmarx-art.webp",
  kbmagolor: "kbmagolor-art.webp",
  kbtaranza: "kbtaranza-art.webp",
  kbsectonia: "kbsectonia-art.webp",
  kbsusie: "kbsusie-art.webp",
  kbadelene: "kbadelene-art.webp",
  kbribbon: "kbribbon-art.webp",
  kbgooey: "kbgooey-art.webp",
  kbefilin: "kbefilin-art.webp",
  kbleongar: "kbleongar-art.webp",
  kbkracko: "kbkracko-art.webp",
  kbdarkmetaknight: "kbdarkmetaknight-art.webp",
  // 星のカービィ第2弾 — same mechanism.
  kb2wispy: "kb2wispy-art.webp",
  kb2dynablade: "kb2dynablade-art.webp",
  kb2daroach: "kb2daroach-art.webp",
  kb2francisca: "kb2francisca-art.webp",
  kb2flamberge: "kb2flamberge-art.webp",
  kb2zan: "kb2zan-art.webp",
  kb2hyness: "kb2hyness-art.webp",
  kb2void: "kb2void-art.webp",
  kb2morpho: "kb2morpho-art.webp",
  kb2galacta: "kb2galacta-art.webp",
  kb2aeon: "kb2aeon-art.webp",
  kb2zero: "kb2zero-art.webp",
  kb2zero2: "kb2zero2-art.webp",
  kb2darkmatter: "kb2darkmatter-art.webp",
  kb2miraclematter: "kb2miraclematter-art.webp",
  kb2nightmare: "kb2nightmare-art.webp",
  // マリオ第1弾 — same mechanism.
  mr1daisy: "mr1daisy-art.webp",
  mr1rosetta: "mr1rosetta-art.webp",
  mr1kinopico: "mr1kinopico-art.webp",
  mr1bowserjr: "mr1bowserjr-art.webp",
  mr1kamek: "mr1kamek-art.webp",
  mr1goomba: "mr1goomba-art.webp",
  mr1koopa: "mr1koopa-art.webp",
  mr1piranha: "mr1piranha-art.webp",
  mr1boo: "mr1boo-art.webp",
  mr1kingboo: "mr1kingboo-art.webp",
  mr1shyguy: "mr1shyguy-art.webp",
  mr1lakitu: "mr1lakitu-art.webp",
  mr1hammerbro: "mr1hammerbro-art.webp",
  mr1boomboom: "mr1boomboom-art.webp",
  mr1pompom: "mr1pompom-art.webp",
  mr1birdo: "mr1birdo-art.webp",
  // マリオ第2弾 — same mechanism.
  mr2waluigi: "mr2waluigi-art.webp",
  mr2diddy: "mr2diddy-art.webp",
  mr2captain: "mr2captain-art.webp",
  mr2pauline: "mr2pauline-art.webp",
  mr2bobomb: "mr2bobomb-art.webp",
  mr2spiny: "mr2spiny-art.webp",
  mr2bullet: "mr2bullet-art.webp",
  mr2bosspiranha: "mr2bosspiranha-art.webp",
  mr2blooper: "mr2blooper-art.webp",
  mr2chainchomp: "mr2chainchomp-art.webp",
  mr2thwomp: "mr2thwomp-art.webp",
  mr2met: "mr2met-art.webp",
  mr2cheep: "mr2cheep-art.webp",
  mr2hanachan: "mr2hanachan-art.webp",
  mr2battan: "mr2battan-art.webp",
  mr2choropoo: "mr2choropoo-art.webp",
  // モンスターハンター第1弾 — same mechanism.
  mh1rathalos: "mh1rathalos-art.webp",
  mh1rathian: "mh1rathian-art.webp",
  mh1tigrex: "mh1tigrex-art.webp",
  mh1zinogre: "mh1zinogre-art.webp",
  mh1nargacuga: "mh1nargacuga-art.webp",
  mh1lagiacrus: "mh1lagiacrus-art.webp",
  mh1deviljho: "mh1deviljho-art.webp",
  mh1brachydios: "mh1brachydios-art.webp",
  mh1goremagala: "mh1goremagala-art.webp",
  mh1seregios: "mh1seregios-art.webp",
  mh1glavenus: "mh1glavenus-art.webp",
  mh1mizutsune: "mh1mizutsune-art.webp",
  mh1amatsu: "mh1amatsu-art.webp",
  mh1kushala: "mh1kushala-art.webp",
  mh1teostra: "mh1teostra-art.webp",
  mh1kirin: "mh1kirin-art.webp",
  // モンスターハンター第2弾 — same mechanism.
  mh2nergigante: "mh2nergigante-art.webp",
  mh2fatalis: "mh2fatalis-art.webp",
  mh2alatreon: "mh2alatreon-art.webp",
  mh2rajang: "mh2rajang-art.webp",
  mh2diablos: "mh2diablos-art.webp",
  mh2kutku: "mh2kutku-art.webp",
  mh2gypceros: "mh2gypceros-art.webp",
  mh2khezu: "mh2khezu-art.webp",
  mh2basarios: "mh2basarios-art.webp",
  mh2gravios: "mh2gravios-art.webp",
  mh2chameleos: "mh2chameleos-art.webp",
  mh2lunastra: "mh2lunastra-art.webp",
  mh2shagaru: "mh2shagaru-art.webp",
  mh2valstrax: "mh2valstrax-art.webp",
  mh2magnamalo: "mh2magnamalo-art.webp",
  mh2malzeno: "mh2malzeno-art.webp",
  // ウィッチャー第1弾 — same mechanism.
  wt1geralt: "wt1geralt-art.webp",
  wt1ciri: "wt1ciri-art.webp",
  wt1yennefer: "wt1yennefer-art.webp",
  wt1triss: "wt1triss-art.webp",
  wt1vesemir: "wt1vesemir-art.webp",
  wt1lambert: "wt1lambert-art.webp",
  wt1eskel: "wt1eskel-art.webp",
  wt1dandelion: "wt1dandelion-art.webp",
  wt1regis: "wt1regis-art.webp",
  wt1letho: "wt1letho-art.webp",
  wt1milva: "wt1milva-art.webp",
  wt1philippa: "wt1philippa-art.webp",
  wt1emhyr: "wt1emhyr-art.webp",
  wt1zoltan: "wt1zoltan-art.webp",
  wt1priscilla: "wt1priscilla-art.webp",
  wt1vilgefortz: "wt1vilgefortz-art.webp",
  // ドラゴンクエスト batch 3.
  dqm3lycanto: "dqm3lycanto-art.webp",
  dqm3matango: "dqm3matango-art.webp",
  dqm3oomedama: "dqm3oomedama-art.webp",
  dqm3merman: "dqm3merman-art.webp",
  dqm3silverdevil: "dqm3silverdevil-art.webp",
  dqm3shinigami: "dqm3shinigami-art.webp",
  dqm3skullgon: "dqm3skullgon-art.webp",
  dqm3anklehorn: "dqm3anklehorn-art.webp",
  dqm3demonpot: "dqm3demonpot-art.webp",
  dqm3evilturtle: "dqm3evilturtle-art.webp",
  dqm3seagolem: "dqm3seagolem-art.webp",
  dqm3queenslime: "dqm3queenslime-art.webp",
  dqm3dhuran: "dqm3dhuran-art.webp",
  dqm3baramoszombie: "dqm3baramoszombie-art.webp",
  dqm3shinryu: "dqm3shinryu-art.webp",
  dqm3ramia: "dqm3ramia-art.webp",
  dqm4slimeemperor: "dqm4slimeemperor-art.webp",
  dqm4slimemadura: "dqm4slimemadura-art.webp",
  dqm4darkslime: "dqm4darkslime-art.webp",
  dqm4darkking: "dqm4darkking-art.webp",
  dqm4baalzebub: "dqm4baalzebub-art.webp",
  dqm4dragongaia: "dqm4dragongaia-art.webp",
  dqm4goldengolem: "dqm4goldengolem-art.webp",
  dqm4goldentotem: "dqm4goldentotem-art.webp",
  dqm4wightking: "dqm4wightking-art.webp",
  dqm4dragonrider: "dqm4dragonrider-art.webp",
  dqm4hitokuisaberu: "dqm4hitokuisaberu-art.webp",
  dqm4abarezaru: "dqm4abarezaru-art.webp",
  dqm4demonking: "dqm4demonking-art.webp",
  dqm4majimatango: "dqm4majimatango-art.webp",
  dqm4kingmerman: "dqm4kingmerman-art.webp",
  dqm4dragonzombie: "dqm4dragonzombie-art.webp",
  dqm5metalkaiser: "dqm5metalkaiser-art.webp",
  dqm5slimestack: "dqm5slimestack-art.webp",
  dqm5darkslimeknight: "dqm5darkslimeknight-art.webp",
  dqm5bebil: "dqm5bebil-art.webp",
  dqm5killerdemon: "dqm5killerdemon-art.webp",
  dqm5minidemon: "dqm5minidemon-art.webp",
  dqm5skulldon: "dqm5skulldon-art.webp",
  dqm5dragoncorpse: "dqm5dragoncorpse-art.webp",
  dqm5titanis: "dqm5titanis-art.webp",
  dqm5kong: "dqm5kong-art.webp",
  dqm5killerape: "dqm5killerape-art.webp",
  dqm5mantigor: "dqm5mantigor-art.webp",
  dqm5shadowslime: "dqm5shadowslime-art.webp",
  dqm5mermandine: "dqm5mermandine-art.webp",
  dqm5killingmachine2: "dqm5killingmachine2-art.webp",
  dqm5hellcrusher: "dqm5hellcrusher-art.webp",
  dqm6deathpriest: "dqm6deathpriest-art.webp",
  dqm6balzack: "dqm6balzack-art.webp",
  dqm6metalkaiserslime: "dqm6metalkaiserslime-art.webp",
  dqm6killingmachine3: "dqm6killingmachine3-art.webp",
  dqm6konghead: "dqm6konghead-art.webp",
  dqm6muscleutan: "dqm6muscleutan-art.webp",
  dqm6snowape: "dqm6snowape-art.webp",
  dqm6mandrill: "dqm6mandrill-art.webp",
  dqm6baboon: "dqm6baboon-art.webp",
  dqm6hibabango: "dqm6hibabango-art.webp",
  dqm6greatmerman: "dqm6greatmerman-art.webp",
  dqm6zaban: "dqm6zaban-art.webp",
  dqm6kingminidemon: "dqm6kingminidemon-art.webp",
  dqm6babygoyle: "dqm6babygoyle-art.webp",
  dqm6babydevil: "dqm6babydevil-art.webp",
  dqm6smalldead: "dqm6smalldead-art.webp",
  dqm7gigademon: "dqm7gigademon-art.webp",
  dqm7gemon: "dqm7gemon-art.webp",
  dqm7jamirus: "dqm7jamirus-art.webp",
  dqm7shinigami: "dqm7shinigami-art.webp",
  dqm7mummy: "dqm7mummy-art.webp",
  dqm7hocuschimera: "dqm7hocuschimera-art.webp",
  dqm7snowbird: "dqm7snowbird-art.webp",
  dqm7infernalarmour: "dqm7infernalarmour-art.webp",
  dqm7walkingcorpse: "dqm7walkingcorpse-art.webp",
  dqm7drohldrone: "dqm7drohldrone-art.webp",
  dqm7bloodyhand: "dqm7bloodyhand-art.webp",
  dqm7drackyma: "dqm7drackyma-art.webp",
  dqm7clockworkcuckoo: "dqm7clockworkcuckoo-art.webp",
  dqm7greatcrow: "dqm7greatcrow-art.webp",
  dqm7cosmicchimera: "dqm7cosmicchimera-art.webp",
  dqm7treeface: "dqm7treeface-art.webp",
  dqm8heavyhood: "dqm8heavyhood-art.webp",
  dqm8shadow: "dqm8shadow-art.webp",
  dqm8funghoul: "dqm8funghoul-art.webp",
  dqm8ravenlunatic: "dqm8ravenlunatic-art.webp",
  dqm8megazarock: "dqm8megazarock-art.webp",
  dqm8heyedra: "dqm8heyedra-art.webp",
  dqm8guaardvark: "dqm8guaardvark-art.webp",
  dqm8demonatarms: "dqm8demonatarms-art.webp",
  dqm8hadesknight: "dqm8hadesknight-art.webp",
  dqm8deathhole: "dqm8deathhole-art.webp",
  dqm8shade: "dqm8shade-art.webp",
  dqm8lostsoul: "dqm8lostsoul-art.webp",
  dqm8metalscorpion: "dqm8metalscorpion-art.webp",
  dqm8mummyboy: "dqm8mummyboy-art.webp",
  dqm8scorpion: "dqm8scorpion-art.webp",
  dqm8liegelizard: "dqm8liegelizard-art.webp",
  dqm9gigalumph: "dqm9gigalumph-art.webp",
  dqm9magicarmour: "dqm9magicarmour-art.webp",
  dqm9hellnino: "dqm9hellnino-art.webp",
  dqm9wyverndog: "dqm9wyverndog-art.webp",
  dqm9cloudsurfer: "dqm9cloudsurfer-art.webp",
  dqm9stumpchamp: "dqm9stumpchamp-art.webp",
  dqm9kingcureslime: "dqm9kingcureslime-art.webp",
  dqm9devilroad: "dqm9devilroad-art.webp",
  dqm9valencia: "dqm9valencia-art.webp",
  dqm9floatocopier: "dqm9floatocopier-art.webp",
  dqm9gargoyle: "dqm9gargoyle-art.webp",
  dqm9freezingfog: "dqm9freezingfog-art.webp",
  dqm9lowdjinks: "dqm9lowdjinks-art.webp",
  dqm9armlion: "dqm9armlion-art.webp",
  dqm9devilmoth: "dqm9devilmoth-art.webp",
  dqm9livingstatue: "dqm9livingstatue-art.webp",
  dqm10sorrowgiant: "dqm10sorrowgiant-art.webp",
  dqm10darkgizmo: "dqm10darkgizmo-art.webp",
  dqm10cumulusrex: "dqm10cumulusrex-art.webp",
  dqm10horsedevil: "dqm10horsedevil-art.webp",
  dqm10samigina: "dqm10samigina-art.webp",
  dqm10barbarossa: "dqm10barbarossa-art.webp",
  dqm10pocuspoppet: "dqm10pocuspoppet-art.webp",
  dqm10terracotta: "dqm10terracotta-art.webp",
  dqm10drakeslime: "dqm10drakeslime-art.webp",
  dqm10livingicestatue: "dqm10livingicestatue-art.webp",
  dqm11golem: "dqm11golem-art.webp",
  dqm11killerpanther: "dqm11killerpanther-art.webp",
  dqm11hoimislime: "dqm11hoimislime-art.webp",
  dqm11archdemon: "dqm11archdemon-art.webp",
  dqm11gigantes: "dqm11gigantes-art.webp",
  dqm11slimeknight: "dqm11slimeknight-art.webp",
  dqm11bubbleslime: "dqm11bubbleslime-art.webp",
  dqm11magician: "dqm11magician-art.webp",
  dqm11chimera: "dqm11chimera-art.webp",
  dqm11metalhunter: "dqm11metalhunter-art.webp",
  gs1tir: "gs1tir-art.webp",
  gs1gremio: "gs1gremio-art.webp",
  gs1ted: "gs1ted-art.webp",
  gs1viktor: "gs1viktor-art.webp",
  gs1flik: "gs1flik-art.webp",
  gs1riou: "gs1riou-art.webp",
  gs2jowy: "gs2jowy-art.webp",
  gs2nanami: "gs2nanami-art.webp",
  gs2luc: "gs2luc-art.webp",
  gs2odessa: "gs2odessa-art.webp",
  gs2camus: "gs2camus-art.webp",
  gs2mina: "gs2mina-art.webp",
  gs2sheena: "gs2sheena-art.webp",
  gs2leon: "gs2leon-art.webp",
  gs2shu: "gs2shu-art.webp",
  gs2clive: "gs2clive-art.webp",
  gs2georg: "gs2georg-art.webp",
  gs2kiba: "gs2kiba-art.webp",
  gs2ridley: "gs2ridley-art.webp",
  gs2eilie: "gs2eilie-art.webp",
  gs2bob: "gs2bob-art.webp",
  gs2joshua: "gs2joshua-art.webp",
  gs3leknaat: "gs3leknaat-art.webp",
  gs3kasumi: "gs3kasumi-art.webp",
  gs3teo: "gs3teo-art.webp",
  gs3milich: "gs3milich-art.webp",
  gs3luca: "gs3luca-art.webp",
  gs3miklotov: "gs3miklotov-art.webp",
  gs3karen: "gs3karen-art.webp",
  gs3hugo: "gs3hugo-art.webp",
  gs3chris: "gs3chris-art.webp",
  gs3geddoe: "gs3geddoe-art.webp",
  gs3lazlo: "gs3lazlo-art.webp",
  gs3snowe: "gs3snowe-art.webp",
  gs3mizuki: "gs3mizuki-art.webp",
  gs3freyjadour: "gs3freyjadour-art.webp",
  gs3lyon: "gs3lyon-art.webp",
  gs3miakis: "gs3miakis-art.webp",
  gs4futch: "gs4futch-art.webp",
  gs4yuber: "gs4yuber-art.webp",
  gs4neclord: "gs4neclord-art.webp",
  gs4sarah: "gs4sarah-art.webp",
  gs4lucia: "gs4lucia-art.webp",
  gs4jeane: "gs4jeane-art.webp",
  gs4viki: "gs4viki-art.webp",
  gs4oboro: "gs4oboro-art.webp",
  gs4kyle: "gs4kyle-art.webp",
  gs4sialeeds: "gs4sialeeds-art.webp",
  gs4lymsleia: "gs4lymsleia-art.webp",
  gs4elenor: "gs4elenor-art.webp",
  gs4kika: "gs4kika-art.webp",
  gs4lino: "gs4lino-art.webp",
  gs4anita: "gs4anita-art.webp",
  gs4tengaar: "gs4tengaar-art.webp",
  gs5pesmerga: "gs5pesmerga-art.webp",
  gs5sierra: "gs5sierra-art.webp",
  gs5kahn: "gs5kahn-art.webp",
  gs5hix: "gs5hix-art.webp",
  gs5valeria: "gs5valeria-art.webp",
  gs5flare: "gs5flare-art.webp",
  gs5albert: "gs5albert-art.webp",
  gs5sasarai: "gs5sasarai-art.webp",
  gs5zerase: "gs5zerase-art.webp",
  gs5lucretia: "gs5lucretia-art.webp",
  gs5ferid: "gs5ferid-art.webp",
  gs5arshtat: "gs5arshtat-art.webp",
  gs5humphrey: "gs5humphrey-art.webp",
  gs5milia: "gs5milia-art.webp",
  gs5windy: "gs5windy-art.webp",
  gs5mathiu: "gs5mathiu-art.webp",
  gs6sonia: "gs6sonia-art.webp",
  gs6kasim: "gs6kasim-art.webp",
  gs6lepant: "gs6lepant-art.webp",
  gs6cleo: "gs6cleo-art.webp",
  gs6pahn: "gs6pahn-art.webp",
  gs6apple: "gs6apple-art.webp",
  gs6hauser: "gs6hauser-art.webp",
  gs6elza: "gs6elza-art.webp",
  gs6caesar: "gs6caesar-art.webp",
  gs6thomas: "gs6thomas-art.webp",
  gs6nash: "gs6nash-art.webp",
  gs6aila: "gs6aila-art.webp",
  gs6setsu: "gs6setsu-art.webp",
  gs6galleon: "gs6galleon-art.webp",
  gs6raja: "gs6raja-art.webp",
  gs6lorelai: "gs6lorelai-art.webp",
  gs7millie: "gs7millie-art.webp",
  gs7camille: "gs7camille-art.webp",
  gs7kai: "gs7kai-art.webp",
  gs7kwanda: "gs7kwanda-art.webp",
  gs7ain: "gs7ain-art.webp",
  gs7allen: "gs7allen-art.webp",
  gs7glenshiel: "gs7glenshiel-art.webp",
  gs7klaus: "gs7klaus-art.webp",
  gs7jess: "gs7jess-art.webp",
  gs7teresa: "gs7teresa-art.webp",
  gs7gilbert: "gs7gilbert-art.webp",
  gs7salome: "gs7salome-art.webp",
  gs7cecil: "gs7cecil-art.webp",
  gs7piccolo: "gs7piccolo-art.webp",
  gs7zweig: "gs7zweig-art.webp",
  gs7killey: "gs7killey-art.webp",
  gs8bahram: "gs8bahram-art.webp",
  gs8zahhak: "gs8zahhak-art.webp",
  gs8silva: "gs8silva-art.webp",
  gs8juan: "gs8juan-art.webp",
  gs8maximillian: "gs8maximillian-art.webp",
  gs8kirkis: "gs8kirkis-art.webp",
  gs8stallion: "gs8stallion-art.webp",
  gs8crowley: "gs8crowley-art.webp",
  gs8meg: "gs8meg-art.webp",
  gs8rikimaru: "gs8rikimaru-art.webp",
  gs8chaco: "gs8chaco-art.webp",
  gs8percival: "gs8percival-art.webp",
  gs8borus: "gs8borus-art.webp",
  gs8kenji: "gs8kenji-art.webp",
  gs8juppo: "gs8juppo-art.webp",
  gs8mazus: "gs8mazus-art.webp",
  gs9sylvina: "gs9sylvina-art.webp",
  gs9yamkoo: "gs9yamkoo-art.webp",
  gs9emilia: "gs9emilia-art.webp",
  gs9mamie: "gs9mamie-art.webp",
  gs9sancho: "gs9sancho-art.webp",
  gs9fred: "gs9fred-art.webp",
  gs9alenia: "gs9alenia-art.webp",
  gs9dolph: "gs9dolph-art.webp",
  gs9gizel: "gs9gizel-art.webp",
  gs9marscal: "gs9marscal-art.webp",
  gs9jidan: "gs9jidan-art.webp",
  gs9dilber: "gs9dilber-art.webp",
  gs9roc: "gs9roc-art.webp",
  gs9katarina: "gs9katarina-art.webp",
  gs9nikea: "gs9nikea-art.webp",
  gs9norma: "gs9norma-art.webp",
  gs10sharon: "gs10sharon-art.webp",
  gs10eikei: "gs10eikei-art.webp",
  gs10hans: "gs10hans-art.webp",
  gs10rico: "gs10rico-art.webp",
  gs10kimberly: "gs10kimberly-art.webp",
  gs10yugo: "gs10yugo-art.webp",
  gs10ernst: "gs10ernst-art.webp",
  gs10maha: "gs10maha-art.webp",
  gs10childerich: "gs10childerich-art.webp",
  gs10belcoot: "gs10belcoot-art.webp",
  gs10orok: "gs10orok-art.webp",
  gs10sagiri: "gs10sagiri-art.webp",
  gs10dinn: "gs10dinn-art.webp",
  gs10genshu: "gs10genshu-art.webp",
  gs10bolgan: "gs10bolgan-art.webp",
  gs10nina: "gs10nina-art.webp",
  gtxcurly: "gtxcurly-art.webp",
  gtxtanner: "gtxtanner-art.webp",
  gtxkamb: "gtxkamb-art.webp",
  gtxleon: "gtxleon-art.webp",
  gtxking: "gtxking-art.webp",
  gtxdice: "gtxdice-art.webp",
  gtxsam: "gtxsam-art.webp",
  gtxvictor: "gtxvictor-art.webp",
  gtxmercedes: "gtxmercedes-art.webp",
  gtxumberto: "gtxumberto-art.webp",
  gtxmitch: "gtxmitch-art.webp",
  gtxjezz: "gtxjezz-art.webp",
  gtxcandy: "gtxcandy-art.webp",
  gtxbj: "gtxbj-art.webp",
  gtxauntie: "gtxauntie-art.webp",
  gtxsteve: "gtxsteve-art.webp",
  gtxdoris: "gtxdoris-art.webp",
  gtxblack: "gtxblack-art.webp",
  gtxgonzalez: "gtxgonzalez-art.webp",
  gtxhillary: "gtxhillary-art.webp",
  gtxshrub: "gtxshrub-art.webp",
  gtxkelly: "gtxkelly-art.webp",
  gtxcam: "gtxcam-art.webp",
  gtxpsycho: "gtxpsycho-art.webp",
  gtxhanson: "gtxhanson-art.webp",
  gtxjethro: "gtxjethro-art.webp",
  gtxdwaine: "gtxdwaine-art.webp",
  gtxrichards: "gtxrichards-art.webp",
  gtxteal: "gtxteal-art.webp",
  gtxharry: "gtxharry-art.webp",
  gtxlee: "gtxlee-art.webp",
  gtxpierre: "gtxpierre-art.webp",
  gtxpercy: "gtxpercy-art.webp",
  gtxwilly: "gtxwilly-art.webp",
  gtxalberto: "gtxalberto-art.webp",
  gtxpepe: "gtxpepe-art.webp",
  gtxrico: "gtxrico-art.webp",
  gtxted: "gtxted-art.webp",
  gtxfranco: "gtxfranco-art.webp",
  gtxdawson: "gtxdawson-art.webp",
  gtxcharlie: "gtxcharlie-art.webp",
  gtxpedro: "gtxpedro-art.webp",
  gtxpearson: "gtxpearson-art.webp",
  gtxgriffin: "gtxgriffin-art.webp",
  gtxmarcus: "gtxmarcus-art.webp",
  gtxnick: "gtxnick-art.webp",
  gtxzeppelin: "gtxzeppelin-art.webp",
  gtxdick: "gtxdick-art.webp",
  gtxdicktanner: "gtxdicktanner-art.webp",
  gtxcougar: "gtxcougar-art.webp",
  gtxbanco: "gtxbanco-art.webp",
  gtxcandyagent: "gtxcandyagent-art.webp",
  gtxstreetleader: "gtxstreetleader-art.webp",
  gtxogloc: "gtxogloc-art.webp",
  gtxjizzy: "gtxjizzy-art.webp",
  gtxtbone: "gtxtbone-art.webp",
  gtxzero: "gtxzero-art.webp",
  gtxmaccer: "gtxmaccer-art.webp",
  gtxemmet: "gtxemmet-art.webp",
  gtxranfali: "gtxranfali-art.webp",
  gtxsnakehead: "gtxsnakehead-art.webp",
  gtxhernandez: "gtxhernandez-art.webp",
  gtxsindacco: "gtxsindacco-art.webp",
  gtxreece: "gtxreece-art.webp",
  gtxdenise: "gtxdenise-art.webp",
  gtxmillie: "gtxmillie-art.webp",
  gtxhelena: "gtxhelena-art.webp",
  gtxkatie: "gtxkatie-art.webp",
  gtxmichelle: "gtxmichelle-art.webp",
  gtxbarbara: "gtxbarbara-art.webp",
  gtxalan: "gtxalan-art.webp",
  gtxandre: "gtxandre-art.webp",
  gtxbdup: "gtxbdup-art.webp",
  gtxbenny: "gtxbenny-art.webp",
  gtxbettina: "gtxbettina-art.webp",
  gtxberkley: "gtxberkley-art.webp",
  gtxbigbear: "gtxbigbear-art.webp",
  gtxbigpoppa: "gtxbigpoppa-art.webp",
  gtxbogman: "gtxbogman-art.webp",
  gtxfuhrberger: "gtxfuhrberger-art.webp",
  gtxmadddogg: "gtxmadddogg-art.webp",
  gtxsuximu: "gtxsuximu-art.webp",
  gtxbeverly: "gtxbeverly-art.webp",
  gtxbrianjohnson: "gtxbrianjohnson-art.webp",
  gtxguppy: "gtxguppy-art.webp",
  gtxkane: "gtxkane-art.webp",
  gtxlittleweasel: "gtxlittleweasel-art.webp",
  gtxlittlelion: "gtxlittlelion-art.webp",
  gtxjose: "gtxjose-art.webp",
  gtxfreddy: "gtxfreddy-art.webp",
  gtxderek: "gtxderek-art.webp",
  gtxwhittaker: "gtxwhittaker-art.webp",
  gtxmikeleone: "gtxmikeleone-art.webp",
  gtxtony: "gtxtony-art.webp",
  gtxsilverman: "gtxsilverman-art.webp",
  gtxgal: "gtxgal-art.webp",
  // NARUTO 後続バッチ#1.
  nrt2kiho: "nrt2kiho-art.webp",
  nrt2bisuke: "nrt2bisuke-art.webp",
  nrt2urushi: "nrt2urushi-art.webp",
  nrt2shiba: "nrt2shiba-art.webp",
  nrt2gamahiro: "nrt2gamahiro-art.webp",
  nrt2mizore: "nrt2mizore-art.webp",
  nrt2log: "nrt2log-art.webp",
  nrt2rinji: "nrt2rinji-art.webp",
  nrt2gozu: "nrt2gozu-art.webp",
  nrt2yuura: "nrt2yuura-art.webp",
  nrt2maki: "nrt2maki-art.webp",
  nrt2toroi: "nrt2toroi-art.webp",
  nrt2kinkaku: "nrt2kinkaku-art.webp",
  nrt2ginkaku: "nrt2ginkaku-art.webp",
  nrt2reto: "nrt2reto-art.webp",
  nrt2shamon: "nrt2shamon-art.webp",
  // NARUTO 後続バッチ#2.
  nrt2ishikawa: "nrt2ishikawa-art.webp",
  nrt2shodairaikage: "nrt2shodairaikage-art.webp",
  nrt2sandaimemizukage: "nrt2sandaimemizukage-art.webp",
  // モンスト後続バッチ#1.
  mst2affledein: "mst2affledein-art.webp",
  mst2ipecti: "mst2ipecti-art.webp",
  mst2caronne: "mst2caronne-art.webp",
  mst2copornes: "mst2copornes-art.webp",
  mst2propobate: "mst2propobate-art.webp",
  mst2codiegos: "mst2codiegos-art.webp",
  mst2detiacle: "mst2detiacle-art.webp",
  mst2peguir: "mst2peguir-art.webp",
  mst2bilimisc: "mst2bilimisc-art.webp",
  mst2abpisha: "mst2abpisha-art.webp",
  mst2embezzler: "mst2embezzler-art.webp",
  mst2arrestor: "mst2arrestor-art.webp",
  mst2forcer: "mst2forcer-art.webp",
  // モンスト後続バッチ#2.
  mst2kushinadazero: "mst2kushinadazero-art.webp",
  mst2yamatotakeruzero: "mst2yamatotakeruzero-art.webp",
  mst2izanamizero: "mst2izanamizero-art.webp",
  mst2tsukuyomizero: "mst2tsukuyomizero-art.webp",
  mst2izanagizero: "mst2izanagizero-art.webp",
  mst2raphael: "mst2raphael-art.webp",
  mst2michelangelo: "mst2michelangelo-art.webp",
  mst2davinci: "mst2davinci-art.webp",
  mst2newton: "mst2newton-art.webp",
  mst2galileo: "mst2galileo-art.webp",
  mst2jun: "mst2jun-art.webp",
  mst2sakura: "mst2sakura-art.webp",
  mst2bahamut: "mst2bahamut-art.webp",
  mst2unfair: "mst2unfair-art.webp",
  mst2rover: "mst2rover-art.webp",
  mst2davincix: "mst2davincix-art.webp",
  // モンスト後続バッチ#3.
  mst2division: "mst2division-art.webp",
  mst2ignore: "mst2ignore-art.webp",
  mst2laudra: "mst2laudra-art.webp",
  mst2adubuta: "mst2adubuta-art.webp",
  mst2eliminator: "mst2eliminator-art.webp",
  mst2doubt: "mst2doubt-art.webp",
  mst2march: "mst2march-art.webp",
  mst2agitator: "mst2agitator-art.webp",
  mst2philosophia: "mst2philosophia-art.webp",
  mst2tirnanog: "mst2tirnanog-art.webp",
  mst2catastrophe: "mst2catastrophe-art.webp",
  mst2xanadu: "mst2xanadu-art.webp",
  mst2elysion: "mst2elysion-art.webp",
  mst2agartha: "mst2agartha-art.webp",
  mst2diesirae: "mst2diesirae-art.webp",
  mst2kaliyuga: "mst2kaliyuga-art.webp",
  // モンスト後続バッチ#4.
  mst2scherzando: "mst2scherzando-art.webp",
  mst2agitato: "mst2agitato-art.webp",
  mst2nobile: "mst2nobile-art.webp",
  mst2tempestoso: "mst2tempestoso-art.webp",
  mst2largamente: "mst2largamente-art.webp",
  mst2kushimitama: "mst2kushimitama-art.webp",
  mst2fight: "mst2fight-art.webp",
  mst2strategy: "mst2strategy-art.webp",
  mst2horror: "mst2horror-art.webp",
  mst2terra: "mst2terra-art.webp",
  mst2naohi: "mst2naohi-art.webp",
  mst2candela: "mst2candela-art.webp",
  mst2abi: "mst2abi-art.webp",
  mst2shakespeare: "mst2shakespeare-art.webp",
  mst2gogh: "mst2gogh-art.webp",
  mst2dante: "mst2dante-art.webp",
  // モンスト後続バッチ#5.
  mst2grandioso: "mst2grandioso-art.webp",
  mst2roll: "mst2roll-art.webp",
  mst2love: "mst2love-art.webp",
  mst2puzzle: "mst2puzzle-art.webp",
  mst2cocytus: "mst2cocytus-art.webp",
  mst2helheim: "mst2helheim-art.webp",
  mst2teinemoshiri: "mst2teinemoshiri-art.webp",
  mst2gehenna: "mst2gehenna-art.webp",
  mst2zipangu: "mst2zipangu-art.webp",
  mst2kanro: "mst2kanro-art.webp",
  mst2craft: "mst2craft-art.webp",
  mst2kairi: "mst2kairi-art.webp",
  mst2izanamikai: "mst2izanamikai-art.webp",
  mst2nightingale: "mst2nightingale-art.webp",
  mst2andersen: "mst2andersen-art.webp",
  mst2goethe: "mst2goethe-art.webp",
  // ヒロアカ バッチ#1.
  mhamidoriya: "deku2026-art.webp",
  deku2026: "deku2026-art.webp",
  meliodas2026: "meliodas2026-art.webp",
  sdsmeliodas: "meliodas2026-art.webp",
  zeldris2026: "zeldris2026-art.webp",
  sdszeldris: "zeldris2026-art.webp",
  kangaskhan: "kangaskhan2026-art.webp",
  daigo2026: "daigo2026-art.webp",
  yumeko2026: "yumeko2026-art.webp",
  momonga2026: "momonga2026-art.webp",
  momonga: "momonga2026-art.webp",
  delmeze2026: "delmeze2026-art.webp",
aizawa2026: "aizawa2026-art.webp",
mhaaizawa: "aizawa2026-art.webp",
demonking2026: "demonking2026-art.webp",
mael2026: "mael2026-art.webp",
ntsmael: "mael2026-art.webp",
"mael-commandment": "mael-commandment-art.webp",
supreme2026: "supreme2026-art.webp",
neville: "neville2026-art.webp",
jelzark2026: "jelzark2026-art.webp",
barashuna2026: "barashuna2026-art.webp",
kazuma2026: "kazuma2026-art.webp",
kazuma: "kazuma2026-art.webp",
regilrazzo2026: "regilrazzo2026-art.webp",
android172026: "android172026-art.webp",
android17: "android172026-art.webp",
ceruledge: "ceruledge2026c-art.webp",
greninja: "greninja2026b-art.webp",
megagreninja: "megagreninja2026b-art.webp",
delphox: "delphox2026b-art.webp",
csmkobeni: "csmkobeni2026b-art.webp",
android182026: "android182026-art.webp",
android18: "android182026-art.webp",
abengane2026: "abengane2026-art.webp",
abengane: "abengane2026-art.webp",
android162026: "android162026-art.webp",
android16: "android162026-art.webp",
cellmax2026: "cellmax2026-art.webp",
ryza2026: "ryza2026-art.webp",
cellmax: "cellmax2026-art.webp",
torneko2026: "torneko2026-art.webp",
ryanhoimin2026: "ryanhoimin2026-art.webp",
megaheatran: "megaheatran-art.webp",
groudon: "groudon-art-v2.webp", // nda-groudon-omega-v1
kyogre: "kyogre-art-v2.webp", // nda-kyogre-alpha-v1
malamar: "malamar-art-v2.webp", // nda-malamar-photo-v1
darkdialga: "darkdialga-art-v1.webp", // 闇のディアルガ (player spec 2026-12-19)
metagroudon: "metagroudon-art.webp", // nda-meta-groudon-v1
jirachi: "jirachi-art-prev.webp", // 前の絵 (player 2026-12-19)
dragapult: "dragapult-art-v2.webp", // nda-dragapult-fixed-v1
regidrago: "regidrago-art-v1.webp", // nda-regidrago-fixed-v1
regieleki: "regieleki-art-v1.webp", // nda-regieleki-fixed-v1
hagoromo: "hagoromo-art-v2.webp", // nda-hagoromo-photo-v1
floette: "floette-art-v2.webp", // nda-floette-photo-v1
metagross: "metagross-art-v3.webp", // nda-metagross-nobuttons-v1
primalgroudon: "primalgroudon-art-v2.webp",
primalkyogre: "primalkyogre-art-v2.webp",
megarayquaza: "megarayquaza-art-v2.webp",
  megametagross: "megametagross-art.webp",
  garp: "garp-art.webp",
  pkhudaigo: "daigo2026-art.webp",
  mhabakugo: "mhabakugo-art.webp",
  mhatodoroki: "mhatodoroki-art.webp",
  mhauraraka: "mhauraraka-art.webp",
  mhaiida: "mhaiida-art.webp",
  mhaallmight: "mhaallmight-art.webp",
  mhashigaraki: "mhashigaraki-art.webp",
  mhadabi: "mhadabi-art.webp",
  mhatoga: "mhatoga-art.webp",
  mhaaizawa: "mhaaizawa-art.webp",
  mhaallforone: "mhaallforone-art.webp",
  mhakirishima: "mhakirishima-art.webp",
  mhatsuyu: "mhatsuyu-art.webp",
  mhayaoyorozu: "mhayaoyorozu-art.webp",
  mhatokoyami: "mhatokoyami-art.webp",
  mhaendeavor: "mhaendeavor-art.webp",
  // ヒロアカ バッチ#2.
  mhakaminari: "mhakaminari-art.webp",
  mhasero: "mhasero-art.webp",
  mhaojiro: "mhaojiro-art.webp",
  mhaashido: "mhaashido-art.webp",
  mhamineta: "mhamineta-art.webp",
  mhaaoyama: "mhaaoyama-art.webp",
  mhahagakure: "mhahagakure-art.webp",
  mhashoji: "mhashoji-art.webp",
  mhasato: "mhasato-art.webp",
  mhakoda: "mhakoda-art.webp",
  mhahawks: "mhahawks-art.webp",
  mhamirko: "mhamirko-art.webp",
  mhabestjeanist: "mhabestjeanist-art.webp",
  mhamidnight: "mhamidnight-art.webp",
  mhamic: "mhamic-art.webp",
  mhagrantorino: "mhagrantorino-art.webp",

  mha3recoverygirl: "mha3recoverygirl-art.webp",
  mha3nighteye: "mha3nighteye-art.webp",
  mha3fatgum: "mha3fatgum-art.webp",
  mha3mirio: "mha3mirio-art.webp",
  mha3tamaki: "mha3tamaki-art.webp",
  mha3stain: "mha3stain-art.webp",
  mha3overhaul: "mha3overhaul-art.webp",
  mha3twice: "mha3twice-art.webp",
  mha3spinner: "mha3spinner-art.webp",
  mha3compress: "mha3compress-art.webp",
  mha3eri: "mha3eri-art.webp",
  // パズドラ後続バッチ#1 — same mechanism as the batches above.
  pzd2koshumaru: "pzd2koshumaru-art.webp",
  pzd2darkknight: "pzd2darkknight-art.webp",
  pzd2diara: "pzd2diara-art.webp",
  pzd2manticore: "pzd2manticore-art.webp",
  pzd2ena: "pzd2ena-art.webp",
  pzd2demonias: "pzd2demonias-art.webp",
  pzd2dotzeus: "pzd2dotzeus-art.webp",
  pzd2dotthera: "pzd2dotthera-art.webp",
  pzd2machinezeus: "pzd2machinezeus-art.webp",
  pzd2machinehera: "pzd2machinehera-art.webp",
  pzd2machineathena: "pzd2machineathena-art.webp",
  pzd2orpharion: "pzd2orpharion-art.webp",
  pzd2enoch: "pzd2enoch-art.webp",
  pzd2grato: "pzd2grato-art.webp",
  pzd2wallace: "pzd2wallace-art.webp",
  pzd2amunel: "pzd2amunel-art.webp",
  gb2bahamut: "gb2bahamut-art.webp",
  gb2protobahamut: "gb2protobahamut-art.webp",
  gb2beelzebub: "gb2beelzebub-art.webp",
  gb2fediel: "gb2fediel-art.webp",
  gb2blackknight: "gb2blackknight-art.webp",
  gb2orchis: "gb2orchis-art.webp",
  gb2alec: "gb2alec-art.webp",
  gb2helnar: "gb2helnar-art.webp",
  gb2aristera: "gb2aristera-art.webp",
  gb2wilnas: "gb2wilnas-art.webp",
  gb2galleon: "gb2galleon-art.webp",
  gb2wamdus: "gb2wamdus-art.webp",
  gb2luwoh: "gb2luwoh-art.webp",
  gb2michael: "gb2michael-art.webp",
  gb2raphael: "gb2raphael-art.webp",
  gb2uriel: "gb2uriel-art.webp",
  // シャドウバース後続バッチ#1 — same mechanism as the batches above.
  sv2hiro: "sv2hiro-art.webp",
  sv2lucia: "sv2lucia-art.webp",
  sv2mimori: "sv2mimori-art.webp",
  sv2kazuki: "sv2kazuki-art.webp",
  sv2kai: "sv2kai-art.webp",
  sv2alice: "sv2alice-art.webp",
  sv2leon: "sv2leon-art.webp",
  sv2light: "sv2light-art.webp",
  sv2subaru: "sv2subaru-art.webp",
  sv2albert: "sv2albert-art.webp",
  sv2cerberus: "sv2cerberus-art.webp",
  sv2orchis: "sv2orchis-art.webp",
  sv2titania: "sv2titania-art.webp",
  sv2zecilwenshe: "sv2zecilwenshe-art.webp",
  sv2munyar: "sv2munyar-art.webp",
  sv2grea: "sv2grea-art.webp",
  sv3aether: "sv3aether-art.webp",
  sv3daria: "sv3daria-art.webp",
  sv3filene: "sv3filene-art.webp",
  sv3tsubasa: "sv3tsubasa-art.webp",
  sv3seira: "sv3seira-art.webp",
  sv3itsuki: "sv3itsuki-art.webp",
  sv3vincent: "sv3vincent-art.webp",
  sv3fleauesse: "sv3fleauesse-art.webp",
  sv3tsukikage: "sv3tsukikage-art.webp",
  sv3cornelius: "sv3cornelius-art.webp",
  sv3alicia: "sv3alicia-art.webp",
  sv3lilium: "sv3lilium-art.webp",
  sv3maura: "sv3maura-art.webp",
  sv3seiya: "sv3seiya-art.webp",
  sv3ren: "sv3ren-art.webp",
  sv3andrea: "sv3andrea-art.webp",
  sv4haruma: "sv4haruma-art.webp",
  sv4mikado: "sv4mikado-art.webp",
  sv4ryuga: "sv4ryuga-art.webp",
  sv4shion: "sv4shion-art.webp",
  sv4marguerite: "sv4marguerite-art.webp",
  sv4takuma: "sv4takuma-art.webp",
  sv4hina: "sv4hina-art.webp",
  sv4galmieux: "sv4galmieux-art.webp",
  sv4sinciro: "sv4sinciro-art.webp",
  sv4nio: "sv4nio-art.webp",
  sv4valdain: "sv4valdain-art.webp",
  sv4aenea: "sv4aenea-art.webp",
  sv4shinobu: "sv4shinobu-art.webp",
  sv4tatsumi: "sv4tatsumi-art.webp",
  sv4kandima: "sv4kandima-art.webp",
  sv4imari: "sv4imari-art.webp",
  sv5kaguya: "sv5kaguya-art.webp",
  sv5warden: "sv5warden-art.webp",
  sv5belial: "sv5belial-art.webp",
  sv5dreizehn: "sv5dreizehn-art.webp",
  sv5fuwari: "sv5fuwari-art.webp",
  sv5shymm: "sv5shymm-art.webp",
  sv5gildaria: "sv5gildaria-art.webp",
  sv5adahime: "sv5adahime-art.webp",
  sv5vampy: "sv5vampy-art.webp",
  sv5ceres: "sv5ceres-art.webp",
  sv5jeanne: "sv5jeanne-art.webp",
  sv5fafnir: "sv5fafnir-art.webp",
  sv5olivier: "sv5olivier-art.webp",
  sv5unkei: "sv5unkei-art.webp",
  sv5magachiyo: "sv5magachiyo-art.webp",
  sv5aisha: "sv5aisha-art.webp",
  sv6ewiyar: "sv6ewiyar-art.webp",
  sv6barbaros: "sv6barbaros-art.webp",
  sv6zoe: "sv6zoe-art.webp",
  sv6lumiore: "sv6lumiore-art.webp",
  sv6noinhowell: "sv6noinhowell-art.webp",
  sv6rapidhat: "sv6rapidhat-art.webp",
  sv6sephie: "sv6sephie-art.webp",
  sv6velharia: "sv6velharia-art.webp",
  sv6milaria: "sv6milaria-art.webp",
  sv6eudie: "sv6eudie-art.webp",
  sv6mordecai: "sv6mordecai-art.webp",
  sv6astaroth: "sv6astaroth-art.webp",
  sv6hector: "sv6hector-art.webp",
  sv6elana: "sv6elana-art.webp",
  sv6alice: "sv6alice-art.webp",
  sv6kagemitsu: "sv6kagemitsu-art.webp",
  sv7ginsetsu: "sv7ginsetsu-art.webp",
  sv7yuzuki: "sv7yuzuki-art.webp",
  sv7kuon: "sv7kuon-art.webp",
  sv7rola: "sv7rola-art.webp",
  sv7santateresa: "sv7santateresa-art.webp",
  sv7omnis: "sv7omnis-art.webp",
  sv7ladica: "sv7ladica-art.webp",
  sv7marwynn: "sv7marwynn-art.webp",
  sv7lapis: "sv7lapis-art.webp",
  sv7valnareik: "sv7valnareik-art.webp",
  sv7rulenye: "sv7rulenye-art.webp",
  sv7aragavy: "sv7aragavy-art.webp",
  sv7aurelia: "sv7aurelia-art.webp",
  sv7darkjeanne: "sv7darkjeanne-art.webp",
  sv7moonalmirage: "sv7moonalmirage-art.webp",
  sv7liza: "sv7liza-art.webp",
  sv8milteo: "sv8milteo-art.webp",
  sv8gilnelise: "sv8gilnelise-art.webp",
  sv8zirnitra: "sv8zirnitra-art.webp",
  sv8mjerrabaine: "sv8mjerrabaine-art.webp",
  sv8izudia: "sv8izudia-art.webp",
  sv8octrice: "sv8octrice-art.webp",
  sv8raio: "sv8raio-art.webp",
  sv8celia: "sv8celia-art.webp",
  sv8sahaquiel: "sv8sahaquiel-art.webp",
  sv8lucifer: "sv8lucifer-art.webp",
  sv8ancientelf: "sv8ancientelf-art.webp",
  sv8cassiopeia: "sv8cassiopeia-art.webp",
  sv8lococo: "sv8lococo-art.webp",
  sv8belphegor: "sv8belphegor-art.webp",
  sv8alexiel: "sv8alexiel-art.webp",
  sv8grimnir: "sv8grimnir-art.webp",
  sv9yurius: "sv9yurius-art.webp",
  sv9ishmir: "sv9ishmir-art.webp",
  sv9gabriel: "sv9gabriel-art.webp",
  sv9flauros: "sv9flauros-art.webp",
  sv9baphomet: "sv9baphomet-art.webp",
  sv9gabrielgb: "sv9gabrielgb-art.webp",
  sv9anila: "sv9anila-art.webp",
  sv9tina: "sv9tina-art.webp",
  sv9karen: "sv9karen-art.webp",
  sv9marie: "sv9marie-art.webp",
  sv9noah: "sv9noah-art.webp",
  sv9sturm: "sv9sturm-art.webp",
  sv9ejelly: "sv9ejelly-art.webp",
  sv9gaine: "sv9gaine-art.webp",
  sv9mimlemel: "sv9mimlemel-art.webp",
  sv9arsha: "sv9arsha-art.webp",
  sv10rosine: "sv10rosine-art.webp",
  sv10karva: "sv10karva-art.webp",
  sv10hazen: "sv10hazen-art.webp",
  sv10eso: "sv10eso-art.webp",
  sv10tyre: "sv10tyre-art.webp",
  sv10veritore: "sv10veritore-art.webp",
  sv10daetta: "sv10daetta-art.webp",
  sv10jj: "sv10jj-art.webp",
  sv10maim: "sv10maim-art.webp",
  sv10owen: "sv10owen-art.webp",
  sv10cailana: "sv10cailana-art.webp",
  sv10ulamnuran: "sv10ulamnuran-art.webp",
  sv10claudia: "sv10claudia-art.webp",
  sv10almeida: "sv10almeida-art.webp",
  sv10vanzza: "sv10vanzza-art.webp",
  sv10lacoiffe: "sv10lacoiffe-art.webp",
  sv11karteira: "sv11karteira-art.webp",
  sv11milleore: "sv11milleore-art.webp",
  sv11sahlilao: "sv11sahlilao-art.webp",
  sv11galadar: "sv11galadar-art.webp",
  sv11redluck: "sv11redluck-art.webp",
  sv11vidal: "sv11vidal-art.webp",
  sv11drachrist: "sv11drachrist-art.webp",
  sv11weldor: "sv11weldor-art.webp",
  sv11raguel: "sv11raguel-art.webp",
  sv11eldorado: "sv11eldorado-art.webp",
  sv11mcboo: "sv11mcboo-art.webp",
  sv11mummie: "sv11mummie-art.webp",
  sv11witchie: "sv11witchie-art.webp",
  sv11mcnuggula: "sv11mcnuggula-art.webp",
  sv11monster: "sv11monster-art.webp",
  sv11pumpkin: "sv11pumpkin-art.webp",
  sv12ezecrain: "sv12ezecrain-art.webp",
  sv12sarya: "sv12sarya-art.webp",
  sv12barawa: "sv12barawa-art.webp",
  sv12dorothy: "sv12dorothy-art.webp",
  sv12ryan: "sv12ryan-art.webp",
  sv12kihar: "sv12kihar-art.webp",
  sv12kluey: "sv12kluey-art.webp",
  sv12elta: "sv12elta-art.webp",
  sv12astell: "sv12astell-art.webp",
  sv12sig: "sv12sig-art.webp",
  sv12leona: "sv12leona-art.webp",
  sv12mariah: "sv12mariah-art.webp",
  sv12philosophia: "sv12philosophia-art.webp",
  sv12johan: "sv12johan-art.webp",
  sv12zaza: "sv12zaza-art.webp",
  sv12ludmilla: "sv12ludmilla-art.webp",
  scp2bigfoot: "scp2bigfoot-art.webp",
  scp2season: "scp2season-art.webp",
  scp2deus: "scp2deus-art.webp",
  scp2bride: "scp2bride-art.webp",
  scp2witch: "scp2witch-art.webp",
  scp2nameless: "scp2nameless-art.webp",
  scp2eel: "scp2eel-art.webp",
  scp2nines: "scp2nines-art.webp",
  scp2taboo: "scp2taboo-art.webp",
  scp2admin: "scp2admin-art.webp",
  scp2crow: "scp2crow-art.webp",
  scp2light: "scp2light-art.webp",
  scp2goc: "scp2goc-art.webp",
  scp2fifth: "scp2fifth-art.webp",
  scp2sarkic: "scp2sarkic-art.webp",
  scp2gate: "scp2gate-art.webp",

  scp3dragons: "scp3dragons-art.webp",
  scp3deer: "scp3deer-art.webp",
  scp3factory: "scp3factory-art.webp",
  scp3daybreak: "scp3daybreak-art.webp",
  scp3alexylva: "scp3alexylva-art.webp",

  scp4scarlet: "scp4scarlet-art.webp",
  scp4spiral: "scp4spiral-art.webp",
  scp4sheaf: "scp4sheaf-art.webp",
  scp4proto: "scp4proto-art.webp",
  scp4lock: "scp4lock-art.webp",
  scp4swann: "scp4swann-art.webp",
  scp4anderson: "scp4anderson-art.webp",
  scp4ambrose: "scp4ambrose-art.webp",
  scp4chicago: "scp4chicago-art.webp",
  scp4nobody: "scp4nobody-art.webp",
  scp4kondraki: "scp4kondraki-art.webp",
  scp4strelnikov: "scp4strelnikov-art.webp",
  scp4o501: "scp4o501-art.webp",
  scp4o505: "scp4o505-art.webp",
  scp4o511: "scp4o511-art.webp",
  scp4o513: "scp4o513-art.webp",
  pk2titan: "pk2titan-art.webp",
  pk2flutter: "pk2flutter-art.webp",
  pk2porquillion: "pk2porquillion-art.webp",
  pk2masterhop: "pk2masterhop-art.webp",
  pk2bloomcap: "pk2bloomcap-art.webp",
  pk2groovy: "pk2groovy-art.webp",
  pk2foolix: "pk2foolix-art.webp",
  pk2grubchucker: "pk2grubchucker-art.webp",
  pk2longdumple: "pk2longdumple-art.webp",
  pk2armurk: "pk2armurk-art.webp",
  pk2cottonade: "pk2cottonade-art.webp",
  pk2drake: "pk2drake-art.webp",
  pk2schnauz: "pk2schnauz-art.webp",
  pk2donbergman: "pk2donbergman-art.webp",
  pk2nelle: "pk2nelle-art.webp",
  pk2yorke: "pk2yorke-art.webp",

  pk3shearwig: "pk3shearwig-art.webp",
  pk3slurker: "pk3slurker-art.webp",
  pk3scorch: "pk3scorch-art.webp",
  pk3francois: "pk3francois-art.webp",
  pk3dalmo: "pk3dalmo-art.webp",
  pk3pitunia: "pk3pitunia-art.webp",
  pk3puddle: "pk3puddle-art.webp",
  pk3sheeba: "pk3sheeba-art.webp",
  pk3kaia: "pk3kaia-art.webp",
  pk3muggs: "pk3muggs-art.webp",
  pk3dash: "pk3dash-art.webp",
  pk3jin: "pk3jin-art.webp",
  pk3chewy: "pk3chewy-art.webp",
  pk3molly: "pk3molly-art.webp",
  pk3chet: "pk3chet-art.webp",
  pk3grace: "pk3grace-art.webp",

  pk4kingsly: "pk4kingsly-art.webp",
  pk4sy: "pk4sy-art.webp",
  pk4mika: "pk4mika-art.webp",
  pk4osa: "pk4osa-art.webp",
  pk4frise: "pk4frise-art.webp",
  pk4keesh: "pk4keesh-art.webp",
  pk4vonda: "pk4vonda-art.webp",
  pk4twyla: "pk4twyla-art.webp",
  pk4bernise: "pk4bernise-art.webp",
  pk4horatio: "pk4horatio-art.webp",
  pk4sammy: "pk4sammy-art.webp",
  pk4wolfgang: "pk4wolfgang-art.webp",
  pk4corgwin: "pk4corgwin-art.webp",
  pk4toxstool: "pk4toxstool-art.webp",
  pk4shock: "pk4shock-art.webp",
  pk4freeze: "pk4freeze-art.webp",

  tgkaneki: "tgkaneki-art.webp",
  tgtouka: "tgtouka-art.webp",
  tgyoshimura: "tgyoshimura-art.webp",
  tgnishiki: "tgnishiki-art.webp",
  tgtsukiyama: "tgtsukiyama-art.webp",
  tgrize: "tgrize-art.webp",
  tghide: "tghide-art.webp",
  tgyomo: "tgyomo-art.webp",
  tgamon: "tgamon-art.webp",
  tgmado: "tgmado-art.webp",

  tg2hinami: "tg2hinami-art.webp",
  tg2ryoko: "tg2ryoko-art.webp",
  tg2kaya: "tg2kaya-art.webp",
  tg2koma: "tg2koma-art.webp",
  tg2itori: "tg2itori-art.webp",
  tg2uta: "tg2uta-art.webp",
  tg2niko: "tg2niko-art.webp",
  tg2yamori: "tg2yamori-art.webp",
  tg2takizawa: "tg2takizawa-art.webp",
  tg2akira: "tg2akira-art.webp",

  tg3shinohara: "tg3shinohara-art.webp",
  tg3suzuya: "tg3suzuya-art.webp",
  tg3eto: "tg3eto-art.webp",
  tg3tatara: "tg3tatara-art.webp",
  tg3noro: "tg3noro-art.webp",
  tg3arima: "tg3arima-art.webp",
  tg3ayato: "tg3ayato-art.webp",
  tg3kuro: "tg3kuro-art.webp",
  tg3shiro: "tg3shiro-art.webp",
  tg3matsuri: "tg3matsuri-art.webp",
  fgorikyu: "fgorikyu-art.webp",
  myakumyaku: "myakumyaku-art.webp",
  atluscuchulainn: "atluscuchulainn-art.webp",
  mdn2corny: "mdn2corny-art.webp",
  mdn2firstclass: "mdn2firstclass-art.webp",
  mdn2drummer: "mdn2drummer-art.webp",
  mdn2sarge: "mdn2sarge-art.webp",
  mdn2sparky: "mdn2sparky-art.webp",
  mdn2rocker: "mdn2rocker-art.webp",
  mdn2volley: "mdn2volley-art.webp",
  mdn2boomerang: "mdn2boomerang-art.webp",
  mdn2cowpoke: "mdn2cowpoke-art.webp",
  mdn2snorkel: "mdn2snorkel-art.webp",
  mdn2cactus: "mdn2cactus-art.webp",
  mdn2tika: "mdn2tika-art.webp",
  apluc: "apluc-art.webp",
  mwmiria: "mwmiria-art.webp",
  mwmargo: "mwmargo-art.webp",
  mwnanoka: "mwnanoka-art.webp",
  gonaishin: "gonaishin-art.webp",
};
const BUNDLED_ART_KEY_PREFIX = "builtin-art/";

// Raw pictures from the standalone server's free image
// service live under generated-art/<id>-<seed>.jpg; the
// client finishes them into dot art and stores the result
// back as generated-art/<id>-dot.png (saveCardArt). Muse's
// own generation uses other keys and is already dot art.
function isRawFreeArtKey(key: string | null): boolean {
  return !!key && key.startsWith("generated-art/") && key.endsWith(".jpg");
}

// Mirrors the bundled dedicated illustration of a
// Pokémon-human card into blob storage and points the
// row's artBlobKey at it, returning the updated row. The
// blob bytes are re-read from the current bundled file on
// every call — NOT only the first time: a bundled picture
// that is later replaced (マリア's regenerated smile art)
// must reach cards already holding the "builtin-art/" key,
// whose stored blob otherwise froze the old illustration
// forever (player report: マリアのイラスト変わってない).
// Any other card — and any failure to read the bundled
// file — returns the row untouched, so a summon never
// fails over its picture.
async function attachBundledArt(ctx: Ctx, row: CardRow): Promise<CardRow> {
  const species = generateFromName(row.name).appearance.species;
  if (!species) return row;
  const fileName = BUNDLED_ART_FILES[species] ?? (species.startsWith("kr") ? `${species}-art.webp` : undefined);
  if (!fileName) return row;
  const key = `${BUNDLED_ART_KEY_PREFIX}${species}`;
  try {
    const art = await ctx.executePrivileged(privileged.readBundledArt, {
      spaceDir: ctx.spaceDir,
      fileName,
    });
    await ctx.blobs.put(key, Buffer.from(art.dataBase64, "base64"), {
      contentType: art.contentType,
    });
  } catch {
    return row;
  }
  if (row.artBlobKey === key) return row;
  const db = ctx.db<typeof schema>();
  const updated = await db
    .update(schema.cards)
    .set({ artBlobKey: key })
    .where(eq(schema.cards.id, row.id))
    .returning();
  return updated[0] ?? { ...row, artBlobKey: key };
}

// Cards stored before scenes existed derive theirs from their element.
function parseScene(row: CardRow): CardScene {
  if (row.scene) {
    try {
      const parsed = sceneSchema.safeParse(JSON.parse(row.scene));
      if (parsed.success) return parsed.data;
    } catch {
      // fall through to the element scene
    }
  }
  return sceneForElement(row.elementId);
}

// ---- CPU enemy pool ---------------------------------------------------------
// CPU teams are built from fixed characters that carry a
// real generated illustration (the client's full-card art),
// never from the syllable-name wild monsters whose only
// picture is the procedural code-drawn sprite.
// SPECIAL_ENEMY_NAMES (generate.ts) is now every illustrated
// fixed card across ALL works (2026-12-17: it used to be
// almost only Pokémon, so CPU battles rarely fielded anyone
// else; Pokémon is now ~15% of the pool). The list itself
// was verified against the client's art table, so picking
// is a uniform draw over names and only the drawn candidate
// is generated — no need to materialise all ~5,400 cards
// per isolate. サイタマ is excluded here (he walks out at
// battle start; he enters only through the special path),
// as are LR cards (capped special paths only).
const NO_ART_ENEMY_NAMES = new Set(["プリン", "天野ケータ"]);
function pickIllustratedEnemy(
  start: number,
  usedNames: Set<string>,
): { name: string; gen: GeneratedCard } | undefined {
  const total = SPECIAL_ENEMY_NAMES.length;
  for (let k = 0; k < total; k++) {
    const name = SPECIAL_ENEMY_NAMES[(start + k) % total] ?? "";
    if (!name || name === "サイタマ" || NO_ART_ENEMY_NAMES.has(name)) continue;
    if (usedNames.has(name)) continue;
    const gen = generateFromName(name);
    if (!gen.appearance.species || gen.rarity === "lr") continue;
    return { name, gen };
  }
  return undefined;
}

// ---- お題 (quests from the Professor) --------------------------------------
// Completing a quest and claiming it here hands out its
// reward: claiming "collect10" unlocks item summoning, the
// other quests pay coins. Progress is always derived live
// from the collection / battle record, never stored.
const QUEST_DEFS: {
  key: string;
  title: string;
  kind: "cards" | "wins";
  target: number;
  rewardCoins: number;
  rewardLabel: string;
}[] = [
  { key: "collect10", title: "カードを10枚集める", kind: "cards", target: 10, rewardCoins: 100, rewardLabel: "+100ジュエル" },
  { key: "wins5", title: "バトルで5勝する", kind: "wins", target: 5, rewardCoins: 500, rewardLabel: "500ジュエル" },
  { key: "collect30", title: "カードを30枚集める", kind: "cards", target: 30, rewardCoins: 1000, rewardLabel: "1000ジュエル" },
  { key: "wins20", title: "バトルで20勝する", kind: "wins", target: 20, rewardCoins: 2000, rewardLabel: "2000ジュエル" },
  { key: "collect60", title: "カードを60枚集める", kind: "cards", target: 60, rewardCoins: 3000, rewardLabel: "3000ジュエル" },
];

async function questProgress(ctx: Ctx): Promise<{ cards: number; wins: number }> {
  const db = ctx.db<typeof schema>();
  const rows = await db
    .select({ n: sql<number>`count(*)`, w: sql<number>`coalesce(sum(${schema.cards.wins}), 0)` })
    .from(schema.cards);
  return { cards: rows[0]?.n ?? 0, wins: rows[0]?.w ?? 0 };
}

async function claimedQuestKeys(ctx: Ctx): Promise<Set<string>> {
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.questClaims);
  return new Set(rows.map((r) => r.questKey));
}

// ホーリー was restored at the player's request: rows
// carrying its current id ("light") keep it, and rows
// with the even older "holy" id are unified to "light"
// so the element surfaces as ホーリー everywhere again.
// nda-heat-unify-v1: 属性「ファイア」(旧id flame)は「ヒート」
// (id fire)に統合。所持済み旧カード・固定定義の flame も
// 応答時に fire へ変換し、表示・相性・音をヒートに揃える。
const unifyElementId = (el: string): string =>
  el === "holy" ? "light" : el === "flame" ? "fire" : el;
// nda-heat-unify-v1: 所持済み旧カードの説明文中の属性用法
// 「ファイア」も応答時に「ヒート」へ（固有名詞は除外）。
const heatDesc = (s: string | null | undefined): string | null =>
  s == null ? null : stripInternalMarkers(s.replace(/ファイア(?=属性|タイプ|の|・|わざ|威力|ダメージ|から|を|に|が|は|と|、|。|以外|無効|被ダメ|与ダメ|30%|×)/g, "ヒート"), true); // nda-internal-text-strip-v1

// ---- レアリティ再編 (player request 2026-12-15) ----
// Rarity is now exactly six tiers — N / R / SR / SSR / UR /
// LR — assigned by STRENGTH, not by origin: a low-rank card
// that is actually strong ranks up, and former SP / LR
// cards land wherever their strength puts them (the old
// internal ids stay as tier ids: normal=N, rare=R, sr=SR,
// ultra=SSR, legend=UR, splr=LR; super/sp never assigned
// again). The score weighs HP, こうげき, すばやさ, both
// skills and how strong the ability reads (multipliers,
// revival, nullification, counters…), so a broken ability
// pushes its card up a tier instead of hiding at low rank.
export type StrengthInput = {
  hp: number; atk: number; spd: number;
  species?: string;
  skill1Power: number; skill2Power: number;
  abilityName?: string | null; abilityDesc?: string | null;
  classId?: string;
};
function abilityStrengthScore(desc: string | null | undefined): number {
  if (!desc) return 0;
  let s = 10;
  const mults = [...desc.matchAll(/(\d+(?:\.\d+)?)\s*倍/g)].map((m) => parseFloat(m[1] ?? "1"));
  const maxMult = mults.length ? Math.max(...mults) : 1;
  if (maxMult > 1) s += Math.min(46, (maxMult - 1) * 42);
  if (/蘇生|復活/.test(desc)) s += 22;
  if (/無効/.test(desc)) s += 16;
  if (/反撃|反射/.test(desc)) s += 12;
  if (/回避/.test(desc)) s += 11;
  if (/必中/.test(desc)) s += 9;
  if (/回復/.test(desc)) s += 9;
  if (/全体/.test(desc)) s += 7;
  if (/状態異常|毒|麻痺|凍結|石化|封印|呪い|恐怖|混乱|幻/.test(desc)) s += 7;
  if (/段階/.test(desc)) s += 7;
  if (/クリティカル|急所/.test(desc)) s += 7;
  if (/追加で\d+ダメージ|追加ダメージ/.test(desc)) s += 6;
  if (/1回だけ|1回のみ|一度だけ/.test(desc)) s -= 5;
  return Math.max(0, Math.min(78, s));
}
export function strengthScore(c: StrengthInput): number {
  const hi = Math.max(c.skill1Power, c.skill2Power);
  const lo = Math.min(c.skill1Power, c.skill2Power);
  return (
    c.hp / 10 +
    Math.min(c.atk, 48) * 4 +
    Math.min(c.spd, 64) * 2 +
    hi * 0.55 +
    lo * 0.3 +
    abilityStrengthScore(c.abilityDesc)
  );
}
export type StrengthRarity = "normal" | "rare" | "sr" | "ultra" | "legend" | "lr";
export function strengthRarity(c: StrengthInput): StrengthRarity {
  // Player-pinned rarity (2026-12-16): デイダラ is SR even
  // though his strength score alone would rank him SSR.
  const species = c.species ?? (c as { appearance?: { species?: string } }).appearance?.species;
  if (species && LINNAY_RARITY[species]) return LINNAY_RARITY[species] as StrengthRarity; // nda-linnay-v1 UR
  if (species && YE_SHUNGUANG_RARITY[species]) return YE_SHUNGUANG_RARITY[species] as StrengthRarity; // nda-ye-shunguang-v1 SSR
  if (species && STEELIX_RARITY[species]) return STEELIX_RARITY[species] as StrengthRarity; // nda-steelix-v2 SSR
  if (species && RUNERIGUS_RARITY[species]) return RUNERIGUS_RARITY[species] as StrengthRarity; // nda-runerigus-v2 SR
  if (species && REMIELLE_DAN_RARITY[species]) return REMIELLE_DAN_RARITY[species] as StrengthRarity; // nda-remielle-dan-v1 SSR
  if (species && SERPERIOR_RARITY[species]) return SERPERIOR_RARITY[species] as StrengthRarity; // nda-serperior-v2 SR
  if (species && COFAGRIGUS_RARITY[species]) return COFAGRIGUS_RARITY[species] as StrengthRarity; // nda-cofagrigus-v2 SR
  if (species && EXPLOUD_RARITY[species]) return EXPLOUD_RARITY[species] as StrengthRarity; // nda-exploud-v2 SR
  if (species && MEOWSCARADA_RARITY[species]) return MEOWSCARADA_RARITY[species] as StrengthRarity; // nda-meowscarada-v2 SR
  if (species && KORAIDON_RARITY[species]) return KORAIDON_RARITY[species] as StrengthRarity; // nda-koraidon-v2 UR
  if (species && MIRAIDON_RARITY[species]) return MIRAIDON_RARITY[species] as StrengthRarity; // nda-miraidon-v2 UR
  if (species && SHAGARU_RARITY[species]) return SHAGARU_RARITY[species] as StrengthRarity; // nda-shagaru-v2 UR
  if (species && FLUTTERMANE_RARITY[species]) return FLUTTERMANE_RARITY[species] as StrengthRarity; // nda-fluttermane-v2 SSR
  if (species && BELLATRIX_RARITY[species]) return BELLATRIX_RARITY[species] as StrengthRarity; // nda-bellatrix-v1 SSR
  if (species && DRUM_RARITY[species]) return DRUM_RARITY[species] as StrengthRarity; // nda-drum-vivant-v2 SR
  if (species && JANE_DOE_RARITY[species]) return JANE_DOE_RARITY[species] as StrengthRarity; // nda-jane-doe-v2 SSR
  if (species && LINDVERNE_RARITY[species]) return LINDVERNE_RARITY[species] as StrengthRarity; // nda-lindverne-v1 UR
  if (species && MOTSUAKI_GAKI_RARITY[species]) return MOTSUAKI_GAKI_RARITY[species] as StrengthRarity; // nda-motsuaki-gaki-v1 SR
  if (species && IRONVALIANT_RARITY[species]) return IRONVALIANT_RARITY[species] as StrengthRarity; // nda-ironvaliant-v2 SSR
  if (species && SORCERER_RARITY[species]) return SORCERER_RARITY[species] as StrengthRarity; // nda-sorcerer-mission-v1 SSR
  if (species && NEMURIN_RARITY[species]) return NEMURIN_RARITY[species] as StrengthRarity; // nda-nemurin-mission-v1 SSR
  if (species && REI_CARDS_RARITY[species]) return REI_CARDS_RARITY[species] as StrengthRarity; // nda-rei-cards-v1 もぐらねこN・つよつよドラゴンSR・さいきょーペンギンR・エレキビーSR・サラマンドR
  if (species && TUTORIAL_FOES_RARITY[species]) return TUTORIAL_FOES_RARITY[species] as StrengthRarity; // nda-tutorial-foes-v1 R固定
  if (species && OWARI_RARITY[species]) return OWARI_RARITY[species] as StrengthRarity; // nda-owari-v1 SSR
  if (species && UMBREON_RARITY[species]) return UMBREON_RARITY[species] as StrengthRarity; // nda-umbreon-v2 SR
  if (species && YVONNE_RARITY[species]) return YVONNE_RARITY[species] as StrengthRarity; // nda-yvonne-v1 UR
  if (species && SEIKA_ZA_RARITY[species]) return SEIKA_ZA_RARITY[species] as StrengthRarity; // nda-seika-za-v1 UR
  if (species && SCORPIAD_RARITY[species]) return SCORPIAD_RARITY[species] as StrengthRarity; // nda-scorpiad-v1 UR
  if (species && GENOS_RARITY[species]) return GENOS_RARITY[species] as StrengthRarity; // nda-genos-v2 UR
  if (species && GOJO_RARITY[species]) return GOJO_RARITY[species] as StrengthRarity; // nda-gojo-v2 LR
  if (species && TOJI_RARITY[species]) return TOJI_RARITY[species] as StrengthRarity; // nda-toji-v2 UR
  if (species && VIDEL_RARITY[species]) return VIDEL_RARITY[species] as StrengthRarity; // nda-videl-v1 SR
  if (species && YVELTAL_RARITY[species]) return YVELTAL_RARITY[species] as StrengthRarity; // nda-yveltal-v2 UR
  if (species && SHISA_RARITY[species]) return SHISA_RARITY[species] as StrengthRarity; // nda-shisa-v2 SR
  if (species && SUBETE_UBAUNE_RARITY[species]) return SUBETE_UBAUNE_RARITY[species] as StrengthRarity; // nda-subete-ubaune-v1 LR
  if (species && IRIS_BW2_RARITY[species]) return IRIS_BW2_RARITY[species] as StrengthRarity; // nda-iris-bw2-v1 UR
  if (species && ANARCHY_STOCKING_RARITY[species]) return ANARCHY_STOCKING_RARITY[species] as StrengthRarity; // nda-anarchy-stocking-v1 UR
  if (species && KORUNI_ZA_RARITY[species]) return KORUNI_ZA_RARITY[species] as StrengthRarity; // nda-koruni-za-v1 UR
  if (species && MOTOKO_RARITY[species]) return MOTOKO_RARITY[species] as StrengthRarity; // nda-motoko-v1 UR
  if (species && MARIE_RARITY[species]) return MARIE_RARITY[species] as StrengthRarity; // nda-marie-v1 SSR
  if (species && AKAZA_RARITY[species]) return AKAZA_RARITY[species] as StrengthRarity; // nda-akaza-v1 UR
  if (species && VERONICA_RARITY[species]) return VERONICA_RARITY[species] as StrengthRarity; // nda-veronica-v1 SSR
  if (species && SENYA_RARITY[species]) return SENYA_RARITY[species] as StrengthRarity; // nda-senya-v1 SR/UR
  if (species && ZENITSU_RARITY[species]) return ZENITSU_RARITY[species] as StrengthRarity; // nda-zenitsu-v1 SSR/UR
  if (species && MITSURI_RARITY[species]) return MITSURI_RARITY[species] as StrengthRarity; // nda-mitsuri-v1 UR
  if (species && GINTOKI_RARITY[species]) return GINTOKI_RARITY[species] as StrengthRarity; // nda-gintoki-v1 UR
  if (species && KIZUNA_RARITY[species]) return KIZUNA_RARITY[species] as StrengthRarity; // nda-kizuna-v1 UR
  if (species && MIKEY_RARITY[species]) return MIKEY_RARITY[species] as StrengthRarity; // nda-mikey-v1 UR
  if (species && HIKARI_RARITY[species]) return HIKARI_RARITY[species] as StrengthRarity; // nda-hikari-v1 SSR
  if (species && CONNIE_RARITY[species]) return CONNIE_RARITY[species] as StrengthRarity; // nda-connie-v1 SR
  if (species && MIKU_RARITY[species]) return MIKU_RARITY[species] as StrengthRarity; // nda-miku-v1 UR
  if (species && AKAI_RARITY[species]) return AKAI_RARITY[species] as StrengthRarity; // nda-akai-v1 UR
  if (species && LILLIE_RARITY[species]) return LILLIE_RARITY[species] as StrengthRarity; // nda-lillie-v1 SSR
  if (species && TETO_RARITY[species]) return TETO_RARITY[species] as StrengthRarity; // nda-teto-v1 UR
  if (species && JOTARO_RARITY[species]) return JOTARO_RARITY[species] as StrengthRarity; // nda-jotaro-v1 SSR/UR
  if (species && JOSUKE_RARITY[species]) return JOSUKE_RARITY[species] as StrengthRarity; // nda-josuke-v1 SSR
  if (species && ROHAN_RARITY[species]) return ROHAN_RARITY[species] as StrengthRarity; // nda-rohan-v1 SSR
  if (species && KORUNI_RARITY[species]) return KORUNI_RARITY[species] as StrengthRarity; // nda-koruni-v1 SSR
  if (species && ANSATSU_RARITY[species]) return ANSATSU_RARITY[species] as StrengthRarity; // nda-ansatsu-99-v1
  if (species && IY_RARITY[species]) return IY_RARITY[species] as StrengthRarity; // nda-inuyasha-99-v1
  if (species && RB_RARITY[species]) return RB_RARITY[species] as StrengthRarity; // nda-reborn-97-v1
  if (species && FT_RARITY[species]) return FT_RARITY[species] as StrengthRarity; // nda-fairytail-100-v1
  if (species && TS_RARITY[species]) return TS_RARITY[species] as StrengthRarity; // nda-tensura-100-v1
  if (species && RZ_RARITY[species]) return RZ_RARITY[species] as StrengthRarity; // nda-rezero-94-v1
  if (species && SAO100_RARITY[species]) return SAO100_RARITY[species] as StrengthRarity; // nda-sao-92-v1
  if (species && OVL_RARITY[species]) return OVL_RARITY[species] as StrengthRarity; // nda-ovl-98-v1
  if (species && TAI_RARITY[species]) return TAI_RARITY[species] as StrengthRarity; // nda-tai-86-v1
  if (species && CN_RARITY[species]) return CN_RARITY[species] as StrengthRarity; // nda-conan-82-v1
  if (species && MHK_RARITY[species]) return MHK_RARITY[species] as StrengthRarity; // nda-mahouka-78-v1
  if (species && TATE_RARITY[species]) return TATE_RARITY[species] as StrengthRarity; // nda-tate-96-v1
  if (species && OPM_RARITY[species]) return OPM_RARITY[species] as StrengthRarity; // nda-opm-99-v1
  if (species && BLUELOCK_RARITY[species]) return BLUELOCK_RARITY[species] as StrengthRarity; // nda-bluelock-98-v1
  if (species && ENEN_RARITY[species]) return ENEN_RARITY[species] as StrengthRarity; // nda-enen-100-v1
  if (species && DRSTONE_RARITY[species]) return DRSTONE_RARITY[species] as StrengthRarity; // nda-drstone-100-v1
  if (species && TOKYOGHOUL_RARITY[species]) return TOKYOGHOUL_RARITY[species] as StrengthRarity; // nda-tokyoghoul-98-v1
  if (species && BLACKCLOVER_RARITY[species]) return BLACKCLOVER_RARITY[species] as StrengthRarity; // nda-blackclover-100-v1
  if (species && SHINGEKI_RARITY[species]) return SHINGEKI_RARITY[species] as StrengthRarity; // nda-shingeki-100-v1
  if (species && GINTAMA_RARITY[species]) return GINTAMA_RARITY[species] as StrengthRarity; // nda-gintama-100-v1
  if (species && HAIKYUU_RARITY[species]) return HAIKYUU_RARITY[species] as StrengthRarity; // nda-haikyuu-99-v1
  if (species && KIMETSU_RARITY[species]) return KIMETSU_RARITY[species] as StrengthRarity; // nda-kimetsu-100-v1
  if (species && HEROACA2_RARITY[species]) return HEROACA2_RARITY[species] as StrengthRarity; // nda-heroaca-200-v1
  if (species && HEROACA_RARITY[species]) return HEROACA_RARITY[species] as StrengthRarity; // nda-heroaca-99-v1
  if (species && BLEACH2_RARITY[species]) return BLEACH2_RARITY[species] as StrengthRarity; // nda-bleach-200-v1
  if (species && BLEACH_RARITY[species]) return BLEACH_RARITY[species] as StrengthRarity; // nda-bleach-100-v1
  if (species && YW3_RARITY[species]) return YW3_RARITY[species] as StrengthRarity; // nda-yw3-100-v1
  if (species && KAMEN_RIDER_RARITY[species]) return KAMEN_RIDER_RARITY[species] as StrengthRarity;
  if (species && SENTAI_RARITY[species]) return SENTAI_RARITY[species] as StrengthRarity;
  if (species && BSD_RARITY[species]) return BSD_RARITY[species] as StrengthRarity; // 文豪ストレイドッグス50枚
  if (species && FFX_RARITY[species]) return FFX_RARITY[species] as StrengthRarity; // FFX未公開分C
  if (species && DQM4_RARITY[species]) return DQM4_RARITY[species] as StrengthRarity; // nda-dqm4-580-v1 モンスターズ4
  if (species && DQM3_RARITY[species]) return DQM3_RARITY[species] as StrengthRarity; // nda-dqm3-120-v1 モンスターズ3
  if (species && DQMSL_RARITY[species]) return DQMSL_RARITY[species] as StrengthRarity; // nda-dqmsl-910-v1 スーパーライト
  if (species && IRURUKA_RARITY[species]) return IRURUKA_RARITY[species] as StrengthRarity; // nda-iruruka-476-v1 イルルカSP
    if (species && YAIBA_RARITY[species]) return YAIBA_RARITY[species] as StrengthRarity; // YAIBA30枚
  if (species && PRECURE_RARITY[species]) return PRECURE_RARITY[species] as StrengthRarity; // プリキュア100枚 // スーパー戦隊100枚 // 仮面ライダー100枚
  if (species === "deidara") return "sr";
  if (species === "sasuke") return "sr";
  if (species === "naruto") return "sr";
  if (species === "shikamaru") return "sr";
  if (species === "kurenai") return "sr";
  if (species === "asuma") return "sr";
  if (species === "konohamaru") return "sr";
  if (species === "pain") return "legend"; // UR
  if (species === "zabuza") return "sr";
  if (species === "haku") return "sr";
  if (species === "sasori") return "ultra"; // SSR
  if (species === "kakuzu") return "ultra"; // SSR
  if (species === "tobi") return "sr";
  if (species === "zetsu") return "sr";
  if (species === "chocho" || species === "chocho-butterfly") return "sr";
  if (species === "ino") return "sr";
  if (species === "neji") return "sr";
  if (species === "hinata") return "sr";
  if (species === "kaguya") return "lr"; // LR
  if (species === "nrtkinshiki") return "ultra"; // SSR
  if (species === "nrtisshiki") return "legend"; // UR
  if (species === "nrtmitsuki" || species === "nrtmitsuki-sage") return "sr";
  if (species === "choji" || species === "choji-butterfly") return "sr";
  if (species === "sai") return "sr";
  if (species === "yamatonar") return "sr";
  if (species === "orochimaru") return "ultra"; // SSR
  if (species === "hiruzen") return "ultra"; // SSR
  if (species === "danzo") return "ultra"; // SSR
  if (species === "kiba") return "sr";
  if (species === "lee" || species === "lee-kyomon") return "sr";
  if (species === "tenten") return "sr";
  if (species === "gai" || species === "gai-shimon") return "ultra"; // SSR
  if (species === "obito" || species === "obito-juubi") return "legend"; // UR
   if (species === "yamato" || species === "yamato-humanbeast") return "ultra"; // SSR
  if (species === "kaido" || species === "kaido-seiryu") return "lr"; // LR
  if (species === "pica") return "ultra"; // SSR
  if (species === "law" || species === "law-awakened") return "ultra"; // SSR
  if (species === "eternatus" || species === "eternatus-gigantamax") return "lr"; // LR
  if (species === "lugia") return "legend"; // UR (player spec 2026-12-17)
  if (species === "kanari") return "sr"; // SR (player spec 2026-12-17)
  if (species === "luida") return "sr"; // SR (player spec 2026-12-17)
  if (species === "poporo") return "rare"; // R (player spec 2026-12-17)
  if (species === "fuura") return "sr"; // SR (player spec 2026-12-17)
  if (species === "smtjoker") return "ultra"; // SSR (player spec 2026-12-17)
  if (species === "sdsecanor") return "legend"; // UR (player spec 2026-12-18)
  if (species === "hydreigon") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "izuna") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "kuboyasu") return "sr"; // SR (player spec 2026-12-18)
  if (species === "escavalier") return "sr"; // SR (player spec 2026-12-18)
  if (species === "spidops") return "rare"; // R (player spec 2026-12-18)
  if (species === "ceruledge") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "bellibolt") return "sr"; // SR (player spec 2026-12-18)
  if (species === "futon2026") return "sr"; // SR (player spec 2026-12-18)
  if (species === "phinks") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "prompto") return "sr"; // SR (player spec 2026-12-18)
  if (species === "genthru") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "chrollo") return "legend"; // UR (player spec 2026-12-18)
  if (species === "citron") return "sr"; // SR (player spec 2026-12-18)
  if (species === "zoroark2026") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "muku2026") return "sr";
  if (species === "megalopunny") return "ultra";
  if (species === "megadragonite") return "legend"; // UR (player spec 2026-12-18)
  if (species === "hisuizoroark") return "ultra";
  if (species === "kingambit") return "sr";
  if (species === "ardyn") return "legend";
  if (species === "killua2026" || species === "killua-kannmuru") return "sr";
  if (species === "hisoka") return "sr";
  if (species === "barbaracle") return "sr";
  if (species === "chandelure") return "sr";
  if (species === "pippi2026") return "normal";
  if (species === "roaringmoon") return "ultra";
  if (species === "chili2026") return "sr";
  if (species === "furadari") return "ultra";
  if (species === "nanjamo") return "sr";
  if (species === "marshadow2026") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "pheromosa2026") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "meruem") return "legend"; // UR (player spec 2026-12-18)
  if (species === "morau") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "zenohxh") return "legend"; // UR (player spec 2026-12-18)
  if (species === "silva") return "legend"; // UR (player spec 2026-12-18)
  if (species === "pitou") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "feitan" || species === "feitan-rising") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "knov") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "jahagaros") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "retis") return "legend"; // UR (player spec 2026-12-18)
  if (species === "lucci" || species === "lucci-awakened") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "dhoulmagus" || species === "dhoulmagus-bird") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "leopardo") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "chamoro") return "sr"; // SR (player spec 2026-12-18)
  if (species === "terry2026") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "yoshinama2026" || species === "gloriosa2026") return "sr"; // SR (player spec 2026-12-18)
if (species === "barbara2026" || species === "maomao2026" || species === "jinshi2026" || species === "famsul") return "sr"; // SR (player spec 2026-12-18)
if (species === "hachiware2026") return "rare"; // R (player spec 2026-12-18)
if (species === "pisaro2026" || species === "despisaro2026" || species === "katojun2026" || species === "garumazzo2026") return "ultra"; // SSR (player spec 2026-12-18)
if (species === "pisaro2026" || species === "despisaro2026" || species === "katojun2026" || species === "garumazzo2026" || species === "king2026" || species === "smoker2026") return "ultra"; // SSR (player spec 2026-12-18)
 if (species === "usagi2026" || species === "tashigi2026") return "sr"; // SR (player spec 2026-12-18)
if (species === "pisaro2026" || species === "despisaro2026" || species === "katojun2026" || species === "garumazzo2026" || species === "siren2026") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "valkhazak2026") return "legend"; // UR (player spec 2026-12-18)
  if (species === "bakugo2026" || species === "rakko2026") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "nyxavatar2026") return "lr"; // LR (player spec 2026-12-18)
  if (species === "hendrickson2026" || species === "hendrickson-grey" || species === "daigo2026" || species === "yumeko2026") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "reze2026") return "sr"; // SR (player spec 2026-12-18)
  if (species === "reze-bomb") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "deku2026" || species === "barboros2026" || species === "greynal2026" || species === "zeldris2026" || species === "meliodas2026") return "legend"; // UR (player spec 2026-12-18)
  if (species === "gyumei2026") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "jorogumo2026" || species === "chiikabu-true") return "sr"; // SR (player spec 2026-12-18)
  if (species === "chiikabu2026") return "rare"; // R (player spec 2026-12-18)
  if (species === "momonga2026") return "rare"; // R (player spec 2026-12-18)
  if (species === "delmeze2026") return "lr"; // LR (player spec 2026-12-18)
if (species === "aizawa2026") return "ultra"; // SSR (player spec 2026-12-18)
if (species === "demonking2026" || species === "supreme2026" || species === "barashuna2026") return "lr"; // LR (player spec 2026-12-18)
if (species === "mael2026" || species === "mael-commandment" || species === "jelzark2026" || species === "regilrazzo2026") return "legend"; // UR (player spec 2026-12-18)
if (species === "kazuma2026") return "sr"; // SR (player spec 2026-12-18)
if (species === "android172026") return "ultra"; // SSR (player spec 2026-12-18)
if (species === "android182026") return "ultra"; // SSR (player spec 2026-12-18)
if (species === "abengane2026") return "sr"; // SR (player spec 2026-12-18)
if (species === "ryza2026") return "sr"; // SR (player spec 2026-12-18)
if (species === "android162026") return "ultra"; // SSR (player spec 2026-12-18)
if (species === "cellmax2026") return "lr"; // LR (player spec 2026-12-18)
if (species === "torneko2026" || species === "ryanhoimin2026") return "sr"; // SR (player spec 2026-12-18)
  if (species === "evilpriest2026") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "ultimateevilpriest2026") return "legend"; // UR (player spec 2026-12-18)
if (species === "groudon") return "ultra"; // SSR (nda-groudon-omega-v1)
if (species === "kyogre") return "legend"; // UR (player 2026-12-19)
if (species === "hagoromo") return "legend"; // UR (nda-hagoromo-photo-v1)
if (species === "floette") return "sr"; // SR (nda-floette-photo-v1)
if (species === "malamar") return "sr"; // SR (nda-malamar-photo-v1)
if (species === "metagross") return "ultra"; // SSR (nda-metagross-photo-v1)
if (species === "darkdialga") return "lr"; // LR (player spec 2026-12-19)
if (species === "heatran") return "ultra"; // SSR (player spec 2026-12-18)
if (species === "megaheatran") return "legend"; // UR暫定 (player spec 2026-12-18)
if (species === "metagroudon") return "lr"; // LR (player spec 2026-12-19, nda-meta-groudon-v1)
if (species === "jirachi") return "ultra"; // SSR (player spec 2026-12-19, nda-jirachi-fixed-v1)
if (species === "regieleki") return "ultra"; // SSR (player spec 2026-12-19, nda-regieleki-fixed-v1)
if (species === "regidrago") return "ultra"; // SSR (player spec 2026-12-19, nda-regidrago-fixed-v1)
if (species === "dragapult") return "ultra"; // SSR (player spec 2026-12-19, nda-dragapult-fixed-v1)
if (["ogerpon","ogerponwellspring","ogerponhearthflame","ogerponcornerstone","franky","padvalkyrie"].includes(species)) return "ultra"; // SSR nda-all-20261219b
if (species === "franky-shogun") return "legend"; // UR
if (species === "eva01") return "lr"; // LR
if (["garbodor","watchog","aloe-pokemon"].includes(species)) return "sr"; // SR
// nda-usapyon-reflect-v1: 指定レアリティを強さ再判定で変えない。
if (species === "usapyon2026") return "sr"; // SR
if (species === "usapyon-vader") return "ultra"; // SSR
if (species === "usapyon-emperor") return "legend"; // UR
if (species === "kurapika2026") return "ultra"; // SSR
if (species === "kurapika-emperor") return "legend"; // UR
if (species === "christa2026") return "sr"; // SR nda-christa-20261222
if (species === "historia2026") return "ultra"; // SSR nda-christa-20261222
if (species === "mikasa2026") return "ultra"; // SSR nda-mikasa-20261222
if (species === "armin2026") return "sr"; // SR nda-armin-20261222
if (species === "smartfalcon2026") return "sr"; // SR nda-falcon-20261222
if (species === "eishinflash2026") return "sr"; // SR nda-eishin-20261222
if (species === "sakuralaurel2026") return "sr"; // SR nda-sakura-20261222
if (species === "naritatoproad2026") return "sr"; // SR nda-narita-20261222
if (species === "mejiroardan2026") return "sr"; // SR nda-ardan-20261222
if (species === "kitasanblack2026") return "ultra"; // SSR nda-kitasan-20261222
if (species === "ghislaine2026" || species === "roxy2026") return "ultra"; // SSR nda-grms-20261223
if (species === "madara2026" || species === "madararikudo2026") return "lr"; // LR nda-grms-20261223
if (species === "shino2026") return "sr"; // SR nda-grms-20261223
if (species === "konan2026" || species === "hoshino2026" || species === "kenny2026") return "ultra"; // SSR nda-kjhgrk-20261223
if (species === "juubi2026") return "lr"; // LR nda-kjhgrk-20261223
if (species === "hoshinorinsen2026" || species === "gentiana2026") return "legend"; // UR nda-kjhgrk-20261223
if (species === "rin2026") return "sr"; // SR nda-kjhgrk-20261223
if (species === "uvogin2026") return "ultra"; // SSR
if (species === "gonsan2026") return "legend"; // UR nda-gonsan-v1
if (species === "razor2026") return "ultra"; // SSR nda-razor-v1
if (species === "gawain2026") return "legend"; // UR 指定仕様
if (species === "stakataka" || species === "blacephalon") return "ultra"; // SSR nda-six-20261219f
if (species === "megaferaligatr") return "legend"; // UR nda-six-20261219f
if (species === "sazare2026") return "sr"; // SR nda-all-20261219g 仮仕様
if (species === "suguri-blueberry") return "ultra"; // SSR nda-all-20261219g 仮仕様
if (species === "shinichi2026") return "ultra"; // SSR 指定仕様
if (species === "ran2026") return "sr"; // SR nda-ran-v1
if (species === "conan2026") return "sr"; // SR 指定仕様
if (species === "primalgroudon" || species === "primalkyogre" || species === "megarayquaza") return "legend"; // UR (player spec 2026-12-19)
  if (species === "achilles2026" || species === "druddigon2026" || species === "stunfisk2026") return "sr"; // SR (2026-12-18 audit)
  if (species === "golurk2026" || species === "conkeldurr2026") return "ultra"; // SSR (2026-12-18 audit)
  if (species === "hassan2026" || species === "mireyu2026") return "sr"; // SR (player spec 2026-12-18)
  if (species === "biscuit2026" || species === "biscuit-true") return "sr"; // SR (player spec 2026-12-18)
  if (species === "morau") return "ultra"; // SSR (player spec 2026-12-18)
  if (species === "netero") return "legend"; // UR (player spec 2026-12-18)
  // nda-cardsA-20261219: 指定/仮レアリティを強さ再判定で変えない
  if (["kastrohxh","machi","quaquaval","hsamurott","leorio"].includes(species)) return "sr";
  // nda-ff20261219-v1 + FFX指定レアリティを再判定で変えない
  if (["seymourfinal","safersephiroth","ffxyunalesca","ffxyunalesca2","ffxyunalescafinal","ffxyuyevon"].includes(species)) return "lr"; // LR
  if (["chaos2026","sephiroth2026","ffxmagus"].includes(species)) return "legend"; // UR
  if (["vincent2026","yuna2026","singui","auronffx","seymourguado"].includes(species)) return "ultra"; // SSR
  if (["arlongop","ffxlulu","ffxwakka"].includes(species)) return "sr"; // SR
  if (["slshun","rimuru","whitebeard"].includes(species)) return "legend";
  // nda-ff-20261219 FF16枚レアリティ固定
  if (species === "auron" || species === "ffseymour" || species === "ffyuna" || species === "sin-gui" || species === "ffvincent") return "ultra"; // SSR
  if (species === "sephiroth" || species === "ffxmagus" || species === "chaos-vincent") return "legend"; // UR
  if (species === "ffxlulu" || species === "ffxwakka") return "sr"; // SR
  if (species === "safer-sephiroth" || species === "seymour-final" || species === "ffxyunalesca" || species === "ffxyunalesca2" || species === "ffxyunalescafinal" || species === "ffxyuyevon") return "lr"; // LR
  if (species === "saitama") return "legend"; // UR nda-saitama-ur99-v1
  const s = strengthScore(c);
  if (c.classId === "item") return s >= 430 ? "sr" : "rare"; // nda-sp-rarity-lr-v1: 表示はrowStrengthRarityのspRarityForCardが正
  if (s >= 625) return "lr"; // LR
  if (s >= 548) return "legend"; // UR
  if (s >= 492) return "ultra"; // SSR
  if (s >= 432) return "sr"; // SR
  if (s >= 362) return "rare"; // R
  return "normal"; // N
}
function originalRarity(r: string): StrengthRarity {
  // nda-original-hp-band-v1: original HP no longer inflates the
  // strength score, so keep the rolled rarity instead of demoting.
  return r === "sp" ? "ultra" : r === "splr" ? "lr" : r === "super" ? "sr" :
    (["normal","rare","sr","ultra","legend","lr"].includes(r) ? r as StrengthRarity : "normal");
}
function fixedForRow(row: CardRow) {
  // nda-yw3-200-v1 同名候補: 所持行のspeciesが妖怪ウォッチ3なら
  // 裸名の旧定義でなく作品名付きで解決し、説明・アビリティを混ぜない。
  try {
    const rowApp = JSON.parse(row.appearance) as { species?: string; originalForced?: boolean };
    if (rowApp.originalForced) return generateOriginalCard(row.name); // nda-world-unique-owner-v1
    const sp = rowApp.species ?? "";
    if (sp === "zzjane-ex") return janeDoeExCard(); // nda-ex-evolve-v1 EX化済み行を通常版へ戻さない
    if (sp === "serena-awakened") return generateFromName("セーニャ（覚醒）"); // nda-senya-v1 同名覚醒を通常と混ぜない
    if (sp === "serena") return generateFromName("セーニャ"); // nda-senya-v1
    if (sp === "pkhikari") return generateFromName("ヒカリ（ポケットモンスター）"); // nda-hikari-v2 裸名ヒカリ所持行を金剛ヒカリ等と混ぜない
    if (sp === "hmrhikari") return generateFromName("金剛ヒカリ"); // nda-hikari-v2 裸名ヒカリ所持の金剛ヒカリを守る
    if (sp === "pkhumustard") return generateFromName("ガラルのマスタード"); // nda-heroaca-99-v1 同名マスタード所持行を守る
    if (/^heroaca\d{3}$/.test(sp)) {
      const q = generateFromName(`${row.name}（僕のヒーローアカデミア）`);
      if (q.appearance.species === sp) return q;
    }
    if (/^yw3\d{3}$/.test(sp)) {
      const q = generateFromName(`${row.name}（妖怪ウォッチ）`);
      if (q.appearance.species === sp) return q;
    }
  } catch { /* fall through */ }
  return generateFromName(row.name);
}
function rowStrengthRarity(row: CardRow): StrengthRarity {
  const fixed = fixedForRow(row);
  // nda-sp-rarity-lr-v1: SPカードはN〜LR全範囲。名前と強さから
  // 決定的に決まるので、所持済み旧SPも表示時に新分布へ寄る。
  // 固定キャラ名でもspecies例外レアリティへは寄せない。
  if (row.classId === "item") {
    const base = fixed.appearance.species ? fixed : row;
    return spRarityForCard({
      name: row.name, hp: base.hp, atk: base.atk, spd: base.spd,
      skill1Power: base.skill1Power, skill2Power: base.skill2Power,
      abilityDesc: base.abilityDesc,
    });
  }
  const isFixed = !!fixed.appearance.species;
  if (!isFixed && row.classId !== "item") return originalRarity(row.rarity);
  // Same element unification as toCard's elOf (2026-12-17:
  // referencing toCard's local elOf here threw for every
  // owned card, so listCards failed and the collection
  // looked empty — the cards were never deleted).
  const psychoSpecies = isFixed && isPsychicSpecies(fixed.appearance.species);
  const elementId =
    psychoSpecies && (row.elementId === "light" || row.elementId === "normal")
      ? "psycho"
      : unifyElementId(row.elementId);
  return strengthRarity({
    species: fixed.appearance.species,
    hp: isFixed ? fixed.hp : remapOriginalStoredHp(row.hp, row.rarity),
    atk: clampAbsStat((fixed.appearance.species === "saitama" ? 99 : row.atk) + (row.atkBoost ?? 0)), // nda-abs-stat-max-255-v1
    atkBoost: row.atkBoost ?? 0,
    defBoost: row.defBoost ?? 0,
    spdBoost: row.spdBoost ?? 0,
    def: clampAbsStat(defenseForCard({
      name: row.name,
      hp: isFixed ? fixed.hp : remapOriginalStoredHp(row.hp, row.rarity),
      atk: row.atk, spd: row.spd, classId: row.classId,
      elementId,
      subElementId: isFixed ? fixed.subElementId : row.subElementId,
      species: fixed.appearance.species, epithet: fixed.epithet, abilityName: fixed.abilityName, skill1Name: fixed.skill1Name, // nda-ex-jane-formal-v1
    }) + (row.defBoost ?? 0)), // nda-abs-stat-max-255-v1
    spd: clampAbsStat((fixed.appearance.species === "saitama" ? 99 : row.spd) + (row.spdBoost ?? 0)), // nda-abs-stat-max-255-v1
    skill1Power: row.skill1Power,
    skill2Power: row.skill2Power,
    abilityName: isFixed ? fixed.abilityName : row.abilityName,
    abilityDesc: isFixed ? fixed.abilityDesc : row.abilityDesc,
    classId: row.classId,
  });
}

async function toCard(ctx: Ctx, row: CardRow) {
  // Fixed characters always show their current fixed skill descriptions
  // (a stored サイタマ still carries the old supermarket-sale text).
  const fixed = fixedForRow(row);
  const isFixed = !!fixed.appearance.species;
  const sushi = sushiKindForName(row.name);
  // サイコ (psychic) restoration: a stored psychic
  // character's row still carries the pre-サイコ mapping
  // (light / normal), so its element and its light
  // skills read as サイコ here, matching the fresh
  // definition generateFromName now returns.
  const psychoSpecies = isFixed && isPsychicSpecies(fixed.appearance.species);
  const elOf = (el: string): string =>
    psychoSpecies && (el === "light" || el === "normal") ? "psycho" : unifyElementId(el);
  const skillElOf = (el: string): string =>
    psychoSpecies && el === "light" ? "psycho" : unifyElementId(el);
  // nda-ex-jane-formal-v1: 暫定仕様でEX化済みの所持行も、表示・
  // バトルでは乃木憂助正式仕様（二つ名・数値・わざ）へ寄せる。
  // Lv・ドーピング値（atkBoost等）は行の値をそのまま足す。
  const isJaneEx = fixed.appearance.species === "zzjane-ex";
  // nda-original-skill-fix-v1: 所持済みオリジナルも読み込み時に直す
  // （回復・蘇生が敵攻撃になる／条件付きで発動しない旧仕様を残さない）。
  const origSkills = !isFixed && row.classId !== "item"
    ? normalizeOriginalSkills({
        name: row.name, rarity: row.rarity,
        abilityName: row.abilityName, abilityDesc: row.abilityDesc,
        classId: row.classId,
        appearance: {},
        skill1Name: sushi ? sushi.skill : row.skill1Name,
        skill1Power: row.skill1Power,
        skill1Desc: row.skill1Desc?.trim() || fallbackSkillDesc(sushi ? sushi.skill : row.skill1Name),
        skill2Name: row.skill2Name,
        skill2Power: row.skill2Power,
        skill2Desc: row.skill2Name ? row.skill2Desc?.trim() || fallbackSkillDesc(row.skill2Name) : null,
      })
    : null;
  return {
    id: row.id,
    name: stripInternalMarkers(fixed.appearance.species === "serena-awakened" ? "セーニャ" : row.name), // nda-senya-v1 覚醒も名前はセーニャのまま
    epithet: stripInternalMarkers(isJaneEx ? fixed.epithet : sushi && !isFixed ? sushi.epithet : row.epithet, true), // nda-ex-jane-formal-v1
    classId: row.classId,
    elementId: isJaneEx ? elOf(fixed.elementId) : elOf(row.elementId), // nda-ex-jane-formal-v1
    rarity: rowStrengthRarity(row),
    premium: row.premium === 1,
    effectSleeve: row.effectSleeve === "heart" || row.effectSleeve === "star" || row.effectSleeve === "sound" ? row.effectSleeve : null, // nda-effect-sleeve-v1 / nda-sound-sleeve-v1
    // HP bands (2026-12-10): LR 2500-3000, others
    // 800-1100. Stored rows from before the renewal still
    // carry old-scale HP, so fixed cards show their current
    // definition HP and the rest are remapped into band.
    hp: isFixed ? fixed.hp : remapOriginalStoredHp(row.hp, row.rarity),
    atk: clampAbsStat((fixed.appearance.species === "saitama" ? 99 : isJaneEx ? fixed.atk : row.atk) + (row.atkBoost ?? 0)), // nda-saitama-ur99-v1 所持済みも99 / nda-ex-jane-formal-v1 / nda-abs-stat-max-255-v1
    atkBoost: row.atkBoost ?? 0,
    defBoost: row.defBoost ?? 0,
    spdBoost: row.spdBoost ?? 0,
    def: clampAbsStat(defenseForCard({
      name: row.name,
      hp: isFixed ? fixed.hp : remapOriginalStoredHp(row.hp, row.rarity),
      atk: row.atk, spd: row.spd, classId: row.classId,
      elementId: elOf(row.elementId),
      subElementId: isFixed ? fixed.subElementId : row.subElementId,
      species: fixed.appearance.species, epithet: fixed.epithet, abilityName: fixed.abilityName, skill1Name: fixed.skill1Name, // nda-ex-jane-formal-v1
    }) + (row.defBoost ?? 0)), // nda-abs-stat-max-255-v1
    spd: clampAbsStat((fixed.appearance.species === "saitama" ? 99 : isJaneEx ? fixed.spd : row.spd) + (row.spdBoost ?? 0)), // nda-saitama-ur99-v1 / nda-ex-jane-formal-v1 / nda-abs-stat-max-255-v1
    skill1Name: stripInternalMarkers(isJaneEx ? fixed.skill1Name : origSkills ? origSkills.skill1Name : row.skill1Name), // nda-ex-jane-formal-v1 // nda-original-skill-fix-v1
    skill1Power: isJaneEx ? fixed.skill1Power : origSkills ? origSkills.skill1Power : row.skill1Power, // nda-original-skill-fix-v1
    // Every card shows ability/skill descriptions in its
    // detail (2026-12-16): empty stored text is filled too,
    // not only null.
    skill1Desc: heatDesc(
      isFixed ? fixed.skill1Desc?.trim() || fallbackSkillDesc(row.skill1Name) : origSkills?.skill1Desc), // nda-original-skill-fix-v1
    // Cards stored before skill elements existed count as type-matched.
    skill1Element: skillElOf(isJaneEx ? fixed.skill1Element : row.skill1Element ?? row.elementId), // nda-ex-jane-formal-v1
    skill2Name: stripInternalMarkers(isJaneEx ? fixed.skill2Name : origSkills ? origSkills.skill2Name : row.skill2Name), // nda-ex-jane-formal-v1 // nda-original-skill-fix-v1
    skill2Power: isJaneEx ? fixed.skill2Power : origSkills ? origSkills.skill2Power : row.skill2Power, // nda-original-skill-fix-v1
    skill2Desc: row.skill2Name
      ? heatDesc(isFixed ? fixed.skill2Desc?.trim() || fallbackSkillDesc(row.skill2Name) : origSkills?.skill2Desc) // nda-original-skill-fix-v1
      : null,
    skill2Element: skillElOf(isJaneEx ? fixed.skill2Element : row.skill2Element ?? row.elementId), // nda-ex-jane-formal-v1
    abilityName: stripInternalMarkers(isFixed ? fixed.abilityName : ((origSkills?.abilityName ?? row.abilityName) === "覚醒変身" ? "覚醒" : origSkills?.abilityName ?? row.abilityName ?? (row.classId === "item" ? null : `${row.name.replace(/（[^）]*）/g, "")}の意地`))) || null,
    abilityDesc:
      row.classId === "item"
        ? null
        : heatDesc((isFixed ? fixed.abilityDesc : origSkills?.abilityDesc ?? row.abilityDesc)?.trim() ||
          "攻撃後に追加で1ダメージを与える。"),
    subElementId: isFixed ? (fixed.subElementId ? unifyElementId(fixed.subElementId) : null) : row.subElementId ? unifyElementId(row.subElementId) : null,
    appearance: (() => {
      const app = JSON.parse(row.appearance) as GeneratedCard["appearance"];
      // Sushi names always show their sushi design, even for cards
      // stored before sushi designs existed.
      if (sushi && !isFixed) {
        return {
          ...app,
          form: sushi.form,
          skin: sushi.skin,
          primary: sushi.primary,
          secondary: sushi.secondary,
          accent: sushi.accent,
          hair: sushi.hair,
          headgear: "none",
          weapon: "none",
          back: "none",
        };
      }
      // Cards stored before body shapes existed derive theirs from the
      // name, the same way the seeded generator does.
      return app.form ? app : { ...app, form: formForName(row.name) };
    })(),
    scene: parseScene(row),
    // Fixed characters always wear their built-in full-card art; a
    // generated picture stored before the character became fixed
    // (メロ's first stored illustration was not even a cat) must
    // never shadow it. The one exception is a "builtin-art/" key:
    // that blob IS the character's own bundled illustration,
    // mirrored into storage by attachBundledArt, so it is served
    // as the card's artUrl like any other card's picture.
    // nda-ceruledge-art-v2: ソウブレイズは肩顔なし新絵
    // (ceruledge2026c) をクライアントのFULL_CARD_ARTで
    // 常に表示する。所持行の旧artBlobKey (builtin-art/
    // ceruledge の旧blob含む) をartUrlとして渡すと旧絵が
    // 残る経路があるため、ここでは渡さない。
    artUrl:
      row.artBlobKey &&
      fixed.appearance.species !== "ceruledge" &&
      fixed.appearance.species !== "jirachi" && // nda-jirachi-fixed-v1: 旧絵blobを渡さず新絵を表示
      fixed.appearance.species !== "regieleki" && // nda-regieleki-fixed-v1
      fixed.appearance.species !== "dragapult" && // nda-dragapult-fixed-v1
      fixed.appearance.species !== "regidrago" && // nda-regidrago-fixed-v1
      fixed.appearance.species !== "metagroudon" && // nda-fixed-names-0354-v1
      (!isFixed || row.artBlobKey.startsWith(BUNDLED_ART_KEY_PREFIX))
        ? await artKeyUrl(ctx, row.artBlobKey)
        : null,
    canonicalId: canonicalNameKey(row.name),
    artNeedsDot: isRawFreeArtKey(row.artBlobKey),
    serial: row.serialNo ?? row.id,
    certCode: row.certCode ?? makeCertCode(row.id, row.name),
    wins: row.wins,
    losses: row.losses,
    createdAt: row.createdAt.toISOString(),
  };
}

async function insertGenerated(ctx: Ctx, gen0: GeneratedCard, aiDesigned = false, opts?: { exemptUnique?: boolean }) { // nda-mission-unique-exempt-v1
  const gen = stripCardTextFields(normalizeOriginalSkills(gen0)); // nda-original-skill-fix-v1 nda-internal-text-strip-v1 保存前に直す
  const db = ctx.db<typeof schema>();
  // nda-world-unique-owner-v1: 全取得経路（ガチャ・ミッション・
  // あいことば・宝箱・QR・スコア報酬）はここを通る。他プレイヤー
  // 所持なら保存前に止める。保存失敗時は新規確保分だけ巻き戻す。
  const claimedNew = opts?.exemptUnique ? false : await claimCardOwnership(ctx, gen, "acquire"); // nda-mission-unique-exempt-v1 ミッション入手は世界1人制限の対象外・所有権も記録しない
  let result;
  try {
    result = await db
    .insert(schema.cards)
    .values({
      name: gen.name,
      epithet: gen.epithet,
      classId: gen.classId,
      elementId: gen.elementId,
      rarity: gen.appearance.species ? strengthRarity(gen) : originalRarity(gen.rarity),
      hp: gen.hp,
      atk: gen.atk,
      intel: gen.intel,
      def: gen.def,
      spd: gen.spd,
      skill1Name: gen.skill1Name,
      skill1Power: gen.skill1Power,
      skill1Desc: gen.skill1Desc,
      skill1Element: gen.skill1Element,
      skill2Name: gen.skill2Name,
      skill2Power: gen.skill2Power,
      skill2Desc: gen.skill2Desc,
      skill2Element: gen.skill2Element,
      abilityName: gen.abilityName,
      abilityDesc: gen.abilityDesc,
      subElementId: gen.subElementId,
      appearance: JSON.stringify({ ...gen.appearance, ...(((gen.appearance as { exUnlocked?: boolean }).exUnlocked) ? { exUnlocked: true } : {}) }), // nda-ex-revert-v1 EX解放フラグ保持 nda-opm-99-v1 app未定義修正
      scene: JSON.stringify(gen.scene),
      aiDesigned: aiDesigned ? 1 : 0,
    })
    .returning();
  } catch (e) {
    if (claimedNew) await releaseCardOwnershipIfMine(ctx, gen);
    throw e;
  }
  const row = result[0];
  if (!row) {
    if (claimedNew) await releaseCardOwnershipIfMine(ctx, gen);
    throw new Error("カードの保存に失敗しました");
  }
  const stamped = await db
    .update(schema.cards)
    .set({ serialNo: row.id, certCode: makeCertCode(row.id, row.name) })
    .where(eq(schema.cards.id, row.id))
    .returning();
  return stamped[0] ?? row;
}

// AI-designed original character: the model invents the character from
// the name (title, class, element, rarity, stats, two skills and the
// pixel-art palette). The result is stored under that name, so the same
// name always summons the same one-of-a-kind card. Fixed characters
// (ピカチュウなど) and any AI failure fall back to the seeded generator.
//
// The schema is deliberately permissive (plain strings and wide numeric
// ranges, sanitized in code below): a strict schema made the inference
// layer reject plausible designs (an out-of-enum element such as
// "flame"/"grass", a long epithet, an out-of-range stat), and the retry
// loop plus the old 60s timeout stretched a summon past the client's
// wait, surfacing as 「召喚に失敗しました」. A summon must always finish
// quickly — AI design when it answers in time, seeded fallback otherwise.
const aiDesignSchema = z.object({
  epithet: z.string().min(1).max(24),
  classId: z.string(),
  elementId: z.string(),
  rarity: z.string(),
  hp: z.number().min(30).max(600),
  atk: z.number().min(1).max(150),
  spd: z.number().min(1).max(120),
  skill1Name: z.string().min(1).max(24),
  skill1Power: z.number().min(10).max(600),
  skill1Element: z.string(),
  skill2Name: z.string().min(1).max(24),
  skill2Power: z.number().min(10).max(700),
  skill2Element: z.string(),
  form: z.string(),
  skin: z.string(),
  hair: z.string(),
  primary: z.string(),
  secondary: z.string(),
  accent: z.string(),
  eye: z.string(),
  hairStyle: z.number().min(0).max(9),
  headgear: z.string(),
  weapon: z.string(),
  back: z.string(),
  bgTop: z.string(),
  bgBottom: z.string(),
  bgPattern: z.string(),
  effect: z.string(),
  effectColor: z.string(),
});

const HEX = /^#[0-9a-fA-F]{6}$/;

const AI_CLASS_IDS = [
  "swordsman", "mage", "knight", "ranger", "priest", "assassin",
  "dragoon", "alchemist", "monster", "trainer", "hero", "robot",
] as const;
const AI_RARITIES = ["normal", "rare", "sr", "ultra", "legend"] as const;
const AI_FORMS = ["humanoid", "slime", "dragon", "beast", "bird", "serpent", "golem", "ghost", "fish", "octopus", "plant", "robot", "cat", "sushi_nigiri", "sushi_maki", "shrimp"] as const;
const AI_HEADGEAR = ["none", "helmet", "hood", "hat", "crown", "circlet", "horns", "mask", "horned"] as const;
const AI_WEAPONS = ["sword", "staff", "bow", "dagger", "spear", "mace", "flask", "greatsword", "none"] as const;
const AI_BACKS = ["none", "cape", "wings"] as const;
const AI_PATTERNS = ["rays", "stars", "waves", "flames", "aurora", "vortex", "grid", "rings"] as const;
const AI_EFFECTS = ["sparkles", "embers", "bubbles", "snow", "leaves", "petals", "bolts", "motes", "none"] as const;
// Element names the model may use that mean one of the game's elements.
const AI_ELEMENT_ALIASES: Record<string, string> = {
  flame: "fire",
  heat: "fire",
  grass: "wind",
  forest: "wind",
  leaf: "wind",
  snow: "ice",
  ground: "earth",
  rock: "earth",
  electric: "thunder",
  lightning: "thunder",
  holy: "normal",
  light: "normal",
  shadow: "dark",
  darkness: "dark",
  ghost: "horror",
  fairy: "lovely",
};

function pickEnum<T extends string>(
  value: string,
  allowed: readonly T[],
  fallbackValue: T,
): T {
  return (allowed as readonly string[]).includes(value)
    ? (value as T)
    : fallbackValue;
}

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

// The design prompt is the shared spec for every host: Muse
// inference inside the space and Workers AI on the GitHub
// Pages server answer the very same prompt, so an original
// card is designed the same way on both. It therefore spells
// out every field, enum and numeric band explicitly — a
// smaller model that has to guess the shape answers with
// invalid JSON or generic filler and the summon silently
// fell back to the deterministic generator (the Pages cards
// that looked nothing like the Muse ones).
function aiDesignPrompt(name: string, firstGender?: "male" | "female"): string { // nda-first-gender-v1
  return [
    `名前「${name}」の意味・響き・語感をよく推測して、その名前にふさわしい世界に一体だけのオリジナルキャラクターをデザインしてください。適当に決めず、名前から連想できるモチーフ（生き物、物、自然、食べ物、職業、色、季節、場所など）を必ず反映してください。`,
    ...(firstGender ? [`このキャラクターの性別は${firstGender === "female" ? "女性" : "男性"}です。見た目・髪型・服装・二つ名・技名はその性別にふさわしくデザインしてください。`] : []), // nda-first-gender-v1
    `二つ名（epithet）は日本語で2〜10文字、名前のモチーフが一目で伝わる格好いい称号にしてください（例：星空を思わせる名前なら「星屑の守り手」、パンケーキなら「ふわりと焼けた甘党騎士」のように、その名前専用の二つ名にすること。「微笑の」「剛毅の」のような汎用的な言葉だけは禁止）。`,
    `職業（classId）は次のいずれか：swordsman（剣士）、mage（魔法使い）、knight（騎士）、ranger（弓使い）、priest（僧侶）、assassin（暗殺者）、dragoon（竜騎士）、alchemist（錬金術師）、monster（モンスター）、trainer（トレーナー）、hero（ヒーロー）、robot（ロボット）。`,
    `属性（elementId）は次のいずれかから名前のイメージに最も合うものを1つ：fire（ヒート・炎）、water（ウォータ・水）、wind（ウィンド・風）、thunder（エレキ・雷）、light（ホーリー・光）、dark（ダークネス・闇）、normal（ノーン・無）、metal（メタル・鋼）、lovely（ラブリー・可愛い）、horror（ホラー・怪奇）、brave（ブレイブ・格闘）、faker（フェイカー・騙し）、creepy（クリーピー・不気味）、dragon（ドラゴン・竜）、earth（グラウンド・大地）、ice（アイス・氷）。`,
    `レアリティ（rarity）は normal、rare、sr、ultra、legend のいずれか。名前の格に合わせて決め、legend は本当に特別な名前だけにしてください。`,
    `ステータス：hp は80〜200、atk（こうげき）は18〜40、spd（すばやさ）は10〜50。モチーフに合わせて個性を付けてください（重いゴーレムはhp高め・spd低め、鳥やねこはspd高め、など）。`,
    `体の形（form）は次のいずれか：humanoid（人型）、slime（スライム）、dragon（ドラゴン）、beast（四足の動物・けもの）、bird（鳥）、serpent（ヘビ）、golem（ゴーレム）、ghost（おばけ）、fish（魚）、octopus（タコ）、plant（植物）、robot（ロボット）、cat（ねこ）、sushi_nigiri（にぎり寿司）、sushi_maki（巻き寿司）、shrimp（エビ）。人型ばかりにせず、生き物やモンスターを思わせる名前にはそれに合った人型以外の形を選んでください。`,
    `配色はすべて #RRGGBB 形式の16進カラーコードで、名前のイメージに合う色にしてください。人型以外では skin が体のハイライト色、primary が体の主色、secondary が腹や裏側の色、accent が模様や角などの色、hair がたてがみや冠羽の色です。人型の場合は skin が肌、hair が髪、primary と secondary が服の2色、accent がアクセント、eye が目の色です。`,
    `hairStyle は0〜9の整数。headgear は none、helmet、hood、hat、crown、circlet、horns、mask、horned のいずれか。weapon は sword、staff、bow、dagger、spear、mace、flask、greatsword、none のいずれか。back は none、cape、wings のいずれか。モチーフに合う装備を選んでください（人型以外は基本 none でよい）。`,
    `2つの技（skill1Name、skill2Name）は日本語で、そのモチーフ専用のオリジナルな名前（2〜14文字）にしてください。「渾身撃」「裁きの槌」のような汎用名は禁止です。ただし2つの技を似たような高威力の攻撃技ばかりにしないでください：片方だけを主力の攻撃技（威力200〜300）とし、もう片方は性格の違う技にしてください。たとえば遠くから当てる魔法や飛び道具、敵全体に当たる技、味方を回復する技（名前に「回復」を含め、全体回復なら名前に「全体」も含め、威力は回復量として150〜220。回復技に近距離・遠距離の区別はない）、足止めや応援などの補助技（威力は60〜140、ただし選んだら必ず効果が出るものだけ。条件を満たさないと使えない技や、確率でしか発動しない技は禁止）など、モチーフに合うものを選んでください。蘇生技にする場合は名前に「蘇生」を含め、全体蘇生なら「全体」も含めてください。威力にも幅を持たせ、両方とも250以上にはしないでください。`,
    `各技の属性（skill1Element、skill2Element）は elementId と同じ一覧から、その技のイメージに合うものを選んでください（片方をキャラ自身の属性と一致させるとタイプ一致で威力が上がります）。`,
    `背景とエフェクトもモチーフに合わせてください：bgTop（背景グラデーション上）と bgBottom（下）は #RRGGBB、bgPattern は rays、stars、waves、flames、aurora、vortex、grid、rings のいずれか、effect は sparkles、embers、bubbles、snow、leaves、petals、bolts、motes、none のいずれか、effectColor は #RRGGBB。たとえば海や水を思わせる名前なら青系の見た目と水の技、背景は深い青のグラデーションに waves、bubbles のエフェクトにしてください。炎や太陽を思わせる名前なら赤系の見た目と炎の技、背景は暗赤色に flames、embers のエフェクトにしてください。`,
    `回答は次のフィールドをすべて含むJSONオブジェクト1つだけにしてください（説明文やコードフェンスは付けない）：epithet, classId, elementId, rarity, hp, atk, spd, skill1Name, skill1Power, skill1Element, skill2Name, skill2Power, skill2Element, form, skin, hair, primary, secondary, accent, eye, hairStyle, headgear, weapon, back, bgTop, bgBottom, bgPattern, effect, effectColor。数値フィールドは数値で、文字列フィールドは文字列で返してください。`,
  ].join("\n");
}

// A design is only adopted when it actually reads as a
// name-derived Japanese design: a small model that answers
// with English filler, a one-word generic epithet or the
// same skill twice is retried once, and only then does the
// deterministic generator take over.
function aiDesignLooksReal(d: {
  epithet: string;
  skill1Name: string;
  skill2Name: string;
}): boolean {
  const jp = /[ぁ-んァ-ヶ一-龯]/;
  if (!jp.test(d.epithet) || d.epithet.trim().length < 2) return false;
  if (!jp.test(d.skill1Name) || !jp.test(d.skill2Name)) return false;
  if (d.skill1Name.trim() === d.skill2Name.trim()) return false;
  return true;
}

async function generateWithAi(
  ctx: Ctx,
  name: string,
  firstGender?: "male" | "female", // nda-first-gender-v1
): Promise<GeneratedCard | null> {
  const fallback = generateFromName(name);
  if (fallback.appearance.species) return null; // fixed character
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const d = await ctx.inference.complete(aiDesignPrompt(name, firstGender), { // nda-first-gender-v1
        schema: aiDesignSchema,
        timeout_secs: 25,
      });
      if (!aiDesignLooksReal(d)) continue;
      const color = (v: string, fb: string) => (HEX.test(v) ? v : fb);
      const elementId =
        AI_ELEMENT_ALIASES[d.elementId] ??
        (["fire", "water", "wind", "thunder", "light", "dark", "normal", "metal", "lovely", "horror", "brave", "faker", "creepy", "dragon", "earth", "ice"].includes(d.elementId)
          ? d.elementId
          : fallback.elementId);
      // こうげき is capped at 40 for every card, however it is made.
      const atk = clampInt(d.atk, 5, 40);
      const skillElement = (v: string, fb: string) =>
        AI_ELEMENT_ALIASES[v] ??
        (["fire", "water", "wind", "thunder", "light", "dark", "normal", "flame", "metal", "lovely", "horror", "brave", "faker", "creepy", "dragon", "earth", "ice"].includes(v) ? v : fb);
      // Balance guard shared by every host: the two skills
      // never both sit at top power — the weaker one is
      // pulled back so the pair keeps distinct roles.
      let skill1Power = clampInt(d.skill1Power, 60, 300);
      let skill2Power = clampInt(d.skill2Power, 60, 300);
      if (skill1Power >= 250 && skill2Power >= 250) {
        if (skill1Power >= skill2Power) skill2Power = 170;
        else skill1Power = 170;
      }
      return normalizeOriginalSkills(applyGenericMechanics({
        name,
        epithet: d.epithet.slice(0, 12),
        classId: pickEnum(d.classId, AI_CLASS_IDS, fallback.classId as (typeof AI_CLASS_IDS)[number]),
        elementId,
        rarity: pickEnum(d.rarity, AI_RARITIES, fallback.rarity),
        // HP joins the current bands (LR 2500-3000, others
        // 800-1100): the AI's design-scale HP is remapped by rarity.
        hp: remapOriginalRawHp(clampInt(d.hp, 50, 200), pickEnum(d.rarity, AI_RARITIES, fallback.rarity)), // nda-original-hp-band-v1
        atk,
        intel: atk,
        def: 10,
        spd: clampInt(d.spd, 5, 60),
        skill1Name: d.skill1Name,
        skill1Power,
        skill1Desc: null,
        skill1Element: skillElement(d.skill1Element, fallback.skill1Element),
        skill2Name: d.skill2Name,
        skill2Power,
        skill2Desc: null,
        skill2Element: skillElement(d.skill2Element, fallback.skill2Element),
        abilityName: fallback.abilityName,
        abilityDesc: fallback.abilityDesc,
        subElementId: fallback.subElementId,
        appearance: {
          form: pickEnum(d.form, AI_FORMS, fallback.appearance.form ?? "humanoid"),
          skin: color(d.skin, fallback.appearance.skin),
          hairStyle: clampInt(d.hairStyle, 0, 9),
          hair: color(d.hair, fallback.appearance.hair),
          primary: color(d.primary, fallback.appearance.primary),
          secondary: color(d.secondary, fallback.appearance.secondary),
          accent: color(d.accent, fallback.appearance.accent),
          headgear: pickEnum(d.headgear, AI_HEADGEAR, fallback.appearance.headgear as (typeof AI_HEADGEAR)[number]),
          weapon: pickEnum(d.weapon, AI_WEAPONS, fallback.appearance.weapon as (typeof AI_WEAPONS)[number]),
          back: pickEnum(d.back, AI_BACKS, fallback.appearance.back as (typeof AI_BACKS)[number]),
          eye: color(d.eye, fallback.appearance.eye),
          ...(firstGender ? { gender: firstGender } : {}), // nda-first-gender-v1
        },
        scene: {
          bgTop: color(d.bgTop, fallback.scene.bgTop),
          bgBottom: color(d.bgBottom, fallback.scene.bgBottom),
          pattern: pickEnum(d.bgPattern, AI_PATTERNS, fallback.scene.pattern),
          effect: pickEnum(d.effect, AI_EFFECTS, fallback.scene.effect),
          effectColor: color(d.effectColor, fallback.scene.effectColor),
        },
      })); // nda-original-skill-fix-v1
    } catch {
      // Inference failed (quota, timeout, invalid JSON):
      // one retry, then the deterministic generator.
    }
  }
  return null;
}

// ---- 正規カード台帳 as the design source (2026-12-16) ----
// The first AI design registered for a name is the card for
// everyone on that server: a later summon of the same name
// (another device, or after deleting the card) reuses the
// canonical design instead of designing a different card,
// and an already-owned fallback card is upgraded to it.
// Deterministic-fallback designs are never registered, so a
// summon made while generation was down cannot lock a
// generic card in as the canonical one.
function canonicalDesignFromJson(
  cardJson: string,
  name: string,
): GeneratedCard | null {
  try {
    const raw = JSON.parse(cardJson) as Record<string, unknown>;
    const fallback = generateFromName(name);
    if (fallback.appearance.species) return null;
    const str = (v: unknown, fb: string) =>
      typeof v === "string" && v.trim() ? v : fb;
    const num = (v: unknown, fb: number) =>
      typeof v === "number" && Number.isFinite(v) ? v : fb;
    const appearance = (raw.appearance ?? {}) as Record<string, unknown>;
    const scene = (raw.scene ?? {}) as Record<string, unknown>;
    const rarity = str(raw.rarity, fallback.rarity);
    return stripCardTextFields(normalizeOriginalSkills(applyGenericMechanics({
      name,
      epithet: str(raw.epithet, fallback.epithet).slice(0, 24), // nda-original-same-name-v1
      classId: str(raw.classId, fallback.classId),
      elementId: str(raw.elementId, fallback.elementId),
      rarity: (["normal", "rare", "sr", "ultra", "legend", "lr"].includes(rarity)
        ? rarity
        : fallback.rarity) as GeneratedCard["rarity"],
      hp: remapOriginalStoredHp(clampInt(num(raw.hp, fallback.hp), 100, 3000), rarity), // nda-original-hp-band-v1: 台帳の既存オリジナルも新帯へ
      atk: clampInt(num(raw.atk, fallback.atk), 5, 60),
      intel: clampInt(num(raw.intel, fallback.intel), 5, 60),
      def: clampInt(num(raw.def, fallback.def), 1, 60), // nda-original-same-name-v1: 台帳から復元してもぼうぎょまで同じ
      spd: clampInt(num(raw.spd, fallback.spd), 5, 70),
      skill1Name: str(raw.skill1Name, fallback.skill1Name),
      skill1Power: clampInt(num(raw.skill1Power, fallback.skill1Power), 0, 300),
      skill1Desc: typeof raw.skill1Desc === "string" ? raw.skill1Desc : null,
      skill1Element: str(raw.skill1Element, fallback.skill1Element),
      skill2Name: str(raw.skill2Name, fallback.skill2Name),
      skill2Power: clampInt(num(raw.skill2Power, fallback.skill2Power), 0, 300),
      skill2Desc: typeof raw.skill2Desc === "string" ? raw.skill2Desc : null,
      skill2Element: str(raw.skill2Element, fallback.skill2Element),
      abilityName: typeof raw.abilityName === "string" ? raw.abilityName : fallback.abilityName,
      abilityDesc: typeof raw.abilityDesc === "string" ? raw.abilityDesc : fallback.abilityDesc,
      subElementId: typeof raw.subElementId === "string" ? raw.subElementId : null,
      appearance: {
        form: str(appearance.form, fallback.appearance.form ?? "humanoid"),
        skin: str(appearance.skin, fallback.appearance.skin),
        hairStyle: clampInt(num(appearance.hairStyle, fallback.appearance.hairStyle), 0, 9),
        hair: str(appearance.hair, fallback.appearance.hair),
        primary: str(appearance.primary, fallback.appearance.primary),
        secondary: str(appearance.secondary, fallback.appearance.secondary),
        accent: str(appearance.accent, fallback.appearance.accent),
        headgear: str(appearance.headgear, fallback.appearance.headgear),
        weapon: str(appearance.weapon, fallback.appearance.weapon),
        back: str(appearance.back, fallback.appearance.back),
        eye: str(appearance.eye, fallback.appearance.eye),
      },
      scene: {
        bgTop: str(scene.bgTop, fallback.scene.bgTop),
        bgBottom: str(scene.bgBottom, fallback.scene.bgBottom),
        pattern: pickEnum(str(scene.pattern, fallback.scene.pattern), AI_PATTERNS, fallback.scene.pattern),
        effect: pickEnum(str(scene.effect, fallback.scene.effect), AI_EFFECTS, fallback.scene.effect),
        effectColor: str(scene.effectColor, fallback.scene.effectColor),
      },
    }))); // nda-original-skill-fix-v1 nda-internal-text-strip-v1 台帳の旧オリジナルも読み込み時に直す
  } catch {
    return null;
  }
}

// nda-original-same-name-v1 (未來2026-12-21): オリジナルは
// 全く同じ名前なら全員・何回でも同じカード。所持済みでも
// 台帳の正規デザインへ寄せる（AI生成で別デザインになって
// いた旧カードも含む）。serial・証明・戦績は保持し、絵は
// 台帳に絵がある時だけ台帳の絵へ寄せる。
async function upgradeToCanonical(ctx: Ctx, row: CardRow): Promise<CardRow> {
  if (row.classId === "item") return row;
  // nda-first-gender-v1 / nda-orica-custom-art-v1: 初回オリカの
  // 個人指定（旧性別・カスタムイラスト）は台帳デザインへ寄せない。
  try { const a = JSON.parse(row.appearance) as { gender?: string; customArtInstruction?: string }; if (a.gender || a.customArtInstruction) return row; } catch { /* ignore */ }
  if (generateFromName(row.name).appearance.species) return row;
  const canonical = await getCanonical(ctx, row.name).catch(() => null);
  if (!canonical) return row;
  const gen = canonicalDesignFromJson(canonical.cardJson, row.name);
  if (!gen) return row;
  // nda-ex-preserve-v1: EX化済み・EX化可能・覚醒アビリティは
  // 台帳デザインへ寄せる時に消さない（同名再召喚でEX化が
  // 巻き戻るバグ修正）。EX化済みは強化後仕様をそのまま残す。
  let rowApp: any = {};
  try { rowApp = JSON.parse(row.appearance); } catch { /* ignore */ }
  const exKeep: any = {};
  for (const k of ["exPossible", "exArt", "exForm", "exUnlocked", "exBase"]) {
    if (rowApp[k] !== undefined) exKeep[k] = rowApp[k];
  }
  const awakenKeep = row.abilityName === "覚醒" || row.abilityName === "覚醒変身";
  const db = ctx.db<typeof schema>();
  const updated = await db
    .update(schema.cards)
    .set({
      epithet: rowApp.exForm ? row.epithet : gen.epithet,
      classId: gen.classId,
      elementId: gen.elementId,
      rarity: gen.appearance.species ? strengthRarity(gen) : originalRarity(gen.rarity),
      hp: rowApp.exForm ? row.hp : gen.hp,
      atk: rowApp.exForm ? row.atk : gen.atk,
      intel: gen.intel,
      def: rowApp.exForm ? row.def : gen.def,
      spd: rowApp.exForm ? row.spd : gen.spd,
      skill1Name: rowApp.exForm ? row.skill1Name : gen.skill1Name,
      skill1Power: rowApp.exForm ? row.skill1Power : gen.skill1Power,
      skill1Desc: rowApp.exForm ? row.skill1Desc : gen.skill1Desc,
      skill1Element: gen.skill1Element,
      skill2Name: rowApp.exForm ? row.skill2Name : gen.skill2Name,
      skill2Power: rowApp.exForm ? row.skill2Power : gen.skill2Power,
      skill2Desc: rowApp.exForm ? row.skill2Desc : gen.skill2Desc,
      skill2Element: gen.skill2Element,
      abilityName: awakenKeep ? "覚醒" : gen.abilityName,
      abilityDesc: awakenKeep || rowApp.exForm ? row.abilityDesc : gen.abilityDesc,
      subElementId: gen.subElementId,
      appearance: JSON.stringify({ ...gen.appearance, ...exKeep }),
      scene: JSON.stringify(gen.scene),
      aiDesigned: 1,
      ...(canonical.artBlobKey ? { artBlobKey: canonical.artBlobKey } : {}),
    })
    .where(eq(schema.cards.id, row.id))
    .returning();
  return updated[0] ?? row;
}

// AI intent reading for summons (free and unlimited for the
// player; it runs on the game's own inference channel). Given
// what the player typed, the AI separates the two intents the
// game cares about: "character" — they want a specific
// character from a work (an SP fixed card), including when the
// name is misspelled, written in another script, given as a
// nickname, or described in words — and "original" — they
// want a brand-new original character created from that name.
// The verdict is only ever a hint: generateCard honours a
// "character" verdict solely when the name resolves to a real
// fixed card, so the AI can never mint the wrong card.
const summonIntentSchema = z.object({
  kind: z.enum(["character", "original", "unclear"]),
  name: z.string().nullable(),
});

async function readSummonIntent(
  ctx: Ctx,
  input: string,
): Promise<{ kind: "character" | "original" | "unclear"; name: string | null } | null> {
  try {
    const r = await ctx.inference.complete(
      `カードゲーム「ネームドットアリーナ」の召喚で、プレイヤーが「${input}」と入力しました。この入力の意図を正確に判定してください。\n` +
        `・既存の作品（アニメ、漫画、ゲーム、映画、小説、配信者など）に登場する実在のキャラクターを召喚したいと考えられる場合は kind を "character" とし、そのキャラクターの最も標準的な日本語名（フルネームが分かればフルネーム）を name に入れてください。誤字・脱字、ひらがな/カタカナ/漢字の表記ゆれ、略称、あだ名、そのキャラクターを説明する文章（例：「呪術廻戦の最強の先生」「キングとゲームする約束をしていたヒーロー」）の場合も、指しているキャラクターが確実に分かるなら "character" としてください。\n` +
        `・実在のキャラクターではなく、プレイヤーが考えたオリジナルの名前・造語・食べ物や動物などの一般名詞で、その名前から新しいオリジナルキャラクターを作るべき場合は kind を "original" とし、name は null にしてください。\n` +
        `・実在のキャラクターかオリジナルか判断がつかない場合、または指しているキャラクターが特定できない場合は、無理に決めず kind を "unclear"、name は null にしてください。`,
      { schema: summonIntentSchema, timeout_secs: 20 },
    );
    const name = r.name?.trim() ? r.name.trim().slice(0, 48) : null;
    return { kind: r.kind, name: r.kind === "character" ? name : null };
  } catch {
    return null;
  }
}

// A fixed character summoned before its fixed definition
// existed (or before a rebalance) is upgraded in place to the
// current fixed card, keeping its serial, certificate and
// battle record. Non-fixed rows are returned untouched.
async function upgradeToFixed(ctx: Ctx, row: CardRow): Promise<CardRow> {
  const db = ctx.db<typeof schema>();
  const gen = fixedForRow(row);
  if (!gen.appearance.species) return row;
  let app: GeneratedCard["appearance"];
  try {
    app = JSON.parse(row.appearance) as GeneratedCard["appearance"];
  } catch {
    return row;
  }
  // nda-ceruledge-art-v2: speciesが同じ (ceruledge) でも
  // 旧絵blobを持つ所持行は更新対象にし、artBlobKeyを
  // 消して新絵 (FULL_CARD_ART) に切り替える。
  const ceruledgeOldArt =
    gen.appearance.species === "ceruledge" && !!row.artBlobKey;
  // nda-satoshi-art-v2: 旧絵blobを持つ所持サトシも新絵へ。
  const satoshiOldArt =
    gen.appearance.species === "satoshi" && !!row.artBlobKey;
  const groudonOldArt =
    gen.appearance.species === "groudon" && !!row.artBlobKey; // nda-groudon-omega-v1
  const kyogreMalamarOldArt =
    (gen.appearance.species === "kyogre" || gen.appearance.species === "malamar" || gen.appearance.species === "metagross") && !!row.artBlobKey; // nda-kyogre-alpha-v1
  const jirachiOldArt =
    gen.appearance.species === "jirachi" && !!row.artBlobKey; // nda-jirachi-fixed-v1
  const regielekiOldArt =
    gen.appearance.species === "regieleki" && !!row.artBlobKey; // nda-regieleki-fixed-v1
  const fixed0354OldArt =
    (gen.appearance.species === "dragapult" ||
      gen.appearance.species === "regidrago" ||
      gen.appearance.species === "metagroudon") && !!row.artBlobKey; // nda-fixed-names-0354-v1
  const hagoromoFloetteOldArt =
    (gen.appearance.species === "hagoromo" || gen.appearance.species === "floette") && !!row.artBlobKey; // nda-hagoromo-photo-v1
  // ダイケンキ訂正 (2026-12-19): speciesが同じ (hsamurott)
  // でも旧ヒスイ絵blobが残ると通常形態の新絵を隠す。
  // 所持済み旧ヒスイ行は名前・属性・絵すべて通常へ更新。
  const daikenkiOldArt =
    gen.appearance.species === "hsamurott" && !!row.artBlobKey; // nda-daikenki-normal-v2
  const mikeyOldArt =
    gen.appearance.species === "mikey" && !!row.artBlobKey; // nda-mikey-v1 旧絵blobを消して新絵へ
  const genosSaitamaOldArt =
    (gen.appearance.species === "genos" || gen.appearance.species === "saitama") && !!row.artBlobKey; // nda-genos-v2 nda-saitama-art-v2 旧絵blobを消して新絵へ
  const gojoOldArt =
    gen.appearance.species === "jjkgojo" && !!row.artBlobKey; // nda-gojo-v2 旧絵blobを消して新絵へ
  const tojiOldArt =
    gen.appearance.species === "jjktoji" && !!row.artBlobKey; // nda-toji-v2 旧絵blobを消して新絵へ
  const stale =
    ceruledgeOldArt || satoshiOldArt || groudonOldArt || kyogreMalamarOldArt || jirachiOldArt || regielekiOldArt || fixed0354OldArt || hagoromoFloetteOldArt || daikenkiOldArt || mikeyOldArt || genosSaitamaOldArt || gojoOldArt || tojiOldArt ||
    row.name !== gen.name ||
    app.species !== gen.appearance.species ||
    row.skill1Desc !== gen.skill1Desc ||
    row.skill1Name !== gen.skill1Name ||
    row.skill1Power !== gen.skill1Power ||
    row.skill2Name !== gen.skill2Name ||
    row.skill2Power !== gen.skill2Power ||
    row.abilityName !== gen.abilityName ||
    row.abilityDesc !== gen.abilityDesc ||
    row.classId !== gen.classId ||
    row.intel !== gen.intel ||
    row.def !== gen.def ||
    row.epithet !== gen.epithet ||
    row.rarity !== strengthRarity(gen) ||
    row.elementId !== gen.elementId ||
    row.subElementId !== gen.subElementId ||
    row.skill1Element !== gen.skill1Element ||
    row.skill2Element !== gen.skill2Element ||
    row.hp !== gen.hp ||
    row.atk !== gen.atk ||
    row.spd !== gen.spd;
  if (!stale) return row;
  const updated = await db
    .update(schema.cards)
    .set({
      name: gen.name,
      epithet: gen.epithet,
      classId: gen.classId,
      elementId: gen.elementId,
      rarity: strengthRarity(gen),
      hp: gen.hp,
      atk: gen.atk,
      intel: gen.intel,
      def: gen.def,
      spd: gen.spd,
      skill1Name: gen.skill1Name,
      skill1Power: gen.skill1Power,
      skill1Desc: gen.skill1Desc,
      skill1Element: gen.skill1Element,
      skill2Name: gen.skill2Name,
      skill2Power: gen.skill2Power,
      skill2Desc: gen.skill2Desc,
      skill2Element: gen.skill2Element,
      abilityName: gen.abilityName,
      abilityDesc: gen.abilityDesc,
      subElementId: gen.subElementId,
      appearance: JSON.stringify(gen.appearance),
      scene: JSON.stringify(gen.scene),
      // Species changed (old definition row): drop the old
      // art blob key so the old picture URL cannot shadow
      // the current bundled art (デク 2026-12-18).
      ...(app.species !== gen.appearance.species || ceruledgeOldArt || satoshiOldArt || groudonOldArt || jirachiOldArt || regielekiOldArt || fixed0354OldArt || kyogreMalamarOldArt || hagoromoFloetteOldArt || daikenkiOldArt || mikeyOldArt || genosSaitamaOldArt || gojoOldArt || tojiOldArt
        ? { artBlobKey: null }
        : {}),
    })
    .where(eq(schema.cards.id, row.id))
    .returning();
  return updated[0] ?? row;
}

// Generates the card's full-scene illustration and stores it
// under the card, returning the updated row. Fixed characters
// carry built-in art and rows that already have art are
// returned untouched, so the same name always shows the same
// picture. The client reveal waits for this to complete
// (ensureIllustration in client/src/real-art.ts) — the card
// is output only once the real picture exists and has
// loaded, never with a placeholder or procedural scene
// (player rule 2026-12-15).
//
// Inside Muse the picture is AI-generated on the game's own
// channel. On the standalone server (GitHub Pages build with
// a free server connected) there is no Muse channel, so the
// same prompt goes to the free Pollinations image service
// and the finished bytes are stored as a blob — a real
// generated illustration there too, waited out through its
// anonymous rate limit (about one new image per 45 seconds
// per IP) instead of ever faking one.

// ---- オリジナルイラスト箱 ----
// Before any new picture is generated for an original card,
// the box is checked first (player request 2026-12-16): the
// best-matching unused pre-made illustration is claimed for
// this card name and copied into blob storage as the card's
// picture. The claim row (art_box_claims) is what keeps the
// same name on the same illustration forever and keeps a
// used illustration out of the box for every other name —
// it survives card deletion and data reset. Only when no
// unused illustration matches well enough (or its file cannot
// be read, e.g. a standalone server without the art files)
// does the caller fall through to the usual generation, so
// generation limits are spent only where the box cannot help.
const ART_BOX_KEY_PREFIX = "art-box/";

async function attachBoxArt(
  ctx: Ctx,
  row: CardRow,
  boxId: string,
): Promise<CardRow | null> {
  let bytes: Buffer;
  let contentType: string;
  try {
    const art = await ctx.executePrivileged(privileged.readBundledArt, {
      spaceDir: ctx.spaceDir,
      fileName: artBoxFile(boxId),
    });
    bytes = Buffer.from(art.dataBase64, "base64");
    contentType = art.contentType;
  } catch {
    return null;
  }
  const key = `${ART_BOX_KEY_PREFIX}${boxId}.webp`;
  await ctx.blobs.put(key, bytes, { contentType });
  const db = ctx.db<typeof schema>();
  // Never overwrite a picture another concurrent call just
  // attached (same name must keep the same illustration).
  const updated = await db
    .update(schema.cards)
    .set({ artBlobKey: key })
    .where(and(eq(schema.cards.id, row.id), isNull(schema.cards.artBlobKey)))
    .returning();
  if (updated[0]) return updated[0];
  const current = await db
    .select()
    .from(schema.cards)
    .where(eq(schema.cards.id, row.id))
    .limit(1);
  return current[0] ?? { ...row, artBlobKey: key };
}

async function claimBoxArt(ctx: Ctx, row: CardRow, relaxed = false): Promise<CardRow | null> {
  if (row.classId === "item") return null;
  // nda-orica-custom-art-v1: カスタム指示がある初回オリカは箱絵で上書きしない。
  // nda-orica-art-reliable-v1: relaxed（全生成枯渇後の最終手段）だけは
  // 進めなくなるより実絵で出す方を優先し、カスタムでも箱絵を使う。
  if (!relaxed) { try { if ((JSON.parse(row.appearance) as { customArtInstruction?: string }).customArtInstruction) return null; } catch { /* ignore */ } }
  const db = ctx.db<typeof schema>();
  // Same name, same illustration: a name that already took a
  // picture out of the box re-attaches to that very picture
  // (after deletion / data reset), never a second one.
  const prior = await db
    .select()
    .from(schema.artBoxClaims)
    .where(eq(schema.artBoxClaims.cardName, row.name))
    .limit(1);
  if (prior[0]) return attachBoxArt(ctx, row, prior[0].boxId);

  const appearance = JSON.parse(row.appearance) as GeneratedCard["appearance"];
  for (let attempt = 0; attempt < 3; attempt++) {
    const claims = await db.select().from(schema.artBoxClaims);
    const used = new Set(claims.map((c) => c.boxId));
    const entry = (relaxed ? pickArtBoxEntryRelaxed : pickArtBoxEntry)(
      {
        name: row.name,
        epithet: row.epithet,
        classId: row.classId,
        elementId: row.elementId,
        subElementId: row.subElementId,
        skill1Element: row.skill1Element,
        skill2Element: row.skill2Element,
        form: appearance.form ?? "humanoid",
        primaryColor: appearance.primary,
      },
      used,
    );
    if (!entry) return null;
    // Read the picture bytes before claiming: if the file is
    // unavailable the illustration stays in the box and the
    // summon falls through to generation instead of burning
    // a claim on a picture that cannot be shown.
    try {
      await ctx.executePrivileged(privileged.readBundledArt, {
        spaceDir: ctx.spaceDir,
        fileName: artBoxFile(entry.id),
      });
    } catch {
      return null;
    }
    try {
      await db.insert(schema.artBoxClaims).values({
        boxId: entry.id,
        cardName: row.name,
      });
    } catch {
      // A racing summon claimed this illustration (or this
      // name) first: re-read the box and pick again.
      continue;
    }
    return attachBoxArt(ctx, row, entry.id);
  }
  return null;
}

// Generation stages after the art box (which always runs
// first). The first free generator (Pollinations) is called
// from each player's own device wherever possible, so its
// per-IP anonymous limit is spread across players instead
// of concentrating on the standalone server's single IP —
// no IP rotation or multi-account tricks, just the normal
// client-side call. So the server stages are:
//   "primary":    Muse generation (inside Muse). On the
//                 standalone server this answers
//                 clientGenerate=true and the device calls
//                 Pollinations itself, storing the finished
//                 dot art back through saveCardArt.
//   "cloudflare": second generator, Cloudflare Workers AI
//                 FLUX with server-side env credentials.
//   "last":       AI Horde, then Pollinations from the
//                 server as a final fallback for devices
//                 that could not reach the free service.
// If every stage is exhausted the card stays art-less and
// the client waits / retries — never a placeholder.
type ArtStage = "primary" | "cloudflare" | "last" | "box"; // nda-orica-art-reliable-v1

async function generateAndStoreArt(
  ctx: Ctx,
  row: CardRow,
  stage: ArtStage,
  variant = 0, // nda-orica-art-reliable-v1 再試行ごとにseed/文面を変える
): Promise<{ row: CardRow; clientGenerate: boolean }> {
  if (row.artBlobKey) return { row, clientGenerate: false };
  const fixed = generateFromName(row.name);
  if (row.classId !== "item" && fixed.appearance.species) {
    return { row, clientGenerate: false };
  }
  const db = ctx.db<typeof schema>();
  const appearance = JSON.parse(row.appearance) as GeneratedCard["appearance"];
  const prompt =
    row.classId === "item"
      ? [
          "16-bit retro JRPG pixel art, visible square pixels, limited color palette, dithering shading, crisp dot art like a classic monster-collecting RPG illustration, not photorealistic, not a photograph, not painterly, not 3D render.",
          `The subject is a magical item called "${row.name}" (${row.epithet}), shown large and glowing in the center of a rich fantasy place that fits the item.`,
          "Read the meaning of that Japanese name and let the scene express it: a place as its landscape, a concept as a symbolic scene, an event as the moment it happens, a phenomenon as it occurring, magic as its spell effect, an item as the object. Exactly one subject, appearing once only.", // nda-sp-broad-v1
          "One single full-bleed vertical scene filling the whole picture edge to edge, fully opaque, vibrant colors, no text, no letters, no numbers, no logos, no watermark, no border, no frame, no empty margins.",
        ].join(" ")
      : artPromptForCard({
          name: row.name,
          epithet: row.epithet,
          elementId: row.elementId,
          appearance,
        });
  // nda-orica-art-reliable-v1: variant1は構図変更、variant2+は名前を
  // 伏せた安全文面を後置して、弾かれる系の失敗を繰り返さない。
  const variantPrompt = variant >= 2
    ? `${prompt.replace(new RegExp(row.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), "the character")} One single original character, family-friendly, fully clothed, wholesome fantasy illustration.`
    : variant === 1
      ? `${prompt} Different dynamic pose and camera angle from a plain standing portrait, still one single character with the whole head and face visible.`
      : prompt;
  let blobKey: string | null = null;
  if (stage === "primary") {
    try {
      const media = await ctx.tool.generate_media(variantPrompt, { orientation: "portrait" });
      blobKey = media.blobKey;
    } catch (e) {
      const message = e instanceof Error ? e.message : "";
      if (message.includes("only available inside Muse")) {
        // Standalone server: the device calls the first free
        // generator itself (per-player IP), then stores the
        // finished picture back through saveCardArt.
        return { row, clientGenerate: true };
      }
      // Transient Muse generation failure: the client
      // retries the real generation.
      return { row, clientGenerate: false };
    }
  } else if (stage === "cloudflare") {
    blobKey = await generateArtViaCloudflare(ctx, row, variantPrompt);
  } else {
    // "last": walk the registry after Cloudflare in
    // priority order (AI Horde -> Hugging Face -> server
    // Pollinations). Device-side AI Horde already ran
    // before this stage; a second Horde attempt here uses
    // the server's optional API key priority.
    for (const generator of ART_GENERATOR_CHAIN.slice(1)) {
      blobKey = await generator.run(ctx, row, variantPrompt, variant); // nda-orica-art-reliable-v1
      if (blobKey) break;
    }
  }
  if (!blobKey) return { row, clientGenerate: false };
  // A concurrent call may have attached the box / canonical
  // picture while this generation ran; that first picture
  // stands and this duplicate is discarded.
  const updated = await db
    .update(schema.cards)
    .set({ artBlobKey: blobKey })
    .where(and(eq(schema.cards.id, row.id), isNull(schema.cards.artBlobKey)))
    .returning();
  if (updated[0]) return { row: updated[0], clientGenerate: false };
  const current = await db
    .select()
    .from(schema.cards)
    .where(eq(schema.cards.id, row.id))
    .limit(1);
  return { row: current[0] ?? row, clientGenerate: false };
}

// Standalone-server illustration generation through the free
// Pollinations image service (no key). Waits out its
// anonymous rate limit via Retry-After and stores the
// finished JPEG bytes as a blob, so the card owns its
// picture. Returns null only after repeated failures; the
// client then retries rather than showing a fake.
async function generateArtViaFreeService(
  ctx: Ctx,
  row: CardRow,
  prompt: string,
  variant = 0,
): Promise<string | null> {
  let seed = 0x811c9dc5;
  for (let i = 0; i < row.name.length; i++) {
    seed ^= row.name.charCodeAt(i);
    seed = Math.imul(seed, 0x01000193);
  }
  const url =
    `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}` +
    `?width=640&height=896&seed=${((seed >>> 0) % 1_000_000) + variant * 7919}&nologo=true`; // nda-orica-art-reliable-v1
  // Server-side Pollinations is only the final fallback
  // (the device normally calls it directly), so keep the
  // attempts short instead of sitting out its rate limit
  // on the server's single IP.
  const maxAttempts = 2; // nda-orica-art-reliable-v1 最終段の待ちをクライアント打ち切り内に
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(25_000) }); // nda-orica-art-reliable-v1
      if (res.status === 429 || res.status === 402) {
        const retryAfter = Number(res.headers.get("retry-after"));
        const waitMs =
          Number.isFinite(retryAfter) && retryAfter > 0
            ? Math.min(15, Math.ceil(retryAfter) + 2) * 1000
            : 10_000; // nda-orica-art-reliable-v1 47秒待ちで成功しかけを捨てない
        if (attempt < maxAttempts - 1) await new Promise((r) => setTimeout(r, waitMs));
        continue;
      }
      if (!res.ok) throw new Error(`image service ${res.status}`);
      const bytes = new Uint8Array(await res.arrayBuffer());
      const contentType = res.headers.get("content-type") ?? "";
      if (!contentType.startsWith("image/") || bytes.length < 8_000) {
        throw new Error("image service returned no picture");
      }
      const key = `generated-art/${row.id}-${(seed >>> 0).toString(36)}.jpg`;
      await ctx.blobs.put(key, bytes, { contentType: "image/jpeg" });
      return key;
    } catch {
      if (attempt < maxAttempts - 1) await new Promise((r) => setTimeout(r, 3_000));
    }
  }
  return null;
}

// ---- Second / third free generators (standalone server) ----
// Priority after the art box and Pollinations:
//   2nd: Cloudflare Workers AI FLUX.1 Schnell — free tier is
//        roughly 170 images/day. Credentials come ONLY from
//        server-side environment variables
//        (CF_ACCOUNT_ID + CF_API_TOKEN, or the
//        CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN
//        spellings); they are never committed to GitHub and
//        never sent to the client. Unset = skipped silently.
//   3rd: AI Horde — community GPUs, anonymous key by
//        default (AI_HORDE_API_KEY env var raises priority).
// Both return non-pixel-art pictures like Pollinations, so
// they are stored under generated-art/*.jpg keys and the
// client finishes them into dot art (artNeedsDot).
interface GeneratorEnv {
  cfAccountId: string;
  cfApiToken: string;
  aiHordeApiKey: string;
  hfApiToken: string;
}

async function readGeneratorEnv(ctx: Ctx): Promise<GeneratorEnv> {
  try {
    return await ctx.executePrivileged(privileged.readGeneratorEnv, {});
  } catch {
    return { cfAccountId: "", cfApiToken: "", aiHordeApiKey: "", hfApiToken: "" };
  }
}

async function storeGeneratedBytes(
  ctx: Ctx,
  row: CardRow,
  suffix: string,
  bytes: Uint8Array,
): Promise<string | null> {
  // Quality floor for every fallback route: a real,
  // full-size picture or nothing. Tiny/error payloads and
  // non-image bytes are rejected and the chain moves on —
  // a below-standard picture is never adopted, and no
  // placeholder is ever shown instead.
  if (bytes.length < 20_000) return null;
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8;
  const isPng =
    bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  const isWebp =
    bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46;
  if (!isJpeg && !isPng && !isWebp) return null;
  const key = `generated-art/${row.id}-${suffix}.jpg`;
  await ctx.blobs.put(key, bytes, { contentType: "image/jpeg" });
  return key;
}

async function generateArtViaCloudflare(
  ctx: Ctx,
  row: CardRow,
  prompt: string,
): Promise<string | null> {
  const env = await readGeneratorEnv(ctx);
  const accountId = env.cfAccountId;
  const apiToken = env.cfApiToken;
  // Cloudflare Workers deployment (github/cloudflare): the
  // Worker has a Workers AI binding, so no account id / API
  // token exist at all — readGeneratorEnv answers the marker
  // below and the picture is generated through the host's
  // media channel, which the Worker implements with the AI
  // binding and stores under a generated-art/*.jpg key (so
  // the client dot-finishes it like every free-service
  // picture). Inside Muse and on the standalone server the
  // marker never appears and nothing changes.
  if (accountId === "workers-ai-binding") {
    try {
      const media = await ctx.tool.generate_media(prompt, {
        orientation: "portrait",
      });
      return media.blobKey;
    } catch {
      return null;
    }
  }
  if (!accountId || !apiToken) return null;
  // FLUX.2 klein first: it takes width/height, so the card
  // art is a real 5:7 portrait like the Muse generation
  // (flux-1-schnell always answers square and the card
  // crops it). The FLUX.2 models take multipart form data
  // even for a prompt-only call. Schnell (8 steps) is the
  // fallback when klein fails for any reason.
  const runModel = async (
    model: string,
    init: { headers: Record<string, string>; body: FormData | string },
  ): Promise<string | null> => {
    try {
      const res = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/run/${model}`,
        { method: "POST", ...init },
      );
      if (!res.ok) return null;
      const contentType = res.headers.get("content-type") ?? "";
      if (contentType.startsWith("image/")) {
        return storeGeneratedBytes(ctx, row, "cf", new Uint8Array(await res.arrayBuffer()));
      }
      // JSON envelope variant: { result: { image: "<base64>" } }
      const data = (await res.json().catch(() => null)) as
        | { result?: { image?: string } }
        | null;
      const b64 = data?.result?.image;
      if (!b64) return null;
      return storeGeneratedBytes(
        ctx, row, "cf",
        Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)),
      );
    } catch {
      return null;
    }
  };
  const form = new FormData();
  form.set("prompt", prompt.slice(0, 2048));
  form.set("width", "768");
  form.set("height", "1075");
  const klein = await runModel("@cf/black-forest-labs/flux-2-klein-4b", {
    headers: { authorization: `Bearer ${apiToken}` },
    body: form,
  });
  if (klein) return klein;
  return runModel("@cf/black-forest-labs/flux-1-schnell", {
    headers: {
      authorization: `Bearer ${apiToken}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({ prompt: prompt.slice(0, 2048), steps: 8 }),
  });
}

async function generateArtViaAiHorde(
  ctx: Ctx,
  row: CardRow,
  prompt: string,
): Promise<string | null> {
  const env = await readGeneratorEnv(ctx);
  const apiKey = env.aiHordeApiKey || "0000000000";
  try {
    const submit = await fetch("https://aihorde.net/api/v2/generate/async", {
      method: "POST",
      headers: {
        apikey: apiKey,
        "content-type": "application/json",
        "client-agent": "name-dot-arena:1.0:unknown",
      },
      body: JSON.stringify({
        prompt: prompt.slice(0, 1024),
        params: { width: 640, height: 896, steps: 20, cfg_scale: 7, n: 1 },
        nsfw: false,
        censor_nsfw: true,
        r2: true,
      }),
    });
    if (!submit.ok) return null;
    const { id } = (await submit.json().catch(() => ({}))) as { id?: string };
    if (!id) return null;
    // Anonymous Horde jobs can queue for a while; cap the
    // wait so a summon falls back to waiting/retry instead
    // of hanging forever. The picture is never faked.
    for (let poll = 0; poll < 12; poll++) { // nda-orica-art-reliable-v1 最大約60秒
      await new Promise((r) => setTimeout(r, 5_000));
      const statusRes = await fetch(
        `https://aihorde.net/api/v2/generate/status/${encodeURIComponent(id)}`,
        { headers: { apikey: apiKey, "client-agent": "name-dot-arena:1.0:unknown" } },
      );
      if (!statusRes.ok) continue;
      const status = (await statusRes.json().catch(() => null)) as {
        done?: boolean;
        faulted?: boolean;
        generations?: { img?: string; censored?: boolean }[];
      } | null;
      if (!status || status.faulted) return null;
      if (!status.done) continue;
      const img = status.generations?.find((g) => g.img && !g.censored)?.img;
      if (!img) return null;
      if (/^https?:\/\//.test(img)) {
        const imgRes = await fetch(img);
        if (!imgRes.ok) return null;
        return storeGeneratedBytes(ctx, row, "horde", new Uint8Array(await imgRes.arrayBuffer()));
      }
      return storeGeneratedBytes(
        ctx, row, "horde",
        Uint8Array.from(atob(img), (c) => c.charCodeAt(0)),
      );
    }
    return null;
  } catch {
    return null;
  }
}

// Emergency generator: Hugging Face Inference (free
// account token / monthly credits). Env-gated like
// Cloudflare; unset = skipped. Paid-only services that
// need a credit card (Replicate / fal / Together etc.) are
// deliberately not wired in.
async function generateArtViaHuggingFace(
  ctx: Ctx,
  row: CardRow,
  prompt: string,
): Promise<string | null> {
  const env = await readGeneratorEnv(ctx);
  if (!env.hfApiToken) return null;
  try {
    const res = await fetch(
      "https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell",
      {
        method: "POST",
        headers: {
          authorization: `Bearer ${env.hfApiToken}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({ inputs: prompt.slice(0, 2048) }),
      },
    );
    if (!res.ok) return null;
    const contentType = res.headers.get("content-type") ?? "";
    if (!contentType.startsWith("image/")) return null;
    return storeGeneratedBytes(ctx, row, "hf", new Uint8Array(await res.arrayBuffer()));
  } catch {
    return null;
  }
}

// Extensible fallback registry: add a generator by adding
// one entry here (and its env vars to readGeneratorEnv).
// Order is priority order. Every entry must return a real
// finished picture or null — no placeholders, no
// limit-evasion tricks (no IP rotation, no multi-account),
// and storeGeneratedBytes enforces the quality floor.
const ART_GENERATOR_CHAIN: {
  id: string;
  run: (ctx: Ctx, row: CardRow, prompt: string, variant?: number) => Promise<string | null>;
}[] = [
  { id: "cloudflare-flux", run: generateArtViaCloudflare },
  { id: "ai-horde", run: generateArtViaAiHorde },
  { id: "huggingface-flux", run: generateArtViaHuggingFace },
  // Final fallback only: the first free service from the
  // server, for devices that could not reach it directly.
  { id: "pollinations-server", run: generateArtViaFreeService },
];


// nda-admin-password-v1 (2026-12-19): internal data
// aggregation and full data deletion are the owner's
// operations only. The password itself is never stored;
// only its SHA-256 hash is compared, on the server too,
// so calling the action directly cannot bypass the UI.
const ADMIN_PASSWORD_SHA256 = "a4910fc3288daa3420b49252180b02134a08e2380e840c0850e6cd8f93288c80";
async function requireAdminPassword(password: string | undefined): Promise<void> {
  if (!password) throw new Error("パスワードが必要です");
  const digest = await sha256Hex(new TextEncoder().encode(password));
  if (digest !== ADMIN_PASSWORD_SHA256) throw new Error("パスワードが違います");
}

const resetResponse = z.object({ ok: z.literal(true) });

const dataStatsResponse = z.object({
  fixedCards: z.object({
    total: z.number(),
    canonicalRegistered: z.number(),
    namesArrays: z.number(),
    defsTables: z.number(),
    defsCards: z.number(),
    directNames: z.number(),
    yushaVariants: z.number(),
  }),
  aliases: z.object({
    total: z.number(),
    distinctStrings: z.number(),
    fromNamesArrays: z.number(),
    fromDefsTables: z.number(),
    extraRegistrations: z.number(),
    totalRegisteredNames: z.number(),
  }),
  items: z.object({
    total: z.number(),
    catalog: z.number(),
    megaStones: z.number(),
    otherFixed: z.number(),
  }),
  forms: z.object({
    total: z.number(),
    mega: z.number(),
    fusion: z.number(),
    orgo: z.number(),
    gonSan: z.number(),
    superSaiyan: z.number(),
    megaZygarde: z.number(),
    zygardePerfect: z.number(),
  }),
  patterns: z.object({
    total: z.number(),
    tables: z.array(
      z.object({ name: z.string(), count: z.number(), subset: z.boolean() }),
    ),
    combinations: z.object({
      enemyNames: z.number(),
      appearance: z.number(),
      artScenes: z.number(),
    }),
  }),
  grandTotal: z.number(),
  // Automatic data check summary (scripts/check-data.mjs):
  // duplicates, missing art, registration gaps, description
  // gaps and rule violations across the fixed-card catalog.
  check: z.object({
    generatedAt: z.string(),
    totals: z.object({
      canonicalCards: z.number(),
      namesArrays: z.number(),
      defsTables: z.number(),
      defsCards: z.number(),
      aliasClaims: z.number(),
      aliasRegistered: z.number(),
      collisionKeys: z.number(),
      species: z.number(),
      artKeys: z.number(),
      serverCardFiles: z.number(),
      clientArtFiles: z.number(),
      pendingArtCards: z.number(),
    }),
    severityTotals: z.object({
      error: z.number(),
      warn: z.number(),
      info: z.number(),
    }),
    categories: z.array(
      z.object({
        id: z.string(),
        severity: z.string(),
        label: z.string(),
        count: z.number(),
        examples: z.array(z.string()),
      }),
    ),
    pendingArtNames: z.array(z.string()),
  }),
});

// カードポイント (ジュエル): summoning a new card pays ジュエル by rarity.
// Stored in the profile wallet column (formerly coins).
const CP_BY_RARITY: Record<string, number> = {
  normal: 10, rare: 20, sr: 40, ultra: 80, legend: 150, lr: 500,
};
async function awardCpAmount(ctx: Ctx, cp: number): Promise<number> {
  const db = ctx.db<typeof schema>();
  const prof = await db.select().from(schema.profile).limit(1);
  if (prof[0]) {
    await db.update(schema.profile).set({ coins: sql`${schema.profile.coins} + ${cp}` }).where(eq(schema.profile.id, 1));
  } else {
    await db.insert(schema.profile).values({ id: 1, coins: cp });
  }
  return cp;
}

async function awardCp(ctx: Ctx, rarity: string): Promise<number> {
  const cp = CP_BY_RARITY[rarity] ?? 10;
  const db = ctx.db<typeof schema>();
  const prof = await db.select().from(schema.profile).limit(1);
  if (prof[0]) {
    await db.update(schema.profile).set({ coins: sql`${schema.profile.coins} + ${cp}` }).where(eq(schema.profile.id, 1));
  } else {
    await db.insert(schema.profile).values({ id: 1, coins: cp });
  }
  return cp;
}

// プレイヤー経験値 (nda-player-level-v1): レベルアップで
// ジュエル・ガチャチケットをその場で付与し、称号はレベルで解放。
async function awardPlayerExp(ctx: Ctx, gained: number): Promise<ExpAward> {
  const prof = await ensureProfile(ctx);
  const award = expAward(prof.playerExp ?? 0, gained);
  const db = ctx.db<typeof schema>();
  const s = settleEnergy(prof);
  await db.update(schema.profile).set({
    playerExp: (prof.playerExp ?? 0) + award.expGained,
    coins: prof.coins + award.cpGained,
    summonEnergy: s.energy + award.ticketsGained,
    summonEnergyAt: s.anchor,
  }).where(eq(schema.profile.id, prof.id));
  return award;
}
const expAwardSchema = z.object({
  expGained: z.number(), levelBefore: z.number(), levelAfter: z.number(),
  cpGained: z.number(), ticketsGained: z.number(),
  newTitleIds: z.array(z.string()),
});

// ---- Player identity & ランクマッチ ladder ----
// Every player gets one unique, permanent user ID
// (NDA-XXXX-XXXX), assigned on first sight of the profile
// and stored on the profile row; it is never reassigned,
// not even by resetAllData. The unique index on user_id is
// the guarantee against collisions — generation retries
// until the insert/update lands.
function newUserId(): string {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(8);
  globalThis.crypto.getRandomValues(bytes);
  const chars = [...bytes].map((b) => alphabet[b % alphabet.length]).join("");
  return `NDA-${chars.slice(0, 4)}-${chars.slice(4)}`;
}

type ProfileRow = typeof schema.profile.$inferSelect;

async function ensureProfile(ctx: Ctx): Promise<ProfileRow> {
  const db = ctx.db<typeof schema>();
  for (let attempt = 0; attempt < 20; attempt++) {
    const rows = await db.select().from(schema.profile).limit(1);
    const row = rows[0];
    if (row?.userId) return row;
    try {
      if (row) {
        const updated = await db
          .update(schema.profile)
          .set({ userId: newUserId() })
          .where(eq(schema.profile.id, row.id))
          .returning();
        if (updated[0]?.userId) return updated[0];
      } else {
        const inserted = await db
          .insert(schema.profile)
          .values({ id: 1, coins: 0, userId: newUserId() })
          .returning();
        if (inserted[0]?.userId) return inserted[0];
      }
    } catch {
      // Unique collision on user_id (or a racing insert):
      // roll a fresh ID and try again.
    }
  }
  throw new Error("ユーザーIDの割り当てに失敗しました");
}

// Rank tiers by rating, lowest first. The sub-rank
// (III -> II -> I) tracks progress through the tier band.
const RANK_TIERS: { min: number; name: string }[] = [
  // nda-rank-rivals-v1: ライバルズ仕様。ビギナー(銅)級Vから開始、
  // 各級V→I、ランキング(順位)はマスター級から
  { min: 1000, name: "ビギナー級" },
  { min: 1200, name: "ルーキー級" },
  { min: 1400, name: "ブロンズ級" },
  { min: 1550, name: "シルバー級" },
  { min: 1700, name: "ゴールド級" },
  { min: 1850, name: "プラチナ級" },
  { min: 2000, name: "ダイヤモンド級" },
  { min: 2150, name: "マスター級" },
  { min: 2300, name: "グランドマスター級" },
];

function rankStanding(rate: number): { tier: string; subRank: string; position: number } {
  let idx = 0;
  for (let i = 0; i < RANK_TIERS.length; i++) {
    if (rate >= RANK_TIERS[i]!.min) idx = i;
  }
  const tier = RANK_TIERS[idx]!;
  const next = RANK_TIERS[idx + 1];
  let subRank = "V";
  if (next) {
    const progress = (rate - tier.min) / (next.min - tier.min);
    subRank = progress >= 4 / 5 ? "I" : progress >= 3 / 5 ? "II" : progress >= 2 / 5 ? "III" : progress >= 1 / 5 ? "IV" : "V";
  }
  // Ladder position: a smooth, strictly rate-driven curve
  // over the season field — every rating point moves the
  // position, wins climb and losses slip.
  const position = rate >= 2150 ? Math.max(1, Math.round(30000 * Math.exp(-(rate - 1000) / 450))) : 0; // ランキングはマスター級から
  return { tier: tier.name, subRank, position };
}

// ---- ガチャチケット (player request 2026-12-17) ----
// エナジー制は廃止。新しいカードのガチャはチケット1枚
// 消費（所持済みは無料）。毎日ログイン（JST日付が変わった
// 最初のアクセス）で100枚付与され、繰り越し可能。
// 既存カラムを流用: summonEnergy=チケット枚数、
// summonEnergyAt=最後に付与した日のJST 0時のms。
export const GACHA_TICKET_DAILY = 100;
// 旧あいことば互換のため残す（チケット100枚付与に使う）。
export const SUMMON_ENERGY_MAX = GACHA_TICKET_DAILY;
const PREMIUM_SEAL_PRICE = 5000;
const EFFECT_SLEEVE_PRICE = 3000; // nda-effect-sleeve-v1 / nda-sound-sleeve-v1 ハート/スター/サウンド各3000ジュエル
const POWER_FRUIT_PRICE = 1500;
const RESET_FRUIT_PRICE = 100;
const DEF_FRUIT_PRICE = 1500;
const SPD_FRUIT_PRICE = 1500;
const EIREI_DROP_PRICE = 10000; // nda-eirei-shizuku-v1 英霊のしずく
const STAT_BOOST_CAP = 10; // こうげき+ぼうぎょ+すばやさ合計
export const SUMMON_ENERGY_COST = 1;
const DAY_MS = 24 * 60 * 60 * 1000;
// JST 0時（UTC 15時）のms。ms % DAY_MS == 15h。
function jstDayStart(now = Date.now()): number {
  const rem = ((now - 15 * 60 * 60 * 1000) % DAY_MS + DAY_MS) % DAY_MS;
  return now - rem;
}
function settleEnergy(row: ProfileRow, now = Date.now()): { energy: number; anchor: number; nextAt: number | null } {
  const today = jstDayStart(now);
  const stored = Math.max(0, row.summonEnergy ?? 0);
  // anchorが今日のJST 0時でなければ今日分を付与。
  // 旧エナジー制のアンカー（任意時刻）も初回に付与される。
  if (row.summonEnergyAt === today) return { energy: stored, anchor: today, nextAt: today + DAY_MS };
  return { energy: stored + GACHA_TICKET_DAILY, anchor: today, nextAt: today + DAY_MS };
}

async function readEnergy(ctx: Ctx): Promise<{ energy: number; nextAt: number | null }> {
  const prof = await ensureProfile(ctx);
  const s = settleEnergy(prof);
  if (s.energy !== prof.summonEnergy || s.anchor !== prof.summonEnergyAt) {
    const db = ctx.db<typeof schema>();
    await db.update(schema.profile)
      .set({ summonEnergy: s.energy, summonEnergyAt: s.anchor })
      .where(eq(schema.profile.id, prof.id));
  }
  return { energy: s.energy, nextAt: s.nextAt };
}

// nda-tutorial-act-v1: チュートリアルでチケット不足でも詰まらないよう、
// 1端末1回だけ2枚付与する（モンスター＋SPカード分。繰り返し悪用不可）。
async function grantTutorialTickets(ctx: Ctx): Promise<void> {
  const { energy } = await readEnergy(ctx);
  if (energy >= SUMMON_ENERGY_COST) return;
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.questClaims)
    .where(eq(schema.questClaims.questKey, "tutorial-grant-v1")).limit(1);
  if (rows[0]) return;
  await db.insert(schema.questClaims).values({ questKey: "tutorial-grant-v1" }).onConflictDoNothing();
  const prof = await ensureProfile(ctx);
  const st = settleEnergy(prof);
  await db.update(schema.profile)
    .set({ summonEnergy: st.energy + 2, summonEnergyAt: st.anchor })
    .where(eq(schema.profile.id, prof.id));
}

async function requireEnergy(ctx: Ctx): Promise<void> {
  const { energy } = await readEnergy(ctx);
  if (energy >= SUMMON_ENERGY_COST) return;
  throw new Error("ガチャチケットが足りないよ。毎日ログインで100枚もらえるよ");
}

async function spendEnergy(ctx: Ctx): Promise<number> {
  const prof = await ensureProfile(ctx);
  const s = settleEnergy(prof);
  const energy = Math.max(0, s.energy - SUMMON_ENERGY_COST);
  const db = ctx.db<typeof schema>();
  await db.update(schema.profile)
    .set({ summonEnergy: energy, summonEnergyAt: s.anchor })
    .where(eq(schema.profile.id, prof.id));
  return energy;
}

// チケットは成功時のみ消費: 生成待ちキャンセルで1枚返却。
async function refundEnergy(ctx: Ctx): Promise<number> {
  const prof = await ensureProfile(ctx);
  const s = settleEnergy(prof);
  const energy = s.energy + SUMMON_ENERGY_COST;
  const db = ctx.db<typeof schema>();
  await db.update(schema.profile)
    .set({ summonEnergy: energy, summonEnergyAt: s.anchor })
    .where(eq(schema.profile.id, prof.id));
  return energy;
}

function profileView(row: ProfileRow, cardCount: number, likeTicketInbox = 0) {
  const standing = rankStanding(row.rankRate);
  return {
    coins: row.coins,
    cardCount,
    userId: row.userId ?? "",
    rankRate: row.rankRate,
    rankWins: row.rankWins,
    rankLosses: row.rankLosses,
    rankStreak: row.rankStreak,
    rankTier: standing.tier,
    rankSubRank: standing.subRank,
    rankPosition: standing.position,
    playerName: row.playerName,
    avatarId: row.avatarId,
    summonEnergy: settleEnergy(row).energy,
    summonEnergyMax: GACHA_TICKET_DAILY,
    summonEnergyCost: SUMMON_ENERGY_COST,
    summonEnergyNextAt: settleEnergy(row).nextAt,
    premiumSeals: row.premiumSeals,
    premiumSealPrice: PREMIUM_SEAL_PRICE,
    powerFruits: row.powerFruits ?? 0,
    powerFruitPrice: POWER_FRUIT_PRICE,
    resetFruits: row.resetFruits ?? 0,
    resetFruitPrice: RESET_FRUIT_PRICE,
    defFruits: row.defFruits ?? 0,
    defFruitPrice: DEF_FRUIT_PRICE,
    spdFruits: row.spdFruits ?? 0,
    spdFruitPrice: SPD_FRUIT_PRICE,
    eireiDrops: row.eireiDrops ?? 0,
    eireiDropPrice: EIREI_DROP_PRICE,
    rainbowCrystals: row.rainbowCrystals ?? 0, // nda-rainbow-crystal-v1
    heartSleeves: row.heartSleeves ?? 0,
    starSleeves: row.starSleeves ?? 0,
    soundSleeves: row.soundSleeves ?? 0,
    effectSleevePrice: EFFECT_SLEEVE_PRICE,
    playerLevel: levelProgress(row.playerExp ?? 0).level,
    playerExp: levelProgress(row.playerExp ?? 0).exp,
    expInLevel: levelProgress(row.playerExp ?? 0).expInLevel,
    expToNext: levelProgress(row.playerExp ?? 0).expToNext,
    titleId: titleById(row.titleId).id,
    titleName: titleById(row.titleId).name,
    // いいねチケット未受取数 (nda-mycolle-like-ticket-v1):
    // 画面上のチケット表示に数字で通知する。
    likeTicketInbox,
  };
}

const profileResponse = z.object({
  coins: z.number(),
  cardCount: z.number(),
  userId: z.string(),
  rankRate: z.number(),
  rankWins: z.number(),
  rankLosses: z.number(),
  rankStreak: z.number(),
  rankTier: z.string(),
  rankSubRank: z.string(),
  rankPosition: z.number(),
  playerName: z.string().nullable(),
  avatarId: z.string().nullable(),
  summonEnergy: z.number(),
  summonEnergyMax: z.number(),
  summonEnergyCost: z.number(),
  summonEnergyNextAt: z.number().nullable(),
  premiumSeals: z.number(),
  premiumSealPrice: z.number(),
  powerFruits: z.number(),
  powerFruitPrice: z.number(),
  resetFruits: z.number(),
  resetFruitPrice: z.number(),
  defFruits: z.number(),
  defFruitPrice: z.number(),
  spdFruits: z.number(),
  spdFruitPrice: z.number(),
  eireiDrops: z.number(),
  eireiDropPrice: z.number(),
  rainbowCrystals: z.number(), // nda-rainbow-crystal-v1
  heartSleeves: z.number(),
  starSleeves: z.number(),
  soundSleeves: z.number(),
  effectSleevePrice: z.number(),
  playerLevel: z.number(),
  playerExp: z.number(),
  expInLevel: z.number(),
  expToNext: z.number().nullable(),
  titleId: z.string(),
  titleName: z.string(),
  likeTicketInbox: z.number(),
});

async function scoreDeckMap(ctx: Ctx, weekKey: string): Promise<Map<string, string[]>> {
  const claimed = await claimedQuestKeys(ctx);
  const map = new Map<string, string[]>();
  for (const k of claimed) {
    if (!k.startsWith(`score-deck:${weekKey}:`)) continue;
    const rest = k.slice(`score-deck:${weekKey}:`.length);
    const parts = rest.split(":");
    if (parts.length < 3) continue;
    map.set(`${parts[0]}:${parts[1]}`, parts.slice(2).join(":").split("・").filter(Boolean));
  }
  return map;
}

// Weekly スコアアタック week (Monday-start, JST-naive ISO week key).
function scoreWeekKey(d: Date): string {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}


// ミッション進捗（nda-mission-v1）: 既存データ＋当日カウンタから算出。
async function missionProgress(ctx: Ctx): Promise<Record<string, number>> {
  const db = ctx.db<typeof schema>();
  const prof = await ensureProfile(ctx);
  const cardRows = await db.select().from(schema.cards);
  const deckRows = await db.select().from(schema.decks);
  const claimed = await claimedQuestKeys(ctx);
  const dayStart = jstDayStart();
  const countPrefix = (prefix: string) => [...claimed].filter((k) => k.startsWith(prefix)).length;
  return {
    login: 1,
    cardsToday: cardRows.filter((c) => c.createdAt && c.createdAt.getTime() >= dayStart).length,
    battlesToday: countPrefix(missionCountPrefix("battlesToday")),
    winsToday: countPrefix(missionCountPrefix("winsToday")),
    cards: cardRows.length,
    cardWins: cardRows.reduce((a, c) => a + (c.wins ?? 0), 0),
    rankWins: prof.rankWins,
    decks: deckRows.length,
    premium: cardRows.filter((c) => c.premium).length,
    scorePlays: countPrefix("mission-count:scorePlays:all:"),
    // nda-sorcerer-mission-v1: わざ使用回数は1バトル分を
    // mission-count:movesUsed:all:<stamp>:<n> の末尾nで合算。
    movesUsed: [...claimed].filter((k) => k.startsWith("mission-count:movesUsed:all:")).reduce((a, k) => a + (Number(k.split(":").pop()) || 0), 0),
    // nda-nemurin-mission-v1: チュートリアル完了は端末側welcomedを
    // listMissions/claimMissionで申告してtutorial-complete-v1に記録。
    // 既存プレイヤーは第1話報酬受取済み・デッキ＋勝利でも達成扱い。
    ...nameMissionProgress(cardRows.map((c) => ({ name: c.name, rarity: c.rarity, createdAtMs: c.createdAt?.getTime() ?? 0 })), dayStart), // nda-name-mission-v1
    tutorial: claimed.has("tutorial-complete-v1") || claimed.has(storyRewardKey(1)) || (deckRows.length >= 1 && cardRows.some((c) => (c.wins ?? 0) > 0)) ? 1 : 0,
  };
}
function missionView(def: (typeof MISSION_DEFS)[number], progress: Record<string, number>, claimed: Set<string>) {
  const value = Math.min(progress[def.metric] ?? 0, def.target);
  const done = (progress[def.metric] ?? 0) >= def.target;
  const isClaimed = claimed.has(missionClaimKey(def));
  return {
    id: def.id, kind: def.kind, title: def.title,
    value, target: def.target, rewardLabel: def.rewardLabel,
    // nda-mission-reward-icon-v1: 報酬を名前だけでなく小さな
    // アイコンでも確認できるよう種類・量・カード絵speciesを返す。
    rewardKind: def.rewardGachaSkin ? "gachaSkin" : def.rewardCardName || def.limitedCard ? "card" : def.tickets > 0 ? "tickets" : "cp", // nda-gacha-skin-ozora-v1
    rewardAmount: def.tickets > 0 ? def.tickets : def.cp,
    rewardCardName: def.rewardCardName ?? (def.limitedCard ? LIMITED_CARD.name : null),
    rewardCardSpecies: def.rewardCardSpecies ?? null,
    done, claimed: isClaimed, claimable: done && !isClaimed,
  };
}
const missionItemSchema = z.object({
  id: z.string(), kind: z.enum(["daily", "main"]), title: z.string(),
  value: z.number(), target: z.number(), rewardLabel: z.string(),
  rewardKind: z.string(), rewardAmount: z.number(),
  rewardCardName: z.string().nullable(), rewardCardSpecies: z.string().nullable(),
  done: z.boolean(), claimed: z.boolean(), claimable: z.boolean(),
}); // nda-mission-reward-icon-v1

// ---- フレンド (nda-friend-v1, 2026-12-18) ----
// バトル画面上部のフレンドアイコンから、フレンド確認・
// ID/QR検索で申請・毎日1回ギフト（ガチャチケ1枚+100ジュエル）。
const friendViewSchema = z.object({
  userId: z.string(),
  name: z.string(),
  avatarId: z.string().nullable(),
  giftSentToday: z.boolean(),
  level: z.number(),
  titleId: z.string(),
  titleName: z.string(),
});
function normalizeFriendId(raw: string): string {
  const t = raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  const body = t.startsWith("NDA") ? t.slice(3) : t;
  return body.length === 8 ? `NDA-${body.slice(0, 4)}-${body.slice(4)}` : raw.trim().toUpperCase();
}
async function registerFriendPlayer(ctx: Ctx) {
  const prof = await ensureProfile(ctx);
  const db = ctx.db<typeof schema>();
  const name = prof.playerName ?? "プレイヤー";
  const existing = await db.select().from(schema.friendPlayers)
    .where(eq(schema.friendPlayers.userId, prof.userId!)).limit(1);
  if (existing[0]) {
    await db.update(schema.friendPlayers)
      .set({ name, avatarId: prof.avatarId, level: levelFromExp(prof.playerExp ?? 0), titleId: titleById(prof.titleId).id, updatedAt: new Date() })
      .where(eq(schema.friendPlayers.userId, prof.userId!));
  } else {
    await db.insert(schema.friendPlayers)
      .values({ userId: prof.userId!, name, avatarId: prof.avatarId, level: levelFromExp(prof.playerExp ?? 0), titleId: titleById(prof.titleId).id });
  }
  return prof;
}
async function friendState(ctx: Ctx) {
  const prof = await registerFriendPlayer(ctx);
  const me = prof.userId!;
  const db = ctx.db<typeof schema>();
  // nda-friend-state-scope-v1: 全件取得をやめ自分の関係だけ引く。
  const mine = await db.select().from(schema.friendships)
    .where(or(eq(schema.friendships.fromId, me), eq(schema.friendships.toId, me)));
  const playerIds = [...new Set([me, ...mine.flatMap((r) => [r.fromId, r.toId])])];
  const players = await db.select().from(schema.friendPlayers)
    .where(inArray(schema.friendPlayers.userId, playerIds));
  const byId = new Map(players.map((p) => [p.userId, p]));
  const dayKey = String(jstDayStart());
  const gifts = await db.select().from(schema.friendGifts)
    .where(eq(schema.friendGifts.fromId, me));
  const sentToday = new Set(gifts.filter((g) => g.dayKey === dayKey).map((g) => g.toId));
  const inbox = await db.select().from(schema.friendGifts)
    .where(eq(schema.friendGifts.toId, me));
  const view = (id: string) => ({
    userId: id,
    name: byId.get(id)?.name ?? "プレイヤー",
    avatarId: byId.get(id)?.avatarId ?? null,
    giftSentToday: sentToday.has(id),
    level: byId.get(id)?.level ?? 1,
    titleId: titleById(byId.get(id)?.titleId).id,
    titleName: titleById(byId.get(id)?.titleId).name,
  });
  const other = (r: (typeof mine)[number]) => (r.fromId === me ? r.toId : r.fromId);
  return {
    myId: me,
    myName: prof.playerName ?? "プレイヤー",
    myAvatarId: prof.avatarId,
    friends: mine.filter((r) => r.status === "accepted").map((r) => view(other(r))),
    incoming: mine.filter((r) => r.status === "pending" && r.toId === me).map((r) => view(r.fromId)),
    outgoing: mine.filter((r) => r.status === "pending" && r.fromId === me).map((r) => view(r.toId)),
    giftInbox: inbox.filter((g) => !g.claimed).length,
  };
}
const friendStateSchema = z.object({
  myId: z.string(), myName: z.string(), myAvatarId: z.string().nullable(),
  friends: z.array(friendViewSchema),
  incoming: z.array(friendViewSchema),
  outgoing: z.array(friendViewSchema),
  giftInbox: z.number(),
});


// ---- マイコレ (nda-mycolle-v1, 2026-12-18) ----
// カード内タブ「マイコレ」: 好きなカードを3×30=90枚まで
// 並べるマイコレクションを最大20個。背景はデフォルト10種、
// バトル勝利報酬の宝箱から確率で新しい背景が手に入る。
// 左上のマイプロフィールから公開設定（非公開/フレンド/
// みんな）。「みんなのマイコレ」で公開・フレンドのものを
// 閲覧でき、いいね・コメント・保存ができる。
export const MYCOLLE_DEFAULT_BGS = [
  "castle", "library", "sakura", "aurora", "beach",
  "autumn", "sunset", "rainbow", "ruins", "sky",
] as const;
export const MYCOLLE_CHEST_BGS = [
  "deepsea", "volcano", "prism", "treasure", "moonforest", "space",
] as const;
export const MYCOLLE_BG_NAMES: Record<string, string> = {
  castle: "城下町", library: "王宮図書館", sakura: "桜庭園",
  aurora: "オーロラ雪山", beach: "南国の海", autumn: "紅葉の森",
  sunset: "夕焼け草原", rainbow: "虹の花畑", ruins: "古代遺跡",
  sky: "天空城", deepsea: "深海宮殿", volcano: "溶岩火山",
  prism: "虹プリズム", treasure: "宝物庫", moonforest: "月夜の森",
  space: "宇宙",
};
const MYCOLLE_MAX_COLLECTIONS = 20;
const MYCOLLE_MAX_CARDS = 90; // 3 × 30
const MYCOLLE_CHEST_CHANCE = 0.2;

const myColleVisibilitySchema = z.enum(["private", "friend", "public"]);
type MyColleVisibility = z.infer<typeof myColleVisibilitySchema>;

const myColleCardSchema = fighterSchema.extend({
  id: z.number(),
  premium: z.boolean().optional(),
});
const myColleViewSchema = z.object({
  id: z.number(),
  ownerId: z.string(),
  ownerName: z.string(),
  ownerAvatarId: z.string().nullable(),
  ownerLevel: z.number(),
  ownerTitleId: z.string(),
  ownerTitleName: z.string(),
  name: z.string(),
  bgId: z.string(),
  visibility: myColleVisibilitySchema,
  cards: z.array(myColleCardSchema),
  likeCount: z.number(),
  commentCount: z.number(),
  saveCount: z.number(),
  liked: z.boolean(),
  saved: z.boolean(),
  mine: z.boolean(),
  updatedAt: z.number(),
});
const myColleStateSchema = z.object({
  likeTicketInbox: z.number(),
  mine: z.array(myColleViewSchema),
  unlockedBgs: z.array(z.string()),
  profileVisibility: myColleVisibilitySchema,
  myName: z.string(),
  myAvatarId: z.string().nullable(),
  myId: z.string(),
});

async function myColleUnlocked(ctx: Ctx, userId: string): Promise<string[]> {
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.myColleBgs)
    .where(eq(schema.myColleBgs.userId, userId));
  return [...MYCOLLE_DEFAULT_BGS, ...rows.map((r) => r.bgId)];
}

async function myColleProfileVisibility(ctx: Ctx, userId: string): Promise<MyColleVisibility> {
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.myColleProfile)
    .where(eq(schema.myColleProfile.userId, userId)).limit(1);
  return (rows[0]?.visibility ?? "friend") as MyColleVisibility;
}

async function myColleFriendIds(ctx: Ctx, me: string): Promise<Set<string>> {
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.friendships);
  const out = new Set<string>();
  for (const r of rows) {
    if (r.status !== "accepted") continue;
    if (r.fromId === me) out.add(r.toId);
    if (r.toId === me) out.add(r.fromId);
  }
  return out;
}

type MyColleRow = typeof schema.myCollections.$inferSelect;

async function myColleViews(ctx: Ctx, me: string, rows: MyColleRow[]) {
  const db = ctx.db<typeof schema>();
  const [likes, saves, comments, players, viewerUnlocked] = await Promise.all([
    db.select().from(schema.myColleLikes),
    db.select().from(schema.myColleSaves),
    db.select().from(schema.myColleComments),
    db.select().from(schema.friendPlayers),
    myColleUnlocked(ctx, me),
  ]);
  // nda-mycolle-bg-lock-v1: 見る側が未入手の宝箱背景は、絵も
  // 名前も辿れないよう bgId 自体を "locked" に伏せて返す
  // （みんなのマイコレ・既存の未入手設定とも）。デフォルト10種と
  // 入手済みだけそのまま返す。
  const viewerUnlockedSet = new Set(viewerUnlocked);
  const byId = new Map(players.map((p) => [p.userId, p]));
  return rows.map((row) => {
    let cards: unknown[] = [];
    try {
      const parsed = JSON.parse(row.cardsJson) as unknown;
      if (Array.isArray(parsed)) cards = parsed;
    } catch { cards = []; }
    return {
      id: row.id,
      ownerId: row.ownerId,
      ownerName: byId.get(row.ownerId)?.name ?? "プレイヤー",
      ownerAvatarId: byId.get(row.ownerId)?.avatarId ?? null,
      ownerLevel: byId.get(row.ownerId)?.level ?? 1,
      ownerTitleId: titleById(byId.get(row.ownerId)?.titleId).id,
      ownerTitleName: titleById(byId.get(row.ownerId)?.titleId).name,
      name: row.name,
      bgId: viewerUnlockedSet.has(row.bgId) ? row.bgId : "locked",
      visibility: row.visibility as MyColleVisibility,
      cards: cards as z.infer<typeof myColleCardSchema>[],
      likeCount: likes.filter((l) => l.collectionId === row.id).length,
      commentCount: comments.filter((c) => c.collectionId === row.id).length,
      saveCount: saves.filter((s) => s.collectionId === row.id).length,
      liked: likes.some((l) => l.collectionId === row.id && l.userId === me),
      saved: saves.some((s) => s.collectionId === row.id && s.userId === me),
      mine: row.ownerId === me,
      updatedAt: row.updatedAt?.getTime() ?? 0,
    };
  });
}

// いいねチケット未受取数 (nda-mycolle-like-ticket-v1)
async function myColleLikeTicketInbox(ctx: Ctx, ownerId: string): Promise<number> {
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.myColleLikeTickets)
    .where(eq(schema.myColleLikeTickets.ownerId, ownerId));
  return rows.filter((r) => !r.claimed).length;
}

async function myColleState(ctx: Ctx) {
  const prof = await registerFriendPlayer(ctx);
  const me = prof.userId!;
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.myCollections)
    .where(eq(schema.myCollections.ownerId, me));
  rows.sort((a, b) => a.id - b.id);
  return {
    likeTicketInbox: await myColleLikeTicketInbox(ctx, me),
    mine: await myColleViews(ctx, me, rows),
    unlockedBgs: await myColleUnlocked(ctx, me),
    profileVisibility: await myColleProfileVisibility(ctx, me),
    myName: prof.playerName ?? "プレイヤー",
    myAvatarId: prof.avatarId,
    myId: me,
  };
}

// Can `me` see this collection? Own always; public anyone;
// friend only accepted friends.
async function myColleVisible(ctx: Ctx, me: string, row: MyColleRow): Promise<boolean> {
  if (row.ownerId === me || row.visibility === "public") return true;
  if (row.visibility !== "friend") return false;
  return (await myColleFriendIds(ctx, me)).has(row.ownerId);
}

async function myColleRowOrThrow(ctx: Ctx, me: string, id: number): Promise<MyColleRow> {
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.myCollections)
    .where(eq(schema.myCollections.id, id)).limit(1);
  const row = rows[0];
  if (!row || !(await myColleVisible(ctx, me, row))) {
    throw new Error("このマイコレは見られないよ");
  }
  return row;
}

// Victory treasure chest: 20% chance of a new background.
async function rollMyColleChest(ctx: Ctx, force = false): Promise<{ bgId: string; bgName: string } | null> {
  const prof = await ensureProfile(ctx);
  const me = prof.userId!;
  const unlocked = new Set(await myColleUnlocked(ctx, me));
  const locked = MYCOLLE_CHEST_BGS.filter((b) => !unlocked.has(b));
  if (locked.length === 0 || (!force && Math.random() >= MYCOLLE_CHEST_CHANCE)) return null;
  const bgId = locked[Math.floor(Math.random() * locked.length)]!;
  const db = ctx.db<typeof schema>();
  await db.insert(schema.myColleBgs).values({ userId: me, bgId })
    .onConflictDoNothing();
  return { bgId, bgName: MYCOLLE_BG_NAMES[bgId] ?? bgId };
}


// nda-victory-chest-v1: 勝利で50%宝箱。中身はジュエル/SP/
 // モンスター/チケット/称号ラッキーマン/ホーム背景/ホームBGM/
 // マイコレ背景。付与はここで確定し、クライアントは5タップ演出。
export type VictoryChest = { kind: string; label: string; kakuenKind?: string; kakuenLabel?: string; rewardKind: string; rewardLabel: string; rewardValue: string }; // nda-chest-kakuen-v1
const CHEST_ITEM_NAMES = ["回復ポーション","きずぐすり","毒薬","解毒剤","蘇生の羽根","爆弾","鉄の盾","疾風の羽根","力の指輪","守りのお守り"];
async function rollVictoryChest(ctx: Ctx): Promise<VictoryChest | null> {
  // nda-victory-chest-v2: 勝利時は最低でも木の宝箱が毎回出る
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
  const db = ctx.db<typeof schema>();
  const prof = await ensureProfile(ctx);
  const base = { kind: firstTier.kind, label: firstTier.label, ...kakuen }; // nda-chest-kakuen-v1
  if (rewardKind === "ticket") {
    const st = settleEnergy(prof);
    await db.update(schema.profile).set({ summonEnergy: st.energy + tier.tickets, summonEnergyAt: st.anchor }).where(eq(schema.profile.id, prof.id));
    return { ...base, rewardKind, rewardLabel: `ガチャチケット×${tier.tickets}`, rewardValue: String(tier.tickets) };
  }
  if (rewardKind === "title") {
    const rows = await db.select().from(schema.questClaims).where(eq(schema.questClaims.questKey, "chest-title-lucky")).limit(1);
    if (!rows[0]) {
      await db.insert(schema.questClaims).values({ questKey: "chest-title-lucky" }).onConflictDoNothing();
      await db.update(schema.profile).set({ titleId: "lucky" }).where(eq(schema.profile.id, prof.id));
      return { ...base, rewardKind, rewardLabel: "称号「ラッキーマン」", rewardValue: "lucky" };
    }
  }
  // nda-chest-owned-bg-bgm-v1: 持っている背景・BGMを再び
  // 「獲得」と出さない。questClaimsで所持を記録し、未所持
  // だけ抽選する。全て所持済みなら下のジュエルへ落とす。
  if (rewardKind === "homeBg") {
    const opts = [{ v: "bright", n: "明るい城下町" }, { v: "castle", n: "城下町" }, { v: "none", n: "白" }, { v: "moonlight", n: "ムーンライトヒル" }]; // nda-home-bg-moonlight-hill-v1
    const claimed = await claimedQuestKeys(ctx);
    const unowned = opts.filter((o) => !claimed.has(`chest-homebg-${o.v}`));
    if (unowned.length) {
      const o = unowned[Math.floor(Math.random() * unowned.length)]!;
      await db.insert(schema.questClaims).values({ questKey: `chest-homebg-${o.v}` }).onConflictDoNothing();
      return { ...base, rewardKind, rewardLabel: `ホーム背景「${o.n}」`, rewardValue: o.v };
    }
  }
  if (rewardKind === "homeBgm") {
    const names = ["いつもの曲","Forget-Me-Not","Spell And Hearth","コンビニコーヒー","Midnight BGM","Firefly Stream","ChillLofi"];
    const claimed = await claimedQuestKeys(ctx);
    const unowned = names.map((n, i) => ({ n, i })).filter((x) => !claimed.has(`chest-homebgm-${x.i}`));
    if (unowned.length) {
      const x = unowned[Math.floor(Math.random() * unowned.length)]!;
      await db.insert(schema.questClaims).values({ questKey: `chest-homebgm-${x.i}` }).onConflictDoNothing();
      return { ...base, rewardKind, rewardLabel: `ホームBGM「${x.n}」`, rewardValue: String(x.i) };
    }
  }
  if (rewardKind === "battleBgm") { // nda-obtain-popup-v1: バトルBGMも宝箱から入手（未所持だけ・設定へ反映）
    const names = ["バトルBGM1","バトルBGM2","Battle Theme I","Retro Game Music Level 1","a_song","Peritune RetroRPG Battle"];
    const claimed = await claimedQuestKeys(ctx);
    const unowned = names.map((n, i) => ({ n, i })).filter((x) => !claimed.has(`chest-battlebgm-${x.i}`));
    if (unowned.length) {
      const x = unowned[Math.floor(Math.random() * unowned.length)]!;
      await db.insert(schema.questClaims).values({ questKey: `chest-battlebgm-${x.i}` }).onConflictDoNothing();
      return { ...base, rewardKind, rewardLabel: `バトルBGM「${x.n}」`, rewardValue: String(x.i) };
    }
  }
  if (rewardKind === "gachaSkin") { // nda-gacha-skin-yumehyou-v1
    const opts = [{ v: "yumehyou", n: "夢氷のガチャ" }, { v: "yuumon", n: "幽紋のガチャ" }]; // nda-gacha-skin-yuumon-v1
    const claimed = await claimedQuestKeys(ctx);
    const unowned = opts.filter((o) => !claimed.has(`chest-gachaskin-${o.v}`));
    if (unowned.length) {
      const o = unowned[Math.floor(Math.random() * unowned.length)]!;
      await db.insert(schema.questClaims).values({ questKey: `chest-gachaskin-${o.v}` }).onConflictDoNothing();
      return { ...base, rewardKind, rewardLabel: `ガチャスキン「${o.n}」`, rewardValue: o.v };
    }
  }
  if (rewardKind === "mycolle") {
    const bg = await rollMyColleChest(ctx, true);
    if (bg) return { ...base, rewardKind, rewardLabel: `マイコレ背景「${bg.bgName}」`, rewardValue: bg.bgId };
  }
  if (rewardKind === "monster" || rewardKind === "item") {
    const owned = new Set((await db.select({ name: schema.cards.name, classId: schema.cards.classId }).from(schema.cards)).filter((r) => rowMatchesMode(r, rewardKind)).map((r) => r.name)); // nda-sp-same-name-v1
    const pool = rewardKind === "monster" ? SPECIAL_ENEMY_NAMES : CHEST_ITEM_NAMES;
    for (let t = 0; t < 40; t++) {
      const name = pool[Math.floor(Math.random() * pool.length)]!;
      const gen0 = generateFromName(name);
      if (owned.has(gen0.name)) continue;
      if (rewardKind === "monster" && !gen0.appearance.species) continue;
      const gen = rewardKind === "item"
        ? { ...gen0, classId: "item", rarity: spRarityForCard(gen0), appearance: { ...gen0.appearance, species: "" } } // nda-sp-rarity-lr-v1
        : gen0;
      try {
        await insertGenerated(ctx, gen as GeneratedCard);
        return { ...base, rewardKind, rewardLabel: `${rewardKind === "item" ? "SP" : "モンスター"}「${gen.name}」`, rewardValue: gen.name };
      } catch (e) {
        // nda-world-unique-owner-v1: 他プレイヤー所持のカードは
        // 別の名前を引き直す（全滅したらジュエルへ落とす）。
        if (isOwnedByOtherError(e)) continue;
        break;
      }
    }
  }
  const cpAmt = tier.cpMin + Math.floor(Math.random() * (tier.cpMax - tier.cpMin + 1));
  await awardCpAmount(ctx, cpAmt);
  return { ...base, rewardKind: "cp", rewardLabel: `${cpAmt}ジュエル`, rewardValue: String(cpAmt) };
}

// nda-sp-same-name-v1 (2026-12-30 未來): モンスターとSPは
// 同じ名前でも別カードとして共存する。所持判定はmode別。
function rowMatchesMode(row: { classId: string }, mode: string): boolean {
  return mode === "item" ? row.classId === "item" : row.classId !== "item";
}

export const Actions = {
  ...onlineActions,
  ...tradeActions, // nda-trade-v1
  getProfile: defineAction({
    description:
      "Returns the player's ジュエル balance, collection size, permanent unique user ID and ランクマッチ standing (tier, sub-rank, ladder position, rating and record), assigning the user ID on first use.",
    request: z.object({}),
    response: profileResponse,
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      await readEnergy(ctx);
      // 毎日ログイン経験値 (nda-player-level-v1): JST日ごとに1回。
      const loginKey = `level-login:${jstDayStart()}`;
      const seen = await db.select().from(schema.questClaims)
        .where(eq(schema.questClaims.questKey, loginKey)).limit(1);
      if (!seen[0]) {
        await db.insert(schema.questClaims).values({ questKey: loginKey }).onConflictDoNothing();
        await awardPlayerExp(ctx, 20);
      }
      // nda-friend-register-v1: ID発行直後から検索に出るよう
      // getProfileでもfriend_playersへ登録する。
      const prof = await registerFriendPlayer(ctx);
      const count = await db
        .select({ n: sql<number>`count(*)` })
        .from(schema.cards);
      const likeTicketInbox = prof.userId
        ? await myColleLikeTicketInbox(ctx, prof.userId)
        : 0;
      return profileView(prof, count[0]?.n ?? 0, likeTicketInbox);
    },
  }),


  listFriends: defineAction({
    description: "フレンド一覧・申請中・受信申請・未受取ギフト数（nda-friend-v1）。",
    request: z.object({}),
    response: friendStateSchema,
    async handler(ctx) { return friendState(ctx); },
  }),

  // ---- マイコレ (nda-mycolle-v1) ----
  getMyColle: defineAction({
    description: "自分のマイコレ一覧（最大20個・各3×30枚）、解放済み背景、マイプロフィールの公開設定。",
    request: z.object({}),
    response: myColleStateSchema,
    async handler(ctx) { return myColleState(ctx); },
  }),

  saveMyColle: defineAction({
    description: "マイコレを作成/更新する（名前・背景・カード最大90枚・公開設定）。",
    request: z.object({
      id: z.number().int().positive().nullable().optional(),
      name: z.string().trim().min(1).max(24),
      bgId: z.string().min(1).max(24),
      visibility: myColleVisibilitySchema.optional(),
      cardIds: z.array(z.number().int().positive()).max(MYCOLLE_MAX_CARDS),
    }),
    response: myColleStateSchema,
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      const db = ctx.db<typeof schema>();
      const unlocked = await myColleUnlocked(ctx, me);
      if (!unlocked.includes(args.bgId)) throw new Error("その背景はまだ手に入っていないよ");
      const ids = [...new Set(args.cardIds)].slice(0, MYCOLLE_MAX_CARDS);
      const snapshots = [];
      for (const id of ids) {
        const rows = await db.select().from(schema.cards)
          .where(eq(schema.cards.id, id)).limit(1);
        if (!rows[0]) throw new Error("カードが見つかりません");
        const card = await toCard(ctx, rows[0]);
        snapshots.push({
          id: card.id, name: card.name, epithet: card.epithet,
          classId: card.classId, elementId: card.elementId,
          rarity: card.rarity, hp: card.hp, atk: card.atk,
          def: card.def, spd: card.spd,
          skill1Name: card.skill1Name, skill1Power: card.skill1Power,
          skill1Desc: card.skill1Desc, skill1Element: card.skill1Element,
          skill2Name: card.skill2Name, skill2Power: card.skill2Power,
          skill2Desc: card.skill2Desc, skill2Element: card.skill2Element,
          abilityName: card.abilityName, abilityDesc: card.abilityDesc,
          subElementId: card.subElementId, appearance: card.appearance,
          scene: card.scene, artUrl: card.artUrl ?? null,
          premium: card.premium, effectSleeve: card.effectSleeve,
        });
      }
      const visibility = args.visibility
        ?? await myColleProfileVisibility(ctx, me);
      if (args.id) {
        const rows = await db.select().from(schema.myCollections)
          .where(eq(schema.myCollections.id, args.id)).limit(1);
        if (!rows[0] || rows[0].ownerId !== me) throw new Error("マイコレが見つかりません");
        await db.update(schema.myCollections).set({
          name: args.name, bgId: args.bgId, visibility,
          cardsJson: JSON.stringify(snapshots), updatedAt: new Date(),
        }).where(eq(schema.myCollections.id, args.id));
      } else {
        const mine = await db.select().from(schema.myCollections)
          .where(eq(schema.myCollections.ownerId, me));
        if (mine.length >= MYCOLLE_MAX_COLLECTIONS) {
          throw new Error(`マイコレは最大${MYCOLLE_MAX_COLLECTIONS}個までだよ`);
        }
        await db.insert(schema.myCollections).values({
          ownerId: me, name: args.name, bgId: args.bgId, visibility,
          cardsJson: JSON.stringify(snapshots),
        });
      }
      return myColleState(ctx);
    },
  }),

  deleteMyColle: defineAction({
    description: "自分のマイコレを削除する（いいね・コメント・保存も消える）。",
    request: z.object({ id: z.number().int().positive() }),
    response: myColleStateSchema,
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.myCollections)
        .where(eq(schema.myCollections.id, args.id)).limit(1);
      if (!rows[0] || rows[0].ownerId !== me) throw new Error("マイコレが見つかりません");
      await db.delete(schema.myColleLikes)
        .where(eq(schema.myColleLikes.collectionId, args.id));
      await db.delete(schema.myColleSaves)
        .where(eq(schema.myColleSaves.collectionId, args.id));
      await db.delete(schema.myColleComments)
        .where(eq(schema.myColleComments.collectionId, args.id));
      await db.delete(schema.myCollections)
        .where(eq(schema.myCollections.id, args.id));
      return myColleState(ctx);
    },
  }),

  setMyColleVisibility: defineAction({
    description: "マイプロフィールの公開設定（非公開/フレンド/みんな）を変え、自分のマイコレ全部に反映する。",
    request: z.object({ visibility: myColleVisibilitySchema }),
    response: myColleStateSchema,
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.myColleProfile)
        .where(eq(schema.myColleProfile.userId, me)).limit(1);
      if (existing[0]) {
        await db.update(schema.myColleProfile)
          .set({ visibility: args.visibility, updatedAt: new Date() })
          .where(eq(schema.myColleProfile.userId, me));
      } else {
        await db.insert(schema.myColleProfile)
          .values({ userId: me, visibility: args.visibility });
      }
      await db.update(schema.myCollections)
        .set({ visibility: args.visibility, updatedAt: new Date() })
        .where(eq(schema.myCollections.ownerId, me));
      return myColleState(ctx);
    },
  }),

  listPublicMyColle: defineAction({
    description: "みんなのマイコレ: 公開中とフレンド公開（フレンドのみ）のマイコレを新しい順に。scopeで絞り込み（all/public/friend/saved）。",
    request: z.object({
      scope: z.enum(["all", "public", "friend", "saved"]).optional(),
    }),
    response: z.object({ collections: z.array(myColleViewSchema) }),
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      const db = ctx.db<typeof schema>();
      const [rows, friendIds, saves] = await Promise.all([
        db.select().from(schema.myCollections),
        myColleFriendIds(ctx, me),
        db.select().from(schema.myColleSaves)
          .where(eq(schema.myColleSaves.userId, me)),
      ]);
      const savedIds = new Set(saves.map((s) => s.collectionId));
      const scope = args.scope ?? "all";
      const visible = rows.filter((row) => {
        if (scope === "saved") return savedIds.has(row.id);
        if (row.ownerId === me) return false;
        if (scope === "public") return row.visibility === "public";
        if (scope === "friend") {
          return row.visibility === "friend" && friendIds.has(row.ownerId);
        }
        return row.visibility === "public"
          || (row.visibility === "friend" && friendIds.has(row.ownerId));
      });
      visible.sort((a, b) =>
        (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
      return { collections: await myColleViews(ctx, me, visible.slice(0, 60)) };
    },
  }),

  toggleMyColleLike: defineAction({
    description: "マイコレにいいね/いいね解除する。",
    request: z.object({ id: z.number().int().positive() }),
    response: z.object({ liked: z.boolean(), likeCount: z.number() }),
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      const colleRow = await myColleRowOrThrow(ctx, me, args.id);
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.myColleLikes)
        .where(and(
          eq(schema.myColleLikes.collectionId, args.id),
          eq(schema.myColleLikes.userId, me),
        )).limit(1);
      if (existing[0]) {
        await db.delete(schema.myColleLikes).where(and(
          eq(schema.myColleLikes.collectionId, args.id),
          eq(schema.myColleLikes.userId, me),
        ));
      } else {
        await db.insert(schema.myColleLikes)
          .values({ collectionId: args.id, userId: me });
        // いいねチケット (nda-mycolle-like-ticket-v1): 他人の
        // マイコレへのいいねで持ち主に1枚。同じ人が同じ
        // マイコレに再いいねしても増えない（行が残るため）。
        // 自分のマイコレへのいいねは対象外。
        if (colleRow.ownerId !== me) {
          const granted = await db.select().from(schema.myColleLikeTickets)
            .where(and(
              eq(schema.myColleLikeTickets.collectionId, args.id),
              eq(schema.myColleLikeTickets.likerId, me),
            )).limit(1);
          if (!granted[0]) {
            await db.insert(schema.myColleLikeTickets).values({
              collectionId: args.id, likerId: me, ownerId: colleRow.ownerId,
            }).onConflictDoNothing();
          }
        }
      }
      const all = await db.select().from(schema.myColleLikes)
        .where(eq(schema.myColleLikes.collectionId, args.id));
      return { liked: !existing[0], likeCount: all.length };
    },
  }),

  claimMyColleLikeTickets: defineAction({
    description: "マイコレのいいねで貯まったガチャチケットを受け取る（いいね1件=1枚、重複付与なし）。",
    request: z.object({}),
    response: z.object({
      claimed: z.number(), ticketsGained: z.number(), summonEnergy: z.number(),
    }),
    async handler(ctx) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      const db = ctx.db<typeof schema>();
      const inbox = (await db.select().from(schema.myColleLikeTickets)
        .where(eq(schema.myColleLikeTickets.ownerId, me)))
        .filter((r) => !r.claimed);
      if (inbox.length === 0) {
        return { claimed: 0, ticketsGained: 0, summonEnergy: (await readEnergy(ctx)).energy };
      }
      for (const row of inbox) {
        await db.update(schema.myColleLikeTickets)
          .set({ claimed: 1 })
          .where(and(
            eq(schema.myColleLikeTickets.collectionId, row.collectionId),
            eq(schema.myColleLikeTickets.likerId, row.likerId),
          ));
      }
      const base = await ensureProfile(ctx);
      const settled = settleEnergy(base);
      const summonEnergy = settled.energy + inbox.length;
      await db.update(schema.profile)
        .set({ summonEnergy, summonEnergyAt: settled.anchor })
        .where(eq(schema.profile.id, base.id));
      return { claimed: inbox.length, ticketsGained: inbox.length, summonEnergy };
    },
  }),

  toggleMyColleSave: defineAction({
    description: "マイコレを保存（ブックマーク）/保存解除する。",
    request: z.object({ id: z.number().int().positive() }),
    response: z.object({ saved: z.boolean(), saveCount: z.number() }),
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      await myColleRowOrThrow(ctx, me, args.id);
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.myColleSaves)
        .where(and(
          eq(schema.myColleSaves.collectionId, args.id),
          eq(schema.myColleSaves.userId, me),
        )).limit(1);
      if (existing[0]) {
        await db.delete(schema.myColleSaves).where(and(
          eq(schema.myColleSaves.collectionId, args.id),
          eq(schema.myColleSaves.userId, me),
        ));
      } else {
        await db.insert(schema.myColleSaves)
          .values({ collectionId: args.id, userId: me });
      }
      const all = await db.select().from(schema.myColleSaves)
        .where(eq(schema.myColleSaves.collectionId, args.id));
      return { saved: !existing[0], saveCount: all.length };
    },
  }),

  listMyColleComments: defineAction({
    description: "マイコレのコメント一覧（新しい順・最大100件）。",
    request: z.object({ id: z.number().int().positive() }),
    response: z.object({
      comments: z.array(z.object({
        id: z.number(), userId: z.string(), name: z.string(),
        text: z.string(), createdAt: z.number(),
      })),
    }),
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      await myColleRowOrThrow(ctx, prof.userId!, args.id);
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.myColleComments)
        .where(eq(schema.myColleComments.collectionId, args.id));
      rows.sort((a, b) =>
        (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
      return {
        comments: rows.slice(0, 100).map((r) => ({
          id: r.id, userId: r.userId, name: r.name, text: r.text,
          createdAt: r.createdAt?.getTime() ?? 0,
        })),
      };
    },
  }),

  addMyColleComment: defineAction({
    description: "マイコレにコメントする（最大120文字）。",
    request: z.object({
      id: z.number().int().positive(),
      text: z.string().trim().min(1).max(120),
    }),
    response: z.object({ commentCount: z.number() }),
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      await myColleRowOrThrow(ctx, me, args.id);
      const db = ctx.db<typeof schema>();
      await db.insert(schema.myColleComments).values({
        collectionId: args.id, userId: me,
        name: prof.playerName ?? "プレイヤー", text: args.text,
      });
      const all = await db.select().from(schema.myColleComments)
        .where(eq(schema.myColleComments.collectionId, args.id));
      return { commentCount: all.length };
    },
  }),

  searchFriend: defineAction({
    description: "ID（NDA-XXXX-XXXX）でプレイヤーを検索する（nda-friend-v1）。",
    request: z.object({ userId: z.string().min(4).max(64) }),
    response: z.object({ found: z.boolean(), player: friendViewSchema.nullable() }),
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const id = normalizeFriendId(args.userId);
      if (id === prof.userId) throw new Error("自分のIDだよ");
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.friendPlayers)
        .where(eq(schema.friendPlayers.userId, id)).limit(1);
      if (!rows[0]) return { found: false, player: null };
      return { found: true, player: { userId: rows[0].userId, name: rows[0].name, avatarId: rows[0].avatarId, giftSentToday: false, level: rows[0].level ?? 1, titleId: titleById(rows[0].titleId).id, titleName: titleById(rows[0].titleId).name } };
    },
  }),

  requestFriend: defineAction({
    description: "ID検索・QRからフレンド申請する（nda-friend-v1）。相手からも申請中なら成立。",
    request: z.object({ userId: z.string().min(4).max(64) }),
    response: friendStateSchema,
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      const id = normalizeFriendId(args.userId);
      if (id === me) throw new Error("自分のIDだよ");
      const db = ctx.db<typeof schema>();
      const target = await db.select().from(schema.friendPlayers)
        .where(eq(schema.friendPlayers.userId, id)).limit(1);
      if (!target[0]) throw new Error("そのIDのプレイヤーが見つからない");
      const rows = await db.select().from(schema.friendships);
      const mine = rows.find((r) => r.fromId === me && r.toId === id);
      const theirs = rows.find((r) => r.fromId === id && r.toId === me);
      if (mine?.status === "accepted" || theirs?.status === "accepted")
        throw new Error("もうフレンドだよ");
      if (theirs?.status === "pending") {
        await db.update(schema.friendships).set({ status: "accepted", updatedAt: new Date() })
          .where(and(eq(schema.friendships.fromId, id), eq(schema.friendships.toId, me)));
      } else if (!mine) {
        await db.insert(schema.friendships).values({ fromId: me, toId: id, status: "pending" });
      }
      ctx.invalidateQueries();
      return friendState(ctx);
    },
  }),

  respondFriend: defineAction({
    description: "フレンド申請を承認/拒否する（nda-friend-v1）。",
    request: z.object({ userId: z.string(), accept: z.boolean() }),
    response: friendStateSchema,
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      const id = normalizeFriendId(args.userId);
      const db = ctx.db<typeof schema>();
      if (args.accept) {
        await db.update(schema.friendships).set({ status: "accepted", updatedAt: new Date() })
          .where(and(eq(schema.friendships.fromId, id), eq(schema.friendships.toId, me)));
      } else {
        await db.delete(schema.friendships)
          .where(and(eq(schema.friendships.fromId, id), eq(schema.friendships.toId, me)));
      }
      ctx.invalidateQueries();
      return friendState(ctx);
    },
  }),

  sendFriendGift: defineAction({
    description: "フレンドへ毎日1回ギフト（ガチャチケ1枚+100ジュエル）を送る（nda-friend-v1）。",
    request: z.object({ userId: z.string() }),
    response: friendStateSchema,
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      const id = normalizeFriendId(args.userId);
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.friendships);
      const isFriend = rows.some((r) => r.status === "accepted" &&
        ((r.fromId === me && r.toId === id) || (r.fromId === id && r.toId === me)));
      if (!isFriend) throw new Error("フレンドじゃないよ");
      const dayKey = String(jstDayStart());
      const sent = await db.select().from(schema.friendGifts)
        .where(and(eq(schema.friendGifts.fromId, me), eq(schema.friendGifts.toId, id), eq(schema.friendGifts.dayKey, dayKey)));
      if (sent[0]) throw new Error("今日はもう送ったよ");
      await db.insert(schema.friendGifts).values({ fromId: me, toId: id, dayKey });
      ctx.invalidateQueries();
      return friendState(ctx);
    },
  }),

  claimFriendGifts: defineAction({
    description: "届いたフレンドギフトを全部受け取る（1件=ガチャチケ1枚+100ジュエル、nda-friend-v1）。",
    request: z.object({}),
    response: z.object({ claimed: z.number(), ticketsGained: z.number(), cpGained: z.number() }),
    async handler(ctx) {
      const prof = await registerFriendPlayer(ctx);
      const db = ctx.db<typeof schema>();
      const inbox = (await db.select().from(schema.friendGifts)
        .where(eq(schema.friendGifts.toId, prof.userId!))).filter((g) => !g.claimed);
      if (!inbox.length) return { claimed: 0, ticketsGained: 0, cpGained: 0 };
      for (const g of inbox) {
        await db.update(schema.friendGifts).set({ claimed: 1 })
          .where(eq(schema.friendGifts.id, g.id));
      }
      const s = settleEnergy(prof);
      await db.update(schema.profile)
        .set({ coins: prof.coins + inbox.length * 100, summonEnergy: s.energy + inbox.length, summonEnergyAt: s.anchor })
        .where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { claimed: inbox.length, ticketsGained: inbox.length, cpGained: inbox.length * 100 };
    },
  }),

  // ---- フレンド対戦申し込み (nda-friend-challenge-v1) ----
  // 申し込む側がカスタムルームを作ってコードを送る。相手が
  // ゲーム中ならポップアップ、対戦中/オフラインなら申し込んだ
  // 側へ通知して部屋を畳む。承諾したらデッキ選択→部屋へ。
  challengeFriend: defineAction({
    description: "フレンドに対戦を申し込む（ルームコード付き、nda-friend-challenge-v1）。相手が対戦中/オフラインなら理由を返す。",
    request: z.object({ userId: z.string(), roomCode: z.string().trim().min(3).max(12) }),
    response: z.object({
      ok: z.boolean(),
      reason: z.enum(["inBattle", "offline"]).nullable(),
      challengeId: z.number().nullable(),
    }),
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      const id = normalizeFriendId(args.userId);
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.friendships);
      const isFriend = rows.some((r) => r.status === "accepted" &&
        ((r.fromId === me && r.toId === id) || (r.fromId === id && r.toId === me)));
      if (!isFriend) throw new Error("フレンドじゃないよ");
      const target = (await db.select().from(schema.friendPlayers)
        .where(eq(schema.friendPlayers.userId, id)).limit(1))[0];
      const now = Date.now();
      if (!target || now - target.presenceAt > 60 * 1000)
        return { ok: false, reason: "offline" as const, challengeId: null };
      if (target.inBattle && now - target.presenceAt < 20 * 1000)
        return { ok: false, reason: "inBattle" as const, challengeId: null };
      // 古い自分の申し込みは畳む
      await db.update(schema.friendChallenges)
        .set({ status: "cancelled", updatedAt: new Date() })
        .where(and(eq(schema.friendChallenges.fromId, me),
          eq(schema.friendChallenges.status, "pending")));
      const inserted = await db.insert(schema.friendChallenges)
        .values({ fromId: me, toId: id, roomCode: args.roomCode.toUpperCase() })
        .returning();
      ctx.invalidateQueries();
      return { ok: true, reason: null, challengeId: inserted[0]?.id ?? null };
    },
  }),

  pollFriendChallenge: defineAction({
    description: "在席（ゲーム中/対戦中）を更新し、自分宛ての対戦申し込みと自分の申し込みの状態を返す（nda-friend-challenge-v1）。",
    request: z.object({ inBattle: z.boolean() }),
    response: z.object({
      incoming: z.object({
        id: z.number(), fromId: z.string(), fromName: z.string(),
        fromAvatarId: z.string().nullable(), roomCode: z.string(),
      }).nullable(),
      outgoingStatus: z.enum(["pending", "accepted", "declined", "cancelled"]).nullable(),
    }),
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const me = prof.userId!;
      const db = ctx.db<typeof schema>();
      await db.update(schema.friendPlayers)
        .set({ presenceAt: Date.now(), inBattle: args.inBattle ? 1 : 0 })
        .where(eq(schema.friendPlayers.userId, me));
      const now = Date.now();
      const all = await db.select().from(schema.friendChallenges);
      const inc = all.filter((c) => c.toId === me && c.status === "pending" &&
        now - c.createdAt.getTime() < 90 * 1000)
        .sort((a, b) => b.id - a.id)[0];
      let incoming = null;
      if (inc) {
        const from = (await db.select().from(schema.friendPlayers)
          .where(eq(schema.friendPlayers.userId, inc.fromId)).limit(1))[0];
        incoming = {
          id: inc.id, fromId: inc.fromId,
          fromName: from?.name ?? "プレイヤー",
          fromAvatarId: from?.avatarId ?? null, roomCode: inc.roomCode,
        };
      }
      const out = all.filter((c) => c.fromId === me &&
        now - c.createdAt.getTime() < 5 * 60 * 1000)
        .sort((a, b) => b.id - a.id)[0];
      return { incoming, outgoingStatus: out?.status ?? null };
    },
  }),

  respondFriendChallenge: defineAction({
    description: "対戦申し込みを承諾/断る（nda-friend-challenge-v1）。",
    request: z.object({ id: z.number().int().positive(), accept: z.boolean() }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const prof = await registerFriendPlayer(ctx);
      const db = ctx.db<typeof schema>();
      await db.update(schema.friendChallenges)
        .set({ status: args.accept ? "accepted" : "declined", updatedAt: new Date() })
        .where(and(eq(schema.friendChallenges.id, args.id),
          eq(schema.friendChallenges.toId, prof.userId!),
          eq(schema.friendChallenges.status, "pending")));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  setPlayerProfile: defineAction({
    description:
      "Saves the player's own in-game name and chosen avatar type (type-a / type-b; legacy m01-m50 / f01-f50 / mon01-mon30 still accepted), decided name-first then avatar on first launch and changeable any time afterwards; persisted on the profile row.",
    request: z.object({
      name: z.string().trim().min(1).max(12),
      // nda-hero-ab-v3: 主人公はタイプA/B（type-a/type-b）のみ。
      // 旧130種（m01-m50/f01-f50/mon01-mon30）は既存プレイヤーの
      // 保存済みID・旧クライアント互換のため読み書きとも許可し、
      // 表示側 normalizeAvatarId でタイプA/Bへ寄せる。
      avatarId: z.string().regex(/^(type-[ab]|[mf](0[1-9]|[1-4][0-9]|50)|mon(0[1-9]|[12][0-9]|30))$/),
    }),
    response: z.object({
      playerName: z.string(),
      avatarId: z.string(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const prof = await ensureProfile(ctx);
      const updated = await db
        .update(schema.profile)
        .set({ playerName: args.name, avatarId: args.avatarId })
        .where(eq(schema.profile.id, prof.id))
        .returning();
      await registerFriendPlayer(ctx); // nda-friend-register-v1 名前・アバターを検索側へ即反映
      ctx.invalidateQueries();
      return {
        playerName: updated[0]?.playerName ?? args.name,
        avatarId: updated[0]?.avatarId ?? args.avatarId,
      };
    },
  }),

  setPlayerTitle: defineAction({
    description: "称号を変更する（nda-player-level-v1）。解放済み（必要レベル以下）の称号だけ選べる。",
    request: z.object({ titleId: z.string().min(2).max(16) }),
    response: z.object({ titleId: z.string(), titleName: z.string() }),
    async handler(ctx, args) {
      const prof = await ensureProfile(ctx);
      const db = ctx.db<typeof schema>();
      // 作品称号 (2026-12-19): シークレット。解放済みかだけ判定し、
      // 未解放でも入手ヒントは出さない。
      const wt = parseWorkTitleId(args.titleId);
      if (wt) {
        const rows = await db.select({ appearance: schema.cards.appearance }).from(schema.cards);
        const species = rows.map((r) => { try { return JSON.parse(r.appearance)?.species as string; } catch { return null; } });
        const ok = workTitleProgress(species).some((w) => w.workKey === wt.workKey && w.tiers.includes(wt.tier));
        if (!ok) throw new Error("その称号はまだ解放されていないよ");
        await db.update(schema.profile).set({ titleId: args.titleId })
          .where(eq(schema.profile.id, prof.id));
        ctx.invalidateQueries();
        return { titleId: args.titleId, titleName: wt.name };
      }
      const title = PLAYER_TITLES.find((t) => t.id === args.titleId);
      if (!title) throw new Error("その称号はないよ");
      if (title.id === "lucky") {
        const rows = await db.select().from(schema.questClaims).where(eq(schema.questClaims.questKey, "chest-title-lucky")).limit(1);
        if (!rows[0]) throw new Error("その称号はまだ解放されていないよ");
      }
      if (title.id === "takada-god") {
        const rows = await db.select({ appearance: schema.cards.appearance }).from(schema.cards);
        const ok = rows.some((r) => { try { return JSON.parse(r.appearance)?.species === "takada"; } catch { return false; } });
        if (!ok) throw new Error("その称号はまだ解放されていないよ");
      }
      if (title.id === "yaju-inmu") { // nda-yaju-inmu-v1 野獣先輩所持必須
        const rows = await db.select({ appearance: schema.cards.appearance }).from(schema.cards);
        const ok = rows.some((r) => { try { return JSON.parse(r.appearance)?.species === "yaju"; } catch { return false; } });
        if (!ok) throw new Error("その称号はまだ解放されていないよ");
      }
      if (title.id === "sandbag") {
        const rows = await db.select().from(schema.questClaims).where(eq(schema.questClaims.questKey, "title-sandbag")).limit(1);
        if (!rows[0]) throw new Error("その称号はまだ解放されていないよ");
      }
      if (levelFromExp(prof.playerExp ?? 0) < title.level) {
        throw new Error(`Lv${title.level}で解放される称号だよ`);
      }
      await db.update(schema.profile).set({ titleId: title.id })
        .where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { titleId: title.id, titleName: title.name };
    },
  }),

  listQuests: defineAction({
    description: "Lists the Professor's quests （お題） with live progress, completion and claim state, plus whether item summoning is unlocked.",
    request: z.object({}),
    response: z.object({
      quests: z.array(
        z.object({
          key: z.string(),
          title: z.string(),
          target: z.number(),
          progress: z.number(),
          completed: z.boolean(),
          claimed: z.boolean(),
          rewardLabel: z.string(),
        }),
      ),
      itemSummonUnlocked: z.boolean(),
    }),
    async handler(ctx) {
      const progress = await questProgress(ctx);
      const claimed = await claimedQuestKeys(ctx);
      return {
        quests: QUEST_DEFS.map((q) => {
          const value = q.kind === "cards" ? progress.cards : progress.wins;
          return {
            key: q.key,
            title: q.title,
            target: q.target,
            progress: Math.min(value, q.target),
            completed: value >= q.target,
            claimed: claimed.has(q.key),
            rewardLabel: q.rewardLabel,
          };
        }),
        // SP召喚は常時解放 (player request 2026-12-15).
        itemSummonUnlocked: true,
      };
    },
  }),

  claimQuest: defineAction({
    description: "Claims a completed quest's reward: claiming collect10 unlocks item summoning; other quests pay their coins into the wallet.",
    request: z.object({ questKey: z.string().min(1).max(32) }),
    response: z.object({
      ok: z.literal(true),
      coins: z.number(),
      itemSummonUnlocked: z.boolean(),
    }),
    async handler(ctx, args): Promise<{ ok: true; coins: number; itemSummonUnlocked: boolean }> {
      const def = QUEST_DEFS.find((q) => q.key === args.questKey);
      if (!def) throw new Error("そのお題はない");
      const db = ctx.db<typeof schema>();
      const claimed = await claimedQuestKeys(ctx);
      if (claimed.has(def.key)) throw new Error("もう受け取っている");
      const progress = await questProgress(ctx);
      const value = def.kind === "cards" ? progress.cards : progress.wins;
      if (value < def.target) throw new Error("お題がまだ達成できていない");
      await db.insert(schema.questClaims).values({ questKey: def.key });
      if (def.rewardCoins > 0) {
        const prof = await db.select().from(schema.profile).limit(1);
        if (prof[0]) {
          await db
            .update(schema.profile)
            .set({ coins: sql`${schema.profile.coins} + ${def.rewardCoins}` })
            .where(eq(schema.profile.id, 1));
        } else {
          await db.insert(schema.profile).values({ id: 1, coins: def.rewardCoins });
        }
      }
      ctx.invalidateQueries();
      const after = await db.select().from(schema.profile).limit(1);
      return {
        ok: true,
        coins: after[0]?.coins ?? def.rewardCoins,
        itemSummonUnlocked: true,
      };
    },
  }),

  summonCandidates: defineAction({
    description:
      "Checks whether a typed summon name belongs to fixed characters from more than one work (a name collision). When it does, returns the candidate cards with their work titles so the summon screen can float the titles above the summoning circle and let the player choose; otherwise returns an empty list and the summon proceeds normally.",
    request: z.object({ name: z.string().trim().min(1).max(96) }),
    response: z.object({
      candidates: z.array(z.object({
        name: z.string(), work: z.string(),
        ownedByOther: z.boolean(), // nda-world-unique-owner-v1 暗転表示用
      })),
      originalOwnedByOther: z.boolean(), // その名前のオリジナルが他所持か
    }),
    async handler(ctx, args) {
      const group = SUMMON_NAME_COLLISIONS[args.name];
      let base: { name: string; work: string }[] = [];
      if (group) {
        // Only fixed cards that really exist are offered; a
        // stale registry entry can never send the player to a
        // card the game cannot summon.
        const seenSpecies = new Set<string>();
        base = group.filter((c) => { const sp = generateFromName(c.name).appearance.species; if (!sp || seenSpecies.has(sp)) return false; seenSpecies.add(sp); return true; }); // nda-candidate-dedupe-v1 同じ実体を別作品として出さない
        if (base.length < 2) base = [];
      }
      if (base.length === 0) {
        // nda-world-unique-owner-v1: 固定カード候補が1枚だけでも
        // 候補選択を出す（オリジナル生成も選べるように）。
        const fixed = generateFromName(args.name);
        if (fixed.appearance.species) {
          base = [{ name: fixed.name, work: WORK_BY_SPECIES[fixed.appearance.species] ?? fixed.name.match(/[（(]([^）)]+)[）)]/)?.[1] ?? fixed.epithet ?? fixed.name }]; // nda-candidate-work-v2 作品名が無い分は二つ名で具体的に
        }
      }
      const candidates = await Promise.all(base.map(async (c) => ({
        ...c,
        ownedByOther: await isOwnedByOther(ctx, generateFromName(c.name)).catch(() => false),
      })));
      const originalOwnedByOther = base.length > 0
        ? await isOwnedByOther(ctx, {
            name: args.name, classId: "monster",
            appearance: { originalForced: true },
          }).catch(() => false)
        : false;
      return { candidates, originalOwnedByOther };
    },
  }),

  generateCard: defineAction({
    description:
      "Summons the character determined by the given name and adds it to the collection (returns the existing card if that name was already summoned). Exact aliases resolve directly; any other input is read by the game's AI, which judges whether the player means a specific character from a work (summoning that fixed SP card, even from a typo, alternate writing, nickname or description) or wants an original character created from the name. With mode \"item\" (unlocked by claiming the collect-10 quest) the summoned card is stored as an item card instead of a monster card.",
    request: z.object({ name: z.string().trim().min(1).max(96), mode: z.enum(["monster", "item"]).optional(), tutorialGrant: z.boolean().optional(), firstGender: z.enum(["male", "female"]).optional(), forceOriginal: z.boolean().optional(), customArtInstruction: z.string().trim().min(1).max(160).optional() }), // nda-orica-custom-art-v1 nda-world-unique-owner-v1
    response: z.object({
      card: cardSchema,
      alreadyOwned: z.boolean(),
      cpGained: z.number(),
      summonEnergy: z.number(),
      levelUp: expAwardSchema.nullable(),
    }),
    privileged: [privileged.readBundledArt],
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const mode = args.mode ?? "monster";
      if (args.tutorialGrant) await grantTutorialTickets(ctx);
      await requireEnergy(ctx);
      // nda-orica-layer-v1 (2027-01-02 未來指示): 初回オリカはダイヤル後
      // にその場で選び、通常時オリカは設定のオート／カスタムが効く。
      // どちらも指示は受け付け、固定カード（speciesあり）とSP段では
      // 付けない。仕様生成には渡さず、イラスト生成だけに使う。
      let customArtInstruction: string | undefined;
      if (mode === "monster" && args.customArtInstruction) {
        customArtInstruction = args.customArtInstruction.trim().slice(0, 160) || undefined;
      }
      // Every summon answer passes through here so a
      // Pokémon-human card always leaves with its dedicated
      // bundled illustration attached as artUrl.
      const finish = async (row0: CardRow, alreadyOwned: boolean) => {
        // nda-world-unique-owner-v1: 既存所持（移行前からの重複含む）
        // は削除せず、未記録なら自分の所有として記録するだけ。
        // 他プレイヤーが記録上の所有者でも既存所持はそのまま返す。
        if (alreadyOwned) {
          await claimCardOwnership(ctx, {
            name: row0.name, classId: row0.classId, appearance: row0.appearance,
          }, "owned-existing").catch(() => undefined);
        }
        // nda-ex-rare-v1 / nda-next-original-v1: EX化可能が稀(2%)
        // に出る。あいことば「へんしん/変身」「EX」で次に引く
        // オリジナルカードが確定する（EXイラスト同時適用）。
        let row = row0;
        if (mode === "monster" && row.classId !== "item") {
          try {
            const claimed = await claimedQuestKeys(ctx);
            const app = JSON.parse(row.appearance) as any;
            const isOriginal = !app.species;
            const patch: any = {};
            let appChanged = false;
            // nda-transform-new-only-v1: 所持済み再召喚では消費せず
            // 既存アビリティ（EX化済み含む）を上書きしない。
            if (isOriginal && !alreadyOwned && claimed.has("next-original-transform-v1")) {
              patch.abilityName = "覚醒";
              patch.abilityDesc = "HPが半分以下になると変身し、別のイラスト・ステータス・アビリティ・わざを持つ覚醒カードになる。残りHPは引き継ぐ。";
              await db.delete(schema.questClaims).where(eq(schema.questClaims.questKey, "next-original-transform-v1"));
            }
            if (isOriginal && claimed.has("next-original-ex-v1")) {
              app.exPossible = true; app.exArt = true; appChanged = true;
              await db.delete(schema.questClaims).where(eq(schema.questClaims.questKey, "next-original-ex-v1"));
            } else if (!alreadyOwned && !app.exPossible && Math.random() < 0.02) {
              app.exPossible = true; app.exArt = true; appChanged = true;
            }
            if (appChanged) patch.appearance = JSON.stringify(app);
            if (Object.keys(patch).length) {
              const upd = await db.update(schema.cards).set(patch).where(eq(schema.cards.id, row.id)).returning();
              if (upd[0]) row = upd[0];
            }
          } catch { /* フラグ処理失敗で召喚を止めない */ }
        }
        const card = await toCard(ctx, await attachBundledArt(ctx, row));
        const cpGained = alreadyOwned ? 0 : await awardCp(ctx, row.rarity);
        const summonEnergy = alreadyOwned ? (await readEnergy(ctx)).energy : await spendEnergy(ctx);
        // ガチャ新規入手で経験値 (nda-player-level-v1)
        const levelUp = alreadyOwned ? null : await awardPlayerExp(ctx, 15);
        return { card, alreadyOwned, cpGained, summonEnergy, levelUp };
      };
      // SP召喚は常時解放 (player request 2026-12-15): no quest gate.
      // Fixed characters summoned by an alias （ハンターハンター,
      // スタープラチナ…) are stored under the canonical name, so
      // an alias summon finds the card already owned instead of
      // adding a second copy under the alias.
      const name = ["ガラルのマスタード", "Mustard"].includes(args.name.trim()) ? "ガラルのマスタード" : canonicalNameFor(args.name); // nda-heroaca-99-v1
      // The あいことば limited card is not obtainable by name
      // summoning (player rule 2026-12-15): its name is
      // refused here, owned or not — the password is the
      // only door. (An already-owned copy stays in the
      // collection as usual.)
      if (isLimitedCardName(name) || isLimitedCardName(args.name)) {
        throw new Error("そのカードはあいことば限定だよ。その他→あいことばから入力してね");
      }
      // nda-world-unique-owner-v1: 候補選択で「オリジナルカードを
      // 生成」を選んだ場合。固定カードがある名前でも、その名前の
      // オリジナルとして生成する（決定的生成で全員同じデザイン）。
      if (args.forceOriginal && mode === "monster") {
        const typed = args.name.trim();
        const rows = (await db.select().from(schema.cards)
          .where(eq(schema.cards.name, typed)))
          .filter((r) => r.classId !== "item");
        const mine = rows.find((r) => {
          try {
            const a = JSON.parse(r.appearance) as { species?: string; originalForced?: boolean };
            return !!a.originalForced || !a.species;
          } catch { return true; }
        });
        if (mine) return finish(mine, true);
        if (rows[0]) {
          throw new Error(`固定カードの「${typed}」を持っているよ。同じ名前のオリジナルは一緒に持てないから、トレードか削除してからにしてね`);
        }
        let gen = generateOriginalCard(typed);
        gen = {
          ...gen,
          appearance: {
            ...gen.appearance,
            originalForced: true,
            ...(args.firstGender ? { gender: args.firstGender } : {}),
            ...(customArtInstruction ? { customArtInstruction } : {}), // nda-orica-custom-art-v1
          },
        } as GeneratedCard;
        const row = await insertGenerated(ctx, gen);
        ctx.invalidateQueries();
        return finish(row, false);
      }
      const existingRows = await db
        .select()
        .from(schema.cards)
        .where(eq(schema.cards.name, name));
      const existing = existingRows.filter((r) => rowMatchesMode(r, mode)); // nda-sp-same-name-v1
      if (existing[0]) {
        // nda-original-same-name-v1: 台帳未登録の所持オリジナルは
        // そのデザイン・絵を先勝ちで台帳へ入れ、以後同名は全員
        // 同じカードにする。台帳が既にあればそちらへ寄せる。
        if (
          existing[0].classId !== "item" &&
          !(JSON.parse(existing[0].appearance) as { gender?: string }).gender && // nda-first-gender-v1
          !generateFromName(existing[0].name).appearance.species
        ) {
          const r = existing[0];
          await registerCanonical(ctx, {
            name: r.name,
            cardJson: JSON.stringify(normalizeOriginalSkills({ // nda-original-skill-fix-v1
              name: r.name, epithet: r.epithet, classId: r.classId,
              elementId: r.elementId, rarity: r.rarity, hp: r.hp,
              atk: r.atk, intel: r.intel, def: r.def, spd: r.spd,
              skill1Name: r.skill1Name, skill1Power: r.skill1Power,
              skill1Desc: r.skill1Desc, skill1Element: r.skill1Element,
              skill2Name: r.skill2Name, skill2Power: r.skill2Power,
              skill2Desc: r.skill2Desc, skill2Element: r.skill2Element,
              abilityName: r.abilityName, abilityDesc: r.abilityDesc,
              subElementId: r.subElementId,
              appearance: JSON.parse(r.appearance),
              scene: JSON.parse(r.scene),
            })),
            artBlobKey: r.artBlobKey,
            source: "owned-original",
          }).catch(() => null);
        }
        const fresh = await upgradeToCanonical(
          ctx,
          await upgradeToFixed(ctx, existing[0]),
        );
        return finish(fresh, true);
      }
      // 風巻祭里 was renamed 風巻祭里（♂） (player spec
      // 2026-12-13): an already-owned row under the old name
      // is renamed and upgraded instead of minting a second
      // copy. Summoning 「風巻祭里」 still hits the ♂ form.
      if (name === "風巻祭里（♂）") {
        const legacy = (await db
          .select()
          .from(schema.cards)
          .where(eq(schema.cards.name, "風巻祭里"))).filter((r) => r.classId !== "item"); // nda-sp-same-name-v1
        if (legacy[0]) {
          const fresh = await upgradeToFixed(ctx, legacy[0]);
          return finish(fresh, true);
        }
      }
      // AI intent reading (this replaced fuzzy / near-miss
      // matching, which was abolished): when the typed name is
      // neither an exact alias nor an already-owned card, the
      // AI judges what the player means — a specific character
      // from a work they want to summon (SP), or an original
      // character they want created. A "character" verdict is
      // honoured only when the name the AI gives resolves to a
      // real fixed card, so a wrong guess can never mint the
      // wrong card; when the AI names a real character this
      // game has no fixed card for, the original is designed
      // from that corrected name instead of the raw input.
      let summonName = name;
      // 正規カード台帳: an original name that already has a
      // canonical AI design summons that very card — same
      // name, same card, on every device — with no new
      // design inference spent.
      if (
        mode === "monster" &&
        !args.firstGender && // nda-first-gender-v1 最初の1体は性別込みで個人固定、台帳の既存デザインに寄せない
        !generateFromName(name).appearance.species
      ) {
        const canonical = await getCanonical(ctx, name).catch(() => null);
        let canonicalGen = canonical
          ? canonicalDesignFromJson(canonical.cardJson, name)
          : null;
        // nda-orica-custom-art-v1: 仕様は台帳の自動仕様のまま、
        // イラスト指示だけをこのオリカへ付ける。
        if (canonicalGen && customArtInstruction && !canonicalGen.appearance.species) {
          canonicalGen = { ...canonicalGen, appearance: { ...canonicalGen.appearance, customArtInstruction } };
        }
        if (canonical && canonicalGen) {
          try {
            const row = await insertGenerated(ctx, canonicalGen, true);
            ctx.invalidateQueries();
            return finish(row, false);
          } catch (e) {
            if (isOwnedByOtherError(e)) throw e; // nda-world-unique-owner-v1
            const raced = (await db
              .select()
              .from(schema.cards)
              .where(eq(schema.cards.name, name))).filter((r) => rowMatchesMode(r, mode)); // nda-sp-same-name-v1
            if (raced[0]) return finish(raced[0], true);
            throw new Error("カードの保存に失敗しました");
          }
        }
      }
      // The intent reading and the AI character design run
      // concurrently: they used to run one after the other,
      // so an original summon sat on 召喚中 for both
      // inference waits in a row. The design is made from
      // the typed name; when the intent reading renames the
      // summon to a non-fixed character, the design is redone
      // from that name (the rarer path keeps the old cost).
      let aiCard: GeneratedCard | null = null;
      let aiCardFor: string | null = null;
      if (mode === "monster" && name === args.name.trim() && !generateFromName(name).appearance.species) {
        const [intent, designed] = await Promise.all([
          readSummonIntent(ctx, args.name),
          generateWithAi(ctx, name, args.firstGender), // nda-first-gender-v1
        ]);
        aiCard = designed;
        aiCardFor = name;
        if (intent?.kind === "character" && intent.name) {
          const canonical = canonicalNameFor(intent.name);
          const fixedGen = generateFromName(canonical);
          if (fixedGen.appearance.species) {
            const ownedFixed = (await db
              .select()
              .from(schema.cards)
              .where(eq(schema.cards.name, canonical))).filter((r) => r.classId !== "item"); // nda-sp-same-name-v1
            if (ownedFixed[0]) {
              const fresh = await upgradeToFixed(ctx, ownedFixed[0]);
              return finish(fresh, true);
            }
            try {
              const row = await insertGenerated(ctx, fixedGen);
              ctx.invalidateQueries();
              return finish(row, false);
            } catch (e) {
              if (isOwnedByOtherError(e)) throw e; // nda-world-unique-owner-v1
              const raced = (await db
                .select()
                .from(schema.cards)
                .where(eq(schema.cards.name, canonical))).filter((r) => r.classId !== "item"); // nda-sp-same-name-v1
              if (raced[0]) return finish(raced[0], true);
              throw new Error("カードの保存に失敗しました");
            }
          }
          // nda-original-same-name-v1: 固定カードでない場合は
          // AIの言い換え名に変えず、入力した名前そのままで
          // オリジナルを出す（全く同じ名前＝同じカード）。
        }
      }
      // Item summons never wait for the AI design: an item
      // card's face is its name, epithet and catalog effect,
      // so the deterministic design is all it needs — waiting
      // on inference here was what left item summons sitting
      // on 召喚中 long after the card had effectively been
      // decided, with the reveal never playing.
      if (mode === "monster" && aiCardFor !== summonName) {
        aiCard = await generateWithAi(ctx, summonName, args.firstGender); // nda-first-gender-v1
      }
      let gen = applySushiDesign(aiCard ?? generateFromName(summonName));
      // nda-first-gender-v1: AI設計が落ちた決定的フォールバックでも
      // 選んだ性別を appearance に固定し、絵生成へ渡す。固定カード
      // (species あり) には付けない。
      if (args.firstGender && mode === "monster" && !gen.appearance.species && !gen.appearance.gender) {
        gen = { ...gen, appearance: { ...gen.appearance, gender: args.firstGender } };
      }
      // nda-orica-custom-art-v1: 固定カードには付けない。オリカの絵だけ。
      if (customArtInstruction && mode === "monster" && !gen.appearance.species) {
        gen = { ...gen, appearance: { ...gen.appearance, customArtInstruction } };
      }
      if (mode === "item") {
        // Item summoning: the card joins the collection's item
        // album, so it is stored with the item class and no fixed
        // character art. Rarity spans N..LR (nda-sp-rarity-lr-v1):
        // high tiers are extremely rare, stronger names roll
        // them more often.
        gen = {
          ...gen,
          classId: "item",
          rarity: spRarityForCard(gen),
          appearance: { ...gen.appearance, species: "" },
        };
      }
      const aiDesigned =
        mode === "monster" && !!aiCard && aiCardFor === summonName;
      // nda-ff20261219-v1: 生成結果の正規名が所持済みなら新規保存
      // せず、その行を新仕様・新絵へ更新して返す。
      if (mode === "monster" && gen.name !== name) {
        const ownedGen = (await db
          .select()
          .from(schema.cards)
          .where(eq(schema.cards.name, gen.name))).filter((r) => r.classId !== "item"); // nda-sp-same-name-v1
        if (ownedGen[0]) return finish(await upgradeToFixed(ctx, ownedGen[0]), true);
      }
      try {
        let row = await insertGenerated(ctx, gen, aiDesigned);
        // nda-original-same-name-v1: オリジナルはAI設計でも
        // 決定的フォールバックでも、最初の1枚を台帳に登録して
        // 以後全員同じカードにする。登録レースで負けた場合は
        // 勝ったデザインへ自分の行も寄せる。
        if (mode === "monster" && !gen.appearance.species && !args.firstGender && !gen.appearance.customArtInstruction) { // nda-orica-custom-art-v1 カスタムオリカは台帳に入れない（他プレイヤーへ固定しない）
          await registerCanonical(ctx, {
            name: gen.name,
            cardJson: JSON.stringify(gen),
            source: aiDesigned ? "ai-design" : "deterministic-design",
          }).catch(() => null);
          row = await upgradeToCanonical(ctx, row);
        }
        // The illustration is NOT made here: generating the
        // picture inside the summon stretched every original
        // summon by the image model's whole runtime, which is
        // what made summoning take so long. The summon returns
        // as soon as the card itself is designed and stored;
        // the client fires generateCardArt in the background
        // and the card face waits in its art-pending state
        // (never the procedural placeholder sprite) until the
        // real picture lands and swaps in.
        ctx.invalidateQueries();
        return finish(row, false);
      } catch (e) {
        if (isOwnedByOtherError(e)) throw e; // nda-world-unique-owner-v1
        // nda-ff20261219-v1: 別名召喚で正規名の所持行と衝突した
        // 場合は正規名側を引いて更新して返す（保存失敗にしない）。
        const raced = (await db
          .select()
          .from(schema.cards)
          .where(eq(schema.cards.name, gen.name))).filter((r) => rowMatchesMode(r, mode)); // nda-sp-same-name-v1
        if (raced[0]) return finish(await upgradeToFixed(ctx, raced[0]), true);
        const raced2 = (await db
          .select()
          .from(schema.cards)
          .where(eq(schema.cards.name, summonName))).filter((r) => rowMatchesMode(r, mode)); // nda-sp-same-name-v1
        if (raced2[0]) return finish(raced2[0], true);
        throw new Error("カードの保存に失敗しました");
      }
    },
  }),

  ensureFixedCards: defineAction({
    description:
      "Re-syncs every fixed character already in the collection to its current fixed definition (stats, skills, elements, ability, appearance), keeping its serial, certificate and battle record. Cards that are not fixed characters are untouched, and fixed characters that have not been summoned yet are NOT added — the collection only ever holds cards the player actually summoned.",
    request: z.object({}),
    response: z.object({ registered: z.array(z.string()) }),
    privileged: [privileged.readBundledArt],
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const owned = await db.select().from(schema.cards);
      const registered: string[] = [];
      // 進化の秘宝 (2026-12-18): 所持済みの旧SPカード
      // 「進化の秘法」を新名へ移す (新名所持時は旧名の
      // ままでも効果は当たる)。
      if (
        owned.some((r) => r.name === "進化の秘法") &&
        !owned.some((r) => r.name === "進化の秘宝")
      ) {
        for (const row of owned) {
          if (row.name !== "進化の秘法") continue;
          await db
            .update(schema.cards)
            .set({ name: "進化の秘宝" })
            .where(eq(schema.cards.id, row.id));
          row.name = "進化の秘宝";
          registered.push(row.name);
        }
      }
      for (let row of owned) {
        if (row.classId === "item") continue; // nda-sp-rarity-lr-v1: SPカードを固定モンスター仕様へ寄せない
        // Batch-5 Pokémon-human cards first mirror their bundled
        // dedicated illustration into storage, so the re-sync
        // below preserves it instead of dropping it as drift.
        row = await attachBundledArt(ctx, row);
        const gen = fixedForRow(row);
        if (!gen.appearance.species) continue;
        // nda-fixed-ex-preserve-v1: EX化可能/EX化済みフラグを固定
        // 仕様同期で消さない。汎用EX化済みは通常仕様へ巻き戻さず
        // そのまま残す（ジェーンEXはfixedForRowがEX仕様を返す）。
        let rowApp: any = {};
        try { rowApp = JSON.parse(row.appearance); } catch { /* ignore */ }
        if (rowApp.exForm) continue;
        const exKeep: any = {};
        for (const k of ["exPossible", "exArt", "exForm", "exUnlocked", "exBase"]) {
          if (rowApp[k] !== undefined) exKeep[k] = rowApp[k];
        }
        const mergedAppearance = JSON.stringify({ ...gen.appearance, ...exKeep });
        // Fixed characters wear their built-in full-card art; a
        // generated illustration stored before the character became
        // fixed (or before its built-in art was replaced) would
        // shadow it forever, so a stored blob on a fixed card is
        // itself a sync drift and is dropped below. A "builtin-art/"
        // key is the exception: it holds the character's own
        // bundled illustration, so it counts as in-sync and is
        // preserved by the update below.
        if (
          // nda-ceruledge-art-v2: 旧絵blobを持つソウブレイズは
          // 同期済み扱いにせず、下の更新でartBlobKeyを消す。
          !(gen.appearance.species === "ceruledge" && row.artBlobKey) &&
          (!row.artBlobKey || row.artBlobKey.startsWith(BUNDLED_ART_KEY_PREFIX)) &&
          (row.name === gen.name || owned.some((r) => r.id !== row.id && r.name === gen.name)) &&
          row.epithet === gen.epithet &&
          row.classId === gen.classId &&
          row.elementId === gen.elementId &&
          row.rarity === strengthRarity(gen) &&
          row.hp === gen.hp &&
          row.atk === gen.atk &&
          row.intel === gen.intel &&
          row.def === gen.def &&
          row.spd === gen.spd &&
          row.skill1Name === gen.skill1Name &&
          row.skill1Power === gen.skill1Power &&
          row.skill1Desc === gen.skill1Desc &&
          row.skill1Element === gen.skill1Element &&
          row.skill2Name === gen.skill2Name &&
          row.skill2Power === gen.skill2Power &&
          row.skill2Desc === gen.skill2Desc &&
          row.skill2Element === gen.skill2Element &&
          row.abilityName === gen.abilityName &&
          row.abilityDesc === gen.abilityDesc &&
          row.subElementId === gen.subElementId &&
          row.appearance === mergedAppearance &&
          row.scene === JSON.stringify(gen.scene)
        ) {
          continue;
        }
        await db
          .update(schema.cards)
          .set({
            // nda-ff20261219-v1: 旧名の所持行は正規名へ移す
            // (ガウェイン（七つの大罪）→（黙示録の四騎士）等)。
            // 正規名の行が別に居る場合は衝突回避で旧名のまま。
            ...(gen.name !== row.name && !owned.some((r) => r.id !== row.id && r.name === gen.name)
              ? { name: gen.name }
              : {}),
            epithet: gen.epithet,
            classId: gen.classId,
            elementId: gen.elementId,
            rarity: strengthRarity(gen),
            hp: gen.hp,
            atk: gen.atk,
            intel: gen.intel,
            def: gen.def,
            spd: gen.spd,
            skill1Name: gen.skill1Name,
            skill1Power: gen.skill1Power,
            skill1Desc: gen.skill1Desc,
            skill1Element: gen.skill1Element,
            skill2Name: gen.skill2Name,
            skill2Power: gen.skill2Power,
            skill2Desc: gen.skill2Desc,
            skill2Element: gen.skill2Element,
            abilityName: gen.abilityName,
            abilityDesc: gen.abilityDesc,
            subElementId: gen.subElementId,
            appearance: mergedAppearance,
            scene: JSON.stringify(gen.scene),
            artBlobKey:
              gen.appearance.species !== "ceruledge" &&
              row.artBlobKey?.startsWith(BUNDLED_ART_KEY_PREFIX)
                ? row.artBlobKey
                : null,
          })
          .where(eq(schema.cards.id, row.id));
        registered.push(row.name);
      }
      if (registered.length) ctx.invalidateQueries();
      return { registered };
    },
  }),

  generateCardArt: defineAction({
    description:
      "Gives the card its full-scene illustration and stores it under the card (once — later calls return the stored picture, so the same name always shows the same art). Original cards first take the best-matching unused illustration from the pre-made original art box (claimed for that name forever, never reused for another name); only when the box has no good match is a new picture generated: the first free generator is called from the player device itself where possible (clientGenerate), then Cloudflare Workers AI, then AI Horde. Fixed characters carry built-in art and return null.",
    request: z.object({
      id: z.number().int().positive(),
      // Generation stage after the art box: omitted/"primary"
      // = Muse generation, or clientGenerate=true on the
      // standalone server so the device calls the first free
      // generator itself; "cloudflare" = second generator;
      // "last" = AI Horde, then server-side free service.
      stage: z.enum(["primary", "cloudflare", "last", "box"]).optional(), // nda-orica-art-reliable-v1
      variant: z.number().int().min(0).max(9).optional(),
    }),
    response: z.object({
      artUrl: z.string().nullable(),
      needsDot: z.boolean(),
      clientGenerate: z.boolean(),
    }),
    privileged: [privileged.readBundledArt, privileged.readGeneratorEnv],
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.cards)
        .where(eq(schema.cards.id, args.id))
        .limit(1);
      const row = rows[0];
      if (!row) throw new Error("カードが見つかりません");
      // Item cards with catalog art never reach here (the
      // client gate returns first); an item without catalog
      // art gets a real generated illustration of the item
      // itself, awaited the same way — never a stand-in.
      // A Pokémon-human card whose bundled illustration
      // has been mirrored into storage serves that picture.
      // nda-ceruledge-art-v2: 旧blobを返さず、下の固定
      // カード判定でartUrlなし (新絵はFULL_CARD_ART) にする。
      if (
        row.artBlobKey?.startsWith(BUNDLED_ART_KEY_PREFIX) &&
        generateFromName(row.name).appearance.species !== "ceruledge"
      ) {
        return { artUrl: await ctx.blobs.getUrl(row.artBlobKey), needsDot: false, clientGenerate: false };
      }
      // Fixed characters (ピカチュウなど) ship with built-in full-card
      // art, so there is nothing to generate for them — and a stale
      // generated picture stored earlier must never shadow it.
      const fixed = generateFromName(row.name);
      if (row.classId !== "item" && fixed.appearance.species) {
        return { artUrl: null, needsDot: false, clientGenerate: false };
      }
      if (row.artBlobKey) {
        return {
          artUrl: await ctx.blobs.getUrl(row.artBlobKey),
          needsDot: isRawFreeArtKey(row.artBlobKey),
          clientGenerate: false,
        };
      }
      // nda-orica-art-reliable-v1: 箱絵最終手段。全生成が枯れた
      // クライアントだけが呼ぶ。条件を緩めた箱の実絵で進める。
      if (args.stage === "box") {
        const boxedLast = await claimBoxArt(ctx, row, true);
        if (boxedLast?.artBlobKey) {
          ctx.invalidateQueries();
          return { artUrl: await artKeyUrl(ctx, boxedLast.artBlobKey), needsDot: isRawFreeArtKey(boxedLast.artBlobKey), clientGenerate: false };
        }
        return { artUrl: null, needsDot: false, clientGenerate: false };
      }
      // nda-orica-custom-art-v1: カスタム初回オリカは台帳絵・箱絵を
      // 使わず、指示入りの絵を生成する。
      let hasCustomArt = false;
      try { hasCustomArt = !!(JSON.parse(row.appearance) as { customArtInstruction?: string }).customArtInstruction; } catch { /* ignore */ }
      // 正規カード台帳 first: if this name was already
      // registered (device-generated card integrated via QR /
      // online / upload), its canonical illustration is the
      // shared one for everyone — duplicates are discarded.
      const canonical = hasCustomArt ? null : await getCanonical(ctx, row.name);
      if (canonical?.artBlobKey) {
        const db2 = ctx.db<typeof schema>();
        await db2
          .update(schema.cards)
          .set({ artBlobKey: canonical.artBlobKey })
          .where(eq(schema.cards.id, row.id));
        ctx.invalidateQueries();
        return {
          artUrl: await artKeyUrl(ctx, canonical.artBlobKey),
          needsDot: isRawFreeArtKey(canonical.artBlobKey),
          clientGenerate: false,
        };
      }
      // オリジナルイラスト箱 first: a matching unused pre-made
      // illustration is claimed for this name instead of
      // generating a new picture. Generation below is only
      // for names the box cannot cover.
      const boxed = hasCustomArt ? null : await claimBoxArt(ctx, row); // nda-orica-custom-art-v1
      if (boxed?.artBlobKey) {
        // nda-original-same-name-v1: 箱絵も台帳へ。先に登録
        // された絵があればそちらが正で、自分の行も寄せる。
        let boxedKey = boxed.artBlobKey;
        if (row.classId !== "item") {
          const canonicalArt = await registerCanonical(ctx, {
            name: row.name,
            cardJson: JSON.stringify(await toCard(ctx, boxed)),
            artBlobKey: boxed.artBlobKey,
            source: "art-box",
          }).catch(() => null);
          if (canonicalArt?.artBlobKey) boxedKey = canonicalArt.artBlobKey;
          if (boxedKey !== boxed.artBlobKey) {
            const db2 = ctx.db<typeof schema>();
            await db2.update(schema.cards).set({ artBlobKey: boxedKey }).where(eq(schema.cards.id, row.id));
          }
        }
        ctx.invalidateQueries();
        return {
          artUrl: await artKeyUrl(ctx, boxedKey),
          needsDot: isRawFreeArtKey(boxedKey),
          clientGenerate: false,
        };
      }
      const { row: withArt, clientGenerate } = await generateAndStoreArt(
        ctx,
        row,
        args.stage ?? "primary",
        args.variant ?? 0,
      );
      if (!withArt.artBlobKey) {
        return { artUrl: null, needsDot: false, clientGenerate };
      }
      // nda-original-same-name-v1: 生成絵はAI設計かどうか
      // によらず台帳へ（最初の絵が正）。レースで負けたら
      // 勝った絵へ自分の行も寄せて返す。
      let finalArtKey = withArt.artBlobKey;
      if (row.classId !== "item" && !hasCustomArt) { // nda-orica-custom-art-v1
        const canonicalArt = await registerCanonical(ctx, {
          name: row.name,
          cardJson: JSON.stringify(await toCard(ctx, withArt)),
          artBlobKey: withArt.artBlobKey,
          source: "generated-art",
        }).catch(() => null);
        if (canonicalArt?.artBlobKey) finalArtKey = canonicalArt.artBlobKey;
        if (finalArtKey !== withArt.artBlobKey) {
          const db2 = ctx.db<typeof schema>();
          await db2.update(schema.cards).set({ artBlobKey: finalArtKey }).where(eq(schema.cards.id, row.id));
        }
      }
      ctx.invalidateQueries();
      return {
        artUrl: await artKeyUrl(ctx, finalArtKey),
        needsDot: isRawFreeArtKey(finalArtKey),
        clientGenerate: false,
      };
    },
  }),

  saveCardArt: defineAction({
    description:
      "Stores the client's dot-art-finished illustration (WebP/PNG data URL) as the card's picture and integrates it into the canonical registry: the first illustration registered for a normalized name becomes the shared canonical one (validated for format, dimensions and size, hashed for dedupe, stored once — in external object storage when configured); later duplicates are discarded and the canonical picture is returned instead.",
    request: z.object({
      id: z.number().int().positive(),
      dataUrl: z.string().min(100).max(4_000_000),
    }),
    response: z.object({ artUrl: z.string().nullable() }),
    privileged: [privileged.putCanonicalArt],
    async handler(ctx, args) {
      const match =
        /^data:image\/(png|webp|jpeg);base64,([A-Za-z0-9+/=]+)$/.exec(args.dataUrl);
      if (!match?.[2]) throw new Error("イラストの形式が正しくありません");
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.cards)
        .where(eq(schema.cards.id, args.id))
        .limit(1);
      const row = rows[0];
      if (!row) throw new Error("カードが見つかりません");
      const bytes = Uint8Array.from(atob(match[2]), (c) => c.charCodeAt(0));
      const validated = validateArtBytes(bytes);
      if (!validated) throw new Error("イラストのサイズ・形式が基準を満たしていません");
      const hash = await sha256Hex(bytes);
      // nda-orica-custom-art-v1: カスタム絵は個人の初回オリカ用。
      // 台帳の既存絵で捨てず、台帳へも登録しない。
      let hasCustomArt = false;
      try { hasCustomArt = !!(JSON.parse(row.appearance) as { customArtInstruction?: string }).customArtInstruction; } catch { /* ignore */ }
      // Canonical first-wins: a different picture already
      // registered for this name stands; this upload is a
      // duplicate and is discarded.
      const existing = hasCustomArt ? null : await getCanonical(ctx, row.name); // nda-orica-custom-art-v1
      if (existing?.artBlobKey && existing.artHash !== hash) {
        await db
          .update(schema.cards)
          .set({ artBlobKey: existing.artBlobKey })
          .where(eq(schema.cards.id, row.id));
        ctx.invalidateQueries();
        return { artUrl: await artKeyUrl(ctx, existing.artBlobKey) };
      }
      // One canonical copy per name, deduped by hash.
      // External object storage (R2 etc.) when configured,
      // built-in blob storage otherwise.
      const ext = validated.format === "jpeg" ? "jpg" : validated.format;
      const objectKey = `canonical-art/${hash}.${ext}`;
      let artKey: string;
      try {
        const put = await ctx.executePrivileged(privileged.putCanonicalArt, {
          key: objectKey,
          dataBase64: match[2],
          contentType: `image/${validated.format}`,
        });
        artKey = put.url ? `ext:${put.url}` : objectKey;
      } catch {
        artKey = objectKey;
      }
      if (!artKey.startsWith("ext:")) {
        await ctx.blobs.put(artKey, bytes, {
          contentType: `image/${validated.format}`,
        });
      }
      // nda-original-same-name-v1: アップロード絵も台帳へ。
      const canonical =
        row.classId !== "item" && !hasCustomArt
          ? await registerCanonical(ctx, {
              name: row.name,
              cardJson: JSON.stringify(await toCard(ctx, row)),
              artBlobKey: artKey,
              artHash: hash,
              source: "upload",
            })
          : null;
      const finalKey = canonical?.artBlobKey ?? artKey;
      await db
        .update(schema.cards)
        .set({ artBlobKey: finalKey })
        .where(eq(schema.cards.id, row.id));
      ctx.invalidateQueries();
      return { artUrl: await artKeyUrl(ctx, finalKey) };
    },
  }),

  importCard: defineAction({
    description:
      "Imports another player's card from the payload carried by its QR exchange code and adds it to the collection; returns alreadyOwned (and adds nothing) when a card with that name is already owned.",
    request: z.object({ card: fighterSchema }),
    response: z.object({
      card: cardSchema,
      alreadyOwned: z.boolean(),
      cpGained: z.number(),
      summonEnergy: z.number(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const f = args.card;
      const name = f.name.trim();
      if (!name) throw new Error("コードが正しくありません");
      // The あいことば limited card cannot be copied in by
      // code either; the password is the only door.
      if (isLimitedCardName(name)) {
        throw new Error("そのカードはあいことば限定だよ");
      }
      const existing = (await db
        .select()
        .from(schema.cards)
        .where(eq(schema.cards.name, name))).filter((r) => rowMatchesMode(r, String((f as any).classId ?? "") === "item" ? "item" : "monster")); // nda-sp-same-name-v1
      if (existing[0]) return { card: await toCard(ctx, existing[0]), alreadyOwned: true, cpGained: 0, summonEnergy: (await readEnergy(ctx)).energy };
      await requireEnergy(ctx);
      // The payload comes from another player's card, so every field is
      // sanitized/clamped exactly like an AI design before it is stored.
      const color = (v: string, fb: string) => (HEX.test(v) ? v : fb);
      // こうげき is capped at 40 for every card, however it is made.
      const atk = clampInt(f.atk, 1, 40);
      const knownSpecies = ["pikachu", "satoshi", "bulbasaur", "ivysaur", "venusaur", "charmander", "charmeleon", "charizard", "squirtle", "wartortle", "blastoise", "chikorita", "bayleef", "meganium", "cyndaquil", "quilava", "typhlosion", "totodile", "croconaw", "feraligatr", "sentret", "furret", "hoothoot", "noctowl", "ledyba", "ledian", "spinarak", "ariados", "crobat", "chinchou", "lanturn", "pichu", "cleffa", "igglybuff", "togepi", "togetic", "togekiss", "natu", "xatu", "mareep", "flaaffy", "ampharos", "bellossom", "marill", "azumarill", "sudowoodo", "politoed", "hoppip", "skiploom", "jumpluff", "aipom", "ambipom", "sunkern", "sunflora", "yanma", "yanmega", "wooper", "pwooper", "quagsire", "espeon", "umbreon", "murkrow", "honchkrow", "slowking", "gslowking", "misdreavus", "mismagius", "unown", "wobbuffet", "girafarig", "farigiraf", "pineco", "forretress", "dunsparce", "dudunsparce", "gligar", "gliscor", "steelix", "snubbull", "granbull", "qwilfish", "hqwilfish", "overqwil", "scizor", "shuckle", "heracross", "sneasel", "hsneasel", "weavile", "teddiursa", "ursaring", "ursaluna", "slugma", "magcargo", "swinub", "piloswine", "mamoswine", "corsola", "gcorsola", "remoraid", "octillery", "delibird", "mantine", "skarmory", "houndour", "houndoom", "kingdra", "phanpy", "donphan", "porygon2", "porygonz", "stantler", "wyrdeer", "smeargle", "tyrogue", "hitmontop", "smoochum", "elekid", "magby", "miltank", "blissey", "raikou", "entei", "suicune", "larvitar", "pupitar", "tyranitar", "lugia", "kanari", "luida", "poporo", "fuura", "hooh", "celebi", "treecko", "grovyle", "sceptile", "torchic", "combusken", "blaziken", "mudkip", "marshtomp", "swampert", "poochyena", "mightyena", "zigzagoon", "linoone", "gzigzagoon", "glinoone", "obstagoon", "wurmple", "silcoon", "beautifly", "cascoon", "dustox", "lotad", "lombre", "ludicolo", "seedot", "nuzleaf", "shiftry", "taillow", "swellow", "wingull", "pelipper", "ralts", "kirlia", "gardevoir", "gallade", "surskit", "masquerain", "shroomish", "breloom", "slakoth", "vigoroth", "slaking", "nincada", "ninjask", "shedinja", "whismur", "loudred", "exploud", "makuhita", "hariyama", "azurill", "nosepass", "probopass", "skitty", "delcatty", "sableye", "mawile", "aron", "lairon", "aggron", "meditite", "medicham", "electrike", "manectric", "plusle", "minun", "volbeat", "illumise", "roselia", "roserade", "gulpin", "swalot", "carvanha", "sharpedo", "wailmer", "wailord", "numel", "camerupt", "torkoal", "spoink", "grumpig", "spinda", "trapinch", "vibrava", "flygon", "cacnea", "cacturne", "swablu", "altaria", "zangoose", "seviper", "lunatone", "solrock", "barboach", "whiscash", "corphish", "crawdaunt", "baltoy", "claydol", "lileep", "cradily", "anorith", "armaldo", "feebas", "milotic", "castform", "kecleon", "shuppet", "banette", "duskull", "dusclops", "dusknoir", "tropius", "chimecho", "absol", "wynaut", "snorunt", "glalie", "froslass", "spheal", "sealeo", "walrein", "clamperl", "huntail", "gorebyss", "relicanth", "luvdisc", "bagon", "shelgon", "salamence", "beldum", "metang", "regirock", "regice", "registeel", "latias", "latios", "kyogre", "groudon", "rayquaza", "jirachi", "deoxys", "mateo", "raichu", "pidgey", "pidgeotto", "pidgeot", "rattata", "raticate", "caterpie", "metapod", "butterfree", "spearow", "fearow", "weedle", "kakuna", "beedrill", "ekans", "arbok", "koffing", "weezing", "sandshrew", "sandslash", "nidoranf", "nidoranm", "nidorino", "nidorina", "nidoqueen", "nidoking", "asandshrew", "asandslash", "clefairy", "clefable", "vulpix", "ninetales", "avulpix", "aninetales", "jigglypuff", "wigglytuff", "zubat", "golbat", "oddish", "gloom", "vileplume", "paras", "parasect", "venonat", "venomoth", "diglett", "dugtrio", "adiglett", "adugtrio", "meowth", "persian", "ameowth", "apersian", "psyduck", "golduck", "mankey", "primeape", "growlithe", "hgrowlithe", "arcanine", "harcanine", "poliwag", "poliwhirl", "poliwrath", "abra", "kadabra", "alakazam", "machop", "machoke", "machamp", "bellsprout", "weepinbell", "victreebel", "tentacool", "tentacruel", "geodude", "ageodude", "graveler", "agraveler", "golem", "agolem", "ponyta", "rapidash", "gponyta", "grapidash", "slowpoke", "gslowpoke", "slowbro", "gslowbro", "magnemite", "magneton", "farfetchd", "gfarfetchd", "doduo", "dodrio", "seel", "dewgong", "grimer", "agrimer", "muk", "amuk", "shellder", "cloyster", "gastly", "haunter", "gengar", "onix", "drowzee", "hypno", "krabby", "kingler", "voltorb", "hvoltorb", "electrode", "helectrode", "exeggcute", "exeggutor", "aexeggutor", "cubone", "marowak", "amarowak", "hitmonlee", "hitmonchan", "lickitung", "gweezing", "rhyhorn", "rhydon", "chansey", "tangela", "kangaskhan", "horsea", "seadra", "goldeen", "seaking", "staryu", "starmie", "mrmime", "gmrmime", "scyther", "jynx", "electabuzz", "magmar", "pinsir", "tauros", "ptauroscombat", "ptaurosblaze", "ptaurosaqua", "magikarp", "gyarados", "lapras", "ditto", "eevee", "vaporeon", "jolteon", "flareon", "porygon", "omanyte", "omastar", "kabuto", "kabutops", "aerodactyl", "snorlax", "articuno", "garticuno", "zapdos", "gzapdos", "moltres", "gmoltres", "dratini", "dragonair", "dragonite", "mewtwo", "mew", "armoredmewtwo", "saitama", "doraemon", "kirby", "tornadus", "mimikyu", "goku", "slime", "yusha", "yusha11", "noctis", "ayanokoji", "lusamine", "hunter", "link", "hanakappa", "metagross", "nana", "hanako", "terrakion", "duo", "jibanyan", "whisper", "buchinyan", "keita", "futon", "mokou", "hanjou", "takada", "enderdragon", "jotaro", "kakyoin", "gon", "musashi", "ganryu", "turtwig", "grotle", "torterra", "chimchar", "monferno", "infernape", "piplup", "prinplup", "empoleon", "starly", "staravia", "staraptor", "bidoof", "bibarel", "kricketot", "kricketune", "shinx", "luxio", "luxray", "budew", "cranidos", "rampardos", "shieldon", "bastiodon", "burmy", "wormadam", "mothim", "combee", "vespiquen", "pachirisu", "buizel", "floatzel", "cherubi", "cherrim", "shellos", "gastrodon", "drifloon", "drifblim", "buneary", "lopunny", "glameow", "purugly", "chingling", "stunky", "skuntank", "bronzor", "bronzong", "bonsly", "mimejr", "happiny", "chatot", "spiritomb", "gible", "gabite", "garchomp", "munchlax", "riolu", "lucario", "hippopotas", "hippowdon", "skorupi", "drapion", "croagunk", "toxicroak", "finneon", "lumineon", "snover", "abomasnow", "magnezone", "lickilicky", "rhyperior", "tangrowth", "electivire", "magmortar", "leafeon", "glaceon", "rotom", "uxie", "mesprit", "azelf", "dialga", "palkia", "heatran", "regigigas", "giratina", "cresselia", "phione", "manaphy", "darkrai", "shaymin", "arceus", "victini", "snivy", "servine", "serperior", "tepig", "pignite", "emboar", "oshawott", "dewott", "samurott", "hsamurott", "patrat", "watchog", "lillipup", "herdier", "stoutland", "purrloin", "liepard", "pansage", "simisage", "pansear", "simisear", "panpour", "simipour", "munna", "musharna", "pidove", "tranquill", "unfezant", "blitzle", "zebstrika", "roggenrola", "boldore", "gigalith", "woobat", "swoobat", "drilbur", "excadrill", "audino", "timburr", "gurdurr", "conkeldurr", "tympole", "palpitoad", "seismitoad", "throh", "sawk", "sewaddle", "swadloon", "leavanny", "venipede", "whirlipede", "scolipede", "cottonee", "whimsicott", "petilil", "lilligant", "hlilligant", "basculin", "basculegion", "sandile", "krokorok", "krookodile", "darumaka", "darmanitan", "gdarumaka", "gdarmanitan", "maractus", "dwebble", "crustle", "scraggy", "scrafty", "sigilyph", "yamask", "cofagrigus", "gyamask", "runerigus", "tirtouga", "carracosta", "archen", "archeops", "trubbish", "garbodor", "zorua", "zoroark", "hzorua", "hzoroark", "minccino", "cinccino", "gothita", "gothorita", "gothitelle", "solosis", "duosion", "reuniclus", "ducklett", "swanna", "vanillite", "vanillish", "vanilluxe", "deerling", "sawsbuck", "emolga", "karrablast", "escavalier", "foongus", "amoonguss", "frillish", "jellicent", "alomomola", "joltik", "galvantula", "ferroseed", "ferrothorn", "klink", "klang", "klinklang", "tynamo", "eelektrik", "eelektross", "elgyem", "beheeyem", "litwick", "lampent", "chandelure", "axew", "fraxure", "haxorus", "cubchoo", "beartic", "cryogonal", "shelmet", "accelgor", "stunfisk", "gstunfisk", "mienfoo", "mienshao", "druddigon", "golett", "golurk", "pawniard", "bisharp", "kingambit", "bouffalant", "rufflet", "braviary", "hbraviary", "vullaby", "mandibuzz", "heatmor", "durant", "deino", "zweilous", "hydreigon", "larvesta", "volcarona", "cobalion", "virizion", "thundurus", "landorus", "reshiram", "zekrom", "kyurem", "calyrex", "spectrier", "glastrier", "keldeo", "meloetta", "genesect", "chespin", "quilladin", "chesnaught", "fennekin", "braixen", "delphox", "froakie", "frogadier", "greninja", "bunnelby", "diggersby", "fletchling", "fletchinder", "talonflame", "scatterbug", "spewpa", "vivillon", "litleo", "pyroar", "flabebe", "floette", "florges", "skiddo", "gogoat", "pancham", "pangoro", "furfrou", "espurr", "meowstic", "honedge", "doublade", "aegislash", "spritzee", "aromatisse", "swirlix", "slurpuff", "inkay", "malamar", "binacle", "barbaracle", "skrelp", "dragalge", "clauncher", "clawitzer", "helioptile", "heliolisk", "tyrunt", "tyrantrum", "amaura", "aurorus", "sylveon", "hawlucha", "dedenne", "carbink", "goomy", "sliggoo", "goodra", "hgoodra", "klefki", "phantump", "trevenant", "pumpkaboo", "gourgeist", "bergmite", "avalugg", "havalugg", "noibat", "noivern", "xerneas", "yveltal", "zygarde", "diancie", "hoopa", "volcanion", "rowlet", "dartrix", "decidueye", "hdecidueye", "litten", "torracat", "incineroar", "popplio", "brionne", "primarina", "pikipek", "trumbeak", "toucannon", "yungoos", "gumshoos", "grubbin", "charjabug", "vikavolt", "crabrawler", "crabominable", "oricorio", "cutiefly", "ribombee", "rockruff", "lycanrocmidday", "lycanrocmidnight", "lycanrocdusk", "wishiwashi", "mareanie", "toxapex", "mudbray", "mudsdale", "dewpider", "araquanid", "fomantis", "lurantis", "morelull", "shiinotic", "salandit", "salazzle", "stufful", "bewear", "bounsweet", "steenee", "tsareena", "comfey", "oranguru", "passimian", "wimpod", "golisopod", "sandygast", "palossand", "pyukumuku", "typenull", "silvally", "minior", "komala", "turtonator", "togedemaru", "bruxish", "drampa", "dhelmise", "jangmoo", "hakamoo", "kommoo", "tapukoko", "tapulele", "tapubulu", "tapufini", "cosmog", "cosmoem", "solgaleo", "lunala", "nihilego", "buzzwole", "pheromosa", "xurkitree", "celesteela", "kartana", "guzzlord", "necrozma", "magearna", "marshadow", "grookey", "thwackey", "rillaboom", "scorbunny", "raboot", "cinderace", "sobble", "drizzile", "inteleon", "skwovet", "greedent", "rookidee", "corvisquire", "corviknight", "blipbug", "dottler", "orbeetle", "nickit", "thievul", "gossifleur", "eldegoss", "wooloo", "dubwool", "chewtle", "drednaw", "yamper", "boltund", "rolycoly", "carkol", "coalossal", "applin", "flapple", "appletun", "silicobra", "sandaconda", "cramorant", "arrokuda", "barraskewda", "toxel", "toxtricity", "sizzlipede", "centiskorch", "clobbopus", "grapploct", "sinistea", "polteageist", "hatenna", "hattrem", "hatterene", "impidimp", "morgrem", "grimmsnarl", "perrserker", "cursola", "sirfetchd", "mrrime", "milcery", "alcremie", "falinks", "pincurchin", "snom", "frosmoth", "stonjourner", "eiscue", "indeedee", "morpeko", "cufant", "copperajah", "duraludon", "archaludon", "dreepy", "drakloak", "dragapult", "zacian", "zamazenta", "eternatus", "kubfu", "urshifu", "zarude", "gmeowth", "gsandslash", "gninetales", "ultranecrozma", "sprigatito", "floragato", "meowscarada", "fuecoco", "crocalor", "skeledirge", "quaxly", "quaxwell", "quaquaval", "lechonk", "oinkologne", "tarountula", "spidops", "nymble", "lokix", "pawmi", "pawmo", "pawmot", "tandemaus", "maushold", "fidough", "dachsbun", "smoliv", "dolliv", "arboliva", "squawkabilly", "nacli", "naclstack", "garganacl", "charcadet", "armarouge", "ceruledge", "tadbulb", "bellibolt", "wattrel", "kilowattrel", "maschiff", "mabosstiff", "shroodle", "grafaiai", "bramblin", "brambleghast", "toedscool", "toedscruel", "klawf", "capsakid", "scovillain", "rellor", "rabsca", "flittle", "espathra", "tinkatink", "tinkatuff", "tinkaton", "wiglett", "wugtrio", "bombirdier", "finizen", "palafin", "varoom", "revavroom", "cyclizar", "orthworm", "glimmet", "glimmora", "greavard", "houndstone", "flamigo", "cetoddle", "cetitan", "veluza", "dondozo", "tatsugiri", "annihilape", "clodsire", "greattusk", "screamtail", "brutebonnet", "fluttermane", "slitherwing", "sandyshocks", "irontreads", "ironbundle", "ironhands", "ironjugulis", "ironmoth", "ironthorns", "frigibax", "arctibax", "baxcalibur", "gimmighoul", "gholdengo", "wochien", "chienpao", "tinglu", "chiyu", "roaringmoon", "ironvaliant", "koraidon", "miraidon", "walkingwake", "ironleaves", "poltchageist", "sinistcha", "dipplin", "hydrapple", "pecharunt", "ogerpon", "okidogi", "munkidori", "fezandipiti", "terapagos", "pomuken", "miori", "haburou", "ranma", "ranmaonna", "akane", "shampoo", "ryoga", "ukyo", "tatewaki", "mousse", "happosai", "genma", "takopi", "shizuka", "marina", "naoki", "genos", "king", "garou", "tatsumaki", "fubuki", "mumen", "bang", "atomic", "shinji", "rei", "asuka", "kaworu", "misato", "gendo", "eva01", "eva02", "kizunaai", "mito", "pekora", "houshou", "shirakami", "suisei", "miko", "korone", "samanosuke", "jubei", "jacques", "kaede", "nobunaga", "hideyoshi", "rathalos", "rathian", "tigrex", "nargacuga", "zinogre", "fatalis", "saiki", "nendou", "kaidou", "teruhashi", "kuboyasu", "toritsuka", "harry", "ron", "hermione", "neville", "ganyu", "dumbledore", "snape", "voldemort", "draco", "hagrid", "maomao", "jinshi", "gaoshun", "gyokuyou", "rifa", "shaoran", "rihaku", "rouran", "mario", "luigi", "peach", "bowser", "yoshi", "donkeykong", "wario", "kinopio", "chiikawa", "hachiware", "usagi", "momonga", "kurimanju", "shisa", "rakko", "furuhonya", "ryuou", "zoma", "baramos", "pisaro", "estark", "terry", "arena", "clift", "nogi", "nozaki", "drum", "beki", "nokoru", "jamine", "kurosu", "shinjo", "zelda", "ganondorf", "midna", "tetra", "mipha", "urbosa", "impa", "shin", "eisei", "ouki", "kyoukai", "riboku", "kanki", "youtanwa", "karyouten", "sugimoto", "asirpa", "shiraishi", "ogata", "hijikata", "tsurumi", "tanigaki", "tsukishima", "eren", "mikasa", "armin", "levi", "erwin", "hange", "sasha", "reiner", "drmikado", "drmasaomi", "dranri", "drizaya", "drshizuo", "drcelty", "drshinra", "drerika", "drkyohei", "drwalker", "drsaburo", "drchikage", "drkururi", "drmairu", "drakane", "drshingen", "drsimon", "drtom", "drruri", "drmika", "draoba", "drkanra", "drran", "drkinnosuke", "dryodogiri", "drmikiya", "drmiei", "drkasuka", "drmimizu", "dregor", "drsloan", "drvarona", "drmax", "drnamie", "drseiji", "drharuna", "drnasujima", "drsaki", "drakabayashi", "drdennis", "dremilia", "owtracer", "owreaper", "owwidow", "owpharah", "owreinhardt", "owmercy", "owhanzo", "owtorbjorn", "owdva", "owmei", "owgenji", "owhog", "owjunkrat", "owzenyatta", "owsymmetra", "owbastion", "owzarya", "owcassidy", "owsoldier", "owlucio", "owwinston", "owsombra", "owdoomfist", "owana", "oworisa", "owmoira", "owbrigitte", "owball", "owashe", "owbaptiste", "owsigma", "owecho", "owsojourn", "owjunkerqueen", "owkiriko", "owramattra", "owlifeweaver", "owillari", "owmauga", "owventure", "owjuno", "owhazard", "vlbrimstone", "vlviper", "vlomen", "vlkilljoy", "vlcypher", "vlsova", "vlsage", "vlphoenix", "vlreyna", "vlraze", "vljett", "vlbreach", "vlskye", "vlyoru", "vlastra", "vlkayo", "vlchamber", "vlneon", "vlfade", "vlharbor", "vlgekko", "vldeadlock", "vliso", "vlclove", "vlvyse", "vltejo", "vlwaylay", "vlveto", "vlwingman", "vldizzy", "vlthrash", "vlmosh", "rkbojji", "rkkage", "rkdaida", "rkhiling", "rkbosse", "rkdomas", "rkbebin", "rkapeas", "rkdorshe", "rkhokuro", "rkmitsumata", "rkdespa", "rkdesha", "rkouken", "rkmiranjo", "rkgigan", "rksheena", "rksatun", "rkann", "rksorii", "rkcaptain", "rkblack", "rkred", "rkbaba", "rkgesler", "rkfren", "rkmajin", "rkpoise", "hghikaru", "hgsai", "hgakira", "hgkoyo", "hgogata", "hgkuwabara", "hgmorishita", "hgwaya", "hgisumi", "hgochi", "hghonda", "hgnase", "hgfukui", "hgsaeki", "hgmashiba", "hgashiwara", "hgkurata", "hgyashiro", "hgtsubaki", "hgkadowaki", "hgshinoda", "hgshirakawa", "hghidaka", "hgkaga", "hgmitani", "hgakari", "hgtsutsui", "hgkaneko", "hgkishimoto", "hgyoshiko", "hgyoon", "hgichikawa", "hgakiko", "hgmitsuko", "hgheihachi", "hgakiyama", "hghong", "hgahn", "hgko", "hgleping", "hgzhao", "hgyanghai", "hgwang", "hgfunakoshi", "hgmurase", "hgshusaku", "hgtorajiro", "hgzama", "stshinpei", "stushio", "stmio", "sthizuru", "stryunosuke", "stsou", "sttokiko", "stseidou", "stchitose", "stginjirou", "sttetsu", "stmasahito", "stalan", "sthaine", "stshide", "sthiruko", "stushiokage", "otodokawa", "otshirakawa", "otgouriki", "otkakihana", "otnikaidou", "otichimura", "otmitsuya", "ottanaka", "otdaimonani", "otdaimonotouto", "otdobu", "otyano", "otsekiguchi", "otimai", "otkabasawa", "otyamamoto", "otbaba", "otshibagaki", "otdonraku", "btlegoshi", "btharu", "btlouis", "btjuno", "btjack", "btgosha", "btyafya", "btmelon", "btbill", "btels", "bttem", "btpina", "btlegom", "btmizuchi", "btriz", "btsanu", "btibuki", "btagata", "btmiguno", "btdurham", "btcollot", "btvoss", "btkai", "btaoba", "bttao", "btkibi", "btzoe", "btellen", "btsally", "btsheila", "btsagwan", "btsebun", "btoguma", "bttoki", "btkyu", "btdolph", "btfree", "njyuuko", "njmio", "njmai", "njnano", "njhakase", "njsakamoto", "njannaka", "njsasahara", "njmisato", "njnakanojo", "njtakasaki", "njsakurai", "njnakamura", "njsekiguchi", "njmakoto", "njyoshino", "njmihoshi", "njweboshi", "njfecchan", "njbiscuit", "njprincipal", "njdeer", "njmaeda", "njdaiku", "knkino", "knhermes", "knshizu", "knriku", "knti", "knshishou", "knaibou", "knsakura", "knootonakino", "knphoto", "knsou", "knnimya", "knemily", "knking", "knrailman", "kntowerman", "wjelaina", "wjfran", "wjsaya", "wjsheila", "wjmina", "wjamnesia", "wjavilia", "wjestelle", "wjselena", "wjnino", "wjemil", "wjmiraros", "wjrosemary", "wjanother", "wjmother", "wjbroom", "sktaki", "skmitsuha", "skyotsuha", "skokudera", "sktsukasa", "skhitoha", "sktesshi", "sksayaka", "skhodaka", "skhina", "sknagi", "sksuga", "sknatsumi", "sksuzume", "sksouta", "sktamaki", "skserizawa", "skchika", "skdaijin", "sksadaijin", "sktakaki", "skakari", "skkanae", "sktakao", "skyukino", "skasuna", "skmorisaki", "skhiroki", "sksayuri", "skmikako", "jrgabimaru", "jrsagiri", "jryui", "jrchobe", "jrtoma", "jryuzuriha", "jrsenta", "jrnurugai", "jrtenta", "jrgantetsu", "jrfuchi", "jrshion", "jrjikka", "jrkisho", "jreizen", "jrkiyomaru", "jrisuzu", "jrrokurota", "jrhorubo", "jrkeun", "jrmakiya", "jrakaginu", "jrrien", "jrjufa", "jrtaofa", "jrmudan", "jrguihua", "jrran", "jrmei", "jrhoko", "jrshija", "jrsatoosa", "hwkeiichi", "hwrena", "hwmion", "hwshion", "hwsatoko", "hwrika", "hwhanyu", "hwooishi", "hwtomitake", "hwtakano", "hwirie", "hwchie", "hwakasaka", "hworyou", "hwakane", "hwteppei", "hwsatoshi", "hwkasai", "hwrina", "hwokonogi", "hwkiichiro", "hwtamae", "hwhifumi", "hwkumagai", "hwbern", "hweua", "hwhimeno", "hwnatsumi", "hwnomura", "brkseishu", "brknaru", "brkhina", "brkmisaki", "brkkosuke", "brkhiroshi", "brktama", "brktakao", "brkkensaku", "brkkosaku", "brksei", "brkyujiro", "brkakki", "brkkancho", "shkate", "shemilico", "shjohn", "shshaun", "shlouise", "shlou", "shpatrick", "shricky", "shbarbara", "shbarbie", "shsara", "shmia", "shrosemary", "shmaryrose", "shedward", "shgerald", "shaileen", "shsophie", "shjoseph", "shryan", "shdorothy", "shgrandfather", "shanthony", "shchristopher", "shdouglas", "shdoug", "sholiver", "sholly", "shbenjamin", "shben", "shsusie", "shsusanna", "shrum", "shshirley", "shevelyn", "shbelle", "mpmob", "mpreigen", "mprits", "mpteru", "mpekubo", "mpmezato", "mptsubomi", "mponigawara", "mpkamuro", "mptokugawa", "mpkuro", "mpserizawa", "mptome", "mptouichirou", "mpshou", "mpshimazaki", "mpminegishi", "mpshibata", "mphatori", "mpmogami", "mpminori", "mpmasashi", "mpgouda", "mptakenaka", "mpasahi", "mpishiguro", "mpmatsuo", "mpmiyagawa", "mpterada", "mptsutsui", "mpmuraki", "mpemi", "mpsaruta", "mphoshino", "mpinukawa", "mpshirot", "wtosamu", "wtyuma", "wtchika", "wthyuse", "wtreplica", "wtreiji", "wtkirie", "wtkyosuke", "wtjin", "wttachikawa", "wtkazama", "wtmiwa", "wtyoneya", "wtnarasaka", "wtkitora", "wtarashiyama", "wtsatori", "wtmurakami", "wtizumi", "wtninomiya", "wtinukai", "wtazuma", "wtarafune", "wtsuwa", "wtikoma", "wtmizukami", "wtouji", "wtkatori", "wtnasu", "wttoma", "wtrindo", "wtkido", "wtviza", "wthairein", "wtmira", "wtenedora", "saokirito", "saoasuna", "saoleafa", "saosinon", "saoyuuki", "saoyui", "saosilica", "saolisbeth", "saoklein", "saoagil", "saosachi", "saodiabel", "saokibaou", "saokuradeel", "saoargo", "saokayaba", "saosugou", "saopoh", "saodeathgun", "saollenn", "saopitohui", "saofukaziro", "saom", "saoeugeo", "saoalice", "saobercouli", "saofanatio", "saoquinella", "saocardinal", "saoronie", "saotiese", "saosolterina", "saogabriel", "saoyuna", "saoeiji", "saokikuoka", "fmedward", "fmalphonse", "fmwinry", "fmmustang", "fmhawkeye", "fmarmstrong", "fmolivier", "fmhughes", "fmhavoc", "fmross", "fmsheska", "fmmarcoh", "fmizumi", "fmsig", "fmpinako", "fmhohenheim", "fmtrisha", "fmenvy", "fmlust", "fmgluttony", "fmgreed", "fmbradley", "fmselim", "fmsloth", "fmfather", "fmscar", "fmmay", "fmling", "fmlanfan", "fmfu", "fmkimblee", "fmtucker", "fmnina", "fmbarry", "fmcornello", "fmrose", "fmyoki", "fmpaninya", "fmgracia", "fmelicia", "fmheinkel", "fmdarius", "fmzampano", "fmjerso", "fmknox", "fmgrumman", "fmrebecca", "fmbrosh", "dnbell", "dnhestia", "dnais", "dnlili", "dnwelf", "dnmikoto", "dnhime", "dnryu", "dnsyr", "dnhepha", "dnloki", "dnfinn", "dnriveria", "dngareth", "dntiona", "dntione", "dnbeete", "dnlefiya", "dnaisha", "dndaphne", "dncassandra", "dnasfi", "dnhermes", "dntake", "dnouka", "dnapollo", "dnfreya", "dnottar", "dnallen", "dnanya", "dnchloe", "dnmia", "dneina", "dnwiene", "dnlido", "dnmino", "tsmukoda", "tsfel", "tssui", "tsdora", "tsninlil", "tskishar", "tsagni", "tsrusalka", "tsdemi", "tshepha", "tsvahagun", "tslambert", "tsyoland", "tsrockbird", "tswyvern", "tsredogre", "tsorc", "tskobold", "tsgoblin", "tsminotaur", "tsearthdragon", "tskraken", "tsbehemoth", "tschimera", "tsgriffon", "tscockatrice", "tsbasilisk", "tshippogriff", "tsboar", "tsscorpion", "tstroll", "tswarg", "tsmimic", "tsfiredragon", "tsbee", "tsorcking", "ycrin", "ycnadeshiko", "ycchiaki", "ycaoi", "ycena", "ycsakura", "yctoba", "ycakari", "ycayano", "ycchikuwa", "ychajime", "ycwataru", "ycsaki", "ycshizuka", "ycshuichiro", "ycmei", "ycmai", "kschris", "ksiris", "ksverdier", "kshans", "kssylvia", "kswolbach", "ksmitsurugi", "ksdust", "kslean", "ksluna", "kssena", "ksclaire", "ksrain", "kskomekko", "kschomusuke", "kscecily", "kstaylor", "kskeith", "ksalderp", "ksfunifura", "gmyuta", "gmgridman", "gmrikka", "gmutsumi", "gmakane", "gmalexis", "gmanti", "gmcalibur", "gmmax", "gmborr", "gmvit", "gmanosillus", "gmghoul", "gmdeva", "gmnanashi", "gmknight", "gmyomogi", "gmyume", "gmkoyomi", "gmchise", "gmgauma", "gmdynazenon", "gmdynarex", "gmgoldburn", "gmjuuga", "gmonija", "gmmujina", "gmsizumu", "udazami", "udmeguru", "udjasmine", "udtomiiri", "udhasshaku", "udkisaragi", "udkotori", "udsaruyume", "udteketeke", "udkuchisake", "udmary", "udkunekune", "udturbo", "udjinmen", "udakaionna", "udhanako", "udelevator", "uddoppel", "exwalker", "exojisan", "exturnojisan", "exexit8", "extunnel", "exposter", "exstraps", "exredlight", "exdoor", "exceilingface", "exfloorface", "exredwater", "exsign", "exvent", "excamera", "exmosaic", "mnyukiteru", "mnyuno", "mntakao", "mnkeigo", "mnreisuke", "mntsubaki", "mnmarco", "mnai", "mnkamado", "mnminene", "mnkarito", "mnjohn", "mnyomotsu", "mnakise", "mndeus", "mnmurumuru", "tnrigurd", "tngabiru", "tngerudo", "tnkurobee", "tnkaijin", "tnsoka", "tndiablo", "tnshizue", "tnhinata", "tnramiris", "tnguy", "tnleon", "tndagruel", "tnvelzard", "tnvelgrynd", "tnluminous", "tnyuuki", "tnclayman", "tncarrion", "tnfrey", "tntreyni", "tnberetta", "tnadalman", "tncabal", "tngido", "tnmjurran", "kjkaiji", "kjtonegawa", "kjhyodo", "kjkazuya", "kjendo", "kjotsuki", "kjichijo", "kjmuraoka", "kjukurosaki", "kjsahara", "kjando", "kjfuruhata", "kjmiyoshi", "kjmaeda", "kjishida", "kjsakazaki", "kjfunai", "kjnumakawa", "kjkurofuku", "kjnuma", "kjchan", "kjmario", "kjmitsuyama", "gtgintoki", "gtshinpachi", "gtkagura", "gtsadaharu", "gtkondo", "gthijikata", "gtokita", "gtyamazaki", "gtkatsura", "gtelizabeth", "gttakasugi", "gtsakamoto", "gtmutsu", "gtkamui", "gtabuto", "gtshoyo", "gtutsuro", "gttae", "gtsarutobi", "gttsukuyo", "gtkyubei", "gttojo", "gthasegawa", "gtotose", "gtcatherine", "gttama", "gtgengai", "gthata", "gtnobume", "gtisaburo", "gtmatsudaira", "gtshigeshige", "gtzenzo", "gtbansai", "gthenpeita", "gtmatako", "actanukichi", "acshizue", "acmamekichi", "actsubukichi", "actotakeke", "acfuta", "acfuko", "actsunekichi", "acasami", "ackinuyo", "ackeito", "acroran", "acuri", "ackaburiba", "acjustin", "acrex", "acyutaro", "acrakosuke", "acjohnny", "ackappei", "acreset", "achakkemii", "acshank", "acgrace", "acyumemi", "achaniwa", "ackaizo", "acrisa", "acperio", "acjun", "acmitchell", "acchachamaru", "acrem", "acmonika", "acjack", "acmisuzu", "smusagi", "smami", "smrei", "smmakoto", "smminako", "smchibiusa", "smharuka", "smmichiru", "smsetsuna", "smhotaru", "smmamoru", "smluna", "smartemis", "smdiana", "smserenity", "smkakyuu", "smseiya", "smtaiki", "smyaten", "smchibichibi", "smberyl", "smjadeite", "smnephrite", "smzoisite", "smkunzite", "smdemand", "smsaphir", "smesmeraude", "smrubeus", "smblacklady", "smwiseman", "smkaolinite", "smgalaxia", "smeil", "smann", "smnehelenia", "nbnuube", "nbtamamo", "nbyukime", "nbizuna", "nbhiro", "nbmiki", "nbkyoko", "nbmakoto", "nbakira", "nbritsuko", "nbbaki", "nbzekki", "nbminki", "nbkirin", "nbminako", "nbzashiki", "nbteketeke", "nbkuchisake", "nbmodel", "nbmary", "nbmakura", "nbfutakuchi", "nbkarakasa", "nbittan", "nbkappa", "nbnekomata", "nbkyubi", "nbkinjiro", "nbmothman", "nbtanuki", "dalarhart", "daborahorn", "dagaldandy", "dabrass", "dabartos", "dakigiro", "dagangadia", "damatoriv", "daroka", "daleila", "dajank", "dasteinu", "damerle", "danova", "dalonberuk", "dachiu", "dahym", "dasigma", "daalbinass", "dafenbren", "damaximum", "dablock", "dasoala", "dazamza", "daapollo", "damarin", "daamy", "daking", "daromos", "dateran", "dabadakku", "dapiroro", "dadragonoid", "davelther", "szsazae", "szmasuo", "sztarao", "szkatsuo", "szwakame", "sznamihei", "szfune", "szumihei", "sztama", "sznorisuke", "sztaiko", "szikura", "sznanbutsu", "szokaru", "szukie", "szjinroku", "szanago", "szhanazawa", "sznakajima", "szhorikawa", "szhayakawa", "szkaori", "szsabu", "szsaburo", "sihharry", "sihcybil", "sihdahlia", "sihalessa", "sihcheryl", "sihlisa", "sihkaufmann", "sihjames", "sihmary", "sihmaria", "sihlaura", "sihangela", "siheddie", "sihpyramid", "sihheather", "sihdouglas", "sihvincent", "sihclaudia", "sihleonard", "sihstanley", "sihhenry", "siheileen", "sihcynthia", "sihjasper", "sihandrew", "sihrichardb", "sihwalter", "sihjoseph", "sihfrank", "sihtravis", "sihhelen", "sihrichardg", "sihalex", "sihelle", "sihjoshua", "sihadom", "sihlillian", "sihcurtis", "sihmargaret", "sihwheeler", "sihmurphy", "sihanne", "sihhoward", "sihcoleridge", "sihsater", "sihsewell", "sihnapier", "sihmichelle", "sihhinako", "sihshu", "sihrinko", "sihsakuko", "sihjunko", "sihkotoyuki", "sihkanta", "sihkimie", "sihrose", "sihchris", "aured", "aublue", "augreen", "aupink", "auorange", "auyellow", "aublack", "auwhite", "aupurple", "aubrown", "aucyan", "aulime", "aumaroon", "aurose", "aubanana", "augray", "autan", "aucoral", "auimpostor", "aucrewmate", "aumini", "auhenry", "augaleforce", "aucharles", "aurupert", "aureginald", "aurighthand", "augeoffrey", "ausledge", "auhanz", "auhatchman", "auslice", "auwinston", "aumagnus", "aufloyd", "auderbert", "audouglass", "auwilhelm", "auharold", "aualkohaul", "aumatthew", "aubenjamin", "authomas", "auoldmin", "auherb", "aukatie", "autony", "aucuppa", "auterrence", "auwilford", "aubillyg", "autrnk", "aujarsh", "aumanuel", "auharryv", "aurhounda", "aublanc", "aumac", "auphlex", "aunerto", "aubob", "aujoehunter", "aurai", "aukent", "ausamuel", "aujaque", "aubrimley", "ausammy", "aunate", "auquickdraw", "augooguy", "auwilson", "aularry", "auabigail", "autimmy", "aumert", "aukert", "aumortdecai", "audave", "auted", "aufelix", "auzach", "autimothy", "augadget", "auellie", "audmitri", "augrigori", "ausven", "auburt", "sbmasterhand", "sbcrazyhand", "sbgigabowser", "sbsandbag", "sbtabuu", "sbtabuuw", "sbgalleom", "sbgalleomt", "sbduon", "sbminister", "sbshadowbug", "sbgaleem", "sbdharkon", "sbmastercore", "sbmasteredge", "sbmastergiant", "sbmasterbeast", "sbmasterfort", "sbmastershadow", "sbmiibrawler", "sbmiisword", "sbmiigunner", "sbprimid", "sbswordprimid", "sbboomprimid", "sbscopeprimid", "sbbigprimid", "sbmetalprimid", "sbfireprimid", "sbglire", "sbglice", "sbglunder", "sbpoppant", "sbbytan", "sbroader", "sbbombed", "sbgreap", "sbbucculus", "sbtowtow", "sbfloow", "sbauroros", "sbbotron", "sbjyk", "sbgamyga", "sbfeyesh", "sbtrowlon", "sbroturret", "sbspaak", "sbpuppit", "sbshaydas", "sbmite", "sbshellpod", "sbshellpodna", "sbnagagog", "sbcymul", "sbticken", "sbarmight", "sbborboras", "sbautolance", "sbarmank", "sbrobsentry", "sbroblauncher", "sbrobblaster", "sbmizzo", "sbredalloy", "sbbluealloy", "sbyellowalloy", "sbgreenalloy", "apbloodhound", "apgibraltar", "aplifeline", "appathfinder", "apwraith", "apbangalore", "apcaustic", "apmirage", "apoctane", "apwattson", "apcrypto", "aprevenant", "aploba", "aprampart", "aphorizon", "apfuse", "apvalkyrie", "apseer", "apash", "apmaggie", "apnewcastle", "apvantage", "apcatalyst", "apballistic", "apconduit", "apalter", "apsparrow", "apaxle", "apfade", "aprhapsody", "apblisk", "apcooper", "apbt", "apbriggs", "apviper", "apbigsister", "aptorres", "apduardo", "apmila", "apmystik", "apamelie", "apnewton", "apevelyn", "apartur", "apforge", "apdoc", "pkolimar", "pklouie", "pkpresident", "pkalf", "pkbritney", "pkcharlie", "pkcollin", "pkyonny", "pkruss", "pkshepherd", "pkdingo", "pkbernard", "pkoatchi", "pkmoss", "pksageleaf", "pkred", "pkblue", "pkyellow", "pkpurple", "pkwhite", "pkrock", "pkwinged", "pkice", "pkglow", "pkbulblax", "pkqueen", "pksovereign", "pksnagret", "pkpileated", "pkbeady", "pkraging", "pktitan", "pkshaggy", "pkbaldy", "pkbreadbug", "pkmanatlegs", "pkhorned", "pkarctic", "pkpuffstool", "pksmoky", "pkgoolix", "pkmamuta", "pkbloyster", "pkcrawbster", "pkwaterwraith", "pkphosbat", "pkmeerslug", "pkscornet", "pkmireclops", "pkplasm", "pkmawdad", "pkcrushblat", "pkcrawmad", "pkgildemander", "pksirehound", "pkhydroe", "bbclericbeast", "bbgascoigne", "bbbloodstarved", "bbamelia", "bbwitch", "bbshadows", "bbrom", "bbpaarl", "bbonereborn", "bblogarius", "bbamygdala", "bbemissary", "bbebrietas", "bbmicolash", "bbwetnurse", "bbgehrman", "bbmoonpresence", "bbludwig", "bbholyblade", "bblivingfailures", "bbmaria", "bblaurence", "bborphan", "bbdoll", "bbiosefka", "bbfakeyosefka", "bbbloodminister", "bbgilbert", "bboldwoman", "bbyoungirl", "bboldersister", "bbeileen", "bbhenryk", "bbalfred", "bbarianna", "bbskeptical", "bbchapeldweller", "bbgatekeeper", "bbjura", "bbadella", "bbbeggar", "bbvaltr", "bbyoungermadaras", "bbspiderpatches", "bbwillem", "bbannalise", "bbbloodycrow", "bbmessengers", "bbyharnam", "bbsimon", "bbbrador", "bbyamamura", "bbadeline", "dsasylumdemon", "dstaurus", "dscapra", "dsbells", "dsbutterfly", "dsgaping", "dsstray", "dsquelaag", "dsirongolem", "dssif", "dsnito", "dsfourkings", "dsseath", "dspinwheel", "dsbedofchaos", "dsfiresage", "dscentipede", "dsceaseless", "dsgwyndolin", "dspriscilla", "dsornstein", "dssmough", "dsgwyn", "dsguardian", "dsartorias", "dskalameet", "dsmanus", "dsoscar", "dsanastacia", "dslautrec", "dssolaire", "dssiegmeyer", "dsgwynevere", "dsframpt", "dskaathe", "dsandre", "dslogan", "dslastgiant", "dspursuer", "dsdragonrider", "dsolddragonslayer", "dsflexile", "dsruinsentinels", "dsbelfry", "dslostsinner", "dschariot", "dsskeletonlords", "dscovetous", "dsmytha", "dssmelter", "dsironking", "dsnajka", "dsmagus", "dsfreja", "dsratvanguard", "dsrotten", "dsratauthority", "dsguardiandragon", "dsancientdragon", "dsgiantlord", "dstwindragonriders", "dslookingglass", "dssongdemon", "dsvelstadt", "dsvendrick", "dsdarklurker", "dsthrone", "dsnashandra", "dsaldia", "dselana", "dssinh", "dsgraverobber", "dsfumeknight", "dsalonne", "dsbluesmelter", "dsaava", "dsivoryking", "dsludzallen", "dsshanalotte", "dslucatiel", "dsbenhart", "dspate", "dscreighton", "dsagdayne", "dsgrandahl", "dsnavlaan", "dsalsanna", "dsloyceknight", "dsiudex", "dsvordt", "dsgreatwood", "dscrystalsage", "dsdeacons", "dsabysswatchers", "dswolnir", "dsolddemonking", "dssulyvahn", "dsaldrich", "dsyorm", "dsdancer", "dsarmour", "dsoceiros", "dschampiongundyr", "dslorianlothric", "dswyvern", "dsnamelessking", "dssoulofcinder", "dsgravetender", "dsfriede", "dsdemonprince", "dshalflight", "dsmidir", "dsgael", "dsfirekeeper", "dshawkwood", "dsludleth", "dsemma", "dsyuria", "dssiegward", "dsanri", "dssirris", "dsorbeck", "dsunpatches", "eldmelina", "eldtorrent", "eldvarre", "eldkale", "eldboc", "eldsellen", "eldyura", "eldalexander", "eldhootpatches", "eldblaidd", "eldkenneth", "eldd", "eldirina", "eldedgar", "eldroderika", "eldbernahl", "eldgostoc", "eldrogier", "eldnepheli", "eldgideon", "eldcorhyn", "elddiallos", "eldhewg", "eldfia", "eldensha", "elddungeater", "eldenia", "eldhyetta", "eldthops", "eldjarbairn", "eldmiriel", "eldrya", "eldboggart", "eldalbus", "eldlatenna", "eldiji", "eldseluvis", "eldpidia", "eldgowry", "eldmillicent", "eldjerren", "eldgurranq", "eldgoldmask", "eldtanith", "eldshabriri", "eldranni", "eldmarika", "eldmiquella", "eldgoldwyn", "eldtwinmaiden", "eldgoldrick", "eldrennala", "eldradahn", "eldrycard", "eldmorgott", "eldmohg", "eldmalenia", "eldradagon", "eldbeast", "eldfiregiant", "eldmaliketh", "eldplacidusax", "eldregalancestor", "eldastel", "eldfortissax", "eldgoldfrey", "eldmargit", "eldleonine", "eldredwolf", "eldloretta", "eldroyalloretta", "eldgoldskinduo", "eldomemmohg", "eldmimic", "eldancestor", "elddarkastel", "eldfallingstar", "elddragonkin", "eldelemer", "eldniall", "eldmakar", "eldsmarag", "eldleda", "eldfreyja", "eldhornsent", "eldansbach", "eldmoore", "eldthiollier", "eldtrina", "eldigon", "elddragonpriestess", "elddane", "eldymir", "eldjolan", "eldanna", "eldqueelign", "eldgrandam", "eldliondance", "eldrellana", "eldgoldenhippo", "eldmessmer", "eldromina", "eldconsortradahn", "eldputrescent", "eldscadutree", "eldgaius", "eldmidra", "eldmetyr", "eldbayle", "eldsenessax", "elddragonman", "eldblackgaol", "eldrakshasa", "eldranah", "eldjori", "ctcrono", "ctmarle", "ctlucca", "ctfrog", "ctrobo", "ctayla", "ctmagus", "ctschala", "ctjanus", "ctzeal", "ctgaspar", "ctmelchior", "ctbelthasar", "ctnu", "ctspekkio", "ctdalton", "ctcyrus", "ctozzie", "ctflea", "ctslash", "cttata", "ctleene", "ctazala", "ctnizbel", "ctkino", "cttaban", "ctgina", "cttoma", "ctfiona", "ctjohnny", "ctatropos", "ctmotherbrain", "ctmasa", "ctmune", "ctdoreen", "ctlavos", "mwemma", "mwhiro", "mwyuki", "mwanan", "mwnoah", "mwleia", "mwmiria", "mwmargo", "mwnanoka", "mwalisa", "mwshelly", "mwhanna", "mwcoco", "mwmeruru", "mwgokucho", "mwhonoka", "mtninten", "mtana", "mtlloyd", "mtteddy", "mtpippi", "mtminnie", "mtmimmie", "mtmary", "mtgeorge", "mtmaria", "mteve", "mtflyingman", "mtstarman", "mtgiygas", "mtness", "mtpaula", "mtjeff", "mtpoo", "mtpokey", "mtpickey", "mtbuzzbuzz", "mtfrank", "mtking", "mttracy", "mtsaturn", "mtandonuts", "mtapplekid", "mtorangekid", "mtrunaway", "mteverdred", "mtmonotoli", "mtcarpainter", "mtbelch", "mttony", "mtmaxwell", "mtbrickroad", "mttitanicant", "mtmondomole", "mtdiamonddog", "mtlucas", "mtclaus", "mtflint", "mthinawa", "mtboney", "mtkumatora", "mtduster", "mtsalsa", "mtwess", "mtalec", "mtyokuba", "mtmaskedman", "mtaeolia", "mtdoria", "mtionia", "mtphrygia", "mtlydia", "mtmixolydia", "mtlocria", "mtpigmask", "mthatchi", "mtsamba", "mtthomas", "mtdarkdragon", "gbgawain", "gbaltair", "gbaletheia", "gbnezahual", "gblecia", "gbladygrey", "gbyuel", "gblily", "gbsalsal", "gbcagliostro", "gbcharlotta", "gbmagisa", "gbmetera", "gbseruel", "gbcerberus", "gbagielba", "gbchristina", "gbarulumaya", "gbrena", "gbmeru", "gblancelot", "gbsophia", "gbsiegfried", "gbzeta", "gbvaseraga", "gbuno", "gbthreo", "gbsarasa", "gbquatre", "gbfif", "gbseox", "gbseofon", "gbeahta", "gbniyon", "gbtien", "gbjeanne", "gbsara", "gbcarmelina", "gbvira", "gbsociette", "gbalbert", "gbclarisse", "gbpetra", "gbsilva", "gbpercival", "gbamira", "gbghandagoza", "gbvampy", "gbanriette", "gbheles", "gbfeena", "gbnarmaya", "gbyodarha", "gblilele", "gbeustace", "gbbeatrix", "gbferry", "gbcatherine", "gbzalhamelina", "gbaoidos", "gbzooey", "gbhalezna", "gbkorwa", "gbaliza", "gbayer", "gbnemone", "gbforte", "gbrosamia", "gbingvey", "gbchatnoir", "gbveight", "gbjuliet", "gbromeo", "gbishmir", "gbmellisabelle", "gbanthuria", "gbeuisis", "gbmarquiares", "gbrustina", "gbcaterinavira", "gbvane", "gbscathacha", "gbmedusa", "gbbautaorda", "gbyggdrasil", "gbgrea", "gbanne", "gbnina", "gbdorothyclaudia", "gbazazel", "gbcharioce", "gbilsa", "gbtherese", "gbtiamat", "gbsandalphon", "gbromi", "gbshiro", "gbkukuru", "gbmariatheresa", "gbfrau", "gbgeisenborger", "gbestarriola", "gbcaim", "gblobelia", "gbkatzelia", "gbalanaan", "gbhaze", "gbnier", "gbsoriz", "gblunalu", "gbwoflenny", "gbserefira", "gbtsubasa", "gbfuchan", "gbmonika", "gblancelotvane", "gbaglovale", "gblevinsisters", "gbjulius", "gbathena", "gbtanya", "gbsen", "gbdauntflyheight", "gbmacula", "gbbaal", "gbfastiva", "gbvaivakha", "gbkorulu", "gbstanaliza", "gbtavina", "gbcolossus", "gbkou", "gbcitri", "gblucius", "gbdanua", "gbjin", "gbvampyves", "gbknightorchis", "gbhelia", "gbmiraorzariel", "gbshura", "gbilnot", "gbpredator", "gbsatyr", "gbnaoise", "gbpengy", "gbabby", "gbdiansa", "gbflorence", "gbmireillelisette", "gbsutera", "gbfeather", "gbfiorito", "gbfilene", "gbzehek", "gbmyshela", "gbnectar", "gblamretta", "gbfarrahyuri", "gbcassius", "gbisaac", "gbnataku", "gbshion", "gbtrue", "gbtycho", "gbshou", "gbmiranda", "gbelmott", "gbarthur", "gbazusa", "gbenyo", "gbbenjamin", "gbrandall", "gbewiyar", "gbcupitan", "gbippatsu", "gbfrey", "gbsylph", "gbyou", "gbragna", "gbskullbalurga", "gbmanamaru", "gbanna", "gbeirea", "gbjamil", "gbgwyn", "gberika", "gbanderson", "gbjessica", "gbbowman", "gbaglovaletor", "gbyuelsociette", "gbaria", "gbadam", "gberin", "gbufriday", "gbemilia", "gbcendrillon", "gbhecate", "gbyaia", "gbjasmine", "gbcalo", "gbcantate", "gbicarus", "gbdrossel", "gbragazzo", "gbmegmarippe", "gbparis", "gbsabirbara", "gbutsusemi", "gbbarowasaya", "gbboremia", "gblowain", "gbtyra", "gbdeliford", "gbyuri", "gbrobertina", "gbrichard", "gbsabrina", "gbraziel", "gbspinnah", "gbchichiri", "gbchloe", "gbsui", "gbsato", "gbmirin", "gbami", "gbshushuku", "gbsebastian", "gbnoir", "gbnerve", "gburuki", "gbwill", "gbminigob", "gbkoku", "gbmeleagance", "gbtsukuyomi", "gbjoy", "gbshukura", "gbsherine", "gbpijiu", "gblavilita", "gbmars", "gbcaglioclarisse", "gbskuld", "gbhauhet", "gbberso", "gbjoel", "gblamorak", "gbdaridara", "gbamaterasu", "gblulowhollow", "gbconstanze", "gbmccoy", "gbange", "gblyria", "gbechidna", "gbparashurama", "gbfilkis", "gbferuruca", "gbmanuponumau", "gbxiao", "gbnotos", "gbmordred", "gbkokopio", "gbalba", "gbfarrah", "gbgran", "gbdjeeta", "gbvyrn", "gbkatalina", "gbrakam", "gbio", "gbeugen", "gbrosetta", "gbsierokarte", "gblucifer", "svarisa", "svisabelle", "svrowen", "svurias", "sviris", "svyuwan", "svmorningstar", "svnexus", "svnerva", "svlosaria", "svkyle", "svrachel", "svnatalie", "svmeicia", "sveleanor", "svmarlon", "svsetus", "svnicola", "svbunny", "svbaron", "svmaiser", "svselena", "svillganeau", "svsekka", "svdrache", "svkagero", "svaluzard", "svbelphomet", "svtetra", "svmono", "svlishenna", "svitsurugi", "svmizuchi", "svsilong", "svanisage", "svtaketsumi", "svkunitsuamachi", "svverdilia", "svlyelth", "svamaryllis", "svcastelle", "svasher", "svelena", "svdorothy", "svlovesign", "svmarie", "svkaori", "svgalan", "svdiawl", "svesperanza", "svdreizehn", "sverika", "svluna", "scp173", "scp096", "scp682", "scp049", "scp999", "scp106", "scp079", "scp035", "scp343", "scp914", "scp131", "scp1048", "scp008", "scp012", "scp055", "scp087", "scp093", "scp294", "scp3008", "scp4999", "scp5000", "scp001", "scp2317", "scp076", "scp073", "scp953", "scp811", "scp1504", "scpbright", "scpclef", "scpkondraki", "scpgears", "scpgerald", "scprobinson", "scp105", "scpo5", "scpmcd", "scpchaos", "scpchurch", "scpserpent", "hokain", "hokairi", "hokakashachi", "hokamiba", "hokasuka", "hokbat", "hokborge", "hokclub", "hokcolonel", "hokdagal", "hokdevil", "hokdia", "hokfalco", "hokfox", "hokfudo", "hokhabu", "hokhan", "hokheart", "hokhuey", "hokhyo", "hokjackal", "hokjagi", "hokjako", "hokjukei", "hokjuza", "hokkaioh", "hokkaizer", "hokkenshiro", "hokkiba", "hokkomaku", "hokkoryu", "hokkuroyasha", "hokleia", "hoklui", "hokmad", "hokmamiya", "hokmisumi", "hokogai", "hokoka", "hokraoh", "hokrei", "hokrihaku", "hokrin", "hokryu", "hokryuga", "hokryuken", "hokryuo", "hoksauser", "hoksayaka", "hokshachi", "hokshiba", "hokshin", "hokshu", "hokshuken", "hokshume", "hokshuren", "hoksoria", "hokspade", "hoksunagumo", "hoktao", "hoktoki", "hoktoyo", "hokwiggle", "hokyuda", "hokyuria", "hokzeed", "knmabdullah", "knmabyssman", "knmakumashogun", "knmaristera", "knmashuraman", "knmatlantis", "knmbenkiman", "knmbibinba", "knmbigbody", "knmbikeman", "knmblackhole", "knmbrockenjr", "knmbrockenman", "knmbuffaloman", "knmcanadianman", "knmcannon", "knmconstellation", "knmcrashman", "knmcrowman", "knmcrystalman", "knmcubeman", "knmcurrycook", "knmdalmatiman", "knmdevilmagician", "knmdynamite", "knmganman", "knmgearmaster", "knmgeppaland", "knmgeronimo", "knmgolemman", "knmhailman", "knmharabote", "knmhawkman", "knmiwao", "knmjackchi", "knmjesse", "knmjunkman", "knmjusticeman", "knmkamehame", "knmkendaman", "knmking100", "knmkinkotsu", "knmkinnikuman", "knmleopaldon", "knmlunaight", "knmmammothman", "knmmanriki", "knmmari", "knmmariposa", "knmmariquitaman", "knmmarlinman", "knmmarvellous", "knmmaxradial", "knmmayumi", "knmmeat", "knmmeltdown", "knmmirageman", "knmmixer", "knmmotorman", "knmmount", "knmmrkamen", "knmmrvtr", "knmnachiguron", "knmnakano", "knmnatsuko", "knmnemesis", "knmneptunek", "knmneptuneman", "knmninja", "knmomegaman", "knmpainman", "knmpartheon", "knmpeekaboo", "knmpentagon", "knmphoenix", "knmpinchman", "knmpirateman", "knmplanetman", "knmpolarman", "knmprisman", "knmpsychoman", "knmramenman", "knmrobin", "knmrodes", "knmsatan", "knmsatancross", "knmsayuri", "knmscrewkid", "knmsilverman", "knmskullbow", "knmskyman", "knmsneagator", "knmsoldier", "knmspecialman", "knmsphinxman", "knmspringman", "knmstecas", "knmsunshine", "knmtatsunori", "knmtattooman", "knmteapackman", "knmterryman", "knmtheman", "knmthingman", "knmturboman", "knmuldman", "knmvoltman", "knmwarsman", "knmwolfman", "knmzebra", "mdnronald", "mdngrimace", "mdnhamburglar", "mdnbirdie", "mdnmayor", "mdnbigmac", "mdnprofessor", "mdnfrykids", "mdncaptain", "mdnhappy", "mdnmactonight", "mdnspeedee", "mdnnuggets", "mdncosmc", "mdnuncle", "mdnbernice", "mdnsundae", "mdnhungry", "mdnmike", "mdnmillie", "mdntillie", "mdnpatch", "mdnburger", "mdnfries", "mdndrink", "mdnkerwin", "mdndonbernice", "mdnmoe", "mdnwaffutu", "mdnbrick", "mdndarla", "mdnmick", "mdnmack", "mdntabemi", "mdnsamuraitabemi", "mhanejire", "mhajiro", "mdntaesuke", "gtxclaude", "gtxcatalina", "gtxsalvatore", "gtx8ball", "gtxdonaldlove", "gtxasuka", "gtxtoni", "gtxjoey", "gtxtommy", "gtxsonny", "gtxken", "gtxlance", "gtxdiaz", "gtxcortez", "gtxphil", "gtxavery", "gtxkent", "gtxcj", "gtxsmoke", "gtxsweet", "gtxryder", "gtxkendl", "gtxcesar", "gtxtenpenny", "gtxpulaski", "gtxwoozie", "gtxtruth", "gtxtoreno", "gtxniko", "gtxroman", "gtxjacob", "gtxbrucie", "gtxpackie", "gtxdimitri", "gtxpegorino", "gtxdwayne", "gtxjohnny", "gtxluis", "gtxmichael", "gtxfranklin", "gtxtrevor", "gtxlester", "gtxlamar", "gtxnorton", "gtxhaines", "gtxweston", "gtxmadrazo", "gtxamanda", "gtxjimmy", "gtxjason", "gtxlucia", "gtxcal", "gtxbrian", "gtxraul", "gtxboobie", "gtxdre", "gtxrealdimez", "gtxgerald", "gtxagent14", "nrtboruto", "nrthimawari", "nrtsarada", "nrtmitsuki", "nrtshikadai", "nrtchocho", "nrtinojin", "nrtmetal", "nrtdenki", "nrtiwabee", "nrtsumire", "nrtwasabi", "nrtnamida", "nrttsubaki", "nrtkawaki", "nrteida", "nrtdaemon", "nrtkagura", "nrtmomoshiki", "nrtkinshiki", "nrturashiki", "nrtisshiki", "nrttoneri", "nrthamura", "nrtjigen", "nrtcode", "nrtamado", "nrtdelta", "nrtboro", "nrtkoji", "nrtdeepa", "nrtvictor", "nrtgarou", "nrtshin", "nrtsakumo", "nrtsasukes", "nrtkagami", "nrtmikoto", "nrtyashiro", "nrtinabi", "nrthizashi", "nrtkou", "nrtyoshino", "nrttorifu", "nrtmuta", "nrttorune", "nrtfu", "nrttsume", "nrtbaki", "nrtebizo", "nrtonoki", "nrtkurotsuchi", "nrtakatsuchi", "nrtkitsuchi", "nrtao", "nrtyagura", "nrtraikage2", "nrtomoi", "nrtkarui", "nrtsamui", "nrtatsui", "nrtmabui", "nrtc", "nrtdodai", "nrtsuiren", "nrtbyakuren", "nrtraiga", "nrtjinpachi", "nrtkushimaru", "nrtjinin", "nrtfuguki", "nrtmangetsu", "nrtringo", "nrtkimimaro", "nrttayuya", "nrtjirobo", "nrtsakon", "nrtkidomaru", "nrtguren", "nrtyukimaro", "nrtgamabunta", "nrtgamakichi", "nrtgamatatsu", "nrtgamaken", "nrtfukasaku", "nrtshima", "nrtmanda", "nrtaoda", "nrtkatsuyu", "nrtpakkun", "nrtakamaru", "nrtenma", "nrtreibi", "nrtshion", "nrtmiroku", "nrtyomi", "nrthiruko", "nrtshinnou", "nrtamaru", "nrtsara", "nrtmukade", "nrtyukie", "nrtdoto", "nrtnadare", "nrtfubuki", "nrtmuku", "ntryuzetsu", "nrtmui", "nrtmenma", "nrtaoba", "nrtkotetsu", "nrtizumo", "nrtdai", "nrtchen", "nrtyugito", "nrtroshi", "nrthan", "nrtutakata", "nrtfu7", "nrtajisai", "nrt2kiho", "nrt2bisuke", "nrt2urushi", "nrt2shiba", "nrt2gamahiro", "nrt2mizore", "nrt2log", "nrt2rinji", "nrt2gozu", "nrt2yuura", "nrt2maki", "nrt2toroi", "nrt2kinkaku", "nrt2ginkaku", "nrt2reto", "nrt2shamon", "nrt2ishikawa", "nrt2shodairaikage", "nrt2sandaimemizukage", "mst2affledein", "mst2ipecti", "mst2caronne", "mst2copornes", "mst2propobate", "mst2codiegos", "mst2detiacle", "mst2peguir", "mst2bilimisc", "mst2abpisha", "mst2embezzler", "mst2arrestor", "mst2forcer", "mst2kushinadazero", "mst2yamatotakeruzero", "mst2izanamizero", "mst2tsukuyomizero", "mst2izanagizero", "mst2raphael", "mst2michelangelo", "mst2davinci", "mst2newton", "mst2galileo", "mst2jun", "mst2sakura", "mst2bahamut", "mst2unfair", "mst2rover", "mst2davincix", "mst2division", "mst2ignore", "mst2laudra", "mst2adubuta", "mst2eliminator", "mst2doubt", "mst2march", "mst2agitator", "mst2philosophia", "mst2tirnanog", "mst2catastrophe", "mst2xanadu", "mst2elysion", "mst2agartha", "mst2diesirae", "mst2kaliyuga", "mst2scherzando", "mst2agitato", "mst2nobile", "mst2tempestoso", "mst2largamente", "mst2kushimitama", "mst2fight", "mst2strategy", "mst2horror", "mst2terra", "mst2naohi", "mst2candela", "mst2abi", "mst2shakespeare", "mst2gogh", "mst2dante", "mst2grandioso", "mst2roll", "mst2love", "mst2puzzle", "mst2cocytus", "mst2helheim", "mst2teinemoshiri", "mst2gehenna", "mst2zipangu", "mst2kanro", "mst2craft", "mst2kairi", "mst2izanamikai", "mst2nightingale", "mst2andersen", "mst2goethe", "mhamidoriya", "mhabakugo", "mhatodoroki", "mhauraraka", "mhaiida", "mhaallmight", "mhashigaraki", "mhadabi", "mhatoga", "mhaaizawa", "mhaallforone", "mhakirishima", "mhatsuyu", "mhayaoyorozu", "mhatokoyami", "mhaendeavor", "mhakaminari", "mhasero", "mhaojiro", "mhaashido", "mhamineta", "mhaaoyama", "mhahagakure", "mhashoji", "mhasato", "mhakoda", "mhahawks", "mhamirko", "mhabestjeanist", "mhamidnight", "mhamic", "mhagrantorino", "mha3recoverygirl", "mha3nighteye", "mha3fatgum", "mha3mirio", "mha3tamaki", "mha3stain", "mha3overhaul", "mha3twice", "mha3spinner", "mha3compress", "mha3eri",  "mstlucifer", "mstmichael", "mstraphael", "mstgabriel", "msturiel", "mstmetatron", "mstsandalphon", "mstkamael", "mstramiel", "mstzadkiel", "mstyakumo", "mstneo", "mstkirinji", "msthallelujah", "mstmagia", "mstarslan", "mstabyss", "mstarsene", "mstkanon", "mstbasara", "mstamada", "mstmasamune", "mstel", "mstrinne", "mstnightmare", "mstnike", "mstkuon", "mstmebius", "mstkaguya", "mstebonyivory", "mstsolomon", "mstmoses", "mstnoah", "mstmana", "mstpandora", "mstnostradamus", "msteris", "mstabel", "msttempest", "mstsherlock", "mstsatan", "mstlilith", "mstbelzebuth", "mstastaroth", "mstbelial", "mstasmodeus", "mstleviathan", "mstmammon", "mstazazel", "mstmoloch", "mstbaal", "mstsamael", "mstabbadon", "mstmephisto", "mstechidna", "msttiamat", "mstenma", "mstbusokuten", "mstdevilspunk", "mstharleyx", "mstamaterasu", "msttsukuyomi", "mstsusanoo", "mstizanami", "mstizanagi", "mstkagutsuchi", "msttomoe", "mstebisu", "mstbishamonten", "mstyamatotakeru", "mstkushinada", "mstdakki", "msttamamo", "mstshutendoji", "mstibaraki", "mstseimei", "mstyoshitsune", "mstbenkei", "mstmusashi", "mstnobunaga", "msthideyoshi", "mstieyasu", "mstyukimura", "mstdate", "mstkenshin", "mstshingen", "mstmitsuhide", "mstryoma", "msthijikata", "mstokita", "mstkondo", "mstgoemon", "msthimiko", "mstshiro", "mstsaizo", "mstsasuke", "msthanzo", "msttakiyasha", "mstsesshu", "mstkomachi", "mstodin", "mstthor", "mstloki", "mstfreya", "mstheimdall", "mstvalkyrie", "mstsiegfried", "mstbeowulf", "mstarthur", "mstlancelot", "mstnapoleon", "mstcaesar", "mstalexander", "msthannibal", "mstcleopatra", "mstjeanne", "mstrobinhood", "mstwilliamtell", "mstdonquixote", "mstscheherazade", "mstalibaba", "mstsindbad", "mstaladdin", "mstapollon", "mstathena", "mstzeus", "msthera", "mstposeidon", "msthades", "mstares", "mstartemis", "msthermes", "mstdionysus", "mstdemeter", "mstpersephone", "msthestia", "mstaphrodite", "msteros", "mstpan", "mstnemesis", "mstavalon", "mstniraikanai", "mstshambhala", "msteden", "mstkarma", "msthorai", "mstakasha", "mstarcadia", "mstyomi", "mstkanaan", "mstapocalypse", "msteldorado", "mstcatastrophe", "mstmagmel", "msteschatology", "mstragnarok", "mstarmageddon", "mstashura", "mstfudomyo", "mstdaikokuten", "mstdaiitoku", "mstmarishiten", "msttaishakuten", "mstkongoyasha", "mstidaten", "mstenmaten", "mstnirvana", "mstdoom", "mstlubu", "mstbrutus", "mstmementomori", "mstjudas", "mstdevadatta", "mstkain", "msthakua", "mstidea", "mstantithese", "mstcomplex", "mstparadox", "mstkyokan", "mstlooselips", "mstvayne", "mstpotstirrer", "mststarburn", "mstdigen", "mstnoepital", "mstsavaille", "mstancoru", "mstscaretra", "mstaupolen", "mstgerm", "mstdismorpho", "mstpedio", "mstaikumo", "mstcorro", "mstkakagosek", "mstyubiregiri", "mstmamagoashi", "mstdokesokotori", "msthanarekogni", "mstdiquex", "mstvegetpara", "mstharbiseru", "mstcarnibe", "mstpredevior", "mstmurakusha", "mstkshanti", "mstsama", "mstabinibesha", "mstkaushidya", "mstaria", "mstserenade", "mstnocturne", "mstrequiem", "mstmoral", "mstkarna", "mstshringara", "mstcerevola", "mstfogirue", "mstconsaligio", "mstren", "mstaoi", "mstakira", "mstminami", "mstoragon", "mstaltragon", "mstkamui", "mstfenrirx", "mstvizela", "mstfoxmetal", "mstsirius", "mstharuma", "mstoshokun", "mstbenzaiten", "mstkiskill", "mstsatori", "mstklimt", "mstgekirin", "mstluminous", "mstjack", "mstshoki", "mstodenta", "mstmononoke", "mstonyankopon", "mstschrodinger", "mstkicho", "mstluna", "mstbabylon", "mstmemory", "mstsanzu", "mstalice", "mstagnamut", "mstagnamutx", "mstlancelotx", "mstpirika", "mstchihaya", "mstcharlemagne", "mstgenghis", "mstdeadrabbits", "msthaitoku", "mstwalpurgis", "mstnobunagax", "mstmiroku", "msttequila", "mstlily", "mstqueenbutterfly", "mstribbon", "mstromio", "msttampopo", "mstbabyark", "mstageha", "msturds", "mstoberon", "mstlovedly", "mstshion", "mstkulon", "msttakasugi", "mstnagakura", "msthotori", "mstjugemu", "mstunderworld", "mstmaxwell", "mstmito", "mstseiso", "mstpangu", "mstiroha", "mstarka", "mstgetsurei", "mstjekyll", "msttwoforall", "mstkhubilai", "mstjuzumaru", "mstshumatsu", "mstmerurun", "mststrike", "mstyabai", "mstexcalibur", "mstbinah", "mstbeethoven", "mstmozart", "pzdtyra", "pzdprescy", "pzdburakki", "pzdptera", "pzdspinon", "pzdvampire", "pzdlilith", "pzdechidna", "pzdseiren", "pzdalraune", "pzdangel", "pzdvalkyrie", "pzdfenrir", "pzdbahamut", "pzdifrit", "pzdleviathan", "pzdfafnir", "pzdshenlong", "pzdtiamat", "pzdgigantes", "pzdminerva", "pzdneptune", "pzdceres", "pzdvenus", "pzdhades", "pzdares", "pzdhermes", "pzdartemis", "pzdapollon", "pzdpersephone", "pzdhestia", "pzdthethys", "pzdchronos", "pzdastraea", "pzduranus", "pzdfrey", "pzdizun", "pzdfreya", "pzdthor", "pzdloki", "pzdkagutsuchi", "pzdyamata", "pzdsusanoo", "pzdamaterasu", "pzdtsukuyomi", "pzdameuzume", "pzdumisachi", "pzdkushinada", "pzdizanagi", "pzdookuninushi", "pzdhorus", "pzdisis", "pzdbastet", "pzdra", "pzdanubis", "pzdset", "pzdnut", "pzdosiris", "pzdhathor", "pzdnephthys", "pzdshiva", "pzdlakshmi", "pzdparvati", "pzdindra", "pzdvritra", "pzdkrishna", "pzdsarasvati", "pzdvishnu", "pzdganesha", "pzddurga", "pzdmichael", "pzdraphael", "pzdgabriel", "pzduriel", "pzdlucifer", "pzdrozuel", "pzdfamiel", "pzduel", "pzdariel", "pzdlumiel", "pzdbelial", "pzdamon", "pzdastaroth", "pzdbaal", "pzdlucifer2", "pzdleilan", "pzdkarin", "pzdmeimei", "pzdsakuya", "pzdhaku", "pzdyamatotakeru", "pzdandromeda", "pzdperseus", "pzdsonwukong", "pzdpandora", "pzdodysseus", "pzdtheseus", "pzdcaocao", "pzdsunquan", "pzdliubei", "pzddaqiao", "pzdlubu", "pzdkakouton", "pzdganning", "pzdmachao", "pzddiaochan", "pzdsimayi", "pzdyukimura", "pzdmotomori", "pzdmitsunari", "pzdkeiji", "pzdmitsuhide", "pzdkanetsugu", "pzdmotochika", "pzdinahime", "pzdnene", "pzdoichi", "pzdginchiyo", "pzdnohime", "pzdshingen", "pzdkenshin", "pzddate", "pzdnobunaga", "pzdhideyoshi", "pzdieyasu", "pzdnapoleon", "pzdcaesar", "pzdalexander", "pzdhannibal", "pzdcleopatra", "pzdjeanne", "pzdantares", "pzdalesha", "pzdspica", "pzdpollux", "pzdcastor", "pzddenebola", "pzdregulus", "pzdaldebaran", "pzdfudomyo", "pzddaiitoku", "pzdmarishiten", "pzdtaishakuten", "pzdkongoyasha", "pzdcuchulainn", "pzdscathach", "pzdlugh", "pzdmorrigan", "pzdbrigit", "pzdgilgamesh", "pzdenkidu", "pzdishtar", "pzdmarduk", "pzdfreyed", "pzdnidhogg", "pzdhanzo", "pzdfuma", "pzdsasuke", "pzdsaizo", "pzdgoemon", "pzdwisp", "pzdkelpie", "pzdtreant", "pzdpixie", "pzdwerewolf", "pzdshaitan", "pzdundine", "pzdsylph", "pzdgenia", "pzdthanatos", "pzdcarat", "pzdsilk", "pzdcameo", "pzdshangxiang", "pzdguanping", "pzdzeus", "pzdhera", "pzdathena", "pzdsatan", "pzdbelzebuth", "pzdizanami", "pzdmedjedra", "pzdheracles", "pzdwadatsumi", "pzdtakeminakata", "pzdsurt", "pzdnoah", "pzdthoth", "pzdsothis", "pzdsphinx", "pzdkaguya", "pzdamil", "pzdmephisto", "pzddiagoldos", "pzdsoniagran", "pzdshuten", "pzdhanuman", "pzdseraphis", "pzdagni", "pzdindigo", "pzdlegelonte", "pzdgrimoire", "pzdzhaoyun", "pzdouyu", "pzdzhangfei", "pzddaitengu", "pzdmyr", "pzdgainaut", "pzdlinathia", "pzdvolsung", "pzdscarlet", "pzdnordis", "pzdzerog", "pzdhel", "pzdheimdall", "pzdyamatsumi", "pzdtakemikazuchi", "pzdhephaestus", "pzdgranreverse", "pzdyormungandr", "pzdaegir", "pzddeus", "pzdyorozu", "pzdkhepri", "pzdrushana", "pzdzeusdios", "pzdzeusvulcan", "pzdzeusmercury", "pzdherais", "pzdheraurusu", "pzdherabeorc", "pzdherasowilo", "pzdsandalphon", "pzdzeushera", "pzdazazel", "pzdodin", "pzdmetatron", "pzdsonia", "pzdkali", "pzdurd", "pzdverdandi", "pzdskuld", "pzdfujin", "pzdraijin", "pzdamenominakanushi", "pzdkamimusubi", "pzdyog", "pzdney", "pzdcotton", "pzdilm", "pzdzuoh", "pzdgremory", "pzdsherias", "pzdeschamali", "pzdkaede", "pzdkanna", "pzdtiphon", "pzdbaldin", "pzddantalion", "pzdpaimon", "pzdatten", "pzdscheat", "pzdroots", "pzdjulie", "pzdelgenubi", "pzdideal", "pzdsuou", "pzdkiri", "pzdtardis", "pzdli", "pzdkuria", "pzdryune", "pzdsylvie", "pzdsalene", "pzdveroa", "pzdzela", "pzdmadoo", "pzdreeche", "pzdseina", "pzdryumei", "pzdmikage", "pzdnatsuru", "pzdphyllis", "pzdrosetta", "pzdatri", "pzdkaishu", "pzdeliza", "pzdmariel", "pzdvione", "pzdmion", "pzddrahl", "pzdshardra", "pzdtoytops", "pzdfelio", "pzdpiedra", "pzdhepdragon", "pzdnoadragon", "pzdgaiadragon", "pzdzeusdragon", "pzdheradragon", "jjkyuji", "jjkmegumi", "jjknobara", "jjkgojo", "jjksukuna", "jjkyuta", "jjkmaki", "jjktoge", "jjkpanda", "jjktodo", "jjknanami", "jjkmahito", "jjkgeto", "jjkchoso", "jjkieiri", "jjkyaga", "jjkmeimei", "jjkuiui", "jjkkusakabe", "jjkino", "jjkijichi", "jjknittaakari", "jjkmakimura", "jjktanabe", "jjkusami", "jjkkamo", "jjknishimiya", "jjkzeninmai", "jjkmiwa", "jjkmuta", "jjkmahoraga", "jjkhiguruma", "jjktoji", "jjkriko", "jjktengen", "jjkreggie", "jjktakaba", "jjkawasaka", "jjkjogo", "jjkdagon", "jjkhanami", "jjkgakuganji", "jjkhakari", "jjkutahime", "jjkgakuganji2", "jjknittaarata", "jjksuda", "jjklarue", "jjkmiguel", "jjknegi", "jjkhasabamimiko", "jjkhasabananako", "jjkshigemo", "jjkkumiya", "jjkkong", "jjkogami", "jjkorimoto", "jjkjogo2", "jjkhanami2", "jjkkenjaku", "jjkuraume", "jjkeso", "jjkkechizu", "jjkkoryu", "jjktamamo", "jjkyasohashi", "jjkkuroi", "jjktsukumo", "jjktsumiki", "jjkwasuke", "jjkjin", "jjksaori", "jjknaobito", "jjkogi", "jjkjinichi", "jjknaoya", "jjkranta", "jjkchojuro", "jjknobuaki", "jjkkashimo", "jjkkurusu", "jjkangel", "jjkishigori", "jjkuro", "jjkamai", "jjkdhruv", "jjkcharles", "jjkhazenoki", "jjkremi", "jjkhaba", "jjkdaido", "jjkmiyo", "jjkkirara", "jjkyorozu", "jjkhanyu", "jjkkurourushi", "jjkhari", "jjktakada", "jjkkozawa", "jjksasaki", "jjkiguchi", "jjkfumi", "jjkhaibara", "jjkyoshinojunpei", "jjkyoshinonagi", "jjkfurudate", "jjktakagi", "jjkrindo", "jjkyuki", "jjknagino", "jjkdivinedog", "jjknue", "jjkorochi", "jjkmaxelephant", "jjkrabbit", "jjkrounddeer", "jjkpiercingox", "jjktigerfuneral", "yyhyusuke", "yyhkuwabara", "yyhkurama", "yyhhiei", "yyhbotan", "yyhtoguro", "yyhgenkai", "yyhtoguroani", "yyhsensui", "yyhkeiko", "yyhkoenma", "yyhkarasu", "yyhbui", "yyhchu", "yyhjin", "yyhtouya", "yyhhagiri", "yyhshishiwakamaru", "yyhsuzuki", "yyhmitarai", "yyhitsuki", "yyhraizen", "yyhyomi", "yyhmukuro", "yyhatsuko", "yyhshizuru", "yyhyukina", "yyhtarukane", "yyhsakyo", "yyhkaito", "yyhkido", "yyhyanagisawa", "yyhmurota", "yyhkuromomotaro", "yyhrando", "yyhshigure", "yyhenma", "yyhrinku", "yyhroto", "yyhzeru", "yyhimajin", "yyhgaou", "yyhmakintaro", "yyhjuou", "yyhuraurashima", "yyhbyakko", "yyhseiryu", "yyhsuzaku", "yyhgenbu", "yyhkamiya", "yyhamanuma", "yyhmakihara", "yyhgouki", "yyhshura", "yyhenki", "yyhkokou", "yyhhokushin", "yyhshachi", "yyhkirin", "yyhootake", "yyhkoto", "yyhnatsume", "yyhsasuga", "yyhkujou", "yyhsaizou", "yyhsouketsu", "yyhshuu", "yyhtouou", "yyhjuri", "yyhruka", "yyhyouda", "yyhkara", "yyhseizan", "yyhnankai", "yyhtetsuzan", "yyhdenhou", "yyhen", "yyhryou", "yyhkai", "yyhrishou", "yyhakarenja", "yyhzakuro", "yyhnekobaba", "yyhsaotome", "yyhichigaki", "yyhtoboso", "yyhgama", "yyhbakken", "yyhbutajiri", "yyhmitamura", "yyhmomorenja", "yyhaorenja", "yyhkirenja", "yyhmidorenja", "yyhgatasubal", "yyhkairen", "yyhsanadakuroko", "yyhshokudatsu", "yyhhikariyoukai", "yyhakashi", "ssseiya", "ssshiryu", "sshyoga", "ssshun", "ssikki", "ssjabu", "ssban", "ssnachi", "ssgeki", "ssichi", "ssjune", "ssmarin", "ssshaina", "ssmisty", "ssbabel", "ssmoses", "ssasterion", "ssjamian", "ssdante", "sscapella", "ssalgol", "sssirius", "ssalgethi", "ssdio", "ssptolemy", "ssdaidalos", "ssorphee", "ssshiva", "ssagora", "ssarachne", "ssmu", "ssshion", "ssaldebaran", "sssaga", "sskanon", "ssdeathmask", "ssaiolia", "ssshaka", "ssdohko", "ssmilo", "ssaiolos", "ssshura", "sscamus", "ssaphrodite", "ssjango", "ssblackpegasus", "ssblackdragon", "ssblackandromeda", "ssblackswan", "ssblackphoenix", "ssdqthree", "ssritahoa", "sskenuma", "ssjido", "ssshinadekuro", "ssguilty", "ssposeidon", "ssthetis", "sssorrento", "ssbaian", "ssio", "sskasa", "ssisaac", "sskrishna", "sshades", "ncbkenji", "ncbkanna", "ncboccho", "ncbyukiji", "ncbyoshitsune", "ncbmaruo", "ncbmonchan", "ncbkeroyon", "ncbfukubee", "ncbtomodachi", "sshypnos", "ssthanatos", "sspandora", "ssrhadamanthys", "ssaiakos", "ssminos", "ssvalentine", "sssylphid", "ssgordon", "ssqueen", "sscharon", "ssrune", "sspharaoh", "ssrock", "ssivan", "ssphlegyas", "ssstand", "sszeros", "ssgiganto", "ssniobe", "ssmyu", "ssraimi", "sscube", "ssmills", "ssochs", "ssmarchino", "sshilda", "sssiegfried", "sshagen", "ssthor", "ssalberich", "ssfenrir", "sssyd", "ssbud", "ssmime", "zlnabooru", "zldarunia", "zlrauru", "zlmedli", "zlmakar", "zlravio", "zlhilda", "zlskullkid", "zlghirahim", "zlzant", "zlfi", "zlkass", "zlpaya", "zlhyruleking", "zlmarin", "zlhestu", "zlkilton", "zllinebeck", "zlgroose", "zlmineru", "zlsonia", "zlkafei", "zlanju", "zlezlo", "zlnayru", "zldin", "zldekutree", "zlgohma", "zlstalfos", "zltingle", "zlmask", "zldampe", "zlphantom", "zlgleeok", "zlmolduga", "zlvaati", "zldarknut", "zlironknuckle", "zlpoe", "zldekubaba", "zloctorok", "zlfarosh", "zlnaydra", "zldinraal", "zlgreatfairy", "zlvolvagia", "zlmorpha", "zltwinrova", "zlbongo", "zlkingdodongo", "zldarklink", "zlwizzrobe", "zlredead", "zlgibdo", "zlarmos", "zllikelike", "zlwallmaster", "zlmalon", "zltalon", "zlromani", "zlepona", "zlnavi", "zltatl", "zljabujabu", "zlbarinade", "zlgohma2", "zlskulltula", "zlstalchild", "zlkeese", "zldekuscrub", "zldorephan", "zltulin", "zljabun", "zldongera", "zlsenza", "zlrobbie", "zlmajora", "zlwolflink", "zlmarlon", "zlyiga", "zlyuga", "zldemise", "zlshadowlink", "zlbellum", "zlyona", "zlbeastganon", "zlcalamity", "zlhylia", "zlbud", "zlmaster", "zlkorok", "zlgerudo", "zlsoldier", "zlsheikah", "zlsprout", "zlzonai", "zlilia", "zlcolin", "zlrusl", "zltelma", "zlooccoo", "zldotour", "zlpostman", "zlgorman", "zljosha", "zlbolson", "zlstalhorse", "zlscout", "zlhelmaroc", "zlshadowbeast", "zlstalizalfos", "zlbubble", "zlagitha", "zlbeedle", "zlgonzo", "zlniko", "zlkomali", "zlvaloo", "zlscarecrow", "zlfairyqueen", "zllanayru", "zlordin", "zlfirone", "zleldin", "zltarin", "zlbowwow", "zljolene", "zlbiggoron", "zlsuppa", "zlastor", "zlredlion", "zlcremia", "zlgiant", "zlkaepora", "zlnightmare", "zlagahnim", "zlonox", "zlveran", "zlciela", "zllana", "zlcia", "zlvolga", "zlwizzro", "zlsahasrahla", "zltri", "zllinkle", "zlwindfish", "zlmikau", "zldarmani", "zllulu", "zlmoldoa", "zlgufu", "zlfado", "zlfarore", "zlralph", "zlambi", "zlulrira", "zlmoldome", "zltorreruf", "zlmuzu", "zlingo", "zlmido", "zlkamaro", "zlhena", "zlrichard", "zlmeowmeow", "zlsymin", "zltauro", "zlreede", "zlpipit", "zlkarane", "zlgaepora", "zldodongo", "zltektite", "zlfortune", "zldongero", "zlkoume", "zlkotake", "zlzora", "zligos", "zlpamela", "zlaveil", "zlbeaver", "zlgaro", "zlmambo", "zlmaggie", "zlsalvatore", "zloceanking", "zlashei", "zlheroshade", "zldarkhammer", "zllevias", "zlsaria", "zlaryll", "zlpura", "zlteba", "zlsidon", "zlkohga", "zldarbus", "zlilari", "zllynel", "zlmoblin", "zlchuchu", "zlguardian", "zlhinox", "zlbigokuta", "zlcocco", "zlmoe", "zlyunobo", "zlgoht", "zlsharp", "zldekuking", "zldekuprincess", "zlorca", "zltwinmold", "zlodolwa", "zlwart", "zlkeeta", "zlpoesisters", "zldinolfos", "zlaeralfos", "zlgomess", "zlbaba", "zlflat", "zlblind", "zlbeamos", "zlfloormaster", "zlfreezard", "zlmoonchild", "zlmercari", "zlgentari", "zlfestari", "zlibreri", "zltartnack", "zlsheikahtower", "zlparaglider", "zlultrahand", "zljonari", "zlhylianshield", "zlhookshot", "mkmameko", "mkkomachi", "mkmero", "mktabi", "frfrieren", "frfern", "frstark", "frhimmel", "frheiter", "freisen", "frflamme", "frserie", "frqual", "fraura", "frlinie", "frdraht", "frlugner", "frdenken", "frubel", "frwirbel", "frsein", "frkanne", "frlawine", "frrichter", "frlaufen", "freher", "frgenau", "frmethode", "frland", "frscharf", "frlernen", "frmacht", "frsolitaire", "frgluck", "fredel", "frkraft", "frwolf", "frgrausam", "frspiegel", "frfalsch", "frschlacht", "frbose", "frrivale", "frtot", "frton", "frsense", "frburg", "frzart", "frdunste", "frblei", "frvoll", "frlineal", "frschritt", "frrevolte", "frlange", "frlowe", "friris", "frroutine", "frclematis", "frrolle", "frwehrlos", "frkreis", "frfruh", "frwahrheit", "frfrase", "frkiesel", "frkanone", "frneu", "frweg", "frradar", "frstolz", "frlekture", "frewig", "frbasalt", "frschreck", "frminus", "frlager", "frgrau", "frgranat", "frorden", "frminami", "frwirt", "frmut", "frgabel", "frlecker", "frfass", "frnorm", "frgehen", "frdach", "frarmee", "frhemon", "frzorida", "fryun", "frmilliarde", "frgoddess", "frmaou", "frkennomazoku", "frkoutei", "frrera", "frgenei", "frkoukyouryuu", "frnageru", "frirebun", "frkekuse", "frtorute", "frbonbon", "frkuhen", "frousama", "frsennorumu", "frarumehaku", "frmahouten", "frwaarujoudai", "frgurantsusonchou", "frgazere", "frturknoufu", "frturkyakusouka", "frmugiwara", "frgurantsupanya", "frwaarueihei", "frwaarumaster", "frengshounin", "frmazokusonchou", "frguranatoshinpu", "frguranatoniwashi", "pkhukasumi", "pkhutakeshi", "pkhushirona", "pkhudande", "pkhuririe", "pkhukibana", "pkhumarnie", "pkhuhop", "pkhunemona", "pkhubotan", "pkhuarven", "pkhubrendan", "pkhuharuka", "pkhugloria", "pkhugrusha", "pkhukieran", "pkhucarmine", "pkhulance", "pkhumikan", "pkhualder", "pkhughetsis", "pkhudiantha", "pkhukukui", "pkhuokido", "pkhudaigo", "pkhumikuri", "pkhusakaki", "pkhuen", "pkhuguzma", "pkhukorrina", "pkhururina", "pkhusaito", "pkhuomodaka", "pkhuhassaku", "pkhuchiri", "pkhumatsuba", "pkhuheren", "pkhunorman", "pkhusycamore", "pkhupiers", "pkhuopal", "pkhularry", "pkhuclair", "pkhuwhitney", "pkhufalkner", "pkhubugsy", "pkhujanine", "pkhuchuck", "pkhukaren", "pkhuwill", "pkhudrake", "pkhurowan", "pkhubirch", "pkhuararagi", "pkhubell", "pkhuwally", "pkhuzinnia", "pkhupryce", "pkhublaine", "pkhusurge", "pkhuerika", "pkhusabrina", "pkhukoga", "pkhulorelei", "pkhubruno", "pkhuskyla", "pkhuelesa", "pkhunanu", "pkhumilo", "pkhumagnolia", "pkhusonia", "pkhuagatha", "pkhuphoebe", "pkhulana", "pkhukamado", "pkhumustard", "pkhuhau", "pkhugladion", "pkhumolayne", "pkhukabu", "pkhuallister", "pkhubede", "pkhuavery", "pkhuklara", "pkhurose", "pkhuoleana", "pkhypeony", "pkhuhala", "pkhuolivia", "pkhuhapu", "pkhugordie", "pkhumelony", "pkhuadaman", "pkhuirida", "pkhubrassius", "pkhuiono", "pkhukaty", "pkhutulip", "pkhuryme", "pkhuturo", "pkhusada", "pkhubarry", "pkhucalem", "pkhutierno", "pkhushauna", "pkhutrevor", "pkhucalaba", "pkhukofu", "pkhudendra", "pkhuacerola", "pkhukahili", "pkhupoppy", "pkhulacey", "pkhuvolo", "pkhulaventon", "pkhumina", "pkhucaitlin", "pkhuvalerie", "pkhuwinona", "pkhuflannery", "pkhuroxanne", "pkhuroark", "pkhugardenia", "pkhumaylene", "pkhuvolkner", "pkhufantina", "pkhucandice", "pkhuaaron", "pkhubertha", "pkhuflint", "pkhulucian", "pkhuelm", "pkhuclay", "zlbigpoe", "zlsakurada", "zlerror", "zlraurutotk", "zljovani", "zlgrandma", "zlsmith", "zlhetsu", "zlpenn", "zlrutela", "zlqueengibdo", "zlbug", "zlfrox", "zlstalmaster", "zlgoronelder", "zlbubbulfrog", "zlsaki", "zlganondorftotk", "zlterrako", "zlkarga", "zlshad", "zlgustaf", "zlricky", "zldimitri", "zltracy", "zlthunderbird", "zlhelmethead", "zlleaf", "zlkurow", "zlmalo", "zlalfonzo", "zlbarnes", "dqm3lycanto", "dqm3matango", "dqm3oomedama", "dqm3merman", "dqm3silverdevil", "dqm3shinigami", "dqm3skullgon", "dqm3anklehorn", "dqm3demonpot", "dqm3evilturtle", "dqm3seagolem", "dqm3queenslime", "dqm3dhuran", "dqm3baramoszombie", "dqm3shinryu", "dqm3ramia", "dqm4slimeemperor", "dqm4slimemadura", "dqm4darkslime", "dqm4darkking", "dqm4baalzebub", "dqm4dragongaia", "dqm4goldengolem", "dqm4goldentotem", "dqm4wightking", "dqm4dragonrider", "dqm4hitokuisaberu", "dqm4abarezaru", "dqm4demonking", "dqm4majimatango", "dqm4kingmerman", "dqm4dragonzombie", "dqm5metalkaiser", "dqm5slimestack", "dqm5darkslimeknight", "dqm5bebil", "dqm5killerdemon", "dqm5minidemon", "dqm5skulldon", "dqm5dragoncorpse", "dqm5titanis", "dqm5kong", "dqm5killerape", "dqm5mantigor", "dqm5shadowslime", "dqm5mermandine", "dqm5killingmachine2", "dqm5hellcrusher", "dqm6deathpriest", "dqm6balzack", "dqm6metalkaiserslime", "dqm6killingmachine3", "dqm6konghead", "dqm6muscleutan", "dqm6snowape", "dqm6mandrill", "dqm6baboon", "dqm6hibabango", "dqm6greatmerman", "dqm6zaban", "dqm6kingminidemon", "dqm6babygoyle", "dqm6babydevil", "dqm6smalldead", "dqm7gigademon", "dqm7gemon", "dqm7jamirus", "dqm7shinigami", "dqm7mummy", "dqm7hocuschimera", "dqm7snowbird", "dqm7infernalarmour", "dqm7walkingcorpse", "dqm7drohldrone", "dqm7bloodyhand", "dqm7drackyma", "dqm7clockworkcuckoo", "dqm7greatcrow", "dqm7cosmicchimera", , "dqm8heavyhood", "dqm8shadow", "dqm8funghoul", "dqm8ravenlunatic", "dqm8megazarock", "dqm8heyedra", "dqm8guaardvark", "dqm8demonatarms", "dqm8hadesknight", "dqm8deathhole", "dqm8shade", "dqm8lostsoul", "dqm8metalscorpion", "dqm8mummyboy", "dqm8scorpion", "dqm8liegelizard", "dqm9gigalumph", "dqm9magicarmour", "dqm9hellnino", "dqm9wyverndog", "dqm9cloudsurfer", "dqm9stumpchamp", "dqm9kingcureslime", "dqm9devilroad", "dqm9valencia", "dqm9floatocopier", "dqm9gargoyle", "dqm9freezingfog", "dqm9lowdjinks", "dqm9armlion", "dqm9devilmoth", "dqm9livingstatue", "dqm10sorrowgiant", "dqm10darkgizmo", "dqm10cumulusrex", "dqm10horsedevil", "dqm10samigina", "dqm10barbarossa", "dqm10pocuspoppet", "dqm10terracotta", "dqm10drakeslime", "dqm10livingicestatue", "gs1tir", "gs1gremio", "gs1ted", "gs1viktor", "gs1flik", "gs1riou", "gs2jowy", "gs2nanami", "gs2luc", "gs2odessa", "gs2camus", "gs2mina", "gs2sheena", "gs2leon", "gs2shu", "gs2clive", "gs2georg", "gs2kiba", "gs2ridley", "gs2eilie", "gs2bob", "gs2joshua", "gs3leknaat", "gs3kasumi", "gs3teo", "gs3milich", "gs3luca", "gs3miklotov", "gs3karen", "gs3hugo", "gs3chris", "gs3geddoe", "gs3lazlo", "gs3snowe", "gs3mizuki", "gs3freyjadour", "gs3lyon", "gs3miakis", "gs4futch", "gs4yuber", "gs4neclord", "gs4sarah", "gs4lucia", "gs4jeane", "gs4viki", "gs4oboro", "gs4kyle", "gs4sialeeds", "gs4lymsleia", "gs4elenor", "gs4kika", "gs4lino", "gs4anita", "gs4tengaar", "gs5pesmerga", "gs5sierra", "gs5kahn", "gs5hix", "gs5valeria", "gs5flare", "gs5albert", "gs5sasarai", "gs5zerase", "gs5lucretia", "gs5ferid", "gs5arshtat", "gs5humphrey", "gs5milia", "gs5windy", "gs5mathiu", "gs6sonia", "gs6kasim", "gs6lepant", "gs6cleo", "gs6pahn", "gs6apple", "gs6hauser", "gs6elza", "gs6caesar", "gs6thomas", "gs6nash", "gs6aila", "gs6setsu", "gs6galleon", "gs6raja", "gs6lorelai", "gs7millie", "gs7camille", "gs7kai", "gs7kwanda", "gs7ain", "gs7allen", "gs7glenshiel", "gs7klaus", "gs7jess", "gs7teresa", "gs7gilbert", "gs7salome", "gs7cecil", "gs7piccolo", "gs7zweig", "gs7killey", "gs8bahram", "gs8zahhak", "gs8silva", "gs8juan", "gs8maximillian", "gs8kirkis", "gs8stallion", "gs8crowley", "gs8meg", "gs8rikimaru", "gs8chaco", "gs8percival", "gs8borus", "gs8kenji", "gs8juppo", "gs8mazus", "gs9sylvina", "gs9yamkoo", "gs9emilia", "gs9mamie", "gs9sancho", "gs9fred", "gs9alenia", "gs9dolph", "gs9gizel", "gs9marscal", "gs9jidan", "gs9dilber", "gs9roc", "gs9katarina", "gs9nikea", "gs9norma", "gs10sharon", "gs10eikei", "gs10hans", "gs10rico", "gs10kimberly", "gs10yugo", "gs10ernst", "gs10maha", "gs10childerich", "gs10belcoot", "gs10orok", "gs10sagiri", "gs10dinn", "gs10genshu", "gs10bolgan", "gs10nina", "gtxcurly", "gtxtanner", "gtxkamb", "gtxleon", "gtxking", "gtxdice", "gtxsam", "gtxvictor", "gtxmercedes", "gtxumberto", "gtxmitch", "gtxjezz", "gtxcandy", "gtxbj", "gtxauntie", "gtxsteve", "gtxdoris", "gtxblack", "gtxgonzalez", "gtxhillary", "gtxshrub", "gtxkelly", "gtxcam", "gtxpsycho", "gtxhanson", "gtxjethro", "gtxdwaine", "gtxrichards", "gtxteal", "gtxharry", "gtxlee", "gtxpierre", "gtxpercy", "gtxwilly", "gtxalberto", "gtxpepe", "gtxrico", "gtxted", "gtxfranco", "gtxdawson", "gtxcharlie", "gtxpedro", "gtxpearson", "gtxgriffin", "gtxmarcus", "gtxnick", "gtxzeppelin", "gtxdick", "gtxdicktanner", "gtxcougar", "gtxbanco", "gtxcandyagent", "gtxstreetleader", "gtxogloc", "gtxjizzy", "gtxtbone", "gtxzero", "gtxmaccer", "gtxemmet", "gtxranfali", "gtxsnakehead", "gtxhernandez", "gtxsindacco", "gtxreece", "gtxdenise", "gtxmillie", "gtxhelena", "gtxkatie", "gtxmichelle", "gtxbarbara", "gtxalan", "gtxandre", "gtxbdup", "gtxbenny", "gtxbettina", "gtxberkley", "gtxbigbear", "gtxbigpoppa", "gtxbogman", "gtxfuhrberger", "gtxmadddogg", "gtxsuximu", "gtxbeverly", "gtxbrianjohnson", "gtxguppy", "gtxkane", "gtxlittleweasel", "gtxlittlelion", "gtxjose", "gtxfreddy", "gtxderek", "gtxwhittaker", "gtxmikeleone", "gtxtony", "gtxsilverman", "gtxgal", "dqm11golem", "dqm11killerpanther", "dqm11hoimislime", "dqm11archdemon", "dqm11gigantes", "dqm11slimeknight", "dqm11bubbleslime", "dqm11magician", "dqm11chimera", "dqm11metalhunter", "gonaishin", "pzd2koshumaru", "pzd2darkknight", "pzd2diara", "pzd2manticore", "pzd2ena", "pzd2demonias", "pzd2dotzeus", "pzd2dotthera", "pzd2machinezeus", "pzd2machinehera", "pzd2machineathena", "pzd2orpharion", "pzd2enoch", "pzd2grato", "pzd2wallace", "pzd2amunel", "gb2bahamut", "gb2protobahamut", "gb2beelzebub", "gb2fediel", "gb2blackknight", "gb2orchis", "gb2alec", "gb2helnar", "gb2aristera", "gb2wilnas", "gb2galleon", "gb2wamdus", "gb2luwoh", "gb2michael", "gb2raphael", "gb2uriel", "sv2hiro", "sv2lucia", "sv2mimori", "sv2kazuki", "sv2kai", "sv2alice", "sv2leon", "sv2light", "sv2subaru", "sv2albert", "sv2cerberus", "sv2orchis", "sv2titania", "sv2zecilwenshe", "sv2munyar", "sv2grea", "sv3aether", "sv3daria", "sv3filene", "sv3tsubasa", "sv3seira", "sv3itsuki", "sv3vincent", "sv3fleauesse", "sv3tsukikage", "sv3cornelius", "sv3alicia", "sv3lilium", "sv3maura", "sv3seiya", "sv3ren", "sv3andrea", "sv4haruma", "sv4mikado", "sv4ryuga", "sv4shion", "sv4marguerite", "sv4takuma", "sv4hina", "sv4galmieux", "sv4sinciro", "sv4nio", "sv4valdain", "sv4aenea", "sv4shinobu", "sv4tatsumi", "sv4kandima", "sv4imari", "sv5kaguya", "sv5warden", "sv5belial", "sv5dreizehn", "sv5fuwari", "sv5shymm", "sv5gildaria", "sv5adahime", "sv5vampy", "sv5ceres", "sv5jeanne", "sv5fafnir", "sv5olivier", "sv5unkei", "sv5magachiyo", "sv5aisha", "sv6ewiyar", "sv6barbaros", "sv6zoe", "sv6lumiore", "sv6noinhowell", "sv6rapidhat", "sv6sephie", "sv6velharia", "sv6milaria", "sv6eudie", "sv6mordecai", "sv6astaroth", "sv6hector", "sv6elana", "sv6alice", "sv6kagemitsu", "sv7ginsetsu", "sv7yuzuki", "sv7kuon", "sv7rola", "sv7santateresa", "sv7omnis", "sv7ladica", "sv7marwynn", "sv7lapis", "sv7valnareik", "sv7rulenye", "sv7aragavy", "sv7aurelia", "sv7darkjeanne", "sv7moonalmirage", "sv7liza", "sv8milteo", "sv8gilnelise", "sv8zirnitra", "sv8mjerrabaine", "sv8izudia", "sv8octrice", "sv8raio", "sv8celia", "sv8sahaquiel", "sv8lucifer", "sv8ancientelf", "sv8cassiopeia", "sv8lococo", "sv8belphegor", "sv8alexiel", "sv8grimnir", "sv9yurius", "sv9ishmir", "sv9gabriel", "sv9flauros", "sv9baphomet", "sv9gabrielgb", "sv9anila", "sv9tina", "sv9karen", "sv9marie", "sv9noah", "sv9sturm", "sv9ejelly", "sv9gaine", "sv9mimlemel", "sv9arsha", "sv10rosine", "sv10karva", "sv10hazen", "sv10eso", "sv10tyre", "sv10veritore", "sv10daetta", "sv10jj", "sv10maim", "sv10owen", "sv10cailana", "sv10ulamnuran", "sv10claudia", "sv10almeida", "sv10vanzza", "sv10lacoiffe", "sv11karteira", "sv11milleore", "sv11sahlilao", "sv11galadar", "sv11redluck", "sv11vidal", "sv11drachrist", "sv11weldor", "sv11raguel", "sv11eldorado", "sv11mcboo", "sv11mummie", "sv11witchie", "sv11mcnuggula", "sv11monster", "sv11pumpkin", "sv12ezecrain", "sv12sarya", "sv12barawa", "sv12dorothy", "sv12ryan", "sv12kihar", "sv12kluey", "sv12elta", "sv12astell", "sv12sig", "sv12leona", "sv12mariah", "sv12philosophia", "sv12johan", "sv12zaza", "sv12ludmilla", "junpei", "fuuka", "mitsuru", "akihiko", "shinjiro", "yukari", "scp2bigfoot", "scp2season", "scp2deus", "scp2bride", "scp2witch", "scp2nameless", "scp2eel", "scp2nines", "scp2taboo", "scp2admin", "scp2crow", "scp2light", "scp2goc", "scp2fifth", "scp2sarkic", "scp2gate", "scp3dragons", "scp3deer", "scp3factory", "scp3daybreak", "scp3alexylva", "scp4scarlet", "scp4spiral", "scp4sheaf", "scp4proto", "scp4lock", "scp4swann", "scp4anderson", "scp4ambrose", "scp4chicago", "scp4nobody", "scp4kondraki", "scp4strelnikov", "scp4o501", "scp4o505", "scp4o511", "scp4o513", "pk2titan", "pk2flutter", "pk2porquillion", "pk2masterhop", "pk2bloomcap", "pk2groovy", "pk2foolix", "pk2grubchucker", "pk2longdumple", "pk2armurk", "pk2cottonade", "pk2drake", "pk2schnauz", "pk2donbergman", "pk2nelle", "pk2yorke", "pk3shearwig", "pk3slurker", "pk3scorch", "pk3francois", "pk3dalmo", "pk3pitunia", "pk3puddle", "pk3sheeba", "pk3kaia", "pk3muggs", "pk3dash", "pk3jin", "pk3chewy", "pk3molly", "pk3chet", "pk3grace", "pk4kingsly", "pk4sy", "pk4mika", "pk4osa", "pk4frise", "pk4keesh", "pk4vonda", "pk4twyla", "pk4bernise", "pk4horatio", "pk4sammy", "pk4wolfgang", "pk4corgwin", "pk4toxstool", "pk4shock", "pk4freeze", "tgkaneki", "tgtouka", "tgyoshimura", "tgnishiki", "tgtsukiyama", "tgrize", "tghide", "tgyomo", "tgamon", "tgmado", "mdn2corny", "mdn2firstclass", "mdn2drummer", "mdn2sarge", "mdn2sparky", "mdn2rocker", "mdn2volley", "mdn2boomerang", "mdn2cowpoke", "mdn2snorkel", "mdn2cactus", "mdn2tika", "apluc", "tg2hinami", "tg2ryoko", "tg2kaya", "tg2koma", "tg2itori", "tg2uta", "tg2niko", "tg2yamori", "tg2takizawa", "tg2akira", "tg3shinohara", "tg3suzuya", "tg3eto", "tg3tatara", "tg3noro", "tg3arima", "tg3ayato", "tg3kuro", "tg3shiro", "tg3matsuri", "heavypokey", "fgorikyu", "myakumyaku", "atluscuchulainn"];
      const gen: GeneratedCard = normalizeOriginalSkills({ // nda-original-skill-fix-v1 QR台帳登録前にも直す
        name: name.slice(0, 24),
        epithet: f.epithet.slice(0, 12),
        classId: pickEnum(f.classId, AI_CLASS_IDS, "monster"),
        elementId:
          AI_ELEMENT_ALIASES[f.elementId] ??
          (["fire", "water", "wind", "thunder", "light", "dark", "normal", "flame", "metal", "lovely", "horror", "brave", "faker", "creepy", "dragon", "earth", "ice"].includes(f.elementId)
            ? f.elementId
            : "normal"),
        rarity: f.rarity,
        // Imported HP arrives on the previous bands' scale (or
        // already renewed): remap it into the renewed bands
        // (LR 2500-3000, others 800-1100), keeping any value
        // that already sits inside its band.
        hp: remapStoredHp(f.hp, f.rarity),
        atk,
        intel: atk,
        def: 10,
        spd: clampInt(f.spd, 1, 80),
        skill1Name: f.skill1Name.slice(0, 24),
        skill1Power: clampInt(f.skill1Power, 0, name === "サイタマ" ? 1000 : 300),
        skill1Desc: f.skill1Desc ? f.skill1Desc.slice(0, 60) : null,
        skill1Element:
          AI_ELEMENT_ALIASES[f.skill1Element] ??
          (["fire", "water", "wind", "thunder", "light", "dark", "normal", "flame", "metal", "lovely", "horror", "brave", "faker", "creepy", "dragon", "earth", "ice"].includes(f.skill1Element)
            ? f.skill1Element
            : f.elementId),
        skill2Name: f.skill2Name.slice(0, 24),
        skill2Power: clampInt(f.skill2Power, 0, name === "サイタマ" ? 1000 : 300),
        skill2Desc: f.skill2Desc ? f.skill2Desc.slice(0, 60) : null,
        skill2Element:
          AI_ELEMENT_ALIASES[f.skill2Element] ??
          (["fire", "water", "wind", "thunder", "light", "dark", "normal", "flame", "metal", "lovely", "horror", "brave", "faker", "creepy", "dragon", "earth", "ice"].includes(f.skill2Element)
            ? f.skill2Element
            : f.elementId),
        abilityName: f.abilityName ? f.abilityName.slice(0, 24) : null,
        abilityDesc: f.abilityDesc ? f.abilityDesc.slice(0, 60) : null,
        subElementId:
          f.subElementId &&
          ["fire", "water", "wind", "thunder", "light", "dark", "normal", "flame", "metal", "lovely", "horror", "brave", "faker", "creepy", "dragon", "earth", "ice"].includes(f.subElementId)
            ? f.subElementId
            : null,
        appearance: {
          form: pickEnum(f.appearance.form ?? "", AI_FORMS, formForName(name)),
          ...(f.appearance.species && knownSpecies.includes(f.appearance.species)
            ? { species: f.appearance.species }
            : {}),
          skin: color(f.appearance.skin, "#f2c79b"),
          hairStyle: clampInt(f.appearance.hairStyle, 0, 9),
          hair: color(f.appearance.hair, "#3a2a1a"),
          primary: color(f.appearance.primary, "#5a5a72"),
          secondary: color(f.appearance.secondary, "#5a5a72"),
          accent: color(f.appearance.accent, "#c8ccd8"),
          headgear: pickEnum(f.appearance.headgear, AI_HEADGEAR, "none" as (typeof AI_HEADGEAR)[number]),
          weapon: pickEnum(f.appearance.weapon, AI_WEAPONS, "none" as (typeof AI_WEAPONS)[number]),
          back: pickEnum(f.appearance.back, AI_BACKS, "none" as (typeof AI_BACKS)[number]),
          eye: color(f.appearance.eye, "#20242e"),
        },
        scene: {
          bgTop: color(f.scene.bgTop, "#232c4a"),
          bgBottom: color(f.scene.bgBottom, "#0a0f24"),
          pattern: f.scene.pattern,
          effect: f.scene.effect,
          effectColor: color(f.scene.effectColor, "#c8ccd8"),
        },
      });
      // QR統合登録: the first card registered for this
      // normalized name becomes canonical and shared; a
      // later QR duplicate resolves to the canonical card /
      // illustration instead of minting a divergent copy.
      const canonical = await registerCanonical(ctx, {
        name,
        cardJson: JSON.stringify(gen),
        source: "qr",
      });
      let effectiveGen = gen;
      try {
        const parsed = JSON.parse(canonical.cardJson) as GeneratedCard;
        if (parsed && parsed.name) effectiveGen = { ...gen, ...parsed, name: gen.name };
      } catch {
        // Keep the sanitized payload.
      }
      const row = await insertGenerated(ctx, effectiveGen);
      if (canonical.artBlobKey) {
        await db
          .update(schema.cards)
          .set({ artBlobKey: canonical.artBlobKey })
          .where(eq(schema.cards.id, row.id));
        row.artBlobKey = canonical.artBlobKey;
      }
      ctx.invalidateQueries();
      return { card: await toCard(ctx, row), alreadyOwned: false, cpGained: await awardCp(ctx, row.rarity), summonEnergy: await spendEnergy(ctx) };
    },
  }),

  listCards: defineAction({
    description: "Lists every collected card, newest first.",
    request: z.object({}),
    response: z.object({ cards: z.array(cardSchema) }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.cards)
        .orderBy(desc(schema.cards.id));
      // Cards collected before a fixed definition existed
      // (うちはサスケ / 秋道チョウチョウ) keep their old
      // species/ability in the collection, so the transform
      // preview (呪印状態2 / 秋道チョウチョウ（超蝶）) never appeared. Upgrade
      // those rows in place on listing, not only on re-summon.
      const FIXED_UPGRADE_NAMES = new Set([
        "五条悟", // nda-gojo-v2 所持済み旧五条悟を新仕様・新絵へ寄せる（species jjkgojo維持）
        "伏黒甚爾", "ふしぐろとうじ", // nda-toji-v2 所持済み旧行を新仕様・新絵へ寄せる（species jjktoji維持）
        "ジェノス", "サイタマ", // nda-genos-v2 nda-saitama-art-v2 所持済み旧行を新仕様・新絵へ寄せる（サイタマは絵のみ・仕様不変）
        "デスカーン", "ですかーん", "Cofagrigus", // nda-cofagrigus-v2 所持済み旧デスカーンを乃木憂助仕様・新絵へ寄せる（species cofagrigus維持）
        "バクオング", "ばくおんぐ", "Exploud", // nda-exploud-v2 所持済み旧バクオングを乃木憂助仕様・新絵へ寄せる（species exploud維持）
        "マスカーニャ", "ますかーにゃ", "Meowscarada", // nda-meowscarada-v2 所持済み旧マスカーニャを乃木憂助仕様・新絵へ寄せる（species meowscarada維持）
        "ソーサラー", "そーさらー", // nda-sorcerer-mission-v1 所持済みを固定仕様・絵へ寄せる
        "ネムリン", "ねむりん", // nda-nemurin-mission-v1 所持済みを固定仕様・絵へ寄せる
        "もぐらねこ", "つよつよドラゴン", "さいきょーペンギン", "エレキビー", "えれきびー", "サラマンド", "さらまんど", "タートルキング", "たーとるきんぐ", "お祭り男", "おまつりおとこ", "ウルトラバード", "うるとらばーど", "モンスタービートル", "もんすたーびーとる", "バーバリアン", "ばーばりあん", // nda-tutorial-foes-v1 所持済みを固定仕様・絵へ寄せる // nda-rei-cards-v1 nda-ep2-wave2-v1 所持済みを固定仕様・絵へ寄せる
        "スベテ・ウバウネ", "すべて・うばうね", // nda-subete-ubaune-v1 所持済みを乃木憂助仕様・新絵へ寄せる
        "ジャローダ", "じゃろーだ", "Serperior", // nda-serperior-v2 所持済み旧ジャローダを乃木憂助仕様・新絵へ寄せる（species serperior維持）
        "レミエール・ダン", "れみえーる・だん", "レミエール", "れみえーる", "Remielle Dan", // nda-remielle-dan-v1 所持済み旧レミエール・ダンを乃木憂助仕様・新絵へ寄せる
        "葉瞬光", "イェ・シュングァン", "ようしゅんこう", // nda-ye-shunguang-v1 所持済み旧葉瞬光を乃木憂助仕様・新絵へ寄せる
        "ハガネール", "はがねーる", "Steelix", // nda-steelix-v2 所持済み旧ハガネールを乃木憂助仕様・新絵へ寄せる（species steelix維持）
        "デスバーン", "ですばーん", "Runerigus", // nda-runerigus-v2 所持済み旧デスバーンを乃木憂助仕様・新絵へ寄せる（species runerigus維持）
        "猗窩座", "あかざ", // nda-akaza-v1 所持済み旧猗窩座を乃木憂助仕様・新絵へ寄せる
        "ベロニカ", "べろにか", // nda-veronica-v1 所持済み旧ベロニカを乃木憂助仕様・新絵へ寄せる
        "セーニャ", "せーにゃ", "セーニャ（覚醒）", // nda-senya-v1 所持済み旧セーニャを最終版・新絵へ寄せる
        "我妻善逸", "あがつまぜんいつ", "我妻善逸（覚醒）", // nda-zenitsu-v1 所持済み旧我妻善逸を乃木憂助仕様・新絵へ寄せる
        "甘露寺蜜璃", "かんろじみつり", // nda-mitsuri-v1 所持済み旧甘露寺蜜璃を乃木憂助仕様・新絵へ寄せる
        "坂田銀時", "さかたぎんとき", "銀時", "ぎんとき", "銀さん", // nda-gintoki-v1 所持済み旧坂田銀時を乃木憂助仕様・新絵へ寄せる
        "キズナアイ", "きずなあい", // nda-kizuna-v1 所持済み旧キズナアイを乃木憂助仕様・新絵へ寄せる
        "佐野万次郎（マイキー）", "佐野万次郎", "さのまんじろう", "マイキー", "まいきー", // nda-mikey-v1 所持済み旧マイキーを乃木憂助仕様・新絵へ寄せる
        "ヒカリ（ポケットモンスター）", "ポケットモンスターのヒカリ", "ポケモンのヒカリ", "シンオウのヒカリ", // nda-hikari-v1 所持済みを乃木憂助仕様・新絵へ寄せる（裸名ヒカリはゼノブレイド2側のため入れない）
        "コニー・スプリンガー", "こにー・すぷりんがー", // nda-connie-v1 所持済み旧コニーを乃木憂助仕様・新絵へ寄せる
        "初音ミク", "はつねみく", // nda-miku-v1 所持済み旧初音ミクを乃木憂助仕様・新絵へ寄せる
        "赤井秀一", "あかいしゅういち", "諸星大", // nda-akai-v1 所持済み旧赤井秀一を乃木憂助仕様へ寄せる
        "リーリエ", "りーりえ", "アローラのリーリエ", // nda-lillie-v1/v2 所持済み旧リーリエを乃木憂助仕様・新絵へ寄せる
        "重音テト", "かさねてと", "テト", // nda-teto-v1 所持済み旧テトを指定仕様へ寄せる
        "空条承太郎", "くうじょうじょうたろう", "承太郎", "じょうたろう", "空条承太郎（スタープラチナ・ザ・ワールド）", // nda-jotaro-v1 所持済み旧承太郎を指定仕様へ寄せる
        "うちはサスケ", "うちはさすけ", "サスケ",
        "秋道チョウチョウ", "あきみちちょうちょう", "チョウチョウ",
        // 2026-12-18 player specs: owned rows from the old
        // definitions (mhamidoriya / sdsmeliodas /
        // sdszeldris) must show the new spec and art, not
        // the stored old species/stats/skills.
        "緑谷出久", "みどりやいずく", "デク", "緑谷",
        "メリオダス", "めりおだす",
        "ゼルドリス", "ぜるどりす",
        "ガルーラ",
        "ホウエンのダイゴ", "ツワブキダイゴ", "ダイゴ（ポケットモンスター）", "ユメコ", "モモンガ", "モモンガ（ちいかわ）", "邪蒼鎧デルメゼ", "デルメゼ", "相澤消太", "イレイザーヘッド", "魔神王", "マエル", "まえる", "最高神", "翠将鬼ジェルザーク", "ジェルザーク", "羅刹王バラシュナ", "バラシュナ", "佐藤和真", "冥骸魔レギルラッゾ＆獣魔ローガスト", "レギルラッゾ", "ローガスト", "ネビル・ロングボトム", "ネビル", "人造人間17号", "17号", "ソウブレイズ", "ゲッコウガ", "マフォクシー", "東山コベニ", "コベニ",
        "ホウエンのダイゴ", "ツワブキダイゴ", "ダイゴ（ポケットモンスター）", "ユメコ", "モモンガ", "モモンガ（ちいかわ）", "邪蒼鎧デルメゼ", "デルメゼ", "相澤消太", "イレイザーヘッド", "魔神王", "マエル", "まえる", "最高神", "翠将鬼ジェルザーク", "ジェルザーク", "羅刹王バラシュナ", "バラシュナ", "佐藤和真", "冥骸魔レギルラッゾ＆獣魔ローガスト", "レギルラッゾ", "ローガスト", "ネビル・ロングボトム", "ネビル", "人造人間17号", "17号", "人造人間18号", "18号", "アベンガネ", "人造人間16号", "16号", "セルマックス", "ライザリン・シュタウト",
        "ホウエンのダイゴ", "ツワブキダイゴ", "ダイゴ（ポケットモンスター）", "ユメコ", "モモンガ", "モモンガ（ちいかわ）", "邪蒼鎧デルメゼ", "デルメゼ", "相澤消太", "イレイザーヘッド", "魔神王", "マエル", "まえる", "最高神", "翠将鬼ジェルザーク", "ジェルザーク", "羅刹王バラシュナ", "バラシュナ", "佐藤和真", "冥骸魔レギルラッゾ＆獣魔ローガスト", "レギルラッゾ", "ローガスト", "ネビル・ロングボトム", "ネビル", "人造人間17号", "17号", "トルネコ", "ライアン＆ホイミン", "ライアン", "ホイミン", "ヒードラン", "メガヒードラン", "ジラーチ", "じらーち", "レジエレキ", "れじえれき", "レジドラゴ", "れじどらご", "ドラパルト", "どらぱると", "メタ・グラードン", "メタグラードン", "めたぐらーどん", "惣流・アスカ・ラングレー", "式波・アスカ・ラングレー", "アスカ", "オーガポン", "おーがぽん", "オーガポン（いどのめん）", "オーガポン（かまどのめん）", "オーガポン（いしずえのめん）", "フランキー","フランキー将軍（フランキーしょうぐん）","エヴァンゲリオン初号機（しょごうき）","エヴァ初号機","初号機","ダストダス","ミルホッグ","ヴァルキリー（パズル＆ドラゴンズ）","パズドラのヴァルキリー","アロエ","オーガポン（みどりのめん）","USAピョン","USAピョン（ベイダーモード）","USAピョン（エンペラーモード）","クラピカ","クラピカ（絶対時間）","ウヴォーギン", // nda-all-20261219c
        "かまどのめん","いしずえのめん","中島敦","中島敦（月下獣・虎化）","太宰治","国木田独歩","江戸川乱歩","宮沢賢治","与謝野晶子","谷崎潤一郎","谷崎ナオミ","福沢諭吉","泉鏡花","泉鏡花（夜叉白雪）","田山花袋","春野綺羅子","芥川龍之介","芥川龍之介（天魔纏鎧）","中原中也","中原中也（汚濁）","森鴎外","尾崎紅葉","樋口一葉","夢野久作","梶井基次郎","広津柳浪","立原道造","芥川銀","織田作之助","坂口安吾","フランシス・スコット・キー・フィッツジェラルド","ルーシー・モード・モンゴメリ","マーク・トウェイン","ジョン・スタインベック","ハワード・フィリップス・ラヴクラフト","ハワード（旧支配者化）","エドガー・アラン・ポオ","マーガレット・ミッチェル","ハーマン・メルヴィル","ナサニエル・ホーソーン","フョードル・ドストエフスキー","ニコライ・ゴーゴリ","シグマ（文豪ストレイドッグス）","ブラム・ストーカー","福地桜痴","大倉燁子","条野採菊","末広鉄腸","アガサ・クリスティ","イワン・ゴンチャロフ","アレクサンドル・プーシキン","綾辻行人","ルールー","ワッカ（FFX）","ユウナレスカ","ユウナレスカ（第二形態）","ユウナレスカ（最終形態）","メーガス三姉妹","エボン＝ジュ","鉄刃","峰さやか","鬼丸猛","宮本武蔵（YAIBA）","カゲトラ","庄之助","鉄剣十郎","峰雷蔵","峰静香","佐々木小次郎（YAIBA）","柳生十兵衛（YAIBA）","ゲロ田ゲロ左衛門","ナマコ男","クモ男","ヘビ男","ヒトデ男","カマキリ男","ナメクジ男","バットガイ","やきとりくん","カメレオン・ボナパルト","ドライドライ","金棒博士","風魔小太郎（YAIBA）","天草四郎時貞","石川五右衛門（YAIBA）","武蔵坊弁慶（YAIBA）","かぐや（YAIBA）","ツキカゲ（YAIBA）","龍神（YAIBA）","中島敦", "中島敦（月下獣）", "太宰治", "国木田独歩", "江戸川乱歩", "与謝野晶子", "宮沢賢治", "谷崎潤一郎", "谷崎ナオミ", "福沢諭吉", "泉鏡花", "夜叉白雪", "田山花袋", "春野綺羅子", "芥川龍之介", "芥川龍之介（天魔纏鎧）", "中原中也", "中原中也（汚濁）", "森鴎外", "尾崎紅葉", "樋口一葉", "広津柳浪", "芥川銀", "立原道造", "梶井基次郎", "エリス（文豪ストレイドッグス）", "夢野久作", "ポール・ヴェルレーヌ", "フランシス・スコット・キー・フィッツジェラルド", "ルーシー・モード・モンゴメリ", "ルイーザ・メイ・オルコット", "エドガー・アラン・ポオ", "ハワード・フィリップス・ラヴクラフト", "ハワード・フィリップス・ラヴクラフト（旧支配者）", "ジョン・スタインベック", "マーク・トウェイン", "マーガレット・ミッチェル", "ナサニエル・ホーソーン", "ハーマン・メルヴィル", "フョードル・ドストエフスキー", "ニコライ・ゴーゴリ", "シグマ（文豪ストレイドッグス）", "ブラム・ストーカー", "福地桜痴", "大倉燁子", "条野採菊", "末広鉄腸", "坂口安吾", "織田作之助", "澁澤龍彦", "エリス", "シグマ", // nda-bsd50-v1
        ,"ダークライ","マスキッパ","ミミッキュ","ミミッキュ（ばれたすがた）","ゴン＝フリークス","ゴン","ゴンさん","レイザー","ウボォーギン","ウボォー","ウヴォーギン", // nda-all-20261219e
        "かまどのめん","いしずえのめん","ダークライ","マスキッパ","ミミッキュ","ミミッキュ（ばれたすがた）","ゴン＝フリークス","ゴン","ゴンさん","レイザー","ウボォーギン","ウボォー","ウヴォーギン", // nda-all-20261219e
        "江戸川コナン","コナン","毛利蘭","蘭","工藤新一","ガウェイン（七つの大罪）","ガウェイン（黙示録の四騎士）", // 指定仕様2026-12-19
        "カストロ","かすとろ","水篠旬","みずしのしゅん","ソン・ジヌ","リムル＝テンペスト","リムル・テンペスト","リムル","りむる","マチ＝コマチネ","マチ・コマチネ","マチ","まち","ウェーニバル","うぇーにばる","ダイケンキ（ヒスイのすがた）","ヒスイダイケンキ","ダイケンキ","ワッカ（FFX）","ワッカ（FINAL FANTASY X）","FFXのワッカ","レオリオ＝パラディナイト","レオリオ・パラディナイト","レオリオ","れおりお","エドワード・ニューゲート","白ひげ","しろひげ", // nda-cardsA-20261219
        "ツンデツンデ","つんでつんで","ズガドーン","ずがどーん","ラウドボーン","らうどぼーん","カミツルギ","かみつるぎ","ジヘッド","じへっど","メガオーダイル","めがおーだいる", // nda-six-20261219f
        "スグリ","すぎり","ゼイユ","ぜいゆ","サザレ","さざれ","スグリ（青の円盤）","スグリ青の円盤","すぎり（あおのえんばん）","カスミ","かすみ", // nda-all-20261219g nda-suguri-kasumi-v1
      ]);
      const upgraded = await Promise.all(
        rows.map((r) => (FIXED_UPGRADE_NAMES.has(r.name) ? upgradeToFixed(ctx, r) : r)),
      );
      return { cards: await Promise.all(upgraded.map((r) => toCard(ctx, r))) };
    },
  }),

  listDecks: defineAction({
    description:
      "Lists the player's named decks (each up to three monster cards and three item cards, in deployment order), newest first. Card ids that no longer exist in the collection are dropped from the answer.",
    request: z.object({}),
    response: z.object({
      decks: z.array(
        z.object({
          id: z.number(),
          name: z.string(),
          cardIds: z.array(z.number()),
          itemIds: z.array(z.number()),
          updatedAt: z.string(),
        }),
      ),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.decks)
        .orderBy(desc(schema.decks.id));
      const owned = new Map(
        (await db.select({ id: schema.cards.id, classId: schema.cards.classId }).from(schema.cards)).map(
          (c) => [c.id, c.classId] as const,
        ),
      );
      const parseIds = (raw: string, wantItem: boolean): number[] => {
        try {
          const v = JSON.parse(raw) as unknown;
          if (!Array.isArray(v)) return [];
          return v
            .filter((x): x is number => typeof x === "number" && owned.has(x))
            .filter((x) => (owned.get(x) === "item") === wantItem)
            .slice(0, 3);
        } catch {
          return [];
        }
      };
      return {
        decks: rows.map((r) => ({
          id: r.id,
          name: r.name,
          cardIds: parseIds(r.cardIds, false),
          itemIds: parseIds(r.itemIds, true),
          updatedAt: r.updatedAt.toISOString(),
        })),
      };
    },
  }),

  saveDeck: defineAction({
    description:
      "Creates a named deck, or updates the deck with the given id: up to three monster cards and three item cards from the collection, in deployment order.",
    request: z.object({
      id: z.number().int().positive().optional(),
      name: z.string().trim().min(1).max(40),
      cardIds: z.array(z.number().int().positive()).max(3),
      itemIds: z.array(z.number().int().positive()).max(3),
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const owned = new Map(
        (await db.select({ id: schema.cards.id, classId: schema.cards.classId }).from(schema.cards)).map(
          (c) => [c.id, c.classId] as const,
        ),
      );
      const clean = (ids: number[], wantItem: boolean): number[] =>
        [...new Set(ids)]
          .filter((x) => owned.has(x) && (owned.get(x) === "item") === wantItem)
          .slice(0, 3);
      const values = {
        name: args.name,
        cardIds: JSON.stringify(clean(args.cardIds, false)),
        itemIds: JSON.stringify(clean(args.itemIds, true)),
        updatedAt: new Date(),
      };
      if (args.id != null) {
        const updated = await db
          .update(schema.decks)
          .set(values)
          .where(eq(schema.decks.id, args.id))
          .returning({ id: schema.decks.id });
        if (!updated[0]) throw new Error("そのデッキはない");
        ctx.invalidateQueries();
        return { id: updated[0].id };
      }
      const inserted = await db
        .insert(schema.decks)
        .values(values)
        .returning({ id: schema.decks.id });
      const row = inserted[0];
      if (!row) throw new Error("デッキの保存に失敗しました");
      ctx.invalidateQueries();
      return { id: row.id };
    },
  }),

  deleteDeck: defineAction({
    description: "Deletes one named deck by id. The cards in it stay in the collection.",
    request: z.object({ id: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true) }),
    async handler(ctx, args): Promise<{ ok: true }> {
      const db = ctx.db<typeof schema>();
      await db.delete(schema.decks).where(eq(schema.decks.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  deleteCard: defineAction({
    description: "Removes one card from the collection by id.",
    request: z.object({ id: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true) }),
    async handler(ctx, args): Promise<{ ok: true }> {
      const db = ctx.db<typeof schema>();
      const row = (await db.select().from(schema.cards)
        .where(eq(schema.cards.id, args.id)).limit(1))[0];
      await db.delete(schema.cards).where(eq(schema.cards.id, args.id));
      // nda-world-unique-owner-v1: 世界の1枚が消えたので解放。
      if (row) await releaseOwnedCard(ctx, row);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  createEnemy: defineAction({
    description:
      "Generates three enemy fighters whose combined strength matches the player's party (1-3 cards), without saving them. CPU battles field only wild enemies — SP / LR cards are strictly banned there, even against an LR party (answered with stronger stat scaling instead). League and random battles field fixed characters that carry a real generated illustration (never the procedural-sprite wild monsters), can field special picks including サイタマ (who leaves at battle start), and answer an LR party with a strong high-rarity team — LR capped at one per CPU team in every mode.",
    request: z.object({
      cardIds: z.array(z.number().int().positive()).min(1).max(3),
      seed: z.number().int().min(0),
      mode: z.enum(["cpu", "league", "random", "custom"]).optional(),
    }),
    response: z.object({ enemies: z.array(fighterSchema).length(3) }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const power = (s: { hp: number; atk: number; spd: number }) =>
        s.hp / 4 + s.atk + s.spd;
      let partyPower = 0;
      let lrCount = 0;
      for (const id of args.cardIds) {
        const rows = await db
          .select()
          .from(schema.cards)
          .where(eq(schema.cards.id, id))
          .limit(1);
        if (!rows[0]) throw new Error("カードが見つかりません");
        if (rowStrengthRarity(rows[0]) === "lr") lrCount++;
        partyPower += power(rows[0]);
      }
      // LR cards deploy only one per party.
      if (lrCount > 1) throw new Error("LRカードはデッキに1枚まで");

      // The CPU team rules, strictly:
      // - CPU対戦 never fields SP / LR cards. No exceptions —
      //   not even as an answer to the player's LR (there the
      //   reply is stronger stat scaling, below, with ordinary
      //   wild enemies). Every illustrated fixed character is
      //   SP or LR rarity, so this mode cannot use the
      //   illustrated pool at all.
      // - リーグ対戦 / ランダム対戦 may field special picks
      //   (サイタマ included; he leaves at battle start) and
      //   answer an LR party in kind — but LR is capped at
      //   one per CPU team in every mode.
      const playerHasLr = lrCount > 0;
      const specialChance =
        args.mode === "cpu"
          ? 0
          : playerHasLr
            ? 1
            : args.mode === "league"
              ? 0.45
              : 0.3;
      // Deterministic 0..1 rolls from the battle seed, so a given
      // seed always produces the same enemy team.
      const rollFor = (salt: number) => {
        let h = (args.seed ^ Math.imul(salt, 0x9e3779b9)) >>> 0;
        h = Math.imul(h ^ (h >>> 15), 0x85ebca6b) >>> 0;
        h ^= h >>> 13;
        return (h >>> 0) / 4294967296;
      };

      const usedNames = new Set<string>();
      // LR is capped at one per team — for the CPU too,
      // strictly: once an LR takes a slot, no later slot
      // may resolve to an LR, however the rolls fall.
      let cpuLrUsed = false;
      const enemies: z.infer<typeof fighterSchema>[] = [];
      for (let i = 0; i < 3; i++) {
        let seed = args.seed + i * 7919;
        let name: string;
        let gen: GeneratedCard;
        let specialPick: { name: string; gen: GeneratedCard } | null = null;
        if (rollFor(1000 + i) < specialChance) {
          // A fixed special character takes this slot.
          if (playerHasLr) {
            // The player fielded an LR: answer in kind.
            // Hunt the special pool for an LR of our own
            // (Saitama excluded - he would walk out at battle
            // start), falling back to the first SP the rolls
            // offer, so the whole team is high-rarity and strong.
            let bestSp: { name: string; gen: GeneratedCard } | null = null;
            let bestSpPower = -1;
            for (let attempt = 0; attempt < 200 && !specialPick; attempt++) {
              const candIdx = Math.floor(
                rollFor(3000 + i * 1000 + attempt) * SPECIAL_ENEMY_NAMES.length,
              );
              const candName =
                SPECIAL_ENEMY_NAMES[candIdx % SPECIAL_ENEMY_NAMES.length] ?? "";
              if (!candName || candName === "サイタマ" || usedNames.has(candName)) continue;
              const candGen = generateFromName(candName);
              if (strengthRarity(candGen) === "lr" && !cpuLrUsed) {
                specialPick = { name: candName, gen: candGen };
              } else if (strengthRarity(candGen) !== "lr" && power(candGen) > bestSpPower) {
                bestSp = { name: candName, gen: candGen };
                bestSpPower = power(candGen);
              }
            }
            if (!specialPick && bestSp) specialPick = bestSp;
          }
          if (!specialPick) {
            let idx = Math.floor(rollFor(2000 + i) * SPECIAL_ENEMY_NAMES.length);
            let guardSpecial = 0;
            let candidate: { name: string; gen: GeneratedCard } | null = null;
            while (guardSpecial < SPECIAL_ENEMY_NAMES.length * 2) {
              const pickName =
                SPECIAL_ENEMY_NAMES[idx % SPECIAL_ENEMY_NAMES.length] ?? "サイタマ";
              idx++;
              guardSpecial++;
              if (usedNames.has(pickName)) continue;
              const pickGen = generateFromName(pickName);
              // The one-LR cap binds here too: a second
              // LR name is skipped over, never fielded.
              if (strengthRarity(pickGen) === "lr" && cpuLrUsed) continue;
              candidate = { name: pickName, gen: pickGen };
              break;
            }
            // If the whole pool was unusable, this slot
            // falls through to a wild enemy below.
            if (candidate) specialPick = candidate;
          }
          if (specialPick) {
            usedNames.add(specialPick.name);
            if (strengthRarity(specialPick.gen) === "lr") cpuLrUsed = true;
          }
        }
        if (specialPick) {
          name = specialPick.name;
          gen = specialPick.gen;
        } else if (args.mode === "cpu") {
          // CPU対戦: illustrated fixed characters too (the
          // player asked for real art on CPU foes), but never
          // SP / LR rarity — the pick's rarity is presented
          // as ultra and LR names are skipped outright.
          const start = Math.floor(
            rollFor(5000 + i) * SPECIAL_ENEMY_NAMES.length,
          );
          const pick = pickIllustratedEnemy(start, usedNames);
          if (pick) {
            name = pick.name;
            gen = { ...pick.gen, rarity: strengthRarity(pick.gen) };
            usedNames.add(name);
          } else {
            name = randomEnemyName(seed);
            usedNames.add(name);
            gen = generateFromName(name);
          }
        } else {
          // リーグ / ランダム regular slots field illustrated
          // fixed characters from the pool above — real
          // generated art only, never the syllable-name wild
          // monsters that render as procedural sprites.
          const start = Math.floor(
            rollFor(4000 + i) * SPECIAL_ENEMY_NAMES.length,
          );
          const pick = pickIllustratedEnemy(start, usedNames);
          if (pick) {
            name = pick.name;
            gen = pick.gen;
            usedNames.add(name);
          } else {
            // Defensive fallback; the pool is never empty in
            // practice (~5,400 illustrated characters).
            name = randomEnemyName(seed);
            usedNames.add(name);
            gen = generateFromName(name);
          }
        }
        const jitter = 0.9 + (((seed >> 7) % 21) / 100);
        // The three enemies together match the party's combined power.
        let factor = Math.min(
          3,
          Math.max(0.3, (partyPower / 3 / power(gen)) * jitter),
        );
        // リーグ対戦: every foe is scaled up well past the party.
        // ランダム対戦: each foe's strength is rolled freely,
        // ignoring the party's power entirely.
        if (args.mode === "league") factor = Math.min(4, factor * 1.45);
        if (args.mode === "random") {
          factor = 0.5 + (((seed >> 11) % 100) / 100) * 1.4;
        }
        // Facing the player's LR, every foe also scales up
        // beyond the plain power match, and never below its
        // own base strength.
        if (playerHasLr && args.mode !== "random") {
          factor = Math.min(4, Math.max(1.1, factor * 1.3));
        }
        const enemyHp = Math.round(gen.hp * factor);
        const enemyAtk = Math.min(40, Math.round(gen.atk * factor));
        let enemyRarity = strengthRarity({
          hp: enemyHp, atk: enemyAtk, spd: gen.spd,
          skill1Power: gen.skill1Power, skill2Power: gen.skill2Power,
          abilityName: gen.abilityName, abilityDesc: gen.abilityDesc,
          classId: gen.classId,
        });
        // LR is capped at one per CPU team, and CPU対戦
        // never fields an LR at all (UR is its ceiling).
        if (enemyRarity === "lr" && (args.mode === "cpu" || enemies.some((e) => e.rarity === "lr"))) {
          enemyRarity = "legend";
        }
        enemies.push({
          name: gen.name,
          epithet: gen.epithet,
          classId: gen.classId,
          elementId: unifyElementId(gen.elementId),
          rarity: enemyRarity,
          hp: enemyHp,
          // Enemy こうげき is capped at 40 too, however strong
          // the party scaling makes the foe.
          atk: enemyAtk,
          def: clampAbsStat(defenseForCard({ name: gen.name, hp: enemyHp, atk: enemyAtk, spd: gen.spd, classId: gen.classId, elementId: gen.elementId, subElementId: gen.subElementId })), // nda-abs-stat-max-255-v1
          spd: clampAbsStat(gen.spd),
          skill1Name: gen.skill1Name,
          skill1Power: gen.skill1Power,
          skill1Desc: heatDesc(gen.skill1Desc),
          skill1Element: unifyElementId(gen.skill1Element ?? gen.elementId),
          skill2Name: gen.skill2Name,
          skill2Power: gen.skill2Power,
          skill2Desc: heatDesc(gen.skill2Desc),
          skill2Element: gen.skill2Element ? unifyElementId(gen.skill2Element) : gen.skill2Element,
          abilityName: gen.abilityName,
          abilityDesc: heatDesc(gen.abilityDesc),
          subElementId: gen.subElementId ? unifyElementId(gen.subElementId) : null,
          appearance: gen.appearance,
          scene: gen.scene,
          artUrl: null,
        });
      }
      // No boss swap. CPU対戦 teams are always three wild enemies;
      // リーグ対戦 / ランダム対戦 teams may include fixed special
      // characters (SP / LR) rolled above.
      return { enemies };
    },
  }),

  recordBattle: defineAction({
    description:
      "Records a battle outcome: updates wins/losses for every card in the party and pays coins once. Defeated enemies are never added to the collection. In ランクマッチ (mode league) the result also moves the player's rating, ladder position and record.",
    request: z.object({
      cardIds: z.array(z.number().int().positive()).min(1).max(3),
      won: z.boolean(),
      enemyNames: z.array(z.string().trim().min(1).max(20)).min(1).max(3),
      mode: z.enum(["cpu", "practice", "league", "random", "custom"]).optional(),
      movesUsed: z.number().int().min(0).max(999).optional(), // nda-sorcerer-mission-v1 わざ使用回数
    }),
    response: z.object({
      cards: z.array(cardSchema),
      coins: z.number(),
      coinsGained: z.number(),
      // Present only for ランクマッチ results.
      // 勝利報酬の宝箱 (nda-mycolle-v1): 確率で新しい
      // マイコレ背景が手に入る。
      chestBg: z.object({ bgId: z.string(), bgName: z.string() }).nullable(),
      chest: z.object({ kind: z.string(), label: z.string(), kakuenKind: z.string().optional(), kakuenLabel: z.string().optional(), rewardKind: z.string(), rewardLabel: z.string(), rewardValue: z.string() }).nullable().optional(), // nda-chest-kakuen-v1
      levelUp: expAwardSchema,
      rank: z
        .object({
          rateBefore: z.number(),
          rateAfter: z.number(),
          rateDelta: z.number(),
          positionBefore: z.number(),
          positionAfter: z.number(),
          tier: z.string(),
          subRank: z.string(),
          wins: z.number(),
          losses: z.number(),
          streak: z.number(),
        })
        .nullable(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const coinsGained = args.won ? 30 : 5;
      const updatedCards = [];
      for (const id of args.cardIds) {
        const rows = await db
          .select()
          .from(schema.cards)
          .where(eq(schema.cards.id, id))
          .limit(1);
        const card = rows[0];
        if (!card) throw new Error("カードが見つかりません");
        const updated = await db
          .update(schema.cards)
          .set({
            wins: card.wins + (args.won ? 1 : 0),
            losses: card.losses + (args.won ? 0 : 1),
          })
          .where(eq(schema.cards.id, id))
          .returning();
        if (updated[0]) updatedCards.push(await toCard(ctx, updated[0]));
      }

      const prof = await ensureProfile(ctx);
      // ランクマッチ: a win pays +24 rating (plus a streak
      // bonus of +2 per consecutive win, capped at +10), a
      // loss costs 18; the rating never drops below 1000.
      let rank: {
        rateBefore: number;
        rateAfter: number;
        rateDelta: number;
        positionBefore: number;
        positionAfter: number;
        tier: string;
        subRank: string;
        wins: number;
        losses: number;
        streak: number;
      } | null = null;
      const patch: Partial<ProfileRow> = { coins: prof.coins + coinsGained };
      if (args.mode === "league") {
        const rateBefore = prof.rankRate;
        const streakAfter = args.won ? prof.rankStreak + 1 : 0;
        const delta = args.won
          ? 24 + Math.min(10, Math.max(0, prof.rankStreak) * 2)
          : -18;
        const rateAfter = Math.max(1000, rateBefore + delta);
        const standingAfter = rankStanding(rateAfter);
        const winsAfter = prof.rankWins + (args.won ? 1 : 0);
        const lossesAfter = prof.rankLosses + (args.won ? 0 : 1);
        patch.rankRate = rateAfter;
        patch.rankWins = winsAfter;
        patch.rankLosses = lossesAfter;
        patch.rankStreak = streakAfter;
        rank = {
          rateBefore,
          rateAfter,
          rateDelta: rateAfter - rateBefore,
          positionBefore: rankStanding(rateBefore).position,
          positionAfter: standingAfter.position,
          tier: standingAfter.tier,
          subRank: standingAfter.subRank,
          wins: winsAfter,
          losses: lossesAfter,
          streak: streakAfter,
        };
      }
      const updated = await db
        .update(schema.profile)
        .set(patch)
        .where(eq(schema.profile.id, prof.id))
        .returning();
      // ミッション当日カウンタ（nda-mission-v1）
      const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      await db.insert(schema.questClaims).values({ questKey: `${missionCountPrefix("battlesToday")}${stamp}` }).onConflictDoNothing();
      // nda-sorcerer-mission-v1: わざ30回ミッション用カウンタ。
      if ((args.movesUsed ?? 0) > 0) {
        await db.insert(schema.questClaims).values({ questKey: `mission-count:movesUsed:all:${stamp}:${Math.min(999, args.movesUsed!)}` }).onConflictDoNothing();
      }
      if (args.won) {
        await db.insert(schema.questClaims).values({ questKey: `${missionCountPrefix("winsToday")}${stamp}` }).onConflictDoNothing();
      } else {
        // nda-sandbag-title-v1: 10回敗北で称号「サンドバック」
        await db.insert(schema.questClaims).values({ questKey: `title-sandbag-loss:${stamp}` }).onConflictDoNothing();
        const claimed = await claimedQuestKeys(ctx);
        const losses = [...claimed].filter((k) => k.startsWith("title-sandbag-loss:")).length;
        if (losses >= 10 && !claimed.has("title-sandbag")) {
          await db.insert(schema.questClaims).values({ questKey: "title-sandbag" }).onConflictDoNothing();
          await db.update(schema.profile).set({ titleId: "sandbag" }).where(eq(schema.profile.id, prof.id));
        }
      }
      const chest = args.won ? await rollVictoryChest(ctx) : null;
      const chestBg = chest?.rewardKind === "mycolle" ? { bgId: chest.rewardValue, bgName: chest.rewardLabel } : null;
      // バトル経験値 (nda-player-level-v1): 勝利30・敗北10。
      const levelUp = await awardPlayerExp(ctx, args.won ? 30 : 10);
      ctx.invalidateQueries();
      return {
        cards: updatedCards,
        coins: (updated[0]?.coins ?? prof.coins + coinsGained) + levelUp.cpGained,
        coinsGained,
        chestBg,
        chest,
        levelUp,
        rank,
      };
    },
  }),

  // ---- その他 hub: メール / あいことば / キャンペーン ----
  // Definitions live in extras.ts, shared with the GitHub
  // Pages browser-local backend. Read / claimed / redeemed
  // state rides quest_claims keys (mail-read:*, mail-present:*,
  // password:*), so no extra table is needed.
  listMail: defineAction({
    description:
      "Lists the operator mail （その他→メール: notices and ジュエル presents, with read/claimed state) and the running campaigns （その他→キャンペーン, with whether their password reward was already redeemed).",
    request: z.object({}),
    response: z.object({
      mails: z.array(
        z.object({
          id: z.string(),
          title: z.string(),
          body: z.string(),
          presentCp: z.number(),
          dateLabel: z.string(),
          read: z.boolean(),
          presentClaimed: z.boolean(),
        }),
      ),
      campaigns: z.array(
        z.object({
          id: z.string(),
          title: z.string(),
          body: z.string(),
          periodLabel: z.string(),
          passwordId: z.string().nullable(),
          redeemed: z.boolean(),
        }),
      ),
    }),
    async handler(ctx) {
      const claimed = await claimedQuestKeys(ctx);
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
  }),

  markMailRead: defineAction({
    description: "Marks one operator mail as read.",
    request: z.object({ mailId: z.string().min(1).max(64) }),
    response: z.object({ ok: z.literal(true) }),
    async handler(ctx, args): Promise<{ ok: true }> {
      if (!MAIL_DEFS.some((m) => m.id === args.mailId)) {
        throw new Error("そのメールはない");
      }
      const db = ctx.db<typeof schema>();
      await db
        .insert(schema.questClaims)
        .values({ questKey: mailReadKey(args.mailId) })
        .onConflictDoNothing();
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  claimMailPresent: defineAction({
    description:
      "Claims the ジュエル present attached to one operator mail (once per mail) and pays it into the wallet.",
    request: z.object({ mailId: z.string().min(1).max(64) }),
    response: z.object({ ok: z.literal(true), cpGained: z.number() }),
    async handler(ctx, args): Promise<{ ok: true; cpGained: number }> {
      const mail = MAIL_DEFS.find((m) => m.id === args.mailId);
      if (!mail || mail.presentCp <= 0) throw new Error("そのメールにプレゼントはない");
      const claimed = await claimedQuestKeys(ctx);
      if (claimed.has(mailPresentKey(mail.id))) {
        throw new Error("もう受け取っている");
      }
      const db = ctx.db<typeof schema>();
      await db
        .insert(schema.questClaims)
        .values({ questKey: mailPresentKey(mail.id) })
        .onConflictDoNothing();
      await db
        .insert(schema.questClaims)
        .values({ questKey: mailReadKey(mail.id) })
        .onConflictDoNothing();
      const cpGained = await awardCpAmount(ctx, mail.presentCp);
      ctx.invalidateQueries();
      return { ok: true, cpGained };
    },
  }),

  redeemPassword: defineAction({
    description:
      "Redeems an あいことば password: pays its ジュエル present, or adds the password-only limited card (which name summoning and code summoning can never produce) to the collection. Each password pays out once; redeeming the limited-card password again returns the owned card.",
    request: z.object({ password: z.string().trim().min(1).max(48) }),
    response: z.object({
      rewardLabel: z.string(),
      cpGained: z.number(),
      alreadyOwned: z.boolean(),
      card: cardSchema.nullable(),
    }),
    async handler(ctx, args) {
      const def = findPassword(args.password);
      if (!def) throw new Error("あいことばが合わなかった");
      const db = ctx.db<typeof schema>();
      const claimed = await claimedQuestKeys(ctx);
      const alreadyRedeemed = claimed.has(passwordKey(def.id));
      if (def.limitedCard) {
        // nda-same-name-reward-v1: 同名SPが先にあっても報酬
        // モンスターをもらえるようモンスター側だけで判定。
        const existing = (await db
          .select()
          .from(schema.cards)
          .where(eq(schema.cards.name, LIMITED_CARD.name)))
          .filter((r) => r.classId !== "item");
        if (existing[0]) {
          return {
            rewardLabel: def.rewardLabel,
            cpGained: 0,
            alreadyOwned: true,
            card: await toCard(ctx, existing[0]),
          };
        }
        const row = await insertGenerated(ctx, LIMITED_CARD);
        await db
          .insert(schema.questClaims)
          .values({ questKey: passwordKey(def.id) })
          .onConflictDoNothing();
        ctx.invalidateQueries();
        return {
          rewardLabel: def.rewardLabel,
          cpGained: 0,
          alreadyOwned: false,
          card: await toCard(ctx, row),
        };
      }
      // nda-next-original-v1: 「へんしん/変身」「EX」は何回でも。
      if (def.nextTransform || def.nextEx) {
        await db.insert(schema.questClaims)
          .values({ questKey: def.nextTransform ? "next-original-transform-v1" : "next-original-ex-v1" })
          .onConflictDoNothing();
        ctx.invalidateQueries();
        return { rewardLabel: def.rewardLabel, cpGained: 0, alreadyOwned: false, card: null };
      }
      // nda-rainbow-crystal-v1: 「レベルマックス」は何度でも。
      // 受取済み記録は付けず、入力のたび虹色の大結晶を1個渡す。
      if (def.rainbowCrystal) {
        const prof = await ensureProfile(ctx);
        const db2 = ctx.db<typeof schema>();
        await db2.update(schema.profile).set({ rainbowCrystals: sql`${schema.profile.rainbowCrystals} + 1` }).where(eq(schema.profile.id, prof.id));
        ctx.invalidateQueries();
        return { rewardLabel: def.rewardLabel, cpGained: 0, alreadyOwned: false, card: null };
      }
      if (alreadyRedeemed) {
        return {
          rewardLabel: def.rewardLabel,
          cpGained: 0,
          alreadyOwned: true,
          card: null,
        };
      }
      await db
        .insert(schema.questClaims)
        .values({ questKey: passwordKey(def.id) })
        .onConflictDoNothing();
      let cpGained = 0;
      if (def.energyMax) {
        const prof = await ensureProfile(ctx);
        await db
          .update(schema.profile)
          .set({ summonEnergy: settleEnergy(prof).energy + GACHA_TICKET_DAILY, summonEnergyAt: settleEnergy(prof).anchor })
          .where(eq(schema.profile.id, prof.id));
      } else if (def.cpMax) {
        const prof = await ensureProfile(ctx);
        cpGained = Math.max(0, 99999 - prof.coins);
        await db
          .update(schema.profile)
          .set({ coins: 99999 })
          .where(eq(schema.profile.id, prof.id));
      } else {
        cpGained = await awardCpAmount(ctx, def.cp);
      }
      ctx.invalidateQueries();
      return {
        rewardLabel: def.rewardLabel,
        cpGained,
        alreadyOwned: false,
        card: null,
      };
    },
  }),


  listMissions: defineAction({
    description: "Lists daily and main missions with progress and claimable state (nda-mission-v1).",
    request: z.object({ tutorialDone: z.boolean().optional() }), // nda-nemurin-mission-v1
    response: z.object({ missions: z.array(missionItemSchema), dayKey: z.string() }),
    async handler(ctx, args) {
      if (args.tutorialDone) { const db = ctx.db<typeof schema>(); await db.insert(schema.questClaims).values({ questKey: "tutorial-complete-v1" }).onConflictDoNothing(); } // nda-nemurin-mission-v1 既存完了者も一度だけ
      const progress = await missionProgress(ctx);
      const claimed = await claimedQuestKeys(ctx);
      return { missions: allMissionDefs().map((d) => missionView(d, progress, claimed)), dayKey: missionDayKey() };
    },
  }),

  claimMission: defineAction({
    description: "Claims a completed mission reward: gacha tickets, ジュエル, or the special limited card.",
    request: z.object({ missionId: z.string().min(1).max(64), tutorialDone: z.boolean().optional() }), // nda-nemurin-mission-v1
    response: z.object({
      rewardLabel: z.string(), ticketsGained: z.number(), cpGained: z.number(),
      card: cardSchema.nullable(), alreadyOwned: z.boolean(),
      gachaSkin: z.string().nullable(), // nda-gacha-skin-ozora-v1
    }),
    async handler(ctx, args) {
      const def = allMissionDefs().find((d) => d.id === args.missionId);
      if (!def) throw new Error("そのミッションはない");
      if (args.tutorialDone) { const db0 = ctx.db<typeof schema>(); await db0.insert(schema.questClaims).values({ questKey: "tutorial-complete-v1" }).onConflictDoNothing(); } // nda-nemurin-mission-v1
      const claimed = await claimedQuestKeys(ctx);
      if (claimed.has(missionClaimKey(def))) throw new Error("もう受け取っている");
      const progress = await missionProgress(ctx);
      if ((progress[def.metric] ?? 0) < def.target) throw new Error("まだ達成していない");
      const db = ctx.db<typeof schema>();
      await db.insert(schema.questClaims).values({ questKey: missionClaimKey(def) }).onConflictDoNothing();
      let cpGained = 0;
      let card = null;
      let alreadyOwned = false;
      if (def.tickets > 0) {
        const prof = await ensureProfile(ctx);
        const s = settleEnergy(prof);
        await db.update(schema.profile)
          .set({ summonEnergy: s.energy + def.tickets, summonEnergyAt: s.anchor })
          .where(eq(schema.profile.id, prof.id));
      }
      if (def.cp > 0) cpGained = await awardCpAmount(ctx, def.cp);
      if (def.limitedCard || def.rewardCardName) {
        // nda-sorcerer-mission-v1: ソーサラーは召喚固定と同仕様。
        const rewardCard = def.rewardCardName ? (nemurin20261230Card(def.rewardCardName) ?? sorcerer20261228Card(def.rewardCardName)) : LIMITED_CARD; // nda-nemurin-mission-v1
        const existing = (await db.select().from(schema.cards)
          .where(eq(schema.cards.name, rewardCard.name)))
          .filter((r) => r.classId !== "item"); // nda-same-name-reward-v1
        if (existing[0]) {
          alreadyOwned = true;
          card = await toCard(ctx, existing[0]);
          cpGained = await awardCpAmount(ctx, 1000);
        } else {
          // nda-mission-unique-exempt-v1 (2027-01-01 未來指示):
          // ミッションで手に入るカードは誰でも所持できる。
          card = await toCard(ctx, await insertGenerated(ctx, rewardCard, false, { exemptUnique: true }));
        }
      }
      ctx.invalidateQueries();
      return { rewardLabel: def.rewardLabel, ticketsGained: def.tickets, cpGained, card, alreadyOwned, gachaSkin: def.rewardGachaSkin ?? null }; // nda-gacha-skin-ozora-v1
    },
  }),

  claimStoryReward: defineAction({
    description: "Claims the one-time story reward: episode 1 forest chest 300ジュエル, episodes 2-24 first-clear ジュエル + gacha tickets (nda-story-adv-v1 / nda-story-grandprix-v1).",
    request: z.object({ episode: z.number().int().min(1).max(24) }), // nda-story-grandprix-v1 全24話
    response: z.object({
      rewardLabel: z.string(), ticketsGained: z.number(), cpGained: z.number(),
    }),
    async handler(ctx, args) {
      const def = STORY_REWARDS[args.episode];
      if (!def) throw new Error("その話はない");
      const claimed = await claimedQuestKeys(ctx);
      if (claimed.has(storyRewardKey(args.episode))) throw new Error("もう受け取っている");
      const db = ctx.db<typeof schema>();
      await db.insert(schema.questClaims).values({ questKey: storyRewardKey(args.episode) }).onConflictDoNothing();
      const prof = await ensureProfile(ctx);
      const st = settleEnergy(prof);
      await db.update(schema.profile)
        .set({ summonEnergy: st.energy + def.tickets, summonEnergyAt: st.anchor })
        .where(eq(schema.profile.id, prof.id));
      const cpGained = await awardCpAmount(ctx, def.cp);
      ctx.invalidateQueries();
      return {
        rewardLabel: def.tickets > 0
          ? `初回クリア報酬 ${def.cp.toLocaleString()}ジュエル・チケット${def.tickets}枚`
          : `宝箱から${def.cp.toLocaleString()}ジュエル`,
        ticketsGained: def.tickets, cpGained,
      };
    },
  }),

  buyPremiumSeal: defineAction({
    description:
      "Buys one プレミアムスリーブ in the ショップ for 5000ジュエル; the seal goes into the player's inventory until applied to a card.",
    request: z.object({}),
    response: z.object({ ok: z.literal(true), coins: z.number(), premiumSeals: z.number() }),
    async handler(ctx): Promise<{ ok: true; coins: number; premiumSeals: number }> {
      const prof = await ensureProfile(ctx);
      if (prof.coins < PREMIUM_SEAL_PRICE) {
        throw new Error(`ジュエルが足りないよ。プレミアムスリーブは${PREMIUM_SEAL_PRICE.toLocaleString()}ジュエル（今 ${prof.coins.toLocaleString()}ジュエル）`);
      }
      const db = ctx.db<typeof schema>();
      await db
        .update(schema.profile)
        .set({
          coins: sql`${schema.profile.coins} - ${PREMIUM_SEAL_PRICE}`,
          premiumSeals: sql`${schema.profile.premiumSeals} + 1`,
        })
        .where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true, coins: prof.coins - PREMIUM_SEAL_PRICE, premiumSeals: prof.premiumSeals + 1 };
    },
  }),

  applyPremiumSeal: defineAction({
    description:
      "Sticks one owned プレミアムスリーブ onto a collected card, premium-izing it permanently (gold rainbow premium frame).",
    request: z.object({ cardId: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true), premiumSeals: z.number(), cardName: z.string() }),
    async handler(ctx, args): Promise<{ ok: true; premiumSeals: number; cardName: string }> {
      const prof = await ensureProfile(ctx);
      if (prof.premiumSeals < 1) {
        throw new Error("プレミアムスリーブを持っていないよ。ショップで買ってね");
      }
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, args.cardId)).limit(1);
      const row = rows[0];
      if (!row) throw new Error("カードが見つかりません");
      if (row.premium === 1) throw new Error(`「${row.name}」はもうプレミアム化済みだよ`);
      await db.update(schema.cards).set({ premium: 1 }).where(eq(schema.cards.id, row.id));
      await db
        .update(schema.profile)
        .set({ premiumSeals: sql`${schema.profile.premiumSeals} - 1` })
        .where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true, premiumSeals: prof.premiumSeals - 1, cardName: row.name };
    },
  }),

  // nda-ex-evolve-v1 (2026-12-29 未來指示): 5000ジュエルでEX化、
  // 技名も見た目も変わって強くなる。レアリティは変わらない。
  exEvolveCard: defineAction({
    description: "EX-evolves an EX-capable collected card for 5000ジュエル; appearance, epithet, stats, ability and skill names change and grow stronger, rarity stays as before. Currently ジェーン・ドゥ only.",
    request: z.object({ cardId: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true), coins: z.number(), cardName: z.string() }),
    async handler(ctx, args): Promise<{ ok: true; coins: number; cardName: string }> {
      const EX_COST = 5000;
      const prof = await ensureProfile(ctx);
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, args.cardId)).limit(1);
      const row = rows[0];
      if (!row) throw new Error("カードが見つかりません");
      let species = ""; let exUnlocked = false; let app0: any = {};
      try { app0 = JSON.parse(row.appearance); species = app0.species ?? ""; exUnlocked = !!app0.exUnlocked; } catch { /* ignore */ }
      if (species !== "zzjane") {
        // nda-ex-rare-v1: 稀に出たEX化可能カードの汎用EX化。
        if (app0.exForm) throw new Error(`「${row.name}」はもうEX化済みだよ`);
        if (!app0.exPossible) throw new Error(`「${row.name}」はEX化できないカードだよ`);
        const cost0 = exUnlocked ? 0 : EX_COST;
        if (prof.coins < cost0) throw new Error(`ジュエルが足りないよ。EX化は${EX_COST.toLocaleString()}ジュエル（今 ${prof.coins.toLocaleString()}ジュエル）`);
        const exBase = {
          epithet: row.epithet, hp: row.hp, atk: row.atk, def: row.def, spd: row.spd,
          skill1Name: row.skill1Name, skill1Power: row.skill1Power, skill1Desc: row.skill1Desc,
          skill2Name: row.skill2Name, skill2Power: row.skill2Power, skill2Desc: row.skill2Desc,
          abilityName: row.abilityName, abilityDesc: row.abilityDesc,
        };
        await db.update(schema.cards).set({
          // nda-ex-no-weaken-v1: 上限で例外ステータス（サイタマ
          // こうげき99・威力1000等）を下げない。固定カードは
          // 固有判定が外れないよう技名を変えない。
          epithet: `EX・${row.epithet}`,
          hp: Math.max(row.hp, Math.min(row.rarity === "lr" ? 1400 : 1300, row.hp + 60)),
          atk: Math.max(row.atk, Math.min(60, row.atk + 4)),
          def: Math.max(row.def ?? 30, Math.min(60, (row.def ?? 30) + 4)),
          spd: Math.max(row.spd, Math.min(70, row.spd + 4)),
          skill1Name: species ? row.skill1Name : `EX・${row.skill1Name}`,
          skill1Power: row.skill1Power > 0 ? Math.max(row.skill1Power, Math.min(300, row.skill1Power + 20)) : row.skill1Power,
          skill2Name: row.skill2Name && !species ? `EX・${row.skill2Name}` : row.skill2Name,
          skill2Power: row.skill2Power > 0 ? Math.max(row.skill2Power, Math.min(300, row.skill2Power + 15)) : row.skill2Power,
          abilityDesc: `${row.abilityDesc ?? ""}毎ターン終了時、HPが40回復する。`,
          appearance: JSON.stringify({ ...app0, exPossible: true, exArt: true, exForm: true, exUnlocked: true, exBase }),
        }).where(eq(schema.cards.id, row.id));
        if (cost0 > 0) await db.update(schema.profile).set({ coins: sql`${schema.profile.coins} - ${cost0}` }).where(eq(schema.profile.id, prof.id));
        ctx.invalidateQueries();
        return { ok: true, coins: prof.coins - cost0, cardName: row.name };
      }
      const gen = janeDoeExCard();
      const cost = exUnlocked ? 0 : EX_COST; // nda-ex-revert-v1 初回5000・解除後は無料
      if (prof.coins < cost) throw new Error(`ジュエルが足りないよ。EX化は${EX_COST.toLocaleString()}ジュエル（今 ${prof.coins.toLocaleString()}ジュエル）`);
      await db.update(schema.cards).set({
        name: gen.name, epithet: gen.epithet, classId: gen.classId,
        elementId: gen.elementId, subElementId: gen.subElementId,
        hp: gen.hp, atk: gen.atk, intel: gen.intel, def: gen.def, spd: gen.spd,
        skill1Name: gen.skill1Name, skill1Power: gen.skill1Power, skill1Desc: gen.skill1Desc, skill1Element: gen.skill1Element,
        skill2Name: gen.skill2Name, skill2Power: gen.skill2Power, skill2Desc: gen.skill2Desc, skill2Element: gen.skill2Element,
        abilityName: gen.abilityName, abilityDesc: gen.abilityDesc,
        appearance: JSON.stringify({ ...gen.appearance, exUnlocked: true }), scene: JSON.stringify(gen.scene),
        artBlobKey: null,
      }).where(eq(schema.cards.id, row.id));
      if (cost > 0) await db.update(schema.profile).set({ coins: sql`${schema.profile.coins} - ${cost}` }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true, coins: prof.coins - cost, cardName: row.name };
    },
  }),

  // nda-ex-revert-v1 (2026-12-29 未來指示「EX解除追加。元の仕様に
  // 戻る。いつでもEX化可能、無料で。レベルとドーピング値は引き継ぎ」)
  exRevertCard: defineAction({
    description: "Reverts an EX-evolved card to its original spec; re-EX-evolving afterwards is free. Level and doping values are kept.",
    request: z.object({ cardId: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true), cardName: z.string() }),
    async handler(ctx, args): Promise<{ ok: true; cardName: string }> {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, args.cardId)).limit(1);
      const row = rows[0];
      if (!row) throw new Error("カードが見つかりません");
      let species = ""; let app0: any = {};
      try { app0 = JSON.parse(row.appearance); species = app0.species ?? ""; } catch { /* ignore */ }
      if (species !== "zzjane-ex") {
        if (!app0.exForm || !app0.exBase) throw new Error(`「${row.name}」はEX化していないよ`);
        const b = app0.exBase;
        await db.update(schema.cards).set({
          epithet: b.epithet, hp: b.hp, atk: b.atk, def: b.def, spd: b.spd,
          skill1Name: b.skill1Name, skill1Power: b.skill1Power, skill1Desc: b.skill1Desc,
          skill2Name: b.skill2Name, skill2Power: b.skill2Power, skill2Desc: b.skill2Desc,
          abilityName: b.abilityName, abilityDesc: b.abilityDesc,
          appearance: JSON.stringify({ ...app0, exForm: false, exPossible: true, exArt: true, exUnlocked: true }),
        }).where(eq(schema.cards.id, row.id));
        ctx.invalidateQueries();
        return { ok: true, cardName: row.name };
      }
      const gen = janeDoe20261228Card("ジェーン・ドゥ");
      await db.update(schema.cards).set({
        name: gen.name, epithet: gen.epithet, classId: gen.classId,
        elementId: gen.elementId, subElementId: gen.subElementId,
        hp: gen.hp, atk: gen.atk, intel: gen.intel, def: gen.def, spd: gen.spd,
        skill1Name: gen.skill1Name, skill1Power: gen.skill1Power, skill1Desc: gen.skill1Desc, skill1Element: gen.skill1Element,
        skill2Name: gen.skill2Name, skill2Power: gen.skill2Power, skill2Desc: gen.skill2Desc, skill2Element: gen.skill2Element,
        abilityName: gen.abilityName, abilityDesc: gen.abilityDesc,
        appearance: JSON.stringify({ ...gen.appearance, exUnlocked: true }), scene: JSON.stringify(gen.scene),
        artBlobKey: null,
      }).where(eq(schema.cards.id, row.id));
      ctx.invalidateQueries();
      return { ok: true, cardName: row.name };
    },
  }),

  // nda-effect-sleeve-v1 / nda-sound-sleeve-v1: エフェクトスリーブ
  // （ハート/スター/サウンド各3000ジュエル）。買うと所持数+1、カードに
  // 装着すると1枚消費して effectSleeve が付き、カード表示・バトルで
  // ハート/スター/紫の音符の演出が常時出る。別の種類を装着すると
  // 付け替え（前の分は戻らない）。SPカードには装着不可。
  buyEffectSleeve: defineAction({
    description:
      "Buys one エフェクトスリーブ (heart, star or sound) in the ショップ for 3000ジュエル; it goes into inventory until equipped on a card.",
    request: z.object({ kind: z.enum(["heart", "star", "sound"]) }),
    response: z.object({ ok: z.literal(true), coins: z.number(), heartSleeves: z.number(), starSleeves: z.number(), soundSleeves: z.number() }),
    async handler(ctx, args): Promise<{ ok: true; coins: number; heartSleeves: number; starSleeves: number; soundSleeves: number }> {
      const prof = await ensureProfile(ctx);
      const label = args.kind === "heart" ? "ハートエフェクトスリーブ" : args.kind === "star" ? "スターエフェクトスリーブ" : "サウンドエフェクトスリーブ";
      if (prof.coins < EFFECT_SLEEVE_PRICE) {
        throw new Error(`ジュエルが足りないよ。${label}は${EFFECT_SLEEVE_PRICE.toLocaleString()}ジュエル（今 ${prof.coins.toLocaleString()}ジュエル）`);
      }
      const db = ctx.db<typeof schema>();
      await db.update(schema.profile).set({
        coins: sql`${schema.profile.coins} - ${EFFECT_SLEEVE_PRICE}`,
        ...(args.kind === "heart"
          ? { heartSleeves: sql`${schema.profile.heartSleeves} + 1` }
          : args.kind === "star"
            ? { starSleeves: sql`${schema.profile.starSleeves} + 1` }
            : { soundSleeves: sql`${schema.profile.soundSleeves} + 1` }),
      }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return {
        ok: true, coins: prof.coins - EFFECT_SLEEVE_PRICE,
        heartSleeves: (prof.heartSleeves ?? 0) + (args.kind === "heart" ? 1 : 0),
        starSleeves: (prof.starSleeves ?? 0) + (args.kind === "star" ? 1 : 0),
        soundSleeves: (prof.soundSleeves ?? 0) + (args.kind === "sound" ? 1 : 0),
      };
    },
  }),

  applyEffectSleeve: defineAction({
    description:
      "Equips one owned エフェクトスリーブ (heart, star or sound) onto a collected card; the card shows the heart/star/purple musical-note effect in collection and battle. Equipping another kind replaces it.",
    request: z.object({ cardId: z.number().int().positive(), kind: z.enum(["heart", "star", "sound"]) }),
    response: z.object({ ok: z.literal(true), heartSleeves: z.number(), starSleeves: z.number(), soundSleeves: z.number(), cardName: z.string(), effectSleeve: z.enum(["heart", "star", "sound"]) }),
    async handler(ctx, args): Promise<{ ok: true; heartSleeves: number; starSleeves: number; soundSleeves: number; cardName: string; effectSleeve: "heart" | "star" | "sound" }> {
      const prof = await ensureProfile(ctx);
      const label = args.kind === "heart" ? "ハートエフェクトスリーブ" : args.kind === "star" ? "スターエフェクトスリーブ" : "サウンドエフェクトスリーブ";
      const owned = args.kind === "heart" ? (prof.heartSleeves ?? 0) : args.kind === "star" ? (prof.starSleeves ?? 0) : (prof.soundSleeves ?? 0);
      if (owned < 1) throw new Error(`${label}を持っていないよ。ショップで買ってね`);
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, args.cardId)).limit(1);
      const row = rows[0];
      if (!row) throw new Error("カードが見つかりません");
      if (row.classId === "item") throw new Error("SPカードには装着できないよ");
      if (row.effectSleeve === args.kind) throw new Error(`「${row.name}」はもう${label}を装着してるよ`);
      await db.update(schema.cards).set({ effectSleeve: args.kind }).where(eq(schema.cards.id, row.id));
      await db.update(schema.profile).set(
        args.kind === "heart"
          ? { heartSleeves: sql`${schema.profile.heartSleeves} - 1` }
          : args.kind === "star"
            ? { starSleeves: sql`${schema.profile.starSleeves} - 1` }
            : { soundSleeves: sql`${schema.profile.soundSleeves} - 1` },
      ).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return {
        ok: true, cardName: row.name, effectSleeve: args.kind,
        heartSleeves: (prof.heartSleeves ?? 0) - (args.kind === "heart" ? 1 : 0),
        starSleeves: (prof.starSleeves ?? 0) - (args.kind === "star" ? 1 : 0),
        soundSleeves: (prof.soundSleeves ?? 0) - (args.kind === "sound" ? 1 : 0),
      };
    },
  }),

  buyPowerFruit: defineAction({
    description: "Buys one パワーベリー in the ショップ for 1500ジュエル.",
    request: z.object({}),
    response: z.object({ ok: z.literal(true), coins: z.number(), powerFruits: z.number() }),
    async handler(ctx): Promise<{ ok: true; coins: number; powerFruits: number }> {
      const prof = await ensureProfile(ctx);
      if (prof.coins < POWER_FRUIT_PRICE) {
        throw new Error(`ジュエルが足りないよ。パワーベリーは${POWER_FRUIT_PRICE.toLocaleString()}ジュエル（今 ${prof.coins.toLocaleString()}ジュエル）`);
      }
      const db = ctx.db<typeof schema>();
      await db.update(schema.profile).set({
        coins: sql`${schema.profile.coins} - ${POWER_FRUIT_PRICE}`,
        powerFruits: sql`${schema.profile.powerFruits} + 1`,
      }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true, coins: prof.coins - POWER_FRUIT_PRICE, powerFruits: (prof.powerFruits ?? 0) + 1 };
    },
  }),

  // nda-kiwami-cave-v1: 極みの洞（1日1回×3部屋）の勝利報酬。
  // 日付は日本時間。同じ部屋はその日2回目以降は報酬なし。
  claimCaveReward: defineAction({
    description: "Claims the once-a-day 極みの洞 victory reward (ジュエルの間: 5000ジュエル / 果実の間: パワーベリー・カチコチメロン・スピードグレープ各3個 / レベルアップの間: EXPはクライアント側). One claim per room per JST day.",
    request: z.object({ room: z.enum(["level", "cp", "fruit"]) }),
    response: z.object({ ok: z.literal(true), already: z.boolean(), label: z.string() }),
    async handler(ctx, args) {
      const prof = await ensureProfile(ctx);
      const db = ctx.db<typeof schema>();
      const jst = new Date(Date.now() + 9 * 60 * 60 * 1000);
      const date = jst.toISOString().slice(0, 10);
      const key = `cave:${date}:${args.room}`;
      const existing = await db.select().from(schema.questClaims)
        .where(eq(schema.questClaims.questKey, key)).limit(1);
      if (existing[0]) return { ok: true as const, already: true, label: "今日の報酬は受け取り済み" };
      await db.insert(schema.questClaims).values({ questKey: key }).onConflictDoNothing();
      let label = "";
      if (args.room === "cp") {
        await db.update(schema.profile)
          .set({ coins: sql`${schema.profile.coins} + 5000` })
          .where(eq(schema.profile.id, prof.id));
        label = "ジュエルの間クリア！ 5000ジュエルゲット！";
      } else if (args.room === "fruit") {
        await db.update(schema.profile).set({
          powerFruits: sql`${schema.profile.powerFruits} + 3`,
          defFruits: sql`${schema.profile.defFruits} + 3`,
          spdFruits: sql`${schema.profile.spdFruits} + 3`,
        }).where(eq(schema.profile.id, prof.id));
        label = "果実の間クリア！ パワーベリー×3・カチコチメロン×3・スピードグレープ×3ゲット！";
      } else {
        label = "レベルアップの間クリア！";
      }
      ctx.invalidateQueries();
      return { ok: true as const, already: false, label };
    },
  }),

  // nda-story-chest-once-v1: ストーリーの宝箱は1回だけ入手。
  // 森はパワーベリー2つ、他エリアは地形に合う果実2つ。
  claimStoryChest: defineAction({
    description: "Claims a story-map treasure chest once per save. Forest chest gives パワーベリー x2; other chests give two stat fruits matching the area.",
    request: z.object({ areaId: z.enum(["forest", "nidia", "gloria", "gari", "rugaria-mt", "ice-cave", "volcano"]) }),
    response: z.object({ ok: z.literal(true), already: z.boolean(), label: z.string() }),
    async handler(ctx, args) {
      const prof = await ensureProfile(ctx);
      const db = ctx.db<typeof schema>();
      const key = `story-chest:${args.areaId}`;
      const existing = await db.select().from(schema.questClaims)
        .where(eq(schema.questClaims.questKey, key)).limit(1);
      if (existing[0]) return { ok: true as const, already: true, label: "宝箱はもう開いている。中は空っぽだ。" };
      await db.insert(schema.questClaims).values({ questKey: key }).onConflictDoNothing();
      const rewards = {
        forest: { label: "宝箱を開けた！ パワーベリーを2個手に入れた！", set: { powerFruits: sql`${schema.profile.powerFruits} + 2` } },
        nidia: { label: "宝箱を開けた！ スピードグレープを2個手に入れた！", set: { spdFruits: sql`${schema.profile.spdFruits} + 2` } },
        gloria: { label: "宝箱を開けた！ カチコチメロンを2個手に入れた！", set: { defFruits: sql`${schema.profile.defFruits} + 2` } },
        gari: { label: "宝箱を開けた！ カチコチメロンを2個手に入れた！", set: { defFruits: sql`${schema.profile.defFruits} + 2` } },
        "rugaria-mt": { label: "宝箱を開けた！ パワーベリーを2個手に入れた！", set: { powerFruits: sql`${schema.profile.powerFruits} + 2` } },
        "ice-cave": { label: "宝箱を開けた！ カチコチメロンを2個手に入れた！", set: { defFruits: sql`${schema.profile.defFruits} + 2` } },
        volcano: { label: "宝箱を開けた！ パワーベリーを2個手に入れた！", set: { powerFruits: sql`${schema.profile.powerFruits} + 2` } },
      } as const;
      const reward = rewards[args.areaId];
      await db.update(schema.profile).set(reward.set).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true as const, already: false, label: reward.label };
    },
  }),

  applyPowerFruit: defineAction({
    description: "Uses one パワーベリー on a card: こうげき+1 permanently. Stat boosts cap at +10 total across こうげき/ぼうぎょ/すばやさ.",
    request: z.object({ cardId: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true), powerFruits: z.number(), cardName: z.string(), atkBoost: z.number(), totalBoost: z.number() }),
    async handler(ctx, args) {
      const prof = await ensureProfile(ctx);
      if ((prof.powerFruits ?? 0) < 1) throw new Error("パワーベリーを持っていないよ。ショップで買ってね");
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, args.cardId)).limit(1);
      const row = rows[0];
      if (!row) throw new Error("カードが見つかりません");
      const total = (row.atkBoost ?? 0) + (row.defBoost ?? 0) + (row.spdBoost ?? 0);
      if (total >= STAT_BOOST_CAP) throw new Error(`「${row.name}」はステータス強化が合計+${STAT_BOOST_CAP}で上限だよ`);
      await db.update(schema.cards).set({ atkBoost: sql`${schema.cards.atkBoost} + 1` }).where(eq(schema.cards.id, row.id));
      await db.update(schema.profile).set({ powerFruits: sql`${schema.profile.powerFruits} - 1` }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true as const, powerFruits: (prof.powerFruits ?? 0) - 1, cardName: row.name, atkBoost: (row.atkBoost ?? 0) + 1, totalBoost: total + 1 };
    },
  }),

  buyResetFruit: defineAction({
    description: "Buys one マッサラサラダ in the ショップ for 100ジュエル.",
    request: z.object({}),
    response: z.object({ ok: z.literal(true), coins: z.number(), resetFruits: z.number() }),
    async handler(ctx): Promise<{ ok: true; coins: number; resetFruits: number }> {
      const prof = await ensureProfile(ctx);
      if (prof.coins < RESET_FRUIT_PRICE) throw new Error(`ジュエルが足りないよ。マッサラサラダは${RESET_FRUIT_PRICE}ジュエル（今 ${prof.coins.toLocaleString()}ジュエル）`);
      const db = ctx.db<typeof schema>();
      await db.update(schema.profile).set({
        coins: sql`${schema.profile.coins} - ${RESET_FRUIT_PRICE}`,
        resetFruits: sql`${schema.profile.resetFruits} + 1`,
      }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true, coins: prof.coins - RESET_FRUIT_PRICE, resetFruits: (prof.resetFruits ?? 0) + 1 };
    },
  }),

  applyResetFruit: defineAction({
    description: "Uses one マッサラサラダ: all stat boosts on the card return to zero and the boost display disappears.",
    request: z.object({ cardId: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true), resetFruits: z.number(), cardName: z.string() }),
    async handler(ctx, args) {
      const prof = await ensureProfile(ctx);
      if ((prof.resetFruits ?? 0) < 1) throw new Error("マッサラサラダを持っていないよ。ショップで買ってね");
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, args.cardId)).limit(1);
      const row = rows[0];
      if (!row) throw new Error("カードが見つかりません");
      const total = (row.atkBoost ?? 0) + (row.defBoost ?? 0) + (row.spdBoost ?? 0);
      if (total < 1) throw new Error(`「${row.name}」はまだ強化されていないよ`);
      await db.update(schema.cards).set({ atkBoost: 0, defBoost: 0, spdBoost: 0 }).where(eq(schema.cards.id, row.id));
      await db.update(schema.profile).set({ resetFruits: sql`${schema.profile.resetFruits} - 1` }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true as const, resetFruits: (prof.resetFruits ?? 0) - 1, cardName: row.name };
    },
  }),

  buyDefFruit: defineAction({
    description: "Buys one カチコチメロン in the ショップ for 1500ジュエル.",
    request: z.object({}),
    response: z.object({ ok: z.literal(true), coins: z.number(), defFruits: z.number() }),
    async handler(ctx): Promise<{ ok: true; coins: number; defFruits: number }> {
      const prof = await ensureProfile(ctx);
      if (prof.coins < DEF_FRUIT_PRICE) throw new Error(`ジュエルが足りないよ。カチコチメロンは${DEF_FRUIT_PRICE.toLocaleString()}ジュエル（今 ${prof.coins.toLocaleString()}ジュエル）`);
      const db = ctx.db<typeof schema>();
      await db.update(schema.profile).set({ coins: sql`${schema.profile.coins} - ${DEF_FRUIT_PRICE}`, defFruits: sql`${schema.profile.defFruits} + 1` }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true, coins: prof.coins - DEF_FRUIT_PRICE, defFruits: (prof.defFruits ?? 0) + 1 };
    },
  }),
  applyDefFruit: defineAction({
    description: "Uses one カチコチメロン: ぼうぎょ+1. Stat boosts cap at +10 total.",
    request: z.object({ cardId: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true), defFruits: z.number(), cardName: z.string(), defBoost: z.number(), totalBoost: z.number() }),
    async handler(ctx, args) {
      const prof = await ensureProfile(ctx);
      if ((prof.defFruits ?? 0) < 1) throw new Error("カチコチメロンを持っていないよ。ショップで買ってね");
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, args.cardId)).limit(1);
      const row = rows[0]; if (!row) throw new Error("カードが見つかりません");
      const total = (row.atkBoost ?? 0) + (row.defBoost ?? 0) + (row.spdBoost ?? 0);
      if (total >= STAT_BOOST_CAP) throw new Error(`「${row.name}」はステータス強化が合計+${STAT_BOOST_CAP}で上限だよ`);
      await db.update(schema.cards).set({ defBoost: sql`${schema.cards.defBoost} + 1` }).where(eq(schema.cards.id, row.id));
      await db.update(schema.profile).set({ defFruits: sql`${schema.profile.defFruits} - 1` }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true as const, defFruits: (prof.defFruits ?? 0) - 1, cardName: row.name, defBoost: (row.defBoost ?? 0) + 1, totalBoost: total + 1 };
    },
  }),

  buyEireiDrop: defineAction({
    description: "Buys one 英霊のしずく in the ショップ for 10000ジュエル (nda-eirei-shizuku-v1).",
    request: z.object({}),
    response: z.object({ ok: z.literal(true), coins: z.number(), eireiDrops: z.number() }),
    async handler(ctx): Promise<{ ok: true; coins: number; eireiDrops: number }> {
      const prof = await ensureProfile(ctx);
      if (prof.coins < EIREI_DROP_PRICE) throw new Error(`ジュエルが足りないよ。英霊のしずくは${EIREI_DROP_PRICE.toLocaleString()}ジュエル（今 ${prof.coins.toLocaleString()}ジュエル）`);
      const db = ctx.db<typeof schema>();
      await db.update(schema.profile).set({ coins: sql`${schema.profile.coins} - ${EIREI_DROP_PRICE}`, eireiDrops: sql`${schema.profile.eireiDrops} + 1` }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true, coins: prof.coins - EIREI_DROP_PRICE, eireiDrops: (prof.eireiDrops ?? 0) + 1 };
    },
  }),
  applyEireiDrop: defineAction({
    description: "Uses one 英霊のしずく: consumes it; EXP is granted client-side (card Lv is local).",
    request: z.object({ cardId: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true), eireiDrops: z.number(), cardName: z.string() }),
    async handler(ctx, args) {
      const prof = await ensureProfile(ctx);
      if ((prof.eireiDrops ?? 0) < 1) throw new Error("英霊のしずくを持っていないよ。ショップで買ってね");
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, args.cardId)).limit(1);
      const row = rows[0]; if (!row) throw new Error("カードが見つかりません");
      if (row.classId === "item") throw new Error("SPカードには使えないよ");
      await db.update(schema.profile).set({ eireiDrops: sql`${schema.profile.eireiDrops} - 1` }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true as const, eireiDrops: (prof.eireiDrops ?? 0) - 1, cardName: row.name };
    },
  }),

  applyRainbowCrystal: defineAction({
    description: "Uses one 虹色の大結晶 (nda-rainbow-crystal-v1, password-only, not sold in the shop): consumes it; the monster becomes Lv100 client-side (card Lv is local). SP cards rejected.",
    request: z.object({ cardId: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true), rainbowCrystals: z.number(), cardName: z.string() }),
    async handler(ctx, args) {
      const prof = await ensureProfile(ctx);
      if ((prof.rainbowCrystals ?? 0) < 1) throw new Error("虹色の大結晶を持っていないよ。あいことばで手に入れてね");
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, args.cardId)).limit(1);
      const row = rows[0]; if (!row) throw new Error("カードが見つかりません");
      if (row.classId === "item") throw new Error("SPカードには使えないよ");
      await db.update(schema.profile).set({ rainbowCrystals: sql`${schema.profile.rainbowCrystals} - 1` }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true as const, rainbowCrystals: (prof.rainbowCrystals ?? 0) - 1, cardName: row.name };
    },
  }),

  buySpdFruit: defineAction({
    description: "Buys one スピードグレープ in the ショップ for 1500ジュエル.",
    request: z.object({}),
    response: z.object({ ok: z.literal(true), coins: z.number(), spdFruits: z.number() }),
    async handler(ctx): Promise<{ ok: true; coins: number; spdFruits: number }> {
      const prof = await ensureProfile(ctx);
      if (prof.coins < SPD_FRUIT_PRICE) throw new Error(`ジュエルが足りないよ。スピードグレープは${SPD_FRUIT_PRICE.toLocaleString()}ジュエル（今 ${prof.coins.toLocaleString()}ジュエル）`);
      const db = ctx.db<typeof schema>();
      await db.update(schema.profile).set({ coins: sql`${schema.profile.coins} - ${SPD_FRUIT_PRICE}`, spdFruits: sql`${schema.profile.spdFruits} + 1` }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true, coins: prof.coins - SPD_FRUIT_PRICE, spdFruits: (prof.spdFruits ?? 0) + 1 };
    },
  }),
  applySpdFruit: defineAction({
    description: "Uses one スピードグレープ: すばやさ+1. Stat boosts cap at +10 total.",
    request: z.object({ cardId: z.number().int().positive() }),
    response: z.object({ ok: z.literal(true), spdFruits: z.number(), cardName: z.string(), spdBoost: z.number(), totalBoost: z.number() }),
    async handler(ctx, args) {
      const prof = await ensureProfile(ctx);
      if ((prof.spdFruits ?? 0) < 1) throw new Error("スピードグレープを持っていないよ。ショップで買ってね");
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.cards).where(eq(schema.cards.id, args.cardId)).limit(1);
      const row = rows[0]; if (!row) throw new Error("カードが見つかりません");
      const total = (row.atkBoost ?? 0) + (row.defBoost ?? 0) + (row.spdBoost ?? 0);
      if (total >= STAT_BOOST_CAP) throw new Error(`「${row.name}」はステータス強化が合計+${STAT_BOOST_CAP}で上限だよ`);
      await db.update(schema.cards).set({ spdBoost: sql`${schema.cards.spdBoost} + 1` }).where(eq(schema.cards.id, row.id));
      await db.update(schema.profile).set({ spdFruits: sql`${schema.profile.spdFruits} - 1` }).where(eq(schema.profile.id, prof.id));
      ctx.invalidateQueries();
      return { ok: true as const, spdFruits: (prof.spdFruits ?? 0) - 1, cardName: row.name, spdBoost: (row.spdBoost ?? 0) + 1, totalBoost: total + 1 };
    },
  }),

  resetAllData: defineAction({
    description:
      "Debug full reset (nda-debug-full-reset-v1): deletes all of this player's data except score-attack ranking scores, including profile name/avatar/ID, cards, decks, claims, ジュエル, tickets, friends, gifts, challenges and online identity, returning to first-launch name entry.",
    request: z.object({ onlineToken: z.string().min(16).max(128).optional(), adminPassword: z.string().max(128).optional(), erasePassword: z.string().max(64).optional() }),
    response: resetResponse,
    async handler(ctx, args): Promise<z.infer<typeof resetResponse>> {
      // nda-data-erase-password-v1: あいことば「データしょうきょ」
      // でも完全消去できる（確認ダイアログはクライアント側）。
      const erase = (args.erasePassword ?? "").replace(/[\s　]/g, "");
      if (!["データしょうきょ", "でーたしょうきょ", "データ消去"].includes(erase)) {
        await requireAdminPassword(args.adminPassword);
      }
      const db = ctx.db<typeof schema>();
      const prof = await ensureProfile(ctx);
      const oldUserId = prof.userId!;
      // ランキングスコア (score_attack) だけは触らない。
      // 正規カード台帳・箱絵割り当ては全員共有データなので消さない。
      await db.delete(schema.cards);
      await releaseAllOwnedCards(ctx); // nda-world-unique-owner-v1
      await db.delete(schema.decks);
      await db.delete(schema.blankCards);
      await db.delete(schema.questClaims);
      await db.delete(schema.friendChallenges).where(
        or(
          eq(schema.friendChallenges.fromId, oldUserId),
          eq(schema.friendChallenges.toId, oldUserId),
        ),
      );
      await db.delete(schema.friendGifts).where(
        or(
          eq(schema.friendGifts.fromId, oldUserId),
          eq(schema.friendGifts.toId, oldUserId),
        ),
      );
      await db.delete(schema.friendships).where(
        or(
          eq(schema.friendships.fromId, oldUserId),
          eq(schema.friendships.toId, oldUserId),
        ),
      );
      await db.delete(schema.friendPlayers)
        .where(eq(schema.friendPlayers.userId, oldUserId));
      // マイコレも完全消去 (nda-mycolle-v1)。
      const myColleRows = await db.select().from(schema.myCollections)
        .where(eq(schema.myCollections.ownerId, oldUserId));
      for (const row of myColleRows) {
        await db.delete(schema.myColleLikes)
          .where(eq(schema.myColleLikes.collectionId, row.id));
        await db.delete(schema.myColleSaves)
          .where(eq(schema.myColleSaves.collectionId, row.id));
        await db.delete(schema.myColleComments)
          .where(eq(schema.myColleComments.collectionId, row.id));
      }
      await db.delete(schema.myCollections)
        .where(eq(schema.myCollections.ownerId, oldUserId));
      await db.delete(schema.myColleLikes)
        .where(eq(schema.myColleLikes.userId, oldUserId));
      await db.delete(schema.myColleSaves)
        .where(eq(schema.myColleSaves.userId, oldUserId));
      await db.delete(schema.myColleComments)
        .where(eq(schema.myColleComments.userId, oldUserId));
      await db.delete(schema.myColleBgs)
        .where(eq(schema.myColleBgs.userId, oldUserId));
      await db.delete(schema.myColleProfile)
        .where(eq(schema.myColleProfile.userId, oldUserId));
      if (args.onlineToken) {
        const digest = await globalThis.crypto.subtle.digest(
          "SHA-256",
          new TextEncoder().encode(`nda-online:${args.onlineToken}`),
        );
        const onlineKey = [...new Uint8Array(digest)]
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
        await db.delete(schema.onlineMatches).where(
          or(
            eq(schema.onlineMatches.hostKey, onlineKey),
            eq(schema.onlineMatches.guestKey, onlineKey),
          ),
        );
        await db.delete(schema.onlinePlayers)
          .where(eq(schema.onlinePlayers.key, onlineKey));
      }
      await db.delete(schema.profile).where(eq(schema.profile.id, prof.id));
      // 名前・アバター未設定の初期プロフィールを作り直す。
      // IDも新規発行し、次回起動は名前入力から始まる。
      for (let attempt = 0; attempt < 20; attempt++) {
        try {
          await db.insert(schema.profile).values({
            id: 1,
            coins: 0,
            userId: newUserId(),
            rankRate: 1000,
            rankWins: 0,
            rankLosses: 0,
            rankStreak: 0,
            playerName: null,
            avatarId: null,
            summonEnergy: GACHA_TICKET_DAILY,
            summonEnergyAt: jstDayStart(),
            premiumSeals: 0,
            powerFruits: 0,
            resetFruits: 0,
            defFruits: 0,
            spdFruits: 0,
            heartSleeves: 0,
            starSleeves: 0,
            soundSleeves: 0,
          });
          break;
        } catch {
          if (attempt === 19) throw new Error("初期化に失敗しました");
        }
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  cancelSummon: defineAction({
    description:
      "Cancels a summon whose illustration has not finished yet: removes the just-created art-less card and refunds the gacha ticket, so tickets are spent only on successful summons. A card whose illustration already completed is kept and no refund is given.",
    request: z.object({ id: z.number().int().positive() }),
    response: z.object({
      cancelled: z.boolean(),
      summonEnergy: z.number(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.cards)
        .where(eq(schema.cards.id, args.id))
        .limit(1);
      const row = rows[0];
      if (!row || row.artBlobKey) {
        return { cancelled: false, summonEnergy: (await readEnergy(ctx)).energy };
      }
      await db.delete(schema.cards).where(eq(schema.cards.id, row.id));
      await releaseOwnedCard(ctx, row); // nda-world-unique-owner-v1
      const summonEnergy = await refundEnergy(ctx);
      ctx.invalidateQueries();
      return { cancelled: true, summonEnergy };
    },
  }),

  // nda-kourin-ranking-deck-v1: スコアのデッキはquestClaimsに
  // score-deck:<week>:<playerKey>:<score>:<名前・名前・名前> で保存
  submitScoreAttack: defineAction({
    description:
      "Records the player's weekly スコアアタック score (best score per week is kept) and returns the top-100 ranking plus the player's own rank, even outside the top 100.",
    request: z.object({
      playerKey: z.string().min(8).max(128),
      playerName: z.string().trim().min(1).max(16),
      score: z.number().int().min(0).max(100_000_000),
      deck: z.array(z.string().max(40)).max(3).optional(),
      movesUsed: z.number().int().min(0).max(999).optional(), // nda-sorcerer-mission-v1
      // nda-surume-server-v1: ランキング任意登録。false の時は
      // 名前・スコア・デッキを登録/公開せず、報酬とミッションだけ進める。
      rankingOptIn: z.boolean().optional(),
    }),
    response: z.object({
      weekKey: z.string(),
      best: z.number(),
      prevBest: z.number().nullable(),
      cpGained: z.number(),
      rank: z.number(),
      total: z.number(),
      top: z.array(z.object({ rank: z.number(), name: z.string(), score: z.number(), deck: z.array(z.string()) })),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const weekKey = scoreWeekKey(new Date());
      const rows = await db
        .select()
        .from(schema.scoreAttack)
        .where(eq(schema.scoreAttack.weekKey, weekKey));
      const mine = rows.find((r) => r.playerKey === args.playerKey);
      const prevBest = mine ? mine.score : null;
      // 降臨リザルト報酬ジュエル: スコア100につき1ジュエル、上限300ジュエル。
      const cpGained = Math.min(300, Math.floor(args.score / 100));
      if (cpGained > 0) await awardCpAmount(ctx, cpGained);
      await db.insert(schema.questClaims).values({ questKey: `mission-count:scorePlays:all:${Date.now()}-${Math.random().toString(36).slice(2, 8)}` }).onConflictDoNothing();
      if ((args.movesUsed ?? 0) > 0) await db.insert(schema.questClaims).values({ questKey: `mission-count:movesUsed:all:${Date.now()}-${Math.random().toString(36).slice(2, 8)}:${Math.min(999, args.movesUsed!)}` }).onConflictDoNothing(); // nda-sorcerer-mission-v1
      const rankingOptIn = args.rankingOptIn !== false;
      if (rankingOptIn && args.deck?.length) {
        await db.insert(schema.questClaims).values({ questKey: `score-deck:${weekKey}:${args.playerKey}:${args.score}:${args.deck.join("・")}` }).onConflictDoNothing();
      }
      if (rankingOptIn && !mine) {
        await db.insert(schema.scoreAttack).values({
          weekKey, playerKey: args.playerKey,
          playerName: args.playerName, score: args.score,
        });
      } else if (rankingOptIn && args.score > mine!.score) {
        await db.update(schema.scoreAttack)
          .set({ score: args.score, playerName: args.playerName, updatedAt: new Date() })
          .where(eq(schema.scoreAttack.id, mine.id));
      }
      const all = (await db.select().from(schema.scoreAttack)
        .where(eq(schema.scoreAttack.weekKey, weekKey)))
        .sort((a, b) => b.score - a.score);
      const myIdx = all.findIndex((r) => r.playerKey === args.playerKey);
      const deckMap = await scoreDeckMap(ctx, weekKey);
      ctx.invalidateQueries();
      return {
        weekKey,
        best: rankingOptIn && myIdx >= 0 ? all[myIdx]!.score : Math.max(prevBest ?? 0, args.score),
        prevBest,
        cpGained,
        rank: rankingOptIn ? myIdx + 1 : 0,
        total: all.length,
        top: all.slice(0, 100).map((r, i) => ({ rank: i + 1, name: r.playerName, score: r.score, deck: deckMap.get(`${r.playerKey}:${r.score}`) ?? [] })),
      };
    },
  }),

  scoreAttackRanking: defineAction({
    description:
      "Returns this week's スコアアタック top-100 ranking and the player's own rank/score (visible even outside the top 100).",
    request: z.object({ playerKey: z.string().min(8).max(128) }),
    response: z.object({
      weekKey: z.string(),
      best: z.number().nullable(),
      rank: z.number().nullable(),
      total: z.number(),
      top: z.array(z.object({ rank: z.number(), name: z.string(), score: z.number(), deck: z.array(z.string()) })),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const weekKey = scoreWeekKey(new Date());
      const all = (await db.select().from(schema.scoreAttack)
        .where(eq(schema.scoreAttack.weekKey, weekKey)))
        .sort((a, b) => b.score - a.score);
      const myIdx = all.findIndex((r) => r.playerKey === args.playerKey);
      const deckMap = await scoreDeckMap(ctx, weekKey);
      return {
        weekKey,
        best: myIdx >= 0 ? all[myIdx]!.score : null,
        rank: myIdx >= 0 ? myIdx + 1 : null,
        total: all.length,
        top: all.slice(0, 100).map((r, i) => ({ rank: i + 1, name: r.playerName, score: r.score, deck: deckMap.get(`${r.playerKey}:${r.score}`) ?? [] })),
      };
    },
  }),

  claimScoreAttackReward: defineAction({
    description:
      "Claims last week's スコアアタック rewards: every participant gets a special card, the top 100 get an additional special card, and 1st/2nd/3rd also get a special title. Returns the granted card names and title.",
    request: z.object({
      playerKey: z.string().min(8).max(128),
      playerName: z.string().trim().min(1).max(16),
    }),
    response: z.object({
      claimed: z.boolean(),
      rank: z.number().nullable(),
      cards: z.array(z.string()),
      title: z.string().nullable(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const lastWeek = scoreWeekKey(new Date(Date.now() - 7 * 24 * 3600 * 1000));
      const all = (await db.select().from(schema.scoreAttack)
        .where(eq(schema.scoreAttack.weekKey, lastWeek)))
        .sort((a, b) => b.score - a.score);
      const idx = all.findIndex((r) => r.playerKey === args.playerKey);
      if (idx < 0 || all[idx]!.rewardClaimed) {
        return { claimed: false, rank: idx >= 0 ? idx + 1 : null, cards: [], title: null };
      }
      const rank = idx + 1;
      const cards = ["スコアアタック参加証カード"];
      if (rank <= 100) cards.push("スコアアタック上位証カード");
      const title = rank === 1 ? "スコア王" : rank === 2 ? "スコア準王" : rank === 3 ? "スコア三傑" : null;
      for (const cardName of cards) {
        const existing = (await db.select().from(schema.cards)
          .where(eq(schema.cards.name, cardName)))
          .filter((r) => r.classId !== "item"); // nda-same-name-reward-v1
        if (!existing[0]) {
          // nda-world-unique-owner-v1: 証カードが他プレイヤー所持
          // ならその分だけ渡さない（称号・受取記録は通常どおり）。
          await insertGenerated(ctx, generateFromName(cardName))
            .catch((e) => { if (!isOwnedByOtherError(e)) throw e; });
        }
      }
      await db.update(schema.scoreAttack)
        .set({ rewardClaimed: 1 })
        .where(eq(schema.scoreAttack.id, all[idx]!.id));
      ctx.invalidateQueries();
      return { claimed: true, rank, cards, title };
    },
  }),

  artBoxStatus: defineAction({
    description:
      "Reports the original art box: how many pre-made original illustrations it holds in total, how many have been claimed by summoned original cards, and how many unused ones remain for future original summons. Owner-only: requires the admin password.",
    request: z.object({ adminPassword: z.string().max(128).optional() }),
    response: z.object({
      total: z.number(),
      used: z.number(),
      remaining: z.number(),
    }),
    async handler(ctx, args) {
      await requireAdminPassword(args.adminPassword);
      const db = ctx.db<typeof schema>();
      const claims = await db.select().from(schema.artBoxClaims);
      const used = new Set(claims.map((c) => c.boxId));
      return {
        total: ART_BOX.length,
        used: ART_BOX.length - artBoxRemaining(used),
        remaining: artBoxRemaining(used),
      };
    },
  }),

  dataStats: defineAction({
    description:
      "Returns the read-only aggregated counts of the game's internal definition data — fixed card bodies, aliases, item definitions, form definitions and random-generation pattern tables with their combination counts — computed from the source definition tables by scripts/count-data.mjs, plus the automatic data check summary (duplicates, missing art, registration gaps, description gaps, rule violations) from scripts/check-data.mjs. The player's collection is not part of the aggregation and nothing is modified.",
    request: z.object({ adminPassword: z.string().max(128).optional() }),
    response: dataStatsResponse,
    async handler(_ctx, args): Promise<z.infer<typeof dataStatsResponse>> {
      await requireAdminPassword(args.adminPassword);
      return { ...DATA_STATS, check: CHECK_SUMMARY };
    },
  }),
} satisfies ActionsModule;
