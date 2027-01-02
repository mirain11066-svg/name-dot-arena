// Card visuals in the style of a holographic monster trading card: big HP
// number, four stats down the left, the name written vertically on the
// right, two skill banners at the bottom, and a large pixel-art character
// over a burst of rays inside a sparkling holo frame. Also exports the
// summoning circle used on the summon screen.

import { statAtkIcon, statDefIcon, statSpdIcon } from "./stat-icons-v3"; // nda-stat-icons-v3
import { memo, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import QRCode from "react-qr-code";
import { FULL_CARD_ART, ITEM_ART, type Appearance } from "./sprite";
import { getPaintArt, originalArtOf, usePaintArt } from "./paint-store"; // nda-paint-v1
import { isCardArtReady, markCardArtReady, onCardArtReady, preloadCardArt, resolvedCardArtSrc } from "./art-preload"; // nda-card-art-preload-v1
import megaMark from "./assets/mega-mark.webp";
import dynamaxIcon from "./assets/dynamax-mark2026.webp";
import beniiroTamaMark from "./assets/beniiro-tama-mark.webp";
import aiiroTamaMark from "./assets/aiiro-tama-mark.webp";
import rarityBadgeN from "./assets/ui-rarity-n.webp";
import rarityBadgeR from "./assets/ui-rarity-r-v2.webp";
import rarityBadgeSr from "./assets/ui-rarity-sr-gold.webp";
import rarityBadgeSsr from "./assets/ui-rarity-ssr-purple.webp";
import rarityBadgeUr from "./assets/ui-rarity-ur.webp";
import rarityBadgeLr from "./assets/ui-rarity-lr.webp";
import premiumSleeveArt from "./assets/ui-premium-sleeve.webp";
import cardBackArt from "./assets/card-back-3d-v1.webp"; // nda-card-back-3d-v1
import { TimingGestureIcon } from "./timing-bachiin"; // nda-timing-gesture-icon-v1 わざ指示ドット
// nda-premium-toggle-v1: プレミアム化したカードはオンオフ可能。
// オフにしたカード名を端末に保存し、表示だけ通常に戻す
// （スリーブ自体は失われない）。
export function premiumOffNames(): string[] {
  try { const v = JSON.parse(localStorage.getItem("nda-premium-off") || "[]"); return Array.isArray(v) ? v.filter((x) => typeof x === "string") : []; } catch { return []; }
}
function usePremiumOn(fighter: Fighter): boolean {
  const [, setTick] = useState(0);
  useEffect(() => {
    const on = () => setTick((t) => t + 1);
    window.addEventListener("nda-premium-toggle", on);
    return () => window.removeEventListener("nda-premium-toggle", on);
  }, []);
  return !!(fighter as { premium?: boolean }).premium && !premiumOffNames().includes(fighter.name);
}

// nda-effect-sleeve-v1 / nda-sound-sleeve-v1: エフェクトスリーブ
// （ハート/スター/サウンド、各3000CP）。サウンドは紫の音符。
// 絵文字は使わず、ドット絵SVGアイコンがカードの周りを浮遊・きらめく。
// CardTile（コレクション/デッキ/ショップ）と CardView（詳細/バトル）の
// 両方に重ねるので、装着カードはどこでも演出が見える。
export type EffectSleeveKind = "heart" | "star" | "sound"; // nda-sound-sleeve-v1
export function effectSleeveOf(fighter: Fighter): EffectSleeveKind | null {
  const v = (fighter as { effectSleeve?: string | null }).effectSleeve;
  return v === "heart" || v === "star" || v === "sound" ? v : null;
}
const HEART_PIXELS = ["01100110","11111111","11111111","11111111","01111110","00111100","00011000"];
const STAR_PIXELS = ["00011000","00011000","00111100","11111111","01111110","00111100","01100110","11000011"];
// nda-sound-sleeve-v1: 紫の八分音符ドット絵アイコン（絵文字なし）
const SOUND_PIXELS = ["00001111","00001001","00001000","00001000","00001000","01101000","11111000","01110000"];
export function EffectSleeveIcon({ kind, size = 18 }: { kind: EffectSleeveKind; size?: number }) {
  const rows = kind === "heart" ? HEART_PIXELS : kind === "star" ? STAR_PIXELS : SOUND_PIXELS;
  const fill = kind === "heart" ? "#ff4d7e" : kind === "star" ? "#ffd21f" : "#a855f7";
  const edge = kind === "heart" ? "#a1123f" : kind === "star" ? "#9a6a00" : "#581c87";
  const h = rows.length;
  return (
    <svg width={size} height={size * h / 8} viewBox={`0 0 8 ${h}`} shapeRendering="crispEdges" aria-hidden="true" style={{ filter: `drop-shadow(0 0 3px ${fill})`, display: "block" }}>
      {rows.flatMap((row, y) => [...row].map((c, x) => c === "1" ? (
        <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={((x === 1 && y === 1) || (x === 2 && y === 1) || (kind === "sound" && x === 2 && y === 6)) ? "#ffffff" : fill} stroke={edge} strokeWidth={0.08} />
      ) : null))}
    </svg>
  );
}
// nda-effect-sleeve-outline-v2: 参考演出に寄せ、カード全面に大きな輪郭
// ハート/星が半透明で浮遊・発光する（端ではカード枠で切れる）。
// 塗りは薄く文字は隠さない。絵文字は使わずSVG輪郭のみ。
const SLEEVE_OUTLINES: { left: string; top: string; width: string; delay: string; dur: string; opacity: number; rot: string }[] = [
  { left: "-14%", top: "52%", width: "46%", delay: "0s", dur: "4.6s", opacity: 0.9, rot: "-8deg" },
  { left: "46%", top: "56%", width: "52%", delay: "0.7s", dur: "5.2s", opacity: 1, rot: "4deg" },
  { left: "80%", top: "74%", width: "40%", delay: "1.4s", dur: "4.2s", opacity: 0.95, rot: "10deg" },
  { left: "84%", top: "16%", width: "30%", delay: "0.3s", dur: "4.9s", opacity: 0.8, rot: "12deg" },
  { left: "2%", top: "30%", width: "26%", delay: "1.9s", dur: "4.4s", opacity: 0.75, rot: "-12deg" },
  { left: "30%", top: "6%", width: "20%", delay: "2.4s", dur: "5.6s", opacity: 0.65, rot: "6deg" },
  { left: "8%", top: "86%", width: "24%", delay: "1.1s", dur: "4.8s", opacity: 0.7, rot: "-5deg" },
];
const SLEEVE_GLOW_DOTS: { left: string; top: string; size: string; delay: string }[] = [
  { left: "42%", top: "10%", size: "16%", delay: "0s" },
  { left: "16%", top: "64%", size: "13%", delay: "1.2s" },
  { left: "70%", top: "38%", size: "12%", delay: "0.6s" },
  { left: "88%", top: "90%", size: "15%", delay: "1.8s" },
  { left: "4%", top: "92%", size: "11%", delay: "2.2s" },
];
function EffectSleeveOutline({ kind, variant = 0 }: { kind: EffectSleeveKind; variant?: number }) {
  const stroke = kind === "heart" ? "#ffffff" : kind === "star" ? "#fffbe8" : "#f5e8ff";
  const fill = kind === "heart" ? "rgba(255,150,190,0.10)" : kind === "star" ? "rgba(255,220,90,0.10)" : "rgba(192,132,252,0.12)";
  const glow = kind === "heart" ? "rgba(255,77,126,0.95)" : kind === "star" ? "rgba(255,190,20,0.95)" : "rgba(168,85,247,0.98)";
  const soft = kind === "heart" ? "rgba(255,120,170,0.55)" : kind === "star" ? "rgba(255,210,60,0.55)" : "rgba(192,132,252,0.60)";
  const style = { display: "block", width: "100%", height: "auto", filter: `drop-shadow(0 0 5px ${glow}) drop-shadow(0 0 14px ${soft})` } as const;
  if (kind === "heart") {
    return (
      <svg viewBox="0 0 100 92" aria-hidden="true" style={style}>
        <path d="M50 86 C20 62 5 44 5 27 C5 13 15 4 28 4 C39 4 47 10 50 19 C53 10 61 4 72 4 C85 4 95 13 95 27 C95 44 80 62 50 86 Z"
          fill={fill} stroke={stroke} strokeWidth={3.2} strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "sound") {
    // nda-sound-sleeve-v1: さまざまな音符の形を輪郭で浮遊させる。
    // 四分音符 / 八分音符 / 連桁八分音符 / ト音記号風 / 二分音符 /
    // 十六分音符風 / 付点音符。塗りは薄く文字を隠さない。
    const head = (cx: number, cy: number, hollow = false) => (
      <ellipse cx={cx} cy={cy} rx={17} ry={12} transform={`rotate(-18 ${cx} ${cy})`}
        fill={hollow ? "rgba(192,132,252,0.04)" : fill} stroke={stroke} strokeWidth={3.4} />
    );
    const stem = (x: number, y1: number, y2: number) => (
      <path d={`M${x} ${y1} L${x} ${y2}`} fill="none" stroke={stroke} strokeWidth={3.6} strokeLinecap="round" />
    );
    const shapes = [
      // 四分音符
      <>{head(34, 80)}{stem(49, 78, 16)}</>,
      // 八分音符（旗つき）
      <>{head(34, 80)}{stem(49, 78, 14)}<path d="M49 14 C68 20 76 36 63 54 C71 38 63 28 49 27 Z" fill={fill} stroke={stroke} strokeWidth={3.2} strokeLinejoin="round" /></>,
      // 連桁の八分音符ペア
      <>{head(26, 82)}{head(70, 76)}{stem(41, 80, 28)}{stem(85, 74, 22)}<path d="M41 28 L85 22 L85 37 L41 43 Z" fill={fill} stroke={stroke} strokeWidth={3.2} strokeLinejoin="round" /></>,
      // ト音記号風
      <><path d="M58 6 C72 26 44 42 50 60 C55 76 78 78 77 62 C76 47 50 45 40 58 C28 73 40 93 59 91 C74 89 78 74 66 67" fill="none" stroke={stroke} strokeWidth={3.4} strokeLinecap="round" /><path d="M56 6 L50 94" fill="none" stroke={stroke} strokeWidth={2.8} strokeLinecap="round" /></>,
      // 二分音符（白い音符頭）
      <>{head(34, 80, true)}{stem(49, 78, 16)}</>,
      // 十六分音符風（旗2枚）
      <>{head(32, 82)}{stem(47, 80, 12)}<path d="M47 12 C64 17 71 30 60 45 C67 31 60 23 47 22 Z" fill={fill} stroke={stroke} strokeWidth={3} strokeLinejoin="round" /><path d="M47 30 C62 35 68 47 58 60 C64 48 58 40 47 39 Z" fill={fill} stroke={stroke} strokeWidth={3} strokeLinejoin="round" /></>,
      // 付点音符
      <>{head(32, 80)}{stem(47, 78, 18)}<circle cx={72} cy={74} r={6} fill={fill} stroke={stroke} strokeWidth={3} /></>,
    ];
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" style={style} data-sound-note-variant={variant % shapes.length}>
        {shapes[variant % shapes.length]}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 96" aria-hidden="true" style={style}>
      <polygon points="50,4 61,36 95,36 68,57 78,91 50,71 22,91 32,57 5,36 39,36"
        fill={fill} stroke={stroke} strokeWidth={3.2} strokeLinejoin="round" />
    </svg>
  );
}
export function EffectSleeveOverlay({ kind, small = false }: { kind: EffectSleeveKind; small?: boolean }) {
  const glow = kind === "heart" ? "rgba(255,77,126,0.85)" : kind === "star" ? "rgba(255,210,31,0.9)" : "rgba(168,85,247,0.92)";
  const dot = kind === "heart" ? "rgba(255,120,170,0.55)" : kind === "star" ? "rgba(255,215,80,0.6)" : "rgba(192,132,252,0.62)";
  const outlines = small ? SLEEVE_OUTLINES.slice(0, 5) : SLEEVE_OUTLINES;
  return (
    <span aria-label={kind === "heart" ? "ハートエフェクトスリーブ装着中" : kind === "star" ? "スターエフェクトスリーブ装着中" : "サウンドエフェクトスリーブ装着中"}
      className={`nda-effect-sleeve nda-effect-sleeve--${kind} pointer-events-none absolute inset-0 overflow-hidden`}
      style={{ zIndex: 20, borderRadius: "inherit", boxShadow: `inset 0 0 0 2px ${glow}, inset 0 0 18px ${glow}` }}>
      {SLEEVE_GLOW_DOTS.map((d, i) => (
        <span key={`dot-${i}`} className="nda-effect-sleeve-glowdot absolute rounded-full"
          style={{ left: d.left, top: d.top, width: d.size, aspectRatio: "1", animationDelay: d.delay,
            background: `radial-gradient(circle, ${dot} 0%, transparent 70%)` }} />
      ))}
      {outlines.map((o, i) => (
        <span key={i} className="absolute" style={{ left: o.left, top: o.top, width: o.width, opacity: o.opacity }}>
          <span className="nda-effect-sleeve-outline block"
            style={{ animationDelay: o.delay, animationDuration: o.dur, ["--nda-sleeve-rot" as string]: o.rot }}>
            <EffectSleeveOutline kind={kind} variant={i} />
          </span>
        </span>
      ))}
    </span>
  );
}

import chikaraNoMiArt from "./assets/chikara-no-mi-art.webp"; // nda-power-fruit-v1
import kachikochiMelonArt from "./assets/kachikochi-melon-art.webp"; // nda-def-fruit-v1
import speedGrapeArt from "./assets/speed-grape-art.webp"; // nda-spd-fruit-v1
import statusIcon_sukumi from "./assets/status-icon-sukumi-v1.webp";
import statusIcon_paralysis from "./assets/status-icon-paralysis-v1.webp";
import statusIcon_confusion from "./assets/status-icon-confusion-v1.webp";
import statusIcon_illusion from "./assets/status-icon-illusion-v1.webp";
import statusIcon_soaked from "./assets/status-icon-soaked-v1.webp";
import statusIcon_burn from "./assets/status-icon-burn-v1.webp";
import statusIcon_poison from "./assets/status-icon-poison-v1.webp";
import statusIcon_curse from "./assets/status-icon-curse-v1.webp";
import statusIcon_bleed from "./assets/status-icon-bleed-v1.webp";
import statusIcon_freeze from "./assets/status-icon-freeze-v1.webp";
import statusIcon_seal from "./assets/status-icon-seal-v1.webp";
import statusIcon_rage from "./assets/status-icon-rage-v1.webp";
import statusIcon_meikai from "./assets/status-icon-meikai-v1.webp";
import statusIcon_reverse from "./assets/status-icon-reverse-v1.webp";
import statusIcon_tenkai from "./assets/status-icon-tenkai-v1.webp";
import statusIcon_bound from "./assets/status-icon-bound-v1.webp";
import statusIcon_fear from "./assets/status-icon-fear-v1.webp";
import statusIcon_sleepy from "./assets/status-icon-sleepy-v1.webp";
import statusIcon_zukkoke from "./assets/status-icon-zukkoke-v1.webp";
import statusIcon_windpress from "./assets/status-icon-windpress-v1.webp";
import statusIcon_excitement from "./assets/status-icon-excitement-v1.webp";
import statusIcon_petrify from "./assets/status-icon-petrify-v1.webp";
import statusIcon_death from "./assets/status-icon-death-v1.webp";

import {
CLASS_NAMES,
ELEMENT_COLORS,
ELEMENT_NAMES,
RARITY_COLOR,
RARITY_LABEL,
RARITY_STARS,
TAKADA_YOUTUBE_APP_URL,
TAKADA_YOUTUBE_URL,
encodeCardCode,
STATUS_INFO,
STATUS_NAME_PATTERN,
FIELD_INFO,
FIELD_NAME_PATTERN,
fusionFormsFor,
hancockAwakenedForm,
orgiaAigisForm,
yakumoDaikojinForm,
gogetaBlueForm,
precureTransformForm, bsdTransformForm, ffxTransformForm, jotaroWorldForm, zenitsuAwakenedForm, senyaAwakenedForm, genericTransformForm, hasGenericTransformAbility, // nda-generic-transform-v1
matsuriFemaleForm,
  jiraiyaSageForm,
  narutoBerserkForm,
  chochoButterflyForm,
  killuaKannmuruForm,
  biscuitTrueForm,
  feitanRisingForm,
  rezeBombForm,
  hendricksonGreyForm,
  maelCommandmentForm,
  chiikabuTrueForm,
  lucciAwakenedForm,
  dhoulmagusBirdForm,
  despisaroForm,
  ultimateEvilPriestForm,
  mitsukiSageForm,
  chojiButterflyForm,
  yamatoHumanBeastForm,
  kaidoSeiryuForm,
  lawAwakenedForm,
  eternatusGigantamaxForm,
  machampGigantamaxForm,
  butterfreeGigantamaxForm,
  charizardGigantamaxForm,
  blastoiseGigantamaxForm,
  venusaurGigantamaxForm,
  kinglerGigantamaxForm,
  pikachuGigantamaxForm,
  meowthGigantamaxForm,
  gengarGigantamaxForm,
  laprasGigantamaxForm,
  eeveeGigantamaxForm,
  snorlaxGigantamaxForm,
  garbodorGigantamaxForm,
  melmetalGigantamaxForm,
  rillaboomGigantamaxForm,
  cinderaceGigantamaxForm,
  inteleonGigantamaxForm,
  corviknightGigantamaxForm,
  orbeetleGigantamaxForm,
  drednawGigantamaxForm,
  coalossalGigantamaxForm,
  flappleGigantamaxForm,
  appletunGigantamaxForm,
  sandacondaGigantamaxForm,
  toxtricityGigantamaxForm,
  centiskorchGigantamaxForm,
  hattereneGigantamaxForm,
  grimmsnarlGigantamaxForm,
  alcremieGigantamaxForm,
  copperajahGigantamaxForm,
  urshifuRapidGigantamaxForm,
  urshifuSingleGigantamaxForm,
  leeKyomonForm,
  gaiShimonForm,
  obitoJuubiForm,
  sasukeCurse2Form,
ssjGokuForm,
ssjVegetaForm,
yoshitsuneUltimateFighter,
isMegaFormSpecies,
  isGigantamaxFormSpecies,
openViaApp,
isHealSkill,
isReviveSkill,
itemEffectFor,
megaBaseSpecies,
skillMarkTextFor, skillPowerLabel, skillRubyOf, nameRubyOf, normalizeDescText, stripInternalMarkers, thirdSkillOfSpecies, skillDescOrFallback, abilityDescOrFallback, defenseOf,
skillRangeMarkForDesc,
skillScopeMarkForDesc,
skillMarkTextForDesc,
skillCooldownTurnsFor,
megaCharizardFighter,
megaBlastoiseFighter,
megaVenusaurFighter,
megaAudinoFighter,
megaBeedrillFighter,
megaPidgeotFighter,
megaRaichuXFighter,
megaRaichuYFighter,
megaClefableFighter,
megaVictreebelFighter,
megaAlakazamFighter,
megaGengarFighter,
megaStarmieFighter,
megaGyaradosFighter,
megaAerodactylFighter,
megaMewtwoXFighter,
megaMewtwoYFighter,
megaPinsirFighter,
megaMeganiumFighter,
megaFeraligatrFighter,
megaAmpharosFighter,
megaSteelixFighter,
megaScizorFighter,
megaHeracrossFighter,
megaSkarmoryFighter,
megaHoundoomFighter,
megaTyranitarFighter,
megaSceptileFighter,
megaBlazikenFighter,
megaSwampertFighter,
megaGardevoirFighter,
megaSableyeFighter,
megaMawileFighter,
megaAggronFighter,
megaMedichamFighter,
megaManectricFighter,
megaSharpedoFighter,
megaCameruptFighter,
megaAltariaFighter,
megaBanetteFighter,
megaChimechoFighter,
megaAbsolFighter,
megaAbsolZFighter,
megaSalamenceFighter,
megaMetagrossFighter,
megaLatiasFighter,
megaLatiosFighter,
megaRayquazaFighter,
megaStaraptorFighter,
megaLopunnyFighter,
megaDragoniteFighter,
megaHeatranFighter,
primalGroudonFighter,
primalKyogreFighter,
ogerponMidoriFighter,
ogerponIdoFighter,
ogerponKamadoFighter,
ogerponIshizueFighter, // nda-ogerpon-masks-v1
usapyonVaderFighter,
usapyonEmperorFighter,
kurapikaEmperorFighter, historiaAwakenFighter, hoshinoRinsenFighter, // nda-kjhgrk-20261223 // nda-all-20261219c / nda-christa-20261222
kurapikaEmperorFighter, gonSanFighter, mimikyuBustedFighter, chaosFighter, yunalesca2Fighter, yunalescaFinalFighter, // nda-ff20261219-v1
kurapikaEmperorFighter, gonSanFighter, mimikyuBustedFighter, chaosVincentFighter, ffxyunalescaSecondFighter, ffxyunalescaFinalFighter, // nda-all-20261219e / nda-ff-20261219
megaGarchompFighter,
megaGarchompZFighter,
megaLucarioFighter,
megaLucarioZFighter,
megaAbomasnowFighter,
megaGalladeFighter,
megaFroslassFighter,
megaEmboarFighter,
megaDarkraiFighter,
megaExcadrillFighter,
megaScolipedeFighter,
megaScraftyFighter,
megaEelektrossFighter,
megaChandelureFighter,
megaGolurkFighter,
megaChesnaughtFighter,
megaDelphoxFighter,
megaGreninjaFighter,
megaPyroarFighter,
megaDragalgeFighter,
megaMagearnaFighter,
megaZeraoraFighter,
megaFalinksFighter,
megaScovillainFighter,
megaGlimmoraFighter,
megaTatsugiriFighter,
megaBaxcaliburFighter,
megaGlalieFighter,
megaHawluchaFighter,
megaBarbaracleFighter,
megaMeowsticFighter,
megaFloetteFighter,
megaMalamarFighter,
megaKangaskhanFighter,
megaSlowbroFighter,
perfectZygardeFighter,
megaZygardeFighter,
megaDiancieFighter,
megaCrabrawlerFighter,
megaGolisopodFighter,
megaDrampaFighter,
type CardScene,
type Fighter,
} from "./game";
import { cardLevelVersion, expNeedForNext, fighterLv, getCardLevel, scaledStats, subscribeCardLevel } from "./card-level"; // nda-card-level-unify-v1 // nda-card-level-v1
import { ensureTransformArt, loadStoredArt, transformArtKey } from "./real-art"; // nda-generic-transform-v1

// Cooldown badge: a rounded pill in a vertical yellow-to-orange
// gradient with the rounded display font, reading CT<n> — placed
// right beside a skill's 近/遠・単/全 marks wherever they show.
// Description text with status-ailment names highlighted in
// purple (nda-status-purple-icon-v1): tapping a status name opens a small popup
// explaining what that status does (STATUS_INFO in game.ts).
// Used by the card detail panels so すくみ・麻痺・混乱・幻・
// ずぶ濡れ etc. are always tappable, wherever they appear.
// nda-no-efficacy-in-card-detail-v1 (2026-12-19): コレクション・
// カードのわざ閲覧では効く/効かない表示を完全削除（player request）。
// バトルのロックオンバッジ(skillEfficacyVs)は対象外で残す。


// nda-status-purple-icon-v1 (player 2026-12-19): 状態異常は
// 紫文字+文頭に小さなドットアイコン。タップで効果プレビュー
// (紫) を開く。場は黄色のまま (nda-field-yellow-tap-v1)。
export const STATUS_PURPLE = "#c084fc"; // nda-status-purple-icon-v1
export const STATUS_ICONS: Record<string, string> = {
  "すくみ": statusIcon_sukumi,
  "ひるみ": statusIcon_sukumi, // nda-yw3-500-v1
  "まひ": statusIcon_paralysis, // nda-yw3-500-v1
  "麻痺": statusIcon_paralysis,
  "混乱": statusIcon_confusion,
  "幻": statusIcon_illusion,
  "ずぶ濡れ": statusIcon_soaked,
  "やけど": statusIcon_burn,
  "毒": statusIcon_poison,
  "呪い": statusIcon_curse,
  "出血": statusIcon_bleed,
  "凍結": statusIcon_freeze,
  "封印": statusIcon_seal,
  "激怒": statusIcon_rage,
  "冥界": statusIcon_meikai,
  "リバース": statusIcon_reverse,
  "天界": statusIcon_tenkai,
  "拘束": statusIcon_bound,
  "恐怖": statusIcon_fear,
  "ねむけ": statusIcon_sleepy,
  "ずっこけ": statusIcon_zukkoke,
  "風圧": statusIcon_windpress,
  "興奮": statusIcon_excitement,
  "石化": statusIcon_petrify,
  "死の宣告": statusIcon_death,
};
export function StatusIcon({ name, size = 14 }: { name: string; size?: number }) {
  const src = STATUS_ICONS[name];
  if (!src) return null;
  return <img src={src} alt="" aria-hidden="true" draggable={false} style={{ width: size, height: size, display: "inline-block", verticalAlign: "-2px", marginRight: 2, imageRendering: "pixelated", pointerEvents: "none" }} />;
}
export function StatusText({ text, className }: { text: string; className?: string }) {
  // nda-field-yellow-tap-v1 (player 2026-12-19): 場は黄色。
  // タップで詳細確認できるように。Field names （冥界・
  // リバース・天界・ひでり・あめ) render yellow and tappable
  // wherever StatusText is used, next to the status names.
  const [open, setOpen] = useState<{ name: string; field: boolean } | null>(null);
  const combined = new RegExp(`${FIELD_NAME_PATTERN.source}|${STATUS_NAME_PATTERN.source}`, "g");
  const parts = stripInternalMarkers(text, true).split(combined); // nda-internal-text-strip-v1
  const openInfo = open ? (open.field ? FIELD_INFO[open.name] : STATUS_INFO[open.name]) : null;
  return (
    <span className={className}>
      {parts.map((part, i) =>
        FIELD_INFO[part] ? (
          <button
            key={i}
            type="button"
            aria-label={`場「${part}」の効果`}
            onClick={(e) => {
              e.stopPropagation();
              setOpen({ name: part, field: true });
            }}
            className="nda-field-name-v1 font-bold underline decoration-dotted underline-offset-2"
            style={{ color: "#ffd21f", textShadow: "0 1px 0 rgba(0,0,0,0.65), 0 0 8px rgba(255,210,31,0.45)" }}
          >
            {part}
          </button>
        ) : STATUS_INFO[part] ? (
          <button
            key={i}
            type="button"
            aria-label={`状態異常「${part}」の効果`}
            onClick={(e) => {
              e.stopPropagation();
              setOpen({ name: part, field: false });
            }}
            className="font-bold underline decoration-dotted underline-offset-2"
            style={{ color: "#c084fc", textShadow: "0 1px 0 rgba(0,0,0,0.65), 0 0 8px rgba(168,85,247,0.55)" }}
          >
            <StatusIcon name={part} />
            {part}
          </button>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
      {open && openInfo && (
        <span
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-6 shell-pb-6"
          role="dialog"
          aria-label={`${open.field ? "場" : ""}${open.name}の効果`}
          onClick={(e) => {
            e.stopPropagation();
            setOpen(null);
          }}
        >
          <span
            className="relative block w-full max-w-xs rounded-2xl px-5 py-4 text-left shadow-2xl"
            style={
              open.field
                ? { border: "2px solid #ffd21f", background: "#171204", boxShadow: "0 0 26px rgba(255,210,31,0.4)" }
                : { border: "2px solid #a855f7", background: "#170a2a", boxShadow: "0 0 26px rgba(168,85,247,0.45)" }
            }
          >
            <button
              type="button"
              aria-label="詳細を閉じる"
              onClick={(e) => {
                e.stopPropagation();
                setOpen(null);
              }}
              className="nda-detail-redx-v1"
              style={{
                position: "absolute", top: 6, right: 6, zIndex: 7,
                width: 34, height: 34, borderRadius: 999,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "linear-gradient(180deg,#ff7a6b,#e0231a 55%,#a8120c)",
                border: "2px solid #5c0a06",
                boxShadow: "0 3px 0 #5c0a06, inset 0 2px 0 rgba(255,255,255,0.55), 0 0 12px rgba(224,35,26,0.55)",
                color: "#fff", fontSize: 18, fontWeight: 900, lineHeight: 1,
                cursor: "pointer", textShadow: "0 1px 0 rgba(0,0,0,0.6)",
              }}
            >
              ✕
            </button>
            <span
              className="font-dot block text-[17px] font-bold"
              style={{ color: open.field ? "#ffd21f" : "#c084fc", paddingRight: 40 }}
            >
              {!open.field && <StatusIcon name={open.name} size={20} />}
              {open.field ? `場：${open.name}` : open.name}
            </span>
            <span className="mt-2 block text-[14px] leading-relaxed text-[#e8f2d8]">{openInfo}</span>
          </span>
        </span>
      )}
    </span>
  );
}

// A skill name with its ruby reading (SKILL_RUBY) shown in
// small type above it, when the skill has one.
export function SkillRubyName({ name: name0, cardName = false }: { name: string; cardName?: boolean }) {
  const name = stripInternalMarkers(name0); // nda-internal-text-strip-v1
  // nda-ruby-all-v2 (player 2026-12-19): 括弧内読みは今までの
  // 全部、文字の上のルビ振りにする。作品/形態の区別括弧
  // （ヴァルキリー（パズドラ）、オーガポン（かまどのめん）、
  // ○○（キョダイマックス）等）は対象外で括弧のまま出す。
  // ペネトレイトも対象外（ルビを付けない）。
  if (name === "ペネトレイト") return <>{name}</>;
  const m = name.match(/^(.*?)（([^）]+)）(.*)$/);
  if (m) {
    const base = m[1]!;
    const paren = m[2]!;
    const rest = m[3]!;
    const qualifier =
      /(キョダイマックス|ムゲンダイマックス|モード|形態|状態\d|フォルム|のめん|のかた|覚醒|正体|究極体|武装|人獣型|巨大石像|超蝶|灰魔神化|戒禁暴走|絶対時間|人柱力|パーフェクトフォルム)/.test(paren) ||
      ["先代", "女", "表", "裏", "2代目", "どろろ", "ぼくのなつやすみ", "ひぐらし", "ばらかもん", "ちいかわ", "くにおくん"].includes(paren);
    // カード名の括弧は大半が作品区別（アリス（モンスト）等）。
    // 読みとしてルビにするのは、漢字を含む名前＋ひらがな読み
    // （エヴァンゲリオン初号機（しょごうき）等）と
    // フランキー将軍（フランキーしょうぐん）だけ。
    const cardReading =
      !qualifier &&
      ((/^[ぁ-んー・]+$/.test(paren) && /[一-龠々]/.test(base)) ||
        name === "フランキー将軍（フランキーしょうぐん）");
    if (cardName ? cardReading : !qualifier) {
      return (
        <>
          <ruby>
            {base}
            <rt style={{ fontSize: "0.52em", letterSpacing: "0.08em", fontWeight: 700 }}>{paren}</rt>
          </ruby>
          {rest ? <SkillRubyName name={rest} cardName={cardName} /> : null}
        </>
      );
    }
    return <>{name}</>;
  }
  const ruby = skillRubyOf(name) ?? nameRubyOf(name);
  if (!ruby) return <>{name}</>;
  return (
    <ruby>
      {name}
      <rt style={{ fontSize: "0.52em", letterSpacing: "0.08em", fontWeight: 700 }}>{ruby}</rt>
    </ruby>
  );
}

export function CooldownBadge({ skillName, species, slot }: { skillName: string; species?: string; slot?: number }) { // nda-scope-align-v1
  const ct = skillCooldownTurnsFor(skillName, species, slot);
  if (!ct) return null;
  return (
    <span
      className="nda-ct-badge-v1 font-round"
      style={{
        display: "inline-flex",
        alignItems: "center",
        marginLeft: 6,
        padding: "1px 7px",
        borderRadius: 999,
        background: "linear-gradient(180deg, #ffe14d 0%, #ffb01a 55%, #ff7a1a 100%)",
        color: "#5b2d00",
        fontSize: 11,
        lineHeight: 1.35,
        textShadow: "0 1px 0 rgba(255,255,255,0.45)",
        verticalAlign: "middle",
        whiteSpace: "nowrap",
      }}
      aria-label={`クールタイム${ct}ターン`}
    >
      CT{ct}
    </span>
  );
}

export function MagicCircle({
  size = 260,
  color = "#38bdf8",
  spinning = true,
}: {
  size?: number;
  color?: string;
  spinning?: boolean;
}) {
  const ticks = Array.from({ length: 24 }, (_, i) => (i * 360) / 24);
  const star = Array.from({ length: 6 }, (_, i) => {
    const a = (i * 60 * Math.PI) / 180;
    return `${50 + 30 * Math.cos(a)},${50 + 30 * Math.sin(a)}`;
  }).join(" ");
  const star2 = Array.from({ length: 6 }, (_, i) => {
    const a = ((i * 60 + 30) * Math.PI) / 180;
    return `${50 + 30 * Math.cos(a)},${50 + 30 * Math.sin(a)}`;
  }).join(" ");
  // Asymmetric markers (player report 2026-12-15: the
  // circle looked frozen): the rings themselves are
  // rotationally symmetric, so their spin was invisible.
  // Bright orbs, one gold diamond and comet arcs ride the
  // rings so the counter-rotation reads at a glance, and
  // the whole circle breathes with a glow pulse.
  const orb = (deg: number, r: number) => {
    const a = (deg * Math.PI) / 180;
    return { cx: 50 + r * Math.cos(a), cy: 50 + r * Math.sin(a) };
  };
  // Ring spin lives in theme.css classes (not inline styles)
  // so the summon circle keeps turning in browsers that
  // report prefers-reduced-motion (iOS 視差効果を減らす /
  // Windows animation effects off) — see the exemption
  // block at the end of theme.css (player report
  // 2026-12-16: 「ブラウザで陣動かなくなった」). The glow
  // is a radial-gradient halo whose opacity pulses instead
  // of an animated drop-shadow filter, which repainted the
  // whole circle every frame on phones.
  const haloId = `mc-halo-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      className="magic-circle-svg"
      style={{ "--mc-color": color } as CSSProperties}
    >
      <defs>
        <radialGradient id={haloId}>
          <stop offset="0%" stopColor={color} stopOpacity="0.1" />
          <stop offset="60%" stopColor={color} stopOpacity="0.16" />
          <stop offset="78%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="62" fill={`url(#${haloId})`} className="magic-circle-halo" />
      <g className={spinning ? "mc-ring mc-ring--outer" : "mc-ring"}>
        <circle cx="50" cy="50" r="48" fill="none" stroke={color} strokeWidth="1.4" opacity="0.9" />
        <circle cx="50" cy="50" r="43" fill="none" stroke={color} strokeWidth="0.7" strokeDasharray="3 2" opacity="0.8" />
        {ticks.map((deg) => (
          <line
            key={deg}
            x1="50"
            y1="3.5"
            x2="50"
            y2="6.5"
            stroke={color}
            strokeWidth="1.1"
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
        {/* Comet arc + orbs on the outer ring. */}
        <circle
          cx="50" cy="50" r="45.5" fill="none" stroke="#ffffff" strokeWidth="2"
          strokeLinecap="round" strokeDasharray="26 260" opacity="0.95"
        />
        <circle {...orb(-90, 45.5)} r="2.6" fill="#ffffff" />
        <circle {...orb(35, 45.5)} r="1.7" fill={color} />
        <circle {...orb(160, 45.5)} r="1.3" fill={color} opacity="0.85" />
      </g>
      <g className={spinning ? "mc-ring mc-ring--inner" : "mc-ring"}>
        <circle cx="50" cy="50" r="36" fill="none" stroke={color} strokeWidth="0.9" opacity="0.85" />
        <polygon points={star} fill="none" stroke={color} strokeWidth="0.9" opacity="0.9" />
        <polygon points={star2} fill="none" stroke={color} strokeWidth="0.9" opacity="0.9" />
        <circle cx="50" cy="50" r="12" fill="none" stroke={color} strokeWidth="0.8" opacity="0.8" />
        {/* Counter-comet + gold diamond on the inner ring. */}
        <circle
          cx="50" cy="50" r="36" fill="none" stroke="#ffe95e" strokeWidth="1.8"
          strokeLinecap="round" strokeDasharray="18 208" opacity="0.95"
          transform="rotate(140 50 50)"
        />
        <polygon
          points="50,16.5 53,20 50,23.5 47,20"
          fill="#ffe95e"
        />
        <circle {...orb(90, 30)} r="1.8" fill="#ffffff" />
        <circle {...orb(215, 30)} r="1.3" fill={color} />
      </g>
      <circle cx="50" cy="50" r="3.2" fill={color} className="magic-circle-core" />
    </svg>
  );
}

// Shades a #rrggbb color toward white (positive pct) or black (negative).
function shade(hex: string, pct: number): string {
  const n = parseInt(hex.slice(1), 16);
  if (Number.isNaN(n)) return hex;
  const f = (v: number) =>
    Math.max(0, Math.min(255, Math.round(pct >= 0 ? v + (255 - v) * (pct / 100) : v * (1 + pct / 100))));
  const r = f((n >> 16) & 255);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

// The gold gradient high-rarity card names wear, flowing
// down the whole name column.
const GOLD_NAME_GRADIENT =
  "linear-gradient(180deg,#fff6c4 0%,#ffd94d 45%,#f4a92f 70%,#9c6408 100%)";

// Hard black frame for gradient-clipped name text: four
// drop-shadow silhouettes (text-shadow cannot outline
// gradient-clipped text), plus a deep cast shadow so the
// name punches off any artwork behind it.
const NAME_OUTLINE_FILTER =
  "drop-shadow(2px 0 0 #000) drop-shadow(-2px 0 0 #000) drop-shadow(0 2px 0 #000) drop-shadow(0 -2px 0 #000) drop-shadow(2px 2px 0 #000) drop-shadow(-2px 2px 0 #000) drop-shadow(2px -2px 0 #000) drop-shadow(-2px -2px 0 #000) drop-shadow(0 4px 0 rgba(0,0,0,0.85))"; // nda-dot-black-outline-v1 名前もドット黒枠

// The HP number gets the full arcade treatment: a taller gold
// gradient with a bright shine band that keeps sweeping down
// the digits (gold-shimmer), a hard dark-brown outline on all
// four sides so the number punches off any artwork, and a warm
// golden aura behind it.
const HP_GOLD_TEXT: CSSProperties = {
  background:
    "linear-gradient(180deg,#fffbe0 0%,#ffe95e 28%,#ffc61a 50%,#ff9d00 72%,#d97c06 88%,#8a4d00 100%)",
  backgroundSize: "100% 230%",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  fontFamily: '"DotGothic16", "M PLUS Rounded 1c", sans-serif', // nda-dot-black-outline-v1 HP数字ドット黒枠
  filter:
    "drop-shadow(2px 0 0 #000) drop-shadow(-2px 0 0 #000) drop-shadow(0 2px 0 #000) drop-shadow(0 -2px 0 #000) drop-shadow(2px 2px 0 #000) drop-shadow(-2px 2px 0 #000) drop-shadow(2px -2px 0 #000) drop-shadow(-2px -2px 0 #000) drop-shadow(0 4px 0 rgba(0,0,0,0.55))",
};

function Sparkle({ size, color = "#fffbe8" }: { size: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
        fill={color}
      />
    </svg>
  );
}


// The AI-designed background pattern painted behind the character.
function PatternLayer({ scene }: { scene: CardScene }) {
  const c = scene.effectColor;
  const fade: CSSProperties = {
    WebkitMaskImage: "radial-gradient(circle at 50% 42%, black 0%, transparent 78%)",
    maskImage: "radial-gradient(circle at 50% 42%, black 0%, transparent 78%)",
  };
  switch (scene.pattern) {
    case "rays":
      return (
        <div className="absolute left-1/2 top-[40%] aspect-square w-[135%] -translate-x-1/2 -translate-y-1/2">
          <div
            className="h-full w-full opacity-35"
            style={{
              background: `repeating-conic-gradient(from 0deg, ${c} 0deg 7deg, transparent 7deg 15deg)`,
              ...fade,
              animation: "ray-spin 46s linear infinite",
            }}
          />
        </div>
      );
    case "stars":
      return (
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: `radial-gradient(circle, ${c}cc 1.3px, transparent 1.8px), radial-gradient(circle, #ffffffb3 1px, transparent 1.5px)`,
            backgroundSize: "46px 46px, 74px 74px",
            backgroundPosition: "0 0, 23px 31px",
          }}
        />
      );
    case "waves":
      return (
        <div
          className="absolute inset-0"
          style={{
            background: `repeating-radial-gradient(circle at 50% 118%, transparent 0 24px, ${c}30 24px 27px)`,
          }}
        />
      );
    case "flames":
      return (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 62% 36% at 16% 102%, ${c}66, transparent 70%), radial-gradient(ellipse 58% 44% at 54% 104%, ${c}47, transparent 70%), radial-gradient(ellipse 52% 32% at 90% 102%, ${c}66, transparent 70%)`,
          }}
        />
      );
    case "aurora":
      return (
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background: `linear-gradient(115deg, transparent 26%, ${c}40 44%, transparent 60%, ${c}2b 72%, transparent 90%)`,
            filter: "blur(2px)",
          }}
        />
      );
    case "vortex":
      return (
        <div
          className="absolute inset-0"
          style={{
            background: `repeating-radial-gradient(circle at 50% 42%, transparent 0 19px, ${c}30 19px 22px)`,
            ...fade,
          }}
        />
      );
    case "grid":
      return (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(${c}2e 1px, transparent 1px), linear-gradient(90deg, ${c}2e 1px, transparent 1px)`,
            backgroundSize: "26px 26px",
            ...fade,
          }}
        />
      );
    case "rings":
      return (
        <div
          className="absolute inset-0"
          style={{
            background: `repeating-radial-gradient(circle at 86% 6%, transparent 0 15px, ${c}36 15px 18px)`,
          }}
        />
      );
  }
}

// The AI-designed particles drifting over the card face.
function EffectLayer({ scene, compact }: { scene: CardScene; compact: boolean }) {
  // The drifting particle effects (twinkles, rising embers,
  // falling snow) were abolished by the player (2026-12-09):
  // their endless animations made the preview / save / copy /
  // detail UI heavy. The card face now shows the scene and
  // the illustration only, with no animated overlay.
  void scene;
  void compact;
  return null;
}

function StatBadge({
  label,
  value,
  baseValue,
  color,
  compact,
  icon,
  scale = 1,
  stage = 0,
}: {
  label: string;
  value: number;
  // Battle only: the printed (unmodified) value. When the effective
  // value differs, the number itself changes and turns yellow-green
  // when raised, red when lowered.
  baseValue?: number;
  color: string;
  compact: boolean;
  icon: ReactNode;
  // CardView measures the middle band the stats live in and
  // passes a shrink factor when the band is too short for the
  // full-size badges, so すばやさ is scaled down to fit instead
  // of being clipped away by the column's overflow.
  scale?: number;
  // nda-stat-triangles-v1: 段階は数値の下に小さい三角で最大3つ
  stage?: number;
}) {
  const changed = baseValue != null && value !== baseValue;
  const valueColor = !changed ? "#fff" : value > (baseValue ?? value) ? "#b5e048" : "#f4532a";
  return (
    <div className="flex items-center" style={{ gap: Math.max(3, (compact ? 4 : 7) * scale) }}>
      <span
        className="flex shrink-0 items-center justify-center rounded-full"
        style={{
          width: `clamp(${compact ? 14 : 15}px, ${(compact ? 15 : 5.9) * scale}cqw, ${(compact ? 18 : 20) * scale}px)`,
          height: `clamp(${compact ? 14 : 15}px, ${(compact ? 15 : 5.9) * scale}cqw, ${(compact ? 18 : 20) * scale}px)`,
          background: `radial-gradient(circle at 35% 30%, #ffffff55, transparent 55%), ${color}`,
          border: "2px solid #0b0f22",
          boxShadow:
            "0 0 0 1.5px #e8c33a, 0 2px 5px rgba(0,0,0,0.55), inset 0 1px 2px rgba(255,255,255,0.65), inset 0 -3px 5px rgba(0,0,0,0.35)",
          color: "#fff",
        }}
      >
        {icon}
      </span>
      <span className="leading-none">
        <span
          className="block font-dot"
          style={{ fontSize: `clamp(${compact ? 10 : 11}px, ${(compact ? 10.8 : 5) * scale}cqw, ${(compact ? 13 : 17) * scale}px)`, color: valueColor, textShadow: `0 2px 0 #000, 0 0 7px ${color}88, 0 0 6px rgba(0,0,0,0.6)` }}
        >
          {value}
        </span>
        {stage !== 0 && (
          <span key={stage} aria-label={`${label}が${Math.abs(stage)}段階${stage > 0 ? "上がっている" : "下がっている"}`}
            className={stage > 0 ? "nda-stat-triangles-up relative z-30 block font-black" : "nda-stat-triangles-down relative z-30 block font-black"}
            style={{ fontSize: Math.max(10, 11 * scale), lineHeight: 1.05, letterSpacing: 1,
              color: stage > 0 ? "#ff2d2d" : "#2f7bff",
              textShadow: stage > 0 ? "0 1px 0 #fff, 0 0 5px rgba(255,45,45,.85)" : "0 1px 0 #fff, 0 0 5px rgba(47,123,255,.85)" }}>
            {(stage > 0 ? "▲" : "▼").repeat(Math.min(3, Math.abs(stage)))}
          </span>
        )}
        <span
          className="block font-bold"
          style={{ fontSize: `clamp(7px, ${(compact ? 8.3 : 2.65) * scale}cqw, ${Math.max(6.5, (compact ? 10 : 9) * scale)}px)`, color: label === "A" || label === "こうげき" ? "#ff2d2d" : label === "B" || label === "ぼうぎょ" ? "#4ec8e0" : label === "S" || label === "すばやさ" ? "#b5e048" : "#ffe9a8", textShadow: "0 1px 0 #000, 0 0 5px rgba(0,0,0,0.65)" }}
        >
          {label}
        </span>
      </span>
    </div>
  );
}

const iconProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

// The ability ribbon: a full-width dot-game plate in yellow-green
// — dot-grid texture over a chunky gradient, a hard black frame
// and an offset pixel shadow — so the ability reads as its own
// exciting band under the element badges instead of a chip
// squeezed onto their row (where long names were clipped at the
// card's right edge).
const ABILITY_RIBBON_STYLE: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 5,
  width: "100%",
  marginBottom: 3,
  padding: "1px 6px 1px 3px",
  borderRadius: 7,
  background:
    "radial-gradient(rgba(22,36,10,0.16) 1.2px, transparent 1.6px) 0 0 / 8px 8px, linear-gradient(100deg, #e4ff7a 0%, #c9ec4a 34%, #a3cc2e 62%, #84ad1d 100%)",
  border: "2px solid #0b0f22",
  boxShadow:
    "3px 3px 0 rgba(0,0,0,0.55), 0 0 12px rgba(163,204,46,0.45), inset 0 2px 0 rgba(255,255,255,0.65), inset 0 -3px 0 rgba(22,36,10,0.25)",
  minHeight: 0,
  textAlign: "left",
};

function AbilityRibbonFace({ name, tail }: { name: string; tail: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 17,
          height: 17,
          flexShrink: 0,
          borderRadius: 5,
          background: "#1d2b08",
          border: "1.5px solid rgba(0,0,0,0.6)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)",
        }}
      >
        <svg viewBox="0 0 24 24" width={11} height={11} aria-hidden="true" className="ability-star">
          <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" fill="#eaffb0" />
        </svg>
      </span>
      <span
        aria-hidden="true"
        className="font-dot"
        style={{
          flexShrink: 0,
          padding: "1px 4px",
          borderRadius: 4,
          background: "#16240a",
          color: "#c9ec4a",
          fontSize: "clamp(7px, 2.5cqw, 8.5px)",
          letterSpacing: "0.14em",
          lineHeight: 1.3,
        }}
      >
        アビリティ
      </span>
      <span
        className="font-dot"
        style={{
          // The ribbon owns the card's full width; the font
          // still steps down with length so even the longest
          // ability name fits on the one line, whole.
          fontSize: `clamp(8px, ${
            name.length > 18 ? 2.95 : name.length > 14 ? 3.1 : name.length > 11 ? 3.4 : name.length > 8 ? 3.7 : 4.1
          }cqw, ${name.length > 18 ? 10 : name.length > 14 ? 10.5 : name.length > 11 ? 11.5 : name.length > 8 ? 12.5 : 14}px)`, // nda-card-fit-v1
          color: "#16240a",
          letterSpacing: "0.05em",
          whiteSpace: "nowrap",
          lineHeight: 1.15,
          textShadow: "0 1px 0 rgba(255,255,255,0.35)",
        }}
      >
        <SkillRubyName name={name} cardName />
      </span>
      <span
        aria-hidden="true"
        style={{
          marginLeft: "auto",
          flexShrink: 0,
          fontSize: "clamp(8px, 2.8cqw, 9.5px)",
          fontWeight: 800,
          color: "rgba(22,36,10,0.6)",
          letterSpacing: "0.08em",
        }}
      >
        {tail}
      </span>
    </>
  );
}

function SkillBanner({
  name,
  power,
  desc,
  element,
  color,
  compact,
  icon,
  onPress,
  species,
  slot,
}: {
  name: string;
  power: number;
  desc?: string | null;
  element: string;
  color: string;
  compact: boolean;
  icon: ReactNode;
  // The card owner's species: a few cooldowns (円堂守's keeper
  // skills) belong to one character, not to the skill name.
  species?: string;
  slot?: number; // nda-scope-align-v1 わざ枠（同名わざ1/2で範囲が違うカード用）
  // Full cards only: tapping the banner opens the skill detail
  // panel, where the full skill name is readable even when the
  // banner itself has to truncate it.
  onPress?: () => void;
}) {
  const elColor = ELEMENT_COLORS[element] ?? color;
  const bannerStyle = {
    gap: compact ? 4 : 5,
    padding: compact ? "2px 5px" : "3px 6px",
    // Dot-grid texture over element-washed dark glass with a
    // foil sheen sweep (.skill-plate), so the banner reads as
    // a glowing dot-game command plate in the skill's element.
    background: `radial-gradient(rgba(255,255,255,0.10) 1.2px, transparent 1.6px) 0 0 / 9px 9px, linear-gradient(100deg, ${elColor}4d 0%, ${color}2e 26%, rgba(8,10,26,0.78) 58%, rgba(8,10,26,0.62) 100%)`,
    border: `1.5px solid ${elColor}b3`,
    borderLeft: `4px solid ${color}`,
    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -8px 14px rgba(0,0,0,0.35), 0 2px 8px rgba(0,0,0,0.5), 0 0 10px ${elColor}40`,
  } as const;
  const elementChip = (
    <span
      className="nda-el-name shrink-0 font-bold"
      style={{
        padding: compact ? "1px 4px" : "1px 4px",
        fontSize: compact ? "clamp(7.5px, 7.1cqw, 8.5px)" : "clamp(8px, 2.8cqw, 9.5px)",
        borderRadius: 5,
        background: element === "dark" ? "#101014" : `linear-gradient(180deg, rgba(255,255,255,0.42), transparent 48%), ${ELEMENT_COLORS[element] ?? "#5a6890"}`, // nda-darkness-nogloss-v1
        border: "2px solid #000000",
        boxShadow: element === "dark" ? "2px 2px 0 rgba(0,0,0,0.45)" : "2px 2px 0 rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.45)",
        color: "#ffffff",
      }}
    >
      {ELEMENT_NAMES[element] ?? element}
    </span>
  );
  const inner = (
    <>
      <span
        className="flex shrink-0 items-center justify-center text-white"
        style={{
          // A chunky square dot tile instead of a round medal:
          // thick black frame, silver ring and a hard offset
          // pixel shadow.
          width: compact ? "clamp(15px, 15.8cqw, 19px)" : "clamp(15px, 5.6cqw, 19px)",
          height: compact ? "clamp(15px, 15.8cqw, 19px)" : "clamp(15px, 5.6cqw, 19px)",
          borderRadius: compact ? 5 : 7,
          background: `radial-gradient(circle at 35% 30%, #ffffff66, transparent 55%), ${color}`,
          border: "2px solid #0b0f22",
          boxShadow:
            "0 0 0 1.5px #dfe6f5, 2px 2px 0 rgba(0,0,0,0.55), inset 0 2px 2px rgba(255,255,255,0.55), inset 0 -3px 4px rgba(0,0,0,0.3)",
        }}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="flex items-baseline" style={{ gap: 4 }}>
          <span
            className="truncate font-bold text-white"
            style={{
              // Longer skill names shrink so the full name stays
              // readable on the banner without opening the details.
              fontSize: compact
                ? "clamp(8px, 8.75cqw, 10.5px)"
                : `clamp(7.5px, ${name.length > 12 ? 2.35 : name.length > 9 ? 2.65 : name.length > 6 ? 2.8 : name.length > 4 ? 3.1 : 3.8}cqw, ${name.length > 12 ? 8 : name.length > 9 ? 9 : name.length > 6 ? 9.5 : name.length > 4 ? 10.5 : 13}px)`, // nda-card-fit-v1
              textShadow: "0 1px 0 #000",
            }}
          >
            <SkillRubyName name={name} cardName />
          </span>
          <span
            className="font-round shrink-0"
            style={{
              // The power rides in its own burst badge: orange
              // for attacks, yellow-green for heals/revives.
              fontSize: compact ? "clamp(10px, 9.6cqw, 11.5px)" : "clamp(11px, 4.4cqw, 15px)",
              lineHeight: 1,
              padding: compact ? "1px 5px" : "2px 6px",
              borderRadius: 999,
              background:
                isHealSkill(name) || isReviveSkill(name)
                  ? "linear-gradient(180deg,#eaffb0,#a3cc2e)"
                  : "linear-gradient(180deg,#ffd76e,#ff8c1a 70%,#f4532a)",
              border: "1.5px solid #0b0f22",
              boxShadow:
                "2px 2px 0 rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.7), 0 0 8px rgba(255,140,26,0.45)",
              color: "#2a1400",
              textShadow: "0 1px 0 rgba(255,255,255,0.45)",
            }}
            aria-label={power ? `威力${skillPowerLabel(name, power, species)}` : "威力なし"}
          >
            {skillPowerLabel(name, power, species)}
          </span>
          <span
            className="font-dot shrink-0"
            style={{
              fontSize: compact ? "clamp(8px, 7.5cqw, 9px)" : "clamp(8px, 2.9cqw, 10px)",
              lineHeight: 1,
              padding: "2px 5px",
              borderRadius: 5,
              background: "rgba(10,15,34,0.85)",
              border: "1px solid #3d5a99",
              color: "#cfe0ff",
              textShadow: "0 1px 0 #000",
              letterSpacing: "0.08em",
            }}
            aria-label={
              isHealSkill(name) || isReviveSkill(name)
                ? skillScopeMarkForDesc(name, species, slot, desc, power) === "全"
                  ? "全体"
                  : skillScopeMarkForDesc(name, species, slot, desc, power) === "ランダム"
                    ? "ランダム"
                    : skillScopeMarkForDesc(name, species, slot, desc, power) === "自身"
                      ? "自身"
                      : "単体"
                : `${skillRangeMarkForDesc(name, species, slot, desc) === "近" ? "近距離" : "遠距離"}・${skillScopeMarkForDesc(name, species, slot, desc, power) === "全" ? "全体攻撃" : skillScopeMarkForDesc(name, species, slot, desc, power) === "ランダム" ? "ランダム攻撃" : skillScopeMarkForDesc(name, species, slot, desc, power) === "自身" ? "自身" : "単体攻撃"}`
            }
          >
            {skillMarkTextForDesc(name, species, slot, desc, power)}
          </span>
          {/* nda-timing-gesture-icon-v1: 単/全体マークの右に
              わざごとの指示ドット (攻撃わざのみ。回復・蘇生・
              威力なし支援ではギミックが出ないので描かない) */}
          {power > 0 && !isHealSkill(name) && !isReviveSkill(name) && (
            <TimingGestureIcon skillName={name} size={compact ? 13 : 15} />
          )}
          <CooldownBadge skillName={name} species={species} slot={slot} />
        </span>
      </span>
      {/* The element chip sits at the banner's right edge and
          the description stays off the face entirely (one tap
          opens the detail panel): the banner is a single slim
          line, so the illustration shows through and around it
          instead of hiding behind two stacked rows. */}
      {elementChip}
    </>
  );
  if (onPress) {
    return (
      <button
        type="button"
        aria-label={`技「${name}」の詳細を見る`}
        onClick={(e) => {
          e.stopPropagation();
          onPress();
        }}
        className="skill-plate flex w-full items-center rounded-lg text-left"
        title={desc ?? undefined}
        style={{ ...bannerStyle, cursor: "pointer", minHeight: 0 }}
      >
        {inner}
      </button>
    );
  }
  return (
    <div className="skill-plate flex items-center rounded-lg" style={bannerStyle}>
      {inner}
    </div>
  );
}

// Rarity crest art (generated dot-art diamond badges, one per
// tier: N grey / R blue / SR gold / SSR purple-winged / UR
// crimson-winged / LR rainbow-white-winged). Legacy ids read as
// their modern tier, matching RARITY_LABEL.
export const RARITY_BADGE_ART: Record<string, string> = {
  normal: rarityBadgeN,
  rare: rarityBadgeR,
  sr: rarityBadgeSr, super: rarityBadgeSr,
    ultra: rarityBadgeSsr, ssr: rarityBadgeSsr,
  legend: rarityBadgeUr,
  lr: rarityBadgeLr,
};

export function RarityBadgeImg({
  rarity,
  size = 30,
  style,
}: {
  rarity: string;
  size?: number;
  style?: CSSProperties;
}) {
  const src = RARITY_BADGE_ART[rarity];
  if (!src) return null;
  return (
    <img
      src={src}
      alt={RARITY_LABEL[rarity] ?? rarity}
      draggable={false}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        imageRendering: "pixelated",
        filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.55))",
        pointerEvents: "none",
        ...style,
      }}
    />
  );
}

// Small rarity crest matching the one on the card face, used where
// cards are listed as thumbnails (collection album, battle party
// selection) so the rarity reads at the top-left of each cell.
export function RarityBadge({ rarity, small = false }: { rarity: string; small?: boolean }) {
  return <RarityBadgeImg rarity={rarity} size={small ? 36 : 46} />; // nda-rarity-big-v1
}

// Holo kirakira tier (nda-holo-kira-v1): LR strongest, UR next,
// SSR and below restrained. Pure CSS layer over the art and
// under every text plate; owned cards get it too because it
// lives in CardView/CardTile themselves.
export function kiraClass(rarity: string, animated: boolean): string {
  const tier =
    rarity === "lr" ? "lr"
    : rarity === "legend" ? "ur"
    : rarity === "ultra" ? "ssr"
    : rarity === "sr" ? "sr"
    : rarity === "rare" ? "r"
    : "n";
  return `nda-kira nda-kira--${tier}${animated ? " nda-kira--anim" : ""}`;
}

// nda-card-art-preload-v1: カード絵URLの解決（ペイント最優先、
// 次にSPカード固定絵／固定絵、最後に生成絵）。先読み側と表示側で
// 同じ絵を指すための共通関数。
export function cardArtSrc(fighter: Fighter): string | null {
  const paint = getPaintArt(fighter);
  if (paint) return paint;
  return originalArtOf(fighter)?.src ?? null;
}

// A card illustration thumbnail that outputs nothing until the
// picture has fully loaded: no placeholder, no dashed ring, no
// half-painted image (player rule: placeholder art is abolished
// outright, in every display location). nda-card-art-preload-v1:
// 絵は見える前に優先度付きキューで先読み・デコードしておき、
// 準備済みならフェードなしで即表示する。画面から遠いタイルは
// src自体をまだ出さず、近づいたら最優先に繰り上げるので、
// 一覧の全タイルが同時に通信を奪い合わない。
export function GatedArtImg({
  src,
  objectPosition,
  className,
  style,
  priority = "auto",
}: {
  src: string;
  objectPosition?: string;
  className?: string;
  style?: CSSProperties;
  // high=いま見えている / low=次ページ等の先読み / auto=近づいたら
  priority?: "high" | "low" | "auto";
}) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(() =>
    isCardArtReady(src) ? src : null,
  );
  const [near, setNear] = useState(priority === "high");
  const imgRef = useRef<HTMLImageElement | null>(null);
  const ready = loadedSrc === src || isCardArtReady(src);
  useEffect(() => {
    if (isCardArtReady(src)) {
      setLoadedSrc(src);
      return;
    }
    // autoは近づくまで積まない（一覧全件が同時に先読みを
    // 始めて表示分と競合しないため）。近づいたら下の監視で
    // 最優先に繰り上げる。
    if (priority !== "auto") preloadCardArt(src, priority === "high" ? 0 : 1);
    return onCardArtReady(src, () => setLoadedSrc(src));
  }, [src, priority]);
  useEffect(() => {
    if (priority === "high") {
      setNear(true);
      return;
    }
    const el = imgRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          preloadCardArt(src, 0);
          io.disconnect();
        }
      },
      // autoは画面の少し手前で繰り上げ、low（次ページ）は
      // 実際に見え始めてから。横スクロールの次ページも拾う。
      { rootMargin: priority === "low" ? "0px" : "700px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src, priority]);
  const showSrc = ready || near ? resolvedCardArtSrc(src) : undefined;
  return (
    <img
      ref={(el) => {
        imgRef.current = el;
        // A cached picture can finish before the load event
        // is observed; treat an already-complete image as
        // loaded so it is never held back forever.
        if (el && el.complete && el.naturalWidth > 0) {
          markCardArtReady(src, el.currentSrc || src);
          if (loadedSrc !== src) setLoadedSrc(src);
        }
      }}
      src={showSrc}
      alt=""
      loading={priority === "high" || near ? "eager" : "lazy"}
      fetchPriority={priority === "high" || near ? "high" : "low"}
      decoding="async"
      aria-hidden="true"
      onLoad={(e) => {
        markCardArtReady(src, e.currentTarget.currentSrc || src);
        setLoadedSrc(src);
      }}
      className={className}
      style={{
        ...style,
        objectPosition,
        transform: src.includes("/generated-art/")
          ? "scale(1.09) translateY(-2%)"
          : undefined,
        // nda-paint-v1: ドットペイント (100x140 PNG) を拡大しても
        // にじませない。ノーマルペイント (500x700) でも実害なし。
        imageRendering: src.startsWith("data:image/png") ? "pixelated" : undefined,
        opacity: ready ? 1 : 0,
        // 先読み済みは即表示。未準備のときだけ短くフェードする。
        transition: ready ? "none" : "opacity 0.15s ease",
      }}
    />
  );
}


// nda-tile-stylish-v1: 属性アイコン(ドット風SVG・絵文字なし)。
// 編成/コレクションのタイル左上に最大2つ丸バッジで出す。
const ELEMENT_GLYPH: Record<string, string> = {
  normal: "normal", none: "normal", flame: "flame", fire: "flame",
  water: "water", wind: "wind", leaf: "leaf", forest: "leaf",
  thunder: "thunder", electric: "thunder", light: "light", holy: "light",
  psycho: "psycho", dark: "dark", metal: "metal", lovely: "lovely",
  horror: "horror", brave: "brave", battle: "brave", faker: "faker",
  creepy: "creepy", poison: "creepy", dragon: "dragon",
  earth: "earth", ground: "earth", ice: "ice",
};
// nda-element-icon-dot-v1 (2027-01-01 未來指示「属性アイコンもゲーム風ドットに」):
// 滑らかなSVG曲線をやめ、12x12ピクセル格子のドット絵で描く。
const ELEMENT_PIXELS: Record<string, string[]> = {
  flame: [".....XX.....","....XXXX....","....XXX.....","...XXXXX....","..XXXXXXX...","..XX.XXXX...",".XX...XXX...",".XX....XX...",".XXX..XXX...","..XXXXXX....","...XXXX.....","............"],
  water: [".....XX.....","....XXXX....","....XXXX....","...XXXXXX...","...XXXXXX...","..XXXXXXXX..","..XX.XXXXX..",".XX...XXXX..",".XX....XXX..","..XXXXXXX...","...XXXXX....","............"],
  wind: ["............","..XXXXXX....",".XX....XX...","......XX....",".XXXXXXXXX..","............","..XXXXXXX...",".......XX...",".XX...XX....","..XXXX......","............","............"],
  leaf: [".......XXXX.",".....XXXXXX.","....XXXX.XX.","...XXXX..X..","..XXXX......","..XXX.......",".XXX........",".XX.........","XX..........","XX..........","............","............"],
  thunder: ["......XXXX..",".....XXXX...","....XXXX....","...XXXXXX...","..XXXXXXXX..",".....XXXX...","....XXXX....","...XXXX.....","..XXXX......","..XXX.......",".XX.........","............"],
  light: [".....XX.....",".X...XX...X.","..X..XX..X..","...XXXXXX...",".XXXXXXXXXX.",".XXXXXXXXXX.","...XXXXXX...","..X..XX..X..",".X...XX...X.",".....XX.....","............","............"],
  psycho: ["............","...XXXXXX...",".XXXXXXXXXX.","XX..XXXX..XX","XX.XXXXXX.XX","XX.XXXXXX.XX","XX..XXXX..XX",".XXXXXXXXXX.","...XXXXXX...","............","............","............"],
  dark: ["....XXXX....","..XXXXXX....",".XXXX.......",".XXX........","XX..........","XX..........","XX..........",".XXX........",".XXXX.......","..XXXXXX....","....XXXX....","............"],
  metal: ["...XXXXXX...",".XXXXXXXXXX.","XX........XX","XX..XXXX..XX","XX.XX..XX.XX","XX.XX..XX.XX","XX..XXXX..XX","XX........XX",".XXXXXXXXXX.","...XXXXXX...","............","............"],
  lovely: ["..XXX..XXX..",".XXXXX.XXXX.","XXXXXXXXXXXX","XXXXXXXXXXXX",".XXXXXXXXXX.","..XXXXXXXX..","...XXXXXX...","....XXXX....",".....XX.....","............","............","............"],
  horror: ["...XXXXXX...",".XXXXXXXXXX.","XXXXXXXXXXXX","XX..XXXX..XX","XX..XXXX..XX","XXXXXXXXXXXX",".XXXXXXXXXX.","..XX.XX.XX..","..XX.XX.XX..","..XX.XX.XX..","............","............"],
  brave: [".........XX.","........XXXX",".......XXXX.","......XXXX..",".....XXXX...","....XXXX....","...XXXX.....","..XXXX......",".XXXX.......","XXXX........","XX..........","............"],
  faker: ["............",".XXXXXXXXXX.","XXXXXXXXXXXX","XX..XXXX..XX","XX..XXXX..XX","XXXXXXXXXXXX",".XXXXXXXXXX.","..XXXXXXXX..","...XXXXXX...","....XXXX....","............","............"],
  creepy: ["...XXXXXX...",".XXXXXXXXXX.","XXXXXXXXXXXX","XX..XXXX..XX","XX..XXXX..XX","XXXXXXXXXXXX","XXXXXXXXXXXX","XXXXXXXXXXXX","XX.XX..XX.XX","XX.XX..XX.XX","............","............"],
  dragon: [".....XX.....","....XXXX....","...XXXXXX...","..XXXXXXXX..",".XXXXXXXXXX.","..XXXXXXXX..","...XXXXXX...","....XXXX....",".....XX.....",".....XX.....","............","............"],
  earth: ["............","....XX......","...XXXX.....","...XXXX..XX.","..XXXXXX.XXX","..XXXX.XXXXX",".XXXXXXXXXXX","XXXXXXXXXXXX","XXXXXXXXXXXX","............","............","............"],
  ice: [".....XX.....",".X...XX...X.","..X..XX..X..","...XXXXXX...",".XXXXXXXXXX.",".XXXXXXXXXX.","...XXXXXX...","..X..XX..X..",".X...XX...X.",".....XX.....","............","............"],
  normal: ["...XXXXXX...",".XX......XX.","XX........XX","XX...XX...XX","XX..XXXX..XX","XX..XXXX..XX","XX...XX...XX","XX........XX",".XX......XX.","...XXXXXX...","............","............"],
};
function ElementGlyph({ kind }: { kind: string }) {
  const rows = ELEMENT_PIXELS[kind] ?? ELEMENT_PIXELS.normal;
  return (
    <g fill="#ffffff">
      {rows.flatMap((row, y) => [...row].map((c, x) => c === "X" ? <rect key={`${x}-${y}`} x={x * 2} y={y * 2} width={2} height={2} /> : null))}
    </g>
  );
}
// nda-ex-evolve-v1 (2026-12-29 未來指示「EX可能なカードは属性の
// 上にEX可能と長方形で虹色の塗りで」「EX化したカードはカード名
// 下にかっこいいフォントでEXとつく」)
export const EX_POSSIBLE_SPECIES = new Set(["zzjane"]);
export const isExSpecies = (species: string) => species.endsWith("-ex");
export function ExPossibleBadge({ small = false }: { small?: boolean }) {
  return (
    <span aria-label="EX可能" className="font-dot inline-block whitespace-nowrap font-black"
      style={{
        fontSize: small ? 9 : 10.5, lineHeight: 1.25, padding: small ? "1px 5px" : "1.5px 7px",
        // nda-ex-label-v3-bright: EX文字は黒にしない（白＋黒い影で縁取り）
        color: "#ffffff", border: "1.5px solid #1a1030", borderRadius: 3,
        background: "linear-gradient(90deg,#ff5a5a,#ffb84d,#ffe94d,#5aff8a,#4dc9ff,#8a5aff,#ff5ad2)",
        boxShadow: "2px 2px 0 rgba(0,0,0,.55)",
        textShadow: "1px 1px 0 #12081f,-1px 1px 0 #12081f,1px -1px 0 #12081f,-1px -1px 0 #12081f,0 2px 2px rgba(10,6,24,.8)",
      }}>EX可能</span>
  );
}
export function ExLabel({ size = 15 }: { size?: number }) {
  // nda-ex-label-v3-bright (2026-12-29 未來指摘「EXの文字が黒いなぁ」):
  // 太い -webkit-text-stroke は塗りの上に描かれて虹色を覆い、
  // 小さいサイズでは文字全体が黒く見えていた。黒枠は背面レイヤー
  // だけに描き、前面は白＋金＋虹の明るいグラデーションを
  // ストロークなしで重ねる（枠は残るが文字自体は黒くない）。
  const stroke = Math.max(2.4, size / 4.2);
  const bright = "linear-gradient(100deg,#ffffff 0%,#fff3a6 22%,#ffd24d 42%,#ff9de2 62%,#7de7ff 82%,#ffffff 100%)";
  return (
    <span aria-label="EX" data-nda-ex-label="v3-bright" className="font-pop relative inline-block font-black italic"
      style={{ fontSize: size, lineHeight: 1, letterSpacing: ".14em" }}>
      <span aria-hidden="true" className="absolute left-0 top-0"
        style={{
          color: "#12081f",
          WebkitTextStroke: `${stroke}px #12081f`,
          textShadow: "2px 2px 0 rgba(10,6,24,.95)",
        }}>EX</span>
      <span aria-hidden="true" className="relative"
        style={{
          background: bright,
          WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
          filter: "drop-shadow(0 0 3px rgba(255,220,90,.85))",
        }}>EX</span>
    </span>
  );
}

export function ElementIconBadge({ elementId, overlap = false }: { elementId: string; overlap?: boolean }) {
  const color = ELEMENT_COLORS[elementId] ?? "#8d99b8";
  return (
    <span
      role="img"
      aria-label={ELEMENT_NAMES[elementId] ?? elementId}
      title={ELEMENT_NAMES[elementId] ?? elementId}
      data-nda-element-icon-frame="v1" className="nda-element-icon-dot flex shrink-0 items-center justify-center"
      style={{
        width: "clamp(18px, 46%, 30px)",
        aspectRatio: "1 / 1",
        marginLeft: overlap ? "-7%" : 0,
        // nda-element-icon-dot-v1: 段差角・ドット柄のゲーム風ドット
        // nda-element-icon-frame-v1 (2027-01-01 未來指示「属性アイコンに
        // 枠が無いので黒枠に」): clipPathで外側の影・枠は切れるため、
        // 内側の黒い帯（inset shadow）で段差角に沿った黒枠を描く。
        clipPath: "polygon(22% 0,78% 0,100% 22%,100% 78%,78% 100%,22% 100%,0 78%,0 22%)",
        background: elementId === "dark" ? "#101014" : `radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1.5px) 0 0 / 5px 5px, ${color}`,
        boxShadow: "inset 0 0 0 2.5px #000000",
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" shapeRendering="crispEdges" style={{ width: "76%", height: "76%", filter: "drop-shadow(1.5px 1.5px 0 rgba(0,0,0,0.55))" }}>
        <ElementGlyph kind={ELEMENT_GLYPH[elementId] ?? "normal"} />
      </svg>
    </span>
  );
}

// A proper little trading card for every list in the game
// (collection album, battle deployment picker, deck building):
// 5:7 card proportions, full-bleed illustration inside a
// rarity frame, rarity + element tags on top, and the name
// with HP/こうげき/すばやさ on a plate at the bottom — never a
// square icon with text under it. Cards without an
// illustration yet show the empty frame (no placeholder art).
function CardTileInner({
  fighter,
  selected = false,
  dimmed = false,
  fillHeight = false,
  artPriority = "auto",
}: {
  fighter: Fighter;
  selected?: boolean;
  dimmed?: boolean;
  // nda-card-art-preload-v1: 表示中=high / 次ページ=low / 既定=auto
  artPriority?: "high" | "low" | "auto";
  // In fixed-height grid cells the card is sized by height
  // (width follows from the 5:7 aspect) instead of by width.
  fillHeight?: boolean;
}) {
  const species = (fighter.appearance as Appearance).species ?? "";
  // Real illustrations only (player rule 2026-12-15): the
  // built-in picture, or the generated picture stored for
  // this card. No procedural scene, no stand-in — a card
  // whose picture is not made yet shows the empty frame
  // with an イラスト生成中 label until the real one exists.
  // nda-paint-v1: ペイント適用絵が最優先 (コレクション/デッキ/
  // マイコレ/出撃タイル共通)。
  const paintArt = usePaintArt(fighter);
  const art = paintArt
    ? { src: paintArt, objectPosition: "50% 50%" }
    : fighter.classId === "item"
      ? (ITEM_ART[fighter.name] ??
        (fighter.artUrl
          ? { src: fighter.artUrl, objectPosition: "50% 50%" }
          : undefined))
      : (FULL_CARD_ART[species] ??
        (fighter.artUrl
          ? { src: fighter.artUrl, objectPosition: "50% 50%" }
          : undefined));
  const premium = usePremiumOn(fighter); // nda-premium-toggle-v1
  const effectSleeve = effectSleeveOf(fighter); // nda-effect-sleeve-v1
  // nda-card-level-v1: コレクション／デッキのタイルにLvとEXPバー、
  // ステータスはLv適用後の値を出す（SPカードは対象外）。
  useSyncExternalStore(subscribeCardLevel, cardLevelVersion, cardLevelVersion); // nda-card-level-unify-v1 EXP付与でサムネも即更新
  const tileLv = fighter.classId === "item" ? null : fighterLv(fighter as { id?: number; cardLv?: number; cardLvApplied?: boolean });
  // nda-tile-stylish-v1: 左上の属性アイコンは最大2つ
  // (主属性+副属性。同じ属性名になる別名idは1つに畳む)。
  const tileElements = fighter.classId === "item"
    ? []
    : [fighter.elementId, ...(fighter.subElementId && ELEMENT_NAMES[fighter.subElementId] !== ELEMENT_NAMES[fighter.elementId] ? [fighter.subElementId] : [])].slice(0, 2);
  const rc = premium ? "#f4c92f" : (RARITY_COLOR[fighter.rarity] ?? "#8d99b8");
  const ec = ELEMENT_COLORS[fighter.elementId] ?? "#8d99b8";
  const grand = premium || fighter.rarity === "lr" || fighter.rarity === "legend";
  // Sized so the full name always fits the narrowest
  // (4-across) tile instead of truncating (2026-12-12).
  const nameLen = [...fighter.name].length;
  const nameSize =
    nameLen <= 4 ? 13.5 : nameLen <= 6 ? 11.5 : nameLen <= 8 ? 10 : nameLen <= 11 ? 9 : 8;
  return (
    <span
      className={`nda-card-tile relative block overflow-hidden text-left ${fillHeight ? "h-full" : "w-full"}${premium ? " card-frame--premium" : ""}`}
      style={{
        aspectRatio: "5 / 7",
        containerType: "inline-size",
        ...(fillHeight ? { width: "auto", maxWidth: "100%" } : null),
        borderRadius: 10,
        border: `${selected ? 3 : 2}px solid ${selected ? "#38bdf8" : rc}`,
        background: `linear-gradient(180deg, ${ec}55 0%, rgba(19,27,61,0.98) 42%, rgba(8,10,26,0.98) 100%)`,
        boxShadow: selected
          ? "0 0 0 2px rgba(56,189,248,0.55), 0 0 18px rgba(56,189,248,0.75), inset 0 0 14px rgba(0,0,0,0.55)"
          : `inset 0 0 14px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.25), 0 3px 10px rgba(0,0,0,0.45), 0 0 ${grand ? 14 : 8}px ${rc}${grand ? "99" : "55"}`,
        opacity: dimmed ? 0.45 : 1,
        ...(premium ? { ["--premium-sleeve" as string]: `url(${premiumSleeveArt})` } : null),
      }}
    >
      {art ? (
        <GatedArtImg
          src={art.src}
          objectPosition={art.objectPosition}
          priority={artPriority}
          className={`absolute inset-0 h-full w-full object-cover${(fighter.appearance as any)?.exForm ? " nda-ex-art-v1" : ""}`}
        />
      ) : (
        // No real illustration yet: an honest waiting label,
        // never a stand-in picture. Opening the card (or
        // summoning the name again) generates the real one
        // and the tile fills in when it is complete.
        <span
          className="font-dot absolute inset-x-0 top-[38%] z-[5] text-center text-[10px] font-bold text-[#9adcff]"
          style={{ textShadow: "0 1px 0 #000, 0 0 8px rgba(0,0,0,0.8)" }}
        >
          イラスト生成中…
        </span>
      )}
      {art && (
        <span aria-hidden="true" className={`pointer-events-none absolute inset-0 ${kiraClass(fighter.rarity, false)}`} />
      )}
      {/* Holo sheen + top light line, like the full card face. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(115deg, rgba(255,255,255,0.20) 0%, transparent 32%, transparent 68%, rgba(255,255,255,0.10) 100%)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[4px]"
        style={{ background: `linear-gradient(90deg, transparent, ${ec}, #ffffff, ${ec}, transparent)` }}
      />
      {/* nda-tile-stylish-v1: 左上は属性アイコン最大2つだけ。
          レアリティ/属性名/ステータスの札は絵に被せない。 */}
      {(EX_POSSIBLE_SPECIES.has(species) || (fighter.appearance as any)?.exPossible) && !(fighter.appearance as any)?.exForm && (
        <span className="absolute left-1 top-1 z-10"><ExPossibleBadge small /></span>
      )}
      {tileElements.length > 0 && (
        <span className="absolute left-1 z-10 flex w-[46%] max-w-[64px] items-center" style={{ top: (EX_POSSIBLE_SPECIES.has(species) || (fighter.appearance as any)?.exPossible) && !(fighter.appearance as any)?.exForm ? 20 : 4 }}>
          {tileElements.map((el, i) => (
            <ElementIconBadge key={el} elementId={el} overlap={i > 0} />
          ))}
        </span>
      )}
      {effectSleeve && <EffectSleeveOverlay kind={effectSleeve} small />}
      {/* nda-tile-stylish-v1: 下部は名前+レアリティ+Lvだけの
          細いプレート。HP/攻/防/速/EXPバーは詳細で見る。 */}
      <span
        className="absolute inset-x-0 bottom-0 z-10 block px-1.5 pb-1 pt-4"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(24,16,4,0.38) 36%, rgba(30,20,6,0.86) 72%, rgba(36,24,7,0.95) 100%)",
        }}
      >
        <span
          className="font-pop block whitespace-nowrap text-center leading-tight"
          style={{ fontSize: `clamp(8px, ${nameSize}cqw, 17px)`, color: "#fffbe8", fontWeight: 900, textShadow: "0 1.5px 0 #3a2403, 0 0 9px rgba(255,215,106,0.55)" }}
        >
          <SkillRubyName name={fighter.name} cardName />
        </span>
        {(isExSpecies(species) || (fighter.appearance as any)?.exForm) && (
          <span className="block text-left leading-none" style={{ marginBottom: 1 }}><ExLabel size={16} /></span>
        )}
        <span className="font-dot mt-0.5 flex items-center justify-between gap-1 whitespace-nowrap leading-none">
          <span className="flex items-center gap-1" aria-label={`レアリティ${RARITY_LABEL[fighter.rarity] ?? fighter.rarity}`}>
            {premium && (
              <span
                aria-label="プレミアムカード"
                className="flex h-[13px] w-[13px] items-center justify-center rounded-full text-[8px] font-black"
                style={{
                  color: "#5a3a00",
                  background: "radial-gradient(circle at 35% 30%, #fffbe0 0%, #ffe9a8 38%, #f4c92f 68%, #b8860b 100%)",
                  border: "1px solid rgba(90,58,0,0.85)",
                  boxShadow: "0 0 6px rgba(244,201,47,0.9)",
                }}
              >
                P
              </span>
            )}
            <span aria-hidden="true" className="nda-tile-stars tracking-[-0.18em]" style={{ fontSize: "clamp(6px, 6cqw, 10px)", color: "#ffd94d", textShadow: "0 1px 0 #6e4f08, 0 0 6px rgba(244,201,47,0.65)" }}>
              {RARITY_STARS[fighter.rarity] ?? ""}
            </span>
            <span aria-hidden="true" className="font-black" style={{ fontSize: "clamp(7px, 7cqw, 11px)", color: rc, textShadow: "0 1px 0 rgba(0,0,0,0.8)" }}>
              {RARITY_LABEL[fighter.rarity] ?? fighter.rarity}
            </span>
          </span>
          {fighter.classId === "item" ? (
            <span className="truncate font-bold text-[#f4c92f]" style={{ fontSize: "clamp(7px, 7cqw, 10px)" }}>{itemEffectFor(fighter.name, fighter.rarity).label}</span>
          ) : (
            <span className="font-black text-white" style={{ fontSize: "clamp(8px, 8.5cqw, 13px)", textShadow: "0 1.5px 0 rgba(0,0,0,0.85), 0 0 7px rgba(125,211,252,0.55)" }}>
              Lv.{tileLv ?? 1}
            </span>
          )}
        </span>
      </span>
    </span>
  );
}

// nda-sp-battle-perf-v4: 一覧・マイコレ・出撃のタイルは
// fighter参照が同じ間は再描画しない（親の再レンダリングで
// 全タイルの絵・名前・影を作り直していた）。
export const CardTile = memo(CardTileInner);

function CardViewInner({
  fighter: baseFighter,
  compact = false,
  tight = false,
  onFormChange,
  bare = false,
  still = false,
  disguiseBroken = false,
  superSaiyan = false,
  kaioken = false,
  talentReleased = false,
  bloomed = false,
  startFused = false,
  artPending = false,
  artPendingFailed = false,
  effAtk,
  effDef,
  effSpd,
  atkStage = 0,
  defStage = 0,
  spdStage = 0,
}: {
  fighter: Fighter;
  // Kept in the props for callers, but the win/loss record is no
  // longer shown on the card face — the ability sits in its place.
  wins?: number;
  losses?: number;
  compact?: boolean;
  // Narrow side-by-side columns (detail dialogs, summon result):
  // slim stage padding so the card itself fills its column.
  tight?: boolean;
  // Preview transforms (メガ・変身・オルギア・合体・覚醒) report
  // the shown form so a side detail panel can follow it.
  onFormChange?: (fighter: Fighter) => void;
  // PNG capture only: render the front face alone as a flat,
  // motionless sheet — no tilt/flip stage, no back face, no
  // holo-pan / sheen / bob animations, no preview buttons.
  // html-to-image cannot rasterise the live card's preserve-3d
  // flip stack: it flattens both faces into one plane and the
  // 180°-rotated back lands mirrored on top of the front,
  // hiding the art and stats — exactly the garbled PNG this
  // mode exists to prevent.
  still?: boolean;
  // Battle only: the card face shows the illustration alone —
  // no HP, stats, skill banners, name or codes painted over it.
  // The battle screen prints all of that neatly below the card.
  bare?: boolean;
  // Battle only: Mimikyu's ばけのかわ has triggered, so its head
  // flops backwards in the sprite.
  disguiseBroken?: boolean;
  // Battle only: Goku's transformation states, each with its own
  // dedicated sprite.
  superSaiyan?: boolean;
  kaioken?: boolean;
  // Battle only: Ayanokoji's 能ある鷹 has released, swapping in the
  // sharp-eyed sprite.
  talentReleased?: boolean;
  // Battle only: Hanakappa's ability has triggered, so the flower
  // on his head blooms wide in the sprite.
  bloomed?: boolean;
  // Summon / collection detail only: this original card's real
  // illustration is being generated in the background. While it
  // is pending (and after a failed attempt) the card face shows
  // its scene with a turning summon ring instead of the
  // procedural placeholder sprite, so the 仮イラスト never
  // floats up before the real picture.
  artPending?: boolean;
  artPendingFailed?: boolean;
  // Battle only: effective こうげき / すばやさ after in-battle
  // modifiers. Shown instead of the printed values, colored
  // yellow-green when raised and red when lowered.
  // Menu preview only: open the bare preview already
  // fused (the menu's 合体 button on fusion-form cards —
  // the preview button's slot is allocated to 合体 for
  // those cards). Clearing it releases the fusion.
  startFused?: boolean;
  effAtk?: number;
  effDef?: number;
  effSpd?: number;
  atkStage?: number;
  defStage?: number;
  spdStage?: number;
}) {
  // Ability fusion preview: a card whose ability fuses it into
  // another card （ゲッコウガ's きずなへんげ → サトシゲッコウガ)
  // can be viewed in its fused form from the 合体
  // button, and tapping 解除 releases the fusion back to the
  // base card. The fused form only ever replaces the shown
  // fighter inside this CardView (non-compact); leaving the
  // view always returns to the real card, QR code included.
  const [fusionFormName, setFusionFormName] = useState<string | null>(null);
  const fusionForms = fusionFormsFor(baseFighter);
  const fusionForm = fusionForms[0] ?? null;
  const activeFusionForm = fusionForms.find((fm) => fm.name === fusionFormName) ?? null;
  // The menu's 合体 button opens the preview already
  // fused; when the preview closes (startFused clears)
  // the fusion releases back to the real card.
  useEffect(() => {
    if (startFused && fusionForm) setFusionFormName(fusionForm.name);
    else if (!startFused) setFusionFormName(null);
  }, [startFused]);
  // Fusion forms are previewed exactly like mega
  // evolutions (player request 2026-12-09 for
  // ブラックキュレム / ホワイトキュレム): the swap
  // applies in every non-compact full-card view — the
  // collection detail and the bare illustration preview
  // alike — not only in the bare preview as before.
  const fusedActive = activeFusionForm != null;
  // Mega evolution preview: リザードン's card carries X / Y
  // buttons that swap the shown fighter to its mega form
  // (name, HP, stats, skills and art), like the fusion
  // preview; tapping the active form's button releases it.
  const [megaPreview, setMegaPreview] = useState<"x" | "y" | "b" | "v" | "a" | "s" | "p" | "rx" | "ry" | "c" | "vb" | "ak" | "g" | "st" | "gy" | "ae" | "mx" | "my" | "pn" | "mg" | "fr" | "am" | "sx" | "sz" | "hr" | "sk" | "hg" | "tt" | "sceptile" | "bz" | "sw" | "gn" | "sb" | "mw" | "ag" | "md" | "mn" | "sh" | "cm" | "al" | "bn" | "ch" | "ab" | "abz" | "sm" | "mt" | "la" | "lo" | "rq" | "sr" | "lp" | "dn" | "ht" | "gc" | "gcz" | "lc" | "lcz" | "yn" | "gl" | "yk" | "eb" | "dk" | "ex" | "sc" | "zk" | "el" | "cn" | "gg" | "br" | "dp" | "gr" | "py" | "dg" | "dc" | "kb" | "gs" | "dr" | "ma" | "zr" | "fl" | "sv" | "gm" | "tg" | "bx" | "ga" | "hw" | "bc" | "nk" | "ft" | "ml" | "zp" | "zm" | "yu" | "kh" | "yd" | "omega" | "alpha" | "ogm" | "ogi" | "ogk" | "ogs" | "usv" | "use" | "kre" | "hist" | "hoshinorinsen" | "gons" | "mimb" | "chaos" | "yuna2" | "yunaf" | null>(null); // nda-all-20261219c
  // ハンコック awakening preview (player spec
  // 2026-12-09): like the mega previews, the preview's
  // 覚醒 button swaps the shown fighter to
  // ボア・ハンコック(覚醒) — name, art, 40% skill text
  // and the rainbow aura — and tapping it again releases
  // back to the base card.
  const [awakenPreview, setAwakenPreview] = useState(false);
  const isHancock = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "hancock";
  // アイギス Orgia transformation preview (player fix
  // 2026-12-09): オルギアモード is a 変身, not a 合体 —
  // like the mega / 覚醒 previews, the preview's
  // オルギア button swaps the shown fighter to
  // アイギス（オルギアモード） (name, stats, skills and
  // her own dedicated art) and tapping it again
  // releases back to the base card.
  const [orgiaPreview, setOrgiaPreview] = useState(false);
  const isAigis = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "aigis" && baseFighter.abilityName === "兵装";
  // ヤクモ 大荒神武装 preview (player spec 2026-12-13):
  // like the オルギア preview, the 大荒神 button swaps the
  // shown fighter to ヤクモ（大荒神武装） and back.
  const [precurePreview, setPrecurePreview] = useState(false);
  const isPrecureTransform = ["pcblack","pcwhite","pcblossom","pcheart","pcflora"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? "");
  const [bsdPreview, setBsdPreview] = useState(false); // nda-bsd50-v1
  // nda-generic-transform-v1: オリジナル覚醒プレビュー（覚醒カードへ差し替え表示）。
  const [genericPreview, setGenericPreview] = useState(false);
  const isGenericTransform = hasGenericTransformAbility(baseFighter);
  const [transformArtUrl, setTransformArtUrl] = useState<string | null>(null);
  const bsdSpecies = (baseFighter.appearance as Appearance).species;
  const isBsdTransform = ["bsdatsushi","bsdkyouka","bsdakutagawa","bsdchuuya","bsdlovecraft","ffxyunalesca","ffxyunalesca2","jotaro","kimetsu002","serena"].includes(bsdSpecies); // nda-jotaro-v1 変身プレビュー // nda-ffx-c-v1 ユウナレスカ変身プレビュー
  const bsdTransformLabel = bsdSpecies === "bsdatsushi" ? "虎化" : bsdSpecies === "bsdkyouka" ? "夜叉白雪" : bsdSpecies === "bsdakutagawa" ? "天魔纏鎧" : bsdSpecies === "bsdchuuya" ? "汚濁" : bsdSpecies === "ffxyunalesca" ? "第二形態" : bsdSpecies === "ffxyunalesca2" ? "最終形態" : bsdSpecies === "jotaro" ? "ザ・ワールド" : bsdSpecies === "kimetsu002" ? "覚醒" : bsdSpecies === "serena" ? "覚醒" : "旧支配者化";
  const [yakumoPreview, setYakumoPreview] = useState(false);
  const isYakumo = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "mstyakumoreiso" && baseFighter.abilityName === "大荒神武装";
  const [jiraiyaPreview, setJiraiyaPreview] = useState(false);
  const isJiraiya = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "jiraiya" && baseFighter.abilityName === "蝦蟇仙人";
  const [narutoPreview, setNarutoPreview] = useState(false);
  const isNaruto = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "naruto" && baseFighter.abilityName === "九尾のチャクラ";
  const [killuaPreview, setKilluaPreview] = useState(false);
  const isKillua = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "killua2026" && baseFighter.abilityName === "神速（カンムル）";
  const [biscuitPreview, setBiscuitPreview] = useState(false);
  const isBiscuit = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "biscuit2026" && baseFighter.abilityName === "真の姿（しんのすがた）";
  const [rezePreview, setRezePreview] = useState(false);
  const [maelPreview, setMaelPreview] = useState(false);
  const isMael = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "mael2026" && baseFighter.abilityName === "太陽";
  const isReze = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "reze2026" && baseFighter.abilityName === "安全ピン（あんぜんピン）";
  const [hendricksonPreview, setHendricksonPreview] = useState(false);
  const isHendrickson = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "hendrickson2026" && baseFighter.abilityName === "魔神の血";
  const [chiikabuPreview, setChiikabuPreview] = useState(false);
  const isChiikabu = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "chiikabu2026" && baseFighter.abilityName === "擬態型（ぎたいがた）";
  const [feitanPreview, setFeitanPreview] = useState(false);
  const isFeitan = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "feitan" && baseFighter.abilityName === "許されざる者（ライジングサン）";
  const [lucciPreview, setLucciPreview] = useState(false);
  const isLucci = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "lucci" && baseFighter.abilityName === "ネコネコの実・モデル豹（レオパルド）";
  const [dhoulmagusPreview, setDhoulmagusPreview] = useState(false);
  const isDhoulmagus = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "dhoulmagus" && baseFighter.abilityName === "暗黒神ラプソーンの杖（あんこくしんラプソーンのつえ）";
  const [pisaroPreview, setPisaroPreview] = useState(false);
  const isPisaro = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "pisaro2026";
  const [evilPriestPreview, setEvilPriestPreview] = useState(false);
  const isEvilPriest = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "evilpriest2026";
  const [chochoPreview, setChochoPreview] = useState(false);
  const isChocho = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "chocho" && baseFighter.abilityName === "超チョウチョウ蝶モード";
  const [mitsukiPreview, setMitsukiPreview] = useState(false);
  const isMitsuki = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "nrtmitsuki" && baseFighter.abilityName === "仙人モード";
  const [chojiPreview, setChojiPreview] = useState(false);
  const isChoji = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "choji" && baseFighter.abilityName === "蝶モード";
 const [yamatoPreview, setYamatoPreview] = useState(false);
  const isYamato = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "yamato" && baseFighter.abilityName === "幻獣種・大口真神";
  const [kaidoPreview, setKaidoPreview] = useState(false);
  const isKaido = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "kaido" && baseFighter.abilityName === "世界最強の生物";
  const [lawPreview, setLawPreview] = useState(false);
  const isLaw = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "law" && baseFighter.abilityName === "オペオペの実・覚醒";
  const [eterPreview, setEterPreview] = useState(false);
  const isEter = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "eternatus" && baseFighter.abilityName === "ムゲンダイマックス";
  const [machampPreview, setMachampPreview] = useState(false);
  const isMachamp = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "machamp";
  const [butterfreePreview, setButterfreePreview] = useState(false);
  const isButterfree = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "butterfree";
  const [kinglerPreview, setKinglerPreview] = useState(false);
  const isKingler = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "kingler";
  const [pikachuPreview, setPikachuPreview] = useState(false);
  const isPikachu = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "pikachu";
  const [meowthPreview, setMeowthPreview] = useState(false);
  const isMeowth = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "meowth";
  const [gengarPreview, setGengarPreview] = useState(false);
  const [laprasPreview, setLaprasPreview] = useState(false);
  const isLapras = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "lapras";
  const [eeveePreview, setEeveePreview] = useState(false);
  const isEevee = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "eevee";
  const [snorlaxPreview, setSnorlaxPreview] = useState(false);
  const isSnorlax = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "snorlax";
  const [garbodorPreview, setGarbodorPreview] = useState(false);
  const isGarbodor = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "garbodor";
  const [melmetalPreview, setMelmetalPreview] = useState(false);
  const isMelmetal = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "melmetal";
  const [rillaboomPreview, setRillaboomPreview] = useState(false);
  const isRillaboom = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "rillaboom";
  const [cinderacePreview, setCinderacePreview] = useState(false);
  const isCinderace = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "cinderace";
  const [inteleonPreview, setInteleonPreview] = useState(false);
  const isInteleon = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "inteleon";
  const [corviknightPreview, setCorviknightPreview] = useState(false);
  const isCorviknight = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "corviknight";
  const [orbeetlePreview, setOrbeetlePreview] = useState(false);
  const isOrbeetle = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "orbeetle";
  const [drednawPreview, setDrednawPreview] = useState(false);
  const isDrednaw = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "drednaw";
  const [coalossalPreview, setCoalossalPreview] = useState(false);
  const isCoalossal = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "coalossal";
  const [flapplePreview, setFlapplePreview] = useState(false);
  const isFlapple = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "flapple";
  const [appletunPreview, setAppletunPreview] = useState(false);
  const isAppletun = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "appletun";
  const [sandacondaPreview, setSandacondaPreview] = useState(false);
  const isSandaconda = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "sandaconda";
  const [toxtricityPreview, setToxtricityPreview] = useState(false);
  const isToxtricity = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "toxtricity";
  const [centiskorchPreview, setCentiskorchPreview] = useState(false);
  const isCentiskorch = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "centiskorch";
  const [hatterenePreview, setHatterenePreview] = useState(false);
  const isHatterene = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "hatterene";
  const [grimmsnarlPreview, setGrimmsnarlPreview] = useState(false);
  const isGrimmsnarl = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "grimmsnarl";
  const [alcremiePreview, setAlcremiePreview] = useState(false);
  const isAlcremie = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "alcremie";
  const [copperajahPreview, setCopperajahPreview] = useState(false);
  const isCopperajah = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "copperajah";
  const [urshifuRapidPreview, setUrshifuRapidPreview] = useState(false);
  const isUrshifuRapid = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "urshifu-rapid" || (baseFighter.name.includes("ウーラオス") && baseFighter.name.includes("れんげき") && !baseFighter.name.includes("キョダイマックス"));
  const [urshifuSinglePreview, setUrshifuSinglePreview] = useState(false);
  const isUrshifuSingle = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "urshifu" || megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "urshifu-single" || (baseFighter.name.includes("ウーラオス") && baseFighter.name.includes("いちげき") && !baseFighter.name.includes("キョダイマックス"));
  const [leePreview, setLeePreview] = useState(false);
  const isLee = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "lee" && baseFighter.abilityName === "八門遁甲";
  const [gaiPreview, setGaiPreview] = useState(false);
  const isGai = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "gai" && baseFighter.abilityName === "八門遁甲";
  const [obitoPreview, setObitoPreview] = useState(false);
  const isObito = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "obito" && baseFighter.abilityName === "十尾の人柱力";
  const [sasukePreview, setSasukePreview] = useState(false);
  const isSasuke = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "sasuke" && baseFighter.abilityName === "天の呪印";
  // ゴジータ 超サイヤ人ブルー preview (player spec
  // 2026-12-13): like the 大荒神 preview, the ブルー
  // button swaps the shown fighter to
  // ゴジータ（超サイヤ人ブルー） and back.
  const [gogetaPreview, setGogetaPreview] = useState(false);
  const isGogeta = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "gogeta" && baseFighter.abilityName === "超サイヤ人ブルーへの覚醒";
  // 風巻祭里 ♀ preview (player spec 2026-12-13): like the
  // ブルー preview, the ♀ button swaps the shown fighter
  // to 風巻祭里（♀） and back.
  const [matsuriPreview, setMatsuriPreview] = useState(false);
  const isMatsuri = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "atmatsuri" && baseFighter.abilityName === "性転換の術";
  // 孫悟空 / ベジータ 超サイヤ人 preview (player fix
  // 2026-12-11): a 変身, not a 合体 — the gold 変身 button
  // swaps the shown fighter to 超サイヤ人孫悟空 /
  // 超サイヤ人ベジータ and tapping it again releases.
  const [ssjPreview, setSsjPreview] = useState(false);
  const ssjSpecies = (baseFighter.appearance as Appearance).species;
  const isSsj =
    ssjSpecies === "vegeta" ||
    (ssjSpecies === "goku" && baseFighter.abilityName === "瞬間移動");
  const isCharizard = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "charizard";
  const [charizardPreview, setCharizardPreview] = useState(false);
  const isBlastoise = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "blastoise";
  const [blastoisePreview, setBlastoisePreview] = useState(false);
  const isVenusaur = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "venusaur";
  const [venusaurPreview, setVenusaurPreview] = useState(false);
  const isAudino = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "audino";
  const isBeedrill = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "beedrill";
  const isPidgeot = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "pidgeot";
  const isRaichu = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "raichu";
  const isClefable = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "clefable";
  const isVictreebel = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "victreebel";
  const isAlakazam = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "alakazam";
  const isGengar = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "gengar";
  const isStarmie = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "starmie";
  const isGyarados = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "gyarados";
  const isAerodactyl = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "aerodactyl";
  const isMewtwo = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "mewtwo";
  const isPinsir = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "pinsir";
  const isMeganium = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "meganium";
  const isFeraligatr = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "feraligatr";
  const isAmpharos = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "ampharos";
  const isSteelix = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "steelix";
  const isScizor = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "scizor";
  const isHeracross = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "heracross";
  const isSkarmory = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "skarmory";
  const isHoundoom = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "houndoom";
  const isTyranitar = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "tyranitar";
  const isSceptile = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "sceptile";
  const isBlaziken = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "blaziken";
  const isSwampert = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "swampert";
  const isGardevoir = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "gardevoir";
  const isSableye = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "sableye";
  const isMawile = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "mawile";
  const isAggron = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "aggron";
  const isMedicham = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "medicham";
  const isManectric = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "manectric";
  const isSharpedo = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "sharpedo";
  const isCamerupt = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "camerupt";
  const isAltaria = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "altaria";
  const isBanette = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "banette";
  const isChimecho = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "chimecho";
  const isAbsol = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "absol";
  const isSalamence = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "salamence";
  const isMetagross = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "metagross";
  const isLatias = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "latias";
  const isLatios = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "latios";
  const isRayquaza = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "rayquaza";
  const isStaraptor = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "staraptor";
  const isLopunny = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "lopunny";
  const isDragonite = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "dragonite";
  const isHeatran = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "heatran";
  const isGroudon = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "groudon";
  const isKyogre = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "kyogre";
  const isOgerpon = ["ogerpon", "ogerponwellspring", "ogerponhearthflame", "ogerponcornerstone"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? ""); // nda-ogerpon-masks-v1
  const isUsapyon = ["usapyon2026", "usapyon-vader", "usapyon-emperor"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? ""); // nda-all-20261219c
  const isKurapika = ["kurapika2026", "kurapika-emperor"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? "");
  const isChrista = ["christa2026", "historia2026"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? ""); // nda-christa-20261222
  const isHoshino = ["hoshino2026", "hoshinorinsen2026"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? ""); // nda-kjhgrk-20261223
  const isGon = ["gon", "gon-san", "gonsan2026"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? ""); // nda-all-20261219e
  const isMimikyu = ["mimikyu", "mimikyu-busted"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? "");
  const isVincent = ["vincent2026", "chaos2026"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? ""); // nda-ff20261219-v1
  const isYunalesca = ["ffxyunalesca", "ffxyunalesca2", "ffxyunalescafinal"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? ""); // nda-ff20261219-v1
  const isVincentFF = ["ffvincent", "chaos-vincent"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? ""); // nda-ff-20261219
  const isGarchomp = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "garchomp";
  const isLucario = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "lucario";
  const isAbomasnow = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "abomasnow";
  const isGallade = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "gallade";
  const isFroslass = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "froslass";
  const isEmboar = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "emboar";
  const isDarkrai = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "darkrai";
  const isExcadrill = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "excadrill";
  const isScolipede = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "scolipede";
  const isScrafty = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "scrafty";
  const isEelektross = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "eelektross";
  const isChandelure = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "chandelure";
  const isGolurk = ["golurk", "golurk2026"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? "");
  const isChesnaught = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "chesnaught";
  const isDelphox = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "delphox";
  const isGreninja = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "greninja";
  const isPyroar = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "pyroar";
  const isDragalge = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "dragalge";
  const isDiancie = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "diancie";
  const isCrabrawler = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "crabominable";
  const isGolisopod = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "golisopod";
  const isDrampa = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "drampa";
  const isMagearna = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "magearna";
  const isZeraora = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "zeraora";
  const isFalinks = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "falinks";
  const isScovillain = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "scovillain";
  const isGlimmora = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "glimmora";
  const isTatsugiri = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "tatsugiri";
  const isBaxcalibur = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "baxcalibur";
  const isGlalie = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "glalie";
  const isHawlucha = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "hawlucha";
  const isBarbaracle = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "barbaracle";
  const isMeowstic = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "meowstic";
  const isAzFloette = ["floette", "azfloette"].includes(megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) ?? "");
  const isMalamar = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "malamar";
  const isKangaskhan = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "kangaskhan";
  const isSlowbro = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "slowbro";
  const isZygarde = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "zygarde";
  const isYoshitsune = megaBaseSpecies(baseFighter.name, (baseFighter.appearance as Appearance).species) === "yoshitsune";
  const megaFighter =
    megaPreview === "b" && isBlastoise
      ? megaBlastoiseFighter(baseFighter)
      : megaPreview === "v" && isVenusaur
        ? megaVenusaurFighter(baseFighter)
        : megaPreview === "a" && isAudino
          ? megaAudinoFighter(baseFighter)
          : megaPreview === "s" && isBeedrill
            ? megaBeedrillFighter(baseFighter)
            : megaPreview === "p" && isPidgeot
              ? megaPidgeotFighter(baseFighter)
              : megaPreview === "rx" && isRaichu
                ? megaRaichuXFighter(baseFighter)
                : megaPreview === "ry" && isRaichu
                  ? megaRaichuYFighter(baseFighter)
                  : megaPreview === "c" && isClefable
                    ? megaClefableFighter(baseFighter)
                    : megaPreview === "vb" && isVictreebel
                      ? megaVictreebelFighter(baseFighter)
                      : megaPreview === "ak" && isAlakazam
                        ? megaAlakazamFighter(baseFighter)
                        : megaPreview === "g" && isGengar
                          ? megaGengarFighter(baseFighter)
                          : megaPreview === "st" && isStarmie
                            ? megaStarmieFighter(baseFighter)
                            : megaPreview === "gy" && isGyarados
                              ? megaGyaradosFighter(baseFighter)
                              : megaPreview === "ae" && isAerodactyl
                                ? megaAerodactylFighter(baseFighter)
                                : megaPreview === "mx" && isMewtwo
                                  ? megaMewtwoXFighter(baseFighter)
                                  : megaPreview === "my" && isMewtwo
                                    ? megaMewtwoYFighter(baseFighter)
                                    : megaPreview === "pn" && isPinsir
                                      ? megaPinsirFighter(baseFighter)
                                      : megaPreview === "mg" && isMeganium
                                        ? megaMeganiumFighter(baseFighter)
                                        : megaPreview === "fr" && isFeraligatr
                                          ? megaFeraligatrFighter(baseFighter)
                                          : megaPreview === "am" && isAmpharos
                                            ? megaAmpharosFighter(baseFighter)
                                            : megaPreview === "sx" && isSteelix
                                              ? megaSteelixFighter(baseFighter)
                                              : megaPreview === "sz" && isScizor
                                                ? megaScizorFighter(baseFighter)
                                                : megaPreview === "hr" && isHeracross
                                                  ? megaHeracrossFighter(baseFighter)
                                                  : megaPreview === "sk" && isSkarmory
                                                    ? megaSkarmoryFighter(baseFighter)
                                                    : megaPreview === "hg" && isHoundoom
                                                      ? megaHoundoomFighter(baseFighter)
                                                      : megaPreview === "tt" && isTyranitar
                                                        ? megaTyranitarFighter(baseFighter)
                                                        : megaPreview === "sceptile" && isSceptile
                                                          ? megaSceptileFighter(baseFighter)
                                                          : megaPreview === "bz" && isBlaziken
                                                            ? megaBlazikenFighter(baseFighter)
                                                            : megaPreview === "sw" && isSwampert
                                                              ? megaSwampertFighter(baseFighter)
                                                              : megaPreview === "gn" && isGardevoir
                                                                ? megaGardevoirFighter(baseFighter)
                                                                : megaPreview === "sb" && isSableye
                                                                  ? megaSableyeFighter(baseFighter)
                                                                  : megaPreview === "mw" && isMawile
                                                                    ? megaMawileFighter(baseFighter)
                                                                    : megaPreview === "ag" && isAggron
                                                                      ? megaAggronFighter(baseFighter)
                                                                      : megaPreview === "md" && isMedicham
                                                                        ? megaMedichamFighter(baseFighter)
                                                                        : megaPreview === "mn" && isManectric
                                                                          ? megaManectricFighter(baseFighter)
                                                                          : megaPreview === "sh" && isSharpedo
                                                                            ? megaSharpedoFighter(baseFighter)
                                                                            : megaPreview === "cm" && isCamerupt
                                                                              ? megaCameruptFighter(baseFighter)
                                                                              : megaPreview === "al" && isAltaria
                                                                                ? megaAltariaFighter(baseFighter)
                                                                                : megaPreview === "bn" && isBanette
                                                                                  ? megaBanetteFighter(baseFighter)
                                                                                  : megaPreview === "ch" && isChimecho
                                                                                    ? megaChimechoFighter(baseFighter)
                                                                                    : megaPreview === "ab" && isAbsol
                                                                                      ? megaAbsolFighter(baseFighter)
                                                                                      : megaPreview === "abz" && isAbsol
                                                                                        ? megaAbsolZFighter(baseFighter)
                                                                                        : megaPreview === "sm" && isSalamence
                                                                                          ? megaSalamenceFighter(baseFighter)
                                                                                          : megaPreview === "mt" && isMetagross
                                                                                            ? megaMetagrossFighter(baseFighter)
                                                                                            : megaPreview === "la" && isLatias
                                                                                              ? megaLatiasFighter(baseFighter)
                                                                                              : megaPreview === "lo" && isLatios
                                                                                                ? megaLatiosFighter(baseFighter)
                                                                                                : megaPreview === "rq" && isRayquaza
                                                                                                  ? megaRayquazaFighter(baseFighter)
                                                                                                  : megaPreview === "sr" && isStaraptor
                                                                                                    ? megaStaraptorFighter(baseFighter)
                                                                                                    : megaPreview === "lp" && isLopunny
                                                                                                      ? megaLopunnyFighter(baseFighter)
                                                                                                      : megaPreview === "dn" && isDragonite
                                                                                                        ? megaDragoniteFighter(baseFighter)
                                                                                                      : megaPreview === "ht" && isHeatran
                                                                                                        ? megaHeatranFighter(baseFighter)
                                      : megaPreview === "omega" && isGroudon
                                        ? primalGroudonFighter(baseFighter)
                                      : megaPreview === "alpha" && isKyogre
                                        ? primalKyogreFighter(baseFighter)
                                      : megaPreview === "ogm" && isOgerpon
                                        ? ogerponMidoriFighter(baseFighter)
                                      : megaPreview === "ogi" && isOgerpon
                                        ? ogerponIdoFighter(baseFighter)
                                      : megaPreview === "ogk" && isOgerpon
                                        ? ogerponKamadoFighter(baseFighter)
                                      : megaPreview === "ogs" && isOgerpon
                                        ? ogerponIshizueFighter(baseFighter) // nda-ogerpon-masks-v1
                                      : megaPreview === "usv" && isUsapyon
                                        ? usapyonVaderFighter(baseFighter)
                                      : megaPreview === "use" && isUsapyon
                                        ? usapyonEmperorFighter(baseFighter)
                                      : megaPreview === "kre" && isKurapika
                                        ? kurapikaEmperorFighter(baseFighter) // nda-all-20261219c
                                      : megaPreview === "hist" && isChrista
                                        ? historiaAwakenFighter(baseFighter) // nda-christa-20261222
                                      : megaPreview === "hoshinorinsen" && isHoshino
                                        ? hoshinoRinsenFighter(baseFighter) // nda-kjhgrk-20261223
                                      : megaPreview === "gons" && isGon
                                        ? gonSanFighter(baseFighter) // nda-all-20261219e
                                      : megaPreview === "chaos" && isVincentFF
                                        ? chaosVincentFighter(baseFighter) // nda-ff-20261219
                                      : megaPreview === "chaos" && isVincent
                                        ? chaosFighter(baseFighter) // nda-ff20261219-v1
                                      : megaPreview === "yuna2" && isYunalesca
                                        ? yunalesca2Fighter(baseFighter) // nda-ff20261219-v1
                                      : megaPreview === "yunaf" && isYunalesca
                                        ? yunalescaFinalFighter(baseFighter) // nda-ff20261219-v1
                                      : megaPreview === "mimb" && isMimikyu
                                        ? mimikyuBustedFighter(baseFighter)
                                                                                                      : megaPreview === "gc" && isGarchomp
                                                                                                        ? megaGarchompFighter(baseFighter)
                                                                                                        : megaPreview === "gcz" && isGarchomp
                                                                                                          ? megaGarchompZFighter(baseFighter)
                                                                                                          : megaPreview === "lc" && isLucario
                                                                                                            ? megaLucarioFighter(baseFighter)
                                                                                                            : megaPreview === "lcz" && isLucario
                                                                                                              ? megaLucarioZFighter(baseFighter)
                                                                                                              : megaPreview === "yn" && isAbomasnow
                                                                                                                ? megaAbomasnowFighter(baseFighter)
                                                                                                                : megaPreview === "gl" && isGallade
                                                                                                                  ? megaGalladeFighter(baseFighter)
                                                                                                                  : megaPreview === "yk" && isFroslass
                                                                                                                    ? megaFroslassFighter(baseFighter)
                                                                                                                    : megaPreview === "eb" && isEmboar
                                                                                                                      ? megaEmboarFighter(baseFighter)
                                                                                                                    : megaPreview === "dk" && isDarkrai
                                                                                                                      ? megaDarkraiFighter(baseFighter)
                                                                                                                    : megaPreview === "ex" && isExcadrill
                                                                                                                      ? megaExcadrillFighter(baseFighter)
                                                                                                                    : megaPreview === "sc" && isScolipede
                                                                                                                      ? megaScolipedeFighter(baseFighter)
                                                                                                                    : megaPreview === "zk" && isScrafty
                                                                                                                      ? megaScraftyFighter(baseFighter)
                                                                                                                    : megaPreview === "el" && isEelektross
                                                                                                                      ? megaEelektrossFighter(baseFighter)
                                                                                                                    : megaPreview === "cn" && isChandelure
                                                                                                                      ? megaChandelureFighter(baseFighter)
                                                                                                                    : megaPreview === "gg" && isGolurk
                                                                                                                      ? megaGolurkFighter(baseFighter)
                                                                                                                    : megaPreview === "br" && isChesnaught
                                                                                                                      ? megaChesnaughtFighter(baseFighter)
                                                                                                                    : megaPreview === "dp" && isDelphox
                                                                                                                      ? megaDelphoxFighter(baseFighter)
                                                                                                                    : megaPreview === "gr" && isGreninja
                                                                                                                      ? megaGreninjaFighter(baseFighter)
                                                                                                                    : megaPreview === "py" && isPyroar
                                                                                                                      ? megaPyroarFighter(baseFighter)
                                                                                                                      : megaPreview === "dg" && isDragalge
                                                                                                                        ? megaDragalgeFighter(baseFighter)
                                                                                                                        : megaPreview === "dc" && isDiancie
                                                                                                                          ? megaDiancieFighter(baseFighter)
                                                                                                                          : megaPreview === "kb" && isCrabrawler
                                                                                                                            ? megaCrabrawlerFighter(baseFighter)
                                                                                                                            : megaPreview === "gs" && isGolisopod
                                                                                                                              ? megaGolisopodFighter(baseFighter)
                                                                                                                              : megaPreview === "dr" && isDrampa
                                                                                                                                ? megaDrampaFighter(baseFighter)
                                                                                                                                : megaPreview === "ma" && isMagearna
                                                                                                                                  ? megaMagearnaFighter(baseFighter)
                                                                                                                                  : megaPreview === "zr" && isZeraora
                                                                                                                                    ? megaZeraoraFighter(baseFighter)
                                                                                                                                    : megaPreview === "fl" && isFalinks
                                                                                                                                      ? megaFalinksFighter(baseFighter)
                                                                                                                                      : megaPreview === "sv" && isScovillain
                                                                                                                                        ? megaScovillainFighter(baseFighter)
                                                                                                                                        : megaPreview === "gm" && isGlimmora
                                                                                                                                          ? megaGlimmoraFighter(baseFighter)
                                                                                                                                          : megaPreview === "tg" && isTatsugiri
                                                                                                                                            ? megaTatsugiriFighter(baseFighter)
                                                                                                                                            : megaPreview === "bx" && isBaxcalibur
                                                                                                                                              ? megaBaxcaliburFighter(baseFighter)
                                                                                                                                              : megaPreview === "ga" && isGlalie
                                                                                                                                                ? megaGlalieFighter(baseFighter)
                                                                                                                                                : megaPreview === "hw" && isHawlucha
                                                                                                                                                  ? megaHawluchaFighter(baseFighter)
                                                                                                                                                  : megaPreview === "bc" && isBarbaracle
                                                                                                                                                    ? megaBarbaracleFighter(baseFighter)
                                                                                                                                                    : megaPreview === "nk" && isMeowstic
                                                                                                                                                      ? megaMeowsticFighter(baseFighter)
                                                                                                                                                      : megaPreview === "ft" && isAzFloette
                                                                                                                                                        ? megaFloetteFighter(baseFighter)
                                                                                                                                                        : megaPreview === "ml" && isMalamar
                                                                                                                                                          ? megaMalamarFighter(baseFighter)
                                                                                                                                                        : megaPreview === "kh" && isKangaskhan
                                                                                                                                                          ? megaKangaskhanFighter(baseFighter)
                                                                                                                                                        : megaPreview === "yd" && isSlowbro
                                                                                                                                                          ? megaSlowbroFighter(baseFighter)
                                                                                                                                                          : megaPreview === "zp" && isZygarde
                                                                                                                                                          ? perfectZygardeFighter(baseFighter)
                                                                                                                                                          : megaPreview === "zm" && isZygarde
                                                                                                                                                            ? megaZygardeFighter(perfectZygardeFighter(baseFighter))
                                                                                                                                                            : megaPreview === "yu" && isYoshitsune
                                                                                                                                                              ? yoshitsuneUltimateFighter(baseFighter)
                                      : (megaPreview === "x" || megaPreview === "y") && isCharizard
                      ? megaCharizardFighter(baseFighter, megaPreview)
                      : null;
  let fighter: Fighter = megaFighter ?? (genericPreview && isGenericTransform ? genericTransformForm(baseFighter) : bsdPreview && isBsdTransform ? (bsdSpecies === "jotaro" ? jotaroWorldForm(baseFighter) : bsdSpecies === "kimetsu002" ? zenitsuAwakenedForm(baseFighter) : bsdSpecies === "serena" ? senyaAwakenedForm(baseFighter) : bsdTransformForm(baseFighter) ?? ffxTransformForm(baseFighter) ?? baseFighter) : precurePreview && isPrecureTransform ? (precureTransformForm(baseFighter) ?? baseFighter) : ssjPreview && isSsj ? (ssjSpecies === "vegeta" ? ssjVegetaForm(baseFighter) : ssjGokuForm(baseFighter)) : orgiaPreview && isAigis ? orgiaAigisForm(baseFighter) : yakumoPreview && isYakumo ? yakumoDaikojinForm(baseFighter) : jiraiyaPreview && isJiraiya ? jiraiyaSageForm(baseFighter) : narutoPreview && isNaruto ? narutoBerserkForm(baseFighter) : killuaPreview && isKillua ? killuaKannmuruForm(baseFighter) : biscuitPreview && isBiscuit ? biscuitTrueForm(baseFighter) : rezePreview && isReze ? rezeBombForm(baseFighter) : hendricksonPreview && isHendrickson ? hendricksonGreyForm(baseFighter) : maelPreview && isMael ? maelCommandmentForm(baseFighter) : chiikabuPreview && isChiikabu ? chiikabuTrueForm(baseFighter) : feitanPreview && isFeitan ? feitanRisingForm(baseFighter) : lucciPreview && isLucci ? lucciAwakenedForm(baseFighter) : dhoulmagusPreview && isDhoulmagus ? dhoulmagusBirdForm(baseFighter) : pisaroPreview && isPisaro ? despisaroForm(baseFighter) : evilPriestPreview && isEvilPriest ? ultimateEvilPriestForm(baseFighter) : chochoPreview && isChocho ? chochoButterflyForm(baseFighter) : mitsukiPreview && isMitsuki ? mitsukiSageForm(baseFighter) : chojiPreview && isChoji ? chojiButterflyForm(baseFighter) : yamatoPreview && isYamato ? yamatoHumanBeastForm(baseFighter) : kaidoPreview && isKaido ? kaidoSeiryuForm(baseFighter) : lawPreview && isLaw ? lawAwakenedForm(baseFighter) : eterPreview && isEter ? eternatusGigantamaxForm(baseFighter) : machampPreview && isMachamp ? machampGigantamaxForm(baseFighter) : butterfreePreview && isButterfree ? butterfreeGigantamaxForm(baseFighter) : charizardPreview && isCharizard ? charizardGigantamaxForm(baseFighter) : blastoisePreview && isBlastoise ? blastoiseGigantamaxForm(baseFighter) : venusaurPreview && isVenusaur ? venusaurGigantamaxForm(baseFighter) : kinglerPreview && isKingler ? kinglerGigantamaxForm(baseFighter) : pikachuPreview && isPikachu ? pikachuGigantamaxForm(baseFighter) : meowthPreview && isMeowth ? meowthGigantamaxForm(baseFighter) : gengarPreview && isGengar ? gengarGigantamaxForm(baseFighter) : laprasPreview && isLapras ? laprasGigantamaxForm(baseFighter) : eeveePreview && isEevee ? eeveeGigantamaxForm(baseFighter) : snorlaxPreview && isSnorlax ? snorlaxGigantamaxForm(baseFighter) : garbodorPreview && isGarbodor ? garbodorGigantamaxForm(baseFighter) : melmetalPreview && isMelmetal ? melmetalGigantamaxForm(baseFighter) : rillaboomPreview && isRillaboom ? rillaboomGigantamaxForm(baseFighter) : cinderacePreview && isCinderace ? cinderaceGigantamaxForm(baseFighter) : inteleonPreview && isInteleon ? inteleonGigantamaxForm(baseFighter) : corviknightPreview && isCorviknight ? corviknightGigantamaxForm(baseFighter) : orbeetlePreview && isOrbeetle ? orbeetleGigantamaxForm(baseFighter) : drednawPreview && isDrednaw ? drednawGigantamaxForm(baseFighter) : coalossalPreview && isCoalossal ? coalossalGigantamaxForm(baseFighter) : flapplePreview && isFlapple ? flappleGigantamaxForm(baseFighter) : appletunPreview && isAppletun ? appletunGigantamaxForm(baseFighter) : sandacondaPreview && isSandaconda ? sandacondaGigantamaxForm(baseFighter) : toxtricityPreview && isToxtricity ? toxtricityGigantamaxForm(baseFighter) : centiskorchPreview && isCentiskorch ? centiskorchGigantamaxForm(baseFighter) : hatterenePreview && isHatterene ? hattereneGigantamaxForm(baseFighter) : grimmsnarlPreview && isGrimmsnarl ? grimmsnarlGigantamaxForm(baseFighter) : alcremiePreview && isAlcremie ? alcremieGigantamaxForm(baseFighter) : copperajahPreview && isCopperajah ? copperajahGigantamaxForm(baseFighter) : urshifuRapidPreview && isUrshifuRapid ? urshifuRapidGigantamaxForm(baseFighter) : urshifuSinglePreview && isUrshifuSingle ? urshifuSingleGigantamaxForm(baseFighter) : leePreview && isLee ? leeKyomonForm(baseFighter) : gaiPreview && isGai ? gaiShimonForm(baseFighter) : obitoPreview && isObito ? obitoJuubiForm(baseFighter) : sasukePreview && isSasuke ? sasukeCurse2Form(baseFighter) : gogetaPreview && isGogeta ? gogetaBlueForm(baseFighter) : matsuriPreview && isMatsuri ? matsuriFemaleForm(baseFighter) : awakenPreview && isHancock ? hancockAwakenedForm(baseFighter) : fusedActive && activeFusionForm ? activeFusionForm : baseFighter);
  if ((fighter.appearance as Appearance).species === "serena-awakened" && fighter.name !== "セーニャ") fighter = { ...fighter, name: "セーニャ" }; // nda-senya-v1 覚醒も名前はセーニャのまま
  const formSigRef = useRef("");
  useEffect(() => {
    if (!onFormChange) return;
    const sig = [fighter.name, fighter.hp, fighter.atk, fighter.spd, fighter.skill1Name, fighter.skill2Name, fighter.abilityName ?? ""].join("|");
    if (sig === formSigRef.current) return;
    formSigRef.current = sig;
    onFormChange(fighter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fighter]);
  const rc = RARITY_COLOR[fighter.rarity] ?? "#8d99b8";
  const ec = ELEMENT_COLORS[fighter.elementId] ?? "#38bdf8";
  // ノーマル/レア cards always wear their element color as the background;
  // レア cards always sparkle. Higher rarities keep their AI-designed scene.
  const scene: CardScene =
    fighter.rarity === "normal" || fighter.rarity === "rare"
      ? {
          bgTop: shade(ec, 22),
          bgBottom: shade(ec, -58),
          pattern: fighter.scene.pattern,
          effect: fighter.rarity === "rare" ? "sparkles" : fighter.scene.effect,
          effectColor: ec,
        }
      : fighter.scene;
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  // Tactile press: while a finger or mouse holds the card it
  // settles a breath deeper and its shadow tightens, the way
  // a real card presses into the palm.
  const [pressed, setPressed] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [abilityOpen, setAbilityOpen] = useState(false);
  // Which skill's detail panel is open on the card face (1 or 2).
  // Tapping a skill banner opens it: the banner truncates long
  // names, but the panel always shows the full name and text.
  const [skillDetail, setSkillDetail] = useState<1 | 2 | 3 | null>(null);
  // The middle band (stats down the left, the vertical name on
  // the right) is whatever height the header and the bottom
  // block leave behind, and that leftover shrinks fast when the
  // card itself is rendered small (collection detail, summon
  // reveal). Fixed font budgets assumed a big card, so on small
  // cards the name's last characters and the whole すばやさ
  // badge fell off the band's bottom edge and were clipped by
  // its overflow. Measure the band's real height and budget
  // every size in it from that measurement instead.
  const bandRef = useRef<HTMLDivElement>(null);
  const [bandH, setBandH] = useState(0);
  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const h = entries[0]?.contentRect.height ?? 0;
      setBandH((prev) => (Math.abs(prev - h) > 0.5 ? h : prev));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // Vertical room the name / epithet columns may use: the band
  // minus the name plate's own vertical padding, with a small
  // safety margin for letter spacing. Before the first
  // measurement lands, fall back to the old fixed budgets.
  const nameBudget =
    bandH > 0 ? Math.max(18, (bandH - (compact ? 10 : 16)) * 0.94) : compact ? 104 : 196;

  // The two stat badges at full size need ~74px of band (46px
  // on compact cards); below that they scale down smoothly so
  // both badges always fit whole inside the band.
  const statScale =
    bandH > 0
      ? Math.min(1, Math.max(0.42, (bandH - (compact ? 2 : 4)) / (compact ? 68 : 110)))
      : 1;
  // The budget above is only an estimate — the dot font's real
  // glyph advance, the webview's exact band height and the
  // plate's padding all conspire to leave long names a few
  // pixels too tall, and the plate then silently clips the
  // last characters (the ユーベル bug: only ユー ever showed).
  // So after every render the two vertical columns are
  // MEASURED against the plate's real inner height and their
  // font is scaled down by exactly the overflow ratio. Text
  // height scales linearly with font size, so one correction
  // lands the whole column inside the plate; the epsilon guard
  // keeps the loop from oscillating.
  const plateRef = useRef<HTMLDivElement>(null);
  const nameSpanRef = useRef<HTMLSpanElement>(null);
  const epithetSpanRef = useRef<HTMLSpanElement>(null);
  const [nameFit, setNameFit] = useState(1);
  const [epithetFit, setEpithetFit] = useState(1);
  // The name is the card's title and always stands clearly
  // larger than the epithet (player fix 2026-12-10: the
  // epithet often read bigger than the name). The epithet
  // caps at roughly half the name's size.
  const nameFontSize =
    (compact
      ? Math.min(14, Math.floor(nameBudget / Math.max(1, fighter.name.length)))
      : Math.min(27, Math.floor(nameBudget / Math.max(1, fighter.name.length)))) * nameFit;
  const epithetFontSize =
    Math.min(11, nameFontSize * 0.5, Math.floor(nameBudget / Math.max(1, fighter.epithet.length))) *
    epithetFit;
  useEffect(() => {
    setNameFit(1);
    setEpithetFit(1);
  }, [fighter.name, fighter.epithet, compact]);
  useLayoutEffect(() => {
    if (bare) return; // nda-sp-battle-perf-v4: バトル面は名前帯がなく計測不要（強制レイアウト回避）
    const plate = plateRef.current;
    if (!plate) return;
    const avail = plate.clientHeight - (compact ? 10 : 16);
    if (avail <= 0) return;
    const adjust = (
      span: HTMLSpanElement | null,
      cur: number,
      set: (v: number) => void,
    ) => {
      if (!span) return;
      const h = span.scrollHeight;
      if (h <= 0) return;
      const next = Math.min(1, Math.max(0.3, cur * (avail / h)));
      if (Math.abs(next - cur) > 0.02) set(next);
    };
    adjust(nameSpanRef.current, nameFit, setNameFit);
    adjust(epithetSpanRef.current, epithetFit, setEpithetFit);
  });
  // The name wears a calm rarity gradient flowing down the
  // whole column (player fix 2026-12-09: the first pop
  // edition's saturated rainbow read as garish, so the
  // colours are muted — a soft pastel sheen for SP, the
  // LR pastel prism, gold for the high rarities, and a
  // white-to-element tint for the rest). High rarities get
  // a slow shine sweep (gold-shimmer), nothing more.
  const nameGradient =
    fighter.rarity === "lr"
        ? "linear-gradient(180deg,#c9a6ff 0%,#9a5cf0 24%,#7cc7ff 46%,#f4f6fb 62%,#ffd7ec 82%,#c9a6ff 100%)"
        : fighter.rarity === "sr" || fighter.rarity === "ultra" || fighter.rarity === "legend"
          ? GOLD_NAME_GRADIENT
          : `linear-gradient(180deg,#ffffff 0%,#ffffff 32%,${shade(ec, 45)} 76%,${ec} 100%)`;
  const code = bare ? "" : encodeCardCode(fighter); // nda-sp-battle-perf-v4: バトル面にQRはないので毎回生成しない
  // Full-bleed generated art (see FULL_CARD_ART in sprite.tsx):
  // every fixed character wears a complete scene picture — the
  // character in a place that fits them, opaque edge to edge —
  // and a non-fixed card wears the illustration generated and
  // stored for its name (fighter.artUrl) once it exists. Battle
  // states with their own scene picture (Super Saiyan / Kaioken
  // Goku, sharp-eyed Ayanokoji, bloomed Hanakappa) swap it in;
  // Mimikyu's broken disguise keeps the layered pixel sprite so
  // its head can still flop backwards.
  const species = (fighter.appearance as Appearance).species ?? "";
  // nda-generic-transform-v1: 覚醒カードの絵は変身先名で生成・保存
  // された別イラストを引く。詳細表示では変身前でも先に作っておき、
  // プレビュー・バトルで待たせない。生成完了まで仮絵は出さない。
  useEffect(() => {
    if (still) return;
    if (species === "generic-awakened") {
      let live = true;
      void loadStoredArt(transformArtKey(fighter.name)).then((stored) => { if (live && stored) setTransformArtUrl(stored); }); // nda-awaken-consistency-v1
      void ensureTransformArt(fighter as never).then((url) => { if (live) setTransformArtUrl(url); }).catch(() => {});
      return () => { live = false; };
    }
    if (!compact && isGenericTransform) {
      void ensureTransformArt(genericTransformForm(baseFighter) as never).catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [species, fighter.name, isGenericTransform, compact, still]);
  const variantArt =
    superSaiyan && species === "goku"
      ? FULL_CARD_ART["goku-ssj"]
      : kaioken && species === "goku"
        ? FULL_CARD_ART["goku-kaioken"]
        : talentReleased && species === "ayanokoji"
          ? FULL_CARD_ART["ayanokoji-sharp"]
          : bloomed && species === "hanakappa"
            ? FULL_CARD_ART["hanakappa-bloom"]
            : undefined;
  // nda-paint-v1: ペイント適用絵は元の絵より優先。ただし
  // 変身姿の専用絵 (variantArt/ばれたすがた/覚醒) はその姿の
  // 絵を出すためペイントより優先する。
  const paintArt = usePaintArt(fighter);
  const fullArt =
    disguiseBroken && species === "mimikyu"
      ? FULL_CARD_ART["mimikyu-busted"] // nda-all-20261219e ばれたすがた絵
      : (variantArt ??
        // A species with built-in full-card art always wears
        // the CURRENT bundled picture: a fighter's artUrl for
        // such a species can only be the "builtin-art/" blob
        // mirrored from an older copy of the same file, and
        // letting it win froze replaced illustrations forever
        // (マリア / ヴォルデモートのイラスト変わってない).
        // アイギス（オルギアモード） is covered by the same
        // rule — her form's own dedicated art always wins over
        // the base card's artUrl.
        (species === "generic-awakened" && transformArtUrl
          ? { src: transformArtUrl, objectPosition: "50% 50%" }
          : paintArt
            ? { src: paintArt, objectPosition: "50% 50%" }
            : FULL_CARD_ART[species] ??
          (fighter.artUrl
            ? { src: fighter.artUrl, objectPosition: "50% 50%" }
            : // No real illustration yet: the face waits in
              // its art-pending state. A procedural scene is
              // never painted in its place (player rule
              // 2026-12-15: 仮イラスト禁止).
              undefined)));
  // When a background-generated illustration lands on a card
  // that was waiting in its art-pending state, it materialises
  // with a brief flash instead of popping in flat.
  const wasArtPendingRef = useRef(false);
  // The illustration is output only once its load has fully
  // completed: until then the face shows just its scene, with
  // no placeholder of any kind painted over it.
  const [artLoadedSrc, setArtLoadedSrc] = useState<string | null>(null);
  // nda-card-art-preload-v1: 詳細・バトルの絵は最優先で先読みし、
  // 準備済みならフェードなしで即出す。
  const fullArtSrc = fullArt?.src;
  useEffect(() => {
    if (fullArtSrc) preloadCardArt(fullArtSrc, 0);
  }, [fullArtSrc]);
  useEffect(() => {
    if (artPending) {
      wasArtPendingRef.current = true;
      return;
    }
    if (wasArtPendingRef.current && fullArt) {
      wasArtPendingRef.current = false;
    }
  }, [artPending, fullArt]);
  // プレミアム化 (プレミアムスリーブ): the frame becomes a
  // flowing gold-rainbow foil whatever the rarity, with a
  // PREMIUM seal badge — the shop's 5000CP prize.
  const premium = usePremiumOn(fighter); // nda-premium-toggle-v1
  const effectSleeve = effectSleeveOf(fighter); // nda-effect-sleeve-v1
  // nda-card-level-v1: 詳細表示はLv適用後のステータス＋EXPバー。
  // バトル中（bare）は適用済みファイターが来るので二重にしない。
  useSyncExternalStore(subscribeCardLevel, cardLevelVersion, cardLevelVersion); // nda-card-level-unify-v1
  const viewLv = fighter.classId === "item" ? null : fighterLv(baseFighter as { id?: number; cardLv?: number; cardLvApplied?: boolean });
  const storedInfo = viewLv != null && (baseFighter as { id?: number }).id ? getCardLevel((baseFighter as { id?: number }).id!) : null;
  // EXPは表示Lvと保存Lvが一致する時だけ出す（敵・相手カードで
  // LvとEXP分母が食い違う表示をしない）。
  const viewInfo = storedInfo && storedInfo.lv === viewLv ? storedInfo : null;
  const viewNeed = viewLv != null ? expNeedForNext(viewLv) : null;
  const viewStats = viewLv != null && !(fighter as { cardLvApplied?: boolean }).cardLvApplied
    ? scaledStats(fighter, viewLv) : fighter;
  const frameBg = premium
    ? "linear-gradient(115deg,#8a5a00,#f4c92f,#fff3b0,#f06292,#9a5cf0,#38bdf8,#3ecf5a,#f4c92f,#fff3b0,#8a5a00)"
    : fighter.rarity === "lr"
      ? "linear-gradient(115deg,#9a5cf0,#7cc7ff,#f4f6fb,#ffd7ec,#b18cff,#7cc7ff,#f4f6fb,#ffd7ec)"
      : fighter.rarity === "legend"
        ? // UR wears crimson （紅色）.
          "linear-gradient(115deg,#8f0020,#e60033,#ff5c7a,#b3001b,#8f0020,#e60033,#ff8fa3)"
        : fighter.rarity === "ultra"
          ? // SSR wears purple (player request 2026-12-19).
            "linear-gradient(115deg,#5b21b6,#9a5cf0,#c9a6ff,#7c3aed,#5b21b6,#9a5cf0,#c9a6ff)"
      : fighter.rarity === "sr"
        ? // SR wears gold (player request 2026-12-19).
          "linear-gradient(115deg,#8a5a00,#f4c92f,#fff3b0,#d97706,#8a5a00,#f4c92f,#fff3b0)"
        : fighter.rarity === "rare"
          ? "linear-gradient(115deg,#3fa7f5,#9adcff,#3fa7f5,#7ab8f5)"
          : "linear-gradient(115deg,#5a6890,#8d99b8,#5a6890,#8d99b8)";

  const tiltRef = useRef<HTMLDivElement>(null);
  function onTiltMove(e: ReactPointerEvent) {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    setTilt({ rx: (0.5 - py) * 22, ry: (px - 0.5) * 26, gx: px * 100, gy: py * 100, active: true });
  }
  function onTiltEnd() {
    setTilt((t) => ({ ...t, rx: 0, ry: 0, active: false }));
  }

  // Card flip: a long-press arms the flip, then a horizontal
  // swipe rotates the card around its Y axis — past 90° it
  // settles smoothly onto its back, and swiping back from the
  // back returns it to the front. flipDeg is 0 on the front and
  // ±180 on the back (the sign follows the swipe direction).
  const [flipDeg, setFlipDeg] = useState(0);
  const [flipDrag, setFlipDrag] = useState(false);
  const pressRef = useRef<{ x: number; y: number; armed: boolean; timer: number | null; startDeg: number }>({
    x: 0, y: 0, armed: false, timer: null, startDeg: 0,
  });
  const suppressClickRef = useRef(0);
  // While the card is mid-flip the light sweeps across the face
  // with the rotation, like a real foil card turning in the hand.
  const flipping = flipDrag || (flipDeg !== 0 && Math.abs(flipDeg) !== 180);
  const glareGx = flipping ? 50 + 50 * Math.sin((flipDeg * Math.PI) / 180) : tilt.gx;
  const glareOn = tilt.active || flipping;

  function onCardPointerDown(e: ReactPointerEvent) {
    const p = pressRef.current;
    setPressed(true);
    p.x = e.clientX;
    p.y = e.clientY;
    p.armed = false;
    p.startDeg = flipDeg;
    if (p.timer) window.clearTimeout(p.timer);
    p.timer = null;
    // A press that starts on a button (わざ pills, chips…)
    // never arms the flip.
    if ((e.target as HTMLElement).closest("button")) return;
    p.timer = window.setTimeout(() => {
      p.armed = true;
      setFlipDrag(true);
    }, 380);
  }
  function onCardPointerMove(e: ReactPointerEvent) {
    const p = pressRef.current;
    if (p.armed) {
      const dx = e.clientX - p.x;
      setFlipDeg(Math.min(180, Math.max(-180, p.startDeg + dx * 0.6)));
      return;
    }
    // Drifting before the hold fires cancels the arming and
    // falls back to the usual tilt.
    if (p.timer && (Math.abs(e.clientX - p.x) > 10 || Math.abs(e.clientY - p.y) > 10)) {
      window.clearTimeout(p.timer);
      p.timer = null;
    }
    onTiltMove(e);
  }
  function onCardPointerEnd() {
    const p = pressRef.current;
    setPressed(false);
    if (p.timer) {
      window.clearTimeout(p.timer);
      p.timer = null;
    }
    if (p.armed) {
      p.armed = false;
      setFlipDrag(false);
      suppressClickRef.current = Date.now();
      setFlipDeg((d) => (Math.abs(d) > 90 ? (d >= 0 ? 180 : -180) : 0));
    }
    onTiltEnd();
  }

  const frame = (
    <div
      className={`card-frame-live relative rounded-[18px]${compact ? " card-frame--compact" : ""}${premium ? " card-frame--premium" : ""}`}
      // Card text is never selectable: long-pressing or dragging
      // over the card must not select text or raise the copy /
      // callout menu.
      onContextMenu={(e) => e.preventDefault()}
      style={{
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        padding: compact ? 4 : 7,
        background: frameBg,
        backgroundSize: "220% 220%",
        // The marquee bulbs marching around the frame band
        // glow in the rarity colour (theme.css reads this).
        ["--frame-rc" as string]: rc,
        ...(premium ? { ["--premium-sleeve" as string]: `url(${premiumSleeveArt})` } : null),
        // Card-stock presence: two hard offset steps under the
        // soft shadows read as the slab's edge (the layered
        // stock a real card is cut from), bevel highlights run
        // down the left and top rims with shade on the right
        // and bottom, and while the card is pressed the whole
        // shadow tightens toward the surface like a card laid
        // into the palm.
        boxShadow: pressed
          ? `1px 1.5px 0 -0.5px rgba(12,12,20,0.55), 2px 3px 0 -0.5px rgba(12,12,20,0.30), 0 7px 16px rgba(0,0,0,0.66), 0 3px 12px ${rc}55, 0 0 12px ${rc}33, 0 0 0 1px rgba(255,255,255,0.30), inset 1px 0 0 rgba(255,255,255,0.28), inset -1px 0 0 rgba(0,0,0,0.32), inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -2px 0 rgba(0,0,0,0.38)`
          : `1.5px 2px 0 -0.5px rgba(12,12,20,0.55), 3px 4.5px 0 -0.5px rgba(12,12,20,0.30), 0 16px 38px rgba(0,0,0,0.6), 0 6px 26px ${rc}66, 0 0 18px ${rc}44, 0 0 0 1px rgba(255,255,255,0.30), 0 2px 8px rgba(0,0,0,0.6), inset 1px 0 0 rgba(255,255,255,0.28), inset -1px 0 0 rgba(0,0,0,0.32), inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -2px 0 rgba(0,0,0,0.38)`,
        transition: "box-shadow 0.18s ease-out",
      }}
    >
      {/* 覚醒オーラ (ボア・ハンコック(覚醒)): a rainbow
          high-dot flame aura wavering upward around the
          outer frame while she is awakened — in battle
          after the real awakening, and in the preview
          while the 覚醒 preview is on (the shown fighter's
          species is hancock-awakened in both). */}
      {(fighter.appearance as Appearance).species === "hancock-awakened" && (
        <div
          aria-hidden="true"
          className="awaken-aura pointer-events-none absolute"
          style={{ inset: compact ? -6 : -9, zIndex: 0 }}
        />
      )}
      {/* corner rivets: four dot studs pinned over the frame
          band's corners, twinkling in the rarity colour */}
      {/* Marquee bulbs: dot lamps chasing around all four
          edges of the frame band, carnival-style, so the
          border itself feels alive (pure CSS, theme.css). */}
      <div
        aria-hidden="true"
        className={`card-frame-marquee pointer-events-none absolute inset-0 rounded-[18px]${compact ? " card-frame-marquee--compact" : ""}`}
        style={{ zIndex: 4 }}
      />
      {effectSleeve && <EffectSleeveOverlay kind={effectSleeve} small={compact} />}
      {premium && (
        <span
          aria-label="プレミアムカード"
          className="font-dot pointer-events-none absolute flex items-center justify-center rounded-full font-black"
          style={{
            zIndex: 6,
            top: compact ? 2 : 5,
            left: compact ? 2 : 5,
            width: compact ? 20 : 30,
            height: compact ? 20 : 30,
            fontSize: compact ? 10 : 15,
            color: "#5a3a00",
            background: "radial-gradient(circle at 35% 30%, #fffbe0 0%, #ffe9a8 38%, #f4c92f 68%, #b8860b 100%)",
            border: "1.5px solid rgba(90,58,0,0.85)",
            boxShadow: "0 0 10px rgba(244,201,47,0.9), inset 0 1px 2px rgba(255,255,255,0.9)",
            transform: "rotate(-12deg)",
            textShadow: "0 1px 0 rgba(255,255,255,0.7)",
          }}
        >
          P
        </span>
      )}
      {([0, 1, 2, 3] as const).map((i) => (
        <span
          key={i}
          aria-hidden="true"
          className="card-frame-gem pointer-events-none absolute"
          style={{
            zIndex: 5,
            width: compact ? 5 : 8,
            height: compact ? 5 : 8,
            top: i < 2 ? (compact ? 1 : 2) : undefined,
            bottom: i >= 2 ? (compact ? 1 : 2) : undefined,
            left: i % 2 === 0 ? (compact ? 1 : 2) : undefined,
            right: i % 2 === 1 ? (compact ? 1 : 2) : undefined,
            transform: "rotate(45deg)",
            borderRadius: 1.5,
            background: `radial-gradient(circle at 35% 30%, #ffffff 0%, ${rc} 58%, rgba(0,0,0,0.55) 100%)`,
            border: "1px solid rgba(0,0,0,0.5)",
            boxShadow: `0 0 6px ${rc}aa, inset 0 0 2px rgba(255,255,255,0.8)`,
            animationDelay: `${i * 0.35}s`,
          }}
        />
      ))}
      {/* Frame stock texture: guilloche cross-hatch, a diagonal
          coat sheen and paper grain laid over the rarity frame
          gradient. The inner face paints after this layer, so
          the texture shows on the frame band itself — the foil
          material stays visible around the illustration instead
          of hiding behind it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[18px]"
        style={{
          backgroundImage:
            "linear-gradient(155deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.08) 30%, transparent 52%, rgba(0,0,0,0.14) 82%, rgba(0,0,0,0.24) 100%), repeating-linear-gradient(45deg, rgba(255,255,255,0.20) 0 1px, transparent 1px 5px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.16) 0 1px, transparent 1px 5px)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.75), inset 0 -2px 3px rgba(0,0,0,0.45), inset 1px 0 2px rgba(255,255,255,0.35), inset -1px 0 2px rgba(0,0,0,0.35)",
        }}
      />
      <div
        className="relative w-full overflow-hidden rounded-[14px]"
        style={{
          aspectRatio: "5 / 7",
          background: "#0a0f24",
          boxShadow:
            "inset 0 0 0 2.5px rgba(255,243,176,0.85), inset 0 0 0 4.5px rgba(0,0,0,0.45), inset 0 0 0 6px rgba(255,243,176,0.45), inset 0 0 0 8px rgba(0,0,0,0.32), inset 0 0 46px rgba(0,0,0,0.55)",
        }}
      >
        {/* AI-designed background: its own gradient, pattern and glow,
            with a faint holo prism wash over it, deepened by a top
            light and an edge vignette for a premium printed feel */}
        {/* nda-sp-battle-perf-v4: 不透明な全面絵があるときは
            下の場面グラデーション/模様/効果レイヤーは見えない
            ので描かない（バトル6枚分の常時ペイント削減）。
            絵がないカードだけ従来どおり場面を出す。 */}
        {!fullArt && (<>
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 42%, transparent 50%, rgba(0,0,0,0.48) 100%),
              linear-gradient(180deg, rgba(255,255,255,0.17) 0%, transparent 30%),
              radial-gradient(circle at 50% 38%, ${scene.effectColor}59 0%, transparent 65%),
              linear-gradient(170deg, ${scene.bgTop} 0%, ${scene.bgBottom} 100%)`,
          }}
        />
        <PatternLayer scene={scene} />
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              "repeating-linear-gradient(115deg, rgba(244,83,42,0.13) 0 14px, rgba(244,201,47,0.10) 14px 28px, rgba(62,207,90,0.09) 28px 42px, rgba(47,157,244,0.12) 42px 56px, rgba(154,92,240,0.13) 56px 70px)",
          }}
        />
        {/* fine guilloche cross-hatch texture, like real foil stock */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: 0.05,
            backgroundImage:
              "repeating-linear-gradient(45deg, #fff 0 1px, transparent 1px 5px), repeating-linear-gradient(-45deg, #fff 0 1px, transparent 1px 5px)",
          }}
        />
        {/* AI-designed drifting effect */}
        <EffectLayer scene={scene} compact={compact} />
        </>)}

        {/* left spine */}
        {!bare && (
        <div
          className="nda-card-spine absolute inset-y-0 left-0 flex items-center justify-center"
          style={{
            zIndex: 2,
            width: compact ? 15 : 21,
            background: "linear-gradient(180deg,#131c3d,#05070f)",
            borderRight: "1px solid rgba(232,195,58,0.5)",
          }}
        >
          <span
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              fontSize: compact ? 8 : 11,
              letterSpacing: "0.32em",
              color: "#e8c33a",
              whiteSpace: "nowrap",
            }}
          >
            NAME DOT ARENA
          </span>
        </div>
        )}

        {/* Full-bleed art: the generated scene picture covers the
            entire card face (object-fit: cover keeps the aspect
            ratio and crops any overflow), and the stats, names and
            skill banners paint over it. The picture is a complete
            opaque scene — the character in a place that fits them —
            so nothing transparent ever shows through. */}
        {fullArt ? (
          <>
            <img
              src={resolvedCardArtSrc(fullArt.src)}
              alt=""
              aria-hidden="true"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              ref={(el) => {
                if (el && el.complete && el.naturalWidth > 0) {
                  markCardArtReady(fullArt.src, el.currentSrc || fullArt.src);
                  setArtLoadedSrc(fullArt.src);
                }
              }}
              onLoad={(e) => {
                markCardArtReady(fullArt.src, e.currentTarget.currentSrc || fullArt.src);
                setArtLoadedSrc(fullArt.src);
              }}
              className={`absolute inset-0 h-full w-full${(fighter.appearance as any)?.exForm ? " nda-ex-art-v1" : ""}`}
              style={{
                objectFit: "cover",
                objectPosition: fullArt.objectPosition,
                transform: fullArt.src.includes("/generated-art/")
                  ? "scale(1.09) translateY(-2%)"
                  : undefined,
                imageRendering: fullArt.src.startsWith("data:image/png") ? "pixelated" : undefined, // nda-paint-v1
                zIndex: 1,
                // still (PNG capture): always fully opaque with
                // no fade — the rasteriser must never catch the
                // art mid-fade and save a blank illustration.
                opacity: still || artLoadedSrc === fullArt.src || isCardArtReady(fullArt.src) ? 1 : 0,
                transition: still || isCardArtReady(fullArt.src) ? "none" : "opacity 0.15s ease",
              }}
            />
            {/* gentle top/bottom shading so the HP, stats and skill
                banners stay readable over the photograph — bare
                (battle) cards show the picture clean, with nothing
                painted over it at all */}
            {!bare && (
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                zIndex: 1,
                background:
                  "linear-gradient(180deg, rgba(4,6,16,0.18) 0%, transparent 22%, transparent 66%, rgba(4,6,16,0.32) 100%)",
              }}
            />
            )}
            {(fighter.appearance as any)?.exForm && (
              <div aria-hidden="true" className="nda-ex-art-overlay-v1 pointer-events-none absolute inset-0" style={{ zIndex: 1 }} />
            )}
          </>
        ) : (
          <>
            {/* No image art yet: the face shows only its scene
                and a horizontal status label — no ring, no
                placeholder of any kind. The procedural
                placeholder sprite (仮イラスト) is never drawn
                as a card's illustration anywhere, and no
                dashed-circle stand-in is shown either: a card
                without a real picture waits in this state until
                its generated or built-in illustration is ready
                and fully loaded (player rule: placeholder art
                is abolished outright, completely). */}
            <div
              className="pointer-events-none absolute -translate-x-1/2 rounded-full"
              style={{
                left: "50%",
                bottom: compact ? "4%" : "5%",
                width: "74%",
                height: "21%",
                background: `radial-gradient(ellipse, ${scene.effectColor}70 0%, transparent 70%)`,
                filter: "blur(5px)",
              }}
            />
            <div
              className="absolute flex flex-col items-center justify-center"
              style={{
                top: "1.5%",
                bottom: "1.5%",
                left: bare ? 0 : compact ? 15 : 21,
                right: 0,
                zIndex: 1,
                gap: 14,
              }}
            >
              {!compact && (
                <p
                  className="font-dot"
                  style={{
                    writingMode: "vertical-rl",
                    whiteSpace: "nowrap",
                    fontSize: 14,
                    letterSpacing: "0.14em",
                    color: "#dbeafe",
                    textShadow: "0 1px 0 #000, 0 0 8px rgba(0,0,0,0.8)",
                  }}
                >
                  {artPendingFailed ? "イラスト生成に失敗しました" : artPending ? "イラスト生成中…" : "イラスト準備中"}
                </p>
              )}
            </div>
          </>
        )}

        {/* Face layout: one column flow — a header band (HP left,
            QR right), a flexible middle band (stats down the left,
            the vertical name on the right) and the bottom block
            (element / serial / ability row, skill banners, rarity
            tag). The bands stack in flow instead of being
            absolutely positioned over one another, so no two
            elements can ever overlap: the name always starts
            below the QR code, and however tall the bottom block
            grows (dual elements, an ability, a serial line, long
            skill text) it only ever shrinks the middle band. */}
        {!bare && (
        <div
          className="nda-card-face absolute inset-0 flex flex-col"
          style={{
            zIndex: 2,
            padding: compact ? "5px 5px 5px 20px" : "7px 7px 7px 27px",
          }}
        >
          {/* header band: HP on the left, QR code on the right */}
          <div className="flex items-start justify-between" style={{ gap: 8 }}>
            <div
              style={{
                flexShrink: 0,
                padding: compact ? "1px 6px 2px" : "1px 6px 2px",
                borderRadius: 10,
                background: "linear-gradient(180deg, rgba(0,0,0,0.30), rgba(0,0,0,0.08))",
                border: "1px solid rgba(255,255,255,0.16)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 2px 6px rgba(0,0,0,0.35)",
              }}
            >
              <span
                className="font-dot italic"
                style={{
                  fontSize: compact ? "clamp(10px, 10cqw, 12px)" : "clamp(10px, 4.1cqw, 14px)",
                  color: "#ffe95e",
                  textShadow: "0 2px 0 #000, 0 0 8px rgba(255,170,0,0.55)",
                }}
              >
                HP
              </span>
              <span
                className="font-dot hp-gold-anim nda-card-hp-num leading-none"
                style={{
                  ...HP_GOLD_TEXT,
                  fontSize: compact ? "clamp(17px, 20cqw, 24px)" : "clamp(20px, 10.6cqw, 36px)", // nda-card-fit-v1
                  marginLeft: 4,
                }}
              >
                {viewStats.hp}
              </span>
            </div>
            {/* QR exchange code: another player scans this to
                summon this very card; tap to enlarge on the
                full card */}
            <div style={{ flexShrink: 0 }}>
              {compact ? (
                <div
                  className="rounded-[4px] bg-white"
                  style={{ padding: 2, lineHeight: 0 }}
                  aria-hidden="true"
                >
                  <QRCode value={code} size={18} />
                </div>
              ) : (
                <button
                  type="button"
                  aria-label={`${fighter.name}のQRコードを大きく表示`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setQrOpen(true);
                  }}
                  className="nda-card-qr rounded-[6px] bg-white"
                  style={{ padding: 2, lineHeight: 0, minHeight: 0, cursor: "pointer" }}
                >
                  <QRCode value={code} size={36} />
                </button>
              )}
            </div>
          </div>

          {/* middle band: stats down the left, vertical name on
              the right, both confined to this band */}
          <div
            ref={bandRef}
            className="relative min-h-0 flex-1"
            style={{ marginTop: compact ? 3 : 4 }}
          >
            <div
              className="absolute flex flex-col"
              style={{
                left: 0,
                top: compact ? 2 : 4,
                gap: Math.max(3, (compact ? 4 : 10) * statScale),
                maxHeight: "100%",
                overflow: "visible",
              }}
            >
              <StatBadge
                label={compact ? "A" : "こうげき"}
                value={effAtk ?? viewStats.atk}
                baseValue={effAtk != null ? fighter.atk : undefined}
                color="#e23a3a"
                stage={atkStage}
                compact={compact}
                scale={statScale}
                icon={
                  <img src={statAtkIcon} alt="" aria-hidden="true" draggable={false} style={{ width: Math.round((compact ? 16 : 19) * statScale), height: Math.round((compact ? 16 : 19) * statScale), imageRendering: "pixelated", pointerEvents: "none" }} />
                }
              />
              <StatBadge
                label={compact ? "B" : "ぼうぎょ"}
                value={effDef ?? defenseOf({ ...fighter, cardLv: viewLv ?? 1 })}
                baseValue={effDef != null ? defenseOf(fighter) : undefined}
                color="#2f7bff"
                stage={defStage}
                compact={compact}
                scale={statScale}
                icon={
                  <img src={statDefIcon} alt="" aria-hidden="true" draggable={false} style={{ width: Math.round((compact ? 16 : 19) * statScale), height: Math.round((compact ? 16 : 19) * statScale), imageRendering: "pixelated", pointerEvents: "none" }} />
                }
              />
              <StatBadge
                label={compact ? "S" : "すばやさ"}
                value={effSpd ?? viewStats.spd}
                baseValue={effSpd != null ? fighter.spd : undefined}
                color="#a8d81f"
                stage={spdStage}
                compact={compact}
                scale={statScale}
                icon={
                  <img src={statSpdIcon} alt="" aria-hidden="true" draggable={false} style={{ width: Math.round((compact ? 16 : 19) * statScale), height: Math.round((compact ? 16 : 19) * statScale), imageRendering: "pixelated", pointerEvents: "none" }} />
                }
              />
              {((fighter as { atkBoost?: number }).atkBoost ?? 0) > 0 && (
                <span aria-label={`パワーベリー×${(fighter as { atkBoost?: number }).atkBoost}`}
                  className="font-dot inline-flex items-center gap-0.5 self-start rounded-full font-black text-white"
                  style={{ padding: compact ? "1px 5px 1px 1px" : "1.5px 7px 1.5px 1.5px", fontSize: compact ? 9.5 : 11.5, lineHeight: 1.15,
                    background: "linear-gradient(180deg,rgba(244,83,42,0.92),rgba(194,46,12,0.92))", border: "1.5px solid rgba(255,233,168,0.9)",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.45)", textShadow: "0 1px 0 rgba(90,26,0,0.8)" }}>
                  <img src={chikaraNoMiArt} alt="" aria-hidden="true" draggable={false}
                    style={{ width: compact ? 13 : 16, height: compact ? 13 : 16, borderRadius: "999px", objectFit: "cover", pointerEvents: "none" }} />
                  ×{(fighter as { atkBoost?: number }).atkBoost}
                </span>
              )}
              {((fighter as { defBoost?: number }).defBoost ?? 0) > 0 && (
                <span aria-label={`カチコチメロン×${(fighter as { defBoost?: number }).defBoost}`}
                  className="font-dot inline-flex items-center gap-0.5 self-start rounded-full font-black text-white"
                  style={{ padding: compact ? "1px 5px 1px 1px" : "1.5px 7px 1.5px 1.5px", fontSize: compact ? 9.5 : 11.5, lineHeight: 1.15,
                    background: "linear-gradient(180deg,rgba(22,163,74,0.92),rgba(22,101,52,0.92))", border: "1.5px solid rgba(220,252,231,0.9)",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.45)", textShadow: "0 1px 0 rgba(20,83,45,0.8)" }}>
                  <img src={kachikochiMelonArt} alt="" aria-hidden="true" draggable={false}
                    style={{ width: compact ? 13 : 16, height: compact ? 13 : 16, borderRadius: "999px", objectFit: "cover", pointerEvents: "none" }} />
                  ×{(fighter as { defBoost?: number }).defBoost}
                </span>
              )}
              {((fighter as { spdBoost?: number }).spdBoost ?? 0) > 0 && (
                <span aria-label={`スピードグレープ×${(fighter as { spdBoost?: number }).spdBoost}`}
                  className="font-dot inline-flex items-center gap-0.5 self-start rounded-full font-black text-white"
                  style={{ padding: compact ? "1px 5px 1px 1px" : "1.5px 7px 1.5px 1.5px", fontSize: compact ? 9.5 : 11.5, lineHeight: 1.15,
                    background: "linear-gradient(180deg,rgba(147,51,234,0.92),rgba(107,33,168,0.92))", border: "1.5px solid rgba(243,232,255,0.9)",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.45)", textShadow: "0 1px 0 rgba(88,28,135,0.8)" }}>
                  <img src={speedGrapeArt} alt="" aria-hidden="true" draggable={false}
                    style={{ width: compact ? 13 : 16, height: compact ? 13 : 16, borderRadius: "999px", objectFit: "cover", pointerEvents: "none" }} />
                  ×{(fighter as { spdBoost?: number }).spdBoost}
                </span>
              )}
              <span aria-label={`強化合計 ${(((fighter as { atkBoost?: number }).atkBoost ?? 0) + ((fighter as { defBoost?: number }).defBoost ?? 0) + ((fighter as { spdBoost?: number }).spdBoost ?? 0))}/10`}
                className="font-dot inline-flex items-center self-start rounded-full font-black"
                style={{ padding: compact ? "1px 6px" : "1.5px 8px", fontSize: compact ? 9.5 : 11.5, lineHeight: 1.15,
                  color: "#ffe9a8", background: "rgba(10,14,34,0.72)", border: "1.5px solid rgba(244,201,47,0.75)",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.4)", textShadow: "0 1px 0 #000" }}>
                {(((fighter as { atkBoost?: number }).atkBoost ?? 0) + ((fighter as { defBoost?: number }).defBoost ?? 0) + ((fighter as { spdBoost?: number }).spdBoost ?? 0))}/10
              </span>
              {viewLv != null && (
                <span aria-label={viewInfo == null ? `Lv${viewLv}` : viewNeed == null ? `Lv${viewLv} カンスト` : `Lv${viewLv} EXP ${viewInfo.exp}/${viewNeed} 次のLvまであと${viewNeed - viewInfo.exp}`}
                  className="font-dot inline-flex flex-col items-stretch self-start rounded-[10px] font-black"
                  style={{ padding: compact ? "2px 6px 3px" : "3px 8px 4px", fontSize: compact ? "clamp(9px, 8.3cqw, 10px)" : "clamp(10px, 3.8cqw, 13px)", lineHeight: 1.15,
                    color: "#ffe95e", background: "rgba(10,14,34,0.78)", border: "1.5px solid rgba(255,217,74,0.85)",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.45)", textShadow: "0 1px 0 #000", minWidth: compact ? "clamp(44px, 43cqw, 52px)" : "clamp(56px, 21cqw, 72px)" }}>
                  <span>Lv{viewLv}{viewNeed == null ? " MAX" : ""}</span>
                  {viewInfo != null && (<>
                  <span className="mt-[3px] block h-[5px] overflow-hidden rounded-full" style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,233,168,0.45)" }}>
                    <span className="block h-full rounded-full" style={{ width: `${viewNeed == null ? 100 : Math.min(100, (viewInfo.exp / viewNeed) * 100)}%`, background: "linear-gradient(90deg,#38bdf8,#7df3ff)" }} />
                  </span>
                  {!compact && <span style={{ fontSize: "clamp(8px, 2.8cqw, 9.5px)", color: "#bfe9ff" }}>{viewNeed == null ? "EXP MAX" : `EXP ${viewInfo.exp}/${viewNeed}`}</span>}
                  </>)}
                </span>
              )}
            </div>
            <div
              ref={plateRef}
              className="absolute flex"
              style={{
                right: 0,
                top: 0,
                bottom: 0,
                // nda-card-name-wide-v1: 名前の文字が左に
                // 見切れる対策。表示範囲を広げ、縁取り
                // フィルタ分も切らない。
                overflow: "visible",
                alignItems: "flex-start",
                gap: compact ? 3 : 5,
                // Name plate: a dot-textured banner down the
                // right edge with a solid gold spine, so the
                // vertical name and epithet always read as one
                // proud title strip standing on the plate —
                // never scattered bare across the character's
                // face or the scenery.
                padding: compact ? "4px 4px 4px 8px" : "6px 5px 6px 10px", // nda-card-nameplate-small-v1 名前枠をカードに合わせて小さく
                borderRadius: 10,
                background:
                  "radial-gradient(rgba(244,201,47,0.10) 1.2px, transparent 1.6px) 0 0 / 8px 8px, linear-gradient(270deg, rgba(5,8,20,0.55) 0%, rgba(5,8,20,0.30) 72%, rgba(5,8,20,0) 100%)",
                borderLeft: "1.5px solid rgba(232,195,58,0.75)",
                boxShadow:
                  "inset 0 0 14px rgba(0,0,0,0.5), inset 1px 0 0 rgba(255,246,196,0.5), -4px 0 12px rgba(0,0,0,0.35)",
              }}
            >
              {/* Twinkling stars pin the banner's two ends. */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  top: compact ? 0 : 2,
                  left: `calc(50% - ${compact ? 3.5 : 5.5}px)`,
                  zIndex: 1,
                }}
              >
                <Sparkle size={compact ? 7 : 11} color="#ffd94d" />
              </span>
              {!compact && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute"
                  style={{
                    bottom: 2,
                    left: "calc(50% - 4.5px)",
                    zIndex: 1,
                  }}
                >
                  <Sparkle size={9} color="#ffd94d" />
                </span>
              )}
              {/* Compact (battle) cards omit the epithet column:
                  the name alone runs down the right edge, and the
                  epithet is one tap away in the detail view. */}
              {!compact && (
              <span
                ref={epithetSpanRef}
                className="font-pop"
                style={{
                  writingMode: "vertical-rl",
                  // One single column, always: without nowrap a
                  // long epithet wraps into a second column and
                  // the letters scatter across the art. The
                  // epithet stands nearly as tall as the name
                  // (player fix 2026-12-09: it was too small to
                  // read), in the same pop font.
                  whiteSpace: "nowrap",
                  padding: "0 3px", // nda-card-name-wide-v1
                  fontSize: epithetFontSize,
                  fontWeight: 700,
                  color: ec,
                  textShadow: "0 1px 0 #000, 0 0 5px rgba(0,0,0,0.8)",
                  letterSpacing: "0.06em",
                }}
              >
                <SkillRubyName name={fighter.epithet} />
                {/* The class name completes a short modifier-style
                    epithet (〜の, up to 3 characters). A complete
                    title (歩くブラックホール, 選ばれしもの etc.)
                    stands alone. */}
                {fighter.epithet.length <= 3 && /[ぁ-ん]$/.test(fighter.epithet)
                  ? (CLASS_NAMES[fighter.classId] ?? "")
                  : ""}
              </span>
              )}
              <span
                ref={nameSpanRef}
                className="font-dot nda-card-main-name"
                style={{
                  writingMode: "vertical-rl",
                  // One single column, always: without nowrap a
                  // long name wraps into extra columns and the
                  // letters scatter across the art (the
                  // ミッション・ドト・ネーア bug). The font size
                  // budgets the measured band height (nameBudget)
                  // so the whole name fits the column at whatever
                  // size the card is rendered — and the measured
                  // nameFit correction then shrinks it by the
                  // real overflow, so the last character can
                  // never be clipped again. The characters stand
                  // upright in one calm column (player fix
                  // 2026-12-09: per-character zigzag tiles read
                  // as messy); the excitement comes from the
                  // pop font, the size and the soft gradient.
                  whiteSpace: "nowrap",
                  padding: "0 2px", // nda-card-nameplate-small-v1
                  fontSize: nameFontSize,
                  lineHeight: 1.08,
                  letterSpacing: "0.03em",
                  background: nameGradient,
                  backgroundSize: "100% 230%",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  filter: NAME_OUTLINE_FILTER,
                }}
              >
                <SkillRubyName name={fighter.name} cardName />
              </span>
            </div>

          </div>

          {/* bottom block: a chunky dot-badge row for the element
              badges and the serial / certificate, then the ability
              on its own full-width dot ribbon, then the skill
              banners and the rarity tag. The ability used to share
              the badge row and got pushed off the card's right
              edge whenever the badges ran wide （コッコの逆襲
              clipped to コッコの逆…); on its own ribbon it owns
              the full width, and its font shrinks with length, so
              the whole name always fits. The certificate is the
              only flexible piece of the badge row and truncates
              first. */}
          <div>
          {!compact && (
          <>
          {(EX_POSSIBLE_SPECIES.has(species) || (fighter.appearance as any)?.exPossible) && !(fighter.appearance as any)?.exForm && (
            <div style={{ marginBottom: 3 }}><ExPossibleBadge /></div>
          )}
          <div
            className="flex items-center"
            style={{ gap: 4, marginBottom: 2, position: "relative" }}
          >
            {/* rarity emblem sits on top of the ability ribbon's
                right end (nda-rarity-ability-top-v1): anchored to
                this badge row's bottom-right so its base rests
                just above the ribbon, overlapping the art. */}
            <div
              className="nda-rarity-badge-wrap flex flex-col items-end" style={{ position: "absolute", right: 0, bottom: -1, zIndex: 3, pointerEvents: "none" }}
            >
              {(isExSpecies(species) || (fighter.appearance as any)?.exForm) && <div className="text-center leading-none" style={{ marginBottom: -2 }}><ExLabel size={24} /></div>}
              <RarityBadgeImg rarity={fighter.rarity} size={68} />{/* nda-rarity-big-v1 */}
              <span
                aria-hidden="true"
                style={{
                  fontSize: 11,
                  lineHeight: 1,
                  letterSpacing: "0.18em",
                  marginTop: 1,
                  color: "#f4c92f",
                  textShadow: "0 1px 0 #000, 0 0 5px rgba(244,201,47,0.65)",
                }}
              >
                {RARITY_STARS[fighter.rarity] ?? "★★★★★★"}
              </span>
            </div>
            <span
              className="nda-el-name nda-card-elchip px-1.5 py-0.5 font-bold"
              style={{
                flexShrink: 0,
                whiteSpace: "nowrap",
                fontSize: 9.5,
                borderRadius: 6,
                background: fighter.elementId=== "dark" ? "#101014" : `linear-gradient(180deg, rgba(255,255,255,0.42), transparent 48%), ${ec}` , // nda-darkness-nogloss-v1
                border: "2px solid #000000",
                boxShadow: "2px 2px 0 rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.45)",
                color: "#ffffff",
              }}
            >
              {ELEMENT_NAMES[fighter.elementId] ?? fighter.elementId}
            </span>
            {fighter.subElementId && ELEMENT_NAMES[fighter.subElementId] !== ELEMENT_NAMES[fighter.elementId] && (
              <span
                className="nda-el-name nda-card-elchip px-1.5 py-0.5 font-bold"
                style={{
                  flexShrink: 0,
                  whiteSpace: "nowrap",
                  fontSize: 9.5,
                  borderRadius: 6,
                  background: fighter.subElementId=== "dark" ? "#101014" : `linear-gradient(180deg, rgba(255,255,255,0.42), transparent 48%), ${ELEMENT_COLORS[fighter.subElementId] ?? "#5a6890"}` , // nda-darkness-nogloss-v1
                  border: "2px solid #000000",
                  boxShadow: "2px 2px 0 rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.45)",
                  color: "#ffffff",
                }}
              >
                {ELEMENT_NAMES[fighter.subElementId] ?? fighter.subElementId}
              </span>
            )}
            {typeof (fighter as { serial?: number }).serial === "number" && (
              <>
                <span
                  className="nda-card-elchip px-1.5 py-0.5 font-dot"
                  style={{
                    flexShrink: 0,
                    whiteSpace: "nowrap",
                    fontSize: 9.5,
                    borderRadius: 6,
                    background: "linear-gradient(180deg, #ffe97a, #e8c33a)",
                    border: "2px solid #0b0f22",
                    boxShadow: "2px 2px 0 rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.5)",
                    color: "#0a0f24",
                  }}
                >
                  No.{String((fighter as { serial?: number }).serial).padStart(4, "0")}
                </span>

              </>
            )}
          </div>
          {fighter.abilityName === "てーん" ? (
              // てーん hides its effect: tapping it opens the
              // designated YouTube video in the YouTube app
              // (openViaApp tries the app scheme first and falls
              // back to the web link — the user asked for the
              // app, not the browser).
              <button
                type="button"
                aria-label="アビリティ「てーん」：YouTubeアプリで開く"
                onClick={(e) => {
                  e.stopPropagation();
                  openViaApp(TAKADA_YOUTUBE_APP_URL, TAKADA_YOUTUBE_URL);
                }}
                style={{ ...ABILITY_RIBBON_STYLE, cursor: "pointer" }}
              >
                <AbilityRibbonFace name={fighter.abilityName} tail="▶" />
              </button>
            ) : fighter.abilityName ? (
              <button
                type="button"
                aria-expanded={abilityOpen}
                aria-label={`アビリティ「${fighter.abilityName}」の詳細を${abilityOpen ? "閉じる" : "見る"}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSkillDetail(null);
                  setAbilityOpen((o) => !o);
                }}
                style={{ ...ABILITY_RIBBON_STYLE, cursor: "pointer" }}
              >
                <AbilityRibbonFace name={fighter.abilityName} tail="詳細" />
              </button>
            ) : null}
          </>
          )}
          <div className="flex flex-col" style={{ gap: compact ? 3 : 4, position: "relative" }}>
            {compact && (
              <div
                className="nda-rarity-badge-wrap flex flex-col items-end" style={{ position: "absolute", right: 0, bottom: "calc(100% + 1px)", zIndex: 3, pointerEvents: "none" }}
              >
                <RarityBadgeImg rarity={fighter.rarity} size={54} />{/* nda-rarity-big-v1 */}
                <span
                  aria-hidden="true"
                  style={{
                    fontSize: 9.5,
                    lineHeight: 1,
                    letterSpacing: "0.18em",
                    color: "#f4c92f",
                    textShadow: "0 1px 0 #000, 0 0 5px rgba(244,201,47,0.65)",
                  }}
                >
                  {RARITY_STARS[fighter.rarity] ?? "★★★★★★"}
                </span>
              </div>
            )}
            <SkillBanner
              slot={1}
              name={fighter.skill1Name}
              power={fighter.skill1Power}
              desc={normalizeDescText(skillDescOrFallback(fighter.skill1Desc, fighter.skill1Name))}
              element={fighter.skill1Element}
              species={species}
              color="#d43a2a"
              compact={compact}
              onPress={
                compact
                  ? undefined
                  : () => {
                      setAbilityOpen(false);
                      setSkillDetail((s) => (s === 1 ? null : 1));
                    }
              }
              icon={<span className="font-dot" style={{ fontSize: compact ? 12 : 14, lineHeight: 1, textShadow: "0 1px 0 #000" }} aria-label="わざ1">1</span>} // nda-skill-icon-12-v1
            />
            {fighter.skill2Name && (
            <SkillBanner
              slot={2}
              name={fighter.skill2Name}
              power={fighter.skill2Power}
              desc={normalizeDescText(skillDescOrFallback(fighter.skill2Desc, fighter.skill2Name))}
              element={fighter.skill2Element}
              species={species}
              color="#2a6ad4"
              compact={compact}
              onPress={
                compact
                  ? undefined
                  : () => {
                      setAbilityOpen(false);
                      setSkillDetail((s) => (s === 2 ? null : 2));
                    }
              }
              icon={<span className="font-dot" style={{ fontSize: compact ? 12 : 14, lineHeight: 1, textShadow: "0 1px 0 #000" }} aria-label="わざ2">2</span>} // nda-skill-icon-12-v1
            />
            )}
            {(() => {
              const third = thirdSkillOfSpecies(species, fighter.name);
              return third ? (
                <SkillBanner
                  slot={3}
                  name={third.name}
                  power={third.power}
                  desc={normalizeDescText(skillDescOrFallback(third.desc, third.name))}
                  element={third.element}
                  species={species}
                  color="#6a3ab0"
                  compact={compact}
                  onPress={
                    compact
                      ? undefined
                      : () => {
                          setAbilityOpen(false);
                          setSkillDetail((s) => (s === 3 ? null : 3));
                        }
                  }
                  icon={<span className="font-dot" style={{ fontSize: compact ? 12 : 14, lineHeight: 1, textShadow: "0 1px 0 #000" }} aria-label="わざ3">3</span>} // nda-skill-icon-12-v1
                />
              ) : null;
            })()}
          </div>
          </div>
        </div>
        )}
        {/* ability detail: tap the card (or its ability chip) to open */}
        {!compact && abilityOpen && fighter.abilityName && (
          <div
            className="absolute inset-x-0"
            style={{ zIndex: 5, top: "42%", margin: "0 10%" }}
            role="dialog"
            aria-label={`アビリティ「${fighter.abilityName}」の詳細`}
          >
            <div
              className="skill-plate detail-pop relative"
              style={{
                background:
                  "radial-gradient(rgba(201,236,74,0.14) 1.2px, transparent 1.6px) 0 0 / 9px 9px, linear-gradient(160deg, rgba(24,38,10,0.97), rgba(6,10,24,0.96) 55%)",
                border: "2px solid #a3cc2e",
                borderRadius: 14,
                padding: "10px 12px",
                boxShadow:
                  "0 14px 34px rgba(0,0,0,0.7), 0 0 22px rgba(163,204,46,0.4), inset 0 1px 0 rgba(255,255,255,0.25)",
              }}
            >
              <button
                type="button"
                aria-label="詳細を閉じる"
                onClick={(e) => {
                  e.stopPropagation();
                  setAbilityOpen(false);
                }}
                className="nda-detail-redx-v1"
                style={{
                  position: "absolute", top: 6, right: 6, zIndex: 7,
                  width: 34, height: 34, borderRadius: 999,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "linear-gradient(180deg,#ff7a6b,#e0231a 55%,#a8120c)",
                  border: "2px solid #5c0a06",
                  boxShadow: "0 3px 0 #5c0a06, inset 0 2px 0 rgba(255,255,255,0.55), 0 0 12px rgba(224,35,26,0.55)",
                  color: "#fff", fontSize: 18, fontWeight: 900, lineHeight: 1,
                  cursor: "pointer", textShadow: "0 1px 0 rgba(0,0,0,0.6)",
                }}
              >
                ✕
              </button>
              <p className="flex items-center gap-1.5" style={{ paddingRight: 40 }}>
                <span
                  aria-hidden="true"
                  className="font-dot"
                  style={{
                    padding: "1px 6px",
                    borderRadius: 5,
                    background: "linear-gradient(180deg,#e4ff7a,#a3cc2e)",
                    border: "1.5px solid #0b0f22",
                    color: "#16240a",
                    fontSize: 10,
                    letterSpacing: "0.14em",
                  }}
                >
                  アビリティ
                </span>
                <span className="font-dot font-bold" style={{ color: "#d8f79a", fontSize: 15, textShadow: "0 1px 0 #000, 0 0 10px rgba(163,204,46,0.55)" }}>
                  <SkillRubyName name={fighter.abilityName} />
                </span>
              </p>
              <p
                className="mt-2 rounded-lg px-2.5 py-2 text-[12.5px] leading-relaxed text-[#f2ffe0]"
                style={{ background: "rgba(6,10,24,0.72)", border: "1px solid rgba(163,204,46,0.4)" }}
              >
                <StatusText text={normalizeDescText(abilityDescOrFallback(fighter.abilityDesc))} />
              </p>
            </div>
          </div>
        )}
        {/* skill detail: tap a skill banner to open. The banner
            truncates long skill names, so the panel always shows
            the full name (small type is fine) and the full text. */}
        {!compact && !bare && skillDetail !== null && (
          <div
            className="absolute inset-x-0"
            style={{ zIndex: 6, top: "38%", margin: "0 8%" }}
            role="dialog"
            aria-label={`技「${skillDetail === 1 ? fighter.skill1Name : skillDetail === 2 ? fighter.skill2Name : (thirdSkillOfSpecies(species, fighter.name)?.name ?? "")}」の詳細`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="skill-plate detail-pop relative"
              style={{
                background: `radial-gradient(rgba(255,255,255,0.12) 1.2px, transparent 1.6px) 0 0 / 9px 9px, linear-gradient(160deg, ${(ELEMENT_COLORS[skillDetail === 1 ? fighter.skill1Element : skillDetail === 2 ? fighter.skill2Element : (thirdSkillOfSpecies(species, fighter.name)?.element ?? "normal")] ?? "#5a7bd4")}40, rgba(6,10,24,0.96) 55%)`,
                border: `2px solid ${ELEMENT_COLORS[skillDetail === 1 ? fighter.skill1Element : skillDetail === 2 ? fighter.skill2Element : (thirdSkillOfSpecies(species, fighter.name)?.element ?? "normal")] ?? "#5a7bd4"}`,
                borderRadius: 14,
                padding: "10px 12px",
                boxShadow: `0 14px 34px rgba(0,0,0,0.7), 0 0 22px ${(ELEMENT_COLORS[skillDetail === 1 ? fighter.skill1Element : skillDetail === 2 ? fighter.skill2Element : (thirdSkillOfSpecies(species, fighter.name)?.element ?? "normal")] ?? "#5a7bd4")}66, inset 0 1px 0 rgba(255,255,255,0.25)`,
              }}
            >
              <button
                type="button"
                aria-label="詳細を閉じる"
                onClick={(e) => {
                  e.stopPropagation();
                  setSkillDetail(null);
                }}
                className="nda-detail-redx-v1"
                style={{
                  position: "absolute", top: 6, right: 6, zIndex: 7,
                  width: 34, height: 34, borderRadius: 999,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "linear-gradient(180deg,#ff7a6b,#e0231a 55%,#a8120c)",
                  border: "2px solid #5c0a06",
                  boxShadow: "0 3px 0 #5c0a06, inset 0 2px 0 rgba(255,255,255,0.55), 0 0 12px rgba(224,35,26,0.55)",
                  color: "#fff", fontSize: 18, fontWeight: 900, lineHeight: 1,
                  cursor: "pointer", textShadow: "0 1px 0 rgba(0,0,0,0.6)",
                }}
              >
                ✕
              </button>

              {(() => {
                const third = thirdSkillOfSpecies(species, fighter.name);
                const nm = skillDetail === 1 ? fighter.skill1Name : skillDetail === 2 ? fighter.skill2Name : (third?.name ?? "");
                const pw = skillDetail === 1 ? fighter.skill1Power : skillDetail === 2 ? fighter.skill2Power : (third?.power ?? 0);
                const el = skillDetail === 1 ? fighter.skill1Element : skillDetail === 2 ? fighter.skill2Element : (third?.element ?? "normal");
                const ds = normalizeDescText(skillDescOrFallback(skillDetail === 1 ? fighter.skill1Desc : skillDetail === 2 ? fighter.skill2Desc : (third?.desc ?? ""), nm));
                return (
                  <>
                    <p className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-dot leading-snug text-white"
                        style={{ fontSize: 16, textShadow: "0 1px 0 #000, 0 0 12px rgba(255,255,255,0.35)" }}
                      >
                        <SkillRubyName name={nm} />
                      </span>
                      <span
                        className="font-round"
                        style={{
                          fontSize: 16,
                          lineHeight: 1,
                          padding: "2px 8px",
                          borderRadius: 999,
                          background:
                            isHealSkill(nm) || isReviveSkill(nm)
                              ? "linear-gradient(180deg,#eaffb0,#a3cc2e)"
                              : "linear-gradient(180deg,#ffd76e,#ff8c1a 70%,#f4532a)",
                          border: "1.5px solid #0b0f22",
                          boxShadow: "2px 2px 0 rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.7)",
                          color: "#2a1400",
                        }}
                        aria-label={pw ? `威力${skillPowerLabel(nm, pw, species)}` : "威力なし"}
                      >
                        {skillPowerLabel(nm, pw, species)}
                      </span>
                    </p>
                    <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11.5px] font-bold">
                      <span
                        className="nda-el-name rounded-md px-1.5 py-0.5 font-dot"
                        style={{
                          background: el=== "dark" ? "#101014" : `linear-gradient(180deg, rgba(255,255,255,0.42), transparent 48%), ${ELEMENT_COLORS[el] ?? "#5a6890"}` , // nda-darkness-nogloss-v1
                          border: "1.5px solid #000000",
                          color: "#ffffff",
                        }}
                      >
                        {ELEMENT_NAMES[el] ?? el}
                      </span>
                      <span
                        className="rounded-md px-1.5 py-0.5 font-dot"
                        style={{ background: "rgba(10,15,34,0.85)", border: "1px solid #3d5a99", color: "#cfe0ff" }}
                      >
                        {isHealSkill(nm) || isReviveSkill(nm)
                          ? skillScopeMarkForDesc(nm, species, skillDetail === 1 || skillDetail === 2 ? skillDetail : undefined, ds, pw) === "全"
                            ? "全体"
                            : skillScopeMarkForDesc(nm, species, skillDetail === 1 || skillDetail === 2 ? skillDetail : undefined, ds, pw) === "ランダム"
                              ? "ランダム"
                              : skillScopeMarkForDesc(nm, species, skillDetail === 1 || skillDetail === 2 ? skillDetail : undefined, ds, pw) === "自身"
                                ? "自身"
                                : "単体"
                          : `${skillRangeMarkForDesc(nm, species, skillDetail === 1 || skillDetail === 2 ? skillDetail : undefined, ds) === "近" ? "近距離" : "遠距離"}・${skillScopeMarkForDesc(nm, species, skillDetail === 1 || skillDetail === 2 ? skillDetail : undefined, ds, pw) === "全" ? "全体攻撃" : skillScopeMarkForDesc(nm, species, skillDetail === 1 || skillDetail === 2 ? skillDetail : undefined, ds, pw) === "ランダム" ? "ランダム攻撃" : skillScopeMarkForDesc(nm, species, skillDetail === 1 || skillDetail === 2 ? skillDetail : undefined, ds, pw) === "自身" ? "自身" : "単体攻撃"}`}
                      </span>
                      {pw > 0 && !isHealSkill(nm) && !isReviveSkill(nm) && (
                        <TimingGestureIcon skillName={nm} size={18} />
                      )}
                      <CooldownBadge skillName={nm} species={species} slot={skillDetail === 1 || skillDetail === 2 ? skillDetail : undefined} />
                    </p>
                    <p
                      className="mt-2 rounded-lg px-2.5 py-2 text-[12px] leading-relaxed text-[#eef3ff]"
                      style={{ background: "rgba(6,10,24,0.72)", border: "1px solid rgba(255,255,255,0.18)" }}
                    >
                      {ds ? <StatusText text={ds} /> : "説明はまだない"}
                    </p>
                  </>
                );
              })()}
            </div>
          </div>
        )}
        {/* Preview (bare, non-compact) shows the card body
            and its illustration alone: no skill UI is
            painted over the art (the わざ detail pills that
            used to ride on the illustration are gone, and
            the skill detail panel above is gated !bare). */}
        {/* Mega / fusion preview buttons: every form
            button (メガシンカ・合体・フォルム) renders at
            the END of this component, as children of the
            outer frame — they sit OUTSIDE the card's left
            frame (translateX(-100%)), never on the card
            itself. ゲッコウガ's 合体 button rides in the
            same left column, directly under its メガ
            button, so the two stack and never overlap.
            nda-detail-transform-rail-v1: カード詳細では
            左外側だと最大化したカードで見切れるため、
            theme.css が .nda-form-preview-rail を詳細バーと
            カードの間の横向きピル列へ移す。
            nda-gacha-transform-oncard-v1: ガチャ結果等の
            詳細以外の画面でも左外側・縦向きをやめ、theme.css
            がカード上部の横向きピル列へ移す。 */}
        {isGigantamaxFormSpecies((fighter.appearance as Appearance).species) && (
          <img
            src={dynamaxIcon}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              zIndex: 6,
              left: compact ? 2 : 7,
              bottom: compact ? 2 : 7,
              width: compact ? "24%" : 36,
              height: "auto",
              background: "transparent",
              filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.65))",
            }}
          />
        )}
        {isMegaFormSpecies((fighter.appearance as Appearance).species) && (
          <img
            src={megaMark}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              zIndex: 6,
              left: compact ? 2 : 7,
              bottom: compact ? 2 : 7,
              width: compact ? "24%" : 36,
              height: "auto",
              filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.65))",
            }}
          />
        )}
        {/* ゲンシカイキの印 (nda-tama-mark-v1): べにいろのたま
            (Ω・ゲンシグラードン) / あいいろのたま (α・
            ゲンシカイオーガ) をメガ・キョダイマックスと
            同じ左下に。黄緑クロマキー生成→透過済み。 */}
        {(fighter.appearance as Appearance).species === "primalgroudon" && (
          <img
            src={beniiroTamaMark}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              zIndex: 6,
              left: compact ? 2 : 7,
              bottom: compact ? 2 : 7,
              width: compact ? "24%" : 36,
              height: "auto",
              background: "transparent",
              filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.65))",
            }}
          />
        )}
        {(fighter.appearance as Appearance).species === "primalkyogre" && (
          <img
            src={aiiroTamaMark}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              zIndex: 6,
              left: compact ? 2 : 7,
              bottom: compact ? 2 : 7,
              width: compact ? "24%" : 36,
              height: "auto",
              background: "transparent",
              filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.65))",
            }}
          />
        )}
        {/* corner gems on the frame, in the rarity color */}
        {!bare && [
          { top: compact ? 1 : 2, left: compact ? 1 : 2 },
          { top: compact ? 1 : 2, right: compact ? 1 : 2 },
          { bottom: compact ? 1 : 2, left: compact ? 1 : 2 },
          { bottom: compact ? 1 : 2, right: compact ? 1 : 2 },
        ].map((pos, i) => (
          <span
            key={i}
            className="pointer-events-none absolute"
            style={{
              ...pos,
              zIndex: 5,
              width: compact ? 7 : 10,
              height: compact ? 7 : 10,
              transform: "rotate(45deg)",
              background: `linear-gradient(135deg, #ffffff 0%, ${rc} 45%, ${rc} 100%)`,
              border: "1.5px solid rgba(0,0,0,0.55)",
              boxShadow: `0 0 7px ${rc}, inset 0 0 2px rgba(255,255,255,0.8)`,
              borderRadius: 2,
            }}
          />
        ))}
        {/* Kirakira (nda-holo-kira-v1): rainbow diagonal light
            + star grains over the art only. This stack paints
            under the z-2 face layout, so HP/name/skills stay
            readable. Animated only on large non-battle cards
            (summon/detail); compact lists, battle (bare) and
            still/PNG stay static, and CSS stills it on phones
            and under prefers-reduced-motion. */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${kiraClass(fighter.rarity, !compact && !bare && !still)}`}
          style={{ zIndex: 1 }}
        />
        {/* Holo foil over the illustration: the prism wash and
            guilloche cross-hatch used to be painted under the
            full-bleed art, so the card's material vanished
            behind the picture. They now lie over the art (and
            under the UI) the way a real foil layer sits over
            the print. */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: 0.55,
            mixBlendMode: "overlay",
            background:
              "repeating-linear-gradient(115deg, rgba(244,83,42,0.16) 0 14px, rgba(244,201,47,0.13) 14px 28px, rgba(62,207,90,0.11) 28px 42px, rgba(47,157,244,0.15) 42px 56px, rgba(154,92,240,0.16) 56px 70px)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: 0.10,
            mixBlendMode: "overlay",
            backgroundImage:
              "repeating-linear-gradient(45deg, #fff 0 1px, transparent 1px 5px), repeating-linear-gradient(-45deg, #fff 0 1px, transparent 1px 5px)",
          }}
        />
        {/* Lamination: a permanent soft coat sheen lies over
            the whole face the way a real card's gloss film
            does — bright along the top-left diagonal, settling
            into a faint shade at the bottom-right — so the
            card reads as coated stock even before it tilts. */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(155deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.07) 30%, transparent 52%, rgba(255,255,255,0.05) 68%, rgba(0,0,0,0.12) 88%, rgba(0,0,0,0.20) 100%)",
          }}
        />
        {/* Foil glitter: two scales of micro sparkle dusted
            through the foil layer on super-and-above rarities,
            the grain a real holo card catches at arm's length.
            Kept very faint — the player asked the sparkle
            effects to stay quiet. */}
        {(fighter.rarity === "sr" || fighter.rarity === "ultra" || fighter.rarity === "legend" || fighter.rarity === "lr") && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              opacity: 0.13,
              mixBlendMode: "screen",
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.9) 0.6px, transparent 1.1px), radial-gradient(rgba(255,230,160,0.8) 0.5px, transparent 1px)",
              backgroundSize: "9px 9px, 13px 13px",
              backgroundPosition: "0 0, 4px 6px",
            }}
          />
        )}
        {/* Paper tooth: a fine fractal grain over the print,
            so the surface feels like card stock rather than a
            flat screen gradient. */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: 0.11,
            mixBlendMode: "overlay",
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E\")",
            backgroundSize: "140px 140px",
          }}
        />
        {/* Angle-true light: a specular highlight sits where a
            light source would reflect off the foil at the current
            tilt, a diffraction wash shifts hue as the card turns,
            and a soft band sweeps with the angle — the three
            layers a real holo card shows when it catches light. */}
        {!compact && (
          <>
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(480px circle at ${glareGx}% ${tilt.gy}%, rgba(255,255,255,0.55), rgba(255,255,255,0.12) 38%, transparent 62%)`,
                mixBlendMode: "overlay",
                opacity: glareOn ? 1 : 0.38,
                transition: "opacity 0.3s",
              }}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(115deg, rgba(255,0,110,0.28), rgba(255,200,0,0.24), rgba(0,255,170,0.24), rgba(0,140,255,0.28), rgba(180,0,255,0.28))",
                backgroundSize: "300% 300%",
                backgroundPosition: `${glareGx}% ${tilt.gy}%`,
                filter: `hue-rotate(${tilt.ry * 3.2 + flipDeg * 0.6}deg)`,
                mixBlendMode: "color-dodge",
                opacity: glareOn ? 0.62 : 0.30,
                transition: "opacity 0.3s",
              }}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `linear-gradient(${100 + tilt.ry * 2.2}deg, transparent 40%, rgba(255,255,255,0.30) 50%, transparent 60%)`,
                transform: `translateX(${(glareGx - 50) * 0.6}%)`,
                mixBlendMode: "overlay",
                opacity: glareOn ? 0.95 : 0.45,
                transition: "opacity 0.3s",
              }}
            />
          </>
        )}
      </div>
      {!compact && !still && isCharizard && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          {(["x", "y"] as const).map((form) => {
            const active = megaPreview === form;
            return (
              <button
                key={form}
                type="button"
                aria-label={
                  active
                    ? "メガシンカを解除する"
                    : `メガリザードン${form === "x" ? "X" : "Y"}のプレビューを見る`
                }
                aria-pressed={active}
                onClick={(e) => {
                  e.stopPropagation();
                  setSkillDetail(null);
                  setAbilityOpen(false);
                  setMegaPreview(active ? null : form);
                }}
                className="font-dot"
                style={{
                  writingMode: "vertical-rl",
                  letterSpacing: "0.14em",
                  padding: "12px 7px",
                  borderRadius: 999,
                  fontSize: 13,
                  lineHeight: 1,
                  color: "#fff",
                  textShadow: "0 1px 0 #000",
                  background:
                    form === "x"
                      ? "linear-gradient(180deg, rgba(38,120,220,0.95), rgba(8,30,90,0.95))"
                      : "linear-gradient(180deg, rgba(244,120,40,0.95), rgba(140,40,4,0.95))",
                  border: active ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
                  boxShadow: active
                    ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                    : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,199,255,0.4)",
                  cursor: "pointer",
                  minHeight: 0,
                }}
              >
                {form === "x" ? "メガX" : "メガY"}
              </button>
            );
          })}
          <button type="button" aria-label={charizardPreview ? "キョダイを解除する" : "リザードン（キョダイマックス）のプレビューを見る"} aria-pressed={charizardPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setCharizardPreview(!charizardPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: charizardPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isHancock && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={awakenPreview ? "覚醒を解除する" : "ボア・ハンコック(覚醒)のプレビューを見る"}
            aria-pressed={awakenPreview}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setAwakenPreview(!awakenPreview);
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(255,0,110,0.95), rgba(255,196,0,0.95) 38%, rgba(64,224,160,0.95) 68%, rgba(120,60,240,0.95))",
              border: awakenPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: awakenPreview
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(255,105,180,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            覚醒
          </button>
        </div>
      )}
      {!compact && !still && isAigis && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={orgiaPreview ? "オルギアモードを解除する" : "アイギス（オルギアモード）のプレビューを見る"}
            aria-pressed={orgiaPreview}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setOrgiaPreview(!orgiaPreview);
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(255,64,32,0.95), rgba(255,150,0,0.95) 55%, rgba(255,220,64,0.95))",
              border: orgiaPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: orgiaPreview
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(255,120,40,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            オルギア
          </button>
        </div>
      )}
      {!compact && !still && isJiraiya && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={jiraiyaPreview ? "仙人モードを解除する" : "自来也（仙人モード）のプレビューを見る"} aria-pressed={jiraiyaPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setJiraiyaPreview(!jiraiyaPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(200,60,40,0.95), rgba(140,30,20,0.95) 55%, rgba(255,180,90,0.95))", border: jiraiyaPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            仙人モード
          </button>
        </div>
      )}
      {!compact && !still && isNaruto && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={narutoPreview ? "暴走モードを解除する" : "うずまきナルト（暴走モード）のプレビューを見る"} aria-pressed={narutoPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setNarutoPreview(!narutoPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(230,90,20,0.95), rgba(150,30,10,0.95) 55%, rgba(255,170,60,0.95))", border: narutoPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            暴走モード
          </button>
        </div>
      )}
      {!compact && !still && isKillua && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={killuaPreview ? "神速形態を解除する" : "キルア（神速形態）のプレビューを見る"} aria-pressed={killuaPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setKilluaPreview(!killuaPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(90,200,255,0.95), rgba(120,90,255,0.95) 55%, rgba(190,90,255,0.95))", border: killuaPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            神速
          </button>
        </div>
      )}
      {!compact && !still && isBiscuit && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={biscuitPreview ? "真の姿を解除する" : "ビスケット＝クルーガー（真の姿）のプレビューを見る"} aria-pressed={biscuitPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setBiscuitPreview(!biscuitPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,120,180,0.95), rgba(190,40,90,0.95) 55%, rgba(255,180,210,0.95))", border: biscuitPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            真の姿
          </button>
        </div>
      )}
      {!compact && !still && isHendrickson && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={hendricksonPreview ? "灰魔神化を解除する" : "ヘンドリクセン（灰魔神化）のプレビューを見る"} aria-pressed={hendricksonPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setHendricksonPreview(!hendricksonPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(60,60,80,0.95), rgba(20,20,35,0.95) 55%, rgba(150,60,200,0.95))", border: hendricksonPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            灰魔神化
          </button>
        </div>
      )}
      {!compact && !still && isMael && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={maelPreview ? "戒禁暴走を解除する" : "マエル（戒禁暴走）のプレビューを見る"} aria-pressed={maelPreview} onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setMaelPreview(!maelPreview); }} className="font-dot" style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,180,60,0.95), rgba(120,40,160,0.95) 55%, rgba(30,10,50,0.95))", border: maelPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>戒禁暴走</button>
        </div>
      )}
      {!compact && !still && isReze && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={rezePreview ? "爆弾の悪魔を解除する" : "レゼ（爆弾の悪魔）のプレビューを見る"} aria-pressed={rezePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setRezePreview(!rezePreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(60,60,80,0.95), rgba(20,20,35,0.95) 55%, rgba(150,60,200,0.95))", border: rezePreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            爆弾の悪魔
          </button>
        </div>
      )}
      {!compact && !still && isChiikabu && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={chiikabuPreview ? "正体を解除する" : "ちいかぶ（正体）のプレビューを見る"} aria-pressed={chiikabuPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setChiikabuPreview(!chiikabuPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(160,110,60,0.95), rgba(110,70,35,0.95) 55%, rgba(190,140,80,0.95))", border: chiikabuPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            正体
          </button>
        </div>
      )}
      {!compact && !still && isFeitan && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={feitanPreview ? "ライジングサンを解除する" : "フェイタン＝ポートオ（ライジングサン）のプレビューを見る"} aria-pressed={feitanPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setFeitanPreview(!feitanPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,190,60,0.95), rgba(230,90,20,0.95) 55%, rgba(160,30,60,0.95))", border: feitanPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            ライジングサン
          </button>
        </div>
      )}
      {!compact && !still && isLucci && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={lucciPreview ? "覚醒を解除する" : "ロブ・ルッチ（覚醒）のプレビューを見る"} aria-pressed={lucciPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setLucciPreview(!lucciPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(90,40,160,0.95), rgba(30,10,70,0.95) 55%, rgba(200,80,200,0.95))", border: lucciPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            覚醒
          </button>
        </div>
      )}
      {!compact && !still && isDhoulmagus && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={dhoulmagusPreview ? "魔鳥形態を解除する" : "ドルマゲス（魔鳥形態）のプレビューを見る"} aria-pressed={dhoulmagusPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setDhoulmagusPreview(!dhoulmagusPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(60,120,220,0.95), rgba(90,40,160,0.95) 55%, rgba(230,80,60,0.95))", border: dhoulmagusPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            魔鳥形態
          </button>
        </div>
      )}
      {!compact && !still && isPisaro && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={pisaroPreview ? "進化を解除する" : "デスピサロのプレビューを見る"} aria-pressed={pisaroPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setPisaroPreview(!pisaroPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(60,160,60,0.95), rgba(20,70,30,0.95) 55%, rgba(220,60,60,0.95))", border: pisaroPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            進化
          </button>
        </div>
      )}
      {!compact && !still && isEvilPriest && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={evilPriestPreview ? "進化を解除する" : "究極エビルプリーストのプレビューを見る"} aria-pressed={evilPriestPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setEvilPriestPreview(!evilPriestPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(150,60,220,0.95), rgba(60,20,120,0.95) 55%, rgba(230,60,120,0.95))", border: evilPriestPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            進化
          </button>
        </div>
      )}
      {!compact && !still && isChocho && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={chochoPreview ? "超蝶を解除する" : "秋道チョウチョウ（超蝶）のプレビューを見る"} aria-pressed={chochoPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setChochoPreview(!chochoPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(240,140,200,0.95), rgba(200,60,120,0.95) 55%, rgba(255,210,120,0.95))", border: chochoPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            超蝶
          </button>
        </div>
      )}
      {!compact && !still && isMitsuki && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={mitsukiPreview ? "仙人モードを解除する" : "ミツキ（仙人モード）のプレビューを見る"} aria-pressed={mitsukiPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setMitsukiPreview(!mitsukiPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(60,180,220,0.95), rgba(20,90,160,0.95) 55%, rgba(160,240,255,0.95))", border: mitsukiPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            仙人モード
          </button>
        </div>
      )}
      {!compact && !still && isChoji && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={chojiPreview ? "蝶モードを解除する" : "秋道チョウジ（蝶モード）のプレビューを見る"} aria-pressed={chojiPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setChojiPreview(!chojiPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(80,180,240,0.95), rgba(40,80,200,0.95) 55%, rgba(200,160,255,0.95))", border: chojiPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            蝶モード
          </button>
        </div>
      )}
      {!compact && !still && isYamato && (
<div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))"}}>
<button type="button" aria-label={yamatoPreview? "人獣型を解除する": "ヤマト（人獣型）のプレビューを見る"} aria-pressed={yamatoPreview}
onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setYamatoPreview(!yamatoPreview);}}
className="font-dot"
style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(140,220,255,0.95), rgba(60,140,220,0.95) 55%, rgba(255,255,255,0.95))", border: yamatoPreview? "2px solid #fff": "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0}}>
人獣型
</button>
</div>
)}
      {!compact && !still && isKaido && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={kaidoPreview ? "青龍形態を解除する" : "カイドウ（青龍形態）のプレビューを見る"} aria-pressed={kaidoPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setKaidoPreview(!kaidoPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(80,200,220,0.95), rgba(30,110,180,0.95) 55%, rgba(120,80,220,0.95))", border: kaidoPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            青龍形態
          </button>
        </div>
      )}
      {!compact && !still && isLaw && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={lawPreview ? "覚醒を解除する" : "トラファルガー・ロー（覚醒形態）のプレビューを見る"} aria-pressed={lawPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setLawPreview(!lawPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(120,220,255,0.95), rgba(40,120,220,0.95) 55%, rgba(160,120,255,0.95))", border: lawPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            覚醒
          </button>
        </div>
      )}
      {!compact && !still && isEter && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={eterPreview ? "ムゲンダイマックスを解除する" : "ムゲンダイナ（ムゲンダイマックス）のプレビューを見る"} aria-pressed={eterPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setEterPreview(!eterPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(220,60,90,0.95), rgba(140,30,90,0.95) 55%, rgba(60,30,120,0.95))", border: eterPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            ムゲンダイマックス
          </button>
        </div>
      )}
{!compact && !still && isMachamp && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={machampPreview ? "キョダイを解除する" : "カイリキー（キョダイマックス）のプレビューを見る"} aria-pressed={machampPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setMachampPreview(!machampPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: machampPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isButterfree && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={butterfreePreview ? "キョダイを解除する" : "バタフリー（キョダイマックス）のプレビューを見る"} aria-pressed={butterfreePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setButterfreePreview(!butterfreePreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: butterfreePreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isKingler && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={kinglerPreview ? "キョダイを解除する" : "キングラー（キョダイマックス）のプレビューを見る"} aria-pressed={kinglerPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setKinglerPreview(!kinglerPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: kinglerPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isPikachu && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={pikachuPreview ? "キョダイを解除する" : "ピカチュウ（キョダイマックス）のプレビューを見る"} aria-pressed={pikachuPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setPikachuPreview(!pikachuPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: pikachuPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isMeowth && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={meowthPreview ? "キョダイを解除する" : "ニャース（キョダイマックス）のプレビューを見る"} aria-pressed={meowthPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setMeowthPreview(!meowthPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: meowthPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isLapras && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={laprasPreview ? "キョダイを解除する" : "ラプラス（キョダイマックス）のプレビューを見る"} aria-pressed={laprasPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setLaprasPreview(!laprasPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: laprasPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isEevee && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={eeveePreview ? "キョダイを解除する" : "イーブイ（キョダイマックス）のプレビューを見る"} aria-pressed={eeveePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setEeveePreview(!eeveePreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: eeveePreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isSnorlax && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={snorlaxPreview ? "キョダイを解除する" : "カビゴン（キョダイマックス）のプレビューを見る"} aria-pressed={snorlaxPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setSnorlaxPreview(!snorlaxPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: snorlaxPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isGarbodor && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={garbodorPreview ? "キョダイを解除する" : "ダストダス（キョダイマックス）のプレビューを見る"} aria-pressed={garbodorPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setGarbodorPreview(!garbodorPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: garbodorPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isMelmetal && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={melmetalPreview ? "キョダイを解除する" : "メルメタル（キョダイマックス）のプレビューを見る"} aria-pressed={melmetalPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setMelmetalPreview(!melmetalPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: melmetalPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isRillaboom && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={rillaboomPreview ? "キョダイを解除する" : "ゴリランダー（キョダイマックス）のプレビューを見る"} aria-pressed={rillaboomPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setRillaboomPreview(!rillaboomPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: rillaboomPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isCinderace && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={cinderacePreview ? "キョダイを解除する" : "エースバーン（キョダイマックス）のプレビューを見る"} aria-pressed={cinderacePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setCinderacePreview(!cinderacePreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: cinderacePreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isInteleon && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={inteleonPreview ? "キョダイを解除する" : "インテレオン（キョダイマックス）のプレビューを見る"} aria-pressed={inteleonPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setInteleonPreview(!inteleonPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: inteleonPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isCorviknight && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={corviknightPreview ? "キョダイを解除する" : "アーマーガア（キョダイマックス）のプレビューを見る"} aria-pressed={corviknightPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setCorviknightPreview(!corviknightPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: corviknightPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isOrbeetle && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={orbeetlePreview ? "キョダイを解除する" : "イオルブ（キョダイマックス）のプレビューを見る"} aria-pressed={orbeetlePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setOrbeetlePreview(!orbeetlePreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: orbeetlePreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isDrednaw && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={drednawPreview ? "キョダイを解除する" : "カジリガメ（キョダイマックス）のプレビューを見る"} aria-pressed={drednawPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setDrednawPreview(!drednawPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: drednawPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isCoalossal && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={coalossalPreview ? "キョダイを解除する" : "セキタンザン（キョダイマックス）のプレビューを見る"} aria-pressed={coalossalPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setCoalossalPreview(!coalossalPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: coalossalPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isFlapple && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={flapplePreview ? "キョダイを解除する" : "アップリュー（キョダイマックス）のプレビューを見る"} aria-pressed={flapplePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setFlapplePreview(!flapplePreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: flapplePreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isAppletun && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={appletunPreview ? "キョダイを解除する" : "タルップル（キョダイマックス）のプレビューを見る"} aria-pressed={appletunPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setAppletunPreview(!appletunPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: appletunPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isSandaconda && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={sandacondaPreview ? "キョダイを解除する" : "サダイジャ（キョダイマックス）のプレビューを見る"} aria-pressed={sandacondaPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setSandacondaPreview(!sandacondaPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: sandacondaPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isToxtricity && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={toxtricityPreview ? "キョダイを解除する" : "ストリンダー（キョダイマックス）のプレビューを見る"} aria-pressed={toxtricityPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setToxtricityPreview(!toxtricityPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: toxtricityPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isCentiskorch && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={centiskorchPreview ? "キョダイを解除する" : "マルヤクデ（キョダイマックス）のプレビューを見る"} aria-pressed={centiskorchPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setCentiskorchPreview(!centiskorchPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: centiskorchPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isHatterene && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={hatterenePreview ? "キョダイを解除する" : "ブリムオン（キョダイマックス）のプレビューを見る"} aria-pressed={hatterenePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setHatterenePreview(!hatterenePreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: hatterenePreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isGrimmsnarl && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={grimmsnarlPreview ? "キョダイを解除する" : "オーロンゲ（キョダイマックス）のプレビューを見る"} aria-pressed={grimmsnarlPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setGrimmsnarlPreview(!grimmsnarlPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: grimmsnarlPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isAlcremie && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={alcremiePreview ? "キョダイを解除する" : "マホイップ（キョダイマックス）のプレビューを見る"} aria-pressed={alcremiePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setAlcremiePreview(!alcremiePreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: alcremiePreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isCopperajah && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={copperajahPreview ? "キョダイを解除する" : "ダイオウドウ（キョダイマックス）のプレビューを見る"} aria-pressed={copperajahPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setCopperajahPreview(!copperajahPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: copperajahPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isUrshifuRapid && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={urshifuRapidPreview ? "キョダイを解除する" : "ウーラオス（れんげきのかた・キョダイマックス）のプレビューを見る"} aria-pressed={urshifuRapidPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setUrshifuRapidPreview(!urshifuRapidPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: urshifuRapidPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
            {!compact && !still && isUrshifuSingle && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={urshifuSinglePreview ? "キョダイを解除する" : "ウーラオス（いちげきのかた・キョダイマックス）のプレビューを見る"} aria-pressed={urshifuSinglePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setUrshifuSinglePreview(!urshifuSinglePreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: urshifuSinglePreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isLee && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={leePreview ? "八門遁甲・驚門を解除する" : "ロック・リー（八門遁甲・驚門）のプレビューを見る"} aria-pressed={leePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setLeePreview(!leePreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(80,200,120,0.95), rgba(20,120,60,0.95) 55%, rgba(180,240,200,0.95))", border: leePreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            八門遁甲・驚門
          </button>
        </div>
      )}
      {!compact && !still && isGai && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={gaiPreview ? "八門遁甲・死門を解除する" : "マイト・ガイ（八門遁甲・死門）のプレビューを見る"} aria-pressed={gaiPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setGaiPreview(!gaiPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(220,60,40,0.95), rgba(140,20,20,0.95) 55%, rgba(255,170,140,0.95))", border: gaiPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            八門遁甲・死門
          </button>
        </div>
      )}
      {!compact && !still && isObito && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={obitoPreview ? "十尾の人柱力を解除する" : "うちはオビト（十尾の人柱力）のプレビューを見る"} aria-pressed={obitoPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setObitoPreview(!obitoPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(240,240,250,0.95), rgba(90,90,120,0.95) 55%, rgba(30,30,50,0.95))", border: obitoPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            十尾の人柱力
          </button>
        </div>
      )}
      {!compact && !still && isSasuke && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={sasukePreview ? "呪印状態2を解除する" : "うちはサスケ（呪印状態2）のプレビューを見る"} aria-pressed={sasukePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setSasukePreview(!sasukePreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(90,60,160,0.95), rgba(40,25,90,0.95) 55%, rgba(150,120,220,0.95))", border: sasukePreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            呪印状態2
          </button>
        </div>
      )}
      {!compact && !still && isPrecureTransform && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={precurePreview ? "変身を解除する" : "変身後のプレビューを見る"} aria-pressed={precurePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setPrecurePreview(!precurePreview); }}
            className="font-dot nda-precure-transform-btn"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "14px 8px", borderRadius: 999, fontSize: 14, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #7a1040, 0 0 8px rgba(255,255,255,.8)", background: "linear-gradient(180deg,#ff8ac2,#f43f8e 45%,#a855f7 78%,#38bdf8)", border: precurePreview ? "2.5px solid #fff" : "1.5px solid rgba(255,255,255,.9)", boxShadow: precurePreview ? "0 4px 14px rgba(0,0,0,.55),0 0 22px rgba(244,63,142,.95)" : "0 4px 14px rgba(0,0,0,.55),0 0 14px rgba(244,114,182,.75)", cursor: "pointer", minHeight: 0 }}>
            変身
          </button>
        </div>
      )}
      {!compact && !still && isBsdTransform && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={bsdPreview ? `${bsdTransformLabel}を解除する` : `${bsdTransformLabel}のプレビューを見る`} aria-pressed={bsdPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setBsdPreview(!bsdPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "14px 8px", borderRadius: 999, fontSize: 14, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg,#7a4a21,#3a2410 55%,#c89b5a)", border: bsdPreview ? "2.5px solid #fff" : "1.5px solid rgba(255,255,255,.9)", boxShadow: "0 4px 14px rgba(0,0,0,.55)", cursor: "pointer", minHeight: 0 }}>
            {bsdTransformLabel}
          </button>
        </div>
      )}
      {!compact && !still && isGenericTransform && (
        <div className="nda-form-preview-rail absolute flex flex-col gap-2" style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}>
          <button type="button" aria-label={genericPreview ? "覚醒を解除する" : "覚醒後のプレビューを見る"} aria-pressed={genericPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setGenericPreview(!genericPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "14px 8px", borderRadius: 999, fontSize: 14, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg,#f4c92f,#b45309 55%,#7c2d12)", border: genericPreview ? "2.5px solid #fff" : "1.5px solid rgba(255,255,255,.9)", boxShadow: "0 4px 14px rgba(0,0,0,.55)", cursor: "pointer", minHeight: 0 }}>
            覚醒
          </button>
        </div>
      )}
      {!compact && !still && isYakumo && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={yakumoPreview ? "大荒神武装を解除する" : "ヤクモ（大荒神武装）のプレビューを見る"}
            aria-pressed={yakumoPreview}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setYakumoPreview(!yakumoPreview);
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(42,157,106,0.95), rgba(20,102,63,0.95) 55%, rgba(125,255,200,0.95))",
              border: yakumoPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: yakumoPreview
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(125,255,200,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(42,157,106,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            大荒神
          </button>
        </div>
      )}
      {!compact && !still && isGogeta && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={gogetaPreview ? "超サイヤ人ブルーを解除する" : "ゴジータ（超サイヤ人ブルー）のプレビューを見る"}
            aria-pressed={gogetaPreview}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setGogetaPreview(!gogetaPreview);
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(42,122,217,0.95), rgba(20,74,158,0.95) 55%, rgba(125,200,255,0.95))",
              border: gogetaPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: gogetaPreview
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(125,200,255,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(42,122,217,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            ブルー
          </button>
        </div>
      )}
      {!compact && !still && isMatsuri && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={matsuriPreview ? "♀形態のプレビューを解除する" : "風巻祭里（♀）のプレビューを見る"}
            aria-pressed={matsuriPreview}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMatsuriPreview(!matsuriPreview);
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(217,43,122,0.95), rgba(150,20,90,0.95) 55%, rgba(255,150,200,0.95))",
              border: matsuriPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: matsuriPreview
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,150,200,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(217,43,122,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            ♀変身
          </button>
        </div>
      )}
      {!compact && !still && isSsj && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={ssjPreview ? "変身を解除する" : `${ssjSpecies === "vegeta" ? "超サイヤ人ベジータ" : "超サイヤ人孫悟空"}への変身プレビューを見る`}
            aria-pressed={ssjPreview}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setSsjPreview(!ssjPreview);
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#2a1c00",
              textShadow: "0 1px 0 rgba(255,255,255,0.5)",
              background: "linear-gradient(180deg, rgba(255,233,168,0.98), rgba(244,201,47,0.98) 55%, rgba(232,134,42,0.98))",
              border: ssjPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: ssjPreview
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 18px rgba(244,201,47,0.95)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(244,201,47,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            変身
          </button>
        </div>
      )}
      {!compact && !still && isBlastoise && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "b" ? "メガシンカを解除する" : "メガカメックスのプレビューを見る"}
            aria-pressed={megaPreview === "b"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "b" ? null : "b");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(64,164,224,0.95), rgba(10,50,110,0.95))",
              border: megaPreview === "b" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "b"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,199,255,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
          <button type="button" aria-label={blastoisePreview ? "キョダイを解除する" : "カメックス（キョダイマックス）のプレビューを見る"} aria-pressed={blastoisePreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setBlastoisePreview(!blastoisePreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: blastoisePreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isVenusaur && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "v" ? "メガシンカを解除する" : "メガフシギバナのプレビューを見る"}
            aria-pressed={megaPreview === "v"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "v" ? null : "v");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(64,190,90,0.95), rgba(12,80,30,0.95))",
              border: megaPreview === "v" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "v"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,255,160,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
          <button type="button" aria-label={venusaurPreview ? "キョダイを解除する" : "フシギバナ（キョダイマックス）のプレビューを見る"} aria-pressed={venusaurPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setVenusaurPreview(!venusaurPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: venusaurPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
      {!compact && !still && isAudino && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "a" ? "メガシンカを解除する" : "メガタブンネのプレビューを見る"}
            aria-pressed={megaPreview === "a"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "a" ? null : "a");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(244,114,182,0.95), rgba(157,23,77,0.95))",
              border: megaPreview === "a" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "a"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(255,160,210,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isBeedrill && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "s" ? "メガシンカを解除する" : "メガスピアーのプレビューを見る"}
            aria-pressed={megaPreview === "s"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "s" ? null : "s");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(234,179,8,0.95), rgba(113,63,18,0.95))",
              border: megaPreview === "s" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "s"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(250,204,21,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isPidgeot && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "p" ? "メガシンカを解除する" : "メガピジョットのプレビューを見る"}
            aria-pressed={megaPreview === "p"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "p" ? null : "p");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,150,240,0.95), rgba(10,50,110,0.95))",
              border: megaPreview === "p" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "p"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(125,211,252,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isRaichu && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          {([
            { form: "rx", label: "メガX", name: "メガライチュウX", bg: "linear-gradient(180deg, rgba(220,60,60,0.95), rgba(90,10,10,0.95))" },
            { form: "ry", label: "メガY", name: "メガライチュウY", bg: "linear-gradient(180deg, rgba(240,200,40,0.95), rgba(120,85,4,0.95))" },
          ] as const).map(({ form, label, name, bg }) => {
            const active = megaPreview === form;
            return (
              <button
                key={form}
                type="button"
                aria-label={active ? "メガシンカを解除する" : `${name}のプレビューを見る`}
                aria-pressed={active}
                onClick={(e) => {
                  e.stopPropagation();
                  setSkillDetail(null);
                  setAbilityOpen(false);
                  setMegaPreview(active ? null : form);
                }}
                className="font-dot"
                style={{
                  writingMode: "vertical-rl",
                  letterSpacing: "0.14em",
                  padding: "12px 7px",
                  borderRadius: 999,
                  fontSize: 13,
                  lineHeight: 1,
                  color: "#fff",
                  textShadow: "0 1px 0 #000",
                  background: bg,
                  border: active ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
                  boxShadow: active
                    ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                    : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(250,204,21,0.4)",
                  cursor: "pointer",
                  minHeight: 0,
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}
      {!compact && !still && isClefable && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "c" ? "メガシンカを解除する" : "メガピクシーのプレビューを見る"}
            aria-pressed={megaPreview === "c"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "c" ? null : "c");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(244,140,200,0.95), rgba(140,50,110,0.95))",
              border: megaPreview === "c" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "c"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(249,168,212,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isStarmie && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "st" ? "メガシンカを解除する" : "メガスターミーのプレビューを見る"}
            aria-pressed={megaPreview === "st"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "st" ? null : "st");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(96,165,250,0.95), rgba(30,58,138,0.95))",
              border: megaPreview === "st" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "st"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(96,165,250,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isGyarados && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "gy" ? "メガシンカを解除する" : "メガギャラドスのプレビューを見る"}
            aria-pressed={megaPreview === "gy"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "gy" ? null : "gy");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(220,38,38,0.95), rgba(30,41,82,0.95))",
              border: megaPreview === "gy" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "gy"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(220,38,38,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isAerodactyl && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "ae" ? "メガシンカを解除する" : "メガプテラのプレビューを見る"}
            aria-pressed={megaPreview === "ae"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "ae" ? null : "ae");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,162,196,0.95), rgba(62,54,92,0.95))",
              border: megaPreview === "ae" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "ae"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,162,196,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isMewtwo && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "mx" ? "メガシンカを解除する" : "メガミュウツーXのプレビューを見る"}
            aria-pressed={megaPreview === "mx"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "mx" ? null : "mx");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(147,51,234,0.95), rgba(37,24,84,0.95))",
              border: megaPreview === "mx" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "mx"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(147,51,234,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガX
          </button>
          <button
            type="button"
            aria-label={megaPreview === "my" ? "メガシンカを解除する" : "メガミュウツーYのプレビューを見る"}
            aria-pressed={megaPreview === "my"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "my" ? null : "my");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(216,180,254,0.95), rgba(107,33,168,0.95))",
              border: megaPreview === "my" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "my"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(216,180,254,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガY
          </button>
        </div>
      )}
      {!compact && !still && isPinsir && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "pn" ? "メガシンカを解除する" : "メガカイロスのプレビューを見る"}
            aria-pressed={megaPreview === "pn"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "pn" ? null : "pn");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(217,119,6,0.95), rgba(92,46,4,0.95))",
              border: megaPreview === "pn" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "pn"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(245,158,11,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isAmpharos && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "am" ? "メガシンカを解除する" : "メガデンリュウのプレビューを見る"}
            aria-pressed={megaPreview === "am"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "am" ? null : "am");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(250,204,21,0.95), rgba(120,53,15,0.95))",
              border: megaPreview === "am" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "am"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(250,204,21,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isSteelix && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "sx" ? "メガシンカを解除する" : "メガハガネールのプレビューを見る"}
            aria-pressed={megaPreview === "sx"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "sx" ? null : "sx");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(148,163,184,0.95), rgba(88,28,135,0.95))",
              border: megaPreview === "sx" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "sx"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(148,163,184,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isScizor && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "sz" ? "メガシンカを解除する" : "メガハッサムのプレビューを見る"}
            aria-pressed={megaPreview === "sz"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "sz" ? null : "sz");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(220,38,38,0.95), rgba(30,41,59,0.95))",
              border: megaPreview === "sz" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "sz"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(220,38,38,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isHeracross && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "hr" ? "メガシンカを解除する" : "メガヘラクロスのプレビューを見る"}
            aria-pressed={megaPreview === "hr"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "hr" ? null : "hr");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(37,99,235,0.95), rgba(190,24,93,0.95))",
              border: megaPreview === "hr" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "hr"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(37,99,235,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isSkarmory && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "sk" ? "メガシンカを解除する" : "メガエアームドのプレビューを見る"}
            aria-pressed={megaPreview === "sk"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "sk" ? null : "sk");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(234,179,8,0.95), rgba(153,27,27,0.95))",
              border: megaPreview === "sk" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "sk"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(234,179,8,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isHoundoom && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "hg" ? "メガシンカを解除する" : "メガヘルガーのプレビューを見る"}
            aria-pressed={megaPreview === "hg"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "hg" ? null : "hg");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(147,51,234,0.95), rgba(185,28,28,0.95))",
              border: megaPreview === "hg" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "hg"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,120,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(147,51,234,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isTyranitar && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "tt" ? "メガシンカを解除する" : "メガバンギラスのプレビューを見る"}
            aria-pressed={megaPreview === "tt"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "tt" ? null : "tt");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(132,204,22,0.95), rgba(153,27,27,0.95))",
              border: megaPreview === "tt" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "tt"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(132,204,22,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isSceptile && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "sceptile" ? "メガシンカを解除する" : "メガジュカインのプレビューを見る"}
            aria-pressed={megaPreview === "sceptile"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "sceptile" ? null : "sceptile");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(34,197,94,0.95), rgba(185,28,28,0.95))",
              border: megaPreview === "sceptile" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "sceptile"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(34,197,94,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isSharpedo && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "sh" ? "メガシンカを解除する" : "メガサメハダーのプレビューを見る"}
            aria-pressed={megaPreview === "sh"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "sh" ? null : "sh");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(250,204,21,0.95))",
              border: megaPreview === "sh" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "sh"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isManectric && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "mn" ? "メガシンカを解除する" : "メガライボルトのプレビューを見る"}
            aria-pressed={megaPreview === "mn"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "mn" ? null : "mn");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(250,204,21,0.95), rgba(220,38,38,0.95))",
              border: megaPreview === "mn" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "mn"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(250,204,21,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isMedicham && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "md" ? "メガシンカを解除する" : "メガチャーレムのプレビューを見る"}
            aria-pressed={megaPreview === "md"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "md" ? null : "md");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(236,72,153,0.95))",
              border: megaPreview === "md" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "md"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(56,189,248,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isAggron && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "ag" ? "メガシンカを解除する" : "メガボスゴドラのプレビューを見る"}
            aria-pressed={megaPreview === "ag"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "ag" ? null : "ag");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(107,114,128,0.95))",
              border: megaPreview === "ag" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "ag"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isGardevoir && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "gn" ? "メガシンカを解除する" : "メガサーナイトのプレビューを見る"}
            aria-pressed={megaPreview === "gn"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "gn" ? null : "gn");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(134,239,172,0.95), rgba(236,72,153,0.95))",
              border: megaPreview === "gn" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "gn"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(236,72,153,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isSableye && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "sb" ? "メガシンカを解除する" : "メガヤミラミのプレビューを見る"}
            aria-pressed={megaPreview === "sb"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "sb" ? null : "sb");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(250,204,21,0.95), rgba(147,51,234,0.95))",
              border: megaPreview === "sb" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "sb"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(250,204,21,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isMawile && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "mw" ? "メガシンカを解除する" : "メガクチートのプレビューを見る"}
            aria-pressed={megaPreview === "mw"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "mw" ? null : "mw");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(244,114,182,0.95), rgba(234,179,8,0.95))",
              border: megaPreview === "mw" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "mw"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(244,114,182,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isBlaziken && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "bz" ? "メガシンカを解除する" : "メガバシャーモのプレビューを見る"}
            aria-pressed={megaPreview === "bz"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "bz" ? null : "bz");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(249,115,22,0.95), rgba(153,27,27,0.95))",
              border: megaPreview === "bz" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "bz"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(249,115,22,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isSwampert && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "sw" ? "メガシンカを解除する" : "メガラグラージのプレビューを見る"}
            aria-pressed={megaPreview === "sw"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "sw" ? null : "sw");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(194,65,12,0.95))",
              border: megaPreview === "sw" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "sw"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(56,189,248,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isCamerupt && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "cm" ? "メガシンカを解除する" : "メガバクーダのプレビューを見る"}
            aria-pressed={megaPreview === "cm"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "cm" ? null : "cm");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(250,204,21,0.95))",
              border: megaPreview === "cm" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "cm"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isAltaria && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "al" ? "メガシンカを解除する" : "メガチルタリスのプレビューを見る"}
            aria-pressed={megaPreview === "al"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "al" ? null : "al");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(250,204,21,0.95))",
              border: megaPreview === "al" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "al"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isBanette && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "bn" ? "メガシンカを解除する" : "メガジュペッタのプレビューを見る"}
            aria-pressed={megaPreview === "bn"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "bn" ? null : "bn");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(250,204,21,0.95))",
              border: megaPreview === "bn" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "bn"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isChimecho && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "ch" ? "メガシンカを解除する" : "メガチリーンのプレビューを見る"}
            aria-pressed={megaPreview === "ch"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "ch" ? null : "ch");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(250,204,21,0.95))",
              border: megaPreview === "ch" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "ch"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isAbsol && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "ab" ? "メガシンカを解除する" : "メガアブソルのプレビューを見る"}
            aria-pressed={megaPreview === "ab"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "ab" ? null : "ab");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(250,204,21,0.95))",
              border: megaPreview === "ab" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "ab"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
          <button
            type="button"
            aria-label={megaPreview === "abz" ? "メガシンカを解除する" : "メガアブソルZのプレビューを見る"}
            aria-pressed={megaPreview === "abz"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "abz" ? null : "abz");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(236,72,153,0.95), rgba(30,27,75,0.97))",
              border: megaPreview === "abz" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "abz"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(244,114,182,0.9)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(219,39,119,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガZ
          </button>
        </div>
      )}
      {!compact && !still && isSalamence && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "sm" ? "メガシンカを解除する" : "メガボーマンダのプレビューを見る"}
            aria-pressed={megaPreview === "sm"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "sm" ? null : "sm");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(250,204,21,0.95))",
              border: megaPreview === "sm" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "sm"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isMetagross && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "mt" ? "メガシンカを解除する" : "メガメタグロスのプレビューを見る"}
            aria-pressed={megaPreview === "mt"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "mt" ? null : "mt");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(250,204,21,0.95))",
              border: megaPreview === "mt" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "mt"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isLatias && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "la" ? "メガシンカを解除する" : "メガラティアスのプレビューを見る"}
            aria-pressed={megaPreview === "la"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "la" ? null : "la");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(250,204,21,0.95))",
              border: megaPreview === "la" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "la"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isLatios && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "lo" ? "メガシンカを解除する" : "メガラティオスのプレビューを見る"}
            aria-pressed={megaPreview === "lo"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "lo" ? null : "lo");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(250,204,21,0.95))",
              border: megaPreview === "lo" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "lo"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isRayquaza && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "rq" ? "メガシンカを解除する" : "メガレックウザのプレビューを見る"}
            aria-pressed={megaPreview === "rq"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "rq" ? null : "rq");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(250,204,21,0.95))",
              border: megaPreview === "rq" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "rq"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isStaraptor && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "sr" ? "メガシンカを解除する" : "メガムクホークのプレビューを見る"}
            aria-pressed={megaPreview === "sr"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "sr" ? null : "sr");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(249,115,22,0.95), rgba(71,85,105,0.95))",
              border: megaPreview === "sr" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "sr"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,180,100,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(249,115,22,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isLopunny && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "lp" ? "メガシンカを解除する" : "メガミミロップのプレビューを見る"}
            aria-pressed={megaPreview === "lp"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "lp" ? null : "lp");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(244,114,182,0.95), rgba(146,64,14,0.95))",
              border: megaPreview === "lp" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "lp"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,180,220,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(244,114,182,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isDragonite && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "dn" ? "メガシンカを解除する" : "メガカイリューのプレビューを見る"}
            aria-pressed={megaPreview === "dn"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "dn" ? null : "dn");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(249,160,60,0.95), rgba(20,140,130,0.95))",
              border: megaPreview === "dn" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "dn"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,210,140,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(249,160,60,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isHeatran && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "ht" ? "メガシンカを解除する" : "メガヒードランのプレビューを見る"}
            aria-pressed={megaPreview === "ht"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "ht" ? null : "ht");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(216,74,42,0.95), rgba(106,111,122,0.95))",
              border: megaPreview === "ht" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "ht"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,180,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(216,74,42,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isGroudon && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "omega" ? "ゲンシカイキを解除する" : "ゲンシグラードンのプレビューを見る"}
            aria-pressed={megaPreview === "omega"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "omega" ? null : "omega");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 16,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(200,40,30,0.95), rgba(90,20,10,0.95))",
              border: megaPreview === "omega" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "omega"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,140,60,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(255,140,60,0.85)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            Ω
          </button>
        </div>
      )}
      {!compact && !still && isKyogre && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "alpha" ? "ゲンシカイキを解除する" : "ゲンシカイオーガのプレビューを見る"}
            aria-pressed={megaPreview === "alpha"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "alpha" ? null : "alpha");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 16,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(30,110,220,0.95), rgba(10,40,110,0.95))",
              border: megaPreview === "alpha" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "alpha"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(90,200,255,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(90,200,255,0.85)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            α
          </button>
        </div>
      )}
      {!compact && !still && isOgerpon && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          {([
            ["ogm", "みどり", "みどりのめんの姿", "linear-gradient(180deg, rgba(38,166,160,0.95), rgba(20,90,50,0.95))"],
            ["ogi", "いど", "いどのめんの姿", "linear-gradient(180deg, rgba(42,122,196,0.95), rgba(10,50,110,0.95))"],
            ["ogk", "かまど", "かまどのめんの姿", "linear-gradient(180deg, rgba(196,58,42,0.95), rgba(100,20,10,0.95))"],
            ["ogs", "いしずえ", "いしずえのめんの姿", "linear-gradient(180deg, rgba(110,120,130,0.95), rgba(45,52,60,0.95))"],
          ] as const).map(([code, label, aria, bg]) => (
            <button
              key={code}
              type="button"
              aria-label={megaPreview === code ? "めんチェンジを解除する" : `${aria}のプレビューを見る`}
              aria-pressed={megaPreview === code}
              onClick={(e) => {
                e.stopPropagation();
                setSkillDetail(null);
                setAbilityOpen(false);
                setMegaPreview(megaPreview === code ? null : code);
              }}
              className="font-dot"
              style={{
                writingMode: "vertical-rl",
                letterSpacing: "0.14em",
                padding: "10px 7px",
                borderRadius: 999,
                fontSize: 13,
                lineHeight: 1,
                color: "#fff",
                textShadow: "0 1px 0 #000",
                background: bg,
                border: megaPreview === code ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
                boxShadow: megaPreview === code
                  ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,230,150,0.9)"
                  : "0 4px 14px rgba(0,0,0,0.6)",
                cursor: "pointer",
                minHeight: 0,
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {!compact && !still && (isUsapyon || isKurapika || isChrista || isHoshino || isGon || isMimikyu || isVincent || isVincentFF || isYunalesca) && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          {(isUsapyon ? ([
            ["usv", "ベイダー", "ベイダーモード", "linear-gradient(180deg, rgba(60,60,70,0.95), rgba(10,10,16,0.95))"],
            ["use", "エンペラー", "エンペラーモード", "linear-gradient(180deg, rgba(232,90,160,0.95), rgba(110,20,80,0.95))"],
          ] as const) : isGon ? ([
            ["gons", "ゴンさん", "ゴンさん", "linear-gradient(180deg, rgba(44,110,53,0.95), rgba(10,40,16,0.95))"],
          ] as const) : isMimikyu ? ([
            ["mimb", "ばれたすがた", "ばれたすがた", "linear-gradient(180deg, rgba(120,90,40,0.95), rgba(50,36,10,0.95))"],
          ] as const) : isVincent ? ([
            ["chaos", "カオス", "カオス", "linear-gradient(180deg, rgba(160,30,40,0.95), rgba(60,8,16,0.95))"],
          ] as const) : isYunalesca ? ([
            ["yuna2", "第二形態", "第二形態", "linear-gradient(180deg, rgba(90,60,140,0.95), rgba(36,20,70,0.95))"],
            ["yunaf", "最終形態", "最終形態", "linear-gradient(180deg, rgba(190,140,30,0.95), rgba(90,50,8,0.95))"],
          ] as const) : (isVincent || isVincentFF) ? ([
            ["chaos", "カオス", "カオス", "linear-gradient(180deg, rgba(160,30,40,0.95), rgba(60,8,16,0.95))"],
          ] as const) : isYunalesca ? ([
            ["yuna2", "第二形態", "第二形態", "linear-gradient(180deg, rgba(90,60,140,0.95), rgba(36,20,70,0.95))"],
            ["yunaf", "最終形態", "最終形態", "linear-gradient(180deg, rgba(190,140,30,0.95), rgba(90,50,8,0.95))"],
          ] as const) : isChrista ? ([
            ["hist", "覚醒", "ヒストリア・レイス覚醒", "linear-gradient(180deg, rgba(232,180,60,0.95), rgba(120,80,10,0.95))"],
          ] as const) : isHoshino ? ([
            ["hoshinorinsen", "臨戦", "小鳥遊ホシノ臨戦", "linear-gradient(180deg, rgba(244,114,182,0.95), rgba(125,211,252,0.95))"],
          ] as const) : ([
            ["kre", "絶対時間", "絶対時間", "linear-gradient(180deg, rgba(196,58,42,0.95), rgba(90,16,10,0.95))"],
          ] as const)).map(([code, label, aria, bg]) => (
            <button
              key={code}
              type="button"
              aria-label={megaPreview === code ? "変身を解除する" : `${aria}のプレビューを見る`}
              aria-pressed={megaPreview === code}
              onClick={(e) => {
                e.stopPropagation();
                setSkillDetail(null);
                setAbilityOpen(false);
                setMegaPreview(megaPreview === code ? null : code);
              }}
              className="font-dot"
              style={{
                writingMode: "vertical-rl",
                letterSpacing: "0.14em",
                padding: "10px 7px",
                borderRadius: 999,
                fontSize: 13,
                lineHeight: 1,
                color: "#fff",
                textShadow: "0 1px 0 #000",
                background: bg,
                border: megaPreview === code ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
                boxShadow: megaPreview === code
                  ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,230,150,0.9)"
                  : "0 4px 14px rgba(0,0,0,0.6)",
                cursor: "pointer",
                minHeight: 0,
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {!compact && !still && isAbomasnow && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "yn" ? "メガシンカを解除する" : "メガユキノオーのプレビューを見る"}
            aria-pressed={megaPreview === "yn"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "yn" ? null : "yn");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(125,211,252,0.95), rgba(13,148,136,0.95))",
              border: megaPreview === "yn" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "yn"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(160,230,255,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(125,211,252,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isGallade && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "gl" ? "メガシンカを解除する" : "メガエルレイドのプレビューを見る"}
            aria-pressed={megaPreview === "gl"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "gl" ? null : "gl");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(45,212,191,0.95), rgba(219,39,119,0.95))",
              border: megaPreview === "gl" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "gl"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,150,200,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(45,212,191,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isFroslass && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "yk" ? "メガシンカを解除する" : "メガユキメノコのプレビューを見る"}
            aria-pressed={megaPreview === "yk"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "yk" ? null : "yk");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(186,230,253,0.95), rgba(126,34,206,0.95))",
              border: megaPreview === "yk" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "yk"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(200,180,255,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(186,230,253,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isEmboar && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "eb" ? "メガシンカを解除する" : "メガエンブオーのプレビューを見る"}
            aria-pressed={megaPreview === "eb"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "eb" ? null : "eb");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(239,68,68,0.95), rgba(234,179,8,0.95))",
              border: megaPreview === "eb" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "eb"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,170,80,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(239,68,68,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isDarkrai && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "dk" ? "メガシンカを解除する" : "メガダークライのプレビューを見る"}
            aria-pressed={megaPreview === "dk"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "dk" ? null : "dk");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(88,28,135,0.95), rgba(219,39,119,0.95))",
              border: megaPreview === "dk" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "dk"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(219,39,119,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(147,51,234,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isExcadrill && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "ex" ? "メガシンカを解除する" : "メガドリュウズのプレビューを見る"}
            aria-pressed={megaPreview === "ex"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "ex" ? null : "ex");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(120,113,108,0.95), rgba(185,28,28,0.95))",
              border: megaPreview === "ex" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "ex"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(239,68,68,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(120,113,108,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isScolipede && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "sc" ? "メガシンカを解除する" : "メガペンドラーのプレビューを見る"}
            aria-pressed={megaPreview === "sc"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "sc" ? null : "sc");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(147,51,234,0.95), rgba(219,39,119,0.95))",
              border: megaPreview === "sc" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "sc"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(45,212,191,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(147,51,234,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isScrafty && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "zk" ? "メガシンカを解除する" : "メガズルズキンのプレビューを見る"}
            aria-pressed={megaPreview === "zk"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "zk" ? null : "zk");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(249,115,22,0.95), rgba(185,28,28,0.95))",
              border: megaPreview === "zk" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "zk"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(249,115,22,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(120,113,108,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isEelektross && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "el" ? "メガシンカを解除する" : "メガシビルドンのプレビューを見る"}
            aria-pressed={megaPreview === "el"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "el" ? null : "el");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(250,204,21,0.95), rgba(14,116,144,0.95))",
              border: megaPreview === "el" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "el"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(250,204,21,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(14,116,144,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isChandelure && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "cn" ? "メガシンカを解除する" : "メガシャンデラのプレビューを見る"}
            aria-pressed={megaPreview === "cn"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "cn" ? null : "cn");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(192,38,211,0.95), rgba(76,29,149,0.95))",
              border: megaPreview === "cn" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "cn"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(217,70,239,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,58,237,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isGolurk && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "gg" ? "メガシンカを解除する" : "メガゴルーグのプレビューを見る"}
            aria-pressed={megaPreview === "gg"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "gg" ? null : "gg");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(45,212,191,0.95), rgba(120,53,15,0.95))",
              border: megaPreview === "gg" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "gg"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(45,212,191,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(120,53,15,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isChesnaught && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "br" ? "メガシンカを解除する" : "メガブリガロンのプレビューを見る"}
            aria-pressed={megaPreview === "br"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "br" ? null : "br");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(74,222,128,0.95), rgba(120,53,15,0.95))",
              border: megaPreview === "br" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "br"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(74,222,128,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(120,53,15,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isDelphox && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "dp" ? "メガシンカを解除する" : "メガマフォクシーのプレビューを見る"}
            aria-pressed={megaPreview === "dp"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "dp" ? null : "dp");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(168,85,247,0.95), rgba(234,88,12,0.95))",
              border: megaPreview === "dp" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "dp"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(168,85,247,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(234,88,12,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isGreninja && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "gr" ? "メガシンカを解除する" : "メガゲッコウガのプレビューを見る"}
            aria-pressed={megaPreview === "gr"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setFusionFormName(null); // nda-greninja-fusion-ui-v1
              setMegaPreview(megaPreview === "gr" ? null : "gr");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(37,99,235,0.95), rgba(236,72,153,0.95))",
              border: megaPreview === "gr" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "gr"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(37,99,235,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(236,72,153,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
          {/* 合体 (きずなへんげ): stacked directly under
              the メガ button in the same left column, so
              the mega UI and the fusion UI never overlap.
              A card with two fusion forms （キュレム) gets
              one button per form. */}
          {/* nda-greninja-fusion-ui-v1: 合体UIはプレビュー内
              だけでなくカード詳細でも常に出す (player
              2026-12-19: プレビュー内にしかない)。 */}
          {fusionForms.map((fm) => {
              const thisActive = fusedActive && activeFusionForm?.name === fm.name;
              const shortLabel =
                fm.name === "ブラックキュレム"
                  ? "黒合体"
                  : fm.name === "ホワイトキュレム"
                    ? "白合体"
                    : "合体";
              // ブラックキュレム / ホワイトキュレム wear
              // their own UI colors (player request): black
              // for ブラック, pale white-blue for ホワイト.
              const isBlackForm = fm.name === "ブラックキュレム";
              const isWhiteForm = fm.name === "ホワイトキュレム";
              const formBackground = thisActive
                ? "linear-gradient(180deg, rgba(214,58,42,0.94), rgba(120,16,8,0.94))"
                : isBlackForm
                  ? "linear-gradient(180deg, rgba(52,52,72,0.96), rgba(4,4,10,0.96))"
                  : isWhiteForm
                    ? "linear-gradient(180deg, rgba(244,250,255,0.96), rgba(158,198,232,0.96))"
                    : "linear-gradient(180deg, rgba(38,90,220,0.94), rgba(14,32,96,0.94))";
              const formColor = !thisActive && isWhiteForm ? "#16324a" : "#fff";
              const formShadow = !thisActive && isWhiteForm ? "0 1px 0 rgba(255,255,255,0.8)" : "0 1px 0 #000";
              return (
                <button
                  key={fm.name}
                  type="button"
                  aria-label={
                    thisActive
                      ? `${baseFighter.name}の合体を解除する`
                      : `${fm.name}の合体フォームを見る`
                  }
                  aria-pressed={thisActive}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSkillDetail(null);
                    setAbilityOpen(false);
                    setMegaPreview(null); // nda-greninja-fusion-ui-v1
                    setFusionFormName(thisActive ? null : fm.name);
                  }}
                  className="font-dot"
                  style={{
                    writingMode: "vertical-rl",
                    letterSpacing: "0.18em",
                    padding: "14px 7px",
                    borderRadius: 999,
                    fontSize: 14,
                    lineHeight: 1,
                    color: formColor,
                    textShadow: formShadow,
                    background: formBackground,
                    border: "1.5px solid rgba(255,255,255,0.75)",
                    boxShadow: "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,199,255,0.45)",
                    cursor: "pointer",
                    minHeight: 0,
                  }}
                >
                  {thisActive ? "解除" : shortLabel}
                </button>
              );
            })}
        </div>
      )}
      {/* 合体 buttons for every non-ゲッコウガ fusion card
          （キュレム / ゼクロム / レシラム / ベジータ):
          the same left-outside-frame column as the メガ
          buttons, and — like the mega previews — shown in
          every full-card view (collection detail and the
          bare illustration preview alike), with the mega
          buttons' exact box metrics and position (player
          request 2026-12-09: ブラックキュレム /
          ホワイトキュレムもメガの要領で閲覧できるように).
          (These used to render only inside the
          ゲッコウガ block above, so キュレム's
          黒合体 / 白合体 buttons never appeared at all —
          player fix 2026-12-09.) */}
      {!compact && !still && !isGreninja && fusionForms.length > 0 && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          {fusionForms.map((fm) => {
            const thisActive = fusedActive && activeFusionForm?.name === fm.name;
            const shortLabel =
              fm.name === "ブラックキュレム"
                ? "黒合体"
                : fm.name === "ホワイトキュレム"
                  ? "白合体"
                  : "合体";
            const isBlackForm = fm.name === "ブラックキュレム";
            const isWhiteForm = fm.name === "ホワイトキュレム";
            const formBackground = thisActive
              ? "linear-gradient(180deg, rgba(214,58,42,0.94), rgba(120,16,8,0.94))"
              : isBlackForm
                ? "linear-gradient(180deg, rgba(52,52,72,0.96), rgba(4,4,10,0.96))"
                : isWhiteForm
                  ? "linear-gradient(180deg, rgba(244,250,255,0.96), rgba(158,198,232,0.96))"
                  : "linear-gradient(180deg, rgba(38,90,220,0.94), rgba(14,32,96,0.94))";
            const formColor = !thisActive && isWhiteForm ? "#16324a" : "#fff";
            const formShadow = !thisActive && isWhiteForm ? "0 1px 0 rgba(255,255,255,0.8)" : "0 1px 0 #000";
            return (
              <button
                key={fm.name}
                type="button"
                aria-label={
                  thisActive
                    ? `${baseFighter.name}の合体を解除する`
                    : `${fm.name}の合体フォームを見る`
                }
                aria-pressed={thisActive}
                onClick={(e) => {
                  e.stopPropagation();
                  setSkillDetail(null);
                  setAbilityOpen(false);
                  setFusionFormName(thisActive ? null : fm.name);
                }}
                className="font-dot"
                style={{
                  writingMode: "vertical-rl",
                  letterSpacing: "0.14em",
                  padding: "12px 7px",
                  borderRadius: 999,
                  fontSize: 13,
                  lineHeight: 1,
                  color: formColor,
                  textShadow: formShadow,
                  background: formBackground,
                  border: thisActive ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
                  boxShadow: thisActive
                    ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                    : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,199,255,0.45)",
                  cursor: "pointer",
                  minHeight: 0,
                }}
              >
                {thisActive ? "解除" : shortLabel}
              </button>
            );
          })}
        </div>
      )}
      {!compact && !still && isPyroar && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "py" ? "メガシンカを解除する" : "メガカエンジシのプレビューを見る"}
            aria-pressed={megaPreview === "py"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "py" ? null : "py");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(220,38,38,0.95), rgba(245,158,11,0.95))",
              border: megaPreview === "py" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "py"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(220,38,38,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(245,158,11,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isDragalge && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "dg" ? "メガシンカを解除する" : "メガドラミドロのプレビューを見る"}
            aria-pressed={megaPreview === "dg"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "dg" ? null : "dg");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(147,51,234,0.95), rgba(236,72,153,0.95))",
              border: megaPreview === "dg" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "dg"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(147,51,234,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(236,72,153,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isDiancie && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "dc" ? "メガシンカを解除する" : "メガディアンシーのプレビューを見る"}
            aria-pressed={megaPreview === "dc"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "dc" ? null : "dc");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(244,114,182,0.95), rgba(168,85,247,0.95))",
              border: megaPreview === "dc" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "dc"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(244,114,182,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(168,85,247,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isCrabrawler && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "kb" ? "メガシンカを解除する" : "メガケケンカニのプレビューを見る"}
            aria-pressed={megaPreview === "kb"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "kb" ? null : "kb");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(250,204,21,0.95))",
              border: megaPreview === "kb" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "kb"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(56,189,248,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(250,204,21,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isGolisopod && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "gs" ? "メガシンカを解除する" : "メガグソクムシャのプレビューを見る"}
            aria-pressed={megaPreview === "gs"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "gs" ? null : "gs");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(100,116,139,0.95), rgba(147,51,234,0.95))",
              border: megaPreview === "gs" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "gs"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(100,116,139,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(147,51,234,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isDrampa && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "dr" ? "メガシンカを解除する" : "メガジジーロンのプレビューを見る"}
            aria-pressed={megaPreview === "dr"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "dr" ? null : "dr");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(74,222,128,0.95), rgba(100,116,139,0.95))",
              border: megaPreview === "dr" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "dr"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(74,222,128,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(100,116,139,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isMagearna && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "ma" ? "メガシンカを解除する" : "メガマギアナのプレビューを見る"}
            aria-pressed={megaPreview === "ma"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "ma" ? null : "ma");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(244,114,182,0.95), rgba(190,24,93,0.95))",
              border: megaPreview === "ma" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "ma"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(244,114,182,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(190,24,93,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isZeraora && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "zr" ? "メガシンカを解除する" : "メガゼラオラのプレビューを見る"}
            aria-pressed={megaPreview === "zr"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "zr" ? null : "zr");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(250,204,21,0.95), rgba(30,41,59,0.95))",
              border: megaPreview === "zr" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "zr"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(250,204,21,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(250,204,21,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isFalinks && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "fl" ? "メガシンカを解除する" : "メガタイレーツのプレビューを見る"}
            aria-pressed={megaPreview === "fl"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "fl" ? null : "fl");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(234,179,8,0.95), rgba(185,28,28,0.95))",
              border: megaPreview === "fl" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "fl"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(234,179,8,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(185,28,28,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isScovillain && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "sv" ? "メガシンカを解除する" : "メガスコヴィランのプレビューを見る"}
            aria-pressed={megaPreview === "sv"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "sv" ? null : "sv");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(74,222,128,0.95), rgba(185,28,28,0.95))",
              border: megaPreview === "sv" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "sv"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(74,222,128,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(185,28,28,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isGlimmora && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "gm" ? "メガシンカを解除する" : "メガキラフロルのプレビューを見る"}
            aria-pressed={megaPreview === "gm"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "gm" ? null : "gm");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(13,148,136,0.95))",
              border: megaPreview === "gm" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "gm"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(56,189,248,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(13,148,136,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isTatsugiri && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "tg" ? "メガシンカを解除する" : "メガシャリタツのプレビューを見る"}
            aria-pressed={megaPreview === "tg"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "tg" ? null : "tg");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(134,239,172,0.95), rgba(236,72,153,0.95))",
              border: megaPreview === "tg" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "tg"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(134,239,172,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(236,72,153,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isBaxcalibur && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "bx" ? "メガシンカを解除する" : "メガセグレイブのプレビューを見る"}
            aria-pressed={megaPreview === "bx"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "bx" ? null : "bx");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(124,58,237,0.95))",
              border: megaPreview === "bx" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "bx"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(56,189,248,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,58,237,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isGlalie && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "ga" ? "メガシンカを解除する" : "メガオニゴーリのプレビューを見る"}
            aria-pressed={megaPreview === "ga"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "ga" ? null : "ga");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(124,58,237,0.95))",
              border: megaPreview === "ga" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "ga"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(56,189,248,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,58,237,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isHawlucha && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "hw" ? "メガシンカを解除する" : "メガルチャブルのプレビューを見る"}
            aria-pressed={megaPreview === "hw"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "hw" ? null : "hw");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(124,58,237,0.95))",
              border: megaPreview === "hw" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "hw"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(56,189,248,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,58,237,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isBarbaracle && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "bc" ? "メガシンカを解除する" : "メガガメノデスのプレビューを見る"}
            aria-pressed={megaPreview === "bc"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "bc" ? null : "bc");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(124,58,237,0.95))",
              border: megaPreview === "bc" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "bc"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(56,189,248,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,58,237,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isMeowstic && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "nk" ? "メガシンカを解除する" : "メガニャオニクスのプレビューを見る"}
            aria-pressed={megaPreview === "nk"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "nk" ? null : "nk");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(124,58,237,0.95))",
              border: megaPreview === "nk" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "nk"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(56,189,248,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,58,237,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isAzFloette && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "ft" ? "メガシンカを解除する" : "メガフラエッテのプレビューを見る"}
            aria-pressed={megaPreview === "ft"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "ft" ? null : "ft");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(124,58,237,0.95))",
              border: megaPreview === "ft" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "ft"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(56,189,248,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,58,237,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isMalamar && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "ml" ? "メガシンカを解除する" : "メガカラマネロのプレビューを見る"}
            aria-pressed={megaPreview === "ml"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "ml" ? null : "ml");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(124,58,237,0.95))",
              border: megaPreview === "ml" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "ml"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(56,189,248,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,58,237,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isKangaskhan && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "kh" ? "メガシンカを解除する" : "メガガルーラのプレビューを見る"}
            aria-pressed={megaPreview === "kh"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "kh" ? null : "kh");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(124,58,237,0.95))",
              border: megaPreview === "kh" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "kh"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(56,189,248,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,58,237,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isSlowbro && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "yd" ? "メガシンカを解除する" : "メガヤドランのプレビューを見る"}
            aria-pressed={megaPreview === "yd"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "yd" ? null : "yd");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(124,58,237,0.95))",
              border: megaPreview === "yd" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "yd"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(56,189,248,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,58,237,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isZygarde && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "zp" ? "パーフェクトフォルムのプレビューを解除する" : "パーフェクトフォルムのプレビューを見る"}
            aria-pressed={megaPreview === "zp"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "zp" ? null : "zp");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(74,222,128,0.95), rgba(21,101,52,0.95))",
              border: megaPreview === "zp" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "zp"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(74,222,128,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(21,101,52,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            パーフェクト
          </button>
          <button
            type="button"
            aria-label={megaPreview === "zm" ? "メガシンカを解除する" : "メガジガルデのプレビューを見る"}
            aria-pressed={megaPreview === "zm"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "zm" ? null : "zm");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(124,58,237,0.95))",
              border: megaPreview === "zm" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "zm"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(56,189,248,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(124,58,237,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isYoshitsune && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "yu" ? "源義経（究極体）のプレビューを解除する" : "源義経（究極体）のプレビューを見る"}
            aria-pressed={megaPreview === "yu"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "yu" ? null : "yu");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(234,179,8,0.95), rgba(120,53,15,0.95))",
              border: megaPreview === "yu" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "yu"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(234,179,8,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(120,53,15,0.5)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            究極体
          </button>
        </div>
      )}
      {!compact && !still && isGarchomp && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "gc" ? "メガシンカを解除する" : "メガガブリアスのプレビューを見る"}
            aria-pressed={megaPreview === "gc"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "gc" ? null : "gc");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(220,38,38,0.95), rgba(30,27,75,0.95))",
              border: megaPreview === "gc" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "gc"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,120,80,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(220,38,38,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
          <button
            type="button"
            aria-label={megaPreview === "gcz" ? "メガシンカを解除する" : "メガガブリアスZのプレビューを見る"}
            aria-pressed={megaPreview === "gcz"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "gcz" ? null : "gcz");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(30,27,75,0.95), rgba(249,115,22,0.95))",
              border: megaPreview === "gcz" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "gcz"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,180,100,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(30,27,75,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガZ
          </button>
        </div>
      )}
      {!compact && !still && isLucario && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "lc" ? "メガシンカを解除する" : "メガルカリオのプレビューを見る"}
            aria-pressed={megaPreview === "lc"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "lc" ? null : "lc");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(249,115,22,0.95), rgba(190,24,93,0.95))",
              border: megaPreview === "lc" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "lc"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,160,90,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(249,115,22,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
          <button
            type="button"
            aria-label={megaPreview === "lcz" ? "メガシンカを解除する" : "メガルカリオZのプレビューを見る"}
            aria-pressed={megaPreview === "lcz"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "lcz" ? null : "lcz");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(250,204,21,0.95), rgba(37,99,235,0.95))",
              border: megaPreview === "lcz" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "lcz"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,230,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(250,204,21,0.45)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガZ
          </button>
        </div>
      )}
      {!compact && !still && isMeganium && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "mg" ? "メガシンカを解除する" : "メガメガニウムのプレビューを見る"}
            aria-pressed={megaPreview === "mg"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "mg" ? null : "mg");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(244,114,182,0.95), rgba(21,101,52,0.95))",
              border: megaPreview === "mg" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "mg"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(244,114,182,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isFeraligatr && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "fr" ? "メガシンカを解除する" : "メガオーダイルのプレビューを見る"}
            aria-pressed={megaPreview === "fr"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "fr" ? null : "fr");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(56,150,220,0.95), rgba(153,27,27,0.95))",
              border: megaPreview === "fr" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "fr"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(56,150,220,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isVictreebel && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "vb" ? "メガシンカを解除する" : "メガウツボットのプレビューを見る"}
            aria-pressed={megaPreview === "vb"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "vb" ? null : "vb");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(74,222,128,0.95), rgba(21,101,52,0.95))",
              border: megaPreview === "vb" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "vb"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(74,222,128,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isAlakazam && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "ak" ? "メガシンカを解除する" : "メガフーディンのプレビューを見る"}
            aria-pressed={megaPreview === "ak"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "ak" ? null : "ak");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(192,132,252,0.95), rgba(88,28,135,0.95))",
              border: megaPreview === "ak" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "ak"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(192,132,252,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
        </div>
      )}
      {!compact && !still && isGengar && (
        <div
          className="nda-form-preview-rail absolute flex flex-col gap-2"
          style={{ zIndex: 7, left: 0, top: "50%", transform: "translateY(-50%) translateX(calc(-100% - 6px))" }}
        >
          <button
            type="button"
            aria-label={megaPreview === "g" ? "メガシンカを解除する" : "メガゲンガーのプレビューを見る"}
            aria-pressed={megaPreview === "g"}
            onClick={(e) => {
              e.stopPropagation();
              setSkillDetail(null);
              setAbilityOpen(false);
              setMegaPreview(megaPreview === "g" ? null : "g");
            }}
            className="font-dot"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.14em",
              padding: "12px 7px",
              borderRadius: 999,
              fontSize: 13,
              lineHeight: 1,
              color: "#fff",
              textShadow: "0 1px 0 #000",
              background: "linear-gradient(180deg, rgba(109,40,217,0.95), rgba(30,10,60,0.95))",
              border: megaPreview === "g" ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)",
              boxShadow: megaPreview === "g"
                ? "0 4px 14px rgba(0,0,0,0.6), 0 0 16px rgba(255,220,120,0.85)"
                : "0 4px 14px rgba(0,0,0,0.6), 0 0 10px rgba(139,92,246,0.4)",
              cursor: "pointer",
              minHeight: 0,
            }}
          >
            メガ
          </button>
          <button type="button" aria-label={gengarPreview ? "キョダイを解除する" : "ゲンガー（キョダイマックス）のプレビューを見る"} aria-pressed={gengarPreview}
            onClick={(e) => { e.stopPropagation(); setSkillDetail(null); setAbilityOpen(false); setGengarPreview(!gengarPreview); }}
            className="font-dot"
            style={{ writingMode: "vertical-rl", letterSpacing: "0.14em", padding: "12px 7px", borderRadius: 999, fontSize: 13, lineHeight: 1, color: "#fff", textShadow: "0 1px 0 #000", background: "linear-gradient(180deg, rgba(255,45,85,0.95), rgba(220,20,90,0.95) 55%, rgba(255,120,180,0.95))", border: gengarPreview ? "2px solid #fff" : "1.5px solid rgba(255,255,255,0.75)", cursor: "pointer", minHeight: 0 }}>
            キョダイ
          </button>
        </div>
      )}
    </div>
  );

  // nda-card-back-3d-v1: カード裏面。ピンク紫グラデ＋中央の
  // 青ダイヤ金エンブレム＋左右対称の翼流線＋星きらめきの
  // ドット絵を全面に敷き、ロゴ・レアリティ・名前・QRは
  // 読み取れるプレートで重ねる。厚みは下の3Dステージ側で
  // 紙層を重ね、長押しスワイプで回して裏面が見える。
  const serialNo = (fighter as { serial?: number }).serial;
  const backFace = (
    <div
      className="nda-card-back-3d relative h-full w-full rounded-[18px]"
      style={{ padding: 5, background: "linear-gradient(180deg,#f9c6e0,#a78bfa 45%,#312e81)", boxShadow: "0 16px 38px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(20,10,40,.85)" }}
    >
      <div
        className="relative flex h-full w-full flex-col items-center overflow-hidden rounded-[14px]"
        style={{
          backgroundImage: `url(${cardBackArt})`,
          backgroundSize: "cover",
          backgroundPosition: "50% 42%",
          boxShadow: "inset 0 0 0 2px rgba(255,243,176,0.65), inset 0 0 46px rgba(49,10,80,0.35)",
        }}
      >
        <div className="mt-[52%] flex flex-col items-center rounded-xl px-3 py-1.5" style={{ background: "rgba(30,16,64,.55)", boxShadow: "inset 0 0 0 1.5px rgba(255,215,106,.75), 0 4px 14px rgba(20,8,50,.45)", backdropFilter: "blur(1px)" }}>
          <p className="font-dot text-[17px] leading-tight tracking-widest text-white" style={{ textShadow: "0 2px 0 #7c2d5e, 0 0 12px rgba(255,170,220,.9)" }}>
            ネームドットアリーナ
          </p>
          <p className="mt-0.5 text-[11.5px] font-bold leading-tight" style={{ color: "#ffe9a8", textShadow: "0 1px 0 rgba(0,0,0,.7)" }}>
            {RARITY_LABEL[fighter.rarity]}　<SkillRubyName name={fighter.name} cardName />
          </p>
        </div>
        <div className="mb-[5%] mt-auto flex flex-col items-center gap-1 rounded-xl px-2.5 py-1.5" style={{ background: "rgba(24,12,56,.55)", boxShadow: "inset 0 0 0 1.5px rgba(255,215,106,.6)" }}>
          <div className="rounded-lg bg-white p-1.5" style={{ lineHeight: 0 }}>
            <QRCode value={code} size={62} />
          </div>
          <p className="text-[9.5px] font-bold text-[#e9d5ff]" style={{ textShadow: "0 1px 0 rgba(0,0,0,.7)" }}>
            コードサモン{typeof serialNo === "number" ? ` ・ No.${String(serialNo).padStart(4, "0")}` : ""}
          </p>
        </div>
        {/* the back catches the same light, mirrored */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(480px circle at ${100 - glareGx}% ${tilt.gy}%, rgba(255,255,255,0.4), rgba(255,255,255,0.08) 38%, transparent 62%)`,
            mixBlendMode: "overlay",
            opacity: glareOn || Math.abs(flipDeg) === 180 ? 0.9 : 0,
            transition: "opacity 0.3s",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(205deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 32%, transparent 55%, rgba(43,16,85,0.16) 100%)",
          }}
        />
      </div>
    </div>
  );

  // SPカード: like a monster card, the dot
  // illustration fills the whole face. The name runs
  // vertically down the right side over a dark plate, a
  // slim effect strip hugs the bottom edge, and the QR
  // exchange code rides the top-right corner. Only the
  // name and the effect are carried — item cards wear no
  // epithet, no HP, no stats, no skills: an item is not a
  // fighter. The
  // art comes from ITEM_ART; an item without a dedicated
  // illustration wears the real generated picture the
  // summon gate stored in artUrl — never a stand-in scene.
  if (fighter.classId === "item") {
    const fx = itemEffectFor(fighter.name, fighter.rarity);
    const itemArt = paintArt
      ? { src: paintArt, objectPosition: "50% 50%" }
      : (ITEM_ART[fighter.name] ??
        (fighter.artUrl
          ? { src: fighter.artUrl, objectPosition: "50% 50%" }
          : undefined));
    const fs = compact ? 0.62 : 1;
    // nda-mega-stone-alias-v1: every mega stone shows its
    // target on the item card face (the hand-written chain
    // silently missed most stones added after ヒードラン).
    const megaTarget =
      ({
      megaX: "リザードン → メガリザードンX",
      megaY: "リザードン → メガリザードンY",
      megaB: "カメックス → メガカメックス",
      megaV: "フシギバナ → メガフシギバナ",
      megaA: "タブンネ → メガタブンネ",
      megaS: "スピアー → メガスピアー",
      megaP: "ピジョット → メガピジョット",
      megaRX: "ライチュウ → メガライチュウX",
      megaRY: "ライチュウ → メガライチュウY",
      megaC: "ピクシー → メガピクシー",
      megaVB: "ウツボット → メガウツボット",
      megaAK: "フーディン → メガフーディン",
      megaG: "ゲンガー → メガゲンガー",
      megaST: "スターミー → メガスターミー",
      megaGY: "ギャラドス → メガギャラドス",
      megaAE: "プテラ → メガプテラ",
      megaMX: "ミュウツー → メガミュウツーX",
      megaMY: "ミュウツー → メガミュウツーY",
      megaPN: "カイロス → メガカイロス",
      megaMG: "メガニウム → メガメガニウム",
      megaFR: "オーダイル → メガオーダイル",
      megaAM: "デンリュウ → メガデンリュウ",
      megaSX: "ハガネール → メガハガネール",
      megaSZ: "ハッサム → メガハッサム",
      megaHR: "ヘラクロス → メガヘラクロス",
      megaSK: "エアームド → メガエアームド",
      megaHG: "ヘルガー → メガヘルガー",
      megaTT: "バンギラス → メガバンギラス",
      megaSP: "ジュカイン → メガジュカイン",
      megaBZ: "バシャーモ → メガバシャーモ",
      megaSW: "ラグラージ → メガラグラージ",
      megaGN: "サーナイト → メガサーナイト",
      megaSB: "ヤミラミ → メガヤミラミ",
      megaMW: "クチート → メガクチート",
      megaAG: "ボスゴドラ → メガボスゴドラ",
      megaMD: "チャーレム → メガチャーレム",
      megaMN: "ライボルト → メガライボルト",
      megaSH: "サメハダー → メガサメハダー",
      megaCM: "バクーダ → メガバクーダ",
      megaAL: "チルタリス → メガチルタリス",
      megaBN: "ジュペッタ → メガジュペッタ",
      megaCH: "チリーン → メガチリーン",
      megaAB: "アブソル → メガアブソル",
      megaABZ: "アブソル → メガアブソルZ",
      megaSM: "ボーマンダ → メガボーマンダ",
      megaMT: "メタグロス → メガメタグロス",
      megaLA: "ラティアス → メガラティアス",
      megaLO: "ラティオス → メガラティオス",
      megaRQ: "レックウザ → メガレックウザ",
      megaSR: "ムクホーク → メガムクホーク",
      megaLP: "ミミロップ → メガミミロップ",
      megaDN: "カイリュー → メガカイリュー",
      megaHT: "ヒードラン → メガヒードラン",
      genshiOmega: "グラードン → ゲンシグラードン",
      genshiAlpha: "カイオーガ → ゲンシカイオーガ",
      megaGC: "ガブリアス → メガガブリアス",
      megaGCZ: "ガブリアス → メガガブリアスZ",
      megaLC: "ルカリオ → メガルカリオ",
      megaLCZ: "ルカリオ → メガルカリオZ",
      megaYN: "ユキノオー → メガユキノオー",
      megaGL: "エルレイド → メガエルレイド",
      megaYK: "ユキメノコ → メガユキメノコ",
      megaEB: "エンブオー → メガエンブオー",
      megaDK: "ダークライ → メガダークライ",
      megaEX: "ドリュウズ → メガドリュウズ",
      megaSC: "ペンドラー → メガペンドラー",
      megaZK: "ズルズキン → メガズルズキン",
      megaEL: "シビルドン → メガシビルドン",
      megaCN: "シャンデラ → メガシャンデラ",
      megaGG: "ゴルーグ → メガゴルーグ",
      megaBR: "ブリガロン → メガブリガロン",
      megaDP: "マフォクシー → メガマフォクシー",
      megaGR: "ゲッコウガ → メガゲッコウガ",
      megaPY: "カエンジシ → メガカエンジシ",
      megaDG: "ドラミドロ → メガドラミドロ",
      megaZG: "パーフェクトフォルムのジガルデ → メガジガルデ",
      megaDC: "ディアンシー → メガディアンシー",
      megaKB: "ケケンカニ → メガケケンカニ",
      megaGS: "グソクムシャ → メガグソクムシャ",
      megaDR: "ジジーロン → メガジジーロン",
      megaMA: "マギアナ → メガマギアナ",
      megaZR: "ゼラオラ → メガゼラオラ",
      megaFL: "タイレーツ → メガタイレーツ",
      megaSV: "スコヴィラン → メガスコヴィラン",
      megaGM: "キラフロル → メガキラフロル",
      megaTG: "シャリタツ → メガシャリタツ",
      megaBX: "セグレイブ → メガセグレイブ",
      megaGA: "オニゴーリ → メガオニゴーリ",
      megaHW: "ルチャブル → メガルチャブル",
      megaBC: "ガメノデス → メガガメノデス",
      megaNK: "ニャオニクス → メガニャオニクス",
      megaFT: "AZのフラエッテ → メガフラエッテ",
      megaML: "カラマネロ → メガカラマネロ",
      megaKH: "ガルーラ → メガガルーラ",
      megaYD: "ヤドラン → メガヤドラン",
      ogerponMidori: "オーガポン → みどりのめん",
      ogerponIdo: "オーガポン → いどのめん",
      ogerponKamado: "オーガポン → かまどのめん",
      ogerponIshizue: "オーガポン → いしずえのめん",
      emperorChip: "USAピョン → エンペラーモード",
      } as Record<string, string>)[fx.kind] ?? null;
    const nameFs =
      (fighter.name.length > 10 ? 15 : fighter.name.length > 7 ? 19 : 24) * fs + (compact ? 2 : 0);
    return (
      <>
        <div>
          <div
            className="relative rounded-[18px]"
            onContextMenu={(e) => e.preventDefault()}
            style={{
              userSelect: "none",
              WebkitUserSelect: "none",
              WebkitTouchCallout: "none",
              padding: compact ? 4 : 7,
              background:
                "linear-gradient(115deg,#f7d774,#d9a91f,#fff3b0,#b8860b,#f4c92f,#f7d774)",
              backgroundSize: "220% 220%",
              boxShadow:
                "1.5px 2px 0 -0.5px rgba(12,12,20,0.55), 3px 4.5px 0 -0.5px rgba(12,12,20,0.30), 0 16px 38px rgba(0,0,0,0.6), 0 6px 26px rgba(244,201,47,0.40), 0 0 18px rgba(244,201,47,0.28), 0 0 0 1px rgba(255,255,255,0.30), 0 2px 8px rgba(0,0,0,0.6), inset 1px 0 0 rgba(255,255,255,0.28), inset -1px 0 0 rgba(0,0,0,0.32), inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -2px 0 rgba(0,0,0,0.38)",
            }}
          >
            {([0, 1, 2, 3] as const).map((i) => (
              <span
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  zIndex: 5,
                  width: compact ? 5 : 8,
                  height: compact ? 5 : 8,
                  top: i < 2 ? (compact ? 1 : 2) : undefined,
                  bottom: i >= 2 ? (compact ? 1 : 2) : undefined,
                  left: i % 2 === 0 ? (compact ? 1 : 2) : undefined,
                  right: i % 2 === 1 ? (compact ? 1 : 2) : undefined,
                  transform: "rotate(45deg)",
                  borderRadius: 1.5,
                  background:
                    "radial-gradient(circle at 35% 30%, #ffffff 0%, #f4c92f 58%, rgba(0,0,0,0.55) 100%)",
                  border: "1px solid rgba(0,0,0,0.5)",
                  boxShadow: "0 0 6px rgba(244,201,47,0.7), inset 0 0 2px rgba(255,255,255,0.8)",
                      }}
              />
            ))}
            {/* frame stock texture over the gold frame band */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[18px]"
              style={{
                backgroundImage:
                  "linear-gradient(155deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.08) 30%, transparent 52%, rgba(0,0,0,0.14) 82%, rgba(0,0,0,0.24) 100%), repeating-linear-gradient(45deg, rgba(255,255,255,0.20) 0 1px, transparent 1px 5px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.16) 0 1px, transparent 1px 5px)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.75), inset 0 -2px 3px rgba(0,0,0,0.45), inset 1px 0 2px rgba(255,255,255,0.35), inset -1px 0 2px rgba(0,0,0,0.35)",
              }}
            />
            <div
              className="relative w-full overflow-hidden rounded-[14px]"
              style={{
                aspectRatio: "5 / 7",
                background: "linear-gradient(175deg, #2a1c05 0%, #171006 55%, #0d0903 100%)",
                boxShadow:
                  "inset 0 0 0 2.5px rgba(255,243,176,0.85), inset 0 0 0 4.5px rgba(0,0,0,0.45), inset 0 0 0 6px rgba(255,243,176,0.45), inset 0 0 0 8px rgba(0,0,0,0.32), inset 0 0 46px rgba(0,0,0,0.55)",
              }}
            >
              {itemArt ? (
                <img
                  src={itemArt.src}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: itemArt.objectPosition, imageRendering: itemArt.src.startsWith("data:image/png") ? "pixelated" : undefined }}
                />
              ) : (
                <>
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 36%, rgba(244,201,47,0.42) 0%, transparent 60%), repeating-linear-gradient(115deg, rgba(244,201,47,0.10) 0 14px, transparent 14px 28px)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "33%",
                      width: "32%",
                      aspectRatio: "1",
                      transform: "translate(-50%, -50%) rotate(45deg)",
                      borderRadius: "18%",
                      background: "linear-gradient(135deg, #fff7cc, #f4c92f 45%, #b8860b)",
                      boxShadow:
                        "0 0 34px rgba(244,201,47,0.85), inset 0 0 14px rgba(255,255,255,0.7)",
                    }}
                  />
                </>
              )}
              {/* prismatic foil: rainbow sheen + sparkle dust */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  zIndex: 2,
                  mixBlendMode: "screen",
                  opacity: 0.5,
                  background:
                    "linear-gradient(115deg, transparent 18%, rgba(255,120,200,0.20) 32%, rgba(120,220,255,0.22) 44%, rgba(255,240,150,0.26) 54%, rgba(160,255,190,0.18) 64%, transparent 80%)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  zIndex: 2,
                  opacity: 0.85,
                  backgroundImage:
                    "radial-gradient(circle, rgba(255,255,255,0.95) 0 1px, transparent 1.6px), radial-gradient(circle, rgba(255,232,140,0.9) 0 1.2px, transparent 2px)",
                  backgroundSize: "47px 53px, 71px 67px",
                  backgroundPosition: "6px 10px, 26px 34px",
                }}
              />
              {/* legibility scrims over the full-bleed art */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,6,0,0.40) 0%, transparent 26%, transparent 52%, rgba(10,6,0,0.80) 100%)",
                }}
              />
              {/* top row: the item chip and the QR code */}
              <div
                className="absolute inset-x-0 top-0 flex items-start justify-between"
                style={{ padding: compact ? 6 : 10, zIndex: 3 }}
              >
                <span
                  className="nda-sp-card-chip"
                  style={{ fontSize: 11 * fs + 4 }}
                >
                  SPカード
                </span>
                {compact ? (
                  <div
                    className="rounded-[4px] bg-white"
                    style={{ padding: 2, lineHeight: 0 }}
                    aria-hidden="true"
                  >
                    <QRCode value={code} size={18} />
                  </div>
                ) : (
                  <button
                    type="button"
                    aria-label={`${fighter.name}のQRコードを大きく表示`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setQrOpen(true);
                    }}
                    className="rounded-[6px] bg-white"
                    style={{ padding: 2, lineHeight: 0, minHeight: 0, cursor: "pointer" }}
                  >
                    <QRCode value={code} size={36} />
                  </button>
                )}
              </div>
              {/* vertical name plate down the right edge */}
              <div
                className="absolute flex"
                style={{
                  right: compact ? 0 : 2, // nda-card-name-wide-v1
                  top: compact ? 42 : 62,
                  bottom: compact ? 74 : 108,
                  zIndex: 3,
                  padding: compact ? "3px 7px" : "7px 10px", // nda-card-name-wide-v1
                  borderRadius: 8,
                  background:
                    "linear-gradient(270deg, rgba(20,12,0,0.82) 0%, rgba(20,12,0,0.55) 74%, rgba(20,12,0,0) 100%)",
                  borderLeft: "2px solid rgba(244,201,47,0.85)",
                  boxShadow: "-6px 0 18px rgba(0,0,0,0.35), inset -1px 0 0 rgba(255,243,176,0.35)",
                }}
              >
                <span
                  className="font-dot"
                  style={{
                    writingMode: "vertical-rl",
                    whiteSpace: "nowrap",
                    fontSize: nameFs,
                    lineHeight: 1.05,
                    letterSpacing: "0.04em",
                    background: "linear-gradient(180deg,#ffffff 0%,#fff3b0 38%,#f4c92f 72%,#ffe98a 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    filter: "drop-shadow(0 1px 0 #000) drop-shadow(1px 0 0 rgba(0,0,0,0.85)) drop-shadow(0 0 7px rgba(244,201,47,0.45))",
                  }}
                >
                  <SkillRubyName name={fighter.name} cardName />
                </span>
              </div>
              {/* bottom: a slim effect strip hugging the lower
                  edge — item cards wear no epithet, and the
                  effect stays small and out of the art's way:
                  a tiny 効果 chip and the effect name on one
                  line, the description in small type under it. */}
              <div
                className="absolute inset-x-0 bottom-0"
                style={{ padding: compact ? 4 : 6, zIndex: 3 }}
              >
                <div
                  className="rounded-lg px-[4%] py-[2%]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(58,40,8,0.92), rgba(24,17,4,0.94) 45%, rgba(13,9,2,0.96))",
                    border: "1px solid rgba(255,232,140,0.85)",
                    boxShadow:
                      "inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -2px 4px rgba(0,0,0,0.6), inset 1px 0 0 rgba(255,243,176,0.25), 0 -4px 18px rgba(0,0,0,0.45), 0 0 14px rgba(244,201,47,0.25)",
                    backdropFilter: "blur(2px)",
                  }}
                >
                  <p className="flex items-baseline justify-center gap-1.5" style={{ lineHeight: 1.25 }}>
                    <span
                      className="font-dot shrink-0 rounded-sm px-1"
                      style={{
                        fontSize: 8.5 * fs + 2,
                        letterSpacing: "0.18em",
                        color: "#2a1c00",
                        background: "linear-gradient(180deg, #ffe98a, #f4c92f)",
                      }}
                    >
                      効果
                    </span>
                    <span className="font-bold text-white" style={{ fontSize: 11.5 * fs + 2.5 }}>
                      {fx.label}
                    </span>
                    {megaTarget && (
                      <span className="font-bold" style={{ fontSize: 9.5 * fs + 2, color: "#9adcff" }}>
                        {megaTarget}
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-center leading-snug" style={{ fontSize: 9.5 * fs + 2, color: "#ddd2ab" }}>
                    {fx.desc}
                  </p>
                </div>
              </div>
              {/* the same lamination coat and paper tooth as
                  the monster cards, so item stock feels like
                  the same physical card */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(155deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.07) 30%, transparent 52%, rgba(255,255,255,0.05) 68%, rgba(0,0,0,0.12) 88%, rgba(0,0,0,0.20) 100%)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  opacity: 0.055,
                  mixBlendMode: "overlay",
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E\")",
                  backgroundSize: "140px 140px",
                }}
              />
            </div>
          </div>
        </div>
        {qrOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 shell-pb-4"
        style={{ background: "rgba(58,38,8,0.55)" }}
            role="dialog"
            aria-label={`${fighter.name}のQRコード`}
            onClick={() => setQrOpen(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl px-4 py-4 text-center"
              style={{
                background: "linear-gradient(180deg,#fffdf2,#f6e7c2 55%,#ecd9a8)",
                border: "2.5px solid #b98d2f",
                boxShadow: "0 10px 28px rgba(80,55,0,.45), inset 0 0 0 2px #fffaf0, inset 0 0 0 4px rgba(185,141,47,.55)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-dot text-[18px]" style={{ color: "#8c1d18", textShadow: "0 1px 0 #fff" }}><SkillRubyName name={fighter.name} cardName /></p>
              <div className="mx-auto mt-3 w-fit rounded-xl bg-white p-3" style={{ lineHeight: 0, border: "2px solid #b98d2f", boxShadow: "inset 0 0 0 2px #f6e7c2, 0 3px 8px rgba(80,55,0,.3)" }}>
                <QRCode value={code} size={232} />
              </div>
              <p
                className="mx-auto mt-3 max-h-20 max-w-full select-all overflow-y-auto break-all rounded-lg px-2 py-1.5 text-left font-dot text-[10px] leading-relaxed"
                style={{ color: "#5a3d05", background: "rgba(255,253,242,.75)", border: "1.5px solid rgba(185,141,47,.6)" }}
                aria-label="カードコード"
              >
                {code}
              </p>
              <button
                type="button"
                onClick={() => setQrOpen(false)}
                className="mt-3 min-h-[44px] w-full rounded-xl text-[15px] font-bold"
                style={{
                  color: "#3a2c08",
                  background: "linear-gradient(180deg,#ffe9a8,#f4c92f 55%,#e8a91c)",
                  border: "2px solid #b98d2f",
                  boxShadow: "0 3px 0 #8a6a1c, inset 0 2px 0 rgba(255,255,255,.7)",
                }}
              >
                閉じる
              </button>
            </div>
          </div>
        )}
      </>
    );
  }


  // nda-battle-card-3d-v1 (2027-01-02 未來指示「今バトルで
  // 出てるカードは敵味方判別用の専用のものになっているので
  // それを消して3Dの方に一新」): バトル面 (compact) も詳細と
  // 同じ3Dモデルにする。紙層7層の厚み＋正式な裏面を持ち、
  // 登場回転・ランジ・待機の傾きで側面と裏面が見える。
  // 敵赤/味方青の判別枠 (battle-frame-plate) は廃止した。
  if (compact) {
    return (
      <div
        className="nda-battle-card-3d relative"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* 表面は z=0: HP札などバトル側の重なりが沈まないよう
            厚みは後ろ側へ伸ばす。 */}
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {frame}
        </div>
        {[-1, -2, -3, -4, -5, -6, -7].map((z) => (
          <div
            key={z}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              borderRadius: 18,
              transform: `translateZ(${z}px)`,
              background:
                "repeating-linear-gradient(180deg, rgba(76,29,149,0.28) 0 1px, transparent 1px 3px), linear-gradient(180deg, #fdf2f8 0%, #f9c6e0 28%, #c4b5fd 55%, #7c5cbf 80%, #312e81 100%)",
              boxShadow: "inset 0 0 0 1px rgba(20,16,8,0.5)",
            }}
          />
        ))}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[18px]"
          style={{
            transform: "rotateY(180deg) translateZ(7px)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            backgroundImage: `url(${cardBackArt})`,
            backgroundSize: "cover",
            backgroundPosition: "50% 42%",
            boxShadow:
              "inset 0 0 0 2px rgba(20,10,40,.85), inset 0 0 0 4px rgba(255,243,176,0.55), inset 0 0 34px rgba(49,10,80,0.35)",
          }}
        >
          <span
            className="font-dot absolute left-1/2 top-[54%] -translate-x-1/2 whitespace-nowrap rounded-lg px-2 py-0.5 text-[10px] leading-tight tracking-widest text-white"
            style={{
              background: "rgba(30,16,64,.55)",
              boxShadow: "inset 0 0 0 1.5px rgba(255,215,106,.75)",
              textShadow: "0 2px 0 #7c2d5e, 0 0 10px rgba(255,170,220,.9)",
            }}
          >
            ネームドットアリーナ
          </span>
        </div>
      </div>
    );
  }
  // PNG capture: the front face alone, flat — never the flip
  // stage, whose back face html-to-image would mirror over it.
  if (still) return <div>{frame}</div>;
  return (
    <>
    {/* Wide viewing stage: generous padding around the card and a longer
        perspective, so the 3D-tilted card (plus its shadow) stays fully
        inside the frame at any angle instead of being clipped at the edges.
        Only the illustration inside the card bobs (see .card-bob on the
        art layers in the frame); the card itself never moves. */}
    <div
      className="card-stage"
      style={{
        perspective: 1600,
        padding: tight ? "10px 4px 14px 48px" : "36px 32px 40px",
        overflow: "visible",
      }}
    >
      <div
        ref={tiltRef}
        role="img"
        aria-label={`${fighter.name}のカード。ドラッグで角度を変えて眺められ、長押ししてスワイプすると裏返る`}
        onClick={() => {
          // A flip swipe ends in a click event: swallow it so
          // the card does not also toggle its panels.
          if (Date.now() - suppressClickRef.current < 350) return;
          // A tap on the card face first closes an open skill
          // detail panel; otherwise it toggles the ability panel.
          if (skillDetail !== null) {
            setSkillDetail(null);
            return;
          }
          // てーん has no detail dialog anywhere (collection,
          // summon result, card detail): its only ability action
          // is the YouTube anchor chip on the card face.
          if (fighter.abilityName && fighter.abilityName !== "てーん") setAbilityOpen((o) => !o);
        }}
        onPointerDown={onCardPointerDown}
        onPointerMove={onCardPointerMove}
        onPointerLeave={onCardPointerEnd}
        onPointerUp={onCardPointerEnd}
        onPointerCancel={onCardPointerEnd}
        onContextMenu={(e) => e.preventDefault()}
        style={{
          userSelect: "none",
          WebkitUserSelect: "none",
          WebkitTouchCallout: "none",
          cursor: flipDrag ? "grabbing" : "grab",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + flipDeg}deg) scale(${flipDrag ? 1 : pressed ? 0.96 : tilt.active ? 0.98 : 1})`,
          transition: flipDrag ? "none" : tilt.active ? "transform 0.07s linear" : "transform 0.55s cubic-bezier(0.25, 1, 0.35, 1)",
          transformStyle: "preserve-3d",
          touchAction: "pan-y",
        }}
      >
        <div className={bare ? undefined : "nda-card-3d-sway"} style={{ position: "relative", transformStyle: "preserve-3d" }}>
          {/* nda-card-3d-tekari-v1: 浮遊する立体カードの床影 */}
          {!bare && <div aria-hidden="true" className="nda-card-3d-shadow" />}
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "translateZ(5px)",
            }}
          >
            {frame}
          </div>
          {/* The card's edge: three strata of card stock
              sandwiched between the faces — a pale paper core
              with hairline lamination seams — so at any
              glancing angle the card has real thickness
              instead of two planes stuck back to back. */}
          {[4, 3, 2, 1, 0, -1, -2, -3, -4].map((z) => (
            <div
              key={z}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                borderRadius: 18,
                transform: `translateZ(${z}px)`,
                background:
                  "repeating-linear-gradient(180deg, rgba(76,29,149,0.28) 0 1px, transparent 1px 3px), linear-gradient(180deg, #fdf2f8 0%, #f9c6e0 28%, #c4b5fd 55%, #7c5cbf 80%, #312e81 100%)",
                boxShadow: "inset 0 0 0 1px rgba(20,16,8,0.5)",
              }}
            />
          ))}
          <div
            aria-hidden={Math.abs(flipDeg) < 90}
            style={{
              position: "absolute",
              inset: 0,
              transform: "rotateY(180deg) translateZ(5px)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              pointerEvents: "none",
            }}
          >
            {backFace}
          </div>
        </div>
      </div>
    </div>
    {qrOpen && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 shell-pb-4"
        style={{ background: "rgba(58,38,8,0.55)" }}
        role="dialog"
        aria-label={`${fighter.name}のQRコード`}
        onClick={() => setQrOpen(false)}
      >
        <div
          className="w-full max-w-sm rounded-2xl px-4 py-4 text-center"
          style={{
            background: "linear-gradient(180deg,#fffdf2,#f6e7c2 55%,#ecd9a8)",
            border: "2.5px solid #b98d2f",
            boxShadow: "0 10px 28px rgba(80,55,0,.45), inset 0 0 0 2px #fffaf0, inset 0 0 0 4px rgba(185,141,47,.55)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <p className="font-dot text-[18px]" style={{ color: "#8c1d18", textShadow: "0 1px 0 #fff" }}><SkillRubyName name={fighter.name} cardName /></p>
          <div className="mx-auto mt-3 w-fit rounded-xl bg-white p-3" style={{ lineHeight: 0, border: "2px solid #b98d2f", boxShadow: "inset 0 0 0 2px #f6e7c2, 0 3px 8px rgba(80,55,0,.3)" }}>
            <QRCode value={code} size={232} />
          </div>
          <p
            className="mx-auto mt-3 max-h-20 max-w-full select-all overflow-y-auto break-all rounded-lg px-2 py-1.5 text-left font-dot text-[10px] leading-relaxed"
            style={{ color: "#5a3d05", background: "rgba(255,253,242,.75)", border: "1.5px solid rgba(185,141,47,.6)" }}
            aria-label="カードコード"
          >
            {code}
          </p>
          <button
            type="button"
            onClick={() => setQrOpen(false)}
            className="mt-3 min-h-[44px] w-full rounded-xl text-[15px] font-bold"
            style={{
              color: "#3a2c08",
              background: "linear-gradient(180deg,#ffe9a8,#f4c92f 55%,#e8a91c)",
              border: "2px solid #b98d2f",
              boxShadow: "0 3px 0 #8a6a1c, inset 0 2px 0 rgba(255,255,255,.7)",
            }}
          >
            閉じる
          </button>
        </div>
      </div>
    )}
    </>
  );
}

// nda-sp-battle-perf-v4: カード面はpropsが同じ間は再描画しない。
// バトルでは選択・タイマー・HP演出のたびに親が再レンダリング
// され、6枚全部の巨大な面（絵・枠・影・QR生成）を作り直して
// いたのがスマホの重さの主因の一つ。fighter参照・実効値・
// 形態フラグが変わったカードだけ描き直す。
export const CardView = memo(CardViewInner);
